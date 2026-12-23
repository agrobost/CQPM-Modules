/* page.js — navigation, étapes, exercices, quiz, mémo et mémoire du lecteur.
   Rien de propre à ce module, sauf CLE et l'accueil : à recopier dans un nouveau module en changeant ces deux points.
   Adresses : #accueil, #<chapitre>-<étape>, #exercices, #exercice-<n>, #quiz, #mon-projet, #memo (et #lexique, #normes, #sources dedans). */
{
const CLE = 'besoin-solution-progression';
const { $, $$, txt, oui, non, melange } = K, CH = CHAPITRES, EX = EXERCICES, QZ = QUIZ, main = $('main'), pied = $('.pied');
let sav = { vu: {}, exo: {}, quiz: null }; try { sav = { ...sav, ...JSON.parse(localStorage.getItem(CLE) || '{}') }; } catch (e) {}
const garde = () => { try { localStorage.setItem(CLE, JSON.stringify(sav)); } catch (e) {} };
let arret = null, qz = null, avant = null;
const ferme = () => { if (arret) arret(); arret = null; K.reussi = () => {}; };
const outil = (b, o, s) => { if (!OUTILS[o]) { b.textContent = 'Outil introuvable : ' + o; return; } arret = OUTILS[o](b, s || {}) || null; };
const fl = { g: '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M11.5 3.5 6 9l5.5 5.5"/></svg>', d: '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M6.5 3.5 12 9l-5.5 5.5"/></svg>' };
const fait = c => (sav.vu[c.id] || []).length, etapes = CH.reduce((a, c) => a + c.et.length, 0), total = () => CH.reduce((a, c) => a + Math.min(fait(c), c.et.length), 0);
const suivante = () => { for (const c of CH) for (let i = 0; i < c.et.length; i++) if (!(sav.vu[c.id] || []).includes(i)) return [c, i]; return null; };

/* ---------- accueil ---------- */
function accueil() {
  const s = suivante(), n = total(); main.className = 'accueil';
  main.innerHTML = `<section class="tete"><div class="cadre"><div class="dit"><h1>Du <span class="be">besoin</span> à la <span class="so">solution</span></h1><p>${txt('Analyse fonctionnelle, cahier des charges, choix d’une solution : onze chapitres courts, avec un vrai réducteur imprimé en 3D comme exemple.')}</p><div class="btns"><a class="btn plein" href="#${s ? s[0].id + '-' + (s[1] + 1) : CH[0].id + '-1'}">${!n ? 'Commencer' : s ? 'Reprendre : ' + s[0].t : 'Relire le cours'}</a></div></div><div class="heros"><div class="vue3" id="heros"></div><div class="fonc" role="group" aria-label="Fonctions du réducteur">${HEROS.map((h, i) => `<button data-i="${i}" style="--c:var(--${h[2]})">${h[0]}</button>`).join('')}</div><p id="heros-t" role="status"></p></div></div></section>
  <div class="cadre">${PARTIES.map((p, k) => `<section class="partie"><header><p>${p.c}</p><h2>${p.t}</h2><p>${txt(p.r)}.</p></header><ol>${CH.map((c, i) => [c, i]).filter(([c]) => c.p === k).map(([c, i]) => `<li><a href="#${c.id}-1"><b>${i + 1}</b><span><strong>${c.t}</strong>${c.r}</span><i class="avance" role="img" aria-label="${fait(c)} étapes vues sur ${c.et.length}">${c.et.map((_, j) => `<s${(sav.vu[c.id] || []).includes(j) ? ' class="vu"' : ''}></s>`).join('')}</i></a></li>`).join('')}</ol></section>`).join('')}
  <nav class="apres" aria-label="S’entraîner et réviser"><a href="#exercices"><strong>S’entraîner</strong>${EX.length} exercices corrigés et ${QZ.length} questions</a><a href="#mon-projet"><strong>Mon projet</strong>Remplis ta propre analyse, puis imprime-la</a><a href="#memo"><strong>Mémo</strong>L’essentiel, le lexique et l’état des normes</a></nav></div>`;
  const R = new Reducteur($('#heros'), { eclat: 1, sur: {} }), va = i => { const h = HEROS[i]; $$('.fonc button', main).forEach((b, j) => b.setAttribute('aria-pressed', j === i)); R.regle({ sur: Object.fromEntries(h[1].map(p => [p, h[2]])), noms: innerWidth < 480 ? [] : h[1] }); $('#heros-t').innerHTML = txt(h[3]); }; va(1);
  $('.fonc', main).onclick = e => { const b = e.target.closest('button'); if (b) va(+b.dataset.i); }; arret = () => R.stop();
}
const HEROS = [
  ['Recevoir la main', ['molette', 'came'], 'fp', 'La <b>molette</b> existe parce que la main doit entrer un mouvement.'],
  ['Réduire la vitesse', ['disque', 'colonnes'], 'fp', 'Le <b>disque</b> et les <b>colonnes</b> existent parce qu’il faut diviser la vitesse par 11.'],
  ['Montrer la sortie', ['plateau'], 'fp', 'Le <b>plateau</b> existe parce que l’œil doit voir la vitesse lente.'],
  ['Tenir sur la table', ['plaque'], 'fc', 'La <b>plaque</b> existe parce que l’objet doit rester posé.']
];

/* ---------- barre du bas ---------- */
function barre(n, i, lien, vu, pr, sv) {
  pied.hidden = false; pied.innerHTML = `<a class="btn rond2" href="#${pr}" aria-label="Précédent">${fl.g}</a><ol class="pas">${Array.from({ length: n }, (_, j) => `<li><a href="#${lien(j)}" class="${j === i ? 'ici' : vu(j) ? 'vu' : ''}" aria-label="${j + 1} sur ${n}"${j === i ? ' aria-current="step"' : ''}></a></li>`).join('')}</ol><a class="btn plein" href="#${sv[0]}">${sv[1]}${fl.d}</a>`;
}
const deplie = p => p ? `<details class="plus"><summary>${txt(p[0])}</summary><div>${txt(p[1])}</div></details>` : '';

/* ---------- une étape du cours ---------- */
function etape(c, i) {
  const e = c.et[i], k = CH.indexOf(c), der = i === c.et.length - 1, vu = sav.vu[c.id] = sav.vu[c.id] || []; if (!vu.includes(i)) { vu.push(i); garde(); } main.className = 'etape';
  main.innerHTML = `<div class="cadre"><article class="texte"><p class="fil"><a href="#accueil">${PARTIES[c.p].c}</a><span>${k + 1}. ${c.t}</span></p><h1 tabindex="-1">${txt(e.t)}</h1>${txt(e.h)}</article><section class="outil" aria-label="${e.t.replace(/"/g, '')} : à manipuler"></section><div class="suite">${deplie(e.plus)}${der ? `<section class="preuves"><h2>Dans ton dossier</h2><p>Les preuves que la commission cherchera pour ce chapitre.</p><ul>${c.dossier.map(d => `<li>${txt(d)}</li>`).join('')}</ul><a href="#mon-projet">Les cocher dans Mon projet</a></section>` : ''}</div></div>`;
  outil($('.outil', main), e.o, e.s);
  const p = CH[k - 1], s = CH[k + 1]; barre(c.et.length, i, j => `${c.id}-${j + 1}`, j => vu.includes(j), i ? `${c.id}-${i}` : p ? `${p.id}-${p.et.length}` : 'accueil', !der ? [`${c.id}-${i + 2}`, 'Suivant'] : s ? [s.id + '-1', 'Chapitre ' + (k + 2)] : ['exercices', 'S’entraîner']);
}

/* ---------- exercices ---------- */
function exercices() {
  main.className = 'liste'; const n = EX.filter((_, i) => sav.exo[i]).length;
  main.innerHTML = `<div class="cadre"><h1 tabindex="-1">S’entraîner</h1><p class="chapo">${n ? `${n} exercice${n > 1 ? 's' : ''} réussi${n > 1 ? 's' : ''} sur ${EX.length}.` : 'Chaque exercice a sa correction, étape par étape.'}</p><ol class="exos">${EX.map((x, i) => `<li><a href="#exercice-${i + 1}"><b>${i + 1}</b><span>${txt(x.t)}</span>${sav.exo[i] ? oui : ''}</a></li>`).join('')}</ol><a class="btn plein large" href="#quiz">Quiz : ${QZ.length} questions${sav.quiz !== null ? `, meilleur score ${sav.quiz}` : ''}</a></div>`;
}
function exercice(i) {
  const x = EX[i]; main.className = 'etape'; main.innerHTML = `<div class="cadre"><article class="texte"><p class="fil"><a href="#exercices">Exercices</a><span>${i + 1} sur ${EX.length}</span></p><h1 tabindex="-1">${txt(x.t)}</h1>${txt(x.h)}</article><section class="outil" aria-label="Réponse"></section><div class="suite"><details class="plus corr"><summary>Voir la correction</summary><ol>${x.cor.map(c => `<li>${txt(c)}</li>`).join('')}</ol></details><p><a href="#${x.ou}">Revoir le cours</a></p></div></div>`;
  outil($('.outil', main), x.o, x.s); K.reussi = () => { if (!sav.exo[i]) { sav.exo[i] = 1; garde(); } $('.corr', main).open = true; };
  barre(EX.length, i, j => `exercice-${j + 1}`, j => !!sav.exo[j], i ? `exercice-${i}` : 'exercices', i < EX.length - 1 ? [`exercice-${i + 2}`, 'Suivant'] : ['quiz', 'Quiz']);
}

/* ---------- quiz ---------- */
function quiz() {
  main.className = 'quiz'; if (!qz) qz = { i: 0, r: [], g: 1 + Math.floor(Math.random() * 90) }; const n = QZ.length; while (qz.r[qz.i] !== undefined) qz.i++;
  if (qz.i >= n) {
    const g = qz.r.filter(Boolean).length, f = QZ.map((q, i) => [q, i]).filter(([, i]) => !qz.r[i]); if (sav.quiz === null || g > sav.quiz) { sav.quiz = g; garde(); }
    main.innerHTML = `<div class="cadre"><h1 tabindex="-1">${g} sur ${n}</h1><p class="chapo">${g === n ? 'Sans faute. Tu maîtrises le module.' : g >= n * .7 ? 'Bon score. Il reste ces points à revoir.' : 'Reprends ces étapes, puis refais le quiz.'}</p>${f.length ? `<ul class="revoir">${f.map(([q]) => `<li><p>${txt(q[0])}</p><p>${oui}${txt(q[1][0])}</p><a href="#${q[3]}">Revoir le cours</a></li>`).join('')}</ul>` : ''}<button class="btn plein" id="encore">Refaire le quiz</button></div>`; $('#encore').onclick = () => { qz = null; quiz(); titre(); }; return;
  }
  const q = QZ[qz.i], R = melange(q[1].map((t, j) => [t, j === 0]), qz.g + qz.i);
  main.innerHTML = `<div class="cadre"><p class="fil"><a href="#exercices">Quiz</a><span>Question ${qz.i + 1} sur ${n}</span></p><i class="jau"><s style="width:${qz.i / n * 100}%"></s></i><h1 tabindex="-1">${txt(q[0])}</h1><div class="qcm">${R.map(r => `<button class="rep" data-v="${r[1] ? 1 : 0}"><span>${txt(r[0])}</span></button>`).join('')}</div><div class="retour" role="status"></div></div>`;
  $('.qcm', main).onclick = e => { const b = e.target.closest('.rep'); if (!b || qz.r[qz.i] !== undefined) return; const v = b.dataset.v === '1'; qz.r[qz.i] = v; $$('.rep', main).forEach(x => { x.disabled = true; if (x.dataset.v === '1') x.classList.add('juste'); }); if (!v) b.classList.add('faux'); $('.retour', main).innerHTML = `<p>${v ? oui : non}${txt(q[2])}</p><button class="btn plein">${qz.i < n - 1 ? 'Question suivante' : 'Voir le résultat'}</button>`; const s = $('.retour .btn', main); s.onclick = () => { qz.i++; quiz(); titre(); }; s.focus({ preventScroll: true }); s.scrollIntoView({ block: 'nearest' }); };
}

/* ---------- mémo, lexique, normes, sources ---------- */
function memo() {
  main.className = 'memo'; main.innerHTML = `<div class="cadre"><h1 tabindex="-1">Mémo</h1><nav class="ancres" aria-label="Dans cette page"><a href="#memo">L’essentiel</a><a href="#lexique">Lexique</a><a href="#normes">Normes</a><a href="#sources">Sources</a></nav><div class="mm">${MEMO.map(m => `<section style="--c:var(--${m[1]})"><h2><a href="#${m[3]}">${m[0]}</a></h2>${txt(m[2])}</section>`).join('')}</div><h2 id="s-lexique">Lexique</h2><dl class="lex">${LEXIQUE.map(l => `<div><dt>${l[0]}</dt><dd>${txt(l[1])}</dd></div>`).join('')}</dl><h2 id="s-normes">Normes</h2><div id="no"></div><h2 id="s-sources">Sources</h2><ul class="src">${SOURCES.map(s => `<li><b>${s[2] ? `<a href="${s[2]}">${s[0]}</a>` : s[0]}</b> ${txt(s[1])}</li>`).join('')}</ul></div>`;
  OUTILS.normes($('#no'), {});
}

/* ---------- adresses ---------- */
const titre = () => { const h = $('h1', main); if (h && avant !== null) h.focus({ preventScroll: true }); scrollTo(0, 0); avant = location.hash; };
function route() {
  ferme(); pied.hidden = true; const h = location.hash.slice(1) || 'accueil', m = h.match(/^(.+)-(\d+)$/), c = m && CH.find(x => x.id === m[1]); let onglet = 'accueil', nom = '', cible = null;
  if (c) { const i = Math.min(Math.max(+m[2] - 1, 0), c.et.length - 1); etape(c, i); nom = c.et[i].t; }
  else if (m && m[1] === 'exercice') { const i = Math.min(Math.max(+m[2] - 1, 0), EX.length - 1); exercice(i); onglet = 'exercices'; nom = EX[i].t; }
  else if (h === 'exercices') { exercices(); onglet = h; nom = 'S’entraîner'; } else if (h === 'quiz') { quiz(); onglet = 'exercices'; nom = 'Quiz'; }
  else if (h === 'mon-projet') { arret = projet(main) || null; onglet = h; nom = 'Mon projet'; }
  else if (['memo', 'lexique', 'normes', 'sources'].includes(h)) { memo(); onglet = 'memo'; nom = 'Mémo'; cible = h !== 'memo' && $('#s-' + h); } else accueil();
  document.title = (nom ? nom + ' · ' : '') + 'Du besoin à la solution'; $$('.haut nav a').forEach(a => { a.hash === '#' + onglet ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); }); titre(); if (cible) cible.scrollIntoView();
}
addEventListener('hashchange', route);
addEventListener('keydown', e => { if (pied.hidden || e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input,textarea,select,button,summary')) return; const a = e.key === 'ArrowRight' ? $('.pied .plein') : e.key === 'ArrowLeft' ? $('.pied .rond2') : null; if (a) a.click(); });
route();
}
