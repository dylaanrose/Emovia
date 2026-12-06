import type { Metadata } from "next";
import { Contact } from "@/components/ds/Pied";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Articles sur le digital, la création de sites web, la vidéo, la communication digitale et l’automatisation IA pour les PME et indépendants.",
};

const CATEGORIES = { sites: "Sites web", video: "Vidéo", comm: "Communication digitale", ia: "Automatisation IA" };
type Categorie = keyof typeof CATEGORIES;

// Articles d'exemple repris de la V1 : titres et textes à remplacer. Pas de lien tant que les articles n'existent pas.
const ARTICLES: { cat: Categorie; titre: string; texte: string }[] = [
  { cat: "sites", titre: "Site vitrine ou tunnel de vente : lequel choisir ?", texte: "Deux formats, deux objectifs. Les questions à se poser avant de commencer." },
  { cat: "video", titre: "À quoi sert une vidéo en motion design ?", texte: "Expliquer une offre, présenter un produit, accompagner un lancement." },
  { cat: "ia", titre: "Trois tâches à automatiser en premier", texte: "Les tâches répétitives les plus simples à confier à un outil." },
  { cat: "comm", titre: "Construire un calendrier de publication", texte: "Choisir ses canaux, ses sujets et son rythme, puis s’y tenir." },
  { cat: "video", titre: "Préparer une prise de vue drone", texte: "Repérage, autorisations et météo : ce qui se décide avant le vol." },
  { cat: "sites", titre: "Cinq points à vérifier avant la mise en ligne", texte: "Contenus, affichage mobile, formulaires, liens et mentions légales." },
];

const typo = (s: string) => s.replace(/ ([:;?!])/g, "\u00a0$1");

// Le filtre est en CSS : chaque bouton radio masque les articles des autres catégories (voir .v2-blog dans globals.css).
export default function Blog() {
  return (
    <>
      <section className="v2-conteneur flex flex-col items-start gap-8">
        <p className="em-etiquette">Blog</p>
        <h1 className="em-affichage">Le blog d’Emovia.</h1>
        <p className="em-chapeau">Des articles sur les sites web, la vidéo, la communication digitale et l’automatisation IA.</p>
        <p className="em-etiquette em-etiquette--etat">Articles d’exemple, titres et textes à remplacer</p>
      </section>

      <section className="v2-conteneur v2-bloc v2-blog">
        <fieldset className="em-choix-groupe">
          <legend className="sr-only">Filtrer les articles</legend>
          <label className="em-choix">
            <input type="radio" name="categorie" value="tous" defaultChecked />
            <span>Tous</span>
          </label>
          {Object.entries(CATEGORIES).map(([cle, nom]) => (
            <label key={cle} className="em-choix">
              <input type="radio" name="categorie" value={cle} />
              <span>{nom.replace(" digitale", "")}</span>
            </label>
          ))}
        </fieldset>
        <div className="em-piliers">
          {ARTICLES.map((a) => (
            <article key={a.titre} data-cat={a.cat} className="em-pilier min-h-0">
              <span className="em-etiquette mb-8 self-start">{CATEGORIES[a.cat]}</span>
              <h3 className="em-titre-3">{typo(a.titre)}</h3>
              <p className="em-corps-s">{typo(a.texte)}</p>
            </article>
          ))}
        </div>
      </section>

      <Contact titre="Parlons de votre projet." action={null}>
        Un appel de 30&nbsp;minutes pour faire le point.
      </Contact>
    </>
  );
}
