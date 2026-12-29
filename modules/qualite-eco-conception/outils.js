/* outils.js — outils réutilisables, repris du module « Du besoin à la solution ». Rien n'y est propre à ce module.
   Un outil est une fonction OUTILS.nom(boite, s) : elle remplit la boîte avec l'état s écrit dans cours.js. Elle peut renvoyer une fonction d'arrêt.
   Règle du module : un outil MONTRE et EXPLIQUE. Il ne pose pas de question au lecteur, ne note rien, et tout se lit sans cliquer ou presque. */
{
const el = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const nb = '\u00a0', fin = '\u202f';
/* coupures interdites : ponctuation haute, guillemets, unités, normes, « peut-on » */
const txt = h => h.replace(/CO2(?=e?\b)/g, 'CO<sub>2</sub>').replace(/ ([:;?!»%€])/g, nb + '$1').replace(/« /g, '«' + nb).replace(/([a-zé])-(t-)?(il|elle|on|ce|tu|je|moi|toi|le|la|les|y)(?![a-zé-])/g, (m, a, t, c) => a + '-\u2060' + (t ? 't-\u2060' : '') + c).replace(/(\d) (?=\d{3}(?!\d))/g, '$1' + fin).replace(/Tr (\d+) × (\d)/g, `Tr${nb}$1${nb}×${nb}$2`).replace(/\b([Vv]ersion|[Cc]hapitres?|[Ii]ndice|[Ll]igne|[Aa]nnexe) (?=[0-9A-C]\b)/g, '$1' + nb).replace(/\b(NF|FD|XP|EN|IEC|ISO|IP) (?=[A-Z0-9])/g, '$1' + nb).replace(/(\d) (mm|µm|cm³|dm³|m²|g|kg|t|N|A|V|min|ans|an|mois|jours|semaines|pièces|vérins|matins|pages|h|s|m|km|W|Wh|kWh|dB|°C|points?|millions?)(?![a-zéè²³])/g, '$1' + nb + '$2');
const num = (x, d = 0) => { const [a, b] = Math.abs(x).toFixed(d).split('.'); return (x < 0 && +x.toFixed(d) !== 0 ? '−' : '') + a.replace(/\B(?=(\d{3})+$)/g, fin) + (b ? ',' + b : ''); };
const ic = (c, n, d) => `<svg class="ic ${c}" viewBox="0 0 18 18" role="img" aria-label="${n}"><path d="${d}"/></svg>`, oui = ic('ok', 'Oui', 'M3.5 9.5 7.5 13.5 14.5 5'), non = ic('no', 'Non', 'M4.5 4.5l9 9M13.5 4.5l-9 9'), reste = ic('mi', 'À prouver', 'M9 3v7M9 14.5v.1');
const img = n => (n ? `<span class="img">${pic(n)}</span>` : '');  /* une image d'images.js dans sa case */
window.K = { el, $, $$, txt, num, oui, non, reste, img };
const O = window.OUTILS = {};

/* comparer : deux ou trois colonnes côte à côte. s = { L: [[titre, [[exemple, pourquoi, image]]]], pied: conclusion } */
O.comparer = (b, s) => { b.innerHTML = `<div class="comp" style="--n:${s.L.length}">${s.L.map(c => `<section><h3>${txt(c[0])}</h3><ul>${c[1].map(x => `<li>${img(x[2])}<div><b>${txt(x[0])}</b><span>${txt(x[1])}</span></div></li>`).join('')}</ul></section>`).join('')}</div>${s.pied ? `<p class="pied">${txt(s.pied)}</p>` : ''}`; };

/* blocs : de petits textes titrés, avec une image. s = { L: [[titre, texte, image]], fil: vrai pour les numéroter } */
O.blocs = (b, s) => { b.innerHTML = `<ol class="blocs${s.fil ? ' fil-n' : ''}">${s.L.map(c => `<li>${img(c[2])}<div><h3>${txt(c[0])}</h3><p>${txt(c[1])}</p></div></li>`).join('')}</ol>`; };

/* reecrire : une phrase maladroite, son défaut, la phrase corrigée. s = { L: [[avant, défaut, après]] } */
O.reecrire = (b, s) => { b.innerHTML = `<ul class="cor">${s.L.map(x => `<li><div class="mv">${non}<b>${txt(x[0])}</b><span>${txt(x[1])}</span></div><div class="bn">${oui}${txt(x[2])}</div></li>`).join('')}</ul>`; };

/* tableau : s = { tete: [], lignes: [[]], note } ; sur téléphone, chaque ligne devient une petite fiche */
O.tableau = (b, s) => { b.innerHTML = `<table class="fiche"><thead><tr>${s.tete.map(t => `<th scope="col">${txt(t)}</th>`).join('')}</tr></thead><tbody>${s.lignes.map(l => `<tr>${l.map((c, i) => `<td data-l="${s.tete[i]}"><div>${txt(c)}</div></td>`).join('')}</tr>`).join('')}</tbody></table>${s.note ? `<p class="note">${txt(s.note)}</p>` : ''}`; };
}
