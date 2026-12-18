import { useCallback, useEffect, useReducer, useRef } from 'react';
import { useIntl } from 'react-intl';
import { callServer, useHandlerUrl } from '@opencraft/xblock-react-utils';

import messages from '../messages';
import type {
  CompleteGameResponse,
  CompletionState,
  GamePhase,
  MatchAttempt,
  MatchingPage,
  PageItem,
  Pair,
} from '../types';
import { useStopwatch } from './useStopwatch';

const MATCHES_PER_PAGE = 5;

/** Return a shuffled copy of `items` (Fisher-Yates algorithm); the input is not modified. */
function shuffle<T>(items: readonly T[]): T[] {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Split the pairs, in authored order, into pages of `MATCHES_PER_PAGE`, each
 * with a column of terms (left) and a column of definitions (right). When
 * `isShuffled` is set, the two columns of each page are shuffled independently;
 * which pairs land on which page never changes. Item ids include the pair key
 * and position, so they stay unique even when texts repeat.
 */
export function buildPages(
  pairs: readonly Pair[],
  isShuffled: boolean,
): MatchingPage[] {
  const pages: MatchingPage[] = [];

  for (let i = 0; i < pairs.length; i += MATCHES_PER_PAGE) {
    const slice = pairs.slice(i, i + MATCHES_PER_PAGE);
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

/** Whether the block is shown in a Studio preview (`?preview=1`), where scores are not saved. */
function isPreviewMode(): boolean {
  return new URLSearchParams(window.location.search).get('preview') === '1';
}

/**
 * Send the completion time to the block's handler and return its response,
 * which includes the learner's previous best time. If the request fails, the
 * error is logged and the local time is returned with `saveFailed` set, so the
 * end screen can still show the result.
 */
async function saveCompletionTime(
  url: string,
  seconds: number,
): Promise<CompletionState> {
  try {
    const result = await callServer<CompleteGameResponse, { new_time: number }>(
      { url, data: { new_time: seconds } },
    );
    return { result, saveFailed: false };
  } catch (error) {
    console.error('Failed to submit score:', error);
    return {
      result: { new_time: seconds, prev_best_time: null },
      saveFailed: true,
    };
  }
}

interface GameState {
  phase: GamePhase;
  pages: MatchingPage[];
  pageIndex: number;
  /** Pairs of the current page that have not been matched yet. */
  remainingPairs: Pair[];
  /** Item ids of the current page that have been matched. */
  matchedItemIds: string[];
  completion: CompletionState;
}

type GameAction =
  | { type: 'START'; pages: MatchingPage[] }
  | { type: 'MATCH'; pairIndex: number; itemIds: [string, string] }
  | { type: 'NEXT_PAGE' }
  | { type: 'FINISH'; completion: CompletionState };

const INITIAL_STATE: GameState = {
  phase: 'start',
  pages: [],
  pageIndex: 0,
  remainingPairs: [],
  matchedItemIds: [],
  completion: { result: null, saveFailed: false },
};

/**
 * Apply a game action:
 * - `START` resets everything and begins on the first page.
 * - `MATCH` removes the matched pair from the page's remaining pairs and
 *   records its two cards as matched.
 * - `NEXT_PAGE` moves to the next page and resets the per-page state.
 * - `FINISH` ends the game with the given completion result.
 */
function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START':
      return {
        ...INITIAL_STATE,
        phase: 'playing',
        pages: action.pages,
        remainingPairs: action.pages[0]?.pairs ?? [],
      };

    case 'MATCH':
      return {
        ...state,
        remainingPairs: state.remainingPairs.filter(
          (_, index) => index !== action.pairIndex,
        ),
        matchedItemIds: [...state.matchedItemIds, ...action.itemIds],
      };

    case 'NEXT_PAGE': {
      const pageIndex = state.pageIndex + 1;
      return {
        ...state,
        pageIndex,
        remainingPairs: state.pages[pageIndex]?.pairs ?? [],
        matchedItemIds: [],
      };
    }

    case 'FINISH':
      return { ...state, phase: 'end', completion: action.completion };
  }
}

export interface MatchingGame {
  phase: GamePhase;
  /** Page being played; undefined before the first start. */
  currentPage: MatchingPage | undefined;
  pageIndex: number;
  totalPages: number;
  remainingPairs: Pair[];
  matchedItemIds: string[];
  elapsedSeconds: number;
  completion: CompletionState;
  /** Start, or restart, the game from the first page. */
  startGame: () => void;
  /** Report a term/definition attempt from the board. */
  recordAttempt: (attempt: MatchAttempt) => void;
  /** Report that every card on the current page has animated out. */
  completePage: () => void;
}

interface UseMatchingGameOptions {
  pairs: Pair[];
  isShuffled: boolean;
  hasTimer: boolean;
  announce: (message: string) => void;
  clearAnnouncement: () => void;
}

/**
 * Game-level state for the matching block: phase, pagination, matched pairs,
 * timing and completion. Interaction within a page (selection, feedback,
 * animations, focus) is owned by `MatchingBoard`.
 */
export function useMatchingGame({
  pairs,
  isShuffled,
  hasTimer,
  announce,
  clearAnnouncement,
}: UseMatchingGameOptions): MatchingGame {
  const { formatMessage } = useIntl();
  const completeGameUrl = useHandlerUrl('complete_matching_game');
  const [state, dispatch] = useReducer(gameReducer, INITIAL_STATE);
  // Incremented on every start. Used to ignore late completion from a previous run.
  const runIdRef = useRef(0);

  const currentPage = state.pages[state.pageIndex];
  const isLastPage = state.pageIndex + 1 >= state.pages.length;
  const isAllMatched = isLastPage && state.remainingPairs.length === 0;

  // Freeze the clock on the final match, while the last cards animate out.
  const {
    seconds: elapsedSeconds,
    reset: resetStopwatch,
    getSeconds,
  } = useStopwatch(state.phase === 'playing' && hasTimer && !isAllMatched);

  // Announce page transitions after advancing past the first page.
  useEffect(() => {
    if (state.phase !== 'playing' || state.pageIndex === 0) return;
    announce(
      formatMessage(messages.pageAnnouncement, {
        current: state.pageIndex + 1,
        total: state.pages.length,
      }),
    );
  }, [
    announce,
    formatMessage,
    state.pageIndex,
    state.pages.length,
    state.phase,
  ]);

  /**
   * Start a new run - reset the pages & the timer and clear pending announcements.
   * Bump the run id to ignore the in-flight completion from the previous run.
   */
  const startGame = useCallback(() => {
    if (pairs.length === 0) return;
    runIdRef.current += 1;
    clearAnnouncement();
    resetStopwatch();
    dispatch({ type: 'START', pages: buildPages(pairs, isShuffled) });
  }, [clearAnnouncement, isShuffled, pairs, resetStopwatch]);

  /**
   * Handle an attempt reported by the board: announce whether it was correct,
   * and record correct matches. Wrong guesses don't change game state.
   */
  const recordAttempt = useCallback(
    (attempt: MatchAttempt) => {
      if (attempt.correct) {
        dispatch({
          type: 'MATCH',
          pairIndex: attempt.pairIndex,
          itemIds: attempt.itemIds,
        });
        announce(formatMessage(messages.correctMatch));
      } else {
        announce(formatMessage(messages.incorrectMatch));
      }
    },
    [announce, formatMessage],
  );

  /**
   * End the game and show the end screen. Untimed games finish right away.
   * Timed games save the elapsed time. Skipped in "Preview" page. The result is
   * skipped if the learner has restarted in the meantime.
   */
  const finishGame = useCallback(() => {
    const runId = runIdRef.current;
    const finish = (completion: CompletionState) => {
      if (runId !== runIdRef.current) return;
      dispatch({ type: 'FINISH', completion });
      announce(formatMessage(messages.gameCompleted));
    };

    if (!hasTimer) {
      finish({ result: null, saveFailed: false });
      return;
    }
    const seconds = getSeconds();
    if (isPreviewMode() || !completeGameUrl) {
      finish({
        result: { new_time: seconds, prev_best_time: null },
        saveFailed: false,
      });
      return;
    }
    void saveCompletionTime(completeGameUrl, seconds).then(finish);
  }, [announce, completeGameUrl, formatMessage, hasTimer, getSeconds]);

  /** Move to the next page, or finish the game after the last page. */
  const completePage = useCallback(() => {
    if (isLastPage) {
      finishGame();
    } else {
      dispatch({ type: 'NEXT_PAGE' });
    }
  }, [finishGame, isLastPage]);

  return {
    phase: state.phase,
    currentPage,
    pageIndex: state.pageIndex,
    totalPages: state.pages.length,
    remainingPairs: state.remainingPairs,
    matchedItemIds: state.matchedItemIds,
    elapsedSeconds,
    completion: state.completion,
    startGame,
    recordAttempt,
    completePage,
  };
}
