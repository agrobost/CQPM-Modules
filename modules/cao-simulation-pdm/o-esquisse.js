/* o-esquisse.js — l'esquisse à manipuler : un petit solveur de contraintes, comme celui d'un logiciel de CAO.
   Inconnues : 6 points (12 coordonnées) et 2 rayons. L'arc passe par ses deux bouts : 2 équations posées d'office. Restent 12 libertés, que les contraintes enlèvent une à une.
   À chaque changement : Gauss-Newton ramène les points sur les contraintes, puis le noyau de la matrice dit combien de libertés restent, et quels traits peuvent encore bouger. */
{
const { $, $$, fr, nb, regle, choix, bouton, bloc, toile, n1, Horloge, calme, doux } = B;
const PT = { A: 0, B: 2, C: 4, D: 6, O: 8, P: 10 }, RHO = 12, Q = 13, N = 14;
const DEPART = [-20, 3, 13, -3, 21, 26, -14, 36, 4, 31, 9, 38, 0, 4.6]; DEPART[RHO] = 17.6;
const d2 = (x, a, b) => Math.hypot(x[a] - x[b], x[a + 1] - x[b + 1]);
const FIXES = [x => d2(x, 4, 8) - x[RHO], x => d2(x, 6, 8) - x[RHO]];
const tang = (a, b) => x => { const ux = x[a] - x[b], uy = x[a + 1] - x[b + 1], l = Math.hypot(ux, uy) || 1; return ((x[a] - x[8]) * ux + (x[a + 1] - x[9]) * uy) / l; };
/* nom, équations, ce qu'elle fait */
const REGLES = {
  h: ['Base horizontale', [x => x[1] - x[3]], 'Les deux bouts de la base sont à la même hauteur.'],
  m: ['Origine au milieu', [x => (x[0] + x[2]) / 2, x => (x[1] + x[3]) / 2], 'Le milieu de la base est posé sur l\'origine. L\'esquisse ne flotte plus.'],
  v: ['Côtés verticaux', [x => x[2] - x[4], x => x[0] - x[6]], 'Chaque côté perd le droit de pencher.'],
  t: ['Arc tangent', [tang(4, 2), tang(6, 0)], 'L\'arc prolonge les deux côtés sans cassure. Le centre se place tout seul au milieu.'],
  c: ['Trou concentrique', [x => x[10] - x[8], x => x[11] - x[9]], 'Le centre du trou et celui de l\'arc sont le même point.'],
  d: ['Cote Ø 12', [x => (x[Q] - 6) * 2], 'Le trou reçoit l\'axe de 12 mm.'],
  r: ['Cote R 17', [x => x[RHO] - 17], 'Le rayon donne aussi la largeur : 34 mm.'],
  y: ['Cote 33', [x => x[9] - x[1] - 33], 'La hauteur de l\'axe. C\'est la cote qui compte pour le vérin.'],
  l: ['Largeur 40', [x => x[2] - x[0] - 40], 'Une cote de trop : le rayon 17 impose déjà une largeur de 34.']
};
const jac = (F, x) => F.map(f => { const o = new Array(N), y = x.slice(); for (let j = 0; j < N; j++) { y[j] = x[j] + 1e-5; const a = f(y); y[j] = x[j] - 1e-5; o[j] = (a - f(y)) / 2e-5; y[j] = x[j]; } return o; });
/* résout A z = b, symétrique, un peu amortie */
const sym = (A, b) => { const n = b.length, M = A.map((r, i) => [...r, b[i]]); for (let i = 0; i < n; i++) { let p = i; for (let k = i + 1; k < n; k++) if (Math.abs(M[k][i]) > Math.abs(M[p][i])) p = k; [M[i], M[p]] = [M[p], M[i]]; const d = M[i][i] || 1e-12; for (let k = i + 1; k < n; k++) { const f = M[k][i] / d; if (f) for (let j = i; j <= n; j++) M[k][j] -= f * M[i][j]; } } const z = new Array(n); for (let i = n - 1; i >= 0; i--) { let s = M[i][n]; for (let j = i + 1; j < n; j++) s -= M[i][j] * z[j]; z[i] = s / (M[i][i] || 1e-12); } return z; };
const resout = (F, x, W, tours = 25) => { x = x.slice(); for (let q = 0; q < tours; q++) { const r = F.map(f => f(x)); if (r.reduce((s, a) => s + a * a, 0) < 1e-14) break; const J = jac(F, x), A = J.map((a, i) => J.map((b, j) => a.reduce((s, v, k) => s + v * b[k] * (W ? W[k] : 1), 0) + (i === j ? 1e-6 : 0))), z = sym(A, r); let D = new Array(N).fill(0); J.forEach((a, i) => { for (let k = 0; k < N; k++) D[k] -= a[k] * (W ? W[k] : 1) * z[i]; }); const g = Math.max(...D.map(Math.abs)), s = g > 6 ? 6 / g : 1; for (let k = 0; k < N; k++) x[k] += s * D[k]; } return x; };
/* le noyau de la matrice : les mouvements encore permis */
const noyau = (F, x) => { const M = jac(F, x), piv = []; let r = 0; for (let c = 0; c < N && r < M.length; c++) { let p = r; for (let i = r + 1; i < M.length; i++) if (Math.abs(M[i][c]) > Math.abs(M[p][c])) p = i; if (Math.abs(M[p][c]) < 1e-5) continue; [M[r], M[p]] = [M[p], M[r]]; const d = M[r][c]; M[r] = M[r].map(v => v / d); for (let i = 0; i < M.length; i++) if (i !== r && Math.abs(M[i][c]) > 1e-12) { const f = M[i][c]; M[i] = M[i].map((v, j) => v - f * M[r][j]); } piv.push(c); r++; } const libres = Array.from({ length: N }, (_, i) => i).filter(i => !piv.includes(i)); return { rang: r, base: libres.map(l => { const v = new Array(N).fill(0); v[l] = 1; piv.forEach((c, i) => v[c] = -M[i][l]); return v; }) }; };

OUTILS.esquisse = r => {
  const vue = bloc(r, ''), pose = new Set(); let x = resout(FIXES, DEPART), et = null, cible = null, pris = null, secoue = null, dernier = '';
  const F = () => [...FIXES, ...[...pose].flatMap(k => REGLES[k][1])];
  const etat = () => { const f = F(), k = noyau(f, x), res = Math.sqrt(f.reduce((s, g) => s + g(x) ** 2, 0)), bouge = i => k.base.some(v => Math.abs(v[i]) > 1e-4), pt = i => bouge(i) || bouge(i + 1); et = { ddl: k.base.length, trop: f.length > k.rang, conflit: res > .02, base: k.base, AB: pt(0) || pt(2), BC: pt(2) || pt(4), DA: pt(0) || pt(6), arc: pt(8) || bouge(RHO), trou: pt(10) || bouge(Q), pt }; };
  let ech = 5, ox = 0, oy = 0;
  const E = (a, b) => [ox + a * ech, oy - b * ech];
  const T = toile(vue, W => {
    const H = Math.min(460, Math.max(330, W * .72)); ech = Math.min(W / 88, H / 66); ox = W * .5; oy = H - ech * 9; const e = et, faux = e.trop, cl = l => faux ? 'e-er' : l ? 'e-li' : 'e-fi';
    const p = i => E(x[i], x[i + 1]), s = q => q.map(n1).join(' '), [a, b, c, d, o, t] = [0, 2, 4, 6, 8, 10].map(p), R = x[RHO] * ech, q = x[Q] * ech;
    let g = `<path class="e-axe" d="M0 ${n1(oy)}H${W}M${n1(ox)} 0V${H}"/><circle class="e-or" cx="${n1(ox)}" cy="${n1(oy)}" r="4"/>`;
    const cr = (c[0] - o[0]) * (d[1] - o[1]) - (c[1] - o[1]) * (d[0] - o[0]), grand = cr > 0 ? 1 : 0;
    g += `<path class="${cl(e.AB)}" d="M${s(a)}L${s(b)}"/><path class="${cl(e.BC)}" d="M${s(b)}L${s(c)}"/><path class="${cl(e.DA)}" d="M${s(d)}L${s(a)}"/><path class="${cl(e.arc)}" d="M${s(c)}A${n1(R)} ${n1(R)} 0 ${grand} 0 ${s(d)}"/><circle class="${cl(e.trou)}" cx="${n1(t[0])}" cy="${n1(t[1])}" r="${n1(q)}"/>`;
    const sg = (k, X, Y, m) => pose.has(k) ? `<g class="e-sg" transform="translate(${n1(X)} ${n1(Y)})"><rect x="-10" y="-10" width="20" height="20" rx="3"/>${m}</g>` : '', L = (d) => `<path d="${d}"/>`;
    g += sg('h', (a[0] * .3 + b[0] * .7), (a[1] + b[1]) / 2 + 17, L('M-6 0H6')) + sg('m', ox + 17, oy + 17, L('M-6 3H6M0 -6L-4 3H4Z')) + sg('v', b[0] + 17, (b[1] + c[1]) / 2, L('M0 -6V6')) + sg('v', a[0] - 17, (a[1] + d[1]) / 2, L('M0 -6V6')) + sg('t', c[0] + 17, c[1], L('M-5 -6V6M-5 -1A6 6 0 0 0 6 2')) + sg('t', d[0] - 17, d[1], L('M5 -6V6M5 -1A6 6 0 0 1 -6 2')) + sg('c', t[0], t[1] - q - 15, '<circle r="6"/><circle r="2.5"/>');
    const cote = (d, X, Y, tx, an = 'middle') => `<path class="e-co" d="${d}"/><text class="e-ct" x="${n1(X)}" y="${n1(Y)}" text-anchor="${an}">${tx}</text>`;
    if (pose.has('d')) { const u = .5; g += cote(`M${n1(t[0] - q * u)} ${n1(t[1] + q * .866)}L${n1(t[0] + q * u)} ${n1(t[1] - q * .866)}L${n1(t[0] + R * .75 + 14)} ${n1(t[1] - R * 1.3)}h22`, t[0] + R * .75 + 18, t[1] - R * 1.3 - 6, 'Ø\u00a012', 'start'); }
    if (pose.has('r')) g += cote(`M${s(o)}L${n1(o[0] - R * .76)} ${n1(o[1] - R * .65)}L${n1(o[0] - R * 1.2)} ${n1(o[1] - R * 1.03)}h-22`, o[0] - R * 1.2 - 4, o[1] - R * 1.03 - 6, 'R\u00a017', 'end');
    if (pose.has('y')) { const X = Math.min(a[0], d[0]) - 46; g += cote(`M${s(o)}H${n1(X - 6)}M${s(a)}H${n1(X - 6)}M${n1(X)} ${n1(o[1])}V${n1(a[1])}`, X - 8, (o[1] + a[1]) / 2 + 5, '33', 'end'); }
    if (pose.has('l')) g += cote(`M${s(a)}V${n1(oy + 38)}M${s(b)}V${n1(oy + 38)}M${n1(a[0])} ${n1(oy + 33)}H${n1(b[0])}`, ox - 22, oy + 29, '40', 'end').replace(/e-c(o|t)/g, 'e-c$1 e-cf');
    [[a, 0], [b, 2], [c, 4], [d, 6], [o, 8], [t, 10]].forEach(([k, i]) => g += `<circle class="e-pt ${faux ? 'er' : e.pt(i) ? 'li' : 'fi'}" data-i="${i}" cx="${n1(k[0])}" cy="${n1(k[1])}" r="6"/>`);
    return [H, g]; }, 'Esquisse de l\'oreille : une base, deux côtés, un arc et un trou. On peut tirer les points encore libres.', 'esq');
  const inf = bloc(r, 'e-inf'), lib = bloc(inf, 'e-nb'), dit = bloc(inf, 'dit'), cm = bloc(r, 'e-cm');
  const B9 = {}, maj = t => { etat(); T.peint(); lib.innerHTML = `<b class="${et.trop ? 't-er' : et.ddl ? 't-li' : 't-fi'}">${et.trop ? '!' : et.ddl}</b><span>${et.trop ? 'une cote de trop' : et.ddl > 1 ? 'libertés restantes' : et.ddl ? 'liberté restante' : 'totalement contrainte'}</span>`;
    dit.className = 'dit' + (et.trop ? ' ko' : et.ddl ? '' : ' ok'); dit.innerHTML = fr(t || (et.trop ? 'Deux règles se contredisent. Le logiciel ne sait plus laquelle croire : enlève la largeur 40, ou le rayon 17.' : et.ddl ? 'Tire un point <b class="li">bleu</b> : il bouge, car rien ne le retient encore. Pose les règles une par une.' : 'Plus rien ne bouge. La forme ne dépend que de trois cotes : 12, 17 et 33. Change une cote, et tout suit sans se déformer.')); };
  const bascule = k => { pose.has(k) ? pose.delete(k) : pose.add(k); B9[k].setAttribute('aria-pressed', pose.has(k)); const av = et.ddl; x = resout(F(), x, null, 60); etat(); const g = av - et.ddl; maj(et.trop || !et.ddl ? '' : pose.has(k) ? `<b>${REGLES[k][0]}</b> : ${g ? `${g} liberté${g > 1 ? 's' : ''} en moins.` : 'aucune liberté en moins, elle répète une autre règle.'} ${REGLES[k][2]}` : ''); };
  const li = bloc(cm, 'choix', `<span class="ct">${fr('Pose les règles, dans l\'ordre que tu veux')}</span>`), cb = bloc(li, 'cb'); Object.entries(REGLES).forEach(([k, g]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = fr(g[0]); b.setAttribute('aria-pressed', 'false'); b.onclick = () => bascule(k); B9[k] = b; cb.append(b); });
  const ac = bloc(cm, 'ran'); bouton(ac, 'Secouer l\'esquisse', () => { secoue = { t: 0, x0: x.slice(), v: et.base.map(() => (Math.random() < .5 ? -1 : 1) * (.6 + Math.random() * .4)), base: et.base }; if (!et.ddl) dit.innerHTML = fr('Elle ne bouge pas. C\'est le but.'); Horloge.reveille(vue); });
  bouton(ac, 'Recommencer', () => { pose.clear(); Object.values(B9).forEach(b => b.setAttribute('aria-pressed', 'false')); x = resout(FIXES, DEPART); maj(); }, 'b2');
  Horloge.suis(vue, dt => { if (!secoue) return false; secoue.t += dt; const k = secoue.t / 2.2; if (k >= 1) { x = secoue.x0; secoue = null; T.peint(); return false; } if (secoue.base.length) { const a = Math.sin(k * Math.PI * 4) * 4.5 * Math.sin(k * Math.PI), y = secoue.x0.slice(); secoue.base.forEach((v, i) => { const m = Math.max(...v.map(Math.abs)) * Math.sqrt(secoue.base.length); for (let j = 0; j < N; j++) y[j] += a * secoue.v[i] * v[j] / m; }); x = resout(F(), y, null, 8); T.peint(); } return true; });
  const mm = e => { const s = $('svg', vue).getBoundingClientRect(), k = T.W / s.width; return [((e.clientX - s.left) * k - ox) / ech, (oy - (e.clientY - s.top) * k) / ech]; };
  vue.addEventListener('pointerdown', e => { if (secoue) return; const [a, b] = mm(e); let m = 5.5, i = null; [0, 2, 4, 6, 8, 10].forEach(j => { const d = Math.hypot(x[j] - a, x[j + 1] - b) - (j === 10 ? .6 : 0); if (d < m) { m = d; i = j; } }); if (i === null) return; e.preventDefault(); pris = i; vue.setPointerCapture(e.pointerId); });
  vue.addEventListener('pointermove', e => { if (pris === null) return; const [a, b] = mm(e), y = x.slice(), W = new Array(N).fill(1); y[pris] = Math.max(-40, Math.min(40, a)); y[pris + 1] = Math.max(-6, Math.min(54, b)); W[pris] = W[pris + 1] = .02; const z = resout(F(), y, W, 14); if (z.every(isFinite) && z[RHO] > 5 && Math.hypot(...F().map(f => f(z))) < .05) { x = z; T.peint(); } });
  const fin = () => pris = null; vue.addEventListener('pointerup', fin); vue.addEventListener('pointercancel', fin);
  maj();
};

/* ---------- les contraintes, une par une : k va de 0 (libre) à 1 (posée) ---------- */
const L = (x1, y1, x2, y2) => `<path d="M${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}"/>`, C = (x, y, r) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}"/>`, P = (x, y) => `<circle class="p" cx="${n1(x)}" cy="${n1(y)}" r="4"/>`, m = (a, b, k) => a + (b - a) * k, rot = (x, y, l, a) => { const c = Math.cos(a) * l / 2, s = Math.sin(a) * l / 2; return L(x - c, y - s, x + c, y + s); };
const CONTRAINTES = [
  ['Coïncidente', 'Deux points se confondent, ou un point tombe sur un trait.', k => L(18, 62, m(58, 66, k), m(20, 34, k)) + L(m(80, 66, k), m(50, 34, k), 112, 66) + P(m(58, 66, k), m(20, 34, k)) + P(m(80, 66, k), m(50, 34, k))],
  ['Horizontale', 'Le trait est parallèle à l\'axe x.', k => rot(65, 42, 88, m(-.35, 0, k)) + P(65 - 44 * Math.cos(m(-.35, 0, k)), 42 - 44 * Math.sin(m(-.35, 0, k))) + P(65 + 44 * Math.cos(m(-.35, 0, k)), 42 + 44 * Math.sin(m(-.35, 0, k)))],
  ['Verticale', 'Le trait est parallèle à l\'axe y.', k => rot(65, 42, 62, m(1.15, Math.PI / 2, k))],
  ['Parallèle', 'Deux traits gardent la même direction.', k => rot(65, 28, 84, -.2) + rot(65, 56, 84, m(.22, -.2, k))],
  ['Perpendiculaire', 'Deux traits se coupent à 90°.', k => rot(60, 60, 88, -.12) + `<g transform="rotate(${n1(m(28, 0, k))} 60 60)">${L(60, 60, 60 - 5.6, 60 - 46)}</g>`],
  ['Tangente', 'L\'arc et le trait se touchent sans cassure.', k => L(14, 64, 116, 64) + C(65, m(30, 42, k), 22)],
  ['Concentrique', 'Deux cercles partagent le même centre.', k => C(65, 42, 32) + C(m(80, 65, k), m(52, 42, k), 13) + P(65, 42) + P(m(80, 65, k), m(52, 42, k))],
  ['Égale', 'Même longueur, ou même rayon. Une seule cote suffit pour les deux.', k => C(36, 42, 20) + C(94, 42, m(11, 20, k))],
  ['Symétrique', 'Deux points se font face de chaque côté d\'un axe.', k => `<path class="ax" d="M65 6V78"/>` + L(28, 22, 28, 62) + L(m(88, 102, k), m(34, 22, k), m(88, 102, k), m(74, 62, k)) + P(28, 22) + P(m(88, 102, k), m(34, 22, k))],
  ['Point milieu', 'Le point se place au milieu du trait, et y reste.', k => L(16, 58, 114, 58) + L(m(34, 65, k), 58, m(34, 65, k), 16) + P(m(34, 65, k), 58)],
  ['Colinéaire', 'Deux traits sont sur la même droite.', k => L(12, 50, 52, 38) + `<g transform="translate(0 ${n1(m(22, 0, k))}) rotate(${n1(m(18, 0, k))} 96 24.800)">${L(74, 31.4, 118, 18.2)}</g>`],
  ['Fixe', 'Le point est cloué au plan. Pratique pour dépanner, mais il cache l\'intention : préfère une cote.', k => L(30, 20, 65, 48) + L(65, 48, 100, 24) + P(65, 48) + (k > .5 ? '<path class="cl" d="M57 58H73M59 64L63 58M65 64L69 58M71 64L74 59"/>' : '')],
  ['Cote', 'Une longueur, un angle ou un diamètre, avec sa valeur. C\'est ce que tu changeras plus tard.', k => L(24, 26, m(82, 106, k), 26) + (k > .02 ? `<path class="co" d="M24 32V60M${n1(m(82, 106, k))} 32V60M24 54H${n1(m(82, 106, k))}"/><text x="${n1(m(53, 65, k))}" y="48" text-anchor="middle">${Math.round(m(28, 40, k))}</text>` : '')]
];
OUTILS.contraintes = r => {
  const ul = document.createElement('ul'); ul.className = 'gale'; ul.innerHTML = CONTRAINTES.map(([n, t]) => `<li><svg viewBox="0 0 130 84" aria-hidden="true"></svg><div><h4>${fr(n)}</h4><p>${fr(t)}</p></div></li>`).join(''); r.append(ul);
  const S = $$('svg', ul), des = (i, k) => { S[i].setAttribute('class', k > .96 ? 'fi' : 'li'); S[i].innerHTML = CONTRAINTES[i][2](k); };
  if (calme.matches) S.forEach((_, i) => des(i, 1)); else Horloge.suis(ul, (dt, t) => { S.forEach((_, i) => { const q = (t * .42 + i * .13) % 1.6; des(i, q < .35 ? 0 : q < .65 ? doux((q - .35) / .3) : q < 1.45 ? 1 : 1 - doux((q - 1.45) / .15)); }); });
};

