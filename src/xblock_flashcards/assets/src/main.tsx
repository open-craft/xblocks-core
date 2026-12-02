import {
  createXBlockRoot,
  type XBlockConfig,
  type XBlockRuntime,
} from '@opencraft/xblock-react-utils';
import { IntlProvider } from 'react-intl';
import App from './App.tsx';
import appStyles from './App.css?inline';
import flashCardStyles from './components/FlashCard.css?inline';
import { getMessages } from './i18n.ts';
import type { FlashcardsData } from './types.ts';

const styles = `${appStyles}\n${flashCardStyles}`;

export interface FlashcardsContext {
  data: FlashcardsData;
  config: XBlockConfig;
  locale: string;
}

/**
 * Entry point called by `static/js/render.js`.
 *
 * Mounts the block inside a Shadow DOM styled with the platform's Paragon
 * theme via `@opencraft/xblock-react-utils`.
 *
 * `locale` is the request's language, e.g. "pt-br", which the block's
 * translation catalog (see `i18n.ts`) is in.
 */
export const renderBlock = (
  runtime: XBlockRuntime,
  element: Element | JQuery<Element>,
  { data, config, locale }: FlashcardsContext,
) =>
  createXBlockRoot({
    runtime,
    element,
    config,
    styles,
  })(
    <IntlProvider locale={locale} defaultLocale="en" messages={getMessages()}>
      <App
        cards={data.cards}
        displayName={data.display_name}
        isShuffled={data.is_shuffled}
      />
    </IntlProvider>,
  );
