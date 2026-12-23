/* page.js — navigation, chapitres, exercices, mémo, et le dernier chapitre lu.
   Rien de propre à ce module, sauf CLE et l'accueil : à recopier dans un nouveau module en changeant ces deux points.
   Adresses : #accueil, #<chapitre>, #<chapitre>-<section>, #exercices, #mon-projet, #memo (et #lexique, #normes, #sources dedans). */
{
const CLE = 'besoin-solution-progression';  /* garde seulement l'identifiant du dernier chapitre ouvert, pour « Reprendre la lecture » */
const { $, $$, txt } = K, CH = CHAPITRES, main = $('main');
let lu = ''; try { lu = localStorage.getItem(CLE) || ''; } catch (e) {}
let arrets = [], page = null, avant = null;
const ferme = () => { arrets.forEach(f => f()); arrets = []; }, monte = (b, o, s) => { if (!OUTILS[o]) { b.textContent = 'Schéma introuvable : ' + o; return; } const f = OUTILS[o](b, s || {}); if (f) arrets.push(f); };
const deplie = p => p ? `<details class="plus"><summary>${txt(p[0])}</summary><div>${txt(p[1])}</div></details>` : '';

/* ---------- accueil ---------- */
const HEROS = [
  ['Éclairer', ['led', 'reflecteur', 'vitre'], 'fp', 'Fonction principale. La <b>LED</b>, le <b>réflecteur</b> et la <b>vitre</b> existent parce que la personne veut voir une zone sombre.'],
  ['Redonner de l’énergie', ['bouchon', 'ressort', 'pile'], 'fp', 'Fonction principale. Le <b>bouchon</b> se dévisse parce qu’il faut pouvoir changer la pile.'],
  ['Tenir dans une main', ['corps'], 'fc', 'Contrainte. Le <b>corps</b> est fin et rainuré parce que la main doit le serrer.'],
  ['Résister à la pluie', ['joint'], 'fc', 'Contrainte. Le <b>joint</b> existe parce que l’eau ne doit pas entrer.']
];
function accueil() {
  const r = CH.find(c => c.id === lu); main.className = 'accueil';
  main.innerHTML = `<section class="tete"><div class="cadre"><div class="dit"><h1>Du <span class="be">besoin</span> à la <span class="so">solution</span></h1><p>${txt('Comment passer d’un problème à un bon produit : l’analyse fonctionnelle, le cahier des charges et le choix d’une solution, expliqués en onze chapitres. Une simple lampe de poche sert d’exemple.')}</p><div class="btns"><a class="btn plein" href="#${r ? r.id : CH[0].id}">${r ? 'Reprendre : ' + r.t : 'Commencer le cours'}</a></div></div><div class="heros"><div class="vue3" id="heros"></div><div class="fonc" role="group" aria-label="Fonctions de la lampe">${HEROS.map((h, i) => `<button data-i="${i}" aria-pressed="false" style="--c:var(--${h[2]})">${h[0]}</button>`).join('')}</div><p id="heros-t" role="status"></p></div></div></section>
  <div class="cadre">${PARTIES.map((p, k) => `<section class="partie"><header><p>${p.c}</p><h2>${p.t}</h2><p>${txt(p.r)}.</p></header><ol>${CH.map((c, i) => [c, i]).filter(([c]) => c.p === k).map(([c, i]) => `<li><a href="#${c.id}"><b>${i + 1}</b><span><strong>${c.t}</strong>${c.r}</span></a></li>`).join('')}</ol></section>`).join('')}
  <nav class="apres" aria-label="En plus du cours"><a href="#memo"><strong>Mémo</strong>L’essentiel, le lexique et l’état des normes</a><a href="#mon-projet"><strong>Mon projet</strong>Une feuille à remplir pour ton propre dossier</a><a href="#exercices"><strong>Exercices</strong>${EXERCICES.length} exercices facultatifs, avec leurs solutions</a></nav></div>`;
  const R = new Lampe($('#heros'), { eclat: 0, allumee: true, label: 'Une lampe de poche. Choisir une fonction l’ouvre et colore les pièces qui la réalisent.' }); let on = -1;
  const va = i => { on = i === on ? -1 : i; const h = HEROS[on]; $$('.fonc button', main).forEach((b, j) => b.setAttribute('aria-pressed', j === on)); R.regle(h ? { eclat: 1, allumee: false, sur: Object.fromEntries(h[1].map(p => [p, h[2]])), noms: innerWidth < 350 ? [] : h[1] } : { eclat: 0, allumee: true, sur: {}, noms: [] }); $('#heros-t').innerHTML = txt(h ? h[3] : 'Touche une fonction : la lampe s’ouvre et montre les pièces qui la réalisent.'); }; va(-1);
  $('.fonc', main).onclick = e => { const b = e.target.closest('button'); if (b) va(+b.dataset.i); }; arrets.push(() => R.stop());
}

/* ---------- un chapitre : une page à lire de haut en bas ---------- */
function chapitre(c) {
  const k = CH.indexOf(c), p = CH[k - 1], s = CH[k + 1]; lu = c.id; try { localStorage.setItem(CLE, lu); } catch (e) {} main.className = 'chapitre';
  main.innerHTML = `<header class="entete"><div class="cadre"><p class="fil"><a href="#accueil">${PARTIES[c.p].c}</a><span>Chapitre ${k + 1} sur ${CH.length}</span></p><h1 tabindex="-1">${txt(c.t)}</h1><p class="intro">${txt(c.intro)}</p><ol class="plan" aria-label="Dans ce chapitre">${c.et.map((e, i) => `<li><a href="#${c.id}-${i + 1}">${txt(e.t)}</a></li>`).join('')}</ol></div></header>
  ${c.et.map((e, i) => `<section class="section" id="s-${c.id}-${i + 1}"><div class="cadre"><div class="texte"><h2 tabindex="-1">${txt(e.t)}</h2>${txt(e.h)}</div><div class="outil"></div>${deplie(e.plus)}</div></section>`).join('')}
  <div class="fin"><div class="cadre"><section><h2>À retenir</h2><ul>${c.retenir.map(x => `<li>${txt(x)}</li>`).join('')}</ul></section><section class="garder"><h2>Pour ton rapport</h2><p>Ce chapitre t’aide à préparer :</p><ul>${c.dossier.map(x => `<li>${txt(x)}</li>`).join('')}</ul></section>
  <nav class="voisins" aria-label="Chapitres voisins"><a class="btn" href="#${p ? p.id : 'accueil'}">${p ? `Chapitre ${k} : ${txt(p.t)}` : 'Tous les chapitres'}</a><a class="btn plein" href="#${s ? s.id : 'memo'}">${s ? `Chapitre ${k + 2} : ${txt(s.t)}` : 'Le mémo du cours'}</a></nav></div></div>`;
  $$('.outil', main).forEach((b, i) => monte(b, c.et[i].o, c.et[i].s));
}

/* ---------- exercices facultatifs : un énoncé, puis sa solution à déplier ---------- */
function exercices() {
  main.className = 'liste'; main.innerHTML = `<div class="cadre"><h1 tabindex="-1">Exercices</h1><p class="chapo">Ils sont facultatifs : le cours se suffit à lui-même. Rien n’est noté ni enregistré.</p><ol class="exos">${EXERCICES.map(x => `<li><h2>${txt(x.t)}</h2>${txt(x.h)}<details class="plus"><summary>Voir la solution</summary><ol>${x.sol.map(c => `<li>${txt(c)}</li>`).join('')}</ol><p><a href="#${x.ou}">Le passage du cours</a></p></details></li>`).join('')}</ol></div>`;
}

/* ---------- mémo, lexique, normes, sources ---------- */
function memo() {
  main.className = 'memo'; main.innerHTML = `<div class="cadre"><h1 tabindex="-1">Mémo</h1><nav class="ancres" aria-label="Dans cette page"><a href="#memo">L’essentiel</a><a href="#lexique">Lexique</a><a href="#normes">Normes</a><a href="#sources">Sources</a></nav><div class="mm">${MEMO.map(m => `<section style="--c:var(--${m[1]})"><h2><a href="#${m[3]}">${m[0]}</a></h2>${txt(m[2])}</section>`).join('')}</div><h2 id="s-lexique">Lexique</h2><dl class="lex">${LEXIQUE.map(l => `<div><dt>${l[0]}</dt><dd>${txt(l[1])}</dd></div>`).join('')}</dl><h2 id="s-normes">Normes</h2><div id="no"></div><h2 id="s-sources">Sources</h2><ul class="src">${SOURCES.map(s => `<li><b>${s[2] ? `<a href="${s[2]}">${s[0]}</a>` : s[0]}</b> ${txt(s[1])}</li>`).join('')}</ul></div>`;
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
