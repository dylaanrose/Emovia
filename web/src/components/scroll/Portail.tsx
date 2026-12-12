"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { tracerLogo } from "@/components/ds/trace-logo";
import { Scene } from "./Scene";

// Le passage de l'accueil : au défilement, on entre dans le o du grand logo, et la section suivante est au bout.
// Le composant ne fait que deux choses : il suit le défilement (--p, par Scene) et mesure de combien le logo doit grossir
// pour que le creux du o dépasse l'écran (--zoom). Tout le reste est en CSS (voir « Passage » dans globals.css).
// Sans JavaScript ou en mouvement réduit : le logo, la bande et le titre se suivent, simplement.

const { viewBox, o } = tracerLogo();
const [, , L, H] = viewBox.split(" ").map(Number);
// Le centre du o dans le logo : c'est le point vers lequel on avance.
const centre = { "--ox": `${((o.x + o.l / 2) / L) * 100}%`, "--oy": `${((o.y + o.h / 2) / H) * 100}%` } as CSSProperties;

export function Portail({ children }: { children: ReactNode }) {
  const cadre = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cadre.current!;
    const veille = new ResizeObserver(() => {
      const unite = parseFloat(getComputedStyle(el.querySelector(".v2-grandlogo")!).width) / L;
      const rayon = (o.h / 2 - o.t) * unite; // le creux est une pilule : deux demi-ronds de ce rayon…
      const droit = ((o.l - o.h) / 2) * unite; // … séparés par cette demi-longueur
      const [x, y] = [el.clientWidth / 2, el.clientHeight / 2];
      let zoom = 1;
      while (Math.hypot(Math.max(0, x - zoom * droit), y) > zoom * rayon) zoom *= 1.02;
      el.style.setProperty("--zoom", zoom.toFixed(2));
    });
    veille.observe(el);
    return () => veille.disconnect();
  }, []);

  return (
    <Scene className="v2-passage" debut={0} fin="bottom bottom">
      <div ref={cadre} className="v2-passage__cadre" style={centre}>
        {children}
      </div>
    </Scene>
  );
}
