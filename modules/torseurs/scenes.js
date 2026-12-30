/* scenes.js — scènes 3D et laboratoires interactifs du cours */
{
const $ = id => document.getElementById(id);
const S = window.S = {};
const fr = K.fr, tx = K.tx, deg = Math.PI / 180;
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const num = el => { const x = parseFloat(String(el.value).replace(/\s/g, '').replace(',', '.')); return isFinite(x) ? x : 0; };
const press = (box, btn) => box.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
S.$ = $; S.num = num; S.press = press;

/* monte une scène ; en cas d'échec, message dans la vue */
const mount = (id, fn) => {
  const el = $(id); if (!el) return null;
  try { if (!window.THREE || !K.View) throw new Error('THREE indisponible'); return fn(el); }
  catch (e) {
    console.error(e);
    if (!el.querySelector('.fail')) { const d = document.createElement('div'); d.className = 'fail'; d.textContent = 'La vue 3D n’a pas pu se charger. Le texte et les calculs restent valables.'; el.appendChild(d); }
    return null;
  }
};
const vtex = (a, d = 3) => '\\begin{pmatrix}' + a.map(x => tx(x, d)).join('\\\\') + '\\end{pmatrix}';

/* ======================= clé + écrou ======================= */
function wrench(v, o = {}) {
  const T = THREE;
  const st = K.mat('steel', { metal: .45, rough: .35 }), stf = K.mat('steel', { metal: .45, rough: .35, flat: true });
  const pt = K.mat('part', { metal: .3, rough: .38 }), bt = K.mat('bati', { rough: .75, metal: .05 });
  const zW = .31;
  v.add(K.box(4.9, 2.7, .2, bt, 1.45, 0, -.1));
  const sh0 = K.blob(4.4, 1.2, true, .004, .2); sh0.position.x = 1.55; v.add(sh0);
  const rot = new T.Group(); v.add(rot);
  rot.add(K.cylZ(.14, .72, st, 0, 0, .33));
  rot.add(K.cylZ(.4, .04, st, 0, 0, .16));
  rot.add(K.cylZ(.3, .26, stf, 0, 0, zW, 6));
  for (const z of [.5, .56, .62, .68]) { const t = new T.Mesh(new T.TorusGeometry(.14, .013, 6, 24), st); t.position.z = z; rot.add(t); }
  const R = .46, w = .15, Lh = o.len || 3.25, x0 = Math.sqrt(R * R - w * w), al = Math.asin(w / R);
  const sh = new T.Shape();
  sh.moveTo(x0, w); sh.lineTo(Lh, w); sh.absarc(Lh, 0, w, Math.PI / 2, -Math.PI / 2, true); sh.lineTo(x0, -w); sh.absarc(0, 0, R, -al, al, true);
  const hole = new T.Path();
  for (let i = 0; i < 6; i++) { const a = (30 + 60 * i) * deg, rr = .318; if (i) hole.lineTo(rr * Math.cos(a), rr * Math.sin(a)); else hole.moveTo(rr * Math.cos(a), rr * Math.sin(a)); }
  hole.closePath(); sh.holes.push(hole);
  const g = new T.ExtrudeGeometry(sh, { depth: .1, bevelEnabled: true, bevelThickness: .02, bevelSize: .02, bevelSegments: 2, curveSegments: 28 });
  g.translate(0, 0, zW - .05);
  rot.add(new T.Mesh(g, pt));
  return { rot, zW };
}

S.hero = el => {
  const v = new K.View(el, { up: 'z', target: [1.35, .3, .45], az: -1.3, elev: .6, dist: 8.6, aspect: 1.25, anim: true, auto: .08 });
  const W = wrench(v);
  const aF = new K.Arrow(K.mat('F'), { r: .042, hr: .105, hl: .28 }), aR = new K.Arrow(K.mat('F', { opacity: .55 }), { r: .036 });
  const aM = new K.Arrow(K.mat('M'), { dbl: true, r: .042, hr: .105, hl: .24 }), cM = new K.Curl(K.mat('M'), .55, .028);
  v.top(aF.g, aR.g, aM.g, cM.g);
  const op = K.line([V3(), V3(1, 0, 0)], K.mat('mute', { dash: [.08, .06] })); v.add(op);
  const O = V3(0, 0, W.zW), dO = K.dot(K.mat('ink')), dP = K.dot(K.mat('ink'));
  dO.position.copy(O); v.top(dO, dP);
  const lO = new K.Label(v, 'O', 'pt'), lP = new K.Label(v, 'P', 'pt');
  const lF = new K.Label(v, K.tex('\\vec F'), 'cF big'), lR = new K.Label(v, K.tex('\\vec R=\\vec F'), 'cF'), lM = new K.Label(v, K.tex('\\vec M_O'), 'cM big');
  const r = 3.0, Fl = 1.35, Ml = 1.6;
  v.o.update = t => {
    const ph = .16 * Math.sin(t * .9), c = Math.cos(ph), s = Math.sin(ph);
    W.rot.rotation.z = ph;
    const P = V3(r * c, r * s, W.zW), d = V3(-s, c, 0);
    aF.set(P, d.clone().multiplyScalar(Fl));
    aR.set(O, d.clone().multiplyScalar(Fl));
    aM.set(O, V3(0, 0, Ml));
    cM.set(V3(0, 0, W.zW + .6), V3(0, 0, 1));
    dP.position.copy(P); K.setLine(op, [O, P]);
    lO.at(O, -18, 16); lP.at(P, 8, 18);
    lF.at(P.clone().addScaledVector(d, Fl + .28)); lR.at(O.clone().addScaledVector(d, Fl + .3));
    lM.at(V3(0, 0, W.zW + Ml + .3));
  };
  return v;
};

/* ======================= moment d'une force ======================= */
S.mom = el => {
  const v = new K.View(el, { up: 'z', target: [1.3, .3, .25], az: -1.4, elev: .82, dist: 8, aspect: 1.35 });
  const W = wrench(v);
  W.rot.rotation.z = 0;
  const aF = new K.Arrow(K.mat('F'), { r: .042, hr: .105, hl: .28 });
  const aM = new K.Arrow(K.mat('M'), { dbl: true, r: .042, hr: .105, hl: .24 }), cM = new K.Curl(K.mat('M'), .55, .028);
  v.top(aF.g, aM.g, cM.g);
  const la = K.line([V3(), V3(1, 0, 0)], K.mat('F', { dash: [.1, .07], opacity: .7 })); v.top(la);
  const oh = K.line([V3(), V3(1, 0, 0)], K.mat('ink', { line: true })); v.top(oh);
  const sq = K.line([V3(), V3(1, 0, 0), V3(1, 1, 0)], K.mat('ink', { line: true })); v.top(sq);
  const op = K.line([V3(), V3(1, 0, 0)], K.mat('mute', { dash: [.08, .06] })); v.top(op);
  const ink = K.mat('ink'), dO = K.dot(ink), dP = K.dot(ink), dH = K.dot(ink, .045);
  v.top(dO, dP, dH);
  const lO = new K.Label(v, 'O', 'pt'), lP = new K.Label(v, 'P', 'pt'), lH = new K.Label(v, 'H', 'pt');
  const lF = new K.Label(v, '', 'cF'), lD = new K.Label(v, ''), lM = new K.Label(v, '', 'cM');
  return {
    set(F, rmm, th) {
      const rs = rmm / 100, a = th * deg, O = V3(0, 0, W.zW), P = V3(rs, 0, W.zW), u = V3(Math.cos(a), Math.sin(a), 0);
      const Fl = F / 300 * 1.6, Mz = rmm * F * Math.sin(a) / 1000, dmm = Math.abs(rmm * Math.sin(a));
      aF.set(P, u.clone().multiplyScalar(Fl));
      aM.set(O, V3(0, 0, Mz / 90 * 1.8));
      if (Math.abs(Mz) > 1e-6) cM.set(V3(0, 0, W.zW + .55), V3(0, 0, Mz)); else cM.show(false);
      const H = P.clone().addScaledVector(u, -rs * Math.cos(a));
      K.setLine(la, [P.clone().addScaledVector(u, -7), P.clone().addScaledVector(u, 7)]);
      K.setLine(oh, [O, H]); K.setLine(op, [O, P]);
      const d = O.clone().sub(H), dl = d.length();
      if (dl > .2) {
        d.divideScalar(dl); const b = P.clone().sub(H).dot(u) >= 0 ? u.clone() : u.clone().negate();
        K.setLine(sq, [H.clone().addScaledVector(d, .17), H.clone().addScaledVector(d, .17).addScaledVector(b, .17), H.clone().addScaledVector(b, .17)]);
        sq.visible = true;
      } else sq.visible = false;
      oh.visible = dl > .01;
      const hp = H.distanceTo(P) > .12;
      dO.position.copy(O); dP.position.copy(P); dH.position.copy(H); dH.visible = dl > .05 && hp;
      lO.at(O, -18, 16); lP.at(P, 10, 18); lH.show(dl > .05 && hp).at(H, 12, -14);
      lF.set(K.tex('\\vec F') + ' ' + fr(F, 0) + ' N').show(F > 0).at(P.clone().addScaledVector(u, Fl + .35));
      lD.set('d = ' + fr(dmm, 0) + ' mm').show(dl > .05).at(O.clone().add(H).multiplyScalar(.5), 0, -14);
      lM.set(K.tex('\\vec M_O') + ' ' + fr(Mz, 1) + ' N·m').show(Math.abs(Mz) > 1e-6).at(V3(0, 0, W.zW + Math.max(Mz / 90 * 1.8, 0) + .95));
      v.dirty = true;
    }
  };
};
S.labMom = () => {
  const sc = mount('v-mom', S.mom);
  const F = $('m-F'), r = $('m-r'), a = $('m-a'), out = $('m-out');
  const upd = () => {
    const f = +F.value, rr = +r.value, th = +a.value, s = Math.sin(th * deg);
    $('o-F').textContent = f + ' N'; $('o-r').textContent = rr + ' mm'; $('o-a').textContent = th + '°';
    const d = rr * Math.abs(s), M = f * d / 1000, Mz = rr * f * s / 1000;
    let sens;
    if (Math.abs(Mz) < 1e-9) sens = 'Moment nul&nbsp;: la droite d’action passe par O (ou F = 0).';
    else if (Mz > 0) sens = 'Sens anti-horaire vu de dessus&nbsp;: ' + K.tex('\\cM{\\vec M_O}') + ' pointe vers le haut (' + K.tex('+\\vec z') + ').';
    else sens = 'Sens horaire vu de dessus&nbsp;: ' + K.tex('\\cM{\\vec M_O}') + ' pointe vers le bas (' + K.tex('-\\vec z') + '). C’est le sens du serrage d’une vis à droite.';
    out.innerHTML = '<p>' + K.tex('d=OP\\times|\\sin\\theta|=' + tx(rr, 0) + '\\times' + tx(Math.abs(s), 3) + '=' + tx(d, 1) + '\\ \\text{mm}') + '</p>' +
      '<p>' + K.tex('\\|\\cM{\\vec M_O}\\|=F\\times d=' + tx(f, 0) + '\\times' + tx(d / 1000, 3) + '=\\cM{' + tx(M, 2) + '}\\ \\Nm') + '</p><p>' + sens + '</p>';
    if (sc) sc.set(f, rr, th);
  };
  [F, r, a].forEach(i => i.addEventListener('input', upd)); upd();
};

/* ======================= produit vectoriel ======================= */
S.pv = el => {
  const T = THREE;
  const v = new K.View(el, { up: 'z', target: [.6, .55, .45], az: -1.0, elev: .55, dist: 8, aspect: 1.35 });
  v.add(K.grid(3, .5, true, 0));
  const au = new K.Arrow(K.mat('ink'), { r: .036 }), av = new K.Arrow(K.mat('plan'), { r: .036 }), aw = new K.Arrow(K.mat('M'), { r: .042, hr: .105 });
  v.top(au.g, av.g, aw.g);
  const pg = new T.BufferGeometry();
  pg.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(12), 3)); pg.setIndex([0, 1, 2, 0, 2, 3]);
  v.add(new T.Mesh(pg, K.mat('M', { basic: true, opacity: .2, side2: true })));
  const dm = K.mat('mute', { dash: [.07, .05] }), e1 = K.line([V3(), V3(1, 0, 0)], dm), e2 = K.line([V3(), V3(1, 0, 0)], dm);
  v.add(e1, e2);
  const arc = K.line([V3(), V3(1, 0, 0)], K.mat('mute', { line: true })); v.add(arc);
  const ac = new T.Mesh(K.geo.cone, K.mat('mute')); ac.scale.set(.05, .14, .05); v.add(ac);
  const lu = new K.Label(v, K.tex('\\vec u'), 'big'), lv = new K.Label(v, K.tex('\\vec v'), 'big'), lw = new K.Label(v, '', 'cM big'), la = new K.Label(v, K.tex('\\theta'), 'ax');
  const lA = new K.Label(v, '', 'ax');
  return {
    set(th, nv, sw) {
      const a = th * deg, U = V3(2, 0, 0), Vv = V3(nv * Math.cos(a), nv * Math.sin(a), 0);
      const W = U.clone().cross(Vv).multiplyScalar(sw ? -.5 : .5);
      au.set(V3(), U); av.set(V3(), Vv); aw.set(V3(), W);
      const p = pg.attributes.position;
      p.setXYZ(0, 0, 0, .002); p.setXYZ(1, U.x, U.y, .002); p.setXYZ(2, U.x + Vv.x, U.y + Vv.y, .002); p.setXYZ(3, Vv.x, Vv.y, .002);
      p.needsUpdate = true; pg.computeBoundingSphere();
      K.setLine(e1, [U, U.clone().add(Vv)]); K.setLine(e2, [Vv, U.clone().add(Vv)]);
      const a0 = sw ? a : 0, a1 = sw ? 0 : a, n = 40, pts = [];
      for (let i = 0; i <= n; i++) { const b = a0 + (a1 - a0) * i / n; pts.push(V3(.72 * Math.cos(b), .72 * Math.sin(b), .02)); }
      K.setLine(arc, pts);
      const sg = a1 >= a0 ? 1 : -1, tg = V3(-Math.sin(a1) * sg, Math.cos(a1) * sg, 0);
      ac.position.copy(pts[n]).addScaledVector(tg, -.14); ac.quaternion.setFromUnitVectors(K.UP, tg);
      ac.visible = arc.visible = Math.abs(a) > 5 * deg;
      lu.at(V3(2.3, 0, 0)); lv.at(Vv.clone().multiplyScalar(1 + .3 / nv));
      lw.set(K.tex(sw ? '\\vec v\\wedge\\vec u' : '\\vec w=\\vec u\\wedge\\vec v')).show(W.length() > .02).at(W.clone().add(V3(0, 0, W.z >= 0 ? .3 : -.3)));
      la.show(Math.abs(a) > 5 * deg).at(V3(1.05 * Math.cos(a / 2), 1.05 * Math.sin(a / 2), .02));
      lA.set('aire = ' + fr(2 * nv * Math.abs(Math.sin(a)), 2)).show(Math.abs(Math.sin(a)) > .15).at(U.clone().add(Vv).multiplyScalar(.5).add(V3(0, 0, .02)), 0, 14);
      v.dirty = true;
    }
  };
};
S.labPv = () => {
  const sc = mount('v-pv', S.pv);
  const t = $('p-t'), n = $('p-n'), sw = $('p-sw'), out = $('p-out');
  let swp = false;
  const upd = () => {
    const th = +t.value, nv = +n.value, s = Math.sin(th * deg), w = 2 * nv * Math.abs(s);
    $('o-t').textContent = th + '°'; $('o-n').textContent = fr(nv, 1);
    const sgn = swp ? -s : s;
    const dir = Math.abs(s) < 1e-9 ? '$\\vec u$ et $\\vec v$ sont colinéaires&nbsp;: le produit est nul.' : (sgn > 0 ? 'Le résultat pointe vers le haut (' + K.tex('+\\vec z') + ')&nbsp;: on tourne du premier vecteur vers le second dans le sens trigonométrique.' : 'Le résultat pointe vers le bas (' + K.tex('-\\vec z') + ')&nbsp;: on tourne du premier vers le second dans le sens horaire.');
    out.innerHTML = '<p>' + K.tex('\\|' + (swp ? '\\vec v\\wedge\\vec u' : '\\vec u\\wedge\\vec v') + '\\|=\\|\\vec u\\|\\,\\|\\vec v\\|\\,|\\sin\\theta|=2\\times' + tx(nv, 1) + '\\times' + tx(Math.abs(s), 3) + '=\\cM{' + tx(w, 2) + '}') + '</p><p>' + dir.replace(/\$([^$]+)\$/g, (m, g) => K.tex(g)) + '</p>' +
      (swp ? '<p>' + K.tex('\\vec v\\wedge\\vec u=-\\,\\vec u\\wedge\\vec v') + '&nbsp;: même norme, sens opposé.</p>' : '');
    if (sc) sc.set(th, nv, swp);
  };
  t.addEventListener('input', upd); n.addEventListener('input', upd);
  sw.addEventListener('click', () => { swp = !swp; sw.setAttribute('aria-pressed', swp); upd(); });
  upd();
};

