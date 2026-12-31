/* page.js — navigation par chapitres (accueil, cours, révisions, approfondir), formules, décodeur, quiz */
{
const $ = id => document.getElementById(id);
const run = (name, f) => { try { f(); } catch (e) { console.error(name, e); } };
const views = [...document.querySelectorAll('.view')];
const chaps = views.filter(v => v.dataset.kind === 'chap');
const seq = views.filter(v => v.dataset.kind !== 'home');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
let P = store.get('torseurs-progression', null);
if (!P || typeof P !== 'object' || !P.done || typeof P.done !== 'object') P = { done: {}, last: '' };
const save = () => store.set('torseurs-progression', P);
const numOf = v => chaps.indexOf(v) + 1;
const label = v => (v.dataset.kind === 'chap' ? numOf(v) + '. ' : '') + v.dataset.title;
const CHECK = '<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M2 7l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const badge = v => { const n = numOf(v); return '<span class="n">' + (n ? (P.done[v.id] ? CHECK : n) : '<svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true"><circle cx="4" cy="4" r="3.2" fill="currentColor"/></svg>') + '</span>'; };
const groups = () => {
  const g = [];
  views.forEach(v => {
    if (v.dataset.kind === 'home') return;
    let last = g[g.length - 1];
    if (!last || last.name !== v.dataset.group) g.push(last = { name: v.dataset.group, items: [] });
    last.items.push(v);
  });
  return g;
};
const KOPT = {
  delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
  throwOnError: false, trust: true, strict: false, macros: K.macros,
  ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option', 'svg']
};

/* ---------- sommaire, accueil, barre ---------- */
const side = $('side'), mb = $('mb'), scrim = $('scrim');
const buildSide = () => {
  let h = '<a href="#accueil" data-id="accueil"><span class="n"><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M1.5 6L6 2l4.5 4M3 5v5h6V5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg></span>Accueil</a>';
  groups().forEach(g => {
    const deep = g.items[0].classList.contains('deep');
    h += deep ? '<a class="s-h" href="#approfondir" data-id="approfondir">' + esc(g.name) + ' <small>facultatif</small></a>' : '<p class="s-h">' + esc(g.name) + '</p>';
    g.items.forEach(v => { if (v.dataset.kind === 'deepidx') return; h += '<a href="#' + v.id + '" data-id="' + v.id + '"' + (P.done[v.id] ? ' class="ok"' : '') + '>' + badge(v) + '<span>' + esc(v.dataset.title) + '</span></a>'; });
  });
  side.innerHTML = h;
};
const card = v => '<a href="#' + v.id + '"' + (P.done[v.id] ? ' class="ok"' : '') + '>' + badge(v) + '<span><b>' + esc(v.dataset.title) + '</b><small>' + esc(v.dataset.desc || '') + '</small></span></a>';
const buildHome = () => {
  const gs = groups();
  $('parts').innerHTML = gs.filter(g => g.items[0].dataset.kind === 'chap').map(g => '<div class="part"><h3>' + esc(g.name) + '</h3>' + g.items.map(card).join('') + '</div>').join('');
  $('parts2').innerHTML = gs.filter(g => g.items[0].dataset.kind !== 'chap').map(g => {
    const deep = g.items[0].classList.contains('deep');
    return '<div class="part' + (deep ? ' deep' : '') + '"><h3>' + esc(g.name) + (deep ? ' <small style="font-size:15px;font-weight:600;opacity:.85">· facultatif</small>' : '') + '</h3>' + g.items.filter(v => v.dataset.kind !== 'deepidx').map(card).join('') + '</div>';
  }).join('');
  const dl = $('deep-list');
  if (dl) dl.innerHTML = '<div class="part">' + views.filter(v => v.dataset.kind === 'deep').map(card).join('') + '</div>';
};
const updProgress = () => {
  const n = chaps.filter(v => P.done[v.id]).length, t = chaps.length, pc = (100 * n / t) + '%';
  $('pgb').style.width = pc; $('pgt').textContent = n + '/' + t;
  $('hb').style.width = pc;
  $('hbt').textContent = n ? n + ' chapitre' + (n > 1 ? 's' : '') + ' sur ' + t + ' marqué' + (n > 1 ? 's' : '') + ' comme compris' : 'Marque chaque chapitre comme compris, en bas de page, pour suivre ta progression.';
  const go = $('go'), lv = P.last && $(P.last);
  if (lv && lv.dataset.kind === 'chap' && P.last !== chaps[0].id) { go.href = '#' + P.last; go.textContent = 'Reprendre au chapitre ' + numOf(lv); }
  else { go.href = '#' + chaps[0].id; go.textContent = 'Commencer le cours'; }
};
const refreshLists = () => { buildSide(); buildHome(); updProgress(); markSide(); };
let cur = null;
const markSide = () => {
  side.querySelectorAll('a[data-id]').forEach(a => {
    const on = cur && a.dataset.id === cur.id;
    if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  });
};
const where = v => {
  const k = v.dataset.kind;
  if (k === 'home') return 'Accueil';
  if (k === 'chap') return 'Chapitre ' + numOf(v) + '/' + chaps.length + ' · ' + v.dataset.title;
  if (k === 'deepidx') return v.dataset.title;
  return v.dataset.group + ' · ' + v.dataset.title;
};
const fillPn = v => {
  const nav = v.querySelector('.pn'); if (!nav) return;
  const i = seq.indexOf(v), pv = i > 0 ? seq[i - 1] : null, nx = i >= 0 && i < seq.length - 1 ? seq[i + 1] : null;
  let h = pv ? '<a href="#' + pv.id + '"><small>← Précédent</small><b>' + esc(label(pv)) + '</b></a>' : '<a href="#accueil"><small>← Retour</small><b>Accueil</b></a>';
  h += v.dataset.kind === 'chap' ? '<button type="button" class="done" aria-pressed="' + !!P.done[v.id] + '">' + (P.done[v.id] ? 'Compris&nbsp;: c’est noté' : 'J’ai compris ce chapitre') + '</button>' : '<span></span>';
  h += nx ? '<a class="nx" href="#' + nx.id + '"><small>Suivant →</small><b>' + esc(label(nx)) + '</b></a>' : '<a class="nx" href="#accueil"><small>Fin du parcours</small><b>Retour à l’accueil</b></a>';
  nav.innerHTML = h;
};
document.addEventListener('click', e => {
  const b = e.target.closest('.pn .done'); if (!b || !cur) return;
  P.done[cur.id] = !P.done[cur.id]; save();
  fillPn(cur); refreshLists();
  const nb = cur.querySelector('.pn .done'); if (nb) nb.focus();
});

/* ---------- tiroir du sommaire (écrans étroits) ---------- */
const closeSide = () => { side.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); scrim.hidden = true; };
const openSide = () => {
  side.classList.add('open'); mb.setAttribute('aria-expanded', 'true'); scrim.hidden = false;
  const a = side.querySelector('[aria-current=true]') || side.querySelector('a'); if (a) a.focus();
};
mb.addEventListener('click', () => (side.classList.contains('open') ? closeSide() : openSide()));
scrim.addEventListener('click', closeSide);
side.addEventListener('click', e => { if (e.target.closest('a')) closeSide(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && side.classList.contains('open')) { closeSide(); mb.focus(); } });

