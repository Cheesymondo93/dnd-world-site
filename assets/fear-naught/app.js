// Fear Naught: page logic. Journey map, tank pages and the Range menus.
const $ = s => document.querySelector(s), KEY = 'fear-naught-v1', A = 'assets/fear-naught/';
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
let save = {ch: 0, st: 0, calls: {}, done: {}, won: {}, far: {}};
try { save = {...save, ...JSON.parse(localStorage.getItem(KEY) || '{}')}; } catch { }
if (!(CHAPTERS[save.ch] || {stops: []}).stops[save.st]) save.ch = save.st = 0;
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { } };
const kmh = m => Math.round(m * 1.609);
function fit(cv) { const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); const c = cv.getContext('2d'); c.scale(d, d); return [c, r.width, r.height]; }

/* ---------- journey ---------- */
const mapC = $('#map'), J = {cam: {x: 0, y: 0, z: 1}, to: null, img: {}, W: 0, H: 0, tank: {x: 0, y: 0, h: 0, roll: 0}, drive: null, raf: 0, dust: []};
const merc = la => Math.log(Math.tan(Math.PI / 4 + la * Math.PI / 360));
const proj = (m, [lo, la]) => { const [a, b, c, d] = m.b; return [(lo - a) / (c - a) * m.w, (merc(d) - merc(la)) / (merc(d) - merc(b)) * m.h]; };
const miles = (a, b) => { const r = Math.PI / 180, x = (b[0] - a[0]) * r * Math.cos((a[1] + b[1]) / 2 * r), y = (b[1] - a[1]) * r; return Math.hypot(x, y) * 3959; };
CHAPTERS.forEach((c, n) => c.stops.forEach(s => { const k = s.call; if (k) for (let i = 0; i < n % 3; i++) { k.o.push(k.o.shift()); k.a = (k.a + 2) % 3; } })); // so the real answer is not always in the same place
for (const ch of CHAPTERS) { // smooth the way points into paths, in map pixels
  let prev = null; ch.stops.forEach(s => {
    const pts = prev ? [prev, ...(s.via || []), s.at] : [s.at]; s.p = proj(ch.map, s.at); s.mi = 0; for (let i = 1; i < pts.length; i++) s.mi += miles(pts[i - 1], pts[i]); if (s.jump) s.mi = 0;
    const P = pts.map(q => proj(ch.map, q)), out = [P[0]]; for (let i = 0; i < P.length - 1; i++) { const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2; for (let k = 1; k <= 14; k++) { const t = k / 14, f = j => .5 * (2 * p1[j] + (p2[j] - p0[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t * t + (3 * p1[j] - p0[j] - 3 * p2[j] + p3[j]) * t * t * t); out.push([f(0), f(1)]); } }
    s.path = out; s.len = [0]; for (let i = 1; i < out.length; i++) s.len.push(s.len[i - 1] + Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1])); prev = s.at; });
}
const upTo = (ci, si) => { let n = 0; CHAPTERS.forEach((c, i) => c.stops.forEach((s, j) => { if (i < ci || i === ci && j <= si) n += s.mi; })); return n; };
const ch = () => CHAPTERS[save.ch], st = () => ch().stops[save.st];
const minZ = () => Math.max(J.W / ch().map.w, J.H / ch().map.h);
function clampCam(k) { k.z = Math.max(minZ(), Math.min(2.4, k.z)); const m = ch().map, hw = J.W / 2 / k.z, hh = J.H / 2 / k.z; k.x = Math.max(hw, Math.min(m.w - hw, k.x)); k.y = Math.max(hh, Math.min(m.h - hh, k.y)); return k; }
function frame(si) { // a view that takes in this stop and its neighbours
  const s = ch().stops[si], P = [s.p, ...(si ? s.path : [])], nx = ch().stops[si + 1]; if (nx) P.push(nx.p); const xs = P.map(p => p[0]), ys = P.map(p => p[1]), w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
  return clampCam({z: Math.min(1.35, (J.W - 110) / Math.max(w, 90), (J.H - 130) / Math.max(h, 70)), x: (Math.max(...xs) + Math.min(...xs)) / 2, y: (Math.max(...ys) + Math.min(...ys)) / 2});
}
function mapImg() { const id = ch().id; if (!J.img[id]) { const i = J.img[id] = new Image(); i.onload = () => { drawMap(); const n = CHAPTERS[save.ch + 1]; if (n && !J.img[n.id]) { (J.img[n.id] = new Image()).src = A + `maps/${n.id}.webp`; J.img[n.id].onload = drawMap; } }; i.src = A + `maps/${id}.webp`; } return J.img[id]; }
function sizeMap() { const r = mapC.getBoundingClientRect(); if (!r.width) return; const d = Math.min(2, devicePixelRatio || 1); J.W = r.width; J.H = r.height; J.d = d; mapC.width = Math.round(r.width * d); mapC.height = Math.round(r.height * d); J.cam = frame(save.st); J.to = null; drawMap(); }
function drawMap() {
  if (!J.W) return; const c = mapC.getContext('2d'), k = J.cam, m = ch().map, im = mapImg(), S = ch().stops, cur = save.st; c.setTransform(J.d, 0, 0, J.d, 0, 0); c.fillStyle = '#86a5a7'; c.fillRect(0, 0, J.W, J.H);
  const X = p => [(p[0] - k.x) * k.z + J.W / 2, (p[1] - k.y) * k.z + J.H / 2]; const [ix, iy] = X([0, 0]); if (im.complete && im.naturalWidth) c.drawImage(im, ix, iy, m.w * k.z, m.h * k.z);
  c.lineJoin = c.lineCap = 'round'; const run = J.drive ? J.drive.i : cur;
  const line = (s, frac, style) => { const L = s.len[s.len.length - 1] * frac; c.beginPath(); s.path.forEach((p, i) => { if (s.len[i] <= L || !i) { const q = X(p); i ? c.lineTo(...q) : c.moveTo(...q); } }); if (frac < 1 && J.drive) c.lineTo(...X([J.tank.x, J.tank.y])); for (const [col, w, d] of style) { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(d || []); c.stroke(); } c.setLineDash([]); };
  S.forEach((s, i) => { if (i > run && i > 0) line(s, 1, [['rgba(255,255,255,.55)', 5], ['rgba(70,22,20,.8)', 2.2, [2, 8]]]); });
  S.forEach((s, i) => { if (i > 0 && i <= run && !(s.jump)) line(s, J.drive && i === run ? J.drive.f : 1, [['rgba(255,250,240,.85)', 8], ['#b3262b', 4.5]]); });
  const used = []; const free = (x, y, w, h) => { if (x < 2 || x + w > J.W - 2 || y < 2 || y + h > J.H - 2) return false; for (const u of used) if (x < u[0] + u[2] && x + w > u[0] && y < u[1] + u[3] && y + h > u[1]) return false; return true; };
  const tp = X([J.tank.x, J.tank.y]); used.push([tp[0] - 24, tp[1] - 24, 48, 48]); used.push([0, 0, 150, 48]); used.push([J.W - 62, 0, 62, 106]);
  const label = (x, y, txt, font, col, halo, pad) => { c.font = font; const w = c.measureText(txt).width, h = 17; for (const [dx, dy] of [[pad, 5], [-w - pad, 5], [-w / 2, -pad - 4], [-w / 2, pad + 15]]) if (free(x + dx - 3, y + dy - h + 3, w + 6, h + 3)) { used.push([x + dx - 3, y + dy - h + 3, w + 6, h + 3]); c.textAlign = 'left'; c.lineWidth = 4; c.strokeStyle = halo; c.strokeText(txt, x + dx, y + dy); c.fillStyle = col; c.fillText(txt, x + dx, y + dy); return; } };
  S.forEach(s => { const [x, y] = X(s.p); used.push([x - 9, y - 9, 18, 18]); });
  const order = [run, run + 1, run - 1, ...S.keys()]; const seen = new Set(); for (const i of order) { const s = S[i]; if (!s || seen.has(i)) continue; seen.add(i); const [x, y] = X(s.p); label(x, y, s.place, `700 ${i === run ? 17 : 15}px Cabin,sans-serif`, i <= run ? '#8a1a1f' : '#2a2320', 'rgba(255,253,245,.9)', i === run ? 26 : 12); }
  for (const [n, lo, la] of ch().towns) { const [x, y] = X(proj(m, [lo, la])); if (S.some(s => { const q = X(s.p); return Math.hypot(q[0] - x, q[1] - y) < 26; })) continue; if (/Depression|Hill/.test(n) === false) { c.fillStyle = '#2b3635'; c.fillRect(x - 2.5, y - 2.5, 5, 5); } label(x, y, n, '600 14px Cabin,sans-serif', '#2b3635', 'rgba(255,255,250,.72)', 7); }
  S.forEach((s, i) => { const [x, y] = X(s.p); if (i === cur && !J.drive) return; c.beginPath(); c.arc(x, y, 7, 0, 7); c.fillStyle = i <= run ? '#b3262b' : '#fffdf5'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = i <= run ? '#fffdf5' : '#8a1a1f'; c.stroke(); });
  for (const d of J.dust) { const [x, y] = X(d); c.globalAlpha = (1 - d[2]) * .4; c.fillStyle = ch().snow ? '#fff' : '#f0dfb8'; c.beginPath(); c.arc(x, y, 5 + d[2] * 13, 0, 7); c.fill(); } c.globalAlpha = 1;
  const t = TANK[ch().tank]; c.save(); c.translate(...tp); c.fillStyle = 'rgba(255,253,245,.35)'; c.beginPath(); c.arc(0, 0, 32, 0, 7); c.fill(); c.rotate(J.tank.h); c.scale(8.6, 8.6); c.fillStyle = 'rgba(16,18,10,.35)'; c.beginPath(); c.roundRect(-t.L / 2 + .25, -t.W / 2 + .4, t.L, t.W, .3); c.fill(); drawTop(c, t, ch().look, {roll: J.tank.roll, lw: .1}); c.restore();
}
function park() { const s = st(), n = s.path.length; J.tank.x = s.p[0]; J.tank.y = s.p[1]; const a = s.path[n - 2], b = s.path[n - 1], nx = ch().stops[1]; J.tank.h = n > 1 && !s.jump ? Math.atan2(b[1] - a[1], b[0] - a[0]) : nx && !save.st ? Math.atan2(nx.path[3][1] - nx.path[0][1], nx.path[3][0] - nx.path[0][0]) : 0; }
function tick(now) {
  const dt = Math.min(.05, (now - (J.last || now)) / 1000); J.last = now; let busy = false;
  if (J.drive) { const D = J.drive, s = ch().stops[D.i], L = s.len[s.len.length - 1]; D.t += dt / D.dur; const e = D.t < .5 ? 2 * D.t * D.t : 1 - Math.pow(-2 * D.t + 2, 2) / 2; D.f = Math.min(1, e); const d = L * D.f; let i = 1; while (i < s.len.length - 1 && s.len[i] < d) i++; const q = (d - s.len[i - 1]) / (s.len[i] - s.len[i - 1] || 1), a = s.path[i - 1], b = s.path[i], x = a[0] + (b[0] - a[0]) * q, y = a[1] + (b[1] - a[1]) * q; const w = Math.atan2(b[1] - a[1], b[0] - a[0]), dh = Math.atan2(Math.sin(w - J.tank.h), Math.cos(w - J.tank.h)); J.tank.h += dh * Math.min(1, dt * 9); J.tank.roll += Math.hypot(x - J.tank.x, y - J.tank.y) * J.cam.z / 8.6; J.tank.x = x; J.tank.y = y;
    if (Math.random() < .5) J.dust.push([x - Math.cos(w) * 22 / J.cam.z, y - Math.sin(w) * 22 / J.cam.z, 0]); $('#odoM').textContent = Math.round(upTo(save.ch, D.i - 1) + s.mi * D.f).toLocaleString('en-GB');
    if (D.t >= 1) { J.drive = null; arrive(D.i); } busy = true; }
  if (J.dust.length) { J.dust.forEach(d => d[2] += dt * 1.1); J.dust = J.dust.filter(d => d[2] < 1); busy = true; }
  if (J.to) { const k = J.cam, g = J.to, e = 1 - Math.exp(-dt * 3.4); k.x += (g.x - k.x) * e; k.y += (g.y - k.y) * e; k.z += (g.z - k.z) * e; if (Math.hypot(g.x - k.x, g.y - k.y) * k.z < .6 && Math.abs(g.z - k.z) < .002) { J.cam = g; J.to = null; } busy = true; }
  drawMap(); if (busy) J.raf = requestAnimationFrame(tick); else { J.raf = 0; J.last = 0; }
}
const wake = () => { if (!J.raf) { J.last = 0; J.raf = requestAnimationFrame(tick); } };
function driveTo(i) { const s = ch().stops[i]; if (s.jump || calm) { save.st = i; park(); arrive(i); return; } J.to = frame(i); J.drive = {i, t: 0, f: 0, dur: Math.max(2.6, Math.min(5.5, s.len[s.len.length - 1] * frame(i).z / 110))}; $('#stop').inert = true; wake(); }
function arrive(i) { save.st = i; save.far[ch().id] = Math.max(save.far[ch().id] || 0, i); if (i === ch().stops.length - 1) save.done[ch().id] = 1; keep(); $('#stop').inert = false; history.replaceState(null, '', `#journey/${ch().id}/${i + 1}`); J.to = frame(i); wake(); chapters(); panel(); }
function chapters() { const el = $('#chapters'); el.innerHTML = CHAPTERS.map((c, i) => `<button role="tab" aria-selected="${i === save.ch}" class="${i === save.ch ? 'on' : ''} ${save.done[c.id] ? 'done' : ''}" data-i="${i}"><small>${c.yr}</small>${c.name}</button>`).join(''); const b = el.children[save.ch]; el.scrollTo({left: b.offsetLeft - el.clientWidth / 2 + b.clientWidth / 2}); }
function openChapter(i, s = 0) { J.drive = null; J.dust = []; save.ch = i; save.st = Math.min(s, CHAPTERS[i].stops.length - 1); park(); const r = mapC.getBoundingClientRect(); if (r.width) { J.W = r.width; J.H = r.height; J.cam = frame(save.st); } arrive(save.st); }
function panel() {
  const c = ch(), s = st(), t = TANK[c.tank], id = c.id + save.st, picked = save.calls[id], end = save.st === c.stops.length - 1, nx = c.stops[save.st + 1], nc = CHAPTERS[save.ch + 1];
  $('#odoM').textContent = Math.round(upTo(save.ch, save.st)).toLocaleString('en-GB');
  let h = `<p class="when">${s.date}</p><h2>${s.head}</h2><p class="where">${s.place}</p>`;
  if (!save.ch && !save.st) h += '<p>You are following one real unit, the 3rd Royal Tank Regiment, from its first day of fighting to its last. It went through cruisers, Honeys, Grants, Shermans and Comets on the way.</p>';
  h += s.text.map(p => `<p>${p}</p>`).join('');
  if (s.call) { const k = s.call; h += `<div class="call"><h3>${k.q}</h3>${k.o.map((o, i) => `<button data-call="${i}" ${picked != null ? 'disabled' : ''} class="${picked != null && i === k.a ? 'real' : ''} ${picked === i ? 'mine' : ''}">${o}${picked != null && i === k.a ? `<em>What the regiment did${picked === i ? ', and what you chose' : ''}</em>` : picked === i ? '<em>Your choice</em>' : ''}</button>`).join('')}${picked != null ? `<p>${k.r}</p>` : ''}</div>`; }
  if (s.tanks) h += `<p class="run"><b>Tanks</b>${s.tanks}</p>`;
  if (s.fight) h += `<div class="acts"><a class="btn alt" href="#range/${s.fight}">${save.won[s.fight] ? 'Fight it again' : 'Fight it on the Range'}</a></div>`;
  if (!s.quiet && (save.st === 0 || s.fight)) h += `<button class="meet" data-tank="${t.id}"><canvas></canvas><span><b>${t.name}</b><span>The regiment\u2019s tank here. See inside it.</span></span></button>`;
  if (c.note && !save.st) h += `<p class="where">${c.note}</p>`;
  if (end) { const all = Object.keys(save.calls).length; h += !nc ? `<p>About ${Math.round(upTo(99, 99)).toLocaleString('en-GB')} miles by this route, not counting the sea crossings.${all ? ` You made ${all} of the regiment\u2019s decisions and matched it on ${score()}.` : ''}</p>` : ''; }
  h += `<div class="go">${save.st ? '<button class="btn alt" data-go="-1">Back</button>' : ''}${nx ? `<button class="btn" data-go="1">${nx.jump ? 'Go' : 'Drive'} on${/^(South|North|Behind|Below)/.test(nx.place) ? '' : ' to ' + nx.place.replace(/^The /, 'the ')}</button>` : nc ? `<button class="btn" data-go="ch">Next: ${nc.name}, ${nc.yr}</button>` : '<a class="btn" href="#tanks">Look round the tanks</a>'}</div>`;
  const el = $('#stop'); el.innerHTML = h; el.scrollTop = 0; const cv = el.querySelector('.meet canvas'); if (cv) thumb(cv, t, c.look);
}
const score = () => Object.entries(save.calls).filter(([k, v]) => { const m = k.match(/^([a-z]+)(\d+)$/), s = m && CHAPTERS.find(c => c.id === m[1])?.stops[m[2]]; return s && s.call && s.call.a === v; }).length;
function thumb(cv, t, look) { const [c, w, h] = fit(cv); const top = t.side.cup[2], x1 = Math.max(t.L / 2, t.side.gun[1]), x0 = -t.L / 2, k = Math.min((w - 8) / (x1 - x0 + .2), (h - 8) / (top + .1)); c.translate(w / 2 - (x1 + x0) / 2 * k, h - 4); c.scale(k, -k); drawSide(c, t, look); }
$('#stop').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.call) { save.calls[ch().id + save.st] = +b.dataset.call; keep(); const y = $('#stop').scrollTop; panel(); $('#stop').scrollTop = y; }
  if (b.dataset.tank) location.hash = '#tanks/' + b.dataset.tank;
  if (b.dataset.go === '1') driveTo(save.st + 1); if (b.dataset.go === '-1') { save.st--; park(); arrive(save.st); } if (b.dataset.go === 'ch') openChapter(save.ch + 1);
});
$('#chapters').addEventListener('click', e => { const b = e.target.closest('button'); if (b) openChapter(+b.dataset.i); });
{ // pan and zoom
  const P = new Map(); let moved = 0, pd = 0; const at = (x, y) => [(x - J.W / 2) / J.cam.z + J.cam.x, (y - J.H / 2) / J.cam.z + J.cam.y];
  const zoom = (f, x = J.W / 2, y = J.H / 2) => { if (J.drive) return; J.to = null; const a = at(x, y); J.cam.z = Math.max(minZ(), Math.min(2.4, J.cam.z * f)); const b = at(x, y); J.cam.x += a[0] - b[0]; J.cam.y += a[1] - b[1]; clampCam(J.cam); drawMap(); };
  mapC.addEventListener('pointerdown', e => { mapC.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.offsetX, e.offsetY]); moved = 0; });
  mapC.addEventListener('pointermove', e => { const p = P.get(e.pointerId); if (!p || J.drive) return; const q = [e.offsetX, e.offsetY]; if (P.size === 1) { J.to = null; J.cam.x -= (q[0] - p[0]) / J.cam.z; J.cam.y -= (q[1] - p[1]) / J.cam.z; moved += Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1]); clampCam(J.cam); drawMap(); } P.set(e.pointerId, q); if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pd) zoom(d / pd, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pd = d; moved = 99; } });
  const up = e => { if (P.has(e.pointerId) && moved < 8 && !J.drive && e.type === 'pointerup') { const i = ch().stops.findIndex(s => Math.hypot((s.p[0] - J.cam.x) * J.cam.z + J.W / 2 - e.offsetX, (s.p[1] - J.cam.y) * J.cam.z + J.H / 2 - e.offsetY) < 20); if (i >= 0 && i !== save.st) { if (i === save.st + 1) driveTo(i); else { save.st = i; park(); arrive(i); } } } P.delete(e.pointerId); pd = 0; };
  mapC.addEventListener('pointerup', up); mapC.addEventListener('pointercancel', up);
  mapC.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(-e.deltaY * .0016), e.offsetX, e.offsetY); }, {passive: false});
  $('#zoom').addEventListener('click', e => { if (e.target.dataset.z) zoom(+e.target.dataset.z); });
}