/* calculatrice de produit vectoriel */
S.labPvCalc = () => {
  const ids = ['a', 'b', 'c', 'd', 'e', 'f'].map(k => $('pv-' + k));
  const grid = $('pv-grid'), out = $('pv-out'), kb = $('pv-k');
  let k = 0;
  const saved = store.get('torseurs-pv');
  if (Array.isArray(saved) && saved.length === 6) ids.forEach((el, i) => el.value = saved[i]);
  const upd = () => {
    const [a, b, c, d, e, f] = ids.map(num);
    store.set('torseurs-pv', ids.map(el => el.value));
    const rows = [[a, d], [b, e], [c, f], [a, d], [b, e]];
    const r1 = k + 1, r2 = k + 2;
    grid.innerHTML = rows.map((rw, i) => rw.map((x, j) => {
      let cls = i > 2 ? 'cp' : '';
      if (i === r1 && j === 0 || i === r2 && j === 1) cls += ' p';
      if (i === r2 && j === 0 || i === r1 && j === 1) cls += ' m';
      return '<div class="' + cls + '">' + fr(x, 3) + '</div>';
    }).join('')).join('');
    const res = [b * f - c * e, c * d - a * f, a * e - b * d];
    const nm = [['b', 'f', 'c', 'e'], ['c', 'd', 'a', 'f'], ['a', 'e', 'b', 'd']][k];
    const val = { a, b, c, d, e, f };
    out.innerHTML = '<p>' + K.tex('\\text{' + ['1re', '2e', '3e'][k] + ' composante} = \\cF{' + nm[0] + '\\,' + nm[1] + '}-\\cM{' + nm[2] + '\\,' + nm[3] + '}') + '</p><p>' +
      K.tex('=\\cF{' + tx(val[nm[0]], 3) + '\\times' + paren(val[nm[1]]) + '}-\\cM{' + paren(val[nm[2]]) + '\\times' + paren(val[nm[3]]) + '}=' + tx(res[k], 3)) + '</p><p><b>Résultat&nbsp;:</b> ' +
      K.tex('\\vec u\\wedge\\vec v=' + vtex(res)) + '</p>';
  };
  const paren = x => x < 0 ? '(' + tx(x, 3) + ')' : tx(x, 3);
  ids.forEach(el => el.addEventListener('input', upd));
  kb.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; k = +b.dataset.k; press(kb, b); upd(); });
  upd();
};

/* ======================= transport (BABAR) ======================= */
S.tr = el => {
  const v = new K.View(el, { up: 'z', target: [.2, 0, 0], az: -1.15, elev: .42, dist: 9.6, aspect: 1.35 });
  v.add(K.grid(3, .5, true, -1.6));
  K.axes(v, { len: 1 });
  const ink = K.mat('ink');
  const dA = K.dot(ink, .065), dB = K.dot(ink, .065); v.top(dA, dB);
  const aRA = new K.Arrow(K.mat('F')), aRB = new K.Arrow(K.mat('F', { opacity: .45 })), aMA = new K.Arrow(K.mat('M'), { dbl: true }), aMB = new K.Arrow(K.mat('M'), { dbl: true });
  const aBA = new K.Arrow(K.mat('mute'), { r: .018, hr: .06, hl: .18 });
  v.top(aRA.g, aRB.g, aMA.g, aMB.g, aBA.g);
  const dm = K.mat('mute', { dash: [.06, .05] }), pA = K.line([V3(), V3(0, 0, 1)], dm), pB = K.line([V3(), V3(0, 0, 1)], dm);
  v.add(pA, pB);
  const lA = new K.Label(v, 'A', 'pt big'), lB = new K.Label(v, 'B', 'pt big');
  const lR = new K.Label(v, K.tex('\\vec R'), 'cF'), lRB = new K.Label(v, K.tex('\\vec R'), 'cF'), lMA = new K.Label(v, K.tex('\\vec M_A'), 'cM'), lMB = new K.Label(v, K.tex('\\vec M_B'), 'cM big'), lBA = new K.Label(v, K.tex('\\vect{BA}'), 'ax');
  return {
    set(A, B, R, MA, MB) {
      const a = V3(...A), b = V3(...B), r = V3(...R), m = V3(...MA), mb = V3(...MB);
      const ps = 2.2 / Math.max(a.length(), b.length(), .3), fs = 1.5 / Math.max(r.length(), 1e-12), ms = 1.5 / Math.max(m.length(), mb.length(), 1e-12);
      const As = a.multiplyScalar(ps), Bs = b.multiplyScalar(ps), rs = r.multiplyScalar(fs), mas = m.multiplyScalar(ms), mbs = mb.multiplyScalar(ms);
      dA.position.copy(As); dB.position.copy(Bs);
      aRA.set(As, rs); aRB.set(Bs, rs); aMA.set(As, mas); aMB.set(Bs, mbs);
      aBA.set(Bs, As.clone().sub(Bs));
      K.setLine(pA, [As, V3(As.x, As.y, -1.6)]); K.setLine(pB, [Bs, V3(Bs.x, Bs.y, -1.6)]);
      lA.at(As, -16, 16); lB.at(Bs, 16, 16);
      lR.show(rs.length() > 0).at(As.clone().addScaledVector(rs, 1 + .25 / Math.max(rs.length(), .01)));
      lRB.show(rs.length() > 0 && As.distanceTo(Bs) > .05).at(Bs.clone().addScaledVector(rs, 1 + .25 / Math.max(rs.length(), .01)));
      lMA.show(mas.length() > 0).at(As.clone().addScaledVector(mas, 1 + .3 / Math.max(mas.length(), .01)));
      lMB.show(mbs.length() > 0).at(Bs.clone().addScaledVector(mbs, 1 + .3 / Math.max(mbs.length(), .01)));
      lBA.show(As.distanceTo(Bs) > .3).at(As.clone().add(Bs).multiplyScalar(.5), 0, -14);
      v.dirty = true;
    }
  };
};
S.TR = {
  ex: [0, 0, 0, .3, 0, 0, 0, 200, 0, 0, 0, 0],
  gl: [0, 0, 0, .4, .3, .2, 0, 0, -300, 0, 0, 0],
  co: [0, 0, 0, .4, -.3, .2, 0, 0, 0, 0, 0, 50],
  qq: [0, 0, 0, .4, 0, 0, 0, 0, 100, 0, 0, 20]
};
S.labTr = () => {
  const sc = mount('v-tr', S.tr);
  const keys = ['ax', 'ay', 'az', 'bx', 'by', 'bz', 'rx', 'ry', 'rz', 'mx', 'my', 'mz'], ins = keys.map(k => $('tr-' + k));
  const out = $('tr-out'), pre = $('tr-pre');
  const fill = arr => ins.forEach((el, i) => el.value = fr(arr[i], 4));
  const saved = store.get('torseurs-tr');
  if (Array.isArray(saved) && saved.length === 12) { ins.forEach((el, i) => el.value = saved[i]); press(pre, null); } else fill(S.TR.ex);
  const upd = () => {
    const x = ins.map(num), A = x.slice(0, 3), B = x.slice(3, 6), R = x.slice(6, 9), MA = x.slice(9, 12);
    store.set('torseurs-tr', ins.map(el => el.value));
    const BA = [A[0] - B[0], A[1] - B[1], A[2] - B[2]];
    const C = [BA[1] * R[2] - BA[2] * R[1], BA[2] * R[0] - BA[0] * R[2], BA[0] * R[1] - BA[1] * R[0]];
    const MB = [MA[0] + C[0], MA[1] + C[1], MA[2] + C[2]];
    const am = R[0] * MA[0] + R[1] * MA[1] + R[2] * MA[2], am2 = R[0] * MB[0] + R[1] * MB[1] + R[2] * MB[2];
    const nR = Math.hypot(...R), nM = Math.hypot(...MA);
    let kind = 'Torseur nul.';
    if (nR > 1e-12 && Math.abs(am) < 1e-9 * Math.max(1, nR * nM)) kind = 'Le moment s’annule sur la droite d’action&nbsp;: c’est un <b>glisseur</b>, une force seule.';
    else if (nR <= 1e-12 && nM > 1e-12) kind = 'Résultante nulle&nbsp;: c’est un <b>couple</b>, le moment est le même partout.';
    else if (nR > 1e-12) kind = 'Ni glisseur ni couple&nbsp;: torseur <b>quelconque</b> (voir <a href="#axe-central">Pour approfondir</a>).';
    out.innerHTML =
      '<p>' + K.tex('\\vect{BA}=A-B=' + vtex(BA)) + '</p>' +
      '<p>' + K.tex('\\vect{BA}\\wedge\\vR=' + vtex(BA) + '\\wedge\\cF{' + vtex(R) + '}=' + vtex(C)) + '</p>' +
      '<p>' + K.tex('\\cM{\\vec M_B}=\\cM{\\vec M_A}+\\vect{BA}\\wedge\\vR=\\cM{' + vtex(MB) + '}') + '</p>' +
      '<p>' + K.tex('\\{\\T\\}=\\Tc{' + tx(R[0], 3) + ' & ' + tx(MB[0], 3) + '\\\\ ' + tx(R[1], 3) + ' & ' + tx(MB[1], 3) + '\\\\ ' + tx(R[2], 3) + ' & ' + tx(MB[2], 3) + '}_B') + '</p>' +
      '<p style="font-size:15px">' + kind + '</p>';
    if (sc) sc.set(A, B, R, MA, MB);
  };
  ins.forEach(el => el.addEventListener('input', () => { press(pre, null); upd(); }));
  pre.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; press(pre, b); fill(S.TR[b.dataset.p]); upd(); });
  upd();
};