/* ---------- initialisation paresseuse de chaque page ---------- */
const decoder = () => {
  const f = $('dec-f'), x = $('dec-x');
  if (!f || !window.katex) return;
  const h = (k, s) => '\\htmlClass{tk-' + k + '}{' + s + '}';
  katex.render('\\{' + h('nom', '\\T_{1\\to2}') + '\\}=\\left\\{\\begin{matrix}' +
    h('X', '\\cF{X_{12}}') + ' & ' + h('L', '\\cM{L_{12}}') + '\\\\ ' + h('Y', '\\cF{Y_{12}}') + ' & ' + h('M', '\\cM{M_{12}}') + '\\\\ ' + h('Z', '\\cF{Z_{12}}') + ' & ' + h('N', '\\cM{N_{12}}') +
    '\\end{matrix}\\right\\}_{' + h('pt', 'A') + ',\\,' + h('base', '(\\vec x,\\vec y,\\vec z)') + '}', f, K.kopt(true));
  const D = {
    nom: ['Le nom du torseur', '$\\T$ (un T cursif) désigne un torseur. L’indice $1\\to2$ dit qui agit sur qui&nbsp;: c’est l’action mécanique du solide 1 <b>sur</b> le solide 2. Inverser les indices change tous les signes.'],
    X: ['Composante de la résultante sur $\\vec x$', '$X_{12}$ est une force, en newtons (N). Positive&nbsp;: l’effort va dans le sens de $\\vec x$. Toute la colonne de gauche, c’est la résultante $\\vR$&nbsp;: elle ne dépend pas du point.'],
    Y: ['Composante de la résultante sur $\\vec y$', '$Y_{12}$, en newtons (N). Elle se lit sur la deuxième ligne, celle de $\\vec y$.'],
    Z: ['Composante de la résultante sur $\\vec z$', '$Z_{12}$, en newtons (N). Pour un poids avec $\\vec z$ vers le haut, c’est $-m\\,g$.'],
    L: ['Composante du moment en A sur $\\vec x$', '$L_{12}$, en N·m (ou N·mm). Elle mesure la tendance à faire tourner autour d’un axe parallèle à $\\vec x$ passant par A. Toute la colonne de droite, c’est le moment $\\vec M_A$&nbsp;: il dépend du point.'],
    M: ['Composante du moment en A sur $\\vec y$', '$M_{12}$, en N·m. À ne pas confondre avec le vecteur moment $\\vec M_A$ tout entier.'],
    N: ['Composante du moment en A sur $\\vec z$', '$N_{12}$, en N·m. À ne pas confondre avec le newton (l’unité) ni avec l’effort normal de la RDM.'],
    pt: ['Le point de réduction', 'A est le point où l’on calcule le moment. Si on change de point, la colonne de droite change, la colonne de gauche non. Sans ce point, le torseur n’a pas de sens.'],
    base: ['La base de projection', 'Les composantes se lisent dans la base $(\\vec x,\\vec y,\\vec z)$. Deux torseurs qu’on additionne doivent être écrits dans la même base (et au même point).']
  };
  const tks = [...f.querySelectorAll('[class*="tk-"]')];
  const show = el => {
    const k = (el.className.match(/tk-(\w+)/) || [])[1]; if (!D[k]) return;
    tks.forEach(t => t.classList.toggle('on', t === el));
    x.innerHTML = '<b>' + S.inl(D[k][0]) + '</b><p>' + S.inl(D[k][1]) + '</p>';
  };
  tks.forEach(t => {
    const k = (t.className.match(/tk-(\w+)/) || [])[1];
    t.classList.add('tk'); t.tabIndex = 0; t.setAttribute('role', 'button');
    t.setAttribute('aria-label', D[k] ? D[k][0].replace(/\$[^$]*\$/g, '').trim() : k);
    ['mouseenter', 'focus', 'click'].forEach(n => t.addEventListener(n, () => show(t)));
  });
  if (tks[1]) show(tks[1]);
};
const quiz = () => {
  const Q = [
    { q: 'Dans le torseur $\\{\\vR\\,;\\,\\vec M_A\\}_A$, quel élément change quand on change de point&nbsp;?', o: ['La résultante $\\vR$', 'Le moment $\\vec M_A$', 'Les deux', 'Aucun des deux'], a: 1, w: 'La résultante est la même partout&nbsp;; seul le moment dépend du point (formule de transport).' },
    { q: 'Une force de 50 N est appliquée perpendiculairement au manche d’une clé, à 200 mm de l’axe de l’écrou. Son moment par rapport à cet axe vaut&nbsp;:', o: ['10 N·m', '250 N·m', '10 000 N·m', '0,25 N·m'], a: 0, w: '$M=F\\times d=50\\times0{,}2=10$ N·m, soit 10 000 N·mm.' },
    { q: '$\\vec y\\wedge\\vec x$ vaut&nbsp;:', o: ['$\\vec z$', '$-\\vec z$', '$\\vec 0$', '$\\vec x$'], a: 1, w: 'On va à contre-sens du cycle x → y → z, donc c’est négatif&nbsp;: $\\vec y\\wedge\\vec x=-\\vec z$.' },
    { q: 'Quelle est la bonne formule pour transporter le moment de A vers B&nbsp;?', o: ['$\\vec M_B=\\vec M_A+\\vect{AB}\\wedge\\vR$', '$\\vec M_B=\\vec M_A+\\vect{BA}\\wedge\\vR$', '$\\vec M_B=\\vec M_A\\wedge\\vect{BA}+\\vR$', '$\\vec M_B=\\vec M_A+\\vect{BA}\\cdot\\vR$'], a: 1, w: 'BABAR&nbsp;: $\\vec M_B=\\vec M_A+\\vect{BA}\\wedge\\vR$. L’écriture $\\vec M_A+\\vR\\wedge\\vect{AB}$ est équivalente.' },
    { q: 'Un torseur dont la résultante est nulle, mais pas le moment, s’appelle&nbsp;:', o: ['un glisseur', 'un couple', 'un torseur nul', 'un torseur cinématique'], a: 1, w: 'C’est un torseur couple&nbsp;: son moment est le même en tout point.' },
    { q: 'Pour additionner deux torseurs, il faut d’abord&nbsp;:', o: ['les écrire au même point et dans la même base', 'n’additionner que les résultantes', 'que leurs moments soient nuls', 'les multiplier par −1'], a: 0, w: 'On additionne résultantes et moments, mais seulement au même point et dans la même base.' },
    { q: 'Liaison pivot d’axe $(A,\\vec x)$&nbsp;: quelle composante de son torseur statique est nulle&nbsp;?', o: ['$X$', '$L$', '$N$', 'aucune'], a: 1, w: 'La rotation autour de $\\vec x$ est libre, donc aucun moment n’est transmis autour de $\\vec x$&nbsp;: $L=0$.' },
    { q: 'Combien d’inconnues statiques une liaison rotule possède-t-elle&nbsp;?', o: ['1', '2', '3', '5'], a: 2, w: '3 ddl (les trois rotations), donc 6 − 3 = 3 inconnues&nbsp;: $X$, $Y$, $Z$ en son centre.' },
    { q: 'Glissière de direction $\\vec x$&nbsp;: quel est son torseur cinématique&nbsp;?', o: ['$\\Tc{\\omega_x & 0\\\\ 0 & 0\\\\ 0 & 0}$', '$\\Tc{0 & V_x\\\\ 0 & 0\\\\ 0 & 0}$', '$\\Tc{\\omega_x & V_x\\\\ 0 & 0\\\\ 0 & 0}$', '$\\Tc{0 & 0\\\\ 0 & V_y\\\\ 0 & V_z}$'], a: 1, w: 'Seule la translation suivant $\\vec x$ est possible&nbsp;: seul $V_x$ est non nul.' },
    { q: 'Dans un problème plan, le PFS fournit combien d’équations&nbsp;?', o: ['2', '3', '6', '12'], a: 1, w: '$\\sum X=0$, $\\sum Y=0$ et $\\sum N_A=0$&nbsp;: 3 équations (6 dans l’espace).' },
    { q: 'Le calcul donne $Y_A=-350$ N. Cela veut dire que&nbsp;:', o: ['le calcul est faux', 'l’effort en A est dirigé suivant $-\\vec y$', 'l’effort en A est nul', 'il faut changer de repère'], a: 1, w: 'Un résultat négatif indique seulement que l’effort est dans le sens opposé à $\\vec y$.' },
    { q: 'Dans le torseur de cohésion, $M_t$ désigne&nbsp;:', o: ['le moment fléchissant', 'le moment de torsion', 'l’effort tranchant', 'l’effort normal'], a: 1, w: '$M_t$ est le moment de torsion, la composante du moment sur l’axe $\\vec x$ de la poutre.' },
    { q: 'Roulement sans glissement&nbsp;: quelle est la vitesse du point de contact I de la roue par rapport au sol&nbsp;?', o: ['Nulle', 'Égale à celle du centre', 'Le double de celle du centre', 'Elle dépend du rayon'], a: 0, w: 'C’est la définition du roulement sans glissement&nbsp;: $\\vec V_{I\\in roue/sol}=\\vec 0$.' },
    { q: 'Un moteur tourne à 1 500 tr/min. Sa vitesse de rotation vaut environ&nbsp;:', o: ['25 rad/s', '157 rad/s', '1 500 rad/s', '9 425 rad/s'], a: 1, w: '$\\omega=\\pi N/30=\\pi\\times1\\,500/30\\approx157{,}1$ rad/s.' }
  ];
  const box = $('qz'), sc = $('qz-score');
  let done = 0, good = 0;
  const score = () => { sc.textContent = done ? 'Score : ' + good + ' / ' + done + (done === Q.length ? (good === Q.length ? ', sans faute.' : ' — quiz terminé.') : '') : Q.length + ' questions'; };
  const build = () => {
    done = 0; good = 0;
    box.innerHTML = Q.map((q, i) => '<fieldset class="q" data-i="' + i + '"><legend>' + (i + 1) + '. ' + S.inl(q.q) + '</legend><div class="opts">' + q.o.map((o, j) => '<button type="button" data-j="' + j + '">' + S.inl(o) + '</button>').join('') + '</div><p class="why" hidden></p></fieldset>').join('');
    score();
  };
  box.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const fs = b.closest('.q'), q = Q[+fs.dataset.i], j = +b.dataset.j;
    if (fs.dataset.done) return;
    fs.dataset.done = '1'; done++;
    const ok = j === q.a; if (ok) good++;
    fs.querySelectorAll('button').forEach((x, k) => { x.disabled = true; if (k === q.a) x.classList.add('ok'); else if (k === j) x.classList.add('ko'); });
    const w = fs.querySelector('.why'); w.hidden = false; w.innerHTML = '<b>' + (ok ? 'Exact.' : 'Pas tout à fait.') + '</b> ' + S.inl(q.w);
    score();
  });
  $('qz-re').addEventListener('click', build);
  build();
};
const hero = () => {
  const el = $('v-hero');
  try { if (!window.THREE || !K.View) throw 0; S.hero(el); }
  catch (e) { const d = document.createElement('div'); d.className = 'fail'; d.textContent = 'La vue 3D n’a pas pu se charger. Le cours reste lisible.'; el.appendChild(d); }
};
const INIT = {
  accueil: [hero],
  moment: [() => S.labMom()],
  'produit-vectoriel': [() => S.labPv(), () => S.labPvCalc()],
  torseur: [decoder],
  transport: [() => S.labTr()],
  particuliers: [() => S.labCh('ch', 'gl')],
  liaisons: [() => S.labLi()],
  schema: [() => SC.schema()],
  symboles: [() => SC.symboles()],
  classes: [() => SC.classes()],
  graphe: [() => SC.graphe()],
  tracer: [() => SC.tracer()],
  lire: [() => SC.lire()],
  pfs: [() => S.labBm()],
  exercice: [() => S.labAr()],
  'efforts-verin': [() => SC.efforts()],
  cohesion: [() => S.labCo(), () => S.labSo()],
  'force-dessinee': [() => SG.fleche(), () => SG.elingue()],
  'deux-forces': [() => SG.deux(), () => SG.cartes()],
  'trois-forces': [() => SG.potence()],
  'vantail-graphique': [() => SG.vantail(), () => SG.esquisse()],
  funiculaire: [() => SG.funiculaire(), () => SG.corde()],
  cinematique: [() => S.labRw()],
  'vitesses-verin': [() => SC.vitesses()],
  mobilite: [() => SC.mobilite()],
  'axe-central': [() => S.labCh('ch2', 'qq')],
  quiz: [quiz]
};
const inited = {};
const initView = v => {
  if (inited[v.id]) return; inited[v.id] = true;
  run('formules ' + v.id, () => { if (window.renderMathInElement) renderMathInElement(v, KOPT); });
  (INIT[v.id] || []).forEach((f, i) => run(v.id + ' ' + i, f));
};

