/* page.js — navigation, chapitres, exercices, mémo, et le dernier chapitre lu.
   Reprise du module « Du besoin à la solution » : seuls CLE, le titre et le haut de l'accueil sont propres à ce module.
   Adresses : #accueil, #<chapitre>, #<chapitre>-<section>, #exercices, #mon-projet, #memo (et #lexique, #normes, #sources dedans). */
{
const CLE = 'qualite-eco-conception-progression';  /* garde seulement l'identifiant du dernier chapitre ouvert, pour « Reprendre la lecture » */
const { $, $$, txt, img } = K, { calme } = H, CH = CHAPITRES, main = $('main');
let lu = ''; try { lu = localStorage.getItem(CLE) || ''; } catch (e) {}
let arrets = [], page = null, avant = null;
const ferme = () => { arrets.forEach(f => f()); arrets = []; }, monte = (b, o, s) => { if (!OUTILS[o]) { b.textContent = 'Schéma introuvable : ' + o; return; } const f = OUTILS[o](b, s || {}); if (f) arrets.push(f); };
const deplie = p => p ? `<details class="plus"><summary>${txt(p[0])}</summary><div>${txt(p[1])}</div></details>` : '';

/* le bandeau pétrole en haut d'une page : fil, titre, introduction, image */
const bandeau = (v, titre, intro, fil = '', suite = '') => `<header class="entete"><div class="cadre">${vignette(v)}<div>${fil ? `<p class="fil">${fil}</p>` : ''}<h1 tabindex="-1">${txt(titre)}</h1><p class="intro">${txt(intro)}</p>${suite}</div></div></header>`;

/* ---------- accueil : le vérin au croisement de deux boucles, celle de la qualité et celle de la matière ---------- */
function heros(N) {
  const D = $('.dit', N), { fle } = H, dessine = () => {
    const w = N.clientWidth, tel = w < 900; if (!w) return; const t = D.offsetHeight, e = tel ? Math.min(1, (w - 16) / 640) : Math.min(1.1, (w - 640) / 660), h = tel ? t + 330 * e + 54 : Math.max(430, Math.min(560, w * .36)), x = tel ? w / 2 : w - 330 * e - Math.max(24, (w - 1240) / 2 + w * .02), y = tel ? t + 168 * e + 34 : h / 2 + 4;
    const G = 'M0 0C-70 -150 -300 -150 -300 0S-70 150 0 0', R = 'M0 0C70 150 300 150 300 0S70 -150 0 0';
    /* le sens de la marche : une flèche à la position u de chaque demi-boucle (courbe de Bézier), k = -1 à gauche, 1 à droite */
    const sens = (k, haut, u) => { const B = haut ? [[0, 0], [70, 150], [300, 150], [300, 0]] : [[300, 0], [300, -150], [70, -150], [0, 0]], w = 1 - u, X = i => w ** 3 * B[0][i] + 3 * w * w * u * B[1][i] + 3 * w * u * u * B[2][i] + u ** 3 * B[3][i], V = i => 3 * w * w * (B[1][i] - B[0][i]) + 6 * w * u * (B[2][i] - B[1][i]) + 3 * u * u * (B[3][i] - B[2][i]); return `<path d="M-9 -10L9 0L-9 10Z" transform="translate(${k * X(0)} ${k * X(1)}) rotate(${Math.atan2(k * V(1), k * V(0)) * 180 / Math.PI})"/>`; };
    const bulle = (X, Y, n) => `<circle cx="${X}" cy="${Y}" r="35" fill="#fff" stroke="#04222a" stroke-width="2"/><g class="pic" transform="translate(${X - 23} ${Y - 23}) scale(.72)">${PIC[n]}</g>`;
    N.style.height = h + 'px';
    const s = DES.S('svg', { viewBox: `0 0 ${w} ${h}`, 'aria-hidden': 'true' });
    s.innerHTML = `<g transform="translate(${x} ${y}) scale(${e})" fill="none" stroke-linecap="round"><path d="${G}" stroke="#04222a" stroke-width="37"/><path d="${G}" stroke="#6f9df0" stroke-width="32"/><path d="${R}" stroke="#04222a" stroke-width="37"/><path d="${R}" stroke="#5cc08d" stroke-width="32"/>
    <g fill="#0b3540" stroke="none">${[-1, 1].map(k => sens(k, 1, .27) + sens(k, 1, .77) + sens(k, 0, .23) + sens(k, 0, .73)).join('')}</g>
    <g font-size="29" font-weight="700" text-anchor="middle" fill="#fff" stroke="none" font-family="Barlow Semi Condensed,Barlow,sans-serif"><text x="-178" y="-26">la qualité</text><text x="178" y="-26">la matière</text></g>
    ${calme() ? '' : `<circle r="7" fill="#fff"><animateMotion dur="16s" repeatCount="indefinite" path="${G}${R.replace('M0 0', '')}"/></circle>`}
    <g class="pic coupe" transform="translate(-172 6) scale(.62)" stroke-linecap="butt">${VERIN.coupe(60, 1)}</g>${bulle(-180, -112, 'document')}${bulle(-300, 0, 'loupe')}${bulle(-180, 112, 'tampon')}${bulle(180, -112, 'mine')}${bulle(300, 0, 'maison')}${bulle(180, 112, 'recycle')}</g>`;
    const v = $(':scope>svg', N); v ? v.replaceWith(s) : N.prepend(s);
  };
  const ro = new ResizeObserver(dessine); ro.observe(D); ro.observe(N.parentNode); dessine(); return () => ro.disconnect();
}
function accueil() {
  const r = CH.find(c => c.id === lu); main.className = 'accueil';
  main.innerHTML = `<section class="nuit"><div class="dit"><h1>Qualité et<br>éco-conception</h1><p>${txt('Concevoir un produit qui tient ses promesses, et qui coûte le moins possible à la planète. Douze chapitres, un seul produit : un moteur de portail.')}</p><a class="btn" href="#${r ? r.id : CH[0].id}">${r ? 'Reprendre : ' + r.t : 'Commencer le cours'}</a></div></section>
  <div class="cadre">${PARTIES.map((p, k) => { const L = CH.map((c, i) => [c, i]).filter(([c]) => c.p === k); return `<section class="partie n${L.length}"><header><p>${p.c}</p><h2>${p.t}</h2><p>${txt(p.r)}.</p></header><ol>${L.map(([c, i]) => `<li><a class="carte" href="#${c.id}">${vignette(c.id)}<strong><i>${i + 1}</i>${c.t}</strong><span>${txt(c.r)}</span></a></li>`).join('')}</ol></section>`; }).join('')}
  <nav class="apres" aria-label="En plus du cours"><a href="#memo">${pic('classeur')}<span><strong>Mémo</strong>L’essentiel, le lexique, l’état des normes et les sources</span></a><a href="#mon-projet">${pic('document')}<span><strong>Mon projet</strong>Ton AMDEC et ton bilan matière, calculés pour toi</span></a><a href="#exercices">${pic('calcul')}<span><strong>Exercices</strong>${EXERCICES.length} exercices facultatifs, avec leurs solutions</span></a></nav></div>`;
  arrets.push(heros($('.nuit', main)));
}

/* ---------- un chapitre : une page à lire de haut en bas ---------- */
function chapitre(c) {
  const k = CH.indexOf(c), p = CH[k - 1], s = CH[k + 1]; lu = c.id; try { localStorage.setItem(CLE, lu); } catch (e) {} main.className = 'chapitre';
  main.innerHTML = `${bandeau(c.id, c.t, c.intro, `<a href="#accueil">${PARTIES[c.p].c}</a><span>Chapitre ${k + 1} sur ${CH.length}</span>`, `<ol class="plan" aria-label="Dans ce chapitre">${c.et.map((e, i) => `<li><a href="#${c.id}-${i + 1}">${txt(e.t)}</a></li>`).join('')}</ol>`)}
  ${c.et.map((e, i) => `<section class="section${e.large ? ' large' : ''}" id="s-${c.id}-${i + 1}"><div class="cadre"><div class="texte"><h2 tabindex="-1">${txt(e.t)}</h2>${txt(e.h)}</div><div class="outil"></div>${deplie(e.plus)}</div></section>`).join('')}
  <div class="fin"><div class="cadre"><section><h2>À retenir</h2><ul>${c.retenir.map(x => `<li>${K.oui}${txt(x)}</li>`).join('')}</ul></section><section class="garder"><h2>Pour ton rapport</h2><p>Ce chapitre t’aide à préparer :</p><ul>${c.dossier.map(x => `<li>${K.oui}${txt(x)}</li>`).join('')}</ul></section>
  <nav class="voisins" aria-label="Chapitres voisins"><a class="btn" href="#${p ? p.id : 'accueil'}">${p ? `Chapitre ${k} : ${txt(p.t)}` : 'Tous les chapitres'}</a><a class="btn plein" href="#${s ? s.id : 'memo'}">${s ? `Chapitre ${k + 2} : ${txt(s.t)}` : 'Le mémo du cours'}</a></nav></div></div>`;
  $$('.outil', main).forEach((b, i) => monte(b, c.et[i].o, c.et[i].s));
}

/* ---------- exercices facultatifs : un énoncé, puis sa solution à déplier ---------- */
function exercices() {
  main.className = 'liste'; main.innerHTML = `${bandeau('exercices', 'Exercices', 'Ils sont facultatifs : le cours se suffit à lui-même. Rien n’est noté ni enregistré.')}<div class="cadre"><ol class="exos">${EXERCICES.map(x => `<li>${img(x.i)}<h2>${txt(x.t)}</h2>${txt(x.h)}<details class="plus"><summary>Voir la solution</summary><ol>${x.sol.map(c => `<li>${txt(c)}</li>`).join('')}</ol><p><a href="#${x.ou}">Le passage du cours</a></p></details></li>`).join('')}</ol></div>`;
}

/* ---------- mémo, lexique, normes, sources ---------- */
function memo() {
  main.className = 'memo'; main.innerHTML = `${bandeau('memo', 'Mémo', 'L’essentiel de chaque chapitre, les mots du métier, l’état des normes et les sources du cours.')}<div class="cadre"><nav class="ancres" aria-label="Dans cette page"><a href="#memo">L’essentiel</a><a href="#lexique">Lexique</a><a href="#normes">Normes</a><a href="#sources">Sources</a></nav><div class="mm">${MEMO.map(m => `<section>${vignette(m[2].replace(/-\d+$/, ''))}<h2><a href="#${m[2]}">${m[0]}</a></h2><div>${txt(m[1])}</div></section>`).join('')}</div><h2 id="s-lexique">Lexique</h2><dl class="lex">${LEXIQUE.map(l => `<div><dt>${l[0]}</dt><dd>${txt(l[1])}</dd></div>`).join('')}</dl><h2 id="s-normes">Normes</h2><div id="no"></div><h2 id="s-sources">Sources</h2><ul class="src">${SOURCES.map(s => `<li><b>${s[2] ? `<a href="${s[2]}">${s[0]}</a>` : s[0]}</b> ${txt(s[1])}</li>`).join('')}</ul></div>`;
  monte($('#no'), 'normes', {});
}

/* ---------- adresses ---------- */
function route() {
  const h = location.hash.slice(1) || 'accueil', m = h.match(/^(.+)-(\d+)$/), c = CH.find(x => x.id === h) || (m && CH.find(x => x.id === m[1])), dans = ['memo', 'lexique', 'normes', 'sources'].includes(h);
  const cle = c ? c.id : dans ? 'memo' : ['exercices', 'mon-projet'].includes(h) ? h : 'accueil', neuf = cle !== page; let nom = '';
  if (neuf) { ferme(); page = cle; if (c) chapitre(c); else if (dans) memo(); else if (cle === 'exercices') exercices(); else if (cle === 'mon-projet') { const f = projet(main); if (f) arrets.push(f); } else accueil(); }
  nom = c ? c.t : { memo: 'Mémo', exercices: 'Exercices', 'mon-projet': 'Mon projet' }[cle]; document.title = (nom ? nom + ' · ' : '') + 'Qualité et éco-conception';
  $$('.haut nav a').forEach(a => { a.hash === '#' + (c ? 'accueil' : cle) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  const cible = document.getElementById('s-' + h), foyer = cible ? $('h2', cible) || cible : $('h1', main);
  if (cible) cible.scrollIntoView(); else scrollTo(0, 0); if (avant !== null && foyer && foyer.tabIndex === -1 && foyer.hasAttribute('tabindex')) foyer.focus({ preventScroll: true }); avant = h;
}
addEventListener('hashchange', route);
route();
}
