import { useEffect, useRef } from 'react';
import { useIntl } from 'react-intl';
import {
  Button,
  Col,
  Icon,
  OverlayTrigger,
  Row,
  Stack,
  Tooltip,
} from '@openedx/paragon';
import { Question } from '@openedx/paragon/icons';

import EndScreen from './components/EndScreen';
import MatchingBoard from './components/MatchingBoard';
import ProgressRing from './components/ProgressRing';
import { useAnnouncer } from './hooks/useAnnouncer';
import { useMatchingGame } from './hooks/useMatchingGame';
import messages from './messages';
import type { Pair } from './types';
import { formatTime } from './utils';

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

  const titleText = displayName || formatMessage(messages.displayName);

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
          <h3 className="m-0">{titleText}</h3>
        </Col>
      </Row>

      <Row>
        <Col>
          {game.phase === 'start' && (
            <Stack
              gap={4}
              className="matching-startpage align-items-center justify-content-center text-center w-100"
            >
              <h3 className="m-0">{formatMessage(messages.startMsg)}</h3>
              <Button
                variant="primary"
                onClick={game.startGame}
                disabled={pairs.length === 0}
              >
                {formatMessage(messages.startBtnLabel)}
              </Button>
            </Stack>
          )}

          {game.phase === 'playing' && (
            <MatchingBoard
              page={game.currentPage}
              itemStatuses={game.itemStatuses}
              focusRequest={game.focusRequest}
              onSelect={game.selectItem}
              onItemAnimationEnd={game.onItemAnimationEnd}
            />
          )}

          {game.phase === 'end' && (
            <EndScreen
              hasTimer={hasTimer}
              result={game.completion.result}
              saveFailed={game.completion.saveFailed}
              onPlayAgain={game.startGame}
            />
          )}
        </Col>
      </Row>

      {game.phase !== 'end' && (
        <Row className="mt-4 align-items-center">
          <Col className="d-flex justify-content-start">
            {game.phase === 'playing' && game.totalPages > 1 && (
              <ProgressRing
                current={game.currentPageIndex + 1}
                total={game.totalPages}
              />
            )}
          </Col>
          <Col className="text-center">
            {game.phase === 'playing' && hasTimer && (
              <div
                className="matching-timer h3 mb-0"
                role="timer"
                aria-label={formatMessage(messages.timerLabel)}
              >
                {formatTime(game.elapsedSeconds)}
              </div>
            )}
          </Col>
          <Col className="d-flex justify-content-end">
            <OverlayTrigger
              container={blockRef}
              overlay={
                <Tooltip id="tooltip-matching">
                  {formatMessage(messages.bottomTooltip)}
                </Tooltip>
              }
            >
              <button
                type="button"
                className="matching-help-icon border-0 bg-transparent p-0"
                aria-label={formatMessage(messages.helpLabel)}
              >
                <Icon src={Question} />
              </button>
            </OverlayTrigger>
          </Col>
        </Row>
      )}
    </div>
  );
}

export default App;
