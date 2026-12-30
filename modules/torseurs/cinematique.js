/* cinematique.js : les chapitres du schéma cinématique (SC) : du mécanisme au schéma, symboles, groupes, graphe, tracé.
   Les dessins viennent de dessin.js et portail.js, les vues 3D de portail3d.js. Chaque fonction SC.x est lancée par page.js au premier affichage du chapitre x. */
{
const SC = window.SC = {}, $ = S.$, press = S.press, inl = S.inl, fr = K.fr, { n, p, pl, g, cir, t, num, vec, fl, tour, sym, bout, persp } = D2;
const nk = (k, m = '') => '<span class="nk k' + k + '">' + k + '</span>' + m, nb = '&nbsp;';
const vue3 = (id, fn) => { const el = $(id); if (!el) return null; try { if (!window.S3) throw new Error('THREE indisponible'); return fn(el); } catch (e) { console.error(e); if (!el.querySelector('.fail')) { const d = document.createElement('div'); d.className = 'fail'; d.textContent = 'La vue 3D n’a pas pu se charger. Le texte et les dessins restent valables.'; el.appendChild(d); } return null; } };
SC.nk = nk; SC.vue3 = vue3;
/* un bouton qui lance et arrête un mouvement */
const bouton = (b, f, on = false) => { const m = () => { b.setAttribute('aria-pressed', on); b.textContent = on ? 'Arrêter' : 'Faire bouger'; f(on); }; b.addEventListener('click', () => { on = !on; m(); }); m(); return x => { if (on !== x) { on = x; m(); } }; };
SC.bouton = bouton;

/* ======================= du mécanisme au schéma ======================= */
SC.schema = () => {
  const L = PO.groupes.map(([a, b], k) => '<li>' + nk(k) + '<span><b>' + a + '</b>' + b + '</span></li>').join('');
  const T = [
    ['Le mécanisme', '<p>Un vantail de 2' + nb + 'm, et un vérin électrique accroché au pilier. Un moteur fait tourner une vis, la vis tire une tige, et la tige ouvre le vantail.</p><p>Le dessus est coupé pour voir dedans. Il y a plus de vingt pièces&nbsp;: difficile de dire du premier coup d’œil lesquelles bougent ensemble.</p>'],
    ['Cinq groupes', '<p>Une couleur par groupe de pièces qui bougent <b>ensemble</b>. Vingt pièces deviennent cinq groupes&nbsp;:</p><ul class="lgr">' + L + '</ul><p class="pt">En blanc, le motoréducteur&nbsp;: acheté tout fait, on ne dessine que son arbre de sortie.</p>'],
    ['Le calque', '<p>On pose un calque sur le mécanisme. Chaque groupe devient un <b>trait</b>. Chaque contact entre deux groupes devient un <b>symbole</b>.</p><p>La forme des pièces a disparu. La place des axes, elle, n’a pas bougé&nbsp;: c’est elle qui commande le mouvement.</p>'],
    ['Le schéma', '<p>Vu de dessus, le calque devient un dessin plan&nbsp;: c’est le <b>schéma cinématique</b>.</p><p>Fais bouger le vantail&nbsp;: le schéma bouge exactement comme le vrai mécanisme, et la vis tourne toujours dans le même sens tant que le vantail s’ouvre.</p>']
  ];
  const sc = vue3('v-sch', S3 => window.S3.portail($('v-sch'))), b = $('sch-b'), r = $('sch-r'), o = $('sch-o');
  b.innerHTML = T.map((x, i) => '<button class="seg" data-i="' + i + '">' + (i + 1) + '. ' + x[0] + '</button>').join('');
  const go = i => { press(b, b.children[i]); $('sch-t').innerHTML = T[i][1]; sc && sc.etape(i); }, lit = a => { o.textContent = Math.round(a) + '\u00a0°'; r.setAttribute('aria-valuetext', Math.round(a) + ' degrés'); };
  b.addEventListener('click', e => { const q = e.target.closest('button'); if (q) go(+q.dataset.i); });
  const stop = bouton($('sch-p'), on => sc && sc.lecture(on)); if (K.reduce || !sc) $('sch-p').hidden = true;
  r.addEventListener('input', () => { stop(false); lit(+r.value); sc && sc.angle(+r.value); }); sc && sc.surAngle(a => { r.value = a; lit(a); });
  lit(+r.value); go(0);
  /* le même vérin, deux dessins */
  D2.toile($('sch-2'), W => {
    const k = W / 706, H = Math.max(8, 13 * k), R = Math.max(8, 12 * k), y1 = 48 * k + 4, y2 = y1 + 100 * k + Math.max(64, 74 * k), x0 = 84 * k, s = 40, X = [['A', 0], ['B', 218], ['C', 288], ['D', 437], ['E', 518]];
    return { h: y2 + H + 34, a: 'En haut, la coupe du vérin. En dessous, son schéma, avec les mêmes axes aux mêmes places : attache A, palier B, écrou C, bague D et chape E.', s: X.map(([l, x]) => '<path class="rappel" d="M' + n(x0 + x * k) + ' ' + n(y1) + 'V' + n(y2 - H - 4) + '"/>').join('') + '<g class="coupe col" transform="translate(' + n(x0) + ' ' + n(y1) + ') scale(' + n(k * 1000) / 1000 + ')">' + PO.coupe(s) + '</g>' + g(x0, y2, 0, PO.ligneCoupe(s, k, H, R, H + 14)) + X.map(([l, x]) => t(x0 + x * k, y2 + Math.max(H, R) + 19, l, { c: 'pt' })).join('') };
  });
  /* l'exemple « Vis-écrou » de schema-cinematique.com : pivot A, hélicoïdale B, glissière C */
  D2.toile($('sch-3'), W => {
    const k = Math.min(1.5, W / 330), x0 = W / 2 - 165 * k, X = x => x0 + x * k, Y = y => y * k, o = { L: 24 * k, H: 12 * k }, r = Math.max(10, 10 * k);
    return { h: Y(214), a: 'Schéma d’une vis et de son écrou. La vis 1 tourne dans le bâti 0 par le pivot A. L’écrou 2 est relié à la vis par l’hélicoïdale B et au bâti par la glissière C, qui l’empêche de tourner.',
      s: p('M' + n(X(176)) + ' ' + n(Y(120)) + 'V' + n(Y(62)) + 'H' + n(X(234)), 'c2')
        + sym('piv', X(82), Y(132), 0, 'c0', 'c1', 1, { ...o, tige: 40 * k, q: 7 * k, bras: [60 * k, 70 * k] }) + D2.sol(X(82), Y(184), 58 * k)
        + sym('hel', X(176), Y(132), 0, 'c2', 'c1', 1, { ...o, tige: 0, bras: [70 * k, 100 * k] })
        + sym('gli', X(258), Y(62), 180, 'c0', 'c2', 1, { ...o, tige: 28 * k, bras: [50 * k, 24 * k] }) + D2.sol(X(258), Y(22), 58 * k, 'c0', -1)
        + t(X(82), Y(110), 'A', { c: 'pt' }) + t(X(176), Y(164), 'B', { c: 'pt' }) + t(X(258), Y(94), 'C', { c: 'pt' })
        + num(X(110), Y(168), 0, r) + num(X(129), Y(132), 1, r) + num(X(204), Y(62), 2, r) };
  });
};

/* ======================= les symboles ======================= */
/* autre nom, comment lire le symbole ; l'ordre est celui de S.LI */
const SY = {
  enc: ['liaison fixe', 'Deux traits soudés par un petit triangle plein. Aucun mouvement&nbsp;: les deux pièces n’en font qu’une. On le dessine rarement, car deux pièces fixées vont dans le même groupe.'],
  piv: ['', 'Un cylindre entoure un axe. Les deux barres sont des <b>arrêts</b>&nbsp;: l’axe tourne, mais il ne peut pas glisser. Vu en bout, il ne reste qu’un cercle.'],
  gli: ['', 'Un bloc à angles droits sur une tige&nbsp;: cette forme ne peut pas tourner, elle ne fait que glisser. Vu en bout, une <b>croix</b> dans un carré.'],
  hel: ['', 'Le cylindre du pivot glissant, avec un <b>filet</b> dessiné dessus&nbsp;: tourner fait avancer. Écris à côté le pas et le sens du filet, à droite ou à gauche.'],
  pgl: ['', 'Un cylindre, un axe, et <b>aucun arrêt</b>&nbsp;: l’axe tourne et glisse librement. Vu en bout, un point au centre du cercle.'],
  sdo: ['liaison sphérique à doigt', 'Une rotule, plus un <b>doigt</b> pris dans une fente de la coupelle. Il bloque une rotation sur trois.'],
  rot: ['liaison sphérique', 'Une sphère dans une coupelle ouverte. Elle tourne dans tous les sens, mais son centre ne bouge pas. L’ouverture se place du côté où sort la pièce.'],
  apl: ['', 'Deux traits parallèles, un par pièce, et rien d’autre&nbsp;: elles glissent l’une sur l’autre sans se quitter.'],
  lan: ['sphère-cylindre', 'Une sphère dans une <b>gouttière</b>. Elle tourne dans tous les sens et avance le long de la gouttière.'],
  lre: ['cylindre-plan', 'Un bloc posé sur un plan par une <b>arête</b>. La pièce réelle est souvent un rouleau&nbsp;: le symbole ne montre que la ligne de contact.'],
  pon: ['sphère-plan', 'Une sphère posée sur un plan&nbsp;: un seul <b>point</b> de contact.']
};
/* la glissière du modèle 3D a son coulisseau mobile : c'est lui qui entoure */
const coul = id => id === 'gli' ? ['c1', 'c0', 180] : ['c0', 'c1', 0];
const planF = (id, x, y, s, o) => { const [a, b, q] = coul(id); return sym(id, x, y, q, a, b, s, o); }, planB = (id, x, y, s, o) => { const [a, b, q] = coul(id); return bout(id, x, y, q, a, b, s, o); };
const petit = (id, v, w = 118, h = 84, s = 1.15) => '<svg class="sy" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" aria-hidden="true">' + (v === 0 ? persp(id, w / 2 - 4, h / 2 + (id === 'sdo' || id === 'rot' ? 5 : 3), 'c0', 'c1', 24 * s) : (v === 1 ? planF : planB)(id, w / 2, h / 2 + ({ lre: 12, pon: 13, enc: 12, rot: 4, sdo: 4, lan: 3 }[id] || 0), s)) + '</svg>';
SC.labo3 = el => {
  const v = new K.View(el, { up: 'z', target: [.2, 0, .05], az: -1.05, elev: .42, dist: 9.4, aspect: 1.35, anim: true }), { B, MV } = S.liModels(), voile = S3.voile(v), cam = S3.camera(v), faits = {}, T = THREE;
  let cur = null, but = .8, vo = 0, bouge = true, tt = 0;
  const RE = { az: -1.05, elv: .42, tg: [.2, 0, .05], H: 5, fov: 30 }, VU = [RE, { az: -Math.PI / 2, elv: 0, tg: [.1, 0, .05], H: 4.3, fov: 5 }, { az: 0, elv: 0, tg: [0, 0, .05], H: 4.3, fov: 5 }];
  { v.d = RE.H / 2 / Math.tan(15 * Math.PI / 180); }
  const get = id => { if (faits[id]) return faits[id]; const G = new T.Group(), g1 = new T.Group(), g2 = new T.Group(), ax = {}, sy = S3.sym(id, 'c0', 'c1', .042); G.add(g1, g2); B[id](g1, g2, ax); v.add(G); v.top(sy); return faits[id] = { G, g2, ax, sy, m: sy.userData.mobile, mv: MV[id] }; };
  const faux = { sp: new T.Object3D() };
  v.o.update = (t, dt) => {
    cam.pas(dt); if (!cur) return;
    vo = K.reduce ? but : vo + (but - vo) * Math.min(1, dt * 6); voile.value = vo * .93;
    [cur.g2, cur.m].forEach(o => { o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); }); if (cur.ax.sp) cur.ax.sp.rotation.set(0, 0, 0);
    if (bouge && cur.mv.length) { tt += dt; const P = 2.8, k = Math.floor(tt / P) % cur.mv.length, s = K.reduce ? 0 : .8 * Math.sin(2 * Math.PI * (tt % P) / P); cur.mv[k].f(cur.g2, s, cur.ax); cur.mv[k].f(cur.m, s, faux); }
    v.place(); cur.sy.userData.oeil(v.cam); cur.sy.visible = vo > .04;
  };
  return { show(id) { Object.values(faits).forEach(f => { f.G.visible = f.sy.visible = false; }); cur = get(id); cur.G.visible = cur.sy.visible = true; tt = 0; v.dirty = true; }, voile(x) { but = x; v.dirty = true; }, vue(i) { cam.va(VU[i]); v.dirty = true; }, bouge(b) { bouge = b; v.dirty = true; } };
};
SC.symboles = () => {
  const LI = S.LI, sc = vue3('v-sy', SC.labo3), pick = $('sy-pick'), vu = $('sy-vues'), VN = ['Dans l’espace', 'De face', 'En bout'];
  pick.innerHTML = LI.map((L, i) => '<button class="seg" data-i="' + i + '">' + L.nom + '</button>').join('');
  let cur = 1, v = 0;
  const vues = () => { vu.innerHTML = VN.map((x, i) => '<button type="button" class="vig" data-v="' + i + '" aria-pressed="' + (i === v) + '">' + petit(LI[cur].id, i, 104, 78, 1) + '<span>' + x + '</span></button>').join(''); };
  const show = i => { cur = i; const L = LI[i], [alt, txt] = SY[L.id]; press(pick, pick.children[i]); $('sy-nom').innerHTML = L.nom + (alt ? ' <span class="alt">ou ' + alt + '</span>' : ''); $('sy-t').innerHTML = '<p>' + txt + '</p>'; vues(); sc && sc.show(L.id); };
  pick.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(+b.dataset.i); });
  vu.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; v = +b.dataset.v; press(vu, b); sc && sc.vue(v); });
  const c = $('sy-c'), co = $('sy-co'), cal = () => { co.textContent = c.value < 8 ? 'pièces seules' : c.value > 92 ? 'symbole seul' : 'les deux'; c.setAttribute('aria-valuetext', co.textContent); sc && sc.voile(c.value / 100); };
  c.addEventListener('input', cal); cal(); show(1);
  /* la planche */
  $('sy-tab').innerHTML = LI.map(L => '<div class="lig"><h3>' + L.nom + (SY[L.id][0] ? '<small>' + SY[L.id][0] + '</small>' : '') + '</h3>' + [1, 2, 0].map(i => '<figure>' + petit(L.id, i) + '<figcaption>' + ['dans l’espace', 'de face', 'en bout'][i] + '</figcaption></figure>').join('') + '<p>' + (L.ddl.length ? L.ddl.map(d => '<span class="chip on">' + d[0] + '<sub>' + d[1] + '</sub></span>').join('') + (L.id === 'hel' ? '<small>liés par le pas</small>' : '') : '<small>aucun mouvement</small>') + '</p></div>').join('');
  /* les faux jumeaux */
  const paire = (a, b, va, vb, na, nb, tx) => '<div class="paire"><div class="duo"><figure>' + petit(a, va, 130, 86, 1.3) + '<figcaption>' + na + '</figcaption></figure><figure>' + petit(b, vb, 130, 86, 1.3) + '<figcaption>' + nb + '</figcaption></figure></div><p>' + tx + '</p></div>';
  $('sy-pa').innerHTML = paire('piv', 'pgl', 1, 1, 'Pivot', 'Pivot glissant', 'Cherche les <b>barres d’arrêt</b>. Avec elles, l’axe ne glisse pas. Sans elles, il glisse.')
    + paire('pgl', 'gli', 2, 2, 'Pivot glissant, en bout', 'Glissière, en bout', 'Un <b>point</b> dans un cercle&nbsp;: ça tourne et ça glisse. Une <b>croix</b> dans un carré&nbsp;: ça glisse sans tourner.')
    + paire('rot', 'sdo', 1, 1, 'Rotule', 'Rotule à doigt', 'Cherche le <b>doigt</b> qui traverse la coupelle. Il retire une rotation.')
    + paire('rot', 'lan', 1, 2, 'Rotule', 'Linéaire annulaire, en bout', 'En bout, elles se ressemblent. La coupelle de la rotule enveloppe <b>plus</b> d’un demi-cercle, la gouttière s’arrête à la <b>moitié</b>. En cas de doute, regarde l’autre vue.');
};

