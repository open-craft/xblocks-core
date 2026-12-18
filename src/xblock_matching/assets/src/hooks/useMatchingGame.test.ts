import { describe, expect, it, vi } from 'vitest';
import type { Pair } from '../types';
import { buildPages } from './useMatchingGame';

const samplePairs: Pair[] = Array.from({ length: 7 }, (_, i) => ({
  key: `pair-${i + 1}`,
  left: { text: `Term ${i + 1}` },
  right: { text: `Definition ${i + 1}` },
}));

describe('buildPages', () => {
  it('returns an empty array for empty pairs', () => {
    expect(buildPages([], true)).toEqual([]);
  });

  it('paginates pairs five per page, preserving order when unshuffled', () => {
    const pages = buildPages(samplePairs, false);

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

  it('shuffles the columns of each page independently, keeping pages in authored order', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);

    const pages = buildPages(samplePairs, true);

    expect(pages).toHaveLength(2);
    expect(pages[0].pairs).toEqual(samplePairs.slice(0, 5));
    expect(pages[1].pairs).toEqual(samplePairs.slice(5, 7));
    // Fisher-Yates with Math.random() = 0 rotates each column by one.
    expect(pages[0].leftItems.map((i) => i.text)).toEqual([
      'Term 2',
      'Term 3',
      'Term 4',
      'Term 5',
      'Term 1',
    ]);
    expect(pages[0].rightItems.map((i) => i.text)).toEqual([
      'Definition 2',
      'Definition 3',
      'Definition 4',
      'Definition 5',
      'Definition 1',
    ]);
    expect(pages[1].leftItems.map((i) => i.text)).toEqual(['Term 7', 'Term 6']);
  });
});
