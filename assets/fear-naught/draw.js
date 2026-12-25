// Fear Naught: tank drawings. Everything is drawn on canvas in metres; callers scale the context first.
const PAINT = {
  green: {a: '#666a45', b: '#4b5037', c: '#3a3f2c', hi: '#868a60', ln: '#1c2017'},
  sand:  {a: '#c9ab72', b: '#8c9a8e', c: '#4f5b5a', hi: '#e4cd98', ln: '#33291a'},
  grey:  {a: '#7b8380', b: '#5c6562', c: '#444c4a', hi: '#9aa29d', ln: '#1d2322'},
  dunkel:{a: '#b39a63', b: '#7a6a43', c: '#6b4a34', hi: '#d0b981', ln: '#2b2418'},
  snow:  {a: '#dfe4e2', b: '#b9c2bf', c: '#8d9896', hi: '#ffffff', ln: '#2b3231'}
};
function poly(c, pts) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); }
const mirror = h => [...h, ...h.slice().reverse().map(([x, y]) => [x, -y])];
function hash(s) { let h = 7; for (const ch of s) h = h * 31 + ch.charCodeAt(0) | 0; return () => ((h = Math.imul(h ^ h >>> 15, 2246822519) + 0x9e3779b9 | 0) >>> 0) / 4294967296; }

