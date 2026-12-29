/* outils-qualite.js — les schémas de la première partie, « Prévenir » : la qualité, les preuves, l'AMDEC.
   Ils montrent et expliquent, sans rien demander au lecteur. Les nombres viennent des calculs de produit.js. */
{
const { el, $, $$, txt, num, oui, non, reste, img } = K, O = OUTILS, X = PRODUIT, D = X.D, { n1, nb, curseur, seg, choix, actif, fle, mot, bloc, dessin, pose, reperes, jauge, calme } = H;
const INV = `<p class="tag">Exemple inventé pour le cours</p>`;

/* ==================== CHAPITRE 1. LA QUALITÉ ==================== */

/* le portail vu de dessus, le vérin en coupe et le coffret, sur le même curseur */
O.produit = b => {
  let a = 0, vif = 0, sens = 1, t0 = 0;
  b.innerHTML = `<div class="duo"><svg class="pic vuep" viewBox="-550 -330 2660 2440" role="img" aria-label="Portail vu de dessus : le vantail tourne autour de son gond, le vérin est accroché au pilier et au vantail"><g id="pr-p"></g><g class="noms"><text x="1000" y="-170" text-anchor="middle">la rue</text><text x="760" y="1080" text-anchor="middle">la cour</text></g></svg><figure class="coffret"><svg class="pic" viewBox="0 0 200 152" role="img" aria-label="Coffret de commande ouvert : un transformateur à gauche, une carte électronique à droite">${COFFRET(1)}</svg><figcaption>Le coffret, sur le pilier : un transformateur et une carte</figcaption></figure></div>
  <svg class="pic coupe" viewBox="-26 -58 690 122" role="img" aria-label="Vérin en coupe : la vis tourne, l’écrou et la tige avancent ou reculent"><g id="pr-c"></g></svg>
  ${curseur('pr-a', 'Ouverture du vantail', 0, 90, 1, 0, v => v + '°')}<div class="btns"><button type="button" class="btn plein" id="pr-b"></button></div>`;
  const d = () => { const g = D.geo(a), r = g.l - D.geo(90).l; $('#pr-p', b).innerHTML = VERIN.plan(a, { fantome: 90 }); $('#pr-c', b).innerHTML = VERIN.coupe(r / D.course * VERIN.course); $('#pr-a-o', b).textContent = a.toFixed(0) + '°'; $('#pr-a', b).value = a; $('#pr-b', b).textContent = vif ? 'Arrêter' : a >= 89.5 ? 'Fermer le portail' : 'Ouvrir le portail'; };
  d();
  const pas = h => { if (!vif) return; const dt = Math.min(60, h - (t0 || h)); t0 = h; a = Math.max(0, Math.min(90, a + sens * dt * .02)); if (a === (sens > 0 ? 90 : 0)) { vif = 0; d(); return; } d(); vif = requestAnimationFrame(pas); };
  b.oninput = ev => { cancelAnimationFrame(vif); vif = 0; a = +ev.target.value; d(); };
  b.onclick = ev => { if (!ev.target.closest('#pr-b')) return; if (vif) { cancelAnimationFrame(vif); vif = 0; d(); return; } sens = a >= 89.5 ? -1 : 1; if (calme()) { a = sens > 0 ? 90 : 0; d(); return; } t0 = 0; vif = requestAnimationFrame(pas); d(); };
  return () => cancelAnimationFrame(vif);
};

/* l'histoire du vérin : cinq moments, et le chapitre qui les raconte. s = { L: [[titre, texte, image, chapitre, classe]] } */
O.histoire = (b, s) => { b.innerHTML = `<ol class="hist">${s.L.map(x => `<li class="${x[4]}">${img(x[2])}<div><h3>${txt(x[0])}</h3><p>${txt(x[1])}</p><p class="ou">${x[3]}</p></div></li>`).join('')}</ol>`; };

O.attendu = b => {
  const V = { A: ['Le costaud', [9000, 100000, 13, 190], 'Il tient presque trois fois l’effort demandé et dure presque trois fois plus longtemps. Mais il coûte deux fois le budget. Le client paie pour des performances qu’il n’a pas demandées : c’est de la <b>surqualité</b>, et c’est un défaut.'], B: ['Le juste', [3600, 38000, 18.4, 85], 'Chaque niveau demandé est tenu, avec une petite marge. Rien de plus. C’est lui, le vérin de qualité.'], C: ['Le pas cher', [1900, 12000, 26, 45], 'Il plaît au moment de payer. Mais le vent le fait reculer, et il s’use en trois ans. Le client le rachètera deux fois.'] };
  let k = 'B'; const d = () => { const [, v, t] = V[k]; b.innerHTML = `${seg('k', 'Vérin', Object.keys(V).map(x => [x, V[x][0]]), k)}<div role="status">${jauge('Effort tenu, portail fermé', v[0], 3300, 10000, x => num(x) + nb + 'N', 1, '3 300 N au moins')}${jauge('Durée de vie', v[1], 36500, 110000, x => num(x) + nb + 'cycles', 1, '36 500 cycles au moins')}${jauge('Temps d’ouverture', v[2], 20, 30, x => num(x, x % 1 ? 1 : 0) + nb + 's', -1, '20 s au plus')}${jauge('Coût de fabrication', v[3], 90, 200, x => num(x) + nb + '€', -1, '90 € au plus')}<p class="lecon">${txt(t)}</p></div>${INV}`; }; d();
  choix(b, 'k', v => { k = v; d(); });
};

/* quatre objectifs, et ce qu'une décision fait à chacun */
O.objectifs = b => {
  const av = 9000 * 8.55 * X.f.avion, bt = 20000 * 8.55 * X.f.bateau, Q = [['Qualité', 'securite'], ['Coût', 'budget'], ['Délai', 'calendrier'], ['Environnement', 'arbre']];
  const C = {
    froid: ['Sauter l’essai au froid', [[-2, 'La tenue à −20 °C n’est plus prouvée'], [1, 'Aucun essai à payer'], [2, 'Deux semaines gagnées'], [-1, 'Chaque panne fera rouler un dépanneur']], 'Deux objectifs vont mieux tout de suite. Les deux autres paieront l’hiver suivant. C’est la décision prise pour notre vérin, et la suite du cours raconte ce qu’elle a coûté.'],
    avion: ['Faire venir les vérins par avion', [[0, 'Le produit ne change pas'], [-2, 'Le fret aérien coûte bien plus cher'], [2, 'Quelques jours au lieu d’un mois'], [-2, `${num(av)} kg de CO2e par vérin, contre ${num(bt)} kg par bateau`]], `Le calcul : 8,55 kg de colis × 9 000 km × 0,556 kg de CO2e par tonne et par kilomètre = ${num(av)} kg. C’est plus que toutes les matières du produit, qui en font ${num(X.bilan().matiere)}. Un retard se paie aussi en carbone.`],
    billes: ['Monter une vis à billes', [[-1, 'Le vent la repousse : il faut ajouter un frein'], [-2, 'La vis et le frein coûtent plus cher'], [-1, 'Un frein à choisir et à essayer'], [0, 'Le moteur consomme moins, mais il tourne six minutes par jour']], 'Le rendement double, et pourtant le gain est minuscule. Une amélioration ne vaut que par ce qu’elle change pour le client ou pour la planète.'],
    alu: ['Prendre un aluminium recyclé', [[0, 'Mêmes formes, mais la résistance est à revérifier'], [-1, '1 € de plus par vérin'], [-1, 'Deux semaines d’essais'], [2, `${num(X.TUBE.alu.co2 - X.TUBE.recycle.co2, 1)} kg de CO2e en moins, rien que pour le tube`]], 'Le gain est grand et le prix est petit. Le calcul est dans le chapitre 9.']
  };
  let k = 'froid'; const fleche = v => v ? `<svg viewBox="0 0 24 24" class="${v > 0 ? 'mieux' : 'pire'}" role="img" aria-label="${v > 0 ? 'va mieux' : 'va moins bien'}">${Array.from({ length: Math.abs(v) }, (_, i) => `<path d="${v > 0 ? `M5 ${13 - i * 7 + (Math.abs(v) - 1) * 4}l7-7 7 7` : `M5 ${11 + i * 7 - (Math.abs(v) - 1) * 4}l7 7 7-7`}"/>`).join('')}</svg>` : '<svg viewBox="0 0 24 24" class="egal" role="img" aria-label="ne change pas"><path d="M5 12h14"/></svg>';
  const d = () => { const q = C[k]; b.innerHTML = `<div class="quatre">${Q.map(([n, i], j) => `<div class="${q[1][j][0] > 0 ? 'bon' : q[1][j][0] < 0 ? 'mal' : ''}">${pic(i)}<div><h3>${n}${fleche(q[1][j][0])}</h3><p>${txt(q[1][j][1])}</p></div></div>`).join('')}</div><p class="lecon" role="status">${txt(q[2])}</p><h3 class="sst">La décision</h3><div class="liste-t">${Object.keys(C).map(x => `<li><button type="button" data-k="${x}" aria-pressed="${x === k}">${txt(C[x][0])}</button></li>`).join('')}</div>`; }; d();
  choix(b, 'k', v => { k = v; d(); });
};

/* le coût d'une erreur selon le moment où on la trouve : étude de la NASA, échelle logarithmique */
O.tard = b => {
  const L = [['Exigences', 1, 1, 'document'], ['Conception', 3, 8, 'calcul'], ['Fabrication', 7, 16, 'atelier'], ['Essais', 21, 78, 'loupe'], ['Utilisation', 29, 1500, 'maison']];
  const T = dessin(b, 'Coût de correction d’une erreur selon la phase où on la trouve, en multiples du coût à la phase des exigences : exigences 1, conception 3 à 8, fabrication 7 à 16, essais 21 à 78, utilisation 29 à plus de 1500.', W => {
    const p = W < 520, g = p ? 104 : 168, dr = p ? 18 : 60, h = p ? 62 : 66, x = v => g + 12 + Math.log10(v) / Math.log10(1500) * (W - g - dr - 12), y0 = 34; let s = '';
    [1, 10, 100, 1000].forEach(v => { s += `<path d="M${n1(x(v))} ${y0 - 10}V${y0 + L.length * h}" class="gr"/>` + mot(x(v), y0 - 16, '× ' + num(v), { f: 14, g: 400, c: 'mu' }); });
    L.forEach(([n, a, z, i], k) => { const y = y0 + k * h + h / 2, tt = a === z ? '1' : `${num(a)} à ${k === 4 ? 'plus de ' : ''}${num(z)}`, m = `color-mix(in oklab,var(--no) ${15 + k * 21}%,var(--fp))`; s += pose(PIC[i], p ? 0 : 6, y - (p ? 27 : 21), p ? .5 : .65) + mot(p ? 0 : 60, y + (p ? 20 : 5), n, { a: 'start', f: p ? 14.5 : 16 }) + `<rect x="${n1(x(a) - 7)}" y="${n1(y - 11)}" width="${n1(x(z) - x(a) + 14)}" height="22" rx="7" fill="${m}"/>`; s += k < 4 ? mot(x(z) + 14, y + 5, tt, { a: 'start', g: 700 }) : `<text x="${n1((x(a) + x(z)) / 2)}" y="${n1(y + 5)}" text-anchor="middle" font-size="15" font-weight="700" class="sur">${tt}</text>`; });
    return [y0 + L.length * h + 4, s];
  });
  b.append(el(`<p class="note">${txt('Coût pour corriger la même erreur, quand elle vaut 1 au stade des exigences. Chaque graduation multiplie par dix. Source : NASA, 2004, sur de grands projets techniques.')}</p>`));
  return T.stop;
};

/* ce que l'ISO 9001 demande à la conception. s = { L: [[article, titre, exigence, notre vérin, image]] } */
O.norme9001 = (b, s) => { b.innerHTML = `<ol class="route">${s.L.map(x => `<li>${img(x[4])}<div><h3><i>${x[0]}</i> ${txt(x[1])}</h3><p>${txt(x[2])}</p><p class="nous">${txt(x[3])}</p></div></li>`).join('')}</ol>`; };

/* ==================== CHAPITRE 2. LES PREUVES ==================== */

/* le cycle en V : ce qu'on écrit en descendant, ce qu'on prouve en remontant */
O.cycleV = b => {
  let k = 'verif'; const M = { revue: ['Revue', 'On s’arrête et on regarde le travail à plusieurs. <b>Est-ce qu’on peut continuer ?</b> Une revue ne mesure rien : elle décide. Elle se place à chaque losange, avant l’étape suivante.'], verif: ['Vérification', 'On compare le produit à ce qui est <b>écrit</b>. Le cahier des charges demande 20 s, le chronomètre donne 18,4 s : c’est vérifié. Chaque étage de droite prouve l’étage de gauche, à la même hauteur.'], valid: ['Validation', 'On compare le produit à ce que la personne <b>voulait vraiment</b>, chez elle, dans la vie de tous les jours. Un vérin peut être conforme à tout ce qui est écrit et ne pas convenir : personne n’avait écrit qu’on ouvre avec des gants.'] };
  const d0 = el('<div></div>'); b.append(el(seg('k', 'Le mot à comprendre', Object.keys(M).map(x => [x, M[x][0]]), k)), d0, el('<p class="lecon" role="status"></p>'));
  const T = dessin(d0, 'Cycle en V. À gauche, en descendant : besoin, cahier des charges, ensemble, pièces. À droite, en remontant : contrôle des pièces, essais de l’ensemble, vérification du cahier des charges, validation chez le client. Une revue sépare deux étapes.', W => {
    const p = W < 560, bw = p ? 118 : 178, bh = p ? 66 : 70, pas = p ? 92 : 94, dec = p ? Math.min(20, (W / 2 - bw - 4) / 3) : Math.min(64, (W / 2 - bw - 20) / 3), H0 = 4 * pas + 10, f = p ? 14 : 15.5;
    const G = [['Besoin', 'client', 'valid'], ['Cahier des charges', 'document', 'verif'], ['Plan d’ensemble', 'ecran', 'verif'], ['Dessins des pièces', 'calcul', 'verif']], R = [['Chez un client', 'maison', 'valid'], ['Essais du produit', 'horloge', 'verif'], ['Essai de montage', 'tournevis', 'verif'], ['Contrôle des pièces', 'loupe', 'verif']]; let s = '';
    const bx = (x, y, q, c) => `<g class="vb ${c} ${k === q[2] ? 'on' : ''}"><rect x="${n1(x)}" y="${y}" width="${bw}" height="${bh}" rx="11"/>${pose(PIC[q[1]], x + 8, y + bh / 2 - (p ? 14 : 19), p ? .44 : .6)}${bloc(x + (p ? 38 : 54) + (bw - (p ? 38 : 54)) / 2, y + bh / 2, bw - (p ? 42 : 60), q[0], { f })}</g>`;
    G.forEach((q, i) => { const y = 4 + i * pas, xg = i * dec, xd = W - bw - i * dec; if (xd - xg - bw > 10) s += `<path d="M${n1(xd - 6)} ${y + bh / 2}H${n1(xg + bw + 6)}" class="lien-v ${k === q[2] ? 'on' : ''}"/>`; });
    for (let i = 0; i < 3; i++) { const y = 4 + i * pas + bh, xa = i * dec + bw / 2 + dec / 2, xb = W - xa; [xa, xb].forEach((x, j) => { s += `<path d="M${n1(x)} ${y}v${pas - bh}" class="l lien" stroke-width="2"/>` + (j ? '' : `<path d="M${n1(x)} ${y + (pas - bh) / 2 - 11}l11 11-11 11-11-11z" class="rv ${k === 'revue' ? 'on' : ''}"/>`); }); if (i === 2) s += ''; }
    { const y = 4 + 3 * pas + bh / 2, xg = 3 * dec + bw, xd = W - bw - 3 * dec; if (xd - xg > 26) s += `<path d="M${n1((xg + xd) / 2)} ${y + 30}l11 11-11 11-11-11z" class="rv ${k === 'revue' ? 'on' : ''}"/><path d="M${n1(xg - bw / 2)} ${y + bh / 2}V${y + 41}H${n1((xg + xd) / 2 - 13)}M${n1((xg + xd) / 2 + 13)} ${y + 41}H${n1(xd + bw / 2)}V${y + bh / 2}" class="l lien" stroke-width="2"/>`; }
    G.forEach((q, i) => { s += bx(i * dec, 4 + i * pas, q, 'ga') + bx(W - bw - i * dec, 4 + i * pas, R[i], 'dr'); });
    return [H0 + 12, s];
  });
  const d = () => { $('.lecon', b).innerHTML = txt(M[k][1]); }; d();
  choix(b, 'k', v => { k = v; actif(b, 'k', v); d(); T.refait(); }); return T.stop;
};

/* autour de la table : cinq métiers, cinq questions, et la pièce dont on parle */
O.revue = b => {
  const L = [
    ['Production', 'operateur', 'Comment on tient le tube pendant qu’on visse le nez ?', ['tube', 'nez'], 'Le tube est rond et lisse : il tourne dans la main. <b>Décision :</b> deux méplats sur le tube, pour une clé plate.', 1],
    ['Après-vente', 'utilisateur', 'Pour changer le racleur, faut-il ouvrir tout le vérin ?', ['racleur', 'nez'], 'Oui, avec le premier dessin. <b>Décision :</b> le joint se loge à l’avant du nez, et on le retire avec une pointe.', 1],
    ['Achats', 'client', 'Qui d’autre sait fabriquer cet écrou ?', ['ecrou'], 'Un seul fournisseur connu. <b>Décision :</b> demander deux devis, avec le même dessin.', 1],
    ['Sécurité', 'chef', 'Qui peut modifier la limite de courant après la pose ?', ['moteur', 'codeur'], 'Tout le monde, avec un tournevis. <b>Décision :</b> le réglage est fait en usine, puis bloqué.', 1],
    ['Qualité', 'personne', 'Où est la preuve que la vis tourne bien à −20 °C ?', ['vis', 'ecrou'], '« La fiche de la graisse annonce −20 °C. » La réponse a paru suffisante. <b>Personne n’a noté d’action.</b> Retiens ce moment : le premier hiver partira de là.', 0]
  ];
  let i = 4; b.innerHTML = `<svg class="pic coupe" viewBox="-26 -58 620 122" role="img" aria-label="Vérin en coupe, la pièce discutée ressort">${VERIN.coupe(60)}</svg><div class="tour" role="group" aria-label="Autour de la table">${L.map((x, j) => `<button type="button" data-i="${j}" aria-pressed="false">${pic(x[1])}<span>${x[0]}</span></button>`).join('')}</div><div class="dit-b" role="status"></div>`;
  const d = () => { const x = L[i]; actif(b, 'i', i); $$('.pc', b).forEach(g => g.classList.toggle('pale', !x[3].includes(g.dataset.pc))); $('.dit-b', b).className = 'dit-b ' + (x[5] ? '' : 'trou-r'); $('.dit-b', b).style.setProperty('--i', i); $('.dit-b', b).innerHTML = `<blockquote>${txt('« ' + x[2] + ' »')}</blockquote><p>${x[5] ? oui : non}${txt(x[4])}</p>`; }; d();
  choix(b, 'i', v => { i = +v; d(); });
};

/* la matrice de vérification. s = { L: [[code, exigence, niveau, méthode, image, preuve, état]] } */
O.matrice = (b, s) => { const E = { 1: ['tenu', oui + 'Prouvé'], 2: ['doute', reste + 'À discuter'], 0: ['ann', non + 'Pas prouvé'] };
  b.innerHTML = `<ol class="mat">${s.L.map(x => `<li class="${E[x[6]][0]}"><div class="ex"><b class="code ${x[0][1] === 'P' ? 'fp' : 'fc'}">${x[0]}</b><div><h3>${txt(x[1])}</h3><p>${txt(x[2])}</p></div></div><div class="me">${pic(x[4])}<span>${txt(x[3])}</span></div><p class="pv">${txt(x[5])}</p><span class="etat">${E[x[6]][1]}</span></li>`).join('')}</ol>${INV}`; };

/* une mesure près de la limite : la zone de doute vaut l'incertitude, de chaque côté */
O.incertitude = b => {
  let v = 392, U = 15; const lim = 400, d0 = el('<div></div>'); b.append(d0, el(`<div>${curseur('in-v', 'Effort mesuré', 360, 440, 1, v, x => x + nb + 'N')}${curseur('in-u', 'Incertitude de la mesure', 2, 25, 1, U, x => '±' + nb + x + nb + 'N')}<p class="lecon" role="status"></p></div>`));
  const T = dessin(d0, 'Axe des efforts de 350 à 450 newtons, limite à 400. De chaque côté de la limite, une zone de doute égale à l’incertitude.', W => {
    const x = q => 14 + (q - 350) / 100 * (W - 28), y = 128, h = 40, a = x(lim - U), z = x(lim + U), t = W < 520; let s = '';
    s += `<rect x="14" y="${y}" width="${n1(a - 14)}" height="${h}" fill="var(--ver-f)" stroke="var(--ver-l)"/><rect x="${n1(a)}" y="${y}" width="${n1(z - a)}" height="${h}" fill="url(#in-h)" stroke="var(--gri-l)"/><rect x="${n1(z)}" y="${y}" width="${n1(W - 14 - z)}" height="${h}" fill="var(--rou-f)" stroke="var(--rou-l)"/><defs><pattern id="in-h" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="var(--gri-f)"/><path d="M0 0V7" stroke="var(--gri-l)" stroke-width="2.4"/></pattern></defs>`;
    if (a - 14 > 74) s += mot((14 + a) / 2, y + 26, t && a < 130 ? 'conforme' : 'conforme, c’est sûr', { f: 15 }); if (W - 14 - z > 100) s += mot((z + W - 14) / 2, y + 26, 'non conforme', { f: 15 });
    s += `<path d="M${n1(x(lim))} ${y - 16}V${y + h + 10}" stroke="var(--no)" stroke-width="3"/>` + mot(x(lim), y + h + 27, 'limite 400' + nb + 'N', { c: 'rg', g: 700 }) + mot(16, y + h + 27, '350', { a: 'start', f: 14, g: 400, c: 'mu' }) + mot(W - 16, y + h + 27, '450', { a: 'end', f: 14, g: 400, c: 'mu' });
    let c = `M${n1(x(v - 2.2 * U))} ${y - 4}`; for (let i = -22; i <= 22; i++) { const q = i / 10; c += `L${n1(x(v + q * U))} ${n1(y - 4 - 74 * Math.exp(-2 * q * q))}`; } s += `<path d="${c}Z" fill="var(--blu-f)" stroke="var(--fp)" stroke-width="2.2"/>` + `<path d="M${n1(x(v - U))} ${y - 10}H${n1(x(v + U))}M${n1(x(v - U))} ${y - 16}v12M${n1(x(v + U))} ${y - 16}v12" stroke="var(--fp)" stroke-width="2.4" fill="none"/><path d="M${n1(x(v))} ${y - 78}V${y + h}" stroke="var(--fp)" stroke-width="2" stroke-dasharray="4 4"/>` + mot(Math.max(60, Math.min(W - 60, x(v))), y - 88, `mesuré : ${v}${nb}N`, { c: 'fp', g: 700, f: 16 });
    return [y + h + 38, s];
  });
  const d = () => { $('#in-v-o', b).textContent = v + nb + 'N'; $('#in-u-o', b).textContent = '±' + nb + U + nb + 'N'; $('.lecon', b).innerHTML = txt(v <= lim - U ? `${oui}<b>Conforme.</b> Même avec l’erreur de mesure, l’effort reste sous 400 N : ${v} + ${U} = ${v + U} N.` : v >= lim + U ? `${non}<b>Non conforme.</b> Même en retirant l’erreur de mesure, l’effort dépasse 400 N : ${v} − ${U} = ${v - U} N.` : `${reste}<b>On ne peut rien affirmer.</b> La vraie valeur est quelque part entre ${v - U} et ${v + U} N, et 400 est dedans. Il faut mesurer mieux, ou réduire l’effort.`); }; d();
  b.oninput = ev => { if (ev.target.id === 'in-v') v = +ev.target.value; else U = +ev.target.value; d(); T.refait(); }; return T.stop;
};

/* combien de vérins essayer pour prouver une fiabilité, sans aucune panne */
O.fiabilite = b => {
  let R = 90, C = 90, m = 1; b.innerHTML = `${seg('m', 'Longueur de l’essai', [[1, 'Une vie'], [1.5, 'Une vie et demie'], [2, 'Deux vies']], m)}<div class="parc" aria-hidden="true"></div><dl class="deuxval"><div><dt>Vérins à essayer, sans une seule panne</dt><dd id="fi-n"></dd></div><div><dt>Durée de l’essai, sans arrêt</dt><dd id="fi-j"></dd></div></dl>${curseur('fi-r', 'Fiabilité à prouver', 80, 99, 1, R, x => x + nb + '%')}${curseur('fi-c', 'Confiance dans la preuve', 50, 95, 5, C, x => x + nb + '%')}<p class="lecon" role="status"></p>`;
  const d = () => { const q = X.essai(R / 100, C / 100, m); $('#fi-n', b).textContent = num(q.n); $('#fi-j', b).textContent = num(q.jours) + nb + 'jours'; $('#fi-r-o', b).textContent = R + nb + '%'; $('#fi-c-o', b).textContent = C + nb + '%'; const g = q.n > 120 ? 'xs' : q.n > 40 ? 's' : ''; $('.parc', b).className = 'parc ' + g; $('.parc', b).innerHTML = '<i></i>'.repeat(q.n); $('.lecon', b).innerHTML = txt(`Si ${num(q.n)} vérins font ${num(D.cycles * m)} cycles sans une seule panne, tu peux écrire : « au moins ${R} vérins sur 100 tiendront dix ans, et je suis sûr de moi à ${C} % ».`); }; d();
  b.oninput = ev => { if (ev.target.id === 'fi-r') R = +ev.target.value; else C = +ev.target.value; d(); }; choix(b, 'm', v => { m = +v; actif(b, 'm', v); d(); });
};

/* ==================== CHAPITRE 3. L'AMDEC ==================== */

/* du premier défaut jusqu'au client : quatre images reliées. s = { K: { clé: [nom, [[mot, titre, texte, image]]] } } */
O.chainepanne = (b, s) => { let k = Object.keys(s.K)[0]; const d = () => { b.innerHTML = `${seg('k', 'Pièce', Object.keys(s.K).map(x => [x, s.K[x][0]]), k)}<ol class="chp">${s.K[k][1].map(x => `<li>${pic3(x[3])}<div><small>${x[0]}</small><b>${txt(x[1])}</b><p>${txt(x[2])}</p></div></li>`).join('')}</ol>`; }; d(); choix(b, 'k', v => { k = v; d(); }); };

/* les trois échelles, en marches d'escalier. s = { K: { G: [nom, question, [4 niveaux]], … } } */
O.echelles = (b, s) => { b.innerHTML = Object.keys(s.K).map(k => `<section class="ech"><h3><i>${k}</i> ${s.K[k][0]} <span>${txt(s.K[k][1])}</span></h3><ol>${s.K[k][2].map((t, i) => `<li style="--h:${i + 1}"><b>${i + 1}</b><p>${txt(t)}</p></li>`).join('')}</ol></section>`).join(''); };

const teinte = c => c >= 24 ? 'c3' : c >= 16 ? 'c2' : 'c1', notes = n => { const u = (t, v) => `<span><small>${t}</small><b>${v}</b></span>`; return `<div class="crit">${u('Gravité', n[0])}<i>×</i>${u('Fréquence', n[1])}<i>×</i>${u('Non-détection', n[2])}<i>=</i><span class="tt ${teinte(X.crit(n))}"><small>Criticité</small><b>${X.crit(n)}</b></span></div>`; };
Object.assign(H, { teinte, notes });
/* l'AMDEC complète : la coupe repérée, la liste rangée, la fiche de la ligne choisie, avant et après les actions */
O.amdecv = b => {
  const L = X.AMDEC.map((x, i) => ({ ...x, i: i + 1 })); let i = 1, ap = 0; const note = x => ap ? x.ap : x.n, coul = () => Object.fromEntries(L.map(x => [x.i, teinte(X.crit(note(x)))]));
  b.innerHTML = `<div class="vcp"></div>${seg('ap', 'Notes affichées', [[0, 'Avant les actions'], [1, 'Après les actions']], ap)}<div class="amv"><ol class="lam"></ol><div class="fam" role="status"></div></div>${INV}`;
  const R = reperes($('.vcp', b), 'Vérin en coupe, avec le numéro de chaque ligne de l’AMDEC.', L.map(x => ({ n: x.i, pc: x.pc, dx: x.id === 'courant' ? 4 : 0 })));
  const d = () => { const x = L[i - 1]; $('.lam', b).innerHTML = L.map(q => ({ q, c: X.crit(note(q)) })).sort((u, v) => v.c - u.c || v.q.n[0] - u.q.n[0]).map(({ q, c }) => `<li><button type="button" data-n="${q.i}" aria-pressed="${q.i === i}"><i class="${teinte(c)}">${q.i}</i><span>${q.p}</span><u><s class="${teinte(c)}" style="width:${c / 36 * 100}%"></s></u><b>${c}</b></button></li>`).join('');
    $('.fam', b).innerHTML = `<div class="tet"><div class="dess">${pic3(x.im)}</div><div><h3>${x.i}. ${x.p}</h3><p>${txt(x.f)}</p></div></div><dl class="cme"><div><dt>Cause</dt><dd>${txt(x.c)}</dd></div><div><dt>Défaillance</dt><dd>${txt(x.m)}</dd></div><div><dt>Effet</dt><dd>${txt(x.e)}</dd></div></dl>${notes(note(x))}<p class="act"><b>Action</b> ${txt(x.a)}</p>`; R.montre(i, coul()); }; d();
  choix(b, 'n', v => { i = +v; d(); }); choix(b, 'ap', v => { ap = +v; actif(b, 'ap', v); d(); }); return R.stop;
};

/* le tableau gravité × fréquence, où chaque ligne de l'AMDEC est un point */
O.matricegf = b => {
  let ap = 0; const L = X.AMDEC.map((x, i) => ({ ...x, i: i + 1 })), d0 = el('<div></div>'); b.append(el(seg('ap', 'Notes affichées', [[0, 'Avant les actions'], [1, 'Après les actions']], ap)), d0, el(`<ul class="leg-m"><li class="q3">Gravité 4 : on agit toujours</li><li class="q2">On agit si la criticité atteint 16</li><li class="q1">Elle reste sous 16 : on surveille</li></ul>`));
  const T = dessin(d0, 'Matrice de criticité : la gravité de 1 à 4 à l’horizontale, la fréquence de 1 à 4 à la verticale. Chaque numéro est une ligne de l’AMDEC.', W => {
    const g = 58, w = (W - g) / 4, h = Math.min(92, w * .8), y0 = 4, F = [4, 3, 2, 1]; let s = `<text transform="translate(15 ${n1(y0 + h * 2)}) rotate(-90)" text-anchor="middle" font-size="16" font-weight="600" class="mo">Fréquence</text>`;
    F.forEach((f, r) => { s += mot(42, y0 + r * h + h / 2 + 6, f, { f: 17, g: 700 }); for (let G = 1; G <= 4; G++) { const q = G === 4 ? 3 : G * f >= 4 ? 2 : 1; s += `<rect x="${n1(g + (G - 1) * w + 1.5)}" y="${n1(y0 + r * h + 1.5)}" width="${n1(w - 3)}" height="${n1(h - 3)}" rx="7" class="cq${q}"/>`; } });
    for (let G = 1; G <= 4; G++) s += mot(g + (G - .5) * w, y0 + 4 * h + 22, G, { f: 17, g: 700 }); s += mot(g + 2 * w, y0 + 4 * h + 46, 'Gravité', { f: 16 });
    const C = {}; L.forEach(x => { const n = ap ? x.ap : x.n, k = n[0] + '-' + n[1]; (C[k] = C[k] || []).push(x); });
    for (const k in C) { const [G, f] = k.split('-').map(Number), Q = C[k], r = W < 520 ? 12 : 14, m = Math.min(Q.length, Math.max(2, Math.floor((w - 8) / (r * 2 + 4)))); Q.forEach((x, j) => { const li = Math.floor(j / m), nl = Math.ceil(Q.length / m), nc = li === nl - 1 ? Q.length - li * m : m, X1 = g + (G - .5) * w + (j % m - (nc - 1) / 2) * (r * 2 + 4), Y1 = y0 + (4 - f + .5) * h + (li - (nl - 1) / 2) * (r * 2 + 4); s += `<g class="ptm"><circle cx="${n1(X1)}" cy="${n1(Y1)}" r="${r}"/><text x="${n1(X1)}" y="${n1(Y1 + 5)}" text-anchor="middle" font-size="15" font-weight="700">${x.i}</text></g>`; }); }
    return [y0 + 4 * h + 54, s];
  });
  b.append(el(`<p class="note nums">${L.map(x => `<b>${x.i}</b>${nb}${x.p}`).join(' · ')}</p>`)); choix(b, 'ap', v => { ap = +v; actif(b, 'ap', v); T.refait(); }); return T.stop;
};

/* ce que la multiplication cache : deux façons de ranger les mêmes lignes, et les seize valeurs possibles */
O.produitgfd = b => {
  let k = 'c'; const L = X.AMDEC.map((x, i) => ({ ...x, i: i + 1, c: X.crit(x.n) })), d0 = el('<div></div>'), li = el('<ol class="rang"></ol>'); b.append(el(seg('k', 'Ordre', [['c', 'Par criticité'], ['g', 'La gravité d’abord']], k)), li, el('<h3 class="sst">Les seules criticités possibles</h3>'), d0);
  const V = [...new Set([1, 2, 3, 4].flatMap(a => [1, 2, 3, 4].flatMap(c => [1, 2, 3, 4].map(e => a * c * e))))].sort((a, c) => a - c);
  const T = dessin(d0, `Les ${V.length} valeurs possibles du produit de trois notes de 1 à 4 : ${V.join(', ')}.`, W => { const x = v => 10 + (v - 1) / 63 * (W - 24); let s = `<path d="M10 40H${W - 14}" class="l lien" stroke-width="2"/>`; let der = -99; V.forEach(v => { s += `<circle cx="${n1(x(v))}" cy="40" r="6" fill="var(--no)"/>`; if (x(v) - der > (W < 520 ? 19 : 22)) { s += mot(x(v), 24, v, { f: 14 }); der = x(v); } }); return [54, s]; });
  const d = () => { li.innerHTML = [...L].sort((u, v) => k === 'c' ? v.c - u.c || u.i - v.i : v.n[0] - u.n[0] || v.n[1] - u.n[1] || v.n[2] - u.n[2]).slice(0, 7).map((x, j) => `<li class="${x.id === 'attache' ? 'moi' : ''}"><b>${j + 1}</b><span>${x.p}<small>${txt(x.e)}</small></span><em>${x.n.join(' × ')} = ${x.c}</em></li>`).join(''); }; d();
  choix(b, 'k', v => { k = v; actif(b, 'k', v); d(); }); return T.stop;
};

/* avant et après : chaque ligne descend sous le seuil */
O.apres = b => {
  const L = X.AMDEC.map((x, i) => ({ ...x, i: i + 1 })), T = dessin(b, 'Criticité de chaque ligne avant et après l’action. ' + L.map(x => `${x.p} : ${X.crit(x.n)} puis ${X.crit(x.ap)}`).join('. ') + '.', W => {
    const p = W < 520, g = p ? 118 : 190, h = p ? 40 : 38, y0 = 34, x = v => g + 10 + v / 36 * (W - g - 34); let s = `<rect x="${n1(x(16))}" y="${y0 - 6}" width="${n1(x(36) - x(16) + 14)}" height="${L.length * h + 8}" fill="var(--rou-f)"/><path d="M${n1(x(16))} ${y0 - 12}V${y0 + L.length * h + 2}" stroke="var(--no)" stroke-width="2.2" stroke-dasharray="6 5"/>` + mot(x(16) + 8, 14, 'on agit à partir de 16', { a: 'start', f: 14.5, c: 'rg' });
    L.forEach((q, i) => { const y = y0 + i * h + h / 2 - 2, a = X.crit(q.n), z = X.crit(q.ap); s += (p ? bloc(g - 6, y, g - 4, q.p, { a: 'end', f: 14 }) : mot(g - 6, y + 5, q.p, { a: 'end', f: 15.5 })) + `<path d="M${g + 10} ${y}H${W - 14}" class="gr"/>`; if (a !== z) s += fle(x(a) - 8, y, x(z) - x(a) + 17, 0, 'var(--lien)', 2.4) + `<circle cx="${n1(x(a))}" cy="${y}" r="7.5" fill="var(--bg)" stroke="var(--no)" stroke-width="2.6"/>`; s += `<circle cx="${n1(x(z))}" cy="${y}" r="7.5" fill="${a === z ? 'var(--fc)' : 'var(--be)'}"/>` + (a !== z ? mot(x(a) + (p ? 10 : 13), y + 5, a, { a: 'start', f: p ? 13 : 14 }) : '') + mot(x(z) - 13, y + 5, z, { a: 'end', f: 14, g: 700 }); });
    return [y0 + L.length * h + 6, s];
  }); b.append(el(`<ul class="leg-m pts"><li class="vide">Avant l’action</li><li class="plein">Après l’action</li></ul>`)); return T.stop;
};

/* la question que personne n'a posée : matières × conditions, et la case vide */
O.oubli = (b, s) => { b.innerHTML = `<table class="trou-t"><thead><tr><th></th>${s.C.map(c => `<th scope="col">${pic(c[1])}<span>${c[0]}</span></th>`).join('')}</tr></thead><tbody>${s.L.map(l => `<tr><th scope="row">${pic3(l[1])}<span>${l[0]}</span></th>${l[2].map(v => `<td class="${v === '?' ? 'vide' : v ? 'lig' : ''}">${v === '?' ? '<b>?</b>' : v ? `<i>${v}</i>` : '<span class="cache">sans objet</span>'}</td>`).join('')}</tr>`).join('')}</tbody></table><p class="note">${txt(s.note)}</p>`; };
}
