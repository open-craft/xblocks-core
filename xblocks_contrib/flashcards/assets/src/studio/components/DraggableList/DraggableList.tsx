import {
  DndContext,
  type DragEndEvent,
  DragOverlay,
  type DragStartEvent,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import type React from 'react';
import { useCallback } from 'react';
import { createPortal } from 'react-dom';
import { verticalSortableListCollisionDetection } from './verticalSortableList.ts';

export interface DraggableListProps<T extends { id: string }> {
  itemList: T[];
  setState: React.Dispatch<React.SetStateAction<T[]>>;
  updateOrder: () => (list: T[]) => void;
  children: React.ReactNode;
  renderOverlay?: (activeId: string | null) => React.ReactNode;
  activeId?: string | null;
  setActiveId?: (id: string | null) => void;
}

const DraggableList = <T extends { id: string }>({
  itemList,
  setState,
  updateOrder,
  children,
  renderOverlay,
  activeId = null,
  setActiveId,
}: DraggableListProps<T>) => {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      if (over && active.id !== over.id) {
        const oldIndex = itemList.findIndex((item) => item.id === active.id);
        const newIndex = itemList.findIndex((item) => item.id === over.id);
        const updatedArray = arrayMove(itemList, oldIndex, newIndex);
        setState(updatedArray);
        updateOrder()(updatedArray);
      }
      setActiveId?.(null);
    },
    [itemList, setState, updateOrder, setActiveId],
  );

  const handleDragStart = useCallback(
    (event: DragStartEvent) => {
      setActiveId?.(String(event.active.id));
    },
    [setActiveId],
  );

  const handleDragCancel = useCallback(() => {
    setActiveId?.(null);
  }, [setActiveId]);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={verticalSortableListCollisionDetection}
      onDragEnd={handleDragEnd}
      onDragStart={handleDragStart}
      onDragCancel={handleDragCancel}
      modifiers={[restrictToVerticalAxis]}
    >
      <SortableContext
        items={itemList.map((item) => item.id)}
        strategy={verticalListSortingStrategy}
      >
        {children}
      </SortableContext>
      {renderOverlay &&
        createPortal(
          <DragOverlay>
            {activeId ? renderOverlay(activeId) : null}
          </DragOverlay>,
          document.body,
        )}
    </DndContext>
  );
};

export default DraggableList;
