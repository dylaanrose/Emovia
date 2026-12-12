"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";

// Donne à ses enfants la variable CSS --p : 0 quand le bloc arrive à l'écran, 1 quand il a fini de défiler.
// Toute l'animation est ensuite écrite en CSS à partir de --p (voir « Illustrations codées » dans globals.css).
// Sans JavaScript ou avec « mouvement réduit », --p n'existe pas : chaque illustration garde son état de repos.
type Props = {
  className?: string;
  debut?: string | number; // repères ScrollTrigger : « haut du bloc, position dans l'écran » ; un nombre = pixels depuis le haut de la page
  fin?: string;
  children: ReactNode;
};

export function Scene({ className, debut = "top 75%", fin = "bottom 60%", children }: Props) {
  const bloc = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bloc.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tete = { p: 0 };
      const suivre = () => el.style.setProperty("--p", tete.p.toFixed(4));
      gsap.to(tete, { p: 1, ease: "none", scrollTrigger: { trigger: el, start: debut, end: fin, scrub: 0.5 }, onUpdate: suivre });
      suivre();
      return () => el.style.removeProperty("--p");
    });
    return () => mm.revert();
  }, [debut, fin]);

  return (
    <div ref={bloc} className={className}>
      {children}
    </div>
  );
}
