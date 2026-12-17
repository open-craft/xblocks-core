import { describe, expect, it, vi } from 'vitest';
import type { Pair } from './types';
import {
  MATCHES_PER_PAGE,
  buildPages,
  findNextFocusId,
  formatTime,
  isCompletedStatus,
  isPreviewMode,
  resolveFocusTargetId,
  shuffle,
} from './utils';

const samplePairs: Pair[] = Array.from({ length: 7 }, (_, i) => ({
  key: `pair-${i + 1}`,
  left: { text: `Term ${i + 1}` },
  right: { text: `Definition ${i + 1}` },
}));

describe('formatTime', () => {
  it('formats zero and sub-minute seconds', () => {
    expect(formatTime(0)).toBe('0:00');
    expect(formatTime(5)).toBe('0:05');
    expect(formatTime(59)).toBe('0:59');
  });

  it('formats minutes and seconds', () => {
    expect(formatTime(60)).toBe('1:00');
    expect(formatTime(83)).toBe('1:23');
    expect(formatTime(3599)).toBe('59:59');
  });

  it('formats hours, minutes, and seconds when >= 1 hour', () => {
    expect(formatTime(3600)).toBe('1:00:00');
    expect(formatTime(3725)).toBe('1:02:05');
  });

  it('clamps negative values to zero', () => {
    expect(formatTime(-10)).toBe('0:00');
  });
});

describe('shuffle', () => {
  it('returns a new array with the same items without mutating the input', () => {
    const input = [1, 2, 3, 4];
    vi.spyOn(Math, 'random').mockReturnValue(0);

    const result = shuffle(input);

    expect(result).not.toBe(input);
    expect(input).toEqual([1, 2, 3, 4]);
    expect(result).toHaveLength(4);
    expect([...result].sort()).toEqual([1, 2, 3, 4]);
  });
});

describe('buildPages', () => {
  it('returns an empty array for empty pairs', () => {
    expect(buildPages([], true)).toEqual([]);
  });

  it('paginates pairs by MATCHES_PER_PAGE preserving order when unshuffled', () => {
    const pages = buildPages(samplePairs, false);

    expect(MATCHES_PER_PAGE).toBe(5);
    expect(pages).toHaveLength(2);
    expect(pages[0].leftItems.map((i) => i.text)).toEqual([
      'Term 1',
      'Term 2',
      'Term 3',
      'Term 4',
      'Term 5',
    ]);
    expect(pages[0].rightItems.map((i) => i.text)).toEqual([
      'Definition 1',
      'Definition 2',
      'Definition 3',
      'Definition 4',
      'Definition 5',
    ]);
    expect(pages[1].leftItems.map((i) => i.text)).toEqual(['Term 6', 'Term 7']);
    expect(pages[1].rightItems.map((i) => i.text)).toEqual([
      'Definition 6',
      'Definition 7',
    ]);
    expect(pages[0].pairs).toEqual(samplePairs.slice(0, 5));
    expect(pages[1].pairs).toEqual(samplePairs.slice(5, 7));
  });

  it('shuffles pairs and columns independently when shuffled', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);

    const pages = buildPages(samplePairs.slice(0, 3), true);

    expect(pages).toHaveLength(1);
    // Fisher-Yates with Math.random() = 0 rotates [1, 2, 3] -> [2, 3, 1],
    // and shuffling left/right columns independently rotates again -> [3, 1, 2].
    expect(pages[0].leftItems.map((i) => i.text)).toEqual([
      'Term 3',
      'Term 1',
      'Term 2',
    ]);
    expect(pages[0].pairs.map((p) => p.right.text)).toEqual([
      'Definition 2',
      'Definition 3',
      'Definition 1',
    ]);
    expect(pages[0].rightItems.map((i) => i.text)).toEqual([
      'Definition 3',
      'Definition 1',
      'Definition 2',
    ]);
  });
});

describe('isCompletedStatus', () => {
  it('returns true only for matched and removed statuses', () => {
    expect(isCompletedStatus('matched')).toBe(true);
    expect(isCompletedStatus('removed')).toBe(true);
    expect(isCompletedStatus('idle')).toBe(false);
    expect(isCompletedStatus('selected')).toBe(false);
    expect(isCompletedStatus('incorrect')).toBe(false);
    expect(isCompletedStatus(undefined)).toBe(false);
  });
});

describe('findNextFocusId and resolveFocusTargetId', () => {
  it('finds the next unmatched item forward, then backward, and falls back across columns', () => {
    const page = buildPages(samplePairs.slice(0, 3), false)[0];
    const [r0, r1, r2] = page.rightItems;

    // Forward scan from r0 when r1 is available
    expect(findNextFocusId(page, r0, { [r0.id]: 'matched' })).toBe(r1.id);

    // Backward scan from r2 when r2 is matched and r1 is also matched
    expect(
      findNextFocusId(page, r2, {
        [r1.id]: 'matched',
        [r2.id]: 'matched',
      }),
    ).toBe(r0.id);

    // Returns undefined when entire column is matched
    expect(
      findNextFocusId(page, r0, {
        [r0.id]: 'matched',
        [r1.id]: 'matched',
        [r2.id]: 'removed',
      }),
    ).toBeUndefined();

    // resolveFocusTargetId uses preferredId if still unmatched, else falls back
    expect(resolveFocusTargetId(page, r1.id, { [r0.id]: 'removed' })).toBe(
      r1.id,
    );
    expect(
      resolveFocusTargetId(page, r1.id, {
        [r0.id]: 'removed',
        [r1.id]: 'matched',
        [page.leftItems[0].id]: 'removed',
      }),
    ).toBe(page.leftItems[1].id);
  });
});

describe('isPreviewMode', () => {
  it('returns true only when preview=1 query param is present', () => {
    const originalUrl = window.location.href;
    window.history.replaceState({}, '', '/?preview=1');
    expect(isPreviewMode()).toBe(true);

    window.history.replaceState({}, '', '/?preview=0');
    expect(isPreviewMode()).toBe(false);

    window.history.replaceState({}, '', originalUrl);
  });
});
