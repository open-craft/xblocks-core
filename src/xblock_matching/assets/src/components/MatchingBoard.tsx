import { memo, useEffect, useRef } from 'react';
import { useIntl } from 'react-intl';
import { Col, Row, Stack } from '@openedx/paragon';

import messages from '../messages';
import type {
  FocusRequest,
  ItemStatus,
  MatchingPage,
  PageItem,
} from '../types';
import { focusElement } from '../utils';
import MatchingItem from './MatchingItem';

interface MatchingBoardProps {
  page: MatchingPage;
  itemStatuses: Record<string, ItemStatus>;
  focusRequest: FocusRequest | null;
  onSelect: (item: PageItem) => void;
  onItemAnimationEnd: (item: PageItem) => void;
}

/** Two-column matching board with reactive ref-based focus management. */
function MatchingBoard({
  page,
  itemStatuses,
  focusRequest,
  onSelect,
  onItemAnimationEnd,
}: MatchingBoardProps) {
  const { formatMessage } = useIntl();
  const gridRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  // Focus the first item whenever a new round or page renders.
  useEffect(() => {
    const firstItem = page.leftItems[0] ?? page.rightItems[0];
    if (firstItem) {
      focusElement(itemRefs.current.get(firstItem.id));
    }
  }, [page]);

  // Restore focus only if removing a matched pair dropped or stranded focus.
  useEffect(() => {
    if (!focusRequest) return;

    const root = gridRef.current?.getRootNode();
    const shadowActive =
      root && 'activeElement' in root
        ? (root as Document | ShadowRoot).activeElement
        : document.activeElement;
    const shadowHostFocused =
      root instanceof ShadowRoot &&
      shadowActive === null &&
      document.activeElement === root.host;
    const docFocusDropped =
      !document.activeElement ||
      document.activeElement === document.body ||
      shadowHostFocused;
    const disabledCardFocused =
      shadowActive instanceof Element &&
      shadowActive.getAttribute('aria-disabled') === 'true' &&
      Boolean(gridRef.current?.contains(shadowActive));

    if (!docFocusDropped && !disabledCardFocused) {
      return;
    }

    focusElement(itemRefs.current.get(focusRequest.targetId));
  }, [focusRequest]);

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
    <Row ref={gridRef} className="mt-4">
      {columns.map((col) => (
        <Col key={col.id} sm={6} className={col.className}>
          <Stack gap={2} role="group" aria-label={col.label}>
            {col.items.map((item) => {
              const status: ItemStatus = itemStatuses[item.id] ?? 'idle';

              return (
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
                  status={status}
                  onSelect={onSelect}
                  onAnimationEnd={onItemAnimationEnd}
                />
              );
            })}
          </Stack>
        </Col>
      ))}
    </Row>
  );
}

// memoize to avoid re-rendering every second due to game timer
export default memo(MatchingBoard);
