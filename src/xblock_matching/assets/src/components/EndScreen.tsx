import { useEffect, useRef } from 'react';
import { useIntl } from 'react-intl';
import { Alert, Badge, Button, Stack } from '@openedx/paragon';
import { EmojiEvents } from '@openedx/paragon/icons';

import type { CompleteGameResponse } from '../types';
import messages from '../messages';
import { focusElement, formatTime } from '../utils';
import Confetti from './Confetti';

interface EndScreenProps {
  hasTimer: boolean;
  result: CompleteGameResponse | null;
  saveFailed?: boolean;
  onPlayAgain: () => void;
}

function EndScreen({
  hasTimer,
  result,
  saveFailed = false,
  onPlayAgain,
}: EndScreenProps) {
  const { formatMessage } = useIntl();
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    focusElement(contentRef.current);
  }, []);

  const isNewBest =
    !saveFailed &&
    hasTimer &&
    result !== null &&
    (result.prev_best_time === null || result.new_time < result.prev_best_time);

  const hasPreviousBest =
    !saveFailed &&
    hasTimer &&
    result !== null &&
    result.prev_best_time !== null &&
    result.new_time >= result.prev_best_time;

  const showSaveFallback = saveFailed && hasTimer && result !== null;

  return (
    <div className="matching-end-screen position-relative overflow-hidden d-flex w-100 py-4">
      <Confetti />
      <Stack
        ref={contentRef}
        gap={4}
        className="matching-end-screen-content position-relative align-items-center justify-content-center text-center w-100"
        tabIndex={-1}
        role="region"
        aria-label={formatMessage(messages.resultsRegionLabel)}
      >
        <h2 className="m-0">{formatMessage(messages.congratulations)}</h2>

        {!hasTimer && (
          <p className="lead m-0">
            {formatMessage(messages.matchedAllItems)}
            <br />
            {formatMessage(messages.keepUpGoodWork)}
          </p>
        )}

        {isNewBest && result && (
          <Stack gap={2} className="align-items-center">
            <div className="display-2 font-weight-bold">
              {formatTime(result.new_time)}
            </div>
            <p>{formatMessage(messages.newPersonalBest)}</p>
            {result.prev_best_time !== null && (
              <Badge variant="light" className="p-3">
                {formatMessage(messages.previousBest, {
                  time: formatTime(result.prev_best_time),
                })}
              </Badge>
            )}
          </Stack>
        )}

        {hasPreviousBest && result && result.prev_best_time !== null && (
          <Stack gap={3} className="align-items-center">
            <p className="lead m-0">
              {formatMessage(messages.completedIn, {
                time: <strong>{formatTime(result.new_time)}</strong>,
              })}
              <br />
              {formatMessage(messages.keepUpGoodWork)}
            </p>
            <Alert variant="warning" icon={EmojiEvents} className="mb-0">
              <strong>
                <span>{formatMessage(messages.yourPersonalBest)}</span>{' '}
                <span>{formatTime(result.prev_best_time)}</span>
              </strong>
            </Alert>
          </Stack>
        )}

        {showSaveFallback && result && (
          <p className="lead m-0">
            {formatMessage(messages.completedIn, {
              time: <strong>{formatTime(result.new_time)}</strong>,
            })}
            <br />
            {formatMessage(messages.keepUpGoodWork)}
          </p>
        )}

        <Button variant="primary" onClick={onPlayAgain}>
          {formatMessage(messages.playAgain)}
        </Button>
      </Stack>
    </div>
  );
}

export default EndScreen;
