import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { useIntl } from 'react-intl';
import { Col, Row, Stack } from '@openedx/paragon';

import messages from '../messages';
import type {
  ItemStatus,
  MatchAttempt,
  MatchingPage,
  PageItem,
  Pair,
} from '../types';
import { focusElement } from '../utils';
import MatchingItem from './MatchingItem';

/**
 * Index of the remaining pair whose texts equal the given term and definition,
 * or -1. Compares by text so duplicate terms/definitions are interchangeable.
 */
function findMatchingPairIndex(
  remainingPairs: readonly Pair[],
  termText: string,
  defText: string,
): number {
  const term = termText.trim();
  const def = defText.trim();
  return remainingPairs.findIndex(
    (pair) => pair.left.text.trim() === term && pair.right.text.trim() === def,
  );
}

/** Whether `el` has focus within its own document or shadow root. */
function hasFocus(el: HTMLElement | null | undefined): boolean {
  if (!el) return false;
  return (el.getRootNode() as Document | ShadowRoot).activeElement === el;
}

/**
 * Card to focus when `from` leaves the board: the nearest available card
 * below it in its column, then above it, then any available card.
 */
function findNextFocusId(
  page: MatchingPage,
  from: PageItem,
  isAvailable: (id: string) => boolean,
): string | undefined {
  const column = from.side === 'left' ? page.leftItems : page.rightItems;
  const index = column.findIndex((item) => item.id === from.id);
  const candidates = [
    ...column.slice(index + 1),
    ...column.slice(0, Math.max(index, 0)).reverse(),
    ...page.leftItems,
    ...page.rightItems,
  ];
  return candidates.find((item) => item.id !== from.id && isAvailable(item.id))
    ?.id;
}

interface MatchingBoardProps {
  page: MatchingPage;
  /** Pairs of this page not yet matched; used to validate attempts. */
  remainingPairs: readonly Pair[];
  /** Items of this page already matched (persisted by the game). */
  matchedItemIds: readonly string[];
  /** Reports every term/definition attempt; only correct ones are persisted. */
  onAttempt: (attempt: MatchAttempt) => void;
  /** Called once, after every card on the page has animated out. */
  onPageCleared: () => void;
}

/**
 * One page of the matching game. Owns the interaction within the page —
 * selection, wrong-guess feedback, removal animations and focus — and reports
 * only attempts and page completion upward.
 */
function MatchingBoard({
  page,
  remainingPairs,
  matchedItemIds,
  onAttempt,
  onPageCleared,
}: MatchingBoardProps) {
  const { formatMessage } = useIntl();
  const itemRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const [selected, setSelected] = useState<PageItem | null>(null);
  // The last wrong pair, shown in red until its animation ends.
  const [incorrectPair, setIncorrectPair] = useState<[string, string] | null>(
    null,
  );
  const [removedIds, setRemovedIds] = useState<ReadonlySet<string>>(
    () => new Set(),
  );
  // A removed card that had focus; focus moves on once it is gone.
  const focusFromRef = useRef<PageItem | null>(null);
  const clearedRef = useRef(false);

  const matchedIds = useMemo(() => new Set(matchedItemIds), [matchedItemIds]);
  const totalItems = page.leftItems.length + page.rightItems.length;

  const statusOf = (id: string): ItemStatus => {
    if (removedIds.has(id)) return 'removed';
    if (matchedIds.has(id)) return 'matched';
    if (selected?.id === id) return 'selected';
    if (incorrectPair?.includes(id)) return 'incorrect';
    return 'idle';
  };

  // Focus the first item when the page mounts.
  useEffect(() => {
    const firstItem = page.leftItems[0] ?? page.rightItems[0];
    if (firstItem) focusElement(itemRefs.current.get(firstItem.id));
  }, [page]);

  // After a removal: finish the page, or pass on focus the removed card had.
  useEffect(() => {
    if (removedIds.size >= totalItems) {
      if (!clearedRef.current) {
        clearedRef.current = true;
        onPageCleared();
      }
      return;
    }
    const from = focusFromRef.current;
    if (!from) return;
    focusFromRef.current = null;
    const targetId = findNextFocusId(
      page,
      from,
      (id) => !matchedIds.has(id) && !removedIds.has(id),
    );
    if (targetId) focusElement(itemRefs.current.get(targetId));
  }, [matchedIds, onPageCleared, page, removedIds, totalItems]);

  // Performs the appropriate action based on the current state,
  // everytime a card is selected.
  const handleSelect = (item: PageItem) => {
    if (matchedIds.has(item.id) || removedIds.has(item.id)) return;

    if (selected?.id === item.id) {
      setSelected(null);
      return;
    }

    if (!selected || selected.side === item.side) {
      setSelected(item);
      // Re-selecting a card cancels its wrong-guess feedback.
      setIncorrectPair((pair) => (pair?.includes(item.id) ? null : pair));
      return;
    }

    const [term, def] =
      selected.side === 'left' ? [selected, item] : [item, selected];
    const itemIds: [string, string] = [term.id, def.id];
    setSelected(null);

    const pairIndex = findMatchingPairIndex(
      remainingPairs,
      term.text,
      def.text,
    );
    if (pairIndex === -1) {
      setIncorrectPair(itemIds);
      onAttempt({ correct: false });
      return;
    }

    onAttempt({ correct: true, pairIndex, itemIds });
  };

  const handleAnimationEnd = (item: PageItem) => {
    if (matchedIds.has(item.id)) {
      // Check before the button unmounts; focus elsewhere is left alone.
      if (hasFocus(itemRefs.current.get(item.id))) focusFromRef.current = item;
      setRemovedIds((prev) => new Set(prev).add(item.id));
    } else {
      setIncorrectPair(null);
    }
  };

  const columns = [
    {
      id: 'left',
      items: page.leftItems,
      label: formatMessage(messages.termsColumnLabel),
      className: 'mb-2 mb-sm-0',
    },
    {
      id: 'right',
      items: page.rightItems,
      label: formatMessage(messages.definitionsColumnLabel),
      className: undefined,
    },
  ];

  return (
    <Row className="mt-4">
      {columns.map((col) => (
        <Col key={col.id} sm={6} className={col.className}>
          <Stack gap={2} role="group" aria-label={col.label}>
            {col.items.map((item) => (
              <MatchingItem
                key={item.id}
                ref={(el) => {
                  if (el) {
                    itemRefs.current.set(item.id, el);
                  } else {
                    itemRefs.current.delete(item.id);
                  }
                }}
                item={item}
                status={statusOf(item.id)}
                onSelect={handleSelect}
                onAnimationEnd={handleAnimationEnd}
              />
            ))}
          </Stack>
        </Col>
      ))}
    </Row>
  );
}

// memoize to avoid re-rendering every second due to game timer
export default memo(MatchingBoard);
