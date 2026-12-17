import { render } from '@opencraft/xblock-react-utils/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Confetti from './Confetti';

describe('Confetti', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('renders three staggered bursts upfront via CSS animation-delay with zero JS timers', () => {
    vi.useFakeTimers();
    const { container } = render(<Confetti />);

    expect(vi.getTimerCount()).toBe(0);

    const wrapper = container.querySelector('.confetti-container');
    expect(wrapper).not.toBeNull();
    expect(wrapper).toHaveAttribute('aria-hidden', 'true');

    const particles = Array.from(
      container.querySelectorAll<HTMLElement>('.confetti'),
    );
    expect(particles).toHaveLength(60);

    const delays = particles.map((el) =>
      el.style.getPropertyValue('--confetti-delay'),
    );
    expect(delays.filter((d) => d === '0s')).toHaveLength(20);
    expect(delays.filter((d) => d === '0.8s')).toHaveLength(20);
    expect(delays.filter((d) => d === '1.6s')).toHaveLength(20);
  });

  it('suppresses confetti when prefers-reduced-motion is reduce', () => {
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

    const { container } = render(<Confetti />);
    expect(container.querySelector('.confetti-container')).toBeNull();

    window.matchMedia = originalMatchMedia;
  });
});
