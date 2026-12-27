// pnpm test — le formulaire de contact : refus, champ piège et message envoyé à Resend.
import assert from "node:assert/strict";
import { test } from "node:test";
import { envoyer } from "./actions.ts";

const formulaire = (champs: Record<string, string | string[]>) => {
  const f = new FormData();
  for (const [cle, valeur] of Object.entries(champs)) for (const v of [valeur].flat()) f.append(cle, v);
  return f;
};
const VALIDE = { nom: "Camille", email: "camille@exemple.fr", message: "Un site vitrine pour mon atelier." };

test("le champ piège reçoit un faux succès, sans rien envoyer", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", async () => new Response("{}"));
  assert.deepEqual(await envoyer({}, formulaire({ ...VALIDE, site: "https://robot.example" })), { ok: true });
  assert.equal(fetch.mock.callCount(), 0);
});

test("une adresse e-mail incomplète est refusée, la saisie est rendue", async () => {
  const etat = await envoyer({}, formulaire({ ...VALIDE, email: "camille@", sujet: ["Vidéo", "Inconnu"] }));
  assert.ok(etat.erreurs?.email);
  assert.equal(etat.valeurs?.nom, "Camille");
  assert.deepEqual(etat.sujets, ["Vidéo"]);
});

test("sans clé Resend, l'envoi échoue avec un message", async (t) => {
  t.mock.method(console, "error", () => {});
  delete process.env.RESEND_API_KEY;
  const etat = await envoyer({}, formulaire(VALIDE));
  assert.ok(etat.message);
  assert.equal(etat.ok, undefined);
});

test("le message part à CONTACT_EMAIL, la réponse va à la personne", async (t) => {
  Object.assign(process.env, { RESEND_API_KEY: "cle-test", CONTACT_EMAIL: "boite@exemple.fr" });
  t.after(() => {
    delete process.env.RESEND_API_KEY;
    delete process.env.CONTACT_EMAIL;
  });
  const fetch = t.mock.method(globalThis, "fetch", async () => new Response("{}"));
  assert.deepEqual(await envoyer({}, formulaire({ ...VALIDE, sujet: "Sites web" })), { ok: true });
  const corps = JSON.parse(String((fetch.mock.calls[0].arguments[1] as RequestInit).body));
  assert.equal(corps.to, "boite@exemple.fr");
  assert.equal(corps.reply_to, "camille@exemple.fr");
  assert.match(corps.text, /Intéressé par : Sites web/);
  assert.doesNotMatch(corps.text, /Téléphone/);
});

test("la confirmation part à la personne, sans rien reprendre de ce qu'elle a écrit", async (t) => {
  Object.assign(process.env, { RESEND_API_KEY: "cle-test", CONTACT_EMAIL: "boite@exemple.fr", CONTACT_FROM: "Site Emovia <site@exemple.fr>" });
  t.after(() => {
    for (const cle of ["RESEND_API_KEY", "CONTACT_EMAIL", "CONTACT_FROM"]) delete process.env[cle];
  });
  const fetch = t.mock.method(globalThis, "fetch", async () => new Response("{}"));
  const saisie = { ...VALIDE, nom: "<b>Promo</b> https://piege.example", message: "Texte <script>alert(1)</script> libre." };
  assert.deepEqual(await envoyer({}, formulaire(saisie)), { ok: true });
  const [pourAgence, pourPersonne] = fetch.mock.calls.map((c) => JSON.parse(String((c.arguments[1] as RequestInit).body)));

  assert.match(pourAgence.html, /Texte &lt;script&gt;alert\(1\)&lt;\/script&gt; libre\./);
  assert.doesNotMatch(pourAgence.html, /<script|<b>Promo/);

  assert.equal(pourPersonne.to, "camille@exemple.fr");
  assert.equal(pourPersonne.reply_to, "boite@exemple.fr");
  assert.equal(pourPersonne.from, "Emovia <site@exemple.fr>");
  assert.match(pourPersonne.html, /Bonjour,/);
  assert.doesNotMatch(pourPersonne.html + pourPersonne.text, /Promo|piege|libre/);
});

test("si la confirmation échoue, le formulaire réussit quand même", async (t) => {
  Object.assign(process.env, { RESEND_API_KEY: "cle-test", CONTACT_EMAIL: "boite@exemple.fr" });
  t.after(() => {
    delete process.env.RESEND_API_KEY;
    delete process.env.CONTACT_EMAIL;
  });
  t.mock.method(console, "error", () => {});
  let appels = 0;
  t.mock.method(globalThis, "fetch", async () => (++appels === 1 ? new Response("{}") : new Response("refus", { status: 422 })));
  assert.deepEqual(await envoyer({}, formulaire(VALIDE)), { ok: true });
  assert.equal(appels, 2);
});
