/* cotation.js : les petits outils communs aux nouveaux chapitres (boutons à choix, curseurs, animations visibles seulement). */
{
const C = window.COTE = {};
C.$ = id => document.getElementById(id);
C.RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
C.met = (id, h) => { const e = C.$(id); if (e) e.innerHTML = h; return e; };
/* un groupe de boutons : un seul enfoncé, f reçoit sa valeur data-k */
C.choix = (id, f, dep) => {
 const g = C.$(id), bs = [...g.querySelectorAll('button')];
 const va = k => { bs.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === k))); f(k); };
 bs.forEach(b => b.addEventListener('click', () => va(b.dataset.k)));
 va(dep ?? bs[0].dataset.k); return va;
};
/* anime f(secondes) tant que l'élément est à l'écran */
C.anime = (el, f, fixe = 0) => {
 f(fixe); if (C.RM) return;
 let t0 = 0, vu = false, id = 0;
 const pas = t => { if (!vu) return; t0 = t0 || t; f((t - t0) / 1000); id = requestAnimationFrame(pas); };
 new IntersectionObserver(q => { const v = q[0].isIntersecting; if (v && !vu) { vu = true; t0 = 0; id = requestAnimationFrame(pas); } else if (!v) { vu = false; cancelAnimationFrame(id); } }).observe(el);
};
C.um = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(Math.round(v)); /* des micromètres, avec leur signe */
C.umd = v => (v > 0 ? '+' : v < 0 ? '−' : '') + String(Math.abs(v)).replace('.', ','); /* pareil, sans arrondi */
C.mm = (v, d = 3) => TRAIT.fr(v / 1000, d);
}
