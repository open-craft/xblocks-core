import { RuntimeContext } from '@opencraft/xblock-react-utils';
import { Button, ModalDialog, Stack } from '@openedx/paragon';
import { useContext } from 'react';
import { useIntl } from 'react-intl';
import messages from '../messages.ts';

interface StudioFooterProps {
  isSubmitting: boolean;
}

export default function StudioFooter({ isSubmitting }: StudioFooterProps) {
  const intl = useIntl();
  const { runtime } = useContext(RuntimeContext);

  return (
    <ModalDialog.Footer className="border-top">
      <Stack direction="horizontal" gap={4}>
        <Button
          variant="light"
          className="action-button"
          onClick={() => runtime.notify('cancel', {})}
          disabled={isSubmitting}
          type="button"
        >
          {intl.formatMessage(messages.cancelButton)}
        </Button>
        <Button
          variant="primary"
          type="submit"
          className="save-button"
          disabled={isSubmitting}
        >
          {intl.formatMessage(messages.saveButton)}
        </Button>
      </Stack>
    </ModalDialog.Footer>
  );
}
