import type { ClientSavedDrawing, UserResponse } from '../../types/user.types';
import './PersonalArea.css';

interface PersonalAreaProps {
  currentUser: UserResponse;
  drawings: ClientSavedDrawing[];
  isGuest: boolean;
  saveLoading: boolean;
  saveError: string | null;
  saveTitle: string;
  onSaveTitleChange: (title: string) => void;
  onSaveDrawing: () => Promise<void>;
  onLoadDrawing: (drawing: ClientSavedDrawing) => void;
  onLogout: () => void;
}

function getDisplayName(user: UserResponse): string {
  const username = typeof user.username === 'string' ? user.username : null;
  const email = typeof user.email === 'string' ? user.email : null;
  return username || email || 'משתמש';
}

function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }

  return date.toLocaleString();
}

export function PersonalArea({
  currentUser,
  drawings,
  isGuest,
  saveLoading,
  saveError,
  saveTitle,
  onSaveTitleChange,
  onSaveDrawing,
  onLoadDrawing,
  onLogout,
}: PersonalAreaProps) {
  return (
    <aside className="personal-area">
      <div className="personal-area__header">
        <div>
          <p className="personal-area__label">מחובר/ת כ־</p>
          <h3 className="personal-area__name">{getDisplayName(currentUser)}</h3>
        </div>
        <button type="button" className="personal-area__logout" onClick={onLogout}>
          התנתקות
        </button>
      </div>

      <div className="personal-area__save-form">
        <label className="personal-area__field">
          <span>כותרת לציור</span>
          <input
            type="text"
            value={saveTitle}
            onChange={(event) => onSaveTitleChange(event.target.value)}
            placeholder="לדוגמה: שקיעה בים"
            disabled={saveLoading || isGuest}
          />
        </label>
        <button
          type="button"
          onClick={() => void onSaveDrawing()}
          disabled={saveLoading || isGuest}
        >
          {saveLoading ? 'שומר...' : 'שמירה לחשבון'}
        </button>
        {isGuest && <p className="personal-area__hint">במצב אורח לא ניתן לשמור ציורים.</p>}
        {saveError && <p className="personal-area__error">{saveError}</p>}
      </div>

      <div className="personal-area__list">
        <h4 className="personal-area__list-title">ציורים שמורים</h4>
        {drawings.length === 0 && (
          <p className="personal-area__empty">אין עדיין ציורים שמורים לחשבון זה.</p>
        )}
        {drawings.map((drawing) => (
          <article key={drawing.id} className="personal-area__card">
            <div className="personal-area__card-meta">
              <strong>{drawing.title}</strong>
              <span>{formatDate(drawing.createdAt)}</span>
            </div>
            <button type="button" onClick={() => onLoadDrawing(drawing)}>
              טעינה
            </button>
          </article>
        ))}
      </div>
    </aside>
  );
}
