/* outils.js — outils réutilisables, sans rien de propre à ce module : à recopier tels quels dans un nouveau module.
   Un outil est une fonction OUTILS.nom(boite, s) : elle remplit la boîte avec l'état s écrit dans cours.js ou entrainement.js.
   Elle peut renvoyer une fonction d'arrêt. Dans un exercice, elle appelle K.reussi() quand tout est juste. */
{
const el = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const nb = '\u00a0', fin = '\u202f';
/* coupures interdites : ponctuation haute, guillemets, unités, normes, « peut-on » */
const txt = h => h.replace(/ ([:;?!»%€])/g, nb + '$1').replace(/« /g, '«' + nb).replace(/([a-zé])-(t-)?(il|elle|on|ce|tu|je|moi|toi|le|la|les|y)(?![a-zé-])/g, (m, a, t, c) => a + '-\u2060' + (t ? 't-\u2060' : '') + c).replace(/\b(NF|FD|XP|EN|IEC) (?=[A-Z0-9])/g, '$1' + nb).replace(/(\d) (mm|cm³|g|kg|N|min|ans|pièces|pages)(?![a-zé])/g, '$1' + nb + '$2');
const num = (x, d = 0) => { const [a, b] = Math.abs(x).toFixed(d).split('.'); return (x < 0 && +x.toFixed(d) !== 0 ? '−' : '') + a.replace(/\B(?=(\d{3})+$)/g, fin) + (b ? ',' + b : ''); };
const melange = (L, g) => { const r = L.map((x, i) => [Math.sin((i + 1) * 12.9898 * (g || 1)) * 43758.5453 % 1, x]); return r.sort((a, b) => a[0] - b[0]).map(x => x[1]); };
const oui = '<svg class="ic ok" viewBox="0 0 18 18" role="img" aria-label="Juste"><path d="M3.5 9.5 7.5 13.5 14.5 5"/></svg>', non = '<svg class="ic no" viewBox="0 0 18 18" role="img" aria-label="Faux"><path d="M4.5 4.5l9 9M13.5 4.5l-9 9"/></svg>';
const K = window.K = { el, $, $$, txt, num, melange, oui, non, reussi() {} };
const O = window.OUTILS = {};

/* trier : ranger chaque phrase dans une catégorie. s = { cats: [[clé, nom, couleur]], items: [[texte, clé, pourquoi]] } */
O.trier = (b, s) => {
  let ok = 0; const fait = new Set();
  b.innerHTML = `<ul class="tri">${s.items.map((x, i) => `<li data-i="${i}"><p>${txt(x[0])}</p><div class="cats">${s.cats.map(c => `<button class="puce" data-k="${c[0]}" style="--c:var(--${c[2] || 'ink'})">${txt(c[1])}</button>`).join('')}</div><p class="pq" role="status" hidden></p></li>`).join('')}</ul><p class="score" role="status"></p>`;
  const sc = $('.score', b), dit = () => { sc.textContent = fait.size ? `${ok} juste${ok > 1 ? 's' : ''} du premier coup, encore ${s.items.length - fait.size}` : `${s.items.length} réponses à donner`; if (fait.size === s.items.length) sc.textContent = `Terminé : ${ok} sur ${s.items.length} du premier coup.`; }; dit();
  b.onclick = e => {
    const t = e.target.closest('.puce'); if (!t) return; const li = t.closest('li'), i = +li.dataset.i, x = s.items[i], pq = $('.pq', li); if (fait.has(i)) return;
    if (t.dataset.k === x[1]) { fait.add(i); if (!li.dataset.rate) ok++; li.className = 'fait'; t.classList.add('pris'); $$('.puce', li).forEach(p => { if (p !== t) p.remove(); }); pq.innerHTML = oui + txt(x[2]); pq.hidden = false; if (fait.size === s.items.length) K.reussi(); }
    else { li.dataset.rate = 1; t.disabled = true; pq.innerHTML = non + 'Pas ici. Essaie une autre case.'; pq.hidden = false; }
    dit();
  };
};

/* cartes : toucher une carte ouvre sa réponse. s = { cartes: [[titre, texte, couleur]], col: 2, ouvre: 0 } */
O.cartes = (b, s) => {
  b.innerHTML = `<div class="cartes" style="--col:${s.col || 2}">${s.cartes.map((c, i) => `<details class="carte" style="--c:var(--${c[2] || 'ink'})"${i === (s.ouvre ?? 0) ? ' open' : ''}><summary>${txt(c[0])}</summary><div>${txt(c[1])}</div></details>`).join('')}</div>`;
};

/* choisir : une ou plusieurs questions à choix. s = { L: [[question, [[réponse, vrai, pourquoi]]]] } */
O.choisir = (b, s) => {
  const fait = new Set();
  b.innerHTML = s.L.map((q, i) => `<fieldset class="qcm" data-i="${i}"><legend>${txt(q[0])}</legend>${q[1].map((r, j) => `<button class="rep" data-j="${j}"><span>${txt(r[0])}</span></button>`).join('')}<p class="pq" role="status" hidden></p></fieldset>`).join('');
  b.onclick = e => {
    const t = e.target.closest('.rep'); if (!t) return; const f = t.closest('.qcm'), i = +f.dataset.i, r = s.L[i][1][t.dataset.j], pq = $('.pq', f); if (fait.has(i)) return;
    $$('.rep', f).forEach(x => x.classList.remove('faux')); pq.hidden = false; pq.innerHTML = (r[1] ? oui : non) + txt(r[2]);
    if (r[1]) { fait.add(i); t.classList.add('juste'); $$('.rep', f).forEach(x => { x.disabled = x !== t; }); if (fait.size === s.L.length) K.reussi(); } else t.classList.add('faux');
  };
};

/* corriger : une phrase mal écrite, son défaut, la phrase corrigée. s = { L: [[mauvaise, défaut, bonne]], mot: 'Corriger' } */
O.corriger = (b, s) => {
  b.innerHTML = `<ul class="cor">${s.L.map((x, i) => `<li><p class="mv">${txt(x[0])}</p><button class="btn" data-i="${i}" aria-expanded="false">${s.mot || 'Voir le défaut'}</button><div class="rv" hidden><p>${non}${txt(x[1])}</p><p>${oui}<b>${txt(x[2])}</b></p></div></li>`).join('')}</ul>`;
  b.onclick = e => { const t = e.target.closest('.btn'); if (!t) return; const li = t.parentElement; $('.rv', li).hidden = false; li.classList.add('vu'); t.remove(); if ($$('.vu', b).length === s.L.length) K.reussi(); };
};

/* nombre : un résultat à calculer. s = { u: unité, v: valeur, tol: 0.01, pieges: [[valeur, message]] } */
O.nombre = (b, s) => {
  const n = 'rep' + Math.round(Math.abs(s.v) * 1000);
  b.innerHTML = `${s.avant || ''}<form class="nombre"><label for="${n}">Ta réponse</label><span><input id="${n}" inputmode="decimal" autocomplete="off">${s.u ? `<b style="white-space:nowrap">${s.u}</b>` : ''}</span><button class="btn plein">Vérifier</button></form><p class="pq" role="status" hidden></p>`;
  $('form', b).onsubmit = e => {
    e.preventDefault(); const v = parseFloat($('input', b).value.replace(/\s/g, '').replace(',', '.')), pr = a => Math.abs(v - a) <= Math.abs(a) * (s.tol || .01) + 1e-9, pq = $('.pq', b); pq.hidden = false;
    const p = (s.pieges || []).find(x => pr(x[0]));
    if (!isFinite(v)) pq.textContent = 'Écris un nombre, par exemple 12,5.'; else if (pr(s.v)) { pq.innerHTML = oui + 'Juste !'; K.reussi(); } else pq.innerHTML = non + txt(p ? p[1] : 'Pas encore. Relis l’énoncé, ou ouvre la correction.');
  };
};

/* ordonner : remettre des étapes dans l'ordre. s = { L: [étapes dans le bon ordre], g: graine du mélange } */
O.ordonner = (b, s) => {
  let L = melange(s.L.map((t, i) => [t, i]), s.g || 3);
  const dessine = (f, k) => {
    b.innerHTML = `<ol class="ordre">${L.map((x, i) => `<li><span>${txt(x[0])}</span><button class="rond" data-i="${i}" data-d="-1" aria-label="Monter"${i ? '' : ' disabled'}><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4 11l5-5 5 5"/></svg></button><button class="rond" data-i="${i}" data-d="1" aria-label="Descendre"${i < L.length - 1 ? '' : ' disabled'}><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4 7l5 5 5-5"/></svg></button></li>`).join('')}</ol><div class="btns"><button class="btn plein" data-v>Vérifier</button></div><p class="pq" role="status" hidden></p>`;
    if (f !== undefined) { const t = $(`[data-i="${f}"][data-d="${k}"]`, b); (t && !t.disabled ? t : $(`[data-i="${f}"]:not(:disabled)`, b)).focus(); }
  }; dessine();
  b.onclick = e => {
    const t = e.target.closest('.rond'); if (t) { const i = +t.dataset.i, j = i + +t.dataset.d; [L[i], L[j]] = [L[j], L[i]]; dessine(j, t.dataset.d); return; }
    if (e.target.closest('[data-v]')) { const bons = L.filter((x, i) => x[1] === i).length, pq = $('.pq', b); pq.hidden = false; $$('li', b).forEach((li, i) => { li.className = L[i][1] === i ? 'juste' : 'faux'; }); if (bons === L.length) { pq.innerHTML = oui + 'Tout est dans l’ordre.'; K.reussi(); } else pq.innerHTML = non + `${bons} à la bonne place sur ${L.length}. Déplace les autres.`; }
  };
};

/* tableau : s = { tete: [], lignes: [[]], note } ; sur téléphone, chaque ligne devient une petite fiche */
O.tableau = (b, s) => { b.innerHTML = `<table class="fiche"><thead><tr>${s.tete.map(t => `<th scope="col">${txt(t)}</th>`).join('')}</tr></thead><tbody>${s.lignes.map(l => `<tr>${l.map((c, i) => `<td data-l="${s.tete[i]}">${txt(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>${s.note ? `<p class="note">${txt(s.note)}</p>` : ''}`; };
}
