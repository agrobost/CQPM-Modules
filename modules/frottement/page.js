/* page.js — navigation, panneau, réglages, exercices, quiz et mémo */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const CH = window.CHAPITRES, EX = window.EXERCICES, QZ = window.QUIZ;

/* ---------- formules ---------- */
const mac = { '\\cP': '\\htmlClass{P}{#1}', '\\cR': '\\htmlClass{R}{#1}', '\\cT': '\\htmlClass{T}{#1}', '\\cF': '\\htmlClass{F}{#1}', '\\cS': '\\htmlClass{S}{#1}', '\\cX': '\\htmlClass{X}{#1}', '\\res': '\\htmlClass{res}{\\mathbf{#1}}' }, memo = {};
const tex = (s, d) => { s = s.replace(/°/g, '^{\\circ}').replace(/\\text\{([^{}]*·[^{}]*)\}/g, (_, a) => '\\text{' + a.split('·').join('}{\\cdot}\\text{') + '}'); const k = (d ? 'D' : '') + s; if (k in memo) return memo[k]; if (!window.katex) return memo[k] = esc(s.replace(/\\[a-zA-Z]+|[{}]/g, ' ')); return memo[k] = katex.renderToString(s, { throwOnError: false, trust: true, strict: false, macros: { ...mac } }); };
/* texte avec $formules$ ; espaces insécables avant la ponctuation haute */
const txt = h => h.replace(/\$([^$]+)\$/g, (_, m) => tex(m)).replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/ %/g, '\u00a0%').replace(/(\d) (kg|N|mm|kN|W|tr|m)(?![a-zé])/g, '$1\u00a0$2');
const etroit = matchMedia('(max-width:859px)');
/* plusieurs formules sur téléphone : chacune tient sur une ligne */
const lignes = L => L.map(([s, v, suite]) => (etroit.matches && suite && v ? `<div><span class="l s">${tex(s + '=' + v)}</span></div>` : `<div><span class="l s">${tex(s)}</span>${v ? `<span class="l v">${tex(v)}</span>` : ''}</div>`)).join('');
/* une formule trop large est réduite, jamais coupée */
const ajuste = r => $$('.l', r).forEach(e => { e.style.transform = ''; e.style.height = ''; const p = e.parentElement.clientWidth, w = e.scrollWidth; if (w > p && p > 0) { const k = p / w; e.style.transform = `scale(${k})`; e.style.height = e.offsetHeight * k + 'px'; } });

/* ---------- mémoire du lecteur ---------- */
const CLE = 'frottement-2'; let sav = { vu: {}, exo: {}, quiz: null }; try { sav = { ...sav, ...JSON.parse(localStorage.getItem(CLE) || '{}') }; } catch (e) {} const garde = () => { try { localStorage.setItem(CLE, JSON.stringify(sav)); } catch (e) {} };

