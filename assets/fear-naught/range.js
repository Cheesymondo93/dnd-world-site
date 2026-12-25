// Fear Naught: the Range. A top-down fight where range, angle, armour, reload and turret speed decide everything.
// The clock runs at three times real speed. Tanks are drawn much larger than scale; distances are true.
const FU = 1300, FV = 900, TS = 3, AIMED = 1.9; // aimed fire is slower than a gun's best rate
// Enemy gunners shoot a little below their real best, to give the player time to think.
const EASE = .5;
const HE = {mg50: .35, p2: .22, p6: .28, us37: .45, m2: .8, m3: .85, qf75: .85, p17: .4, h77: .7};
const FIGHTS = [
 {id: 'guines', name: 'The Gu\u00eenes road', when: '23 May 1940', look: 'green', ground: 'green', troop: [['a13', 'p2'], ['a10', 'p2'], ['a9', 'p2']],
  foes: [['pz3e', 900, -120], ['pz3e', 980, 180], ['pz4d', 1120, -260], ['pak37', 1080, 40], ['pak37', 1000, 330]], ease: .52, cover: [[430, -190, 60, 'wood'], [560, 210, 50, 'farm'], [820, 330, 70, 'wood']], ridge: [[330, -140, 330, 160]],
  brief: 'Your 2-pounder beats any tank here. The anti-tank gun behind them is another matter: you have no explosive shell, so most hits on it do nothing.', after: 'Between seven and twelve of the regiment\u2019s tanks were knocked out on this road before it was ordered back to Calais.'},
 {id: 'ptolemais', name: 'Ptolemais', when: '13 April 1941', look: 'grey', ground: 'hill', troop: [['a10', 'p2'], ['a10', 'p2'], ['a10', 'p2']],
  foes: [['pz3j', 930, -200], ['pz3j', 1010, 60], ['pz4d', 1100, 240], ['pz3j', 1180, -330]], ease: .75, cover: [[520, 40, 45, 'rock'], [700, -300, 60, 'rock'], [760, 260, 50, 'rock']], ridge: [[360, -260, 330, -40], [330, 40, 370, 260]],
  brief: 'An A10 manages about 8 mph on this ground. Do not chase. Sit behind a crest with only your turret showing and make them come to you.', after: 'The regiment claimed five tanks that afternoon. Most of its own were lost to broken tracks, not gunfire.'},
 {id: 'gabr', name: 'Gabr Saleh', when: '20 November 1941', look: 'sand', ground: 'desert', troop: [['stuart', 'us37'], ['stuart', 'us37'], ['stuart', 'us37']],
  foes: [['pz3j', 960, -260], ['pz3j', 1040, -60], ['pz3j', 980, 260], ['pak50', 1150, 110]], ease: .85, cover: [[620, -60, 40, 'rock']], ridge: [[480, 120, 500, 330]],
  brief: 'A Honey is quick and its gun is small. Get inside 500 metres or round to a side, halt to fire, then move again before they reload.', after: 'The brigade lost 66 of its 166 Honeys in the first few days and was still attacking a week later.'},
 {id: 'gazala', name: 'Grants, fire now', when: '27 May 1942', look: 'sand', ground: 'desert', troop: [['grant', 'm2'], ['grant', 'm2'], ['stuart', 'us37']],
  foes: [['pz3j', 1040, -300], ['pz3j', 1100, -120], ['pz3j', 1100, 90], ['pz3j', 1220, -210], ['pz4d', 1180, 280]], ease: 1.25, cover: [], ridge: [[260, -200, 260, 180]],
  brief: 'Your 75mm sits in the hull and hardly swings, so the whole tank has to point at the target. Hold still and let them come inside 1,000 metres.', after: 'Three Panzers burned in the first exchange. By the end of the day the regiment had lost 16 Grants.'},
 {id: 'aqqaqir', name: 'Tel el Aqqaqir', when: '2 November 1942', look: 'sand', ground: 'desert', troop: [['sherman', 'm3'], ['crusader', 'p6'], ['grant', 'm2']],
  foes: [['flak88', 1150, 0], ['pz4g', 980, -260], ['pz3j', 940, 230], ['pak50', 1020, 120]], cover: [[640, 30, 40, 'rock']], ridge: [[520, -300, 540, -110], [600, 180, 600, 360]],
  brief: 'An 88 can go through all three of you from the far end of the field. The Sherman and Grant have good high-explosive shell, so use them on the guns.', after: 'Tel el Aqqaqir was the largest tank clash at Alamein. Two days later the enemy line gave way.'},
 {id: 'akarit', name: 'The first Tiger', when: '6 April 1943', look: 'sand', ground: 'desert', troop: [['sherman', 'm3'], ['sherman', 'm3'], ['crusader', 'p6']],
  foes: [['tiger', 950, 0]], ease: .42, cover: [[560, -230, 60, 'rock'], [600, 230, 60, 'rock'], [820, 360, 50, 'rock']], ridge: [[380, -120, 380, 120]],
  brief: 'Nothing you have will go through the front of a Tiger. Its turret is slow. Keep it looking at one of you while another gets round to the side.', after: 'This was where the brigade first met Tigers. Further north, another one was simply driven round.'},
 {id: 'goodwood', name: 'Below Hubert-Folie', when: '18 July 1944', look: 'green', ground: 'corn', troop: [['sherman', 'm3'], ['firefly', 'p17'], ['sherman', 'm3'], ['sherman', 'm3']],
  foes: [['flak88', 1180, -200], ['panther', 1050, 60], ['pak75', 1120, 260], ['pz4h', 900, -320]], ease: .2, cover: [[1180, 120, 60, 'farm'], [560, -300, 55, 'wood'], [640, 300, 60, 'wood'], [780, 20, 45, 'farm']], ridge: [[300, -330, 300, 330]],
  brief: 'Open corn, and they can see all of it. The railway bank in front of you is cover. Let the Firefly deal with the Panther and use 75mm shells on the guns.', after: 'The regiment had 12 tanks left at nightfall. The next day it took the village of Bras.'},
 {id: 'sorinnes', name: 'Christmas Eve at Sorinnes', when: '24 December 1944', look: 'green', ground: 'snow', troop: [['firefly', 'p17'], ['sherman', 'm3'], ['sherman', 'm3']],
  foes: [['panther', 980, -90], ['panther', 1080, 130], ['pz4h', 1150, -300]], ease: .33, cover: [[420, 230, 65, 'wood'], [700, -260, 70, 'wood'], [760, 210, 45, 'farm']], ridge: [[340, -230, 360, 60]],
  brief: 'You are waiting for them, for once. The sloped front of a Panther\u2019s hull will turn even a 17-pounder most of the time, so go for the turret or wait for a side.', after: 'A Squadron knocked out two Panthers here at eleven in the morning. It was as near to the Meuse as the Germans came.'},
 {id: 'aller', name: 'The Tiger on the forest road', when: '12 April 1945', look: 'green', ground: 'forest', troop: [['comet', 'h77'], ['comet', 'h77'], ['comet', 'h77']],
  foes: [['tiger', 960, 0]], ease: 1, cover: [[330, -130, 80, 'wood'], [330, 130, 80, 'wood'], [520, -150, 85, 'wood'], [530, 150, 85, 'wood'], [700, -180, 80, 'wood'], [710, 180, 80, 'wood'], [430, -330, 70, 'wood'], [620, 350, 75, 'wood'], [980, -250, 70, 'wood'], [980, 240, 70, 'wood']], ridge: [],
  brief: 'Your 77mm can beat a Tiger, but its 88 will go through you wherever it hits. Trees block shot, so use them to get to its flank.', after: 'Sergeant Harding got round through the trees and hit it in the hull side while it was still turning its turret.'}
];
const FIGHT = Object.fromEntries(FIGHTS.map(f => [f.id, f]));

