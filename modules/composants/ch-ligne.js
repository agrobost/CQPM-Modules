/* ch-ligne.js — accueil du module, La ligne d'arbre, Les étages de l'arbre, Monter la ligne */
{
const T = window.THREE, K = window.K, F = window.F, L = window.L, D = window.D, C = window.C = { VG: {} }, $ = K.$;
const N = L.NOM, NUM = Object.entries(N).filter(([k]) => k !== 'roulB').map(([k, v]) => [k, ...v]);
/* repères de la coupe d'ensemble : pièce, point sur la pièce, centre de la bulle */
const REP = [['arbre', 79, -8, 79, -36], ['pignon', 25, -26, 25, -54], ['clavette', 30, -10.4, 45, -66], ['entretoise', 8, -11.4, 5, -78], ['roulA', 2, -18, -14, -84], ['circlip', -6.6, -12, -33, -80], ['bati', 131, 48, 116, 62], ['couvA', -15, -36, -52, -70], ['couvB', 146, -30, 158, -62], ['levres', -17, 13, -30, 52], ['torique', -10.7, 23.7, -14, 62], ['plat', 139.8, 34, 158, 56], ['vis', -26, 32, -44, 62], ['clavAcc', -51, -10.4, -66, -58], ['acc', -100, -31, -100, -58], ['moteur', -146, 20, -146, 66]];
const reps = REP.map(([k, ...p]) => [N[k][0], ...p]);
C.REP = REP;

/* ---------- accueil ---------- */
let montee;
const ligne3 = (h, o) => { const v = new K.View(h, Object.assign({ w: 540, h: 250, cx: -88, cy: -4, gy: -87, th: .55, ph: 1.25, S: 460, label: 'La ligne d’arbre du treuil en 3D : motoréducteur, accouplement, arbre bleu, pignon et deux paliers ouverts en quart' }, o)); if (v.off) return [v, {}]; const G = L.monte(); v.add(...Object.values(G)); return [v, G]; };
const tourner = (G, r, a) => { for (const k of L.TOURNE) if (G[k]) G[k].rotation.x = -a; r.forEach(b => b.tourne(a)); };
/* vignettes des tuiles : [x, y, l, h] au format 3 : 2 */
const vue3 = (o, f) => h => { const v = new K.View(h, Object.assign({ label: '', ground: false }, o)); h.removeAttribute('tabindex'); h.removeAttribute('role'); h.removeAttribute('aria-label'); h.setAttribute('aria-hidden', 'true'); if (v.off) { h.textContent = ''; return; } v.add(...[f()].flat()); };
Object.assign(C.VG, {
  ligne: { box: [-168, -108, 324, 216] }, arbre: { box: [-75, -74, 222, 148], avec: ['arbre'], focus: ['arbre'] },
  'glisser-rouler': vue3({ w: 60, h: 46, th: .8, ph: 1.15 }, () => [F.rev(F.rect(-12, 12, 10.05, 14, .6), K.M.teinte('#c98f45', .8, .34), { cut: true, cap: K.M.coupe('#d9a45e') }), F.arbre([[-30, 30, 10]], [], [], K.M.arbre())]),
  familles: vue3({ w: 66, h: 54, th: .8, ph: 1.15 }, () => F.FAM.rotuleRouleaux(true).g),
  reference: { box: [-34.5, -23, 69, 46], avec: [], extra: () => [[-24, 20, 32, 7], [-11, 20, 37, 9], [4.5, 20, 42, 12], [23.5, 20, 47, 14]].map(a => L.roulement(...a)).join('') },
  'choisir-roulement': { box: [-39, -26, 78, 52], focus: ['roulA'] }, 'monter-roulement': { box: [95, -32, 72, 48], focus: ['roulB'] },
  clavette: { box: [-1, -32, 51, 34], focus: ['clavette'] }, 'sans-clavette': vue3({ w: 60, h: 46, th: .8, ph: 1.1 }, () => [F.arbre([[-30, -13, 9], [-13, 30, 11]], [], [], K.M.arbre()), F.rev([[-13, 11.05], [11, 11.05], [11, 19], [-9, 19], [-9, 24], [-13, 24]], K.M.laiton(), { cut: true })]),
  accouplement: { box: [-132, -37, 111, 74], focus: ['acc'] }, visserie: vue3({ w: 34, h: 25, cx: 6, th: -.55, ph: 1.1 }, () => F.vis('CHC', 6, 20, { b: 18, fin: 1 })),
  'serrage-vis': { box: [-32, -48, 42, 28], focus: ['vis'] }, 'arret-axial': { box: [-13, -21, 27, 18], focus: ['circlip', 'entretoise'] },
  joints: { box: [-32, -29, 36, 24], focus: ['levres', 'torique'] }, graissage: { box: [-15, -23.5, 30, 20], focus: ['roulA'] },
  moteurs: vue3({ w: 250, h: 180, cx: -125, cy: 12, gy: -75, S: 260, th: .6 }, () => F.moteur()), motoreducteur: { box: [-226, -90, 270, 180], focus: ['moteur'] },
  nomenclature: { box: [-40, -100, 210, 140], reps: [[5, 0, -18, 0, -70], [2, 25, -26, 38, -76], [9, 146, -30, 146, -70]] }
});
C.hero = h => { let a = 0; L._r = []; const [v, G] = ligne3(h, { w: 540, h: 196, cy: -6, cx: -95, ph: 1.3, th: .42, tick: dt => { if (K.reduce) return; a += dt * .7; tourner(G, r, a); v.dirty = true; } }); const r = L._r; };
C.plan = h => {
  const c = L.coupe(h, { box: [-170, -92, 340, 182], label: 'Coupe de la ligne d’arbre à l’échelle, avec les seize repères de la nomenclature', reps });
  const lie = () => K.$$('.rep', c.svg).forEach((g, i) => { if (g.parentNode.tagName === 'a') return; const [k] = REP[i], a = document.createElementNS(K.NS, 'a'); a.setAttribute('href', '#' + N[k][4]); a.setAttribute('aria-label', N[k][0] + ', ' + N[k][1]); g.replaceWith(a); a.appendChild(g); g.insertAdjacentHTML('beforeend', `<circle cx="${REP[i][3]}" cy="${REP[i][4]}" r="${22 / c.k}" style="fill:transparent;stroke:none"/>`); });
  c.svg.setAttribute('role', 'group'); lie(); new MutationObserver(lie).observe($('.reps', c.svg), { childList: true });
  $('#nomt').innerHTML = NUM.map(([k, n, nom, , , ch]) => `<li><a href="#${ch}"><i>${n}</i>${nom}</a></li>`).join('');
};

/* ---------- La ligne d'arbre : éclater, ouvrir, toucher ---------- */
const ROLE = {
  arbre: 'Il porte le pignon, reçoit le couple du moteur et tourne dans les deux roulements.', pignon: 'Sa denture pousse la grande roue du tambour. C’est elle qui charge tout le reste : 1 971 N à chaque instant.',
  clavette: 'Une barrette d’acier à moitié dans l’arbre, à moitié dans le pignon. Elle passe les 50 N·m sans frottement.', entretoise: 'Un simple tube. Il transmet l’appui du pignon au roulement A.',
  roulA: 'Le palier le plus chargé. Ses deux bagues sont bloquées : il tient l’arbre dans les deux sens.', roulB: 'Le même roulement, mais libre de glisser dans son logement. L’arbre peut s’allonger en chauffant.',
  circlip: 'Un anneau élastique logé dans une gorge. Il empêche la bague intérieure de partir.', bati: 'Deux murs soudés sur un socle, alésés ensemble pour que les deux paliers soient alignés.',
  couvA: 'Il serre la bague extérieure du palier A, porte le joint à lèvres et laisse sortir l’arbre.', couvB: 'Il ferme le palier B. Il laisse 2 mm de vide devant le roulement, qui doit rester libre.',
  levres: 'Une lèvre en caoutchouc frotte sur l’arbre. Elle garde la pluie et la poussière dehors.', torique: 'Un anneau de caoutchouc écrasé entre le couvercle et le bâti. Rien ne bouge ici : il ne s’use pas.', plat: 'Une feuille de papier à joint serrée sous le couvercle borgne.',
  vis: 'Quatre vis par couvercle. Leur tête cylindrique se serre à la clé six pans.', clavAcc: 'Une clavette par moyeu : côté arbre et côté motoréducteur.', acc: 'Il relie deux arbres jamais parfaitement alignés, et amortit les démarrages.', moteur: 'Moteur, frein et réducteur en un seul bloc. Il tourne lentement et pousse fort.'
};
const VISE = { arbre: [36, 0, 0, 230, 120], pignon: [25, 0, 0, 90, 74], clavette: [25, 6, 0, 60, 44], entretoise: [8, 0, 0, 60, 44], roulA: [0, 0, 0, 74, 56], circlip: [-6, 0, 0, 60, 44], bati: [60, -26, 0, 250, 150], couvA: [-14, 0, 0, 120, 96], couvB: [146, 0, 0, 120, 96], levres: [-16, 0, 0, 74, 56], torique: [-10, 0, 0, 90, 70], plat: [140, 0, 0, 120, 96], vis: [-20, 0, 0, 120, 96], clavAcc: [-50, 0, 0, 80, 60], acc: [-78, 0, 0, 140, 100], moteur: [-240, 0, 0, 330, 210] };
C.ligne = h => {
  let ecl = 0, but = 0, ouv = true, tour = !K.reduce, a = 0, sel = null; L._r = [];
  const base = [-88, -4, 0, 540, 250], loin = [-70, -4, 0, 800, 230];
  const [v, G] = ligne3(h, { pick: k => choisir(k === 'roulB' ? 'roulB' : k), tick: dt => {
    if (Math.abs(but - ecl) > .001) { ecl = K.reduce ? but : ecl + (but - ecl) * (1 - Math.exp(-dt * 7)); placer(); v.dirty = true; }
    if (tour && ecl < .02) { a += dt * .7; tourner(G, r, a); v.dirty = true; }
  } }); const r = L._r;
  const placer = () => { for (const k in G) { const e = L.ECL[k] || (k === 'moteur' ? [-90, 0] : k === 'acc' ? [-40, 0] : null); if (e) G[k].position.set((k === 'batiB' || k === 'batiA' ? 0 : 0) + e[0] * ecl, e[1] * ecl, 0); } if (G.bati) G.bati.visible = ecl < .5; };
  const ouvrir = o => { ouv = o; for (const k in G) { const d = G[k].userData.duo; if (d) { d[0].visible = o; d[1].visible = !o; } } v.dirty = true; };
  /* les pièces non choisies deviennent transparentes */
  const voile = k => { for (const q in G) { const g = G[q], on = !k || g.userData.id === k; g.traverse(m => { if (!m.isMesh) return; if (!m.userData.mat) { m.userData.mat = m.material; m.userData.om = m.castShadow; } m.material = on ? m.userData.mat : K.M.verre(); m.castShadow = on && m.userData.om; }); } v.dirty = true; };
  const cadre = () => { if (v.off) return; if (sel) { const c = VISE[sel] || (sel === 'roulB' ? [130, 0, 0, 74, 56] : base), e = L.ECL[{ roulA: 'roulA', roulB: 'roulB', circlip: 'circA', vis: 'visA' }[sel] || sel] || [0, 0]; v.aim([c[0] + e[0] * but, c[1] + e[1] * but, 0, Math.max(c[3], but * 170), c[4]], .62, 1.22); } else v.aim(but > .05 ? loin.map((q, i) => K.lerp(base[i], q, but)) : base, .55, 1.25); };
  const bt = [], f = $('#l3f');
  const choisir = k => { sel = k === sel ? null : k; voile(sel); cadre(); bt.forEach(([q, b]) => b.setAttribute('aria-pressed', q === sel));
    if (!sel) { f.innerHTML = '<h3>Touche une pièce</h3><p>Sur la vue, ou dans la liste. Les autres pièces deviennent transparentes et la vue s’approche. Fais tourner l’ensemble en glissant dessus.</p>'; return; }
    const [n, nom, ref, , ch] = N[sel], t = document.querySelector('#' + ch).dataset.title; f.innerHTML = `<h3>${n}. ${nom}</h3><p class="rf">${ref}</p><p>${ROLE[sel]}</p><p><a href="#${ch}">${t}</a></p>`; };
  const cde = $('#l3c'); K.slider(cde, { lab: 'Éclater', min: 0, max: 100, step: 1, val: 0, fmt: x => x + '\u00a0%', on: x => { but = x / 100; cadre(); } });
  const seg = document.createElement('div'); seg.className = 'seg'; cde.appendChild(seg);
  const bas = (t, on, fn) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.setAttribute('aria-pressed', on); b.onclick = () => { const o = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', o); fn(o); }; seg.appendChild(b); };
  bas('Ouvrir les paliers', true, ouvrir); bas('Faire tourner', tour, o => { tour = o; });
  const p = $('#l3p'); NUM.forEach(([k, n, nom]) => { const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<i>${n}</i>${nom}`; b.setAttribute('aria-pressed', false); b.onclick = () => choisir(k); li.appendChild(b); p.appendChild(li); bt.push([k, b]); });
  sel = 'x'; choisir('x');
};
C.fonctions = h => {
  const A = [['Guider', 'Les roulements laissent tourner l’arbre et encaissent les efforts.', ['roulA', 'roulB'], [-26, -34, 60, 40], '#glisser-rouler', 'Glisser ou rouler'], ['Transmettre', 'Clavettes et accouplement font passer le couple d’une pièce à l’autre.', ['clavAcc', 'acc'], [-128, -44, 108, 72], '#clavette', 'Les clavettes'], ['Arrêter', 'Épaulement, entretoise et circlip empêchent de glisser le long de l’arbre.', ['entretoise', 'circlip'], [-14, -28, 42, 28], '#arret-axial', 'Arrêter le long de l’arbre'], ['Assembler', 'Les vis serrent les couvercles sur le bâti, et on peut tout redémonter.', ['vis', 'couvA'], [-34, -48, 60, 40], '#visserie', 'La visserie'], ['Étancher', 'Les joints gardent la graisse dedans, l’eau et la poussière dehors.', ['levres', 'torique', 'plat'], [-32, -31, 42, 28], '#joints', 'Les joints'], ['Entraîner', 'Le motoréducteur donne le couple et la vitesse, et tient la charge à l’arrêt.', ['moteur'], [-172, -60, 144, 96], '#motoreducteur', 'Le motoréducteur']];
  A.forEach(([t, d, fo, box, l, lt]) => { const e = document.createElement('div'); e.innerHTML = `<div class="pla"></div><h3>${t}</h3><p>${d}</p><p><a href="${l}">${lt}</a></p>`; h.appendChild(e); L.coupe(e.firstChild, { box, focus: fo, label: t + ' : ' + d }); });
};

/* ---------- Les étages de l'arbre ---------- */
const ET = [
  { x: [-68, -32], n: 'Ø 18 j6', t: 'La portée de l’accouplement', d: 'La même tolérance que le bout d’arbre du motoréducteur, donc le même moyeu alésé H7. C’est le plus petit diamètre : il ne fait que se tordre. Une rainure reçoit la clavette.' },
  { x: [-32, 11], n: 'Ø 20 k5', t: 'La portée du roulement A, et du joint à lèvres', d: 'k5 serre la bague intérieure, car la charge tourne par rapport à elle. Le joint frotte sur la même portée : elle doit être lisse, sans rayure en spirale.' },
  { x: [11, 40], n: 'Ø 22 h6', t: 'La portée du pignon', d: 'Avec un pignon alésé H7, il glisse juste, à la main. La clavette passe le couple, l’ajustement centre. C’est ici que l’arbre plie le plus.' },
  { x: [40, 118], n: 'Ø 28', t: 'Le gros étage', d: 'Il ne porte rien : il arrête le pignon par un épaulement de 3 mm. Aucune tolérance serrée, donc aucune rectification. Il raidit aussi l’arbre au milieu.' },
  { x: [118, 124], n: 'Ø 25', t: 'L’épaulement du roulement B', d: 'Un étage de 6 mm, juste pour la bonne hauteur. À Ø 28, il toucherait le joint du roulement. À Ø 25, il ne touche que la bague intérieure.' },
  { x: [124, 140], n: 'Ø 20 k5', t: 'La portée du roulement B', d: 'Même diamètre qu’en A : un seul modèle de roulement à acheter et une seule cote à contrôler. Une gorge de Ø 19 reçoit le circlip.' }
];
C.arbre = h => {
  let dess = null; const f = $('#arf'), c = L.coupe(h, { box: [-76, -50, 224, 92], focus: ['arbre'], label: 'L’arbre et ses six étages, avec les pièces qu’il porte en transparence', sans: ['bati', 'moteur', 'vis', 'plat', 'torique'], extra: k => (dess ? dess(k) : '') });
  const s = c.svg; let sel = 2; s.style.setProperty('--ep', .42);
  L.ordre.forEach(p => { const g = $(`[data-p="${p}"]`, s); if (g && p !== 'arbre') g.style.opacity = .26; if (g && p === 'arbre') { g.setAttribute('class', 'rot'); g.parentNode.insertBefore(g, $('.ax', g.parentNode) === null ? null : [...g.parentNode.children].find(e => e.matches('path.ax'))); } });
  /* la gorge et l'étage choisi en laiton */
  dess = k => { const z = ET[sel], r = Math.max(...L.Z.filter(q => q[0] < z.x[1] && q[1] > z.x[0]).map(q => q[2])), e = 1 / k; const st = L.Z.find(q => q[0] >= z.x[0] - .1) || L.Z[0];
    const cote = (y, a, b, t) => `<path class="cot" stroke-width="${1.2 * e}" d="M${a} ${y}H${b}M${a} ${y - 5 * e}V${y + 5 * e}M${b} ${y - 5 * e}V${y + 5 * e}"/><text x="${(a + b) / 2}" y="${y + 17 * e}" font-size="${14 * e}" text-anchor="middle">${t}</text>`;
    return `<rect x="${z.x[0]}" y="${-st[2]}" width="${z.x[1] - z.x[0]}" height="${2 * st[2]}" style="fill:var(--laif);stroke:var(--lai);stroke-width:${2 * e}"/><path class="ax" d="M${z.x[0]} 0H${z.x[1]}"/>` + cote(30, z.x[0], z.x[1], (z.x[1] - z.x[0]) + ' mm') + ET.map((q, i) => { const m = (q.x[0] + q.x[1]) / 2, y = -39 - (i === 4 ? 0 : 0); return `<g class="et" data-i="${i}" style="cursor:pointer"><rect x="${q.x[0]}" y="-50" width="${q.x[1] - q.x[0]}" height="92" fill="transparent"/><path class="cot" stroke-width="${1 * e}" d="M${m} ${-L.Z.find(w => w[0] >= q.x[0] - .1)[2]}V${-41 + 11 * e}"/><circle cx="${m}" cy="-41" r="${11 * e}" style="fill:${i === sel ? 'var(--laif)' : 'var(--pap)'};stroke:var(--ink)" stroke-width="${1.3 * e}"/><text x="${m}" y="${-41 + 4.7 * e}" font-size="${13.5 * e}" text-anchor="middle">${'abcdef'[i]}</text></g>`; }).join(''); };
  const aller = i => { sel = i; ch.set(i); c.redraw(); f.innerHTML = `<h3>${ET[i].t}</h3><p class="rf">${ET[i].n}, long de ${ET[i].x[1] - ET[i].x[0]} mm</p><p>${ET[i].d}</p>`; };
  s.addEventListener('click', e => { const g = e.target.closest('.et'); if (g) aller(+g.dataset.i); });
  const ch = K.choice($('#arc'), { lab: 'Étage de l’arbre', val: 2, opts: ET.map((q, i) => [i, `${'abcdef'[i]}. ${q.n}`]), on: aller }); aller(2);
};
C.conge = h => {
  const s = K.svg(h, '0 0 620 250', 'Épaulement et bague de roulement grossis : le congé de l’arbre doit être plus petit que l’arrondi de la bague', 'ds ep'); s.style.setProperty('--ep', 1.6);
  /* 1 mm = 46 unités ; portée à y = 200 (r = 10), épaulement Ø 25 à r = 12.5 */
  const u = 46, X = 250, Y = 206; let r = .4;
  const des = () => { const pt = (s.clientWidth || 620) < 480, fz = pt ? 21 : 17; s.setAttribute('viewBox', pt ? '60 0 430 250' : '0 0 620 250'); const R = r * u, b = .6 * u, H = 2.5 * u, dec = r > .6 ? (r - .6) * u * .9 : 0, x = X + dec;
    s.innerHTML = `<defs><pattern id="cgA" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V11" class="hl" stroke-width="1.6"/></pattern></defs>
    <g class="rot"><path class="pl" d="M0 ${Y}H620V262H0Z" style="stroke:none"/><path class="pl" d="M-5 262V${Y - H}H${X}V${Y - R}A${R} ${R} 0 0 0 ${X + R} ${Y}H630V262"/></g>
    <g class="lai"><path class="pl" d="M${x} ${Y - b}A${b} ${b} 0 0 1 ${x + b} ${Y}H${x + 300}V-6H${x}Z"/><path d="M${x} ${Y - b}A${b} ${b} 0 0 1 ${x + b} ${Y}H${x + 300}V-6H${x}Z" fill="url(#cgA)"/></g>
    ${dec > .5 ? `<path d="M${X} ${Y - H}V${Y - R}M${X} ${Y - H}" class="ef" stroke-width="3"/><path class="ef" stroke-width="2" d="M${X} 24H${x}M${X} 16V${Y - H}"/><text x="${x + 10}" y="29" font-size="${fz}" class="te">vide de ${K.fr(dec / u, 2)} mm</text>` : ''}
    <text x="${pt ? 72 : 22}" y="${Y - H + 44}" font-size="${fz}">épaulement</text><text x="${pt ? 72 : 22}" y="${Y - H + (pt ? 70 : 65)}" font-size="${fz}">Ø 25</text><text x="${x + (pt ? 60 : 118)}" y="84" font-size="${fz}">bague intérieure</text><text x="${x + (pt ? 60 : 118)}" y="${pt ? 110 : 105}" font-size="${fz}">arrondi 0,6 mm</text><text x="${X + (pt ? 40 : 130)}" y="236" font-size="${fz}">arbre, congé ${K.fr(r, 1)} mm</text>
    <text x="${pt ? 72 : 22}" y="34" font-size="${pt ? 19 : 20}" style="fill:var(--${dec > .5 ? 'no' : 'ok'})">${dec > .5 ? 'La bague ne touche plus' : 'La bague est plaquée'}</text>`; };
  K.slider($('#cgc'), { lab: 'Congé de l’arbre', min: .2, max: 1.2, step: .1, val: .4, fmt: x => K.fx(x, 1) + '\u00a0mm', on: x => { r = x; des(); } }); K.size(s, des); des();
};
}
