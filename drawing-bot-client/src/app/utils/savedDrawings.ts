import type { ClientSavedDrawing, DrawingResponse } from '../../types/user.types';

const DEFAULT_SAVE_TITLE = 'Drawing without title';

export function buildDefaultTitle() {
  return `Drawing ${new Date().toLocaleString('he-IL')}`;
}

export function normalizeSavedDrawing(candidate: unknown): ClientSavedDrawing | null {
  if (!candidate || typeof candidate !== 'object') {
    return null;
  }

  const drawingObject = candidate as Record<string, unknown>;
  const drawingStateJson =
    typeof drawingObject.drawingStateJson === 'string'
      ? drawingObject.drawingStateJson
      : typeof drawingObject.DrawingStateJson === 'string'
        ? drawingObject.DrawingStateJson
        : null;

  if (!drawingStateJson) {
    return null;
  }

  const title =
    typeof drawingObject.title === 'string'
      ? drawingObject.title
      : typeof drawingObject.Title === 'string'
        ? drawingObject.Title
        : DEFAULT_SAVE_TITLE;

  const createdAt =
    typeof drawingObject.createdAt === 'string'
      ? drawingObject.createdAt
      : typeof drawingObject.CreatedAt === 'string'
        ? drawingObject.CreatedAt
        : new Date().toISOString();

  const chatMessagesJson =
    typeof drawingObject.chatMessagesJson === 'string'
      ? drawingObject.chatMessagesJson
      : typeof drawingObject.ChatMessagesJson === 'string'
        ? drawingObject.ChatMessagesJson
        : undefined;

  const idCandidate =
    drawingObject.id ?? drawingObject.drawingId ?? drawingObject.Id ?? drawingObject.DrawingId;
  const id =
    typeof idCandidate === 'number' || typeof idCandidate === 'string'
      ? String(idCandidate)
      : `${title}-${createdAt}`;

  return {
    id,
    title,
    drawingStateJson,
    chatMessagesJson,
    createdAt,
  };
}

export function normalizeDrawingsList(drawings: DrawingResponse[] | undefined): ClientSavedDrawing[] {
  if (!Array.isArray(drawings)) {
    return [];
  }

  return drawings
    .map((item) => normalizeSavedDrawing(item))
    .filter((item): item is ClientSavedDrawing => item !== null);
}
