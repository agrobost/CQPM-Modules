/* base.js — les petits outils que toutes les pages partagent : typographie, réglages, horloge, couleurs, dessin SVG.
   Rien ici ne connaît le sujet du cours. */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calme = matchMedia('(prefers-reduced-motion:reduce)'), nuit = matchMedia('(prefers-color-scheme:dark)');

/* Typographie : on écrit simplement dans le cours, la page pose les espaces insécables et les apostrophes. */
const UN = 'mm³|mm²|mm/s|mm|cm|m/s|m|km/h|km|µm|°C|°|%|kg|g|t|N·m|N/mm²|N/mm|N|kN|MPa|GPa|Pa|bar|Hz|kHz|s|min|h|€|pièces|fois|nœuds|éléments|degrés|triangles|fichiers';
const fr = s => typeof s !== 'string' ? s : s.replace(/(^|>)([^<]*)/g, (_, a, t) => a + t.replace(/'/g, '’').replace(/\b(MP|QC|DM)-(?=\d)/g, '$1-\u2060').replace(/ ([;:!?»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(new RegExp(`(\\d) (?=(${UN})(?![\\wà-ÿ]))`, 'g'), '$1\u00a0').replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u202f').replace(/([Cc]ompétence|[Cc]hapitre) (?=\d)/g, '$1\u00a0').replace(/(Ø|\bIT|\bISO|\bEN|\bAP|\bM|\bR) (?=\d)/g, '$1\u00a0'));
const nb = (x, d = 0) => { const s = Math.abs(x).toFixed(d).split('.'); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f'); return (x < 0 && +Math.abs(x).toFixed(d) ? '−' : '') + s.join(','); };

/* Une seule horloge pour tout ce qui bouge. f(dt, t) est appelée tant que l'élément est à l'écran ; elle renvoie false pour se mettre en veille jusqu'à reveille(). */
const Horloge = (() => {
  const L = new Map(); let av = 0;
  const io = new IntersectionObserver(E => E.forEach(e => { const x = L.get(e.target); if (x) { x.vu = e.isIntersecting; x.dort = false; } }), { rootMargin: '80px' });
  const tour = h => { const dt = Math.min(.06, (h - av) / 1000); av = h; for (const [el, x] of L) if (!el.isConnected) { L.delete(el); io.unobserve(el); x.fin && x.fin(); } else if (x.vu && !x.dort) { x.t += dt; try { if (x.f(dt, x.t) === false) x.dort = true; } catch (e) { console.error(e); x.dort = true; } } requestAnimationFrame(tour); };
  requestAnimationFrame(h => { av = h; tour(h); });
  return { suis(el, f, fin) { L.set(el, { f, fin, t: 0, vu: false }); io.observe(el); return el; }, reveille(el) { const x = L.get(el); if (x) x.dort = false; }, vide() { L.forEach((x, el) => { io.unobserve(el); x.fin && x.fin(); }); L.clear(); } };
})();

/* Les couleurs qui ont un sens, lues dans la feuille de style ; l'échelle des contraintes, du bleu au rouge, en 9 bandes. */
const couleur = n => getComputedStyle(document.documentElement).getPropertyValue('--' + n).trim();
const sonde = document.createElement('span'); sonde.hidden = true;
const rvb = n => { if (!sonde.isConnected) document.body.append(sonde); sonde.style.color = `var(--${n})`; const m = getComputedStyle(sonde).color.match(/[\d.]+/g).map(Number); return m.slice(0, 3); };
const ECHELLE = ['#2f3fc9', '#1f7ae0', '#12a9c9', '#12b388', '#4fc13c', '#b3cf1f', '#f5c518', '#f5871f', '#dc2f22'];
const bande = k => ECHELLE[Math.max(0, Math.min(8, Math.floor(k * 9)))];

/* Réglages. Chaque fonction ajoute une commande dans r et prévient f. */
let num = 0;
const regle = (r, o, f) => {
  const id = 'rg' + ++num, d = document.createElement('div'); d.className = 'regle';
  d.innerHTML = `<label for="${id}">${fr(o.n)}</label><output for="${id}"></output><input id="${id}" type="range" min="${o.min}" max="${o.max}" step="${o.pas || 1}" value="${o.v}">`;
  const i = $('input', d), s = $('output', d), dit = () => { const v = +i.value; s.textContent = fr(o.dit ? o.dit(v) : nb(v, o.d || 0) + (o.u ? ' ' + o.u : '')); i.setAttribute('aria-valuetext', s.textContent); };
  i.oninput = () => { dit(); f(+i.value); }; dit(); r.append(d);
  return { el: d, get v() { return +i.value; }, met(v, muet) { i.value = v; dit(); muet || f(+i.value); } };
};
/* choix : une rangée de boutons, un seul enfoncé. L = [[valeur, texte], …] */
const choix = (r, titre, L, v, f, cl = '') => {
  const d = document.createElement('div'); d.className = 'choix ' + cl; d.setAttribute('role', 'group'); if (titre) d.setAttribute('aria-label', titre.replace(/<[^>]+>/g, ''));
  d.innerHTML = (titre && !cl.includes('muet') ? `<span class="ct">${fr(titre)}</span>` : '') + `<span class="cb">${L.map(([k, t]) => `<button type="button" data-k="${k}">${fr(t)}</button>`).join('')}</span>`;
  const B = $$('button', d), pose = k => B.forEach(b => b.setAttribute('aria-pressed', b.dataset.k === String(k)));
  B.forEach(b => b.onclick = () => { pose(b.dataset.k); f(b.dataset.k); }); pose(v); r.append(d);
  return { el: d, met(k, muet) { pose(k); muet || f(String(k)); }, B };
};
const bouton = (r, t, f, cl = '') => { const b = document.createElement('button'); b.type = 'button'; b.className = 'bt ' + cl; b.innerHTML = fr(t); b.onclick = () => f(b); r.append(b); return b; };
const bloc = (r, cl, h = '') => { const d = document.createElement('div'); d.className = cl; d.innerHTML = h; r.append(d); return d; };

/* La légende d'une carte de couleurs : 9 bandes et leurs bornes. */
const legende = (r, titre, u) => { const d = bloc(r, 'legende', `<b>${fr(titre)}</b><div class="lb">${ECHELLE.map(c => `<i style="background:${c}"></i>`).join('')}</div><div class="ln">${'<span></span>'.repeat(4)}</div>`); const S = $$('.ln span', d);
  return { el: d, met(a, b, dec = 0, t) { S.forEach((s, i) => s.textContent = nb(a + (b - a) * i / 3, dec) + (i === 3 ? '\u00a0' + u : '')); if (t) $('b', d).textContent = fr(t); } }; };

/* SVG à la main */
const svg = (w, h, c, o = '') => `<svg viewBox="0 0 ${w} ${h}" ${o}>${c}</svg>`;
const n1 = x => Math.round(x * 100) / 100;
/* une flèche pleine de a vers b */
const fleche = (x1, y1, x2, y2, cl = 'fl', t = 9) => { const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), s = Math.sin(a), bx = x2 - c * t, by = y2 - s * t; return `<path class="${cl}" d="M${n1(x1)} ${n1(y1)}L${n1(bx)} ${n1(by)}"/><path class="${cl} pl" d="M${n1(x2)} ${n1(y2)}L${n1(bx - s * t * .42)} ${n1(by + c * t * .42)}L${n1(bx + s * t * .42)} ${n1(by - c * t * .42)}Z"/>`; };

