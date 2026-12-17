import {
  createXBlockRoot,
  type XBlockConfig,
  type XBlockRuntime,
} from '@opencraft/xblock-react-utils';
import { IntlProvider } from 'react-intl';
import App from './App.tsx';
import appStyles from './App.css?inline';
import confettiStyles from './components/Confetti.css?inline';
import matchingItemStyles from './components/MatchingItem.css?inline';
import progressRingStyles from './components/ProgressRing.css?inline';
import { getMessages } from './i18n.ts';
import type { MatchingBlockData } from './types.ts';

const styles = [
  appStyles,
  matchingItemStyles,
  progressRingStyles,
  confettiStyles,
].join('\n');

export interface MatchingContext {
  data: MatchingBlockData;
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
  { data, config, locale }: MatchingContext,
) =>
  createXBlockRoot({
    runtime,
    element,
    config,
    styles,
  })(
    <IntlProvider locale={locale} defaultLocale="en" messages={getMessages()}>
      <App
        pairs={data.pairs}
        displayName={data.display_name}
        isShuffled={data.is_shuffled}
        hasTimer={data.has_timer}
      />
    </IntlProvider>,
  );