// Straight-edged disruptive bands, after the paint schemes British tanks wore in 1940 and 1941
function camo(c, pts, id, P, w, h) {
  const r = hash(id); c.save(); poly(c, pts); c.clip();
  for (let i = 0; i < 3; i++) {
    const x = -w / 2 + w * (.1 + i * .32 + r() * .14), s = .5 + r() * .7, k = (r() > .5 ? 1 : -1) * (.5 + r() * .6) * h;
    c.fillStyle = i % 2 ? P.c : P.b; c.globalAlpha = .85;
    c.beginPath(); c.moveTo(x, -h); c.lineTo(x + s, -h); c.lineTo(x + s * 1.5 + k, h * 1.6); c.lineTo(x + k * .8, h * 1.6); c.fill();
  }
  c.restore();
}
// Top view. o: {tur: turret angle relative to hull, roll: track phase, wreck, lw}
function drawTop(c, t, look, o = {}) {
  const T = t.top, P = o.wreck ? {a: '#4a443d', b: '#39342f', c: '#2b2724', hi: '#5c554c', ln: '#15120f'} : PAINT[look], lw = o.lw || .05;
  c.lineJoin = 'round'; c.lineWidth = lw; c.strokeStyle = P.ln;
  if (T.at) return drawGun(c, T.at, P, T.cross, o);
  const L = t.L, W = t.W, tw = T.tw, y0 = W / 2;
  for (const s of [1, -1]) {
    c.fillStyle = '#26241f'; c.beginPath(); c.roundRect(-L / 2 + .05, s > 0 ? y0 - tw : -y0, L - .1, tw, .14); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(190,180,155,.34)'; c.lineWidth = .045; c.beginPath();
    const ph = (((o.roll || 0) * (o.spin && s < 0 ? -1 : 1)) % .24 + .24) % .24;
    for (let x = -L / 2 + .12 + ph; x < L / 2 - .1; x += .24) { c.moveTo(x, s * (y0 - .04)); c.lineTo(x, s * (y0 - tw + .04)); }
    c.stroke(); c.strokeStyle = P.ln; c.lineWidth = lw;
  }
  const hull = mirror(T.hull);
  c.fillStyle = '#2f3129'; c.fillRect(-L / 2 + .15, -y0 + tw * .6, L - .55, W - tw * 1.2);
  // track guards
  c.fillStyle = P.b; for (const s of [1, -1]) { c.beginPath(); c.rect(-L / 2 + .3, s > 0 ? y0 - tw : -y0 + tw * .45, L - 1, tw * .55); c.fill(); c.stroke(); }
  poly(c, hull); c.fillStyle = P.a; c.fill(); if (!o.wreck) camo(c, hull, t.id, P, L, W / 2); poly(c, hull); c.stroke();
  if (T.skirts) { c.fillStyle = P.a; for (const s of [1, -1]) for (let i = 0; i < 5; i++) { c.beginPath(); c.rect(-2.4 + i * .95, s > 0 ? y0 - .07 : -y0, .92, .07); c.fill(); c.stroke(); } }
  // lit edge
  c.save(); poly(c, hull); c.clip(); c.strokeStyle = P.hi; c.globalAlpha = .55; c.lineWidth = lw * 3; c.beginPath(); T.hull.forEach(([x, y], i) => i ? c.lineTo(x, -y) : c.moveTo(x, -y)); c.stroke(); c.restore();
  // engine deck
  const [d0, d1] = T.deck, hy = T.hull[0][1] * .78; c.strokeStyle = P.ln; c.globalAlpha = .75; c.lineWidth = lw * .8; c.beginPath();
  for (let x = d0 + .12; x < d1 - .05; x += .15) { c.moveTo(x, -hy); c.lineTo(x, -.07); c.moveTo(x, .07); c.lineTo(x, hy); } c.stroke();
  c.strokeRect(d0, -hy - .06, d1 - d0, hy * 2 + .12); c.globalAlpha = 1; c.lineWidth = lw;
  // driver's plate and hatch
  c.fillStyle = P.b; c.beginPath(); c.roundRect(L * .24, -.38, .42, .42, .06); c.fill(); c.stroke();
  if (T.extra) for (const [x, y, r] of T.extra) { c.fillStyle = P.b; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); barrel(c, x + r * .7, y, x + r + .55, .06, P); }
  if (T.sponson) { const [x, y, len, w] = T.sponson; c.save(); c.translate(x, y); c.rotate(o.spon || 0); barrel(c, .3, 0, len, w, P); c.fillStyle = P.b; c.beginPath(); c.ellipse(.2, 0, .5, .36, 0, 0, 7); c.fill(); c.stroke(); c.restore(); }
  // turret
  const u = T.tur; c.save(); c.translate(u.x, u.y);
  c.rotate(o.tur || 0);
  if (o.recoil) c.translate(-o.recoil * .06, 0);
  const tp = mirror(u.pts);
  c.save(); c.translate(-.1, .16); poly(c, tp); c.fillStyle = 'rgba(10,12,8,.34)'; c.fill(); c.restore();
  const front = Math.max(...u.pts.map(p => p[0]));
  c.save(); c.translate(-(o.recoil || 0) * .3, 0); barrel(c, front - .15, 0, T.gun[0], T.gun[1], P, T.brake, T.counter && !o.wreck); c.restore();
  poly(c, tp); c.fillStyle = P.a; c.fill(); if (!o.wreck) camo(c, tp, t.id + 't', P, 2.6, 1); 
  c.save(); poly(c, tp); c.clip(); c.strokeStyle = P.hi; c.globalAlpha = .7; c.lineWidth = lw * 3; c.beginPath(); u.pts.forEach(([x, y], i) => i ? c.lineTo(x, -y) : c.moveTo(x, -y)); c.stroke(); c.restore();
  poly(c, tp); c.stroke();
  c.fillStyle = P.b; c.beginPath(); c.roundRect(front - .22, -.3, .3, .6, .08); c.fill(); c.stroke();
  for (const [x, y, r] of T.hat) { c.fillStyle = P.b; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x - r, y); c.lineTo(x + r, y); c.stroke(); }
  c.restore();
}
function barrel(c, x0, y, x1, w, P, brake, counter) {
  c.fillStyle = P.b; c.beginPath(); c.rect(x0, y - w / 2, x1 - x0, w); c.fill(); 
  if (counter) { c.fillStyle = '#d9d8c8'; c.fillRect(x0 + (x1 - x0) * .5, y - w / 2, (x1 - x0) * .5, w); }
  c.lineWidth *= .8; c.strokeRect(x0, y - w / 2, x1 - x0, w); c.lineWidth /= .8;
  c.fillStyle = P.b; const bw = brake ? w * 1.9 : w * 1.15; c.beginPath(); c.rect(x1 - (brake ? .3 : .1), y - bw / 2, brake ? .3 : .1, bw); c.fill(); c.stroke();
}
function drawGun(c, [len, w], P, cross, o) {
  c.save(); 
  c.strokeStyle = 'rgba(70,58,38,.7)'; c.lineWidth = .35; c.beginPath(); c.arc(0, 0, w + 1.1, .6, 5.7); c.stroke(); // sandbags or earth
  c.strokeStyle = P.ln; c.lineWidth = .06; c.rotate(o.tur || 0);
  c.fillStyle = P.b;
  if (cross) for (const [x, y, a, b] of [[-2.3, -.12, 4.6, .24], [-.12, -2, .24, 4]]) { c.beginPath(); c.rect(x, y, a, b); c.fill(); c.stroke(); }
  else for (const s of [1, -1]) { c.save(); c.rotate(s * .42); c.beginPath(); c.rect(-2.3, -.07, 2.1, .14); c.fill(); c.stroke(); c.restore(); c.beginPath(); c.roundRect(-.35, s * .72 - .1, .7, .2, .08); c.fillStyle = '#2a2823'; c.fill(); c.stroke(); c.fillStyle = P.b; }
  c.translate(-(o.recoil || 0) * .5, 0); barrel(c, -.6, 0, len, cross ? .17 : .11, P, len > 2);
  c.fillStyle = P.a; c.beginPath(); c.moveTo(.1, -w); c.lineTo(.42, -w * .3); c.lineTo(.42, w * .3); c.lineTo(.1, w); c.lineTo(-.02, w); c.lineTo(.2, 0); c.lineTo(-.02, -w); c.closePath(); c.fill(); c.stroke(); c.restore();
}

