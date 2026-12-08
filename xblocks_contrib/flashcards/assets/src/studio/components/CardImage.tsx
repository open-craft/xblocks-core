import { Button, Col, Form, Row } from '@openedx/paragon';
import { DeleteOutline } from '@openedx/paragon/icons';
import { useFormikContext } from 'formik';
import type React from 'react';
import { useContext } from 'react';
import { useIntl } from 'react-intl';
import { FlashcardsStudioContext } from '../context.tsx';
import messages from '../messages.ts';
import type { CardSideType, FlashcardsState } from '../types.ts';

interface CardImageProps {
  url: string;
  index: number;
  field: CardSideType;
  onRemove: () => void;
}

/** A card's image preview with alt-text input and Remove button. */
export const CardImage = ({ url, index, field, onRemove }: CardImageProps) => {
  const intl = useIntl();
  const { staticRootUrl } = useContext(FlashcardsStudioContext);
  const { values, setFieldValue } = useFormikContext<FlashcardsState>();

  return (
    <Row>
      <Col
        xs={12}
        sm={4}
        className="d-flex justify-content-center align-items-center"
      >
        <img
          className="py-4"
          style={{ maxHeight: '200px', maxWidth: '100%' }}
          src={staticRootUrl + url}
          alt={values.cards[index][field].image.alt}
        />
      </Col>
      <Col xs={12} sm={8}>
        <Form.Group>
          <Form.Label>{intl.formatMessage(messages.altTextLabel)}</Form.Label>
          <Form.Control
            placeholder={intl.formatMessage(messages.altTextPlaceholder)}
            as="textarea"
            autoResize
            value={values.cards[index][field].image.alt}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
              setFieldValue(`cards.${index}.${field}.image.alt`, e.target.value)
            }
          />
        </Form.Group>
        <Button
          className="p-0"
          iconBefore={DeleteOutline}
          onClick={onRemove}
          variant="link"
        >
          {intl.formatMessage(messages.removeImageLabel)}
        </Button>
      </Col>
    </Row>
  );
};
