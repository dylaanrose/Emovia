import type { ReactNode } from "react";

// L'en-tête d'une section : une étiquette, le titre, et une phrase d'introduction facultative.
export function Entete({ etiquette, titre, children }: { etiquette: string; titre: string; children?: ReactNode }) {
  return (
    <header className="em-entete">
      <p className="em-etiquette">{etiquette}</p>
      <h2 className="em-titre-1">{titre}</h2>
      {children && <p className="em-chapeau">{children}</p>}
    </header>
  );
}
