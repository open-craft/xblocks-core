import { render, screen } from '@opencraft/xblock-react-utils/testing';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import EndScreen from './EndScreen';

describe('EndScreen', () => {
  it('renders untimed completion message without best-time stats', () => {
    render(<EndScreen hasTimer={false} result={null} onPlayAgain={vi.fn()} />);

    expect(
      screen.queryByRole('region', { name: 'Game results' }),
    ).not.toBeNull();
    expect(
      screen.queryByRole('heading', { level: 2, name: 'Congratulations!' }),
    ).not.toBeNull();
    expect(
      screen.queryByText(/You successfully matched all items\./),
    ).not.toBeNull();
    expect(screen.queryByText('A new personal best!')).toBeNull();
  });

  it('renders first-ever personal best when prev_best_time is null', () => {
    render(
      <EndScreen
        hasTimer={true}
        result={{ new_time: 14, prev_best_time: null }}
        onPlayAgain={vi.fn()}
      />,
    );

    expect(screen.queryByText('0:14')).not.toBeNull();
    expect(screen.queryByText('A new personal best!')).not.toBeNull();
    expect(screen.queryByText(/Previous best:/)).toBeNull();
  });

  it('renders new personal best with previous best when beaten', () => {
    render(
      <EndScreen
        hasTimer={true}
        result={{ new_time: 12, prev_best_time: 20 }}
        onPlayAgain={vi.fn()}
      />,
    );

    expect(screen.queryByText('0:12')).not.toBeNull();
    expect(screen.queryByText('A new personal best!')).not.toBeNull();
    expect(screen.queryByText('Previous best: 0:20')).not.toBeNull();
  });

  it('renders personal best comparison when slower than or equal to best time', () => {
    render(
      <EndScreen
        hasTimer={true}
        result={{ new_time: 25, prev_best_time: 12 }}
        onPlayAgain={vi.fn()}
      />,
    );

    // partial lookup as <strong> tag holds the timing and cant be pulled
    // in a single queryByText
    expect(
      screen.getByText(/You completed the matching game in/),
    ).toHaveTextContent('You completed the matching game in 0:25');
    expect(screen.queryByText('Your personal best')).not.toBeNull();
    expect(screen.queryByText('0:12')).not.toBeNull();
  });

  it('omits personal-best claim when score save failed', () => {
    render(
      <EndScreen
        hasTimer={true}
        result={{ new_time: 14, prev_best_time: null }}
        saveFailed={true}
        onPlayAgain={vi.fn()}
      />,
    );

    expect(
      screen.getByText(/You completed the matching game in/),
    ).toHaveTextContent('You completed the matching game in 0:14');
    expect(screen.queryByText(/Keep up the good work!/)).not.toBeNull();
    expect(screen.queryByText('A new personal best!')).toBeNull();
    expect(screen.queryByText('Your personal best')).toBeNull();
  });

  it('focuses results container on mount and calls onPlayAgain', async () => {
    const onPlayAgain = vi.fn();
    render(
      <EndScreen hasTimer={false} result={null} onPlayAgain={onPlayAgain} />,
    );

    expect(screen.getByRole('region', { name: 'Game results' })).toHaveFocus();
    await userEvent.click(screen.getByRole('button', { name: 'Play again' }));
    expect(onPlayAgain).toHaveBeenCalledTimes(1);
  });

  it('omits confetti when user prefers reduced motion', () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }));

    const { container } = render(
      <EndScreen hasTimer={false} result={null} onPlayAgain={vi.fn()} />,
    );

    expect(container.querySelector('.confetti-container')).toBeNull();
    window.matchMedia = originalMatchMedia;
  });
});
