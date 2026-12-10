"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Deux gestes communs à toutes les pages, posés une fois dans la mise en page.
// – Apparition : un bloc qui est sous l'écran à l'arrivée attend, invisible, puis entre en montant quand il y arrive ;
//   les voisins d'une même rangée se suivent, le titre d'un en-tête entre mot à mot (les .v2-mot du composant Entete),
//   et le grand anneau du bandeau de contact glisse en place derrière son texte.
//   Ce qui est déjà à l'écran ne bouge pas. Sans JavaScript ou en mouvement réduit, rien n'est masqué.
//   Tout passe par des animations du navigateur, mises en pause puis jouées : aucun attribut n'est posé sur la page,
//   React ne voit donc aucune différence avec ce que le serveur a rendu.
// – Lueur : la carte survolée reçoit la position du curseur (--x, --y), pour l'éclairer à cet endroit
//   (styles : « Mouvement » dans globals.css).
const BLOCS =
  "main :is(.em-entete, .em-piliers > *, .em-services > *, .em-offres > *, .em-etapes > *, .em-solutions > *, .v2-faq > details, .v2-rea > :first-child, .em-equipe, .em-bandeau, .v2-ouverture--suite > *, .v2-mois, .v2-taches)";
const CARTES = ".em-service, .em-pilier, .em-offre, .em-etape, .em-solution";
const COURBE = "cubic-bezier(0.22, 1, 0.36, 1)"; // --courbe, la seule courbe du site
const ENTRE: Keyframe[] = [{ opacity: 0, translate: "0 28px" }, {}];
const MOT: Keyframe[] = [{ opacity: 0, translate: "0 0.45em", filter: "blur(8px)" }, {}];
const ANNEAU: Keyframe[] = [{ opacity: 0, translate: "30% 0" }, {}];

// L'animation d'entrée d'un élément, arrêtée sur sa première image : l'élément reste invisible jusqu'à play().
function attend(el: Element, images: Keyframe[], delay: number, duration = 720) {
  const animation = el.animate(images, { duration, easing: COURBE, delay, fill: "backwards" });
  animation.pause();
  return animation;
}

// Combien de voisins précèdent l'élément sur sa rangée : chacun entre 90 ms après le précédent.
function rang(el: Element) {
  let n = 0;
  for (let f = el.previousElementSibling; f && (f as HTMLElement).offsetTop === (el as HTMLElement).offsetTop; f = f.previousElementSibling) n++;
  return n;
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
      jeux.set(
        bloc,
        bloc.matches(".em-entete")
          ? [...bloc.children].flatMap((el, i) =>
              el.matches("h2") ? [...el.querySelectorAll(".v2-mot")].map((mot, j) => attend(mot, MOT, 60 + j * 50)) : attend(el, ENTRE, i * 120),
            )
          : [attend(bloc, ENTRE, rang(bloc) * 90), ...[...bloc.querySelectorAll(".em-bandeau__anneau")].map((el) => attend(el, ANNEAU, 150, 1400))],
      );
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
    const suivre = (e: PointerEvent) => {
      const carte = e.target instanceof Element && e.target.closest<HTMLElement>(CARTES);
      if (!carte) return;
      const cadre = carte.getBoundingClientRect();
      carte.style.setProperty("--x", `${e.clientX - cadre.left}px`);
      carte.style.setProperty("--y", `${e.clientY - cadre.top}px`);
    };
    addEventListener("pointermove", suivre, { passive: true });
    return () => removeEventListener("pointermove", suivre);
  }, []);

  return null;
}
