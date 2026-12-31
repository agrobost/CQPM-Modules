/* coupes.js : lire un plan, suite. Choisir sa coupe (complète, demi-coupe, locale, plans parallèles, plans sécants), puis les sections.
   Règles : ISO 128-3:2022. Clavette 4 × 4 et rainure de 2,5 mm pour un arbre Ø12 : ISO 773. Volumes : solide.js. */
{
const T = TRAIT, C = COTE, S = SOLIDE, P = PLAN, $ = C.$, n = T.n;
const txt = (x, y, s, c = 'ft') => T.txt(x, y, s, c, 'text-anchor="middle"');
const cer = (cx, cy, r, c = 'f-blanc') => `<circle class="k ${c}" cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}"/>`, croix = (cx, cy, r) => `<path class="cl" d="M${n(cx - r)} ${n(cy)}H${n(cx + r)}M${n(cx)} ${n(cy - r)}V${n(cy + r)}"/>`;
const L3 = 420, H3 = 270, W2 = 500, H2 = 262;
/* un cache sur un calcul lourd */
const memo = f => { let v; return () => v || (v = f()); };

/* ==================== 3. choisir sa coupe ==================== */
{
 const NEZ = [[-14, 21.5], [0, 21.5], [0, 19], [30, 19], [30, 17.4], [31.5, 17.4], [31.5, 21], [39.5, 21], [39.5, 18.5], [42, 18.5], [42, 25], [-14, 25]];
 const TY = {};

 /* complète : le nez */
 TY.complete = {
  d3: memo(() => { const cam = S.vise(L3, H3, [...S.rond([-14, 25], [42, 25]), ...S.boite(-20, 48, 0, 0, -30, 30)]); return S.rendre(cam, [{ ...S.tour(NEZ, { ton: 'alu', n: 72, dx: 5 }), m: 'alu' }], 0) + S.vitre(cam, -20, 48, -30, 30, 0); }),
  d2: memo(() => {
   const q = T.repere(3.3, 92, 132), cx = 384, k = 3.3, cy = 132;
   let s = T.rev(q, NEZ, 'm-alu') + `<path class="k" fill="none" d="${[[-14, 21.5], [0, 21.5], [30, 19], [31.5, 21], [39.5, 21], [42, 18.5]].map(([x, y]) => `M${q.X(x)} ${q.Y(y)}V${q.Y(-y)}`).join('')}"/>` + T.axe(q, -19, 47) + txt(+q.X(14), 34, 'A-A', 'co-t');
   s += [25, 21.5, 19].map(r => cer(cx, cy, r * k)).join('') + cer(cx, cy, 17.4 * k, 'f-trou') + croix(cx, cy, 29 * k) + P.trace([[cx, cy - 31 * k], [cx, cy + 31 * k]], [-1, 0], 'A', { L: 17 });
   return s;
  }),
  lab: 'Le nez du vérin coupé entièrement par un seul plan qui passe par son axe, et la vue de gauche avec la trace A-A.',
  t: ['Le nez du vérin', 'L’intérieur compte, et le dehors est simple. C’est la coupe la plus courante.', 'Un seul plan traverse toute la pièce, le plus souvent par son axe.', 'Couper par habitude. Une pièce pleine, un arbre par exemple, n’y gagne rien.']
 };

 /* demi-coupe : l'écrou en bronze Tr 20 × 4 */
 const EC = { ext: [[28, 12.5], [20, 12.5], [20, 18], [0, 18]], D1: 8, D4: 10.25 };
 TY.demi = {
  d3: memo(() => {
   const cam = S.vise(L3, H3, S.rond([0, 18], [20, 18], [28, 12.5]), { m: 10 }), th = d => S.dents(0, 28, EC.D1, EC.D4, 4, 0, { d }), b = S.tour([[0, 10.2], [28, 10.2], ...EC.ext], { ton: 'bronze', n: 84, dx: 4 }), fi = S.filet(0, 28, EC.D1, EC.D4, 4, { int: 1, ton: 'bronze', n: 44 });
   /* le corps, sans sa paroi intérieure lisse : le filet la remplace */
   const corps = { ...b, F: b.F.filter(f => !(f.p.every(p => Math.hypot(p[1], p[2]) < 10.3))) }, av = B => S.tranche(S.tranche(B, [0, 0, 1, 0]), [0, -1, 0, 0]), ar = B => S.tranche(B, [0, 1, 0, 0]);
   const h1 = [...th(.75), ...EC.ext].map(([x, y]) => [x, 0, y]), h2 = [...th(0), ...EC.ext].map(([x, y]) => [x, y, 0]);
   return S.rendre(cam, [ar(fi), ar(corps), { ...S.plat(h1, [0, 1, 0], 'bronze', [[1, 0, 0], [0, 0, 1]]), c: 1 }, { ...av(fi), c: 2 }, { ...av(corps), c: 2 }, { ...S.plat(h2, [0, 0, 1], 'bronze', [[1, 0, 0], [0, 1, 0]]), c: 3 }], null);
  }),
  d2: memo(() => {
   const k = 4.6, q = T.repere(k, 88, 132), cx = 372, cy = 132;
   let s = `<path class="k f-blanc" d="M${q.X(0)} ${q.Y(0)}V${q.Y(-18)}H${q.X(20)}V${q.Y(-12.5)}H${q.X(28)}V${q.Y(0)}Z" style="stroke:none"/><path class="k" fill="none" d="M${q.X(0)} ${q.Y(0)}V${q.Y(-18)}H${q.X(20)}V${q.Y(-12.5)}H${q.X(28)}V${q.Y(0)}M${q.X(20)} ${q.Y(-12.5)}V${q.Y(0)}"/>`;
   s += T.piece(q, [[0, 8], [28, 8], [28, 12.5], [20, 12.5], [20, 18], [0, 18]], 'm-bronze') + `<path class="k" fill="none" d="M${q.X(0)} ${q.Y(8)}V${q.Y(0)}M${q.X(28)} ${q.Y(8)}V${q.Y(0)}"/><path class="tn" d="M${q.X(0)} ${q.Y(10.25)}H${q.X(28)}"/>` + T.axe(q, -4, 32) + txt(+q.X(14), 26, 'A-A', 'co-t');
   s += cer(cx, cy, 18 * k) + cer(cx, cy, 8 * k, 'f-trou') + `<path class="tn" d="M${n(cx + 10.25 * k)} ${cy}A${n(10.25 * k)} ${n(10.25 * k)} 0 1 1 ${cx} ${n(cy - 10.25 * k)}"/>` + croix(cx, cy, 21 * k) + P.trace([[cx, cy - 23 * k], [cx, cy + 23 * k]], [-1, 0], 'A', { L: 17 });
   return s;
  }),
  lab: 'L’écrou en bronze : un quart est enlevé. Sur le dessin, la moitié du haut est coupée, la moitié du bas est vue de l’extérieur.',
  t: ['L’écrou en bronze', 'La pièce est symétrique, et son dehors compte autant que son dedans.', 'Une moitié en vue, une moitié coupée. L’axe, en trait mixte, les sépare. La trace reste celle d’un plan entier.', 'Tracer un trait fort au milieu : aucune arête n’existe là. Et dans la moitié vue, on ne met pas l’intérieur en traits interrompus.']
 };

 /* coupe locale : l'arbre du réducteur et sa clavette */
 TY.locale = {
  d3: memo(() => {
   const cam = S.vise(L3, H3, [...S.rond([-26, 6], [20, 6]), [0, 0, 19]], { m: 16 }), th = { ton: 'acier', axe: 'x', dx: 2 }, rd = S.rondin(0, 0, 6, 48), F = [];
   F.push({ ...S.prisme(rd, -26, -8, { ...th, dx: 9 }), c: 0 });
   const enc = w => { const a = Math.asin(w / 6) * 180 / Math.PI, c = [...S.arc(0, 0, 6, 90 + a, 450 - a, 46), [w, 3.5], [-w, 3.5]]; c.lisse = i => i > 0 && i < 46; return c; };
   const m = 8, X = [], W = []; for (let i = 0; i <= m; i++) { const t = i / m * Math.PI / 2; X.push(-6 - 2 * Math.cos(t)); W.push(Math.max(.02, 2 * Math.sin(t))); }
   for (let i = 0; i < m; i++) { const c = enc((W[i] + W[i + 1]) / 2); c.lisse = () => true; F.push({ ...S.prisme(c, X[i], X[i + 1], { ...th, bas: 0, haut: 0 }), c: 1 + i }); }
   { const c = enc(2); c.lisse = () => true; F.push({ ...S.prisme(c, -6, 6, { ...th, bas: 0, haut: 0, dx: 9 }), c: 1 + m }); }
   for (let i = m; i > 0; i--) { const c = enc((W[i] + W[i - 1]) / 2); c.lisse = () => true; F.push({ ...S.prisme(c, -X[i], -X[i - 1], { ...th, bas: 0, haut: 0 }), c: 2 + 2 * m - i }); }
   F.push({ ...S.prisme(rd, 8, 19, { ...th, dx: 9 }), c: 30 }); F.push({ ...S.tour([[19, 0], [20, 0], [20, 5], [19, 6]], { n: 48 }), c: 31 });
   const bord = (z, w = 2) => { const e = [...S.arc(6, 0, w, -90, 90, 12), ...S.arc(-6, 0, w, 90, 270, 12)]; return e.concat([e[0]]).map(([x, y]) => [x, y, typeof z === 'function' ? z(y) : z]); };
   F.push(S.traits([bord(y => Math.sqrt(36 - y * y))], 40));
   const cl = [...S.arc(6, 0, 2, -90, 90, 12), ...S.arc(-6, 0, 2, 90, 270, 12)]; cl.lisse = () => true;
   F.push(S.traits([[[-8, 0, 7], [-8, 0, 13]], [[8, 0, 7], [8, 0, 13]]], 40), { ...S.prisme(cl, 13, 17, { ton: 'fonce', dx: 9 }), c: 41 });
   return S.rendre(cam, F, null);
  }),
  d2: memo(() => { const q = T.repere(8.4, 262, 138); return P.clavette(q, 0) + `<path class="tn co" d="M${n(+q.X(-9.7))} ${n(+q.Y(1.9))}L${n(+q.X(-14))} ${n(+q.Y(-9))}"/><circle class="pt co" cx="${n(+q.X(-9.7))}" cy="${n(+q.Y(1.9))}" r="2.6"/>` + txt(+q.X(-14), +q.Y(-9) + 18, 'trait fin, à main levée') + T.coteH(+q.X(-8), +q.X(8), +q.Y(9), '16', +q.Y(6), +q.Y(6)) + T.coteV(+q.X(22), +q.Y(3.5), +q.Y(-6), '9,5', +q.X(8), +q.X(17)); }),
  lab: 'Un arbre plein avec sa rainure et sa clavette. Sur le dessin, une petite zone est ouverte autour de la clavette.',
  t: ['L’arbre du réducteur', 'La pièce est pleine, mais un détail se cache dedans : une rainure, un trou, un taraudage.', 'On ouvre juste la zone utile, bordée par un trait fin à main levée. Pas de trace, pas de lettre.', 'Faire passer ce trait exactement sur une arête de la pièce. On ne sait plus lequel des deux on regarde.']
 };

 /* plans parallèles : une platine de 90 × 56 × 12 */
 const PL = { x: 45, y: 28, z: 12, a: [-24, 12, 8], b: [22, -12, 4.5, 7.5, 6] };
 TY.paralleles = {
  d3: memo(() => {
   const cam = S.vise(L3, H3, S.boite(-51, 51, -28, 14, -6, 20), { e: 32 }), ct = r => { const c = [[-45, -28], [45, -28], [45, -12], ...S.arc(22, -12, r, 0, -180, 20), [0, -12], [0, 12], ...S.arc(-24, 12, 8, 0, -180, 20), [-45, 12]]; c.lisse = i => (i > 3 && i < 23) || (i > 26 && i < 46); return c; };
   const surPlan = (p, q) => (Math.abs(p[1] + 12) < 1e-6 && Math.abs(q[1] + 12) < 1e-6 && p[0] >= 0 && q[0] >= 0) || (Math.abs(p[1] - 12) < 1e-6 && Math.abs(q[1] - 12) < 1e-6);
   const o = { ton: 'acier', m: 'acier', coupe: surPlan, dx: 9 }, v = (x1, y1, x2, y2) => `<path class="vitre" d="M${[[x1, y1, -6], [x2, y2, -6], [x2, y2, 20], [x1, y1, 20]].map(p => cam.P(...p).map(n).join(' ')).join('L')}Z"/>`;
   return S.rendre(cam, [{ ...S.prisme(ct(4.5), 0, 6, { ...o, haut: 0 }), c: 0 }, { ...S.prisme(ct(7.5), 6, 12, { ...o, bas: 0 }), c: 1 }, S.traits([S.arc(22, -12, 7.5, 0, -180, 20).map(p => [...p, 6]), S.arc(22, -12, 4.5, 0, -180, 20).map(p => [...p, 6])], .8)], null) + v(0, -12, 51, -12) + v(0, 12, 0, -12) + v(-51, 12, 0, 12);
  }),
  d2: memo(() => {
   const k = 2.6, X = x => n(250 + k * x), Yf = z => n(76 - k * z), Y = y => n(174 + k * y), m = (a, b, c) => `<path class="hz" fill="url(#hc-a)" d="M${X(a)} ${Yf(0)}V${Yf(12)}H${X(b)}V${Yf(0)}Z"/>`;
   let s = `<path class="k m-acier" d="M${X(-45)} ${Yf(0)}V${Yf(12)}H${X(-32)}V${Yf(0)}Z"/><path class="k m-acier" d="M${X(-16)} ${Yf(0)}V${Yf(12)}H${X(14.5)}V${Yf(6)}H${X(17.5)}V${Yf(0)}Z"/><path class="k m-acier" d="M${X(45)} ${Yf(0)}V${Yf(12)}H${X(29.5)}V${Yf(6)}H${X(26.5)}V${Yf(0)}Z"/><path class="k" fill="none" d="M${X(-32)} ${Yf(0)}H${X(-16)}M${X(-32)} ${Yf(12)}H${X(-16)}M${X(17.5)} ${Yf(0)}H${X(26.5)}M${X(14.5)} ${Yf(12)}H${X(29.5)}M${X(17.5)} ${Yf(6)}H${X(26.5)}"/><path class="cl" d="M${X(-24)} ${Yf(16)}V${Yf(-4)}M${X(22)} ${Yf(16)}V${Yf(-4)}"/>` + txt(X(0), 32, 'A-A', 'co-t');
   s += `<rect class="k f-blanc" x="${X(-45)}" y="${Y(-28)}" width="${n(90 * k)}" height="${n(56 * k)}"/>` + cer(X(-24), Y(12), 8 * k, 'f-trou') + cer(X(22), Y(-12), 7.5 * k) + cer(X(22), Y(-12), 4.5 * k, 'f-trou') + croix(+X(-24), +Y(12), 11 * k) + croix(+X(22), +Y(-12), 11 * k);
   return s + P.trace([[+X(-51), +Y(12)], [+X(0), +Y(12)], [+X(0), +Y(-12)], [+X(51), +Y(-12)]], [0, -1], 'A', { L: 17 });
  }),
  lab: 'Une platine coupée par deux plans parallèles reliés par une marche. Sur la vue de dessus, la trace A-A fait une marche entre les deux trous.',
  t: ['La platine', 'Les détails à montrer sont sur des plans parallèles, mais pas alignés.', 'Le plan fait une marche. La trace est épaisse aux bouts et à chaque changement de direction.', 'Dessiner la marche. Elle n’existe pas sur la pièce, donc aucun trait fort n’apparaît sur la coupe à cet endroit.']
 };

 /* plans sécants : un flasque à trois trous */
 const FL = { R: 32, r: 7.5, m: 14, p: 23, t: 3.3, l: 5.5 };
 TY.secants = {
  d3: memo(() => {
   const cam = S.vise(L3, H3, [...S.rond([0, 32], [10, 32], [22, 14]), [0, 0, 38], [22, 0, 38]], { a: -58, e: 18, m: 10 }), pol = (r, g) => [r * Math.cos(g * Math.PI / 180), r * Math.sin(g * Math.PI / 180)];
   const demi = (g, r, s) => { const [cy, cz] = pol(FL.p, g); return S.arc(cy, cz, r, g + 180, g + 180 + s * 180, 16); };
   const ct = r => { const c = [pol(7.5, 90), ...demi(90, r, -1), pol(32, 90), ...S.arc(0, 0, 32, 90, 330, 60).slice(1, -1), pol(32, 330), ...demi(330, r, -1).reverse().map(p => p), pol(7.5, 330), ...S.arc(0, 0, 7.5, 330, 90, 30).slice(1, -1)], N1 = 17; c.lisse = i => { const [y, z] = c[i], d = Math.hypot(y, z), h = [90, 330].some(g => { const [a, b] = pol(FL.p, g); return Math.abs(Math.hypot(y - a, z - b) - r) < 1e-6 && Math.abs(Math.abs(y * Math.cos(g * Math.PI / 180) + z * Math.sin(g * Math.PI / 180) - FL.p) - r) > 1e-6; }); const bout = [90, 330].some(g => { const a = pol(d, g); return Math.hypot(a[0] - y, a[1] - z) < 1e-6; }); return h || !bout; }; return c; };
   const hub = [...S.arc(0, 0, 14, 90, 330, 48), ...S.arc(0, 0, 7.5, 330, 90, 30)]; hub.lisse = i => ![0, 48, 49, 79].includes(i);
   const ray = g => p => { const d = Math.hypot(...p), a = pol(d, g); return Math.hypot(a[0] - p[0], a[1] - p[1]) < 1e-6; }, cp = (p, q) => [90, 330].some(g => ray(g)(p) && ray(g)(q));
   const [ty, tz] = pol(FL.p, 210), o = { ton: 'alu', m: 'alu', axe: 'x', coupe: cp, dx: 6 };
   const rond = (r, x) => { const c = S.arc(ty, tz, r, 0, 360, 32); return c.map(([y, z]) => [x, y, z]); };
   const B = [{ ...S.prisme(ct(3.3), 0, 5, { ...o, haut: 0, trous: [S.rondin(ty, tz, 3.3)] }), c: 0 }, { ...S.prisme(ct(5.5), 5, 10, { ...o, bas: 0, trous: [S.rondin(ty, tz, 5.5)] }), c: 1 }, S.traits([rond(5.5, 10)], 1.2), { ...S.prisme(hub, 10, 22, o), c: 2 }];
   const v = g => { const [a, b] = pol(37, g); return `<path class="vitre" d="M${[[-6, 0, 0], [28, 0, 0], [28, a, b], [-6, a, b]].map(p => cam.P(...p).map(n).join(' ')).join('L')}Z"/>`; };
   return S.rendre(cam, B, null) + v(90) + v(330);
  }),
  d2: memo(() => {
   const k = 2.9, cx = 118, cy = 128, X = y => n(cx - k * y), Y = z => n(cy - k * z), pol = (r, g) => [r * Math.cos(g * Math.PI / 180), r * Math.sin(g * Math.PI / 180)], q = T.repere(k, 356, 128);
   let s = cer(cx, cy, 32 * k) + cer(cx, cy, 14 * k) + cer(cx, cy, 7.5 * k, 'f-trou') + `<circle class="cl" fill="none" cx="${cx}" cy="${cy}" r="${n(23 * k)}"/>` + [90, 210, 330].map(g => { const [a, b] = pol(23, g); return cer(+X(a), +Y(b), 5.5 * k) + cer(+X(a), +Y(b), 3.3 * k, 'f-trou'); }).join('') + croix(cx, cy, 36 * k);
   const [a, b] = pol(41, 330), f = [Math.sin(Math.PI / 6), -Math.cos(Math.PI / 6)];
   s += P.trace([[cx, +Y(41)], [cx, cy], [+X(a), +Y(b)]], [[1, 0], f], 'A', { L: 17 });
   const h = m => `M${q.X(0)} ${q.Y(m * 7.5)}H${q.X(22)}V${q.Y(m * 14)}H${q.X(10)}V${q.Y(m * 17.5)}H${q.X(5)}V${q.Y(m * 19.7)}H${q.X(0)}ZM${q.X(0)} ${q.Y(m * 32)}H${q.X(10)}V${q.Y(m * 28.5)}H${q.X(5)}V${q.Y(m * 26.3)}H${q.X(0)}Z`;
   s += `<path class="k m-alu" d="${h(1)}${h(-1)}"/><path class="k" fill="none" d="M${q.X(0)} ${q.Y(32)}V${q.Y(-32)}M${q.X(10)} ${q.Y(32)}V${q.Y(14)}M${q.X(10)} ${q.Y(-14)}V${q.Y(-32)}M${q.X(5)} ${q.Y(26.3)}V${q.Y(19.7)}M${q.X(5)} ${q.Y(-26.3)}V${q.Y(-19.7)}M${q.X(22)} ${q.Y(7.5)}V${q.Y(-7.5)}"/>` + T.axe(q, -5, 27) + T.axe(q, -4, 14, 23) + T.axe(q, -4, 14, -23) + txt(+q.X(11), 22, 'A-A', 'co-t');
   return s;
  }),
  lab: 'Un flasque à trois trous coupé par deux demi-plans qui se croisent sur l’axe. À droite, la coupe A-A est redressée : les deux trous coupés s’y lisent en face.',
  t: ['Le flasque du moteur', 'Les détails sont répartis autour d’un axe, sur des plans qui se croisent.', 'On fait tourner par la pensée le plan incliné jusqu’à le mettre droit, puis on dessine la coupe.', 'Garder le trou du bas à sa hauteur projetée. Sur la coupe, il est à sa vraie distance de l’axe.']
 };
 P.vu('d-typ3', () => C.choix('b-typ', k => {
  const t = TY[k]; C.met('d-typ3', T.svg(L3, H3, t.d3(), t.lab)); C.met('d-typ2', T.svg(W2, H2, t.d2(), 'Le dessin de ' + t.t[0].toLowerCase()));
  C.met('t-typ', `<div><b>Quand ?</b><p>${t.t[1]}</p></div><div><b>Comment ?</b><p>${t.t[2]}</p></div><div><b>Le piège</b><p>${t.t[3]}</p></div>`);
 }, 'complete'));

 /* ---------- demi-vue et détail agrandi ---------- */
 P.vu('d-demivue', e => {
  const k = 3.5, cx = 170, cy = 172, pol = (r, g) => [cx + r * k * Math.cos(g * Math.PI / 180), cy - r * k * Math.sin(g * Math.PI / 180)], de = (r, c) => `<path class="k ${c}" d="M${n(cx - r * k)} ${cy}A${n(r * k)} ${n(r * k)} 0 0 1 ${n(cx + r * k)} ${cy}" />`;
  const [a, b] = pol(23, 90), db = x => `<path class="tn" style="stroke-width:1.3" d="M${x - 2.5} ${cy - 8}V${cy + 8}M${x + 2.5} ${cy - 8}V${cy + 8}"/>`;
  let s = de(32, 'f-blanc') + `<path class="cl" d="M${n(cx - 23 * k)} ${cy}A${n(23 * k)} ${n(23 * k)} 0 0 1 ${n(cx + 23 * k)} ${cy}"/>` + de(14, 'f-blanc') + de(7.5, 'f-trou') + [30, 90, 150].map(g => { const [x, y] = pol(23, g); return cer(x, y, 5.5 * k) + cer(x, y, 3.3 * k, 'f-trou'); }).join('') + `<path class="cl" d="M${n(cx - 40 * k)} ${cy}H${n(cx + 40 * k)}M${cx} ${n(cy - 36 * k)}V${n(cy + 4 * k)}"/>` + db(n(cx - 37 * k)) + db(n(cx + 37 * k));
  e.innerHTML = T.svg(340, 226, s, 'La moitié d’un flasque rond, arrêtée à son axe. Deux petits traits parallèles, à chaque bout de l’axe, disent que l’autre moitié est identique.');
 });
 P.vu('d-detail', e => {
  const q = T.repere(3.1, 142, 128), K = 15.5, g = T.repere(K, 238 + 25.5 * K, 128 + 7.4 * K), cx = +g.X(-25.5), cy = +g.Y(7.4), R = 62;
  const vis = T.arbre(q, [[-42, 5], [-41, 6], [-30, 6], [-30, 6.5], [-29, 7.5], [-26.1, 7.5], [-26.1, 6.6], [-25, 6.6], [-25, 7.5], [-6, 7.5]].map(([x, y]) => [x, y]));
  let s = vis.replace('Z"', 'Z"') + T.axe(q, -46, -2) + `<circle class="tn" fill="none" cx="${q.X(-25.5)}" cy="${q.Y(7)}" r="11"/>` + txt(+q.X(-25.5) + 18, +q.Y(7) - 9, 'B', 'co-t');
  s += `<clipPath id="cp-det"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><g clip-path="url(#cp-det)"><path class="k m-plein" d="M${g.X(-32)} ${g.Y(7.5)}H${g.X(-26.1)}V${g.Y(6.6)}H${g.X(-25)}V${g.Y(7.5)}H${g.X(-20)}V${g.Y(0)}H${g.X(-32)}Z"/></g><circle class="tn" fill="none" cx="${cx}" cy="${cy}" r="${R}"/>`;
  s += T.coteH(+g.X(-26.1), +g.X(-25), +g.Y(9.2), '1,1', +g.Y(7.5), +g.Y(7.5), { min: 20 }) + txt(cx, 34, 'B (5:1)', 'co-t');
  e.innerHTML = T.svg(340, 226, s, 'La vis, avec un cercle fin repéré B autour de la gorge du circlip. À droite, la même zone agrandie cinq fois, titrée B, échelle 5:1.');
 });
}

/* ==================== 4. les sections ==================== */
{
 const D = { a: 7.7, h: 16.7, w: 14.5, t: 6.05, r: 12 };
 const larg = c => c > 0 ? Math.sqrt(Math.max(0, D.w ** 2 - c * c)) : c > -29 ? D.w : 10 + (c + 34) * .9, trou = c => Math.abs(c) < D.t ? Math.sqrt(D.t ** 2 - c * c) : 0;
 const CAM = S.vise(L3, 262, S.boite(-45, 14.5, -17.5, 17.5, -19.5, 19.5), { a: -52, e: 24, m: 4 });
 const corps = memo(() => {
  const br = [[-19, -14.5], ...S.arc(0, 0, 14.5, -90, 90, 28), [-19, 14.5]]; br.lisse = () => true;
  const bl = [[-34, -10], [-29, -14.5], [-19, -14.5], [-19, 14.5], [-29, 14.5], [-34, 10]]; bl.lisse = i => i === 2 || i === 3;
  const t = [S.rondin(0, 0, D.t, 40)], o = { dx: 5 }, B = S.prisme(bl, -16.7, 16.7, o);
  /* le raccord x = -19 n'a d'arête que dans l'ouverture */
  B.F.forEach(f => { f.l = f.l.filter(q => !q.every(p => Math.abs(p[0] + 19) < 1e-6)); });
  const bas = S.prisme(br, -16.7, -7.7, { ...o, trous: t }), hau = S.prisme(br, 7.7, 16.7, { ...o, trous: t });
  [bas, hau].forEach(b => b.F.forEach(f => { f.l = f.l.filter(q => !q.every(p => Math.abs(p[0] + 19) < 1e-6)); if (f.c === undefined && Math.abs(f.n[0] + 1) < 1e-6) f.p = []; }));
  [bas, hau].forEach(b => { b.F = b.F.filter(f => f.p.length); });
  const rond = z => { const q = S.arc(0, 0, D.t, 0, 360, 40); return q.map(p => [...p, z]); };
  return [{ ...S.tour([[-46, 0], [-34, 0], [-34, 12], [-45, 12], [-46, 11]], { n: 64, dx: 6 }), c: 0 }, { ...B, c: 1 }, S.traits([[[-19, -14.5, -7.7], [-19, -14.5, 7.7]], [[-19, 14.5, -7.7], [-19, 14.5, 7.7]], [[-19, -14.5, 7.7], [-19, 14.5, 7.7]], [[-19, -14.5, -7.7], [-19, 14.5, -7.7]]], 1.2), { ...bas, c: 2 }, { ...hau, c: 3 }];
 });
 const pol = c => { /* les surfaces touchées, en [y, z] */
  if (c <= -34) return [S.arc(0, 0, 12, 0, 360, 48).slice(0, 48)];
  const w = larg(c), h = trou(c), re = (a, b, z1, z2) => [[a, z1], [b, z1], [b, z2], [a, z2]];
  if (c <= -19) return [re(-w, w, -16.7, 16.7)];
  return [[-16.7, -7.7], [7.7, 16.7]].flatMap(([z1, z2]) => h ? [re(-w, -h, z1, z2), re(h, w, z1, z2)] : [re(-w, w, z1, z2)]);
 };
 let mode = 'section'; const sl = $('g-sec');
 const des = () => {
  const c = +sl.value, tout = c >= 14.5, q = pol(c), k = 3.9, r = T.repere(3.9, 196, 126), cx = 408, cy = 126;
  const faces = tout ? [] : q.map(p => ({ ...S.plat(p.map(([y, z]) => [c, y, z]), [1, 0, 0], 'acier', [[0, 1, 0], [0, 0, 1]]), c: 9 }));
  const vit = `<path class="vitre" d="M${[[-17.5, -19.5], [17.5, -19.5], [17.5, 19.5], [-17.5, 19.5]].map(([y, z]) => CAM.P(c, y, z).map(n).join(' ')).join('L')}Z"/>`;
  C.met('d-sec3', T.svg(L3, 262, S.rendre(CAM, [...corps(), ...faces], null, { clip: [1, 0, 0, c] }) + vit, 'La chape en volume, traversée par un plan perpendiculaire à son axe. On garde la partie située derrière le plan.'));
  /* la vue de face de la chape, avec la trace du plan */
  let s = `<path class="k f-blanc" d="${T.chem(r, [[-46, 11], [-45, 12], [-34, 12], [-34, 16.7], [14.5, 16.7], [14.5, 7.7], [-19, 7.7], [-19, -7.7], [14.5, -7.7], [14.5, -16.7], [-34, -16.7], [-34, -12], [-45, -12], [-46, -11]])}"/><path class="k" fill="none" d="M${r.X(-34)} ${r.Y(12)}V${r.Y(-12)}M${r.X(-45)} ${r.Y(12)}V${r.Y(-12)}M${r.X(-29)} ${r.Y(16.7)}V${r.Y(-16.7)}"/>`;
  s += `<path class="cache" d="M${[-1, 1].map(v => `${r.X(v * D.t)} ${r.Y(16.7)}V${r.Y(7.7)}M${r.X(v * D.t)} ${r.Y(-7.7)}V${r.Y(-16.7)}`).join('M')}"/>` + T.axe(r, -50, 19) + `<path class="cl" d="M${r.X(0)} ${r.Y(20)}V${r.Y(-20)}"/>`;
  s += P.trace([[+r.X(c), +r.Y(25)], [+r.X(c), +r.Y(-25)]], [-1, 0], 'A', { L: 17 });
  const Y = y => n(cx + k * y), Z = z => n(cy - k * z);
  if (!tout) {
   if (mode === 'coupe') { if (c > -19) s += `<rect class="k f-blanc" x="${Y(-14.5)}" y="${Z(16.7)}" width="${n(29 * k)}" height="${n(33.4 * k)}"/><path class="k" fill="none" d="M${Y(-14.5)} ${Z(7.7)}H${Y(14.5)}M${Y(-14.5)} ${Z(-7.7)}H${Y(14.5)}"/>`; }
   s += q.map(p => `<path class="k m-acier" d="M${p.map(([y, z]) => `${Y(y)} ${Z(z)}`).join('L')}Z"/>`).join('');
   if (mode === 'coupe' && trou(c)) s += `<path class="k" fill="none" d="M${Y(-trou(c))} ${Z(16.7)}H${Y(trou(c))}M${Y(-trou(c))} ${Z(-16.7)}H${Y(trou(c))}"/>`;
   s += `<path class="cl" d="M${Y(-18)} ${cy}H${Y(18)}M${cx} ${Z(20.5)}V${Z(-20.5)}"/>` + txt(cx, +Z(20.5) - 10, 'A-A', 'co-t') + txt(cx, 236, mode === 'coupe' ? 'coupe' : 'section');
  }
  C.met('d-sec2', T.svg(W2, 250, s, 'À gauche, la chape et la trace A-A. À droite, ce que donne le plan : ' + mode + '.'));
  $('o-sec').textContent = tout ? 'devant la chape' : c > -19 ? (trou(c) ? 'dans l’œil' : 'dans les branches') : c > -34 ? 'dans le fond' : 'dans la queue';
  C.met('t-sec', tout ? 'Fais entrer le plan dans la chape, puis compare section et coupe.' : c > -19 ? (mode === 'section' ? (trou(c) ? '<b>Quatre morceaux qui flottent.</b> La section ne garde que la matière touchée, et le trou la sépare en morceaux. Ici, mieux vaut une coupe : elle relie tout.' : '<b>Deux rectangles, rien d’autre.</b> Les deux branches, à leur vraie épaisseur. Le fond de la chape est derrière le plan : la section l’ignore.') : '<b>La coupe ajoute le fond.</b> Les mêmes surfaces hachurées, plus tout ce qu’on voit derrière : le fond de la chape, entre les deux branches.')
   : c > -34 ? '<b>Un bloc plein.</b> Le plan traverse le fond de la chape. Rien ne dépasse derrière : la section et la coupe se ressemblent.' : '<b>Un disque.</b> Voilà l’intérêt d’une section : elle dit d’un coup que la queue est ronde, sans vue de côté.');
 };
 sl.addEventListener('input', des);
 P.vu('d-sec3', () => C.choix('b-sec', k => { mode = k; des(); }, 'section'));

 /* ---------- quatre façons de la poser ---------- */
 P.vu('d-secpos', e => {
  const W = 336, H = 178, fig = (s, l, t, p) => `<figure><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${l}">${s}</svg><figcaption><b>${t}</b>${p}</figcaption></figure>`;
  /* l'arbre Ø12 et sa rainure, vus de côté ; la section en bout */
  const arbre = q => `<path class="k f-blanc" d="M${q.X(-15)} ${q.Y(6)}H${q.X(12)}L${q.X(13)} ${q.Y(5)}V${q.Y(-5)}L${q.X(12)} ${q.Y(-6)}H${q.X(-15)}${T.casse(q, -15, -6, 6)}Z"/><path class="k" fill="none" d="M${q.X(12)} ${q.Y(6)}V${q.Y(-6)}"/><path class="cache" d="M${q.X(-8)} ${q.Y(6)}V${q.Y(3.5)}H${q.X(8)}V${q.Y(6)}"/>` + T.axe(q, -18, 16);
  const bout = (cx, cy, k) => { const y = Math.sqrt(32) * k; return `<path class="k m-acier" d="M${n(cx - 2 * k)} ${n(cy - y)}A${n(6 * k)} ${n(6 * k)} 0 1 0 ${n(cx + 2 * k)} ${n(cy - y)}V${n(cy - 3.5 * k)}H${n(cx - 2 * k)}Z"/>` + croix(cx, cy, 7.6 * k); };
  const q1 = T.repere(5, 98, 96), q2 = T.repere(4.2, 132, 54), k1 = 5.6, x1 = 262, y1 = 104;
  const a = arbre(q1) + P.trace([[+q1.X(1), +q1.Y(9.6)], [+q1.X(1), +q1.Y(-9.6)]], [-1, 0], 'A', { L: 17 }) + bout(x1, y1, k1) + T.txt(x1, 22, 'A-A', 'co-t', 'text-anchor="middle"') + T.coteH(x1 - 2 * k1, x1 + 2 * k1, y1 - 8.6 * k1, '4 N9', y1 - 5.6 * k1, y1 - 5.6 * k1, { min: 30, x: x1 + 30, an: 'start' }) + T.coteV(x1 + 10.6 * k1, y1 - 3.5 * k1, y1 + 6 * k1, '9,5', x1 + 2 * k1, x1 + 1);
  const b = arbre(q2) + `<path class="cl" d="M${q2.X(1)} ${q2.Y(9)}V${n(130 + 7.6 * 4.6)}"/>` + bout(+q2.X(1), 130, 4.6) + T.txt(+q2.X(1) + 46, 134, 'ni flèche, ni lettre', 'ft');
  /* un tube carré 40 × 40 × 3, section rabattue */
  const c = `<path class="k f-blanc" d="M20 48C24 60 15 70 20 88S24 118 20 128H316C320 118 312 108 316 88S320 60 316 48Z"/><path class="cache" d="M20 54H316M19 122H315"/><path class="cl" d="M10 88H326"/><path fill="url(#hc-a)" fill-rule="evenodd" d="M128 48H208V128H128ZM134 54H202V122H134Z"/><path class="tn" style="stroke-width:1.1" d="M128 48H208V128H128ZM134 54H202V122H134Z"/><path class="cl" d="M168 40V136"/>`;
  /* sections minces : deux tôles et un joint */
  const d = `<path d="M40 60H120V126H296V133H113V67H40Z" fill="var(--draw)"/><path d="M127 60H296V118H289V67H134V118H127Z" fill="var(--draw)"/>` + T.txt(212, 168, 'un jour blanc entre les deux', 'ft', 'text-anchor="middle"');
  e.innerHTML = fig(a, 'Un arbre et, à côté, sa section A-A, avec la largeur 4 N9 et la cote 9,5 de la rainure.', 'Sortie, avec son nom', 'La section est à côté de la vue. C’est la façon normale de coter une rainure de clavette : largeur 4 N9, et 9,5 au dos.')
   + fig(b, 'Un arbre et, juste en dessous, sur la même ligne d’axe, sa section.', 'Sortie, dans le prolongement', 'Elle est posée sur le prolongement du plan. On voit tout de suite d’où elle vient, donc les lettres deviennent inutiles.')
   + fig(c, 'Un tube carré vu de côté, avec sa section dessinée en trait fin directement sur la vue.', 'Rabattue sur la vue', 'Elle est dessinée sur place, avec un contour en trait fin. Parfait pour un profilé, comme ce tube carré de 40 mm du vantail.')
   + fig(d, 'Deux tôles minces dont la section est entièrement noire, séparées par un espace blanc.', 'Noircie, quand c’est mince', 'Une tôle ou un joint sont trop fins pour des hachures. On les remplit en noir, avec un jour blanc d’au moins 0,7 mm entre deux pièces.');
 });
}
}