/* ======================= les groupes de pièces ======================= */
/* un morceau agrandi de la coupe ; vifs = groupes montrés, les autres pâlissent */
SC.zoom = (b, vifs, a = '', s = 40) => '<svg class="coupe col zo" viewBox="' + b.join(' ') + '"' + (a ? ' role="img" aria-label="' + a + '"' : ' aria-hidden="true"') + '>' + PO.coupe(s).replace(/<g class="pc ([^"]*)" data-p="([^"]*)" data-k="(.)"/g, (m, c, q, k) => '<g class="pc ' + c + (vifs.includes(k) ? '' : ' pale') + '" data-p="' + q + '" data-k="' + k + '"') + '</svg>';
SC.classes = () => {
  const z = $('cl-d'), r = $('cl-r'), b = $('cl-b'), x = $('cl-t'), m = $('cl-m'), P = PO.pieces;
  let s = +r.value, sel = null, pi = null;
  z.innerHTML = '<svg class="coupe col" viewBox="-84 -82 706 184" role="img" aria-label="Coupe du vérin électrique vue de dessus, une couleur par groupe de pièces : pilier 0, corps 1, vis 2, tige 3, vantail 4."></svg>'; const sv = z.firstChild;
  const peint = () => { sv.innerHTML = PO.coupe(s) + (sv.classList.contains('col') ? PO.reperes(s).map(([k, a, c, X, Y]) => '<g data-k="' + k + '" class="rp"><path class="rep" d="M' + n(a) + ' ' + n(c) + 'L' + n(X) + ' ' + n(Y) + '"/><circle class="rep pt" r="1.8" cx="' + n(X) + '" cy="' + n(Y) + '"/>' + num(a, c, k, 12) + '</g>').join('') : ''); marque(); };
  const marque = () => sv.querySelectorAll('[data-k]').forEach(e => { e.classList.toggle('pale', sel != null && e.dataset.k !== String(sel)); e.classList.toggle('vif', !!pi && e.dataset.p === pi); });
  const noms = ['Pilier', 'Corps', 'Vis', 'Tige', 'Vantail', 'Hors du schéma'];
  b.innerHTML = noms.map((q, k) => '<button class="seg gk" data-k="' + (k < 5 ? k : 'x') + '" aria-pressed="false">' + (k < 5 ? nk(k) : '<span class="nk kx"></span>') + q + '</button>').join('');
  const texte = () => {
    if (pi) { const [nom, k, tx] = P[pi]; x.innerHTML = '<h3>' + nom + '</h3><p class="ou">' + (k === 'x' ? '<span class="nk kx"></span>hors du schéma' : nk(k) + 'groupe ' + PO.groupes[k][0].toLowerCase()) + '</p><p>' + tx + '</p>'; return; }
    if (sel == null) { x.innerHTML = '<h3>Touche une pièce</h3><p>Ou choisis un groupe pour voir ses pièces. Fais aussi sortir la tige&nbsp;: tout ce qui est vert avance d’un bloc.</p>'; return; }
    x.innerHTML = '<h3>' + noms[sel === 'x' ? 5 : sel] + '</h3><ul class="pcs">' + Object.keys(P).filter(q => P[q][1] === sel).map(q => '<li><b>' + P[q][0] + '.</b> ' + P[q][2] + '</li>').join('') + '</ul>';
  };
  b.addEventListener('click', e => { const q = e.target.closest('button'); if (!q) return; const k = q.dataset.k === 'x' ? 'x' : +q.dataset.k; sel = sel === k ? null : k; pi = null; b.querySelectorAll('button').forEach(c => c.setAttribute('aria-pressed', sel != null && c.dataset.k === String(sel))); marque(); texte(); });
  sv.addEventListener('click', e => { const q = e.target.closest('.pc'); if (!q) return; pi = q.dataset.p; sel = P[pi][1]; b.querySelectorAll('button').forEach(c => c.setAttribute('aria-pressed', c.dataset.k === String(sel))); marque(); texte(); });
  r.addEventListener('input', () => { s = +r.value; $('cl-o').textContent = Math.round(s) + '\u00a0mm'; peint(); });
  m.addEventListener('click', e => { const q = e.target.closest('button'); if (!q) return; press(m, q); sv.classList.toggle('col', q.dataset.m === '1'); peint(); });
  peint(); texte();
  /* les cas qui trompent */
  const cas = [
    [[196, -31, 46, 40], '12x', 'Le roulement', 'Sa bague extérieure est serrée dans le carter, sa bague intérieure sur la vis. Un roulement se coupe donc <b>en deux</b>, et ses billes disparaissent&nbsp;: elles sont la liaison.', 'Le palier de la vis agrandi : bagues extérieures bleues, bagues intérieures jaunes, billes blanches.'],
    [[424, -34, 46, 40], '13x', 'Le joint et le ressort', 'Ils se déforment&nbsp;: une partie bouge avec une pièce, l’autre avec sa voisine. Aucun groupe rigide ne peut les contenir. On les <b>enlève</b>.', 'Le nez du vérin agrandi : bague de guidage bleue, tige verte, joint racleur blanc.'],
    [[490, -23, 58, 50], '34', 'La pièce qui se démonte', 'L’axe à clé s’enlève pour ouvrir à la main. Mais en marche normale il reste en place, dans la patte du vantail. Le schéma décrit <b>un seul</b> état de la machine, et on dit lequel.', 'La chape agrandie : chape verte, axe à clé et patte marron.'],
    [[34, -34, 176, 68], 'x2', 'L’ensemble acheté complet', 'Le motoréducteur contient une dizaine de pièces qui tournent à des vitesses différentes. Si on ne l’étudie pas, on garde ce qui entre et ce qui sort&nbsp;: un boîtier fixé au corps, un arbre qui entraîne la vis.', 'Le motoréducteur agrandi, en blanc, et son arbre de sortie jaune.']
  ];
  $('cl-cas').innerHTML = cas.map(([bo, v, h, tx, al]) => '<div class="card">' + SC.zoom(bo, v, al) + '<h3>' + h + '</h3><p>' + tx + '</p></div>').join('');
};

/* ======================= le graphe ======================= */
const TS = (v, pt) => K.tex('\\{\\T\\}=' + S.torsTex(v, 'cF', pt), true);
const gond = '<svg class="coupe col zo" viewBox="0 0 170 110" role="img" aria-label="Le vantail vu de face : deux gonds, axes scellés dans le pilier, bagues soudées au vantail."><g class="pc m-pierre" data-k="0"><path class="v" d="M8 6H60V104H8Z"/><path class="l" d="M8 30H60M8 55H60M8 80H60M34 6V30M20 30V55M46 30V55M34 55V80M20 80V104M46 80V104"/></g><g class="pc m-bois" data-k="4"><path class="v" d="M92 6H162V104H92Z"/><path class="l" d="M109 6V104M127 6V104M145 6V104"/></g>' + [24, 78].map(y => '<g class="pc" data-k="0"><path class="s" d="M60 ' + (y + 7) + 'H82V' + (y + 13) + 'H60Z"/><path class="s" d="M73 ' + (y - 14) + 'H79V' + (y + 7) + 'H73Z"/></g><g class="pc" data-k="4"><path class="s" d="M69 ' + (y - 9) + 'H83V' + (y + 6) + 'H69Z"/><path class="s" d="M83 ' + (y - 5) + 'H110V' + (y + 2) + 'H83Z"/></g>').join('') + '<path class="mix" d="M76 0V110"/></svg>';
SC.LIA = [
  { l: 'A', c: [0, 1], n: 'Pivot', ax: '$(A,\\vec z)$', z: () => SC.zoom([-46, -30, 92, 66], '01', 'L’attache du pilier agrandie : axe gris, œil bleu.'), s: ['X', 'Y', 'Z', 'L', 'M', '0'], x: 'Un axe rond dans un trou rond&nbsp;: le vérin peut tourner. Les deux joues de la patte l’empêchent de monter et de descendre. Il reste une rotation autour de $\\vec z$.' },
  { l: 'B', c: [1, 2], n: 'Pivot', ax: '$(B,\\vec x_1)$', z: () => SC.zoom([170, -36, 92, 72], '12x', 'Le palier de la vis agrandi.'), s: ['X', 'Y', 'Z', '0', 'M', 'N'], x: 'Le roulement centre la vis, la butée l’empêche d’avancer. Elle ne peut que tourner sur elle-même. C’est par là que passe tout l’effort du vérin.' },
  { l: 'C', c: [2, 3], n: 'Hélicoïdale', ax: '$(C,\\vec x_1)$', z: () => SC.zoom([264, -29, 62, 58], '23', 'L’écrou en bronze vissé sur la vis.'), s: ['X', 'Y', 'Z', 'L', 'M', 'N'], x: 'Un filet dans un filet. Un tour de vis fait avancer l’écrou d’un pas, 4&nbsp;mm. Les deux mouvements sont liés&nbsp;: ils ne comptent que pour un. Filet à droite&nbsp;: $L=-\\frac{p}{2\\pi}X$.' },
  { l: 'D', c: [1, 3], n: 'Pivot glissant', ax: '$(D,\\vec x_1)$', z: () => SC.zoom([260, -36, 216, 72], '13', 'La tige guidée par la bague du nez et par l’anneau de l’écrou.'), s: ['0', 'Y', 'Z', '0', 'M', 'N'], x: 'La tige glisse dans la bague du nez, et l’anneau de l’écrou glisse dans le tube. Rien, dans le vérin, n’empêche la tige de tourner&nbsp;: c’est la chape en E qui s’en charge.' },
  { l: 'E', c: [3, 4], n: 'Pivot', ax: '$(E,\\vec z)$', z: () => SC.zoom([478, -32, 84, 66], '34', 'La chape agrandie : chape verte, axe à clé marron.'), s: ['X', 'Y', 'Z', 'L', 'M', '0'], x: 'Même montage qu’en A. L’axe à clé, tenu par la patte du vantail, traverse la chape de la tige.' },
  { l: 'O', c: [4, 0], n: 'Pivot', ax: '$(O,\\vec z)$', z: () => gond, s: ['X', 'Y', 'Z', 'L', 'M', '0'], x: 'Deux gonds sur le même axe vertical. À eux deux, ils ne laissent qu’une rotation&nbsp;: une seule liaison entre le pilier et le vantail, donc un seul trait dans le graphe.' }
];
/* le graphe : cur = liaison choisie ; bas(e) = ce qu'on écrit sous la lettre quand le graphe n'est qu'une image */
SC.reseau = (W, cur, bas) => {
    const E = SC.LIA, w = Math.min(W, 520), o = (W - w) / 2, h = w * .86, Q = { 1: [.19, .2], 3: [.81, .2], 2: [.5, .52], 0: [.19, .84], 4: [.81, .84] }, q = k => [o + Q[k][0] * w, Q[k][1] * h], R = Math.max(19, w * .046), dir = { 0: [0, R + 17], 4: [0, R + 17], 1: [0, -R - 8], 3: [0, -R - 8], 2: [0, R + 17] };
    return { h: h + 8, a: 'Graphe des liaisons : cinq groupes reliés par six liaisons.' + (bas ? ' Inconnues statiques : ' + E.map(e => e.l + ', ' + bas(e)).join(' ; ') + '.' : ''), s: E.map((e, i) => { const [a, b] = e.c.map(q), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, l1 = e.l, l2 = bas ? bas(e) : e.n, lw = Math.max(34, l2.length * 7.6 + 14); return '<g class="ar' + (i === cur ? ' on' : '') + '"' + (bas ? '' : ' data-i="' + i + '" role="button" tabindex="0" aria-pressed="' + (i === cur) + '" aria-label="Liaison ' + e.l + ', ' + e.n.toLowerCase() + ' entre ' + e.c.map(k => PO.groupes[k][0].toLowerCase()).join(' et ') + '"') + '><path class="hit" d="M' + n(a[0]) + ' ' + n(a[1]) + 'L' + n(b[0]) + ' ' + n(b[1]) + '"/><path class="lia" d="M' + n(a[0]) + ' ' + n(a[1]) + 'L' + n(b[0]) + ' ' + n(b[1]) + '"/><rect x="' + n(mx - lw / 2) + '" y="' + n(my - 20) + '" width="' + n(lw) + '" height="40" rx="9"/>' + t(mx, my - 3, l1, { c: 'gl' }) + t(mx, my + 13, l2, { c: 'gn' }) + '</g>'; }).join('') + [0, 1, 2, 3, 4].map(k => { const [x, y] = q(k); return num(x, y, k, R) + t(x + dir[k][0], y + dir[k][1], PO.groupes[k][0], { c: 'pt' }); }).join('') };
};
SC.graphe = () => {
  const E = SC.LIA, z = $('gr-d'); let cur = 1;
  const montre = i => { cur = i; const e = E[i]; z.querySelectorAll('.ar').forEach((a, j) => { a.classList.toggle('on', j === i); a.setAttribute('aria-pressed', j === i); }); $('gr-t').innerHTML = '<h3>' + e.n + ' <span class="alt">' + inl(e.ax) + '</span></h3><p class="ou">' + nk(e.c[0]) + PO.groupes[e.c[0]][0] + '<i>et</i>' + nk(e.c[1]) + PO.groupes[e.c[1]][0] + '</p>' + e.z() + '<p>' + inl(e.x) + '</p><div class="ts">' + TS(e.s, e.l) + '</div>'; };
  D2.toile(z, W => SC.reseau(W, cur));
  z.addEventListener('click', e => { const a = e.target.closest('.ar'); if (a) montre(+a.dataset.i); });
  z.addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const a = e.target.closest('.ar'); if (a) { e.preventDefault(); montre(+a.dataset.i); } });
  montre(1);
  /* deux liaisons de même axe en valent une */
  const arbre = (W, f) => { const m = 14, x1 = m + 4, x2 = W - m, y = 44; return { h: 100, s: f(x1, x2, y) }; };
  D2.toile($('eq-1'), W => arbre(W, (a, b, y) => { const A = a + (b - a) * .24, B = a + (b - a) * .74; return p('M' + n(a) + ' ' + y + 'H' + n(b), 'c2') + sym('rot', A, y, 0, 'c1', 'c2', 1, { bras: 0, tige: 12 }) + sym('lan', B, y + 1, 0, 'c1', 'c2', 1, { tige: 12 }).replace(/<path class="tr c2" d="M0 [^"]*v-14"[^>]*>/, '') + p('M' + n(A) + ' ' + (y + 28) + 'H' + n(B) + 'M' + n(B) + ' ' + (y + 23) + 'v5', 'c1') + t(A, y - 24, 'A', { c: 'pt' }) + t(B, y - 24, 'B', { c: 'pt' }) + num(a + (b - a) * .49, y, 2, 11) + num(a + (b - a) * .49, y + 28, 1, 11); }));
  D2.toile($('eq-2'), W => arbre(W, (a, b, y) => { const A = (a + b) / 2; return sym('piv', A, y, 0, 'c1', 'c2', 1.15, { tige: 17, bras: [A - a, b - A] }) + t(A, y - 24, 'A', { c: 'pt' }) + num(a + (b - a) * .14, y, 2, 11) + num(A, y + 40, 1, 11); }));
};

/* ======================= tracer ======================= */
const BOI = [-262, -84, 1040, 330], BOI2 = [-262, -84, 1040, 1046];
SC.tracer = () => {
  const E = [
    ['Choisir la vue', 'Prends la vue où le mouvement se voit <b>en vraie grandeur</b>. Ici, tout pivote autour d’axes verticaux&nbsp;: il faut regarder de dessus. Trace légèrement le mécanisme et le repère.', () => false],
    ['Placer les points et les axes', 'Un point par liaison du graphe&nbsp;: A, B, C, D, E et O. Trace l’axe du vérin en trait mixte. Seules les positions comptent&nbsp;: A et E sont sur l’axe, O n’y est pas.', () => false],
    ['Dessiner les symboles', 'Pose chaque symbole sur son point, bien orienté. L’axe est <b>dans la feuille</b>&nbsp;: B, C et D sont des rectangles. L’axe est <b>perpendiculaire à la feuille</b>&nbsp;: A, E et O sont des cercles.', i => 'ABCDEO'.includes(i)],
    ['Relier chaque groupe', 'Un groupe après l’autre, relie ses symboles par des traits de sa couleur. Un trait n’est pas une pièce&nbsp;: il dit seulement «&nbsp;tout ceci bouge ensemble&nbsp;».', () => true],
    ['Finir et contrôler', 'Hachure le bâti, écris les numéros et les lettres. Puis compte&nbsp;: <b>5 groupes et 6 symboles</b>, comme dans le graphe. Enfin, imagine le mouvement&nbsp;: le schéma doit pouvoir bouger.', () => true]
  ];
  const z = $('tr-d'), b = $('tr-b'), x = $('tr-t'), r = $('tr-r'); let i = 0, a = 0;
  b.innerHTML = E.map((e, k) => '<button class="seg" data-i="' + k + '">' + (k + 1) + '. ' + e[0] + '</button>').join('');
  const redessine = D2.toile(z, W => {
    const w = Math.min(W, 760), bo = i === 4 ? BOI2 : BOI, o = { W: w, boite: w < 500 ? [-320, -128, bo[2], bo[3]] : bo, vu: E[i][2], num: i === 4, pts: i === 4 ? (a > 62 ? 'oae' : 1) : i > 0, axe: i === 1, ph: -a / 90 * 330 / 14 };
    const fond = i < 4 ? PO.plan(a, o) : '', R = PO.schema(a, { ...o, plus: q => {
      const [X, Y] = [q.O[0], q.O[1]];
      let s = '';
      if (i === 0) { const u = [X + 300 * q.u, Y - 120 * q.u]; s += fl(...u, u[0] + 46, u[1], 'fK', 2) + fl(...u, u[0], u[1] - 40, 'fK', 2) + '<circle cx="' + n(u[0]) + '" cy="' + n(u[1]) + '" r="5" class="tr ink pl"/><circle cx="' + n(u[0]) + '" cy="' + n(u[1]) + '" r="1.800" class="inkf"/>' + vec(u[0] + 48, u[1] + 16, 'x') + vec(u[0] + 7, u[1] - 32, 'y') + vec(u[0] - 18, u[1] + 15, 'z'); }
      if (i === 1) { const P = [q.A, q.W(q.xB, 0), q.W(q.C, 0), q.W(q.xD, 0), q.E, q.O]; s += P.map(([a, b]) => '<circle cx="' + n(a) + '" cy="' + n(b) + '" r="4.500" class="ptf"/>').join(''); }
      return s; } });
    return { h: R.h, a: 'Schéma cinématique du moteur de portail vu de dessus, étape ' + (i + 1) + ' : ' + E[i][0].toLowerCase() + '.', s: fond + R.s };
  });
  const an = D2.anime(z, dt => { a += an.s * dt * 11; if (a >= 90) { a = 90; an.s = -1; } if (a <= 0) { a = 0; an.s = 1; } r.value = a; lit(); redessine(); }); an.s = 1;
  const lit = () => { $('tr-o').textContent = Math.round(a) + '\u00a0°'; }, stop = bouton($('tr-p'), on => { an.on = on; }); 
  const go = k => { i = k; press(b, b.children[k]); x.innerHTML = '<p>' + E[k][1] + '</p>'; $('tr-m').hidden = k !== 4; $('tr-p').hidden = k !== 4 || K.reduce; stop(false); a = k === 4 ? 42 : 0; r.value = a; lit(); redessine(); $('tr-n').hidden = k === 4; };
  b.addEventListener('click', e => { const q = e.target.closest('button'); if (q) go(+q.dataset.i); });
  $('tr-n').addEventListener('click', () => go(Math.min(4, i + 1)));
  r.addEventListener('input', () => { stop(false); a = +r.value; lit(); redessine(); });
  go(0);
  /* le même, vu de côté */
  D2.toile($('tr-c'), W => {
    const w = Math.min(W, 760), m = w < 500 ? 14 : 0, u = (w - m) / 1300, X = v => m + (v + 262) * u, H = Math.max(7, Math.min(13, 18 * u)), y0 = 58, y1 = y0 + 74, xw = X(-190), L = Math.max(15, 30 * u), c = { B: 80, C: 500, D: 604, E: 1000, hB: 40, hC: 34, hD: 40, dK: 52 };
    const ver = (x, y, a, b, h1, h2) => sym('piv', x, y, 90, a, b, 1, { L, H, q: 5, tige: 0, bras: [h1, h2] });
    let ha = ''; for (let y = y0 - 34; y < y1 + 34; y += 8) ha += 'M' + n(xw) + ' ' + n(y) + 'l-7 6.500';
    const off = L + 15, xA = X(-100), xE = X(900), xO = X(0);
    const verin = [p('M' + n(xA + H) + ' ' + y0 + 'h' + n(11 * u + 3) + 'V' + n(y0 - H - 13) + 'H' + n(xA + c.D * u) + 'V' + n(y0 - H) + 'M' + n(xA + c.B * u) + ' ' + n(y0 - H - 13) + 'V' + n(y0 - H), 'c1')];
    return { h: y1 + 48, a: 'Le même schéma vu de côté : les axes verticaux A, E et O sont maintenant dans la feuille, leurs symboles deviennent des rectangles debout.', s: p('M' + n(xw) + ' ' + n(y0 - 40) + 'V' + n(y1 + 38), 'c0') + p(ha, 'c0 fin') + p('M' + n(xw) + ' ' + n(y0 + L + 14) + 'H' + n(xA), 'c0') + p('M' + n(xw) + ' ' + n(y1 + L + 12) + 'H' + n(xO), 'c0')
      + p('M' + n(xO + H) + ' ' + y1 + 'H' + n(xE + 60 * u) + 'M' + n(xE) + ' ' + y1 + 'V' + n(y0 + L), 'c4') + verin.join('') + g(xA, y0, 0, p('M' + n(c.C * u) + ' ' + n(-H) + 'v-5H' + n((c.C + c.dK) * u) + 'V0H' + n(1000 * u - H), 'c3') + sym('piv', c.B * u, 0, 0, 'c1', 'c2', 1, { L: c.hB * u, H, q: 6 * u + 1, tige: 0, bras: [(c.hB + 6) * u + 1, (c.C - c.hC - c.B) * u] }) + sym('hel', c.C * u, 0, 0, 'c3', 'c2', 1, { L: c.hC * u, H, N: 3, tige: 0, bras: [c.hC * u, c.hC * u + 4] }) + sym('pgl', c.D * u, 0, 0, 'c1', 'c3', 1, { L: c.hD * u, H, tige: 0, bras: [c.hD * u, c.hD * u] }))
      + ver(xA, y0, 'c1', 'c0', L + 9, L + 14) + ver(xE, y0, 'c3', 'c4', L + 9, L + 14) + ver(xO, y1, 'c4', 'c0', L + 9, L + 12)
      + t(xA, y0 - L - 15, 'A', { c: 'pt' }) + t(xE, y0 - L - 15, 'E', { c: 'pt' }) + t(xO + 18, y1 - L - 4, 'O', { c: 'pt' }) + [['B', c.B], ['C', c.C], ['D', c.D]].map(([l, v]) => t(xA + v * u, y0 + H + 18, l, { c: 'pt' })).join('') + num(xw - 20, (y0 + y1) / 2, 0, 11) + num(xA + 330 * u, y0 - H - 13, 1, 11) + num(xA + 250 * u + 8, y0, 2, 11) + num(xA + 800 * u, y0, 3, 11) + num(X(450), y1, 4, 11) };
  });
  /* juste et faux */
  const pa = (titre, faux, bon, tx) => '<div class="card"><h3>' + titre + '</h3><div class="fj"><figure class="faux"><svg viewBox="0 0 150 104" aria-hidden="true">' + faux + '</svg><figcaption>À éviter</figcaption></figure><figure class="bon"><svg viewBox="0 0 150 104" aria-hidden="true">' + bon + '</svg><figcaption>Correct</figcaption></figure></div><p>' + tx + '</p></div>';
  $('tr-e').innerHTML =
    pa('Oublier le bâti', bout('piv', 60, 62, 0, 'c0', 'c4', 1, { tige: 20, bras: 34 }), bout('piv', 60, 62, 0, 'c0', 'c4', 1, { tige: 20, bras: 34 }) + D2.sol(60, 92, 44), 'Sans hachures, on ne sait pas quelle pièce est fixe. Le mouvement ne se lit plus.')
    + pa('Accrocher le trait à la mauvaise moitié', sym('piv', 75, 46, 0, 'c1', 'c2', 1.15, { tige: 0, bras: [58, 58] }) + p('M116 46V84', 'c1') + num(116, 88, 1, 10) + num(20, 46, 2, 10), sym('piv', 75, 46, 0, 'c1', 'c2', 1.15, { tige: 0, bras: [58, 58] }) + p('M75 57.500V84', 'c1') + num(75, 88, 1, 10) + num(20, 46, 2, 10), 'Un symbole a deux moitiés, une par groupe. Si les deux traits touchent la même moitié, les groupes 1 et 2 sont soudés.')
    + pa('Mal orienter l’axe', p('M20 78H132', 'c4') + p('M96 78V62', 'c4') + sym('piv', 96, 50, 0, 'c3', 'c4', .85, { tige: 0, bras: [28, 28] }) + p('M124 50V62H96', 'c4') + p('M16 30L77 45', 'c3'), p('M20 78H132', 'c4') + p('M96 78V58', 'c4') + cir(96, 48, 10, 'c3 pl') + p('M16 28L86.500 45', 'c3'), 'À gauche, la chape tournerait autour d’un axe couché. Vu de dessus, un axe vertical donne un cercle.');
};
}