/* ======================= champ des moments ======================= */
S.ch = el => {
  const v = new K.View(el, { up: 'z', target: [0, 0, .2], az: -1.0, elev: .62, dist: 11.5, aspect: 1.35, anim: true });
  v.add(K.grid(2.625, .375, true, 0));
  const mf = K.mat('M', { opacity: .72 }), mute = K.mat('mute');
  const pts = [], arrs = [];
  for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) {
    const p = V3(i * .75, j * .75, 0); pts.push(p);
    const a = new K.Arrow(mf, { dbl: true, r: .014, hr: .045, hl: .12 }); arrs.push(a); v.top(a.g);
    const d = K.dot(mute, .028); d.position.copy(p); v.add(d);
  }
  const aR = new K.Arrow(K.mat('F'), { r: .045, hr: .11, hl: .28 }); v.top(aR.g);
  const axis = K.line([V3(0, 0, -2.2), V3(0, 0, 2.4)], K.mat('ink', { dash: [.1, .07] })); v.add(axis);
  const lAx = new K.Label(v, '', 'ax');
  const dA = K.dot(K.mat('ink')); v.top(dA);
  const lA = new K.Label(v, 'A', 'pt').at(V3(), -16, 16);
  const aP = new K.Arrow(K.mat('M'), { dbl: true, r: .04, hr: .1, hl: .24 }); v.top(aP.g);
  const dP = K.dot(K.mat('ink')); v.top(dP);
  const lP = new K.Label(v, 'P', 'pt'), lMP = new K.Label(v, K.tex('\\vec M_P'), 'cM big'), lR = new K.Label(v, K.tex('\\vec R'), 'cF big');
  const R = V3(), MA = V3(); let ms = 1;
  const field = p => MA.clone().add(p.clone().negate().cross(R));
  v.o.update = t => {
    const a = t * .45, P = V3(1.6 * Math.cos(a), 1.6 * Math.sin(a), 0), M = field(P).multiplyScalar(ms * 2.2);
    dP.position.copy(P); aP.set(P, M);
    lP.at(P, 12, 16); lMP.show(M.length() > .02).at(P.clone().add(M).add(V3(0, 0, .22)));
  };
  return {
    set(pre) {
      if (pre === 'gl') { R.set(0, 0, -1); MA.set(0, 0, 0); }
      else if (pre === 'co') { R.set(0, 0, 0); MA.set(0, 0, 1); }
      else { R.set(0, 0, 1); MA.set(0, 0, .8); }
      let mx = 0; pts.forEach(p => { mx = Math.max(mx, field(p).length()); });
      ms = .62 / (mx || 1);
      pts.forEach((p, i) => arrs[i].set(p, field(p).multiplyScalar(ms)));
      const hasR = R.length() > 0;
      aR.set(V3(), R.clone().multiplyScalar(1.5)); aR.show(hasR);
      lR.show(hasR).at(R.clone().multiplyScalar(1.85));
      axis.visible = hasR; lAx.show(hasR).set(pre === 'gl' ? 'axe du glisseur' : 'axe central').at(V3(0, 0, 2.6));
      v.dirty = true;
    }
  };
};
S.labCh = (p = 'ch', first = 'gl') => {
  const sc = mount('v-' + p, S.ch);
  const pre = $(p + '-pre'), out = $(p + '-out'), cap = $(p + '-cap');
  const D = {
    gl: { cap: 'Glisseur : une force verticale passe par A', t: '\\{\\T\\}=\\Tc{0 & 0\\\\ 0 & 0\\\\ -1 & 0}_A', p: 'Le moment est nul sur l’axe du glisseur (la droite d’action de la force). Autour, les moments tournent et grandissent avec la distance à l’axe&nbsp;: c’est la règle du tire-bouchon, vue en tout point.' },
    co: { cap: 'Couple : le moment est identique partout', t: '\\{\\T\\}=\\Tc{0 & 0\\\\ 0 & 0\\\\ 0 & 1}_{\\forall P}', p: 'Résultante nulle&nbsp;: la formule de transport n’ajoute rien. Toutes les flèches sont identiques, quel que soit le point.' },
    qq: { cap: 'Quelconque : les moments forment une hélice', t: '\\{\\T\\}=\\Tc{0 & 0\\\\ 0 & 0\\\\ 1 & 0{,}8}_A', p: 'Le moment n’est nul nulle part. Sur l’axe central, il est parallèle à la résultante et le plus petit possible&nbsp;; en s’éloignant, il s’incline et grandit. C’est la géométrie d’une vis.' }
  };
  const set = k => { const d = D[k]; cap.textContent = d.cap; out.innerHTML = '<p>' + K.tex(d.t) + '</p><p>' + d.p + '</p><p style="font-size:15px;color:var(--mute)">Valeurs sans unité, pour la forme. A est à l’origine.</p>'; if (sc) sc.set(k); };
  pre.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; press(pre, b); set(b.dataset.p); });
  press(pre, pre.querySelector('[data-p="' + first + '"]')); set(first);
};

/* ======================= liaisons ======================= */
const LI = [
  { id: 'enc', nom: 'Encastrement', sous: 'liaison fixe (ou complète)', ddl: [], pt: '\\forall P', lab: 'A',
    ctc: 'Deux pièces assemblées rigidement&nbsp;: soudure, vissage, frettage, collage. Aucun mouvement relatif possible.',
    cin: ['0', '0', '0', '0', '0', '0'], sta: ['X', 'Y', 'Z', 'L', 'M', 'N'], val: 'en tout point',
    note: '0 ddl, 6 inconnues&nbsp;: la liaison transmet tous les efforts et tous les moments.' },
  { id: 'piv', nom: 'Pivot', sous: 'd’axe $(A,\\vec x)$', ddl: ['Rx'], pt: 'A', lab: 'A',
    ctc: 'Un arbre tourne dans un alésage&nbsp;; des épaulements empêchent la translation. Exemples&nbsp;: arbre sur roulements, charnière, axe de chape.',
    cin: ['\\omega_x', '0', '0', '0', '0', '0'], sta: ['X', 'Y', 'Z', '0', 'M', 'N'], val: 'en tout point de l’axe $(A,\\vec x)$',
    note: '1 ddl, 5 inconnues. Seul le moment autour de l’axe est nul ($L=0$).' },
  { id: 'gli', nom: 'Glissière', sous: 'de direction $\\vec x$', ddl: ['Tx'], pt: '\\forall P', lab: 'A',
    ctc: 'Un prisme coulisse dans une rainure de même forme (queue d’aronde, rail et patin). Exemples&nbsp;: coulisseau de machine-outil, tiroir.',
    cin: ['0', '0', '0', 'V_x', '0', '0'], sta: ['0', 'Y', 'Z', 'L', 'M', 'N'], val: 'en tout point',
    note: '1 ddl, 5 inconnues. Seul l’effort suivant la direction de glissement est nul ($X=0$).' },
  { id: 'hel', nom: 'Hélicoïdale', sous: 'd’axe $(A,\\vec x)$, de pas $p$', ddl: ['Rx', 'Tx'], n: 1, pt: 'A', lab: 'A',
    ctc: 'Une vis tourne dans un écrou&nbsp;: rotation et translation sont liées par le pas. Exemples&nbsp;: vis-écrou d’étau, vérin à vis, vis à billes.',
    cin: ['\\omega_x', '0', '0', 'V_x', '0', '0'], sta: ['X', 'Y', 'Z', 'L', 'M', 'N'], val: 'en tout point de l’axe $(A,\\vec x)$',
    extra: 'V_x=\\frac{p}{2\\pi}\\,\\omega_x\\qquad L=-\\frac{p}{2\\pi}\\,X\\qquad(\\text{pas à droite})',
    note: '1 seul ddl (la rotation entraîne la translation), donc 5 inconnues indépendantes&nbsp;: $L$ dépend de $X$.' },
  { id: 'pgl', nom: 'Pivot glissant', sous: 'd’axe $(A,\\vec x)$', ddl: ['Tx', 'Rx'], pt: 'A', lab: 'A',
    ctc: 'Un cylindre tourne et coulisse dans un alésage, sans arrêt en translation. Exemples&nbsp;: tige de vérin dans son palier, colonne de perceuse.',
    cin: ['\\omega_x', '0', '0', 'V_x', '0', '0'], sta: ['0', 'Y', 'Z', '0', 'M', 'N'], val: 'en tout point de l’axe $(A,\\vec x)$',
    note: '2 ddl, 4 inconnues&nbsp;: $X=0$ et $L=0$.' },
  { id: 'sdo', nom: 'Sphérique à doigt', sous: 'de centre O', ddl: ['Rx', 'Ry'], pt: 'O', lab: 'O',
    ctc: 'Une sphère dans une sphère creuse, plus un doigt qui glisse dans une rainure&nbsp;: ici, la rainure bloque la rotation autour de $\\vec z$. Exemples&nbsp;: levier de vitesses, manette.',
    cin: ['\\omega_x', '\\omega_y', '0', '0', '0', '0'], sta: ['X', 'Y', 'Z', '0', '0', 'N'], val: 'au centre O uniquement',
    note: '2 ddl, 4 inconnues&nbsp;: les trois efforts et le moment autour de l’axe bloqué.' },
  { id: 'rot', nom: 'Rotule', sous: '(ou sphérique) de centre O', ddl: ['Rx', 'Ry', 'Rz'], pt: 'O', lab: 'O',
    ctc: 'Une sphère tourne dans une sphère creuse. Exemples&nbsp;: rotule de direction, attache de remorque, pied d’appareil photo.',
    cin: ['\\omega_x', '\\omega_y', '\\omega_z', '0', '0', '0'], sta: ['X', 'Y', 'Z', '0', '0', '0'], val: 'au centre O uniquement',
    note: '3 ddl, 3 inconnues. En son centre, son torseur est un glisseur&nbsp;: une force passant par O.' },
  { id: 'apl', nom: 'Appui plan', sous: 'de normale $\\vec z$', ddl: ['Tx', 'Ty', 'Rz'], pt: '\\forall P', lab: 'O',
    ctc: 'Un plan posé sur un plan. Exemples&nbsp;: pièce bridée sur une table de machine, semelle sur un sol.',
    cin: ['0', '0', '\\omega_z', 'V_x', 'V_y', '0'], sta: ['0', '0', 'Z', 'L', 'M', '0'], val: 'en tout point',
    note: '3 ddl, 3 inconnues&nbsp;: l’effort normal et les deux moments qui empêchent de basculer.' },
  { id: 'lan', nom: 'Linéaire annulaire', sous: '(sphère-cylindre) de centre O, d’axe $(O,\\vec x)$', ddl: ['Tx', 'Rx', 'Ry', 'Rz'], pt: 'O', lab: 'O',
    ctc: 'Une sphère dans un cylindre. Exemple&nbsp;: roulement à billes monté libre en translation dans son logement.',
    cin: ['\\omega_x', '\\omega_y', '\\omega_z', 'V_x', '0', '0'], sta: ['0', 'Y', 'Z', '0', '0', '0'], val: 'au centre O uniquement',
    note: '4 ddl, 2 inconnues&nbsp;: les deux efforts perpendiculaires à l’axe.' },
  { id: 'lre', nom: 'Linéaire rectiligne', sous: '(cylindre-plan) de normale $\\vec z$, de ligne $(O,\\vec x)$', ddl: ['Tx', 'Ty', 'Rx', 'Rz'], pt: 'O', lab: 'O',
    ctc: 'Un cylindre posé sur un plan&nbsp;: contact sur une ligne. Exemples&nbsp;: rouleau sur un plan, galet de came.',
    cin: ['\\omega_x', '0', '\\omega_z', 'V_x', 'V_y', '0'], sta: ['0', '0', 'Z', '0', 'M', '0'], val: 'en tout point du plan $(O,\\vec x,\\vec z)$',
    note: '4 ddl, 2 inconnues&nbsp;: l’effort normal et le moment qui empêche de basculer autour de $\\vec y$.' },
  { id: 'pon', nom: 'Ponctuelle', sous: '(sphère-plan) de normale $(O,\\vec z)$', ddl: ['Tx', 'Ty', 'Rx', 'Ry', 'Rz'], pt: 'O', lab: 'O',
    ctc: 'Une sphère posée sur un plan&nbsp;: contact en un point. Exemples&nbsp;: bille sur un plan, pointe de palpeur, pied à bout sphérique.',
    cin: ['\\omega_x', '\\omega_y', '\\omega_z', 'V_x', 'V_y', '0'], sta: ['0', '0', 'Z', '0', '0', '0'], val: 'en tout point de la normale $(O,\\vec z)$',
    note: '5 ddl, 1 inconnue&nbsp;: l’effort normal au plan.' }
];
S.LI = LI;
const torsTex = (vals, cls, pt) => {
  const c = x => x === '0' ? '\\zz' : '\\htmlClass{' + cls + '}{' + x + '}';
  return '\\Tc{' + c(vals[0]) + ' & ' + c(vals[3]) + '\\\\ ' + c(vals[1]) + ' & ' + c(vals[4]) + '\\\\ ' + c(vals[2]) + ' & ' + c(vals[5]) + '}_{' + pt + '}';
};
S.torsTex = torsTex;
const inl = s => s.replace(/\$([^$]+)\$/g, (m, g) => K.tex(g));
S.inl = inl;

