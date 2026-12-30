/* page.js — les adresses, le lecteur d'animations, l'accueil du module, les familles et les fiches.
   Adresses : #accueil, #<procédé>, #f-<famille>, #g-<geste>, puis les pages d'outils inscrites dans PAGES par les autres fichiers. */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PP = window.PROCEDES, PID = Object.fromEntries(PP.map(p => [p.id, p])), FA = window.FAMILLES, GE = window.GESTES, MO = window.MOTS;
const calme = matchMedia('(prefers-reduced-motion:reduce)');
/* espaces insécables et apostrophes : on écrit simplement dans les fiches, la page corrige */
const UN = 'mm|cm|m|km|µm|nm|°C|°|%|kg|g|t|N|kN|MPa|GPa|bar|HRC|kHz|V|A|h|s|min|€|pièces|heures|tr/min|g/min|m/min|m/s|tonnes|ampères';
const fr = s => typeof s !== 'string' ? s : s.replace(/'/g, '’').replace(/ ([;:!?»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(new RegExp(`(\\d) (?=(${UN})(?![\\wà-ÿ]))`, 'g'), '$1\u00a0').replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u202f').replace(/\b(Ø|IT|Ra|environ|M) (?=\d)/g, '$1\u00a0');
const tout = o => typeof o === 'string' ? fr(o) : Array.isArray(o) ? o.map(tout) : o;
PP.forEach(p => { ['n', 'a', 'q', 'ex', 'oui', 'non', 'be'].forEach(k => p[k] = tout(p[k])); p.s = p.s.map(([t, x]) => [t, fr(x)]); p.c = (p.c || []).map(([a, b, c]) => [fr(a), fr(b), c]); p.cf = (p.cf || []).map(([i, x]) => [i, fr(x)]); p.li = (p.li || []).map(([h, x]) => [h, fr(x)]); });
Object.values(FA).forEach(f => { f.n = fr(f.n); f.t = fr(f.t); f.ch = f.ch.map(([a, b, c]) => [fr(a), b, fr(c)]); }); GE.forEach(g => { g.t = fr(g.t); });
document.body.insertAdjacentHTML('afterbegin', window.K.DEFS);

/* Le moteur : une seule horloge pour toutes les animations visibles. Une animation = { el, p, t, s, joue, vite, sur } */
const Film = (() => {
  const L = new Set(); let av = 0, tour = 0;
  const io = new IntersectionObserver(E => E.forEach(e => { const f = e.target._f; if (f && !f.v3) f.vu = e.isIntersecting; }), { rootMargin: '60px' });
  const peint = f => { const d = f.p.d, k = Math.min(1, f.t); try { if (f.v3) f.v3(); else f.el.innerHTML = f.p.dessin(k, f.s === undefined ? k * d : f.s); } catch (e) { console.error(f.p.id, e); f.joue = false; } f.sur && f.sur(k); };
  const image = h => { const dt = Math.min(.1, (h - av) / 1000); av = h; tour++; const V = [...L].filter(f => f.joue && f.vu && f.el.isConnected);
    let petits = 0; const M = V.filter(f => f.mini); V.forEach(f => { f.t += dt * f.vite / f.p.d; f.s += dt * f.vite; if (f.t > 1 + 1.3 / f.p.d) { f.t = 0; f.s = 0; } });
    V.filter(f => !f.mini).forEach(peint); const n = Math.min(M.length, 3); for (let i = 0; i < n; i++) peint(M[(tour * 3 + i) % M.length]);
    requestAnimationFrame(image); };
  requestAnimationFrame(h => { av = h; image(h); });
  return {
    pose(el, id, o = {}) { const p = PID[id], f = { el, p, t: o.t ?? p.v ?? .5, vite: 1, vu: false, joue: !calme.matches && !o.fixe, ...o }; f.s = f.t * p.d; el._f = f; L.add(f); io.observe(el); peint(f); return f; },
    peint, vide() { L.forEach(f => io.unobserve(f.el)); L.clear(); }
  };
})();
const scene = (id, o = '') => `<svg class="sc" viewBox="0 0 480 300" data-f="${id}" ${o}></svg>`;
const vig = id => `<span class="vig">${scene(id, 'aria-hidden="true"')}</span>`;
const anime = (r, o) => $$('svg[data-f]', r).forEach(e => { if (!e._f) Film.pose(e, e.dataset.f, { mini: true, ...o, ...(e.dataset.fixe ? { fixe: true } : {}) }); });
/* une ligne avec l'image d'un procédé */
const carte = (id, tx) => { const p = PID[id]; return `<a class="pr" href="#${id}"><span class="vig">${scene(id, 'aria-hidden="true" data-fixe="1"')}</span><span><b>${p.n}</b><small>${tx ?? p.q}</small></span></a>`; };
const lien = id => `<a href="#${id}">${PID[id].n}</a>`;

