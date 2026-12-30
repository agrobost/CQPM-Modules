/* page.js — le plan du cours, les adresses, l'accueil et sa grande vue 3D, la page d'un chapitre.
   Adresses : #accueil, #<chapitre>, #<chapitre>-<n> (sa n-ième section), #memo, #logiciels, #lexique, #sources. */
{
const { $, $$, fr, Horloge, calme, nuit } = B;
const PARTIES = [
  { id: 'cao', n: 'CAO', t: 'Donner la forme. Un modèle 3D juste, facile à modifier, dont sortent les plans et les fichiers.', ch: ['maquette', 'esquisse', 'fonctions', 'arbre', 'assemblage', 'plan', 'echange'] },
  { id: 'simulation', n: 'Simulation', t: 'Vérifier avant de fabriquer. Un calcul par éléments finis, et surtout comment savoir s\'il est crédible.', ch: ['etudes', 'elements', 'calcul', 'maillage', 'resultats', 'confiance', 'mouvement'] },
  { id: 'pdm', n: 'PDM', t: 'Ne jamais fabriquer la mauvaise version. Un coffre, des règles, et une trace de chaque décision.', ch: ['coffre', 'versions', 'cycle', 'nomenclature', 'modification', 'plm'] }
];
const ORDRE = PARTIES.flatMap(p => p.ch), CH = window.CHAPITRES, partie = id => PARTIES.find(p => p.ch.includes(id));

/* ---------- la grande vue de l'accueil : cinq états de la même pièce ---------- */
const ETATS = [['Esquisse', 'des traits et des règles'], ['Volume', 'une pièce exacte'], ['Maillage', 'des petits morceaux'], ['Contraintes', 'ce que l\'effort lui fait'], ['Révision B', 'validée, rangée']];
const heros = r => {
  const el = $('.vue', r), P = $$('.pas button', r); let i = -1, pose = () => {}, t0 = 0, main = false;
  const va = k => { i = k; t0 = 0; P.forEach((b, j) => b.setAttribute('aria-pressed', j === k)); pose(k); };
  P.forEach((b, j) => b.onclick = () => { main = true; va(j); }); va(1);
  V3.vue(el, { az: 32, el: 30, R: 47, W: 62, c: [0, 21, 0], manege: 5, repli: 'heros', alt: 'La patte du vantail : une semelle à quatre trous et une oreille percée, à tourner' }, v => {
    const { k, T } = v, S = SOL, fer = PATTE.objet(k), esq = k.groupe(), couleur = '#' + B.rvb('enc').map(x => Math.round(x).toString(16).padStart(2, '0')).join('');
    const c = PATTE.contour(PATTE.DEF, 7).map(([x, y]) => [x, y, 0]); esq.add(k.traits(S.ligne(c, 1), couleur, 3), k.traits(S.ligne(S.rond(6, 0, 33).map(([x, y]) => [x, y, 0]), 1), couleur, 3), k.traits([-62, 0, 0, 62, 0, 0, 0, -8, 0, 0, 62, 0], couleur, 1.2, { op: .55, tirets: 13 }), k.traits([17, 33, 0, 17, 60, 0, -17, 33, 0, -17, 60, 0, -17, 57, 0, 17, 57, 0, 0, 33, 0, -34, 33, 0, -32, 0, 0, -32, 33, 0], '#36b765', 1.6), k.traits(S.ligne(S.rect(100, 60).map(([x, z]) => [x, 0, z]), 1), couleur, 1.6, { op: .4 }));
    v.scene.add(fer, esq); let carte = null, filet = null, vm = 110;
    PATTE.calcul().then(D => { const C = D.B, G = new T.BufferGeometry(), n = C.tri.length, pos = new Float32Array(n * 3), val = new Float32Array(n), dep = new Float32Array(n * 3), { dep: d, vm: s } = PATTE.combine(C.cas.vis, 3258.6, 521.4); for (let a = 0; a < n; a++) { const q = C.tri[a]; for (let j = 0; j < 3; j++) { pos[a * 3 + j] = C.pos[q * 3 + j]; dep[a * 3 + j] = d[q * 3 + j]; } val[a] = s[q]; } const G2 = k.geo(pos, 30); carte = k.carte(G2, val, dep); carte.u.mx.value = vm; const E = new Set(), L = []; for (let a = 0; a < n; a += 3) for (let j = 0; j < 3; j++) { const x = C.tri[a + j], y = C.tri[a + (j + 1) % 3], h = x < y ? x * 65536 + y : y * 65536 + x; if (!E.has(h)) { E.add(h); L.push(...C.pos.slice(x * 3, x * 3 + 3), ...C.pos.slice(y * 3, y * 3 + 3)); } } filet = k.traits(L, '#101a2a', .9, { op: .75 }); v.scene.add(carte, filet); pose(i); }).catch(() => {});
    const F = k.fl3([0, 33, 0], [44, 40, 0], 'effort', 1.8); F.position.y = 33; v.scene.add(F);
    const amb = S.rond(8, 38, 19, 32);
    pose = e => { esq.visible = e === 0; fer.visible = e === 1 || e === 4 || (e > 1 && !carte); if (carte) { carte.visible = e === 2 || e === 3; filet.visible = e === 2; carte.u.fond.value = e === 2 ? 1 : 0; } F.visible = e === 3; v.mots(e === 0 ? [{ t: '34', p: [0, 57, 0], dy: -4, ligne: 0, cl: 'fi' }, { t: '33', p: [-32, 16, 0], dx: -16, ligne: 0, cl: 'fi', a: 'end' }, { t: 'Ø 12', p: [4.2, 37.2, 0], dx: 46, dy: -30, cl: 'fi' }] : e === 3 ? [{ t: '3 300 N', p: [44, 40, 0], dy: -26, ligne: 0, cl: 'ef gros' }, { t: '124 MPa', p: [-17.3, 12.9, 3.6], dx: -60, dy: -64, cl: 'gros' }] : e === 4 ? [{ t: 'MP-014, révision B', p: [0, 50, 3.5], dx: 34, dy: -34, cl: 'fi gros' }] : e === 1 ? [{ t: 'Acier S235, 391 g', p: [-50, 3.5, 30], dx: -6, dy: 82, a: 'start' }] : [{ t: '24 032 éléments', p: [-50, 3.5, 30], dx: -6, dy: 82, a: 'start' }]); };
    v.anime(dt => { if (carte && i === 3) carte.u.amp.value = calme.matches ? 250 : 125 * (1 - Math.cos(t0 * 2)); if (!main && !calme.matches) { t0 += dt; if (t0 > 5) va((i + 1) % 5); } else t0 += dt; return true; }); pose(i);
  });
};
const vignette = id => `<span class="im"><img src="images/${id}.webp" alt="" loading="lazy" width="640" height="400"></span>`;
const accueil = r => {
  r.innerHTML = fr(`<div class="hero"><div class="cadre"><div><h1 tabindex="-1">CAO, simulation et PDM</h1><p class="ch">Une seule pièce, suivie du premier trait à la version validée. Tu la dessines, tu la calcules, puis tu la ranges pour que personne ne fabrique la mauvaise.</p><p><a class="bt" href="#${ORDRE[0]}">Commencer par le modèle 3D</a></p></div><div id="heros"></div>
<ol class="pas" style="margin-bottom:0">${ETATS.map(([a, b]) => `<li><button type="button"><b>${a}</b><small>${b}</small></button></li>`).join('')}</ol></div></div>
<div class="cadre"><ul class="cle"><li><b>Dans toutes les vues</b></li>${[['lit', 'libre, peut encore bouger'], ['act', 'en cours'], ['fit', 'fixé ou validé'], ['ert', 'problème'], ['eft', 'effort']].map(([c, t]) => `<li><i style="background:var(--${c})"></i>${t}</li>`).join('')}<li><i class="arc"></i>contrainte dans la matière</li></ul>
${PARTIES.map(p => `<section class="partie" id="${p.id}"><header><h2>${p.n}</h2><p>${p.t}</p></header><ol class="grille">${p.ch.filter(c => CH[c]).map(c => `<li><a class="carte" href="#${c}">${vignette(c)}<span><h3><span>${ORDRE.indexOf(c) + 1}</span>${CH[c].n}</h3><p>${CH[c].r}</p></span></a></li>`).join('')}</ol></section>`).join('')}</div>`);
  const d = $('#heros', r); d.className = 'vue'; heros(r);
};

/* ---------- un chapitre ---------- */
const sommaire = id => `<nav class="som" aria-label="Sommaire du cours"><details${matchMedia('(min-width:1080px)').matches ? ' open' : ''}><summary>Sommaire</summary>${PARTIES.map(p => `<b>${p.n}</b><ol>${p.ch.filter(c => CH[c]).map(c => `<li><a href="#${c}"${c === id ? ' aria-current="page"' : ''}><span>${ORDRE.indexOf(c) + 1}</span>${CH[c].n}</a></li>`).join('')}</ol>`).join('')}</details></nav>`;
const chapitre = (r, id) => {
  const c = CH[id], i = ORDRE.indexOf(id), L = ORDRE.filter(x => CH[x]), j = L.indexOf(id), av = L[j - 1], ap = L[j + 1];
  r.innerHTML = fr(`<div class="cadre page">${sommaire(id)}<article><h1 tabindex="-1">${c.t}</h1><p class="intro">${c.intro}</p>
${c.S.map((s, n) => `<section class="sec${s.large ? ' large' : ''}${s.o ? '' : ' large seule'}" id="${id}-${n + 1}"><div class="tx"><h2>${s.t}</h2>${s.h}</div>${s.o ? `<div class="ou" data-o="${s.o}" data-n="${n}"></div>` : ''}${s.b ? `<div class="bas">${s.b}</div>` : ''}</section>`).join('')}
<div class="fin"><div><h2>À retenir</h2><ul>${c.retenir.map(x => `<li>${x}</li>`).join('')}</ul></div><div><h2>Pour ton rapport</h2>${c.rapport}${c.liens ? `<h2 style="margin-top:1em">Pour aller plus loin</h2><ul>${c.liens.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul>` : ''}</div></div>
<nav class="suiv" aria-label="Chapitres voisins">${av ? `<a href="#${av}"><small>Chapitre ${j}</small>${CH[av].n}</a>` : '<a href="#accueil"><small>Retour</small>Tout le cours</a>'}${ap ? `<a href="#${ap}"><small>Chapitre ${j + 2}</small>${CH[ap].n}</a>` : '<a href="#memo"><small>Pour finir</small>Le mémo</a>'}</nav></article></div>`);
  $$('[data-o]', r).forEach(e => { const f = window.OUTILS[e.dataset.o]; try { f ? f(e, c.S[e.dataset.n].s) : e.insertAdjacentHTML('beforeend', `<p class="dit ko">${e.dataset.o}</p>`); } catch (x) { console.error(e.dataset.o, x); } });
};

/* ---------- adresses ---------- */
window.PLAN = { PARTIES, ORDRE, partie };
window.PAGES = window.PAGES || {};
const va = () => {
  const h = decodeURIComponent(location.hash.slice(1) || 'accueil'), m = h.match(/^(.+)-(\d+)$/), id = m && CH[m[1]] ? m[1] : h, r = $('#contenu'), pg = window.PAGES[id];
  let nav = 'accueil', ti = 'CAO, simulation et PDM';
  if (va.id === id && CH[id] && m) { const s = document.getElementById(h); s && s.scrollIntoView({ behavior: calme.matches ? 'auto' : 'smooth' }); return; }
  Horloge.vide(); va.id = id;
  if (CH[id]) { chapitre(r, id); ti = CH[id].n + ', CAO, simulation et PDM'; } else if (pg) { nav = id; pg.f(r); ti = pg.n + ', CAO, simulation et PDM'; } else { accueil(r); va.id = 'accueil'; }
  document.title = ti; $$('.haut nav a').forEach(a => { const on = a.hash === '#' + nav; on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  const cible = document.getElementById(h); if (cible && h !== 'accueil' && (m || !CH[id])) cible.scrollIntoView(); else if (va.deja) { scrollTo(0, 0); $('h1', r)?.focus({ preventScroll: true }); } va.deja = 1;
};
nuit.addEventListener('change', () => { va.id = null; va(); });
addEventListener('hashchange', va); addEventListener('DOMContentLoaded', va);
}