/* ---------- schéma ---------- */
const hud = { etat: $('#etat'), bulle: $('#bulle'), chrono: $('#chrono'), vue: $('#b-vue'), pause: $('#b-pause') }; let M = null, vueCam = null, tourne = false; const prm = {};
try { if (window.THREE && window.Moteur) M = new Moteur($('#scene'), { tex, tourne: b => { hud.vue.hidden = !b; if (b && !tourne) { tourne = true; bulle(); } }, boucle: b => { hud.pause.hidden = !b; }, note: v => { if (note !== v) { note = v; bulle(); } } }); } catch (e) { console.error(e); }
let note = null; if (!M || M.ko) $('#scene').insertAdjacentHTML('beforeend', '<p class="ko3d">La vue 3D ne peut pas s’afficher sur cet appareil. Le cours, les calculs et les exercices fonctionnent sans elle.</p>');
const bulle = () => { const t = note ? (note === 'f' ? 'Frottement agrandi pour être visible' : `Cône agrandi (φ réel : ${fr(+note.slice(1), 2)}°)`) : !tourne && M && !M.ko && Rt.v === 'ch' && Rt.c === 0 && Rt.e === 0 ? 'Fais glisser le schéma pour le tourner' : ''; hud.bulle.hidden = !t; hud.bulle.textContent = t; };
hud.vue.onclick = () => { M.vise(vueCam || {}); }; hud.pause.onclick = () => { M.pause = !M.pause; M.act = 20; hud.pause.setAttribute('aria-pressed', M.pause); hud.pause.setAttribute('aria-label', M.pause ? 'Lecture' : 'Pause'); $('.pa', hud.pause).hidden = M.pause; $('.le', hud.pause).toggleAttribute('hidden', !M.pause); $('.pa', hud.pause).style.display = M.pause ? 'none' : ''; $('.le', hud.pause).style.display = M.pause ? '' : 'none'; };
$('.le', hud.pause).style.display = 'none'; $('.le', hud.pause).removeAttribute('hidden');
/* réglages propres à chaque chapitre ; en entrant par un lien direct, on reprend les valeurs des étapes précédentes */
const cle = s => (Rt.v === 'ch' ? CH[Rt.c].id : Rt.v) + '/' + s, param = s => { const k = cle(s); if (!prm[k]) { prm[k] = { ...((window.SCHEMAS && SCHEMAS[s] && SCHEMAS[s].p) || {}) }; if (Rt.v === 'ch') for (const q of CH[Rt.c].et.slice(0, Rt.e)) if ((q.sch || CH[Rt.c].sch) === s) Object.assign(prm[k], q.s.p || {}); } return prm[k]; };
const scene = (sch, s, net) => { const p = param(sch); Object.assign(p, s.p || {}); if (s.deb) Object.assign(p, s.deb(p)); if (s.lie) Object.assign(p, s.lie(p)); note = null; vueCam = s.cam || {}; if (M && !M.ko) { M.ouvre(sch); M.etape({ on: { ...s.on, ...(s.voit ? s.voit(p) : {}) }, cam: s.cam, p }, net); } hud.chrono.hidden = true; return p; };
const chrono = v => { hud.chrono.hidden = !v || v.uni; if (v && !v.uni) hud.chrono.textContent = `${fr(v.t, 1)} s · ${fr(v.v, 1)} m/s`; };

/* ---------- routes ---------- */
let Rt = { v: 'accueil', c: 0, e: 0 }, tim = 0; const corps = $('#corps'), pied = $('#pied');
const fl = { g: '<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11.500 3.500L6 9l5.500 5.500"/></svg>', d: '<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.500 3.500L12 9l-5.500 5.500"/></svg>' };
const lit = () => { const h = location.hash.slice(1), m = h.match(/^(.*?)-(\d+)$/), n = m ? +m[2] - 1 : 0, id = m ? m[1] : h; if (id === 'exercices') return { v: 'exo', e: Math.min(Math.max(0, n), EX.length - 1) }; if (id === 'quiz') return { v: 'quiz', e: Math.min(Math.max(0, n), QZ.length) }; if (id === 'memo') return { v: 'memo' }; const c = CH.findIndex(x => x.id === id); return c >= 0 ? { v: 'ch', c, e: Math.min(Math.max(0, n), CH[c].et.length - 1) } : { v: 'accueil' }; };
const va = h => { if (location.hash === '#' + h) route(); else location.hash = h; };
function route(net) {
  const av = Rt; Rt = lit(); clearTimeout(tim); const at = Rt.v === 'ch' || Rt.v === 'exo' || Rt.v === 'quiz'; $('#v-accueil').hidden = Rt.v !== 'accueil'; $('#v-etape').hidden = !at; $('#v-memo').hidden = Rt.v !== 'memo'; $('#som').hidden = Rt.v === 'accueil';
  $$('.haut nav a').forEach(a => a.setAttribute('aria-current', a.hash === { exo: '#exercices', quiz: '#quiz', memo: '#memo' }[Rt.v])); $('#titre').textContent = Rt.v === 'ch' ? `${Rt.c + 1}. ${CH[Rt.c].t}` : { exo: 'Exercices', quiz: 'Quiz', memo: 'Fiche mémo' }[Rt.v] || 'Le frottement en mécanique';
  hud.etat.hidden = true; hud.bulle.hidden = true; hud.chrono.hidden = true; if (M) M.valeurs = true;
  if (Rt.v === 'accueil') accueil(); else if (Rt.v === 'memo') fiche(); else if (Rt.v === 'ch') etape(net); else if (Rt.v === 'exo') exo(net); else quiz(net);
  if (at) { corps.scrollTop = 0; if (av.v !== 'accueil' && !net) corps.focus({ preventScroll: true }); bulle(); }
}
addEventListener('hashchange', () => route());

