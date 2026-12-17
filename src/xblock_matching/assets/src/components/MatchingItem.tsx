import { forwardRef, type AnimationEvent } from 'react';
import { Button } from '@openedx/paragon';
import type { ItemStatus, PageItem } from '../types';

interface MatchingItemProps {
  item: PageItem;
  status: ItemStatus;
  onSelect: (item: PageItem) => void;
  onAnimationEnd?: (item: PageItem) => void;
}

const VARIANT_BY_STATUS: Record<
  Exclude<ItemStatus, 'removed'>,
  'outline-primary' | 'outline-danger' | 'outline-success'
> = {
  idle: 'outline-primary',
  selected: 'outline-primary',
  incorrect: 'outline-danger',
  'incorrect-alt': 'outline-danger',
  matched: 'outline-success',
};

const STATE_CLASS_BY_STATUS: Partial<
  Record<Exclude<ItemStatus, 'removed'>, string>
> = {
  incorrect: 'matching-item-incorrect',
  // using both the css classes follow base->modifier pattern of classes
  'incorrect-alt': 'matching-item-incorrect matching-item-incorrect-alt',
  matched: 'matching-item-matched',
};

const MatchingItem = forwardRef<HTMLButtonElement, MatchingItemProps>(
  ({ item, status, onSelect, onAnimationEnd }, ref) => {
    if (status === 'removed') {
      return <div className="matching-item-slot" aria-hidden="true" />;
    }

    const isMatched = status === 'matched';
    const isIncorrect = status === 'incorrect' || status === 'incorrect-alt';

    const handleClick = () => {
      if (isMatched) return;
      onSelect(item);
    };

    const handleAnimationEnd = (e: AnimationEvent<HTMLButtonElement>) => {
      if (e.target !== e.currentTarget) return;
      if (
        isIncorrect &&
        (!e.animationName ||
          e.animationName === 'matching-incorrect' ||
          e.animationName === 'matching-incorrect-dupe' ||
          e.animationName === 'matching-incorrect-reduced' ||
          e.animationName === 'matching-incorrect-reduced-dupe')
      ) {
        onAnimationEnd?.(item);
      } else if (
        isMatched &&
        (!e.animationName || e.animationName === 'matching-fade-out')
      ) {
        onAnimationEnd?.(item);
      }
    };

    const stateClass = STATE_CLASS_BY_STATUS[status] ?? '';

    return (
      <div className="matching-item-slot">
        <Button
          ref={ref}
          variant={VARIANT_BY_STATUS[status]}
          active={status === 'selected' || isIncorrect}
          className={`matching-item w-100 h-100 d-flex align-items-center justify-content-center text-center ${stateClass}`}
          title={item.text}
          aria-pressed={status === 'selected'}
          aria-disabled={isMatched ? true : undefined}
          onClick={handleClick}
          onAnimationEnd={handleAnimationEnd}
        >
          <span className="overflow-auto w-100 mh-100">{item.text}</span>
        </Button>
      </div>
    );
  },
);

MatchingItem.displayName = 'MatchingItem';

export default MatchingItem;
