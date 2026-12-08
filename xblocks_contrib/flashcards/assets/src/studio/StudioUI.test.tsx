import {
  RuntimeContext,
  type XBlockRuntime,
} from '@opencraft/xblock-react-utils';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { IntlProvider } from 'react-intl';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { FlashcardsData } from '../types.ts';
import { FlashcardsStudioContext } from './context.tsx';
import messages from './messages.ts';
import StudioUI from './StudioUI.tsx';

function renderStudio(initialData: FlashcardsData) {
  const notify = vi.fn();
  const runtime: XBlockRuntime = {
    handlerUrl: (_el, name) => `/handler/${name}`,
    notify,
  };
  const element = document.createElement('div');

  const result = render(
    <IntlProvider locale="en" defaultLocale="en">
      <RuntimeContext.Provider value={{ runtime, element }}>
        <FlashcardsStudioContext.Provider
          value={{
            blockId: 'block-1',
            contextKey: 'course-v1:Org+Course+Run',
            isLibrary: false,
            staticRootUrl: '',
          }}
        >
          <StudioUI initialData={initialData} />
        </FlashcardsStudioContext.Provider>
      </RuntimeContext.Provider>
    </IntlProvider>,
  );

  return { ...result, notify };
}

describe('StudioUI', () => {
  afterEach(() => {
    delete (globalThis as unknown as { $?: unknown }).$;
  });

  it('renders existing cards, lets author add/edit/delete/toggle and save', async () => {
    const user = userEvent.setup();
    const ajax = vi.fn(() => ({
      done: (cb: (res: unknown) => void) => {
        cb({ result: 'success' });
        return { fail: () => {} };
      },
    }));
    (globalThis as unknown as { $: { ajax: typeof ajax } }).$ = { ajax };

    const { notify } = renderStudio({
      display_name: 'Initial Deck',
      is_shuffled: true,
      cards: [
        {
          key: 'c1',
          front: { text: 'Question 1', image: { url: '', alt: '' } },
          back: { text: 'Answer 1', image: { url: '', alt: '' } },
          editor_open: false,
        },
        {
          key: 'c2',
          front: { text: 'Question 2', image: { url: '', alt: '' } },
          back: { text: 'Answer 2', image: { url: '', alt: '' } },
          editor_open: false,
        },
      ],
    });

    expect(screen.getByText('Editing: Initial Deck')).toBeInTheDocument();
    expect(screen.getByText('Question 1')).toBeInTheDocument();
    expect(screen.getByText('Question 2')).toBeInTheDocument();

    // Edit title
    await user.click(
      screen.getByLabelText(messages.editDisplayName.defaultMessage),
    );
    const titleInput = screen.getByLabelText(
      messages.displayNameLabel.defaultMessage,
    );
    await user.clear(titleInput);
    await user.type(titleInput, 'Renamed Deck{Enter}');
    expect(screen.getByText('Editing: Renamed Deck')).toBeInTheDocument();

    // Delete second card
    const actionButtons = screen.getAllByLabelText(
      messages.cardActionsLabel.defaultMessage,
    );
    await user.click(actionButtons[1]);
    await user.click(screen.getByText(messages.deleteLabel.defaultMessage));
    expect(screen.queryByText('Question 2')).not.toBeInTheDocument();

    // Add an empty card (should be filtered out on save)
    await user.click(
      screen.getByRole('button', { name: messages.addLabel.defaultMessage }),
    );
    expect(
      screen.getByText(messages.frontOfCardLabel.defaultMessage),
    ).toBeInTheDocument();

    // Toggle shuffle off
    await user.click(
      screen.getByRole('switch', {
        name: messages.shuffleLabel.defaultMessage,
      }),
    );

    // Save
    await user.click(
      screen.getByRole('button', { name: messages.saveButton.defaultMessage }),
    );

    await waitFor(() => {
      expect(ajax).toHaveBeenCalledWith(
        expect.objectContaining({
          url: '/handler/studio_save',
          method: 'POST',
          data: JSON.stringify({
            display_name: 'Renamed Deck',
            is_shuffled: false,
            cards: [
              {
                key: 'c1',
                front: { text: 'Question 1', image: { url: '', alt: '' } },
                back: { text: 'Answer 1', image: { url: '', alt: '' } },
                editor_open: false,
              },
            ],
          }),
        }),
      );
    });
    expect(notify).toHaveBeenCalledWith('save', { state: 'start' });
    expect(notify).toHaveBeenCalledWith('save', { state: 'end' });
  });

  it('notifies runtime cancel when Cancel is clicked', async () => {
    const user = userEvent.setup();
    const { notify } = renderStudio({
      display_name: 'Flashcards',
      is_shuffled: true,
      cards: [],
    });

    await user.click(
      screen.getByRole('button', {
        name: messages.cancelButton.defaultMessage,
      }),
    );
    expect(notify).toHaveBeenCalledWith('cancel', {});
  });
});
