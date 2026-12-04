import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Formik } from 'formik';
import { IntlProvider } from 'react-intl';
import { afterEach, describe, expect, it, vi } from 'vitest';
import messages from './messages.ts';
import UploadWidget from './index.tsx';

function mockJqueryAjax(
  impl: (opts: JQuery.AjaxSettings) => {
    done: (cb: (res: unknown) => void) => { fail: (cb: () => void) => void };
  },
) {
  const ajax = vi.fn(impl);
  (globalThis as unknown as { $: { ajax: typeof ajax } }).$ = { ajax };
  return ajax;
}

function renderWidget({
  initialUrl = '',
  blockId = 'block-v1:Org+Course+Run+type@openedx_flashcards+block@123',
  contextKey = 'course-v1:Org+Course+Run',
  isLibrary = false,
  onSubmit = vi.fn(),
} = {}) {
  return render(
    <IntlProvider locale="en" defaultLocale="en">
      <Formik initialValues={{ url: initialUrl }} onSubmit={onSubmit}>
        <UploadWidget
          id="upload-test"
          label="Image"
          supportedFileFormats={['image/png', 'image/jpeg']}
          urlFieldName="url"
          blockId={blockId}
          contextKey={contextKey}
          isLibrary={isLibrary}
        />
      </Formik>
    </IntlProvider>,
  );
}

describe('UploadWidget', () => {
  afterEach(() => {
    delete (globalThis as unknown as { $?: unknown }).$;
  });

  it('defaults to upload mode with empty state and Upload button', () => {
    renderWidget({ initialUrl: '' });

    expect(
      screen.getByRole('radio', { name: messages.uploadFile.defaultMessage }),
    ).toBeChecked();
    expect(
      screen.getByRole('radio', {
        name: messages.urlFieldLabel.defaultMessage,
      }),
    ).not.toBeChecked();
    expect(
      screen.getByText(messages.emptyLabel.defaultMessage),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: messages.uploadFile.defaultMessage }),
    ).toBeInTheDocument();
  });

  it('triggers hidden file input synchronously when Upload button is clicked', async () => {
    const user = userEvent.setup();
    renderWidget({ initialUrl: '' });

    const fileInput = screen.getByLabelText(
      messages.fileInputAriaLabel.defaultMessage,
    ) as HTMLInputElement;
    const clickSpy = vi.spyOn(fileInput, 'click').mockImplementation(() => {});

    await user.click(
      screen.getByRole('button', { name: messages.uploadFile.defaultMessage }),
    );

    expect(clickSpy).toHaveBeenCalledTimes(1);
  });

  it('uploads a file to course assets and shows Replace and Download controls', async () => {
    const user = userEvent.setup();
    const ajax = mockJqueryAjax(() => ({
      done: (cb) => {
        cb({
          asset: {
            external_url: '/asset-v1:Org+Course+Run+type@asset+block@pic.png',
          },
        });
        return { fail: () => {} };
      },
    }));

    renderWidget({ isLibrary: false });

    const input = screen.getByLabelText(
      messages.fileInputAriaLabel.defaultMessage,
    ) as HTMLInputElement;
    const file = new File(['abc'], 'pic.png', { type: 'image/png' });
    await user.upload(input, file);

    await waitFor(() => {
      expect(screen.getByText('pic.png')).toBeInTheDocument();
    });
    expect(ajax).toHaveBeenCalledWith(
      expect.objectContaining({
        url: '/assets/course-v1:Org+Course+Run/',
        method: 'POST',
        dataType: 'json',
      }),
    );
    expect(
      screen.getByRole('button', { name: messages.replaceFile.defaultMessage }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: messages.downloadFile.defaultMessage }),
    ).toHaveAttribute(
      'href',
      '/asset-v1:Org+Course+Run+type@asset+block@pic.png',
    );
  });

  it('uploads a file to V2 library assets using PUT', async () => {
    const user = userEvent.setup();
    const ajax = mockJqueryAjax(() => ({
      done: (cb) => {
        cb({ path: 'static/lib pic.png' });
        return { fail: () => {} };
      },
    }));

    renderWidget({
      isLibrary: true,
      blockId: 'lb:Org:Lib:openedx_flashcards:123',
      contextKey: 'lib:Org:Lib',
    });

    const input = screen.getByLabelText(
      messages.fileInputAriaLabel.defaultMessage,
    ) as HTMLInputElement;
    const file = new File(['abc'], 'lib pic.png', { type: 'image/png' });
    await user.upload(input, file);

    await waitFor(() => {
      expect(screen.getByText('lib pic.png')).toBeInTheDocument();
    });
    expect(ajax).toHaveBeenCalledWith(
      expect.objectContaining({
        url: '/api/libraries/v2/blocks/lb:Org:Lib:openedx_flashcards:123/assets/static/lib%20pic.png',
        method: 'PUT',
        dataType: 'json',
      }),
    );
  });

  it('rejects files larger than 20 MB', async () => {
    const user = userEvent.setup();
    const ajax = mockJqueryAjax(() => ({
      done: () => ({ fail: () => {} }),
    }));
    renderWidget();

    const input = screen.getByLabelText(
      messages.fileInputAriaLabel.defaultMessage,
    ) as HTMLInputElement;
    const bigFile = new File(['x'], 'huge.png', { type: 'image/png' });
    Object.defineProperty(bigFile, 'size', { value: 20_000_001 });
    await user.upload(input, bigFile);

    await waitFor(() => {
      expect(
        screen.getByText(messages.fileTooLarge.defaultMessage),
      ).toBeInTheDocument();
    });
    expect(ajax).not.toHaveBeenCalled();
  });

  it('switches to File URL mode via radio and updates the url field', async () => {
    const user = userEvent.setup();
    renderWidget({ initialUrl: 'https://example.com/old.png' });

    await user.click(
      screen.getByRole('radio', {
        name: messages.urlFieldLabel.defaultMessage,
      }),
    );

    const urlInput = screen.getByRole('textbox', {
      name: messages.urlFieldLabel.defaultMessage,
    });
    expect(urlInput).toHaveValue('https://example.com/old.png');

    await user.clear(urlInput);
    await user.type(urlInput, 'https://example.com/new.png');
    await user.click(
      screen.getByRole('radio', { name: messages.uploadFile.defaultMessage }),
    );

    expect(screen.getByText('new.png')).toBeInTheDocument();
  });
});
