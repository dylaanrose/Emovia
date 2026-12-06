// Typographie française des textes écrits en dur dans les pages.
// Espace insécable avant : ; ? ! et avant « h » dans « 48 h ».
export const typo = (s: string) => s.replace(/ ([:;?!»])/g, "\u00a0$1").replace(/« /g, "«\u00a0").replace(/(\d) h\b/g, "$1\u00a0h");
