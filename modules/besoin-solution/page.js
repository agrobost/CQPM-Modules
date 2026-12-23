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

/* ---------- accueil : la lampe éclaire le titre ---------- */
function heros(N) {
  const D = $('.dit', N), { S } = DES, dessine = () => {
    const w = N.clientWidth, tel = w < 900; if (!w) return; const t = D.offsetHeight, L = tel ? 190 : Math.min(400, w * .3), h = tel ? t + L + 60 : Math.max(430, Math.min(540, w * .37)), ech = L / 98, [x, y, a] = tel ? [w / 2, h + 34, 180] : [w - Math.max(40, (w - 1240) / 2 + w * .02), h * .54, 90], r = 11.8 * ech, bx = tel ? x : x - L, by = tel ? y - L : y;
    const cone = tel ? (c, e) => `M${bx - r} ${by}L${-w * c} -20H${w * (1 + c)}L${bx + r} ${by}Z` : (c, e) => `M${bx} ${by - r}L-20 ${-h * e}V${h * (1 + e)}L${bx} ${by + r}Z`;
    const s = S('svg', { viewBox: `0 0 ${w} ${h}`, 'aria-hidden': 'true' }); N.style.height = h + 'px';
    s.innerHTML = `<defs><linearGradient id="fx" ${tel ? 'x1="0" x2="0" y1="1" y2="0"' : 'x1="1" x2="0" y1="0" y2="0"'}><stop offset="0" stop-color="#fffbe6"/><stop offset=".3" stop-color="#ffeb9c"/><stop offset="1" stop-color="#ffdd6b"/></linearGradient></defs><path d="${cone(.75, .42)}" fill="#1c4b94"/><path d="${cone(.36, .12)}" fill="url(#fx)"/>`;
    s.append(S('g', { transform: `translate(${x} ${y}) rotate(${a})` }, LampeSVG.assemblee(L))); const v = $(':scope>svg', N); v ? v.replaceWith(s) : N.prepend(s);
  };
  const ro = new ResizeObserver(dessine); ro.observe(D); ro.observe(N.parentNode); dessine(); return () => ro.disconnect();
}
function accueil() {
  const r = CH.find(c => c.id === lu); main.className = 'accueil';
  main.innerHTML = `<section class="nuit"><div class="dit"><h1>Du besoin<br>à la solution</h1><p>${txt('Comment passer d’un problème à un bon produit, expliqué en onze chapitres avec une simple lampe de poche.')}</p><a class="btn" href="#${r ? r.id : CH[0].id}">${r ? 'Reprendre : ' + r.t : 'Commencer le cours'}</a></div></section>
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
