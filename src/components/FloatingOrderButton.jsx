import { INSTAGRAM_URL } from '../constants';

export default function FloatingOrderButton() {
  return (
    <a
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order Puding Karamel via Instagram"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg border border-light-outline-variant shadow-lg transition-all duration-150 ease-out hover:bg-dark-chocolate hover:-translate-y-0.5 active:scale-95"
    >
      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
        shopping_cart
      </span>
      <span>Order Now</span>
    </a>
  );
}
