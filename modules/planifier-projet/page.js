/* page.js — navigation, chapitres, exercices, mémo, et le dernier chapitre lu.
   Même fonctionnement que le module « Du besoin à la solution » (copie indépendante). Propre à ce module : CLE, le haut de l'accueil et les titres.
   Adresses : #accueil, #<chapitre>, #<chapitre>-<section>, #exercices, #mon-planning, #memo (et #lexique, #normes, #sources dedans). */
{
const CLE = 'planifier-projet-progression';  /* garde seulement l'identifiant du dernier chapitre ouvert, pour « Reprendre la lecture » */
const { $, $$, txt, img } = K, CH = CHAPITRES, main = $('main');
let lu = ''; try { lu = localStorage.getItem(CLE) || ''; } catch (e) {}
let arrets = [], page = null, avant = null;
const ferme = () => { arrets.forEach(f => f()); arrets = []; }, monte = (b, o, s) => { if (!OUTILS[o]) { b.textContent = 'Schéma introuvable : ' + o; return; } b.classList.add('o-' + o); const f = OUTILS[o](b, s || {}); if (f) arrets.push(f); };
const deplie = p => p ? `<details class="plus"><summary>${txt(p[0])}</summary><div>${txt(p[1])}</div></details>` : '';

/* le bandeau vert sapin en haut d'une page : fil, titre, introduction, image */
const bandeau = (v, titre, intro, fil = '', suite = '') => `<header class="entete"><div class="cadre">${vignette(v)}<div>${fil ? `<p class="fil">${fil}</p>` : ''}<h1 tabindex="-1">${txt(titre)}</h1><p class="intro">${txt(intro)}</p>${suite}</div></div></header>`;

/* ---------- accueil : le vrai chemin critique de l'étude descend jusqu'au moteur ---------- */
function heros(N) {
  const D = $('.dit', N), E = ETUDE, L = E.ref.crit.map(c => [E.T[c], E.ref.R[c]]), { n, rect, mot, image } = DES; let vu = 0, W0 = 0;
  const dessine = () => {
    const w = N.clientWidth, tel = w < 900; if (!w || w === W0) return; W0 = w;
    const t = D.offsetHeight, lh = tel ? 27 : 33, bh = tel ? 17 : 21, ic = tel ? 23 : 28, y0 = tel ? t + 66 : 64, x0 = tel ? 22 : Math.max(w * .43, (w - 1240) / 2 + 560), x1 = tel ? w - 46 : Math.min(w - 90, (w + 1240) / 2 - 96), u = (x1 - x0) / 70, H = y0 + 11 * lh, lv = tel ? Math.min(330, w - 60) : Math.min(520, (x1 - x0) * .72), ev = lv / 530, h = H + (tel ? 92 : 118), x = v => x0 + v * u, k = [];
    [['Janvier', 0], ['Février', 20], ['Mars', 40], ['Avril', 62]].forEach(([m, j]) => k.push(`<path d="M${n(x(j))} ${y0 - 34}V${H + 4}" class="h-m"/>` + (tel && j === 62 ? '' : mot(x(j) + 7, y0 - 20, m, tel ? 14 : 16, 'h-t'))));
    for (let j = 5; j < 70; j += 5) if (![20, 40].includes(j)) k.push(`<path d="M${n(x(j))} ${y0 - 8}V${H + 4}" class="h-s"/>`);
    L.forEach(([q, r], i) => { const y = y0 + i * lh, a = x(r.es), z = x(r.ef); k.push(`<g style="--i:${i}">${i ? `<path d="M${n(a - .5)} ${y - lh + bh}V${y + bh / 2}" class="h-l"/>` : ''}<g class="h-b" style="transform-origin:${n(a)}px ${y}px">${rect(a, y, z - a, bh, 'h-c', 4)}</g><g class="h-i">${rect(z + 7, y + bh / 2 - ic / 2, ic, ic, 'h-f', 7)}${image(q.i, z + 7 + ic * .13, y + bh / 2 - ic * .37, ic * .74)}</g></g>`); });
    const xe = x(70), yv = H + (tel ? 46 : 58), xv = tel ? (w - lv) / 2 + 14 : xe + 34 - lv;
    k.push(`<g class="h-i" style="--i:11"><g transform="translate(${n(xv + 26 * ev)} ${n(yv)}) scale(${n(ev * 100) / 100})" class="coupe">${VERIN.coupe(0)}</g></g>`);
    N.style.height = h + 'px'; const s = K.el(`<svg class="pic vgh${vu ? '' : ' joue'}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${k.join('')}</svg>`), v = $(':scope>svg', N); vu = 1; v ? v.replaceWith(s) : N.prepend(s);
  };
  const ro = new ResizeObserver(() => { const w = N.clientWidth; if (w !== W0) dessine(); }); ro.observe(N); dessine(); if (document.fonts) document.fonts.ready.then(() => { W0 = 0; const v = $(':scope>svg.joue', N); vu = 0; if (N.isConnected) dessine(); }); return () => ro.disconnect();
}
function accueil() {
  const r = CH.find(c => c.id === lu); main.className = 'accueil';
  main.innerHTML = `<section class="hero"><div class="dit"><h1>Planifier<br>son projet</h1><p>${txt('Découper une étude, trouver ce qui commande la date de fin, puis tenir cette date quand tout ne se passe pas comme prévu. Onze chapitres, avec l’étude d’un moteur de portail du début à la fin.')}</p><a class="btn" href="#${r ? r.id : CH[0].id}">${r ? 'Reprendre : ' + r.t : 'Commencer le cours'}</a></div></section>
  <div class="cadre">${PARTIES.map((p, k) => { const L = CH.map((c, i) => [c, i]).filter(([c]) => c.p === k); return `<section class="partie"><header><p>${p.c}</p><h2>${p.t}</h2><p>${txt(p.r)}.</p></header><ol class="n${L.length}">${L.map(([c, i]) => `<li><a class="carte" href="#${c.id}">${vignette(c.id)}<strong><i>${i + 1}</i>${c.t}</strong><span>${txt(c.r)}</span></a></li>`).join('')}</ol></section>`; }).join('')}
  <nav class="apres" aria-label="En plus du cours"><a href="#mon-planning">${pic('gantt')}<span><strong>Mon planning</strong>Tes tâches deviennent un PERT et un Gantt</span></a><a href="#memo">${pic('document')}<span><strong>Mémo</strong>L’essentiel, le lexique et l’état des normes</span></a><a href="#exercices">${pic('calcul')}<span><strong>Exercices</strong>${EXERCICES.length} exercices facultatifs, avec leurs solutions</span></a></nav></div>`;
  arrets.push(heros($('.hero', main)));
}

/* ---------- un chapitre : une page à lire de haut en bas ---------- */
function chapitre(c) {
  const k = CH.indexOf(c), p = CH[k - 1], s = CH[k + 1]; lu = c.id; try { localStorage.setItem(CLE, lu); } catch (e) {} main.className = 'chapitre';
  main.innerHTML = `${bandeau(c.id, c.t, c.intro, `<a href="#accueil">${PARTIES[c.p].c}</a><span>Chapitre ${k + 1} sur ${CH.length}</span>`, `<ol class="plan" aria-label="Dans ce chapitre">${c.et.map((e, i) => `<li><a href="#${c.id}-${i + 1}">${txt(e.t)}</a></li>`).join('')}</ol>`)}
  ${c.et.map((e, i) => `<section class="section${e.large ? ' large' : ''}" id="s-${c.id}-${i + 1}"><div class="cadre"><div class="texte"><h2 tabindex="-1">${txt(e.t)}</h2>${txt(e.h)}</div><div class="outil"></div>${deplie(e.plus)}</div></section>`).join('')}
  <div class="fin-c"><div class="cadre"><section><h2>À retenir</h2><ul>${c.retenir.map(x => `<li>${K.oui}${txt(x)}</li>`).join('')}</ul></section><section class="garder"><h2>Pour ton rapport</h2><p>Ce chapitre t’aide à préparer :</p><ul>${c.dossier.map(x => `<li>${K.oui}${txt(x)}</li>`).join('')}</ul></section>
  <nav class="voisins" aria-label="Chapitres voisins"><a class="btn" href="#${p ? p.id : 'accueil'}">${p ? `Chapitre ${k} : ${txt(p.t)}` : 'Tous les chapitres'}</a><a class="btn plein" href="#${s ? s.id : 'mon-planning'}">${s ? `Chapitre ${k + 2} : ${txt(s.t)}` : 'Faire mon planning'}</a></nav></div></div>`;
  $$('.outil', main).forEach((b, i) => monte(b, c.et[i].o, c.et[i].s));
}

/* ---------- exercices facultatifs : un énoncé, puis sa solution à déplier ---------- */
function exercices() {
  main.className = 'liste'; main.innerHTML = `${bandeau('exercices', 'Exercices', 'Ils sont facultatifs : le cours se suffit à lui-même. Rien n’est noté ni enregistré.')}<div class="cadre"><ol class="exos">${EXERCICES.map(x => `<li>${img(x.i)}<h2>${txt(x.t)}</h2><div>${txt(x.h)}</div><details class="plus"><summary>Voir la solution</summary><ol>${x.sol.map(c => `<li>${txt(c)}</li>`).join('')}</ol><p><a href="#${x.ou}">Le passage du cours</a></p></details></li>`).join('')}</ol></div>`;
}

/* ---------- mémo, lexique, normes, sources ---------- */
function memo() {
  main.className = 'memo'; main.innerHTML = `${bandeau('memo', 'Mémo', 'L’essentiel de chaque chapitre, les mots du métier, l’état des normes et les sources du cours.')}<div class="cadre"><nav class="ancres" aria-label="Dans cette page"><a href="#memo">L’essentiel</a><a href="#lexique">Lexique</a><a href="#normes">Normes</a><a href="#sources">Sources</a></nav><div class="mm">${MEMO.map(m => `<section>${vignette(m[2].replace(/-\d+$/, ''))}<h2><a href="#${m[2]}">${m[0]}</a></h2><div>${txt(m[1])}</div></section>`).join('')}</div><h2 id="s-lexique">Lexique</h2><dl class="lex">${LEXIQUE.map(l => `<div><dt>${l[0]}</dt><dd>${txt(l[1])}</dd></div>`).join('')}</dl><h2 id="s-normes">Normes</h2><p>${txt(NORMES.note)}</p><div id="no"></div><h2 id="s-sources">Sources</h2><ul class="src">${SOURCES.map(s => `<li><b>${s[2] ? `<a href="${s[2]}">${s[0]}</a>` : s[0]}</b> ${txt(s[1])}</li>`).join('')}</ul></div>`;
  monte($('#no'), 'tableau', { tete: ['Norme', 'Sujet', 'État'], lignes: NORMES.L.map(l => [`<a href="${l[3]}">${l[0]}</a>`, l[1], l[2]]) });
}

/* ---------- adresses ---------- */
function route() {
  const h = location.hash.slice(1) || 'accueil', m = h.match(/^(.+)-(\d+)$/), c = CH.find(x => x.id === h) || (m && CH.find(x => x.id === m[1])), dans = ['memo', 'lexique', 'normes', 'sources'].includes(h);
  const cle = c ? c.id : dans ? 'memo' : ['exercices', 'mon-planning'].includes(h) ? h : 'accueil', neuf = cle !== page; let nom = '';
  if (neuf) { ferme(); page = cle; if (c) chapitre(c); else if (dans) memo(); else if (cle === 'exercices') exercices(); else if (cle === 'mon-planning') { const f = planning(main, bandeau); if (f) arrets.push(f); } else accueil(); }
  nom = c ? c.t : { memo: 'Mémo', exercices: 'Exercices', 'mon-planning': 'Mon planning' }[cle]; document.title = (nom ? nom + ' · ' : '') + 'Planifier son projet';
  $$('.haut nav a').forEach(a => { a.hash === '#' + (c ? 'accueil' : cle) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  const cible = document.getElementById('s-' + h), foyer = cible ? $('h2', cible) || cible : $('h1', main);
  if (cible) cible.scrollIntoView(); else scrollTo(0, 0); if (avant !== null && foyer && foyer.tabIndex === -1 && foyer.hasAttribute('tabindex')) foyer.focus({ preventScroll: true }); avant = h;
}
addEventListener('hashchange', route);
route();
}
