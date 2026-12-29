/* planning.js — « Mon planning » : l'élève entre ses tâches, la page calcule le réseau, les marges, le chemin critique et le Gantt.
   Tout reste dans son navigateur (clé planifier-projet-planning). Le dessin du réseau se range tout seul, quel que soit le nombre de tâches. */
{
const CLE = 'planifier-projet-planning', { $, $$, txt, jo, tc, lgd } = K, C = CALCUL, { n, larg, lien, toile, trait } = DES;
const LET = [...'ABCDEFGHKLMNPQRSTUVWXYZ'], CODES = [...LET, ...LET.map(x => x + '2')];
const exemple = () => ({ nom: 'Support de perceuse', debut: '2027-01-11', T: [['A', 'Relever le besoin', 3, '', 'Moi'], ['B', 'Écrire le cahier des charges', 4, 'A', 'Moi'], ['C', 'Choisir la solution', 5, 'B', 'Moi'], ['D', 'Demander les devis', 6, 'B', 'Acheteur'], ['E', 'Modéliser les pièces', 8, 'C', 'Moi'], ['F', 'Calculer la résistance', 3, 'C', 'Moi'], ['G', 'Faire les plans', 5, 'E, F', 'Moi'], ['H', 'Faire fabriquer', 10, 'D, G', 'Atelier'], ['K', 'Monter et essayer', 4, 'H', 'Moi']].map(([c, nm, d, p, r]) => ({ c, n: nm, d, p, r })) });
const vide = () => ({ nom: '', debut: new Date().toISOString().slice(0, 10), T: [{ c: 'A', n: '', d: 1, p: '', r: '' }] });
const at = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const court = (t, l, f, g) => { if (larg(t, f, g) <= l) return t; while (t.length > 1 && larg(t + '…', f, g) > l) t = t.slice(0, -1); return t.trimEnd() + '…'; };
const ante = s => [...new Set((String(s).toUpperCase().match(/[A-Z]2?/g) || []))];

/* ---------- le réseau rangé tout seul ---------- */
/* chaque rang est une ligne ; un lien qui saute un rang passe par une place vide, pour ne jamais traverser une case */
const range = (w, T, X) => {
  const N = C.rangs(T), M = Math.max(...Object.values(N)), P = Object.fromEntries(T.map(t => [t.c, t])), R = Array.from({ length: M }, () => []), L = [];
  T.forEach(t => R[N[t.c] - 1].push({ id: t.c, v: [], s: [] })); const I = {}; R.forEach(r => r.forEach(x => { I[x.id] = x; }));
  T.forEach(t => t.p.forEach(a => { let q = I[a]; const ch = [q]; for (let k = N[a] + 1; k < N[t.c]; k++) { const f = { id: a + t.c + k, f: 1, v: [], s: [] }; R[k - 1].push(f); q.s.push(f); f.v.push(q); ch.push(f); q = f; } q.s.push(I[t.c]); I[t.c].v.push(q); ch.push(I[t.c]); L.push([a, t.c, ch]); }));
  const num = r => r.forEach((x, i) => { x.i = i; }), bar = (r, k) => { const m = x => (x[k].length ? x[k].reduce((s, y) => s + y.i, 0) / x[k].length : x.i); r.forEach(x => { x.b = m(x); }); r.sort((a, b) => a.b - b.b || a.i - b.i); num(r); };
  R.forEach(num); for (let t = 0; t < 8; t++) { for (let k = 1; k < M; k++) bar(R[k], 'v'); for (let k = M - 2; k >= 0; k--) bar(R[k], 's'); }
  /* couché (les rangs en colonnes) si la largeur suffit, sinon debout (les rangs en lignes) */
  const hz = M * 132 - 34 <= w, mx = Math.max(...R.map(r => r.filter(x => !x.f).length)), mf = Math.max(...R.map(r => r.filter(x => x.f).length)), gap = hz ? 20 : 14, bh = 90;
  const bw = hz ? Math.min(128, (w - 6 - (M - 1) * 34) / M) : Math.max(84, Math.min(150, (w - mf * 16 - (mx + mf - 1) * gap) / mx)), cb = hz ? bh : bw, lg = x => (x.f ? 14 : cb), tot = r => r.reduce((s, x) => s + lg(x) + gap, -gap), W = Math.max(hz ? 0 : w - 4, ...R.map(tot)), ec = (a, b) => (lg(a) + lg(b)) / 2 + gap;
  R.forEach(r => { let s = (W - tot(r)) / 2; r.forEach(x => { x.x = s + lg(x) / 2; s += lg(x) + gap; }); });
  for (let t = 0; t < 16; t++) R.forEach(r => {
    r.forEach(x => { const V = [...x.v, ...x.s]; if (V.length) x.x = V.reduce((s, y) => s + y.x, 0) / V.length; });
    /* on écarte les voisins trop proches, autant à gauche qu'à droite */
    const a = r.map(x => x.x), z = [...a]; for (let i = 1; i < r.length; i++) a[i] = Math.max(a[i], a[i - 1] + ec(r[i - 1], r[i])); for (let i = r.length - 2; i >= 0; i--) z[i] = Math.min(z[i], z[i + 1] - ec(r[i], r[i + 1])); r.forEach((x, i) => { x.x = (a[i] + z[i]) / 2; });
    r[0].x = Math.max(r[0].x, lg(r[0]) / 2); for (let i = 1; i < r.length; i++) r[i].x = Math.max(r[i].x, r[i - 1].x + ec(r[i - 1], r[i]));
    const d = r[r.length - 1]; d.x = Math.min(d.x, W - lg(d) / 2); for (let i = r.length - 2; i >= 0; i--) r[i].x = Math.min(r[i].x, r[i + 1].x - ec(r[i], r[i + 1]));
  });
  const A = Math.min(...R.flat().map(x => x.x - lg(x) / 2)), Z = Math.max(...R.flat().map(x => x.x + lg(x) / 2)), dec = (hz ? 4 : Math.max(2, (w - (Z - A)) / 2)) - A; R.flat().forEach(x => { x.x += dec; });
  const pr = hz ? bw : bh, gy = hz ? (M > 1 ? Math.min(70, (w - 6 - M * bw) / (M - 1)) : 0) : 40, y = k => (hz ? 3 : 6) + k * (pr + gy), k = [], sur = [], pt = (c, p) => (hz ? `${n(p)} ${n(c)}` : `${n(c)} ${n(p)}`), t2 = hz ? .5 : .45;
  L.forEach(([a, z, ch]) => {
    const cr = X.R[a].crit && X.R[z].crit && Math.abs(X.R[a].ef - X.R[z].es) < 1e-9, r0 = N[a] - 1; let d = `M${pt(ch[0].x, y(r0) + pr)}`;
    for (let i = 1; i < ch.length; i++) { const x0 = ch[i - 1].x, x1 = ch[i].x, y0 = y(r0 + i - 1) + pr, fin = i === ch.length - 1, y1 = y(r0 + i) - (fin ? 8 : 0), q = (y1 - y0) * t2; d += `C${pt(x0, y0 + q)} ${pt(x1, y1 - q)} ${pt(x1, y1)}`; if (!fin) d += `L${pt(x1, y1 + pr)}`; }
    const x = ch[ch.length - 1].x, yz = y(N[z] - 1); (cr ? sur : k).push(trait(d, 'lg' + (cr ? ' cr' : '')) + trait(`M${pt(x, yz)}L${pt(x - 5, yz - 9.5)}L${pt(x + 5, yz - 9.5)}Z`, 'pt' + (cr ? ' cr' : '')));
  });
  return { W: hz ? w : Z - A + 4, h: hz ? Z - A + 10 : y(M - 1) + bh + 6, k: k.join('') + sur.join('') + T.map(t => { const c = I[t.c].x, p = y(N[t.c] - 1); return DIA.cas(hz ? p : c - bw / 2, hz ? c - bh / 2 : p, bw, bh, { ...t, k: court(t.n || 'sans nom', bw - 8, 12.5) }, X.R[t.c], { crit: 1 }, 1); }).join('') };
};

/* ---------- la page ---------- */
window.planning = (main, bandeau) => {
  let D = null; try { D = JSON.parse(localStorage.getItem(CLE)); } catch (e) {} const neuf = !D || !Array.isArray(D.T) || !D.T.length; if (neuf) D = exemple();
  const garde = () => { try { localStorage.setItem(CLE, JSON.stringify(D)); } catch (e) {} };
  main.className = 'planning';
  main.innerHTML = `${bandeau('mon-planning', 'Mon planning', 'Entre les tâches de ton projet, leur durée et ce qu’elles attendent. La page calcule le réseau, les marges, le chemin critique et le Gantt. Tout reste dans ce navigateur, sur cet appareil.')}<div class="cadre">
  <section class="nonimp"><h2>Mes tâches</h2><p class="note">${txt(neuf ? 'Un petit exemple est déjà rempli, pour voir le résultat. Remplace-le par ton projet.' : 'Ton planning de la dernière fois est revenu.')}</p>
  <div class="tet"><label>Projet<input id="p-nom" value="${at(D.nom)}" autocomplete="off"></label><label>Premier jour<input id="p-deb" type="date" value="${at(D.debut)}"></label></div>
  <div class="tls" id="p-t"></div><p id="p-err" class="lu cr" role="status" hidden></p>
  <div class="btns"><button type="button" class="btn plein" data-a="plus">Ajouter une tâche</button><button type="button" class="btn" data-a="vide">Tout effacer</button><button type="button" class="btn" data-a="ex">Remettre l’exemple</button></div></section>
  <section id="p-res"><h2 id="p-titre"></h2><dl class="vals n4"></dl><p class="chem"></p>
  <h3 class="tg">Le Gantt</h3><div class="p-g"></div>${lgd([['t', 'Tâche'], ['c', 'Tâche critique'], ['m', 'Marge totale'], ['fe', 'Jour férié']])}
  <h3 class="tg">Le réseau PERT</h3><div class="p-r"></div><p class="note">${txt('Dans une case : en haut, début au plus tôt, durée, fin au plus tôt. En bas, début au plus tard, marge totale, fin au plus tard.')}</p>
  <h3 class="tg">Les dates</h3><div class="p-d"></div></section>
  <div class="btns nonimp"><button type="button" class="btn plein" data-a="imp">Imprimer ou PDF</button><button type="button" class="btn" data-a="cop">Copier le tableau</button></div><p id="p-dit" role="status"></p></div>`;
  const lig = $('#p-t', main), err = $('#p-err', main), dit = $('#p-dit', main); let T = null, X = null, cal = null, sur = 0;
  const lignes = () => { lig.innerHTML = `<div class="tl tl0" aria-hidden="true"><span></span><span>Tâche</span><span>Durée (jours)</span><span>Attend</span><span>Responsable</span><span></span></div>` + D.T.map((t, i) => `<div class="tl" role="group" aria-label="Tâche ${t.c}">${tc(t.c)}<input data-i="${i}" data-k="n" value="${at(t.n)}" aria-label="Nom de la tâche ${t.c}" placeholder="Modéliser le corps" autocomplete="off"><label><span>Durée</span><input data-i="${i}" data-k="d" value="${at(t.d)}" type="number" min="1" max="400" step="1" inputmode="numeric" aria-label="Durée de ${t.c}, en jours ouvrés"></label><label><span>Attend</span><input data-i="${i}" data-k="p" value="${at(t.p)}" aria-label="Tâches attendues par ${t.c}" placeholder="${i ? D.T[i - 1].c : 'rien'}" autocomplete="off" autocapitalize="characters"></label><label><span>Qui</span><input data-i="${i}" data-k="r" value="${at(t.r)}" aria-label="Responsable de ${t.c}" autocomplete="off"></label><button type="button" data-x="${i}" aria-label="Supprimer la tâche ${t.c}">${K.non}</button></div>`).join(''); };
  /* lit et vérifie ; renvoie un message si quelque chose ne va pas */
  const lit = () => {
    const S = new Set(D.T.map(t => t.c)), Z = D.T.map(t => ({ c: t.c, n: t.n, k: t.n, r: t.r, d: Math.max(1, Math.min(400, Math.round(+t.d) || 1)), p: ante(t.p) }));
    for (const t of Z) { const x = t.p.find(a => !S.has(a)); if (x) return `${t.c} attend ${x}, mais cette tâche n’existe pas.`; if (t.p.includes(t.c)) return `${t.c} s’attend elle-même : retire ce lien.`; }
    const o = C.ordre(Z); if (!o) return 'Il y a une boucle : des tâches s’attendent l’une l’autre, et aucune ne peut commencer. Cherche un lien à l’envers.';
    T = Z; X = C.reseau(o.map(t => t)); return '';
  };
  if (lit()) { D = exemple(); lit(); } cal = C.calendrier(D.debut || '2027-01-04');
  const dg = toile($('.p-g', main), 'Le diagramme de Gantt de ton projet', w => { const gl = Math.min(300, Math.max(150, ...T.map(t => larg(t.n, 15.5) + 46))); return DIA.gantt(w, { r: X, t: [...T].sort((a, b) => X.R[a.c].es - X.R[b.c].es).map(t => ({ ...t, n: court(t.n || 'sans nom', w < 700 ? w - 60 : gl - 44, w < 700 ? 13 : 15.5), k: court(t.n || 'sans nom', gl - 44, 15.5) })), cal, marge: 1, crit: 1, liens: w >= 700, fin: X.duree + 1, gl: w < 700 ? 30 : gl }); });
  const dr = toile($('.p-r', main), 'Le réseau de ton projet', w => { const q = range(w, T, X); return { h: q.h, k: q.W > w + 1 ? `<g transform="scale(${n(w / q.W * 1000) / 1000})">${q.k}</g>` : q.k }; });
  const dt = j => C.court(cal.date(j)), va = () => {
    const m = D.debut ? lit() : 'Il manque le premier jour.'; err.hidden = !m; err.textContent = m; if (m) return;
    cal = C.calendrier(D.debut); const f = cal.date(X.duree);
    $('#p-titre', main).textContent = D.nom || 'Mon projet'; $('.vals', main).innerHTML = [['Durée', jo(X.duree)], ['Premier jour', dt(1)], ['Dernier jour', dt(X.duree)], ['Tâches critiques', `${X.crit.length} sur ${T.length}`]].map(z => `<div><dt>${z[0]}</dt><dd>${txt(z[1])}</dd></div>`).join('');
    $('.chem', main).innerHTML = txt(`Fin prévue le <b>${C.dit(f)} ${f.getUTCFullYear()}</b>. Chemin critique : `) + X.crit.map(c => tc(c, 1)).join(' ');
    $('.p-d', main).innerHTML = `<table class="fiche"><thead><tr>${['Tâche', 'Début', 'Fin', 'Marge totale', 'Marge libre', 'Responsable'].map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${T.map(t => { const r = X.R[t.c]; return `<tr><td><div>${tc(t.c, r.crit)} ${at(t.n || 'sans nom')}</div></td>${[['Début', dt(r.es + 1)], ['Fin', dt(r.ef)], ['Marge totale', r.crit ? 'aucune' : jo(r.mt)], ['Marge libre', r.ml ? jo(r.ml) : 'aucune'], ['Responsable', at(t.r || '…')]].map(q => `<td data-l="${q[0]}"><div>${q[1]}</div></td>`).join('')}</tr>`; }).join('')}</tbody></table>`;
    dg.refait(); dr.refait();
  };
  lignes(); va();
  const texte = () => [['Code', 'Tâche', 'Durée', 'Attend', 'Responsable', 'Début', 'Fin', 'Marge totale', 'Marge libre', 'Critique'], ...T.map(t => { const r = X.R[t.c]; return [t.c, t.n, t.d, t.p.join(' '), t.r, C.iso(cal.date(r.es + 1)), C.iso(cal.date(r.ef)), r.mt, r.ml, r.crit ? 'oui' : 'non']; })].map(l => l.join('\t')).join('\n');
  main.oninput = e => { const t = e.target; if (t.id === 'p-nom') D.nom = t.value; else if (t.id === 'p-deb') D.debut = t.value; else if (t.dataset.k) D.T[+t.dataset.i][t.dataset.k] = t.value; else return; garde(); va(); };
  main.onclick = e => {
    const x = e.target.closest('[data-x]'), b = e.target.closest('[data-a]');
    if (x) { const i = +x.dataset.x, c = D.T[i].c; if (D.T.length === 1) { D.T[0] = { ...vide().T[0], c }; } else { D.T.splice(i, 1); D.T.forEach(t => { t.p = ante(t.p).filter(a => a !== c).join(', '); }); } garde(); lignes(); va(); const q = $$('[data-x]', lig); q[Math.min(i, q.length - 1)].focus(); return; }
    if (!b) return; const a = b.dataset.a;
    if (a === 'plus') { const c = CODES.find(q => !D.T.some(t => t.c === q)); if (!c) { dit.textContent = 'Ce planning est complet : 46 tâches.'; return; } D.T.push({ c, n: '', d: 1, p: D.T[D.T.length - 1].c, r: '' }); garde(); lignes(); va(); $(`[data-i="${D.T.length - 1}"][data-k="n"]`, lig).focus(); }
    else if (a === 'vide' || a === 'ex') { if (sur !== a) { sur = a; b.textContent = 'Confirmer'; dit.textContent = ''; setTimeout(() => { if (sur === a && b.isConnected) { sur = 0; b.textContent = a === 'vide' ? 'Tout effacer' : 'Remettre l’exemple'; } }, 5000); return; } sur = 0; b.textContent = a === 'vide' ? 'Tout effacer' : 'Remettre l’exemple'; D = a === 'vide' ? vide() : exemple(); $('#p-nom', main).value = D.nom; $('#p-deb', main).value = D.debut; garde(); lignes(); va(); }
    else if (a === 'imp') print();
    else if (a === 'cop') { const ok = () => { dit.textContent = 'Copié. Colle-le dans un tableur ou dans ton rapport.'; }, zone = () => { dit.innerHTML = '<textarea readonly rows="8" aria-label="Tableau à copier"></textarea>'; const z = $('textarea', dit); z.value = texte(); z.select(); }; if (navigator.clipboard) navigator.clipboard.writeText(texte()).then(ok, zone); else zone(); }
  };
  return () => { main.oninput = main.onclick = null; dg.stop(); dr.stop(); };
};
}
