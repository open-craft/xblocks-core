import { useIntl } from 'react-intl';
import messages from '../messages';

interface ProgressRingProps {
  current: number;
  total: number;
}

const RADIUS = 25;
const CENTER = 27.5;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function ProgressRing({ current, total }: ProgressRingProps) {
  const { formatMessage } = useIntl();
  const safeTotal = Math.max(1, total);
  const clampedCurrent = Math.min(Math.max(1, current), safeTotal);
  const progress = clampedCurrent / safeTotal;
  const strokeDashoffset = CIRCUMFERENCE * (1 - progress);

  return (
    <div
      className="matching-progress-wrapper position-relative flex-shrink-0"
      role="progressbar"
      aria-valuenow={clampedCurrent}
      aria-valuemin={1}
      aria-valuemax={safeTotal}
      aria-label={formatMessage(messages.pageAnnouncement, {
        current: clampedCurrent,
        total: safeTotal,
      })}
    >
      <svg
        className="matching-progress-circle w-100 h-100"
        xmlns="http://www.w3.org/2000/svg"
        width="55"
        height="55"
        viewBox="0 0 55 55"
        fill="none"
        aria-hidden="true"
      >
        <circle
          className="matching-progress-bg"
          cx={CENTER}
          cy={CENTER}
          r={RADIUS}
          strokeWidth="4"
        />
        <circle
          className="matching-progress-bar"
          cx={CENTER}
          cy={CENTER}
          r={RADIUS}
          strokeWidth="4"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>
      <div className="matching-progress-text text-center" aria-hidden="true">
        {clampedCurrent}/{safeTotal}
      </div>
    </div>
  );
}

export default ProgressRing;
