/* couts.js — « Coûts » : le prix d'une pièce = matière + temps de machine + outillage partagé entre toutes les pièces.
   Les valeurs de départ viennent de l'exemple de l'université de Cambridge (livres sterling). Tout est modifiable ; le croisement est calculé. */
{
const { $, $$, PID, fr, lien } = window.PF, nb = v => fr(String(v).replace(/(\d)(?=(\d{3})+$)/g, '$1 ')), eu = v => (v >= 100 ? nb(Math.round(v)) : v >= 10 ? v.toFixed(1) : v.toFixed(2)).replace('.', ',');
const CAS = {
  fonderie: { t: 'Couler en sable ou sous pression', u: '£', src: 'cam', A: ['Sable', .1, 30, 100, 100, 'sable'], B: ['Sous pression', .1, 35, 500, 2000, 'sous-pression'], n: 'Exemple de l’université de Cambridge, en livres sterling : même matière, un moule à 100 £ ou à 2 000 £.' },
  plastique: { t: 'Imprimer en 3D ou injecter', u: '€', A: ['Impression 3D', 1.5, 4, 1, 0, 'fdm'], B: ['Injection', .3, 60, 90, 9000, 'injection'], n: 'Valeurs inventées pour le cours, à remplacer par celles de ton devis.' },
  tole: { t: 'Plier ou emboutir', u: '€', A: ['Pliage', .8, 50, 40, 0, 'pliage'], B: ['Emboutissage', .9, 90, 900, 25000, 'emboutissage'], n: 'Valeurs inventées pour le cours, à remplacer par celles de ton devis.' }
};
const uni = (c, n) => c[1] + c[2] / c[3] + c[4] / n;
const page = r => {
  let cas = 'fonderie', N = 1000, A, B; const charge = () => { A = [...CAS[cas].A]; B = [...CAS[cas].B]; };
  charge();
  r.innerHTML = `<div class="cadre"><h1 tabindex="-1" style="margin-top:26px">Combien coûte une pièce</h1><p class="chapo">Un moule coûte une seule fois, mais il faut le partager entre toutes les pièces. C’est pour cela que le meilleur procédé change avec la quantité.</p>
<div class="for"><b>Prix d’une pièce</b> = <span>matière</span> + <span><i>taux de la machine à l’heure</i><i>pièces à l’heure</i></span> + <span><i>prix de l’outillage</i><i>nombre de pièces</i></span></div>
<div class="seg" role="group" aria-label="Exemple">${Object.entries(CAS).map(([k, c], i) => `<button class="bt${i ? '' : ' on'}" data-c="${k}" aria-pressed="${!i}">${c.t}</button>`).join('')}</div><p class="mu" id="note"></p>
<div class="cou"><div class="pan"><svg id="cb" viewBox="0 0 640 400" role="img" aria-label="Prix d’une pièce selon la quantité, pour les deux procédés"></svg><label class="qn"><span>Quantité : <output></output></span><input type="range" min="0" max="500" value="300"></label></div><div id="res" aria-live="polite"></div></div>
<h2 style="margin-top:36px">Mets tes propres chiffres</h2><div class="cou2"></div>
<section class="duo" style="margin-top:36px"><div><h2>Ce que cette formule oublie</h2><ul class="lis b"><li>Les rebuts, et la matière perdue en copeaux ou en carottes de moulage.</li><li>Les opérations suivantes : ébavurage, perçage, peinture, contrôle.</li><li>Le délai : un moule d’injection demande 2 à 4 mois, un usinage quelques jours.</li></ul></div><div><h2>Comment faire baisser le prix</h2><ul class="lis b"><li>Moins d’opérations : une pièce qu’on ne retourne pas coûte moins cher.</li><li>Moins de cotes serrées : chaque tolérance fine ajoute une machine ou un contrôle.</li><li>Des outils standard : rayons, perçages et plis que l’atelier a déjà.</li></ul></div></section>
<p class="srcs">Sources : <a href="${window.SOURCES.cam[1]}">${window.SOURCES.cam[0]}</a> ; <a href="${window.SOURCES.hubI[1]}">${window.SOURCES.hubI[0]}</a> pour le délai du moule.</p></div>`;
  const X = [0, 5], svg = $('#cb', r), W = 640, H = 400, g = { l: 74, r: 34, t: 20, b: 50 }, px = v => g.l + (Math.log10(v) - X[0]) / (X[1] - X[0]) * (W - g.l - g.r);
  const dess = () => { const u = CAS[cas].u, lim = [A, B].map(c => c[1] + c[2] / c[3]), bas = Math.pow(10, Math.floor(Math.log10(Math.min(...lim) * .7))), haut = Math.pow(10, Math.ceil(Math.log10(Math.max(uni(A, 1), uni(B, 1))))), y0 = Math.log10(bas), y1 = Math.log10(haut), py = v => H - g.b - (Math.log10(v) - y0) / (y1 - y0) * (H - g.t - g.b);
    const co = c => { let d = ''; for (let i = 0; i <= 120; i++) { const n = Math.pow(10, X[0] + (X[1] - X[0]) * i / 120); d += (i ? 'L' : 'M') + px(n).toFixed(1) + ' ' + py(uni(c, n)).toFixed(1); } return d; };
    const k = (A[1] + A[2] / A[3]) - (B[1] + B[2] / B[3]), s = (B[4] - A[4]) / k, ok = s > 1 && s < 1e5 && isFinite(s); let q = '';
    for (let e = X[0]; e <= X[1]; e++) q += `<path d="M${px(10 ** e)} ${g.t}V${H - g.b}" class="gr"/><text x="${px(10 ** e)}" y="${H - g.b + 22}" text-anchor="middle">${nb(10 ** e)}</text>`;
    for (let e = y0; e <= y1; e++) q += `<path d="M${g.l} ${py(10 ** e)}H${W - g.r}" class="gr"/><text x="${g.l - 8}" y="${py(10 ** e) + 5}" text-anchor="end">${e >= 3 ? nb(10 ** e) : String(+(10 ** e).toFixed(3)).replace('.', ',')} ${u}</text>`;
    const cu = [A, B].map((c, i) => `<path d="${co(c)}" class="c${i}"/>`).join(''), ya = py(uni(A, N)), yb = py(uni(B, N)), nomY = i => { const c = i ? B : A, n0 = i ? 2 : 1.3; return [px(n0), py(uni(c, n0))]; };
    const no = [0, 1].map(i => { const fin = py(uni(i ? B : A, 1e5)), aut = py(uni(i ? A : B, 1e5)), dy = fin <= aut ? -10 : 20; return `<text x="${W - g.r - 4}" y="${fin + dy}" text-anchor="end" class="nm">${(i ? B : A)[0]}</text>`; }).join('');
    svg.innerHTML = q + `<text x="${W - g.r}" y="${H - 6}" text-anchor="end">nombre de pièces</text>` + cu + (ok ? `<path d="M${px(s)} ${py(uni(A, s))}V${H - g.b}" class="se"/><circle cx="${px(s)}" cy="${py(uni(A, s))}" r="6" class="sp"/>` : '') + `<path d="M${px(N)} ${g.t}V${H - g.b}" class="cur"/><circle cx="${px(N)}" cy="${ya}" r="6" class="p0"/><circle cx="${px(N)}" cy="${yb}" r="6" class="p1"/>` + no;
    $('.qn output', r).textContent = nb(N) + ' pièces'.replace(' ', '\u00a0'); const [m, w] = uni(A, N) <= uni(B, N) ? [A, B] : [B, A], mx = Math.max(uni(A, N), uni(B, N));
    $('#res', r).innerHTML = [A, B].map((c, i) => { const v = [c[1], c[2] / c[3], c[4] / N], t = uni(c, N); return `<div class="pan br"><p><i class="cl${i}"></i><b>${c[0]}</b> : <strong>${eu(t)} ${u}</strong> la pièce</p><div class="ba" style="width:${Math.max(4, t / mx * 100)}%">${v.map((z, j) => z / t > .004 ? `<i class="z${j}" style="flex:${z}"></i>` : '').join('')}</div><small>matière ${eu(v[0])}, machine ${eu(v[1])}, outillage ${eu(v[2])}</small></div>`; }).join('') + `<p class="leg"><i class="z0"></i>matière <i class="z1"></i>machine <i class="z2"></i>outillage</p><p><b>À ${nb(N)}\u00a0pièces, ${m[0].toLowerCase()} coûte moins cher.</b> ${ok ? `Les deux courbes se croisent vers ${nb(+s.toPrecision(2))}\u00a0pièces.` : 'Les deux courbes ne se croisent pas : le même procédé gagne toujours.'}</p>${ok ? `<p class="mu">Le calcul : (${nb(B[4])} − ${nb(A[4])}) ÷ (${eu(A[1] + A[2] / A[3])} − ${eu(B[1] + B[2] / B[3])}) = ${nb(Math.round(s))}</p>` : ''}`;
    $('#note', r).innerHTML = fr(CAS[cas].n) + ` Voir ${lien(CAS[cas].A[5])} et ${lien(CAS[cas].B[5])}.`; };
  const champs = () => { const u = CAS[cas].u; $('.cou2', r).innerHTML = [A, B].map((c, i) => `<fieldset class="pan"><legend><i class="cl${i}"></i>${c[0]}</legend>${[[1, 'Matière par pièce', u, .1], [2, 'Machine et opérateur, à l’heure', u, 1], [3, 'Pièces à l’heure', '', 1], [4, 'Outillage', u, 10]].map(([j, t, v, st]) => `<label>${t}${v ? ` (${v})` : ''}<input type="number" min="0" step="any" inputmode="decimal" data-i="${i}" data-j="${j}" value="${c[j]}"></label>`).join('')}</fieldset>`).join(''); };
  champs(); dess();
  $('.qn input', r).oninput = e => { const v = 10 ** (e.target.value / 100); N = v < 10 ? Math.round(v) : +v.toPrecision(2); dess(); };
  $('.cou2', r).addEventListener('input', e => { const v = parseFloat(e.target.value); if (!(v >= 0) || (e.target.dataset.j === '3' && v <= 0)) return; (e.target.dataset.i === '1' ? B : A)[+e.target.dataset.j] = v; dess(); });
  $$('[data-c]', r).forEach(q => q.onclick = () => { $$('[data-c]', r).forEach(z => { z.classList.toggle('on', z === q); z.setAttribute('aria-pressed', z === q); }); cas = q.dataset.c; charge(); champs(); dess(); });
};
window.PAGES.couts = { n: 'Coûts', f: page };
}
