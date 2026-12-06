"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";

// Un film découpé en images (scripts/extraire-film.sh) que le défilement fait avancer.
//
// Sans JavaScript ou avec « mouvement réduit », rien de tout cela ne s'active : la première image
// sert de fond et les calques se lisent l'un sous l'autre (voir .v2-film dans globals.css).
// Un seul film par page.

// Sur mobile en portrait, le film charge le jeu allégé du sous-dossier m (une image sur deux, plus petites).
// Le cadrage de ce format est en CSS (.v2-film dans globals.css).
const MOBILE = "(max-width: 768px) and (orientation: portrait)";
const adresse = (dossier: string, i: number) => `${dossier}/${String(i + 1).padStart(4, "0")}.webp`;

type Props = {
  dossier: string; // par exemple /films/sites-web-v1
  images: number; // nombre d'images du dossier, hors sous-dossier m
  alt: string; // décrit la première image
  longueur?: number; // hauteur de défilement, en hauteurs d'écran × 100 (250 par défaut, 400 au plus)
  depart?: number; // moment (0 à 1) où le film commence à avancer ; avant, il reste sur sa première image
  className?: string;
  children: ReactNode; // des <Calque>
};

export function ScrollFilm({ dossier, images, alt, longueur = 250, depart = 0, className, children }: Props) {
  const section = useRef<HTMLElement>(null);
  const toile = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = section.current!;
    const canvas = toile.current!;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const mobile = matchMedia(MOBILE).matches;
      const source = mobile ? `${dossier}/m` : dossier;
      const n = mobile ? Math.ceil(images / 2) : images;
      const ctx = canvas.getContext("2d")!;
      const cadres: HTMLImageElement[] = [];
      const prete = (i: number) => cadres[i]?.complete && cadres[i].naturalWidth > 0;
      const tete = { p: 0 };
      let affichee = -1;

      // Dessine l'image voulue si elle est chargée, sinon la plus proche déjà chargée.
      const dessiner = () => {
        const voulue = Math.round(Math.max(0, (tete.p - depart) / (1 - depart)) * (n - 1));
        let i = -1;
        for (let k = 0; k < n && i < 0; k++) {
          if (prete(voulue - k)) i = voulue - k;
          else if (prete(voulue + k)) i = voulue + k;
        }
        if (i < 0 || i === affichee) return;
        const image = cadres[i];
        // La toile garde la taille des images ; c'est le CSS (object-fit: cover) qui la cadre à l'écran.
        if (canvas.width !== image.naturalWidth) {
          canvas.width = image.naturalWidth;
          canvas.height = image.naturalHeight;
        }
        ctx.drawImage(image, 0, 0);
        affichee = i;
      };

      const charger = (i: number) => {
        if (cadres[i]) return;
        cadres[i] = new Image();
        cadres[i].onload = dessiner;
        cadres[i].src = adresse(source, i);
      };
      // La première image tout de suite, une sur quatre au repos, le reste au premier défilement.
      charger(0);
      const auRepos = window.requestIdleCallback ?? ((f: () => void) => setTimeout(f, 200));
      auRepos(() => {
        for (let i = 0; i < n; i += 4) charger(i);
      });
      const toutCharger = () => {
        for (let i = 0; i < n; i++) charger(i);
      };
      window.addEventListener("scroll", toutCharger, { once: true, passive: true });

      // Un calque invisible ne doit recevoir ni clic ni focus clavier.
      const calques = [...el.querySelectorAll<HTMLElement>(".v2-film__calque")].map((c) => {
        const style = getComputedStyle(c);
        return { c, de: parseFloat(style.getPropertyValue("--de")), a: parseFloat(style.getPropertyValue("--a")) };
      });

      const suivre = () => {
        dessiner();
        el.style.setProperty("--p", tete.p.toFixed(4));
        for (const { c, de, a } of calques) {
          const cache = tete.p <= de || tete.p >= a;
          if (c.inert !== cache) c.inert = cache;
        }
      };
      gsap.to(tete, {
        p: 1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.5 },
        onUpdate: suivre,
      });
      suivre();

      return () => {
        window.removeEventListener("scroll", toutCharger);
        el.style.removeProperty("--p");
        for (const { c } of calques) c.inert = false;
      };
    });

    return () => mm.revert();
  }, [dossier, images, depart]);

  return (
    <>
      <section ref={section} className={className ? `v2-film ${className}` : "v2-film"} style={{ "--film-longueur": Math.min(longueur, 400) } as CSSProperties}>
        <div className="v2-film__cadre">
          {/* Jamais next/image ici : les images du film sont déjà à la bonne taille et servies telles quelles. */}
          <img className="v2-film__image" src={adresse(dossier, 0)} alt={alt} fetchPriority="high" />
          <canvas ref={toile} className="v2-film__image v2-film__toile" aria-hidden="true" />
          <div className="v2-film__voile" aria-hidden="true" />
          {children}
          <a className="em-lien v2-film__passer" href="#apres-film">
            Passer l’animation
          </a>
        </div>
      </section>
      <div id="apres-film" />
    </>
  );
}

// Un calque de texte, visible entre deux moments du film (0 = début, 1 = fin).
// Le premier calque porte le titre de la page : lui donner de={-1} pour qu'il soit visible dès l'arrivée.
// centre : texte centré, pour un moment du film dont le milieu de l'image est vide.
export function Calque({ de, a, centre, className = "", children }: { de: number; a: number; centre?: boolean; className?: string; children: ReactNode }) {
  return (
    <div className={`v2-film__calque ${centre ? "v2-film__calque--centre" : ""} ${className}`} style={{ "--de": de, "--a": a } as CSSProperties}>
      <div className={`v2-conteneur flex flex-col gap-4 md:gap-8 ${centre ? "items-center text-center" : "items-start"}`}>{children}</div>
    </div>
  );
}
