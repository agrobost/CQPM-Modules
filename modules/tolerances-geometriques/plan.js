/* plan.js : lire un plan. La coupe, ce qu'on ne coupe pas, les différentes coupes, les sections.
   Règles : ISO 128-3:2022 (vues, coupes et sections). Les volumes viennent de solide.js, le trait de trait.js et verin.js.
   Le vert (--cou) désigne le plan de coupe, et rien d'autre. */
{
const T = TRAIT, C = COTE, V = VERIN, S = SOLIDE, $ = C.$, n = T.n;
const P = window.PLAN = {};
/* les profils [x, rayon] du palier, les mêmes que dans verin.js */
P.carter = [[-41, 17.5], [-14, 17.5], [-14, 14.1], [-13.3, 14.1], [-13.3, 10], [-9, 10], [-9, 14], [14, 14], [14, 25], [-41, 25]];
P.vis = [[-49, 0], [-49, 5], [-48, 6], [-30, 6], [-30, 6.5], [-29, 7.5], [-26.1, 7.5], [-26.1, 6.6], [-25, 6.6], [-25, 7.5], [-2, 7.5], [-1.4, 7.25], [0, 7.25], [0, 13], [6, 13], [6, 7.5], [12, 7.5], [12, 0]];
/* calcule un dessin lourd seulement quand on le voit */
P.vu = (id, f) => { const e = $(id); if (!e) return; new IntersectionObserver((q, o) => { if (q.some(i => i.isIntersecting)) { o.disconnect(); f(e); } }, { rootMargin: '300px' }).observe(e); };
const texte = (id, h) => C.met(id, h);
/* un arbre plein Ø12, sa clavette 4 × 4 × 16 et la rainure de 2,5 (ISO 773) ; moy = avec le moyeu coupé */
P.clavette = (r, moy) => {
 const X = r.X, Y = r.Y, bord = `M${X(-11)} ${Y(6)}C${X(-12.5)} ${Y(3)} ${X(-9.5)} ${Y(1.5)} ${X(-5)} ${Y(1.6)}S${X(4)} ${Y(.6)} ${X(8)} ${Y(1.7)}S${X(12.6)} ${Y(3.4)} ${X(11)} ${Y(6)}`;
 let s = '';
 if (moy) s += T.piece(r, [[-10, 7.8], [10, 7.8], [10, 13], [-10, 13]], 'm-acier2') + T.piece(r, [[-10, -6], [10, -6], [10, -11], [-10, -11]], 'm-acier2') + `<path class="k" fill="none" d="M${X(-10)} ${Y(7.8)}V${Y(6)}M${X(10)} ${Y(7.8)}V${Y(6)}"/>`;
 s += `<path class="k m-plein" d="M${X(-24)} ${Y(6)}H${X(moy ? 24 : 17)}${moy ? `V${Y(-6)}H${X(-24)}` : `L${X(18)} ${Y(5)}V${Y(-5)}L${X(17)} ${Y(-6)}H${X(-24)}`}${T.casse(r, -24, -6, 6)}Z"/>`;
 s += `<path fill="url(#hc-a)" d="${bord}L${X(8)} ${Y(6)}V${Y(3.5)}H${X(-8)}V${Y(6)}Z"/><path class="tn" style="stroke-width:1" d="${bord}"/>` + `<path class="k f-blanc" d="${T.chem(r, moy ? [[-8, 3.5], [8, 3.5], [8, 7.5], [-8, 7.5]] : [[-8, 3.5], [8, 3.5], [8, 6], [-8, 6]])}"/>`;
 if (!moy) s += `<path d="M${n(+X(-8) + .8)} ${Y(6)}H${n(+X(8) - .8)}" stroke="var(--bg)" stroke-width="2.4"/>`;
 return s + T.axe(r, -27, moy ? 27 : 21);
};

/* la trace d'un plan de coupe : trait mixte fin, fort aux bouts et aux changements de direction, flèches vers ce qu'on garde.
   pts en unités du dessin, f = direction du regard [dx, dy], ou une par bout, l = lettre */
P.trace = (pts, F, l, o = {}) => {
 const g = o.g || 11, u = (a, b) => { const m = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / m, (b[1] - a[1]) / m]; }, N = pts.length, d = pts.map(p => p.map(n).join(' '));
 let s = `<path class="cl co" d="M${d.join('L')}"/>`, q = '';
 pts.forEach((p, i) => { [[i - 1, i > 0], [i + 1, i < N - 1]].forEach(([j, ok]) => { if (!ok) return; const v = u(p, pts[j]), h = i === 0 || i === N - 1 ? g : g * .55; q += `M${d[i]}L${n(p[0] + v[0] * h)} ${n(p[1] + v[1] * h)}`; }); });
 s += `<path class="co-f" d="${q}"/>`;
 if (l !== '') [[pts[0], u(pts[0], pts[1])], [pts[N - 1], u(pts[N - 1], pts[N - 2])]].forEach(([p, v], i) => { const f = Array.isArray(F[0]) ? F[i] : F, L = o.L || 20, m = [p[0] + v[0] * g * .5, p[1] + v[1] * g * .5], a = [m[0] - f[0] * L, m[1] - f[1] * L]; s += `<path class="co-a" d="M${a.map(n).join(' ')}L${m.map(n).join(' ')}" marker-end="url(#ahc)"/>` + T.txt(a[0] - f[0] * 8, a[1] - f[1] * 8 + 5 - v[1] * (f[0] ? 0 : 0), l, 'co-l', 'text-anchor="middle"'); });
 return s;
};

