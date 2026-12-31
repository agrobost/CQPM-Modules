/* ensemble.js : lire un plan, fin. Le plan d'ensemble du vérin : repères, nomenclature, cartouche, ajustements.
   Repères : ISO 6433:2012 (rangés sur une ligne, dans des cercles de même taille, lignes de rappel qui ne se croisent pas). Nomenclature : ISO 7573. Cartouche : ISO 7200.
   Le dessin vient de VERIN.entier (verin.js) ; chaque pièce y est retrouvée par son sélecteur. */
{
const T = TRAIT, C = COTE, P = PLAN, $ = C.$, n = T.n;
/* [repère, nombre, nom, matière, référence, sélecteur, x et y visés en mm, ce qu'elle fait] */
const N = [
 [1, 1, 'Œil d’attache', 'Acier', '', '[data-p=attache]', -126, 9, 'Il accroche le vérin au pilier. Tout l’effort du portail finit ici.'],
 [2, 1, 'Boîtier du moteur', 'Aluminium', '', '[data-p=boitier]', -100, 23.2, 'Il protège le moteur de la pluie et porte l’œil d’attache.'],
 [3, 1, 'Moteur 24 V', '', 'Pièce achetée', '[data-p=moteur]', -84, 14, 'Il fait tourner le réducteur. Il est acheté complet : on le dessine sans détail.'],
 [4, 1, 'Réducteur', '', 'Pièce achetée', '[data-p=reducteur]', -57.5, 14, 'Il fait tourner la vis moins vite que le moteur, avec plus de couple.'],
 [5, 1, 'Accouplement', 'Acier', '', '[data-p=accouplement]', -51, 5, 'Il relie l’arbre du réducteur au bout Ø12 de la vis.'],
 [6, 1, 'Carter du palier', 'Aluminium', '', '.pc-carter', -35, 21, 'Il tient le roulement et la butée, et relie les deux tubes.'],
 [7, 1, 'Circlip', 'Acier à ressort', 'DIN 471, 15 × 1', '.pc-circ', -25.5, 8.8, 'Il empêche la vis de reculer dans le roulement quand le vérin tire.'],
 [8, 1, 'Roulement à billes', '', '6202, 15 × 35 × 11', '.pc-roul', -17, 16.4, 'Il centre la vis, et retient l’effort quand le vérin tire.'],
 [9, 1, 'Butée à billes', '', '51102, 15 × 28 × 9', '.pc-but', -1.2, 13, 'Elle encaisse la poussée du vent, 3 300 N dans l’axe.'],
 [10, 1, 'Vis Tr 20 × 4', 'Acier C45', '', '.pc-vis', 27, 9, 'Elle tourne sur place. C’est elle qui fait avancer l’écrou.'],
 [11, 1, 'Écrou', 'Bronze', '', '[data-p=ecrou]', 44, 14, 'Il ne tourne pas : il avance de 4 mm à chaque tour de vis, et pousse la tige.'],
 [12, 1, 'Tube du corps', 'Aluminium', '', '[data-p=tube]', 66, 23.2, 'Il protège la vis et relie le carter au nez.'],
 [13, 1, 'Tige', 'Acier chromé', 'Tube Ø30 × 2,5', '[data-p=tige]', 82, 14, 'Elle sort et elle rentre. Elle est creuse, donc la vis peut passer dedans.'],
 [14, 1, 'Nez', 'Aluminium', '', '.pc-nez', 100, 22, 'Il ferme le corps et porte la bague de guidage.'],
 [15, 1, 'Bague de guidage', 'Bronze', 'ISO 4379, Ø30 / Ø38', '.pc-bague', 115, 17, 'La tige glisse dedans. Elle est emmanchée serrée dans le nez.'],
 [16, 1, 'Racleur', 'Élastomère', '', '.pc-racleur', 130.5, 17.4, 'Sa lèvre nettoie la tige et arrête l’eau et le sable.'],
 [17, 1, 'Chape', 'Acier', '', '[data-p=chape]', 169, 10, 'Vissée au bout de la tige, elle s’accroche au vantail.'],
 [18, 1, 'Axe Ø12', 'Acier', '', '[data-p=axe]', 184, 3, 'La chape pivote autour de lui quand le vantail s’ouvre.']
];
const GR = {
 tout: { r: null, t: '<b>Dix-huit pièces, un seul dessin.</b> Touche un repère ou une ligne de la nomenclature : la pièce ressort, dans les deux moitiés de la coupe.' },
 fixe: { r: [1, 2, 3, 4, 6, 12, 14, 15, 16], t: '<b>Le corps.</b> Ces pièces sont fixées ensemble : elles bougent comme un seul bloc. Le roulement et la butée n’y sont pas, car ils ont une bague de chaque côté.' },
 tourne: { r: [5, 7, 10], t: '<b>Ce qui tourne.</b> L’accouplement entraîne la vis, et le circlip tourne avec elle. La bague intérieure du roulement et une rondelle de la butée aussi.' },
 avance: { r: [11, 13, 17, 18], t: '<b>Ce qui avance.</b> L’écrou avance sur la vis. Il emmène la tige, la chape et l’axe. L’ensemble coulisse dans la bague 15.' },
 effort: { r: [18, 17, 13, 11, 10, 9, 6, 2, 1], t: '<b>Quand le vent pousse le vantail,</b> l’effort passe de pièce en pièce : 18, 17, 13, 11, 10, 9, 6, 2, puis 1. Le roulement 8 n’est pas sur le chemin : il ne fait que centrer.' }
};
P.vu('d-ens', e => {
 const k = 2.56, r = T.repere(k, 428, 178), x0 = 46, dx = 53.4, by = 44;
 const bu = N.map((p, i) => { const x = x0 + i * dx, X = +r.X(p[6]), Y = +r.Y(p[7]), l = Math.hypot(X - x, Y - by), u = [(X - x) / l, (Y - by) / l]; return `<g class="rep" data-r="${p[0]}" tabindex="0" role="button" aria-label="Repère ${p[0]} : ${p[2]}"><path class="tn" d="M${n(x + u[0] * 14)} ${n(by + u[1] * 14)}L${n(X)} ${n(Y)}"/><circle class="pt" cx="${n(X)}" cy="${n(Y)}" r="2.4"/><circle class="bu" cx="${n(x)}" cy="${by}" r="14"/><text class="bt" x="${n(x)}" y="${by + 5.2}" text-anchor="middle">${p[0]}</text></g>`; }).join('');
 /* ajustements et cotes d'ensemble, sous l'axe */
 const aj = (x, y, xt, d, s) => { const X = +r.X(x), Y = +r.Y(-y); return `<path class="tn" d="M${n(X)} ${n(Y)}L${xt} 284H${xt + d * 66}"/><circle class="pt" cx="${n(X)}" cy="${n(Y)}" r="2.4"/>` + T.txt(xt + d * 35, 278, s, 'ft', 'text-anchor="middle"'); };
 const yb = 326, enc = T.coteH(+r.X(-128.5), +r.X(184), yb, 'entre axes : L rentré, L + course sorti', +r.Y(-10), +r.Y(-14), { min: 10 }) + T.coteV(980, +r.Y(25), +r.Y(-25), 'Ø50', +r.X(134), +r.X(134));
 const car = (() => { const X = 640, Y = 350, L = [[0, 0, 132, 'Échelle', '1:2'], [132, 0, 100, 'Format', 'A3'], [232, 0, 118, 'Matière', 'voir nomenclature'], [0, 36, 232, 'Titre', 'Vérin de portail, plan d’ensemble'], [232, 36, 118, 'Numéro', 'VP-000  A']]; return L.map(([a, b, w, t, v]) => `<rect class="box" x="${X + a}" y="${Y + b}" width="${w}" height="36"/>` + T.txt(X + a + 6, Y + b + 12, t, 'cp-t') + T.txt(X + a + 6, Y + b + 29, v, 'ft')).join('') + `<rect class="k" fill="none" x="${X}" y="${Y}" width="350" height="72"/>`; })();
 e.innerHTML = `<svg class="ens" viewBox="0 0 1000 432" role="img" aria-label="Plan d’ensemble du vérin, en coupe, avec dix-huit repères rangés sur une ligne, quatre ajustements, deux cotes d’ensemble et un cartouche."><rect class="k" fill="none" x="10" y="10" width="980" height="412"/><g id="ens-v">${VERIN.entier(r)}</g><g class="aj">${aj(-19.5, 17.5, 340, -1, 'Ø35 H7')}${aj(-13.5, 7.5, 412, 1, 'Ø15 j6')}${aj(99, 19, 664, -1, 'Ø38 H7/s6')}${aj(116, 15, 744, 1, 'Ø30 F8/f7')}</g>${enc}${bu}${car}</svg>`;
 $('ens-nom').innerHTML = N.map(p => `<tr data-r="${p[0]}"><td><button type="button" class="ro" data-r="${p[0]}" aria-label="Repère ${p[0]}">${p[0]}</button></td><td data-l="Nombre">${p[1]}</td><td data-l="Désignation"><b>${p[2]}</b></td><td data-l="Matière"${p[3] ? '' : ' class="vide"'}>${p[3] || '—'}</td><td data-l="Référence"${p[4] ? '' : ' class="vide"'}>${p[4] || '—'}</td></tr>`).join('');
 const v = $('ens-v'), montre = (rep, un) => {
  N.forEach(p => { const on = !rep || rep.includes(p[0]); v.querySelectorAll(p[5]).forEach(g => g.classList.toggle('eteint', !on)); e.querySelector(`.rep[data-r="${p[0]}"]`).classList.toggle('eteint', !on); document.querySelector(`#ens-nom tr[data-r="${p[0]}"]`).classList.toggle('on', un === p[0]); });
  e.classList.toggle('tri', !!rep);
 };
 let der = 'tout'; const bs = [...$('b-ens').querySelectorAll('button')], groupe = C.choix('b-ens', g => { der = g; montre(GR[g].r); C.met('t-ens', GR[g].t); }, 'tout');
 let seul = 0; const piece = i => { if (seul === i) { seul = 0; return groupe(der); } seul = i; const p = N[i - 1]; bs.forEach(b => b.setAttribute('aria-pressed', 'false')); montre([i], i); C.met('t-ens', `<b>Repère ${i}, ${p[2].toLowerCase().replace(/\b(24 v|tr 20|ø12)\b/g, m => m.toUpperCase())}.</b> ${p[8]}`); };
 bs.forEach(b => b.addEventListener('click', () => { seul = 0; }, true));
 e.addEventListener('click', q => { const g = q.target.closest('.rep'); if (g) piece(+g.dataset.r); });
 e.addEventListener('keydown', q => { const g = q.target.closest('.rep'); if (g && (q.key === 'Enter' || q.key === ' ')) { q.preventDefault(); piece(+g.dataset.r); } });
 $('ens-nom').addEventListener('click', q => { const g = q.target.closest('tr'); if (!g) return; const i = +g.dataset.r; piece(i); if (!seul) return; /* le plan est au-dessus du tableau : on y remonte, et on amène la pièce au milieu */ const m = C.RM ? 'auto' : 'smooth', b = e.getBoundingClientRect(); if (b.top < 0) e.closest('figure').scrollIntoView({ block: 'center', behavior: m }); e.scrollTo({ left: +r.X(N[i - 1][6]) / 1000 * e.scrollWidth - e.clientWidth / 2, behavior: m }); });
});

/* ---------- plan d'ensemble et dessin de définition ---------- */
P.vu('d-deux', e => {
 const fig = (s, l, t, p) => `<figure><svg viewBox="0 0 336 176" role="img" aria-label="${l}">${s}</svg><figcaption><b>${t}</b>${p}</figcaption></figure>`;
 const f = (c = '') => `<rect class="f-blanc" x="8" y="6" width="320" height="164" style="stroke:var(--rule)"/>` + c;
 const q1 = T.repere(.82, 150, 80), q2 = T.repere(2.5, 128, 78);
 const b = [[1, -126, 8], [6, -35, 21], [10, 27, 8], [13, 82, 14], [17, 169, 9]].map(([l, x, y], i) => T.bulle(36 + i * 66, 26, l, +q1.X(x), +q1.Y(y), { r: 9 })).join('');
 const a = f(VERIN.entier(q1) + b + `<rect class="box" x="196" y="122" width="132" height="48"/><path class="tn" d="M196 134H328M196 146H328M196 158H328M212 122V170M284 122V170"/>`);
 const c = f(T.piece(q2, [[0, 15], [30, 15], [30, 19], [0, 19]], 'm-bronze') + T.piece(q2, [[0, -15], [30, -15], [30, -19], [0, -19]], 'm-bronze') + `<path class="k" fill="none" d="M${q2.X(0)} ${q2.Y(15)}V${q2.Y(-15)}M${q2.X(30)} ${q2.Y(15)}V${q2.Y(-15)}"/>` + T.axe(q2, -5, 35) + T.coteV(+q2.X(0) - 20, +q2.Y(15), +q2.Y(-15), 'Ø30 F8', +q2.X(0), +q2.X(0)) + T.coteV(+q2.X(30) + 34, +q2.Y(19), +q2.Y(-19), 'Ø38 s6', +q2.X(30), +q2.X(30)) + T.coteH(+q2.X(0), +q2.X(30), +q2.Y(-25), '30', +q2.Y(-19), +q2.Y(-19)) + `<rect class="box" x="246" y="134" width="82" height="36"/><path class="tn" d="M246 152H328"/>` + T.txt(252, 147, 'Bague', 'cp-t') + T.txt(252, 165, 'CuSn8', 'cp-t'));
 e.innerHTML = fig(a, 'Un petit plan d’ensemble du vérin, avec des repères et une nomenclature.', 'Le plan d’ensemble', 'Toutes les pièces, montées. On y trouve les repères, la nomenclature, les ajustements et l’encombrement. Pas la cote de chaque pièce. Il sert à comprendre et à monter.')
  + fig(c, 'Le dessin de définition d’une bague en bronze, avec toutes ses cotes.', 'Le dessin de définition', 'Une seule pièce, complète : toutes ses cotes, ses tolérances, sa rugosité, sa matière. Il sert à fabriquer et à contrôler. Exemple : <a href="#dessin-vis">la vis du vérin</a>.');
});
}
