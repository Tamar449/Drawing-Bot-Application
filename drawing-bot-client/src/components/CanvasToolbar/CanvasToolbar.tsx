import { useCallback } from 'react';
import { useChatStore } from '../../store/chatStore';
import { useDrawingStore } from '../../store/drawingStore';
import type { UserResponse } from '../../types/user.types';
import './CanvasToolbar.css';

interface CanvasToolbarProps {
  currentUser: UserResponse;
  isGuest: boolean;
  isDrawingsView: boolean;
  saveLoading: boolean;
  saveStatus: { type: 'success' | 'error'; text: string } | null;
  onSaveToAccount: () => Promise<void>;
  onLogout: () => void;
  onOpenMyDrawings: () => void;
  onOpenCanvas: () => void;
}


export function CanvasToolbar({
  currentUser,
  isGuest,
  isDrawingsView,
  saveLoading,
  saveStatus,
  onSaveToAccount,
  onLogout,
  onOpenMyDrawings,
  onOpenCanvas,
}: CanvasToolbarProps) {
  const historyIndex = useDrawingStore((state) => state.historyIndex);
  const historySnapshots = useDrawingStore((state) => state.historySnapshots);
  const clearDrawing = useDrawingStore((state) => state.clearDrawing);
  const undoLastChatAction = useDrawingStore((state) => state.undoLastChatAction);
  const redoLastChatAction = useDrawingStore((state) => state.redoLastChatAction);
  const clearMessages = useChatStore((state) => state.clearMessages);

  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < historySnapshots.length - 1;

  const handleNewDrawing = useCallback(() => {
    clearDrawing();
    clearMessages();
    onOpenCanvas();
  }, [clearDrawing, clearMessages, onOpenCanvas]);

  return (
    <div className="canvas-toolbar-wrap">
      <div className="canvas-toolbar">
        <button type="button" onClick={handleNewDrawing}>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="canvas-toolbar__icon">
            <path
              d="M12 5v14M5 12h14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          ציור חדש
        </button>

        <button type="button" onClick={() => void onSaveToAccount()} disabled={isGuest || saveLoading }>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="canvas-toolbar__icon">
            <path
              d="M5 4h11l3 3v13H5V4zm4 0v6h6V4M9 20v-6h6v6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {saveLoading ? 'שומר...' : 'שמירת הציור'}
        </button>

        <button
          type="button"
          onClick={undoLastChatAction}
          disabled={!canUndo || isDrawingsView}
          aria-label="ביטול פעולה אחרונה"
          title="ביטול"
          className="canvas-toolbar__icon-button"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="canvas-toolbar__icon">
            <path
              d="m14 7 6 5-6 5M20 12h-8a7 7 0 0 0-7 7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          type="button"
          onClick={redoLastChatAction}
          disabled={!canRedo || isDrawingsView}
          aria-label="ביצוע חוזר של פעולה אחרונה"
          title="ביצוע חוזר"
          className="canvas-toolbar__icon-button"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="canvas-toolbar__icon">
            <path
              d="M10 7 4 12l6 5M4 12h8a7 7 0 0 1 7 7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <div className="canvas-toolbar__user-area">
          <span className="canvas-toolbar__greeting">שלום, {currentUser?.username ?? 'אורח'}</span>
          {!isGuest && (
            <button type="button" onClick={isDrawingsView ? onOpenCanvas : onOpenMyDrawings}>
              {isDrawingsView ? 'חזרה לקנבס' : 'הציורים שלי'}
            </button>
          )}
          <button type="button" className="canvas-toolbar__logout" onClick={onLogout}>
            התנתקות
          </button>
        </div>
      </div>

      {saveStatus && (
        <p
          className={`canvas-toolbar__status ${
            saveStatus.type === 'error'
              ? 'canvas-toolbar__status--error'
              : 'canvas-toolbar__status--success'
          }`}
        >
          {saveStatus.text}
        </p>
      )}
      {isGuest && <p className="canvas-toolbar__guest-note">מצב אורח פעיל: שמירת ציור אינה זמינה.</p>}
    </div>
  );
}
