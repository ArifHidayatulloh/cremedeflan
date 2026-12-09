import { INSTAGRAM_URL, WHATSAPP_URL, WHATSAPP_DISPLAY } from '../constants';

export default function Footer() {
  return (
    <footer className="bg-light-surface-container-low border-t border-light-outline-variant pt-section-sm pb-gutter-xl">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-light-outline-variant">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col items-start gap-gutter-md">
            <a href="#home" className="inline-block transition-transform duration-150 hover:scale-[1.02]">
              <img
                src="/images/stitch-img-8.png"
                alt="CRÈME DE FLAN"
                className="h-16 md:h-20 w-16 md:w-20 rounded-full object-cover border border-light-outline-variant/60"
              />
            </a>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-sm text-pretty">
              Homemade Puding Karamel yang lembut, manis, dan lumer — dibuat dengan sepenuh hati untuk menemani momen manismu.
            </p>
            <p className="font-accent text-accent-hand text-burnt-caramel">
              a little sweetness in every bite ♡
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase tracking-widest text-burnt-caramel">
              Explore
            </span>
            <nav aria-label="Footer Navigation" className="flex flex-col gap-gutter-sm">
              <a
                href="#home"
                className="font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors"
              >
                Home
              </a>
              <a
                href="#our-story"
                className="font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors"
              >
                Our Story
              </a>
              <a
                href="#the-flan"
                className="font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors"
              >
                The Flan
              </a>
              <a
                href="#gallery"
                className="font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors"
              >
                Gallery
              </a>
            </nav>
          </div>

          {/* Order / Connect Column */}
          <div className="md:col-span-4 flex flex-col gap-gutter-md items-start">
            <span className="font-label text-label-sm uppercase tracking-widest text-burnt-caramel">
              Order & Connect
            </span>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Pesan langsung melalui DM Instagram kami untuk menikmati Crème de Flan hari ini.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-all duration-150 hover:bg-dark-chocolate hover:-translate-y-0.5 active:scale-95 shadow-sm"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  shopping_cart
                </span>
                <span>@cremedeflan</span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-surface text-light-on-surface border border-light-outline-variant font-label text-label-lg transition-all duration-150 hover:bg-light-surface-container hover:-translate-y-0.5 active:scale-95 shadow-sm tabular-nums"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
                <span>{WHATSAPP_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <p className="font-label text-label-sm text-light-on-surface-variant">
            © 2026 CRÈME DE FLAN. All rights reserved.
          </p>
          <p className="font-label text-label-sm text-light-on-surface-variant">
            Homemade Puding Karamel • Rp15.000
          </p>
        </div>
      </div>
    </footer>
  );
}
