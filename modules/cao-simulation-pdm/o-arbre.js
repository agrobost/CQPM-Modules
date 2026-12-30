/* o-arbre.js — le modèle 3D et son arbre : ce qu'on tire d'un modèle, l'historique qu'on remonte, les parents et les enfants, un modèle qui suit et un qui casse, une famille de pièces. */
{
const { $, $$, fr, nb, regle, choix, bouton, bloc, calme, doux } = B, S = window.SOL, D = PATTE.DEF, PI = Math.PI;
const chif = L => `<dl class="chif">${L.map(([t, v, c]) => `<div class="${c || ''}"><dt>${fr(t)}</dt><dd>${fr(v)}</dd></div>`).join('')}</dl>`;
window.CHIF = chif;
const vide = g => { g.traverse(x => x.geometry && x.geometry.dispose()); g.clear(); return g; };
const VUE = { az: 33, el: 28, R: 47, W: 63, c: [0, 17, 0] };

/* ---------- ce qu'il y a dans un modèle ---------- */
OUTILS.maquette = r => {
  const e = bloc(r, ''), c = bloc(r, 'cmd'), res = bloc(r, ''), dit = bloc(r, 'dit'); let mode = 'plein', z = 0, n = 12, mat = 'acier', peint = () => {};
  const T = { plein: 'Un volume fermé. Le logiciel sait où est la matière, où est le vide, et quelle face touche quelle autre.', coupe: 'Il est plein : tu peux le couper où tu veux. C\'est ainsi qu\'on vérifie un passage, une épaisseur ou un trou caché.', masse: 'Le volume donne la masse et le centre de gravité. Choisis d\'abord la bonne matière : sans elle, la masse est fausse.', peau: 'Une surface seule. L\'œil voit la même pièce, mais elle est creuse et sans épaisseur : ni masse, ni coupe, ni usinage.', stl: 'Des triangles seulement. Le cercle est devenu un polygone, et le logiciel ne sait plus que c\'était un trou de 12.' };
  const RHO = { acier: ['Acier', 7.85], alu: ['Aluminium', 2.7], pla: ['PLA plein', 1.24] };
  const maj = () => { rz.el.hidden = mode !== 'coupe'; rn.el.hidden = mode !== 'stl'; cm.el.hidden = mode !== 'masse'; dit.innerHTML = fr(T[mode]); const m = PATTE.masse();
    res.innerHTML = mode === 'masse' ? chif([['Volume', nb(m.V / 1000, 1) + ' cm³'], ['Masse', nb(m.V * RHO[mat][1] / 1000, 0) + ' g'], ['Hauteur du centre de gravité', nb(m.y, 1) + ' mm']]) : mode === 'stl' ? (() => { const s = PATTE.solide({ n }), t = (s.semelle.length + s.pied.length + s.oreille.length) / 9; return chif([['Triangles', nb(t)], ['Écart sur l\'arrondi R 17', nb(17 * (1 - Math.cos(PI / (2 * Math.round(n / 2)))), 3) + ' mm', n < 24 ? 'er' : 'fi']]); })() : ''; peint(); };
  choix(c, 'Regarde la même pièce', [['plein', 'Volume'], ['coupe', 'Coupe'], ['masse', 'Masse'], ['peau', 'Surface vide'], ['stl', 'Triangles']], mode, k => { mode = k; maj(); }, 'muet');
  const rz = regle(c, { n: 'Place de la coupe', min: -28, max: 28, v: 0, u: 'mm' }, v => { z = v; peint(); }), rn = regle(c, { n: 'Côtés par cercle', min: 6, max: 72, pas: 2, v: 12 }, v => { n = v; maj(); }), cm = choix(c, 'Matière', Object.entries(RHO).map(([k, a]) => [k, a[0]]), mat, k => { mat = k; maj(); });
  V3.vue(e, { ...VUE, vues: 1, alt: 'La patte du vantail à tourner, en volume, en coupe, en surface ou en triangles' }, v => {
    const { k, T: H } = v, g = k.groupe(); v.scene.add(g);
    peint = () => { vide(g); v.mots([]);
      if (mode === 'plein' || mode === 'masse') g.add(PATTE.objet(k));
      if (mode === 'masse') { const m = PATTE.masse(), y = m.y; g.add(k.traits([-9, y, 0, 9, y, 0, 0, y - 9, 0, 0, y + 9, 0, 0, y, -9, 0, y, 9], 'effort', 3, { dessus: 1 })); const b = new H.Mesh(new H.SphereGeometry(2.4, 20, 14), new H.MeshBasicMaterial({ color: V3.TON.effort, depthTest: false })); b.position.y = y; b.renderOrder = 10; g.add(b); v.mots([{ t: 'Centre de gravité', p: [0, y, 0], dx: 90, dy: -92, cl: 'ef' }]); }
      if (mode === 'stl') { const s = PATTE.solide({ n }), P = [...s.semelle, ...s.pied, ...s.oreille], L = []; for (let i = 0; i < P.length; i += 9) L.push(...P.slice(i, i + 6), ...P.slice(i + 3, i + 9), ...P.slice(i + 6, i + 9), ...P.slice(i, i + 3)); const G = k.geo(P, 1); g.add(new H.Mesh(G, k.mat('acier')), k.traits(L, '#141a22', 1.1)); }
      if (mode === 'coupe' || mode === 'peau') { const pl = mode === 'coupe' ? new H.Plane(new H.Vector3(0, 0, -1), z) : new H.Plane(new H.Vector3(-1, 0, -1.2).normalize(), 6), s = PATTE.solide(), m = k.mat(mode === 'peau' ? '#b8c9e6' : 'acier').clone(); m.clippingPlanes = [pl]; [s.semelle, s.pied, s.oreille].forEach(P => g.add(new H.Mesh(k.geo(P, 30), m))); const L = k.traits(s.aretes, '#141a22', 1.5, { coupe: 1 }); L.material.clippingPlanes = [pl]; g.add(L);
        if (mode === 'coupe') { const o = [], A = [], add = P => { S.tri2(P, []).forEach(t => t.forEach(p => o.push(p[0], p[1], z))); A.push(...S.ligne(P.map(([x, y]) => [x, y, z + .02]), 1)); }, zz = Math.abs(z), tr = PATTE.trous(D).filter(t => Math.abs(t[1] - z) < D.dv / 2).map(t => [t[0], Math.sqrt(D.dv ** 2 / 4 - (t[1] - z) ** 2)]).sort((a, b) => a[0] - b[0]); let x0 = -D.L / 2; [...tr, null].forEach(t => { const x1 = t ? t[0] - t[1] : D.L / 2; add([[x0, 0], [x1, 0], [x1, D.e], [x0, D.e]]); if (t) x0 = t[0] + t[1]; });
          if (zz <= D.t / 2) { const C = PATTE.contour(D, D.e), h = S.rond(6, 0, D.h, 40); S.tri2(C, [h]).forEach(t => t.forEach(p => o.push(p[0], p[1], z))); A.push(...S.ligne(C.map(([x, y]) => [x, y, z + .02])), ...S.ligne(h.map(([x, y]) => [x, y, z + .02]), 1)); } else if (zz < PATTE.w(D, D.e)) { const ys = []; for (let i = 0; i <= 14; i++) { const y = D.e + D.r * i / 14; if (PATTE.w(D, y) >= zz) ys.push(y); } if (ys.length > 1) add([...ys.map(y => [PATTE.X(D, y), y]), ...[...ys].reverse().map(y => [-PATTE.X(D, y), y])]); }
          const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'); x.fillStyle = '#ffc04a'; x.fillRect(0, 0, 32, 32); x.strokeStyle = '#8a5200'; x.lineWidth = 3; for (let i = -32; i <= 32; i += 16) { x.beginPath(); x.moveTo(i, 32); x.lineTo(i + 32, 0); x.stroke(); } const G = new H.BufferGeometry(); G.setAttribute('position', new H.BufferAttribute(new Float32Array(o), 3)); G.setAttribute('uv', new H.BufferAttribute(new Float32Array(o.flatMap((q, i) => i % 3 === 0 ? [q / 7, o[i + 1] / 7] : [])), 2)); const tx = new H.CanvasTexture(c); tx.wrapS = tx.wrapT = H.RepeatWrapping; g.add(new H.Mesh(G, new H.MeshBasicMaterial({ map: tx, side: H.DoubleSide })), k.traits(A, '#141a22', 2.4)); } }
      v.peint(); }; maj(); });
  maj();
};

/* ---------- l'arbre de construction ---------- */
const IC = { 1: 'M3 14l6 3 9-4v-3l-9 4-6-3zM9 14V4l5-2v10', 2: 'M3 5h14v12H3zM7 17v-6a3 3 0 0 1 6 0v6', 3: 'M4 3v6a7 7 0 0 0 7 7h6', 4: 'M10 3a7 7 0 1 0 .01 0M10 7a3 3 0 1 0 .01 0', 5: 'M7 3h6v10l-3 4-3-4zM7 7l6 2M7 10l6 2', 6: 'M4 4h4v4H4zM12 4h4v4h-4zM4 12h4v4H4zM12 12h4v4h-4z' };
const FEU = { 1: ['Profilé en T', 'Extrusion du profil T 60 × 60 × 7 sur 100 mm', []], 2: ['Oreille', 'Enlèvement de matière, contour de 34 mm de large', [1]], 3: ['Congés R 8', 'Sur les deux arêtes au pied de l\'oreille', [2]], 4: ['Trou de l\'axe Ø 12', 'Perçage, centré sur l\'arrondi de l\'oreille', [2]], 5: ['Trou de vis Ø 9', 'Perçage assisté : passage d\'une vis M 8', [1]], 6: ['Répétition 2 × 2', 'Recopie du trou de vis, de chaque côté des plans milieux', [5]] };
const enf = i => Object.keys(FEU).map(Number).filter(j => FEU[j][2].includes(i));
OUTILS.arbre = r => {
  const w = bloc(r, 'arbre'), ol = document.createElement('ol'), dr = bloc(w, 'ar-v'); w.prepend(ol); const e = bloc(dr, ''), dit = bloc(r, 'dit'), a = bloc(r, 'ran'); let sel = 6, mort = new Set(), pose = () => {};
  ol.innerHTML = Object.entries(FEU).map(([i, f]) => `<li><button type="button" data-i="${i}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="${IC[i]}"/></svg><span>${fr(f[0])}<small></small></span></button></li>`).join('');
  const Bt = $$('button', ol), noms = L => L.map(i => `« ${FEU[i][0]} »`).join(' et ');
  const maj = () => { Bt.forEach(b => { const i = +b.dataset.i, p = FEU[sel][2].includes(i), f = enf(sel).includes(i), x = mort.has(i); b.setAttribute('aria-pressed', i === sel && !mort.size); b.className = x ? 'mort' : i > sel && !mort.size ? 'loin' : ''; $('small', b).textContent = x ? (i === sel ? 'supprimée' : 'référence perdue') : mort.size ? '' : p ? 'parent' : f ? 'enfant' : ''; });
    dit.className = 'dit' + (mort.size ? ' ko' : ''); const E = enf(sel), P = FEU[sel][2]; dit.innerHTML = fr(mort.size ? `<b>${FEU[sel][0]}</b> supprimée. ${mort.size > 1 ? `${noms([...mort].filter(i => i !== sel))} n'ont plus rien à quoi s'accrocher : le logiciel les marque en erreur.` : 'Rien d\'autre ne casse, car aucune fonction ne s\'appuyait dessus.'}` : `<b>${FEU[sel][0]}.</b> ${FEU[sel][1]}. ${P.length ? `Elle s'appuie sur ${noms(P)}.` : 'Elle s\'appuie sur le plan de face et sur l\'origine.'} ${E.length ? `Si tu la supprimes, ${noms(E)} ${E.length > 1 ? 'tombent' : 'tombe'} avec.` : 'Rien ne dépend d\'elle.'}`); sup.innerHTML = fr(mort.size ? 'Annuler la suppression' : 'Supprimer cette fonction'); pose(); };
  Bt.forEach(b => b.onclick = () => { mort.clear(); sel = +b.dataset.i; maj(); });
  const joue = bouton(a, 'Rejouer la construction', () => { mort.clear(); sel = 1; maj(); clearInterval(joue.t); joue.t = setInterval(() => { if (sel >= 6 || !r.isConnected || mort.size) return clearInterval(joue.t); sel++; maj(); }, 1100); });
  const sup = bouton(a, 'Supprimer cette fonction', () => { clearInterval(joue.t); if (mort.size) mort.clear(); else { const v = i => { mort.add(i); enf(i).forEach(v); }; v(sel); } maj(); }, 'b2');
  V3.vue(e, { ...VUE, R: 47, W: 64, c: [0, 21, 0], alt: 'La patte à l\'étape choisie dans l\'arbre' }, v => { const { k, T: H } = v, g = k.groupe(), cache = {}; v.scene.add(g);
    pose = () => { vide(g); const act = mort.size ? [1, 2, 3, 4, 5, 6].filter(i => !mort.has(i)) : [1, 2, 3, 4, 5, 6].filter(i => i <= sel); if (act.includes(1)) { g.add(PATTE.objet(k, {}, act, !mort.size && sel === 1 ? { c: 'actif' } : {})); if (!mort.size) { const an = (x, y, z, rr, pl) => S.ligne(S.rond(rr, x, y, 40).map(([a, b]) => pl ? [a, b, z] : [a, z, b]), 1); if (sel === 2) { const C = PATTE.contour({ ...D, R: 0 }, 7), P = [[-50, 7], ...[...C].reverse(), [50, 7], [50, 60], [-50, 60]]; const m = new H.Mesh(k.geo(S.prisme(P, -3.5, 3.5), 30), k.verre('actif', .38)); g.add(m, k.traits(S.ligne(C.map(([x, y]) => [x, y, 3.6])), 'actif', 4)); } if (sel === 3) g.add(k.traits([-1, 1].flatMap(s => [-1, 1].flatMap(z => S.ligne(Array.from({ length: 13 }, (_, i) => { const y = 7 + 8 * i / 12; return [s * PATTE.X(D, y), y, z * (PATTE.w(D, y) + .1)]; })))), 'actif', 5)); if (sel === 4) g.add(k.traits([...an(0, 33, 3.7, 6, 1), ...an(0, 33, -3.7, 6, 1)], 'actif', 5)); if (sel >= 5) g.add(k.traits(PATTE.trous(D).slice(0, sel === 5 ? 1 : 4).flatMap(([x, z]) => an(x, z, 7.1, 4.5)), 'actif', 5)); } } v.peint(); }; pose(); });
  maj();
};

/* ---------- un modèle qui suit, un modèle qui casse ---------- */
OUTILS.robuste = r => {
  const g = bloc(r, 'deux'), A = bloc(g, ''), C = bloc(g, ''), cm = bloc(r, 'cmd'); let L = 100, e = 7, f1 = () => {}, f2 = () => {};
  A.innerHTML = `<h3>${fr('Modèle solide')}</h3><div></div><p></p>`; C.innerHTML = `<h3>${fr('Modèle fragile')}</h3><div></div><p></p>`;
  const maj = () => { f1(); f2(); const t = $('p', C), er = []; if (L !== 100) er.push(L < 95 ? 'les trous de droite sont dans le vide' : 'l\'oreille n\'est plus au milieu, et les trous de droite n\'ont pas suivi'); if (e > 7) er.push('les trous s\'arrêtent à 7 mm et ne traversent plus'); t.className = 'dit ' + (er.length ? 'ko' : ''); t.innerHTML = fr(er.length ? er.join(' ; ').replace(/^./, c => c.toUpperCase()) + '.' : 'Tant que rien ne change, les deux pièces sont identiques. Bouge une cote.'); const q = $('p', A); q.className = 'dit' + (er.length ? ' ok' : ''); q.innerHTML = fr(er.length ? 'Tout a suivi : une seule cote changée, rien à réparer.' : 'Oreille centrée sur le plan milieu, trous cotés depuis les bords, perçage « à travers tout ».'); };
  regle(cm, { n: 'Longueur de la semelle', min: 84, max: 150, pas: 2, v: 100, u: 'mm' }, v => { L = v; maj(); }); regle(cm, { n: 'Épaisseur de la semelle', min: 7, max: 14, v: 7, u: 'mm' }, v => { e = v; maj(); });
  const mk = (el, q, set, alt) => V3.vue(el, { ...VUE, R: 50, W: 80, c: [0, 20, 0], alt, aide: 0 }, v => { const G = v.k.groupe(); v.scene.add(G); const p = () => { vide(G); const x = q(); G.add(PATTE.objet(v.k, x)); if (x.faux) G.add(v.k.traits(x.faux.flatMap(([a, b]) => S.ligne(S.rond(5.2, a, b, 30).map(([c, d]) => [c, e + .3, d]), 1)), 'faux', 4.5, { dessus: 1 })); if (x.ox) G.add(v.k.traits([0, 0, 32, 0, 62, 0, x.ox, 0, 32, x.ox, 62, 0].slice(0, 6), 'faux', 2, { tirets: 10, dessus: 1 })); v.peint(); }; set(p); p(); });
  mk($('div', A), () => ({ L, e, xv: L / 2 - 12, h: 26 + e }), p => f1 = p, 'Modèle solide : tout suit la nouvelle longueur');
  mk($('div', C), () => { const x0 = -L / 2, ox = x0 + 50, G = [[x0 + 12, -19], [x0 + 12, 19]], Dr = [[x0 + 88, -19], [x0 + 88, 19]], bon = Dr.filter(t => t[0] + 5 < L / 2), faux = e > 7 ? [...G, ...bon] : []; if (L !== 100) Dr.forEach(t => faux.includes(t) || faux.push(t)); return { L, e, ox: Math.abs(ox) < .01 ? 0 : ox, h: 26 + e, prof: 7, trous: [...G, ...bon], faux }; }, p => f2 = p, 'Modèle fragile : les cotes partent du bord gauche');
  maj();
};

/* ---------- une famille de pièces ---------- */
const FAMILLE = [
  { ref: 'MP-014-50', L: 84, H: 50, e: 6, t: 6, r: 6, top: 50, b: 28, h: 28, d: 10, xv: 32, zv: 15.5, dv: 6.6, R: 6, vis: 'M 6' },
  { ref: 'MP-014-60', L: 100, H: 60, e: 7, t: 7, r: 7, top: 60, b: 34, h: 33, d: 12, xv: 38, zv: 19, dv: 9, R: 8, vis: 'M 8' },
  { ref: 'MP-014-80', L: 130, H: 80, e: 9, t: 9, r: 9, top: 80, b: 44, h: 44, d: 16, xv: 50, zv: 25, dv: 11, R: 10, vis: 'M 10' }];
OUTILS.famille = r => {
  const e = bloc(r, ''), d = bloc(r, 'defile'); let i = 1, pose = () => {};
  d.innerHTML = `<table class="tab fam-t"><thead><tr>${['Pièce', 'Profilé', 'Longueur', 'Largeur d\'oreille', 'Trou d\'axe', 'Vis', 'Masse'].map(t => `<th>${fr(t)}</th>`).join('')}</tr></thead><tbody>${FAMILLE.map((f, j) => `<tr data-i="${j}"><th><button type="button">${f.ref}</button></th><td>${fr(`T ${f.H} × ${f.top} × ${f.e}`)}</td><td>${f.L}</td><td>${f.b}</td><td>${f.d}</td><td>${fr(f.vis)}</td><td>${nb(PATTE.masse(f).m * 1000)}\u00a0g</td></tr>`).join('')}</tbody></table>`;
  const maj = () => { $$('tbody tr', d).forEach((t, j) => { t.className = j === i ? 'sel' : ''; $('button', t).setAttribute('aria-pressed', j === i); }); pose(); };
  $$('tbody tr', d).forEach((t, j) => t.onclick = () => { i = j; maj(); });
  V3.vue(e, { ...VUE, R: 50, W: 80, c: [0, 26, 0], alt: 'La patte dans la taille choisie dans le tableau' }, v => { const G = v.k.groupe(); v.scene.add(G); let q = { ...FAMILLE[1] }, t = 1, a = q, b = q; const des = () => { vide(G); G.add(PATTE.objet(v.k, q)); v.peint(); };
    pose = () => { a = { ...q }; b = FAMILLE[i]; t = calme.matches ? 1 : 0; v.anime(dt => { t = Math.min(1, t + dt * 1.6); const s = doux(t); q = {}; for (const c in b) q[c] = typeof b[c] === 'number' ? a[c] + (b[c] - a[c]) * s : b[c]; des(); return t < 1; }); }; des(); });
  maj();
};
}
