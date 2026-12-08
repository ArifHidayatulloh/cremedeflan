import { useEffect } from 'react';
import { INSTAGRAM_URL } from '../constants';

export default function MobileDrawer({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      className={`fixed inset-0 z-50 md:hidden transition-opacity duration-200 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      aria-hidden={!isOpen}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-dark-chocolate/50 backdrop-blur-[2px]"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-nav-title"
        className={`relative ml-auto h-full w-80 max-w-[85vw] bg-light-surface text-light-on-surface p-gutter-lg border-l border-light-outline-variant flex flex-col justify-between shadow-2xl transition-transform duration-250 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div>
          <header className="flex items-center justify-between pb-gutter-lg border-b border-light-outline-variant">
            <h2 id="mobile-nav-title" className="font-headline text-headline-md text-light-on-surface">
              Menu
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low transition-colors active:scale-95"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                close
              </span>
            </button>
          </header>

          <nav className="flex flex-col gap-gutter-md pt-gutter-lg">
            {[
              { href: '#home', label: 'Home' },
              { href: '#our-story', label: 'Our Story' },
              { href: '#the-flan', label: 'The Flan' },
              { href: '#gallery', label: 'Gallery' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="font-title text-title-lg text-light-on-surface hover:text-light-primary py-gutter-xs transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-gutter-lg border-t border-light-outline-variant">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-all duration-150 hover:bg-dark-chocolate active:scale-95"
          >
            <span>Order via Instagram</span>
          </a>
        </div>
      </aside>
    </div>
  );
}