/* ==================== 1. la coupe : le carter s'ouvre ==================== */
{
 const cam = S.vise(420, 262, [...S.rond([-41, 25], [14, 25]), ...S.boite(-46, 19, 0, 28, -29, 29)]), id = 'cou3', r = T.repere(3.5, 176, 118), q = T.repere(3.5, 366, 118), RX = [-41, -14, -13.3, -9, 14], TROU = [17.5, 14.1, 10, 14];
 const sl = $('g-cou');
 const face = c => {
  /* le dessin : vue de face ou coupe A-A, puis la vue de gauche avec la trace du plan */
  const X = r.X, Y = r.Y, h = ρ => ρ > c ? Math.sqrt(ρ * ρ - c * c) : 0, H = h(25); let s = '';
  if (c >= 25) {
   s = `<rect class="k f-blanc" x="${X(-41)}" y="${Y(25)}" width="${n(55 * r.k)}" height="${n(50 * r.k)}"/>` + `<path class="cache" d="${TROU.map((ρ, i) => [1, -1].map(v => `M${X(RX[i])} ${Y(v * ρ)}H${X(RX[i + 1])}`).join('')).join('')}M${X(-14)} ${Y(17.5)}V${Y(-17.5)}M${X(-13.3)} ${Y(14.1)}V${Y(-14.1)}M${X(-9)} ${Y(14)}V${Y(-14)}"/>`;
  } else {
   const [f, b] = S.faces(P.carter, c, ([x, z]) => [X(x), Y(z)]);
   s = `<rect class="f-blanc" x="${X(-41)}" y="${Y(25)}" width="${n(55 * r.k)}" height="${n(50 * r.k)}" style="stroke:none"/><path d="${f}" fill="url(#hc-l)"/><path class="k" fill="none" d="${b}"/>`;
   /* les arêtes derrière le plan, vues par l'ouverture */
   const o = TROU.map(h), v = (x, z) => z > .05 ? `M${X(x)} ${Y(z)}V${Y(-z)}` : '';
   s += `<path class="k" fill="none" d="${v(-41, o[0])}${v(-14, Math.max(o[0], o[1]))}${v(-13.3, Math.max(o[1], o[2]))}${v(-9, Math.max(o[2], o[3]))}${v(14, o[3])}"/>`;
   if (H < 24.9) s += `<path class="k" fill="none" d="M${X(-41)} ${Y(H)}V${Y(25)}H${X(14)}V${Y(H)}M${X(-41)} ${Y(-H)}V${Y(-25)}H${X(14)}V${Y(-H)}"/>`;
  }
  s += T.axe(r, -45, 18);
  if (c < 25) s += T.txt(X(-13.5), 18, 'A-A', 'co-t', 'text-anchor="middle"'); else s += T.txt(X(-13.5), 18, 'vue de face', 'ft', 'text-anchor="middle"');
  const o1 = h(17.5);
  if (c < 17.5) s += T.coteV(+X(-41) - 14, +Y(o1), +Y(-o1), (c < .05 ? 'Ø35' : T.fr(2 * o1, 1)), +X(-41), +X(-41), c < .05 ? {} : { cl: 'ba', tc: 'ba' });
  const k = q.k, cx = q.X(0), cy = q.Y(0);
  s += [25, 17.5, 10].map((ρ, i) => `<circle class="k ${i === 2 ? 'f-trou' : 'f-blanc'}" cx="${cx}" cy="${cy}" r="${n(ρ * k)}"/>`).join('') + `<path class="cl" d="M${n(cx - 29 * k)} ${cy}H${n(cx + 29 * k)}M${cx} ${n(cy - 28 * k)}V${n(cy + 28 * k)}"/>`;
  s += P.trace([[cx + c * k, cy - 31 * k], [cx + c * k, cy + 31 * k]], [-1, 0], 'A', { L: 17 });
  s += T.txt(cx, 244, 'vue de gauche', 'ft', 'text-anchor="middle"');
  return s;
 };
 const dire = c => c >= 25 ? '<b>De dehors, un simple cylindre.</b> Le plan de coupe, en vert, n’a encore rien touché. L’intérieur existe bien, mais en traits interrompus. Avec un roulement, une butée et une vis dedans, plus personne ne s’y retrouve.'
  : c > 17.5 ? '<b>Le plan mord dans l’aluminium.</b> Il ne rencontre que de la matière, donc toute la surface touchée est hachurée. Les alésages sont encore plus loin.'
  : c > .05 ? `<b>Les alésages s’ouvrent, mais leurs hauteurs sont fausses.</b> Ici, le Ø35 ne montre que <span class="nb">${T.fr(2 * Math.sqrt(17.5 ** 2 - c * c), 1)}&nbsp;mm.</span> Le plan ne passe pas encore par l’axe&nbsp;: il coupe les cercles de travers.`
  : '<b>Le plan passe par l’axe.</b> Chaque diamètre a enfin sa vraie taille, et l’intérieur se lit en traits forts. C’est la coupe A-A que tu mets sur le plan.';
 const des = () => {
  const c = +sl.value, a = c > 0 ? c : 0;
  C.met('d-cou3', T.svg(420, 262, S.rendre(cam, [S.k1 || (S.k1 = { ...S.tour(P.carter, { ton: 'alu', n: 72, dx: 5 }), m: 'alu' })], a, { id }) + S.vitre(cam, -46, 19, -29, 29, a), 'Le carter du palier en volume. Un plan de coupe vertical avance et enlève la matière qui est devant lui.'));
  C.met('d-cou2', T.svg(500, 250, face(a), 'Le dessin qui en résulte : à gauche la coupe A-A, à droite la vue de gauche avec la trace du plan de coupe.'));
  $('o-cou').textContent = c >= 25 ? 'devant la pièce' : c > 0 ? `à ${c} mm de l'axe` : 'sur l’axe'; texte('t-cou', dire(a));
 };
 let id2 = 0; const stop = () => cancelAnimationFrame(id2);
 sl.addEventListener('input', () => { stop(); des(); });
 $('b-cou').addEventListener('click', () => { stop(); if (C.RM) { sl.value = 0; return des(); } const t0 = performance.now(); const pas = t => { const u = Math.min(1, (t - t0) / 3200), e = u < .5 ? 2 * u * u : 1 - 2 * (1 - u) ** 2; sl.value = 28 * (1 - e); des(); if (u < 1) id2 = requestAnimationFrame(pas); }; id2 = requestAnimationFrame(pas); });
 P.vu('d-cou3', des);

 /* la même coupe, avec ses cinq signes numérotés */
 P.vu('d-signes', e => { const X = r.X, Y = r.Y; e.innerHTML = T.svg(500, 262, face(0).replace(/<text[^>]*>vue de gauche<\/text>/, '') + T.bulle(470, 214, 1, q.X(0) + 1, 214) + T.bulle(446, 12, 2, q.X(0) + 34, 12) + T.bulle(196, 14, 3, 148, 14) + T.bulle(60, 246, 4, +X(-30), +Y(-21)) + T.bulle(196, 246, 5, +X(-9), +Y(-5)), 'La coupe A-A et la vue de gauche, avec cinq repères : la trace du plan, les flèches, le nom de la coupe, les hachures et les arêtes situées derrière.'); });
}

