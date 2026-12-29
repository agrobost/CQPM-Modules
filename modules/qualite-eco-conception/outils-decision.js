/* outils-decision.js — les schémas de la quatrième partie, « Décider » : les textes et leurs dates, la version 2, la réponse au jury. */
{
const { el, $, $$, txt, num, oui, non, reste, img } = K, O = OUTILS, X = PRODUIT, D = X.D, { nb, barre, jauge, notes } = H, kg = (v, d = 1) => num(v, d) + nb + 'kg';
const INV = `<p class="tag">Exemple inventé pour le cours</p>`;

/* ==================== CHAPITRE 11. LES TEXTES ==================== */

/* trois sortes de textes. s = { L: [[nom, image, obligatoire (1 ou 0), [[question, réponse]]]] } */
O.troistextes = (b, s) => { b.innerHTML = `<div class="tt3">${s.L.map(x => `<section class="${x[2] ? '' : 'libre'}"><h3>${pic(x[1])}${txt(x[0])}<b>${x[2] ? 'Obligatoire' : 'Volontaire'}</b></h3><dl>${x[3].map(q => `<div><dt>${q[0]}</dt><dd>${txt(q[1])}</dd></div>`).join('')}</dl></section>`).join('')}</div>`; };

/* quel texte touche quelle pièce. s = { L: [[nom, référence, dessin, ce qu'il demande, chez nous]] } */
O.pieceloi = (b, s) => {
  const V = { coffret: () => `<svg class="pic" viewBox="0 0 200 152" style="width:150px" aria-hidden="true">${COFFRET(2)}</svg>`, verin: () => `<svg class="pic coupe" viewBox="-28 -44 596 88" style="width:270px" aria-hidden="true">${VERIN.coupe(60, 1)}</svg>` };
  b.innerHTML = `<ul class="loi">${s.L.map(x => `<li><div class="vue">${V[x[2]] ? V[x[2]]() : x[2].startsWith('p:') ? pic3(x[2].slice(2)) : pic(x[2])}</div><h3>${txt(x[0])}</h3><small>${txt(x[1])}</small><p>${txt(x[3])}</p><p class="chez">${txt(x[4])}</p></li>`).join('')}</ul>`;
};

/* la frise des dates. s = { L: [[année, jour, titre, texte, image, famille, à venir (1)]], ici: phrase du repère } */
O.frise = (b, s) => {
  let an = '', ici = 0; b.innerHTML = `<ol class="frise">${s.L.map(x => { let h = ''; if (x[6] && !ici) { ici = 1; h += `<li class="ici"><b>${txt(s.ici)}</b></li>`; } if (x[0] !== an) { an = x[0]; h += `<li class="an"><b>${an}</b></li>`; } return h + `<li class="${x[5]}"><span class="rnd">${pic(x[4])}</span><div><small>${x[1]}</small><h3>${txt(x[2])}</h3><p>${txt(x[3])}</p></div></li>`; }).join('')}</ol>`;
};

/* les normes changent : l'ancienne couverture, la nouvelle. s = { L: [[[réf, sujet, état], [réf, sujet, état], ce qu'on écrit]] } */
O.couvertures = (b, s) => { const c = (x, v) => `<div class="couv ${v}"><b>${txt(x[0])}</b><span>${txt(x[1])}</span><small>${txt(x[2])}</small></div>`; b.innerHTML = `<ul class="nvx">${s.L.map(x => `<li>${c(x[0], 'vieux')}<i></i>${c(x[1], '')}<p>${txt(x[2])}</p></li>`).join('')}</ul>`; };

/* l'état des normes, pour la page Mémo */
O.normes = b => { b.innerHTML = `<ul class="normes">${NORMES.map(n => `<li class="${n[1]}"><b>${n[0]}</b><span class="etat">${n[1] === 'vig' ? oui : n[1] === 'ann' ? non : reste}${n[2]}</span><p>${txt(n[3])}</p><p class="cite">${txt(n[4])}</p></li>`).join('')}</ul><p class="note">${txt('États relevés en décembre 2026. Refais la vérification le jour où tu écris ton rapport.')}</p>`; };

/* ==================== CHAPITRE 12. LA VERSION 2 ==================== */

const CHOIX = X.CHOIX, effet = p => { const f = X.version([p.id]), o = X.bilan(); return f.parAn - o.parAn; };
/* les pistes à cocher, et ce que devient le projet : coût, délai, impact */
O.pistes = b => {
  const S = new Set(CHOIX), maxE = 100, maxS = 20, sg = (v, d, u) => (v > 0 ? '+' : v < 0 ? '−' : '') + num(Math.abs(v), d) + nb + u;
  b.innerHTML = `<div class="pst"><ul>${X.PISTES.map(p => `<li><label><input type="checkbox" value="${p.id}"${S.has(p.id) ? ' checked' : ''}>${p.im.startsWith('p:') ? pic3(p.im.slice(2)) : pic(p.im)}<span><b>${txt(p.t)}</b>${p.oblige ? `<small class="ob">${txt(p.oblige)}</small>` : ''}${p.note ? `<small>${txt(p.note)}</small>` : ''}<small>${txt(Math.abs(effet(p)) < .005 ? 'Aucun effet sur le bilan' : sg(effet(p), 2, 'kg') + ' de CO2e par an')}</small></span><em><span>${sg(p.eur, p.eur % 1 ? 1 : 0, '€')}</span><span>${p.sem}${nb}sem.</span></em></label></li>`).join('')}</ul><div><dl class="deuxval"><div><dt>Impact par année de service</dt><dd id="ps-c"></dd></div><div><dt id="ps-a">Impact sur toute la vie</dt><dd id="ps-t"></dd></div></dl><div id="ps-j"></div><p class="lecon" role="status"></p></div></div>${INV}`;
  const d = () => {
    const v = X.version([...S]), B = X.bilan(), loi = S.has('veille'), gr = S.has('graisse'), ok = v.eur <= D.coutMax + 1e-9 && v.sem <= 12; $('#ps-c', b).textContent = kg(v.parAn, 2); $('#ps-t', b).textContent = kg(v.total); $('#ps-a', b).textContent = `Impact sur ${v.o.ans || 10}${nb}ans de vie`;
    $('#ps-j', b).innerHTML = jauge('Coût de fabrication', v.eur, D.coutMax, Math.max(maxE, v.eur * 1.05), x => num(x, 1) + nb + '€', -1, '90 € au plus') + jauge('Délai des essais', v.sem, 12, Math.max(maxS, v.sem * 1.05), x => x + nb + 'semaines', -1, '12 semaines au plus') + jauge('Veille du coffret', loi ? .5 : 4.5, .5, 5, x => num(x, 1) + nb + 'W', -1, '0,50 W au plus');
    const L = $('.lecon', b), bon = ok && loi && gr; L.className = 'lecon ' + (bon ? 'v' : 'r'); L.innerHTML = txt(!loi ? `${non}<b>On n’a pas le droit de le vendre.</b> La veille dépasse la limite de la loi.` : !gr ? `${non}<b>La panne du premier hiver revient.</b> Une version 2 ne perd pas une correction en route.` : v.eur > D.coutMax + 1e-9 ? `${non}<b>Trop cher de ${num(v.eur - D.coutMax, 1)} €.</b> Il faut renoncer à une piste.` : v.sem > 12 ? `${non}<b>Trop long de ${v.sem - 12} semaine${v.sem > 13 ? 's' : ''}.</b> Le produit manquerait la saison.` : `${oui}<b>Les quatre objectifs sont tenus.</b> L’impact par année de service baisse de ${num((1 - v.parAn / B.parAn) * 100)} %.`);
  }; d();
  b.onchange = ev => { ev.target.checked ? S.add(ev.target.value) : S.delete(ev.target.value); d(); };
};

/* la version 1 et la version 2, face à face */
O.avantapres = b => {
  const A = X.bilan(), Z = X.version(CHOIX), L = [['Impact par année de service', A.parAn, Z.parAn, x => kg(x, 1) + ' de CO₂e', -1], ['Veille du coffret', 4.5, .5, x => num(x, 1) + nb + 'W', -1], ['Durée de vie', 10, 15, x => x + nb + 'ans', 1], ['Changer l’écrou', 75, 15, x => x + nb + 'min', -1], ['Masse, emballage compris', A.kg, Z.kg, x => kg(x), -1], ['Coût de fabrication', D.cout, Z.eur, x => num(x, 1) + nb + '€', -1]];
  const v = (n, t) => `<section><h3>${t}</h3><svg class="pic coupe" viewBox="-28 -44 596 88" role="img" aria-label="Vérin de la ${t.toLowerCase()}">${VERIN.coupe(60, 1)}</svg><svg class="pic co" viewBox="0 0 200 152" role="img" aria-label="Coffret de la ${t.toLowerCase()}">${COFFRET(n)}</svg></section>`;
  b.innerHTML = `<div class="avap">${v(1, 'Version 1')}${v(2, 'Version 2')}</div><ul class="avl">${L.map(([n, a, z, u, s]) => { const m = Math.max(a, z), p = (z / a - 1) * 100, bon = s * p > 0; return `<li class="${bon ? '' : 'perte'}"><h3>${n}<b>${p > 0 ? '+' : '−'}${num(Math.abs(p))}${nb}%</b></h3>${barre(a / m * 62, 'var(--gri-l)', u(a))}${barre(z / m * 62, bon ? 'var(--be)' : 'var(--no)', u(z))}</li>`; }).join('')}</ul><ul class="leg-c"><li style="--m:var(--gri-l)">Version 1</li><li style="--m:var(--be)">Version 2, mieux</li><li style="--m:var(--no)">Version 2, moins bien</li></ul>${INV}`;
};

/* les risques qu'apportent les améliorations. s = { L: [[nom, image, phrase, notes avant, action, notes après]] } */
O.risques = (b, s) => { b.innerHTML = `<ul class="risq">${s.L.map(x => `<li>${x[1] === 'coffret' ? `<svg class="pic" viewBox="18 22 72 48" aria-hidden="true">${COFFRET(2).match(/<g data-pc="transfo">[\s\S]*?<\/g>/)[0]}</svg>` : x[1].startsWith('p:') ? pic3(x[1].slice(2)) : pic(x[1])}<div><h3>${txt(x[0])}</h3><p>${txt(x[2])}</p></div>${notes(x[3])}<p class="act"><b>Action.</b> ${txt(x[4])}<em>Après : ${x[5].join(' × ')} = ${X.crit(x[5])}</em></p></li>`).join('')}</ul>${INV}`; };

/* la réponse au jury, morceau par morceau. s = { q: question, L: [[rôle, phrase, pourquoi]] } */
O.oral = (b, s) => { b.innerHTML = `<div class="juryv">${pic('jury')}<q>${txt(s.q)}</q></div><ol class="rep5">${s.L.map(x => `<li><b>${txt(x[0])}</b><div>${txt(x[1])}<small>${txt(x[2])}</small></div></li>`).join('')}</ol>`; };

/* les pages du dossier. s = { L: [[titre, contenu, chapitre]] } */
O.pages = (b, s) => { b.innerHTML = `<ol class="pgs">${s.L.map((x, i) => `<li><a href="#${x[2]}">${vignette(x[2])}<b><i>${i + 1}</i>${txt(x[0])}</b><span>${txt(x[1])}</span></a></li>`).join('')}</ol>`; };
}