function liModels() {
  const T = THREE;
  const M1 = K.mat('steel', { metal: .3, rough: .45 }), M1t = K.mat('steel', { opacity: .32, side2: true, metal: .2 }), M1s = K.mat('steel', { side2: true, metal: .3 });
  const M2 = K.mat('part', { metal: .25, rough: .38 }), M2d = K.mat('part2', { metal: .2, rough: .45 }), Mb = K.mat('bati', { rough: .75, metal: .05 });
  const base = (g, z, sx = 3.4, sy = 2.4) => g.add(K.box(sx, sy, .16, Mb, 0, 0, z - .08));
  const hemi = r => { const g = new T.SphereGeometry(r, 36, 18, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2); g.rotateX(Math.PI / 2); return g; };
  const lever = (g, x, z0, h = .7) => { g.add(K.box(.13, .13, h, M2d, x, 0, z0 + h / 2)); g.add(K.ball(.12, M2d, x, 0, z0 + h + .05)); };
  class Helix extends T.Curve {
    constructor(r, p, L) { super(); this.r = r; this.p = p; this.L = L; }
    getPoint(t, o = new T.Vector3()) { const x = -this.L / 2 + t * this.L, a = 2 * Math.PI * x / this.p; return o.set(x, this.r * Math.cos(a), this.r * Math.sin(a)); }
  }
  const stripe = (() => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d');
    for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#f2f5fa' : '#6f9ad8'; x.fillRect(i * 32, 0, 32, 128); }
    const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; return t;
  })();
  const B = {
    enc(g1, g2) {
      base(g1, -.5, 3, 2.2); g1.add(K.box(2.4, 1.6, .5, M1, 0, 0, -.25));
      g2.add(K.box(1.5, 1.0, .7, M2, 0, 0, .35));
      for (const [x, y] of [[-.55, -.32], [.55, -.32], [-.55, .32], [.55, .32]]) g2.add(K.cylZ(.1, .12, M2d, x, y, .76, 6));
    },
    piv(g1, g2) {
      base(g1, -.9); g1.add(K.box(.9, 1.1, 1.4, M1t, 0, 0, -.2)); g1.add(K.cylX(.33, .9, M1s, 0, 0, 0, 40, true));
      g2.add(K.cylX(.3, 3.6, M2)); g2.add(K.cylX(.42, .1, M2, .52)); g2.add(K.cylX(.42, .1, M2, -.52));
      lever(g2, 1.45, .25);
    },
    gli(g1, g2) {
      base(g1, -.65, 3.8, 2.2); g1.add(K.box(3.6, .6, .55, M1, 0, 0, -.375));
      g2.add(K.box(1.1, 1.0, .2, M2, 0, 0, 0)); g2.add(K.box(1.1, .14, .42, M2, 0, .39, -.21)); g2.add(K.box(1.1, .14, .42, M2, 0, -.39, -.21));
      g2.add(K.box(.3, .3, .3, M2d, 0, 0, .25));
    },
    hel(g1, g2) {
      base(g1, -.9); g1.add(K.box(.8, 1.0, 1.4, M1t, 0, 0, -.2)); g1.add(K.cylX(.31, .8, M1s, 0, 0, 0, 40, true));
      g2.add(K.cylX(.24, 3.6, M2)); g2.add(new T.Mesh(new T.TubeGeometry(new Helix(.27, .25, 3.4), 700, .045, 6, false), M2));
      lever(g2, 1.9, .2);
    },
    pgl(g1, g2) {
      base(g1, -.9); g1.add(K.box(1.4, 1.1, 1.4, M1t, 0, 0, -.2)); g1.add(K.cylX(.33, 1.4, M1s, 0, 0, 0, 40, true));
      g2.add(K.cylX(.3, 3.6, M2)); lever(g2, 1.6, .25);
    },
    sdo(g1, g2) {
      base(g1, -.98); g1.add(K.box(1.2, 1.2, .35, M1, 0, 0, -.8)); g1.add(new T.Mesh(hemi(.6), M1t));
      g1.add(K.box(.75, .05, 1.0, M1, .98, .115, 0)); g1.add(K.box(.75, .05, 1.0, M1, .98, -.115, 0));
      g1.add(K.box(.06, .28, 1.0, M1, 1.38, 0, 0)); g1.add(K.box(.24, .24, .48, M1, 1.38, 0, -.74));
      g2.add(K.ball(.55, M2)); g2.add(K.cylX(.065, .85, M2d, .9)); g2.add(K.cylZ(.1, .9, M2, 0, 0, .95)); g2.add(K.ball(.14, M2d, 0, 0, 1.45));
    },
    rot(g1, g2) {
      base(g1, -.98); g1.add(K.box(1.2, 1.2, .35, M1, 0, 0, -.8)); g1.add(new T.Mesh(hemi(.6), M1t));
      g2.add(K.ball(.55, M2)); g2.add(K.cylZ(.1, .9, M2, 0, 0, .95)); g2.add(K.ball(.14, M2d, 0, 0, 1.45)); g2.add(K.box(.5, .08, .08, M2d, .27, 0, 1.3));
    },
    apl(g1, g2) {
      g1.add(K.box(3.6, 2.6, .2, M1, 0, 0, -.1));
      g2.add(K.box(1.3, .9, .5, M2, 0, 0, .25)); g2.add(K.box(.4, .18, .1, M2d, .35, 0, .55)); g2.add(K.cylZ(.12, .1, M2d, -.35, 0, .55));
    },
    lan(g1, g2) {
      base(g1, -1.0); g1.add(K.cylX(.52, 2.2, M1t, 0, 0, 0, 48, true));
      for (const x of [-1.1, 1.1]) { const r = new T.Mesh(new T.TorusGeometry(.52, .035, 8, 48), M1); r.rotation.y = Math.PI / 2; r.position.x = x; g1.add(r); }
      g1.add(K.box(.4, .7, .5, M1, -.8, 0, -.74)); g1.add(K.box(.4, .7, .5, M1, .8, 0, -.74));
      g2.add(K.cylX(.14, 3.6, M2)); g2.add(K.ball(.5, M2)); lever(g2, 1.75, .12, .5);
    },
    lre(g1, g2, ax) {
      g1.add(K.box(3.6, 2.6, .2, M1, 0, 0, -.1));
      const sp = new T.Group(); sp.position.z = .4; g2.add(sp); ax.sp = sp;
      sp.add(K.cylX(.4, 2.0, M2));
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; sp.add(K.box(2.02, .05, .05, M2d, 0, .4 * Math.cos(a), .4 * Math.sin(a))); }
      sp.add(K.box(.02, .7, .06, M2d, 1.01, 0, 0)); sp.add(K.box(.02, .06, .7, M2d, 1.01, 0, 0));
    },
    pon(g1, g2, ax) {
      g1.add(K.box(3.6, 2.6, .2, M1, 0, 0, -.1));
      const sp = new T.Group(); sp.position.z = .45; g2.add(sp); ax.sp = sp;
      const b = new T.Mesh(K.geo.sph, new T.MeshStandardMaterial({ map: stripe, roughness: .45, metalness: .1 })); b.scale.setScalar(.45); sp.add(b);
    }
  };
  const MV = {
    enc: [],
    piv: [{ k: 'Rx', f: (g, s) => { g.rotation.x = s * 1.1; } }],
    gli: [{ k: 'Tx', f: (g, s) => { g.position.x = s * 1.1; } }],
    hel: [{ k: 'Rx + Tx', f: (g, s) => { const a = s * Math.PI * 1.5; g.rotation.x = a; g.position.x = .25 * a / (2 * Math.PI); } }],
    pgl: [{ k: 'Tx', f: (g, s) => { g.position.x = s * .75; } }, { k: 'Rx', f: (g, s) => { g.rotation.x = s * 1.1; } }, { k: 'Tx + Rx', f: (g, s) => { g.position.x = s * .75; g.rotation.x = s * 1.1; } }],
    sdo: [{ k: 'Rx', f: (g, s) => { g.rotation.x = s * .55; } }, { k: 'Ry', f: (g, s) => { g.rotation.y = s * .32; } }],
    rot: [{ k: 'Rx', f: (g, s) => { g.rotation.x = s * .5; } }, { k: 'Ry', f: (g, s) => { g.rotation.y = s * .5; } }, { k: 'Rz', f: (g, s) => { g.rotation.z = s * 1.3; } }],
    apl: [{ k: 'Tx', f: (g, s) => { g.position.x = s * .9; } }, { k: 'Ty', f: (g, s) => { g.position.y = s * .65; } }, { k: 'Rz', f: (g, s) => { g.rotation.z = s * .9; } }],
    lan: [{ k: 'Tx', f: (g, s) => { g.position.x = s * .55; } }, { k: 'Rx', f: (g, s) => { g.rotation.x = s * 1.1; } }, { k: 'Ry', f: (g, s) => { g.rotation.y = s * .2; } }, { k: 'Rz', f: (g, s) => { g.rotation.z = s * .2; } }],
    lre: [{ k: 'Tx', f: (g, s) => { g.position.x = s * .8; } }, { k: 'Ty', f: (g, s) => { g.position.y = s * .6; } }, { k: 'Rx', f: (g, s, ax) => { const a = s * 1.3; ax.sp.rotation.x = a; g.position.y = -.4 * a; } }, { k: 'Rz', f: (g, s) => { g.rotation.z = s * .8; } }],
    pon: [{ k: 'Tx', f: (g, s) => { g.position.x = s * .8; } }, { k: 'Ty', f: (g, s) => { g.position.y = s * .6; } }, { k: 'Rx', f: (g, s, ax) => { const a = s * 1.4; ax.sp.rotation.x = a; g.position.y = -.45 * a; } }, { k: 'Ry', f: (g, s, ax) => { const a = s * 1.4; ax.sp.rotation.y = a; g.position.x = .45 * a; } }, { k: 'Rz', f: (g, s, ax) => { ax.sp.rotation.z = s * 1.4; } }]
  };
  return { B, MV };
}