/* ---------- routeur ---------- */
let first = true;
const show = () => {
  let id = location.hash.slice(1);
  try { id = decodeURIComponent(id); } catch (e) {}
  let v = id ? document.getElementById(id) : null;
  if (!v || !v.classList.contains('view')) v = $('accueil');
  if (cur === v) return;
  cur = v;
  views.forEach(w => w.classList.toggle('on', w === v));
  const boot = $('boot'); if (boot) boot.remove();
  initView(v);
  const k = v.querySelector('.vh .kick');
  if (k && v.dataset.kind === 'chap') k.textContent = 'Chapitre ' + numOf(v) + ' sur ' + chaps.length + ' · ' + v.dataset.group;
  fillPn(v);
  $('where').textContent = where(v);
  markSide();
  if (v.dataset.kind === 'chap' && P.last !== v.id) { P.last = v.id; save(); updProgress(); }
  closeSide();
  window.scrollTo(0, 0);
  const a = side.querySelector('[aria-current=true]');
  if (a && side.scrollHeight > side.clientHeight) side.scrollTop = Math.max(0, a.offsetTop - side.clientHeight / 2);
  if (!first) { const h = v.querySelector('h1'); if (h) { h.tabIndex = -1; try { h.focus({ preventScroll: true }); } catch (e) {} } }
  first = false;
};
run('listes', refreshLists);
addEventListener('hashchange', show);
show();
}
