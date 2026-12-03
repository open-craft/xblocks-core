import { ActionRow, Button, Card, Col, Form, Stack } from '@openedx/paragon';
import { useField } from 'formik';
import type React from 'react';
import { useRef, useState } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import defaultMessages from './messages.ts';
import { uploadAsset } from './uploadAsset.ts';

export interface UploadWidgetProps {
  id: string;
  label: string;
  supportedFileFormats?: string | string[];
  urlFieldName: string;
  messages?: typeof defaultMessages;
  blockId: string;
  contextKey: string;
  isLibrary: boolean;
  className?: string;
}

const MAX_FILE_SIZE_BYTES = 20_000_000;

/** Widget for uploading a file to the course (or library block) file store for use in a block. */
export const UploadWidget = ({
  id,
  label,
  supportedFileFormats,
  urlFieldName,
  messages = defaultMessages,
  blockId,
  contextKey,
  isLibrary,
  className = '',
}: UploadWidgetProps) => {
  const intl = useIntl();
  const [mode, setMode] = useState<'upload' | 'url'>('upload');
  const [isUploading, setIsUploading] = useState(false);
  const [urlField, urlFieldMeta, urlFieldControl] = useField(urlFieldName);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const onFileChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const file = e.target.files?.[0];
    // Reset so selecting the same file again still triggers onChange.
    e.target.value = '';
    if (!file) {
      return;
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      urlFieldControl.setError(intl.formatMessage(messages.fileTooLarge));
      return;
    }
    setIsUploading(true);
    void uploadAsset({ file, blockId, contextKey, isLibrary })
      .then((uploadedUrl) => {
        void urlFieldControl.setValue(uploadedUrl);
      })
      .catch(() => {
        urlFieldControl.setError(intl.formatMessage(messages.uploadError));
      })
      .finally(() => {
        setIsUploading(false);
      });
  };

  const deriveFileName = (rawName: string) => {
    if (!rawName.trim()) {
      return intl.formatMessage(messages.emptyLabel);
    }
    const segments = rawName.split('/').reverse();
    const defaultName = intl.formatMessage(messages.defaultName);
    let segment = segments[0] || '';
    segment = segment.replace(/#.*/, '');
    segment = segment.replace(/[?].*/, '');
    segment = segment.replace(/.*@/, '');
    return segment || defaultName;
  };

  if (!blockId) {
    return (
      <Card className="bg-light-200">
        <Card.Section
          title={
            <div className="text-gray-500">
              {intl.formatMessage(messages.urlFieldLabel)}
            </div>
          }
        >
          <div className="d-flex justify-content-around text-gray-700 pb-4 x-small">
            {intl.formatMessage(messages.blockCreationWarning)}
          </div>
        </Card.Section>
      </Card>
    );
  }

  const fileHint = isLibrary
    ? messages.libraryFileHint
    : messages.courseFileHint;

  return (
    <Form.Group className={className} as={Col}>
      <Form.Label>{label}</Form.Label>
      <div className="mb-2">
        <Form.RadioSet
          id={`${id}-mode`}
          name={`${id}-mode`}
          value={mode}
          isInline
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setMode(e.target.value as 'upload' | 'url')
          }
        >
          <Form.Radio id={`${id}-mode-upload`} value="upload">
            <FormattedMessage {...messages.uploadFile} />
          </Form.Radio>
          <Form.Radio id={`${id}-mode-url`} value="url">
            <FormattedMessage {...messages.urlFieldLabel} />
          </Form.Radio>
        </Form.RadioSet>
      </div>
      {mode === 'upload' && (
        <>
          <Form.Control.Feedback className="mb-2">
            <FormattedMessage {...fileHint} />
          </Form.Control.Feedback>
          <input
            id={`${id}-file`}
            ref={fileInputRef}
            type="file"
            className="d-none"
            accept={
              Array.isArray(supportedFileFormats)
                ? supportedFileFormats.join(',') || undefined
                : supportedFileFormats
            }
            aria-label={intl.formatMessage(messages.fileInputAriaLabel)}
            onChange={onFileChange}
          />
          <Stack gap={3}>
            <ActionRow className="border border-gray-300 rounded px-3 py-2 align-items-center">
              {isUploading ? (
                <FormattedMessage {...messages.uploading} />
              ) : (
                deriveFileName(urlField.value)
              )}
              <ActionRow.Spacer />
              {urlField.value && (
                <a
                  className="btn btn-link btn-sm"
                  href={urlField.value}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FormattedMessage {...messages.downloadFile} />
                </a>
              )}
              <Button
                variant="outline-primary"
                size="sm"
                disabled={isUploading}
                onClick={() => fileInputRef.current?.click()}
              >
                <FormattedMessage
                  {...(urlField.value
                    ? messages.replaceFile
                    : messages.uploadFile)}
                />
              </Button>
            </ActionRow>
            {urlFieldMeta.error && (
              <Form.Control.Feedback type="invalid">
                {urlFieldMeta.error}
              </Form.Control.Feedback>
            )}
          </Stack>
        </>
      )}
      {mode === 'url' && (
        <Form.Group controlId={`${id}-url`} className="p-0 mb-0">
          <Stack gap={3}>
            <Form.Control
              type="text"
              aria-label={intl.formatMessage(messages.urlFieldLabel)}
              placeholder="https://..."
              {...urlField}
            />
            {urlFieldMeta.error && (
              <Form.Control.Feedback type="invalid">
                {urlFieldMeta.error}
              </Form.Control.Feedback>
            )}
          </Stack>
        </Form.Group>
      )}
    </Form.Group>
  );
};

export default UploadWidget;
