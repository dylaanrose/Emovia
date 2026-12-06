import { APPEL, LIEN_APPEL } from "@/data/site";

export const Fleche = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

// L'action du site, partout la même : « Réserver un appel de 30 min ».
export function BoutonAppel({ className = "" }: { className?: string }) {
  return (
    <a className={`em-btn em-btn--primaire ${className}`} href={LIEN_APPEL}>
      {APPEL}
      <span className="em-btn__puce">
        <Fleche />
      </span>
    </a>
  );
}
