import { INSTAGRAM_URL, WHATSAPP_URL, WHATSAPP_DISPLAY } from '../constants';

export default function OrderCta() {
  return (
    <section className="py-section-sm md:py-section-lg">
      <div className="max-w-4xl mx-auto px-gutter-md md:px-gutter-xl text-center flex flex-col items-center gap-gutter-lg reveal">
        <span className="font-label text-label-sm uppercase tracking-widest text-burnt-caramel">
          Order Direct
        </span>
        <h2 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
          Ready for a Little Sweetness?
        </h2>
        <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
          Your next favorite sweet treat is just one message away.
        </p>
        <div className="pt-gutter-sm flex flex-col items-center gap-gutter-md">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-all duration-150 ease-out hover:bg-dark-chocolate hover:-translate-y-0.5 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shadow-sm hover:shadow-md"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              shopping_cart
            </span>
            <span>Order via Instagram</span>
          </a>
          <span className="font-body text-body-md text-light-on-surface-variant">
            Instagram: @cremedeflan
          </span>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-xs font-body text-body-md text-light-on-surface-variant hover:text-light-primary transition-colors tabular-nums"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              chat
            </span>
            <span>Atau pesan via WhatsApp: {WHATSAPP_DISPLAY}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
