import type { DragEndEvent } from '@dnd-kit/core';
import { act, render } from '@testing-library/react';
import type React from 'react';
import { describe, expect, it, vi } from 'vitest';
import DraggableList from './DraggableList.tsx';

let endDrag: ((event: DragEndEvent) => void) | undefined;

vi.mock('@dnd-kit/core', async () => {
  const actual =
    await vi.importActual<typeof import('@dnd-kit/core')>('@dnd-kit/core');
  return {
    ...actual,
    DndContext: ({
      onDragEnd,
      children,
    }: {
      onDragEnd: (event: DragEndEvent) => void;
      children: React.ReactNode;
    }) => {
      endDrag = onDragEnd;
      return <>{children}</>;
    },
  };
});

const items = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];

const drop = (activeId: string, overId: string | null) =>
  act(() => {
    endDrag?.({
      active: { id: activeId },
      over: overId ? { id: overId } : null,
    } as unknown as DragEndEvent);
  });

describe('DraggableList', () => {
  it('reports the new order even when setState defers its updater', () => {
    const persist = vi.fn();
    const deferringSetState = vi.fn();
    render(
      <DraggableList
        itemList={items}
        setState={deferringSetState}
        updateOrder={() => persist}
      >
        <div />
      </DraggableList>,
    );

    drop('a', 'c');

    expect(persist).toHaveBeenCalledWith([
      { id: 'b' },
      { id: 'c' },
      { id: 'a' },
    ]);
    expect(deferringSetState).toHaveBeenCalledWith([
      { id: 'b' },
      { id: 'c' },
      { id: 'a' },
    ]);
  });

  it('does nothing when the item is dropped outside the list', () => {
    const persist = vi.fn();
    const setState = vi.fn();
    render(
      <DraggableList
        itemList={items}
        setState={setState}
        updateOrder={() => persist}
      >
        <div />
      </DraggableList>,
    );

    drop('a', null);

    expect(persist).not.toHaveBeenCalled();
    expect(setState).not.toHaveBeenCalled();
  });
});
