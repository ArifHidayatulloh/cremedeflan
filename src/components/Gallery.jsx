const GALLERY_ITEMS = [
  {
    id: 'gallery-frame-feature',
    src: '/images/stitch-img-5.png',
    alt: 'Puding Karamel signature slice',
    title: 'Puding Karamel — Signature Slice',
    caption: 'Soft flan, rich caramel.',
    label: 'Soft flan, rich caramel',
  },
  {
    id: 'gallery-frame-square',
    src: '/images/stitch-img-6.jpeg',
    alt: 'Caramel glaze detail on ceramic dish',
    title: 'Caramel Glaze Detail',
    caption: 'A little sweetness in every bite.',
    label: 'A little sweetness in every bite',
  },
  {
    id: 'gallery-frame-portrait',
    src: '/images/stitch-img-7.png',
    alt: 'CRÈME DE FLAN promotional poster',
    title: 'CRÈME DE FLAN — Lembut, Manis, Lumer',
    caption: 'Original brand poster feature — Rp15.000.',
    label: 'Sweet moment, caramel delight',
  },
];

export default function Gallery({ onSelectImage }) {
  const handleKeyDown = (e, item) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectImage(item);
    }
  };

  return (
    <section
      id="gallery"
      className="bg-light-surface-container-low py-section-sm md:py-section-lg border-y border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md reveal">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase tracking-widest text-burnt-caramel">
              Sweet Moments
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Made for Your Sweet Moments.
            </h2>
          </div>
          <p className="font-accent text-accent-hand text-burnt-caramel">
            sweet moment, caramel delight ✧
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {GALLERY_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              role="button"
              tabIndex={0}
              onClick={() => onSelectImage(item)}
              onKeyDown={(e) => handleKeyDown(e, item)}
              className={`reveal reveal-delay-${idx + 1} group flex flex-col bg-light-surface rounded-lg overflow-hidden border border-light-outline-variant cursor-pointer transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary`}
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-light-surface-container">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-gutter-md flex items-center justify-between gap-gutter-sm mt-auto border-t border-light-outline-variant/60">
                <p className="font-body text-body-md text-light-on-surface font-medium">
                  {item.label}
                </p>
                <span
                  className="material-symbols-outlined text-title-md text-light-on-surface-variant group-hover:text-light-primary transition-colors shrink-0"
                  aria-hidden="true"
                >
                  zoom_in
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
