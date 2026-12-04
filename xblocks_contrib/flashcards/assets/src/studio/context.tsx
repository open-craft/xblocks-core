import { createContext } from 'react';

export interface FlashcardsStudioContextValue {
  blockId: string;
  contextKey: string;
  isLibrary: boolean;
  staticRootUrl: string;
}

export const FlashcardsStudioContext =
  createContext<FlashcardsStudioContextValue>({
    blockId: '',
    contextKey: '',
    isLibrary: false,
    staticRootUrl: '',
  });
