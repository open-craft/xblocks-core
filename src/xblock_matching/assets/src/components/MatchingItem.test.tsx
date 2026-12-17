import { createRef } from 'react';
import {
  fireEvent,
  render,
  screen,
} from '@opencraft/xblock-react-utils/testing';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { PageItem } from '../types';
import MatchingItem from './MatchingItem';

const item: PageItem = {
  id: 'pair-1-left-0',
  text: 'Apple',
  side: 'left',
};

describe('MatchingItem', () => {
  it('renders an idle outline-primary Paragon button with item text and title', () => {
    render(<MatchingItem item={item} status="idle" onSelect={vi.fn()} />);

    const button = screen.getByRole('button', { name: 'Apple' });
    expect(button).toHaveAttribute('title', 'Apple');
    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(button).not.toHaveAttribute('aria-disabled');
    expect(button).toHaveClass('matching-item', 'btn-outline-primary');
  });

  it('reflects selected and incorrect statuses', () => {
    const { rerender } = render(
      <MatchingItem item={item} status="selected" onSelect={vi.fn()} />,
    );
    expect(screen.getByRole('button', { pressed: true })).toHaveClass(
      'btn-outline-primary',
      'active',
    );

    rerender(
      <MatchingItem item={item} status="incorrect" onSelect={vi.fn()} />,
    );
    expect(screen.getByRole('button')).toHaveClass(
      'btn-outline-danger',
      'active',
      'matching-item-incorrect',
    );

    rerender(
      <MatchingItem item={item} status="incorrect-alt" onSelect={vi.fn()} />,
    );
    expect(screen.getByRole('button')).toHaveClass(
      'btn-outline-danger',
      'active',
      'matching-item-incorrect',
      'matching-item-incorrect-alt',
    );
  });

  it('disables interaction when matched', async () => {
    const onSelect = vi.fn();
    render(<MatchingItem item={item} status="matched" onSelect={onSelect} />);

    const matchedButton = screen.getByRole('button', { name: 'Apple' });
    expect(matchedButton).toHaveClass(
      'btn-outline-success',
      'matching-item-matched',
    );
    expect(matchedButton).toHaveAttribute('aria-disabled', 'true');

    await userEvent.click(matchedButton);
    expect(onSelect).not.toHaveBeenCalled();
  });

  it('invokes onAnimationEnd only for matching target animations on incorrect and matched items', () => {
    const onAnimationEnd = vi.fn();
    const { rerender } = render(
      <MatchingItem
        item={item}
        status="idle"
        onSelect={vi.fn()}
        onAnimationEnd={onAnimationEnd}
      />,
    );

    const button = screen.getByRole('button', { name: 'Apple' });
    // Idle items ignore animationEnd events.
    fireEvent.animationEnd(button);
    expect(onAnimationEnd).not.toHaveBeenCalled();

    rerender(
      <MatchingItem
        item={item}
        status="selected"
        onSelect={vi.fn()}
        onAnimationEnd={onAnimationEnd}
      />,
    );
    // Selected items ignore animationEnd events.
    fireEvent.animationEnd(button);
    expect(onAnimationEnd).not.toHaveBeenCalled();

    rerender(
      <MatchingItem
        item={item}
        status="incorrect"
        onSelect={vi.fn()}
        onAnimationEnd={onAnimationEnd}
      />,
    );
    // Bubbled event from child span is ignored.
    fireEvent.animationEnd(screen.getByText('Apple'));
    expect(onAnimationEnd).not.toHaveBeenCalled();

    // Unrelated animationName is ignored.
    fireEvent.animationEnd(button, { animationName: 'unrelated-anim' });
    expect(onAnimationEnd).not.toHaveBeenCalled();

    fireEvent.animationEnd(button, { animationName: 'matching-incorrect' });
    fireEvent.animationEnd(button, {
      animationName: 'matching-incorrect-reduced',
    });
    fireEvent.animationEnd(button);
    expect(onAnimationEnd).toHaveBeenCalledTimes(3);

    onAnimationEnd.mockClear();
    rerender(
      <MatchingItem
        item={item}
        status="incorrect-alt"
        onSelect={vi.fn()}
        onAnimationEnd={onAnimationEnd}
      />,
    );
    fireEvent.animationEnd(button, {
      animationName: 'matching-incorrect-dupe',
    });
    fireEvent.animationEnd(button, {
      animationName: 'matching-incorrect-reduced-dupe',
    });
    expect(onAnimationEnd).toHaveBeenCalledTimes(2);

    onAnimationEnd.mockClear();
    rerender(
      <MatchingItem
        item={item}
        status="matched"
        onSelect={vi.fn()}
        onAnimationEnd={onAnimationEnd}
      />,
    );
    // Incorrect animationEnd events are ignored once matched.
    fireEvent.animationEnd(button, { animationName: 'matching-incorrect' });
    expect(onAnimationEnd).not.toHaveBeenCalled();

    fireEvent.animationEnd(button, { animationName: 'matching-fade-out' });
    fireEvent.animationEnd(button);
    expect(onAnimationEnd).toHaveBeenCalledTimes(2);
    expect(onAnimationEnd).toHaveBeenCalledWith(item);
  });

  it('renders an empty placeholder slot when removed', () => {
    const { container } = render(
      <MatchingItem item={item} status="removed" onSelect={vi.fn()} />,
    );

    expect(screen.queryByRole('button')).toBeNull();
    expect(container.querySelector('.matching-item-slot')).not.toBeNull();
  });

  it('calls onSelect on click and Space/Enter keys and forwards ref', async () => {
    const onSelect = vi.fn();
    const ref = createRef<HTMLButtonElement>();
    render(
      <MatchingItem ref={ref} item={item} status="idle" onSelect={onSelect} />,
    );

    const button = screen.getByRole('button', { name: 'Apple' });
    expect(ref.current).toBe(button);

    await userEvent.click(button);
    button.focus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');

    expect(onSelect).toHaveBeenCalledTimes(3);
    expect(onSelect).toHaveBeenCalledWith(item);
  });
});
