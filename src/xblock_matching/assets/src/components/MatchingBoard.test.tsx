import { useState } from 'react';
import {
  act,
  fireEvent,
  render,
  screen,
} from '@opencraft/xblock-react-utils/testing';
import { ResponsiveContext } from '@openedx/paragon';
import { describe, expect, it, vi } from 'vitest';
import { buildPages } from '../hooks/useMatchingGame';
import type { MatchAttempt, MatchingPage, Pair } from '../types';
import MatchingBoard from './MatchingBoard';

const basePairs: Pair[] = [
  { key: '1', left: { text: 'Apple' }, right: { text: 'A fruit' } },
  { key: '2', left: { text: 'Ball' }, right: { text: 'A toy' } },
  { key: '3', left: { text: 'Cat' }, right: { text: 'A pet' } },
];

interface HarnessProps {
  page: MatchingPage;
  onAttempt: (attempt: MatchAttempt) => void;
  onPageCleared: () => void;
}

/** Minimal stand-in for the game: persists correct matches like the engine. */
function Harness({ page, onAttempt, onPageCleared }: HarnessProps) {
  const [remainingPairs, setRemainingPairs] = useState(page.pairs);
  const [matchedItemIds, setMatchedItemIds] = useState<string[]>([]);

  const handleAttempt = (attempt: MatchAttempt) => {
    onAttempt(attempt);
    if (!attempt.correct) return;
    setRemainingPairs((prev) => prev.filter((_, i) => i !== attempt.pairIndex));
    setMatchedItemIds((prev) => [...prev, ...attempt.itemIds]);
  };

  return (
    <ResponsiveContext.Provider value={{ width: 1200 }}>
      <MatchingBoard
        page={page}
        remainingPairs={remainingPairs}
        matchedItemIds={matchedItemIds}
        onAttempt={handleAttempt}
        onPageCleared={onPageCleared}
      />
    </ResponsiveContext.Provider>
  );
}

const setup = (pairs: Pair[] = basePairs) => {
  const page = buildPages(pairs, false)[0];
  const onAttempt = vi.fn();
  const onPageCleared = vi.fn();
  render(
    <Harness page={page} onAttempt={onAttempt} onPageCleared={onPageCleared} />,
  );
  const button = (name: string) => screen.getByRole('button', { name });
  return { page, onAttempt, onPageCleared, button };
};