S.liModels = liModels;
S.li = el => {
  const T = THREE;
  const v = new K.View(el, { up: 'z', target: [.25, 0, .05], az: -1.05, elev: .42, dist: 9.6, aspect: 1.35, anim: true });
  const { B, MV } = liModels();
  K.axes(v, { len: 1.75, top: true });
  const lO = new K.Label(v, 'A', 'pt big').at(V3(), -16, 18);
  const built = {};
  let cur = null, lock = null, shown = -2, onStep = null;
  const get = id => {
    if (built[id]) return built[id];
    const g = new T.Group(), g1 = new T.Group(), g2 = new T.Group(), ax = {};
    g.add(g1, g2); B[id](g1, g2, ax); v.add(g);
    return (built[id] = { g, g2, ax, mv: MV[id] });
  };
  const reset = b => { b.g2.position.set(0, 0, 0); b.g2.rotation.set(0, 0, 0); if (b.ax.sp) b.ax.sp.rotation.set(0, 0, 0); };
  v.o.update = t => {
    if (!cur) return;
    reset(cur);
    const n = cur.mv.length;
    if (!n) { if (shown !== -1) { shown = -1; onStep && onStep(-1); } return; }
    const P = 2.6, k = lock != null ? lock : Math.floor(t / P) % n, s = Math.sin(2 * Math.PI * ((t % P) / P));
    cur.mv[k].f(cur.g2, K.reduce ? .6 : s, cur.ax);
    if (k !== shown) { shown = k; onStep && onStep(k); }
  };
  return {
    show(i) {
      const L = LI[i];
      Object.values(built).forEach(b => { b.g.visible = false; });
      cur = get(L.id); cur.g.visible = true; lock = null; shown = -2; v.t = 0;
      lO.set(L.lab);
      v.dirty = true;
    },
    lock(k) { lock = k; shown = -2; v.t = 0; v.dirty = true; },
    onStep(f) { onStep = f; },
    moves(i) { return (MV0[LI[i].id] || []).map(m => m.k); }
  };
};
const MV0 = { enc: [], piv: [{ k: 'Rx' }], gli: [{ k: 'Tx' }], hel: [{ k: 'Rx + Tx' }], pgl: [{ k: 'Tx' }, { k: 'Rx' }, { k: 'Tx + Rx' }], sdo: [{ k: 'Rx' }, { k: 'Ry' }], rot: [{ k: 'Rx' }, { k: 'Ry' }, { k: 'Rz' }], apl: [{ k: 'Tx' }, { k: 'Ty' }, { k: 'Rz' }], lan: [{ k: 'Tx' }, { k: 'Rx' }, { k: 'Ry' }, { k: 'Rz' }], lre: [{ k: 'Tx' }, { k: 'Ty' }, { k: 'Rx' }, { k: 'Rz' }], pon: [{ k: 'Tx' }, { k: 'Ty' }, { k: 'Rx' }, { k: 'Ry' }, { k: 'Rz' }] };
const MOTXT = k => k.split(' + ').map(m => (m[0] === 'T' ? 'translation suivant ' : 'rotation autour de ') + m[1]).join(' + ');

S.labLi = () => {
  const sc = mount('v-li', S.li);
  const pick = $('li-pick'), chips = $('li-ddl'), cap = $('li-cap');
  pick.innerHTML = LI.map((L, i) => '<button class="seg" data-i="' + i + '" aria-pressed="' + (i === 1) + '">' + L.nom + '</button>').join('');
  let cur = 1;
  const moves = i => MV0[LI[i].id].map(m => m.k);
  const paintChips = k => {
    const mv = moves(cur), act = k >= 0 && mv[k] ? mv[k].split(' + ') : [];
    chips.querySelectorAll('.chip').forEach(c => c.classList.toggle('go', act.includes(c.dataset.d)));
    cap.textContent = k >= 0 && mv[k] ? 'Mouvement montré : ' + MOTXT(mv[k]) + (LI[cur].id === 'hel' ? ' (liés par le pas)' : '') : (mv.length ? '' : 'Aucun mouvement possible');
  };
  const show = i => {
    cur = i; const L = LI[i];
    $('li-nom').innerHTML = L.nom + ' <span style="font-weight:600;font-size:.75em;color:var(--mute)">' + inl(L.sous) + '</span>';
    $('li-ctc').innerHTML = inl(L.ctc);
    chips.innerHTML = ['Tx', 'Ty', 'Tz', 'Rx', 'Ry', 'Rz'].map(d => {
      const on = L.ddl.includes(d);
      return '<button class="chip' + (on ? ' on' : '') + '" data-d="' + d + '"' + (on ? '' : ' disabled') + ' aria-label="' + (d[0] === 'T' ? 'translation suivant ' : 'rotation autour de ') + d[1] + (on ? ', possible' : ', bloquée') + '">' + d[0] + '<sub>' + d[1] + '</sub></button>';
    }).join('');
    K.put($('li-cin'), torsTex(L.cin, 'cV', L.pt), true);
    K.put($('li-sta'), torsTex(L.sta, 'cF', L.pt), true);
    $('li-val').innerHTML = '<b>Forme valable&nbsp;:</b> ' + inl(L.val) + (L.extra ? '<br>' + K.tex(L.extra) : '');
    $('li-note').innerHTML = inl(L.note);
    if (sc) sc.show(i); else paintChips(-1);
  };
  if (sc) sc.onStep(paintChips);
  pick.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; press(pick, b); show(+b.dataset.i); });
  chips.addEventListener('click', e => {
    const b = e.target.closest('.chip.on'); if (!b || !sc) return;
    const mv = moves(cur), k = mv.findIndex(m => m.split(' + ').includes(b.dataset.d));
    if (k >= 0) sc.lock(k);
  });
  show(1);
  /* tableau de référence */
  const tb = document.querySelector('#li-tab tbody');
  tb.innerHTML = LI.map(L => '<tr><td><b>' + L.nom + '</b><br><span style="font-size:15px;color:var(--mute)">' + inl(L.sous) + '</span></td><td style="text-align:center">' + (L.n ?? L.ddl.length) + (L.id === 'hel' ? '<br><span style="font-size:13px;color:var(--mute)">R<sub>x</sub> et T<sub>x</sub> liés</span>' : '') + '</td><td>' + K.tex(torsTex(L.cin, 'cV', L.pt)) + '</td><td>' + K.tex(torsTex(L.sta, 'cF', L.pt)) + (L.extra ? '<br><span style="font-size:14px">' + K.tex('L=-\\frac{p}{2\\pi}X') + '</span>' : '') + '</td><td style="white-space:normal;min-width:150px">' + inl(L.val) + '</td></tr>').join('');
};

