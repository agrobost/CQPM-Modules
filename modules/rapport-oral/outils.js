/* outils.js — outils réutilisables du cours. Les premiers viennent du module « Du besoin à la solution » (copie indépendante) ; les gestes et le message à copier sont propres à ce module.
   Un outil est une fonction OUTILS.nom(boite, s) : elle remplit la boîte avec l'état s écrit dans les fichiers cours-*.js. Elle peut renvoyer une fonction d'arrêt.
   Règle du module : un outil MONTRE et EXPLIQUE. Il ne pose pas de question au lecteur, ne note rien, et tout se lit sans cliquer ou presque. */
{
const el = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const nb = '\u00a0', fin = '\u202f';
/* coupures interdites : ponctuation haute, guillemets, unités, normes, « peut-on ». Seul le texte est touché, jamais une balise : un dessin garde ses nombres */
const txt = h => String(h).split(/(<[^>]*>)/).map((x, i) => (i % 2 ? x : corr(x))).join(''), corr = h => h.replace(/ ([:;?!»%€])/g, nb + '$1').replace(/« /g, '«' + nb).replace(/([a-zé])-(t-)?(il|elle|on|ce|tu|je|moi|toi|le|la|les|y)(?![a-zé-])/g, (m, a, t, c) => a + '-\u2060' + (t ? 't-\u2060' : '') + c).replace(/(\d) (?=\d{3}(?!\d))/g, '$1' + fin).replace(/Tr (\d+) × (\d)/g, `Tr${nb}$1${nb}×${nb}$2`).replace(/\b(NF|FD|XP|EN|IEC|ISO) (?=[A-Z0-9])/g, '$1' + nb).replace(/(\d) (mm|µm|cm|cm³|g|kg|N|Pa|N·m|MPa|min|s|ans|mois|semaines|jours|heures|minutes|secondes|pièces|pages|points|h|m|W|V|km|tr|mots|°C)(?![a-zéè’])/g, '$1' + nb + '$2');
const num = (x, d = 0) => { const [a, b] = Math.abs(x).toFixed(d).split('.'); return (x < 0 && +x.toFixed(d) !== 0 ? '−' : '') + a.replace(/\B(?=(\d{3})+$)/g, fin) + (b ? ',' + b : ''); };
const ic = (c, n, d) => `<svg class="ic ${c}" viewBox="0 0 18 18" role="img" aria-label="${n}"><path d="${d}"/></svg>`, oui = ic('ok', 'Oui', 'M3.5 9.5 7.5 13.5 14.5 5'), non = ic('no', 'Non', 'M4.5 4.5l9 9M13.5 4.5l-9 9'), reste = ic('mi', 'En partie', 'M3.5 9H14.5');
const img = n => (n ? `<span class="img">${pic(n)}</span>` : '');
/* réglages : un curseur, des boutons dont un seul est enfoncé, et le clavier qui revient au même endroit quand la boîte est redessinée */
const curseur = (id, nom, min, max, pas, v, sort) => `<div class="reg"><label for="${id}">${nom}</label><output for="${id}" id="${id}-o">${sort(v)}</output><input type="range" id="${id}" min="${min}" max="${max}" step="${pas}" value="${v}"></div>`;
const bascule = (L, on, nom) => `<div class="seg" role="group" aria-label="${nom}">${L.map(([k, t]) => `<button data-s="${k}" aria-pressed="${k === on}">${txt(t)}</button>`).join('')}</div>`;
const presse = (r, a, v) => $$(`[${a}]`, r).forEach(x => x.setAttribute('aria-pressed', x.getAttribute(a) === String(v))), foyer = (b, s) => { const t = $(s, b); if (t) t.focus({ preventScroll: true }); };
const calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches, n1 = x => Math.round(x * 10) / 10, INV = '<p class="tag">Chiffres inventés pour le cours</p>';
/* dans un dessin SVG : une flèche pleine de (x, y) sur (dx, dy), et un mot */
const fle = (x, y, dx, dy, m, w = 3) => { const L = Math.hypot(dx, dy); if (L < 3) return ''; const u = dx / L, v = dy / L, h = Math.min(w * 3.2, L * .6), X2 = x + dx, Y2 = y + dy; return `<path d="M${n1(x)} ${n1(y)}L${n1(X2 - u * h * .8)} ${n1(Y2 - v * h * .8)}" fill="none" stroke="${m}" stroke-width="${w}"/><path d="M${n1(X2)} ${n1(Y2)}L${n1(X2 - u * h - v * h * .55)} ${n1(Y2 - v * h + u * h * .55)}L${n1(X2 - u * h + v * h * .55)} ${n1(Y2 - v * h - u * h * .55)}Z" fill="${m}"/>`; };
const mot = (x, y, s, o = {}) => `<text x="${n1(x)}" y="${n1(y)}" text-anchor="${o.a || 'middle'}" font-size="${o.f || 15}" font-weight="${o.g || 600}" class="mo ${o.c || ''}">${s}</text>`;

/* les quatre gestes du stage, et « préparer » : nom, tracé de l'icône (24 × 24). Une couleur ne vient jamais sans son icône et son nom */
const GESTES = {
  n: ['Noter', 'M4.500 19.500l1-4.200L16.300 4.500l3.200 3.200L8.700 18.500zM14 6.800l3.200 3.200M12.500 20h7'],
  p: ['Photographier', 'M3.500 8h4l1.700-2.600h5.600L16.500 8h4v11h-17zM12 16.700a3.400 3.400 0 1 0 0-6.800 3.400 3.400 0 0 0 0 6.800z'],
  d: ['Demander', 'M3.500 4.500h17v11.500H11.500L7 20v-4H3.500zM9.900 8.600a2.200 2.200 0 1 1 3 2.050q-.9.4-.9 1.250M12 13.700v.1'],
  v: ['Faire valider', 'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM8.200 12.300l2.700 2.700 5-6'],
  a: ['Préparer', 'M3.500 8.500h17V20h-17zM9 8.500V5h6v3.500M3.500 13.500h17M12 12.200v2.600']
};
const gic = g => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${GESTES[g][1]}"/></svg>`, geste = (g, n = GESTES[g][0]) => `<span class="geste g-${g}">${gic(g)}${n}</span>`;
/* copier un texte ; renvoie vrai si le navigateur a accepté */
const copie = async t => { try { await navigator.clipboard.writeText(t); return true; } catch (e) { const a = el('<textarea style="position:fixed;opacity:0" aria-hidden="true"></textarea>'); a.value = t; document.body.append(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (x) {} a.remove(); return ok; } };
window.K = { el, $, $$, txt, num, ic, oui, non, reste, img, curseur, bascule, presse, foyer, INV, calme, n1, fle, mot, GESTES, gic, geste, copie };
const O = window.OUTILS = {};

/* comparer : deux ou trois colonnes côte à côte. s = { L: [[titre, [[exemple, pourquoi, image]]]], pied: conclusion } */
O.comparer = (b, s) => { b.innerHTML = `<div class="comp" style="--n:${s.L.length}">${s.L.map(c => `<section><h3>${txt(c[0])}</h3><ul>${c[1].map(x => `<li>${img(x[2])}<div><b>${txt(x[0])}</b><span>${txt(x[1])}</span></div></li>`).join('')}</ul></section>`).join('')}</div>${s.pied ? `<p class="pied">${txt(s.pied)}</p>` : ''}`; };

/* blocs : de petits textes titrés, avec une image. s = { L: [[titre, texte, image]], fil: vrai pour les numéroter } */
O.blocs = (b, s) => { b.innerHTML = `<ol class="blocs${s.fil ? ' fil-n' : ''}">${s.L.map(c => `<li>${img(c[2])}<div><h3>${txt(c[0])}</h3><p>${txt(c[1])}</p></div></li>`).join('')}</ol>`; };

/* reecrire : une phrase maladroite, son défaut, la phrase corrigée. s = { L: [[avant, défaut, après]] } */
O.reecrire = (b, s) => { b.innerHTML = `<ul class="cor">${s.L.map(x => `<li><div class="mv">${non}<b>${txt(x[0])}</b><span>${txt(x[1])}</span></div><div class="bn">${oui}${txt(x[2])}</div></li>`).join('')}</ul>`; };

/* tableau : s = { tete: [], lignes: [[]], note } ; sur téléphone, chaque ligne devient une petite fiche */
O.tableau = (b, s) => { b.innerHTML = `<table class="fiche"><thead><tr>${s.tete.map(t => `<th scope="col">${txt(t)}</th>`).join('')}</tr></thead><tbody>${s.lignes.map(l => `<tr>${l.map((c, i) => `<td data-l="${s.tete[i]}"><div>${txt(c)}</div></td>`).join('')}</tr>`).join('')}</tbody></table>${s.note ? `<p class="note">${txt(s.note)}</p>` : ''}`; };

/* message : un courriel prêt à copier. s = { a: destinataire, objet, corps: HTML, bas: une phrase }. Ce qui est à remplacer est dans <mark> */
O.message = (b, s) => {
  b.innerHTML = `<article class="msg"><dl><div><dt>À</dt><dd>${txt(s.a)}</dd></div><div><dt>Objet</dt><dd>${txt(s.objet)}</dd></div></dl><div class="corps">${txt(s.corps)}</div><div class="bas"><button class="btn">Copier le message</button><small role="status">${txt(s.bas || '')}</small></div></article>`;
  $('button', b).onclick = async () => { const c = $('.corps', b), t = [...c.children].map(x => (/^[OU]L$/.test(x.tagName) ? [...x.children].map((l, i) => (x.tagName === 'OL' ? `${i + 1}. ` : '- ') + l.textContent).join('\n') : x.textContent)).join('\n\n'); $('small', b).textContent = await copie(`Objet : ${s.objet}\n\n${t}`.replace(/[\u00a0\u202f]/g, ' ').replace(/\u2060/g, '')) ? 'Copié. Colle-le dans ta messagerie, puis remplace les mots surlignés.' : 'La copie est bloquée ici : sélectionne le texte à la main.'; };
};
}
