/* outils-besoin.js — outils propres à ce module : pieuvre, FAST, tri croisé, matrice de choix… Même contrat que dans outils.js. */
{
const { el, $, $$, txt, num, oui, non } = K, O = OUTILS, X = EXEMPLE, coul = c => (c[1] === 'P' ? 'fp' : 'fc');
const code = c => `<b class="code ${coul(c)}">${c}</b>`, INV = '<span class="tag inv">Inventé pour le cours</span>', REEL = '<span class="tag reel">Vrai réducteur</span>';
const curseur = (id, nom, min, max, pas, v, sort) => `<div class="reg"><label for="${id}">${nom}</label><output for="${id}" id="${id}-o">${sort(v)}</output><input type="range" id="${id}" min="${min}" max="${max}" step="${pas}" value="${v}"></div>`;
const bascule = (L, on, nom) => `<div class="seg" role="group" aria-label="${nom}">${L.map(([k, t]) => `<button data-s="${k}" aria-pressed="${k === on}">${txt(t)}</button>`).join('')}</div>`;
const presse = (r, a, v) => $$(`[${a}]`, r).forEach(x => x.setAttribute('aria-pressed', x.getAttribute(a) === v));
K.tag = { INV, REEL };

/* l'échelle des « pourquoi » : on remonte d'une solution au besoin */
O.pourquoi = b => {
  const L = [['Je veux un réducteur cycloïdal imprimé en 3D.', 'solution', 'so'], ['Pour faire tourner une sortie 11 fois moins vite que la molette.', 'fonction', 'fp'], ['Pour que le stagiaire voie et sente une vitesse qui baisse.', 'fonction', 'fp'], ['Parce que les stagiaires ne comprennent pas la réduction de vitesse au tableau.', 'besoin', 'be']]; let n = 1;
  const d = () => { b.innerHTML = `<ol class="echelle">${L.slice(0, n).map(x => `<li style="--c:var(--${x[2]})"><small>${x[1]}</small>${x[0]}</li>`).join('')}</ol><div class="btns">${n < L.length ? '<button class="btn plein">Pourquoi ?</button>' : '<button class="btn">Recommencer</button>'}</div>${n === L.length ? `<p class="bilan">${txt('Trois « pourquoi » ont suffi. En bas, plus aucune solution : seulement un problème à résoudre. Un engrenage, une vidéo ou une autre maquette pourraient aussi y répondre.')}</p>` : ''}${INV}`; $('.btn', b).onclick = () => { n = n < L.length ? n + 1 : 1; d(); $('.btn', b).focus(); }; }; d();
};

/* bête à cornes. s.jeu : à remplir ; sinon à lire */
O.bete = (b, s) => {
  const Q = [
    ['À qui le produit rend-il service ?', 'Au stagiaire', [['Au stagiaire', 1, 'C’est lui qui apprend avec l’objet.'], ['À la molette', 0, 'La molette est une pièce du produit. Le produit ne se rend pas service à lui-même.'], ['À l’imprimante 3D', 0, 'Elle fabrique l’objet, mais elle n’en a pas besoin.']]],
    ['Sur quoi agit-il ?', 'Sur une vitesse de rotation', [['Sur le disque à 11 lobes', 0, 'C’est une pièce, donc déjà une solution. Cherche ce qui change entre l’entrée et la sortie.'], ['Sur une vitesse de rotation', 1, 'Elle entre rapide, elle ressort lente : c’est elle que le produit transforme.'], ['Sur le budget du centre', 0, 'Le budget est une limite à respecter, pas ce que le produit transforme.']]],
    ['Dans quel but ?', 'Faire comprendre la réduction de vitesse', [['Avoir un rapport de 11:1', 0, 'C’est un niveau de performance d’une solution, pas un but.'], ['Imprimer cinq pièces', 0, 'C’est un moyen. Demande encore « pourquoi ? ».'], ['Faire comprendre la réduction de vitesse', 1, 'C’est la raison d’être du produit.']]]
  ], rep = s.jeu ? [null, null, null] : Q.map(q => q[1]); let i = 0;
  const d = () => {
    b.innerHTML = `<div class="bete"><svg viewBox="0 0 400 320" preserveAspectRatio="none" aria-hidden="true"><path d="M88 74C100 142 128 158 150 158M312 74C300 142 272 158 250 158M200 182V230"/><path class="fl" d="M193 221 200 232 207 221"/></svg>${Q.map((q, k) => `<button class="corne c${k}${rep[k] ? ' plein' : ''}" data-k="${k}" aria-pressed="${k === i}"><small>${txt(q[0])}</small><b>${rep[k] || '?'}</b></button>`).join('')}<span class="prod">Produit</span></div>`
      + (s.jeu ? `<div class="qcm"><p class="lg">${txt(Q[i][0])}</p>${Q[i][2].map((r, j) => `<button class="rep" data-j="${j}">${r[0]}</button>`).join('')}<p class="pq" role="status" hidden></p></div>` : `<p class="bilan" role="status">${txt(['La personne ou le service qui en profite. Ce n’est pas toujours celui qui paie : ici, le centre paie et le stagiaire apprend.', 'La chose que le produit transforme, déplace, protège… On l’appelle la matière d’œuvre. Ce n’est jamais une pièce du produit.', 'La raison d’être, avec un verbe d’action. Si ta réponse contient un nom de mécanisme, demande encore « pourquoi ? ».'][i])}</p>`)
      + (rep.every(Boolean) ? `<p class="phrase">${txt('Le produit rend service <b>au stagiaire</b>, en agissant sur <b>une vitesse de rotation</b>, pour <b>faire comprendre la réduction de vitesse</b>.')}</p>` : '') + INV;
  }; d();
  b.onclick = e => {
    const c = e.target.closest('.corne'), r = e.target.closest('.rep');
    if (c) { i = +c.dataset.k; d(); $(`.c${i}`, b).focus(); } else if (r) { const x = Q[i][2][r.dataset.j], pq = $('.pq', b); if (x[1]) { rep[i] = x[0]; const j = rep.findIndex(y => !y), dit = x[2]; if (j >= 0) i = j; d(); const p = $('.pq', b); p.hidden = false; p.innerHTML = oui + txt(dit); $(j >= 0 ? '.rep' : `.c${i}`, b).focus(); } else { r.classList.add('faux'); pq.hidden = false; pq.innerHTML = non + txt(x[2]); } }
  };
};

/* pieuvre. s.mode : 'lire', 'construire' ou 'vie' */
O.pieuvre = (b, s) => {
  const PH = { utiliser: ['Utiliser', X.fonctions], fabriquer: ['Fabriquer', [{ c: 'FP1', t: 'Permettre à l’imprimante de produire les cinq pièces dans l’atelier du centre', m: ['imprimante', 'air'] }, { c: 'FC1', t: 'Ne pas dépasser le budget de matière', m: ['budget'] }, { c: 'FC2', t: 'Ne pas mettre en danger la personne qui imprime', m: ['securite'] }]], monter: ['Monter, démonter', [{ c: 'FP1', t: 'Permettre au formateur de faire monter l’objet par le stagiaire', m: ['formateur', 'stagiaire'] }, { c: 'FC1', t: 'Se monter sur une simple table', m: ['table'] }, { c: 'FC2', t: 'Ne pas pincer les doigts', m: ['securite'] }]], jeter: ['Fin de vie', [{ c: 'FP1', t: 'Permettre au formateur de confier la matière à la bonne filière', m: ['formateur', 'filiere'] }, { c: 'FC1', t: 'Se trier sans danger', m: ['securite'] }]] };
  let ph = 'utiliser', vu = s.mode === 'construire' ? [] : PH.utiliser[1].map(f => f.c), pris = null, sel = s.mode === 'construire' ? null : 'FP1', dit = '';
  const boite = el('<div class="pieuvre"></div>'); b.innerHTML = s.mode === 'vie' ? bascule(Object.entries(PH).map(([k, v]) => [k, v[0]]), ph, 'Moment de la vie du produit') : ''; b.append(boite); const bas = el('<div class="dessous" role="status"></div>'); b.append(bas); b.append(el(INV));
  const d = () => {
    const F = PH[ph][1], W = boite.clientWidth, H = Math.max(330, Math.min(440, W * .72)); boite.style.height = H + 'px'; const ms = [...new Set(F.flatMap(f => f.m))], pos = m => [X.milieux[m][1] / 100 * W, X.milieux[m][2] / 100 * H], cx = W * .5, cy = H * .5, rx = Math.min(78, W * .17), ry = 38; let sv = '', bt = '', nP = 0;
    F.filter(f => vu.includes(f.c)).forEach(f => {
      const on = sel === f.c, A = pos(f.m[0]); let l;
      if (f.m.length > 1) { const B = pos(f.m[1]), cote = A[0] < cx && B[0] < cx ? -.45 : 0, T = [cx + rx * cote * 1.2, cy - 8 + nP++ * 14], C = [2 * T[0] - (A[0] + B[0]) / 2, 2 * T[1] - (A[1] + B[1]) / 2], q = t => [0, 1].map(k => (1 - t) ** 2 * A[k] + 2 * t * (1 - t) * C[k] + t * t * B[k]); sv += `<path class="fp${on ? ' on' : ''}" d="M${A}Q${C} ${B}"/>`; l = q(.27); }
      else { const dx = cx - A[0], dy = cy - A[1], k = 1 - 1 / Math.hypot(dx / rx, dy / ry), B = [A[0] + dx * k, A[1] + dy * k]; sv += `<path class="fc${on ? ' on' : ''}" d="M${A}L${B}"/><circle class="fc" cx="${B[0]}" cy="${B[1]}" r="4"/>`; l = W < 460 && Math.abs(dy) < 40 ? B : [A[0] + dx * k * .68, A[1] + dy * k * .68]; }
      bt += `<button class="code ${coul(f.c)}" data-f="${f.c}" aria-pressed="${on}" style="left:${l[0]}px;top:${l[1]}px">${f.c}</button>`;
    });
    boite.innerHTML = `<svg width="${W}" height="${H}" aria-hidden="true"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>${sv}</svg><span class="prod" style="left:${cx}px;top:${cy}px">Produit</span>${ms.map(m => { const p = pos(m); return `<button class="mil" data-m="${m}" aria-pressed="${pris === m}" style="left:${p[0]}px;top:${p[1]}px"${s.mode === 'construire' ? '' : ' tabindex="-1"'}>${X.milieux[m][0]}</button>`; }).join('')}${bt}`;
    const f = F.find(x => x.c === sel);
    bas.innerHTML = s.mode === 'construire' && !sel ? `<p>${dit || (pris ? txt(`<b>${X.milieux[pris][0]}</b> est choisi. Touche un <b>autre milieu</b> pour une fonction principale, ou <b>le même</b> pour une fonction contrainte.`) : `Touche un premier milieu. ${vu.length} fonction${vu.length > 1 ? 's' : ''} sur ${F.length}.`)}</p>` : f ? `<p>${dit ? dit + '<br>' : ''}${code(f.c)} ${txt(f.t)}.</p><p class="note">${txt(f.m.length > 1 ? `Principale : elle relie <b>${X.milieux[f.m[0]][0]}</b> et <b>${X.milieux[f.m[1]][0]}</b> à travers le produit.` : `Contrainte : elle relie le produit à un seul milieu, <b>${X.milieux[f.m[0]][0]}</b>.`)}${s.mode === 'construire' ? (vu.length < F.length ? ` Encore ${F.length - vu.length} à trouver.` : ' Pieuvre complète !') : ''}</p>` : '';
  };
  b.onclick = e => {
    const seg = e.target.closest('[data-s]'), f = e.target.closest('[data-f]'), m = e.target.closest('[data-m]');
    if (seg) { ph = seg.dataset.s; presse(b, 'data-s', ph); vu = PH[ph][1].map(x => x.c); sel = 'FP1'; d(); }
    else if (f) { sel = f.dataset.f; dit = ''; pris = null; d(); $(`[data-f="${sel}"]`, b).focus(); }
    else if (m && s.mode === 'construire') {
      const k = m.dataset.m, F = PH[ph][1]; dit = '';
      if (!pris) { pris = k; sel = null; } else { const g = F.find(x => pris === k ? x.m.length === 1 && x.m[0] === k : x.m.length === 2 && x.m.includes(k) && x.m.includes(pris)); if (g) { dit = vu.includes(g.c) ? 'Déjà trouvée.' : oui + 'Trouvée !'; if (!vu.includes(g.c)) vu.push(g.c); sel = g.c; if (vu.length === F.length) K.reussi(); } else { sel = null; dit = non + txt(pris === k ? `Le produit n’a pas de contrainte propre avec <b>${X.milieux[k][0]}</b> ici : cherche plutôt avec qui il le met en relation.` : `<b>${X.milieux[pris][0]}</b> et <b>${X.milieux[k][0]}</b> : le produit ne les met pas en relation.`); } pris = null; }
      d(); const t = $(`[data-m="${k}"]`, b); if (t) t.focus();
    }
  };
  let large = 0; const ro = new ResizeObserver(() => { if (boite.clientWidth !== large) { large = boite.clientWidth; d(); } }); d(); large = boite.clientWidth; ro.observe(b); return () => ro.disconnect();  /* redessiner seulement si la largeur change, sinon le clavier perd son bouton */
};

/* tableau des fonctions : toucher une ligne explique ses quatre cases */
O.fonctions = b => {
  let i = 0, j = 0; const d = () => {
    const f = X.fonctions[i], k = f.k[Math.min(j, f.k.length - 1)], cl = { F0: 'Flexibilité nulle : ce niveau ne se discute pas.', F1: 'Peu flexible : on négocie un peu, jusqu’à la limite.', F2: 'Flexible : le client accepte d’en parler, surtout si le prix baisse.' }[k[3]];
    b.innerHTML = `<div class="onglets" role="group" aria-label="Fonction">${X.fonctions.map((g, n) => `<button class="code ${coul(g.c)}" data-i="${n}" aria-pressed="${n === i}">${g.c}</button>`).join('')}</div><p class="ft">${txt(f.t)}</p>${f.k.length > 1 ? bascule(f.k.map((x, n) => [String(n), `Critère ${n + 1}`]), String(Math.min(j, f.k.length - 1)), 'Critère') : ''}<dl class="quatre"><div><dt>Critère</dt><dd>${txt(k[0])}</dd><p>Ce qu’on mesure ou qu’on observe.</p></div><div><dt>Niveau</dt><dd>${txt(k[1])}</dd><p>La valeur attendue.</p></div><div><dt>Limite d’acceptation</dt><dd>${txt(k[2])}</dd><p>${/aucune/.test(k[2]) ? 'On ne descend pas sous le niveau.' : 'Passé cette limite, le client refuse.'}</p></div><div><dt>Flexibilité</dt><dd>${k[3]}</dd><p>${cl}</p></div></dl>${INV}`;
  }; d();
  b.onclick = e => { const a = e.target.closest('[data-i]'), c = e.target.closest('[data-s]'); if (a) { i = +a.dataset.i; j = 0; d(); $(`[data-i="${i}"]`, b).focus(); } else if (c) { j = +c.dataset.s; d(); $(`[data-s="${j}"]`, b).focus(); } };
};

/* la flexibilité : une hauteur proposée, une classe, un verdict */
O.jauge = b => {
  const C = { F0: [40, 'nulle', 'Impératif : 40 mm, et rien d’autre.'], F1: [44, 'faible', 'On peut négocier un peu, jusqu’à 44 mm.'], F2: [60, 'moyenne', 'On peut négocier jusqu’à 60 mm, contre une baisse du prix.'], F3: [80, 'forte', 'Le client écoute toute proposition.'] }; let h = 46, c = 'F2';
  b.innerHTML = `${bascule(Object.keys(C).map(k => [k, k]), c, 'Classe de flexibilité')}<p class="lg" id="j-c"></p><div class="barre" aria-hidden="true"><i class="z1"></i><i class="z2"></i><b></b><span class="g1">niveau 40</span><span class="g2"></span></div>${curseur('j-h', 'Hauteur que tu proposes', 20, 80, 1, h, v => v + ' mm')}<p class="verdict" role="status"></p>${INV}`;
  const p = v => (v - 20) / 60 * 100, d = () => {
    const [l, n, t] = C[c]; $('#j-c', b).innerHTML = txt(`Flexibilité <b>${n}</b>. ${t}`); $('.z1', b).style.width = p(40) + '%'; $('.z2', b).style.left = p(40) + '%'; $('.z2', b).style.width = p(l) - p(40) + '%'; $('.barre b', b).style.left = p(h) + '%'; $('.g1', b).style.left = p(40) + '%'; const g = $('.g2', b); g.hidden = c === 'F0' || c === 'F3'; g.textContent = 'limite ' + l; g.style.left = p(l) + '%'; g.classList.toggle('bas', l < 50); $('#j-h-o', b).textContent = h + ' mm';
    const v = $('.verdict', b); v.className = 'verdict ' + (h <= 40 ? 'v-ok' : h <= l ? 'v-mi' : 'v-no'); v.innerHTML = h <= 40 ? oui + '<b>Accepté.</b> Le niveau demandé est tenu.' : h <= l ? txt(`<b>À négocier.</b> Tu dépasses de ${h - 40} mm. ${c === 'F2' ? `Avec un taux d’échange de 0,05 € par mm, le prix accepté baisse de ${num((h - 40) * .05, 2)} €.` : c === 'F3' ? 'Explique ce que le client y gagne.' : 'Demande l’accord du client par écrit.'}`) : non + txt(`<b>Refusé.</b> La limite est ${l} mm : au-delà, le besoin n’est plus satisfait.`);
  }; d();
  b.oninput = e => { h = +e.target.value; d(); }; b.onclick = e => { const t = e.target.closest('[data-s]'); if (t) { c = t.dataset.s; presse(b, 'data-s', c); d(); } };
};

/* FAST. s.jeu : retrouver la pièce qui réalise chaque fonction technique */
O.fast = (b, s) => {
  const F = X.fast; let i = 3; const ok = new Set();
  b.innerHTML = `<div class="fast"><div class="arbre"></div><div class="vue3" style="height:clamp(270px,46vh,430px)"></div></div>${REEL}`; const R = new Reducteur($('.vue3', b), { eclat: 1, noms: [], sur: {}, label: 'Réducteur en vue éclatée ; la pièce choisie est colorée.' });
  const montre = L => R.regle({ sur: Object.fromEntries(L.map(p => [p, 'so'])), noms: L });
  const d = () => {
    const f = F[i], cache = s.jeu && !ok.has(i);
    $('.arbre', b).innerHTML = `<p class="racine">${code('FP1')} Montrer une réduction de vitesse</p><ol>${F.map((x, n) => `<li><button data-i="${n}" aria-pressed="${n === i}"><span>${x[0]}</span>${s.jeu ? (ok.has(n) ? `<em>${x[1]}</em>` : '<em class="q">Quelle pièce ?</em>') : n === i ? `<em>${x[1]}</em>` : ''}</button></li>`).join('')}</ol><div class="dessous" role="status">${s.jeu ? (cache ? `<p><b>${txt(`Comment « ${f[0].toLowerCase()} » ?`)}</b></p><div class="btns">${F.map((x, n) => [x, n]).filter(([, n]) => !ok.has(n)).sort((p, q) => p[0][1].localeCompare(q[0][1])).map(([x, n]) => `<button class="puce" data-r="${n}">${x[1]}</button>`).join('')}</div><p class="pq" hidden></p>` : ok.size === F.length ? `<p>${oui}FAST complet : chaque pièce a sa raison d’être.</p>` : `<p>${oui}${txt(f[1])}.</p>`) : `<p>${txt(`<b>Comment ?</b> ${f[1]}.<br><b>Pourquoi ?</b> Pour montrer une réduction de vitesse (${'FP1'}).`)}</p>`}</div>`;
    montre(cache ? [] : f[2]);
  }; d();
  b.onclick = e => { const a = e.target.closest('[data-i]'), r = e.target.closest('[data-r]'); if (a) { i = +a.dataset.i; d(); $(`[data-i="${i}"]`, b).focus({ preventScroll: true }); } else if (r) { const n = +r.dataset.r; if (n === i) { ok.add(i); if (ok.size === F.length) K.reussi(); d(); const j = F.findIndex((_, m) => !ok.has(m)); if (j >= 0) setTimeout(() => { if (b.isConnected && ok.has(i)) { i = j; d(); } }, 1500); } else { const pq = $('.pq', b); pq.hidden = false; pq.innerHTML = non + txt(`${F[n][1]} : cette pièce sert plutôt à ${F[n][0].toLowerCase()}.`); r.disabled = true; } } };
  return () => R.stop();
};

/* le cahier des charges, rubrique par rubrique */
O.document = (b, s) => {
  let i = 0; const d = () => { b.innerHTML = `<div class="doc"><ol>${s.L.map((x, n) => `<li><button data-i="${n}" aria-pressed="${n === i}">${x[0]}</button></li>`).join('')}</ol><article role="status"><small>Cahier des charges fonctionnel, rubrique ${i + 1}</small><h3>${s.L[i][0]}</h3>${txt(s.L[i][1])}</article></div>${INV}`; }; d();
  b.onclick = e => { const t = e.target.closest('[data-i]'); if (t) { i = +t.dataset.i; d(); $(`[data-i="${i}"]`, b).focus({ preventScroll: true }); } };
};

/* tri croisé : dix duels, des points, des pourcentages. K.poids garde le dernier résultat pour la suite du cours. */
const TC = ['FP1', 'FP2', 'FC1', 'FC2', 'FC4'], paires = TC.flatMap((a, i) => TC.slice(i + 1).map(c => [a, c]));
const poids = D => { const P = Object.fromEntries(TC.map(c => [c, 0])); Object.values(D).forEach(([g, n]) => { P[g] += n; }); const T = Object.values(P).reduce((a, x) => a + x, 0); return [P, T]; };
K.poids = () => poids(X.duels);
O.triCroise = b => {
  let D = { ...X.duels }, i = 0; const nom = c => X.fonctions.find(f => f.c === c).t;
  const d = () => {
    const [a, c] = paires[i], r = D[a + '-' + c], [P, T] = poids(D), n = Object.keys(D).length;
    b.innerHTML = `<div class="duel"><p class="lg">Duel ${i + 1} sur ${paires.length} : laquelle compte le plus ?</p><div class="cote">${[a, c].map(x => `<div style="--c:var(--${coul(x)})">${code(x)}<p>${txt(nom(x))}</p><div class="pts" role="group" aria-label="Points pour ${x}">${[1, 2, 3].map(v => `<button data-g="${x}" data-n="${v}" aria-pressed="${!!r && r[0] === x && r[1] === v}">${v}</button>`).join('')}</div></div>`).join('')}</div><p class="note">1 : un peu plus. 2 : nettement plus. 3 : beaucoup plus.</p></div>
    <div class="deux"><table class="tc"><caption class="cache">Tri croisé : fonction gagnante et points de chaque duel</caption><tr><td></td>${TC.slice(1).map(x => `<th scope="col">${x}</th>`).join('')}</tr>${TC.slice(0, -1).map((x, l) => `<tr><th scope="row">${x}</th>${TC.slice(1).map((y, k) => { if (k < l) return '<td></td>'; const m = paires.findIndex(p => p[0] === x && p[1] === y), q = D[x + '-' + y]; return `<td><button data-d="${m}" aria-pressed="${m === i}" class="${q ? coul(q[0]) : ''}" aria-label="Duel ${x} ${y}">${q ? `${q[0]}<br>${q[1]}` : '?'}</button></td>`; }).join('')}</tr>`).join('')}</table>
    <ul class="barres" aria-label="Poids de chaque fonction">${TC.map(x => { const v = T ? P[x] / T * 100 : 0; return `<li>${code(x)}<i><s style="width:${v}%;background:var(--${coul(x)})"></s></i><b>${num(v, v ? 1 : 0)} %</b><small>${P[x]} pt${P[x] > 1 ? 's' : ''}</small></li>`; }).join('')}</ul></div>
    <div class="btns"><button class="btn" data-z="${n ? 'vide' : 'groupe'}">${n ? 'Tout vider et décider moi-même' : 'Remettre les réponses du groupe'}</button></div>${INV}`;
  }; d();
  b.onclick = e => { const g = e.target.closest('[data-g]'), q = e.target.closest('[data-d]'), z = e.target.closest('[data-z]'); if (g) { const neuf = !D[paires[i].join('-')]; D[paires[i].join('-')] = [g.dataset.g, +g.dataset.n]; const v = paires.findIndex(p => !D[p.join('-')]); if (neuf && v >= 0) i = v; d(); const t = $('.pts button', b); if (t) t.focus({ preventScroll: true }); } else if (q) { i = +q.dataset.d; d(); $(`[data-d="${i}"]`, b).focus({ preventScroll: true }); } else if (z) { D = z.dataset.z === 'vide' ? {} : { ...X.duels }; i = 0; d(); } };
};

/* remue-méninges : on écrit d'abord, on compare ensuite */
O.idees = (b, s) => {
  const L = []; let vu = false; const d = () => {
    b.innerHTML = `<form class="ajout"><label for="idee">Une façon de réduire une vitesse</label><span><input id="idee" autocomplete="off" maxlength="60"><button class="btn plein">Ajouter</button></span></form><ul class="idees">${L.map(x => `<li></li>`).join('')}</ul><p class="score" role="status">${L.length ? `${L.length} idée${L.length > 1 ? 's' : ''}. ${L.length < 4 ? 'Continue, ne juge pas encore.' : 'Bien. Compare maintenant.'}` : 'Vise au moins quatre idées, même bizarres.'}</p>${vu ? `<ul class="pistes">${s.L.map(x => `<li><b>${x[0]}</b> ${txt(x[1])}</li>`).join('')}</ul>` : '<div class="btns"><button class="btn" data-v>Voir les pistes du cours</button></div>'}`;
    $$('.idees li', b).forEach((li, i) => { li.textContent = L[i]; }); $('form', b).onsubmit = e => { e.preventDefault(); const v = $('#idee', b).value.trim(); if (v) { L.push(v); d(); $('#idee', b).focus(); } }; const t = $('[data-v]', b); if (t) t.onclick = () => { vu = true; d(); };
  }; d();
};

/* tableau morphologique : une réponse par fonction, et les fonctions jugent la combinaison */
O.morpho = b => {
  const L = [['Entrer le mouvement', [['Molette à la main', ''], ['Manivelle', ''], ['Petit moteur', 'FP1 : le stagiaire ne sent plus rien dans la main. FC4 : le moteur dépasse sans doute le budget.']]], ['Réduire la vitesse', [['Deux étages d’engrenages', 'FC1 : vérifie que les deux étages tiennent dans 80 × 80 mm.'], ['Roue et vis sans fin', 'FC2 : une vis couchée demande des supports.'], ['Train épicycloïdal', 'FP2 : beaucoup de pièces à caler.'], ['Étage cycloïdal', '']]], ['Montrer la sortie', [['Plateau fléché', ''], ['Aiguille', ''], ['Afficheur électronique', 'FC2 : l’afficheur ne s’imprime pas. FP1 : on lit un chiffre, on ne voit plus le mouvement.']]], ['Tenir sur la table', [['Plaque large', ''], ['Ventouses', 'FC2 : des ventouses s’achètent, elles ne s’impriment pas.'], ['Serre-joint', 'FC1 : il faut un bord de table libre.']]]], c = [0, 3, 0, 0];
  const total = L.reduce((a, l) => a * l[1].length, 1), d = () => {
    const w = c.map((v, i) => L[i][1][v][1]).filter(Boolean), reel = c.join() === '0,3,0,0';
    b.innerHTML = `<div class="morpho">${L.map((l, i) => `<div role="group" aria-label="${l[0]}"><b>${l[0]}</b>${l[1].map((o, j) => `<button data-i="${i}" data-j="${j}" aria-pressed="${c[i] === j}">${o[0]}</button>`).join('')}</div>`).join('')}</div><p class="note">${txt(`${L.map(l => l[1].length).join(' × ')} = <b>${total} combinaisons</b> avec seulement 13 idées.`)}</p><div class="dessous" role="status"><p><b>${c.map((v, i) => L[i][1][v][0].toLowerCase()).join(' + ').replace(/^./, m => m.toUpperCase())}</b></p>${w.length ? `<ul>${w.map(x => `<li>${txt(x.replace(/FP\d|FC\d/g, m => code(m)))}</li>`).join('')}</ul>` : `<p>${oui}${reel ? 'Aucune fonction ne proteste. C’est l’architecture du vrai réducteur.' : 'Aucune fonction ne proteste : cette piste mérite une esquisse.'}</p>`}</div>`;
  }; d();
  b.onclick = e => { const t = e.target.closest('[data-j]'); if (t) { c[t.dataset.i] = +t.dataset.j; d(); $(`[data-i="${t.dataset.i}"][data-j="${t.dataset.j}"]`, b).focus({ preventScroll: true }); } };
};

/* TRIZ : la contradiction du jeu entre deux pièces */
O.jeu = b => {
  let v = 50, fin = false; const d = () => {
    if (!$('#tz', b)) { b.innerHTML = `<div class="jeu"><svg viewBox="0 0 320 170" role="img" aria-label="Coupe : un doigt dans un trou, avec un jeu réglable, très exagéré"><path class="pl" id="tz-g"/><path class="pl" id="tz-d"/><path class="do" id="tz-c"/><path class="co" id="tz-k"/></svg><div class="cad"><div><span>Se monte et tourne</span><i><s id="tz-a"></s></i></div><div><span>Reste précis</span><i><s id="tz-b"></s></i></div></div></div>${curseur('tz', 'Jeu entre les pièces', 0, 100, 1, v, () => '')}<p class="verdict" role="status" id="tz-v"></p><div class="btns"><button class="btn plein" id="tz-s">Sortir de la contradiction</button></div><div id="tz-r" hidden></div>`; $('#tz', b).oninput = e => { v = +e.target.value; d(); }; $('#tz-s', b).onclick = () => { fin = true; $('#tz-s', b).remove(); const r = $('#tz-r', b); r.hidden = false; r.innerHTML = `<p class="bilan">${txt('Un seul jeu pour tout le mécanisme oblige au compromis. Le principe 3 de TRIZ, <b>« qualité locale »</b>, propose un réglage différent à chaque endroit. C’est ce que fait le vrai réducteur :')}</p><table class="fiche"><thead><tr><th scope="col">Où</th><th scope="col">Jeu</th><th scope="col">Pourquoi</th></tr></thead><tbody><tr><td data-l="Où">Là où passe le mouvement</td><td data-l="Jeu">0,22 à 0,30 mm</td><td data-l="Pourquoi">précision de la rotation</td></tr><tr><td data-l="Où">En hauteur, entre les étages</td><td data-l="Jeu">0,4 à 0,6 mm</td><td data-l="Pourquoi">rien à transmettre : on laisse glisser</td></tr></tbody></table>${REEL}`; r.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }; }
    const j = v * .26, m = Math.min(100, v * 1.7), p = Math.max(0, 100 - v * 1.15); $('#tz-g', b).setAttribute('d', `M20 60H${130 - j}V120H20Z`); $('#tz-d', b).setAttribute('d', `M${190 + j} 60H300V120H${190 + j}Z`); const pen = v * .05; $('#tz-c', b).setAttribute('d', 'M130 24H190V150H130Z'); $('#tz-c', b).setAttribute('transform', `rotate(${pen} 160 90)`); $('#tz-k', b).setAttribute('d', v < 4 ? '' : `M${130 - j} 134H130M190 134H${190 + j}`);
    $('#tz-a', b).style.width = m + '%'; $('#tz-b', b).style.width = p + '%'; $('#tz-o', b).textContent = v < 25 ? 'serré' : v < 60 ? 'moyen' : 'large'; const q = $('#tz-v', b); q.textContent = v < 25 ? 'Trop serré : les pièces imprimées frottent, ou ne s’emboîtent pas.' : v > 65 ? 'Trop large : tout se monte, mais ça ballotte.' : 'Entre les deux : un compromis. Ni tout à fait libre, ni tout à fait précis.';
  }; d();
};

/* principes, compatibilité, nomenclature : une liste à gauche, les pièces concernées colorées à droite. s = { L: [[titre, texte, pièces]], c: couleur, eclat, noms } */
O.pieces = (b, s) => {
  let i = 0; const L = s.nom ? X.nomenclature.map(x => [`<b class="rep-n">${x[0]}</b>${x[1]}`, 'PLA, 1 exemplaire', x[2]]) : s.jeux ? X.jeux.map(x => [`${x[0]}<em>${x[1]}</em>`, '', x[2]]) : s.L;
  b.innerHTML = `<div class="fast"><div><ol class="choix">${L.map((x, n) => `<li><button data-i="${n}">${txt(x[0])}</button></li>`).join('')}</ol><div class="dessous" role="status"></div></div><div class="vue3" style="height:clamp(270px,46vh,430px)"></div></div>${s.pied ? `<p class="note">${txt(s.pied)}</p>` : ''}${REEL}`; const R = new Reducteur($('.vue3', b), { eclat: 1, sur: {}, label: 'Réducteur en vue éclatée ; les pièces concernées sont colorées.' });
  const d = () => { $$('[data-i]', b).forEach((t, n) => t.setAttribute('aria-pressed', n === i)); $('.dessous', b).innerHTML = L[i][1] ? `<p>${txt(L[i][1])}</p>` : ''; $('.dessous', b).hidden = !L[i][1]; R.regle({ sur: Object.fromEntries(L[i][2].map(p => [p, s.c || 'so'])), noms: L[i][2].slice(0, 5) }); }; d();
  b.onclick = e => { const t = e.target.closest('[data-i]'); if (t) { i = +t.dataset.i; d(); } }; return () => R.stop();
};

/* durée d'un brevet : 20 ans après le dépôt */
O.brevet = b => {
  const an = new Date().getFullYear(), D = 1900; let v = 1925; const p = x => (x - D) / (an + 20 - D) * 100;
  b.innerHTML = `<div class="frise" aria-hidden="true"><i class="prot"></i><u class="auj" style="left:${p(an)}%"><span>${an}</span></u><span class="d1"></span></div>${curseur('br', 'Année de dépôt', 1900, an, 1, v, x => x)}<p class="verdict" role="status"></p><div class="btns"><button class="btn" data-a="1925">Le principe cycloïdal</button><button class="btn" data-a="${an - 6}">Une amélioration récente</button></div>`;
  const d = () => { const f = v + 20, q = $('.verdict', b); $('.prot', b).style.cssText = `left:${p(v)}%;width:${20 / (an + 20 - D) * 100}%`; const e = $('.d1', b); e.style.left = p(v) + 10 / (an + 20 - D) * 100 + '%'; e.textContent = `${v}–${f}`; $('#br-o', b).textContent = v; $('#br', b).value = v; q.className = 'verdict ' + (f < an ? 'v-ok' : 'v-no'); q.innerHTML = f < an ? oui + txt(`<b>Libre depuis ${f}</b> au plus tard. Tu peux reprendre le principe${v === 1925 ? ' : Lorenz Braren l’a inventé en 1925, il y a ' + (an - 1925) + ' ans' : ''}.`) : non + txt(`<b>Peut-être protégé jusqu’en ${f}.</b> Lis les revendications et vérifie si le brevet est encore en vigueur en France.`); }; d();
  b.oninput = e => { v = +e.target.value; d(); }; b.onclick = e => { const t = e.target.closest('[data-a]'); if (t) { v = +t.dataset.a; d(); } };
};

/* normes citées par le référentiel, avec leur état */
O.normes = (b, s) => { b.innerHTML = `<ul class="normes">${NORMES.filter(n => !s.court || n[5]).map(n => `<li class="${n[1]}"><b>${n[0]}</b><span class="etat">${n[2]}</span><p>${txt(n[3])}</p><p class="cite">${txt(n[4])}</p></li>`).join('')}</ul><p class="note">${txt('États relevés le 23 décembre 2026 sur la boutique AFNOR et le site de l’ISO. Refais la vérification le jour où tu écris ton rapport.')}</p>`; };

/* analyse de la valeur : part de la matière contre part de l'importance */
O.valeur = b => {
  const V = X.volumes, [P, T] = K.poids(); let ep = X.epPlaque, prix = 26;
  b.innerHTML = `<div class="val"></div>${curseur('va-e', 'Épaisseur de la plaque du socle', 1.6, 4.4, .1, ep, v => num(v, 1) + ' mm')}${curseur('va-p', 'Prix du PLA', 10, 60, 1, prix, v => v + ' €/kg')}<div class="chiffres" role="status"></div><p class="note">${txt('Volumes calculés sur la maquette 3D, pièces pleines, masse volumique du PLA : 1,24 g/cm³. Avec 15 % de remplissage, l’objet réel pèse moins : c’est un maximum. Le prix de 26 €/kg est une hypothèse, proche de celui du module <a href="../filaments/index.html">Filaments</a>. Le partage entre fonctions est un choix du cours.')}</p>`;
  const d = () => {
    const pl = V.plaque - (X.epPlaque - ep) * X.airePlaque / 10, tot = pl + V.colonnes + V.disque + V.molette + V.plateau + V.capuchon, G = [['FP1', 'Montrer la réduction', V.colonnes + V.disque + V.molette + V.plateau], ['FP2', 'Se démonter pour expliquer', V.capuchon], ['FC1', 'Tenir sur la table', pl]], t0 = 56.37, m = tot * 1.24;
    $('.val', b).innerHTML = G.map(([c, t, v]) => `<div class="vl"><p>${code(c)} ${t}</p><div><span>Importance</span><i><s style="width:${P[c] / T * 100}%;background:var(--${coul(c)})"></s></i><b>${num(P[c] / T * 100, 1)} %</b></div><div><span>Matière</span><i><s class="hach" style="width:${v / tot * 100}%;--c:var(--${coul(c)})"></s></i><b>${num(v / tot * 100, 1)} %</b></div></div>`).join('');
    $('#va-e-o', b).textContent = num(ep, 1) + ' mm'; $('#va-p-o', b).textContent = prix + ' €/kg'; $('.chiffres', b).innerHTML = txt(`<b>${num(tot, 1)} cm³</b><b>${num(m)} g</b><b>${num(m / 1000 * prix, 2)} €</b><span>${ep < 4.35 ? `Matière : −${num((1 - tot / t0) * 100)} %. À vérifier avant d’adopter : la plaque reste-t-elle raide et stable ?` : 'La moitié de la matière sert à tenir sur la table, une fonction jugée secondaire. C’est là qu’il faut chercher.'}</span>`);
  }; d();
  b.oninput = e => { if (e.target.id === 'va-e') ep = +e.target.value; else prix = +e.target.value; d(); };
};

/* matrice de choix : poids réglables, notes expliquées */
O.matrice = b => {
  const [P] = K.poids(), w = { ...P }, S = X.solutions; let ex = [3, 'FP1'];
  b.innerHTML = `<div class="mat"></div><p class="dessous" role="status"></p><details class="regl" open><summary>Changer les poids</summary><div class="petits">${TC.map(c => curseur('w-' + c, code(c), 0, 10, 1, w[c], v => v)).join('')}</div><div class="btns"><button class="btn" data-w="groupe">Poids du tri croisé</button><button class="btn" data-w="simple">Et si « expliquer » passait devant ?</button></div></details>${INV}`;
  const score = s => { const T = TC.reduce((a, c) => a + w[c], 0); return T ? TC.reduce((a, c) => a + w[c] * s.n[c][0], 0) / T : 0; }, d = () => {
    const sc = S.map(score), M = Math.max(...sc), tri = [...sc].sort((a, c) => c - a);
    $('.mat', b).innerHTML = `<table class="mx"><thead><tr><th scope="col">Solution</th>${TC.map(c => `<th scope="col">${code(c)}<small>× ${w[c]}</small></th>`).join('')}<th scope="col">Note</th></tr></thead><tbody>${S.map((s, i) => `<tr class="${sc[i] === M && M ? 'gagne' : ''}"><th scope="row">${s.t}</th>${TC.map(c => `<td><button data-i="${i}" data-c="${c}" aria-pressed="${ex[0] === i && ex[1] === c}" aria-label="${s.t}, ${c} : ${s.n[c][0]} sur 4">${s.n[c][0]}</button></td>`).join('')}<td class="tot">${num(sc[i], 2)}</td></tr>`).join('')}</tbody></table><p class="score">${txt(M ? `En tête : <b>${S[sc.indexOf(M)].t}</b>, avec ${num(tri[0] - tri[1], 2)} point d’avance. ${tri[0] - tri[1] < .25 ? 'C’est trop serré pour décider sur la note seule.' : 'L’écart est net.'}` : 'Mets au moins un poids.')}</p>`;
    $('.dessous', b).innerHTML = txt(`<b>${S[ex[0]].t}</b>, ${code(ex[1])} : ${S[ex[0]].n[ex[1]][0]} sur 4. ${S[ex[0]].n[ex[1]][1]}`); TC.forEach(c => { $(`#w-${c}`, b).value = w[c]; $(`#w-${c}-o`, b).textContent = w[c]; });
  }; d();
  b.oninput = e => { w[e.target.id.slice(2)] = +e.target.value; d(); };
  b.onclick = e => { const n = e.target.closest('[data-c]'), q = e.target.closest('[data-w]'); if (n) { ex = [+n.dataset.i, n.dataset.c]; d(); $(`[data-i="${ex[0]}"][data-c="${ex[1]}"]`, b).focus({ preventScroll: true }); } else if (q) { Object.assign(w, q.dataset.w === 'groupe' ? P : { FP1: 3, FP2: 10, FC1: 1, FC2: 2, FC4: 1 }); d(); } };
};

/* retour au cahier des charges : tenu, ou pas encore prouvé */
O.bilan = (b, s) => { b.innerHTML = `<ul class="constat">${s.L.map(x => `<li class="${x[3] ? 'tenu' : 'reste'}"><div>${code(x[0])}<span>${txt(x[1])}</span></div><p>${x[3] ? oui : '<svg class="ic mi" viewBox="0 0 18 18" role="img" aria-label="À prouver"><path d="M9 4v6M9 13.5v.1"/></svg>'}${txt(x[2])}</p></li>`).join('')}</ul><p class="note"><span class="ens">Exigences : ${INV}</span> <span class="ens">Résultats : ${REEL}</span></p>`; };
}