/* ---------- tanks ---------- */
const T = {id: 'crusader', cut: 0, cutTo: 0, on: 0, roll: 0, m: 500, gun: 0, ang: 0, raf: 0};
const LOOK = {mk6: 'grey', a9: 'sand', a10: 'grey', a13: 'green', matilda: 'sand', valentine: 'sand', crusader: 'sand', stuart: 'sand', grant: 'sand'};
const lk = id => LOOK[id] || 'green';
function lineup() {
  const el = $('#lineup'); if (el.children.length) return; const k = innerWidth < 860 ? 15 : 21;
  for (const t of TANKS) { const b = document.createElement('button'), cv = document.createElement('canvas'), x1 = Math.max(t.L / 2, t.side.gun[1], t.side.gun2 ? t.side.gun2[1] : 0) + .15, x0 = -t.L / 2 - .15; b.dataset.id = t.id; cv.style.width = (x1 - x0) * k + 'px'; cv.style.height = 3.2 * k + 'px'; b.append(cv, t.short); b.setAttribute('aria-label', t.name); el.append(b); const [c] = fit(cv); c.translate(-x0 * k, 3.2 * k - 3); c.scale(k, -k); drawSide(c, t, lk(t.id)); }
}
$('#lineup').addEventListener('click', e => { const b = e.target.closest('button'); if (b) location.hash = '#tanks/' + b.dataset.id; });
const tons = w => `${w} tons`;
function showTank(id) {
  const t = TANK[id] || TANK.crusader; if (T.id !== t.id || !$('#tank').children.length) { T.id = t.id; T.on = 0; T.gun = 0; T.m = 500; } const g = t.guns.map(x => GUNS[x].n);
  document.querySelectorAll('#lineup button').forEach(b => { const on = b.dataset.id === t.id; b.classList.toggle('on', on); if (on) $('#lineup').scrollTo({left: b.offsetLeft - $('#lineup').clientWidth / 2 + b.clientWidth / 2}); });
  const steel = a => `${a[0]} mm`, S = [['Type', t.role], ['Built', t.made], ['In British use', t.years], ['Number made', t.built], ['Weight', tons(t.w)], ['Length', `${t.L} m`], ['Height', `${t.H} m`], ['Crew', t.side.crew.length + (t.id === 'a9' ? 1 : 0)], ['Main gun', g.join(' or ')], ['Shells carried', t.ammo], ['Engine', `${t.hp} hp`], ['Power for weight', `${(t.hp / t.w).toFixed(1)} hp per ton`], ['Road speed', `${t.mph} mph`], ['Across country', `about ${t.off} mph`], ['Range on roads', `${t.range} miles`], ['Hull front', steel(t.arm.hf)], ['Hull side', steel(t.arm.hs)], ['Turret front', steel(t.arm.tf)]].filter(r => r[1] != null);
  $('#tank').innerHTML = `<div class="hero"><div class="in"><h2>${t.name}</h2><p class="lede">${t.lede}</p><div class="swap" role="group" aria-label="View"><button data-cut="0">Outside</button><button data-cut="1">Inside</button></div></div><div class="in"><div class="stagebox"><canvas id="stage" role="img" aria-label="Side view of the ${t.name}"></canvas><div id="pins"></div></div></div></div>
  <div class="cap"><div class="in" id="cap" aria-live="polite"></div></div>
  <div class="body"><div><section><h3>How it was used</h3><p>${t.used}</p></section><section><h3>What it achieved</h3><p>${t.effect}</p></section><section><h3>Where it fought</h3><p>${t.where}.</p></section><section><h3>What crews got</h3><p><b>For:</b> ${t.good}.<br><b>Against:</b> ${t.bad}.</p></section></div>
  <dl class="stats">${S.map(r => `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('')}</dl>
  <section class="full gt" id="gt"></section>
  <section class="full top"><canvas id="spin" role="img" aria-label="The tank from above, turret turning"></canvas><p><b>Turret: ${t.travT}.</b><br>${t.fixed ? 'The small turret turns all the way round. The 75mm in the hull does not.' : `The turret here is turning at about its real speed, roughly ${t.trav} seconds for a full circle. A Tiger\u2019s could take 45 seconds or more.`}</p></section>
  <section class="full acts"><a class="btn" href="#range/own/${t.id}">Take it to the Range</a></section></div>`;
  $('#tank').scrollTop = 0; stage(); spots(); versus(); T.raf || (T.raf = requestAnimationFrame(spin));
}
function geo() { const t = TANK[T.id], cv = $('#stage'), w = cv.parentNode.clientWidth, x1 = Math.max(t.L / 2, t.side.gun[1], t.side.gun2 ? t.side.gun2[1] : 0) + .2, x0 = -t.L / 2 - .3, h = Math.min(innerHeight * .46, 400), k = Math.min(w / (x1 - x0), (h - 14) / 3.15, 118); return {t, cv, w, h: Math.max((t.side.cup[2] + .3) * k + 14, 120), k, ox: w / 2 - (x0 + x1) / 2 * k}; }
function stage() { const G = geo(); G.cv.style.height = G.h + 'px'; $('.hero').style.setProperty('--g', Math.round(G.k * .95 + 14) + 'px'); const [c] = fit(G.cv); c.translate(G.ox, G.h - 12); c.scale(G.k, -G.k); drawSide(c, G.t, lk(T.id), {cut: T.cut, roll: T.roll, hot: T.cutTo ? T.on : -1}); }
const DOES = {Commander: 'Finds the enemy, picks the target and tells everyone else what to do, usually with his head out of the hatch.', Gunner: 'Turns the turret, lays the sight and fires. Sees the world through a small telescope.', Loader: 'Feeds the gun and usually works the radio. How fast he is decides how fast the tank shoots.', Driver: 'Steers with two levers and watches the road through a slit.', 'Hull gunner': 'Fires the machine gun in the front and helps the driver.', 'Hull gunners (2)': 'One man in each of the little front turrets with a machine gun.', 'Co-driver': 'Fires the hull machine gun and takes a turn at the levers.', '37mm gunner': 'Aims the small gun in the top turret.', '37mm loader': 'Loads the top gun, wedged beside its gunner.', '75mm gunner': 'Aims the big gun down in the hull, with a very narrow view.', '75mm loader': 'Loads the big gun from the floor of the hull.'};
function spots() {
  const G = geo(), L = T.cutTo ? G.t.side.crew.map(([n, x, y]) => [n, G.t.side.crew.length === 3 && n === 'Commander' ? 'Finds targets, gives the orders, loads the gun and works the radio. Too much for one man.' : DOES[n], x, y]) : G.t.spots; T.on = Math.min(T.on, L.length - 1);
  $('#pins').innerHTML = L.map((s, i) => `<button class="pin ${i === T.on ? 'on' : ''}" data-i="${i}" data-n="${i + 1}" aria-label="${s[0]}" style="left:${G.ox + s[2] * G.k}px;top:${G.h - 12 - s[3] * G.k}px"></button>`).join('');
  $('#cap').innerHTML = `<b>${T.on + 1}. ${L[T.on][0]}</b><p>${L[T.on][1]}</p>`; document.querySelectorAll('.swap button').forEach(b => b.classList.toggle('on', +b.dataset.cut === T.cutTo));
}
function versus() {
  const t = TANK[T.id], gun = t.guns[T.gun];
  $('#gt').innerHTML = `<h3>Would it get through?</h3><p style="margin:0">Pick a range and see what this tank could do to the enemies it met, and what they could do to it.</p><div class="ctl"><label>Range: <span id="gm">${T.m}</span> metres<input id="gr" type="range" min="100" max="2000" step="50" value="${T.m}"></label>${t.guns.length > 1 ? `<div class="seg">${t.guns.map((g, i) => `<button data-gun="${i}" class="${i === T.gun ? 'on' : ''}">${GUNS[g].n}</button>`).join('')}</div>` : ''}</div><div id="foes"></div>`;
  $('#foes').innerHTML = t.foes.map(id => { const f = FOE[id]; return `<div class="foe" data-f="${id}"><div><canvas></canvas><span class="nm">${f.name}</span></div><div><h4>You fire</h4><ul class="us"></ul></div><div><h4>It fires (${GUNS[f.gun].n})</h4><ul class="them"></ul></div></div>`; }).join('');
  t.foes.forEach(id => { const f = FOE[id], [c, w, h] = fit($(`.foe[data-f=${id}] canvas`)), L = f.gunOnly ? f.top.at[0] + 3 : Math.max(f.L, f.top.gun[0] + f.L / 2), k = Math.min((w - 10) / L, (h - 8) / (f.gunOnly ? 3.4 : 3.8)); c.translate(f.gunOnly ? 2.4 * k + 4 : f.L / 2 * k + 5, h / 2); c.scale(k, k); drawTop(c, f, f.col, {lw: .07}); });
  calc();
}
function calc() {
  const t = TANK[T.id], gun = t.guns[T.gun], li = (p, a, n) => { const A = effArmour(a), r = p / A, k = r > 1.06 ? 'y' : r > .94 ? 'm' : 'n'; return [k, n, k === 'y' ? 'through' : k === 'm' ? 'even chance' : 'bounces']; };
  for (const id of t.foes) { const f = FOE[id], row = $(`.foe[data-f=${id}]`), P = penAt(gun, T.m), Q = penAt(f.gun, T.m), out = (a, flip) => a.map(([k, n, w]) => `<li><span class="${flip ? {y: 'n', n: 'y', m: 'm'}[k] : k}" aria-hidden="true">${k === 'y' ? '\u25cf' : k === 'm' ? '\u25d0' : '\u25cb'}</span>${n}<span class="${flip ? {y: 'n', n: 'y', m: 'm'}[k] : k}">${w}</span></li>`).join('');
    row.querySelector('.us').innerHTML = f.gunOnly ? `<li style="display:block">${HE[gun] < .5 ? '<span class="n">Little use.</span> No good explosive shell for a dug-in gun.' : '<span class="y">Good.</span> High-explosive shell will silence it.'}</li>` : out([li(P, f.arm.hf, 'Hull'), li(P, f.arm.tf, 'Turret'), li(P, f.arm.hs, 'Side')]);
    row.querySelector('.them').innerHTML = out([li(Q, t.arm.hf, 'Hull'), li(Q, t.arm.tf, 'Turret'), li(Q, t.arm.hs, 'Side')], 1); }
}
function spin(now) { const cv = $('#spin'); if (!cv || !$('#tanks').classList.contains('on')) { T.raf = 0; return; } const dt = Math.min(.05, (now - (T.last || now)) / 1000); T.last = now; const t = TANK[T.id]; if (!calm) T.ang += dt * 6.2832 / t.trav;
  if (T.cut !== T.cutTo) { T.cut = calm ? T.cutTo : T.cut + Math.sign(T.cutTo - T.cut) * Math.min(Math.abs(T.cutTo - T.cut), dt * 3); stage(); }
  const r = cv.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) { const [c, w, h] = fit(cv), k = Math.min(w / (t.L + 4.6), h / 7.6); c.translate(w / 2, h / 2); c.scale(k, k); drawTop(c, t, lk(t.id), {tur: T.ang, lw: .06}); } T.raf = requestAnimationFrame(spin); }
$('#tank').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.cut) { T.cutTo = +b.dataset.cut; T.on = 0; spots(); if (!T.raf) { T.cut = T.cutTo; stage(); } } if (b.dataset.i) { T.on = +b.dataset.i; const n = T.on; spots(); stage(); $('#pins').children[n].focus({preventScroll: true}); } if (b.dataset.gun) { T.gun = +b.dataset.gun; versus(); } });
$('#tank').addEventListener('input', e => { if (e.target.id === 'gr') { T.m = +e.target.value; $('#gm').textContent = T.m; calc(); } });

/* ---------- range ---------- */
let noteT = 0; const own = {tank: 'cromwell', foe: 'tiger'};
const R = Range($('#rc'), {
  note(s) { const n = $('#rnote'); n.textContent = s; n.classList.add('on'); clearTimeout(noteT); noteT = setTimeout(() => n.classList.remove('on'), 3200); },
  hud(o) {
    const f = $('#fire'); f.firstChild.style.width = Math.round(o.load * 100) + '%'; const lab = o.want ? (o.load < 1 ? 'Loading' : 'Aiming') : o.load < 1 ? 'Loading' : 'Fire'; if (f.lastChild.textContent !== lab) f.lastChild.textContent = lab;
    let h; if (!o.me) h = ''; else if (o.adv) { const k = o.adv.ok === 1 ? 'y' : o.adv.ok ? 'm' : 'n'; h = `<b>${o.target.d.name}, ${Math.round(o.adv.d / 10) * 10} m</b><span class="${k}">${o.adv.txt}</span><span>${o.adv.txt[0] === 'N' && !o.adv.ok ? '' : `Chance to hit ${Math.round(o.p * 20) * 5}%${o.moving ? '. Halt to shoot straight' : ''}`}</span>`; } else h = `<b>${o.me.d.name}, ${GUNS[o.me.gun].n}</b><span>${o.seen ? 'Tap the ground to drive. Tap an enemy to aim.' : 'Nobody in sight. Drive forward to find them.'}</span>`;
    const i = $('#rinfo'); if (i._h !== h) { i.innerHTML = h; i._h = h; } },
  end(win, F, s) {
    if (win && F.id !== 'own') { save.won[F.id] = 1; keep(); } const k = where(F.id);
    card(`<h2>${win ? 'The field is yours' : 'Your troop is gone'}</h2><p>${win ? `You finished with ${s.left} of ${s.of} tanks.` : 'All your tanks are knocked out.'} You fired ${s.f} ${s.f === 1 ? 'shot' : 'shots'}, hit with ${s.h}${s.b ? `, and ${s.b} bounced` : ''}.</p>${F.after ? `<p><b>What really happened:</b> ${F.after}</p>` : ''}${s.log.length ? `<b>Hits that mattered</b><ul class="log">${s.log.slice(-14).map(l => `<li>${l[0] ? 'Enemy' : 'Your'} ${l[1]} hit ${/^(A|E|I|O|U)/.test(l[2]) ? 'an' : 'a'} ${l[2]} at ${l[3]} m: ${l[5]} mm against ${l[6] > 400 ? 'very steep armour' : l[6] + ' mm'} on the ${l[4]}. <span class="${!l[7] === !l[0] ? 'n' : 'y'}">${l[7] ? 'Through.' : 'Bounced.'}</span></li>`).join('')}</ul>` : ''}<div class="acts"><button class="btn" data-r="again">Fight again</button>${k ? `<a class="btn alt" href="#journey/${k}">Back to the journey</a>` : '<button class="btn alt" data-r="list">Choose another</button>'}</div>`); }
});
const where = id => { for (const c of CHAPTERS) { const i = c.stops.findIndex(s => s.fight === id); if (i >= 0) return `${c.id}/${i + 1}`; } return ''; };
function card(h) { const e = $('#rcard'); e.innerHTML = `<div>${h}</div>`; e.classList.add('on'); }
function menu() {
  R.stop(); $('#range').classList.remove('play'); const seg = (k, L, cur) => `<div class="seg">${L.map(t => `<button data-own="${k}" data-id="${t.id}" class="${t.id === cur ? 'on' : ''}">${t.short || t.name}</button>`).join('')}</div>`;
  $('#fights').innerHTML = `<div class="in"><h2>The Range</h2><p>Nine fights the regiment had, set up with the tanks on both sides. Whether a shot gets through depends on the gun, the distance, the thickness of the plate and the angle you hit it at.</p><div class="fl">${FIGHTS.map(f => `<button data-f="${f.id}"><canvas></canvas><span><b>${f.name}</b>${f.when}${save.won[f.id] ? '<br><span class="won" style="padding:0">Won</span>' : ''}</span></button>`).join('')}</div><h2 style="font-size:28px;margin-bottom:12px">Set up your own</h2><div class="own"><div><h4>Your troop of three</h4>${seg('tank', TANKS, own.tank)}</div><div><h4>Against</h4>${seg('foe', FOES, own.foe)}</div><button class="btn" data-f="own">Start this fight</button></div></div>`;
  document.querySelectorAll('.fl button').forEach(b => { const f = FIGHT[b.dataset.f], [c, w, h] = fit(b.querySelector('canvas')); c.fillStyle = {desert: '#d2b274', snow: '#dbe3e3', corn: '#b3a45c', forest: '#76804f', hill: '#9a9468', green: '#7d8c57'}[f.ground]; c.fillRect(0, 0, w, h); const k = Math.min(12, w / 27); c.save(); c.translate(w * .2, h / 2); c.rotate(-.12); c.scale(k, k); drawTop(c, TANK[f.troop[0][0]], f.look, {lw: .08}); c.restore(); const e = FOE[f.foes[0][0]]; c.save(); c.translate(w * .8, h / 2); c.rotate(3.02); c.scale(k * (e.gunOnly ? .8 : 1), k * (e.gunOnly ? .8 : 1)); drawTop(c, e, e.col, {lw: .08}); c.restore(); });
}
function ownFight() { const t = TANK[own.tank], e = FOE[own.foe], n = e.id === 'tiger' || e.id === 'flak88' ? 1 : 2, g = e.year < '1941' ? 'green' : e.col === 'sand' ? 'desert' : 'corn', gun = t.guns[t.guns.length - 1]; return {id: 'own', name: `${t.short} against ${e.name}`, look: lk(t.id), ground: g, troop: Array(3).fill([t.id, t.id === 'grant' ? 'm2' : gun]), foes: Array.from({length: n}, (_, i) => [e.id, 950 + i * 60, n === 1 ? 0 : -130 + i * 260]), cover: [[560, -220, 60, g === 'desert' ? 'rock' : 'wood'], [640, 230, 60, g === 'desert' ? 'rock' : 'wood']], ridge: [[330, -150, 330, 150]], brief: `Three ${t.name} tanks against ${n === 1 ? 'one' : 'two'} ${e.name}. It may not be a fair fight, and for some crews it was not.`}; }
function play(id) {
  const f = id === 'own' ? ownFight() : FIGHT[id]; if (!f) return menu(); $('#range').classList.add('play'); $('#rname').textContent = f.name; R.start(f);
  card(`<h2>${f.name}</h2><p>${f.when ? f.when + '. ' : ''}${f.brief}</p><ul class="how"><li>Tap the ground to drive there. Tap close behind you to reverse.</li><li>Tap an enemy to aim, then press Fire. On a keyboard, use WASD to drive, E to pick a target and Space to fire.</li><li>Tap another of your tanks to take it over.</li><li>Behind a crest only your turret can be hit. Woods and buildings stop shot.</li></ul><p>Time runs three times faster than life.</p><div class="acts"><button class="btn" data-r="go">Driver, advance</button></div>`);
}
$('#fights').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.own) { own[b.dataset.own] = b.dataset.id; b.parentNode.querySelectorAll('button').forEach(q => q.classList.toggle('on', q === b)); } if (b.dataset.f) location.hash = b.dataset.f === 'own' ? `#range/own/${own.tank}/${own.foe}` : '#range/' + b.dataset.f; });
$('#rcard').addEventListener('click', e => { const r = e.target.dataset.r; if (!r) return; if (r === 'go') { $('#rcard').classList.remove('on'); R.go(); } if (r === 'again') play(R.fight.id); if (r === 'list') location.hash = '#range'; });
$('#rback').onclick = () => location.hash = '#range'; $('#fire').onclick = () => R.shoot(); $('#halt').onclick = () => R.halt();
$('#rmute').onclick = e => { const m = e.target.getAttribute('aria-pressed') !== 'true'; e.target.setAttribute('aria-pressed', m); e.target.textContent = m ? 'Sound off' : 'Sound on'; R.mute(m); };