/* ======================= poutre (PFS et cohésion) ======================= */
function beamRig(v) {
  const M1 = K.mat('steel', { metal: .3, rough: .45 }), Mb = K.mat('bati', { rough: .8, metal: .05 }), Mp = K.mat('part', { metal: .2, rough: .4 });
  v.add(K.box(6.4, .3, 1.5, Mb, 2.2, -.75, 0));
  const h = K.hatch(6.4, .3); h.position.set(2.2, -.75, .752); v.add(h);
  v.add(K.box(.75, .1, .75, M1, 0, -.55, 0));
  v.add(K.box(.42, .62, .07, M1, 0, -.2, .245)); v.add(K.box(.42, .62, .07, M1, 0, -.2, -.245));
  v.add(K.cylZ(.06, .64, M1, 0, 0, 0));
  v.add(K.box(.5, .25, .5, M1, 4.4, -.475, 0)); v.add(K.ball(.12, M1, 4.4, -.23, 0));
  const left = K.box(1, .22, .4, Mp), right = K.box(1, .22, .4, Mp); v.add(left, right);
  const sh = K.blob(5.4, 1.3, false, -.598, .18); sh.position.x = 2.2; v.add(sh);
  return {
    split(xs) {
      const a0 = -.2, b1 = 4.6, g = .07;
      if (xs == null) { left.scale.x = b1 - a0; left.position.x = (a0 + b1) / 2; right.visible = false; return; }
      const l1 = Math.max(xs - g - a0, .01), r0 = xs + g;
      left.scale.x = l1; left.position.x = a0 + l1 / 2;
      right.visible = true; right.scale.x = Math.max(b1 - r0, .01); right.position.x = r0 + (b1 - r0) / 2;
    }
  };
}
function Cote(v) {
  const T = THREE, lm = K.mat('mute', { line: true }), cm = K.mat('mute');
  const ln = K.line([V3(), V3(1, 0, 0)], lm), e1 = K.line([V3(), V3(0, 1, 0)], lm), e2 = K.line([V3(), V3(0, 1, 0)], lm);
  const c1 = new T.Mesh(K.geo.cone, cm), c2 = new T.Mesh(K.geo.cone, cm);
  [c1, c2].forEach(c => c.scale.set(.035, .13, .035));
  v.add(ln, e1, e2, c1, c2);
  const lb = new K.Label(v, '', 'cote');
  return (p1, p2, txt, f1, f2) => {
    K.setLine(ln, [p1, p2]);
    K.setLine(e1, [f1, p1.clone().add(V3(0, .1, 0))]); K.setLine(e2, [f2, p2.clone().add(V3(0, .1, 0))]);
    const d = p2.clone().sub(p1), L = d.length(), vis = L > .3;
    ln.visible = e2.visible = L > .02; c1.visible = c2.visible = vis;
    if (L > 1e-6) {
      d.divideScalar(L);
      c1.position.copy(p1).addScaledVector(d, .13); c1.quaternion.setFromUnitVectors(K.UP, d.clone().negate());
      c2.position.copy(p2).addScaledVector(d, -.13); c2.quaternion.setFromUnitVectors(K.UP, d);
    }
    lb.set(txt).show(L > .02).at(p1.clone().add(p2).multiplyScalar(.5), 0, -12);
  };
}
const BL = 2, BK = 2.2;
S.bm = el => {
  const v = new K.View(el, { up: 'y', target: [2.2, .2, 0], az: .32, elev: .2, dist: 8.4, aspect: 1.6 });
  const rig = beamRig(v); rig.split(null);
  const mF = K.mat('F');
  const aF = new K.Arrow(mF, { r: .042, hr: .105, hl: .27 }), aA = new K.Arrow(mF, { r: .042, hr: .105, hl: .27 }), aB = new K.Arrow(mF, { r: .042, hr: .105, hl: .27 });
  v.top(aF.g, aA.g, aB.g);
  const ink = K.mat('ink'), dA = K.dot(ink), dB = K.dot(ink), dC = K.dot(ink);
  dA.position.set(0, 0, 0); dB.position.set(4.4, -.11, 0); v.top(dA, dB, dC);
  new K.Label(v, 'A', 'pt big').at(V3(0, 0, 0), -20, -14);
  new K.Label(v, 'B', 'pt big').at(V3(4.4, -.11, 0), 20, -14);
  const lC = new K.Label(v, 'C', 'pt big'), lF = new K.Label(v, '', 'cF'), lA = new K.Label(v, '', 'cF'), lB = new K.Label(v, '', 'cF');
  const ca = Cote(v), cL = Cote(v);
  const fs = .0006;
  return {
    set(a, F) {
      const xc = a * BK, YB = a * F / BL, YA = F - YB;
      aF.set(V3(xc, .11, 0), V3(0, -F * fs, 0), true);
      aA.set(V3(0, 0, 0), V3(0, YA * fs, 0), true);
      aB.set(V3(4.4, -.11, 0), V3(0, YB * fs, 0), true);
      dC.position.set(xc, .11, 0);
      lC.at(V3(xc, .11, 0), 16, 14);
      lF.set(K.tex('\\vec F') + ' ' + fr(F, 0) + ' N').at(V3(xc, .11 + F * fs * .5, 0), a > 1 ? -58 : 58, 0);
      lA.set(K.tex('Y_A') + ' = ' + fr(YA, 0) + ' N').show(YA > 1).at(V3(0, -YA * fs - .1, .3), 6, 12);
      lB.set(K.tex('Y_B') + ' = ' + fr(YB, 0) + ' N').show(YB > 1).at(V3(4.4, -.11 - YB * fs - .1, .3), -6, 12);
      ca(V3(0, .62, 0), V3(xc, .62, 0), 'a = ' + fr(a, 2) + ' m', V3(0, .14, 0), V3(xc, .14, 0));
      cL(V3(0, 1.05, 0), V3(4.4, 1.05, 0), 'L = 2 m', V3(0, .14, 0), V3(4.4, .14, 0));
      v.dirty = true;
    }
  };
};
S.labBm = () => {
  const sc = mount('v-bm', S.bm);
  const ia = $('b-a'), iF = $('b-F'), res = $('b-res'), st = $('b-steps');
  st.innerHTML = '<div><p><b>1. Bilan des actions extérieures sur la poutre</b> (en N)</p><div id="b-s1"></div></div><div><p><b>2. Transport en A</b>, le point aux deux inconnues</p><div id="b-s2"></div></div><div><p><b>3. PFS en A</b>, ligne par ligne</p><div id="b-s3"></div></div><div><p><b>4. Vérification</b></p><div id="b-s4"></div></div>';
  const upd = () => {
    const a = +ia.value, F = +iF.value, YB = a * F / BL, YA = F - YB, mF = tx(F, 0);
    $('o-ba').textContent = fr(a, 2) + ' m'; $('o-bF').textContent = fr(F, 0) + ' N';
    K.put($('b-s1'), '\\{\\T_A\\}=\\Tc{X_A & \\nd\\\\ Y_A & \\nd\\\\ \\nd & 0}_A\\quad\\{\\T_B\\}=\\Tc{0 & \\nd\\\\ Y_B & \\nd\\\\ \\nd & 0}_B\\quad\\{\\T_C\\}=\\Tc{0 & \\nd\\\\ -' + mF + ' & \\nd\\\\ \\nd & 0}_C', true);
    K.put($('b-s2'), '\\begin{aligned}\\vec M_A(\\T_B)&=\\vect{AB}\\wedge\\vec R_B=(2\\,\\vec x)\\wedge(Y_B\\,\\vec y)=2\\,Y_B\\,\\vec z\\\\ \\vec M_A(\\T_C)&=\\vect{AC}\\wedge\\vec R_C=(' + tx(a, 2) + '\\,\\vec x)\\wedge(-' + mF + '\\,\\vec y)=' + tx(-a * F, 1) + '\\,\\vec z\\end{aligned}', true);
    K.put($('b-s3'), '\\begin{aligned}\\text{sur }\\vec x&:\\ X_A=0\\\\ \\text{sur }\\vec y&:\\ Y_A+Y_B-' + mF + '=0\\\\ \\text{moments sur }\\vec z&:\\ 2\\,Y_B' + (a * F > 0 ? '-' + tx(a * F, 1) : '') + '=0\\end{aligned}', true);
    K.put($('b-s4'), 'Y_A+Y_B=' + tx(YA, 1) + '+' + tx(YB, 1) + '=' + mF + '\\ \\text{N}=F', true);
    K.put(res, '\\begin{aligned}Y_B&=\\frac{a\\,F}{L}=\\frac{' + tx(a, 2) + '\\times' + mF + '}{2}=\\cF{' + tx(YB, 1) + '}\\ \\text{N}\\\\ Y_A&=F-Y_B=\\cF{' + tx(YA, 1) + '}\\ \\text{N}\\\\ X_A&=0\\end{aligned}', true);
    if (sc) sc.set(a, F);
  };
  ia.addEventListener('input', upd); iF.addEventListener('input', upd); upd();
};

/* ======================= arbre de treuil (exercice 3D) ======================= */
S.ar = el => {
  const T = THREE;
  const v = new K.View(el, { up: 'z', target: [1.55, 0, -.4], az: -1.05, elev: .36, dist: 8.6, aspect: 1.6 });
  const M1 = K.mat('steel', { metal: .3, rough: .45 }), M1t = K.mat('steel', { opacity: .35, side2: true }), M2 = K.mat('part', { metal: .25, rough: .38 }), M2d = K.mat('part2', { metal: .2, rough: .45 }), Mb = K.mat('bati', { rough: .8, metal: .05 }), Mk = K.mat('hatch', { rough: .9, metal: 0 });
  const zG = -1.5;
  v.add(K.box(5.4, 2.6, .14, Mb, 1.6, 0, zG - .07));
  v.add(K.cylX(.12, 3.25, M2, 1.225, 0, 0));
  for (const x of [0, 2]) {
    v.add(K.ball(.2, M2, x, 0, 0));
    v.add(K.cylX(.3, x ? .5 : .34, M1t, x, 0, 0, 40, true));
    v.add(K.box(.34, .7, 1.2, M1, x, 0, zG + .6));
  }
  v.add(K.cylX(.4, .5, M2d, .8, 0, 0, 48)); v.add(K.cylX(.46, .05, M2d, .53, 0, 0, 48)); v.add(K.cylX(.46, .05, M2d, 1.07, 0, 0, 48));
  v.add(K.cylZ(.02, .86, Mk, .8, .4, -.43));
  v.add(K.box(.5, .5, .4, Mk, .8, .4, -1.06));
  v.add(K.cylX(.22, .1, M1, 2.85, 0, 0)); v.add(K.cylX(.38, .9, M1, 3.4, 0, 0, 40)); v.add(K.box(.7, .6, .34, M1, 3.4, 0, -.55)); v.add(K.box(.3, .3, .78, M1, 3.4, 0, zG + .39));
  v.add(K.blob(4.6, 1.6, true, zG + .005, .16));
  K.axes(v, { len: .6, top: true, at: V3(-.75, -1.05, -1.42) });
  const mF = K.mat('F'), mM = K.mat('M');
  const aF = new K.Arrow(mF, { r: .04, hr: .1, hl: .26 }), aZA = new K.Arrow(mF, { r: .04, hr: .1, hl: .26 }), aZB = new K.Arrow(mF, { r: .04, hr: .1, hl: .26 });
  const aC = new K.Arrow(mM, { dbl: true, r: .04, hr: .1, hl: .22 }), cC = new K.Curl(mM, .42, .028);
  v.top(aF.g, aZA.g, aZB.g, aC.g, cC.g);
  const D = V3(.8, .4, 0), fs = 1.3 / 1500;
  aF.set(D, V3(0, 0, -1500 * fs));
  aC.set(V3(2.42, 0, 0), V3(.75, 0, 0)); cC.set(V3(2.5, 0, 0), V3(1, 0, 0));
  aZA.set(V3(0, 0, -.2), V3(0, 0, 900 * fs), true); aZB.set(V3(2, 0, -.2), V3(0, 0, 600 * fs), true);
  const ink = K.mat('ink');
  for (const p of [V3(0, 0, 0), V3(2, 0, 0), V3(.8, 0, 0), D]) { const d = K.dot(ink, .05); d.position.copy(p); v.top(d); }
  new K.Label(v, 'A', 'pt big').at(V3(0, 0, 0), -18, -16);
  new K.Label(v, 'B', 'pt big').at(V3(2, 0, 0), 16, -16);
  new K.Label(v, 'C', 'pt big').at(V3(.8, 0, 0), -26, 18);
  new K.Label(v, 'D', 'pt big').at(D, 16, -10);
  new K.Label(v, K.tex('\\vec F') + ' 1 500 N', 'cF').at(V3(.8, .4, -.7), -66, 8);
  new K.Label(v, K.tex('C_m'), 'cM big').at(V3(2.55, 0, .62));
  const lA = new K.Label(v, K.tex('Z_A') + ' = 900 N', 'cF'), lB = new K.Label(v, K.tex('Z_B') + ' = 600 N', 'cF');
  lA.at(V3(0, 0, -.2 - 900 * fs * .5), -66, 0); lB.at(V3(2, 0, -.2 - 600 * fs * .5), 66, 0);
  return {
    sol(b) { aZA.show(b); aZB.show(b); lA.show(b); lB.show(b); v.dirty = true; }
  };
};
S.labAr = () => {
  const sc = mount('v-ar', S.ar), cb = $('ar-sol');
  const upd = () => { if (sc) sc.sol(cb.checked); };
  cb.addEventListener('change', upd); upd();
};

