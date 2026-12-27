import type { Metadata } from "next";
import localFont from "next/font/local";
import { Navigation } from "@/components/ds/Navigation";
import { BarreActionMobile, PiedDePage } from "@/components/ds/Pied";
import { Mouvement } from "@/components/scroll/Mouvement";
import { SITE } from "@/data/site";
import { euros, minimum } from "@/lib/prix";
import "./globals.css";

// Polices du design system, servies depuis le site : aucun appel à Google Fonts.
const unbounded = localFont({ src: "./fonts/Unbounded-Variable.woff2", variable: "--font-unbounded", weight: "200 900" });
const funnel = localFont({ src: "./fonts/FunnelSans-Variable.woff2", variable: "--font-funnel", weight: "300 800" });

export const metadata: Metadata = {
  // Base des liens absolus : aperçu de partage (opengraph-image.jpg) et canoniques.
  // Pas de canonique ici : chaque page déclare la sienne, sinon toutes pointeraient vers l'accueil.
  metadataBase: new URL(SITE),
  openGraph: { siteName: "Emovia Agency", locale: "fr_FR", type: "website" },
  twitter: { card: "summary_large_image" },
  title: {
    default: "Emovia Agency — Sites web, vidéo et communication dans le Bas-Rhin",
    template: "%s — Emovia Agency",
  },
  description: `Sites web, vidéo, communication digitale et automatisation IA pour les entreprises du Bas-Rhin. Un seul interlocuteur, des prix annoncés, à partir de ${euros(minimum())}.`,
  // Sans INDEXATION=oui (réglé en production), le site reste hors des moteurs de recherche. robots.ts suit la même règle.
  robots: process.env.INDEXATION === "oui" ? undefined : { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" data-theme="nuit" className={`${unbounded.variable} ${funnel.variable}`}>
      <body>
        <a className="em-btn em-btn--primaire em-btn--simple sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60" href="#contenu">
          Aller au contenu
        </a>
        <Navigation />
        <main id="contenu">{children}</main>
        <PiedDePage />
        <BarreActionMobile />
        <Mouvement />
      </body>
    </html>
  );
}
