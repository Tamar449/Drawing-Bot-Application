import type { ClientSavedDrawing } from '../../types/user.types';
import './DrawingsGallery.css';

interface DrawingsGalleryProps {
  drawings: ClientSavedDrawing[];
  onLoadDrawing: (drawing: ClientSavedDrawing) => void;
}

function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }

  return date.toLocaleString('he-IL');
}

export function DrawingsGallery({ drawings, onLoadDrawing }: DrawingsGalleryProps) {
  return (
    <section className="drawings-gallery">
      <header className="drawings-gallery__header">
        <h3>הציורים שלי</h3>
        <p>לחיצה על ציור תטען אותו לקנבס.</p>
      </header>

      {drawings.length === 0 && (
        <div className="drawings-gallery__empty">עדיין אין ציורים שמורים בחשבון.</div>
      )}

      <div className="drawings-gallery__list">
        {drawings.map((drawing) => (
          <button
            key={drawing.id}
            type="button"
            className="drawings-gallery__item"
            onClick={() => onLoadDrawing(drawing)}
          >
            <strong>{drawing.title}</strong>
            <span>{formatDate(drawing.createdAt)}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
