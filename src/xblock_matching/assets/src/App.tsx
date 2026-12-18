import { useEffect, useRef, type ReactNode } from 'react';
import { useIntl } from 'react-intl';
import { Col, Row } from '@openedx/paragon';

import EndScreen from './components/EndScreen';
import GameFooter from './components/GameFooter';
import MatchingBoard from './components/MatchingBoard';
import StartScreen from './components/StartScreen';
import { useAnnouncer } from './hooks/useAnnouncer';
import { useMatchingGame } from './hooks/useMatchingGame';
import messages from './messages';
import type { Pair } from './types';

interface AppProps {
  pairs: Pair[];
  displayName: string;
  isShuffled: boolean;
  hasTimer: boolean;
}

function App({ pairs, displayName, isShuffled, hasTimer }: AppProps) {
  const { formatMessage } = useIntl();
  const { liveMessage, announce, clear: clearAnnouncement } = useAnnouncer();
  const game = useMatchingGame({
    pairs,
    isShuffled,
    hasTimer,
    announce,
    clearAnnouncement,
  });

  // Overlays (the help tooltip) are portalled here rather than to
  // document.body, so they stay inside the block's styled shadow root.
  const blockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    announce(formatMessage(messages.gameLoaded));
  }, [announce, formatMessage]);

  let content: ReactNode = null;
  let footer: ReactNode = null;
  switch (game.phase) {
    case 'start':
      content = (
        <StartScreen canStart={pairs.length > 0} onStart={game.startGame} />
      );
      break;

    case 'playing':
      content = game.currentPage && (
        <MatchingBoard
          key={game.pageIndex}
          page={game.currentPage}
          remainingPairs={game.remainingPairs}
          matchedItemIds={game.matchedItemIds}
          onAttempt={game.recordAttempt}
          onPageCleared={game.completePage}
        />
      );
      footer = (
        <GameFooter
          overlayContainer={blockRef}
          progress={{ current: game.pageIndex + 1, total: game.totalPages }}
          elapsedSeconds={hasTimer ? game.elapsedSeconds : undefined}
        />
      );
      break;

    case 'end':
      content = (
        <EndScreen
          hasTimer={hasTimer}
          result={game.completion.result}
          saveFailed={game.completion.saveFailed}
          onPlayAgain={game.startGame}
        />
      );
      break;
  }

  return (
    <div
      ref={blockRef}
      className="matching-block shadow-lg rounded-lg p-4 m-4 bg-white"
      role="region"
      aria-label={formatMessage(messages.regionLabel)}
    >
      <div
        className="sr-only"
        aria-live="assertive"
        aria-atomic="true"
        role="alert"
      >
        {liveMessage}
      </div>

      <Row>
        <Col>
          <h3 className="m-0">
            {displayName || formatMessage(messages.displayName)}
          </h3>
        </Col>
      </Row>

      <Row>
        <Col>{content}</Col>
      </Row>

      {footer}
    </div>
  );
}

export default App;
