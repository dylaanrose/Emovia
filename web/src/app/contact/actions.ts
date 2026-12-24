"use server";

import { SERVICES } from "../../data/site.ts";

export type Etat = {
  ok?: boolean;
  message?: string; // une erreur qui ne vient pas d'un champ (envoi impossible)
  erreurs?: { nom?: string; email?: string; message?: string };
  valeurs?: Record<string, string>; // ce qui a été saisi, rendu au formulaire en cas d'erreur
  sujets?: string[];
};

const LIMITES = { nom: 120, email: 200, telephone: 40, entreprise: 120, message: 5000 };

// Le message part par l'API de Resend (resend.com), sans dépendance. Réglages, sur Vercel et dans web/.env.local :
// RESEND_API_KEY (la clé Resend) et CONTACT_EMAIL (l'adresse qui reçoit les messages). CONTACT_FROM est facultatif :
// tant qu'aucun domaine n'est vérifié chez Resend, l'expéditeur de test n'écrit qu'à l'adresse du compte Resend.
// ponytail: seul un champ piège arrête les robots ; ajouter une limite par adresse IP si des messages indésirables arrivent.
export async function envoyer(_: Etat, donnees: FormData): Promise<Etat> {
  const lire = (cle: keyof typeof LIMITES) => String(donnees.get(cle) ?? "").trim().slice(0, LIMITES[cle]);
  const valeurs = { nom: lire("nom"), email: lire("email"), telephone: lire("telephone"), entreprise: lire("entreprise"), message: lire("message") };
  const noms = SERVICES.map((s) => s.nom);
  const sujets = donnees.getAll("sujet").map(String).filter((s) => noms.includes(s));

  // Le champ piège est invisible : seul un robot le remplit. Il reçoit la même réponse qu'un envoi réussi.
  if (String(donnees.get("site") ?? "")) return { ok: true };

  const erreurs: NonNullable<Etat["erreurs"]> = {};
  if (!valeurs.nom) erreurs.nom = "Indiquez votre nom.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valeurs.email)) erreurs.email = "Indiquez une adresse e-mail complète, par exemple nom@domaine.fr.";
  if (valeurs.message.length < 10) erreurs.message = "Décrivez votre projet en quelques mots.";
  if (Object.keys(erreurs).length) return { erreurs, valeurs, sujets };

  const { RESEND_API_KEY: cle, CONTACT_EMAIL: destinataire, CONTACT_FROM: expediteur = "Site Emovia <onboarding@resend.dev>" } = process.env;
  const echec = { message: "Le message n’a pas pu partir. Réessayez dans un instant.", valeurs, sujets };
  if (!cle || !destinataire) {
    console.error("Formulaire de contact : RESEND_API_KEY ou CONTACT_EMAIL manque.");
    return echec;
  }

  const lignes = [
    `Nom : ${valeurs.nom}`,
    `E-mail : ${valeurs.email}`,
    ...(valeurs.telephone ? [`Téléphone : ${valeurs.telephone}`] : []),
    ...(valeurs.entreprise ? [`Entreprise : ${valeurs.entreprise}`] : []),
    ...(sujets.length ? [`Intéressé par : ${sujets.join(", ")}`] : []),
    "",
    valeurs.message,
  ];
  try {
    const reponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${cle}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: expediteur,
        to: destinataire,
        reply_to: valeurs.email, // « Répondre » écrit directement à la personne
        subject: `Nouveau message de ${valeurs.nom}`,
        text: lignes.join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!reponse.ok) throw new Error(`Resend a répondu ${reponse.status} : ${await reponse.text()}`);
  } catch (e) {
    console.error("Formulaire de contact :", e);
    return echec;
  }
  return { ok: true };
}