/* ---------- les esquisses qui font échouer une fonction ---------- */
const ko = [
  ['Contour ouvert', 'Il manque un petit bout. Le logiciel ne sait pas où est la matière.', 'M30 92V34H112V70M112 92H30', '<circle class="z" cx="112" cy="81" r="15"/>'],
  ['Trait en double', 'Deux traits l\'un sur l\'autre, souvent après un copier-coller. Le contour se referme deux fois.', 'M30 92V34H112V92H30M58 92H96', '<path class="z" d="M58 92H96"/>'],
  ['Contour qui se croise', 'Le trait passe deux fois au même endroit. L\'intérieur et l\'extérieur se mélangent.', 'M30 92L112 40V92L30 34Z', '<circle class="z" cx="67" cy="66" r="13"/>'],
  ['Trait qui dépasse', 'Un bout reste après l\'ajustement. Il se voit à peine, et il bloque tout.', 'M30 92V34H112V92H30M112 34H124', '<circle class="z" cx="118" cy="34" r="12"/>']
];
OUTILS.esquissesKO = r => bloc(r, 'gale4', ko.map(([n, t, d, z]) => `<figure><svg viewBox="0 0 142 118" aria-hidden="true"><path class="t" d="${d}"/>${z}</svg><figcaption><h4>${fr(n)}</h4><p>${fr(t)}</p></figcaption></figure>`).join(''));
}