function Range(canvas, ui) {
  const c = canvas.getContext('2d'); let W = 0, H = 0, dpr = 1, s = 1, ox = 0, oy = 0, land = true, sp = 9, bg = null;
  let F = null, U = [], shots = [], fx = [], me = null, target = null, over = 0, raf = 0, last = 0, log = [], ac = null, muted = false, keys = {}, t = 0, paused = true, stats;
  const rnd = (a = 1, b = 0) => b + Math.random() * (a - b), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), dist = (a, b) => Math.hypot(a.u - b.u, a.v - b.v);
  const X = (u, v) => land ? [ox + u * s, oy + (v + FV / 2) * s] : [ox + (v + FV / 2) * s, oy + (FU - u) * s];
  const inv = (x, y) => land ? [(x - ox) / s, (y - oy) / s - FV / 2] : [FU - (y - oy) / s, (x - ox) / s - FV / 2];
  const rot = a => land ? a : a - Math.PI / 2;

  function size() {
    const r = canvas.getBoundingClientRect(); if (!r.width) return; dpr = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; canvas.width = W * dpr; canvas.height = H * dpr;
    land = W > H; s = land ? Math.min(W / FU, H / FV) : Math.min(W / FV, H / FU); ox = (W - (land ? FU : FV) * s) / 2; oy = (H - (land ? FV : FU) * s) / 2; sp = Math.max(6.2, Math.min(9.5, s * 13)); if (F) paintGround(); draw();
  }
  const G = {green: ['#7d8c57', '#6d7d4b', '#8d9a63'], corn: ['#b3a45c', '#9d9450', '#c4b56c'], desert: ['#d2b274', '#c4a263', '#dfc48b'], hill: ['#9a9468', '#87815a', '#aba57a'], snow: ['#dde4e4', '#cbd5d7', '#eef2f1'], forest: ['#76804f', '#65704a', '#858e5b']};
  function paintGround() {
    bg = document.createElement('canvas'); bg.width = W * dpr; bg.height = H * dpr; const g = bg.getContext('2d'); g.scale(dpr, dpr); const col = G[F.ground], r = hash(F.id);
    g.fillStyle = col[0]; g.fillRect(0, 0, W, H);
    const m = Math.max(W, H);
    if (F.ground === 'corn' || F.ground === 'green') { // strips of fields
      for (let i = 0; i < 9; i++) { const [x, y] = X(r() * FU, (r() - .5) * FV), w = (120 + r() * 190) * s, h = (90 + r() * 150) * s; g.save(); g.translate(x, y); g.rotate(-.25 + r() * .2); g.globalAlpha = .75; g.fillStyle = col[1 + (i % 2)]; g.fillRect(-w / 2, -h / 2, w, h); g.globalAlpha = .13; g.strokeStyle = '#2b2a16'; g.lineWidth = 1; g.beginPath(); for (let k = -h / 2; k < h / 2; k += 4) { g.moveTo(-w / 2, k); g.lineTo(w / 2, k); } g.stroke(); g.restore(); }
    }
    for (let i = 0; i < 420; i++) { g.globalAlpha = .05 + r() * .1; g.fillStyle = col[r() > .5 ? 1 : 2]; const q = (.004 + r() * .035) * m; g.beginPath(); g.ellipse(r() * W, r() * H, q * 1.8, q * .6, land ? 1.2 : -.2, 0, 7); g.fill(); }
    g.globalAlpha = 1;
    if (F.ground === 'forest') { const a = X(0, 0), b = X(FU, 0); g.strokeStyle = '#b09d72'; g.lineWidth = 38 * s; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); g.strokeStyle = 'rgba(90,72,44,.5)'; g.lineWidth = 3; for (const o of [-9, 9]) { g.beginPath(); g.moveTo(...X(0, o)); g.lineTo(...X(FU, o)); g.stroke(); } }
    // range rings from the start line, every 250 m
    g.font = '600 11px Cabin,sans-serif'; g.fillStyle = 'rgba(20,24,16,.55)';
    for (const [u1, v1, u2, v2] of F.ridge) { // crest: lit on the enemy side, shaded towards us
      for (let k = 0; k < 30; k++) { const o = k * 2.3; g.strokeStyle = `rgba(30,26,12,${.075 * (1 - k / 30)})`; g.lineWidth = 14 * s + 2; g.lineCap = 'round'; g.beginPath(); g.moveTo(...X(u1 - o, v1)); g.lineTo(...X(u2 - o, v2)); g.stroke(); g.strokeStyle = `rgba(255,250,225,${.065 * (1 - k / 30)})`; g.beginPath(); g.moveTo(...X(u1 + o, v1)); g.lineTo(...X(u2 + o, v2)); g.stroke(); }
      g.strokeStyle = 'rgba(40,34,16,.65)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(...X(u1, v1)); g.lineTo(...X(u2, v2)); g.stroke(); }
    for (const [u, v, q, kind] of F.cover) { const [x, y] = X(u, v), R = q * s;
      if (kind === 'farm') { g.save(); g.translate(x, y); g.rotate(.3); g.fillStyle = 'rgba(20,20,12,.28)'; g.fillRect(-R * .7 + 4, -R * .6 + 5, R * 1.4, R * 1.2); for (const [a, b, w, h] of [[-.7, -.7, .55, 1.3], [-.1, -.7, .85, .5], [.2, .15, .55, .5]]) { g.fillStyle = '#a4553c'; g.fillRect(a * R, b * R, w * R, h * R); g.fillStyle = 'rgba(255,230,200,.22)'; g.fillRect(a * R, b * R, w > h ? w * R : w * R / 2, w > h ? h * R / 2 : h * R); g.strokeStyle = '#3e2418'; g.lineWidth = 1; g.strokeRect(a * R, b * R, w * R, h * R); } g.restore(); }
      else for (let i = 0; i < (kind === 'rock' ? 14 : 34); i++) { const a = r() * 6.3, d = Math.sqrt(r()) * R * .92, z = (kind === 'rock' ? .16 + r() * .22 : .2 + r() * .16) * R, px = x + Math.cos(a) * d, py = y + Math.sin(a) * d; g.fillStyle = 'rgba(20,20,10,.3)'; g.beginPath(); g.arc(px + 3, py + 4, z, 0, 7); g.fill(); g.fillStyle = kind === 'rock' ? ['#a58a5a', '#937a4e', '#b99d6b'][i % 3] : F.ground === 'snow' ? ['#64756b', '#8b9a93', '#c3cecb'][i % 3] : ['#46572f', '#3b4b29', '#586a39'][i % 3]; g.beginPath(); if (kind === 'rock') { for (let k = 0; k < 6; k++) { const q2 = k / 6 * 6.3 + a; g.lineTo(px + Math.cos(q2) * z * (.7 + r() * .5), py + Math.sin(q2) * z * (.7 + r() * .4)); } } else g.arc(px, py, z, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,225,.12)'; g.beginPath(); g.arc(px - z * .25, py - z * .3, z * .5, 0, 7); g.fill(); } }
  }
  const segPt = (a, b, p) => { const dx = b.u - a.u, dy = b.v - a.v, k = Math.max(0, Math.min(1, ((p[0] - a.u) * dx + (p[1] - a.v) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(a.u + dx * k - p[0], a.v + dy * k - p[1]); };
  const blocked = (a, b) => F.cover.some(q => { const p = [q[0], q[1]], R = q[2] * .8; return Math.hypot(a.u - p[0], a.v - p[1]) > R && Math.hypot(b.u - p[0], b.v - p[1]) > R && segPt(a, b, p) < R; });
  function hullDown(from, to) { // a crest crosses the line of fire just in front of the target
    return F.ridge.some(([a, b, d, e]) => { const r = [to.u - from.u, to.v - from.v], q = [d - a, e - b], den = r[0] * q[1] - r[1] * q[0]; if (Math.abs(den) < 1e-6) return false; const k = ((a - from.u) * q[1] - (b - from.v) * q[0]) / den, m = ((a - from.u) * r[1] - (b - from.v) * r[0]) / den; return k > 0 && k < 1 && m > -.04 && m < 1.04 && (1 - k) * Math.hypot(...r) < 95; });
  }
  function facet(from, to, part) { // which plate faces the shooter, and how squarely
    const b = Math.atan2(from.v - to.v, from.u - to.u), h = part === 'tur' ? to.h + to.ta : to.h, r = wrap(b - h), ar = to.d.arm, L = to.d.L || 5, w = to.d.W || 2.7;
    const f = Math.abs(Math.cos(r)) * w, sd = Math.abs(Math.sin(r)) * (part === 'tur' ? w : L);
    const side = part === 'aim' ? sd > f : Math.random() * (f + sd) < sd;
    if (part === 'tur') return side ? ['turret side', effArmour(ar.ts, Math.PI / 2 - Math.abs(Math.asin(Math.sin(r))))] : Math.cos(r) > 0 ? ['turret front', effArmour(ar.tf, r)] : ['turret rear', effArmour(ar.ts, Math.PI - Math.abs(r))];
    return side ? ['side', effArmour(ar.hs, Math.PI / 2 - Math.abs(Math.asin(Math.sin(r))))] : Math.cos(r) > 0 ? ['front', effArmour(ar.hf, r)] : ['rear', effArmour(ar.hr, Math.PI - Math.abs(r))];
  }
  function chance(a, b) { let p = GUNS[a.gun].acc * Math.exp(-Math.pow(dist(a, b) / 1150, 1.5)); if (a.spd > 3) p *= .22; if (b.spd > 3) p *= .7; if (b.d.gunOnly) p *= .62; if (a.last === b) p += .08 * Math.min(3, a.ranged); if (a.foe) p *= F.ease || EASE; return Math.min(.96, p); }
  const alive = f => U.filter(x => !x.dead && x.foe === f);

  function unit(id, gun, u, v, foe) { const d = foe ? FOE[id] : TANK[id]; return {id, d, gun, u, v, h: foe ? Math.PI : 0, ta: 0, spon: 0, foe, load: foe ? rnd(26, 14) : 0, hurt: 0, dead: false, spd: 0, roll: 0, rec: 0, dest: null, tgt: null, last: null, ranged: 0, seen: !d.gunOnly, off: (d.off || 0) * .447, aim: 0}; }
  function start(f) {
    F = f; U = []; shots = []; fx = []; log = []; target = null; over = 0; t = 0; stats = {f: 0, h: 0, b: 0, k: 0}; const n = f.troop.length, rg = f.ridge.find(r => Math.min(r[0], r[2]) < 420), home = rg ? Math.min(rg[0], rg[2]) - 62 : 150;
    f.troop.forEach(([id, g], i) => U.push(unit(id, g, home - (i ? 14 : 0), (i - (n - 1) / 2) * 135, false))); me = U[0];
    f.foes.forEach(([id, u, v]) => U.push(unit(id, FOE[id].gun, u, v, true)));
    canvas.style.cursor = 'crosshair'; size(); paused = true; hud(); draw();
  }
  function go() { paused = false; sound(); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); }
  function stop() { paused = true; cancelAnimationFrame(raf); }
  function loop(n) { const dt = Math.min(.05, (n - last) / 1000); last = n; if (!paused) { step(dt * TS); draw(); raf = requestAnimationFrame(loop); } }

  function turn(x, to, rate, dt) { const d = wrap(to - x.h), m = rate * dt; x.h = wrap(x.h + Math.max(-m, Math.min(m, d))); return Math.abs(d); }
  function move(x, dt, sign = 1) { const nu = x.u + Math.cos(x.h) * x.off * dt * sign, nv = x.v + Math.sin(x.h) * x.off * dt * sign; if (F.cover.some(q => q[3] !== 'wood' && Math.hypot(nu - q[0], nv - q[1]) < q[2] * .75)) { x.dest = null; return; } x.u = Math.max(20, Math.min(FU - 20, nu)); x.v = Math.max(-FV / 2 + 25, Math.min(FV / 2 - 25, nv)); x.spd = x.off; x.roll += sign * x.off * dt * .12; if (Math.random() < dt * 1.6) fx.push({k: 'dust', u: x.u - Math.cos(x.h) * 24 * sign, v: x.v - Math.sin(x.h) * 24, t: 0, d: 5, r: rnd(9, 5)}); }
  function drive(x, dt) {
    if (!x.dest) return; const du = x.dest[0] - x.u, dv = x.dest[1] - x.v, d = Math.hypot(du, dv); if (d < 14) { x.dest = null; return; }
    const a = Math.atan2(dv, du), back = x.back; const e = turn(x, back ? a + Math.PI : a, .5, dt); if (e < .5) move(x, dt * (back ? .55 : 1), back ? -1 : 1);
  }
  function lay(x, tg, dt) { // traverse on to the target; returns the error
    const want = Math.atan2(tg.v - x.v, tg.u - x.u), rate = Math.PI * 2 / x.d.trav * (x.hurt ? .6 : 1);
    if (x.d.fixed && x.gun === 'm2') { const lim = x.d.fixed * Math.PI / 180, r = wrap(want - x.h); if (Math.abs(r) > lim * .9 && !x.dest && !(x === me && (keys.a || keys.d))) turn(x, want, .3, dt); x.spon = Math.max(-lim, Math.min(lim, r)); x.ta = wrap(want - x.h); return Math.abs(r) <= lim ? 0 : Math.abs(r) - lim; }
    const d = wrap(want - x.h - x.ta), m = rate * dt; x.ta = wrap(x.ta + Math.max(-m, Math.min(m, d))); return Math.abs(d);
  }
  function fire(x, tg) {
    if (x.load > 0 || x.dead || tg.dead) return false; const g = GUNS[x.gun]; x.load = 60 * AIMED / g.rof * (x.hurt ? 1.6 : 1); x.rec = 1; x.seen = true;
    const p = chance(x, tg), hit = Math.random() < p, d = dist(x, tg); if (x.last === tg) x.ranged++; else { x.last = tg; x.ranged = 0; } if (x === me) stats.f++;
    const a = Math.atan2(tg.v - x.v, tg.u - x.u), m = 34; const wall = blocked(x, tg); let eu = tg.u, ev = tg.v; if (!hit) { const o = rnd(48, 26) * (Math.random() < .5 ? -1 : 1); eu += -Math.sin(a) * o + Math.cos(a) * rnd(60, -40); ev += Math.cos(a) * o + Math.sin(a) * rnd(60, -40); }
    if (wall) { const q = F.cover.filter(q => segPt(x, tg, q) < q[2] * .8).sort((i, j) => Math.hypot(i[0] - x.u, i[1] - x.v) - Math.hypot(j[0] - x.u, j[1] - x.v))[0]; if (q) { eu = q[0]; ev = q[1]; } }
    shots.push({x, tg, hit: hit && !wall, u: x.u + Math.cos(a) * m, v: x.v + Math.sin(a) * m, eu, ev, v0: g.mv, d}); fx.push({k: 'flash', u: x.u + Math.cos(a) * m, v: x.v + Math.sin(a) * m, a, t: 0, d: .6, r: 6 + g.cal / 9});
    boom(g.cal); return true;
  }
  function land_(q) {
    const {x, tg} = q, mine = x === me, yours = tg === me;
    if (!q.hit) { fx.push({k: 'dirt', u: q.eu, v: q.ev, t: 0, d: 3, r: 14}); if (mine) say(tg, 'Missed', '#f3efdf'); return; }
    if (tg.dead) return; if (mine) stats.h++;
    if (tg.d.gunOnly) { const k = HE[x.gun] ?? .5; if (Math.random() < k) kill(tg, x); else { say(tg, x.gun === 'p2' || x.gun === 'p6' || x.gun === 'p17' ? 'Solid shot: crew still firing' : 'Near miss: crew still firing', '#ffd98a'); fx.push({k: 'dirt', u: tg.u, v: tg.v, t: 0, d: 3, r: 14}); } return; }
    let part = Math.random() < .34 ? 'tur' : 'hull'; if (hullDown(x, tg)) { if (part === 'hull' && Math.random() < .62) { say(tg, 'Hit the crest', '#f3efdf'); fx.push({k: 'dirt', u: q.eu, v: q.ev, t: 0, d: 3, r: 14}); return; } part = 'tur'; }
    const [where, arm] = facet(x, tg, part), pen = penAt(x.gun, q.d) * rnd(1.08, .92), ok = pen > arm, A = Math.min(999, Math.round(arm)), B = Math.round(pen);
    if (ok) { const dead = Math.random() < ({tiger: .35, panther: .45}[tg.id] || .55) + tg.hurt * .3; say(tg, `Through the ${where}: ${B} v ${A} mm`, '#ffb36b'); clang(.5); log.push([x.foe, x.d.name || x.d, tg.d.name, Math.round(q.d), where, B, A, 1]); if (dead) kill(tg, x); else { tg.hurt = 1; fx.push({k: 'spark', u: tg.u, v: tg.v, t: 0, d: 2, r: 18}); if (yours) ui.note('Your tank is hit. The crew is slower to load and lay the gun.'); } }
    else { if (mine) stats.b++; say(tg, `Bounced off the ${where}: ${B} v ${A >= 400 ? 'too steep' : A + ' mm'}`, '#cfe6ff'); clang(1); fx.push({k: 'spark', u: tg.u, v: tg.v, t: 0, d: 2, r: 13}); log.push([x.foe, x.d.name, tg.d.name, Math.round(q.d), where, B, A, 0]); }
  }
  function say(o, txt, col) { fx = fx.filter(f => !(f.k === 'txt' && f.o === o)); fx.push({k: 'txt', o, u: o.u, v: o.v, txt, col, t: 0, d: 10}); }
  function kill(x, by) {
    x.dead = true; x.dest = null; x.spd = 0; if (by === me) stats.k++; fx.push({k: 'boom', u: x.u, v: x.v, t: 0, d: 4, r: 30}); boom(140); if (target === x) target = null;
    if (x === me) { const n = alive(false)[0]; if (n) { me = n; ui.note(`Your tank is knocked out. You bail out and take over the ${me.d.short || me.d.name}.`); target = null; } }
    if (!alive(true).length) end(1); else if (!alive(false).length) end(-1);
  }
  function end(w) { over = w; setTimeout(() => { paused = true; ui.end(w > 0, F, {left: alive(false).length, of: F.troop.length, ...stats, log}); }, 1500); }
  function step(dt) {
    t += dt;
    for (const x of U) { x.load = Math.max(0, x.load - dt); x.rec = Math.max(0, x.rec - dt * 1.2); x.spd = 0; if (x.dead) continue;
      const foes = alive(!x.foe).filter(e => e.seen); if (over) continue;
      if (x === me) {
        const k = keys; if (k.a || k.d) { x.h = wrap(x.h + (k.d ? 1 : -1) * .5 * dt); x.dest = null; } if (k.w || k.s) { x.dest = null; move(x, dt * (k.w ? 1 : .55), k.w ? 1 : -1); } drive(x, dt);
        if (target && !target.dead) x.aim = lay(x, target, dt); else if (!(x.d.fixed && x.gun === 'm2')) { x.ta *= 1 - Math.min(1, dt * .15); }
        if (x.want && target && x.load <= 0 && x.aim < .03) { x.want = false; fire(x, target); }
        continue;
      }
      if (!foes.length) { if (!x.foe && !x.dest && dist(x, me) > 260) x.dest = [me.u - 60, x.v * .7 + me.v * .3]; drive(x, dt); continue; }
      const sees = foes.filter(e => !blocked(x, e)).sort((a, b) => dist(x, a) - dist(x, b)); const tg = sees[0]; 
      if (tg) { const e = lay(x, tg, dt), can = tg.d.gunOnly || penAt(x.gun, dist(x, tg)) > facet(x, tg, 'aim')[1] * .95, far = dist(x, tg) > (x.foe ? (x.id === 'tiger' || x.id === 'panther' ? 720 : 560) : 820);
        if (!x.d.gunOnly) { if (x.foe) { if (far && x.load > 2 && x.id !== 'tiger') { x.dest = [tg.u + 200, tg.v * .5 + x.v * .5]; x.back = false; drive(x, dt); } else { x.dest = null; turn(x, Math.atan2(tg.v - x.v, tg.u - x.u), .12, dt); } } else { drive(x, dt); if (!x.dest && !x.order) turn(x, Math.atan2(tg.v - x.v, tg.u - x.u), .15, dt); } }
        if (e < .04 && x.load <= 0 && x.spd === 0) { x.hold = (x.hold || 0) + dt; if (x.hold > (x.foe ? 4.5 : 5) && (can || x.hold > 11)) { x.hold = 0; fire(x, tg); } } }
      else if (x.foe && !x.d.gunOnly && x.id !== 'tiger') { if (!x.dest) { const e = foes.sort((a, b) => dist(x, a) - dist(x, b))[0]; x.dest = [Math.max(e.u + 250, x.u - 200), x.v * .6 + e.v * .4]; x.back = false; } drive(x, dt); }
      else { if (x.d.gunOnly || x.id === 'tiger') { const e = foes.sort((a, b) => dist(x, a) - dist(x, b))[0]; lay(x, e, dt); if (x.id === 'tiger') turn(x, Math.atan2(e.v - x.v, e.u - x.u), .08, dt); } else { if (!x.foe && !x.dest && dist(x, me) > 230) { x.dest = [me.u - 50, me.v + (x.v > me.v ? 70 : -70)]; x.back = false; } drive(x, dt); } }
    }
    for (const x of U) if (x.foe && !x.seen && alive(false).some(e => dist(e, x) < 420 && !blocked(e, x))) x.seen = true;
    for (const q of shots) { const dx = q.eu - q.u, dy = q.ev - q.v, d = Math.hypot(dx, dy), m = q.v0 * dt * .55; if (d <= m) { q.done = 1; land_(q); } else { q.pu = q.u; q.pv = q.v; q.u += dx / d * m; q.v += dy / d * m; } } shots = shots.filter(q => !q.done);
    for (const f of fx) f.t += dt; fx = fx.filter(f => f.t < f.d);
    for (const x of U) if (x.dead && Math.random() < dt * .7) fx.push({k: 'smoke', u: x.u, v: x.v, t: 0, d: 14, r: rnd(12, 7)});
    hud();
  }
  function advice() {
    if (!target || target.dead || !me) return null; const d = dist(me, target), pen = Math.round(penAt(me.gun, d)); if (blocked(me, target)) return {d, txt: 'No clear shot. Something is in the way.', ok: 0};
    if (target.d.gunOnly) { const h = HE[me.gun]; return {d, txt: h < .5 ? 'Solid shot only does harm if it lands on the gun itself.' : 'High explosive. A hit should silence it.', ok: h < .5 ? .5 : 1}; }
    const hd = hullDown(me, target), [w, a] = facet(me, target, hd ? 'tur' : 'aim'); const A = Math.round(a); return {d, txt: `${w[0].toUpperCase() + w.slice(1)}: ${pen} mm shot v ${A > 400 ? 'steel too steep to bite' : A + ' mm steel'}${hd ? ', only the turret shows' : ''}`, ok: pen > A * 1.05 ? 1 : pen > A * .92 ? .5 : 0};
  }
  function hud() { ui.hud({me, target, over, adv: advice(), load: me ? 1 - me.load / (60 * AIMED / GUNS[me.gun].rof * (me.hurt ? 1.6 : 1)) : 0, aimed: me && target && me.aim < .03, moving: me && me.spd > 0, want: me && me.want, p: me && target && !target.dead ? chance(me, target) : 0, foes: alive(true).length, seen: alive(true).filter(q => q.seen).length, ours: alive(false).length}); }

  function draw() {
    if (!F || !bg) return; c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(bg, 0, 0); c.scale(dpr, dpr);
    if (me && me.dest) { const [x, y] = X(...me.dest); c.strokeStyle = 'rgba(255,255,240,.8)'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 8, 0, 7); c.stroke(); c.setLineDash([4, 6]); c.beginPath(); c.moveTo(...X(me.u, me.v)); c.lineTo(x, y); c.stroke(); c.setLineDash([]); }
    for (const f of fx) if (f.k === 'dust' || f.k === 'dirt') { const [x, y] = X(f.u, f.v), k = f.t / f.d; c.globalAlpha = (1 - k) * (f.k === 'dirt' ? .8 : .32); c.fillStyle = F.ground === 'snow' ? '#fff' : f.k === 'dirt' ? '#5d4b2f' : '#e2cd9f'; c.beginPath(); c.arc(x, y, f.r * (.4 + k), 0, 7); c.fill(); } c.globalAlpha = 1;
    if (target && !target.dead && me) { const a = X(me.u, me.v), b = X(target.u, target.v); c.strokeStyle = 'rgba(255,255,240,.55)'; c.lineWidth = 1.2; c.setLineDash([2, 6]); c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); c.setLineDash([]); }
    for (const x of [...U].sort((a, b) => b.dead - a.dead)) { const [px, py] = X(x.u, x.v); if (x.foe && !x.seen && !x.dead) continue;
      const z = x.d.gunOnly ? sp * .8 : sp;
      if (x === me && !x.dead) { c.strokeStyle = '#fff'; c.lineWidth = 2; c.globalAlpha = .9; c.beginPath(); c.arc(px, py, z * 4.4, 0, 7); c.stroke(); c.globalAlpha = 1; }
      if (x === target) { c.strokeStyle = '#ff5a4a'; c.lineWidth = 2.5; const q = z * 4.6; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(px, py, q, i * 1.571 + .35, i * 1.571 + 1.22); c.stroke(); } }
      c.save(); c.translate(px, py); c.rotate(rot(x.h)); c.scale(z, z); c.fillStyle = 'rgba(12,14,8,.3)'; if (!x.d.gunOnly) { c.beginPath(); c.roundRect(-x.d.L / 2 + .3, -x.d.W / 2 + .35, x.d.L, x.d.W, .3); c.fill(); }
      const fixed = x.d.fixed && x.gun === 'm2'; drawTop(c, x.d, x.foe ? x.d.col : F.look, {tur: x.ta, spon: x.spon, roll: x.roll, wreck: x.dead, recoil: x.rec * (fixed ? 0 : 1), lw: .09}); c.restore();
      if (x.hurt && !x.dead) { c.fillStyle = '#ffb36b'; c.font = '700 11px Cabin,sans-serif'; c.textAlign = 'center'; c.fillText('damaged', px, py + z * 4.4 + 12); } }
    for (const q of shots) { const [x, y] = X(q.u, q.v), a = rot(Math.atan2(q.ev - q.v, q.eu - q.u)); c.strokeStyle = q.x.foe ? '#d9ffb8' : '#ffd9a0'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x - Math.cos(a) * 26, y - Math.sin(a) * 26); c.stroke(); }
    for (const f of fx) { const [x, y] = X(f.u, f.v), k = f.t / f.d;
      if (f.k === 'smoke') { c.globalAlpha = (1 - k) * .5; c.fillStyle = '#26221f'; c.beginPath(); c.arc(x + k * 26, y - k * 40, f.r * (.5 + k * 1.7), 0, 7); c.fill(); }
      if (f.k === 'flash') { c.globalAlpha = 1 - k; c.save(); c.translate(x, y); c.rotate(rot(f.a)); c.fillStyle = '#fff3c0'; c.beginPath(); c.ellipse(f.r * .6, 0, f.r * 1.4, f.r * .55, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,150,50,.7)'; c.beginPath(); c.ellipse(f.r * .9, 0, f.r * 2.1, f.r * .9, 0, 0, 7); c.fill(); c.restore(); }
      if (f.k === 'boom') { c.globalAlpha = 1 - k; c.fillStyle = k < .3 ? '#fff0b0' : '#ee7a2c'; c.beginPath(); c.arc(x, y, f.r * (.3 + Math.sqrt(k)), 0, 7); c.fill(); }
      if (f.k === 'spark') { c.globalAlpha = 1 - k; c.strokeStyle = '#ffe9a8'; c.lineWidth = 2; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * .785 + f.u; c.moveTo(x + Math.cos(a) * f.r * k, y + Math.sin(a) * f.r * k); c.lineTo(x + Math.cos(a) * f.r * (k + .5), y + Math.sin(a) * f.r * (k + .5)); } c.stroke(); } }
    c.globalAlpha = 1; c.font = '600 14px Cabin,sans-serif'; c.textAlign = 'center'; c.lineJoin = 'round';
    for (const f of fx) if (f.k === 'txt') { const [x, y] = X(f.u, f.v), k = f.t / f.d, w = c.measureText(f.txt).width / 2 + 8, tx = Math.max(w, Math.min(W - w, x)), ty = Math.max(20, y - sp * 5 - 8 - k * 12); c.globalAlpha = Math.min(1, (1 - k) * 3); c.fillStyle = 'rgba(22,28,28,.86)'; c.beginPath(); c.roundRect(tx - w, ty - 15, w * 2, 21, 4); c.fill(); c.fillStyle = f.col; c.fillText(f.txt, tx, ty); } c.globalAlpha = 1;
  }
  // sound: short filtered noise, no files
  function sound() { if (!ac) try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch { } if (ac && ac.state === 'suspended') ac.resume(); }
  function boom(cal) { if (!ac || muted) return; const n = ac.sampleRate * .7 | 0, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / n * 9); const q = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); q.buffer = b; f.type = 'lowpass'; f.frequency.value = 1500 - Math.min(1200, cal * 10); g.gain.value = Math.min(.5, .12 + cal / 330); q.connect(f).connect(g).connect(ac.destination); q.start(); }
  function clang(k) { if (!ac || muted) return; for (const h of [1, 2.76, 5.4]) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 420 * h * k; g.gain.setValueAtTime(.05 / h, ac.currentTime); g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + .5 / h + .1); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + .7); } }

  canvas.addEventListener('pointerdown', e => {
    if (paused || over || !me) return; const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, near = f => U.filter(q => !q.dead && q.foe === f && (!f || q.seen)).map(q => { const p = X(q.u, q.v); return [Math.hypot(p[0] - x, p[1] - y), q]; }).sort((a, b) => a[0] - b[0])[0];
    const en = near(true), fr = near(false); if (en && en[0] < 40) { if (target === en[1]) shoot(); else { target = en[1]; me.want = false; } hud(); return; }
    if (fr && fr[0] < 26 && fr[1] !== me) { me.want = false; me = fr[1]; me.dest = null; target = null; ui.note(`You now command the ${me.d.name}.`); hud(); return; }
    const [u, v] = inv(x, y); const a = Math.abs(wrap(Math.atan2(v - me.v, u - me.u) - me.h)); me.back = a > 1.9 && Math.hypot(u - me.u, v - me.v) < 320; me.dest = [Math.max(20, Math.min(FU - 20, u)), Math.max(-FV / 2 + 25, Math.min(FV / 2 - 25, v))];
  });
  function shoot() { if (!me || paused || over) return; if (!target || target.dead) { const e = alive(true).filter(q => q.seen).sort((a, b) => dist(me, a) - dist(me, b))[0]; if (e) target = e; } if (target) me.want = true; hud(); }
  addEventListener('keydown', e => { if (paused || e.ctrlKey || e.metaKey || e.altKey) return; const k = {ArrowUp: 'w', ArrowDown: 's', ArrowLeft: 'a', ArrowRight: 'd'}[e.key] || e.key.toLowerCase(); if ('wasd'.includes(k) && k.length === 1) { keys[k] = 1; e.preventDefault(); } if (e.key === ' ') { e.preventDefault(); shoot(); } if (k === 'tab' || k === 'e') { e.preventDefault(); const q = alive(true).filter(z => z.seen); target = q[(q.indexOf(target) + 1) % q.length] || null; } });
  addEventListener('keyup', e => { const k = {ArrowUp: 'w', ArrowDown: 's', ArrowLeft: 'a', ArrowRight: 'd'}[e.key] || e.key.toLowerCase(); keys[k] = 0; }); addEventListener('blur', () => keys = {});
  return {start, go, stop, size, shoot, halt() { if (me) me.dest = null; }, mute(v) { muted = v; }, get fight() { return F; }, get paused() { return paused; }, _: {get U() { return U; }, get me() { return me; }, step, draw, set target(x) { target = x; }, get over() { return over; }}};
}
