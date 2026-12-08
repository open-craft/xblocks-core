import { Container, Form } from '@openedx/paragon';
import { useFormikContext } from 'formik';
import type React from 'react';
import { useContext, useId } from 'react';
import { useIntl } from 'react-intl';
import { FlashcardsStudioContext } from '../context.tsx';
import messages from '../messages.ts';
import type { CardSideType, FlashcardsState } from '../types.ts';
import { CardImage } from './CardImage.tsx';
import UploadWidget from './UploadWidget';
import uploadWidgetMessages from './UploadWidget/messages.ts';

const ACCEPTED_IMAGES = ['image/png', 'image/jpeg', 'image/gif', 'image/webp'];

interface CardFieldProps {
  field: CardSideType;
  index: number;
}

/** One text field of a card, the front or the back, with its image upload. */
const CardField = ({ field, index }: CardFieldProps) => {
  const uploadWidgetId = useId();
  const intl = useIntl();

  const { isLibrary, blockId, contextKey } = useContext(
    FlashcardsStudioContext,
  );
  const { values, setFieldValue } = useFormikContext<FlashcardsState>();
  const card = values.cards[index];

  return (
    <Container fluid className="px-4">
      <h3 className="mt-4">
        {intl.formatMessage(
          field === 'front'
            ? messages.frontOfCardLabel
            : messages.backOfCardLabel,
        )}
      </h3>
      <Form.Group>
        <Form.Label>{intl.formatMessage(messages.textFieldLabel)}</Form.Label>
        <Form.Control
          placeholder={intl.formatMessage(messages.startTypingHere)}
          as="textarea"
          autoResize
          value={card[field].text}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
            setFieldValue(`cards.${index}.${field}.text`, e.target.value)
          }
        />
      </Form.Group>
      <UploadWidget
        className="p-0"
        messages={{
          ...uploadWidgetMessages,
          courseFileHint: messages.courseFileHint,
          libraryFileHint: messages.libraryFileHint,
        }}
        supportedFileFormats={ACCEPTED_IMAGES}
        urlFieldName={`cards.${index}.${field}.image.url`}
        label={intl.formatMessage(messages.imageFieldLabel)}
        blockId={blockId}
        contextKey={contextKey}
        isLibrary={isLibrary}
        id={uploadWidgetId}
      />
      {card[field].image.url !== '' && (
        <CardImage
          url={card[field].image.url}
          index={index}
          field={field}
          onRemove={async () => {
            await setFieldValue(`cards.${index}.${field}.image.url`, '');
            await setFieldValue(`cards.${index}.${field}.image.alt`, '');
          }}
        />
      )}
    </Container>
  );
};

export default CardField;
