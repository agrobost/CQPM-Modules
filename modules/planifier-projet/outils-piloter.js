/* outils-piloter.js — les schémas des chapitres 9 à 11 : reste, gantt40, courbes, ecarts, qualite, rythme, creneau, ordrej, cr, bord, reserve, alerter, agir, pourquoi, version, bilan. */
{
const { $, $$, txt, num, nu, eu, jo, oui, non, att, img, seg, surSeg, reg, tc, lgd } = K, O = OUTILS, E = ETUDE, C = CALCUL, T = E.T;
const { n, larg, mot, rect, trait, losange, lien, image, pastille, toile } = DES;
const jour = j => C.dit(E.cal.date(j)), ct = j => C.court(E.cal.date(j)), qui = g => E.gens[g], sg = x => (x > 0 ? '+ ' : x < 0 ? '− ' : '') + num(Math.abs(x));
const vp = E.VP(40), va40 = E.VA(40), cr = E.CR(40), ipc = va40 / cr, ipd = va40 / vp, prevA = cr + E.total - va40, prevB = E.total / ipc;
window.SUIVI = { vp, va: va40, cr, ipc, ipd, prevA, prevB };

/* ---------- 9. le suivi ---------- */
/* l'avancement par le reste à faire */
O.reste = b => {
  let f = 10, r = 3; b.innerHTML = '<div class="vue"></div>' + reg('re-f', 'Jours déjà passés', 0, 15, f) + reg('re-r', 'Reste à faire', 0, 10, r) + '<dl class="vals n3"></dl>';
  const D = toile($('.vue', b), 'La tâche F : prévue, puis passée et restante', w => { const u = (w - 4) / 25, k = [], y = 26; k.push(mot(0, 14, 'Prévu : 10 jours', 16, 'f6') + rect(1, y, 10 * u, 16, 'pr', 3) + mot(0, y + 50, 'Réel', 16, 'f6')); const y2 = y + 60; k.push(rect(1, y2, f * u, 40, 'bp', 5) + rect(1 + f * u, y2, r * u, 40, 'bb', 5)); if (f * u > 74) k.push(mot(1 + f * u / 2, y2 + 26, f + ' passés', 16, 'md f6 bl')); if (r) k.push(r * u > 74 ? mot(1 + (f + r / 2) * u, y2 + 26, r + ' à faire', 16, 'md f6 tl') : mot(8 + (f + r) * u, y2 + 26, r + ' à faire', 16, 'f6 tl')); k.push(trait(`M${n(1 + 10 * u)} ${y - 6}V${y2 + 48}`, 'dp')); return { h: y2 + 50, k: k.join('') }; });
  const va = () => { const o = $$('output', b), t = f + r, a = t ? f / t : 0; o[0].textContent = jo(f); o[1].textContent = jo(r); $('.vals', b).innerHTML = [['Avancement', num(a * 100) + K.nb + '%'], ['Durée finale', jo(t)], ['Écart', t === 10 ? 'aucun' : `${sg(t - 10)}${K.nb}${Math.abs(t - 10) < 2 ? 'jour' : 'jours'}`]].map(z => `<div><dt>${z[0]}</dt><dd>${z[1]}</dd></div>`).join(''); D.refait(); };
  b.oninput = e => { if (e.target.id === 're-f') f = +e.target.value; else r = +e.target.value; va(); }; va(); return D.stop;
};

/* le Gantt du jour 40 : prévu dessous, réel dessus */
O.gantt40 = b => {
  b.innerHTML = '<div class="vue"></div>' + lgd([['t', 'Prévision du jour 40'], ['c', 'Critique aujourd’hui'], ['p2', 'Planning de référence'], ['n', 'Déjà fait']]);
  const D = toile($('.vue', b), 'Le Gantt au jour 40, vendredi 26 février : la mécanique a 3 jours de retard, la livraison du motoréducteur 6 jours', w => DIA.gantt(w, { r: E.j40, t: E.avec(E.reel40), base: E.ref, jour: 40, jourNom: w < 700 ? '26/02' : 'Vendredi 26 février', promis: 75, crit: 1, lh: w < 700 ? 44 : 34 })); return D.stop;
};

/* les trois courbes */
O.courbes = b => {
  let q = 40; b.innerHTML = '<div class="vue"></div>' + reg('co-j', 'Jour regardé', 5, 40, q) + '<dl class="vals n3"></dl>';
  const D = toile($('.vue', b), 'Valeur prévue, valeur acquise et coût réel, jour après jour', w => {
    const H = 300, x0 = 44, xm = 75, tel = w < 560, x = v => x0 + v / xm * (w - x0 - 2), y = v => 12 + (1 - v / 40000) * (H - 12), P = (f, a, z) => { let d = ''; for (let i = a; i <= z; i += .5) d += `${d ? 'L' : 'M'}${n(x(i))} ${n(y(f(i)))}`; return d; }, k = [];
    [0, 10000, 20000, 30000, 40000].forEach(v => k.push(trait(`M${x0} ${n(y(v))}H${w}`, v ? 'fin' : 'lg') + mot(x0 - 7, y(v) + 5, v ? v / 1000 + ' k€' : '0', 14, 'fi mu'))); [10, 20, 30, 40, 50, 60, 70].forEach(v => k.push(mot(x(v), H + 20, v, 14, 'md mu')));
    k.push(trait(`M${n(x(q))} 12V${H}`, 'si') + trait(P(E.VP, 0, 70), 'c-vp') + trait(P(E.CR, 0, 40), 'c-cr') + trait(P(E.VA, 0, 40), 'c-va'));
    k.push(`<circle cx="${n(x(70))}" cy="${n(y(E.total))}" r="5" class="tl"/>` + mot(w < 420 ? w : x(70) - 10, y(E.total) - (w < 420 ? 11 : 3), 'budget : ' + num(E.total) + ' €', 15, 'fi f6 tl halo'));
    [[E.VP, 'tl'], [E.CR, 'al'], [E.VA, 'fl']].forEach(([f, c]) => k.push(`<circle cx="${n(x(q))}" cy="${n(y(f(q)))}" r="4.500" class="${c} bo"/>`));
    k.push(mot(x(54), y(E.VP(54)) + 34, 'prévu', 16, 'f7 tl halo')); if (q > 22) k.push(mot(x(q) + 9, y(E.VA(q)) + (tel ? 40 : 36), 'acquis et dépensé', w < 330 ? 14 : 16, 'f7 fl halo') + mot(x(q) + 9, y(E.VA(q)) + (tel ? 58 : 54), 'presque confondus', w < 330 ? 13 : 14, 'mu halo')); return { h: H + 44, k: k.join('') + mot(w, H + 40, 'jours de l’étude', 14, 'fi mu') };
  });
  const va = () => { $('output', b).textContent = `jour ${q}, ${ct(q)}`; $('.vals', b).innerHTML = [['Valeur prévue', E.VP(q), 'l-vp'], ['Valeur acquise', E.VA(q), 'l-va'], ['Coût réel', E.CR(q), 'l-cr']].map(z => `<div class="${z[2]}"><dt>${z[0]}</dt><dd>${eu(Math.round(z[1]))}</dd></div>`).join(''); D.refait(); };
  $('input', b).oninput = e => { q = +e.target.value; va(); }; va(); return D.stop;
};

/* deux écarts, deux indices, une prévision */
O.ecarts = b => {
  const L = [['Écart de coût', `valeur acquise − coût réel = ${num(va40)} − ${num(cr)}`, sg(va40 - cr) + ' €', 'Le travail fait a coûté plus que prévu.'], ['Écart de délai', `valeur acquise − valeur prévue = ${num(va40)} − ${num(vp)}`, sg(va40 - vp) + ' €', 'Le travail fait est en retard sur le travail prévu.'], ['Indice de coût', `${num(va40)} ÷ ${num(cr)}`, num(ipc, 2), 'Pour 1 € dépensé, 96 centimes de travail prévu.'], ['Indice de délai', `${num(va40)} ÷ ${num(vp)}`, num(ipd, 2), 'On avance à 96 % du rythme prévu.'], ['Coût final, si le surcoût s’arrête là', `${num(cr)} + ${num(E.total)} − ${num(va40)}`, eu(prevA), 'Le reste coûte ce qui était prévu.'], ['Coût final, si ça continue ainsi', `${num(E.total)} × ${num(cr)} ÷ ${num(va40)}`, eu(prevB), 'Le reste dérape comme le début.']];
  b.innerHTML = `<ul class="chaine ec">${L.map(x => `<li><span>${txt(x[0])}</span><i>${txt(x[1])}</i><b>${txt(x[2])}</b><small>${txt(x[3])}</small></li>`).join('')}</ul>`;
};

/* la qualité : chaque fonction, ce qu'on sait déjà, ce qui reste à prouver */
O.qualite = b => {
  const L = [['FP1', 'Ouvrir le vantail', '20 s au plus', '18 s, par le calcul', 1], ['FP2', 'Ouvrir à la main', 'avec une clé', 'axe à clé dans la maquette', 1], ['FC1', 'Tenir au vent', '60 km/h', 'vis vérifiée par le calcul', 1], ['FC2', 'Résister à la pluie', 'IP44', 'joints dessinés, rien d’essayé', 2], ['FC3', 'Ne blesser personne', '400 N au plus', 'seuil programmé, rien de mesuré', 2], ['FC4', 'Se fixer au pilier', '10 mm de réglage', 'platine à trous oblongs', 1], ['FC5', 'Respecter le budget', '90 € au plus', '93 € d’après les devis', 0]], S = [[non, 'Écart', 'non'], [oui, 'Tenu', 'oui'], [att, 'À prouver', 'att']];
  b.innerHTML = `<table class="fiche qua"><thead><tr><th scope="col">Fonction</th><th scope="col">Demandé</th><th scope="col">Au jour 40</th><th scope="col">État</th></tr></thead><tbody>${L.map(x => `<tr class="q-${S[x[4]][2]}"><td><div>${x[0]}. ${txt(x[1])}</div></td><td data-l="Demandé"><div>${txt(x[2])}</div></td><td data-l="Au jour 40"><div>${txt(x[3])}</div></td><td data-l="État"><div class="etat">${S[x[4]][0]}${S[x[4]][1]}</div></td></tr>`).join('')}</tbody></table>`;
};

/* ---------- 10. les revues ---------- */
/* trois réunions sur la ligne du projet */
O.rythme = b => {
  b.innerHTML = `<div class="vue"></div><ul class="ryt">${[['puce', 'Le point d’avancement', 'Chaque lundi, 15 minutes, debout. L’équipe dit ce qui est fini, ce qui reste, ce qui bloque.', 'k1'], ['reunion', 'La revue de projet', 'Une fois par mois, une heure. Le chef de projet compare coût, délai et qualité au planning, et décide.', 'k2'], ['jalon', 'La revue de jalon', 'À J1, J2, J3, J4 et J5. On vérifie un livrable, puis on dit oui, oui avec réserves, ou non.', 'k3']].map(x => `<li>${img(x[0])}<div><h3><i class="${x[3]}"></i>${x[1]}</h3><p>${txt(x[2])}</p></div></li>`).join('')}</ul>`;
  const D = toile($('.vue', b), 'Le calendrier des réunions : un point chaque lundi, trois revues de projet, cinq revues de jalon', w => {
    const x = j => 10 + (j - 1) / 70 * (w - 46), y = [16, 52, 90], k = y.map(v => trait(`M2 ${v}H${w}`, 'fin'));
    for (let j = 1; j <= 70; j++) if (E.cal.date(j).getUTCDay() === 1) k.push(rect(x(j) - 2.5, y[0] - 9, 5, 18, 'bp', 2));
    [18, 40, 60].forEach(j => k.push(`<circle cx="${n(x(j))}" cy="${y[1]}" r="10" class="bf"/>` + mot(x(j) + 15, y[1] + 5, ct(j), 14, 'f6 halo'))); E.jalons.forEach(q => { const j = E.ref.R[q.a].ef; k.push(losange(x(j), y[2], 10) + mot(x(j) + 14, y[2] + 5, q.c, 14, 'f7 halo')); }); return { h: 106, k: k.join('') };
  }); return D.stop;
};

/* trouver un créneau : les personnes et la salle, par demi-journée */
O.creneau = b => {
  const L = [['Client', 'client', '1000010001'], ['Chef de projet', 'chef', '1101100111'], ['Concepteur', 'concepteur', '0111011011'], ['Calculateur', 'calculateur', '1110110101'], ['Électronicien', 'electronicien', '0011011101'], ['Acheteur', 'acheteur', '1100111011'], ['Technicien', 'technicien', '1011010111'], ['Salle', 'salle', '0110101101']], J = ['lun. 22', 'mar. 23', 'mer. 24', 'jeu. 25', 'ven. 26'];
  const tot = Array.from({ length: 10 }, (_, i) => L.filter(l => l[2][i] === '1').length), bon = tot.indexOf(L.length);
  b.innerHTML = `<table class="cre"><thead><tr><td></td>${J.map(j => `<th scope="col" colspan="2">${j.replace('. ', '.<br>')}</th>`).join('')}</tr></thead><tbody>${L.map(l => `<tr><th scope="row">${pic(l[1])}<span>${l[0]}</span></th>${[...l[2]].map((v, i) => `<td class="${v === '1' ? 'li' : ''}${i === bon ? ' bon' : ''}${i % 2 ? '' : ' mat'}"><span class="cache">${v === '1' ? 'libre' : 'pris'}</span></td>`).join('')}</tr>`).join('')}<tr class="tot"><th scope="row"><span>Libres</span></th>${tot.map((v, i) => `<td class="${i === bon ? 'bon' : ''}${i % 2 ? '' : ' mat'}">${v}</td>`).join('')}</tr></tbody></table><div class="lu ve"><p>${txt('Un seul créneau réunit tout le monde et la salle : <b>vendredi 26 février, l’après-midi</b>.')}</p></div>`;
};

/* l'ordre du jour, minute par minute */
O.ordrej = b => {
  const L = [[5, 'Les décisions de la dernière fois', 'Chef de projet', 'Sont-elles faites ?'], [15, 'L’avancement : délai, coût, qualité', 'Chef de projet', 'Le tableau de bord, une page'], [20, 'Le retard du motoréducteur', 'Acheteur', 'À décider'], [10, 'Le coût de fabrication à 93 €', 'Concepteur', 'À décider'], [5, 'Les risques des quatre prochaines semaines', 'Tous', 'La carte des risques'], [5, 'Relire les décisions à voix haute', 'Concepteur', 'Qui fait quoi, pour quand']]; let h = 14 * 60;
  b.innerHTML = `<article class="papier"><header>${pic('reunion')}<div><small>${txt('Revue de projet · vendredi 26 février 2027')}</small><h3>Ordre du jour</h3></div></header><ol class="odj">${L.map(x => { const d = `${Math.floor(h / 60)}${K.nb}h${K.nb}${String(h % 60).padStart(2, '0')}`; h += x[0]; return `<li class="${x[3] === 'À décider' ? 'dec' : ''}"><time>${d}</time><i style="--m:${x[0]}"></i><div><b>${txt(x[1])}</b><span>${x[2]} · ${txt(x[3])}</span></div><em>${x[0]}${K.nb}min</em></li>`; }).join('')}</ol><p class="note">${txt('Fin à 15 h 00. Le tableau de bord est envoyé deux jours avant.')}</p></article>`;
};

/* le compte rendu : une page, des décisions et des actions */
O.cr = b => {
  const A = [['Demander le transport express', 'Acheteur', 'lun. 1er mars'], ['Envoyer les plans de la vis, de l’écrou et de la tige', 'Concepteur', 'lun. 1er mars'], ['Confirmer au client, par écrit, la date du 19 avril', 'Chef de projet', 'lun. 1er mars'], ['Redessiner la platine en tôle pliée', 'Concepteur', 'ven. 5 mars'], ['Mettre à jour le planning, version 1.1', 'Chef de projet', 'lun. 1er mars']];
  b.innerHTML = `<article class="papier"><header>${pic('document')}<div><small>${txt('Étude du moteur de portail · revue du 26 février 2027')}</small><h3>Compte rendu</h3></div></header><p><b>Présents :</b> ${txt('client, chef de projet, concepteur, calculateur, électronicien, acheteur, technicien.')}</p><h4>Où on en est</h4><p>${txt('Fin prévue au jour 74 pour une date promise au jour 75. Coût final prévu : 39 007 € sur 40 000 €. Coût de fabrication : 93 € pour 90 € demandés.')}</p><h4>Ce qui est décidé</h4><ol><li>${txt('Le motoréducteur voyage en transport express, pour 180 €.')}</li><li>${txt('L’usinage part en deux lots : la vis, l’écrou et la tige d’abord, le corps ensuite.')}</li><li>${txt('La platine passe en tôle pliée, au lieu d’être usinée : le coût de fabrication descend à 88 €.')}</li></ol><h4>Ce qu’il faut faire</h4><table><thead><tr><th scope="col">Quoi</th><th scope="col">Qui</th><th scope="col">Pour quand</th></tr></thead><tbody>${A.map(a => `<tr><td>${txt(a[0])}</td><td>${a[1]}</td><td>${txt(a[2])}</td></tr>`).join('')}</tbody></table></article>`;
};

/* le tableau de bord : une page, cinq cases */
O.bord = b => {
  const Q = [['calendrier', 'Délai', 'jour 74', 'Fin prévue. La date promise est au jour 75 : il reste 1 jour de réserve sur 5.', 'att', 'À décider'], ['budget', 'Coût', eu(prevB), 'Coût final prévu, si le surcoût continue. L’enveloppe est de 40 000 €.', 'oui', 'Tenu'], ['securite', 'Qualité', '4 sur 7', 'Quatre fonctions tenues par le calcul ou la maquette, deux à prouver aux essais, une en écart.', 'non', 'Écart'], ['de', 'Risques', '2 arrivés', 'La vis a été redimensionnée, le motoréducteur a 6 jours de retard. Trois risques restent ouverts.', 'att', 'À décider'], ['jalon', 'Prochain jalon', ct(E.apres.R.K.ef), 'J3, plans validés : trois jours plus tard que prévu.', 'att', 'À suivre'], ['reunion', 'Décisions', '2', 'Le retard du motoréducteur, et le coût de fabrication.', 'att', 'Aujourd’hui']], I = { oui, non, att };
  b.innerHTML = `<div class="bord"><header><b>${txt('Étude du moteur de portail')}</b><span>${txt('Tableau de bord du vendredi 26 février 2027, jour 40')}</span></header><ul>${Q.map(x => `<li class="q-${x[4]}">${img(x[0])}<div><h3>${x[1]}</h3><strong>${txt(x[2])}</strong><p>${txt(x[3])}</p><span class="etat">${I[x[4]]}${x[5]}</span></div></li>`).join('')}</ul></div>`;
};

/* ---------- 11. réagir ---------- */
/* la réserve du projet, événement par événement */
const EV = [[1, 5, 'Départ', 'Cinq jours de réserve avant la date promise.', 'drapeau'], [30, 2, 'La vis à redimensionner', 'Le modèle du mécanisme demande 13 jours au lieu de 10.', 'mecanisme'], [38, 1, 'Le courriel du fournisseur', 'Le motoréducteur aura 6 jours de retard.', 'courriel'], [40, 5, 'La revue de projet', 'Transport express et usinage en deux lots.', 'reunion'], [58, 3, 'La fuite au premier essai', 'Un joint à changer et un essai à refaire : 2 jours.', 'fuite'], [72, 3, 'Livraison', 'L’étude finit trois jours avant la date promise.', 'livre']];
O.reserve = b => {
  b.innerHTML = `<div class="vue"></div><ol class="evts">${EV.map(x => `<li>${img(x[4])}<div><small>${txt(jour(x[0]))}</small><h3>${txt(x[2])}</h3><p>${txt(x[3])}</p></div><b>${x[1]}${K.nb}j</b></li>`).join('')}</ol>`;
  const D = toile($('.vue', b), 'La réserve passe de 5 à 2, 1, puis revient à 5, et finit à 3 jours', w => { const H = 170, x = j => 34 + j / 75 * (w - 40), y = v => 14 + (1 - v / 5) * (H - 14), k = []; for (let v = 0; v <= 5; v++) k.push(trait(`M34 ${n(y(v))}H${w}`, v ? 'fin' : 'lg') + mot(26, y(v) + 5, v, 14, 'fi mu')); let d = `M${n(x(0))} ${H}`; EV.forEach((e, i) => { const a = i ? e[0] : 0, z = i < EV.length - 1 ? EV[i + 1][0] : 72; if (i < EV.length - 1) { d += `L${n(x(a))} ${n(y(e[1]))}L${n(x(z))} ${n(y(e[1]))}`; } }); k.push(trait(d + `L${n(x(72))} ${H}Z`, 'aire') + trait(d.replace(/^M[^L]+L/, 'M'), 'crv')); EV.slice(1, 5).forEach(e => k.push(trait(`M${n(x(e[0]))} ${H}v7`, 'lg') + mot(x(e[0]) + (e[0] === 38 ? -3 : e[0] === 40 ? 3 : 0), H + 23, e[0], 14, (e[0] === 38 ? 'fi' : e[0] === 40 ? '' : 'md') + ' f6'))); return { h: H + 48, k: k.join('') + mot(34, H + 44, 'jours de réserve en hauteur', 14, 'mu') + mot(w, H + 44, 'jours de l’étude', 14, 'fi mu') }; }); return D.stop;
};

/* le message d'alerte : quatre morceaux */
O.alerter = b => {
  const L = [['Le fait', 'Le fournisseur annonce la livraison du motoréducteur pour le 22 mars, au lieu du 12 mars.'], ['L’effet', 'La fin de l’étude passe du jour 73 au jour 74. Il reste 1 jour avant la date promise.'], ['Les solutions', 'Un transport express gagne 4 jours sur la route, pour 180 €. Usiner en deux lots gagne 4 jours sur les pièces, sans frais.'], ['La demande', 'Je propose les deux. Il me faut une réponse à la revue de vendredi.']];
  b.innerHTML = `<div class="mail mv0">${non}<p>${txt('« Bonjour, petit souci avec le fournisseur, je vous tiens au courant. »')}</p></div><article class="papier mail"><header>${pic('courriel')}<div><small>${txt('De : acheteur · À : chef de projet · mercredi 24 février')}</small><h3>${txt('Motoréducteur : 6 jours de retard, décision vendredi')}</h3></div></header>${L.map(x => `<div class="mo"><b>${x[0]}</b><p>${txt(x[1])}</p></div>`).join('')}</article>`;
};

/* agir : cocher une ou plusieurs actions, voir la fin de l'étude */
O.agir = b => {
  let L = [...E.choix]; b.innerHTML = `<fieldset class="acts"><legend>${txt('Les cinq actions possibles, le vendredi 26 février')}</legend>${E.actions.map(a => `<label><input type="checkbox" value="${a.c}"${L.includes(a.c) ? ' checked' : ''}>${pic(a.i)}<span><b>${txt(a.n)}</b>${txt(a.e)}</span><em>${a.eu ? eu(a.eu) : 'sans frais'}</em></label>`).join('')}</fieldset><div class="droite"><dl class="vals n3"></dl><div class="lu" aria-live="polite"></div><div class="vue"></div></div>`;
  const CO = ['K', 'L', 'M', 'R', 'S', 'T']; let X = E.decide(L), TT = E.taches;
  const D = toile($('.vue', b), 'Le Gantt des tâches qui restent, avec les actions choisies', w => DIA.gantt(w, { r: X, t: TT, codes: CO, promis: 75, crit: 1, marge: 1, gl: w < 700 ? 30 : 150, lh: w < 700 ? 38 : 32 }));
  const va = () => {
    X = E.decide(L); const A = E.actions.filter(a => L.includes(a.c)); TT = E.avec(Object.assign({}, E.reel40, ...A.map(a => a.d || {})), Object.assign({}, ...A.map(a => a.l || {}))); const g = E.j40.duree - X.duree, r = 75 - X.duree;
    $('.vals', b).innerHTML = [['Fin de l’étude', 'jour' + K.nb + X.duree], ['Réserve', jo(r)], ['Coût', X.eu ? eu(X.eu) : '0' + K.nb + '€']].map(z => `<div><dt>${z[0]}</dt><dd>${z[1]}</dd></div>`).join('');
    const seul = L.length === 1, meca = !L.includes('transport'), l = $('.lu', b); let m;
    if (!L.length) m = 'Sans rien faire, l’étude finit au jour 74. Il reste un seul jour de réserve pour sept semaines de travail.';
    else if (L.includes('essais')) m = `Raccourcir les essais fait gagner 4 jours sur le papier. Mais <b>deux fonctions ne sont pas encore prouvées</b> : IP44 et l’effort de choc. Nous refusons.`;
    else if (g === 0) m = `On gagne <b>0 jour</b>. ${meca ? 'Le montage attend toujours le motoréducteur, au jour 56 : accélérer les pièces ne sert à rien.' : ''}`;
    else if (seul) m = `On gagne <b>1 jour</b> seulement. Le motoréducteur arrive au jour 52, mais les pièces usinées n’arrivent qu’au jour 55 : <b>l’autre chemin est devenu critique</b>.`;
    else m = `On gagne <b>${jo(g)}</b> pour <b>${X.eu ? eu(X.eu) : '0 €'}</b>. ${L.length === 2 && L.includes('chevauche') ? 'C’est notre choix : les deux chemins raccourcissent ensemble, et la réserve revient entière.' : g === 4 ? 'Le résultat est aussi bon, mais plus cher que le transport avec les deux lots.' : 'Les plans vont plus vite, mais moins que l’usinage en deux lots.'}`;
    l.className = 'lu' + (L.includes('essais') ? ' cr' : g >= 4 ? ' ve' : ' oc'); l.innerHTML = `<p>${txt(m)}</p>`; D.refait();
  }; va(); $('fieldset', b).onchange = () => { L = $$('input:checked', b).map(i => i.value); va(); }; return D.stop;
};

/* pourquoi pas les autres */
O.pourquoi = b => {
  const g = L => E.j40.duree - E.decide(L).duree;
  b.innerHTML = `<ul class="pqs">${E.actions.map(a => { const ok = E.choix.includes(a.c), av = a.c === 'transport' ? g(['transport']) : g(['transport', a.c]); return `<li class="${ok ? 'ok1' : ''}">${img(a.i)}<div><h3>${ok ? oui : non}${txt(a.n)}</h3><p>${txt(a.r)}</p><small>${txt(a.c === 'transport' ? `Seul : ${jo(av)} gagné.` : a.non ? `Seul : ${jo(g([a.c]))} gagnés.` : `Avec le transport express : ${jo(av)} gagnés.`)} ${a.eu ? eu(a.eu) : 'Sans frais.'}</small></div></li>`; }).join('')}</ul>`;
};

/* la version 1.1 : ce qui change, pourquoi, qui l'a accepté */
O.version = b => {
  const a = E.ref.R, z = E.apres.R, N = { J1: 'Cahier des charges', J2: 'Avant-projet', J3: 'Plans', J4: 'Prototype', J5: 'Livraison' };
  b.innerHTML = `<article class="papier"><header>${pic('gantt')}<div><small>${txt('Étude du moteur de portail')}</small><h3>${txt('Planning, version 1.1')}</h3></div></header><table class="ver"><thead><tr><th scope="col">Jalon</th><th scope="col">Version 1.0</th><th scope="col">Version 1.1</th></tr></thead><tbody>${E.jalons.map(j => { const x = a[j.a].ef, y = z[j.a].ef; return `<tr class="${x === y ? '' : 'chg'}"><th scope="row">${j.c}<span>${N[j.c]}</span></th><td>${txt(jour(x))}</td><td>${x === y ? 'inchangé' : `<b>${txt(jour(y))}</b>`}</td></tr>`; }).join('')}</tbody></table><dl class="modif"><div><dt>Pourquoi</dt><dd>${txt('Vis à redimensionner (3 jours) et motoréducteur en retard (6 jours).')}</dd></div><div><dt>Ce qui change</dt><dd>${txt('Transport express pour L. Usinage en deux lots : M commence 4 jours avant la fin de K.')}</dd></div><div><dt>Coût</dt><dd>${txt('180 €, pris sur la réserve.')}</dd></div><div><dt>Accepté par</dt><dd>${txt('Le chef de projet et le client, le 26 février 2027.')}</dd></div></dl></article>`;
};

/* le bilan : prévu, réel, et la réponse au jury */
O.bilan = b => {
  b.innerHTML = `<dl class="vals n4"><div><dt>Livraison</dt><dd>${ct(E.fin.duree)}</dd></div><div><dt>Promise</dt><dd>${ct(75)}</dd></div><div><dt>Coût final</dt><dd>${eu(E.coutFinal)}</dd></div><div><dt>Enveloppe</dt><dd>${eu(E.enveloppe)}</dd></div></dl><div class="vue"></div>${lgd([['t', 'Réel'], ['c', 'Réel, chemin critique'], ['p2', 'Prévu, version 1.0']])}`;
  const D = toile($('.vue', b), 'Le Gantt final : le réel au-dessus, le prévu dessous', w => DIA.gantt(w, { r: E.fin, t: E.avec({ ...E.reel40, L: 32, S: 12 }, { M: [{ t: 'K', l: 'FD', j: -4 }] }), base: E.ref, promis: 75, crit: 1, jalons: 1, lh: w < 700 ? 44 : 34 })); return D.stop;
};
}
