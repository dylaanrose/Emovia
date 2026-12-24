import { ViewTransition, type ReactNode } from "react";

// Passage d'une page à l'autre : l'ancienne s'efface, la nouvelle apparaît (fondu court, voir « Passage » dans globals.css).
// Un template et non le layout : il est recréé à chaque changement de page, ce qui joue la sortie puis l'entrée.
// La tête et le pied, dans le layout, ne bougent pas.
export default function Passage({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="fondu" exit="fondu" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
