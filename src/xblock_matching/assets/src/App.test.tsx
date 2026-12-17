import { type ComponentProps } from 'react';
import {
  act,
  fireEvent,
  mockRuntime,
  render,
  screen,
  waitFor,
} from '@opencraft/xblock-react-utils/testing';
import * as xblockReactUtils from '@opencraft/xblock-react-utils';
import userEvent from '@testing-library/user-event';
import { ResponsiveContext } from '@openedx/paragon';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import type { Pair } from './types';

vi.mock('@opencraft/xblock-react-utils', async (importOriginal) => {
  const actual =
    await importOriginal<typeof import('@opencraft/xblock-react-utils')>();
  return {
    ...actual,
    callServer: vi.fn(),
  };
});

const callServerMock = vi.mocked(xblockReactUtils.callServer);

const basePairs: Pair[] = [
  { key: '1', left: { text: 'Apple' }, right: { text: 'A fruit' } },
  { key: '2', left: { text: 'Ball' }, right: { text: 'A toy' } },
  { key: '3', left: { text: 'Cat' }, right: { text: 'A pet' } },
];

const multiPagePairs: Pair[] = Array.from({ length: 7 }, (_, i) => ({
  key: `mp-${i + 1}`,
  left: { text: `Term ${i + 1}` },
  right: { text: `Def ${i + 1}` },
}));

type AppProps = Partial<ComponentProps<typeof App>>;

const renderApp = (props: AppProps = {}, useRuntime = true) => {
  const runtime = mockRuntime();
  const element = document.createElement('div');
  const tree = (
    <ResponsiveContext.Provider value={{ width: 1200 }}>
      <App
        pairs={basePairs}
        displayName="Vocabulary Match"
        isShuffled={false}
        hasTimer={true}
        {...props}
      />
    </ResponsiveContext.Provider>
  );

  const view = render(
    useRuntime ? (
      <xblockReactUtils.RuntimeContext.Provider value={{ runtime, element }}>
        {tree}
      </xblockReactUtils.RuntimeContext.Provider>
    ) : (
      tree
    ),
  );
  return { ...view, runtime };
};

const liveRegion = () => screen.getByRole('alert');
const announced = (text: RegExp | string) =>
  waitFor(() => expect(liveRegion()).toHaveTextContent(text), {
    timeout: 2000,
  });

const finishAnimations = (buttons: HTMLElement[]) => {
  for (const button of buttons) {
    fireEvent.animationEnd(button);
  }
};

