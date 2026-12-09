"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Fait jouer en boucle l'illustration qu'il contient, tant qu'elle est à l'écran : il pose l'attribut data-joue
// (l'animation CSS en dépend, voir « Boucles » dans globals.css) et lance ou suspend les vidéos qu'elle contient.
// Un bouton permet de tout arrêter. Sans JavaScript, en mouvement réduit ou à l'arrêt : l'illustration reste dans
// son état fini, et aucune vidéo n'est chargée.
export function Boucle({ className = "", children }: { className?: string; children: ReactNode }) {
  const bloc = useRef<HTMLDivElement>(null);
  const [arret, setArret] = useState(false);

  useEffect(() => {
    const el = bloc.current!;
    if (arret || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const videos = [...el.querySelectorAll("video")];
    const io = new IntersectionObserver(([vue]) => {
      el.toggleAttribute("data-joue", vue.isIntersecting);
      for (const v of videos) {
        v.muted = true; // React n'écrit pas l'attribut muted dans le HTML : sans lui, la lecture automatique est refusée
        if (vue.isIntersecting) v.play().catch(() => {});
        else v.pause();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      el.removeAttribute("data-joue");
      for (const v of videos) v.pause();
    };
  }, [arret]);

  return (
    <div ref={bloc} className={`v2-boucle ${className}`}>
      {children}
      <button type="button" className="v2-boucle__arret" onClick={() => setArret(!arret)}>
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          {arret ? <path d="M5 3.2v9.6L13 8z" /> : <path d="M4 3h3v10H4zM9 3h3v10H9z" />}
        </svg>
        <span className="sr-only">{arret ? "Relancer l’animation" : "Arrêter l’animation"}</span>
      </button>
    </div>
  );
}
