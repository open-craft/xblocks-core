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

  it('renders start screen with title, prompt, and start button, without the footer', async () => {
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
    expect(screen.queryByRole('button', { name: 'Help' })).toBeNull();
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

  it('announces correct and incorrect matches', () => {
    vi.useFakeTimers();
    renderApp();
    fireEvent.click(screen.getByRole('button', { name: 'Start' }));

    const apple = screen.getByRole('button', { name: 'Apple' });
    fireEvent.click(apple);
    fireEvent.click(screen.getByRole('button', { name: 'A toy' }));
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(liveRegion()).toHaveTextContent('Incorrect match. Try again.');

    fireEvent.click(apple);
    fireEvent.click(screen.getByRole('button', { name: 'A fruit' }));
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(liveRegion()).toHaveTextContent('Correct match!');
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

  it('freezes the timer on the final match while the cards animate out', async () => {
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

  it('submits the elapsed time, falls back on a server error, or skips the server in preview mode', async () => {
    vi.useFakeTimers();
    const singlePair: Pair[] = [
      { key: '1', left: { text: 'One' }, right: { text: '1' } },
    ];
    callServerMock.mockResolvedValue({ new_time: 5, prev_best_time: null });

    const playOnePair = async (seconds: number) => {
      fireEvent.click(screen.getByRole('button', { name: 'Start' }));
      act(() => {
        vi.advanceTimersByTime(seconds * 1000);
      });
      const one = screen.getByRole('button', { name: 'One' });
      const num1 = screen.getByRole('button', { name: '1' });
      fireEvent.click(one);
      fireEvent.click(num1);
      await act(async () => {
        finishAnimations([one, num1]);
      });
    };

    const { unmount } = renderApp({ pairs: singlePair, hasTimer: true });
    await playOnePair(5);
    expect(callServerMock).toHaveBeenCalledWith({
      url: '/handler/complete_matching_game',
      data: { new_time: 5 },
    });
    expect(screen.queryByText('A new personal best!')).not.toBeNull();
    unmount();

    // A failed save still ends the game, without claiming a personal best.
    vi.spyOn(console, 'error').mockImplementation(() => {});
    callServerMock.mockRejectedValueOnce(new Error('Network error'));
    const failed = renderApp({ pairs: singlePair, hasTimer: true });
    await playOnePair(3);
    expect(
      screen.getByText(/You completed the matching game in/),
    ).toHaveTextContent('You completed the matching game in 0:03');
    expect(screen.queryByText('A new personal best!')).toBeNull();
    failed.unmount();
    callServerMock.mockClear();

    window.history.replaceState({}, '', '/?preview=1');
    renderApp({ pairs: singlePair, hasTimer: true });
    await playOnePair(2);
    expect(callServerMock).not.toHaveBeenCalled();
    expect(screen.queryByText('A new personal best!')).not.toBeNull();
    expect(screen.queryByText('0:02')).not.toBeNull();
  });

  it('runs untimed games without a timer or server submission', () => {
    renderApp({
      pairs: [{ key: '1', left: { text: 'One' }, right: { text: '1' } }],
      hasTimer: false,
      displayName: '',
    });
    expect(
      screen.queryByRole('heading', { level: 3, name: 'Matching' }),
    ).not.toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    expect(screen.queryByRole('timer')).toBeNull();

    const one = screen.getByRole('button', { name: 'One' });
    const num1 = screen.getByRole('button', { name: '1' });
    fireEvent.click(one);
    fireEvent.click(num1);
    finishAnimations([one, num1]);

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
      screen.getByRole('timer', { name: 'Elapsed time' }),
    ).toHaveTextContent('0:00');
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
});
