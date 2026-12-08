import { useEffect } from 'react';

export default function GalleryModal({ item, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && item) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-dark-chocolate/60 backdrop-blur-[2px] animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="gallery-modal-title"
      aria-describedby="gallery-modal-desc"
    >
      <div
        className="bg-light-surface text-light-on-surface rounded-lg border border-light-outline-variant p-gutter-lg max-w-xl w-full shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between gap-gutter-md pb-gutter-md">
          <div>
            <h2 id="gallery-modal-title" className="font-headline text-headline-md text-light-on-surface">
              {item.title}
            </h2>
            <p id="gallery-modal-desc" className="font-body text-body-md text-light-on-surface-variant">
              {item.caption}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low transition-colors active:scale-95"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </header>
        <div className="rounded-md overflow-hidden bg-light-surface-container-low">
          <img
            src={item.src}
            alt={item.alt}
            className="w-full max-h-[65vh] object-contain mx-auto"
          />
        </div>
      </div>
    </div>
  );
}
