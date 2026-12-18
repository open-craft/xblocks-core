export interface Card {
  text: string;
}

export interface Pair {
  key: string;
  left: Card;
  right: Card;
}

/* Data sent by the XBlock Runtime during init */
export interface MatchingBlockData {
  display_name: string;
  is_shuffled: boolean;
  has_timer: boolean;
  pairs: Pair[];
}

export type ItemSide = 'left' | 'right';

export interface PageItem {
  id: string;
  text: string;
  side: ItemSide;
}

export interface MatchingPage {
  pairs: Pair[];
  leftItems: PageItem[];
  rightItems: PageItem[];
}

export type ItemStatus =
  | 'idle'
  | 'selected'
  | 'incorrect'
  | 'matched'
  | 'removed';

export type GamePhase = 'start' | 'playing' | 'end';

/** Response from the backend */
export interface CompleteGameResponse {
  new_time: number;
  prev_best_time: number | null;
}

/** Result after calling the backend. */
export interface CompletionState {
  result: CompleteGameResponse | null;
  saveFailed: boolean;
}

/** Outcome of pairing a term with a definition, reported by the board. */
export type MatchAttempt =
  | { correct: true; pairIndex: number; itemIds: [string, string] }
  | { correct: false };