describe('MatchingBoard', () => {
  it('keeps selection local and does not report single selections', () => {
    const { onAttempt, button } = setup();

    fireEvent.click(button('Apple'));
    expect(button('Apple')).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(button('Ball'));
    expect(button('Apple')).toHaveAttribute('aria-pressed', 'false');
    expect(button('Ball')).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(button('Ball'));
    expect(button('Ball')).toHaveAttribute('aria-pressed', 'false');

    expect(onAttempt).not.toHaveBeenCalled();
  });

  it('reports an incorrect attempt and clears feedback after the animation', () => {
    const { onAttempt, button } = setup();

    fireEvent.click(button('Apple'));
    fireEvent.click(button('A toy'));

    expect(onAttempt).toHaveBeenCalledWith({ correct: false });
    expect(button('Apple')).toHaveClass('matching-item-incorrect');
    expect(button('A toy')).toHaveClass('matching-item-incorrect');

    fireEvent.animationEnd(button('Apple'));
    expect(button('Apple')).not.toHaveClass('matching-item-incorrect');
    expect(button('A toy')).not.toHaveClass('matching-item-incorrect');
  });

  it('clears the red when a card of the wrong pair is selected again', () => {
    const { button } = setup();
    const apple = button('Apple');
    const toy = button('A toy');

    fireEvent.click(apple);
    fireEvent.click(toy);
    fireEvent.click(apple);

    expect(apple).toHaveAttribute('aria-pressed', 'true');
    expect(apple).not.toHaveClass('matching-item-incorrect');
    expect(toy).not.toHaveClass('matching-item-incorrect');
  });

  it('reports a correct attempt with the pair index and the item ids', () => {
    const { page, onAttempt, button } = setup();

    // Definition first.
    fireEvent.click(button('A toy'));
    fireEvent.click(button('Ball'));

    expect(onAttempt).toHaveBeenCalledWith({
      correct: true,
      pairIndex: 1,
      itemIds: [page.leftItems[1].id, page.rightItems[1].id],
    });
    expect(button('Ball')).toHaveClass('matching-item-matched');
  });

  it('accepts duplicate terms and definitions in any combination', () => {
    const { onAttempt } = setup([
      { key: 'd1', left: { text: 'Bank' }, right: { text: 'Money' } },
      { key: 'd2', left: { text: 'Bank' }, right: { text: 'River' } },
      { key: 'd3', left: { text: 'Spring' }, right: { text: 'Season' } },
      { key: 'd4', left: { text: 'Autumn' }, right: { text: 'Season' } },
    ]);
    const banks = screen.getAllByRole('button', { name: 'Bank' });
    const seasons = screen.getAllByRole('button', { name: 'Season' });

    fireEvent.click(banks[0]);
    fireEvent.click(screen.getByRole('button', { name: 'River' }));
    fireEvent.click(banks[1]);
    fireEvent.click(screen.getByRole('button', { name: 'Money' }));
    fireEvent.click(screen.getByRole('button', { name: 'Spring' }));
    fireEvent.click(seasons[1]);
    fireEvent.click(screen.getByRole('button', { name: 'Autumn' }));
    fireEvent.click(seasons[0]);

    expect(onAttempt).toHaveBeenCalledTimes(4);
    for (const [attempt] of onAttempt.mock.calls) {
      expect(attempt).toMatchObject({ correct: true });
    }
  });

  it('ignores clicks on matched cards', () => {
    const { onAttempt, button } = setup();

    fireEvent.click(button('Apple'));
    fireEvent.click(button('A fruit'));
    onAttempt.mockClear();

    fireEvent.click(button('Apple'));
    fireEvent.click(button('A toy'));
    expect(onAttempt).not.toHaveBeenCalled();
  });

  it('calls onPageCleared once, only after every card has animated out', () => {
    const { onPageCleared, button } = setup();
    const cards = ['Apple', 'A fruit', 'Ball', 'A toy', 'Cat', 'A pet'].map(
      button,
    );
    for (let i = 0; i < cards.length; i += 2) {
      fireEvent.click(cards[i]);
      fireEvent.click(cards[i + 1]);
    }

    for (const card of cards.slice(0, -1)) fireEvent.animationEnd(card);
    expect(onPageCleared).not.toHaveBeenCalled();

    fireEvent.animationEnd(cards[cards.length - 1]);
    expect(onPageCleared).toHaveBeenCalledTimes(1);
  });

  it('moves focus to the next card in the column after a matched card is removed', () => {
    const { button } = setup();
    const apple = button('Apple');
    const fruit = button('A fruit');

    fireEvent.click(apple);
    fireEvent.click(fruit);
    fruit.focus();

    fireEvent.animationEnd(apple);
    fireEvent.animationEnd(fruit);
    expect(button('A toy')).toHaveFocus();
  });

  it('moves focus to the card above when none is left below', () => {
    const { button } = setup();
    const cat = button('Cat');

    fireEvent.click(cat);
    fireEvent.click(button('A pet'));
    cat.focus();

    fireEvent.animationEnd(cat);
    expect(button('Ball')).toHaveFocus();
  });

  it('falls back to any unmatched card when the preferred focus target was matched', () => {
    const { button } = setup();
    const apple = button('Apple');
    const fruit = button('A fruit');

    // Preferred target after this match is "A toy"...
    fireEvent.click(apple);
    fireEvent.click(fruit);
    // ...which is matched before the first pair finishes animating.
    fireEvent.click(button('Ball'));
    fireEvent.click(button('A toy'));

    fireEvent.animationEnd(apple);
    fireEvent.animationEnd(fruit);
    expect(button('Cat')).toHaveFocus();
  });

  it('does not take focus back from an element outside its shadow root', async () => {
    const { createRoot } = await import('react-dom/client');
    const { IntlProvider } = await import('react-intl');

    const externalButton = document.createElement('button');
    const shadowHost = document.createElement('div');
    document.body.append(externalButton, shadowHost);
    const mountNode = document.createElement('div');
    shadowHost.attachShadow({ mode: 'open' }).appendChild(mountNode);

    const root = createRoot(mountNode);
    await act(async () => {
      root.render(
        <IntlProvider locale="en" defaultLocale="en">
          <Harness
            page={buildPages(basePairs, false)[0]}
            onAttempt={vi.fn()}
            onPageCleared={vi.fn()}
          />
        </IntlProvider>,
      );
    });

    const shadowButton = (name: string) =>
      Array.from(mountNode.querySelectorAll('button')).find(
        (btn) => btn.textContent?.trim() === name,
      );
    const apple = shadowButton('Apple')!;
    const fruit = shadowButton('A fruit')!;
    await act(async () => {
      fireEvent.click(apple);
    });
    await act(async () => {
      fireEvent.click(fruit);
    });

    externalButton.focus();
    await act(async () => {
      fireEvent.animationEnd(apple);
      fireEvent.animationEnd(fruit);
    });

    expect(shadowButton('Apple')).toBeUndefined();
    expect(document.activeElement).toBe(externalButton);

    await act(async () => {
      root.unmount();
    });
    externalButton.remove();
    shadowHost.remove();
  });
});
