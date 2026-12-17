import { useCallback, useEffect, useMemo, useReducer, useState } from 'react';
import { useIntl } from 'react-intl';
import { callServer, useHandlerUrl } from '@opencraft/xblock-react-utils';

import messages from '../messages';
import type {
  CompleteGameResponse,
  CompletionState,
  FocusRequest,
  GamePhase,
  ItemStatus,
  MatchingPage,
  PageItem,
  Pair,
} from '../types';
import {
  buildPages,
  findNextFocusId,
  isCompletedStatus,
  isPreviewMode,
  resolveFocusTargetId,
} from '../utils';

type InternalPhase = GamePhase | 'submitting';
type StoredItemStatus = 'incorrect' | 'incorrect-alt' | 'matched' | 'removed';

interface GameState {
  phase: InternalPhase;
  pages: MatchingPage[];
  currentPageIndex: number;
  remainingPairs: Pair[];
  selectedItem: PageItem | null;
  itemStatuses: Record<string, StoredItemStatus>;
  pairFocusTargets: Record<string, string>;
  completion: CompletionState;
  focusRequest: FocusRequest | null;
}

type GameAction =
  | { type: 'START_GAME'; pages: MatchingPage[] }
  | { type: 'SELECT_ITEM'; item: PageItem | null }
  | { type: 'MARK_INCORRECT'; ids: [string, string] }
  | {
      type: 'MARK_MATCHED';
      ids: [string, string];
      matchedPairIndex: number;
      clickedItem: PageItem;
    }
  | { type: 'ANIMATION_END'; id: string }
  | { type: 'FINISH_GAME'; completion: CompletionState };

export type MatchingGameState =
  | { phase: 'start'; startGame: () => void }
  | {
      phase: 'playing';
      currentPage: MatchingPage;
      currentPageIndex: number;
      totalPages: number;
      itemStatuses: Record<string, ItemStatus>;
      elapsedSeconds: number;
      focusRequest: FocusRequest | null;
      selectItem: (item: PageItem) => void;
      onItemAnimationEnd: (item: PageItem) => void;
    }
  | {
      phase: 'end';
      completion: CompletionState;
      startGame: () => void;
    };

const INITIAL_STATE: GameState = {
  phase: 'start',
  pages: [],
  currentPageIndex: 0,
  remainingPairs: [],
  selectedItem: null,
  itemStatuses: {},
  pairFocusTargets: {},
  completion: { result: null, saveFailed: false },
  focusRequest: null,
};

function isIncorrectStatus(status: StoredItemStatus | undefined): boolean {
  return status === 'incorrect' || status === 'incorrect-alt';
}

