/* choisir.js — « Choisir » : quatre questions sur la pièce, puis les procédés qui conviennent, ceux qui sont possibles avec une réserve, et les autres avec la raison.
   Les règles sont dans juge() ; elles ne lisent que les champs m, fo, qt et px des fiches. Adresse : #choisir/<matière>/<forme>/<quantité>/<précision> */
{
const { $, $$, PP, PID, FA, MO, fr, anime, carte, lien, LQ } = window.PF, K = window.K, { R, O, E, D, L, C, NT } = K;
/* ce qui donne sa forme à une pièce. Les opérations (percer, tarauder, scier) et les demi-produits (tôle, film) n'y sont pas */
const HORS = new Set(['percage', 'taraudage', 'brochage', 'taillage', 'mortaisage', 'sciage', 'laminage', 'coulee-continue', 'calandrage', 'film-souffle', 'cic', 'circuit-imprime', 'cms', 'photolithographie', 'verre-flotte', 'ultrasons', 'faisceau', 'electrochimique']);
const BASE = PP.filter(p => !['abrasion', 'assemblage', 'thermique', 'surfaces'].includes(p.f) && !HORS.has(p.id));
const juge = (p, [m, f, q, x]) => {
  if (!p.m.split(' ').includes(m)) return { k: 0, r: 'matiere' };
  if (!p.fo.split(' ').includes(f)) return { k: 0, r: 'forme' };
  const d = Math.min(...p.qt.split('').map(c => Math.abs(LQ.indexOf(c) - LQ.indexOf(q)))), trop = LQ.indexOf(q) < Math.min(...p.qt.split('').map(c => LQ.indexOf(c))), pq = +x - p.px, w = [];
  if (d > 1) return { k: 0, r: trop ? 'cher' : 'lent' };
  if (d === 1) w.push(trop ? 'l’outillage sera cher pour si peu de pièces' : 'c’est lent pour une telle quantité');
  if (pq > 0) { if (['ca', 'td'].includes(m) || pq > 2) return { k: 0, r: 'precision' }; w.push(m === 'ce' || m === 've' ? 'les surfaces précises seront à rectifier au diamant' : 'les surfaces précises seront à reprendre en usinage ou en rectification'); }
  return { k: w.length ? 1 : 2, w, s: (p.k ? 2 : 0) + (p.qt.includes(q) ? 1 : 0) - Math.max(0, pq) - p.ou * (q === 'u' ? .8 : q === 'p' ? .4 : 0) + (q === 'g' ? p.ou * .5 : 0) };
};
const RAISON = { matiere: 'Ne travaillent pas cette matière', forme: 'Ne font pas cette forme', cher: 'Outillage bien trop cher pour cette quantité', lent: 'Bien trop lents pour cette quantité', precision: 'Trop imprécis' };
/* les huit formes, en petit */
const iso = (x, y, w, d, h, f = 'p') => { const a = .5; return D(`M${x} ${y}l${w} ${w * a}v${-h}l${-w} ${-w * a}z`, f) + D(`M${x + w} ${y + w * a}l${d} ${-d * a}v${-h}l${-d} ${d * a}z`, 'pd') + D(`M${x} ${y - h}l${w} ${w * a}l${d} ${-d * a}l${-w} ${-w * a}z`, 'pl'); };
const FORME = {
  rev: ['Ronde', R(8, 22, 20, 28, 'pv') + R(28, 14, 34, 44, 'pv') + R(62, 26, 26, 20, 'pv')],
  mas: ['Massive', iso(14, 44, 36, 34, 26) + E(48, 26, 12, 6, 'pf')],
  pro: ['Longue, même section', D('M8 46V22L70 4H88L30 22V38H44L88 24V34L44 52H30Z', 'pd') + D('M8 46V22H18V38H34V46Z', 'pl') + D('M8 22L62 4H72L18 22Z', 'p') + D('M34 46V38L88 20V28Z', 'p')],
  pla: ['Plate, découpée', D('M8 44L30 16H90L68 44Z', 'p') + D('M8 44V50H68V44ZM68 44V50L90 22V16Z', 'pd') + E(36, 34, 8, 4, 'f') + E(62, 26, 8, 4, 'f')],
  tol: ['En tôle pliée', D('M12 10L40 4V40L12 48Z', 'pl') + D('M12 48L40 40L88 48L60 58Z', 'p') + E(26, 26, 4, 6, 'f') + E(56, 49, 8, 3, 'f') + D('M60 58L88 48V51L60 61L12 51V48Z', 'pd')],
  cre: ['Creuse et fermée', D('M38 4H56V14Q56 20 66 24Q74 28 74 36V52Q74 60 66 60H28Q20 60 20 52V36Q20 28 28 24Q38 20 38 14Z', 'ph') + D('M28 34H66V52H28Z', 'pf', 'stroke="none" opacity=".45"')],
  coq: ['Coque mince', D('M10 24H86L76 54Q74 58 70 58H26Q22 58 20 54Z', 'ph') + E(48, 24, 38, 9, 'pf') + `<ellipse cx="48" cy="24" rx="38" ry="9" fill="none" stroke="${C.pl}" stroke-width="3"/>`],
  int: ['Avec des canaux à l’intérieur', iso(14, 44, 36, 34, 26) + `<path d="M20 34q10 12 18 4t20 6 18-10" fill="none" stroke="${C.e}" stroke-width="4.500" stroke-linecap="round"/>`]
};
const EX = [['Un axe en acier, 50 pièces, au centième', 'ac/rev/p/4'], ['Un carter en aluminium, 20 000 pièces', 'al/mas/g/2'], ['Une équerre en tôle, 200 pièces', 'ac/tol/p/2'], ['Une cuve en plastique, 800 pièces', 'th/cre/m/1'], ['Un capot en plastique, 50 000 pièces', 'th/coq/g/2'], ['Une pale en composite, 5 pièces', 'co/coq/u/1'], ['Un prototype en plastique', 'th/mas/u/2']];
const page = (r, x) => {
  const E0 = ['ac', 'tol', 'p', '2'], S = E0.map((d, i) => x[i] || d);
  const radio = (nom, L, i) => `<fieldset><legend>${nom}</legend><div class="opt o${i}">${L.map(([v, t, extra]) => `<label><input type="radio" name="q${i}" value="${v}"${S[i] === v ? ' checked' : ''}><span>${extra || ''}${t}</span></label>`).join('')}</div></fieldset>`;
  r.innerHTML = `<div class="cadre"><h1 tabindex="-1" style="margin-top:26px">Choisir un procédé</h1><p class="chapo">Quatre questions suffisent pour passer de ${BASE.length} procédés à quelques-uns : la matière, la forme, la quantité et la précision. Ce sont ceux qui donnent sa forme à une pièce. Les ${PP.length - BASE.length} autres, comme le perçage, le soudage ou la trempe, sont dans <a href="#accueil">la liste complète</a>.</p>
<p class="exs"><b>Essaie avec</b> ${EX.map(([t, h]) => `<a href="#choisir/${h}">${fr(t)}</a>`).join('')}</p>
<div class="choix"><form>${radio('En quelle matière ?', Object.keys(MO.m).map(k => [k, MO.m[k].replace(/ \(.*/, '').replace('cuivre, laiton, bronze', 'cuivre, bronze').replace('carbure et aciers très durs', 'carbure, acier très dur')]), 0)}
${radio('Quelle forme ?', Object.entries(FORME).map(([k, [t, d]]) => [k, t, `<svg viewBox="0 0 96 64" aria-hidden="true">${d}</svg>`]), 1)}
${radio('Combien de pièces ?', LQ.split('').map(k => [k, `<b>${MO.qt[k][0]}</b><small>${fr(MO.qt[k][1])}</small>`]), 2)}
${radio('Quelle précision ?', [1, 2, 3, 4].map(k => [String(k), `<b>${MO.px[k][0]}</b><small>${fr(MO.px[k][1])}</small>`]), 3)}</form><div class="rep" aria-live="polite"></div></div></div>`;
  const rep = $('.rep', r), dit = () => {
    const J = BASE.map(p => ({ p, ...juge(p, S) })), A = J.filter(j => j.k === 2).sort((a, b) => b.s - a.s), B = J.filter(j => j.k === 1).sort((a, b) => a.w.length - b.w.length || b.s - a.s), Z = J.filter(j => !j.k);
    const N = [MO.m[S[0]].replace(/ \(.*/, ''), FORME[S[1]][0].toLowerCase(), MO.qt[S[2]][0].toLowerCase(), 'précision ' + MO.px[S[3]][0].toLowerCase()].join(', ');
    let apres = []; if (S[3] >= 3) apres.push('Finis seulement les surfaces précises : ' + ['tournage', 'fraisage', 'rectification'].map(lien).join(', ') + '.'); if (S[0] === 'ac' || S[0] === 'fo') apres.push('Protège-la de la rouille : ' + ['galvanisation', 'electrolytique', 'thermolaquage'].map(lien).join(', ') + '.'); if (S[0] === 'al') apres.push('Pour la peau, pense à l’' + lien('anodisation').replace('Anodisation', 'anodisation') + '.'); if (S[1] === 'tol' || S[1] === 'pro') apres.push('Une pièce compliquée se fait souvent en plusieurs morceaux simples, puis ' + lien('mig-mag').replace(/>.*</, '>soudés<') + ', ' + lien('rivetage').replace(/>.*</, '>rivetés<') + ' ou ' + lien('vissage').replace(/>.*</, '>vissés<') + '.');
    rep.innerHTML = `<p class="mu" style="margin-bottom:.4em">${N}</p><h2>${A.length ? `${A.length} procédé${A.length > 1 ? 's' : ''} convien${A.length > 1 ? 'nent' : 't'}` : 'Aucun procédé ne convient directement'}</h2>${A.length ? `<ul class="res">${A.map(j => `<li>${carte(j.p.id)}</li>`).join('')}</ul>` : `<p>${B.length ? 'Regarde ceux qui sont possibles avec une réserve.' : 'Cette pièce demande sûrement plusieurs morceaux, une autre matière, ou une autre forme. Change une réponse pour voir ce qui se débloque.'}</p>`}
${B.length ? `<h2>Possible, mais…</h2><ul class="res">${B.map(j => `<li>${carte(j.p.id, `<em>${j.w.join(', et ')}</em>`)}</li>`).join('')}</ul>` : ''}
${apres.length ? `<h2 style="font-size:24px">Et ensuite</h2><ul class="lis b">${apres.map(a => `<li>${a}</li>`).join('')}</ul>` : ''}
<details><summary>Pourquoi pas les ${Z.length} autres</summary>${Object.keys(RAISON).map(k => { const T = Z.filter(j => j.r === k); return T.length ? `<p><b>${RAISON[k]}</b> : ${T.map(j => lien(j.p.id)).join(', ')}.</p>` : ''; }).join('')}</details>`; anime(rep); };
  $('form', r).addEventListener('change', e => { S[+e.target.name.slice(1)] = e.target.value; history.replaceState(null, '', '#choisir/' + S.join('/')); dit(); }); dit();
};
window.PAGES.choisir = { n: 'Choisir', f: page };
}
