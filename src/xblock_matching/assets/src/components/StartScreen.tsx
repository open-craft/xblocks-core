import { useIntl } from 'react-intl';
import { Button, Stack } from '@openedx/paragon';

import messages from '../messages';

interface StartScreenProps {
  canStart: boolean;
  onStart: () => void;
}

function StartScreen({ canStart, onStart }: StartScreenProps) {
  const { formatMessage } = useIntl();

  return (
    <Stack
      gap={4}
      className="matching-startpage align-items-center justify-content-center text-center w-100"
    >
      <h3 className="m-0">{formatMessage(messages.startMsg)}</h3>
      <Button variant="primary" onClick={onStart} disabled={!canStart}>
        {formatMessage(messages.startBtnLabel)}
      </Button>
    </Stack>
  );
}

export default StartScreen;
