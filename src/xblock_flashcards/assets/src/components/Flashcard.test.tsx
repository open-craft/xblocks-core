import { createRef, type ComponentProps } from 'react';
import {
  render,
  screen,
  fireEvent,
} from '@opencraft/xblock-react-utils/testing';
import userEvent from '@testing-library/user-event';
import { ResponsiveContext } from '@openedx/paragon';
import { describe, it, expect, vi } from 'vitest';
import FlashCard from './Flashcard';
import type { CardType } from '../types';

const card: CardType = {
  key: 'A',
  front: { text: 'Apple', image: { url: '/front.png', alt: 'A red apple' } },
  back: { text: 'A fruit', image: { url: '/back.png', alt: '' } },
  editor_open: false,
};

type FlashCardProps = Partial<ComponentProps<typeof FlashCard>>;

const renderCard = (overrides: FlashCardProps = {}, width = 1200) => {
  const announce = vi.fn<(message: string) => void>(overrides.announce);
  const view = render(
    <ResponsiveContext.Provider value={{ width }}>
      <FlashCard card={card} {...overrides} announce={announce} />
    </ResponsiveContext.Provider>,
  );
  return { ...view, announce };
};

describe('FlashCard', () => {
  it('renders the front side when not flipped', () => {
    renderCard();

    expect(screen.getByRole('heading', { name: 'Apple' })).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: 'A fruit' }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole('button', { pressed: false })).toBeInTheDocument();
  });

  it('does not announce on render, leaving position to the caller', () => {
    const { announce } = renderCard();

    expect(announce).not.toHaveBeenCalled();
  });

  it('flips to the back side when clicked', async () => {
    const { announce } = renderCard();

    await userEvent.click(screen.getByRole('button'));

    expect(
      screen.queryByRole('heading', { name: 'Apple' }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'A fruit' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { pressed: true })).toBeInTheDocument();
    expect(announce).toHaveBeenLastCalledWith('Back: A fruit');
  });

  it('describes the active side in its accessible name', () => {
    renderCard();

    expect(screen.getByRole('button')).toHaveAccessibleName(
      'Front: Apple. Press Enter or Space to flip.',
    );
  });

  it('uses the back in the accessible name when flipped', async () => {
    renderCard();

    await userEvent.click(screen.getByRole('button'));

    expect(screen.getByRole('button')).toHaveAccessibleName(
      'Back: A fruit. Press Enter or Space to flip.',
    );
  });

  it('announces the back and then the front as it flips', async () => {
    const { announce } = renderCard();
    const button = screen.getByRole('button');

    await userEvent.click(button);
    expect(announce).toHaveBeenLastCalledWith('Back: A fruit');

    await userEvent.click(button);
    expect(announce).toHaveBeenLastCalledWith('Front: Apple');
  });

  it('returns to the front side when a different card is shown', async () => {
    const { announce, rerender } = renderCard();
    const button = screen.getByRole('button');

    await userEvent.click(button);
    expect(
      screen.getByRole('heading', { name: 'A fruit' }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: 'Apple' }),
    ).not.toBeInTheDocument();

    rerender(
      <ResponsiveContext.Provider value={{ width: 1200 }}>
        <FlashCard
          card={{
            ...card,
            key: 'B',
            front: { text: 'Ball', image: { url: '', alt: '' } },
            back: { text: 'A toy', image: { url: '', alt: '' } },
          }}
          announce={announce}
        />
      </ResponsiveContext.Provider>,
    );

    expect(screen.getByRole('heading', { name: 'Ball' })).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: 'A toy' }),
    ).not.toBeInTheDocument();
  });

  it.each([
    ['Enter', '{Enter}'],
    ['Space', ' '],
  ])('flips and announces for the %s key', async (_name, keys) => {
    const { announce } = renderCard();
    const button = screen.getByRole('button');
    button.focus();

    await userEvent.keyboard(keys);

    expect(
      screen.getByRole('heading', { name: 'A fruit' }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: 'Apple' }),
    ).not.toBeInTheDocument();
    expect(announce).toHaveBeenLastCalledWith('Back: A fruit');
  });

  it('prevents the default action for Enter and Space', () => {
    renderCard();
    const button = screen.getByRole('button');

    expect(fireEvent.keyDown(button, { key: 'Enter' })).toBe(false);
    expect(fireEvent.keyDown(button, { key: ' ' })).toBe(false);
  });

  it('ignores other keys', async () => {
    const { announce } = renderCard();
    const button = screen.getByRole('button');
    button.focus();
    announce.mockClear();

    await userEvent.keyboard('{ArrowRight}a');

    expect(screen.getByRole('heading', { name: 'Apple' })).toBeInTheDocument();
    expect(announce).not.toHaveBeenCalled();
  });

  it('forwards its ref to the interactive wrapper', () => {
    const ref = createRef<HTMLDivElement>();
    renderCard({ ref });

    expect(ref.current).toBe(screen.getByRole('button'));
  });

  it('renders images with their configured alt text', () => {
    renderCard();

    expect(screen.getByAltText('A red apple')).toHaveAttribute(
      'src',
      '/front.png',
    );
    expect(screen.getByAltText('')).toHaveAttribute('src', '/back.png');
  });

  it('omits images that have no url', async () => {
    renderCard({
      card: {
        key: 'B',
        front: { text: 'Ball', image: { url: '   ', alt: 'A ball' } },
        back: { text: 'A toy', image: { url: '', alt: 'A toy' } },
        editor_open: false,
      },
    });

    expect(screen.getByRole('heading', { name: 'Ball' })).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('button'));

    expect(screen.getByRole('heading', { name: 'A toy' })).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('uses the side text as the content title', () => {
    renderCard();

    expect(screen.getByTitle('Apple')).toHaveTextContent('Apple');
    expect(screen.getByTitle('A fruit')).toHaveTextContent('A fruit');
  });

  it('sizes the card dynamically based on screen size', () => {
    const { announce, rerender } = renderCard({}, 500);

    expect(screen.getByRole('button').parentElement).toHaveStyle({
      width: '100%',
    });

    rerender(
      <ResponsiveContext.Provider value={{ width: 1200 }}>
        <FlashCard card={card} announce={announce} />
      </ResponsiveContext.Provider>,
    );

    expect(screen.getByRole('button').parentElement).toHaveStyle({
      width: '32rem',
    });
  });
});
