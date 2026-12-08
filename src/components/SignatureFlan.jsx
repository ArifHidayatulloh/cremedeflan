import { INSTAGRAM_URL } from '../constants';

export default function SignatureFlan() {
  return (
    <section id="the-flan" className="py-section-sm md:py-section-lg">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="max-w-2xl flex flex-col gap-gutter-sm reveal">
          <span className="font-label text-label-sm uppercase tracking-widest text-burnt-caramel">
            Our Signature Flan
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Meet Your New Favorite Sweet Treat.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center bg-light-surface-container-low rounded-xl p-gutter-lg md:p-gutter-xl border border-light-outline-variant reveal reveal-delay-1 transition-shadow duration-300 hover:shadow-md">
          <div className="lg:col-span-7 rounded-lg overflow-hidden bg-light-surface aspect-[4/3] group">
            <img
              src="/images/stitch-img-4.png"
              alt="Puding Karamel — CRÈME DE FLAN Signature Product"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-md lg:pl-gutter-md">
            <div className="flex items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
              <h3 className="font-headline text-headline-md text-light-on-surface">
                Puding Karamel
              </h3>
              <span className="font-title text-title-lg text-burnt-caramel tabular-nums">
                Rp15.000
              </span>
            </div>

            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Lembut, manis, dan lumer. Perpaduan puding lembut dengan saus karamel yang kaya rasa
              untuk menemani momen manismu.
            </p>

            <div className="pt-gutter-md">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-all duration-150 ease-out hover:bg-dark-chocolate hover:-translate-y-0.5 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shadow-sm hover:shadow-md"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  shopping_cart
                </span>
                <span>Order via Instagram</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
