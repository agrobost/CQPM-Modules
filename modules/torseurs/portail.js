/* portail.js : l'exemple suivi dans les chapitres du schéma cinématique (PO) : le moteur de portail, c'est-à-dire un vérin électrique qui pousse un vantail.
   MÊMES DONNÉES que dans les modules « Du besoin à la solution », « Cotation et tolérances » et « Qualité et éco-conception » : implantation, vis, vitesse, efforts retenus.
   Elles sont inventées pour le cours ; tout le reste est calculé ici, et les dessins comme les textes lisent ces calculs.
   VUE DE DESSUS : x suit le vantail fermé, y va vers la cour, z vient vers le lecteur. Le repère est direct et l'ouverture est positive.
   GROUPES : 0 pilier, 1 corps du vérin, 2 vis, 3 tige, 4 vantail. Un groupe garde sa couleur (--c0 à --c4) dans tous les chapitres. */
{
const PO = window.PO = {}, { n, p, g, cir, fl, tour, num, t, vec, sym } = D2, rad = Math.PI / 180;

/* ---------- données et calculs ---------- */
const D = PO.D = {
  A: 220, B: 100, D: 900, c: 60, larg: 2000, haut: 1500, V: 18, pas: 4, d: 20, mu: .10,
  rho: 1.225, cf: 1.28, Fm: 1500, Ff: 3300, nm: 3000
};
/* le vérin quand le vantail est ouvert de a degrés : q = chape E, l = longueur AE (mm), an = direction du vérin (degrés), bras = distance du gond à la droite (AE) */
D.geo = a => { const c = Math.cos(a * rad), s = Math.sin(a * rad), P = [-D.B, D.A], q = [D.D * c - D.c * s, D.D * s + D.c * c], x = q[0] - P[0], y = q[1] - P[1], l = Math.hypot(x, y); return { p: P, q, l, an: Math.atan2(y, x) / rad, bras: Math.abs(P[0] * q[1] - P[1] * q[0]) / l }; };
D.l0 = D.geo(0).l; D.course = D.l0 - D.geo(90).l;
/* l'angle du vantail quand la tige est rentrée de r millimètres */
D.angle = r => { let a = 0, b = 90; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (D.l0 - D.geo(m).l < r) a = m; else b = m; } return (a + b) / 2; };
D.vent = v => { const q = .5 * D.rho * (v / 3.6) ** 2, W = q * D.cf * D.larg * D.haut / 1e6, M = W * D.larg / 2000, b = D.geo(0).bras / 1000; return { q, W, M, b, F: M / b }; };
/* couple dans la vis pour un effort F dans la tige : sans frottement, puis avec (filet trapézoïdal à 30°, un filet) */
D.couple = F => { const d2 = D.d - D.pas / 2, al = Math.atan(D.pas / (Math.PI * d2)), ph = Math.atan(D.mu / Math.cos(15 * rad)); return { C0: F * D.pas / (2 * Math.PI) / 1000, C: F * d2 / 2 * Math.tan(al + ph) / 1000, eta: Math.tan(al) / Math.tan(al + ph) }; };
D.N = D.V / D.pas * 60; D.w = D.V / D.pas * 2 * Math.PI;   /* vis : tr/min et rad/s */
/* vitesse d'ouverture quand le vantail est à a degrés : le vérin rentre à V, le bras donne la rotation */
D.vit = a => { const w = D.V / D.geo(a).bras; return { w, deg: w / rad, E: w * Math.hypot(D.D, D.c), bout: w * D.larg / 1000 }; };

PO.groupes = [
  ['Pilier', 'pilier, platine et axe d’attache'],
  ['Corps', 'carter, tube, nez, bague, et le motoréducteur fixé dedans'],
  ['Vis', 'vis, arbre de sortie et bagues intérieures du palier'],
  ['Tige', 'écrou, tige creuse et chape'],
  ['Vantail', 'vantail, patte et axe à clé']
];

/* ---------- la coupe du vérin, vue de dessus ----------
   Longueurs raccourcies, diamètres vrais entre eux ; mêmes cotes que la coupe du module « Du besoin à la solution ».
   Chaque pièce : data-p = son nom, data-k = son groupe ('x' : hors du schéma). s = coupé, v = vu. */
