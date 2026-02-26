import { create } from 'zustand';
import type { DrawingState } from '../types/drawing.types';

function cloneDrawingState(drawingState: DrawingState): DrawingState {
  return {
    groups: drawingState.groups.map((group) => ({
      ...group,
      shapes: group.shapes.map((shape) => ({
        ...shape,
        points: shape.points ? [...shape.points] : undefined,
      })),
    })),
  };
}

interface DrawingStore extends DrawingState {
  canvasWidth: number;
  canvasHeight: number;
  historySnapshots: DrawingState[];
  historyIndex: number;
  setDrawingState: (drawingState: DrawingState) => void;
  loadDrawingState: (drawingState: DrawingState) => void;
  applyChatActionResult: (drawingState: DrawingState) => void;
  setCanvasSize: (width: number, height: number) => void;
  clearDrawing: () => void;
  undoLastChatAction: () => void;
  redoLastChatAction: () => void;
}

export const useDrawingStore = create<DrawingStore>((set) => ({
  groups: [],
  canvasWidth: 800,
  canvasHeight: 600,
  historySnapshots: [{ groups: [] }],
  historyIndex: 0,
  setDrawingState: (drawingState: DrawingState) =>
    set({ groups: cloneDrawingState(drawingState).groups }),
  loadDrawingState: (drawingState: DrawingState) =>
    set(() => {
      const snapshot = cloneDrawingState(drawingState);
      return {
        groups: snapshot.groups,
        historySnapshots: [snapshot],
        historyIndex: 0,
      };
    }),
  applyChatActionResult: (drawingState: DrawingState) =>
    set((state) => {
      const nextSnapshot = cloneDrawingState(drawingState);
      const nextHistory = state.historySnapshots.slice(0, state.historyIndex + 1);
      nextHistory.push(nextSnapshot);

      return {
        groups: nextSnapshot.groups,
        historySnapshots: nextHistory,
        historyIndex: nextHistory.length - 1,
      };
    }),
  setCanvasSize: (width: number, height: number) =>
    set({ canvasWidth: width, canvasHeight: height }),
  clearDrawing: () =>
    set({
      groups: [],
      historySnapshots: [{ groups: [] }],
      historyIndex: 0,
    }),
  undoLastChatAction: () =>
    set((state) => {
      if (state.historyIndex <= 0) {
        return state;
      }

      const nextIndex = state.historyIndex - 1;
      const previousSnapshot = state.historySnapshots[nextIndex];

      return {
        historyIndex: nextIndex,
        groups: cloneDrawingState(previousSnapshot).groups,
      };
    }),
  redoLastChatAction: () =>
    set((state) => {
      if (state.historyIndex >= state.historySnapshots.length - 1) {
        return state;
      }

      const nextIndex = state.historyIndex + 1;
      const nextSnapshot = state.historySnapshots[nextIndex];

      return {
        historyIndex: nextIndex,
        groups: cloneDrawingState(nextSnapshot).groups,
      };
    }),
}));