/* ---------- accueil ---------- */
function accueil() { $('#tuiles').innerHTML = CH.map((c, i) => { const v = Math.min(1, (sav.vu[c.id] || []).length / c.et.length); return `<li><a href="#${c.id}-1"><span class="im${c.sch === 'pente' || c.sch === 'corde' ? ' nei' : ''}"><img src="vignettes/${c.id}.webp" alt="" width="360" height="240" loading="lazy"></span><u><i style="width:${v * 100}%"></i></u><b><i>${i + 1}</i>${c.c}</b></a></li>`; }).join(''); }

/* ---------- une étape de cours ---------- */
let E = null, Sch = '', P = null;
function reglages(e) {
  const R = REGLAGES[Sch] || {}, tr = (e.reg || []).length === 3, L = (e.reg || []).map(k => { const r = R[k]; return `<div class="reg"><label for="r-${k}"><span>${tr ? `<span class="lg">${txt(r.n)}</span><span class="ct">${txt((r.n.match(/\$[^$]+\$/) || [r.n])[0])}</span>` : txt(r.n)}</span><output id="o-${k}"></output></label><input type="range" id="r-${k}" data-k="${k}" min="${r.min}" max="${r.max}" step="${r.pas}"></div>`; }).join('');
  return L ? `<div class="regs n${e.reg.length}">${L}</div>` : '';
}
const ate = $('#v-etape'), large = matchMedia('(min-width:860px),(orientation:landscape) and (max-height:520px)');
corps.addEventListener('toggle', e => { cadre(); if (e.target.open) e.target.scrollIntoView({ block: 'nearest' }); }, true);
function cadre() { if (ate.hidden) return; if (large.matches) { ate.style.gridTemplateRows = ''; return; } const H = ate.clientHeight, p = pied.offsetHeight; corps.style.flex = 'none'; corps.style.height = 'auto'; const c = corps.scrollHeight; corps.style.flex = ''; corps.style.height = ''; const s = Math.round(Math.min(H * .54, Math.max(Math.min(200, H * .29), H - p - c - 1))); ate.style.gridTemplateRows = `${s}px minmax(0,1fr)`; }
function etape(net) {
  const c = CH[Rt.c]; E = c.et[Rt.e]; Sch = E.sch || c.sch; P = scene(Sch, E.s, net); const vu = sav.vu[c.id] = sav.vu[c.id] || []; if (!vu.includes(Rt.e)) { vu.push(Rt.e); garde(); }
  const e = E, so = e.src && SOURCES[e.src];
  corps.innerHTML = `<h2>${txt(e.t)}</h2><div class="txt">${txt(e.h)}</div>` + (e.choix ? `<div class="btns" id="choix">${e.choix.map((x, i) => `<button class="btn" data-i="${i}">${x[0]}</button>`).join('')}</div>` : '') + (e.f ? '<div class="fo" id="fo" aria-live="off"></div>' : '') + (e.fig ? '<div class="fig" id="fig"></div>' : '')
    + reglages(e) + (e.bas || e.act ? `<div class="btns" id="bas">${(e.bas || []).map((b, i) => `<button class="inter" data-i="${i}">${b.n}</button>`).join('')}${e.act ? `<button class="btn pl" id="act">${e.act[0]}</button>` : ''}</div>` : '')
    + (e.note ? `<p class="note">${txt(e.note)}</p>` : '') + (e.plus ? `<details><summary><span>${txt(e.plus[0])}</span></summary><div>${txt(e.plus[1])}${so ? `<p class="note">Source : <a href="${so[1]}">${so[0]}</a></p>` : ''}</div></details>` : so ? `<p class="note">Source : <a href="${so[1]}">${so[0]}</a></p>` : '') + (e.lien ? `<p class="note"><a href="${e.lien[1]}">${e.lien[0]}</a></p>` : '');
  $$('input[type=range]', corps).forEach(i => { i.oninput = () => { const r = REGLAGES[Sch][i.dataset.k], v = +i.value; change(r.met ? r.met(v) : { [i.dataset.k]: v }); }; });
  $$('#choix button', corps).forEach(b => { b.onclick = () => change(e.choix[b.dataset.i][1], true); });
  $$('#bas .inter', corps).forEach(b => { b.onclick = () => { const q = e.bas[b.dataset.i]; if (q.on) { const v = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', v); if (M) M.vois({ [q.on]: v ? 1 : 0 }); } else change({ [q.k]: P[q.k] >= .5 ? q.v[0] : q.v[1] }, true); }; if (e.bas[b.dataset.i].on) b.setAttribute('aria-pressed', 'false'); });
  const a = $('#act'); if (a) a.onclick = () => { hud.chrono.hidden = true; if (M) M.agit(e.act[1], chrono); };
  if (e.s.fait && M) M.agit(e.s.fait); if (e.s.puis) tim = setTimeout(() => { if (E === e) change(e.s.puis[1], true); }, net ? 60 : e.s.puis[0]);
  barre(c.et.length, Rt.e, i => `${c.id}-${i + 1}`, i => vu.includes(i), Rt.e ? `${c.id}-${Rt.e}` : Rt.c ? `${CH[Rt.c - 1].id}-${CH[Rt.c - 1].et.length}` : 'accueil', Rt.e < c.et.length - 1 ? [`${c.id}-${Rt.e + 2}`, 'Suivant'] : Rt.c < CH.length - 1 ? [`${CH[Rt.c + 1].id}-1`, `Chapitre ${Rt.c + 2}`] : ['exercices', 'Exercices'], 'Étape'); maj(true); cadre();
}
function change(p, doux) { Object.assign(P, p); if (E.s.lie) Object.assign(P, E.s.lie(P)); if (M && !M.ko) { M.regle({ ...P }, doux); if (E.s.voit) M.vois(E.s.voit(P)); } maj(); }
function maj(neuf) {
  const e = E, R = REGLAGES[Sch] || {}; (e.reg || []).forEach(k => { const r = R[k], i = $('#r-' + k), v = r.lit ? r.lit(P) : P[k]; if (neuf || document.activeElement !== i) i.value = v; const x = Math.min(Math.max(v, r.min), r.max); i.style.setProperty('--v', (x - r.min) / (r.max - r.min) * 100 + '%'); const t = r.f ? r.f(v) : fr(v, r.d || 0) + (r.u ? (r.u === '°' ? '' : '\u00a0') + r.u : ''); $('#o-' + k).textContent = t; i.setAttribute('aria-valuetext', t); });
  if (e.f) { const f = $('#fo'); f.innerHTML = lignes(e.f(P)); ajuste(f); } if (e.e) { const s = e.e(P); hud.etat.hidden = false; hud.etat.className = 'etat obs ' + s.c; hud.etat.textContent = txt(s.t); }
  if (e.fig) { const g = $('#fig'); g.innerHTML = e.fig === 'valeurs' ? `<div class="grille">${VALEURS.map(v => `<div><span>${v[0]}</span><b>${v[1]}</b></div>`).join('')}</div>` : FIGURES[e.fig](P, Math.max(280, Math.round(g.clientWidth))); }
  if (e.choix) $$('#choix button').forEach((b, i) => b.setAttribute('aria-pressed', Object.entries(e.choix[i][1]).every(([k, v]) => Math.abs(P[k] - v) < 1e-6))); (e.bas || []).forEach((q, i) => { if (q.k) $$('#bas .inter')[i].setAttribute('aria-pressed', P[q.k] >= .5); });
}
const valeurs = () => `<table>${VALEURS.map(v => `<tr><td>${v[0]}</td><td>${v[1]}<sup>${v[2]}</sup></td></tr>`).join('')}</table><p class="note" style="margin-top:8px">Ordres de grandeur : pour un vrai projet, prends la valeur du fournisseur. Sources : ${[1, 2, 3].map(i => `<sup>${i}</sup> <a href="${SOURCES[i][1]}">${SOURCES[i][0]}</a>`).join(', ')}.</p>`;
function barre(n, i, h, vu, pr, sv, mot) { pied.innerHTML = `<a class="btn pr" href="#${pr}" aria-label="Précédent">${fl.g}</a><div class="pas" role="group" aria-label="${mot} ${i + 1} sur ${n}">${n > 12 ? `<p>${mot} ${i + 1} sur ${n}</p>` : Array.from({ length: n }, (_, j) => `<a href="#${h(j)}" class="${vu(j) ? 'vu' : ''}" aria-current="${j === i}" aria-label="${mot} ${j + 1}"></a>`).join('')}</div>${sv ? `<a class="btn pl" href="#${sv[0]}">${sv[1]}${fl.d}</a>` : ''}`; }

/* ---------- exercices : l'énoncé reste en place, la correction avance une étape à la fois ---------- */
const rep = {}, pasv = {};
const juge = (x, t) => {
  const v = parseFloat(t.replace(/\s/g, '').replace(',', '.')), pr = (a, e) => Math.abs(v - a) <= Math.abs(a) * e;
  if (!isFinite(v)) return [0, 'Écris un nombre, par exemple 12,5.'];
  if (pr(x.v, x.tol || .012)) return [1, 'Juste !'];
  if (x.piege && pr(x.piege[0], .012)) return [0, x.piege[1]];
  if (x.u === 'N' && /kg/.test(x.h) && pr(x.v * .981, .004)) return [0, 'Presque : tu as pris g = 9,81. Ici, on prend g = 10.'];
  if (pr(x.v * 1000, .012) || pr(x.v / 1000, .012)) return [0, 'Bon calcul, mais regarde l’unité demandée.'];
  return [0, 'Pas encore. Relis l’énoncé ou ouvre la correction.'];
};
function exo(net) {
  const i = Rt.e, x = EX[i], N = x.pas.length, lien = `<a class="btn" href="#${x.ou}">Revoir le cours</a>`; E = null; pasv[i] = pasv[i] || 0; if (M) M.valeurs = false; scene(x.sch, x.s, net);
  corps.innerHTML = `<h2>${i + 1}. ${txt(x.t)}</h2><div class="txt">${txt(x.h)}</div><div class="zone" id="zr"></div>`; const z = $('#zr');
  const pas = (n, clic) => {
    pasv[i] = n; const q = n ? x.pas[n - 1] : null;
    if (M && !M.ko && (clic || n)) { const p = Object.assign({}, x.s.p, ...x.pas.slice(0, n).map(a => a[3] || {})); M.valeurs = n > 0; Object.assign(param(x.sch), p); M.regle(p, true); M.etape({ on: q ? q[2] : x.s.on, cam: q && q[2].cone ? { ...x.s.cam, cy: .12, h: 5.7 } : x.s.cam }, false); }
    if (!n) {
      z.innerHTML = `<form class="btns rep" id="fr"><label for="rep">Ta réponse</label><input id="rep" inputmode="decimal" autocomplete="off">${x.u ? `<span>${x.u}</span>` : ''}<button class="btn pl">Vérifier</button></form><p id="ver" role="status" hidden></p><div class="btns"><button class="btn" id="aide">Voir la correction</button>${lien}</div>${/kg/.test(x.h) ? '<p class="note">Prends g = 10 m/s².</p>' : ''}`;
      const c = $('#rep'), ver = $('#ver'); c.value = rep[i] || ''; c.oninput = () => { rep[i] = c.value; ver.hidden = true; };
      $('#fr').onsubmit = ev => { ev.preventDefault(); const [ok, t] = juge(x, c.value); ver.hidden = false; ver.textContent = t; ver.className = ok ? 'F' : 'T'; if (ok) { sav.exo[i] = 1; garde(); c.blur(); } cadre(); };
    } else {
      z.innerHTML = `<div class="fo" id="cor" role="status"><div><p class="ep"><b>${n} sur ${N}</b>${txt(q[0])}</p>${q[1].split('\\quad ').map(f => `<span class="l s">${tex(f)}</span>`).join('')}</div></div><div class="btns"><button class="btn" id="prec">${n > 1 ? 'Étape précédente' : 'Ma réponse'}</button>${n < N ? '<button class="btn pl" id="aide">Étape suivante</button>' : lien}</div>`;
      ajuste($('#cor')); $('#prec').onclick = () => pas(n - 1, 1); if (n === N) { sav.exo[i] = sav.exo[i] || 2; garde(); }
    }
    const a = $('#aide'); if (a) a.onclick = () => pas(n + 1, 1); if (clic) (a || $('#prec')).focus({ preventScroll: true }); cadre();
  };
  pas(pasv[i]); setTimeout(cadre);
  barre(EX.length, i, j => `exercices-${j + 1}`, j => !!sav.exo[j], i ? `exercices-${i}` : 'accueil', i < EX.length - 1 ? [`exercices-${i + 2}`, 'Suivant'] : ['quiz', 'Quiz'], 'Exercice'); cadre();
}

/* ---------- quiz ---------- */
const ou = ['adherence-2', 'adherence-3', 'adherence-5', 'cone-2', 'pente-4', 'pente-4', 'arc-boutement-3', 'coin-3', 'vis-3', 'serrage-1', 'serrage-2', 'palier-2', 'freins-2', 'courroie-3', 'roulement-4', 'lubrification-1']; let qr = {};
const revoir = f => { const g = {}; f.forEach(j => { const id = ou[j].replace(/-\d+$/, ''); (g[id] = g[id] || []).push(j); }); return Object.entries(g).map(([id, L]) => `<a class="btn" href="#${ou[L[0]]}">${CH.find(c => c.id === id).c}${L.length > 1 ? ` <small>${L.length} questions</small>` : ''}</a>`).join(''); };
function quiz(net) {
  E = null; const i = Rt.e, n = QZ.length;
  if (i >= n) { const g = QZ.filter((q, j) => qr[j] === q[2]).length, f = QZ.map((q, j) => j).filter(j => qr[j] !== QZ[j][2]); sav.quiz = Math.max(sav.quiz || 0, g); garde(); if (M) scene('pente', { on: { P: 1, T: 1, R: 1, F: 1, cone: 1, S: 1, FR: 1 }, p: { a: 35, mu: .3, m: 70, obj: 'ski', mode: 'libre' }, cam: { az: .5, el: .24, cx: .1, cy: -.05, w: 5, h: 4.9 } }, net); if (M) M.valeurs = false;
    corps.innerHTML = `<h2>${g} sur ${n}</h2><p>${g === n ? 'Sans faute. Tu maîtrises le module.' : g >= n * .7 ? 'Bon score. Il reste à revoir :' : 'À reprendre, étape par étape :'}</p>${f.length ? `<div class="btns puces">${revoir(f)}</div>` : ''}<div class="btns"><button class="btn pl" id="enc">Recommencer</button><a class="btn" href="#memo">Fiche mémo</a></div>`; $('#enc').onclick = () => { qr = {}; va('quiz-1'); }; pied.innerHTML = `<a class="btn pr" href="#quiz-${n}" aria-label="Précédent">${fl.g}</a><div class="pas"><p>Meilleur score : ${sav.quiz} sur ${n}</p></div>`; cadre(); return; }
  const q = QZ[i]; if (M) M.valeurs = qr[i] !== undefined; scene(q[4][0], q[4][1], net);
  const dessine = () => { const r = qr[i], fait = r !== undefined; corps.innerHTML = `<h2 style="font-size:24px">${txt(q[0])}</h2><div style="display:grid;gap:8px">${q[1].map((o, j) => `<button class="btn" data-j="${j}" style="text-align:left;min-height:46px;${fait ? (j === q[2] ? 'background:var(--ok);border-color:var(--ok);color:#fff' : j === r ? 'background:var(--ko);border-color:var(--ko);color:#fff' : 'border-color:var(--line);color:var(--mute)') : 'border-color:var(--line);color:var(--ink)'}">${txt(o)}${fait && j === q[2] ? '\u00a0: juste' : fait && j === r ? '\u00a0: faux' : ''}</button>`).join('')}</div>${fait ? `<p role="status">${txt(q[3])}${r !== q[2] ? ` <a href="#${ou[i]}">Revoir l’étape</a>` : ''}</p>` : ''}`; $$('[data-j]', corps).forEach(b => { b.onclick = () => { if (qr[i] !== undefined) return; qr[i] = +b.dataset.j; if (M) { M.valeurs = true; M.act = 20; } dessine(); }; });
    barre(n, i, j => `quiz-${j + 1}`, j => qr[j] !== undefined, i ? `quiz-${i}` : 'accueil', [`quiz-${i + 2}`, i < n - 1 ? 'Suivant' : 'Résultat'], 'Question'); cadre(); }; dessine();
}

/* ---------- fiche mémo ---------- */
let mv = 'a'; const pcm = matchMedia('(min-width:860px)'), GR = { a: ['Bases', ['Adhérence', 'Basculement', 'Cône de frottement', 'Plan incliné', 'Résultante en descente', 'Arc-boutement']], b: ['Assembler', ['Coin', 'Cône d’outil', 'Vis', 'Serrage', 'Frettage']], c: ['Machines', ['Palier lisse', 'Frein, embrayage', 'Corde, courroie', 'Roulement', 'Puissance perdue']] };
pcm.addEventListener('change', () => { if (Rt.v === 'memo') fiche(); });
function fiche() { const v = $('#v-memo'), f = $('.cartes', v), forme = mv in GR; if (!f.innerHTML) { f.innerHTML = Object.entries(GR).map(([k, [t, L]]) => `<section data-v="${k}"><h2>${t}</h2>${L.map(x => { const m = MEMO.find(q => q[0] === x); return `<a href="#${m[3]}"><b>${m[0]}</b><span style="overflow:hidden"><span class="l">${tex(m[1])}</span></span><small>${txt(m[2])}</small></a>`; }).join('')}</section>`).join(''); $('[data-v=p]', v).innerHTML = PIEGES.map(p => `<li><b>${txt(p[0])}</b>${txt(p[1])}</li>`).join(''); $('[data-v=v]', v).innerHTML = valeurs(); $$('[data-m]', v).forEach(b => { b.onclick = () => { mv = b.dataset.m; fiche(); v.scrollTop = 0; }; }); } $$('[data-m]', v).forEach(b => b.setAttribute('aria-pressed', b.dataset.m === mv || (pcm.matches && forme && b.dataset.m === 'a'))); $$('[data-v]', v).forEach(e => { e.hidden = pcm.matches && forme ? !(e.dataset.v in GR) : e.dataset.v !== mv; }); f.hidden = !forme; ajuste(f); }

/* ---------- clavier, balayage du doigt, taille ---------- */
const saute = d => { const a = d > 0 ? $('.pied .pl') : $('.pied .pr'); if (a && !$('#v-etape').hidden) a.click(); };
addEventListener('keydown', e => { if (/INPUT|TEXTAREA/.test(e.target.tagName) || e.altKey || e.ctrlKey || e.metaKey) return; if (e.key === 'ArrowRight') saute(1); else if (e.key === 'ArrowLeft') saute(-1); });
{ let x = 0, y = 0, ok = false; corps.addEventListener('touchstart', e => { ok = e.touches.length === 1 && !e.target.closest('input'); x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true }); corps.addEventListener('touchend', e => { if (!ok) return; const t = e.changedTouches[0], dx = t.clientX - x, dy = t.clientY - y; if (Math.abs(dx) > 70 && Math.abs(dy) < 45) saute(-dx); }, { passive: true }); }
const obs = new ResizeObserver(() => { if (Rt.v === 'ch' && E) { if (E.f) ajuste($('#fo')); if (E.fig && E.fig !== 'valeurs') $('#fig').innerHTML = FIGURES[E.fig](P, Math.max(280, Math.round($('#fig').clientWidth))); } else if (Rt.v === 'memo') ajuste($('#v-memo .cartes')); else if (Rt.v === 'exo' && $('#cor')) ajuste($('#cor')); }); obs.observe(corps); obs.observe($('#v-memo')); new ResizeObserver(() => cadre()).observe($('main'));

/* ---------- départ, avec reprise après une mise à jour de la page ---------- */
const h = window.claude && window.claude.hot; if (h && h.snapshot) h.snapshot(() => ({ h: location.hash, prm, rep, pasv, qr }));
const depart = d => { d = d || {}; const av = d.prm ? JSON.parse(JSON.stringify(d.prm)) : null; Object.assign(prm, d.prm || {}); Object.assign(rep, d.rep || {}); Object.assign(pasv, d.pasv || {}); qr = d.qr || {}; route(true); if (av && Rt.v === 'ch' && av[cle(Sch)]) change(av[cle(Sch)]); };
/* les polices des formules arrivent après coup : on remesure tout à leur arrivée */
const remesure = () => { if (Rt.v === 'ch' && E) { maj(true); cadre(); } else if (Rt.v === 'memo') fiche(); else if (Rt.v === 'exo') { if ($('#cor')) ajuste($('#cor')); cadre(); } else if (Rt.v === 'quiz') cadre(); if (M) { for (const n in M.lab) M.lab[n].w = 0; M.act = 20; } };
if (document.fonts) { document.fonts.ready.then(remesure); if (document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', remesure); for (const f of ['16px KaTeX_Main', 'bold 16px KaTeX_Main', 'italic 16px KaTeX_Math', '16px KaTeX_Size1', '16px KaTeX_Size2', '16px KaTeX_Caligraphic', '600 16px Barlow', '700 16px Barlow', '700 27px "Barlow Condensed"']) document.fonts.load(f).catch(() => {}); }
if (h && h.ready) h.ready(depart); else depart(h && h.data);
window.ESSAI = { M, va, prm };
}
