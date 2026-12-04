import type { XBlockConfig } from '@opencraft/xblock-react-utils';
import { v4 as uuidv4 } from 'uuid';
import type { CardType, FlashcardsData } from '../types.ts';

export type CardSideType = 'front' | 'back';

export interface FlashcardsStudioConfig extends XBlockConfig {
  block_id: string;
  context_key: string;
  is_library: boolean;
  static_root_url: string;
}

export interface Image {
  url: string;
  alt: string;
}

export interface CardSide {
  text: string;
  image: Image;
}

export interface Card {
  key: string;
  front: CardSide;
  back: CardSide;
  editorOpen: boolean;
}

export interface FlashcardsState {
  displayName: string;
  isShuffled: boolean;
  cards: Card[];
}

export const emptyCard = (): Card => ({
  key: uuidv4(),
  front: {
    text: '',
    image: {
      url: '',
      alt: '',
    },
  },
  back: {
    text: '',
    image: {
      url: '',
      alt: '',
    },
  },
  editorOpen: true,
});

export const fromServerData = (data: FlashcardsData): FlashcardsState => ({
  displayName: data.display_name,
  isShuffled: data.is_shuffled,
  cards: (data.cards ?? []).map((card) => ({
    key: card.key || uuidv4(),
    front: {
      text: card.front?.text ?? '',
      image: {
        url: card.front?.image?.url ?? '',
        alt: card.front?.image?.alt ?? '',
      },
    },
    back: {
      text: card.back?.text ?? '',
      image: {
        url: card.back?.image?.url ?? '',
        alt: card.back?.image?.alt ?? '',
      },
    },
    editorOpen: card.editor_open ?? false,
  })),
});

export const toServerData = (state: FlashcardsState): FlashcardsData => ({
  display_name: state.displayName,
  is_shuffled: state.isShuffled,
  cards: state.cards
    .filter(
      (card) =>
        card.front.text ||
        card.front.image.url ||
        card.back.text ||
        card.back.image.url,
    )
    .map((card): CardType => ({
      key: card.key,
      front: {
        text: card.front.text,
        image: {
          url: card.front.image.url,
          alt: card.front.image.alt,
        },
      },
      back: {
        text: card.back.text,
        image: {
          url: card.back.image.url,
          alt: card.back.image.alt,
        },
      },
      editor_open: card.editorOpen,
    })),
});
