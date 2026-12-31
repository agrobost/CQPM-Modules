/* page.js — navigation, accueil, chapitres, rapport modèle, mémo, et le dernier chapitre lu.
   Adresses : #accueil, #<chapitre>, #<chapitre>-<section>, #liste (et #liste-<bloc>), #modele (et #modele-<page>), #memo (et #lexique, #sources dedans). */
{
const CLE = 'rapport-oral-progression';  /* garde seulement l'identifiant du dernier chapitre ouvert, pour « Reprendre la lecture » */
const { $, $$, txt } = K, CH = CHAPITRES, main = $('main');
let lu = ''; try { lu = localStorage.getItem(CLE) || ''; } catch (e) {}
let arrets = [], page = null, avant = null;
const ferme = () => { arrets.forEach(f => f()); arrets = []; }, monte = (b, o, s) => { if (!OUTILS[o]) { b.textContent = 'Schéma introuvable : ' + o; return; } b.classList.add('o-' + o); const f = OUTILS[o](b, s || {}); if (f) arrets.push(f); };
const deplie = p => p ? `<details class="plus"><summary>${txt(p[0])}</summary><div>${txt(p[1])}</div></details>` : '';

/* le bandeau grenat en haut d'une page : fil, titre, introduction, image */
const bandeau = (v, titre, intro, fil = '', suite = '') => `<header class="entete"><div class="cadre">${vignette(v)}<div>${fil ? `<p class="fil">${fil}</p>` : ''}<h1 tabindex="-1">${txt(titre)}</h1><p class="intro">${txt(intro)}</p>${suite}</div></div></header>`;

/* ---------- accueil : la chemise grenat, et quatre papiers qui en sortent ---------- */
function heros(N) {
  const D = $('.dit', N), s = K.el('<svg class="scene pic" aria-hidden="true"></svg>'); N.prepend(s);
  const place = () => { const w = N.clientWidth; if (!w) return; const tel = w < 900, h0 = tel ? D.offsetHeight + 26 : 0, h = tel ? h0 + Math.min(330, w * .72) : Math.max(524, Math.min(600, w * .41)); N.style.height = h + 'px'; s.setAttribute('viewBox', `0 0 ${w} ${h}`); s.innerHTML = SCENES.chemise(w, h, h0, tel); };
  if (!K.calme()) { s.classList.add('range'); requestAnimationFrame(() => requestAnimationFrame(() => s.classList.remove('range'))); }
  const ro = new ResizeObserver(place); place(); ro.observe(D); ro.observe(N.parentNode); return () => ro.disconnect();
}
function accueil() {
  const r = CH.find(c => c.id === lu); main.className = 'accueil';
  main.innerHTML = `<section class="hero"><div class="dit"><div class="etiq"><h1>Rapport<br>et oral</h1></div><p>${txt('Ce qu’il faut rapporter du stage, comment l’écrire, et comment le défendre. Dix chapitres, et le rapport complet d’un moteur de portail à feuilleter.')}</p><div class="btns"><a class="btn plein" href="#liste">La liste à emporter en stage</a><a class="btn" href="#${r ? r.id : CH[0].id}">${r ? 'Reprendre : ' + r.t : 'Commencer le cours'}</a></div></div></section>
  <div class="cadre">${PARTIES.map((p, k) => { const L = CH.map((c, i) => [c, i]).filter(([c]) => c.p === k); return `<section class="partie"><header><p>${p.c}</p><h2>${p.t}</h2><p>${txt(p.r)}.</p></header><ol style="--n:${L.length}">${L.map(([c, i]) => `<li><a class="carte" href="#${c.id}">${vignette(c.id)}<strong><i>${i + 1}</i>${txt(c.t)}</strong><span>${txt(c.r)}</span></a></li>`).join('')}</ol></section>`; }).join('')}
  <nav class="apres" aria-label="En plus du cours"><a href="#liste">${pic('valider')}<span><strong>La liste</strong>À cocher ou à imprimer, semaine après semaine</span></a><a href="#modele">${pic('page')}<span><strong>Le modèle</strong>Un rapport de 34 pages à feuilleter</span></a><a href="#memo">${pic('revendications')}<span><strong>Mémo</strong>L’essentiel, le lexique et les sources</span></a></nav></div>`;
  arrets.push(heros($('.hero', main)));
}

/* ---------- un chapitre : une page à lire de haut en bas ---------- */
function chapitre(c) {
  const k = CH.indexOf(c), p = CH[k - 1], s = CH[k + 1]; lu = c.id; try { localStorage.setItem(CLE, lu); } catch (e) {} main.className = 'chapitre';
  main.innerHTML = `${bandeau(c.id, c.t, c.intro, `<a href="#accueil">${PARTIES[c.p].c}</a><span>Chapitre ${k + 1} sur ${CH.length}</span>`, `<ol class="plan" aria-label="Dans ce chapitre">${c.et.map((e, i) => `<li><a href="#${c.id}-${i + 1}">${txt(e.t)}</a></li>`).join('')}</ol>`)}
  ${c.et.map((e, i) => `<section class="section${e.large ? ' large' : ''}${e.nu ? ' nu' : ''}" id="s-${c.id}-${i + 1}"><div class="cadre"><div class="texte"><h2 tabindex="-1">${txt(e.t)}</h2>${txt(e.h)}</div><div class="outil"></div>${deplie(e.plus)}</div></section>`).join('')}
  <div class="fin"><div class="cadre"><section><h2>À retenir</h2><ul>${c.retenir.map(x => `<li>${K.oui}${txt(x)}</li>`).join('')}</ul></section><section class="garder"><h2>À faire cette semaine</h2><ul>${c.faire.map(x => `<li>${K.oui}${txt(x)}</li>`).join('')}</ul></section>
  <nav class="voisins" aria-label="Chapitres voisins"><a class="btn" href="#${p ? p.id : 'accueil'}">${p ? `Chapitre ${k} : ${txt(p.t)}` : 'Tous les chapitres'}</a><a class="btn plein" href="#${s ? s.id : 'memo'}">${s ? `Chapitre ${k + 2} : ${txt(s.t)}` : 'Le mémo du cours'}</a></nav></div></div>`;
  $$('.outil', main).forEach((b, i) => monte(b, c.et[i].o, c.et[i].s));
}

/* ---------- le rapport modèle, seul sur sa page ---------- */
function modele() {
  main.className = 'modele'; main.innerHTML = `${bandeau('modele', 'Le rapport modèle', 'Le rapport d’une étude que le site raconte en entier : un moteur de portail. Regarde ce que chaque page montre, puis mets ton travail à la place.')}<div class="cadre"><div class="outil"></div></div>`;
  monte($('.outil', main), 'feuilleter', { seul: 1 });
}

/* ---------- mémo, lexique, sources ---------- */
function memo() {
  main.className = 'memo'; main.innerHTML = `${bandeau('memo', 'Mémo', 'L’essentiel de chaque chapitre, les mots du métier et les sources du cours.')}<div class="cadre"><nav class="ancres" aria-label="Dans cette page"><a href="#memo">L’essentiel</a><a href="#lexique">Lexique</a><a href="#sources">Sources</a></nav><div class="mm">${MEMO.map(m => `<section>${vignette(m[2].replace(/-\d+$/, ''))}<h2><a href="#${m[2]}">${txt(m[0])}</a></h2><div>${txt(m[1])}</div></section>`).join('')}</div><h2 id="s-lexique">Lexique</h2><dl class="lex">${LEXIQUE.map(l => `<div><dt>${l[0]}</dt><dd>${txt(l[1])}</dd></div>`).join('')}</dl><h2 id="s-sources">Sources</h2><ul class="src">${SOURCES.map(s => `<li><b>${s[2] ? `<a href="${s[2]}">${s[0]}</a>` : s[0]}</b> ${txt(s[1])}</li>`).join('')}</ul></div>`;
}

/* ---------- adresses ---------- */
function route() {
  const h = location.hash.slice(1) || 'accueil', m = h.match(/^(.+)-(\d+)$/), c = CH.find(x => x.id === h) || (m && CH.find(x => x.id === m[1])), dans = ['memo', 'lexique', 'sources'].includes(h);
  const cle = c ? c.id : dans ? 'memo' : /^liste(-|$)/.test(h) ? 'liste' : /^modele(-|$)/.test(h) ? 'modele' : 'accueil', neuf = cle !== page;
  if (neuf) { ferme(); page = cle; if (c) chapitre(c); else if (dans) memo(); else if (cle === 'liste') pageListe(main); else if (cle === 'modele') modele(); else accueil(); }
  const nom = c ? c.t : { memo: 'Mémo', liste: 'La liste à emporter', modele: 'Le rapport modèle' }[cle]; document.title = (nom ? nom + ' · ' : '') + 'Rapport et oral';
  $$('.haut nav a').forEach(a => { a.hash === '#' + (c ? 'accueil' : cle) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  const cible = document.getElementById('s-' + h), foyer = cible ? $('h2', cible) || cible : $('h1', main);
  if (cible) cible.scrollIntoView(); else if (/^modele-/.test(h)) { if (neuf) $('.feu', main).scrollIntoView(); } else if (neuf || !m) scrollTo(0, 0); if (avant !== null && foyer && foyer.tabIndex === -1 && foyer.hasAttribute('tabindex')) foyer.focus({ preventScroll: true }); avant = h;
}
addEventListener('hashchange', route);
route();
}
