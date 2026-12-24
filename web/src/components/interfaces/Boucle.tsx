"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Fait jouer en boucle l'illustration qu'il contient, tant qu'elle est à l'écran : il pose l'attribut data-joue
// (l'animation CSS en dépend, voir « Boucles » dans globals.css) et lance ou suspend les vidéos qu'elle contient.
// Un bouton permet de tout arrêter. Sans JavaScript, en mouvement réduit ou à l'arrêt : l'illustration reste dans
// son état fini, et aucune vidéo n'est chargée.
// son : les vidéos ont une piste son. Elles jouent toujours en muet d'abord (le navigateur refuse le son sans un clic) ;
// un second bouton l'active, et la lecture repart alors du début.
type Props = { className?: string; son?: boolean; children: ReactNode };

export function Boucle({ className = "", son, children }: Props) {
  const bloc = useRef<HTMLDivElement>(null);
  const [arret, setArret] = useState(false);
  const [sonore, setSonore] = useState(false);
  const sonoreRef = useRef(false); // lu par l'observateur, qui ne se recrée pas à chaque changement

  useEffect(() => {
    const el = bloc.current!;
    if (arret || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const videos = [...el.querySelectorAll("video")];
    let visible = false;
    const io = new IntersectionObserver(([vue]) => {
      visible = vue.isIntersecting;
      if (!visible) {
        el.removeAttribute("data-joue");
        for (const v of videos) v.pause();
        return;
      }
      // Les vidéos repartent du début, et l'animation ne démarre qu'une fois qu'elles jouent : une tête de lecture reste calée sur l'image.
      const lectures = videos.map((v) => {
        v.muted = !sonoreRef.current; // React n'écrit pas l'attribut muted dans le HTML : sans lui, la lecture automatique est refusée
        v.currentTime = 0;
        return v.play().catch(() => {
          // Son refusé par le navigateur : on repasse en muet plutôt que de rester à l'arrêt.
          sonoreRef.current = false;
          setSonore(false);
          v.muted = true;
          return v.play();
        });
      });
      Promise.allSettled(lectures).then(() => {
        if (visible) el.setAttribute("data-joue", "");
      });
    });
    io.observe(el);
    return () => {
      visible = false;
      io.disconnect();
      el.removeAttribute("data-joue");
      for (const v of videos) v.pause();
    };
  }, [arret]);

  function basculerSon() {
    const el = bloc.current!;
    const activer = !sonore;
    sonoreRef.current = activer;
    setSonore(activer);
    const videos = [...el.querySelectorAll("video")];
    if (!activer) {
      for (const v of videos) v.muted = true;
      return;
    }
    if (arret) return setArret(false); // la lecture reprend du début, avec le son
    // Le film repart du début avec le son, et l'animation avec lui.
    el.removeAttribute("data-joue");
    void el.offsetWidth;
    Promise.allSettled(
      videos.map((v) => {
        v.muted = false;
        v.currentTime = 0;
        return v.play();
      }),
    ).then(() => el.setAttribute("data-joue", ""));
  }

  return (
    <div ref={bloc} className={`v2-boucle ${className}`}>
      {children}
      <button type="button" className="v2-boucle__arret" onClick={() => setArret(!arret)}>
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          {arret ? <path d="M5 3.2v9.6L13 8z" /> : <path d="M4 3h3v10H4zM9 3h3v10H9z" />}
        </svg>
        <span className="sr-only">{arret ? "Relancer l’animation" : "Arrêter l’animation"}</span>
      </button>
      {son && (
        <button type="button" className="v2-boucle__son" onClick={basculerSon}>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2.5 6v4h2.5l3.5 3V3L5 6z" fill="currentColor" />
            {sonore ? <path d="M11 5.5a3.5 3.5 0 0 1 0 5M12.8 3.5a6.3 6.3 0 0 1 0 9" /> : <path d="M11 6l3.5 4M14.5 6L11 10" />}
          </svg>
          {sonore ? "Couper le son" : "Activer le son"}
        </button>
      )}
    </div>
  );
}