describe('App', () => {
  afterEach(() => {
    vi.useRealTimers();
    callServerMock.mockReset();
    vi.restoreAllMocks();
    window.history.replaceState({}, '', '/');
  });

  it('renders start screen with title, prompt, start button, and help button', async () => {
    renderApp();

    expect(
      screen.queryByRole('region', { name: 'Matching game' }),
    ).not.toBeNull();
    expect(
      screen.queryByRole('heading', { level: 3, name: 'Vocabulary Match' }),
    ).not.toBeNull();
    expect(
      screen.queryByRole('heading', {
        level: 3,
        name: 'Match each term with the correct definition',
      }),
    ).not.toBeNull();
    expect(screen.getByRole('button', { name: 'Start' })).toBeEnabled();
    expect(screen.queryByRole('button', { name: 'Help' })).not.toBeNull();
    expect(screen.queryByLabelText('Elapsed time')).toBeNull();

    await announced('Matching game. Press Start to begin.');
  });

  it('disables the Start button when pairs is empty', async () => {
    renderApp({ pairs: [] });

    const startBtn = screen.getByRole('button', { name: 'Start' });
    expect(startBtn).toBeDisabled();

    await userEvent.click(startBtn);
    expect(screen.queryByRole('group', { name: 'Terms' })).toBeNull();
  });

  it('starts the game, shows columns and timer, and focuses the first item', async () => {
    renderApp();

    await userEvent.click(screen.getByRole('button', { name: 'Start' }));

    expect(screen.queryByRole('group', { name: 'Terms' })).not.toBeNull();
    expect(screen.queryByRole('group', { name: 'Definitions' })).not.toBeNull();
    expect(
      screen.getByRole('timer', { name: 'Elapsed time' }),
    ).toHaveTextContent('0:00');
    expect(screen.queryByRole('progressbar')).toBeNull();

    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Apple' })).toHaveFocus(),
    );
  });

  it('supports selecting, deselecting, and switching within the same column', async () => {
    renderApp();
    await userEvent.click(screen.getByRole('button', { name: 'Start' }));

    const apple = screen.getByRole('button', { name: 'Apple' });
    const ball = screen.getByRole('button', { name: 'Ball' });

    await userEvent.click(apple);
    expect(apple).toHaveAttribute('aria-pressed', 'true');
    expect(apple).toHaveClass('active');

    await userEvent.click(apple);
    expect(apple).toHaveAttribute('aria-pressed', 'false');
    expect(apple).not.toHaveClass('active');

    await userEvent.click(apple);
    await userEvent.click(ball);
    expect(apple).toHaveAttribute('aria-pressed', 'false');
    expect(ball).toHaveAttribute('aria-pressed', 'true');
  });

  it('marks incorrect matches, announces, and resets after CSS animation ends', () => {
    vi.useFakeTimers();
    renderApp();

    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    const apple = screen.getByRole('button', { name: 'Apple' });
    const toy = screen.getByRole('button', { name: 'A toy' });

    fireEvent.click(apple);
    fireEvent.click(toy);

    expect(apple).toHaveClass('matching-item-incorrect');
    expect(toy).toHaveClass('matching-item-incorrect');

    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(liveRegion()).toHaveTextContent('Incorrect match. Try again.');

    finishAnimations([apple, toy]);
    expect(apple).not.toHaveClass('matching-item-incorrect');
    expect(toy).not.toHaveClass('matching-item-incorrect');
  });

  it('marks correct matches, announces, removes cards on animation end, and moves focus', () => {
    vi.useFakeTimers();
    renderApp();

    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    const apple = screen.getByRole('button', { name: 'Apple' });
    const fruit = screen.getByRole('button', { name: 'A fruit' });

    fireEvent.click(apple);
    fireEvent.click(fruit);

    expect(apple).toHaveClass('matching-item-matched');
    expect(fruit).toHaveClass('matching-item-matched');
    expect(apple).toHaveAttribute('aria-disabled', 'true');

    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(liveRegion()).toHaveTextContent('Correct match!');

    finishAnimations([apple, fruit]);
    expect(screen.queryByRole('button', { name: 'Apple' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'A fruit' })).toBeNull();
    expect(screen.getByRole('button', { name: 'A toy' })).toHaveFocus();
  });

  it('supports duplicate terms and duplicate definitions', () => {
    const duplicatePairs: Pair[] = [
      { key: 'd1', left: { text: 'Bank' }, right: { text: 'Money' } },
      { key: 'd2', left: { text: 'Bank' }, right: { text: 'River' } },
      { key: 'd3', left: { text: 'Spring' }, right: { text: 'Season' } },
      { key: 'd4', left: { text: 'Autumn' }, right: { text: 'Season' } },
    ];

    renderApp({ pairs: duplicatePairs, hasTimer: false });
    fireEvent.click(screen.getByRole('button', { name: 'Start' }));

    const banks = screen.getAllByRole('button', { name: 'Bank' });
    const river = screen.getByRole('button', { name: 'River' });
    // Match first "Bank" with second Bank's definition "River"
    fireEvent.click(banks[0]);
    fireEvent.click(river);
    expect(banks[0]).toHaveClass('matching-item-matched');

    // Match second "Bank" with first Bank's definition "Money"
    const money = screen.getByRole('button', { name: 'Money' });
    fireEvent.click(banks[1]);
    fireEvent.click(money);
    expect(banks[1]).toHaveClass('matching-item-matched');

    // Match duplicate definitions
    const seasons = screen.getAllByRole('button', { name: 'Season' });
    const spring = screen.getByRole('button', { name: 'Spring' });
    const autumn = screen.getByRole('button', { name: 'Autumn' });
    fireEvent.click(spring);
    fireEvent.click(seasons[1]);
    fireEvent.click(autumn);
    fireEvent.click(seasons[0]);

    finishAnimations([
      banks[0],
      river,
      banks[1],
      money,
      spring,
      seasons[1],
      autumn,
      seasons[0],
    ]);

    expect(
      screen.queryByRole('heading', { name: 'Congratulations!' }),
    ).not.toBeNull();
    expect(
      screen.queryByText(/You successfully matched all items\./),
    ).not.toBeNull();
  });

  it('paginates every 5 pairs, updates ProgressRing, and advances to page 2', async () => {
    vi.useFakeTimers();
    callServerMock.mockResolvedValue({ new_time: 10, prev_best_time: null });

    renderApp({ pairs: multiPagePairs, hasTimer: true });
    fireEvent.click(screen.getByRole('button', { name: 'Start' }));

    expect(
      screen.getByRole('progressbar', { name: 'Page 1 of 2' }),
    ).toHaveTextContent('1/2');
    expect(screen.queryByRole('button', { name: 'Term 6' })).toBeNull();

    const page1Buttons: HTMLElement[] = [];
    for (let i = 1; i <= 5; i++) {
      const term = screen.getByRole('button', { name: `Term ${i}` });
      const def = screen.getByRole('button', { name: `Def ${i}` });
      fireEvent.click(term);
      fireEvent.click(def);
      page1Buttons.push(term, def);
    }

    finishAnimations(page1Buttons);

    expect(
      screen.getByRole('progressbar', { name: 'Page 2 of 2' }),
    ).toHaveTextContent('2/2');
    expect(screen.queryByRole('button', { name: 'Term 6' })).not.toBeNull();
    expect(screen.queryByRole('button', { name: 'Term 7' })).not.toBeNull();

    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(liveRegion()).toHaveTextContent('Page 2 of 2');
    expect(screen.getByRole('button', { name: 'Term 6' })).toHaveFocus();

    // Complete page 2
    const term6 = screen.getByRole('button', { name: 'Term 6' });
    const def6 = screen.getByRole('button', { name: 'Def 6' });
    const term7 = screen.getByRole('button', { name: 'Term 7' });
    const def7 = screen.getByRole('button', { name: 'Def 7' });
    fireEvent.click(term6);
    fireEvent.click(def6);
    fireEvent.click(term7);
    fireEvent.click(def7);

    await act(async () => {
      finishAnimations([term6, def6, term7, def7]);
    });

    expect(callServerMock).toHaveBeenCalledTimes(1);
    expect(
      screen.queryByRole('heading', { name: 'Congratulations!' }),
    ).not.toBeNull();
  });

  it('submits completion time and handles new best, slower time, and Play again', async () => {
    vi.useFakeTimers();
    const singlePair: Pair[] = [
      { key: '1', left: { text: 'One' }, right: { text: '1' } },
    ];
    callServerMock
      .mockResolvedValueOnce({ new_time: 5, prev_best_time: null })
      .mockResolvedValueOnce({ new_time: 8, prev_best_time: 5 });

    renderApp({ pairs: singlePair, hasTimer: true });
    fireEvent.click(screen.getByRole('button', { name: 'Start' }));

    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(screen.getByLabelText('Elapsed time')).toHaveTextContent('0:05');

    const one = screen.getByRole('button', { name: 'One' });
    const num1 = screen.getByRole('button', { name: '1' });
    fireEvent.click(one);
    fireEvent.click(num1);

    await act(async () => {
      finishAnimations([one, num1]);
    });

    expect(callServerMock).toHaveBeenCalledWith({
      url: '/handler/complete_matching_game',
      data: { new_time: 5 },
    });
    expect(screen.queryByText('A new personal best!')).not.toBeNull();
    expect(screen.queryByText('0:05')).not.toBeNull();

    // Play again and finish slower
    fireEvent.click(screen.getByRole('button', { name: 'Play again' }));
    expect(
      screen.getByRole('timer', { name: 'Elapsed time' }),
    ).toHaveTextContent('0:00');

    act(() => {
      vi.advanceTimersByTime(8000);
    });
    const oneAgain = screen.getByRole('button', { name: 'One' });
    const num1Again = screen.getByRole('button', { name: '1' });
    fireEvent.click(oneAgain);
    fireEvent.click(num1Again);

    await act(async () => {
      finishAnimations([oneAgain, num1Again]);
    });

    expect(screen.queryByText('Your personal best')).not.toBeNull();
    expect(screen.queryByText('0:05')).not.toBeNull();
    expect(
      screen.getByText(/You completed the matching game in/),
    ).toHaveTextContent('You completed the matching game in 0:08');
  });

  it('skips server submission in preview mode and falls back cleanly on server error', async () => {
    const singlePair: Pair[] = [
      { key: '1', left: { text: 'One' }, right: { text: '1' } },
    ];
    callServerMock.mockRejectedValue(new Error('Network error'));
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});

    window.history.replaceState({}, '', '/?preview=1');
    const { unmount } = renderApp({ pairs: singlePair, hasTimer: true });
    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    const previewOne = screen.getByRole('button', { name: 'One' });
    const preview1 = screen.getByRole('button', { name: '1' });
    fireEvent.click(previewOne);
    fireEvent.click(preview1);

    await act(async () => {
      finishAnimations([previewOne, preview1]);
    });

    expect(callServerMock).not.toHaveBeenCalled();
    expect(screen.queryByText('A new personal best!')).not.toBeNull();
    unmount();

    // Now non-preview mode with server error
    window.history.replaceState({}, '', '/');
    renderApp({ pairs: singlePair, hasTimer: true });
    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    const errOne = screen.getByRole('button', { name: 'One' });
    const err1 = screen.getByRole('button', { name: '1' });
    fireEvent.click(errOne);
    fireEvent.click(err1);

    await act(async () => {
      finishAnimations([errOne, err1]);
    });

    expect(callServerMock).toHaveBeenCalledTimes(1);
    expect(consoleErrorSpy).toHaveBeenCalled();
    expect(
      screen.queryByRole('heading', { level: 2, name: 'Congratulations!' }),
    ).not.toBeNull();
    expect(
      screen.getByText(/You completed the matching game in/),
    ).toHaveTextContent('You completed the matching game in 0:00');
    expect(screen.queryByText('A new personal best!')).toBeNull();
  });

  it('keeps an overlapping second incorrect attempt highlighted until its own animation ends', () => {
    renderApp();

    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    const apple = screen.getByRole('button', { name: 'Apple' });
    const toy = screen.getByRole('button', { name: 'A toy' });
    const pet = screen.getByRole('button', { name: 'A pet' });

    fireEvent.click(apple);
    fireEvent.click(toy);
    expect(apple).toHaveClass('matching-item-incorrect');
    expect(toy).toHaveClass('matching-item-incorrect');

    // Re-use Apple in a second incorrect attempt before the first animation finishes.
    fireEvent.click(apple);
    fireEvent.click(pet);
    expect(apple).toHaveClass('matching-item-incorrect');
    expect(pet).toHaveClass('matching-item-incorrect');

    // First attempt's remaining card finishes; second attempt cards stay incorrect.
    finishAnimations([toy]);
    expect(toy).not.toHaveClass('matching-item-incorrect');
    expect(apple).toHaveClass('matching-item-incorrect');
    expect(pet).toHaveClass('matching-item-incorrect');

    // Second attempt's cards finish and reset cleanly.
    finishAnimations([apple, pet]);
    expect(apple).not.toHaveClass('matching-item-incorrect');
    expect(pet).not.toHaveClass('matching-item-incorrect');
  });

  it('alternates incorrect animation class when overlapping wrong pair selects the other column first', () => {
    renderApp();

    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    const apple = screen.getByRole('button', { name: 'Apple' });
    const toy = screen.getByRole('button', { name: 'A toy' });
    const pet = screen.getByRole('button', { name: 'A pet' });

    fireEvent.click(apple);
    fireEvent.click(toy);
    expect(apple).toHaveClass('matching-item-incorrect');
    expect(apple).not.toHaveClass('matching-item-incorrect-alt');

    // Select from the opposite column first so Apple is re-marked without SELECT_ITEM clearing it.
    fireEvent.click(pet);
    fireEvent.click(apple);
    expect(apple).toHaveClass(
      'matching-item-incorrect',
      'matching-item-incorrect-alt',
    );
    expect(pet).toHaveClass('matching-item-incorrect');

    finishAnimations([apple, toy, pet]);
    expect(apple).not.toHaveClass('matching-item-incorrect');
    expect(apple).not.toHaveClass('matching-item-incorrect-alt');
    expect(pet).not.toHaveClass('matching-item-incorrect');
  });

  it('falls back to remaining unmatched item when preferred focus target is matched before removal', () => {
    renderApp();

    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    const apple = screen.getByRole('button', { name: 'Apple' });
    const fruit = screen.getByRole('button', { name: 'A fruit' });
    const ball = screen.getByRole('button', { name: 'Ball' });
    const toy = screen.getByRole('button', { name: 'A toy' });

    // Pair 1 matched; preferred nextFocusId is "A toy".
    fireEvent.click(apple);
    fireEvent.click(fruit);

    // Match Pair 2 (including "A toy") before Pair 1 finishes animating.
    fireEvent.click(ball);
    fireEvent.click(toy);

    finishAnimations([apple, fruit]);

    // Since "A toy" is matched/disabled, focus falls back to remaining unmatched item ("Cat").
    expect(screen.getByRole('button', { name: 'Cat' })).toHaveFocus();
  });

  it('freezes timer on final match during animation and handles ties', async () => {
    vi.useFakeTimers();
    const singlePair: Pair[] = [
      { key: '1', left: { text: 'One' }, right: { text: '1' } },
    ];
    callServerMock.mockResolvedValue({ new_time: 3, prev_best_time: 3 });

    renderApp({ pairs: singlePair, hasTimer: true });
    fireEvent.click(screen.getByRole('button', { name: 'Start' }));

    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(screen.getByRole('timer')).toHaveTextContent('0:03');

    const one = screen.getByRole('button', { name: 'One' });
    const num1 = screen.getByRole('button', { name: '1' });
    fireEvent.click(one);
    fireEvent.click(num1);

    // Advance 2500ms while waiting for CSS animation: timer must remain frozen at 0:03.
    act(() => {
      vi.advanceTimersByTime(2500);
    });
    expect(screen.getByRole('timer')).toHaveTextContent('0:03');

    await act(async () => {
      finishAnimations([one, num1]);
    });

    expect(callServerMock).toHaveBeenCalledWith({
      url: '/handler/complete_matching_game',
      data: { new_time: 3 },
    });
    expect(screen.queryByText('Your personal best')).not.toBeNull();
  });

  it('waits for all matched items on the page to finish animating before completing or advancing', async () => {
    const twoPairs: Pair[] = [
      { key: '1', left: { text: 'Apple' }, right: { text: 'A fruit' } },
      { key: '2', left: { text: 'Ball' }, right: { text: 'A toy' } },
    ];

    renderApp({ pairs: twoPairs, hasTimer: false });
    fireEvent.click(screen.getByRole('button', { name: 'Start' }));

    const apple = screen.getByRole('button', { name: 'Apple' });
    const fruit = screen.getByRole('button', { name: 'A fruit' });
    const ball = screen.getByRole('button', { name: 'Ball' });
    const toy = screen.getByRole('button', { name: 'A toy' });

    fireEvent.click(apple);
    fireEvent.click(fruit);
    fireEvent.click(ball);
    fireEvent.click(toy);

    // Final pair finishes first; earlier pair is still animating, so game must not end yet.
    finishAnimations([ball, toy]);
    expect(
      screen.queryByRole('heading', { name: 'Congratulations!' }),
    ).toBeNull();

    // Only one item of Pair 1 finishes; still waiting for the remaining item.
    finishAnimations([apple]);
    expect(
      screen.queryByRole('heading', { name: 'Congratulations!' }),
    ).toBeNull();

    // Last item finishes -> game completes.
    finishAnimations([fruit]);
    expect(
      screen.queryByRole('heading', { name: 'Congratulations!' }),
    ).not.toBeNull();
  });

  it('supports definition-first matching including duplicate terms and untimed mode', () => {
    const duplicatePairs: Pair[] = [
      { key: 'd1', left: { text: 'Bank' }, right: { text: 'Money' } },
      { key: 'd2', left: { text: 'Bank' }, right: { text: 'River' } },
    ];

    renderApp({ pairs: duplicatePairs, hasTimer: false, displayName: '' });
    expect(
      screen.queryByRole('heading', { level: 3, name: 'Matching' }),
    ).not.toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    expect(screen.queryByRole('timer')).toBeNull();

    const banks = screen.getAllByRole('button', { name: 'Bank' });
    const river = screen.getByRole('button', { name: 'River' });
    const money = screen.getByRole('button', { name: 'Money' });
    // Select definition first, then matching duplicate term.
    fireEvent.click(river);
    fireEvent.click(banks[0]);
    expect(banks[0]).toHaveClass('matching-item-matched');

    fireEvent.click(money);
    fireEvent.click(banks[1]);

    finishAnimations([banks[0], river, banks[1], money]);

    expect(callServerMock).not.toHaveBeenCalled();
    expect(
      screen.queryByText(/You successfully matched all items\./),
    ).not.toBeNull();
  });

  it('resets multi-page progress ring, reshuffles on Play again, and cancels queued end announcement', async () => {
    vi.useFakeTimers();
    callServerMock.mockResolvedValue({ new_time: 5, prev_best_time: null });

    renderApp({ pairs: multiPagePairs, hasTimer: true, isShuffled: false });
    fireEvent.click(screen.getByRole('button', { name: 'Start' }));

    const page1Buttons: HTMLElement[] = [];
    for (let i = 1; i <= 5; i++) {
      const term = screen.getByRole('button', { name: `Term ${i}` });
      const def = screen.getByRole('button', { name: `Def ${i}` });
      fireEvent.click(term);
      fireEvent.click(def);
      page1Buttons.push(term, def);
    }
    finishAnimations(page1Buttons);

    expect(
      screen.getByRole('progressbar', { name: 'Page 2 of 2' }),
    ).toHaveTextContent('2/2');

    const term6 = screen.getByRole('button', { name: 'Term 6' });
    const def6 = screen.getByRole('button', { name: 'Def 6' });
    const term7 = screen.getByRole('button', { name: 'Term 7' });
    const def7 = screen.getByRole('button', { name: 'Def 7' });
    fireEvent.click(term6);
    fireEvent.click(def6);
    fireEvent.click(term7);
    fireEvent.click(def7);

    await act(async () => {
      finishAnimations([term6, def6, term7, def7]);
    });

    // Click Play again before the 300ms announcement debounce completes.
    fireEvent.click(screen.getByRole('button', { name: 'Play again' }));
    expect(
      screen.getByRole('progressbar', { name: 'Page 1 of 2' }),
    ).toHaveTextContent('1/2');
    expect(screen.queryByRole('button', { name: 'Term 1' })).not.toBeNull();

    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(liveRegion()).not.toHaveTextContent(
      'Congratulations! You matched all items.',
    );
  });

  it('does not steal focus from an external element outside a ShadowRoot during card removal', async () => {
    const { createRoot } = await import('react-dom/client');
    const { IntlProvider } = await import('react-intl');

    const container = document.createElement('div');
    const externalButton = document.createElement('button');
    externalButton.textContent = 'Next Unit';
    const shadowHost = document.createElement('div');
    container.appendChild(externalButton);
    container.appendChild(shadowHost);
    document.body.appendChild(container);

    const shadowRoot = shadowHost.attachShadow({ mode: 'open' });
    const mountNode = document.createElement('div');
    shadowRoot.appendChild(mountNode);

    const root = createRoot(mountNode);
    await act(async () => {
      root.render(
        <IntlProvider locale="en" defaultLocale="en">
          <ResponsiveContext.Provider value={{ width: 1200 }}>
            <App
              pairs={basePairs}
              displayName="Shadow Test"
              isShuffled={false}
              hasTimer={false}
            />
          </ResponsiveContext.Provider>
        </IntlProvider>,
      );
    });

    const getShadowButton = (name: string) =>
      Array.from(shadowRoot.querySelectorAll('button')).find(
        (btn) => btn.textContent?.trim() === name,
      )!;

    await act(async () => {
      fireEvent.click(getShadowButton('Start'));
    });

    const apple = getShadowButton('Apple');
    const fruit = getShadowButton('A fruit');
    await act(async () => {
      fireEvent.click(apple);
    });
    await act(async () => {
      fireEvent.click(fruit);
    });
    expect(apple).toHaveClass('matching-item-matched');

    // Move focus outside the ShadowRoot before the removal animation finishes.
    externalButton.focus();
    expect(document.activeElement).toBe(externalButton);

    await act(async () => {
      finishAnimations([apple, fruit]);
    });

    expect(
      Array.from(shadowRoot.querySelectorAll('button')).find(
        (btn) => btn.textContent?.trim() === 'Apple',
      ),
    ).toBeUndefined();
    expect(document.activeElement).toBe(externalButton);
    expect(shadowRoot.activeElement).toBeNull();

    await act(async () => {
      root.unmount();
    });
    container.remove();
  });
});
