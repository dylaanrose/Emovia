import type { Metadata } from "next";
import Link from "next/link";
import { Contact } from "@/components/ds/Pied";

export const metadata: Metadata = { title: "Page introuvable" };

export default function Introuvable() {
  return (
    <>
      <section className="v2-conteneur flex flex-col items-start gap-6">
        <h1 className="em-titre-1">Cette page n’existe pas encore.</h1>
        <p className="em-chapeau">Le site est en cours de refonte. Revenez à l’accueil pour continuer.</p>
        <Link className="em-btn em-btn--secondaire em-btn--simple" href="/">
          Revenir à l’accueil
        </Link>
      </section>
      <Contact />
    </>
  );
}
