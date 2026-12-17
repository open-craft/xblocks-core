export interface Card {
  text: string;
}

export interface Pair {
  key: string;
  left: Card;
  right: Card;
}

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
  | 'incorrect-alt' // Alt state for CSS animation on overlapping wrong guesses.
  | 'matched'
  | 'removed';

export interface CompleteGameResponse {
  new_time: number;
  prev_best_time: number | null;
}

export type GamePhase = 'start' | 'playing' | 'end';

export interface CompletionState {
  result: CompleteGameResponse | null;
  saveFailed: boolean;
}

export interface FocusRequest {
  targetId: string;
  seq: number;
}
