// pnpm test — les prix de la V2 doivent rester ceux de la V1.
// La comparaison avec site/ disparaîtra avec la V1, après la bascule.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { OFFRES } from "../data/offres.ts";
import { combinaison, euros, eurosSeuls, forfait, minimum, nombre } from "./prix.ts";

test("les offres sont identiques à celles de la V1", () => {
  const fenetre: { EMOVIA_OFFRES?: unknown } = {};
  new Function("window", readFileSync(new URL("../../../site/assets/data/offres.js", import.meta.url), "utf8"))(fenetre);
  assert.deepStrictEqual(OFFRES, fenetre.EMOVIA_OFFRES);
});

test("mise en forme des prix", () => {
  assert.equal(nombre(1500), "1\u00a0500");
  assert.equal(nombre(298.3333), "298,33");
  assert.equal(euros(1500), "1\u00a0500\u00a0€\u00a0HT");
  assert.equal(eurosSeuls(90), "90\u00a0€");
});

test("prix minimum", () => {
  assert.equal(minimum(), 150);
  assert.equal(minimum(["vitrine", "tunnel"]), 500);
  assert.equal(minimum(["motion", "drone"]), 150);
  assert.equal(minimum(["comm"]), 290);
  assert.equal(minimum(["ia"]), 250);
});

test("offre combinée tunnel + vidéo", () => {
  assert.deepEqual(combinaison("tunnelVideo"), { prix: 1000, avant: 1100 });
});

test("forfaits drone", () => {
  const [un, trois, six] = OFFRES.drone.offres;
  assert.equal(forfait(un, OFFRES.drone).parBien, 0);
  assert.equal(forfait(un, OFFRES.drone).economie, 0);
  const f3 = forfait(trois, OFFRES.drone);
  assert.deepEqual([f3.parBien, f3.economie, f3.pourcentage], [330, 210, "17,5\u00a0%"]);
  assert.equal(f3.remplir(trois.accroche), "Trois biens, 210\u00a0€ d'économie.");
  const f6 = forfait(six, OFFRES.drone);
  assert.deepEqual([eurosSeuls(f6.parBien), f6.economie, f6.pourcentage], ["298,33\u00a0€", 610, "25,4\u00a0%"]);
  // Une offre sans forfait ne déclenche aucun calcul.
  assert.equal(forfait(OFFRES.vitrine.offres[0], OFFRES.vitrine).economie, 0);
});
