// Les deux e-mails du formulaire de contact : la notification reçue par l'agence, la confirmation reçue par la personne.
// HTML d'e-mail : tableaux et styles en ligne, seule mise en page lue partout (Gmail, Outlook, Apple Mail).
// Couleurs de tokens.css, écrites en dur : un e-mail ne lit pas les variables CSS.
import { EDITEUR, RESERVATION, SITE } from "../../data/site.ts";

const C = { abysse: "#06141b", nuit: "#11212d", ardoise: "#253745", brume: "#9ba8ab", givre: "#ccd0cf", ambre: "#ff9a1f" };
const POLICE = "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";

export type Message = { nom: string; email: string; telephone: string; entreprise: string; message: string };

// Tout ce qui vient du formulaire passe par ici avant d'entrer dans le HTML.
export const echapper = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

// Le prénom n'est repris dans la confirmation que s'il ressemble à un prénom : cet e-mail part vers une adresse
// saisie par un inconnu, il ne doit pas pouvoir transporter un texte ou un lien choisi par lui.
export const prenom = (nom: string) => (/^\p{L}[\p{L}'’-]{0,29}$/u.exec(nom.trim().split(/\s+/)[0] ?? "") ?? [""])[0];

// Pas de coupure dans « e-mail » ni avant « min » : trait d'union et espace insécables, pour le HTML seulement.
const soigner = (html: string) => html.replaceAll("e-mail", "e&#8209;mail").replaceAll(" min.", "&nbsp;min.");
const p = (html: string, style = "") => `<p style="margin:0 0 16px;font:400 16px/1.6 ${POLICE};color:${C.givre};${style}">${html}</p>`;
const bouton = (href: string, texte: string) =>
  `<a href="${href}" style="display:inline-block;padding:14px 26px;border-radius:999px;background:${C.ambre};color:${C.abysse};font:600 15px/1 ${POLICE};text-decoration:none">${texte}</a>`;
const etiquettes = (sujets: string[]) =>
  sujets
    .map((s) => `<span style="display:inline-block;margin:0 6px 6px 0;padding:6px 12px;border:1px solid ${C.ardoise};border-radius:999px;font:500 13px/1.2 ${POLICE};color:${C.givre}">${echapper(s)}</span>`)
    .join("");

// Le cadre commun : logo, carte, pied. `apercu` est la ligne grise affichée après l'objet dans la boîte de réception.
const gabarit = ({ apercu, titre, corps, pied }: { apercu: string; titre: string; corps: string; pied: string }) => `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<title>${titre}</title>
</head>
<body style="margin:0;padding:0;background:${C.abysse}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.abysse}">${apercu}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.abysse}">
<tr><td align="center" style="padding:32px 16px 40px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px">
<tr><td style="padding:0 6px 24px">
<a href="${SITE}" style="text-decoration:none"><img src="${SITE}/emails/logo.png" width="126" height="22" alt="Emovia" style="display:block;border:0;font:700 22px/1 ${POLICE};color:${C.givre}"></a>
</td></tr>
<tr><td style="padding:36px 32px 32px;border:1px solid ${C.ardoise};border-radius:20px;background:${C.nuit}">
<div style="width:34px;height:8px;margin:0 0 20px;border:4px solid ${C.ambre};border-radius:999px;font-size:0;line-height:0">&nbsp;</div>
<h1 style="margin:0 0 20px;font:600 26px/1.2 ${POLICE};letter-spacing:-0.02em;color:${C.givre}">${titre}</h1>
${corps}
</td></tr>
<tr><td style="padding:22px 6px 0;font:400 13px/1.6 ${POLICE};color:${C.brume}">${pied}</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;

// Ce que l'agence reçoit : qui écrit, comment le joindre, son message, et un bouton pour répondre.
export function notification(m: Message, sujets: string[]) {
  const ligne = (libelle: string, valeur: string) =>
    `<tr><td valign="top" width="120" style="padding:10px 16px 10px 0;border-top:1px solid ${C.ardoise};font:400 13px/1.5 ${POLICE};color:${C.brume};white-space:nowrap">${libelle}</td><td valign="top" style="padding:10px 0;border-top:1px solid ${C.ardoise};font:500 15px/1.5 ${POLICE};color:${C.givre}">${valeur}</td></tr>`;
  const lien = (href: string, texte: string) => `<a href="${echapper(href)}" style="color:${C.givre};text-decoration:underline">${echapper(texte)}</a>`;
  const recu = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeStyle: "short", timeZone: "Europe/Paris" }).format(new Date());
  const repondre = `mailto:${encodeURIComponent(m.email)}?subject=${encodeURIComponent("Votre message à Emovia")}`;

  const corps = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 24px">
${ligne("Nom", echapper(m.nom))}
${ligne("E-mail", lien(`mailto:${m.email}`, m.email))}
${m.telephone ? ligne("Téléphone", lien(`tel:${m.telephone.replace(/[^\d+]/g, "")}`, m.telephone)) : ""}
${m.entreprise ? ligne("Entreprise", echapper(m.entreprise)) : ""}
${sujets.length ? ligne("Intéressé par", etiquettes(sujets)) : ""}
</table>
<div style="margin:0 0 28px;padding:20px 22px;border:1px solid ${C.ardoise};border-radius:14px;background:${C.abysse};font:400 16px/1.65 ${POLICE};color:${C.givre}">${echapper(m.message).replace(/\r?\n/g, "<br>")}</div>
${bouton(echapper(repondre), `Répondre à ${echapper(prenom(m.nom) || "ce message")}`)}`;

  return {
    subject: `Nouveau message de ${m.nom}`,
    html: gabarit({
      apercu: echapper(m.message.slice(0, 110)),
      titre: `Nouveau message de ${echapper(m.nom)}`,
      corps,
      pied: `Reçu le ${recu} par le formulaire de contact du site. « Répondre » écrit directement à ${echapper(m.email)}.`,
    }),
    text: [
      `Nom : ${m.nom}`,
      `E-mail : ${m.email}`,
      ...(m.telephone ? [`Téléphone : ${m.telephone}`] : []),
      ...(m.entreprise ? [`Entreprise : ${m.entreprise}`] : []),
      ...(sujets.length ? [`Intéressé par : ${sujets.join(", ")}`] : []),
      "",
      m.message,
    ].join("\n"),
  };
}

// Ce que la personne reçoit : son message est arrivé, et ce qui se passe ensuite (les mêmes mots que la page Contact).
// Rien de ce qu'elle a écrit n'y figure, hormis son prénom (voir `prenom`) et les sujets, pris dans une liste fermée.
const SUITE = ["Dylan vous propose un appel de 30 min.", "Vous expliquez votre activité et ce que vous voulez obtenir.", "Vous repartez avec la formule adaptée et son prix. Sans engagement."];

export function confirmation(nom: string, sujets: string[]) {
  const bonjour = prenom(nom) ? `Bonjour ${prenom(nom)},` : "Bonjour,";
  const merci = "Merci d’avoir écrit à Emovia. Dylan lit votre message et vous répond par e-mail, à cette adresse.";
  const creneau = "Vous pouvez aussi choisir dès maintenant le créneau de cet appel.";
  const etape = (texte: string, i: number) =>
    `<tr><td valign="top" width="40" style="padding:0 0 14px"><div style="width:28px;height:28px;border:1px solid ${C.ardoise};border-radius:999px;font:600 13px/28px ${POLICE};color:${C.ambre};text-align:center">${i + 1}</div></td><td valign="top" style="padding:3px 0 14px;font:400 15px/1.55 ${POLICE};color:${C.givre}">${soigner(texte)}</td></tr>`;

  const corps = `${p(echapper(bonjour))}
${p(soigner(merci), sujets.length ? "" : "margin-bottom:28px")}
${sujets.length ? `<div style="margin:0 0 22px">${etiquettes(sujets)}</div>` : ""}
<div style="margin:0 0 28px;padding:22px 22px 8px;border:1px solid ${C.ardoise};border-radius:14px;background:${C.abysse}">
<div style="margin:0 0 16px;font:600 15px/1.3 ${POLICE};color:${C.givre}">Et ensuite</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${SUITE.map(etape).join("")}</table>
</div>
${p(soigner(creneau), "margin-bottom:20px")}
${bouton(RESERVATION, "Réserver un appel de 30&nbsp;min")}
${p(`${echapper(EDITEUR.directeur)}<br><span style="color:${C.brume}">Emovia</span>`, "margin:28px 0 0")}`;

  const adresse = `<a href="mailto:${EDITEUR.email}" style="color:${C.brume};text-decoration:underline">${EDITEUR.email}</a>`;
  return {
    subject: "Votre message est bien arrivé chez Emovia",
    html: gabarit({
      apercu: "Dylan lit votre message et vous répond par e-mail.",
      titre: "Votre message est bien arrivé.",
      corps,
      pied: `Vous recevez cet e&#8209;mail parce qu’un message a été envoyé avec votre adresse depuis le formulaire de contact de <a href="${SITE}" style="color:${C.brume};text-decoration:underline">www.emoviagence.com</a>. Si ce n’est pas vous, ignorez-le.<br><br>Emovia, ${echapper(EDITEUR.adresse)}. ${adresse}`,
    }),
    text: [bonjour, "", merci, "", "Et ensuite :", ...SUITE.map((s, i) => `${i + 1}. ${s}`), "", creneau, RESERVATION, "", EDITEUR.directeur, "Emovia", SITE, "", "Vous recevez cet e-mail parce qu’un message a été envoyé avec votre adresse depuis le formulaire de contact de www.emoviagence.com. Si ce n’est pas vous, ignorez-le."].join("\n"),
  };
}