/* ---------- accueil ---------- */
const MUR = ['fraisage', 'injection', 'laser', 'rotomoulage', 'mig-mag', 'edm-fil', 'pliage', 'cire-perdue', 'fusion-laser', 'emboutissage', 'enroulement', 'verre-souffle'];
const CLE = [['p', 'la pièce'], ['h', 'chaud, fondu, énergie'], ['o', 'l’outil, le moule'], ['a', 'matière ajoutée'], ['e', 'eau, air, gaz'], ['m', 'le mouvement']];
const plat = s => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/[’'-]/g, ' ');
const INDEX = PP.map(p => ({ p, n: plat(p.n), a: plat(p.a), r: plat([p.q, p.ex, p.oui, FA[p.f].n].flat().join(' ')) }));
const VIDES = new Set('de du des la le les a au aux un une avec par en et d l pour dans sur'.split(' '));
const cherche = q => { const M = plat(q).split(/\s+/).filter(m => m && !VIDES.has(m)).map(m => m.replace(/(es|s|e)$/, '')).filter(m => m.length > 1); if (!M.length) return null; return INDEX.map(x => { let s = 0; for (const m of M) { const re = new RegExp('\\b' + m.replace(/[^a-z0-9]/g, '')); const k = re.test(x.n) ? 12 : re.test(x.a) ? 8 : re.test(x.r) ? 2 : 0; if (!k) return null; s += k; } return { p: x.p, s: s + (x.p.k ? 1 : 0) + (x.n.startsWith(plat(q)) ? 10 : 0) }; }).filter(Boolean).sort((a, b) => b.s - a.s).map(x => x.p); };
const famille = k => { const f = FA[k]; return `<div class="fam" id="bloc-${k}">${vig(f.v)}<div><h3><a href="#f-${k}">${f.n}</a></h3><p>${f.t}</p></div><ul class="pl">${PP.filter(p => p.f === k).map(p => `<li><a href="#${p.id}"${p.k ? ' class="k"' : ''}>${p.n}</a></li>`).join('')}</ul></div>`; };
const accueil = (r, geste) => {
  r.innerHTML = `<div class="hero"><div class="cadre"><div><h1 tabindex="-1">Procédés de fabrication</h1><p>${PP.length} façons de faire une pièce, montrées en animation. Clique sur une machine, ou cherche un nom.</p>
<div class="cher"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15.500 15.500L21 21"/></svg><label class="cache" for="q">Chercher un procédé</label><input id="q" type="search" placeholder="Frittage, laser, bouteille, soudure…" autocomplete="off"></div></div>
<div class="mur">${MUR.map(i => `<a href="#${i}">${scene(i, 'aria-hidden="true"')}<span>${PID[i].n}</span></a>`).join('')}</div></div></div>
<div class="cadre"><ul class="cle"><li><b>Dans tous les dessins</b></li>${CLE.map(([c, t]) => `<li><i style="background:${window.K.C[c]}"></i>${t}</li>`).join('')}</ul><p class="mu" style="margin:14px 0 0"><i class="pt1"></i>${PP.filter(p => p.k).length} procédés à connaître d’abord. Les autres viendront avec les projets.</p><p class="mu" style="margin:6px 0 0"><b class="tr">3D</b>${Object.keys(window.VUES3D || {}).length} machines à faire tourner au doigt : ${Object.keys(window.VUES3D || {}).map(lien).join(', ')}.</p>
<div id="trouve" aria-live="polite"></div><div id="tous">${GE.map(g => `<section class="geste" id="g-${g.id}"><h2>${g.n}</h2><p>${g.t}</p>${g.f.map(famille).join('')}</section>`).join('')}</div></div>`;
  $$('.mur .sc', r).forEach(e => e.parentNode.classList.add('vig')); anime($('.mur', r)); $$('.fam .sc', r).forEach(e => Film.pose(e, e.dataset.f, { mini: true }));
  const q = $('#q', r), T = $('#trouve', r), dv = () => { const R = cherche(q.value); $('#tous', r).hidden = !!R; $$('.sc', T).forEach(e => e._f && (e._f.joue = false)); T.innerHTML = !R ? '' : R.length ? `<h2 style="margin-top:26px">${R.length} procédé${R.length > 1 ? 's' : ''} pour «\u00a0${q.value.replace(/[<>&]/g, '')}\u00a0»</h2><ul class="res">${R.slice(0, 30).map(p => `<li>${carte(p.id)}</li>`).join('')}</ul>` : `<h2 style="margin-top:26px">Rien pour «\u00a0${q.value.replace(/[<>&]/g, '')}\u00a0»</h2><p>Essaie un autre mot : le nom d’une pièce (bouteille, vis, carter), d’une matière ou d’un geste (plier, souder).</p>`; anime(T); sessionStorage.setItem('procedes-fabrication-recherche', q.value); };
  q.value = geste ? '' : sessionStorage.getItem('procedes-fabrication-recherche') || ''; if (q.value) dv(); q.addEventListener('input', dv);
};

/* ---------- une famille ---------- */
const pageFamille = (r, k) => { const f = FA[k], g = GE.find(x => x.f.includes(k)), L = PP.filter(p => p.f === k);
  r.innerHTML = `<div class="cadre"><p class="fil"><a href="#accueil">Procédés</a> / <a href="#g-${g.id}">${g.n}</a></p><h1 tabindex="-1">${f.n}</h1><p class="chapo">${f.t}</p>
<h2 style="margin:26px 0 .5em">Lequel prendre</h2><table class="aide"><tbody>${f.ch.map(([b, ids, w]) => `<tr><th scope="row">${b}</th><td>${ids.map(lien).join(' ou ')}${w ? `<br><small class="mu">${w}</small>` : ''}</td></tr>`).join('')}</tbody></table>
<h2>Les ${L.length} procédés</h2><ul class="res">${L.map(p => `<li>${carte(p.id)}</li>`).join('')}</ul></div>`; anime(r); };

/* ---------- le lecteur ---------- */
const PLAY = '<path d="M7 4l13 8-13 8z"/>', PAUSE = '<path d="M6 4h4.500v16H6zM13.500 4H18v16h-4.500z"/>';
const lecteur = (r, id, o = {}) => { const p = PID[id];
  r.innerHTML = `<div class="vue">${scene(id, `role="img" aria-label="${(p.n + ' : ' + p.q).replace(/"/g, '')}"`)}</div><div class="com"><button class="rond" aria-label="Lecture ou pause"><svg viewBox="0 0 24 24" aria-hidden="true"></svg></button><input type="range" min="0" max="1000" step="5" aria-label="Avancer dans l’animation"><button class="pet" aria-pressed="false">Ralenti</button></div>${o.court ? '' : `<ol class="eta">${p.s.map(([, x]) => `<li><button>${x}</button></li>`).join('')}</ol>`}`;
  const b = $('.rond', r), c = $('input', r), e = $$('.eta button', r), ra = $('.pet', r); let cur = -1;
  const ic = () => { b.firstChild.innerHTML = f.joue ? PAUSE : PLAY; b.setAttribute('aria-label', f.joue ? 'Mettre en pause' : 'Lancer l’animation'); };
  const sur = k => { if (document.activeElement !== c || f.joue) c.value = k * 1000; let i = 0; p.s.forEach(([t], j) => { if (k >= t - .001) i = j; }); if (i !== cur) { cur = i; e.forEach((x, j) => j === i ? x.setAttribute('aria-current', 'step') : x.removeAttribute('aria-current')); } };
  const f = Film.pose($('.sc', r), id, { t: calme.matches ? p.v ?? .5 : 0, sur });
  b.onclick = () => { f.joue = !f.joue; if (f.joue && f.t >= 1) { f.t = 0; f.s = 0; } ic(); o.lie && o.lie(f); };
  c.oninput = () => { f.joue = false; f.t = c.value / 1000; f.s = f.t * p.d; Film.peint(f); ic(); o.lie && o.lie(f); };
  ra.onclick = () => { f.vite = f.vite === 1 ? .4 : 1; ra.setAttribute('aria-pressed', f.vite !== 1); if (!f.joue) { f.joue = true; ic(); } o.lie && o.lie(f); };
  e.forEach((x, i) => x.onclick = () => { f.t = p.s[i][0] + .001; f.s = f.t * p.d; if (calme.matches) { f.t = Math.min(1, (p.s[i][0] + (p.s[i + 1] || [1])[0]) / 2); f.s = f.t * p.d; } Film.peint(f); });
  ic(); return f; };