function omitStatus(
  statuses: Record<string, StoredItemStatus>,
  id: string,
): Record<string, StoredItemStatus> {
  if (!(id in statuses)) return statuses;
  const next = { ...statuses };
  delete next[id];
  return next;
}

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START_GAME':
      return {
        ...INITIAL_STATE,
        phase: 'playing',
        pages: action.pages,
        remainingPairs: action.pages[0]?.pairs ?? [],
      };

    case 'SELECT_ITEM': {
      const nextStatuses =
        action.item && isIncorrectStatus(state.itemStatuses[action.item.id])
          ? omitStatus(state.itemStatuses, action.item.id)
          : state.itemStatuses;
      return {
        ...state,
        selectedItem: action.item,
        itemStatuses: nextStatuses,
      };
    }

    case 'MARK_INCORRECT':
      return {
        ...state,
        selectedItem: null,
        itemStatuses: {
          ...state.itemStatuses,
          [action.ids[0]]:
            state.itemStatuses[action.ids[0]] === 'incorrect'
              ? 'incorrect-alt'
              : 'incorrect',
          [action.ids[1]]:
            state.itemStatuses[action.ids[1]] === 'incorrect'
              ? 'incorrect-alt'
              : 'incorrect',
        },
      };

    case 'MARK_MATCHED': {
      const nextStatuses: Record<string, StoredItemStatus> = {
        ...state.itemStatuses,
        [action.ids[0]]: 'matched',
        [action.ids[1]]: 'matched',
      };
      const currentPage = state.pages[state.currentPageIndex];
      const preferredFocusId = currentPage
        ? findNextFocusId(currentPage, action.clickedItem, nextStatuses)
        : undefined;

      return {
        ...state,
        selectedItem: null,
        remainingPairs: state.remainingPairs.filter(
          (_, index) => index !== action.matchedPairIndex,
        ),
        itemStatuses: nextStatuses,
        pairFocusTargets:
          preferredFocusId !== undefined
            ? {
                ...state.pairFocusTargets,
                [action.ids[0]]: preferredFocusId,
                [action.ids[1]]: preferredFocusId,
              }
            : state.pairFocusTargets,
      };
    }

    case 'ANIMATION_END': {
      const currentStatus = state.itemStatuses[action.id];
      if (isIncorrectStatus(currentStatus)) {
        return {
          ...state,
          itemStatuses: omitStatus(state.itemStatuses, action.id),
        };
      }
      if (currentStatus !== 'matched') return state;

      const nextStatuses: Record<string, StoredItemStatus> = {
        ...state.itemStatuses,
        [action.id]: 'removed',
      };
      const currentPage = state.pages[state.currentPageIndex];
      const allRemoved =
        currentPage !== undefined &&
        currentPage.leftItems.every((i) => nextStatuses[i.id] === 'removed') &&
        currentPage.rightItems.every((i) => nextStatuses[i.id] === 'removed');

      if (allRemoved) {
        if (state.currentPageIndex + 1 < state.pages.length) {
          const nextPageIndex = state.currentPageIndex + 1;
          return {
            ...state,
            currentPageIndex: nextPageIndex,
            remainingPairs: state.pages[nextPageIndex]?.pairs ?? [],
            selectedItem: null,
            itemStatuses: {},
            pairFocusTargets: {},
            focusRequest: null,
          };
        }
        return {
          ...state,
          phase: 'submitting',
          itemStatuses: nextStatuses,
        };
      }

      const targetId = currentPage
        ? resolveFocusTargetId(
            currentPage,
            state.pairFocusTargets[action.id],
            nextStatuses,
          )
        : null;

      return {
        ...state,
        itemStatuses: nextStatuses,
        focusRequest:
          targetId !== null
            ? {
                targetId,
                seq: (state.focusRequest?.seq ?? 0) + 1,
              }
            : state.focusRequest,
      };
    }

    case 'FINISH_GAME':
      return {
        ...state,
        phase: 'end',
        completion: action.completion,
      };
  }
}

interface UseMatchingGameOptions {
  pairs: Pair[];
  isShuffled: boolean;
  hasTimer: boolean;
  announce: (message: string) => void;
  clearAnnouncement: () => void;
}

