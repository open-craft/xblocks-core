import {
  RuntimeContext,
  saveStudioBlock,
  useHandlerUrl,
} from '@opencraft/xblock-react-utils';
import { Button, ModalDialog } from '@openedx/paragon';
import { Plus } from '@openedx/paragon/icons';
import { FieldArray, Form, Formik, useFormikContext } from 'formik';
import { useContext, useMemo } from 'react';
import { useIntl } from 'react-intl';
import type { FlashcardsData } from '../types.ts';
import DraggableList from './components/DraggableList/index.ts';
import FlashcardsCard from './components/FlashcardsCard.tsx';
import SettingsSidebar from './components/SettingsSidebar.tsx';
import StudioFooter from './components/StudioFooter.tsx';
import StudioHeader from './components/StudioHeader.tsx';
import messages from './messages.ts';
import {
  emptyCard,
  type FlashcardsState,
  fromServerData,
  toServerData,
} from './types.ts';

interface StudioUIProps {
  initialData: FlashcardsData;
}

const StudioFormBody = () => {
  const intl = useIntl();
  const { values, setFieldValue, isSubmitting } =
    useFormikContext<FlashcardsState>();

  return (
    <Form className="flashcards-studio">
      <StudioHeader
        title={values.displayName}
        onTitleChange={(value) => {
          void setFieldValue('displayName', value);
        }}
      />
      <ModalDialog.Body className="flashcards-studio-body p-4">
        <div className="d-flex w-100 p-2">
          <div className="flex-grow-1 mr-3">
            <h4>{intl.formatMessage(messages.descriptionHeaderFlashcard)}</h4>
            <FieldArray name="cards">
              {(arrayHelpers) => (
                <>
                  <DraggableList
                    itemList={values.cards.map((card) => ({
                      id: card.key,
                      ...card,
                    }))}
                    setState={() => {
                      /* unused; persisted in updateOrder instead */
                    }}
                    updateOrder={() => (cards) => {
                      void setFieldValue(
                        'cards',
                        cards.map(({ id: _id, ...card }) => card),
                      );
                    }}
                  >
                    {values.cards.map((card, index) => (
                      <FlashcardsCard
                        key={card.key}
                        index={index}
                        onDelete={() => arrayHelpers.remove(index)}
                        onMoveUp={
                          index > 0
                            ? () => arrayHelpers.swap(index - 1, index)
                            : null
                        }
                        onMoveDown={
                          values.cards.length > index + 1
                            ? () => arrayHelpers.swap(index, index + 1)
                            : null
                        }
                      />
                    ))}
                  </DraggableList>
                  <Button
                    className="text-primary-500"
                    onClick={() => arrayHelpers.push(emptyCard())}
                    iconBefore={Plus}
                    variant="link"
                  >
                    {intl.formatMessage(messages.addLabel)}
                  </Button>
                </>
              )}
            </FieldArray>
          </div>
          <SettingsSidebar />
        </div>
      </ModalDialog.Body>
      <StudioFooter isSubmitting={isSubmitting} />
    </Form>
  );
};

export default function StudioUI({ initialData }: StudioUIProps) {
  const intl = useIntl();
  const { runtime } = useContext(RuntimeContext);
  const saveUrl = useHandlerUrl('studio_save');
  const initialValues = useMemo(
    () => fromServerData(initialData),
    [initialData],
  );

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={async (values) => {
        await saveStudioBlock({
          saveUrl,
          data: toServerData(values),
          runtime,
          errorMessage: intl.formatMessage(messages.saveError),
        });
      }}
    >
      <StudioFormBody />
    </Formik>
  );
}