// Side view: x along the hull, y up. Callers flip y. o: {cut: 0..1 cutaway, roll}
function hullOf(pts) { // convex hull
  pts = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const f = ps => { const h = []; for (const p of ps) { while (h.length > 1 && cr(h[h.length - 2], h[h.length - 1], p) <= 0) h.pop(); h.push(p); } h.pop(); return h; };
  return [...f(pts), ...f(pts.slice().reverse())];
}
const ring = ([x, y, r], n = 18) => Array.from({length: n}, (_, i) => [x + r * Math.cos(i / n * 6.2832), y + r * Math.sin(i / n * 6.2832)]);
function drawSide(c, t, look, o = {}) {
  const S = t.side, P = PAINT[look], lw = .035, cut = o.cut || 0, solid = 1 - cut * .86; c.lineJoin = 'round'; c.lineWidth = lw; c.strokeStyle = P.ln;
  const [n, r, x0, x1] = S.wheels, th = .09, wx = i => x0 + (x1 - x0) * i / (n - 1), wy = r + th;
  const belt = hullOf([...ring([S.sp[0], S.sp[1], S.sp[2] + th]), ...ring([S.id[0], S.id[1], S.id[2] + th]), ...ring([x0, wy, r + th]), ...ring([x1, wy, r + th])]);
  const P2 = {...P};
  // far shadow
  c.fillStyle = 'rgba(12,16,12,.22)'; c.beginPath(); c.ellipse(0, .02, t.L / 2 + .25, .1, 0, 0, 7); c.fill();
  // gun(s)
  const [g0, g1, gy, gw] = S.gun, side = (a, b, y, w, brake, counter) => { c.save(); barrel(c, a, y, b, w, P, brake, counter); c.restore(); };
  side(g0, g1, gy, gw, S.brake, S.counter);
  // hull and turret
  const body = pts => { c.globalAlpha = 1; if (cut) { poly(c, pts); c.fillStyle = '#20292a'; c.fill(); } c.globalAlpha = solid; poly(c, pts); c.fillStyle = P.a; c.fill(); if (solid > .5) { c.save(); c.scale(1, 1); camo(c, pts, t.id + 's', P, t.L, 2.4); c.restore(); } c.globalAlpha = 1; poly(c, pts); c.strokeStyle = cut > .5 ? P.hi : P.ln; c.stroke(); c.strokeStyle = P.ln;
    if (!cut) { c.save(); poly(c, pts); c.clip(); const g = c.createLinearGradient(0, 2.6, 0, .4); g.addColorStop(0, 'rgba(255,250,220,.26)'); g.addColorStop(.45, 'rgba(255,250,220,0)'); g.addColorStop(1, 'rgba(10,14,10,.36)'); c.fillStyle = g; c.fillRect(-5, 0, 10, 4); c.restore(); } };
  const [k0, k1, ky] = S.cup; c.fillStyle = P.b; c.beginPath(); c.roundRect(k0, ky - .3, k1 - k0, .3, .05); c.fill(); c.stroke();
  body(S.tur); 
  if (S.mant) { c.fillStyle = P.b; c.globalAlpha = Math.max(.25, solid); c.beginPath(); c.roundRect(g0 - .1, gy - .27, .32, .54, .12); c.fill(); c.globalAlpha = 1; c.stroke(); }
  else { c.fillStyle = P.b; c.globalAlpha = Math.max(.25, solid); c.beginPath(); c.rect(g0 - .06, gy - .16, .2, .32); c.fill(); c.globalAlpha = 1; c.stroke(); }
  if (S.bolts && !cut) { c.fillStyle = P.ln; for (const [bx, by] of [[-.8, 1.68], [-.8, 2.12], [-.35, 2.12], [.1, 2.12], [.55, 2.12], [.55, 1.68], [-.35, 1.68], [.1, 1.68]]) { c.beginPath(); c.arc(bx, by, .045, 0, 7); c.fill(); } }
  const nose = Math.max(...belt.map(q => q[0])) - .04, tail = -Math.max(...belt.map(q => -q[0])) + .04; body(S.hull.map(([x, y]) => [Math.max(tail, Math.min(nose, x)), y]));
  if (S.gun2) { const [a, b, y, w] = S.gun2; side(a, b, y, w); c.fillStyle = P.b; c.beginPath(); c.ellipse(a, y, .36, .42, 0, 0, 7); c.globalAlpha = Math.max(.25, solid); c.fill(); c.globalAlpha = 1; c.stroke(); }
  if (S.mgt) { const [x, y, q] = S.mgt; side(x + q, x + q + .5, y + .05, .05); c.fillStyle = P.b; c.beginPath(); c.roundRect(x - q, y - .25, q * 2, .55, .06); c.fill(); c.stroke(); }
  if (!cut) { c.lineWidth = lw * .8; c.globalAlpha = .7; c.beginPath(); for (let x = S.eng[0] + .2; x < S.eng[0] + S.eng[2] - .1; x += .13) { c.moveTo(x, 1.02); c.lineTo(x, 1.26); } c.stroke(); c.globalAlpha = 1; c.lineWidth = lw; }
  // running gear
  c.save(); poly(c, belt); c.clip(); c.globalAlpha = cut ? .35 : .96; c.fillStyle = '#1b1c18'; if (!cut || 1) c.fill(); c.restore();
  c.strokeStyle = '#2b2a24'; c.lineWidth = th * 1.5; poly(c, belt); c.globalAlpha = cut ? .6 : 1; c.stroke();
  c.strokeStyle = 'rgba(200,190,165,.5)'; c.lineWidth = th * .9; c.setLineDash([.035, .12]); c.lineDashOffset = -(o.roll || 0); c.stroke(); c.setLineDash([]); c.globalAlpha = 1; c.strokeStyle = P.ln; c.lineWidth = lw;
  const wheel = (x, y, q, teeth) => { c.globalAlpha = cut ? .4 : 1; c.fillStyle = '#24241f'; c.beginPath(); c.arc(x, y, q, 0, 7); c.fill(); c.stroke(); c.fillStyle = P.a; c.beginPath(); c.arc(x, y, q * .76, 0, 7); c.fill(); c.stroke();
    c.save(); c.translate(x, y); c.rotate(-(o.roll || 0) / q); c.strokeStyle = P.c; c.lineWidth = lw * 1.3; c.beginPath(); const k = teeth ? 9 : 5; for (let i = 0; i < k; i++) { const a = i / k * 6.283; c.moveTo(Math.cos(a) * q * .3, Math.sin(a) * q * .3); c.lineTo(Math.cos(a) * q * .7, Math.sin(a) * q * .7); } c.stroke(); c.restore();
    c.fillStyle = P.c; c.beginPath(); c.arc(x, y, q * .24, 0, 7); c.fill(); c.globalAlpha = 1; };
  wheel(...S.sp, 1); wheel(...S.id);
  for (let i = 0; i < n; i++) wheel(wx(i), wy, r);
  if (S.ret) { const ty = Math.min(S.sp[1] + S.sp[2], S.id[1] + S.id[2]) - .12; for (let i = 0; i < S.ret; i++) wheel(S.ret === 1 ? 0 : x0 + .15 + (x1 - x0 - .3) * i / (S.ret - 1), ty, .1); }
  if (S.skirt) { c.globalAlpha = cut ? .3 : 1; poly(c, S.skirt); c.fillStyle = P.a; c.fill(); if (!cut) camo(c, S.skirt, t.id + 'k', P, t.L, 1.6); poly(c, S.skirt); c.stroke(); c.fillStyle = '#1b1c18'; for (let i = 0; i < 5; i++) { c.beginPath(); c.roundRect(-1.75 + i * .75, .86, .4, .16, .04); c.fill(); } c.globalAlpha = 1; }
  if (S.allround && !cut) { c.fillStyle = P.a; c.beginPath(); c.roundRect(-2.95, .5, 5.9, .62, .1); c.fill(); c.save(); c.clip(); camo(c, [[-2.95, .5], [2.95, .5], [2.95, 1.12], [-2.95, 1.12]], t.id + 'k', P, t.L, 1.6); c.restore(); c.beginPath(); c.roundRect(-2.95, .5, 5.9, .62, .1); c.stroke(); c.fillStyle = P.b; const [a, b, q] = S.door; c.beginPath(); c.rect(a, b, q, q); c.fill(); c.stroke(); }
  // cutaway
  if (cut) {
    c.globalAlpha = cut; const [ex, ey, ew, eh] = S.eng;
    c.fillStyle = '#a2523a'; c.beginPath(); c.roundRect(ex, ey, ew, eh, .06); c.fill(); c.strokeStyle = '#f0c9a4'; c.lineWidth = .025; c.stroke();
    c.beginPath(); for (let x = ex + .15; x < ex + ew - .05; x += .19) { c.moveTo(x, ey + eh * .3); c.lineTo(x, ey + eh * .82); } c.stroke();
    c.fillStyle = '#d5b45c'; const am = S.crew[Math.min(1, S.crew.length - 1)]; for (let i = 0; i < 5; i++) { c.beginPath(); c.roundRect(am[1] - .3 + i * .11, .72, .07, .36, .03); c.fill(); }
    S.crew.forEach(([, x, y], i) => { const on = o.hot === i; c.fillStyle = on ? '#ffd65e' : '#e9efe6'; c.beginPath(); c.arc(x, y, .125, 0, 7); c.fill(); c.beginPath(); c.roundRect(x - .16, y - .6, .32, .45, .1); c.fill(); });
    c.globalAlpha = 1;
  }
}
