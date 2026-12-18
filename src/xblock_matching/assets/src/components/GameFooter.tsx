import type { RefObject } from 'react';
import { useIntl } from 'react-intl';
import { Col, Icon, OverlayTrigger, Row, Tooltip } from '@openedx/paragon';
import { Question } from '@openedx/paragon/icons';

import messages from '../messages';
import { formatTime } from '../utils';
import ProgressRing from './ProgressRing';

interface GameFooterProps {
  /** Element the help tooltip is portalled into, to stay in the shadow root. */
  overlayContainer: RefObject<HTMLElement>;
  /** Page progress; shown only for multi-page games. */
  progress?: { current: number; total: number };
  /** Elapsed time; the timer is shown only when provided. */
  elapsedSeconds?: number;
}

/** Bottom row: page progress, timer and the help tooltip. */
function GameFooter({
  overlayContainer,
  progress,
  elapsedSeconds,
}: GameFooterProps) {
  const { formatMessage } = useIntl();

  return (
    <Row className="mt-4 align-items-center">
      <Col className="d-flex justify-content-start">
        {progress && progress.total > 1 && (
          <ProgressRing current={progress.current} total={progress.total} />
        )}
      </Col>
      <Col className="text-center">
        {elapsedSeconds !== undefined && (
          <div
            className="matching-timer h3 mb-0"
            role="timer"
            aria-label={formatMessage(messages.timerLabel)}
          >
            {formatTime(elapsedSeconds)}
          </div>
        )}
      </Col>
      <Col className="d-flex justify-content-end">
        <OverlayTrigger
          container={overlayContainer}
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
  );
}

export default GameFooter;