const R = (x, y, w, h, r = 0) => r ? 'M' + n(x + r) + ' ' + n(y) + 'h' + n(w - 2 * r) + 'a' + r + ' ' + r + ' 0 0 1 ' + r + ' ' + r + 'v' + n(h - 2 * r) + 'a' + r + ' ' + r + ' 0 0 1 -' + r + ' ' + r + 'h' + n(2 * r - w) + 'a' + r + ' ' + r + ' 0 0 1 -' + r + ' -' + r + 'v' + n(2 * r - h) + 'a' + r + ' ' + r + ' 0 0 1 ' + r + ' -' + r + 'z' : 'M' + n(x) + ' ' + n(y) + 'h' + n(w) + 'v' + n(h) + 'h' + n(-w) + 'z';
const RR = (x, y0, y1, w) => R(x, y0, w, y1 - y0) + R(x, -y1, w, y1 - y0), O = (x, y, r) => 'M' + n(x - r) + ' ' + n(y) + 'a' + r + ' ' + r + ' 0 1 1 ' + 2 * r + ' 0a' + r + ' ' + r + ' 0 1 1 -' + 2 * r + ' 0z';
const S = (d, q = 0) => '<path class="s" d="' + d + '"/><path class="h" d="' + d + '" fill="url(#po-h' + q + ')"/>', V = (d, c = '') => '<path class="v ' + c + '" d="' + d + '"/>', L = (d, c = '') => '<path class="l ' + c + '" d="' + d + '"/>';
const pc = (id, k, m, ...e) => '<g class="pc m-' + m + '" data-p="' + id + '" data-k="' + k + '">' + e.join('') + '</g>';
const filet = (x0, x1, r, h, pas) => { let a = 'M' + n(x0) + ' ' + -r, b = '', f = ''; for (let x = x0; x < x1 - .1; x += pas) { a += 'l' + n(pas * .18) + ' 0l' + n(pas * .16) + ' ' + h + 'h' + n(pas * .32) + 'l' + n(pas * .16) + ' ' + -h + 'h' + n(pas * .18); f += 'M' + n(x + pas * .1) + ' ' + -r + 'l' + n(pas * .5) + ' ' + 2 * r + 'M' + n(x + pas * .42) + ' ' + n(-r + h) + 'l' + n(pas * .5) + ' ' + n(2 * r - 2 * h) } for (let x = x1; x > x0 + .1; x -= pas) b += 'l' + n(-pas * .18) + ' 0l' + n(-pas * .16) + ' ' + -h + 'h' + n(-pas * .32) + 'l' + n(-pas * .16) + ' ' + h + 'h' + n(-pas * .18); return V(a + 'V' + r + b + 'z') + L(f, 'fil'); };
const motifs = '<defs><pattern id="po-h0" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V5" class="pom"/></pattern><pattern id="po-h1" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><path d="M0 0V5" class="pom"/></pattern><pattern id="po-h2" width="3.400" height="3.400" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V3.400" class="pom"/></pattern></defs>';
document.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true">' + motifs + '</svg>');
Object.assign(PO, { R, RR, rond: O, S, V, L, pc });
PO.coupe = s => {
  const xn = 234 + s, xt = 478 + s, k = -9.09;
  return [
    g(0, 0, k, pc('pilier', 0, 'pierre', V('M-78 50H60V88l-9 6-9-5-10 7-9-6-10 6-9-7-10 6-10-5-9 6-10-7-9 5-9-6-10 6-10-5-6 3-9-10z'), L('M-20 50V92M20 50V90M-50 50V94M-78 72H60')) + pc('platine', 0, 'acier', S(R(-44, 42, 88, 8), 1), V('M-17 42V0A17 17 0 0 1 17 0V42Z'))),
    g(xt, 0, k, pc('vantail', 4, 'bois', V('M-118 33H66l-4 9 5 8-6 8 5 9-3 8H-120l4-9-5-8 6-8-5-9z'), L('M-78 33V75M-34 33V75M14 33V75')) + pc('patte', 4, 'acier', S(R(-34, 26, 66, 7), 1), V('M-17 26V0A17 17 0 0 1 17 0V26Z'))),
    '<path class="cav" d="M36 -33H204V-27H436V27H204V33H36Z"/>',
    pc('attache', 1, 'acier', S('M24-9H10.700A14 14 0 1 0 10.700 9H24Z' + O(0, 0, 6))),
    pc('axeA', 0, 'acier', S(O(0, 0, 6), 1)),
    pc('capteur', 'x', 'noir', V(R(37.5, -20, 3, 40)), V(R(44, -13, 5, 26))),
    pc('moteur', 'x', 'moteur', V(R(49, -3.5, 74, 7)), S(RR(52, 27, 31, 64)), V(RR(62, 18, 27, 42), 'f'), V(R(58, -14, 50, 28, 5)), L('M69-14V14M76-14V14M83-14V14M90-14V14M97-14V14'), S(R(52, -31, 4, 62)), S(R(112, -31, 4, 25)), S(R(112, 6, 4, 25))),
    pc('reducteur', 'x', 'acier', S(RR(120, 26, 32, 50), 1), ...[122, 146].map(x => V(R(x, -6.5, 18, 13)) + L('M' + x + '-2.200h18M' + x + ' 2.200h18') + [-1, 1].map(q => V(R(x + 1, q > 0 ? 6.5 : -26, 16, 19.5)) + L('M' + (x + 1) + ' ' + q * 11 + 'h16M' + (x + 1) + ' ' + q * 21.5 + 'h16') + V(R(x - 1, q * 16.2 - 2.4, 24, 4.8, 1), 'f')).join('') + V(R(x + 19.5, -21, 4.5, 42, 1)))),
    pc('palier', 1, 'acier', S(RR(206, 17.5, 20.5, 10), 1), S(RR(226, 7.6, 20, 3), 1), S(RR(204, 20.5, 33, 25))),
    pc('billes', 'x', 'acier', V(O(211, -13.7, 3.9) + O(211, 13.7, 3.9)), V(O(222.8, -13.7, 3.2) + O(222.8, 13.7, 3.2))),
    pc('vis', 2, 'acier', V(R(169, -7, 63, 14)), S(RR(206, 7, 10, 10), 1), S(RR(217, 7, 20, 2.8), 1), V(R(184.5, -13, 4, 26))),
    pc('tige', 3, 'acier', '<path class="cav" d="' + R(xn + 28, -12.5, xt - 54 - xn, 25) + '"/>', S(RR(xn + 22, 12.5, 16.5, xt - xn - 38), 1), S(R(xt - 26, -16.5, 14, 33, 1), 1)),
    pc('vis', 2, 'acier', filet(231, 439, 9.5, 3.2, 8)),
    pc('ecrou', 3, 'bronze', S(RR(xn, 9.5, 20, 30), 2), S(RR(xn + 28, 9.5, 12.5, 8), 2)), pc('anneau', 3, 'noir', V(RR(xn + 5, 20, 26, 13))),
    pc('tube', 1, 'alu', S(RR(229, 26, 31, 197))),
    pc('carter', 1, 'alu', S('M24-37H204V-32H34V32H204V37H24Z'), S('M204-37H229V-31H204Z'), S('M204 31H229V37H204Z')),
    pc('nez', 1, 'alu', S('M426-31H458V-22H444V-20.500H430V-26H426Z'), S('M426 31H458V22H444V20.500H430V26H426Z')),
    pc('bague', 1, 'bronze', S(RR(430, 16.5, 20.5, 14), 2)),
    pc('joints', 'x', 'noir', V('M446-21.500H456V-19L462-16.500L455-17.500L446-18.500Z'), V('M446 21.500H456V19L462 16.500L455 17.500L446 18.500Z'), V(O(29, -34.5, 2.4) + O(29, 34.5, 2.4) + O(428, -29, 1.8) + O(428, 29, 1.8))),
    pc('chape', 3, 'acier', S('M' + (xt - 12) + '-9H' + n(xt - 10.7) + 'A14 14 0 1 1 ' + n(xt - 10.7) + ' 9H' + (xt - 12) + 'Z' + O(xt, 0, 7), 1)),
    pc('axeE', 4, 'cle', V(O(xt, 0, 7)), '<path class="trou" d="' + O(xt, -1.6, 2) + 'M' + n(xt - 1) + ' -1h2v5.500h-2z"/>'),
    '<path class="mix" d="M-22 0H' + n(xt + 24) + '"/>'].join('');
};
/* ce que dit chaque pièce quand on la touche */
PO.pieces = {
  pilier: ['Le pilier', 0, 'Il ne bouge pas : c’est la référence de tout le schéma.'],
  platine: ['La platine et sa patte', 0, 'Vissées dans le pilier : aucun mouvement entre elles et lui.'],
  axeA: ['L’axe d’attache', 0, 'Bloqué dans la patte du pilier. Le vérin tourne autour de lui.'],
  attache: ['L’œil d’attache', 1, 'Vissé au carter. Il tourne autour de l’axe du pilier avec tout le corps.'],
  carter: ['Le carter', 1, 'Il porte le motoréducteur et le palier. Il est la pièce principale du groupe.'],
  tube: ['Le tube', 1, 'Serré entre le carter et le nez.'],
  nez: ['Le nez', 1, 'Vissé au bout du tube. Il porte la bague de guidage.'],
  bague: ['La bague de guidage', 1, 'Emmanchée serrée dans le nez : elle ne bouge pas par rapport à lui. La tige, elle, glisse dedans.'],
  palier: ['Les bagues extérieures du palier', 1, 'Le roulement et la butée sont coupés en deux : ce qui touche le carter reste avec le carter.'],
  vis: ['La vis', 2, 'Elle tourne, entraînée par l’arbre de sortie du réducteur. Les bagues intérieures du palier, serrées sur elle, tournent avec elle.'],
  billes: ['Les billes', 'x', 'Elles roulent entre deux groupes et n’appartiennent à aucun. On les enlève du schéma : elles sont la liaison.'],
  ecrou: ['L’écrou', 3, 'Vissé dans la tige. Il avance sur la vis sans tourner.'],
  anneau: ['L’anneau de guidage', 3, 'Monté sur l’écrou, il glisse dans le tube. Avec la bague du nez, il tient la tige bien droite.'],
  tige: ['La tige creuse', 3, 'Elle porte l’écrou d’un côté et la chape de l’autre. La vis rentre dedans.'],
  chape: ['La chape', 3, 'Vissée et bloquée au bout de la tige.'],
  axeE: ['L’axe à clé', 4, 'En marche normale, il reste dans la patte du vantail. On ne l’enlève que pour ouvrir à la main : le schéma décrit la marche normale.'],
  patte: ['La patte du vantail', 4, 'Soudée au vantail.'],
  vantail: ['Le vantail', 4, 'Il tourne autour des gonds du pilier.'],
  moteur: ['Le moteur', 'x', 'Son boîtier est vissé au carter, son arbre tourne plus vite que la vis. Le motoréducteur est acheté complet : on dessine ce qu’il fait, pas ce qu’il contient. Le chapitre « Lire un schéma » l’ouvre.'],
  reducteur: ['Le réducteur', 'x', 'Même raison que le moteur : ses satellites et ses porte-satellites forment d’autres groupes, cachés dans cet ensemble acheté complet.'],
  capteur: ['Le capteur de tours', 'x', 'Il mesure, il ne guide rien : le schéma cinématique ne le montre pas.'],
  joints: ['Les joints', 'x', 'Un joint en caoutchouc se déforme : il ne peut pas appartenir à un groupe rigide. On l’enlève.']
};
/* repères des groupes sur la coupe : [groupe, x, y du rond, x, y de la pièce visée] */
PO.reperes = s => [[0, -52, -34, -36, 58], [1, 110, -62, 110, -34], [2, 262 + s * .3, -62, 250 + s * .3 - 12, -5], [3, 352 + s, -62, 340 + s, -14], [4, 540 + s, -40, 528 + s, 34]];

