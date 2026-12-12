"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Deux gestes communs à toutes les pages, posés une fois dans la mise en page.
// – Apparition : ce qui est sous l'écran à l'arrivée attend, puis entre à sa façon quand il y arrive. Un titre entre mot à mot
//   (les .v2-mot du composant Entete), les cartes d'une rangée montent l'une après l'autre, le filet d'une ligne se trace,
//   et le grand anneau du bandeau de contact se resserre autour de son texte. Le reste du texte est là, simplement.
//   Ce qui est déjà à l'écran ne bouge pas. Sans JavaScript ou en mouvement réduit, rien n'est masqué.
//   Tout passe par des animations du navigateur, mises en pause puis jouées : aucun attribut n'est posé sur la page,
//   React ne voit donc aucune différence avec ce que le serveur a rendu.
// – Curseur : la carte survolée reçoit sa position (--x, --y), pour l'éclairer à cet endroit (« Lueur » dans globals.css)
//   ou y poser la pastille « Voir le site » (« .v2-rea__lien »).
const BLOCS =
  "main :is(.em-entete, .v2-lignes > *, .em-piliers > *, .em-offres > *, .em-solutions > *, .em-bandeau, .v2-mois, .v2-taches)";
const CARTES = ".em-pilier, .em-offre, .em-solution, .v2-rea__lien";
const COURBE = "cubic-bezier(0.22, 1, 0.36, 1)"; // --courbe, la seule courbe du site
const ENTRE: Keyframe[] = [{ opacity: 0, translate: "0 28px" }, {}];
const MOT: Keyframe[] = [{ opacity: 0, translate: "0 0.45em", filter: "blur(8px)" }, {}];
const ANNEAU: Keyframe[] = [{ opacity: 0, scale: "1.12" }, {}];
const FILET: Keyframe[] = [{ scale: "0 1" }, {}];
const FONDU: Keyframe[] = [{ opacity: 0 }, {}];

// L'animation d'entrée d'un élément, arrêtée sur sa première image : l'élément reste invisible jusqu'à play().
function attend(el: Element, images: Keyframe[], delay: number, duration = 720, pseudoElement?: string) {
  const animation = el.animate(images, { duration, easing: COURBE, delay, fill: "backwards", pseudoElement });
  animation.pause();
  return animation;
}

// Combien de voisins précèdent l'élément sur sa rangée : chacun entre 90 ms après le précédent.
function rang(el: Element) {
  let n = 0;
  for (let f = el.previousElementSibling; f && (f as HTMLElement).offsetTop === (el as HTMLElement).offsetTop; f = f.previousElementSibling) n++;
  return n;
}

// L'entrée d'un bloc, selon ce qu'il est.
function entree(bloc: Element) {
  const enfants = [...bloc.children];
  if (bloc.matches(".em-entete"))
    return enfants.flatMap((el, i) =>
      el.matches("h2") ? [...el.querySelectorAll(".v2-mot")].map((mot, j) => attend(mot, MOT, 60 + j * 50)) : attend(el, ENTRE, i * 120),
    );
  if (bloc.matches(".v2-lignes > *")) return [attend(bloc, FILET, 0, 1400, "::before"), ...enfants.map((el, i) => attend(el, FONDU, 160 + i * 140))];
  if (bloc.matches(".em-bandeau")) return [...bloc.querySelectorAll(".em-bandeau__anneau")].map((el) => attend(el, ANNEAU, 150, 1400));
  return [attend(bloc, ENTRE, rang(bloc) * 90)];
}

export function Mouvement() {
  const chemin = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const jeux = new Map<Element, Animation[]>();
    const io = new IntersectionObserver(
      (vues) => {
        for (const { target, isIntersecting } of vues) {
          if (!isIntersecting) continue;
          for (const animation of jeux.get(target) ?? []) animation.play();
          io.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    for (const bloc of document.querySelectorAll(BLOCS)) {
      if (bloc.getBoundingClientRect().top < innerHeight) continue;
      jeux.set(bloc, entree(bloc));
      io.observe(bloc);
    }
    // Rien ne reste masqué à l'impression, ni quand on quitte la page.
    const montrer = () => jeux.forEach((jeu) => jeu.forEach((animation) => animation.cancel()));
    addEventListener("beforeprint", montrer);
    return () => {
      io.disconnect();
      removeEventListener("beforeprint", montrer);
      montrer();
    };
  }, [chemin]);

  useEffect(() => {
    let x = -1;
    let y = -1;
    const eclairer = () => {
      const carte = document.elementFromPoint(x, y)?.closest<HTMLElement>(CARTES);
      if (!carte) return;
      const cadre = carte.getBoundingClientRect();
      carte.style.setProperty("--x", `${x - cadre.left}px`);
      carte.style.setProperty("--y", `${y - cadre.top}px`);
    };
    const suivre = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      eclairer();
    };
    addEventListener("pointermove", suivre, { passive: true });
    addEventListener("scroll", eclairer, { passive: true }); // la page bouge sous un curseur immobile
    return () => {
      removeEventListener("pointermove", suivre);
      removeEventListener("scroll", eclairer);
    };
  }, []);

  return null;
}
