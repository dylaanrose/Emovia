import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fleche } from "@/components/ds/Bouton";
import { Entete } from "@/components/ds/Entete";
import { Logo } from "@/components/ds/Logo";
import { Ouverture } from "@/components/ds/Ouverture";
import { Contact } from "@/components/ds/Pied";
import { Boucle } from "@/components/interfaces/Boucle";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Dylan Rosé, votre interlocuteur unique chez Emovia Agency. Sites web, vidéo, communication digitale et automatisation IA dans le Bas-Rhin.",
};

const REPERES = [
  ["30 min", "Un appel pour faire le point", "Un premier échange pour comprendre votre activité et vos objectifs."],
  ["1", "Un seul interlocuteur", "Dylan suit votre projet du premier appel à la mise en ligne."],
  ["4", "Quatre expertises réunies", "Sites web, vidéo, communication digitale et automatisation IA, sans multiplier les prestataires."],
];

const EXPERTISES = [
  { href: "/sites-web", nom: "Sites web", texte: "Site vitrine et tunnel de vente." },
  { href: "/video", nom: "Vidéo", texte: "Motion design et prise de vue drone." },
  { href: "/communication", nom: "Communication digitale", texte: "Des contenus réguliers sur vos canaux." },
  { href: "/automatisation-ia", nom: "Automatisation IA", texte: "Les tâches répétitives confiées à des outils d’IA." },
];

// Le o d'Emovia : un rond qui s'étire en pilule, puis revient, en boucle (voir .v2-rond dans globals.css). Au repos : étiré.
const Rond = () => (
  <figure className="v2-rond">
    <Boucle>
      <div className="v2-cadre" aria-hidden="true">
        <i />
      </div>
    </Boucle>
    <figcaption className="em-legende">Le o d’Emovia&nbsp;: un rond qui s’étire.</figcaption>
  </figure>
);

export default function APropos() {
  return (
    <>
      <Ouverture
        etiquette="À propos"
        titre="Une agence, un interlocuteur, quatre expertises."
        chapeau={
          <>
            Emovia Agency accompagne les entreprises dans leur présence digitale&nbsp;: sites web, vidéo, communication digitale et
            automatisation IA.
          </>
        }
        lien={{ href: "#expertises", texte: "Voir les expertises" }}
        visuel={<Rond />}
      />

      <section className="v2-conteneur v2-bloc">
        <div className="em-equipe">
          <figure className="em-media em-media--portrait">
            <Image src="/dylan-rose.webp" alt="Portrait de Dylan Rosé" width={960} height={1200} sizes="(max-width: 768px) 90vw, 30vw" />
          </figure>
          <div className="em-equipe__texte">
            <p className="em-etiquette">Équipe</p>
            <h2 className="em-titre-1">Dylan Rosé, votre interlocuteur.</h2>
            <p className="em-chapeau">Dylan est votre contact unique chez Emovia, de l’appel de découverte à la mise en ligne.</p>
            <p className="em-corps flex flex-wrap items-center gap-3">
              Présentation de Dylan (parcours, façon de travailler) <span className="em-etiquette em-etiquette--etat">à fournir</span>
            </p>
          </div>
        </div>
      </section>

      <section className="v2-conteneur v2-bloc">
        <Entete etiquette="Identité" titre="Le rond qui s’étire.">
          Dans le logo, le o d’emovia s’allonge en pilule. Le même geste se retrouve dans toute l’interface&nbsp;: les éléments ronds
          s’étirent au survol.
        </Entete>
        <div className="em-piliers">
          <div className="em-pilier min-h-0 justify-between gap-12">
            <span className="em-etiquette self-start">Logo</span>
            <Logo className="h-auto w-full max-w-[260px] text-encre [&_[data-o]]:fill-ambre" />
          </div>
          <div className="em-pilier min-h-0 items-start justify-between gap-12">
            <span className="em-etiquette">Bouton</span>
            <span className="em-btn em-btn--primaire">
              Réserver un appel
              <span className="em-btn__puce">
                <Fleche />
              </span>
            </span>
          </div>
          <div className="em-pilier min-h-0 items-start justify-between gap-12">
            <span className="em-etiquette">Pastille</span>
            <span className="em-service__icone">1</span>
          </div>
        </div>
      </section>

      <section className="v2-conteneur v2-bloc">
        <Entete etiquette="Repères" titre="Trois repères pour travailler ensemble." />
        <ol className="em-piliers">
          {REPERES.map(([chiffre, titre, texte], i) => (
            <li key={titre} className={i === 1 ? "em-pilier em-pilier--haute min-h-0" : "em-pilier min-h-0"}>
              <p className="em-chiffre mb-8">{chiffre.replace(" ", "\u00a0")}</p>
              <h3 className="em-titre-3">{titre}</h3>
              <p className="em-corps-s">{texte}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="expertises" className="v2-conteneur v2-bloc">
        <Entete etiquette="Expertises" titre="Quatre expertises, une seule agence." />
        <ul className="em-solutions">
          {EXPERTISES.map((e) => (
            <li key={e.href}>
              <Link className="em-solution" href={e.href}>
                <h3 className="em-titre-3">{e.nom}</h3>
                <p className="em-corps-s">{e.texte}</p>
                <span className="em-solution__puce">
                  <Fleche />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Contact titre="Parlons de votre projet." action={null}>
        Un appel de 30&nbsp;minutes pour faire le point.
      </Contact>
    </>
  );
}