/* ======================= roue (cinématique) ======================= */
S.rw = el => {
  const T = THREE;
  const v = new K.View(el, { up: 'y', target: [0, .95, 0], az: .42, elev: .2, dist: 9.2, aspect: 1.6, anim: true });
  const Mb = K.mat('bati', { rough: .8, metal: .05 }), M2 = K.mat('part', { metal: .2, rough: .4 }), M2t = K.mat('part', { opacity: .3, side2: true }), Mk = K.mat('hatch', { rough: .9 });
  v.add(K.box(9, .25, 1.6, Mb, 0, -.125, 0));
  const hh = K.hatch(9, .25); hh.position.set(0, -.125, .802); v.add(hh);
  for (let x = -4; x <= 4; x++) v.add(K.box(.04, .01, 1.6, K.mat('grid'), x, .006, 0));
  const R = 1, wheel = new T.Group(); v.add(wheel);
  const sp = new T.Group(); wheel.add(sp);
  sp.add(new T.Mesh(new T.TorusGeometry(R - .08, .08, 14, 64), Mk));
  sp.add(K.cylZ(R - .14, .1, M2t, 0, 0, 0, 64));
  for (let i = 0; i < 6; i++) { const s = K.box(.06, R - .2, .06, M2, 0, 0, 0); s.geometry.translate(0, (R - .2) / 2, 0); s.rotation.z = i * Math.PI / 3; sp.add(s); }
  sp.add(K.cylZ(.13, .3, M2));
  const mk = K.ball(.08, K.mat('W')); mk.position.set(0, R - .08, .1); sp.add(mk);
  const shadow = K.blob(2.6, 1.1, false, .004, .2); v.add(shadow);
  const trail = K.line([V3(), V3()], K.mat('W', { line: true, opacity: .8 })); v.add(trail);
  const mV = K.mat('V'), arrs = [], ang = [];
  for (let i = 0; i < 8; i++) { ang.push(-Math.PI / 2 + i * Math.PI / 4); const a = new K.Arrow(mV, { r: .03, hr: .08, hl: .2 }); arrs.push(a); v.top(a.g); }
  const aO = new K.Arrow(mV, { r: .035, hr: .09, hl: .22 }); v.top(aO.g);
  const aW = new K.Arrow(K.mat('W'), { r: .035, hr: .09, hl: .22 }), cW = new K.Curl(K.mat('W'), .34, .024); v.top(aW.g, cW.g);
  const ink = K.mat('ink'), dO = K.dot(ink), dI = K.dot(ink), dT = K.dot(ink); v.top(dO, dI, dT);
  const lO = new K.Label(v, 'O', 'pt big'), lI = new K.Label(v, 'I', 'pt big'), lT = new K.Label(v, 'T', 'pt big');
  const lVO = new K.Label(v, K.tex('\\vec V_O'), 'cV'), lVT = new K.Label(v, '', 'cV big'), lVI = new K.Label(v, '', 'cV'), lW = new K.Label(v, K.tex('\\vec\\Omega'), 'cW');
  const vs = 1.1, ks = .42;
  let mode = 'roul', showTrail = true, hist = [], lastX = 0, phi = 0;
  v.o.update = (t, dt) => {
    const w = mode === 'trans' ? 0 : vs / R, vO = mode === 'rot' ? 0 : vs;
    let x = mode === 'rot' ? 0 : ((t * vs) % 7) - 3.5;
    if (mode === 'roul') phi = -(x + 3.5) / R; else if (mode === 'rot') phi = -t * vs / R;
    if (x < lastX - 1) hist = [];
    lastX = x;
    wheel.position.set(x, R, 0); sp.rotation.z = phi; shadow.position.x = x;
    const O = V3(x, R, 0);
    aO.set(O, V3(vO * ks, 0, 0));
    ang.forEach((a, i) => {
      const rx = R * Math.cos(a), ry = R * Math.sin(a), Vp = V3(vO + ry * w, -rx * w, 0);
      arrs[i].set(V3(x + rx, R + ry, 0), Vp.multiplyScalar(ks));
    });
    aW.set(O.clone().add(V3(0, 0, .16)), V3(0, 0, -w * .75)); aW.show(w > 0);
    cW.set(O.clone().add(V3(0, 0, .17)), V3(0, 0, -1)); cW.show(w > 0);
    dO.position.copy(O); dI.position.set(x, 0, 0); dT.position.set(x, 2 * R, 0);
    lO.at(O, -16, 14); lI.at(V3(x, 0, 0), -14, 16); lT.at(V3(x, 2 * R, 0), -16, -12);
    lVO.show(vO > 0).at(O.clone().add(V3(vO * ks + .25, 0, 0)), 0, 12);
    const vT = vO + R * w, vI = vO - R * w;
    lVT.set(K.tex('\\vec V_T') + ' ' + (mode === 'roul' ? '= 2' + K.tex('\\vec V_O') : '')).show(vT > 0).at(V3(x + vT * ks + .3, 2 * R, 0));
    lVI.set(mode === 'roul' ? K.tex('\\vec V_I=\\vec 0') : K.tex('\\vec V_I')).at(V3(x + Math.min(vI * ks, 0) - .15, -.05, 0), mode === 'roul' ? 0 : -30, 22);
    lW.show(w > 0).at(O.clone().add(V3(0, 0, -.9)), 22, 0);
    const mw = V3(0, R - .08, .1).applyAxisAngle(V3(0, 0, 1), phi).add(O);
    if (showTrail && mode === 'roul') { hist.push(mw); if (hist.length > 400) hist.shift(); }
    trail.visible = showTrail && mode === 'roul' && hist.length > 2;
    if (trail.visible) K.setLine(trail, hist);
  };
  return {
    mode(m) { mode = m; hist = []; v.t = 0; lastX = -9; v.dirty = true; },
    trail(b) { showTrail = b; hist = []; v.dirty = true; }
  };
};
S.labRw = () => {
  const sc = mount('v-rw', S.rw), box = $('rw-mode'), tr = $('rw-tr'), out = $('rw-out'), cap = $('rw-cap');
  const D = {
    roul: { cap: 'Roulement sans glissement : le point de contact I est immobile', t: ['\\vec\\Omega=-\\frac{V_O}{R}\\,\\vec z=-4\\,\\vec z\\ \\text{rad/s}', '\\vec V_T=\\vec V_O+\\vect{TO}\\wedge\\vec\\Omega=1{,}2\\,\\vec x+(-0{,}3\\,\\vec y)\\wedge(-4\\,\\vec z)=2{,}4\\,\\vec x', '\\vec V_I=1{,}2\\,\\vec x+(0{,}3\\,\\vec y)\\wedge(-4\\,\\vec z)=1{,}2\\,\\vec x-1{,}2\\,\\vec x=\\vec 0'], p: 'Le haut de la roue va deux fois plus vite que le centre, le point de contact est à l’arrêt. Toutes les vitesses sont perpendiculaires à la droite qui les relie à I&nbsp;: à cet instant, la roue tourne autour de I. Un point de la jante décrit une cycloïde.' },
    trans: { cap: 'Translation seule : la roue glisse sans tourner', t: ['\\vec\\Omega=\\vec 0', '\\vec V_T=\\vec V_I=\\vec V_O=1{,}2\\,\\vec x\\ \\text{m/s}'], p: 'Sans rotation, la formule de transport n’ajoute rien&nbsp;: tous les points ont la même vitesse. C’est une roue bloquée qui dérape.' },
    rot: { cap: 'Rotation seule : la roue patine sur place', t: ['\\vec V_O=\\vec 0,\\quad\\vec\\Omega=-4\\,\\vec z\\ \\text{rad/s}', '\\vec V_T=(-0{,}3\\,\\vec y)\\wedge(-4\\,\\vec z)=1{,}2\\,\\vec x', '\\vec V_I=(0{,}3\\,\\vec y)\\wedge(-4\\,\\vec z)=-1{,}2\\,\\vec x'], p: 'Le centre est fixe. Les vitesses sont tangentes à la jante et proportionnelles au rayon&nbsp;: $V=R\\,\\omega$. Le point de contact glisse vers l’arrière.' }
  };
  const set = m => {
    const d = D[m]; cap.textContent = d.cap;
    out.innerHTML = '<p style="font-size:15px;color:var(--mute)">Exemple&nbsp;: rayon R = 0,3 m, vitesse du centre 1,2 m/s.</p>' + d.t.map(s => '<p>' + K.tex(s) + '</p>').join('') + '<p>' + inl(d.p) + '</p>';
    if (sc) sc.mode(m);
  };
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; press(box, b); set(b.dataset.m); });
  tr.addEventListener('change', () => { if (sc) sc.trail(tr.checked); });
  set('roul');
};

/* ======================= cohésion ======================= */
S.co = el => {
  const v = new K.View(el, { up: 'y', target: [2.2, .15, 0], az: .3, elev: .2, dist: 8.2, aspect: 1.75 });
  const rig = beamRig(v);
  const mF = K.mat('F'), mFt = K.mat('F', { opacity: .35 }), mM = K.mat('M'), mMt = K.mat('M', { opacity: .35 });
  const aF = new K.Arrow(mF, { r: .04, hr: .1, hl: .26 }), aA = new K.Arrow(mF, { r: .04, hr: .1, hl: .26 }), aB = new K.Arrow(mF, { r: .04, hr: .1, hl: .26 });
  const aT = new K.Arrow(mF, { r: .05, hr: .12, hl: .28 }), aT2 = new K.Arrow(mFt, { r: .045, hr: .11, hl: .26 });
  const cMf = new K.Curl(mM, .34, .032), cMf2 = new K.Curl(mMt, .34, .03);
  v.top(aF.g, aA.g, aB.g, aT.g, aT2.g, cMf.g, cMf2.g);
  const plane = K.box(.012, .27, .45, K.mat('M', { basic: true, opacity: .22 })); v.add(plane);
  const dG = K.dot(K.mat('ink'), .05); v.top(dG);
  const lG = new K.Label(v, 'G', 'pt big'), lI = new K.Label(v, '(I)', 'pt big'), lII = new K.Label(v, '(II)', 'pt big');
  const lT = new K.Label(v, '', 'cF'), lM = new K.Label(v, '', 'cM'), lF = new K.Label(v, '', 'cF');
  new K.Label(v, 'A', 'pt').at(V3(0, 0, 0), -18, -14); new K.Label(v, 'B', 'pt').at(V3(4.4, -.11, 0), 18, -14);
  const fs = .0006, ts = .0009;
  return {
    set(x, a, F, YA, YB, Ty, Mf) {
      const xs = x * BK, xc = a * BK;
      rig.split(xs);
      aF.set(V3(xc, .11, 0), V3(0, -F * fs, 0), true);
      aA.set(V3(0, 0, 0), V3(0, YA * fs, 0), true);
      aB.set(V3(4.4, -.11, 0), V3(0, YB * fs, 0), true);
      const G = V3(xs - .07, 0, 0), G2 = V3(xs + .07, 0, 0);
      plane.position.copy(G);
      aT.set(G, V3(0, Ty * ts, 0)); aT2.set(G2, V3(0, -Ty * ts, 0));
      if (Math.abs(Mf) > 1e-6) { cMf.set(G.clone().add(V3(-.02, 0, .25)), V3(0, 0, Mf)); cMf2.set(G2.clone().add(V3(.02, 0, .25)), V3(0, 0, -Mf)); }
      else { cMf.show(false); cMf2.show(false); }
      dG.position.copy(G);
      lG.at(G, -14, 16);
      lI.at(V3(Math.max(xs / 2, .35), -.32, .3)); lII.at(V3(Math.min((xs + 4.6) / 2, 4.2), -.32, .3));
      lT.set(K.tex('T_y') + ' = ' + fr(Ty, 0) + ' N').at(G.clone().add(V3(0, Ty * ts * .6, 0)), -62, 0);
      lM.set(K.tex('M_{fz}') + ' = ' + fr(Mf, 0) + ' N·m').show(Math.abs(Mf) > 1e-6).at(G.clone().add(V3(0, .6, .25)));
      lF.set(K.tex('\\vec F')).at(V3(xc, .11 + F * fs, 0), 14, -8);
      v.dirty = true;
    }
  };
};
S.labCo = () => {
  const sc = mount('v-co', S.co), ix = $('c-x'), ia = $('c-a'), out = $('c-out'), sT = $('co-T'), sM = $('co-M');
  const F = 1000;
  const calc = (x, a) => { const YB = a * F / BL, YA = F - YB; const Ty = x < a ? -YA : YB, Mf = x < a ? YA * x : YA * x - F * (x - a); return { YA, YB, Ty, Mf }; };
  const draw = (svg, f, lab, unit, col, x, a, fmax) => {
    const W = svg.clientWidth || 600, H = 150, pl = 54, pr = 14, pt = 16, pb = 22, sx = X => pl + X / BL * (W - pl - pr), mid = pt + (H - pt - pb) / 2, sy = Y => mid - Y / fmax * (H - pt - pb) / 2;
    const N = 200; let d = 'M' + sx(0) + ' ' + sy(0);
    for (let i = 0; i <= N; i++) { const X = i / N * BL; d += ' L' + sx(X).toFixed(1) + ' ' + sy(f(X)).toFixed(1); }
    d += ' L' + sx(BL) + ' ' + sy(0) + 'Z';
    const fx = f(x);
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.innerHTML = '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + sy(0) + '" y2="' + sy(0) + '" stroke="var(--mute)" stroke-width="1"/>' +
      '<path d="' + d + '" fill="' + col + '" fill-opacity=".18" stroke="' + col + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<line x1="' + sx(x) + '" x2="' + sx(x) + '" y1="' + pt + '" y2="' + (H - pb) + '" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<circle cx="' + sx(x) + '" cy="' + sy(fx) + '" r="4.5" fill="' + col + '"/>' +
      '<text x="8" y="' + (pt + 10) + '" fill="' + col + '" font-weight="700" font-size="14">' + lab + '</text>' +
      '<text x="8" y="' + (H - 6) + '" fill="var(--mute)" font-size="12">' + unit + '</text>' +
      '<text x="' + Math.min(Math.max(sx(x) + 8, pl + 4), W - 110) + '" y="' + (fx >= 0 ? Math.max(sy(fx) - 8, 12) : Math.min(sy(fx) + 18, H - 4)) + '" fill="var(--ink)" font-weight="700" font-size="13">' + fr(fx, 0) + '</text>' +
      '<text x="' + (W - pr) + '" y="' + (H - 6) + '" text-anchor="end" fill="var(--mute)" font-size="12">x (m) → 2</text>' +
      '<text x="' + sx(a) + '" y="' + (H - 6) + '" text-anchor="middle" fill="var(--mute)" font-size="12">C</text>';
  };
  const upd = () => {
    const x = +ix.value, a = +ia.value, r = calc(x, a);
    $('o-cx').textContent = fr(x, 2) + ' m'; $('o-ca').textContent = fr(a, 2) + ' m';
    const left = x < a;
    out.innerHTML = '<p>' + (left ? 'La coupure est entre A et C&nbsp;: à gauche, il n’y a que ' + K.tex('Y_A=' + tx(r.YA, 0) + '\\ \\text{N}') + '.' : 'La coupure est entre C et B&nbsp;: à gauche, il y a ' + K.tex('Y_A=' + tx(r.YA, 0) + '\\ \\text{N}') + ' et la charge ' + K.tex('-F=-1\\,000\\ \\text{N}') + '.') + '</p>' +
      '<p>' + K.tex('T_y=-(\\text{forces à gauche})=' + (left ? '-Y_A' : '-(Y_A-F)') + '=\\cF{' + tx(r.Ty, 0) + '}\\ \\text{N}', true) + '</p>' +
      '<p>' + K.tex('M_{fz}=' + (left ? 'Y_A\\,x=' + tx(r.YA, 0) + '\\times' + tx(x, 2) : 'Y_A\\,x-F\\,(x-a)=' + tx(r.YA, 0) + '\\times' + tx(x, 2) + '-1\\,000\\times' + tx(x - a, 2)) + '=\\cM{' + tx(r.Mf, 1) + '}\\ \\Nm', true) + '</p>' +
      '<p>' + K.tex('\\{\\T_{coh}\\}=\\Tc{\\zz & \\zz\\\\ \\cF{' + tx(r.Ty, 0) + '} & \\zz\\\\ \\zz & \\cM{' + tx(r.Mf, 1) + '}}_G', true) + '</p>' +
      '<p style="font-size:15px;color:var(--mute)">Ici N, ' + K.tex('T_z') + ', ' + K.tex('M_t') + ' et ' + K.tex('M_{fy}') + ' sont nuls&nbsp;: c’est de la flexion simple.</p>';
    const Fm = Math.max(r.YA, r.YB, 1) * 1.15, Mm = Math.max(a * (BL - a) * F / BL, 1) * 1.15;
    draw(sT, X => calc(X, a).Ty, 'T<tspan dy="3" font-size="11">y</tspan>', 'N', 'var(--F)', x, a, Fm);
    draw(sM, X => calc(X, a).Mf, 'M<tspan dy="3" font-size="11">fz</tspan>', 'N·m', 'var(--M)', x, a, Mm);
    if (sc) sc.set(x, a, F, r.YA, r.YB, r.Ty, r.Mf);
  };
  ix.addEventListener('input', upd); ia.addEventListener('input', upd);
  const ro = new ResizeObserver(() => upd()); ro.observe(sT);
  upd();
};

