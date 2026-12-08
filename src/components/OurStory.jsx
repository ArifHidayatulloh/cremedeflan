export default function OurStory() {
  return (
    <section
      id="our-story"
      className="bg-light-surface-container-low py-section-sm md:py-section-lg border-y border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-5 order-2 lg:order-1 reveal">
          <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface aspect-square group">
            <img
              src="/images/stitch-img-3.jpeg"
              alt="Puding Karamel served on a ceramic plate"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>

        <div className="lg:col-span-7 lg:pl-gutter-xl order-1 lg:order-2 flex flex-col gap-gutter-md reveal reveal-delay-1">
          <span className="font-label text-label-sm uppercase tracking-widest text-burnt-caramel">
            Our Story
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            A Sweet Little Story.
          </h2>
          <p className="font-body text-body-lg text-light-on-surface text-pretty max-w-prose">
            Some moments are better with something sweet. CRÈME DE FLAN hadir untuk menemani
            hari-harimu dengan puding karamel yang lembut, manis, dan penuh kenikmatan.
          </p>
          <div className="pt-gutter-sm flex items-center gap-gutter-md">
            <span className="h-px w-12 bg-caramel-orange" />
            <span className="font-accent text-accent-hand text-burnt-caramel">
              a little sweetness in every bite ♡
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
