// Objectif 18 — personnage animé pour les fiches d'exercices (SVG dessiné en code)
'use strict';

const FIG = (() => {
  const L = { T: 48, NECK: 15, HEAD: 10, UA: 27, FA: 25, TH: 36, SH: 35, FOOT: 11 };
  const W = 240, H = 200, GROUND = 186;
  const C = { near: '#eceef2', far: '#7f8693', eq: '#3a3f4a', eqLine: '#5a606c', w: '#e3141b', cable: '#9aa0ab', ground: '#2f333c', vest: '#b3121a' };
  const rad = (d) => (d * Math.PI) / 180;
  const v = (p, a, l) => [p[0] + Math.sin(rad(a)) * l, p[1] + Math.cos(rad(a)) * l];
  const f1 = (n) => Math.round(n * 10) / 10;

  // ---------- Squelette ----------
  // Angles en degrés, 0 = vers le bas, 90 = vers l'avant (droite), 180 = vers le haut, -90 = vers l'arrière.
  // t : inclinaison du buste (0 debout, + penché en avant). arms/legs : [proche, loin].
  function solve(P) {
    const t = P.t || 0;
    const ar = P.ar ? t : 0;
    const fx = P.front ? 1 : 0;
    const hip = [0, 0];
    const sh = v(hip, 180 - t, L.T);
    const head = v(hip, 180 - t - (P.hd || 0), L.T + L.NECK);
    const J = { hip, sh, head, t, sp: P.sp || 0 };
    const arms = P.arms || [[0, 0], [0, 0]];
    const legs = P.legs || [[0, 0], [0, 0]];
    J.arm = arms.map((a, i) => {
      const s = fx ? [sh[0] + (i ? -11 : 11), sh[1] + 2] : sh;
      const e = v(s, a[0] + ar, L.UA);
      const h = v(e, a[1] + ar, L.FA);
      return { s, e, h };
    });
    J.leg = legs.map((g, i) => {
      const hp = fx ? [hip[0] + (i ? -7 : 7), hip[1]] : hip;
      const k = v(hp, g[0], L.TH);
      const a = v(k, g[1], L.SH);
      const fa = g[2] !== undefined ? g[2] : fx ? (i ? -90 : 90) : 90;
      const toe = v(a, fa, L.FOOT);
      return { h: hp, k, a, toe };
    });
    // Placement
    let dx, dy;
    const allPts = () => [J.hip, J.sh, J.head, ...J.arm.flatMap((x) => [x.s, x.e, x.h]), ...J.leg.flatMap((x) => [x.h, x.k, x.a, x.toe])];
    if (P.hip) { dx = P.hip[0]; dy = P.hip[1]; }
    else if (P.hang) { const h = J.arm[0].h; dy = P.hang[1] - h[1]; dx = P.hang[0] !== null ? P.hang[0] - h[0] : (P.x ?? 120); }
    else {
      const c = [];
      J.leg.forEach((x) => { c.push(x.a[1], x.toe[1]); });
      if (P.hg) J.arm.forEach((x) => c.push(x.h[1]));
      if (P.eg) J.arm.forEach((x) => c.push(x.e[1]));
      if (P.kg) J.leg.forEach((x) => c.push(x.k[1]));
      if (P.sg) c.push(0);
      dy = GROUND - 4 - Math.max(...c) - (P.lift || 0);
      if (P.ax !== undefined) dx = P.ax - J.leg[0].a[0];
      else if (P.axf !== undefined) dx = P.axf - J.leg[1].a[0];
      else if (P.hx !== undefined) dx = P.hx - J.arm[0].h[0];
      else dx = P.x ?? 120;
    }
    new Set(allPts()).forEach((p) => { p[0] += dx; p[1] += dy; });
    J.vest = !!P.vest; J.front = !!P.front;
    return J;
  }

  // ---------- Dessin ----------
  const line = (a, b, col, w, extra = '') => `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
  const poly = (pts, col, w) => `<polyline points="${pts.map((p) => f1(p[0]) + ',' + f1(p[1])).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const circ = (p, r, fill, extra = '') => `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="${fill}" ${extra}/>`;
  const rect = (x, y, w, h, fill, rx = 2, extra = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${fill}" ${extra}/>`;

  function torso(J, col, w) {
    const [a, b] = [J.hip, J.sh];
    if (!J.sp) return line(a, b, col, w);
    const t = rad(J.t);
    const m = [(a[0] + b[0]) / 2 - Math.cos(t) * J.sp, (a[1] + b[1]) / 2 - Math.sin(t) * J.sp];
    return `<path d="M${f1(a[0])},${f1(a[1])} Q${f1(m[0])},${f1(m[1])} ${f1(b[0])},${f1(b[1])}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  }
  function limbArm(x, col) { return poly([x.s, x.e, x.h], col, 8); }
  function limbLeg(x, col) { return poly([x.h, x.k, x.a], col, 10) + line(x.a, x.toe, col, 7); }

  const at = (J, key) => {
    const m = /^(hand|elbow|knee|ankle|toe)(\d)$/.exec(key);
    if (!m) return key === 'hands' ? mid(J.arm[0].h, J.arm[1].h) : J[key];
    const i = +m[2];
    return { hand: J.arm[i].h, elbow: J.arm[i].e, knee: J.leg[i].k, ankle: J.leg[i].a, toe: J.leg[i].toe }[m[1]];
  };
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  function fwd(J, i) { // vecteur unitaire de l'avant-bras i
    const { e, h } = J.arm[i]; const d = Math.hypot(h[0] - e[0], h[1] - e[1]) || 1; return [(h[0] - e[0]) / d, (h[1] - e[1]) / d];
  }

  function prop(J, p) {
    const k = p.k;
    if (k === 'db') { // haltère vu de profil
      const h = at(J, p.at);
      return rect(h[0] - 11, h[1] - 3, 22, 6, C.w, 2) + rect(h[0] - 13, h[1] - 8, 6, 16, C.w, 2) + rect(h[0] + 7, h[1] - 8, 6, 16, C.w, 2);
    }
    if (k === 'kb' || k === 'ball' || k === 'disc') {
      const i = p.at === 'hand1' ? 1 : 0;
      const h = p.at === 'hands' ? mid(J.arm[0].h, J.arm[1].h) : J.arm[i].h;
      const u = fwd(J, i);
      if (k === 'disc') return circ(h, 15, C.w, 'fill-opacity=".9"') + circ(h, 3, '#0c0d10');
      const r = k === 'kb' ? 8 : 10;
      const c = [h[0] + u[0] * (r + 2), h[1] + u[1] * (r + 2)];
      return circ(c, r, C.w) + (k === 'kb' ? line(h, [h[0] + u[0] * 4, h[1] + u[1] * 4], C.w, 4) : '');
    }
    if (k === 'bench') { // banc accroché à une articulation : x0..x1 relatifs, dy = décalage du plateau
      const b = at(J, p.at); const y = b[1] + (p.dy || 0);
      const x0 = b[0] + p.x0, x1 = b[0] + p.x1;
      return rect(x0, y, x1 - x0, 8, C.eq, 3, `stroke="${C.eqLine}"`) + line([x0 + 8, y + 8], [x0 + 8, GROUND], C.eqLine, 4) + line([x1 - 8, y + 8], [x1 - 8, GROUND], C.eqLine, 4);
    }
    if (k === 'seat') { const b = at(J, p.at); return rect(b[0] - p.w / 2, b[1] + (p.dy || 0), p.w, 7, C.eq, 3, `stroke="${C.eqLine}"`); }
    if (k === 'pad') { // segment épais centré sur une articulation
      const b = at(J, p.at); const c = p.d ? v(b, p.d[0], p.d[1]) : b;
      const a1 = v(c, p.ang, p.len / 2), a2 = v(c, p.ang + 180, p.len / 2);
      return line(a1, a2, C.eqLine, p.w || 6);
    }
    if (k === 'cable') { const h = at(J, p.at); return line(h, p.to, C.cable, 2) + circ(p.to, 5, C.eq, `stroke="${C.eqLine}" stroke-width="2"`); }
    if (k === 'rope') {
      const a = J.arm[0].h, b = J.arm[1].h; const [f, r] = a[0] > b[0] ? [a, b] : [b, a];
      const tail = [r[0] - 14, r[1] + 10];
      return poly([p.to, f, r, tail], '#c9a35b', 3) + circ(p.to, 5, C.eq, `stroke="${C.eqLine}" stroke-width="2"`);
    }
    if (k === 'hbar') { const h = at(J, p.at); return circ(h, 4.5, C.eqLine); }
    return '';
  }

  function scene(s) {
    if (s.k === 'line') return line([s.p[0], s.p[1]], [s.p[2], s.p[3]], s.c === 'cable' ? C.cable : C.eqLine, s.w || 4);
    if (s.k === 'box') return rect(s.x0, s.top, s.x1 - s.x0, GROUND - s.top, C.eq, 3, `stroke="${C.eqLine}" stroke-width="2"`);
    if (s.k === 'bench') { // banc fixe (absolu)
      return rect(s.x0, s.top, s.x1 - s.x0, 7, C.eq, 3, `stroke="${C.eqLine}"`) + line([s.x0 + 10, s.top + 7], [s.x0 + 10, GROUND], C.eqLine, 4) + line([s.x1 - 10, s.top + 7], [s.x1 - 10, GROUND], C.eqLine, 4);
    }
    if (s.k === 'wall') return rect(s.x, 20, W - s.x, GROUND - 20, C.eq, 0);
    if (s.k === 'mat') return rect(s.x0, GROUND - 3, s.x1 - s.x0, 4, '#5a2226', 2);
    if (s.k === 'circle') return circ([s.x, s.y], s.r, 'none', `stroke="${C.eqLine}" stroke-width="${s.w || 4}"`);
    if (s.k === 'rect') return rect(s.x, s.y, s.w, s.h, C.eq, s.rx ?? 3, `stroke="${C.eqLine}"`);
    if (s.k === 'tread') return rect(s.x0, GROUND - 9, s.x1 - s.x0, 9, C.eq, 4, `stroke="${C.eqLine}"`) + line([s.x1 - 14, GROUND - 9], [s.x1 + 4, 92], C.eqLine, 5) + rect(s.x1 - 8, 80, 30, 14, C.eq, 3, `stroke="${C.eqLine}"`);
    if (s.k === 'arrow') return `<path d="${s.d}" fill="none" stroke="${C.w}" stroke-width="2" stroke-dasharray="4 4" marker-end="url(#ar)"/>`;
    return '';
  }

  function svg(fiche, P) {
    const J = solve(P);
    const nearCol = C.near, farCol = J.front ? C.near : C.far;
    let s = `<svg viewBox="${fiche.vb || '-6 -18 252 218'}" xmlns="http://www.w3.org/2000/svg" class="fig"><defs><marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${C.w}"/></marker></defs>`;
    if (!fiche.noGround) s += line([-6, GROUND], [W + 6, GROUND], C.ground, 3);
    (fiche.scene || []).forEach((x) => { s += scene(x); });
    const props = [...(fiche.props || []), ...(P.props || [])];
    props.filter((p) => p.back).forEach((p) => { s += prop(J, p); });
    // membres du côté opposé
    s += limbLeg(J.leg[1], farCol);
    s += limbArm(J.arm[1], farCol);
    props.filter((p) => !p.back && (p.at === 'hand1')).forEach((p) => { s += prop(J, p); });
    // buste + tête
    s += torso(J, nearCol, 15);
    if (J.vest) {
      const a = v(J.hip, 180 - J.t, 10), b = v(J.hip, 180 - J.t, 42);
      s += line(a, b, C.vest, 19) + line(a, b, C.w, 13);
    }
    s += circ(J.head, L.HEAD, nearCol);
    s += limbLeg(J.leg[0], nearCol);
    props.filter((p) => !p.back && p.at !== 'hand1').forEach((p) => { s += prop(J, p); });
    s += limbArm(J.arm[0], nearCol);
    props.filter((p) => !p.back && ['db', 'kb', 'ball', 'disc'].includes(p.k) && p.at === 'hand0').forEach((p) => { s += prop(J, p); });
    return s + '</svg>';
  }

  // ---------- Interpolation ----------
  function lerp(a, b, k) {
    if (typeof a === 'number' && typeof b === 'number') return a + (b - a) * k;
    if (Array.isArray(a) && Array.isArray(b)) return a.map((x, i) => lerp(x, b[i], k));
    return k < 0.5 ? a : b;
  }
  function mix(A, B, k) {
    const out = {};
    new Set([...Object.keys(A), ...Object.keys(B)]).forEach((key) => {
      const a = A[key], b = B[key];
      if (a === undefined) out[key] = k < 0.5 ? (typeof b === 'number' ? 0 : undefined) : b;
      else if (b === undefined) out[key] = k < 0.5 ? a : (typeof a === 'number' ? 0 : undefined);
      else out[key] = lerp(a, b, k);
    });
    return out;
  }
  const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);

  // Lance l'animation dans un conteneur ; s'arrête toute seule quand le conteneur disparaît
  function play(el, fiche) {
    const poses = fiche.poses;
    if (!el) return;
    if (poses.length === 1) { el.innerHTML = svg(fiche, poses[0]); return; }
    const move = fiche.move || 900, hold = fiche.hold || 450;
    const seg = move + hold;
    const n = poses.length;
    const total = seg * n;
    let paused = false, t0 = performance.now(), pauseAt = 0, last = 0;
    el.onclick = () => { paused = !paused; if (paused) pauseAt = performance.now(); else t0 += performance.now() - pauseAt; el.classList.toggle('paused', paused); };
    const frame = (now) => {
      if (!el.isConnected) return;
      requestAnimationFrame(frame);
      if (paused || now - last < 33) return;
      last = now;
      const tt = (now - t0) % total;
      const i = Math.floor(tt / seg), r = tt - i * seg;
      const A = poses[i], B = poses[(i + 1) % n];
      let P;
      if (r < hold) P = A;
      else if (fiche.cut && i === n - 1) P = r < hold + move / 2 ? A : B;
      else P = mix(A, B, ease((r - hold) / move));
      el.innerHTML = svg(fiche, P);
    };
    el.innerHTML = svg(fiche, poses[0]);
    requestAnimationFrame(frame);
  }

  return { solve, svg, play, mix, GROUND, W, H };
})();

if (typeof module !== 'undefined') module.exports = FIG; else window.FIG = FIG;