/* ---------- notes and routing ---------- */
$('#notes').onclick = () => { const d = $('#about'), src = [...new Map(CHAPTERS.flatMap(c => c.src).map(s => [s[1], s])).values()];
  d.innerHTML = `<h2>Notes</h2><p>The route follows the 3rd Royal Tank Regiment. From June to December 1944 it comes from the regiment\u2019s own war diary, day by day. Before and after that it is pieced together from brigade and division histories and veterans\u2019 accounts, and the path between stops is a fair guess at the road.</p><h3>What is simplified</h3><p>Each chapter shows one tank, though squadrons often had a mixture. Armour is given as the main plate. Getting through is worked out from published penetration figures for each gun, with slope counting for a little more than plain geometry. The tests behind those figures differed from country to country, so treat a close result as a toss-up. Turret speeds, rates of fire and cross-country speeds are approximate. On the Range the tanks are drawn far larger than the ground they stand on.</p><h3>Sources for the journey</h3><ul>${src.map(s => `<li><a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a></li>`).join('')}</ul><h3>Maps</h3><p>Drawn from Terrain Tiles hosted on AWS (Mapzen; data from SRTM, EU-DEM, GMTED2010, ETOPO1 and others) and Natural Earth. Coasts and rivers are today\u2019s.</p><button class="btn" id="shut">Close</button>`; d.showModal(); $('#shut').onclick = () => d.close(); };