/* ---------- le schéma ----------
   ligne() dessine le vérin seul, dans son repère : axe horizontal, origine en A, u pixels par mm.
   c = places le long de l'axe, en mm : B, C, D, E et demi-longueurs hB, hC, hD ; dK = coude de la tige ; H, r, off = tailles en travers, en px.
   vu(i) dit ce qui est dessiné : '0' à '4' pour les traits des groupes, 'A' à 'E' et 'O' pour les symboles */
const ligne = (c, u, H, r, off, vu, ph) => {
  const l = c.E * u, C = c.C * u, xB = c.B * u, xD = c.D * u, V = [];
  if (vu('1')) V.push(p('M0 ' + n(-r) + 'V' + n(-off) + 'H' + n(xD) + 'V' + n(-H) + 'M' + n(xB) + ' ' + n(-off) + 'V' + n(-H), 'c1'));
  if (vu('3')) V.push(p('M' + n(C) + ' ' + n(-H) + 'v' + n(-Math.min(7, off - H - 4)) + 'H' + n(C + c.dK * u) + 'V0H' + n(l - r), 'c3'));
  if (vu('B')) V.push(sym('piv', xB, 0, 0, 'c1', 'c2', 1, { L: c.hB * u, H, q: 6 * u + 1, tige: 0, bras: [(c.hB + 6) * u + 1, vu('2') ? C - c.hC * u - xB : (c.hB + 6) * u + 14] }));
  if (vu('C')) V.push(sym('hel', C, 0, 0, 'c3', 'c2', 1, { L: c.hC * u, H, N: 3, tige: 0, ph, bras: [c.hC * u + (vu('2') ? 0 : 10), c.hC * u + 5 * u] }));
  if (vu('D')) V.push(sym('pgl', xD, 0, 0, 'c1', 'c3', 1, { L: c.hD * u, H, tige: 0, bras: vu('3') ? [c.hD * u, c.hD * u] : [c.hD * u + 14, c.hD * u + 14] }));
  return V.join('');
};
const cote = { B: 80, D: 604, hB: 40, hC: 34, hD: 40, dC: 512, dK: 52, off: 46 };
/* le même vérin, aux places de la coupe : sortie s */
PO.ligneCoupe = (s, u, H, r, off) => ligne({ B: 218, C: 248 + s, D: 437, E: 478 + s, hB: 22, hC: 20, hD: 22, dK: 34 }, u, H, r, off, () => true, 0) + cir(0, 0, r, 'c1 pl') + cir((478 + s) * u, 0, r, 'c3 pl');

