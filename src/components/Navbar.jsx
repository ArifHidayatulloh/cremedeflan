import { INSTAGRAM_URL } from '../constants';

export default function Navbar({ onOpenDrawer }) {
  return (
    <header className="sticky top-0 z-40 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant transition-colors">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl h-20 flex items-center justify-between gap-gutter-lg">
        <a
          href="#home"
          className="flex items-center shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm transition-transform duration-150 hover:scale-[1.02]"
        >
          <img
            src="/images/stitch-img-1.png"
            alt="CRÈME DE FLAN"
            className="h-14 md:h-16 w-14 md:w-16 rounded-full object-cover border border-light-outline-variant/60"
          />
        </a>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-gutter-xl">
          <a
            href="#home"
            className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-150 ease-out"
          >
            Home
          </a>
          <a
            href="#our-story"
            className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-150 ease-out"
          >
            Our Story
          </a>
          <a
            href="#the-flan"
            className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-150 ease-out"
          >
            The Flan
          </a>
          <a
            href="#gallery"
            className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-150 ease-out"
          >
            Gallery
          </a>
        </nav>

        <div className="flex items-center gap-gutter-md">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-all duration-150 ease-out hover:bg-dark-chocolate hover:-translate-y-0.5 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shadow-sm hover:shadow-md"
          >
            <span>Order Now</span>
          </a>

          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label="Open menu"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low transition-colors active:scale-95"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              menu
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
