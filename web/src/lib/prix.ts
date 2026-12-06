// Calculs et mise en forme des prix, portés de site/assets/js/offres.js (V1).
import { OFFRES, type CleSerie, type Offre, type Serie } from "../data/offres.ts";

export const SERIES: CleSerie[] = ["vitrine", "tunnel", "motion", "drone", "comm", "ia"];

// 298.333… -> « 298,33 » ; 1500 -> « 1 500 » (espaces insécables)
export function nombre(n: number) {
  const p = (Math.round(n * 100) / 100).toFixed(n % 1 ? 2 : 0).split(".");
  return p[0].replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") + (p[1] ? "," + p[1] : "");
}
export const euros = (n: number) => nombre(n) + "\u00a0€\u00a0HT";
export const eurosSeuls = (n: number) => nombre(n) + "\u00a0€";

// Plus petit prix des séries données (toutes, par défaut).
export const minimum = (series: CleSerie[] = SERIES) => Math.min(...series.flatMap((k) => OFFRES[k].offres.map((o) => o.prix)));

// Offre combinée : prix du lot, et « au lieu de » = somme des formules citées.
export function combinaison(cle: keyof typeof OFFRES.combinaisons) {
  const c = OFFRES.combinaisons[cle];
  const avant = c.formules.reduce((t, [serie, nom]) => t + OFFRES[serie].offres.find((o) => o.nom === nom)!.prix, 0);
  return { prix: c.prix, avant };
}

// Forfait à plusieurs biens : prix par bien, économie et pourcentage face au tarif d'un bien.
// `remplir` complète les textes qui citent {economie} ou {pourcentage}.
export function forfait(o: Offre, s: Serie) {
  const unite = s.offres.find((x) => x.biens === 1);
  const plein = unite && o.biens ? unite.prix * o.biens : 0;
  const economie = plein ? plein - o.prix : 0;
  const pourcentage = String(Math.round((economie / (plein || 1)) * 1000) / 10).replace(".", ",") + "\u00a0%";
  return {
    parBien: o.biens && o.biens > 1 ? o.prix / o.biens : 0,
    economie,
    pourcentage,
    remplir: (txt: string) => txt.replace("{economie}", eurosSeuls(economie)).replace("{pourcentage}", pourcentage),
  };
}
