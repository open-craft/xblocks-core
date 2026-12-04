import { Collapsible, Icon, IconButton } from '@openedx/paragon';
import { ExpandLess, ExpandMore, MoreHoriz } from '@openedx/paragon/icons';
import { useFormikContext } from 'formik';
import { useIntl } from 'react-intl';
import messages from '../messages.ts';
import type { FlashcardsState } from '../types.ts';
import CardField from './CardField.tsx';
import CardPreview from './CardPreview.tsx';
import { SortableItem } from './DraggableList/index.ts';
import {
  ShadowDropdown,
  ShadowDropdownDivider,
  ShadowDropdownItem,
} from './ShadowDropdown.tsx';

interface FlashcardsCardProps {
  index: number;
  onDelete: () => void;
  onMoveUp: (() => void) | null;
  onMoveDown: (() => void) | null;
}

/** One card of the game: a collapsible, draggable card. */
const FlashcardsCard = ({
  index,
  onDelete,
  onMoveUp,
  onMoveDown,
}: FlashcardsCardProps) => {
  const intl = useIntl();
  const { values, setFieldValue } = useFormikContext<FlashcardsState>();
  const card = values.cards[index];
  if (card === undefined) {
    return null;
  }

  const onToggle = (value: boolean) => {
    void setFieldValue(`cards.${index}.editorOpen`, value);
  };

  return (
    <SortableItem
      id={card.key}
      actions={null}
      actionStyle={{
        position: 'absolute',
        top: 'calc(var(--pgn-spacing-spacer-base) * 0.55)',
        left: 'calc(var(--pgn-spacing-spacer-base) * 0.25)',
        zIndex: 2,
      }}
      componentStyle={{
        borderRadius: '6px',
        boxShadow:
          '0 1px 4px 0 rgba(0, 0, 0, 0.15), 0 1px 2px 0 rgba(0, 0, 0, 0.15)',
        position: 'relative',
        width: '100%',
        flexDirection: 'column',
        marginBottom: '1rem',
      }}
    >
      <Collapsible.Advanced
        className="card d-flex flex-column align-items-start align-self-stretch w-100 position-relative"
        open={card.editorOpen}
        onToggle={onToggle}
      >
        <div className="d-flex align-items-center w-100 p-2">
          <Collapsible.Trigger className="d-flex align-items-center flex-grow-1 pl-2">
            <div className="d-flex align-items-center align-self-stretch w-100 ml-4">
              <div className="mx-2.5 text-primary-500 font-weight-bold">
                {index + 1}
              </div>
              {!card.editorOpen ? (
                <CardPreview card={card} />
              ) : (
                <div className="d-flex align-self-stretch flex-grow-1" />
              )}
            </div>
          </Collapsible.Trigger>
          <ShadowDropdown
            toggleStyle={{ zIndex: 10 }}
            toggleSrc={MoreHoriz}
            toggleAlt={intl.formatMessage(messages.cardActionsLabel)}
            align="right"
          >
            {onMoveUp !== null && (
              <ShadowDropdownItem onClick={onMoveUp}>
                {intl.formatMessage(messages.moveUpLabel)}
              </ShadowDropdownItem>
            )}
            {onMoveDown !== null && (
              <ShadowDropdownItem onClick={onMoveDown}>
                {intl.formatMessage(messages.moveDownLabel)}
              </ShadowDropdownItem>
            )}
            {(onMoveUp !== null || onMoveDown !== null) && (
              <ShadowDropdownDivider />
            )}
            <ShadowDropdownItem onClick={onDelete}>
              {intl.formatMessage(messages.deleteLabel)}
            </ShadowDropdownItem>
          </ShadowDropdown>
          <IconButton
            src={card.editorOpen ? ExpandLess : ExpandMore}
            iconAs={Icon}
            alt={intl.formatMessage(
              card.editorOpen
                ? messages.collapseCardLabel
                : messages.expandCardLabel,
            )}
            variant="primary"
            onClick={() => onToggle(!card.editorOpen)}
          />
        </div>
        <div className="w-100 position-relative p-0">
          <Collapsible.Body>
            <hr className="m-0" />
            <CardField field="front" index={index} />
            <hr className="m-0" />
            <CardField field="back" index={index} />
          </Collapsible.Body>
        </div>
      </Collapsible.Advanced>
    </SortableItem>
  );
};

export default FlashcardsCard;