/* vu de dessus, avec le pilier et le vantail.
   o : W = largeur en px, boite = [x0, y0, x1, y1] en mm ; a = angle du vantail */
PO.schema = (a, o) => {
  const [x0, y0, x1, y1] = o.boite, u = o.W / (x1 - x0), G = D.geo(a), P = (x, y) => [(x - x0) * u, (y1 - y) * u], A = P(...G.p), E = P(...G.q), Og = P(0, 0), vu = o.vu || (() => true);
  const H = Math.max(6.6, Math.min(13, 18 * u)), r = Math.max(6.6, Math.min(12, 19 * u)), l = G.l * u, C = (G.l - cote.dC) * u, xB = cote.B * u, xD = cote.D * u, off = Math.max(cote.off * u, H + 9), an = -G.an, ca = Math.cos(an * rad), sa = Math.sin(an * rad), W = (x, y) => [A[0] + x * ca - y * sa, A[1] + x * sa + y * ca];
  const xw = -178, w0 = P(xw, 262), w1 = P(xw, -46), v = [], z = [];
  /* 0 : le bâti, un seul trait vertical et ses hachures */
  let ha = ''; for (let y = w0[1] + 5; y < w1[1]; y += 8) ha += 'M' + n(w0[0]) + ' ' + n(y) + 'l-7 6.500';
  if (vu('0')) v.push(p('M' + n(w0[0]) + ' ' + n(w0[1]) + 'V' + n(w1[1]), 'c0') + p(ha, 'c0 fin') + p('M' + n(w0[0]) + ' ' + n(A[1]) + 'H' + n(A[0] - r) + 'M' + n(w0[0]) + ' ' + n(Og[1]) + 'H' + n(Og[0] - r), 'c0'));
  /* 4 : le vantail */
  const ga = -a, L4 = (o.L4 || 1010) * u;
  if (vu('4')) v.push(g(Og[0], Og[1], ga, p('M' + n(r) + ' 0H' + n(L4) + 'M' + n(D.D * u) + ' 0V' + n(-D.c * u + r), 'c4') + p('M' + n(L4) + ' -5l4 3.500l-7 3l4 3.500', 'c4 fin')));
  if (vu('O')) v.push(cir(Og[0], Og[1], r, 'c4 pl'));
  /* le vérin, dans son repère : l'axe est horizontal, l'origine en A */
  const V = [ligne({ ...cote, C: G.l - cote.dC, E: G.l }, u, H, r, off, vu, o.ph || 0)], xk = C + cote.dK * u;
  if (o.axe) V.unshift('<path class="mixte" d="M-16 0H' + n(l + 16) + '"/>');
  v.push(g(A[0], A[1], an, V.join('')));
  if (vu('A')) v.push(cir(A[0], A[1], r, 'c1 pl'));
  if (vu('E')) v.push(cir(E[0], E[1], r, 'c3 pl'));
  /* repères des groupes, puis lettres des points */
  const q = o.rn || 11, xk1 = xk + 3, g1 = xD - cote.hD * u - xk1, g2 = l - r - xD - cote.hD * u, at = { 0: [w0[0] - 20, (A[1] + Og[1]) / 2], 1: W((o.haut ? 430 : 342) * u, -off - q + 1.5), 3: W(g2 > 2 * q + 4 ? l - r - g2 / 2 : xk1 + g1 / 2, 0), 4: [Og[0] + L4 * .55 * Math.cos(ga * rad), Og[1] + L4 * .55 * Math.sin(ga * rad)] };
  o.num && [0, 1, 3, 4].forEach(k => vu(String(k)) && z.push(num(...at[k], k, q)));
  if (o.num && vu('2')) { const m = (xB + cote.hB * u + C - cote.hC * u) / 2, h = o.haut ? -off - q - 9 : H + q + 5, [X, Y] = W(m, h), [X0, Y0] = W(m, 2); z.push(p('M' + n(X) + ' ' + n(Y) + 'L' + n(X0) + ' ' + n(Y0), 'c2 fin') + num(X, Y, 2, q)); }
  if (o.pts) { const T = (l, x, y, dx, dy) => { const [X, Y] = W(x, y); return t(X + dx, Y + dy, l, { c: 'pt' }); }, h = H + 15; z.push(t(Og[0] + 2, Og[1] + r + 17, 'O', { c: 'pt' }), t(A[0] - 3, A[1] + r + 16, 'A', { c: 'pt' }), o.pts === 'oae' ? '' : T('B', xB, h, 0, 4) + T('C', C, h, 0, 4) + T('D', xD, h, 0, 4), t(E[0] + (a > 45 ? -r - 10 : r + 9), E[1] + (a > 45 ? 0 : -r + 1), 'E', { c: 'pt' })); }
  if (o.plus) z.push(o.plus({ P, W, u, G, r, H, A, E, O: Og, C, xB, xD, l, an }));
  return { h: (y1 - y0) * u, u, s: v.join('') + z.join('') };
};
/* le vrai mécanisme en transparence, à l'échelle, sous le schéma vu de dessus */
PO.plan = (a, o) => {
  const [x0, , , y1] = o.boite, u = o.W / (x1x0(o)), G = D.geo(a), X = (x, y) => n((x - x0) * u) + ' ' + n((y1 - y) * u), b = (x, y, w, h, q = 0) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + q + '"/>';
  return '<g class="fant"><g transform="translate(' + X(0, 0) + ') scale(' + u + ')"><g class="k0">' + '<path d="M-40 -170V84H-236l8 -26l-12 -28l9 -30l-10 -34l12 -30l-9 -34l10 -34l-6 -38Z"/>' + b(-160, -178, 120, 8) + '<path d="M-117 -178V-220a17 17 0 0 1 34 0V-178Z"/></g><g class="k4" transform="rotate(' + -a + ')">' + b(0, -27, 1030, 54, 3) + '<path d="M883 -27V-60a17 17 0 0 1 34 0V-27Z"/></g><g transform="translate(-100 -220) rotate(' + n(-G.an) + ')"><g class="k3">' + b(560, -16, n(G.l - 575), 32, 2) + '<circle cx="' + n(G.l) + '" r="22"/></g><g class="k1"><circle r="22"/>' + b(18, -8, 24, 16) + b(36, -38, 210, 76, 6) + b(246, -31, 380, 62, 2) + b(626, -34, 24, 68, 2) + '</g></g></g></g>';
};
const x1x0 = o => o.boite[2] - o.boite[0];
}