/** State machine and match orchestration for the matching game. */
export function useMatchingGame({
  pairs,
  isShuffled,
  hasTimer,
  announce,
  clearAnnouncement,
}: UseMatchingGameOptions): MatchingGameState {
  const { formatMessage } = useIntl();
  const completeGameUrl = useHandlerUrl('complete_matching_game');

  const [state, dispatch] = useReducer(gameReducer, INITIAL_STATE);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const currentPage = state.pages[state.currentPageIndex];
  const isLastPage =
    state.pages.length > 0 && state.currentPageIndex + 1 >= state.pages.length;
  const isAllMatched =
    state.phase === 'playing' &&
    isLastPage &&
    state.remainingPairs.length === 0;

  // Tick elapsed seconds while actively playing in timed mode, freezing once all pairs are matched.
  useEffect(() => {
    if (state.phase !== 'playing' || !hasTimer || isAllMatched) return;

    const intervalId = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [state.phase, hasTimer, isAllMatched]);

  // Announce page transitions after advancing past the first page.
  useEffect(() => {
    if (state.phase !== 'playing' || state.currentPageIndex === 0) return;

    announce(
      formatMessage(messages.pageAnnouncement, {
        current: state.currentPageIndex + 1,
        total: state.pages.length,
      }),
    );
  }, [
    announce,
    formatMessage,
    state.currentPageIndex,
    state.pages.length,
    state.phase,
  ]);

  // Submit completion time (when timed) and transition to the end screen once all final cards finish animating.
  useEffect(() => {
    if (state.phase !== 'submitting') return;

    let cancelled = false;
    const complete = (completion: CompletionState) => {
      if (cancelled) return;
      dispatch({ type: 'FINISH_GAME', completion });
      announce(formatMessage(messages.gameCompleted));
    };

    if (!hasTimer) {
      complete({ result: null, saveFailed: false });
      return () => {
        cancelled = true;
      };
    }

    if (isPreviewMode() || !completeGameUrl) {
      complete({
        result: { new_time: elapsedSeconds, prev_best_time: null },
        saveFailed: false,
      });
      return () => {
        cancelled = true;
      };
    }

    callServer<CompleteGameResponse, { new_time: number }>({
      url: completeGameUrl,
      data: { new_time: elapsedSeconds },
    })
      .then((response) => {
        complete({ result: response, saveFailed: false });
      })
      .catch((error) => {
        console.error('Failed to submit score:', error);
        complete({
          result: { new_time: elapsedSeconds, prev_best_time: null },
          saveFailed: true,
        });
      });

    return () => {
      cancelled = true;
    };
  }, [
    announce,
    completeGameUrl,
    elapsedSeconds,
    formatMessage,
    hasTimer,
    state.phase,
  ]);

  const startGame = useCallback(() => {
    if (pairs.length === 0) return;
    clearAnnouncement();
    setElapsedSeconds(0);
    dispatch({
      type: 'START_GAME',
      pages: buildPages(pairs, isShuffled),
    });
  }, [clearAnnouncement, isShuffled, pairs]);

  const handleItemAnimationEnd = useCallback((item: PageItem) => {
    dispatch({ type: 'ANIMATION_END', id: item.id });
  }, []);

  const selectItem = useCallback(
    (clickedItem: PageItem) => {
      if (
        state.phase !== 'playing' ||
        isCompletedStatus(state.itemStatuses[clickedItem.id])
      ) {
        return;
      }

      // Clicking the already selected item deselects it.
      if (state.selectedItem?.id === clickedItem.id) {
        dispatch({ type: 'SELECT_ITEM', item: null });
        return;
      }

      // First selection or switching selection within the same column.
      if (!state.selectedItem || state.selectedItem.side === clickedItem.side) {
        dispatch({ type: 'SELECT_ITEM', item: clickedItem });
        return;
      }

      if (!currentPage) return;

      const termItem =
        state.selectedItem.side === 'left' ? state.selectedItem : clickedItem;
      const defItem =
        state.selectedItem.side === 'left' ? clickedItem : state.selectedItem;
      const ids: [string, string] = [termItem.id, defItem.id];

      const termText = termItem.text.trim();
      const defText = defItem.text.trim();
      const matchedPairIndex = state.remainingPairs.findIndex(
        (pair) =>
          pair.left.text.trim() === termText &&
          pair.right.text.trim() === defText,
      );

      if (matchedPairIndex === -1) {
        dispatch({ type: 'MARK_INCORRECT', ids });
        announce(formatMessage(messages.incorrectMatch));
        return;
      }

      dispatch({
        type: 'MARK_MATCHED',
        ids,
        matchedPairIndex,
        clickedItem,
      });
      announce(formatMessage(messages.correctMatch));
    },
    [
      announce,
      currentPage,
      formatMessage,
      state.itemStatuses,
      state.phase,
      state.remainingPairs,
      state.selectedItem,
    ],
  );

  const itemStatuses = useMemo<Record<string, ItemStatus>>(() => {
    if (!state.selectedItem) return state.itemStatuses;
    return {
      ...state.itemStatuses,
      [state.selectedItem.id]: 'selected',
    };
  }, [state.itemStatuses, state.selectedItem]);

  if (
    (state.phase === 'playing' || state.phase === 'submitting') &&
    currentPage
  ) {
    return {
      phase: 'playing',
      currentPage,
      currentPageIndex: state.currentPageIndex,
      totalPages: state.pages.length,
      itemStatuses,
      elapsedSeconds,
      focusRequest: state.focusRequest,
      selectItem,
      onItemAnimationEnd: handleItemAnimationEnd,
    };
  }

  if (state.phase === 'end') {
    return {
      phase: 'end',
      completion: state.completion,
      startGame,
    };
  }

  return {
    phase: 'start',
    startGame,
  };
}
