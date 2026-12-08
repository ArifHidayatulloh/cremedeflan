import { INSTAGRAM_URL } from '../constants';

export default function Hero() {
  return (
    <section id="home" className="py-section-sm md:py-section-lg overflow-hidden">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg relative z-10 reveal">
          <div className="flex items-center gap-gutter-md">
            <span className="h-px w-8 bg-caramel-orange" />
            <span className="font-label text-label-sm uppercase tracking-widest text-burnt-caramel">
              CRÈME DE FLAN
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            A Little Sweetness in Every Bite.
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
            Soft flan, rich caramel. A little treat to make your day sweeter.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-all duration-150 ease-out hover:bg-dark-chocolate hover:-translate-y-0.5 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shadow-sm hover:shadow-md"
            >
              <span>Order Your Flan</span>
            </a>

            <a
              href="#the-flan"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full border border-light-primary bg-transparent text-light-primary font-label text-label-lg transition-all duration-150 ease-out hover:bg-light-surface-container-low hover:-translate-y-0.5 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>Discover Our Flan</span>
            </a>
          </div>

          <p className="font-accent text-accent-hand text-burnt-caramel pt-gutter-sm">
            simple sweetness, beautifully made
          </p>
        </div>

        <div className="lg:col-span-6 relative reveal reveal-delay-2">
          <div className="bg-light-surface-container-low rounded-xl p-gutter-md md:p-gutter-lg border border-light-outline-variant relative group transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="rounded-lg overflow-hidden aspect-[4/5]">
              <img
                src="/images/stitch-img-2.png"
                alt="Homemade Puding Karamel by CRÈME DE FLAN"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="mt-gutter-md flex items-center justify-between gap-gutter-md px-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Signature Homemade Caramel Pudding
              </span>
              <span className="font-title text-title-md text-burnt-caramel tabular-nums">
                Rp15.000
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
