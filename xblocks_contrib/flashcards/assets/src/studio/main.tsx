import {
  createXBlockRoot,
  getRoot,
  type XBlockRuntime,
} from '@opencraft/xblock-react-utils';
import { IntlProvider } from 'react-intl';
import { getMessages } from '../i18n.ts';
import type { FlashcardsData } from '../types.ts';
import { FlashcardsStudioContext } from './context.tsx';
import StudioUI from './StudioUI.tsx';
import studioStyles from './StudioUI.css?inline';
import type { FlashcardsStudioConfig } from './types.ts';

export interface FlashcardsStudioInit {
  data: FlashcardsData;
  config: FlashcardsStudioConfig;
  locale: string;
}

/**
 * Entry point called by `static/js/studio.js`.
 *
 * Mounts the Flashcards Studio editor inside a Shadow DOM styled with the
 * platform's Paragon theme via `@opencraft/xblock-react-utils`.
 */
export const renderStudio = (
  runtime: XBlockRuntime,
  element: Element | JQuery<Element>,
  { data, config, locale }: FlashcardsStudioInit,
) => {
  const container = getRoot(element);

  // Studio's modal body has a hardcoded 435px height in studio-main-v1.css.
  const modalBody = container.parentElement?.parentElement;
  if (modalBody) {
    modalBody.style.minHeight = '635px';
    modalBody.style.maxHeight = 'calc(100vh - 51px)';
    modalBody.style.overflowY = 'scroll';
  }

  return createXBlockRoot({
    runtime,
    element,
    config,
    styles: studioStyles,
  })(
    <IntlProvider locale={locale} defaultLocale="en" messages={getMessages()}>
      <FlashcardsStudioContext.Provider
        value={{
          blockId: config.block_id ?? '',
          contextKey: config.context_key ?? '',
          isLibrary: Boolean(config.is_library),
          staticRootUrl: config.static_root_url ?? '',
        }}
      >
        <StudioUI initialData={data} />
      </FlashcardsStudioContext.Provider>
    </IntlProvider>,
  );
};
