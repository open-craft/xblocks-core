import type { CollisionDetection, DroppableContainer } from '@dnd-kit/core';

const collision = (droppableContainer?: DroppableContainer) => ({
  id: droppableContainer?.id ?? '',
  value: droppableContainer,
});

const byTopAscending = (a: DroppableContainer, b: DroppableContainer) =>
  (a?.rect.current?.top ?? 0) - (b?.rect.current?.top ?? 0);

const highestDroppableContainerMajorityCovered: CollisionDetection = ({
  droppableContainers,
  collisionRect,
}) => {
  const ascending = [...droppableContainers].sort(byTopAscending);

  for (const droppableContainer of ascending) {
    const {
      rect: { current: droppableRect },
    } = droppableContainer;

    if (droppableRect) {
      const coveredPercentage =
        (droppableRect.top + droppableRect.height - collisionRect.top) /
        droppableRect.height;

      if (coveredPercentage > 0.5) {
        return [collision(droppableContainer)];
      }
    }
  }

  return [collision(ascending[0])];
};

const lowestDroppableContainerMajorityCovered: CollisionDetection = ({
  droppableContainers,
  collisionRect,
}) => {
  const descending = [...droppableContainers].sort(byTopAscending).reverse();

  for (const droppableContainer of descending) {
    const {
      rect: { current: droppableRect },
    } = droppableContainer;

    if (droppableRect) {
      const coveredPercentage =
        (collisionRect.bottom - droppableRect.top) / droppableRect.height;

      if (coveredPercentage > 0.5) {
        return [collision(droppableContainer)];
      }
    }
  }

  return [collision(descending[0])];
};

export const verticalSortableListCollisionDetection: CollisionDetection = (
  args,
) => {
  if (args.collisionRect.top < (args.active.rect.current?.initial?.top ?? 0)) {
    return highestDroppableContainerMajorityCovered(args);
  }
  return lowestDroppableContainerMajorityCovered(args);
};