/* un dessin SVG à l'échelle 1 : f(largeur) rend [hauteur, contenu], et il est refait quand la largeur change. Les textes gardent leur taille au téléphone. */
const toile = (r, f, alt, cl = 'dess') => { const d = document.createElement('div'); r.append(d); let W = 0; const t = { el: d, get W() { return W; }, peint() { if (!W) return; const [h, c] = f(W); let s = d.firstChild; if (!s) { d.innerHTML = `<svg class="${cl}" ${alt ? `role="img" aria-label="${fr(alt)}"` : 'aria-hidden="true"'}></svg>`; s = d.firstChild; } s.setAttribute('viewBox', `0 0 ${W} ${h}`); s.innerHTML = c; } }; new ResizeObserver(() => { const w = Math.round(d.getBoundingClientRect().width); if (w && w !== W) { W = w; t.peint(); } }).observe(d); return t; };
const doux = k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };

window.B = { toile, doux, $, $$, fr, nb, calme, nuit, Horloge, couleur, rvb, ECHELLE, bande, regle, choix, bouton, bloc, legende, svg, n1, fleche };
window.CHAPITRES = {};   /* rempli par les fichiers c-*.js : un chapitre = { n, t, r, intro, S: [sections], retenir, liens } */
window.OUTILS = {};      /* rempli par les fichiers d'outils : nom → (élément, option) */
}