/* ---------- une fiche ---------- */
const sourceDe = k => k.startsWith('wk:') ? ['Wikipédia (en), « ' + decodeURIComponent(k.slice(3)).replace(/_/g, ' ') + ' »', 'https://en.wikipedia.org/wiki/' + k.slice(3)] : window.SOURCES[k];
const niveaux = (n, on) => `<div class="niv" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i${on(i) ? ' class="on"' : ''}></i>`).join('')}</div>`;
const QN = { u: 'l’unité', p: 'petite série', m: 'moyenne série', g: 'grande série' }, qtes = q => q.length === 1 ? MO.qt[q][0].toLowerCase() : `de ${q[0] === 'u' ? QN.u : 'la ' + QN[q[0]]} à la ${QN[q.slice(-1)]}`;
const LQ = 'upmg', dec = x => String(x).replace('.', ',');
const plaque = p => { const S = []; const note = k => (k || '').split(/\s+/).filter(Boolean).map(x => { let i = S.indexOf(x); if (i < 0) { S.push(x); i = S.length - 1; } return `<sup><a href="#sources" data-saut aria-label="source ${i + 1}">${i + 1}</a></sup>`; }).join('');
  const forme = !['assemblage', 'thermique', 'surfaces'].includes(p.f), q = p.qt.split(''); const L = [];
  L.push(['Matières', p.m.split(' ').map(x => MO.m[x]).join(', ')]);
  if (forme) L.push(['Formes', p.fo.split(' ').map(x => MO.fo[x]).join(' ; ')]);
  L.push(['Quantité', niveaux(4, i => q.includes(LQ[i])) + qtes(p.qt)]);
  if (forme) L.push(['Précision', niveaux(4, i => i < p.px) + `${MO.px[p.px][0].toLowerCase()} : ${MO.px[p.px][1]}`]);
  L.push(['Outillage', MO.ou[p.ou]]);
  if (p.ra) L.push(['Rugosité Ra', `${dec(p.ra[0])} à ${dec(p.ra[1])} µm`.replace(/ µm/, '\u00a0µm') + note(p.src.split(' ').includes('etb') ? 'etb' : p.src.split(' ')[0])]);
  p.c.forEach(([a, b, c]) => { const x = L.find(l => l[0] === a || l[0] === a + 's'); x ? x[1] += `<br>${b}${note(c)}` : L.push([a, b + note(c)]); });
  (p.src || '').split(/\s+/).filter(x => x && x !== 'gen').forEach(x => { if (!S.includes(x)) S.push(x); });
  return [`<aside class="plaque" aria-label="Fiche de la machine"><h2>${p.n}</h2><dl>${L.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></aside>`, S]; };
const li = (L, k) => `<ul class="lis ${k}">${L.map(x => `<li>${x}</li>`).join('')}</ul>`;
const fiche = (r, id) => { const p = PID[id], F = PP.filter(x => x.f === p.f), i = F.indexOf(p), [pl, S] = plaque(p), av = F[i - 1], ap = F[i + 1];
  r.innerHTML = `<div class="cadre"><p class="fil"><a href="#accueil">Procédés</a> / <a href="#f-${p.f}">${FA[p.f].n}</a></p><h1 tabindex="-1">${p.n}</h1>${p.a ? `<p class="autres">Aussi appelé : ${p.a}</p>` : ''}<p class="chapo">${p.q}</p>
<div class="lect" id="lecteur"></div>
<div class="corps"><div>${p.ex ? `<section><h2>On fabrique ainsi</h2><p style="font-size:18px">${p.ex}.</p></section>` : ''}
<section class="duo"><div><h2>Ses atouts</h2>${li(p.oui, 'o')}</div><div><h2>Ses limites</h2>${li(p.non, 'n')}</div></section>
<section><h2>Quand tu dessines la pièce</h2>${li(p.be, 'b')}${p.li.length ? `<p>À lire aussi : ${p.li.map(([h, t]) => `<a href="../${h}">${t}</a>`).join(', ')}.</p>` : ''}</section></div>
<div>${pl}</div></div>
${p.cf.length ? `<h2 style="margin-top:22px">À ne pas confondre</h2><ul class="res" style="margin-bottom:20px">${p.cf.map(([k, t]) => `<li>${carte(k, t)}</li>`).join('')}</ul><p><a class="bt" href="#comparer/${id}/${p.cf[0][0]}">Comparer ${p.n} et ${PID[p.cf[0][0]].n}</a></p>` : ''}
${S.length ? `<div class="srcs" id="sources"><b>Sources</b><ol>${S.map(k => { const s = sourceDe(k); return `<li>${s ? `<a href="${s[1]}">${s[0]}</a>` : k}</li>`; }).join('')}</ol></div>` : ''}
<nav class="suiv" aria-label="Dans la famille">${av ? `<a href="#${av.id}">${av.n}</a>` : `<a href="#f-${p.f}">${FA[p.f].n}</a>`}${ap ? `<a href="#${ap.id}">${ap.n}</a>` : `<a href="#f-${p.f}">Toute la famille</a>`}</nav></div>`;
  const f = lecteur($('#lecteur', r), id); anime(r); if (window.VUES3D && window.VUES3D[id]) window.bouton3D($('.vue', r), id, f);
  $$('[data-saut]', r).forEach(a => a.onclick = e => { e.preventDefault(); $('#sources', r).scrollIntoView({ block: 'center', behavior: calme.matches ? 'auto' : 'smooth' }); }); };

/* ---------- adresses ---------- */
window.PAGES = window.PAGES || {};
window.PF = { $, $$, PP, PID, FA, GE, MO, fr, tout, Film, scene, vig, anime, carte, lien, lecteur, niveaux, LQ, dec, li, sourceDe, calme, cherche, qtes };
const va = () => { const [h, ...x] = decodeURIComponent(location.hash.slice(1) || 'accueil').split('/'), r = $('#contenu'); Film.vide(); window.quitter && window.quitter(); window.quitter = null;
  const geste = h.startsWith('g-'), pg = window.PAGES[h]; let nav = 'accueil', ti = 'Procédés de fabrication';
  if (PID[h]) { fiche(r, h); ti = PID[h].n + ', procédés de fabrication'; } else if (h.startsWith('f-') && FA[h.slice(2)]) { pageFamille(r, h.slice(2)); ti = FA[h.slice(2)].n + ', procédés de fabrication'; } else if (pg) { nav = h; pg.f(r, x); ti = pg.n + ', procédés de fabrication'; } else accueil(r, geste);
  document.title = ti; $$('.haut nav a').forEach(a => { const on = a.hash === '#' + nav; on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); if (on) { const n = a.parentNode; n.scrollLeft = a.offsetLeft - n.offsetLeft - 60; } });
  if (geste && document.getElementById(h)) document.getElementById(h).scrollIntoView(); else if (va.deja) { scrollTo(0, 0); $('h1', r)?.focus({ preventScroll: true }); } va.deja = 1; };
addEventListener('hashchange', va); addEventListener('DOMContentLoaded', va);
}
