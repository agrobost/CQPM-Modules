/* page.js — navigation, chapitres, exercices, mémo, et le dernier chapitre lu.
   Rien de propre à ce module, sauf CLE et le haut de l'accueil : à recopier dans un nouveau module en changeant ces deux points.
   Adresses : #accueil, #<chapitre>, #<chapitre>-<section>, #exercices, #mon-projet, #memo (et #lexique, #normes, #sources dedans). */
{
const CLE = 'besoin-solution-progression';  /* garde seulement l'identifiant du dernier chapitre ouvert, pour « Reprendre la lecture » */
const { $, $$, txt, img } = K, CH = CHAPITRES, main = $('main');
let lu = ''; try { lu = localStorage.getItem(CLE) || ''; } catch (e) {}
let arrets = [], page = null, avant = null;
const ferme = () => { arrets.forEach(f => f()); arrets = []; }, monte = (b, o, s) => { if (!OUTILS[o]) { b.textContent = 'Schéma introuvable : ' + o; return; } const f = OUTILS[o](b, s || {}); if (f) arrets.push(f); };
const deplie = p => p ? `<details class="plus"><summary>${txt(p[0])}</summary><div>${txt(p[1])}</div></details>` : '';

/* le bandeau bleu nuit en haut d'une page : fil, titre, introduction, image */
const bandeau = (v, titre, intro, fil = '', suite = '') => `<header class="entete"><div class="cadre">${vignette(v)}<div>${fil ? `<p class="fil">${fil}</p>` : ''}<h1 tabindex="-1">${txt(titre)}</h1><p class="intro">${txt(intro)}</p>${suite}</div></div></header>`;

/* ---------- accueil : la nuit, vue de dessus. Le portail s'ouvre, et les phares de la voiture éclairent le titre ----------
   Le texte existe deux fois : en blanc sur la nuit, et en noir dans .lit, la zone éclairée, découpée au contour de la lumière. */
function heros(N) {
  const D = $('.dit', N), lit = document.createElement('div'), G = 4040, L = 2000, fin = 82; lit.className = 'lit'; lit.inert = true; lit.setAttribute('aria-hidden', 'true'); lit.append(D.cloneNode(true));
  N.insertAdjacentHTML('afterbegin', '<svg class="fond" aria-hidden="true"></svg>'); N.append(lit); N.insertAdjacentHTML('beforeend', '<svg class="scene" aria-hidden="true"></svg>');
  const fond = $('.fond', N), scene = $('.scene', N); let a = K.calme() ? fin : 9, M = null, ra = 0;
  /* position du portail dans la page : mur à droite sur ordinateur, en bas sur téléphone ; k = pixels par millimètre */
  const place = () => {
    const w = N.clientWidth, tel = w < 900; if (!w) return 0; const h0 = tel ? 0 : Math.max(430, Math.min(540, w * .37)), k = tel ? Math.min(.085, w / 5600) : h0 / 6600, y0 = tel ? D.offsetHeight + 26 + L * k : 0, h = tel ? y0 + 2750 * k : h0, x0 = w - Math.max(3500 * k, (w - 1240) / 2);
    M = { w, h, k, tel, pt: (x, y) => (tel ? [w / 2 - (x - G / 2) * k, y0 - y * k] : [x0 - y * k, h / 2 + (x - G / 2) * k]), t: tel ? `translate(${w / 2} ${y0}) rotate(180) scale(${k}) translate(${-G / 2} 0)` : `translate(${x0} ${h / 2}) rotate(90) scale(${k}) translate(${-G / 2} 0)` };
    N.style.height = h + 'px'; [fond, scene].forEach(s => s.setAttribute('viewBox', `0 0 ${w} ${h}`));
    const mur = [0, 1].map(q => `<g${q ? ` transform="translate(${G} 0) scale(-1 1)"` : ''}>${Array.from({ length: 14 }, (_, i) => `<rect x="${-930 - i * 400}" y="-90" width="400" height="180" fill="#6f6a62" stroke="#071a3c" stroke-width="1.5"/>`).join('')}${[[-900, 330, 260], [-1330, 420, 330], [-1850, 350, 280], [-2300, 430, 340], [-2850, 360, 290], [-3300, 420, 320]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#164a63"/><circle cx="${x + r * .3}" cy="${y + r * .25}" r="${r * .55}" fill="#1d5a70"/>`).join('')}</g>`).join('');
    fond.innerHTML = `<path class="pen" fill="#1c4b94"/><g transform="${M.t}"><rect x="-9000" y="-9000" width="22000" height="8920" fill="#071f48"/><path d="M-9000 -420H13000" stroke="#1c3f7d" stroke-width="2" vector-effect="non-scaling-stroke"/></g>`;
    scene.innerHTML = `<g transform="${M.t}" class="pic"><g class="gros">${mur}</g><g class="vx"></g>${VERIN.auto(G / 2, -3150)}</g>`; return 1;
  };
  const ouvre = () => {
    const r = a * Math.PI / 180, c = L * Math.cos(r), y = L * Math.sin(r), g = G / 2 - c, loin = 30000, cone = (m, e) => [[G / 2 - 700, -1050], [0, 0], [c, y], [G / 2 - g * e - m * (loin - y), loin], [G / 2 + g * e + m * (loin - y), loin], [G - c, y], [G, 0], [G / 2 + 700, -1050]].map(p => M.pt(...p).map(v => Math.round(v * 10) / 10)), m = 1.4 * g / (y + 1000);
    const [x, z] = M.pt(G / 2, 0); lit.style.clipPath = `polygon(${cone(m, 1).map(p => p[0] + 'px ' + p[1] + 'px').join(',')})`; lit.style.background = `radial-gradient(circle at ${x}px ${z}px,#fffbe6,#ffec9f ${Math.round(5200 * M.k)}px,#ffdd6b ${Math.round(13000 * M.k)}px)`;
    $('.pen', fond).setAttribute('d', 'M' + cone(m * 1.55, 1).map(p => p.join(' ')).join('L') + 'Z'); const v = VERIN.plan(a); $('.vx', scene).innerHTML = v + `<g transform="translate(${G} 0) scale(-1 1)">${v}</g>`;
  };
  const dessine = () => { if (place()) ouvre(); }, ro = new ResizeObserver(dessine); dessine(); ro.observe(D); ro.observe(N.parentNode);
  if (a < fin) { let t0 = 0; const pas = t => { t0 = t0 || t; const u = Math.min(1, Math.max(0, (t - t0 - 350) / 2600)), a1 = 9 + (fin - 9) * (u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2); if (a1 !== a) { a = a1; if (M) ouvre(); } if (u < 1) ra = requestAnimationFrame(pas); }; ra = requestAnimationFrame(pas); }
  return () => { ro.disconnect(); cancelAnimationFrame(ra); };
}
function accueil() {
  const r = CH.find(c => c.id === lu); main.className = 'accueil';
  main.innerHTML = `<section class="nuit"><div class="dit"><h1>Du besoin<br>à la solution</h1><p>${txt('Comment passer d’un problème à un bon produit, expliqué en onze chapitres avec un seul exemple, étudié en entier : un moteur de portail.')}</p><a class="btn" href="#${r ? r.id : CH[0].id}">${r ? 'Reprendre : ' + r.t : 'Commencer le cours'}</a></div></section>
  <div class="cadre">${PARTIES.map((p, k) => { const L = CH.map((c, i) => [c, i]).filter(([c]) => c.p === k); return `<section class="partie"><header><p>${p.c}</p><h2>${p.t}</h2><p>${txt(p.r)}.</p></header><ol>${L.map(([c, i]) => `<li><a class="carte" href="#${c.id}">${vignette(c.id)}<strong><i>${i + 1}</i>${c.t}</strong><span>${txt(c.r)}</span>${L.length === 1 ? `<ul>${c.et.map(e => `<li>${txt(e.t)}</li>`).join('')}</ul>` : ''}</a></li>`).join('')}</ol></section>`; }).join('')}
  <nav class="apres" aria-label="En plus du cours"><a href="#memo">${pic('revendications')}<span><strong>Mémo</strong>L’essentiel, le lexique et l’état des normes</span></a><a href="#mon-projet">${pic('dessins')}<span><strong>Mon projet</strong>Une feuille à remplir pour ton propre dossier</span></a><a href="#exercices">${pic('calcul')}<span><strong>Exercices</strong>${EXERCICES.length} exercices facultatifs, avec leurs solutions</span></a></nav></div>`;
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
  nom = c ? c.t : { memo: 'Mémo', exercices: 'Exercices', 'mon-projet': 'Mon projet' }[cle]; document.title = (nom ? nom + ' · ' : '') + 'Du besoin à la solution';
  $$('.haut nav a').forEach(a => { a.hash === '#' + (c ? 'accueil' : cle) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  const cible = document.getElementById('s-' + h), foyer = cible ? $('h2', cible) || cible : $('h1', main);
  if (cible) cible.scrollIntoView(); else scrollTo(0, 0); if (avant !== null && foyer && foyer.tabIndex === -1 && foyer.hasAttribute('tabindex')) foyer.focus({ preventScroll: true }); avant = h;
}
addEventListener('hashchange', route);
route();
}
