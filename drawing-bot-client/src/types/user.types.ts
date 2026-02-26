import type { ChatMessage } from './chat.types';
import type { DrawingState } from './drawing.types';

export interface LoginDto {
  email: string;
}

export interface RegisterDto {
  username: string;
  email: string;
}

export interface SaveDrawingDto {
  userId: number;
  title: string;
  drawingStateJson: string;
  chatMessagesJson: string;
}

export interface SaveDrawingResponse {
  message?: string;
  drawingId?: number;
}

export interface UserResponse {
  id: number;
  username: string;
  email: string;
  drawings?: DrawingResponse[];
}

export interface DrawingResponse {
  id?: number;
  drawingId?: number;
  userId?: number;
  title?: string;
  drawingStateJson?: string;
  chatMessagesJson?: string;
  createdAt?: string;
  [key: string]: unknown;
}

export interface ClientSavedDrawing {
  id: string;
  title: string;
  drawingStateJson: string;
  chatMessagesJson?: string;
  createdAt: string;
}

export type ApiResult<T> =
  | {
      ok: true;
      status: number;
      data: T;
    }
  | {
      ok: false;
      status: number;
      error: string;
    };

export function parseDrawingStateJson(drawingStateJson: string): DrawingState | null {
  try {
    const parsed = JSON.parse(drawingStateJson) as Partial<DrawingState>;
    if (!parsed || !Array.isArray(parsed.groups)) {
      return null;
    }

    return { groups: parsed.groups };
  } catch {
    return null;
  }
}

export function parseChatMessagesJson(chatMessagesJson: string): ChatMessage[] | null {
  try {
    const parsed = JSON.parse(chatMessagesJson) as unknown;
    if (!Array.isArray(parsed)) {
      return null;
    }

    const messages = parsed.filter((item): item is ChatMessage => {
      if (!item || typeof item !== 'object') {
        return false;
      }

      const candidate = item as Partial<ChatMessage>;
      return (
        typeof candidate.id === 'string' &&
        (candidate.role === 'user' || candidate.role === 'bot') &&
        typeof candidate.content === 'string' &&
        typeof candidate.timestamp === 'string'
      );
    });

    return messages;
  } catch {
    return null;
  }
}