/* ---------- deux dessins côte à côte : le faux, puis le juste ---------- */
const non = x => `<g transform="translate(${x} 14)"><circle r="8.500" fill="var(--badf)"/><path d="M-3.500-3.500L3.500 3.500M3.500-3.500L-3.500 3.500" stroke="var(--bad)" stroke-width="2" stroke-linecap="round"/></g>`, oui = x => `<g transform="translate(${x} 14)"><circle r="8.500" fill="var(--zf)"/><path d="M-4 .5L-1 3.500L4-3" stroke="var(--zone)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
P.non = non; P.oui = oui;
P.paire = (H, lab, a, b, t, p) => `<figure><svg viewBox="0 0 336 ${H}" role="img" aria-label="${lab}">${non(12)}${oui(188)}${a(0)}${b(176)}</svg><figcaption><b>${t}</b>${p}</figcaption></figure>`;
{
 const rp = (x, k = 2.2) => T.repere(k, x + 112, 78), Y0 = P.carter.slice(1, -2).filter(q => q[0] > -41 && q[0] < 14);
 const fond = q => [[-41, 17.5], [-14, 17.5], [-13.3, 14.1], [-9, 14], [14, 14]].map(([x, y]) => `M${q.X(x)} ${q.Y(y)}V${q.Y(-y)}`).join('');
 const cart = (x, o = {}) => { const q = rp(x), m = q.X(0) - 0, h = T.chem(q, P.carter), b = T.chem(q, P.carter, 1, -1); return `<path class="k ${o.h || 'm-alu'}" d="${h}"/><path class="k ${o.b || 'm-alu'}" d="${b}"/>` + (o.trou || '') + (o.sans ? '' : `<path class="k" fill="none" d="${fond(q)}"/>`) + T.axe(q, -45, 18); };
 const bague = (x, c) => { const q = T.repere(2.3, x + 60, 78); return T.rev(q, [[-14, 21.5], [0, 21.5], [0, 19], [30, 19], [30, 23], [-14, 23]].map(([u, v]) => [u, v === 23 ? 27 : v]), 'm-alu') + T.rev(q, [[0, 15], [30, 15], [30, 19], [0, 19]], c) + `<path class="k" fill="none" d="M${q.X(-14)} ${q.Y(21.5)}V${q.Y(-21.5)}M${q.X(0)} ${q.Y(21.5)}V${q.Y(-21.5)}M${q.X(30)} ${q.Y(15)}V${q.Y(-15)}"/>` + T.axe(q, -18, 34); };
 P.vu('d-fcoupe', e => { e.innerHTML = [
  P.paire(150, 'À gauche, seules les surfaces hachurées sont dessinées. À droite, les arêtes derrière le plan y sont aussi.', x => cart(x, { sans: 1 }), x => cart(x), 'Les arêtes oubliées', 'On n’a dessiné que la tranche. Pourtant, derrière le plan, on voit le bord des alésages et les deux faces de l’âme. Ils se tracent en trait fort.'),
  P.paire(150, 'À gauche, la bague et le nez portent les mêmes hachures. À droite, les hachures sont opposées.', x => bague(x, 'm-alu'), x => bague(x, 'm-bronze'), 'Deux pièces, les mêmes hachures', 'La bague et le nez semblent n’en faire qu’une. Deux pièces qui se touchent se hachurent dans deux sens, ou avec deux espacements.'),
  P.paire(150, 'À gauche, le haut et le bas de la même pièce sont hachurés dans deux sens. À droite, dans le même sens.', x => cart(x, { b: 'm-alur' }), x => cart(x), 'Une pièce, deux directions', 'Le lecteur croit voir deux pièces. Toutes les parties coupées d’une même pièce ont exactement les mêmes hachures, en haut comme en bas.'),
  P.paire(150, 'À gauche, les hachures passent aussi dans l’alésage. À droite, l’alésage est vide.', x => { const q = rp(x); return cart(x, { trou: `<path class="hz" fill="url(#hc-l)" d="M${q.X(-41)} ${q.Y(17.5)}H${q.X(-14)}V${q.Y(-17.5)}H${q.X(-41)}Z"/>` }); }, x => cart(x), 'Des hachures dans le vide', 'Hachures égalent matière touchée par le plan. Elles s’arrêtent toujours à un trait fort, et un trou reste blanc.')
 ].join(''); });
}

/* ==================== 2. ce qu'on ne coupe pas ==================== */
{
 const arc = (cx, cy, R, a, b, N = 7) => Array.from({ length: N + 1 }, (_, i) => { const t = (a + (b - a) * i / N) * Math.PI / 180; return [cx + R * Math.cos(t), cy + R * Math.sin(t)]; });
 const couronne = (x, ρ, d, N) => Array.from({ length: N }, (_, i) => { const t = Math.PI / 2 + 2 * Math.PI * i / N; return S.bille(x, ρ * Math.cos(t), ρ * Math.sin(t), d); });
 const disque = (x, z, d) => Array.from({ length: 28 }, (_, i) => [x + d / 2 * Math.cos(i * Math.PI / 14), z + d / 2 * Math.sin(i * Math.PI / 14)]);
 let B = null; const corps = () => {
  if (B) return B;
  const f = [12, 27, 10, 7.75, 4], hv = [...P.vis.slice(0, -1).filter(q => q[1] > 0), ...S.dents(...f, 1)], bv = [...P.vis.slice(0, -1).filter(q => q[1] > 0), ...S.dents(...f, 0)].map(([x, z]) => [x, -z]).reverse();
  const vis = S.tour(P.vis, { n: 72, dx: 4 }), fi = S.filet(...f, { n: 40 });
  B = { carter: { ...S.tour(P.carter, { ton: 'alu', n: 72, dx: 5 }), m: 'alu' }, vis: { F: [...vis.F, ...fi.F], sec: [[...hv, ...bv]], m: 'acier' },
   be: { ...S.tour([[-25, 17.5], [-14, 17.5], [-14, 14.5], ...arc(-19.5, 12.55, 2.94, 41.5, 138.5), [-25, 14.5]], { n: 60 }), m: 'acier2' }, bi: { ...S.tour([[-25, 7.5], [-14, 7.5], [-14, 10.6], ...arc(-19.5, 12.55, 2.94, -41.5, -138.5), [-25, 10.6]], { n: 60 }), m: 'acier2' },
   r1: S.tour([[-9, 8], [-6.4, 8], ...arc(-4.5, 10.7, 2.42, 218, 142), [-6.4, 14], [-9, 14]], { n: 60 }), r2: S.tour([[0, 7.5], [-2.6, 7.5], ...arc(-4.5, 10.7, 2.42, -38, 38), [-2.6, 14], [0, 14]], { n: 60 }), cir: { ...S.tour([[-26, 6.6], [-25, 6.6], [-25, 9.7], [-26, 9.7]], { n: 60 }), m: 'acier2' }, b1: couronne(-19.5, 12.55, 5.7, 8), b2: couronne(-4.5, 10.7, 4.6, 12) };
  return B;
 };
 const cam = S.vise(420, 270, [...S.rond([-41, 25], [14, 25]), ...S.rond([-49, 5], [27, 10])], { m: 6 });
 const des = k => {
  const b = corps(), tout = k === 'tout', fixe = [b.carter, b.be, b.bi, b.r1, b.r2, b.cir], bi = [...b.b1, ...b.b2];
  const c = tout ? [...fixe, b.vis, ...bi, { F: [], sec: [disque(-19.5, 12.55, 5.7), disque(-19.5, -12.55, 5.7), disque(-4.5, 10.7, 4.6), disque(-4.5, -10.7, 4.6)], m: 'acier' }] : [...fixe, { ...b.vis, plein: 1 }, ...bi.map(q => ({ ...q, plein: 1 }))];
  C.met('d-plein3', T.svg(420, 270, S.rendre(cam, c, 0, { id: 'ple3' }), tout ? 'Le palier ouvert en deux, vis et billes comprises : tout est haché.' : 'Le palier ouvert en deux : le carter, les bagues et les rondelles sont coupés, la vis et les billes restent entières.'));
  let d = V.palier(T.repere(4.1, 218, 122), { fin: 28 }); if (tout) d = d.replace(/<path class="k-l"[^>]*>/g, '').replace(/m-plein|m-bille/g, 'm-acier');
  C.met('d-plein2', T.svg(376, 244, d, 'La même coupe, dessinée à plat.'));
  C.met('t-plein', tout ? '<b>Tout est haché, plus rien ne ressort.</b> La vis se fond dans les bagues. Ses épaulements ont disparu, et rien ne dit qu’elle est ronde ni que les billes sont des billes.' : '<b>La vis et les billes restent entières.</b> Le plan passe dedans, mais on fait comme s’il les évitait. On voit tout de suite l’arbre, son filet, ses épaulements, et les pièces hachurées qui l’entourent.');
 };
 P.vu('d-plein3', () => C.choix('b-plein', des, 'regle'));

 /* six familles de pièces qui restent entières */
 const H = 128, W = 240, fig = (s, lab) => `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${lab}">${s}</svg>`, rect = (q, x1, y1, x2, y2, c) => `<rect class="k ${c}" x="${q.X(x1)}" y="${q.Y(y2)}" width="${n((x2 - x1) * q.k)}" height="${n((y2 - y1) * q.k)}"/>`;
 /* une vis à tête hexagonale M10 et son écrou, vus de côté : ISO 4014 et 4032 */
 P.boulon = (q, x, L, o = {}) => { const e = 8.9, h = (a, b, c = 'm-plein') => rect(q, a, -e, b, e, c) + `<path class="k-l" d="M${q.X(a)} ${q.Y(e / 2)}H${q.X(b)}M${q.X(a)} ${q.Y(-e / 2)}H${q.X(b)}"/>`; return h(x - 6.4, x) + rect(q, x, -5, x + L, 5, 'm-plein') + `<path class="k-l" d="M${q.X(x + L - 20)} ${q.Y(4.1)}H${q.X(x + L)}M${q.X(x + L - 20)} ${q.Y(-4.1)}H${q.X(x + L)}"/><path class="k" fill="none" d="M${q.X(x + L - 20)} ${q.Y(5)}V${q.Y(-5)}"/>` + (o.ec != null ? rect(q, o.ec - 2, -10, o.ec, 10, 'm-plein') + h(o.ec, o.ec + 8.4) : ''); };
 P.nervure = (q, hach) => { const N = [[-24, 6], [-24, 34], [-18, 34], [16, 12], [16, 6]]; return `<path class="k ${hach ? 'm-acier' : 'f-blanc'}" d="${T.chem(q, [[-24, 6], [16, 6], [16, 11], [-18, 34], [-24, 34]])}"/>` + (hach ? `<path class="k m-acier" d="${T.chem(q, [[-36, 0], [36, 0], [36, 6], [16, 6], [16, 11], [-18, 34], [-24, 34], [-24, 42], [-32, 42], [-32, 6], [-36, 6]])}"/>` : `<path class="k m-acier" d="${T.chem(q, [[-36, 0], [36, 0], [36, 6], [-24, 6], [-24, 42], [-32, 42], [-32, 6], [-36, 6]])}"/>`); };
 P.vu('d-pleins', e => {
  const q1 = T.repere(2, 128, 64), q2 = T.repere(2.5, 104, 64), q3 = T.repere(3.2, 182, 64), q4 = T.repere(4.4, 120, 74), q5 = T.repere(2.5, 120, 116), q6 = T.repere(1.35, 120, 64);
  const roul = T.rev(q3, [[-25, 7.5], [-14, 7.5], [-14, 10.6], [-17.3, 10.6], { a: 2.95, s: 1, p: [-21.7, 10.6] }, [-25, 10.6]], 'm-acier2') + T.rev(q3, [[-25, 17.5], [-14, 17.5], [-14, 14.5], [-17.3, 14.5], { a: 2.95, s: 0, p: [-21.7, 14.5] }, [-25, 14.5]], 'm-acier2') + [1, -1].map(s => T.bille(q3, -19.5, s * 12.55, 5.7)).join('');
  const roue = T.rev(q6, [[-13, 42], [13, 42], [13, 38], [7, 36], [-7, 36], [-13, 38]], 'm-acier') + T.rev(q6, [[-16, 8], [16, 8], [16, 14], [-16, 14]], 'm-acier') + [1, -1].map(s => `<path class="k f-blanc" d="${T.chem(q6, [[-5, 14], [5, 14], [4, 36], [-4, 36]], 1, s)}"/>`).join('') + `<path class="k" fill="none" d="M${q6.X(-16)} ${q6.Y(8)}V${q6.Y(-8)}M${q6.X(16)} ${q6.Y(8)}V${q6.Y(-8)}M${q6.X(-13)} ${q6.Y(38)}V${q6.Y(-38)}M${q6.X(13)} ${q6.Y(38)}V${q6.Y(-38)}"/>` + T.axe(q6, -24, 24);
  e.innerHTML = [
   ['Arbres et axes', 'L’axe de la chape et la vis. Une tige creuse, elle, se coupe : sinon le trou ne se verrait pas.', V.chape(q1, {}), 'La chape et son axe : la chape est coupée, l’axe reste entier'],
   ['Vis, écrous, rondelles, rivets', 'Tout ce qui sert à fixer. On les reconnaît à leur contour.', rect(q2, 0, -22, 10, -5.5, 'm-alu') + rect(q2, 0, 5.5, 10, 22, 'm-alu') + rect(q2, 10, -22, 20, -5.5, 'm-acier2') + rect(q2, 10, 5.5, 20, 22, 'm-acier2') + P.boulon(q2, 0, 36, { ec: 22 }) + T.axe(q2, -12, 42), 'Deux tôles hachurées, serrées par une vis, une rondelle et un écrou entiers'],
   ['Billes et rouleaux', 'Les bagues sont coupées, les billes non.', `<path class="k m-plein" d="${T.chem(q3, [[-40, 7.5], [4, 7.5], [4, -7.5], [-40, -7.5]])}"/>` + roul + T.axe(q3, -46, 10), 'Un roulement : bagues hachurées, billes entières, arbre entier'],
   ['Clavettes et goupilles', 'La clavette reste blanche. On ouvre juste l’arbre autour d’elle.', P.clavette(q4, 1), 'Un arbre, son moyeu coupé, et la clavette entière entre les deux'],
   ['Nervures', 'Une toile mince qui raidit. Coupée dans sa longueur, elle reste blanche.', P.nervure(q5), 'Une équerre coupée : la semelle et le montant sont hachurés, la nervure est blanche'],
   ['Bras de roue ou de poulie', 'La jante et le moyeu sont coupés, les bras non.', roue, 'Une poulie à bras : jante et moyeu hachurés, bras blancs']
  ].map(([t, p, s, l]) => `<figure>${fig(s, l)}<figcaption><b>${t}</b>${p}</figcaption></figure>`).join('');
 });
 P.vu('d-nerv', e => { const N = (x, h) => P.nervure(T.repere(1.75, x + 74, 100), h); e.innerHTML = P.paire(112, 'À gauche, la nervure est hachurée et la pièce semble massive. À droite, la nervure est blanche.', x => N(x, 1), x => N(x, 0), 'Une nervure hachurée ment', 'À gauche, on croit à un bloc massif, qui pèserait bien plus. À droite, on comprend : une semelle, un montant, et une toile mince entre les deux.'); });

 /* dans l'autre sens : la coupe en travers */
 P.vu('d-travers', e => {
  const q = T.repere(2.9, 174, 122), cx = 404, cy = 122, k = 3.4, an = (R, r, m) => `<path class="k ${m}" fill-rule="evenodd" d="${[R, r].map(a => a ? `M${n(cx - a * k)} ${cy}A${n(a * k)} ${n(a * k)} 0 1 0 ${n(cx + a * k)} ${cy}A${n(a * k)} ${n(a * k)} 0 1 0 ${n(cx - a * k)} ${cy}Z` : '').join('')}"/>`;
  let s = V.palier(q, { fin: 24 }) + P.trace([[+q.X(-19.5), 32], [+q.X(-19.5), 212]], [1, 0], 'B', { L: 17 }) + T.txt(cx, 24, 'B-B', 'co-t', 'text-anchor="middle"');
  s += an(25, 17.5, 'm-alu') + an(17.5, 15.5, 'm-acier2') + an(9.6, 7.5, 'm-acier2') + an(7.5, 0, 'm-acier') + Array.from({ length: 8 }, (_, i) => { const t = Math.PI / 4 * i; return `<circle class="k m-bille" cx="${n(cx + 12.55 * k * Math.cos(t))}" cy="${n(cy + 12.55 * k * Math.sin(t))}" r="${n(2.85 * k)}"/>`; }).join('') + `<path class="cl" d="M${n(cx - 28 * k)} ${cy}H${n(cx + 28 * k)}M${cx} ${n(cy - 28 * k)}V${n(cy + 28 * k)}"/>`;
  e.innerHTML = T.svg(508, 244, s, 'À gauche, la coupe du palier dans sa longueur, avec la trace B-B au milieu du roulement. À droite, la coupe B-B en travers : la vis y est hachurée.');
 });
}
}
