import { Card, Form } from '@openedx/paragon';
import { useFormikContext } from 'formik';
import type React from 'react';
import { useIntl } from 'react-intl';
import messages from '../messages.ts';
import type { FlashcardsState } from '../types.ts';

const SettingsSidebar = () => {
  const intl = useIntl();
  const { values, setFieldValue } = useFormikContext<FlashcardsState>();

  return (
    <div className="w-25">
      <h4>{intl.formatMessage(messages.settingsTitle)}</h4>
      <Card className="d-flex flex-column align-self-stretch border">
        <Card.Section>
          <Form.Switch
            checked={values.isShuffled}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setFieldValue('isShuffled', e.target.checked)
            }
            helperText={intl.formatMessage(messages.shuffleSettingsDescription)}
          >
            {intl.formatMessage(messages.shuffleLabel)}
          </Form.Switch>
        </Card.Section>
      </Card>
    </div>
  );
};

export default SettingsSidebar;
