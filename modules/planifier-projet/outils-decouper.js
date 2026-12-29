/* outils-decouper.js — les schémas des chapitres 1 à 4 : commande, mots, triangle, marche, ot, relecture, grain, fiche, carres, dispo, trois, biais, calendrier, cout, lots, leviers. */
{
const { $, $$, txt, num, nu, eu, jo, oui, non, img, tc, seg, surSeg, reg, lgd } = K, O = OUTILS, E = ETUDE, C = CALCUL, T = E.T;
const { n, larg, mot, bloc, rect, trait, losange, lien, image, pastille, toile } = DES;
const jour = (j, an) => C.dit(E.cal.date(j)) + (an ? ' 2027' : ''), qui = g => E.gens[g];
const mini = (h, k) => `<svg class="sv mini" viewBox="0 0 132 ${h}" aria-hidden="true">${k}</svg>`;

/* le produit, la commande du client et l'équipe */
O.commande = b => {
  b.innerHTML = `<figure class="produit"><svg class="pic coupe" viewBox="-26 -44 530 112" role="img" aria-label="Le moteur de portail en coupe : un moteur, un réducteur, une vis et une tige dans un tube">${VERIN.coupe(0)}</svg></figure>
  <div class="promesse"><div><small>Départ</small><b>lundi 4 janvier 2027</b></div><i></i><div><small>Date promise</small><b>${txt(jour(75) + ' 2027')}</b></div></div>
  <ul class="livr"><li>${img('livre')}<span><b>Le dossier de définition</b>Plans, nomenclature, calculs et rapport d’essais</span></li><li>${img('verin')}<span><b>Un prototype essayé</b>${txt('Il ouvre le portail en 20 s au plus')}</span></li><li>${img('budget')}<span><b>${eu(E.enveloppe)}</b>${txt('Le prix accepté pour toute l’étude')}</span></li></ul>
  <h3 class="sst">L’équipe</h3><ul class="gens">${Object.values(E.gens).map(g => `<li>${pic(g.i)}<span>${g.n}</span></li>`).join('')}</ul>`;
};

/* les mots du planning, chacun avec son dessin */
O.mots = b => {
  const car = (x, y, p) => rect(x, y, 11, 16, 'bb', 2) + (p ? rect(x, y, 11, 16, 'bp', 2) : ''), dix = (y, f) => Array.from({ length: 10 }, (_, i) => car(1 + i * 13, y, f(i))).join('');
  const L = [
    ['Tâche', 'Un travail avec un début, une fin et un résultat. Elle porte un verbe : « Modéliser le mécanisme ».', mini(46, rect(1, 13, 130, 22, 'bp', 4) + mot(66, 29, 'Modéliser', 14, 'md f6 bl'))],
    ['Livrable', 'Ce que la tâche laisse quand elle est finie : une maquette, un plan, un rapport. On peut l’ouvrir et le vérifier.', mini(46, image('plan', 43, 0, 46))],
    ['Jalon', 'Un instant, pas un travail : sa durée est nulle. On y vérifie un résultat, et on décide de continuer.', mini(46, trait('M4 24H128', 'lg') + losange(66, 24, 14) + mot(88, 18, 'J3', 14, 'f7'))],
    ['Charge', 'Le temps de travail pour faire la tâche. Ici, 8 jours de concepteur.', mini(46, dix(16, i => i % 5 < 4))],
    ['Durée', 'Le nombre de jours ouvrés entre le début et la fin. Ici, 10 jours : cette personne a aussi d’autres travaux.', mini(46, dix(22, i => i % 5 < 4) + trait('M2 14H130M2 9v10M130 9v10', 'lg') + mot(66, 9, '10 jours', 12, 'md f6 halo'))],
    ['Délai', 'Le temps qui passe avant d’avoir ce qu’on attend, sans y travailler : six semaines pour un motoréducteur.', mini(46, image('camion', 43, 2, 46))]
  ];
  b.innerHTML = `<ul class="motsp">${L.map(x => `<li>${x[2]}<div><h3>${x[0]}</h3><p>${txt(x[1])}</p></div></li>`).join('')}</ul>`;
};

/* coût, délai, qualité : ce qu'on demande d'un côté se paie de l'autre */
O.triangle = b => {
  const G = E.decide(['usinage', 'transport']), g = E.j40.duree - G.duree;
  const S = {
    delai: ['Livrer plus vite', 0, [`+ ${eu(G.eu)}`, `− ${g} jours d’essais`], `Gagner ${g} jours en cours d’étude demande un usinage en urgence et un transport express : <b>${eu(G.eu)}</b>. On peut aussi couper ${g} jours d’essais. C’est gratuit, mais plus rien ne prouve que le vérin résiste à la pluie et ne blesse personne.`],
    cout: ['Dépenser moins', 1, ['+ un risque de retard', '− un prototype'], `Un seul prototype au lieu de deux économise <b>${eu(2900)}</b>. S’il casse pendant les essais, on attend de nouvelles pièces : c’est le délai qui prend le risque.`],
    qualite: ['Exiger davantage', 2, ['+ des jours d’essais', '+ un joint, un essai'], 'Le client veut aussi arrêter la poussière, pas seulement la pluie. Il faut un joint de plus, des plans à reprendre et un nouvel essai : des jours et de l’argent.']
  }; let e = 'delai';
  b.innerHTML = seg(Object.entries(S).map(([k, v]) => [k, v[0]]), e, 'Ce que le client demande') + '<div class="tri"></div><div class="lu" aria-live="polite"></div>';
  const N = [['Délai', 'calendrier'], ['Coût', 'piece'], ['Qualité', 'securite']];
  const D = toile($('.tri', b), 'Un triangle : délai, coût, qualité', w => {
    const W = Math.min(w, 520), x0 = (w - W) / 2, P = [[x0 + W / 2, 52], [x0 + 62, 262], [x0 + W - 62, 262]], s = S[e][1], a = [0, 1, 2].filter(i => i !== s), R = 44;
    const cote = (i, j, c) => { const [x1, y1] = P[i], [x2, y2] = P[j], L = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / L, v = (y2 - y1) / L, q = R + 6; return c ? lien([[x1 + u * q, y1 + v * q], [x2 - u * (q + 2), y2 - v * (q + 2)]], 'cr', 0, 12) : trait(`M${n(x1 + u * q)} ${n(y1 + v * q)}L${n(x2 - u * q)} ${n(y2 - v * q)}`, 'lg'); };
    return { h: 332, k: cote(s, a[0], 1) + cote(s, a[1], 1) + cote(a[0], a[1])
      + P.map(([x, y], i) => `<circle cx="${n(x)}" cy="${y}" r="${R}" class="${i === s ? 'rond on' : 'rond'}"/>` + image(N[i][1], x - 21, y - 25, 42) + mot(x, y + R + 20 - (i ? 0 : 0), N[i][0], 17, 'md f7 halo')).join('')
      + a.map((i, k) => { const x = (P[s][0] + P[i][0]) / 2, y = (P[s][1] + P[i][1]) / 2 + (s && !i ? -4 : 0), t = S[e][2][k], l = larg(t, 15, 600) + 22; const X = Math.max(l / 2 + 1, Math.min(w - l / 2 - 1, x)); return rect(X - l / 2, y - 15, l, 30, 'eti', 15) + mot(X, y + 5.5, t, 15, 'md f6 cl'); }).join('') };
  });
  const ecrit = () => { $('.lu', b).innerHTML = `<p>${txt(S[e][3])}</p>`; }; ecrit(); surSeg(b, k => { e = k; ecrit(); D.refait(); }); return D.stop;
};

/* la marche à suivre : six documents, six questions */
O.marche = b => {
  b.innerHTML = `<ol class="marche">${[['taches', 'arbre', 'L’organigramme des tâches', 'Quoi ?'], ['durees', 'sablier', 'Les durées et le budget', 'Combien ?'], ['pert', 'pert', 'Le réseau PERT', 'Dans quel ordre ?'], ['gantt', 'gantt', 'Le diagramme de Gantt', 'À quelle date ?'], ['suivi', 'courbes', 'Le suivi de l’avancement', 'Où en est-on ?'], ['revues', 'reunion', 'La revue de projet', 'Que décide-t-on ?']].map(x => `<li><a href="#${x[0]}">${img(x[1])}<span><b>${x[3].replace(' ?', K.nb + '?')}</b>${x[2]}</span></a></li>`).join('')}</ol>`;
};

/* l'organigramme des tâches, avec trois façons de le remplir */
O.ot = b => {
  let e = 'res'; const ordreLot = [['A', 'B'], ['C', 'D', 'E'], ['F', 'G', 'H', 'N', 'P', 'K'], ['L', 'M', 'Q', 'R'], ['S', 'T']];
  const det = t => ({ res: t.f, resp: `<i class="av">${pic(qui(t.r).i)}</i>${qui(t.r).n}`, bud: `<b>${eu(t.b)}</b>` }[e]), somme = L => L.reduce((s, c) => s + T[c].b, 0);
  b.innerHTML = seg([['res', 'Résultat'], ['resp', 'Responsable'], ['bud', 'Budget']], e, 'Ce que montre chaque tâche') + '<div class="ot"></div>';
  const va = () => {
    $('.ot', b).innerHTML = `<div class="ot0">${pic('verin')}<b>${txt('Étude du moteur de portail')}</b>${e === 'bud' ? `<span>${eu(E.total)}</span>` : ''}</div><ol class="ot1">${E.lots.map(([l], i) => `<li><div class="lot"><i>${i + 1}</i><b>${l}</b>${e === 'bud' ? `<span>${eu(somme(ordreLot[i]))}</span>` : ''}</div><ol class="ot2">${ordreLot[i].map(c => `<li><div class="ct">${pic(T[c].i)}<div><b>${tc(c)}${txt(T[c].n)}</b><span class="d-${e}">${txt(det(T[c]))}</span></div></div></li>`).join('')}</ol></li>`).join('')}
    <li><div class="lot"><i>6</i><b>Pilotage</b>${e === 'bud' ? `<span>${eu(E.pilotage.b)}</span>` : ''}</div><ol class="ot2"><li><div class="ct">${pic('reunion')}<div><b>${E.pilotage.n}</b><span class="d-${e}">${{ res: 'Planning à jour, comptes rendus', resp: `<i class="av">${pic('chef')}</i>Chef de projet`, bud: `<b>${eu(E.pilotage.b)}</b>` }[e]}</span></div></div></li></ol></li></ol>`;
  }; va(); surSeg(b, k => { e = k; va(); });
};

/* ce que l'équipe ajoute en relisant le premier découpage */
O.relecture = b => {
  const L = [['ach', 'Un motoréducteur, c’est six semaines. Qui le commande, et quand ?', ['D', 'L']], ['tec', 'Pour mesurer 1 500 N, il me faut un banc.', ['Q']], ['cal', 'On usine la vis sans que personne ne vérifie le calcul ?', ['H']], ['ele', 'Une carte sans programme ne fait rien.', ['P']], ['cp', 'Et les réunions, le planning, les comptes rendus ?', []]];
  const ou = L.flatMap(x => x[2]).reduce((s, c) => s + T[c].b, 0) + E.pilotage.b;
  b.innerHTML = `<ul class="relec">${L.map(([g, t, a]) => `<li><figure>${pic(qui(g).i)}<figcaption>${qui(g).n}</figcaption></figure><div><blockquote>${txt(t)}</blockquote>${a.map(c => `<p class="ajout">${tc(c)}${txt(T[c].n)}<span>${eu(T[c].b)}</span></p>`).join('')}${a.length ? '' : `<p class="ajout">${txt(E.pilotage.n)}<span>${eu(E.pilotage.b)}</span></p>`}</div></li>`).join('')}</ul><div class="lu oc"><p>${txt(`Total oublié au premier jet : <b>${eu(ou)}</b>, soit ${num(ou / E.total * 100)} % du budget de l’étude.`)}</p></div>`;
};

/* trois finesses de découpage pour le même travail */
O.grain = b => {
  const D = toile(b, 'Trois découpages du même travail : une barre de 22 jours, trois barres, puis des dizaines de petites tranches', w => {
    const X = E.ref.R, d0 = X.F.es, u = w / (X.K.ef - d0), x = v => (v - d0) * u, k = []; let y = 6;
    const titre = (t, s, ok) => { k.push(`<path d="${ok ? 'M2 ' + (y + 9) + 'l5 5 9-11' : 'M3 ' + (y + 3) + 'l11 11M14 ' + (y + 3) + 'l-11 11'}" class="sig ${ok ? 'fl' : 'nl'}"/>` + mot(26, y + 14, t, 17, 'f7') + mot(26 + larg(t, 17, 700) + 10, y + 14, s, 15, 'mu')); y += 28; };
    titre('Trop gros', w > 460 ? 'personne ne peut dire si on est en retard' : '', 0); if (w <= 460) { k.push(mot(26, y + 6, 'personne ne peut dire si on est en retard', 15, 'mu')); y += 18; } k.push(rect(0, y, w, 38, 'bb', 6) + mot(w / 2, y + 25, 'Faire la conception : 22 jours', 16, 'md f6')); y += 72;
    titre('Bien', w > 460 ? 'un résultat à montrer toutes les deux semaines' : '', 1); if (w <= 460) { k.push(mot(26, y + 6, 'un résultat à montrer toutes les deux semaines', w < 330 ? 12.5 : 15, 'mu')); y += 18; }
    ['F', 'G', 'K'].forEach(c => { const a = x(X[c].es), l = x(X[c].ef) - a - 5; k.push(rect(a, y, l, 38, 'bp', 6) + mot(a + l / 2, y + 25, w > 460 ? T[c].k + ' : ' + X[c].d + ' j' : T[c].k, w > 460 ? 16 : 14, 'md f6 bl') + image(T[c].i, a + l / 2 - 21, y + 46, 42)); }); y += 124;
    titre('Trop fin', w > 460 ? 'on passe plus de temps à suivre qu’à concevoir' : '', 0); if (w <= 460) { k.push(mot(26, y + 6, 'on passe plus de temps à suivre qu’à faire', 15, 'mu')); y += 18; } const N = w > 460 ? 66 : 44; for (let i = 0; i < N; i++) k.push(rect(i * w / N, y, w / N - 1.8, 38, 'bb', 1.5)); y += 60;
    k.push(lien([[w / N * 7.5, y + 2], [w / N * 7.5, y - 17]], '', 0, 7) + mot(w / N * 7.5 - 2, y + 18, '« Dessiner le filet de la vis : 3 heures »', 15, 'mu')); y += 26;
    return { h: y, k: k.join('') };
  }); return D.stop;
};

/* la fiche d'une tâche */
O.fiche = b => {
  let e = 'F'; b.innerHTML = seg([['F', 'F. Mécanisme'], ['L', 'L. Moteur'], ['S', 'S. Essais']], e, 'La tâche montrée') + '<article class="fichet"></article>';
  const va = () => {
    const t = T[e], r = E.ref.R[e], g = Object.entries(t.q).map(([k, j]) => `${qui(k).n} : ${jo(j)}`).join(', ');
    $('.fichet', b).innerHTML = `<header>${pic(t.i)}<div><small>${txt('Fiche de tâche · lot ' + (t.lot + 1))}</small><h3>${tc(e)} ${txt(t.n)}</h3></div></header><dl>${[['Résultat', t.f], ['Finie quand', t.x], ['Responsable', qui(t.r).n], ['Il lui faut', t.p.map(p => T[p].f).join(', ')], ['Charge', g], ['Durée', jo(t.d)], ['Dates', `du ${jour(r.es + 1)} au ${jour(r.ef)}`], ['Budget', `${eu(t.paie)} de travail${t.m ? ` et ${eu(t.achat)} d’achats` : ''}`]].map(([a, v]) => `<div><dt>${a}</dt><dd>${txt(v)}</dd></div>`).join('')}</dl>`;
  }; va(); surSeg(b, k => { e = k; va(); });
};

/* charge et durée : un carré = un jour ouvré, la partie pleine = le travail */
O.carres = b => {
  const D = toile(b, 'Trois tâches : 8 jours de travail en 10 jours, 6 jours en 10 jours, 1 jour en 30 jours', w => {
    const k = []; let y = 0; const nb = 10, g = 5, c = Math.min(60, (w - (nb - 1) * g) / nb);
    [['F', 'con', i => (i % 5 < 4 ? 1 : 0), 'Quatre jours sur cinq pour ce projet.'], ['N', 'ele', () => .6, 'Journées partagées avec un autre projet.'], ['L', 'ach', i => (i ? 0 : 1), 'La commande part, puis on attend le camion.']].forEach(([q, p, f, s]) => {
      const t = T[q], ch = t.q[p];
      k.push(image(qui(p).i, 0, y, 46) + pastille(66, y + 14, q, 0, 11.5) + mot(84, y + 19.5, t.n, 17, 'f7') + mot(56, y + 41, s, Math.min(15, 15 * (w - 58) / larg(s, 15, 400)), 'mu')); y += 58;
      for (let i = 0; i < t.d; i++) { const x = (i % nb) * (c + g), yy = y + Math.floor(i / nb) * (c * .62 + g), h = c * .62, v = f(i); k.push(rect(x, yy, c, h, 'bb', 4)); if (v) k.push(rect(x, yy + h * (1 - v), c, h * v, 'bp', v === 1 ? 4 : 2)); if (q === 'L' && i === t.d - 1) k.push(image('camion', x + c / 2 - h * .46, yy + h * .04, h * .92)); }
      y += Math.ceil(t.d / nb) * (c * .62 + g) + 20; k.push(mot(0, y, `${nu(ch)} jour${ch > 1 ? 's' : ''} de travail`, 16, 'f7 tl') + mot(larg(`${nu(ch)} jour${ch > 1 ? 's' : ''} de travail`, 16, 700) + 8, y, `sur ${t.d} jours de durée`, 16, '')); y += 42;
    }); return { h: y - 26, k: k.join('') };
  }); return D.stop;
};

/* durée = charge ÷ disponibilité */
O.dispo = b => {
  let q = 8, a = 80; b.innerHTML = '<div class="vue"></div>' + reg('di-q', 'Charge', 1, 15, q) + reg('di-a', 'Disponibilité', 30, 100, a, 10) + '<div class="lu" aria-live="polite"></div>';
  const X = () => { const v = q / (a / 100); return [v, Math.ceil(v - 1e-9)]; };
  const D = toile($('.vue', b), 'Les jours de la tâche, remplis selon la disponibilité', w => {
    const [, d] = X(), nb = w < 480 ? 10 : 15, g = 5, c = (w - (nb - 1) * g) / nb, h = Math.min(c, 34), k = []; let r = q;
    for (let i = 0; i < Math.min(d, nb * 7); i++) { const x = i % nb * (c + g), y = Math.floor(i / nb) * (h + g), v = Math.min(a / 100, r); r -= v; k.push(rect(x, y, c, h, 'bb', 4) + (v > 0 ? rect(x, y + h * (1 - v), c, h * v, 'bp', 2) : '')); }
    const H = Math.ceil(Math.min(100, d) / nb) * (h + g); return { h: Math.max(H, 2 * (h + g)), k: k.join('') };
  });
  const va = () => { const [v, d] = X(); const o = $$('output', b); o[0].textContent = jo(q); o[1].textContent = a + K.nb + '%'; $('.lu', b).innerHTML = `<p><b>${nu(q)} ÷ ${num(a / 100, 1)} = ${Number.isInteger(+v.toFixed(4)) ? num(v) : num(v, 1)}</b>${Number.isInteger(+v.toFixed(4)) ? '' : txt(` : on arrondit au-dessus`)}</p><p>${txt(`Il faut <b>${jo(d)}</b> de durée pour ${jo(q)} de travail.`)}</p>`; D.refait(); };
  b.oninput = e => { if (e.target.id === 'di-q') q = +e.target.value; else a = +e.target.value; va(); }; va(); return D.stop;
};

/* trois estimations et leur courbe */
O.trois = b => {
  let e = 'F', v = [...T.F.e]; b.innerHTML = seg([['F', 'F. Mécanisme'], ['L', 'L. Moteur'], ['T', 'T. Dossier']], e, 'La tâche estimée') + '<div class="vue"></div>' + reg('tr-p', 'Si tout va mal', 10, 30, v[2]) + '<dl class="vals"><div><dt>Durée à retenir</dt><dd></dd></div><div><dt>Écart type</dt><dd></dd></div></dl><p class="note"></p>';
  const s = $('#tr-p', b);
  const D = toile($('.vue', b), 'La courbe des durées possibles', w => {
    const [o, m, p] = v, a0 = Math.floor(o - (p - o) * .06), a1 = Math.ceil(Math.max(p, T[e].e[2]) * 1.02), H = 200, x = q => 12 + (q - a0) / (a1 - a0) * (w - 24), N = 90; let mx = 0; const Y = []; for (let i = 0; i <= N; i++) { const q = o + (p - o) * i / N, z = C.densite(v, q); Y.push([q, z]); mx = Math.max(mx, z); }
    const te = C.trois(v).te, h = z => H - z / mx * 128, d = Y.map(([q, z], i) => `${i ? 'L' : 'M'}${n(x(q))} ${n(h(z))}`).join('');
    const rep = (q, t, c, haut) => trait(`M${n(x(q))} ${H}V${H + 7}`, 'lg') + mot(Math.max(26, Math.min(w - 26, x(q))), H + 24, nu(q), 16, 'md f7') + mot(Math.max(larg(t, 14) / 2, Math.min(w - larg(t, 14) / 2, x(q))), H + 42, t, 14, 'md mu');
    return { h: H + 50, k: trait(d + `V${H}Z`, 'cloche') + trait(d, 'lg crb') + trait(`M0 ${H}H${w}`, 'lg') + rep(o, 'tout va bien') + rep(p, 'tout va mal') + trait(`M${n(x(m))} ${H}V${n(h(mx) - 2)}`, 'fin2') + (() => { const t = w < 460 ? 'probable' : 'le plus probable', a = Math.max(larg(t, 14), x(m) - 6); return mot(a, h(mx) - 22, nu(m), 16, 'fi f7') + mot(a, h(mx) - 5, t, 14, 'fi mu'); })()
      + trait(`M${n(x(te))} ${H}V44`, 'moy') + mot(Math.max(60, Math.min(w - 60, x(te))), 18, 'à retenir', 14, 'md mu') + mot(Math.max(60, Math.min(w - 60, x(te))), 37, jo(+te.toFixed(1)), 17, 'md f7 tl') };
  });
  const va = () => { const { te, s: et } = C.trois(v), d = $$('dd', b); $('output', b).textContent = jo(v[2]); d[0].textContent = jo(+te.toFixed(1)); d[1].textContent = jo(+et.toFixed(1)); $('.note', b).innerHTML = txt(`(${v[0]} + 4 × ${v[1]} + ${v[2]}) ÷ 6 = ${nu(+te.toFixed(1))} et (${v[2]} − ${v[0]}) ÷ 6 = ${nu(+et.toFixed(1))}`); D.refait(); };
  const regle = () => { v = [...T[e].e]; s.min = v[1] + 1; s.max = Math.round(v[2] * 1.5); s.value = v[2]; }; regle(); va();
  s.oninput = () => { v[2] = +s.value; va(); }; surSeg(b, k => { e = k; regle(); va(); }); return D.stop;
};

/* l'étude de 1994 : ce que les étudiants prévoyaient, et ce qui s'est passé */
O.biais = b => {
  const D = toile(b, 'Durées prévues par les étudiants : 27,4 jours si tout va bien, 33,9 au plus probable, 48,6 si tout va mal. Durée réelle : 55,5 jours', w => {
    const L = [['Prévu, si tout va bien', 27.4, 'bb'], ['Prévu, au plus probable', 33.9, 'bb'], ['Prévu, si tout va mal', 48.6, 'bb'], ['Durée réelle', 55.5, 'bp']], u = (w - 74) / 55.5;
    return { h: L.length * 66 - 10, k: L.map(([t, v, c], i) => mot(0, i * 66 + 15, t, 16, 'f6') + rect(1, i * 66 + 23, v * u, 27, c, 5) + mot(v * u + 10, i * 66 + 43, num(v, 1) + ' j', 18, 'f7')).join('') };
  }); b.insertAdjacentHTML('beforeend', `<p class="note">${txt('Moyennes de 37 étudiants qui écrivaient leur mémoire de fin d’études. Buehler, Griffin et Ross, 1994.')}</p>`); return D.stop;
};

/* le calendrier de l'étude : chaque jour ouvré porte son numéro */
O.calendrier = b => {
  let j = 42; const J = Object.fromEntries(E.jalons.map(q => [E.ref.R[q.a].ef, q])), nums = {}; for (let i = 1; i <= 79; i++) nums[C.iso(E.cal.date(i))] = i;
  b.innerHTML = `<div class="mois">${[0, 1, 2, 3].map(m => { const d1 = new Date(Date.UTC(2027, m, 1, 12)), vide = (d1.getUTCDay() + 6) % 7, nj = new Date(Date.UTC(2027, m + 1, 0)).getUTCDate(); return `<section><h3>${C.MS[m][0].toUpperCase() + C.MS[m].slice(1)}</h3><div class="grille" aria-hidden="true">${['l', 'm', 'm', 'j', 'v', 's', 'd'].map(x => `<i>${x}</i>`).join('')}${'<u></u>'.repeat(vide)}${Array.from({ length: nj }, (_, k) => { const d = new Date(Date.UTC(2027, m, k + 1, 12)), i = nums[C.iso(d)], f = E.cal.ferie(d), q = i && J[i], we = d.getUTCDay() % 6 === 0; return `<span class="${we ? 'we' : f ? 'fer' : i && i <= 75 ? 'ouv' : 'hors'}${q ? ' jal' : ''}${i === 75 ? ' pro' : ''}"${i ? ` data-j="${i}"` : ''}><small>${k + 1}</small>${i && i <= 75 ? `<b>${i}</b>` : ''}${q ? '<em></em>' : ''}</span>`; }).join('')}</div></section>`; }).join('')}</div>${reg('ca-j', 'Jour de l’étude', 1, 75, j)}<div class="lu" aria-live="polite"></div>${lgd([['t', 'Jour ouvré, avec son numéro'], ['fe', 'Jour férié'], ['j', 'Jalon'], ['f', 'Date promise']])}`;
  const va = () => { $('output', b).textContent = j; $$('.grille .on', b).forEach(x => x.classList.remove('on')); $(`[data-j="${j}"]`, b).classList.add('on'); const q = J[j]; $('.lu', b).innerHTML = `<p>${txt(`Le jour ${j} est le <b>${jour(j)} 2027</b>, dans la semaine ${Math.ceil(C.plus(E.cal.date(j), 0) && (E.cal.ecart(E.cal.date(j)) + 1) / 7)} de l’étude.${q ? ` C’est le jalon <b>${q.c}</b> : ${q.n.toLowerCase()}.` : j === 75 ? ' C’est la date promise au client.' : ''}`)}</p>`; };
  $('input', b).oninput = e => { j = +e.target.value; va(); }; b.onclick = e => { const x = e.target.closest('[data-j]'); if (x && +x.dataset.j <= 75) { j = +x.dataset.j; $('input', b).value = j; va(); } }; va();
};

/* le budget d'une tâche : des jours, un tarif, des achats */
O.cout = b => {
  let e = 'M'; b.innerHTML = seg([['M', 'M. Usinage'], ['N', 'N. Carte'], ['S', 'S. Essais']], e, 'La tâche chiffrée') + '<ul class="cout"></ul>';
  const va = () => { const t = T[e]; $('.cout', b).innerHTML = Object.entries(t.q).map(([g, j]) => `<li>${pic(qui(g).i)}<span><b>${qui(g).n}</b>${txt(`${jo(j)} × ${eu(qui(g).t)}`)}</span><b>${eu(j * qui(g).t)}</b></li>`).join('') + (t.m ? `<li>${pic({ M: 'usinage', N: 'carte', S: 'essai' }[e])}<span><b>Achats</b>${txt(t.m[1])}</span><b>${eu(t.achat)}</b></li>` : '') + `<li class="tot"><span><b>${txt('Budget de la tâche ' + e)}</b></span><b>${eu(t.b)}</b></li>`; }; va(); surSeg(b, k => { e = k; va(); });
};

/* le budget par lot : chaque tâche a sa largeur, travail en clair, achats en plein */
O.lots = b => {
  const L = E.lots.map(([l], i) => [l, E.taches.filter(t => t.lot === i)]), mx = Math.max(...L.map(([, t]) => t.reduce((s, x) => s + x.b, 0)));
  b.innerHTML = '<div class="vue"></div>' + `<ul class="lgd"><li><i class="l-ac"></i>Travail</li><li><i class="l-a"></i>Achats</li></ul>`;
  const D = toile($('.vue', b), 'Le budget de chaque lot, tâche par tâche', w => {
    const u = (w - 2) / mx, k = []; let y = 0;
    [...L, ['Pilotage', [{ c: '', b: E.pilotage.b, paie: E.pilotage.b, achat: 0 }]]].forEach(([l, t], i) => {
      const s = t.reduce((q, x) => q + x.b, 0); k.push(mot(0, y + 15, `${i + 1}. ${l}`, 16.5, 'f7') + mot(w, y + 15, num(s) + ' €', 16.5, 'f7 fi')); y += 23; let x = 1;
      t.forEach(q => { const la = q.b * u - 3; k.push(rect(x, y, la, 34, 'arc', 4)); if (q.achat) k.push(rect(x + q.paie / q.b * la, y, q.achat / q.b * la, 34, 'ba', 4)); const lp = q.paie / q.b * la; if (la > 14) k.push(la <= 24 && !q.achat ? mot(x + la / 2, y + 23, q.c, 16, 'md ti') : lp < 24 ? mot(x + lp + Math.min((la - lp) / 2, 14), y + 23, q.c, 17, 'md ti enc') : mot(x + Math.min(lp / 2, 15), y + 23, q.c, 17, 'md ti')); x += q.b * u; }); y += 54;
    }); return { h: y - 18, k: k.join('') };
  }); return D.stop;
};

/* du premier total au budget accepté : on retire du travail, pas un pourcentage */
O.leviers = b => {
  const L = [['Un seul prototype', 2900, 'Le second servait de secours.'], ['Un tube du commerce', 1500, 'Au lieu d’un corps taillé dans la masse.'], ['Le capteur d’effort loué', 1200, 'Au lieu d’être acheté pour dix jours d’essais.']], dep = E.total + L.reduce((s, x) => s + x[1], 0);
  const D = toile(b, `Du premier total, ${dep} euros, au budget retenu, ${E.total} euros, en trois décisions`, w => {
    const x0 = 12000, u = (w - 8) / (dep - x0), X = v => (v - x0) * u, k = []; let y = 34, v = dep; const xe = X(E.enveloppe), lim = () => k.push(trait(`M${n(xe)} ${y - 5}v36`, 'dp'));
    const barre = (t, val, c, s) => { k.push((val ? mot(w, y + 14, '− ' + num(val) + ' €', 17, 'fi f7 al') : '') + mot(0, y + 14, t, 16, 'f7') + (s ? mot(0, y + 33, s, 15, 'mu') : '')); y += s ? 41 : 22; };
    barre('Premier total', 0, ''); k.push(rect(0, y, X(dep), 26, 'arc', 4) + mot(10, y + 18.5, num(dep) + ' €', 16, 'f7')); lim(); y += 44;
    L.forEach(([t, m, s]) => { barre(t, m, '', s); k.push(rect(0, y, X(v - m), 26, 'arc pal', 4) + rect(X(v - m), y, X(v) - X(v - m), 26, 'ba', 3)); lim(); v -= m; y += 44; });
    barre('Budget retenu', 0, ''); k.push(rect(0, y, X(E.total), 26, 'arc', 4) + mot(10, y + 18.5, num(E.total) + ' €', 16, 'f7') + (X(E.enveloppe) - X(E.total) > 4 ? rect(X(E.total), y, xe - X(E.total), 26, 'mg', 3) : '')); lim(); y += 26;
    k.push(trait(`M${n(xe)} 24V52`, 'dp') + mot(xe, 16, 'accepté : ' + num(E.enveloppe) + ' €', 15, 'fi f7 fl')); return { h: y + 14, k: k.join('') };
  }); b.insertAdjacentHTML('beforeend', `<p class="note">${txt(`Les barres commencent à 12 000 €, pour mieux voir les écarts. La partie hachurée est la réserve, ${eu(E.provision)}.`)}</p>`); return D.stop;
};

/* RACI : le rôle de chacun, tâche par tâche. Un seul A par ligne. */
O.raci = b => {
  const G = ['cp', 'con', 'cal', 'ele', 'ach', 'tec'], L = [['B', 'ARCC-C'], ['C', 'ARC-I-'], ['H', 'ACR---'], ['K', 'ARC-IC'], ['L', 'AC-IRI'], ['S', 'ACICIR']], N = { R: 'réalise', A: 'approuve', C: 'est consulté', I: 'est informé' };
  b.innerHTML = `<table class="raci"><thead><tr><td></td>${G.map(g => `<th scope="col"><div>${pic(qui(g).i)}<span>${qui(g).n}</span></div></th>`).join('')}</tr></thead><tbody>${L.map(([c, r]) => `<tr><th scope="row"><div>${tc(c)}<span>${txt(T[c].kp || T[c].k)}</span></div></th>${[...r].map(x => `<td>${x === '-' ? '' : `<b class="r-${x}">${x}</b>`}</td>`).join('')}</tr>`).join('')}</tbody></table><ul class="raci-l">${Object.entries({ R: 'réalise le travail', A: 'approuve le résultat', C: 'donne son avis avant', I: 'est informé après' }).map(([k, v]) => `<li><b class="r-${k}">${k}</b>${txt(v)}</li>`).join('')}</ul>`;
};
}
