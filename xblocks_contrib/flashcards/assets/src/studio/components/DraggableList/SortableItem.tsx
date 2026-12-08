import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { ActionRow, Card, Icon, IconButtonWithTooltip } from '@openedx/paragon';
import { DragIndicator } from '@openedx/paragon/icons';
import type React from 'react';
import { useIntl } from 'react-intl';
import messages from './messages.ts';

interface SortableItemProps {
  id: string;
  children?: React.ReactNode;
  actions: React.ReactNode;
  actionStyle?: React.CSSProperties;
  componentStyle?: React.CSSProperties;
  isClickable?: boolean;
  onClick?: React.MouseEventHandler;
  onKeyDown?: React.KeyboardEventHandler;
  disabled?: boolean;
  cardClassName?: string;
}

const SortableItem = ({
  id,
  componentStyle,
  actions,
  actionStyle,
  children,
  isClickable,
  onClick,
  onKeyDown,
  disabled,
  cardClassName = '',
}: SortableItemProps) => {
  const intl = useIntl();
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id,
    animateLayoutChanges: () => false,
    disabled: {
      draggable: disabled,
    },
  });

  const style: React.CSSProperties = {
    transform: CSS.Translate.toString(transform),
    zIndex: isDragging ? 200 : undefined,
    transition,
    ...componentStyle,
  };

  return (
    <div ref={setNodeRef} onClick={onClick} onKeyDown={onKeyDown}>
      <Card
        style={style}
        className={`mx-0 ${cardClassName}`}
        isClickable={isClickable}
      >
        <ActionRow style={actionStyle}>
          {actions}
          {!disabled && (
            <IconButtonWithTooltip
              tooltipPlacement="top"
              tooltipContent={intl.formatMessage(messages.tooltipContent)}
              src={DragIndicator}
              iconAs={Icon}
              variant="light"
              alt={intl.formatMessage(messages.tooltipContent)}
              {...attributes}
              {...listeners}
            />
          )}
        </ActionRow>
        {children}
      </Card>
    </div>
  );
};

export default SortableItem;
