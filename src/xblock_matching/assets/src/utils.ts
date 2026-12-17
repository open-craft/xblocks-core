import type { ItemStatus, MatchingPage, PageItem, Pair } from './types';

export const MATCHES_PER_PAGE = 5;

/** Format elapsed seconds as H:MM:SS or M:SS. */
export function formatTime(seconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(seconds));
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const secs = safeSeconds % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${minutes}:${String(secs).padStart(2, '0')}`;
}

/** Fisher-Yates shuffle returning a new array. */
export function shuffle<T>(items: readonly T[]): T[] {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/** Build paginated left/right matching columns from pairs. */
export function buildPages(
  pairs: readonly Pair[],
  isShuffled: boolean,
): MatchingPage[] {
  if (pairs.length === 0) return [];

  const orderedPairs = isShuffled ? shuffle(pairs) : [...pairs];
  const pages: MatchingPage[] = [];

  for (let i = 0; i < orderedPairs.length; i += MATCHES_PER_PAGE) {
    const slice = orderedPairs.slice(i, i + MATCHES_PER_PAGE);
    const leftItems: PageItem[] = slice.map((pair, idx) => ({
      id: `${pair.key}-left-${i + idx}`,
      text: pair.left.text,
      side: 'left',
    }));
    const rightItems: PageItem[] = slice.map((pair, idx) => ({
      id: `${pair.key}-right-${i + idx}`,
      text: pair.right.text,
      side: 'right',
    }));

    pages.push({
      pairs: slice,
      leftItems: isShuffled ? shuffle(leftItems) : leftItems,
      rightItems: isShuffled ? shuffle(rightItems) : rightItems,
    });
  }

  return pages;
}

/** Whether an item has been matched (including removed state). */
export function isCompletedStatus(status: ItemStatus | undefined): boolean {
  return status === 'matched' || status === 'removed';
}

/** Focus an element without scrolling the page when supported. */
export function focusElement(el: HTMLElement | null | undefined): void {
  if (!el) return;
  try {
    el.focus({ preventScroll: true });
  } catch {
    el.focus();
  }
}

/** Find the next available item ID in the same column after a match. */
export function findNextFocusId(
  page: MatchingPage,
  clickedItem: PageItem,
  statuses: Record<string, ItemStatus>,
): string | undefined {
  const column = clickedItem.side === 'left' ? page.leftItems : page.rightItems;
  const index = column.findIndex((item) => item.id === clickedItem.id);

  for (let i = index + 1; i < column.length; i++) {
    if (!isCompletedStatus(statuses[column[i].id])) {
      return column[i].id;
    }
  }
  for (let i = index - 1; i >= 0; i--) {
    if (!isCompletedStatus(statuses[column[i].id])) {
      return column[i].id;
    }
  }
  return undefined;
}

/** Resolve the best available focus target ID, preferring `preferredId`. */
export function resolveFocusTargetId(
  page: MatchingPage,
  preferredId: string | undefined,
  statuses: Record<string, ItemStatus>,
): string | null {
  if (preferredId && !isCompletedStatus(statuses[preferredId])) {
    return preferredId;
  }
  const fallback = [...page.leftItems, ...page.rightItems].find(
    (item) => !isCompletedStatus(statuses[item.id]),
  );
  return fallback?.id ?? null;
}

/** Detect Studio preview mode via `?preview=1` query param. */
export function isPreviewMode(): boolean {
  return new URLSearchParams(window.location.search).get('preview') === '1';
}