/* ======================= sollicitations simples ======================= */
S.so = el => {
  const T = THREE;
  const v = new K.View(el, { up: 'y', target: [0, .1, 0], az: .55, elev: .32, dist: 7.6, aspect: 1.6, anim: true });
  const geo = new T.BoxGeometry(4, .5, .5, 48, 6, 6), P0 = geo.attributes.position.array.slice();
  const col = new Float32Array(P0.length); geo.setAttribute('color', new T.BufferAttribute(col, 3));
  const beam = new T.Mesh(geo, K.mat('#ffffff', { vc: true, metal: .1, rough: .55 })); v.add(beam);
  v.add(K.blob(5, 1.4, false, -.9, .15));
  const L0 = [];
  for (const [y, z] of [[.252, 0], [-.252, 0], [0, .252], [0, -.252]]) for (let i = 0; i < 40; i++) L0.push(-2 + i * .1, y, z, -2 + (i + 1) * .1, y, z);
  for (let i = 0; i <= 8; i++) { const x = -2 + i * .5, c = [[.252, .252], [.252, -.252], [-.252, -.252], [-.252, .252]]; for (let k = 0; k < 4; k++) { const p = c[k], q = c[(k + 1) % 4]; L0.push(x, p[0], p[1], x, q[0], q[1]); } }
  const lg = new T.BufferGeometry(); lg.setAttribute('position', new T.Float32BufferAttribute(L0.slice(), 3));
  const lines = new T.LineSegments(lg, K.mat('ink', { line: true, opacity: .55 })); v.add(lines);
  const mF = K.mat('F'), mM = K.mat('M');
  const a1 = new K.Arrow(mF, { r: .045, hr: .11, hl: .28 }), a2 = new K.Arrow(mF, { r: .045, hr: .11, hl: .28 });
  const c1 = new K.Curl(mM, .42, .03), c2 = new K.Curl(mM, .42, .03), m1 = new K.Arrow(mM, { dbl: true, r: .04, hr: .1, hl: .22 }), m2 = new K.Arrow(mM, { dbl: true, r: .04, hr: .1, hl: .22 });
  v.top(a1.g, a2.g, c1.g, c2.g, m1.g, m2.g);
  const C = { n: new T.Color(), t: new T.Color(), c: new T.Color(), s: new T.Color(), tmp: new T.Color() };
  const paint = () => { C.n.setStyle(K.css('--steel')); C.t.setStyle(K.css('--F')); C.c.setStyle(K.css('--plan')); C.s.setStyle(K.css('--M')); };
  paint(); v.o.retheme = paint;
  const D = {
    trac: (x, y, z, s) => [x * (1 + .14 * s), y * (1 - .06 * s), z * (1 - .06 * s)],
    comp: (x, y, z, s) => [x * (1 - .12 * s), y * (1 + .06 * s), z * (1 + .06 * s)],
    cis: (x, y, z, s) => { const k = .5 + .5 * Math.tanh(x / .12); return [x, y + (k - .5) * .5 * s, z]; },
    tors: (x, y, z, s) => { const a = 1.1 * s * (x + 2) / 4, c = Math.cos(a), sn = Math.sin(a); return [x, y * c - z * sn, y * sn + z * c]; },
    flex: (x, y, z, s) => { const kap = .34 * s; if (kap < 1e-4) return [x, y, z]; const rho = 1 / kap, al = x / rho; return [(rho - y) * Math.sin(al), rho - (rho - y) * Math.cos(al), z]; }
  };
  const tint = (mode, x, y, z, s) => {
    if (mode === 'trac') return C.tmp.copy(C.n).lerp(C.t, .75 * s);
    if (mode === 'comp') return C.tmp.copy(C.n).lerp(C.c, .75 * s);
    if (mode === 'cis') return C.tmp.copy(C.n).lerp(C.s, .85 * s * Math.exp(-(x * x) / .05));
    if (mode === 'tors') return C.tmp.copy(C.n).lerp(C.s, .85 * s * Math.min(1, Math.hypot(y, z) / .3));
    const e = -y / .25 * s; return C.tmp.copy(C.n).lerp(e > 0 ? C.t : C.c, Math.min(1, Math.abs(e)) * .85);
  };
  let mode = 'trac';
  const deform = s => {
    const f = D[mode], p = geo.attributes.position;
    for (let i = 0; i < P0.length; i += 3) {
      const r = f(P0[i], P0[i + 1], P0[i + 2], s); p.array[i] = r[0]; p.array[i + 1] = r[1]; p.array[i + 2] = r[2];
      const c = tint(mode, P0[i], P0[i + 1], P0[i + 2], s); col[i] = c.r; col[i + 1] = c.g; col[i + 2] = c.b;
    }
    p.needsUpdate = true; geo.attributes.color.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere();
    const lp = lg.attributes.position;
    for (let i = 0; i < L0.length; i += 3) { const r = f(L0[i], L0[i + 1], L0[i + 2], s); lp.array[i] = r[0]; lp.array[i + 1] = r[1]; lp.array[i + 2] = r[2]; }
    lp.needsUpdate = true; lg.computeBoundingSphere();
    const E = x => V3(...f(x, 0, 0, s));
    [a1, a2, c1, c2, m1, m2].forEach(o => o.show(false));
    if (mode === 'trac' || mode === 'comp') {
      const L = E(-2), R = E(2), k = mode === 'trac' ? 1 : -1;
      if (k > 0) { a1.set(L, V3(-1.1, 0, 0)); a2.set(R, V3(1.1, 0, 0)); }
      else { a1.set(L, V3(1.1, 0, 0), true); a2.set(R, V3(-1.1, 0, 0), true); }
    } else if (mode === 'cis') {
      const l = V3(...f(-.32, .25, 0, s)), r = V3(...f(.32, -.25, 0, s));
      a1.set(l, V3(0, -.95, 0), true); a2.set(r, V3(0, .95, 0), true);
    } else if (mode === 'tors') {
      const L = E(-2), R = E(2);
      c1.set(L.clone().add(V3(-.25, 0, 0)), V3(-1, 0, 0)); c2.set(R.clone().add(V3(.25, 0, 0)), V3(1, 0, 0));
      m1.set(L.clone().add(V3(-.1, 0, 0)), V3(-.9, 0, 0)); m2.set(R.clone().add(V3(.1, 0, 0)), V3(.9, 0, 0));
    } else {
      const L = E(-2), R = E(2);
      c1.set(L.clone().add(V3(-.12, 0, .3)), V3(0, 0, -1)); c2.set(R.clone().add(V3(.12, 0, .3)), V3(0, 0, 1));
    }
  };
  v.o.update = t => { const s = K.reduce ? .85 : .5 - .5 * Math.cos(t * 2 * Math.PI / 3.2); deform(s); };
  return { mode(m) { mode = m; v.t = 0; v.dirty = true; } };
};
S.labSo = () => {
  const sc = mount('v-so', S.so), box = $('so-mode'), out = $('so-out'), cap = $('so-cap');
  const tt = (a, b, c, d, e, f) => '\\{\\T_{coh}\\}=\\Tc{' + a + ' & ' + d + '\\\\ ' + b + ' & ' + e + '\\\\ ' + c + ' & ' + f + '}_G';
  const z = '\\zz';
  const D = {
    trac: { n: 'Traction', t: tt('\\cF{N>0}', z, z, z, z, z), s: '\\sigma=\\frac{N}{S}', p: 'Deux forces opposées tirent la poutre suivant son axe. Seul l’effort normal est non nul, et il est positif. Toutes les fibres s’allongent de la même façon.', e: 'Tirant, câble, vis serrée.' },
    comp: { n: 'Compression', t: tt('\\cF{N<0}', z, z, z, z, z), s: '\\sigma=\\frac{N}{S}\\ (\\text{négative})', p: 'Les deux forces poussent vers l’intérieur&nbsp;: effort normal négatif. Attention, une pièce longue et fine peut flamber avant de s’écraser.', e: 'Pied de table, poteau, bielle.' },
    cis: { n: 'Cisaillement', t: tt(z, '\\cF{T_y}', z, z, z, z), s: '\\tau_{moy}=\\frac{T_y}{S}', p: 'Deux forces opposées, très proches, font glisser une section par rapport à sa voisine, comme des ciseaux. Seul l’effort tranchant est non nul.', e: 'Goupille, rivet, axe de chape, clavette.' },
    tors: { n: 'Torsion', t: tt(z, z, z, '\\cM{M_t}', z, z), s: '\\tau_{max}=\\frac{M_t}{I_0}\\,R', p: 'Deux couples opposés autour de l’axe font tourner les sections les unes par rapport aux autres&nbsp;: les génératrices deviennent des hélices. Seul le moment de torsion est non nul.', e: 'Arbre de transmission, barre de torsion.' },
    flex: { n: 'Flexion pure', t: tt(z, z, z, z, z, '\\cM{M_{fz}}'), s: '\\sigma_{max}=\\frac{|M_{fz}|}{I_{Gz}}\\,v', p: 'Deux couples opposés autour de $\\vec z$ courbent la poutre. Les sections restent planes&nbsp;; les fibres d’un côté s’allongent (orange), celles de l’autre se raccourcissent (bleu), la fibre neutre au milieu ne change pas de longueur. En flexion simple, $T_y$ s’ajoute.', e: 'Poutre, arbre chargé, plongeoir.' }
  };
  const set = m => {
    const d = D[m]; cap.textContent = '';
    out.innerHTML = '<h3 style="margin-top:4px">' + d.n + '</h3><p>' + inl(d.p) + '</p><p>' + K.tex(d.t, true) + '</p><p><b>Contrainte&nbsp;:</b> ' + K.tex(d.s) + '</p><p><b>Exemples&nbsp;:</b> ' + d.e + '</p>';
    if (sc) sc.mode(m);
  };
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; press(box, b); set(b.dataset.m); });
  set('trac');
};
}
