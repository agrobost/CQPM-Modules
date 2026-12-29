/* outils-communs.js — aides partagées par tous les schémas de ce module (H) : curseur, boutons à choix, flèche, mot, barre,
   dessin qui suit la largeur, et le vérin en coupe avec ses repères numérotés. */
{
const { $, $$, txt, oui, non } = K, n1 = x => Math.round(x * 10) / 10, nb = '\u00a0';
const H = window.H = {
  n1, nb,
  calme: () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  curseur: (id, nom, min, max, pas, v, u) => `<div class="reg"><label for="${id}">${txt(nom)}</label><output id="${id}-o" for="${id}">${u(v)}</output><input type="range" id="${id}" min="${min}" max="${max}" step="${pas}" value="${v}"></div>`,
  /* un groupe de boutons dont un seul est actif. L = [[valeur, texte]] */
  seg: (c, nom, L, v) => `<div class="seg" role="group" aria-label="${nom}">${L.map(x => `<button type="button" data-${c}="${x[0]}" aria-pressed="${String(x[0]) === String(v)}">${txt(x[1])}</button>`).join('')}</div>`,
  /* f(valeur) quand on touche un élément data-c ; le foyer reste sur le bouton même si la boîte est redessinée */
  choix: (b, c, f) => b.addEventListener('click', ev => {
    const u = ev.target.closest(`[data-${c}]`); if (!u || !b.contains(u)) return;
    const v = u.getAttribute('data-' + c), bouton = u.matches('button'); f(v);
    const w = bouton && $$(`button[data-${c}]`, b).find(x => x.getAttribute('data-' + c) === v);
    if (w && w !== document.activeElement) w.focus({ preventScroll: true });
  }),
  actif: (b, c, v) => $$(`button[data-${c}]`, b).forEach(u => u.setAttribute('aria-pressed', u.getAttribute('data-' + c) === String(v))),
  /* flèche pleine de (x, y) sur (dx, dy), couleur m, épaisseur w */
  fle: (x, y, dx, dy, m, w = 3) => { const L = Math.hypot(dx, dy); if (L < 3) return ''; const u = dx / L, v = dy / L, h = Math.min(w * 3.2, L * .6), X = x + dx, Y = y + dy; return `<path d="M${n1(x)} ${n1(y)}L${n1(X - u * h * .8)} ${n1(Y - v * h * .8)}" fill="none" stroke="${m}" stroke-width="${w}"/><path d="M${n1(X)} ${n1(Y)}L${n1(X - u * h - v * h * .55)} ${n1(Y - v * h + u * h * .55)}L${n1(X - u * h + v * h * .55)} ${n1(Y - v * h - u * h * .55)}Z" fill="${m}"/>`; },
  mot: (x, y, s, o = {}) => `<text x="${n1(x)}" y="${n1(y)}" text-anchor="${o.a || 'middle'}" font-size="${o.f || 15}" font-weight="${o.g || 600}" class="mo ${o.c || ''}">${s}</text>`,
  /* un texte sur plusieurs lignes, centré en (x, y), coupé à la largeur w */
  bloc: (x, y, w, s, o = {}) => DES.texte(x, y, w, s, { f: o.f || 15, g: o.g || 600, c: o.c || 'ink', a: o.a || 'middle', d: o.d, fd: o.fd }).outerHTML,
  /* un schéma écrit en texte SVG et redessiné à chaque largeur : f(W) → [hauteur, code] */
  dessin: (b, label, f, apres) => DES.toile(b, label, W => { const [h, s] = f(W), g = DES.S('g'); g.innerHTML = s; return { h, k: [g] }; }, apres),
  /* une image de pieces.js (120 × 80) ou d'images.js (64 × 64) posée dans un schéma, à l'échelle e */
  pose: (code, x, y, e) => `<g class="pic" transform="translate(${n1(x)} ${n1(y)}) scale(${Math.round(e * 1000) / 1000})">${code}</g>`,
  /* la même barre partout : largeur en %, couleur, valeur écrite */
  barre: (pct, m, t = '') => `<span class="ba"><i style="width:${Math.max(.8, Math.min(100, pct)).toFixed(1)}%;background:${m}"></i>${t ? `<b>${t}</b>` : ''}</span>`,
  /* une jauge avec sa limite : sens +1 = au moins, -1 = au plus */
  jauge: (nom, val, lim, max, u, sens, tl) => { const bon = sens > 0 ? val >= lim : val <= lim, p = x => Math.min(100, x / max * 100); return `<div class="jg ${bon ? 'bon' : 'mal'}"><p><b>${txt(nom)}</b><span>${bon ? oui + 'Tenu' : non + 'Pas tenu'}</span></p><div class="bar"><s style="width:${p(val)}%"></s><u style="left:${p(lim)}%"><span class="${p(lim) > 55 ? 'g' : ''}">${txt(tl)}</span></u><em${p(val) < 20 ? ` style="left:calc(${Math.max(p(val), Math.abs(p(lim) - p(val)) < 30 ? p(lim) : 0)}% + 10px)"` : ''}>${u(val)}</em></div></div>`; },
  /* le vérin en coupe et ses repères numérotés, au-dessus et au-dessous. L = [{ n, pc, c, dx, cote }] : numéro, pièce, classe de couleur, décalage, côté forcé */
  reperes: (b, label, L, o = {}) => {
    let sel = null; const C = {}, ou = o.s ?? 60, X0 = -28, X1 = 500 + ou, P = VERIN.pt(ou);
    L.forEach(x => { C[x.n] = x.c || ''; });
    const poser = s => {
      $$('[data-n]', s).forEach(g => g.setAttribute('class', `rep ${C[g.dataset.n] || ''}${String(sel) === g.dataset.n ? ' sel' : ''}`));
      const pc = L.filter(x => String(x.n) === String(sel)).flatMap(x => [].concat(x.pc));
      $$('.pc', s).forEach(g => g.classList.toggle('pale', sel !== null && pc.length > 0 && !pc.includes(g.dataset.pc)));
    };
    const T = H.dessin(b, label, W => {
      const e = Math.min(W / (X1 - X0), 1.5), r = W < 520 ? 11 : 13, ec = r * 2 + 5, y0 = r * 2 + 16 + 46 * e, gx = (W - (X1 - X0) * e) / 2;
      const V = L.map(x => { const p = P[[].concat(x.pc)[0]]; return { ...x, x: gx + (p[0] + (x.dx || 0) - X0) * e, y: p[1] }; }).sort((a, c) => a.x - c.x), cote = { h: [], b: [] };
      V.forEach((v, i) => { v.k = v.cote || (i % 2 ? 'h' : 'b'); cote[v.k].push(v); });
      Object.values(cote).forEach(Q => { Q.forEach((v, i) => { v.X = Math.max(v.x, r + 1, i ? Q[i - 1].X + ec : 0); }); for (let i = Q.length - 1; i >= 0; i--) Q[i].X = Math.min(Q[i].X, i < Q.length - 1 ? Q[i + 1].X - ec : W - r - 1); });
      const yb = y0 + 46 * e + r + 12, yh = r + 1;
      return [yb + r + 2, `<g transform="translate(${n1(gx - X0 * e)} ${n1(y0)}) scale(${e.toFixed(3)})" class="pic coupe">${VERIN.coupe(ou, o.sansCable)}</g>` + V.map(v => { const q = v.k === 'h' ? -1 : 1, Y = q > 0 ? yb : yh, py = y0 + q * v.y * e; return `<g class="rep" data-n="${v.n}"><path d="M${n1(v.x)} ${n1(py)}L${n1(v.X)} ${n1(Y - q * r)}" class="tige"/><circle cx="${n1(v.x)}" cy="${n1(py)}" r="3.2" class="pt"/><circle cx="${n1(v.X)}" cy="${n1(Y)}" r="${r}" class="rond"/><text x="${n1(v.X)}" y="${n1(Y + 5)}" text-anchor="middle" font-size="${r + 2}" font-weight="700">${v.t || v.n}</text></g>`; }).join('')];
    }, poser);
    return { montre: (n, coul) => { sel = n; if (coul) Object.assign(C, coul); const s = $(':scope>svg', b); if (s) poser(s); }, stop: T.stop };
  }
};
}
