import { render, screen } from '@opencraft/xblock-react-utils/testing';
import { describe, expect, it } from 'vitest';
import ProgressRing from './ProgressRing';

describe('ProgressRing', () => {
  it('displays current and total pages with progressbar semantics', () => {
    render(<ProgressRing current={1} total={3} />);

    const progressbar = screen.getByRole('progressbar', {
      name: 'Page 1 of 3',
    });
    expect(progressbar).toHaveAttribute('aria-valuenow', '1');
    expect(progressbar).toHaveAttribute('aria-valuemin', '1');
    expect(progressbar).toHaveAttribute('aria-valuemax', '3');
    expect(progressbar).toHaveTextContent('1/3');
  });

  it('updates stroke-dashoffset as progress advances', () => {
    const { container, rerender } = render(
      <ProgressRing current={1} total={2} />,
    );
    const bar = container.querySelector('.matching-progress-bar');
    const halfOffset = Number(bar?.getAttribute('stroke-dashoffset'));

    rerender(<ProgressRing current={2} total={2} />);
    const fullOffset = Number(bar?.getAttribute('stroke-dashoffset'));

    expect(halfOffset).toBeGreaterThan(0);
    expect(fullOffset).toBeCloseTo(0);
  });

  it('clamps out-of-range current and non-positive total safely', () => {
    const { rerender } = render(<ProgressRing current={0} total={3} />);
    expect(
      screen.getByRole('progressbar', { name: 'Page 1 of 3' }),
    ).toHaveTextContent('1/3');

    rerender(<ProgressRing current={9} total={3} />);
    expect(
      screen.getByRole('progressbar', { name: 'Page 3 of 3' }),
    ).toHaveTextContent('3/3');

    rerender(<ProgressRing current={2} total={0} />);
    const clampedBar = screen.getByRole('progressbar', { name: 'Page 1 of 1' });
    expect(clampedBar).toHaveAttribute('aria-valuemax', '1');
    expect(clampedBar).toHaveTextContent('1/1');
  });
});