$('#about').addEventListener('click', e => { if (e.target.id === 'about') e.target.close(); });
function route() {
  const [tab = 'journey', a, b, c] = location.hash.slice(1).split('/'), v = ['journey', 'tanks', 'range'].includes(tab) ? tab : 'journey';
  document.querySelectorAll('.view').forEach(e => e.classList.toggle('on', e.id === v)); document.querySelectorAll('nav a').forEach(e => { const on = e.dataset.tab === v; e.classList.toggle('on', on); on ? e.setAttribute('aria-current', 'page') : e.removeAttribute('aria-current'); });
  if (v !== 'range') R.stop();
  if (v === 'journey') { const i = CHAPTERS.findIndex(x => x.id === a); if (i >= 0) openChapter(i, Math.max(0, (+b || 1) - 1)); else openChapter(save.ch, save.st); sizeMap(); }
  if (v === 'tanks') { lineup(); showTank(a || T.id); }
  if (v === 'range') { if (a === 'own') { if (TANK[b]) own.tank = b; if (FOE[c]) own.foe = c; else own.foe = TANK[own.tank].foes[0]; play('own'); } else if (a) play(a); else menu(); }
}
addEventListener('hashchange', route);
let rz = 0; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if ($('#journey').classList.contains('on')) sizeMap(); if ($('#tanks').classList.contains('on')) { stage(); spots(); versus(); } if ($('#range').classList.contains('play')) R.size(); }, 120); });
route(); if (document.fonts) document.fonts.ready.then(() => { drawMap(); });
