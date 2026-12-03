import type React from 'react';
import { useState } from 'react';
import { ActionRow, Form, IconButton, ModalDialog } from '@openedx/paragon';
import { EditOutline } from '@openedx/paragon/icons';
import { useIntl } from 'react-intl';
import messages from '../messages.ts';

export interface StudioHeaderProps {
  title: string;
  onTitleChange: (title: string) => void;
}

export default function StudioHeader({
  title,
  onTitleChange,
}: StudioHeaderProps) {
  const intl = useIntl();
  const [isEditingName, setIsEditingName] = useState(false);
  const displayTitle = title || intl.formatMessage(messages.untitledBlock);

  return (
    <ModalDialog.Header className="shadow-sm studio-header">
      <div className="d-flex flex-row justify-content-between">
        <ActionRow>
          {isEditingName ? (
            <Form.Control
              type="text"
              name="studio-title"
              aria-label={intl.formatMessage(messages.displayNameLabel)}
              value={title}
              autoFocus
              onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                onTitleChange(event.target.value)
              }
              onBlur={() => setIsEditingName(false)}
              onKeyDown={(e: React.KeyboardEvent) => {
                if (e.key === 'Enter' || e.key === 'Escape') {
                  setIsEditingName(false);
                  e.preventDefault();
                }
              }}
            />
          ) : (
            <h3 className="h3 col pl-0 mb-0">
              <div className="d-flex flex-row align-items-center mt-1">
                {intl.formatMessage(messages.editingPrefix, {
                  title: displayTitle,
                })}
                <IconButton
                  alt={intl.formatMessage(messages.editDisplayName)}
                  className="studio-header-title-edit ml-2"
                  size="sm"
                  src={EditOutline}
                  onClick={() => setIsEditingName(true)}
                />
              </div>
            </h3>
          )}
        </ActionRow>
      </div>
    </ModalDialog.Header>
  );
}
