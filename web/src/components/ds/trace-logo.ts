// Dessin du logo, porté de Emovia.logo() (design system, components/bundle.js).
// Le o est une pilule : `etirement` est son rapport largeur / hauteur (1 = un rond, 1.7 = le logo).

// Glyphes d'Unbounded : avance (a), marges gauche et droite (l, r), tracé (d). Le o n'a pas de tracé, il est dessiné.
const G = [{"n":"e","a":721,"l":33,"r":34,"d":"M384 -15Q283 -15 203.5 22.5Q124 60 78.5 128.0Q33 196 33 286Q33 375 76.5 442.0Q120 509 196.0 546.5Q272 584 369 584Q468 584 539.0 540.5Q610 497 648.5 418.0Q687 339 687 232H167V343H597L532 303Q528 353 507.5 388.0Q487 423 452.0 442.0Q417 461 370 461Q319 461 281.5 440.5Q244 420 223.5 383.5Q203 347 203 298Q203 239 229.0 197.0Q255 155 305.0 133.0Q355 111 426 111Q490 111 555.0 129.5Q620 148 672 182V70Q616 30 541.5 7.5Q467 -15 384 -15Z"},{"n":"m","a":1182,"l":36,"r":55,"d":"M36 569H203L239 352V0H72V377ZM442 584Q518 584 572.0 551.5Q626 519 654.5 459.0Q683 399 683 316V0H516V291Q516 368 482.5 407.5Q449 447 385 447Q340 447 307.0 425.5Q274 404 256.5 366.0Q239 328 239 275L184 304Q194 394 230.0 456.0Q266 518 320.5 551.0Q375 584 442 584ZM885 584Q961 584 1015.5 551.5Q1070 519 1098.5 459.0Q1127 399 1127 316V0H960V291Q960 368 926.5 407.5Q893 447 829 447Q784 447 751.0 425.5Q718 404 700.5 366.0Q683 328 683 275L628 304Q638 394 674.0 456.0Q710 518 764.5 551.0Q819 584 885 584Z"},{"n":"o","a":746,"l":33,"r":2,"d":""},{"n":"v","a":742,"l":5,"r":5,"d":"M404 77 344 78 559 569H737L465 0H276L5 569H189Z"},{"n":"i","a":293,"l":44,"r":45,"d":"M63 575 146 559 230 575V0H63ZM146 634Q101 634 72.5 657.5Q44 681 44 720Q44 760 72.5 783.5Q101 807 146 807Q192 807 220.0 783.5Q248 760 248 720Q248 681 220.0 657.5Q192 634 146 634Z"},{"n":"a","a":806,"l":36,"r":49,"d":"M584 0 560 208 587 284 560 359 584 569H757L724 284L757 0ZM628 284Q612 194 569.5 126.5Q527 59 462.5 22.0Q398 -15 318 -15Q235 -15 171.0 22.5Q107 60 71.5 127.5Q36 195 36 284Q36 374 71.5 441.5Q107 509 171.0 546.5Q235 584 318 584Q398 584 462.5 547.0Q527 510 570.0 442.5Q613 375 628 284ZM205 284Q205 234 225.5 196.0Q246 158 282.0 136.5Q318 115 365 115Q412 115 453.5 136.5Q495 158 527.0 196.0Q559 234 577 284Q559 334 527.0 372.5Q495 411 453.5 432.5Q412 454 365 454Q318 454 282.0 432.5Q246 411 225.5 372.5Q205 334 205 284Z"}];
const ASC = 807, DESC = 15, APPROCHE = -6, O = { h: 599, t: 170, haut: 584 };

const n = (v: number) => (Math.round(v * 10) / 10).toString();

function pilule(x: number, y: number, w: number, h: number, t: number) {
  const r = h / 2;
  const tour = (yy: number, rr: number, hh: number) =>
    `M${n(x + r)} ${n(yy)}H${n(x + w - r)}A${n(rr)} ${n(rr)} 0 0 1 ${n(x + w - r)} ${n(yy + hh)}H${n(x + r)}A${n(rr)} ${n(rr)} 0 0 1 ${n(x + r)} ${n(yy)}Z`;
  return [tour(y, r, h), tour(y + t, r - t, h - 2 * t)]; // le bord, puis le creux
}

export function tracerLogo(etirement = 1.7) {
  const k = Math.max(1, etirement);
  let x = -G[0].l;
  let creux = { d: "", cx: 0, cy: 0 }; // le trou du o et son centre, pour le portail de l'accueil
  const traces = G.map((g) => {
    if (g.n === "o") {
      const [bord, d] = pilule(x + g.l, ASC - O.haut, O.h * k, O.h, O.t);
      creux = { d, cx: x + g.l + (O.h * k) / 2, cy: ASC - O.haut + O.h / 2 };
      x += g.l + O.h * k + g.r + APPROCHE;
      return { n: g.n, d: bord + d, transform: undefined };
    }
    const transform = `translate(${n(x)} ${ASC}) scale(1 -1)`;
    x += g.a + APPROCHE;
    return { n: g.n, d: g.d, transform };
  });
  return { viewBox: `0 0 ${n(x - APPROCHE - G[G.length - 1].r)} ${ASC + DESC}`, traces, creux };
}
