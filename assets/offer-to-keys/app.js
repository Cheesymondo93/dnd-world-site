/* Offer to Keys: the page itself. Everything is kept in this browser. */
(function () {
const O = window.OTK, KEY = 'offer-to-keys-v1', $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const esc = s => String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 9);
const gbp = n => (n < 0 ? '-£' : '£') + Math.abs(n).toLocaleString('en-GB', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const cap = s => s[0].toUpperCase() + s.slice(1), num = v => String(v).replace(/[^\d.]/g, ''), clone = o => JSON.parse(JSON.stringify(o));
const PANELS = [['next', 'Coming up'], ['watch', 'Watch for'], ['wait', 'Waiting on'], ['money', 'Money'], ['notes', 'File notes']];
const THEMES = [['plan', 'Title plan', 'Pale map, red edging'], ['night', 'Night shift', 'Dark and easy on the eyes'], ['deed', 'Deed room', 'Bottle green and brass'], ['blue', 'Blueprint', 'Drawing office blue'], ['plain', 'High contrast', 'Black, white, nothing else']];
const VIEWS = [['stage', 'One stage at a time'], ['all', 'Whole checklist'], ['board', 'Board']];

/* ---------- storage ---------- */
const freshSettings = () => ({ look: { theme: 'plan', size: 'm', dense: false }, view: 'stage', panels: PANELS.map(p => p[0]), off: [], firm: {}, fees: {}, edits: {}, order: {}, own: [], tpl: {}, approvedOnly: false, starts: [] });
const sideNew = o => Object.assign({ addr: '', price: '', ten: 'F', reg: true, wales: false, x: [], client: '', other: '', firm: '', person: '', title: '', lender: '', ac: '', dates: {}, money: {} }, o || {});
const fileNew = o => Object.assign({ id: uid(), name: '', ref: '', seat: 'pro', role: 'buy', made: O.today(), sell: sideNew(), buy: sideNew(), st: {}, enq: [], titles: {}, docs: [], own: [], notes: '' }, o || {});
function tidySettings(s) { const f = Object.assign(freshSettings(), s || {}); f.look = Object.assign(freshSettings().look, f.look); PANELS.forEach(p => f.panels.includes(p[0]) || f.panels.push(p[0])); return f; }
const tidy = d => ({ v: 1, settings: tidySettings(d.settings), course: d.course && typeof d.course === 'object' ? d.course : {}, files: d.files.map(m => Object.assign(fileNew(m), { sell: sideNew(m.sell), buy: sideNew(m.buy) })) });
let db = { v: 1, settings: freshSettings(), course: {}, files: [] }, warned = false;
try { const d = JSON.parse(localStorage.getItem(KEY) || 'null'); if (d && Array.isArray(d.files)) db = tidy(d); } catch (e) { console.warn('Saved files could not be read', e); }
const S = () => db.settings;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { if (!warned) { warned = true; toast('This browser would not save. Download a backup from My setup.'); } } };

/* ---------- small screen state, not saved ---------- */
const ui = { open: null, stage: {}, side: {}, tpl: null, doc: null, docText: null, vals: {}, q: '', drill: null, chain: null, work: {}, caseAt: {}, draft: null, tplQ: '', tplCat: '', undo: null };
let toastT;
function toast(m, undo) { const t = $('#toast'); t.innerHTML = esc(m) + (undo ? ' <button data-act="undo">Undo</button>' : ''); ui.undo = undo || null; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), undo ? 7000 : 3500); }
const file = id => db.files.find(f => f.id === id);
const sides = m => m.role === 'both' ? ['sell', 'buy'] : [m.role];
const curSide = m => { const s = sides(m); return s.includes(ui.side[m.id]) ? ui.side[m.id] : s[s.length - 1]; };
const sideWord = s => s === 'sell' ? 'Sale' : 'Purchase';
const ICON = {
  home: '<path d="M15 5l-7 7 7 7"/>', search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.500 4.500"/>', gear: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.200"/><circle cx="9" cy="17" r="2.200"/>',
  tick: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', files: '<path d="M4 19V6h6l2 2.500h8V19z"/>', what: '<path d="M12 4l9 16H3zM12 10v5M12 17.200v.3"/>', doc: '<path d="M6 3h8l4 4v14H6zM9 11h6M9 15h6"/>',
  prac: '<circle cx="6" cy="12" r="3"/><circle cx="18" cy="12" r="3"/><path d="M9 12h6"/>', book: '<path d="M12 6c-2-1.500-5-2-8-1.500V18c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V4.500C17 4 14 4.500 12 6zM12 6v13.500"/>'
};
const ic = k => '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICON[k] + '</svg>';

/* ---------- plain-English words, tappable anywhere ---------- */
const quiet = new Set(['charge', 'exchange', 'completion', 'occupier', 'redemption', 'unregistered', 'deed', 'escrow', 'title number', 'notice', 'title']);
const termMap = new Map(O.TERMS.map(t => [t[0].toLowerCase(), t]));
const termRe = new RegExp('\\b(' + O.TERMS.map(t => t[0]).filter(t => !quiet.has(t.toLowerCase())).sort((a, b) => b.length - a.length).map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(s?)\\b', 'gi');
const g = s => { const seen = new Set(); return esc(s).replace(termRe, (m, t) => { const k = t.toLowerCase(); if (seen.has(k) || !termMap.has(k)) return m; seen.add(k); return '<button class="term" data-act="term" data-k="' + esc(k) + '">' + m + '</button>'; }); };

/* ---------- steps, with the person's own changes applied ---------- */
const ownStep = o => ({ id: o.id, side: o.side, st: +o.st, t: o.t, p: '', d: (o.d || '').split('\n').map(x => x.trim()).filter(Boolean), y: o.y || '', letter: o.letter || '', prob: [], own: true });
const sorted = (l, side, n) => { const ord = S().order[side + n]; if (!ord) return l; const at = x => { const i = ord.indexOf(x.id); return i < 0 ? 999 : i; }; return l.slice().sort((x, y) => at(x) - at(y)); };
function stepsOf(m, side) {
  const f = m[side], e = S().edits;
  const l = O.stepsFor(side, f).concat(S().own.filter(o => o.side === side && (!o.flag || f.x.includes(o.flag))).map(ownStep), (m.own || []).filter(o => o.side === side).map(ownStep))
    .map(s => { const c = e[s.id]; return c ? Object.assign({}, s, { t: c.t || s.t, house: c.note || '', hidden: !!c.hide, letter: c.letter || s.letter }) : s; }).filter(s => !s.hidden);
  return O.STAGES.flatMap(st => sorted(l.filter(s => s.st === st.n), side, st.n));
}
const allSteps = m => sides(m).flatMap(sd => stepsOf(m, sd));
const stat = (m, id) => (m.st[id] || {}).s || '';
const closed = (m, s) => ['done', 'na'].includes(stat(m, s.id));
const progress = (m, side) => { const l = stepsOf(m, side); return O.STAGES.map(st => { const a = l.filter(s => s.st === st.n); return { n: st.n, all: a.length, done: a.filter(s => closed(m, s)).length }; }); };
/* Where the file has got to: the first stage with something nobody has touched, or else the first still waiting on someone. */
const nowStage = (m, side) => { const l = stepsOf(m, side), s = l.find(x => !stat(m, x.id)) || l.find(x => !closed(m, x)); return s ? s.st : 8; };
const shortAddr = a => { const p = a.split(',').map(x => x.trim()); return /^(flat|apartment|unit|room)\b/i.test(p[0]) && p[1] ? p[1] : p[0]; };
const due = (m, s) => O.dueDate(s.due, m[s.side].dates, m[s.side].wales);
const when = d => { const n = O.diff(O.today(), d); return '<span class="chip ' + (n < 0 ? 'late' : n < 8 ? 'soon' : '') + '">' + (n < 0 ? -n + (n === -1 ? ' day late' : ' days late') : n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : O.fmt(d, 1)) + '</span>'; };
const waited = (m, id) => Math.max(0, O.diff(m.st[id].at || O.today(), O.today()));
const days = n => n === 0 ? 'Today' : n + (n === 1 ? ' day' : ' days');
function deadlines(m) { const out = []; sides(m).forEach(sd => { stepsOf(m, sd).forEach(s => { const d = due(m, s); if (d && !closed(m, s)) out.push({ d, t: s.t, id: s.id, side: sd }); }); }); return out.sort((a, b) => a.d < b.d ? -1 : 1); }

/* ---------- the street: eight plots, the current one edged in red ---------- */
const HOUSES = ['M20 26h34v14h14v24H20z', 'M24 22h44v22H52v20H24z', 'M18 28h52v22H46v14H18z', 'M22 24h22v12h24v28H22z', 'M20 28h48v34H40V50H20z', 'M26 22h38v42H26z', 'M18 26h30v10h22v28H18z', 'M22 30h20V20h26v44H22z'];
function street(o) {
  const plots = O.STAGES.map((s, i) => {
    const p = o.prog ? o.prog[i] : { all: 0, done: 0 }, f = p.all ? p.done / p.all : 0, cur = o.cur === s.n;
    const svg = '<svg viewBox="0 0 88 84" aria-hidden="true"><path class="land" d="M4 4h80v76H4z"/><path class="fill" style="transform:scaleY(' + f.toFixed(3) + ')" d="M4 4h80v76H4z"/><path class="bldg" d="' + HOUSES[i] + '"/><path class="path" d="M44 65v15"/>' + (f === 1 ? '<path class="ok" d="M33 44l9 8 15-17"/>' : '') + (cur ? '<path class="edge" d="M5 5h78v74H5z"/>' : '') + (o.mini ? '' : '<text x="12" y="23">' + s.n + '</text>') + '</svg>';
    if (o.mini) return '<i>' + svg + '</i>';
    return '<button class="plot' + (cur ? ' cur' : '') + '" data-act="stage" data-n="' + s.n + '"' + (cur ? ' aria-current="step"' : '') + '>' + svg + '<span>' + s.t + '</span>' + (o.prog ? '<small>' + (p.all ? p.done + ' of ' + p.all : 'Nothing needed') + '</small>' : '') + '</button>'; }).join('');
  return '<div class="street' + (o.mini ? ' mini' : '') + '">' + plots + (o.mini ? '' : '<div class="road" aria-hidden="true">' + esc(o.road || 'Offer to Keys') + '</div>') + '</div>';
}

/* ---------- building blocks ---------- */
const attrs = d => Object.entries(d || {}).map(([k, v]) => ' data-' + k + '="' + esc(v) + '"').join('');
const btn = (t, act, data, cls) => '<button type="button" class="btn ' + (cls || '') + '" data-act="' + act + '"' + attrs(data) + '>' + t + '</button>';
const link = (href, t, cls) => '<a class="btn ' + (cls || '') + '" href="' + href + '">' + t + '</a>';
const input = (l, data, v, a, h) => '<label class="f"><span>' + l + '</span><input' + attrs(data) + ' value="' + esc(v) + '" ' + (a || '') + '>' + (h ? '<small>' + h + '</small>' : '') + '</label>';
const pick = (l, a, opts, v) => '<label class="f"><span>' + l + '</span><select ' + a + '>' + opts.map(o => '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(v) ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('') + '</select></label>';
const check = (l, data, on) => '<label class="tick"><input type="checkbox"' + attrs(data) + (on ? ' checked' : '') + '><span>' + l + '</span></label>';
const seg = (k, v, opts) => '<div class="seg" role="group">' + opts.map(o => '<button type="button" data-act="seg" data-k="' + k + '" data-v="' + o[0] + '" aria-pressed="' + (String(v) === o[0]) + '">' + o[1] + '</button>').join('') + '</div>';
const panel = (t, b, c) => '<section class="panel ' + (c || '') + '">' + (t ? '<h2>' + t + '</h2>' : '') + b + '</section>';
const plink = p => '<button class="plink s' + p.sev + '" data-act="prob" data-id="' + p.id + '">' + p.t + '</button>';
const prob = id => O.PROBLEMS.find(p => p.id === id);
const STAGEOPTS = O.STAGES.map(s => [s.n, s.n + '. ' + s.t]);
const foot = () => '<footer><p>Written for England and Wales. Rates and rules checked ' + O.CHECKED + '. It teaches and organises. It is not legal advice and it cannot see your documents, so check anything that matters with the conveyancer on the file. Your files stay in this browser and are never uploaded.</p></footer>';

/* ================= files ================= */
function pageHome() {
  if (!db.files.length) {
    const n = ui.stage.home || 1, st = O.STAGES[n - 1], col = sd => '<ul>' + O.STEPS.filter(s => s.side === sd && s.st === n && !s.if).map(s => '<li>' + s.t + '</li>').join('') + '</ul>', more = O.STEPS.filter(s => s.st === n && s.if).length;
    return '<section class="hero"><h1>Every step from offer to keys, and what to do when one goes wrong.</h1><p>Tell it about a sale or purchase in England or Wales. It builds the route for that property, explains each step in plain English, and works out the dates, the tax and the letters.</p><div class="row">' + link('#/new', 'Start a file', 'main') + link('#/course', 'Take the course') + btn('Look round an example', 'example') + '</div></section>' + street({ cur: n }) +
      '<section class="stagepeek"><h2>' + n + '. ' + st.t + '</h2><p>' + st.s + '</p><div class="two"><div><h3>Seller\'s side</h3>' + col('sell') + '</div><div><h3>Buyer\'s side</h3>' + col('buy') + '</div></div><p class="dim">' + (more ? 'Up to ' + more + ' more steps join this stage, depending on the property and the people.' : '') + '</p></section>' + foot();
  }
  const jump = (m, x, chip, small) => '<li><a href="#/f/' + m.id + '" data-act="jump" data-f="' + m.id + '" data-id="' + x.id + '" data-side="' + x.side + '">' + chip + '<span>' + esc(x.t) + '<small>' + esc(small) + '</small></span></a></li>';
  const soon = db.files.flatMap(m => deadlines(m).filter(d => O.diff(O.today(), d.d) <= 10).map(d => ({ m, d }))).sort((a, b) => a.d.d < b.d.d ? -1 : 1);
  const waits = db.files.flatMap(m => allSteps(m).filter(s => stat(m, s.id) === 'wait').map(s => ({ m, s, n: waited(m, s.id) }))).sort((a, b) => b.n - a.n);
  const row = m => { const dl = deadlines(m)[0]; return '<a class="filerow" href="#/f/' + m.id + '"><div class="fn"><b>' + esc(m.name) + '</b><small>' + esc([m.role === 'both' ? 'Sale and purchase' : sideWord(m.role), m.ref].filter(Boolean).join(', ')) + '</small></div><div class="fp">' + sides(m).map(sd => { const n = nowStage(m, sd); return '<div>' + street({ mini: 1, prog: progress(m, sd), cur: n }) + '<small>' + (m.role === 'both' ? sideWord(sd) + ': ' : '') + O.STAGES[n - 1].t + '</small></div>'; }).join('') + '</div><div class="fd">' + (dl ? when(dl.d) + '<small>' + esc(dl.t) + '</small>' : '<small>No dates set yet</small>') + '</div></a>'; };
  return '<div class="head"><h1>Files</h1>' + link('#/new', 'New file', 'main') + '</div><div class="files">' + db.files.map(row).join('') + '</div><div class="two gap">' +
    panel('Due in the next 10 days', soon.length ? '<ul class="lines">' + soon.slice(0, 12).map(x => jump(x.m, x.d, when(x.d.d), x.m.name)).join('') + '</ul>' : '<p class="dim">Nothing pressing.</p>') +
    panel('Waiting on other people', waits.length ? '<ul class="lines">' + waits.slice(0, 12).map(w => jump(w.m, w.s, '<span class="chip ' + (w.n > 9 ? 'late' : '') + '">' + days(w.n) + '</span>', [w.m.st[w.s.id].who, w.m.name].filter(Boolean).join(', '))).join('') + '</ul>' : '<p class="dim">Mark a step as waiting and it shows up here with a day count.</p>') + '</div>' + foot();
}

/* ---------- setting up a file ---------- */
const flagShown = (k, f) => !(k === 'highrise' && (f.ten !== 'L' || f.wales)) && !(k === 'estate' && f.ten !== 'F');
const chips = (sd, f) => ['Property', 'People', 'Money'].map(gr => '<fieldset><legend>' + gr + '</legend><div class="ticks">' + O.FLAGS[sd].filter(x => x[2] === gr && flagShown(x[0], f)).map(x => check(x[1], { flag: sd + '.' + x[0] }, f.x.includes(x[0]))).join('') + '</div></fieldset>').join('');
const autoName = m => sides(m).map(s => m[s].addr.split(',')[0].trim()).filter(Boolean).join(' to ');
function setupForm(m, isNew) {
  const sideBlock = s => { const f = m[s]; return panel(s === 'sell' ? 'The home being sold' : 'The home being bought', '<div class="grid">' + input('Address', { k: s + '.addr' }, f.addr) + input('Price (£)', { k: s + '.price' }, f.price, 'inputmode="decimal"') + input(m.seat === 'home' ? 'Your full name' : 'Client\'s full name', { k: s + '.client' }, f.client) + input(s === 'sell' ? 'Buyer\'s name' : 'Seller\'s name', { k: s + '.other' }, f.other) + '</div><div class="qs"><div class="q"><h3>Where is it?</h3>' + seg(s + '.wales', f.wales, [['false', 'England'], ['true', 'Wales']]) + '</div><div class="q"><h3>Freehold or leasehold?</h3>' + seg(s + '.ten', f.ten, [['F', 'Freehold'], ['L', 'Leasehold']]) + '</div><div class="q"><h3>On the Land Registry?</h3>' + seg(s + '.reg', f.reg, [['true', 'Yes, or not sure'], ['false', 'No, paper deeds']]) + '</div></div><h3>Tick everything that is true</h3>' + chips(s, f) +
    '<details class="more"' + (f.firm || f.lender || f.title ? ' open' : '') + '><summary>Details for letters</summary><div class="grid">' + input('Other side\'s firm', { k: s + '.firm' }, f.firm) + input('Person there', { k: s + '.person' }, f.person) + input('Title number', { k: s + '.title' }, f.title) + input('Lender', { k: s + '.lender' }, f.lender) + input('Mortgage account', { k: s + '.ac' }, f.ac) + '</div></details>'); };
  return '<div class="setup">' + (isNew && S().starts.length ? panel('Start from one of yours', '<div class="row">' + S().starts.map((s, i) => btn(esc(s.name), 'usestart', { i })).join('') + '</div>') : '') +
    panel('The basics', '<div class="q"><h3>What is happening?</h3>' + seg('role', m.role, [['buy', 'Buying'], ['sell', 'Selling'], ['both', 'Selling and buying']]) + '</div><div class="q"><h3>Who are you?</h3>' + seg('seat', m.seat, [['pro', 'I am the conveyancer'], ['home', 'I am the one moving']]) + '<p class="dim">' + (m.seat === 'pro' ? 'Steps lead with what to do on the file.' : 'Steps lead with what it means and what you need to do. What your conveyancer is doing is one tap away.') + '</p></div><div class="grid">' + input('File name', { k: 'name' }, m.name, 'placeholder="' + esc(autoName(m) || 'Fills in from the address') + '"') + input('Reference', { k: 'ref' }, m.ref) + '</div>') + sides(m).map(sideBlock).join('') + '</div>';
}
function pageNew() { const m = ui.draft || (ui.draft = fileNew()); return '<div class="head"><h1>New file</h1></div>' + setupForm(m, true) + '<div class="bar"><span><b>' + allSteps(m).length + '</b> steps on this route</span>' + btn('Build the route', 'create', {}, 'main') + '</div>'; }

/* ================= one file ================= */
const TABS = [['route', 'Route'], ['dates', 'Dates'], ['money', 'Money'], ['title', 'Title and enquiries'], ['letters', 'Letters'], ['setup', 'Details']];
function pageFile(m, tab) {
  const sd = curSide(m), f = m[sd], body = { route: tabRoute, dates: tabDates, money: tabMoney, title: tabTitle, letters: tabLetters, setup: tabSetup }[tab] || tabRoute;
  return '<div class="filehead"><div><h1>' + esc(m.name) + '</h1><p class="dim">' + esc([f.addr, +f.price ? gbp(+f.price) : '', f.ten === 'L' ? 'leasehold' : 'freehold', f.reg ? '' : 'unregistered', f.wales ? 'Wales' : ''].filter(Boolean).join(', ')) + '</p></div>' + (m.role === 'both' ? seg('side', sd, [['sell', 'Sale'], ['buy', 'Purchase']]) : '') + '</div><nav class="tabs" aria-label="File sections">' + TABS.map(t => '<a href="#/f/' + m.id + (t[0] === 'route' ? '' : '/' + t[0]) + '"' + (tab === t[0] ? ' aria-current="page"' : '') + '>' + t[1] + '</a>').join('') + '</nav>' + body(m, sd);
}
const letterBtn = (m, s) => { const t = s.letter && tplAll().find(x => x.id === s.letter); return t ? '<a class="btn sm" href="#/f/' + m.id + '/letters" data-act="useletter" data-id="' + t.id + '">Write: ' + esc(t.name) + '</a>' : ''; };
function stepBody(m, s, st) {
  const list = s.d.length ? '<ul>' + s.d.map(x => '<li>' + g(x) + '</li>').join('') + '</ul>' : '', fold = (t, b) => '<details><summary>' + t + '</summary>' + b + '</details>';
  const work = m.seat === 'home' ? (s.y ? '<h4>Your part</h4><p>' + g(s.y) + '</p>' : '') + (list ? fold('What your conveyancer is doing', list) : '') : (list ? '<h4>What to do</h4>' + list : '') + (s.y ? fold('What the client needs to do', '<p>' + g(s.y) + '</p>') : '');
  return '<div class="sbody">' + (s.p ? '<p class="why">' + g(s.p) + '</p>' : '') + (s.house ? '<div class="house"><b>Your house note</b><p>' + esc(s.house).replace(/\n/g, '<br>') + '</p></div>' : '') + work +
    ((s.prob || []).length ? '<div class="probs"><h4>If it goes wrong</h4>' + s.prob.map(prob).filter(Boolean).map(plink).join('') + '</div>' : '') +
    '<div class="row">' + [['done', 'Done'], ['wait', 'Waiting on someone'], ['na', 'Not needed']].map(x => '<button class="btn sm' + (st.s === x[0] ? ' on' : '') + '" aria-pressed="' + (st.s === x[0]) + '" data-act="mark" data-id="' + s.id + '" data-v="' + x[0] + '">' + x[1] + '</button>').join('') + letterBtn(m, s) + '</div>' +
    (st.s === 'wait' ? '<div class="grid">' + input('Who are you waiting on?', { who: s.id }, st.who) + input('Since', { since: s.id }, st.at, 'type="date"') + '</div>' : '') +
    '<label class="f"><span>Note on this file</span><textarea rows="2" data-note="' + s.id + '">' + esc(st.note) + '</textarea></label><button class="txt" data-act="editstep" data-id="' + s.id + '">Change this step</button></div>';
}
function stepRow(m, s) {
  const st = m.st[s.id] || {}, open = ui.open === s.id, d = due(m, s);
  return '<li class="step ' + (st.s || '') + (open ? ' open' : '') + '" id="s-' + s.id + '"><div class="shead"><button class="box" data-act="toggle" data-id="' + s.id + '" aria-label="' + esc('Done: ' + s.t) + '" aria-pressed="' + (st.s === 'done') + '">' + (st.s === 'done' ? ic('tick') : '') + '</button><button class="stitle" data-act="open" data-id="' + s.id + '" aria-expanded="' + open + '"><span>' + esc(s.t) + '</span>' + (st.s === 'wait' ? '<span class="chip wait">Waiting ' + (waited(m, s.id) ? days(waited(m, s.id)) : 'since today') + '</span>' : st.s === 'na' ? '<span class="chip">Not needed</span>' : '') + (s.own ? '<span class="chip mine">Yours</span>' : '') + (d && !closed(m, s) ? when(d) : '') + '</button></div>' + (open ? stepBody(m, s, st) : '') + '</li>';
}
function tabRoute(m, sd) {
  const steps = stepsOf(m, sd), v = S().view, cur = ui.stage[m.id + sd] || nowStage(m, sd), next = steps.find(s => !stat(m, s.id)); let main;
  const block = st => { const l = steps.filter(s => s.st === st.n); return '<section class="stage"><div class="sthead"><h2>' + st.n + '. ' + st.t + '</h2><p>' + st.s + '</p></div>' + (l.length ? '<ol class="steps">' + l.map(s => stepRow(m, s)).join('') + '</ol>' : '<p class="dim">Nothing to do in this stage.</p>') + '<button class="txt" data-act="addstep" data-n="' + st.n + '">Add your own step</button></section>'; };
  if (v === 'board') { const col = (t, l) => '<section class="col"><h2>' + t + ' <small>' + l.length + '</small></h2>' + (l.length ? '<ol class="steps">' + l.map(s => stepRow(m, s)).join('') + '</ol>' : '<p class="dim">Nothing here.</p>') + '</section>'; main = '<div class="board">' + col('To do', steps.filter(s => !stat(m, s.id))) + col('Waiting', steps.filter(s => stat(m, s.id) === 'wait')) + col('Finished', steps.filter(s => closed(m, s))) + '</div>'; }
  else if (v === 'all') main = O.STAGES.map(block).join('');
  else main = block(O.STAGES[cur - 1]) + '<div class="row between">' + (cur > 1 ? btn('Back: ' + O.STAGES[cur - 2].t, 'stage', { n: cur - 1 }) : '<span></span>') + (cur < 8 ? btn('Next: ' + O.STAGES[cur].t, 'stage', { n: cur + 1 }) : '') + '</div>';
  return street({ prog: progress(m, sd), cur: v === 'stage' ? cur : nowStage(m, sd), road: shortAddr(m[sd].addr) || sideWord(sd) }) + '<div class="routebar">' + (next && v !== 'board' ? '<button class="nextup" data-act="goto" data-id="' + next.id + '"><small>Next up</small><b>' + esc(next.t) + '</b></button>' : '') + '<label class="pick"><span>View</span><select data-view>' + VIEWS.map(x => '<option value="' + x[0] + '"' + (v === x[0] ? ' selected' : '') + '>' + x[1] + '</option>').join('') + '</select></label></div><div class="cols' + (v === 'board' ? ' wide' : '') + '"><div class="maincol">' + main + '</div>' + aside(m, sd) + '</div>';
}
/* Problems worth watching: from the unusual steps still open on this file, and anything serious found in the title. */
function probsFor(m, sd) { const ids = new Set(((m.titles[sd] || {}).found || []).filter(f => f.col === 'red').map(f => f.prob)); stepsOf(m, sd).filter(s => s.if && !closed(m, s) && s.st <= Math.max(4, nowStage(m, sd))).forEach(s => (s.prob || []).forEach(p => ids.add(p))); return [...ids].map(prob).filter(p => p && p.sev > 1).sort((a, b) => b.sev - a.sev); }
function aside(m, sd) {
  const P = {
    next: () => { const d = deadlines(m).slice(0, 5); return d.length ? '<ul class="lines">' + d.map(x => '<li><button data-act="goto" data-side="' + x.side + '" data-id="' + x.id + '">' + when(x.d) + '<span>' + esc(x.t) + '</span></button></li>').join('') + '</ul>' : '<p class="dim">Add a completion date and the deadlines work themselves out.</p><a class="txt" href="#/f/' + m.id + '/dates">Set the dates</a>'; },
    watch: () => probsFor(m, sd).slice(0, 5).map(plink).join('') || '<p class="dim">Nothing unusual about this one so far.</p>',
    wait: () => { const l = stepsOf(m, sd).filter(s => stat(m, s.id) === 'wait'); return l.length ? '<ul class="lines">' + l.map(s => '<li><button data-act="goto" data-id="' + s.id + '"><span class="chip wait">' + days(waited(m, s.id)) + '</span><span>' + esc(s.t) + '<small>' + esc(m.st[s.id].who) + '</small></span></button></li>').join('') + '</ul><a class="txt" href="#/f/' + m.id + '/letters" data-act="useletter" data-id="chase">Write a chaser</a>' : '<p class="dim">Nobody. Mark a step as waiting to track it.</p>'; },
    money: () => { if (!+m[sd].price) return '<p class="dim">Add the price to see the figures.</p>'; if (sd === 'sell') { const s = O.sellFigures(m.sell); return '<dl class="sum"><dt>Money out</dt><dd>' + gbp(s.out) + '</dd><dt>Seller receives</dt><dd class="big' + (s.net < 0 ? ' bad' : '') + '">' + gbp(s.net) + '</dd></dl>'; } const b = O.buyFigures(m.buy), left = b.balance - (m.role === 'both' ? O.sellFigures(m.sell).net : 0); return '<dl class="sum"><dt>' + b.t.name + '</dt><dd>' + gbp(b.t.total) + '</dd><dt>Deposit on exchange</dt><dd>' + gbp(b.deposit) + '</dd><dt>' + (left < 0 ? 'Left over after both' : 'Needed to complete') + '</dt><dd class="big">' + gbp(Math.abs(left)) + '</dd></dl>'; },
    notes: () => '<textarea rows="4" data-filenote aria-label="File notes">' + esc(m.notes) + '</textarea>'
  };
  const on = S().panels.filter(k => P[k] && !S().off.includes(k)); return on.length ? '<aside>' + on.map(k => panel(PANELS.find(x => x[0] === k)[1], P[k]())).join('') + '</aside>' : '';
}

/* ---------- dates ---------- */
function tabDates(m, sd) {
  const f = m[sd], x = f.dates, warn = [], t = O.today();
  if (x.comp && !O.isWD(x.comp)) warn.push('The completion date is a weekend or bank holiday. Banks will not move the money.');
  if (x.ex && x.comp && x.comp < x.ex) warn.push('Completion is before exchange.');
  if (sd === 'buy') {
    if (x.searched && x.comp && O.addMonths(x.searched, 6) < x.comp) warn.push('The searches will be over six months old on completion day. Most lenders will not accept them.');
    if (x.offer && x.comp && x.offer < x.comp) warn.push('The mortgage offer runs out before completion.');
    if (x.os1 && x.comp && O.addWD(x.os1, 30) < O.addWD(x.comp, 5)) warn.push('That final search leaves almost no time to register after completion. Search again nearer the day.');
  }
  const inp = (l, k, h) => input(l, { date: sd + '.' + k }, x[k], 'type="date"', h);
  const dl = stepsOf(m, sd).map(s => ({ s, d: due(m, s) })).filter(o => o.d).sort((a, b) => a.d < b.d ? -1 : 1); let shown = false;
  const items = dl.map(o => { let now = ''; if (!shown && o.d >= t) { shown = true; now = '<li class="now"><span>Today</span></li>'; } return now + '<li class="' + (closed(m, o.s) ? 'done' : o.d < t ? 'late' : '') + '"><time>' + O.fmt(o.d, 1) + '</time><button data-act="goto" data-id="' + o.s.id + '"><b>' + esc(o.s.t) + '</b><small>' + esc(o.s.due[2]) + '</small></button></li>'; }).join('');
  return '<div class="cols"><div class="maincol">' + panel('Dates you know', '<div class="grid">' + inp('Exchange', 'ex') + inp('Completion', 'comp', x.ex && !x.comp ? 'If no date is agreed, the standard conditions say ' + O.fmt(O.addWD(x.ex, 20), 1) + ', which is 20 working days.' : '') + (sd === 'buy' ? inp('Searches dated', 'searched') + inp('Mortgage offer expires', 'offer') + (f.reg ? inp('Final search (OS1) done', 'os1', x.os1 ? 'Protected until ' + O.fmt(O.addWD(x.os1, 30), 1) : '') : '') : '') + '</div>' + warn.map(w => '<p class="warn">' + w + '</p>').join('')) +
    panel('What that means', dl.length ? '<ol class="tline">' + items + '</ol><div class="row">' + btn('Add to my calendar', 'ics') + '</div>' : '<p class="dim">Set the completion date and every deadline that hangs off it appears here.</p>') + '</div><aside>' +
    panel('Count working days', '<div class="grid one">' + input('From', {}, t, 'type="date" id="wdfrom"') + input('Working days (use a minus to go back)', {}, 10, 'type="number" id="wdn"') + '</div><p id="wdout" class="answer">' + O.fmt(O.addWD(t, 10)) + '</p><p class="dim">Skips weekends and bank holidays in England and Wales, to the end of 2028.</p>') + '</aside></div>';
}

/* ---------- money ---------- */
const line = (l, v, c) => '<tr class="' + (c || '') + '"><th scope="row">' + l + '</th><td>' + gbp(v) + '</td></tr>';
function moneyOut(m, sd) {
  const f = m[sd], q = f.money;
  if (sd === 'sell') { const s = O.sellFigures(f), bad = s.net < 0;
    return panel('Sale statement', '<table>' + line('Sale price', +f.price || 0) + line('Less mortgage', -(+q.redeem || 0)) + line('Less other secured loans', -(+q.second || 0)) + line('Less estate agent', -s.agent) + line('Less VAT on agent\'s fee', -s.agentVat) + line('Less legal fee', -(+q.legal || 0)) + line('Less VAT on legal fee', -s.vat) + line('Less other costs', -(+q.other || 0)) + line(bad ? 'Shortfall' : 'Seller receives', Math.abs(s.net), 'tot big' + (bad ? ' bad' : '')) + '</table>' + (bad ? '<p class="warn">The sale does not cover what is owed. Do not exchange until the gap is dealt with.</p>' + plink(prob('shortfall')) : ''), 'paper'); }
  const b = O.buyFigures(f), net = m.role === 'both' ? O.sellFigures(m.sell).net : 0, left = b.balance - net;
  return panel('Completion statement', '<table>' + line('Purchase price', +f.price || 0) + line(b.t.name, b.t.total) + line('Land Registry fee', b.fee) + line('Legal fee', +q.legal || 0) + line('VAT on legal fee', b.vat) + line('Searches', +q.searches || 0) + line('Other costs', +q.other || 0) + line('Total cost', b.total, 'tot') + line('Less mortgage' + (+q.loanFees ? ', after the lender\'s deductions' : ''), -b.loan) + line('Less deposit paid on exchange', -b.deposit) + (m.role === 'both' ? line('Less money from the sale', -net) : '') + line(left < 0 ? 'Left over' : 'Needed to complete', Math.abs(left), 'tot big') + '</table>', 'paper') +
    panel(b.t.name + ': ' + gbp(b.t.total), (b.t.rows.length ? '<div class="bands">' + b.t.rows.map(r => '<div><span>' + gbp(r.from) + ' to ' + gbp(r.to) + '</span><i style="--w:' + (b.t.total ? r.tax / b.t.total * 100 : 0) + '%"></i><b>' + r.rate + '%</b><em>' + gbp(r.tax) + '</em></div>').join('') + '</div>' : '<p class="dim">Enter a price.</p>') + b.t.notes.map(n => '<p class="dim">' + n + '</p>').join('') + '<p class="dim">For ordinary home purchases. It does not cover rent on a new lease, mixed use, trusts, companies or shared ownership choices.</p>');
}
const lateOut = (a, r, d) => gbp(Math.round(O.lateCost(+a || 0, +r || 0, +d || 0) * 100) / 100);
function tabMoney(m, sd) {
  const f = m[sd], q = f.money, mf = (l, k, h) => input(l, { money: k }, k === 'price' ? f.price : q[k], 'inputmode="decimal"' + (h ? ' placeholder="' + h + '"' : '')), base = +f.price ? Math.round(f.price * .9) : '';
  const tax = sd === 'buy' ? '<h3>Tax position</h3><div class="ticks">' + ['ftb', 'additional', 'nonres'].map(k => check(O.FLAGS.buy.find(y => y[0] === k)[1], { flag: 'buy.' + k }, f.x.includes(k))).join('') + '</div>' : '';
  return '<div class="cols even"><div class="maincol">' + panel('Figures', '<div class="grid">' + mf('Price (£)', 'price') + (sd === 'buy' ? mf('Deposit (%)', 'depPct', '10') + mf('Mortgage (£)', 'loan') + mf('Fees the lender deducts (£)', 'loanFees') + mf('Legal fee before VAT (£)', 'legal') + mf('Searches (£)', 'searches') : mf('Mortgage to repay (£)', 'redeem') + mf('Other secured loans (£)', 'second') + mf('Agent\'s fee (%)', 'agentPct') + mf('Legal fee before VAT (£)', 'legal')) + mf('Anything else (£)', 'other') + '</div>' + tax) +
    panel('If completion is late', '<div class="grid">' + input('Amount (£)', {}, base, 'id="lca" inputmode="decimal"') + input('Contract rate (%)', {}, 8, 'id="lcr" inputmode="decimal"') + input('Days late', {}, 1, 'id="lcd" inputmode="numeric"') + '</div><p id="lcout" class="answer">' + lateOut(base, 8, 1) + '</p><p class="dim">Paid by whoever is more to blame for the delay. The rate is on the front of the contract. If the buyer is late, take the deposit off the price first.</p>') + '</div><div class="maincol" id="moneyout">' + moneyOut(m, sd) + '</div></div>';
}

/* ---------- title and enquiries ---------- */
const FLAGENQ = {
  works: 'Please supply planning permission, building regulations completion certificates and guarantees for all works, or confirm that none was required and why.',
  septic: 'Please confirm the type, age and location of the private drainage, where it discharges, when it was last emptied, and that it meets the general binding rules.',
  estate: 'Please supply estate charge accounts for three years, the current budget, details of any arrears, and the managing company\'s requirements on transfer.',
  tenant: 'Please confirm whether vacant possession will be given. If so, confirm the date the tenants left. If not, supply the tenancy, deposit and safety documents.',
  highrise: 'Please supply the leaseholder deed of certificate with proof of service, the landlord\'s certificate, the fire risk assessment, and details of any remediation works and who is paying for them.',
  deadseller: 'Please supply an official copy of the grant of representation, or confirm when it is expected.',
  listed: 'Please supply listed building consent for every alteration made since the property was listed.',
  newbuild: 'Please supply the warranty cover note, planning permission with evidence that conditions are discharged, and the road and sewer agreements with bonds.'
};
const LEASEENQ = 'Please supply the management pack, three years of service charge accounts, the current buildings insurance schedule and any section 20 notices.';
const enqOf = (m, sd) => m.enq.filter(e => (e.side || 'buy') === sd);
const suggested = m => ((m.titles.buy || {}).found || []).filter(f => f.enq).map(f => f.enq).concat(m.buy.x.map(x => FLAGENQ[x]).filter(Boolean), m.buy.ten === 'L' ? [LEASEENQ] : []).filter(t => !m.enq.some(e => e.t === t));
function marked(T) {
  const pts = T.found.flatMap(f => f.at.map(a => ({ s: a[0], e: a[0] + a[1], c: f.col, id: f.id }))).sort((a, b) => a.s - b.s || b.e - a.e); let p = 0, h = '';
  pts.forEach(k => { if (k.s < p) return; h += esc(T.text.slice(p, k.s)) + '<mark class="' + k.c + '" data-act="find" data-id="' + k.id + '">' + esc(T.text.slice(k.s, k.e)) + '</mark>'; p = k.e; });
  return h + esc(T.text.slice(p));
}
function tabTitle(m, sd) {
  const T = m.titles[sd], r = T ? T.found : [], sug = sd === 'buy' ? suggested(m) : [], list = enqOf(m, sd);
  const reader = T ? '<div class="reg" tabindex="0">' + marked(T) + '</div><div class="row">' + btn('Read a different one', 'cleartitle') + (T.facts.title || T.facts.addr ? btn('Use its title number and address', 'usefacts') : '') + '</div>' : '<p>Open the official copy, select all the text, copy it and paste it here. The words that matter get picked out, with what each one means.</p><textarea id="ttext" rows="9" aria-label="Text of the register" placeholder="Title number: ..."></textarea><div class="row">' + btn('Read it', 'readtitle', {}, 'main') + btn('Try a sample title', 'sampletitle') + '</div><p class="dim">A scanned picture will not paste. This spots common wording. It does not replace reading every entry.</p>';
  const found = r.length ? '<section class="findings"><h2>' + r.length + (r.length === 1 ? ' thing found' : ' things found') + '</h2>' + r.map(f => '<article class="find ' + f.col + '" id="fi-' + f.id + '"><h3>' + esc(f.h) + '</h3><p>' + g(f.w) + '</p><p><b>What to do.</b> ' + g(f.a) + '</p>' + (prob(f.prob) ? '<button class="txt" data-act="prob" data-id="' + f.prob + '">See the options</button>' : '') + '</article>').join('') + '</section>' : T ? '<p class="note">None of the wording this looks for is in there. That is not the same as a clean title, so still read each entry.</p>' : '';
  return '<div class="cols even"><div class="maincol">' + panel('Read the register', reader) + found + '</div><div class="maincol">' +
    panel('Enquiries', '<p class="dim">' + (sd === 'buy' ? 'These go into the enquiries letter. Tick each one off as it is answered.' : 'Keep track of what the buyer\'s side has asked.') + '</p><ol class="enq">' + list.map(e => '<li class="' + (e.done ? 'done' : '') + '">' + check('<span class="vh">Answered</span>', { enqdone: e.id }, e.done) + '<textarea rows="3" data-enq="' + e.id + '" aria-label="Enquiry">' + esc(e.t) + '</textarea><button class="x" data-act="delenq" data-id="' + e.id + '" aria-label="Remove this enquiry">×</button></li>').join('') + '</ol><div class="row">' + btn('Add an enquiry', 'addenq') + (sd === 'buy' && list.length ? '<a class="btn main" href="#/f/' + m.id + '/letters" data-act="useletter" data-id="enquiries">Write the letter</a>' : '') + '</div>') +
    (sug.length ? panel('Worth asking', '<ul class="sug">' + sug.map((t, i) => '<li><span>' + esc(t) + '</span>' + btn('Add', 'addsug', { i }, 'sm') + '</li>').join('') + '</ul>' + btn('Add all ' + sug.length, 'addsugall')) : '') + '</div></div>';
}

/* ================= templates ================= */
const BASEFLAGS = { buying: 'Client is buying', selling: 'Client is selling', leasehold: 'Leasehold', freehold: 'Freehold', registered: 'Registered title', unregistered: 'Unregistered title', wales: 'In Wales', england: 'In England', granted: 'Probate has been granted' };
const FLAGNAMES = [...new Set([...Object.keys(BASEFLAGS), ...O.FLAGS.sell.concat(O.FLAGS.buy).map(f => f[0])])];
const flagLabel = k => BASEFLAGS[k] || (O.FLAGS.buy.concat(O.FLAGS.sell).find(f => f[0] === k) || [k, k])[1];
const tplAll = () => { const c = S().tpl; return O.TEMPLATES.filter(t => !(c[t.id] || {}).gone).map(t => Object.assign({ starter: true }, t, c[t.id], { id: t.id })).concat(Object.values(c).filter(t => t.mine)); };
const tpl = id => tplAll().find(t => t.id === id);
const tplCats = () => [...new Set(tplAll().map(t => t.cat))].sort();
const tplBadge = t => t.ok ? '<span class="chip okc">Approved</span>' : '<span class="chip">' + (t.mine ? 'Draft' : t.edited ? 'Edited starter' : 'Starter') + '</span>';
function tplRows(edit, sd) {
  const q = ui.tplQ.toLowerCase(), l = tplAll().filter(t => (!sd || t.side === 'both' || t.side === sd) && (!S().approvedOnly || t.ok) && (!ui.tplCat || t.cat === ui.tplCat) && (!q || (t.name + ' ' + t.body).toLowerCase().includes(q))).sort((a, b) => (b.fav ? 1 : 0) - (a.fav ? 1 : 0) || a.st - b.st);
  if (!l.length) return '<li class="dim">' + (S().approvedOnly ? 'No approved templates match. Open one in Templates and approve it.' : 'Nothing matches.') + '</li>';
  return l.map(t => { const inner = '<b>' + esc(t.name) + '</b><small>' + esc(t.cat) + ', ' + O.STAGES[t.st - 1].t.toLowerCase() + (t.side === 'both' ? '' : t.side === 'sell' ? ', sales' : ', purchases') + '</small>'; return '<li><button class="star" data-act="fav" data-id="' + t.id + '" aria-pressed="' + !!t.fav + '" aria-label="Favourite: ' + esc(t.name) + '">' + (t.fav ? '★' : '☆') + '</button>' + (edit ? '<a class="tname" href="#/templates/' + t.id + '">' + inner + '</a>' : '<button class="tname" data-act="usetpl" data-id="' + t.id + '"' + (ui.tpl === t.id ? ' aria-current="true"' : '') + '>' + inner + '</button>') + tplBadge(t) + '</li>'; }).join('');
}
const tplList = (edit, sd) => '<div class="tfilter"><input type="search" data-tq placeholder="Search templates" aria-label="Search templates" value="' + esc(ui.tplQ) + '"><div class="fchips">' + [''].concat(tplCats()).map(c => '<button data-act="tcat" data-c="' + esc(c) + '" aria-pressed="' + (ui.tplCat === c) + '">' + (esc(c) || 'All') + '</button>').join('') + '</div>' + check('Approved only', { approved: 1 }, S().approvedOnly) + '</div><ul class="tlist" data-rows="' + (edit ? 1 : '') + '" data-sd="' + (sd || '') + '">' + tplRows(edit, sd) + '</ul>';
function tplVals(m, sd) {
  const f = m[sd], F = S().firm, dep = +f.price ? gbp(O.buyFigures(Object.assign({}, f, sd === 'buy' ? {} : { money: {} })).deposit) : '', st = stepsOf(m, sd), bul = a => a.map(x => '- ' + x).join('\n'), T = m.titles[sd] || { found: [] }, recent = O.addDays(O.today(), -10), dt = d => d ? O.fmt(d) : '';
  const serious = T.found.filter(x => ['red', 'brown'].includes(x.col)), extra = probsFor(m, sd).filter(p => p.sev === 3 && !T.found.some(x => x.prob === p.id)).slice(0, 4);
  return { client: f.client, address: f.addr, price: +f.price ? gbp(+f.price) : '', deposit: dep, title_no: f.title, other_party: f.other, other_firm: f.firm, other_person: f.person, seller: sd === 'sell' ? f.client : f.other, buyer: sd === 'buy' ? f.client : f.other, lender: f.lender, mortgage_ac: f.ac, exchange_date: dt(f.dates.ex), completion_date: dt(f.dates.comp), completion_time: '2pm', sale_or_purchase: sd === 'sell' ? 'sale' : 'purchase', today: O.fmt(O.today()),
    my_name: F.name, my_role: F.role, my_firm: F.firm, my_phone: F.phone, my_email: F.email, my_ref: m.ref, my_fee: (+(f.money.legal || S().fees[sd]) || '').toLocaleString('en-GB'),
    enquiries: enqOf(m, sd).filter(e => !e.done && e.t.trim()).map((e, i) => (i + 1) + '. ' + e.t).join('\n\n'), findings: bul(serious.map(x => x.h + '. ' + x.w).concat(extra.map(p => p.t + '. ' + p.w))),
    waiting: bul(st.filter(s => stat(m, s.id) === 'wait').map(s => s.t + ' (since ' + dt(m.st[s.id].at) + ')')), next: bul(st.filter(s => !stat(m, s.id)).slice(0, 3).map(s => s.t)), done_recent: bul(st.filter(s => stat(m, s.id) === 'done' && (m.st[s.id].at || '') >= recent).slice(-6).map(s => s.t)) };
}
const tplFlags = (m, sd) => { const f = m[sd], o = { buying: sd === 'buy', selling: sd === 'sell', leasehold: f.ten === 'L', freehold: f.ten === 'F', registered: f.reg, unregistered: !f.reg, wales: f.wales, england: !f.wales, granted: ['sell-grant', 'buy-grantB'].some(i => stat(m, i) === 'done') }; f.x.forEach(x => { o[x] = true; }); return o; };
const paper = r => r.parts.map(p => p.gap ? '<span class="gap">' + esc(p.t) + '</span>' : p.k ? '<span class="mv">' + esc(p.t) + '</span>' : esc(p.t)).join('');
const composed = (m, sd, t) => O.merge(t.body, Object.assign(tplVals(m, sd), Object.fromEntries(Object.entries(ui.vals).filter(x => x[1]))), tplFlags(m, sd));
const LONG = ['enquiries', 'findings', 'waiting', 'next', 'done_recent', 'variations'];
const docActs = saved => '<div class="row docacts">' + btn('Copy', 'copydoc', {}, 'main') + btn('Word', 'worddoc') + btn('Print', 'printdoc') + (saved ? '' : (ui.docText === null ? btn('Edit the text', 'editdoc') : btn('Back to the template', 'uneditdoc')) + btn('Save to file', 'savedoc')) + '</div>';
function composer(m, sd) {
  const d = ui.doc && m.docs.find(x => x.id === ui.doc), t = ui.tpl && tpl(ui.tpl);
  if (d) return '<section class="compose"><h2>' + esc(d.name) + '</h2><p class="dim">Saved ' + O.fmt(d.at) + '. Changes save as you type.</p><textarea class="paperedit" id="doctext" data-doc="' + d.id + '" aria-label="Document text">' + esc(d.text) + '</textarea>' + docActs(true) + '</section>';
  if (!t) return '<section class="compose empty"><h2>Pick a template</h2><p class="dim">It fills in the names, dates, figures and lists from this file. Anything missing is shown as a gap to fill.</p>' + (S().firm.name ? '' : '<p><a class="txt" href="#/setup/firm">Add your name and firm</a> once and every letter is signed for you.</p>') + '</section>';
  const gaps = O.merge(t.body, tplVals(m, sd), tplFlags(m, sd)).gaps;
  return '<section class="compose"><div class="row between"><h2>' + esc(t.name) + '</h2><a class="txt" href="#/templates/' + t.id + '">Edit the template</a></div>' + (t.ok ? '' : '<p class="note">You have not approved this template yet. Check the wording before it goes out.</p>') +
    (gaps.length && ui.docText === null ? '<div class="gaps"><h3>' + gaps.length + (gaps.length === 1 ? ' gap' : ' gaps') + ' to fill</h3><div class="grid">' + gaps.map(k => LONG.includes(k) ? '<label class="f wide"><span>' + esc(cap(O.label(k))) + '</span><textarea rows="3" data-gap="' + esc(k) + '">' + esc(ui.vals[k]) + '</textarea></label>' : input(esc(cap(O.label(k))), { gap: k }, ui.vals[k])).join('') + '</div></div>' : '') +
    (ui.docText === null ? '<div class="paper doc" id="docview">' + paper(composed(m, sd, t)) + '</div>' : '<textarea class="paperedit" id="doctext" aria-label="Document text">' + esc(ui.docText) + '</textarea>') + docActs(false) + '</section>';
}
function tabLetters(m, sd) {
  const busy = ui.tpl || ui.doc;
  return '<div class="cols letters' + (busy ? ' busy' : '') + '"><aside class="tside">' + (m.docs.length ? panel('On this file', '<ul class="tlist">' + m.docs.map(d => '<li><button class="tname" data-act="opendoc" data-id="' + d.id + '"' + (ui.doc === d.id ? ' aria-current="true"' : '') + '><b>' + esc(d.name) + '</b><small>' + O.fmt(d.at) + '</small></button><button class="x" data-act="deldoc" data-id="' + d.id + '" aria-label="Delete ' + esc(d.name) + '">×</button></li>').join('') + '</ul>') : '') + '<section class="panel"><div class="row between"><h2>Templates</h2><a class="txt" href="#/templates">Manage</a></div>' + tplList(false, sd) + '</section></aside><div class="maincol">' + (busy ? '<button class="txt backt" data-act="closetpl">All templates</button>' : '') + composer(m, sd) + '</div></div>';
}
const pageTemplates = id => id ? pageTplEdit(id) : '<div class="head"><h1>Templates</h1><div class="row">' + btn('New template', 'newtpl', {}, 'main') + '<label class="btn">Bring in a Word file<input type="file" accept=".docx,.txt" data-import class="vh"></label></div></div><p class="lead">Your letters and documents. Approve the ones you are happy with, then turn on "Approved only" and those are the only ones offered on a file.</p>' + panel('', tplList(true)) + (Object.values(S().tpl).some(t => t.gone) ? '<button class="txt" data-act="unhide">Bring back hidden starters</button>' : '') + foot();
const previewOn = t => { const m = db.files.find(f => t.side === 'both' || sides(f).includes(t.side)) || example(); return [m, t.side === 'both' ? curSide(m) : t.side]; };
const lintHtml = b => O.lint(b, FLAGNAMES).map(x => '<p class="warn">' + esc(x) + '</p>').join('');
const tplActs = t => (t.ok ? btn('Withdraw approval', 'approve', { id: t.id }) : btn('Approve this version', 'approve', { id: t.id }, 'main')) + btn('Duplicate', 'duptpl', { id: t.id }) + (t.prev ? btn('Go back to the approved wording', 'revert', { id: t.id }) : '') + (t.starter && t.edited ? btn('Restore the starter', 'restore', { id: t.id }) : '') + btn(t.mine ? 'Delete' : 'Hide', 'deltpl', { id: t.id }, 'danger');
function pageTplEdit(id) {
  const t = tpl(id); if (!t) return '<h1>That template has gone.</h1><p>' + link('#/templates', 'All templates') + '</p>';
  const [m, sd] = previewOn(t);
  return '<a class="txt" href="#/templates">All templates</a><div class="head"><h1>' + esc(t.name) + '</h1><span id="tbadge">' + tplBadge(t) + '</span></div><div class="cols even"><div class="maincol"><section class="panel"><div class="grid">' + input('Name', { tpl: 'name' }, t.name) + input('Group', { tpl: 'cat' }, t.cat, 'list="cats"') + '<datalist id="cats">' + tplCats().map(c => '<option>' + esc(c) + '</option>').join('') + '</datalist>' + pick('Used for', 'data-tpl="side"', [['both', 'Sales and purchases'], ['sell', 'Sales'], ['buy', 'Purchases']], t.side) + pick('Stage', 'data-tpl="st"', STAGEOPTS, t.st) + '</div><div class="insert">' + pick('Insert a detail from the file', 'data-ins="field"', [['', 'Choose...']].concat(O.FIELDS), '') + pick('Show some text only when', 'data-ins="flag"', [['', 'Choose...']].concat(FLAGNAMES.map(f => [f, flagLabel(f)])), '') + '</div><p class="dim">Select some words, then choose a condition, and it wraps around them. You can make up your own details too: {{parking_space}} becomes a gap to fill in.</p><textarea id="tbody" data-tpl="body" rows="22" aria-label="Template text">' + esc(t.body) + '</textarea><div id="tlint">' + lintHtml(t.body) + '</div><div class="row" id="tacts">' + tplActs(t) + '</div>' + (t.okAt ? '<p class="dim">Approved ' + O.fmt(t.okAt) + (t.okBy ? ' by ' + esc(t.okBy) : '') + '. Changing the text takes the approval off until you approve it again.</p>' : '') + '</section></div><div class="maincol"><h2>How it looks on ' + (file(m.id) ? esc(m.name) : 'the example file') + '</h2><div class="paper doc" id="tprev">' + paper(O.merge(t.body, tplVals(m, sd), tplFlags(m, sd))) + '</div></div></div>';
}
const tabSetup = m => setupForm(m) + panel('This file', '<div class="row">' + btn('Save as a starting point', 'savestart') + btn('Print the checklist', 'printlist') + btn('Delete this file', 'delfile', {}, 'danger') + '</div>');

/* ================= what if ================= */
const SEV = ['', 'Routine', 'Needs care', 'Stop and sort'];
const probBody = p => '<article class="prob"><span class="sev s' + p.sev + '">' + SEV[p.sev] + '</span><h2>' + p.t + '</h2><p>' + g(p.w) + '</p><div class="first"><b>First move</b><p>' + g(p.first) + '</p></div><h3>Your options</h3><ol class="opts">' + p.o.map(o => '<li><h4>' + g(o[0]) + '</h4><p><b>When it works:</b> ' + g(o[1]) + '</p>' + (o[2] ? '<p><b>The catch:</b> ' + g(o[2]) + '</p>' : '') + '</li>').join('') + '</ol></article>';
function whatList() { const q = ui.q.toLowerCase().split(/\s+/).filter(Boolean), l = O.PROBLEMS.filter(p => q.every(w => [p.t, p.w, p.kw, p.cat].concat(p.o.map(o => o[0])).join(' ').toLowerCase().includes(w))); if (!l.length) return '<p class="note">Nothing matches that. Try one plain word, such as "lease" or "boundary".</p>'; return [...new Set(l.map(p => p.cat))].map(c => '<section><h2>' + c + '</h2><div class="pgrid">' + l.filter(p => p.cat === c).map(plink).join('') + '</div></section>').join(''); }
const pageWhat = () => '<div class="head"><h1>What if...</h1></div><p class="lead">' + O.PROBLEMS.length + ' things that go wrong with a sale or purchase, each with the ways out and the catch in each one. Red ones can stop a sale.</p><input type="search" id="wq" class="bigq" placeholder="Try: extension, probate, cladding, late" aria-label="Search problems" value="' + esc(ui.q) + '"><div id="wlist">' + whatList() + '</div>' + foot();

/* ================= practise ================= */
const clock = n => Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0');
const c12 = n => clock(n > 779 ? n - 720 : n);
const CHAIN = {
  askana: ['Ask Ana\'s side to release her contract to you until 2:00', c => !c.rel, (c, say) => { c.t = 612; c.rel = 840; say('Ana\'s side releases her signed contract to you until 2:00, under Formula C. You check that both contracts match. Ben is not bound yet, but you can bind Ana whenever you like before 2:00.'); }],
  uprisk: ['Release Ben\'s purchase to Cara\'s side now, to save time', c => !c.rel, (c, say) => { c.up = 840; say('You release Ben\'s purchase up the chain with nothing behind you.'); c.end = [false, 'Ben could own two houses', 'Cara\'s side can now bind Ben to buy, but you have no hold on Ana. If she pulls out at lunchtime, Ben has to complete with no sale money. Always get the release from below before you release upwards.']; }],
  up200: ['Release Ben\'s purchase to Cara\'s side until 2:00', c => c.rel && !c.up, (c, say) => { c.t = 622; c.up = 840; say('You release Ben\'s signed purchase contract to Cara\'s side until 2:00. If they call back by then, Ben must buy.'); }],
  up130: ['Release Ben\'s purchase to Cara\'s side until 1:30', c => c.rel && !c.up, (c, say) => { c.t = 622; c.up = 810; say('You release Ben\'s signed purchase contract to Cara\'s side until 1:30. If they call back by then, Ben must buy.'); }],
  exab: ['Exchange Ben\'s sale to Ana now', c => !c.ab, (c, say) => { c.ab = true; say('You exchange Ben\'s sale.'); c.end = [false, 'Ben has sold and has nowhere to go', 'He is bound to move out, and his purchase is not secured. If Cara changes her mind, he is renting. Exchange the purchase first, using Ana\'s release, then come straight back to exchange the sale.']; }],
  waitcd: ['Wait for Cara\'s side to exchange with Dev', c => c.up && !c.cd, (c, say) => { c.t = c.up === 840 ? 834 : 795; c.cd = true; say('Cara\'s side exchanges with Dev under Formula B. Dev is not buying, so nothing more needs releasing. Now they ring you back.'); }],
  exbc: ['Take the call and exchange Ben\'s purchase', c => c.cd && !c.bc, (c, say) => {
    c.bc = true; say('Ben\'s purchase is exchanged. You ring Ana\'s side straight away.');
    if (c.up === 840) { c.t = 844; say('Their line was busy for ten minutes. Ana\'s release ran out at 2:00.'); c.end = [false, 'Four minutes too late', 'You gave Cara\'s side the same deadline you had from Ana, so there was no time left to finish the job. Ben is bound to buy, and Ana can walk away. Release upwards for less time than you were given.']; }
    else { c.t = 801; c.ab = true; say('Ana\'s side picks up. The sale is exchanged with 39 minutes to spare.'); c.end = [true, 'Everyone is bound, and nobody was exposed', 'You got the release from below, passed it up with time in hand, and came straight back down. Now write the memorandum of exchange, send the contracts out today, and tell Ben to start his buildings insurance.']; }
  }]
};
const ORDER = ['up200', 'uprisk', 'exab', 'askana', 'up130', 'waitcd', 'exbc'];
const CH0 = () => ({ t: 600, rel: 0, up: 0, log: [], end: null });
function chainHtml() {
  const c = ui.chain || (ui.chain = CH0()), lk = (on, rel) => '<i class="lk ' + (on ? 'on' : rel ? 'rel' : '') + '"><span>' + (on ? 'Exchanged' : rel ? 'Released until ' + c12(rel) : 'Not bound') + '</span></i>', who = (n, s, me) => '<div' + (me ? ' class="me"' : '') + '><b>' + n + '</b><small>' + s + '</small></div>';
  return panel('Exchange a chain', '<p>You act for Ben. He is selling to Ana and buying from Cara, who is buying from Dev. Get everybody bound on the same day without leaving Ben homeless, or with two houses.</p><div class="people">' + who('Ana', 'first-time buyer') + lk(c.ab, c.rel) + who('Ben', 'your client', 1) + lk(c.bc, c.up) + who('Cara', 'sells and buys') + lk(c.cd) + who('Dev', 'only selling') + '</div><div class="clock" aria-live="polite">' + c12(c.t) + '</div>' + (c.end ? '<div class="verdict ' + (c.end[0] ? 'good' : 'bad') + '"><b>' + c.end[1] + '</b><p>' + g(c.end[2]) + '</p>' + btn(c.end[0] ? 'Play it again' : 'Try again', 'chreset') + '</div>' : '<div class="choices">' + ORDER.filter(k => CHAIN[k][1](c)).map(k => btn(CHAIN[k][0], 'ch', { v: k })).join('') + '</div>') + (c.log.length ? '<ol class="log">' + c.log.map(l => '<li><time>' + c12(l[0]) + '</time>' + g(l[1]) + '</li>').join('') + '</ol>' : ''), 'chain');
}
/* Shuffle each question's answers once per round so the right one is not always in the same place. */
const newDrill = () => ({ i: 0, a: null, right: 0, mix: O.DRILLS.map(q => q[1].map((_, i) => i).sort(() => Math.random() - .5)) });
function drillHtml() {
  const d = ui.drill || (ui.drill = newDrill()), n = O.DRILLS.length;
  if (d.over) return panel(d.right + ' out of ' + n, '<p>' + (d.right === n ? 'Not one mistake. You could run a file.' : d.right >= n * .7 ? 'Strong. Go back over the ones that caught you out.' : 'Worth another go. Each answer links to the full set of options.') + '</p><div class="row">' + btn('Go again', 'dreset', {}, 'main') + '</div>', 'drill');
  const q = O.DRILLS[d.i], got = d.a !== null && q[1][d.a];
  return panel('What would you do?', '<p class="dim">Question ' + (d.i + 1) + ' of ' + n + '</p><p class="q">' + g(q[0]) + '</p><div class="choices">' + d.mix[d.i].map(i => { const a = q[1][i]; return '<button class="btn ans' + (d.a === null ? '' : a[1] ? ' right' : d.a === i ? ' wrong' : ' off') + '" data-act="ans" data-i="' + i + '"' + (d.a === null ? '' : ' disabled') + '>' + esc(a[0]) + '</button>'; }).join('') + '</div>' + (got ? '<div class="verdict ' + (got[1] ? 'good' : 'bad') + '"><b>' + (got[1] ? 'Right' : 'Not this one') + '</b><p>' + g(got[2]) + '</p>' + (got[1] ? '' : '<p>' + g(q[1].find(a => a[1])[2]) + '</p>') + '<div class="row">' + btn(d.i === n - 1 ? 'See your score' : 'Next', 'dnext', {}, 'main') + btn('See all the options', 'prob', { id: q[2] }) + '</div></div>' : ''), 'drill');
}
const COURSETABS = [['cases', 'Cases'], ['quick', 'Quick practice']];
const pagePractise = () => '<div class="head"><h1>Course</h1></div>' + tabsNav('course', COURSETABS, 'quick') + '<p class="lead">Make the mistakes here, where they cost nothing.</p>' + chainHtml() + drillHtml() + foot();

/* ================= the course: whole cases from offer to completion ================= */
/* db.course[id] = { run, ans: { 'stage-task': { ok, v } } }. Everything else is worked out from the answers. */
const course = id => O.COURSE.find(c => c.id === id);
const run = id => db.course[id] || (db.course[id] = { run: 1, ans: {} });
const answered = id => (db.course[id] || { ans: {} }).ans;
const tasksOf = c => c.stages.flatMap((st, i) => st.tasks.map((t, j) => ({ t, key: (i + 1) + '-' + j, n: i + 1 })));
const casesProg = c => c.stages.map((st, i) => ({ n: i + 1, all: st.tasks.length, done: st.tasks.filter((_, j) => answered(c.id)[(i + 1) + '-' + j]).length }));
const caseNow = c => { const p = casesProg(c).find(x => x.done < x.all); return p ? p.n : 9; };
const caseScore = c => tasksOf(c).filter(x => (answered(c.id)[x.key] || {}).ok).length;
/* The same order every time you look, but a new one when you start the case again. */
const mixed = (n, seed) => { let h = 7; for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = (h >>> 8) % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } if (n > 2 && a.every((x, i) => x === i)) a.push(a.shift()); return a; };
function pageCourse(id) {
  if (id === 'quick') return pagePractise();
  const c = course(id); if (c) return pageCase(c);
  const next = O.COURSE.find(x => caseNow(x) < 9), got = O.COURSE.filter(x => caseNow(x) === 9).length;
  return '<div class="head"><h1>Course</h1></div>' + tabsNav('course', COURSETABS, 'cases') + '<p class="lead">Five made-up cases, each worked from the accepted offer to the finished register. You read the papers, make the decisions and do the sums. No experience needed: start with Maya, and each case adds something new.' + (got ? ' You have finished ' + got + ' of ' + O.COURSE.length + '.' : '') + '</p><ol class="cases">' + O.COURSE.map(x => {
    const n = caseNow(x), begun = Object.keys(answered(x.id)).length, total = tasksOf(x).length;
    return '<li' + (x === next ? ' class="next"' : '') + '><a href="#/course/' + x.id + '"><div><small>' + x.lvl + '. ' + { buy: 'You act for the buyer', sell: 'You act for the sellers', both: 'You act on both sides of a move' }[x.side] + '</small><h2>' + x.t + '</h2><p>' + x.learn + '</p></div><div class="cprog">' + street({ mini: 1, prog: casesProg(x), cur: n }) + '<b>' + (n === 9 ? caseScore(x) + ' of ' + total + ' right first time' : begun ? 'Carry on: ' + O.STAGES[n - 1].t.toLowerCase() : 'Start') + '</b></div></a></li>'; }).join('') + '</ol>' + foot();
}
function taskHtml(c, x) {
  const { t, key } = x, a = answered(c.id)[key], w = ui.work[c.id + key] || (ui.work[c.id + key] = []), seed = c.id + key + run(c.id).run, at = { c: c.id, key }; let body = '', after = '';
  if (t.k === 'pick') {
    body = '<div class="choices">' + mixed(t.a.length, seed).map(i => '<button class="btn ans' + (!a ? '' : t.a[i][1] ? ' right' : a.v === i ? ' wrong' : ' off') + '" data-act="cpick"' + attrs(Object.assign({ i }, at)) + (a ? ' disabled' : '') + '>' + esc(t.a[i][0]) + '</button>').join('') + '</div>';
    if (a) after = '<p>' + g(t.a[a.v][2]) + '</p>' + (a.ok ? '' : '<p><b>What it could have cost.</b> ' + esc(t.a[a.v][3]) + '</p><p><b>What to do instead.</b> ' + g(t.a.find(o => o[1])[2]) + '</p>');
  } else if (t.k === 'spot') {
    const hits = t.l.filter(l => l[1]).length, sel = a ? a.v : w, found = sel.filter(i => t.l[i][1]).length, extra = sel.length - found;
    body = '<div class="doc-card"><h4>' + esc(t.h) + '</h4>' + t.l.map((l, i) => { const on = sel.includes(i); return a ? '<div class="ln ' + (l[1] ? 'hit' : on ? 'extra' : '') + '"><span>' + esc(l[0]) + '</span><small>' + (l[1] ? (on ? '<b>Found.</b> ' : '<b>Missed.</b> ') : on ? '<b>Nothing wrong here.</b> ' : '') + g(l[2]) + '</small></div>' : '<button class="ln" data-act="cline"' + attrs(Object.assign({ i }, at)) + ' aria-pressed="' + on + '"><span>' + esc(l[0]) + '</span></button>'; }).join('') + '</div>' + (a ? '' : '<div class="row">' + btn('Check my reading', 'cspot', at, 'main') + '<span class="dim">' + (w.length ? w.length + ' tapped' : 'Tap the lines, then check') + '</span></div>');
    if (a) after = '<p>You found ' + found + ' of ' + hits + (extra ? ', and picked ' + extra + ' that ' + (extra === 1 ? 'was' : 'were') + ' fine' : '') + '. The notes under each line say why.</p>';
  } else if (t.k === 'sum') {
    const shown = v => t.unit === '£' ? gbp(v) : v + ' ' + t.unit;
    if (a) after = '<p>' + (a.ok ? '' : 'You put ' + shown(a.v) + '. ') + 'The answer is <b>' + shown(t.ans) + '</b>. ' + esc(t.work) + '</p>';
    else body = '<form class="csum" data-c="' + c.id + '" data-key="' + key + '"><label class="f"><span>Your answer (' + t.unit + ')</span><input name="v" inputmode="decimal" autocomplete="off" required></label><button class="btn main">Check</button></form>';
  } else {
    const seq = a ? a.v : w, m = mixed(t.l.length, seed);
    body = a ? '<ol class="ordered">' + t.l.map((l, i) => '<li class="' + (seq[i] === i ? 'good' : 'bad') + '">' + esc(l) + (seq[i] === i ? '' : ' <small>You put this ' + ['first', 'second', 'third', 'fourth', 'fifth', 'sixth'][seq.indexOf(i)] + '.</small>') + '</li>').join('') + '</ol>'
      : '<div class="choices">' + m.map(i => { const n = seq.indexOf(i); return '<button class="btn ord" data-act="cord"' + attrs(Object.assign({ i }, at)) + ' aria-pressed="' + (n >= 0) + '"><b>' + (n >= 0 ? n + 1 : '') + '</b><span>' + esc(t.l[i]) + '</span></button>'; }).join('') + '</div><div class="row">' + (seq.length === t.l.length ? btn('Check the order', 'corder', at, 'main') : '<span class="dim">Tap them in the order you would do them. Tap again to undo.</span>') + '</div>';
    if (a) after = '<p>' + esc(t.why) + '</p>';
  }
  return '<section class="panel task" id="t-' + key + '"><p class="q">' + g(t.q) + '</p>' + body + (a ? '<div class="verdict ' + (a.ok ? 'good' : 'bad') + '"><b>' + (a.ok ? 'Right' : 'Not quite') + '</b>' + after + (t.p ? '<button class="txt" data-act="prob" data-id="' + t.p + '">See every way out of this</button>' : '') + '</div>' : '') + '</section>';
}
function pageCase(c) {
  const now = caseNow(c), n = Math.min(ui.caseAt[c.id] || now, now), head = '<a class="txt" href="#/course">All cases</a><div class="head"><h1>' + c.t + '</h1></div>', st = street({ prog: casesProg(c), cur: n, road: shortAddr((c.file.buy || c.file.sell).addr) });
  if (n === 9) return head + st + caseReport(c) + foot();
  const S1 = c.stages[n - 1], ts = tasksOf(c).filter(x => x.n === n), open = ts.findIndex(x => !answered(c.id)[x.key]), shown = open < 0 ? ts : ts.slice(0, open + 1);
  return head + st + '<div class="cols"><div class="maincol">' + (n === 1 ? '<section class="lesson"><h2>The case</h2><p>' + esc(c.brief) + '</p></section>' : '') + '<section class="lesson"><h2>' + n + '. ' + O.STAGES[n - 1].t + '</h2><p>' + g(S1.teach) + '</p></section>' + shown.map(x => taskHtml(c, x)).join('') + (open < 0 ? '<div class="row between"><span></span>' + btn(n === 8 ? 'See how you did' : 'Next: ' + O.STAGES[n].t, 'cnext', { c: c.id, n: n + 1 }, 'main') + '</div>' : '') + '</div><aside>' + (now === 9 ? panel('Finished', '<p>You are looking back at a case you have finished.</p>' + btn('Back to your report', 'cnext', { c: c.id, n: 9 })) : '') + (n > 1 ? panel('The case', '<p>' + esc(c.brief) + '</p>') : '') + '</aside></div>' + foot();
}
function caseReport(c) {
  const all = tasksOf(c), miss = all.filter(x => !answered(c.id)[x.key].ok), i = O.COURSE.indexOf(c), nx = O.COURSE[i + 1], cost = x => { const a = answered(c.id)[x.key]; return x.t.k === 'pick' ? x.t.a[a.v][3] : ''; };
  return '<section class="creport"><h2>' + (miss.length ? caseScore(c) + ' of ' + all.length + ' right first time' : 'All ' + all.length + ' right first time') + '</h2><p>' + (!miss.length ? 'A clean file. Everyone got home and nobody lost a penny.' : 'The case completed, because somebody checked your work. Here is what they would have caught.') + '</p>' + (miss.length ? '<ul class="law next">' + miss.map(x => '<li><b>' + O.STAGES[x.n - 1].t + '.</b> ' + esc(x.t.q) + (cost(x) ? '<p>' + esc(cost(x)) + '</p>' : '') + '<div class="row"><button class="txt" data-act="crevisit"' + attrs({ c: c.id, n: x.n, key: x.key }) + '>Read the answer again</button></div></li>').join('') + '</ul>' : '') + '<div class="row">' + (nx ? link('#/course/' + nx.id, 'Next case: ' + nx.t, 'main') : link('#/new', 'Start a file of your own', 'main')) + btn('Open this case as a file', 'cfile', { c: c.id }) + btn('Do it again', 'cagain', { c: c.id }) + '</div><p class="dim">Opening it as a file shows the same case in the real checklist, with its dates, money and letters filled in.</p></section>';
}

/* ================= learn ================= */
const tabsNav = (base, tabs, tab) => '<nav class="tabs">' + tabs.map(t => '<a href="#/' + base + '/' + t[0] + '"' + (tab === t[0] ? ' aria-current="page"' : '') + '>' + t[1] + '</a>').join('') + '</nav>';
function pageLearn(tab) {
  tab = tab || 'terms'; const laws = k => '<ul class="law ' + k + '">' + O.WATCH.filter(w => w[0] === k).map(w => '<li><b>' + w[1] + '</b><p>' + w[2] + '</p><a href="' + w[3] + '" target="_blank" rel="noopener noreferrer">Source</a></li>').join('') + '</ul>';
  const body = tab === 'forms' ? '<div class="forms">' + O.FORMS.map(f => '<div><b>' + f[0] + '</b><div><h3>' + f[1] + '</h3><p>' + f[3] + '</p><small>' + f[2] + '</small></div></div>').join('') + '</div>'
    : tab === 'law' ? '<p class="lead">Checked on ' + O.CHECKED + '. Law moves, so follow the link before you rely on one of these.</p><h2>In force now</h2>' + laws('now') + '<h2>Coming, but not law yet</h2>' + laws('next')
    : '<input type="search" id="gq" class="bigq" placeholder="Search ' + O.TERMS.length + ' words" aria-label="Search words"><dl class="gloss">' + O.TERMS.slice().sort((a, b) => a[0].localeCompare(b[0])).map(t => '<div><dt>' + cap(t[0]) + '</dt><dd>' + esc(t[1]) + '</dd></div>').join('') + '</dl>';
  return '<div class="head"><h1>Learn</h1></div>' + tabsNav('learn', [['terms', 'Words'], ['forms', 'Forms'], ['law', 'What is changing']], tab) + body + foot();
}

/* ================= my setup ================= */
const mover = (act, k, i, n, name) => '<span class="mv2"><button data-act="' + act + '" data-k="' + k + '" data-v="-1"' + (i ? '' : ' disabled') + ' aria-label="Move up: ' + esc(name) + '">↑</button><button data-act="' + act + '" data-k="' + k + '" data-v="1"' + (i < n - 1 ? '' : ' disabled') + ' aria-label="Move down: ' + esc(name) + '">↓</button></span>';
const everyStep = sd => O.STEPS.filter(x => x.side === sd).concat(S().own.filter(o => o.side === sd).map(ownStep));
function pageSetup(tab) {
  tab = tab || 'look'; const s = S();
  const B = {
    look: () => panel('Theme', '<div class="themes">' + THEMES.map(t => '<button data-act="theme" data-v="' + t[0] + '" data-theme="' + t[0] + '" aria-pressed="' + (s.look.theme === t[0]) + '">' + street({ mini: 1, cur: 4, prog: O.STAGES.map((x, i) => ({ all: 4, done: i < 3 ? 4 : i === 3 ? 2 : 0 })) }) + '<b>' + t[1] + '</b><small>' + t[2] + '</small></button>').join('') + '</div>') + panel('Reading', '<div class="qs"><div class="q"><h3>Text size</h3>' + seg('look.size', s.look.size, [['s', 'Small'], ['m', 'Medium'], ['l', 'Large']]) + '</div><div class="q"><h3>Spacing</h3>' + seg('look.dense', s.look.dense, [['false', 'Roomy'], ['true', 'Compact']]) + '</div></div>'),
    layout: () => panel('How a file opens', seg('view', s.view, VIEWS)) + panel('Side panels', '<p class="dim">Choose what sits beside the route, and in what order.</p><ul class="sortl">' + s.panels.map((k, i) => { const p = PANELS.find(x => x[0] === k); return '<li>' + check(p[1], { panel: k }, !s.off.includes(k)) + mover('mvpanel', k, i, s.panels.length, p[1]) + '</li>'; }).join('') + '</ul>'),
    firm: () => panel('Your details', '<p class="dim">Used to sign letters.</p><div class="grid">' + [['name', 'Your name'], ['role', 'Job title'], ['firm', 'Firm'], ['phone', 'Phone'], ['email', 'Email']].map(f => input(f[1], { firm: f[0] }, s.firm[f[0]])).join('') + '</div>') + panel('Your usual fees', '<p class="dim">New files start with these.</p><div class="grid">' + [['sell', 'Sale fee before VAT (£)'], ['buy', 'Purchase fee before VAT (£)'], ['searches', 'Search pack (£)']].map(f => input(f[1], { fee: f[0] }, s.fees[f[0]], 'inputmode="decimal"')).join('') + '</div>'),
    steps: () => { const sd = ui.stepSide || 'buy', all = everyStep(sd); return (s.starts.length ? panel('Starting points', '<ul class="sortl">' + s.starts.map((x, i) => '<li><span class="tname"><b>' + esc(x.name) + '</b></span><button class="x" data-act="delstart" data-i="' + i + '" aria-label="Delete ' + esc(x.name) + '">×</button></li>').join('') + '</ul>') : '') + '<section class="panel"><div class="row between"><h2>Every step</h2>' + btn('Add a step', 'addstep', { n: 1 }, 'main') + '</div><p class="dim">Tap a step to rename it, hide it, or add a house note that shows on every file.</p>' + seg('stepSide', sd, [['sell', 'Sales'], ['buy', 'Purchases']]) + O.STAGES.map(st => { const l = sorted(all.filter(x => x.st === st.n), sd, st.n); return '<h3>' + st.n + '. ' + st.t + '</h3><ul class="sortl">' + l.map((x, i) => { const e = s.edits[x.id] || {}; return '<li class="' + (e.hide ? 'hid' : '') + '"><button class="tname" data-act="editstep" data-id="' + x.id + '"><b>' + esc(e.t || x.t) + '</b>' + (e.note ? '<small>' + esc(e.note) + '</small>' : '') + '</button>' + (x.own ? '<span class="chip mine">Yours</span>' : '') + (e.hide ? '<span class="chip">Hidden</span>' : '') + mover('mvstep', x.id, i, l.length, x.t) + '</li>'; }).join('') + '</ul>'; }).join('') + '</section>'; },
    data: () => panel('Backup', '<p>Everything lives in this browser only. If you clear your browsing data it goes, so keep a copy.</p><div class="row">' + btn('Download everything', 'backup', {}, 'main') + '<label class="btn">Restore a backup<input type="file" accept=".json" data-restore class="vh"></label></div>') + panel('Share your set-up', '<p>Your templates, steps, layout and fees, without any client files. A colleague can load it into theirs.</p><div class="row">' + btn('Download my set-up', 'sharesetup') + '<label class="btn">Load a set-up<input type="file" accept=".json" data-loadsetup class="vh"></label></div>')
  };
  return '<div class="head"><h1>My setup</h1></div>' + tabsNav('setup', [['look', 'Look'], ['layout', 'Layout'], ['firm', 'Firm and fees'], ['steps', 'Steps'], ['data', 'Backup']], tab) + (B[tab] || B.look)();
}

/* ---------- the example file ---------- */
function example() {
  const t = O.today(), ex = O.addWD(t, 9), comp = O.addWD(t, 19), m = fileNew({ id: 'example', name: 'Okafor: Marlow Rise to Quarry Lane', ref: 'EX/001', role: 'both', notes: 'Prefers calls after 4pm. Away for three days at half term.' });
  m.sell = sideNew({ addr: '14 Marlow Rise, Westmoor WM4 7QT', price: '312000', client: 'Daniel and Helen Okafor', other: 'Priya Nair', firm: 'Tollgate Conveyancing', title: 'MWK48213', lender: 'Prudhoe Building Society', ac: '7741 0932', x: ['mortgage', 'joint', 'works'], money: { redeem: '148200', second: '11650', agentPct: '1.2', legal: '950' }, dates: { ex, comp } });
  m.buy = sideNew({ addr: 'Flat 6, 2 Quarry Lane, Westmoor WM1 3LD', price: '365000', ten: 'L', client: 'Daniel and Helen Okafor', other: 'Marcus Bell', firm: 'Hale & Orme', lender: 'Prudhoe Building Society', x: ['mortgage', 'joint', 'highrise', 'gift'], money: { depPct: '10', loan: '219000', legal: '1250', searches: '320' }, dates: { ex, comp, searched: O.addDays(t, -40), offer: O.addDays(t, 75) } });
  ['sell', 'buy'].forEach(sd => O.stepsFor(sd, m[sd]).filter(s => s.st < (sd === 'sell' ? 3 : 2)).forEach(s => { m.st[s.id] = { s: 'done', at: O.addDays(t, -30) }; }));
  Object.entries(EXWAIT).forEach(([id, w]) => { m.st[id] = { s: 'wait', at: O.addDays(t, -w[0]), who: w[1], note: w[2] }; });
  const r = O.readTitle(O.SAMPLE_TITLE); m.titles.sell = { text: O.SAMPLE_TITLE, found: r.found, facts: r.facts };
  return m;
}
const EXWAIT = {
  'sell-papers': [12, 'Council building control', 'Completion certificate for the 2018 rear extension.'],
  'buy-gift': [6, 'Helen\'s mother', 'Three more bank statements to come.'],
  'buy-leaseB': [17, 'Managing agent', 'Management pack paid for, not received.']
};

/* ================= drawing ================= */
const parts = () => (location.hash || '#/').slice(2).split('/').map(x => { try { return decodeURIComponent(x); } catch (e) { return x; } });
let lastPath = null;
const PAGES = { new: ['New file', pageNew], whatif: ['What if', pageWhat], templates: ['Templates', pageTemplates], course: ['Course', pageCourse], practise: ['Course', pagePractise], learn: ['Learn', pageLearn], setup: ['My setup', pageSetup] };
function draw() {
  const [a, b, c] = parts(), y = window.scrollY, L = S().look, root = document.documentElement, m = a === 'f' && file(b); let h;
  root.dataset.theme = L.theme; root.dataset.size = L.size; root.classList.toggle('dense', !!L.dense);
  if (a === 'f') h = m ? pageFile(m, c || 'route') : '<h1>That file is not in this browser.</h1><p>Files are kept on the device they were made on.</p><p>' + link('#/', 'All files') + '</p>'; else h = PAGES[a] ? PAGES[a][1](b) : pageHome();
  $('#view').innerHTML = h;
  $$('[data-nav]').forEach(n => n.dataset.nav === (a === 'f' || a === 'new' ? '' : a === 'practise' ? 'course' : a) ? n.setAttribute('aria-current', 'page') : n.removeAttribute('aria-current'));
  document.title = (m ? m.name : PAGES[a] ? PAGES[a][0] : 'Files') + ' · Offer to Keys';
  const cur = $('.tabs [aria-current]'); if (cur) cur.parentElement.scrollLeft = cur.offsetLeft - 40;
  window.scrollTo(0, location.hash === lastPath ? y : 0); lastPath = location.hash;
}
const refocus = sel => { const e = $(sel); if (e) e.focus({ preventScroll: true }); };
const update = sel => { save(); draw(); if (sel) refocus(sel); };
const cf = () => { const [a, b] = parts(); return a === 'f' ? file(b) : a === 'new' ? ui.draft : null; };
const sheet = h => { const d = $('#sheet'); $('#sheetin').innerHTML = h; if (!d.open) d.showModal(); $('#sheetin').scrollTop = 0; };
const shut = () => { if ($('#sheet').open) $('#sheet').close(); };
const down = (name, data, type) => { const u = URL.createObjectURL(new Blob([data], { type })), a = document.createElement('a'); a.href = u; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); };
function gotoStep(m, id) {
  const s = allSteps(m).find(x => x.id === id); if (!s) return; ui.side[m.id] = s.side; ui.stage[m.id + s.side] = s.st; ui.open = id;
  const h = '#/f/' + m.id; if (location.hash === h) draw(); else location.hash = h;
  setTimeout(() => { const e = $('#s-' + id); if (e) { e.scrollIntoView({ block: 'start' }); refocus('#s-' + id + ' .stitle'); } }, 60);
}
const docText = () => { const e = $('#doctext'), m = cf(); return e ? e.value : composed(m, curSide(m), tpl(ui.tpl)).text; };
const docName = () => ui.doc ? cf().docs.find(x => x.id === ui.doc).name : tpl(ui.tpl).name;
/* Changing a template's words takes away its approval. The approved wording is kept so it can be brought back. */
function tplSet(id, k, v) { const c = S().tpl, cur = tpl(id), o = c[id] || (c[id] = {}); if (k === 'body' && cur.ok) { o.prev = { body: cur.body, okAt: cur.okAt, okBy: cur.okBy }; o.ok = false; delete o.okAt; delete o.okBy; } o[k] = k === 'st' ? +v : v; if (!o.mine && k !== 'fav') o.edited = true; }
const newTpl = o => { const id = 'my-' + uid(); S().tpl[id] = Object.assign({ mine: true, name: 'New template', cat: 'Client', side: 'both', st: 1, body: 'Dear {{client}}\n\n{{address}}\n\n\n\nYours sincerely\n\n{{my_name}}\n{{my_firm}}' }, o, { id }); save(); location.hash = '#/templates/' + id; };
const tplOpts = first => [['', first]].concat(tplAll().map(t => [t.id, t.name]));
function stepForm(o) {
  const ta = (l, n, r, v) => '<label class="f"><span>' + l + '</span><textarea name="' + n + '" rows="' + r + '">' + esc(v) + '</textarea></label>', flags = [...new Map(O.FLAGS.buy.concat(O.FLAGS.sell).map(f => [f[0], f])).values()];
  sheet('<h2>' + (o.id ? 'Change your step' : 'Add your own step') + '</h2><form id="stepform" data-id="' + esc(o.id) + '" data-scope="' + o.scope + '"><label class="f"><span>What needs doing?</span><input name="t" required value="' + esc(o.t) + '"></label>' + ta('How to do it, one point per line', 'd', 4, o.d) + ta('What the client needs to do', 'y', 2, o.y) + '<div class="grid">' + pick('Stage', 'name="st"', STAGEOPTS, o.st) + pick('Side', 'name="side"', [['sell', 'Sale'], ['buy', 'Purchase']], o.side) + '</div>' + pick('Template to offer', 'name="letter"', tplOpts('None'), o.letter) + (o.id || !cf() ? '' : pick('Where should it appear?', 'name="scope"', [['file', 'This file only'], ['all', 'Every file']], o.scope)) + (o.id && o.scope === 'file' ? '' : pick('On every file, show it only when', 'name="flag"', [['', 'Always']].concat(flags), o.flag)) + '<div class="row"><button class="btn main">Save step</button>' + (o.id ? btn('Delete step', 'delstep', { id: o.id }, 'danger') : '') + '</div></form>');
}
function editStep(id) {
  const m = cf(), own = S().own.find(o => o.id === id), loc = m && (m.own || []).find(o => o.id === id); if (own || loc) return stepForm(Object.assign({ scope: own ? 'all' : 'file' }, own || loc));
  const s = O.STEPS.find(x => x.id === id), e = S().edits[id] || {};
  sheet('<h2>Change this step</h2><p class="dim">Your changes apply to every file.</p><form id="houseform" data-id="' + id + '"><label class="f"><span>Name</span><input name="t" value="' + esc(e.t || s.t) + '"></label><label class="f"><span>House note</span><textarea name="note" rows="4" placeholder="How your firm does it">' + esc(e.note) + '</textarea></label>' + pick('Template to offer', 'name="letter"', tplOpts(s.letter ? 'The usual one' : 'None'), e.letter || '') + '<label class="tick"><input type="checkbox" name="hide"' + (e.hide ? ' checked' : '') + '><span>Hide this step on every file</span></label><div class="row"><button class="btn main">Save</button>' + (S().edits[id] ? btn('Put it back as it was', 'unstep', { id }) : '') + '</div></form>');
}

/* ---------- search everything ---------- */
function results(q) {
  const w = q.toLowerCase().split(/\s+/).filter(Boolean); if (!w.length) return '<p class="dim">Search steps, problems, words, forms and templates.</p>';
  const hit = s => w.every(x => s.toLowerCase().includes(x)), m = parts()[0] === 'f' && cf(), out = [], add = (h, l) => l.length && out.push('<h3>' + h + '</h3><ul class="res">' + l.slice(0, 7).join('') + '</ul>'), first = (k, a) => a.sort((x, y) => k(y).toLowerCase().includes(w[0]) - k(x).toLowerCase().includes(w[0]));
  add('Files', db.files.filter(f => hit([f.name, f.ref, f.sell.addr, f.buy.addr, f.buy.client, f.sell.client].join(' '))).map(f => '<li><a href="#/f/' + f.id + '" data-act="shut">' + esc(f.name) + '</a></li>'));
  if (m) add('Steps on this file', first(s => s.t, allSteps(m).filter(s => hit(s.t + ' ' + s.p))).map(s => '<li><button data-act="goto" data-id="' + s.id + '">' + esc(s.t) + '<small>' + sideWord(s.side) + ', ' + O.STAGES[s.st - 1].t.toLowerCase() + '</small></button></li>'));
  add('What if', first(p => p.t + p.kw, O.PROBLEMS.filter(p => hit(p.t + ' ' + p.kw + ' ' + p.w))).map(p => '<li><button data-act="prob" data-id="' + p.id + '">' + p.t + '</button></li>'));
  add('Words', first(t => t[0], O.TERMS.filter(t => hit(t[0] + ' ' + t[1]))).map(t => '<li class="def"><b>' + cap(t[0]) + '.</b> ' + esc(t[1]) + '</li>'));
  add('Course', O.COURSE.filter(c => hit(c.t + ' ' + c.learn + ' ' + c.brief)).map(c => '<li><a href="#/course/' + c.id + '" data-act="shut">' + c.t + '</a></li>'));
  add('Forms', O.FORMS.filter(f => hit(f.join(' '))).map(f => '<li class="def"><b>' + f[0] + '.</b> ' + f[1] + '. ' + f[3] + '</li>'));
  add('Templates', tplAll().filter(t => hit(t.name)).map(t => '<li><a href="#/templates/' + t.id + '" data-act="shut">' + esc(t.name) + '</a></li>'));
  return out.join('') || '<p class="dim">Nothing found. Try a single word.</p>';
}

/* ================= what the buttons do ================= */
const taskAt = b => tasksOf(course(b.dataset.c)).find(x => x.key === b.dataset.key).t, workAt = b => ui.work[b.dataset.c + b.dataset.key];
function settle(d, a) { ui.caseAt[d.c] = +d.key.split('-')[0]; run(d.c).ans[d.key] = a; update(); const e = $('#t-' + d.key + ' .verdict'); if (e) { e.tabIndex = -1; e.focus({ preventScroll: true }); if (e.getBoundingClientRect().bottom > innerHeight - 80 || e.getBoundingClientRect().top < 60) e.scrollIntoView({ block: 'center' }); } }
const readTitle = t => { const m = cf(), r = O.readTitle(t); m.titles[curSide(m)] = { text: t, found: r.found, facts: r.facts }; update(); };
const addEnq = (m, t) => { const e = { id: uid(), t, done: false, side: curSide(m) }; m.enq.push(e); return e; };
const oldCopy = (t, ok) => { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); document.execCommand('copy') ? ok() : toast('Copying is blocked here. Select the text instead.'); a.remove(); };
const doPrint = h => { $('#print').innerHTML = h; window.print(); };
const cutFrom = (list, i, msg) => { const o = list.splice(i, 1)[0]; update(); toast(msg, () => list.splice(i, 0, o)); return o; };
const resetDoc = () => { ui.docText = null; ui.doc = null; ui.vals = {}; };
const A = {
  shut, undo() { if (ui.undo) ui.undo(); ui.undo = null; $('#toast').classList.remove('on'); update(); },
  example() { if (!file('example')) db.files.push(example()); save(); location.hash = '#/f/example'; },
  stage(b) { const cs = parts()[0] === 'course' && course(parts()[1]); if (cs) { const want = +b.dataset.n, now = caseNow(cs); if (want > now) return toast('Finish ' + O.STAGES[now - 1].t.toLowerCase() + ' first.'); ui.caseAt[cs.id] = want; draw(); return refocus('.plot[data-n="' + want + '"]'); } const m = cf(), n = +b.dataset.n, plot = b.classList.contains('plot'); if (m) { ui.stage[m.id + curSide(m)] = n; S().view = 'stage'; } else ui.stage.home = n; update(plot ? '.plot[data-n="' + n + '"]' : ''); if (m && !plot) $('.routebar').scrollIntoView(); },
  seg(b) { const k = b.dataset.k, v = b.dataset.v, val = v === 'true' ? true : v === 'false' ? false : v, p = k.split('.'), m = cf(); if (k === 'side') { ui.side[m.id] = v; ui.open = null; resetDoc(); } else if (k === 'stepSide') ui.stepSide = v; else if (k === 'view') S().view = v; else if (p[0] === 'look') S().look[p[1]] = val; else if (p[1]) m[p[0]][p[1]] = val; else m[k] = val; update('[data-act=seg][data-k="' + k + '"][data-v="' + v + '"]'); },
  create() { const m = ui.draft, fe = S().fees; m.name = m.name.trim() || autoName(m) || 'Untitled ' + { sell: 'sale', buy: 'purchase', both: 'move' }[m.role]; if (m.role === 'both') m.buy.client = m.buy.client || m.sell.client; m.sell.money.legal = fe.sell || ''; m.buy.money.legal = fe.buy || ''; m.buy.money.searches = fe.searches || ''; db.files.unshift(m); ui.draft = null; save(); location.hash = '#/f/' + m.id; },
  usestart(b) { const s = clone(S().starts[b.dataset.i]), m = ui.draft; m.role = s.role; m.seat = s.seat; ['sell', 'buy'].forEach(k => Object.assign(m[k], s[k])); m.own = (s.own || []).map(o => Object.assign(o, { id: 'l-' + uid() })); update(); toast('Started from ' + s.name + '.'); },
  savestart() { const m = cf(), f = m[sides(m)[0]]; sheet('<h2>Save as a starting point</h2><p class="dim">It keeps your answers and your own steps, not the names, figures or notes. New files can then start from it.</p><form id="startform"><label class="f"><span>Name</span><input name="n" required value="' + ({ buy: 'Purchase', sell: 'Sale', both: 'Sale and purchase' }[m.role] + ', ' + (f.ten === 'L' ? 'leasehold' : 'freehold') + (f.x.includes('mortgage') ? ', with mortgage' : '')) + '"></label><div class="row"><button class="btn main">Save</button></div></form>'); },
  open(b) { const id = b.dataset.id; ui.open = ui.open === id ? null : id; draw(); refocus('#s-' + id + ' .stitle'); },
  mark(b) { const m = cf(), id = b.dataset.id, c = m.st[id] || (m.st[id] = {}), on = c.s !== b.dataset.v; c.s = on ? b.dataset.v : ''; if (on) c.at = O.today(); update('[data-act=mark][data-id="' + id + '"][data-v="' + b.dataset.v + '"]'); },
  toggle(b) { const m = cf(), sd = curSide(m), id = b.dataset.id, was = nowStage(m, sd); ui.stage[m.id + sd] = ui.stage[m.id + sd] || was; const c = m.st[id] || (m.st[id] = {}); c.s = c.s === 'done' ? '' : 'done'; c.at = O.today(); update('#s-' + id + ' .box'); const now = nowStage(m, sd); if (now > was) toast(O.STAGES[was - 1].t + ': finished. Next is ' + O.STAGES[now - 1].t.toLowerCase() + '.'); },
  goto(b) { shut(); gotoStep(cf(), b.dataset.id); }, jump(b, e) { e.preventDefault(); gotoStep(file(b.dataset.f), b.dataset.id); },
  prob(b) { sheet(probBody(prob(b.dataset.id))); },
  term(b) { const t = termMap.get(b.dataset.k), p = $('#pop'), r = b.getBoundingClientRect(), w = Math.min(320, innerWidth - 24); p.innerHTML = '<b>' + cap(t[0]) + '</b><p>' + esc(t[1]) + '</p>'; ($('#sheet').open ? $('#sheet') : document.body).append(p); p.hidden = false; p.style.width = w + 'px'; p.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left)) + 'px'; const h = p.offsetHeight; p.style.top = (r.bottom + h + 12 > innerHeight ? Math.max(8, r.top - h - 8) : r.bottom + 8) + 'px'; },
  search() { sheet('<input type="search" id="sq" class="bigq" placeholder="Search everything" aria-label="Search everything"><div id="sr">' + results('') + '</div>'); $('#sq').focus(); },
  delfile() { const m = cf(), i = db.files.indexOf(m); db.files.splice(i, 1); save(); location.hash = '#/'; toast('File deleted.', () => db.files.splice(i, 0, m)); },
  ics() { const m = cf(), n = d => d.replace(/-/g, ''), e = stepsOf(m, curSide(m)).filter(s => due(m, s) && !closed(m, s)); down('deadlines.ics', ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Offer to Keys//EN'].concat(e.flatMap(s => ['BEGIN:VEVENT', 'UID:' + m.id + '-' + s.id + '@offer-to-keys', 'DTSTAMP:' + n(O.today()) + 'T000000Z', 'DTSTART;VALUE=DATE:' + n(due(m, s)), 'DTEND;VALUE=DATE:' + n(O.addDays(due(m, s), 1)), 'SUMMARY:' + (s.t + ' (' + m.name + ')').replace(/([,;\\])/g, '\\$1'), 'END:VEVENT']), 'END:VCALENDAR', '').join('\r\n'), 'text/calendar'); },
  readtitle() { const t = $('#ttext').value; t.trim() ? readTitle(t) : toast('Paste the text of the register first.'); }, sampletitle() { readTitle(O.SAMPLE_TITLE); },
  cleartitle() { const m = cf(), sd = curSide(m), o = m.titles[sd]; delete m.titles[sd]; update(); toast('Title cleared.', () => { m.titles[sd] = o; }); },
  usefacts() { const m = cf(), sd = curSide(m), f = m.titles[sd].facts; m[sd].title = f.title || m[sd].title; m[sd].addr = f.addr || m[sd].addr; update(); toast('Title number and address copied to the file.'); },
  find(b) { const e = $('#fi-' + b.dataset.id); if (e) { e.scrollIntoView({ block: 'center' }); e.classList.remove('flash'); void e.offsetWidth; e.classList.add('flash'); } },
  addenq() { const e = addEnq(cf(), ''); update('[data-enq="' + e.id + '"]'); }, addsug(b) { const m = cf(); addEnq(m, suggested(m)[b.dataset.i]); update(); }, addsugall() { const m = cf(); suggested(m).forEach(t => addEnq(m, t)); update(); },
  delenq(b) { const l = cf().enq; cutFrom(l, l.findIndex(e => e.id === b.dataset.id), 'Enquiry removed.'); },
  useletter(b) { resetDoc(); ui.tpl = b.dataset.id; }, usetpl(b) { A.useletter(b); draw(); if (innerWidth <= 1000) $('.tabs').scrollIntoView(); }, closetpl() { resetDoc(); ui.tpl = null; draw(); },
  opendoc(b) { resetDoc(); ui.tpl = null; ui.doc = b.dataset.id; draw(); }, deldoc(b) { const l = cf().docs; if (ui.doc === b.dataset.id) ui.doc = null; cutFrom(l, l.findIndex(d => d.id === b.dataset.id), 'Document deleted.'); },
  editdoc() { ui.docText = docText(); draw(); refocus('#doctext'); }, uneditdoc() { const old = docText(); ui.docText = null; draw(); toast('Your edits were dropped.', () => { ui.docText = old; }); },
  copydoc() { const t = docText(), ok = () => toast(/\[[^\]\n]{2,60}\]/.test(t) ? 'Copied. It still has gaps in [square brackets].' : 'Copied.'); navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t).then(ok, () => oldCopy(t, ok)) : oldCopy(t, ok); },
  worddoc() { down(docName().replace(/[^\w ]+/g, '') + '.docx', O.docx(docText()), 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'); }, printdoc() { doPrint('<div class="pdoc">' + esc(docText()) + '</div>'); },
  savedoc() { const d = { id: uid(), name: docName(), text: docText(), at: O.today() }; cf().docs.unshift(d); resetDoc(); ui.tpl = null; ui.doc = d.id; update(); toast('Saved to this file.'); },
  printlist() { const m = cf(); doPrint('<h1>' + esc(m.name) + '</h1><p>Printed ' + O.fmt(O.today()) + '</p>' + sides(m).map(sd => '<h2>' + sideWord(sd) + ': ' + esc(m[sd].addr) + '</h2>' + O.STAGES.map(st => '<h3>' + st.n + '. ' + st.t + '</h3><ul class="pl">' + stepsOf(m, sd).filter(s => s.st === st.n).map(s => { const c = m.st[s.id] || {}, d = due(m, s); return '<li><i>' + ({ done: '✓', na: '–', wait: '…' }[c.s] || '') + '</i>' + esc(s.t) + (d ? ' <em>' + O.fmt(d, 1) + '</em>' : '') + (c.note ? '<br><small>' + esc(c.note) + '</small>' : '') + '</li>'; }).join('') + '</ul>').join('')).join('')); },
  tcat(b) { ui.tplCat = b.dataset.c; draw(); }, fav(b) { const t = tpl(b.dataset.id); tplSet(t.id, 'fav', !t.fav); update('.star[data-id="' + t.id + '"]'); }, newtpl() { newTpl(); }, duptpl(b) { const t = tpl(b.dataset.id); newTpl({ name: t.name + ' (copy)', cat: t.cat, side: t.side, st: t.st, body: t.body }); },
  approve(b) { const id = b.dataset.id, t = tpl(id); if (!t.ok && O.lint(t.body, FLAGNAMES).length) return toast('Fix the warnings under the text before approving.'); const o = S().tpl[id] || (S().tpl[id] = {}); o.ok = !t.ok; delete o.okAt; delete o.okBy; if (o.ok) { o.okAt = O.today(); o.okBy = S().firm.name || ''; delete o.prev; } update(); toast(o.ok ? 'Approved. It stays in the list when "Approved only" is on.' : 'Approval withdrawn.'); },
  revert(b) { const o = S().tpl[b.dataset.id]; Object.assign(o, o.prev, { ok: true }); delete o.prev; update(); }, restore(b) { const id = b.dataset.id, o = S().tpl[id]; S().tpl[id] = { fav: o.fav }; update(); toast('Starter wording restored.', () => { S().tpl[id] = o; }); },
  deltpl(b) { const id = b.dataset.id, o = S().tpl[id], mine = o && o.mine; if (mine) delete S().tpl[id]; else S().tpl[id] = Object.assign({}, o, { gone: true }); save(); location.hash = '#/templates'; toast(mine ? 'Template deleted.' : 'Starter hidden.', () => { if (o) S().tpl[id] = o; else delete S().tpl[id]; }); }, unhide() { Object.values(S().tpl).forEach(t => delete t.gone); update(); },
  editstep(b) { editStep(b.dataset.id); }, addstep(b) { const m = cf(); stepForm({ id: '', st: b.dataset.n, side: m ? curSide(m) : ui.stepSide || 'buy', scope: m ? 'file' : 'all' }); },
  delstep(b) { const id = b.dataset.id, m = cf(), own = S().own.findIndex(o => o.id === id); shut(); own >= 0 ? cutFrom(S().own, own, 'Step deleted.') : cutFrom(m.own, m.own.findIndex(o => o.id === id), 'Step deleted.'); }, unstep(b) { delete S().edits[b.dataset.id]; shut(); update(); },
  mvstep(b) { const id = b.dataset.k, sd = ui.stepSide || 'buy', s = everyStep(sd).find(x => x.id === id), ids = sorted(everyStep(sd).filter(x => x.st === s.st), sd, s.st).map(x => x.id), i = ids.indexOf(id); ids.splice(i + +b.dataset.v, 0, ids.splice(i, 1)[0]); S().order[sd + s.st] = ids; update('[data-act=mvstep][data-k="' + id + '"][data-v="' + b.dataset.v + '"]'); },
  mvpanel(b) { const p = S().panels, i = p.indexOf(b.dataset.k); p.splice(i + +b.dataset.v, 0, p.splice(i, 1)[0]); update('[data-act=mvpanel][data-k="' + b.dataset.k + '"][data-v="' + b.dataset.v + '"]'); },
  delstart(b) { cutFrom(S().starts, +b.dataset.i, 'Starting point deleted.'); }, theme(b) { S().look.theme = b.dataset.v; update('[data-act=theme][data-v=' + b.dataset.v + ']'); },
  ch(b) { const c = ui.chain; CHAIN[b.dataset.v][2](c, s => c.log.unshift([c.t, s])); draw(); }, chreset() { ui.chain = null; draw(); },
  ans(b) { const d = ui.drill; d.a = +b.dataset.i; if (O.DRILLS[d.i][1][d.a][1]) d.right++; draw(); refocus('[data-act=dnext]'); }, dnext() { const d = ui.drill; d.a = null; if (d.i === O.DRILLS.length - 1) d.over = true; else d.i++; draw(); }, dreset() { ui.drill = null; draw(); },
  cpick(b) { const t = taskAt(b); settle(b.dataset, { ok: !!t.a[b.dataset.i][1], v: +b.dataset.i }); },
  cline(b) { const w = workAt(b), i = +b.dataset.i, k = w.indexOf(i); k < 0 ? w.push(i) : w.splice(k, 1); draw(); refocus('[data-act=cline][data-key="' + b.dataset.key + '"][data-i="' + i + '"]'); },
  cspot(b) { const t = taskAt(b), w = workAt(b); if (!w.length) return toast('Tap at least one line first.'); settle(b.dataset, { ok: t.l.every((l, i) => !!l[1] === w.includes(i)), v: w.slice() }); },
  cord(b) { const w = workAt(b), i = +b.dataset.i, k = w.indexOf(i); k < 0 ? w.push(i) : w.splice(k, 1); draw(); refocus('[data-act=cord][data-key="' + b.dataset.key + '"][data-i="' + i + '"]'); },
  corder(b) { const w = workAt(b); settle(b.dataset, { ok: w.every((x, i) => x === i), v: w.slice() }); },
  cnext(b) { ui.caseAt[b.dataset.c] = +b.dataset.n; draw(); scrollTo(0, 0); }, crevisit(b) { ui.caseAt[b.dataset.c] = +b.dataset.n; draw(); $('#t-' + b.dataset.key).scrollIntoView(); },
  cagain(b) { const id = b.dataset.c, old = db.course[id]; db.course[id] = { run: old.run + 1, ans: {} }; delete ui.caseAt[id]; Object.keys(ui.work).forEach(k => k.startsWith(id) && delete ui.work[k]); update(); scrollTo(0, 0); toast('Started again.', () => { db.course[id] = old; }); },
  cfile(b) { const c = course(b.dataset.c), f = clone(c.file), m = fileNew({ name: 'Practice: ' + c.t, ref: 'COURSE', role: f.role }); ['sell', 'buy'].forEach(k => { if (f[k]) m[k] = sideNew(f[k]); }); db.files.unshift(m); save(); location.hash = '#/f/' + m.id; },
  backup() { down('offer-to-keys-backup-' + O.today() + '.json', JSON.stringify(db), 'application/json'); }, sharesetup() { const s = clone(S()); s.firm = { firm: s.firm.firm }; down('offer-to-keys-setup.json', JSON.stringify({ kind: 'otk-setup', settings: s }), 'application/json'); }
};

document.addEventListener('click', e => {
  const pop = $('#pop'), b = e.target.closest('[data-act]'); if (!pop.hidden && !e.target.closest('#pop, .term')) pop.hidden = true;
  if (b) { if (A[b.dataset.act]) A[b.dataset.act](b, e); } else if (e.target.id === 'sheet') shut();
});
addEventListener('scroll', () => { $('#pop').hidden = true; }, { passive: true });
document.addEventListener('input', e => {
  const t = e.target, d = t.dataset, m = cf(), v = t.value;
  if (t.type === 'checkbox' || t.type === 'file') return;
  if (d.k) { const p = d.k.split('.'); if (p[1]) m[p[0]][p[1]] = p[1] === 'price' ? num(v) : v; else m[d.k] = v; if (p[1] === 'addr') $('[data-k=name]').placeholder = autoName(m); }
  else if (d.money) { const sd = curSide(m); if (d.money === 'price') m[sd].price = num(v); else m[sd].money[d.money] = num(v); $('#moneyout').innerHTML = moneyOut(m, sd); }
  else if (d.note) (m.st[d.note] = m.st[d.note] || {}).note = v; else if (d.who) m.st[d.who].who = v; else if ('filenote' in d) m.notes = v; else if (d.enq) m.enq.find(x => x.id === d.enq).t = v; else if (d.doc) m.docs.find(x => x.id === d.doc).text = v; else if (d.firm) S().firm[d.firm] = v; else if (d.fee) S().fees[d.fee] = num(v);
  else if (d.gap) { ui.vals[d.gap] = v; $('#docview').innerHTML = paper(composed(m, curSide(m), tpl(ui.tpl))); return; }
  else if (d.tpl) { const id = parts()[1], was = tpl(id).ok; tplSet(id, d.tpl, v); const n = tpl(id), [f, sd] = previewOn(n); $('#tprev').innerHTML = paper(O.merge(n.body, tplVals(f, sd), tplFlags(f, sd))); $('#tlint').innerHTML = lintHtml(n.body); $('#tbadge').innerHTML = tplBadge(n); $('#tacts').innerHTML = tplActs(n); if (was && !n.ok) toast('Back to draft. Approve it again when you are done.'); }
  else { if ('tq' in d) { ui.tplQ = v; const r = $('.tlist[data-rows]'); r.innerHTML = tplRows(!!r.dataset.rows, r.dataset.sd); } else if (t.id === 'doctext') ui.docText = v; else if (t.id === 'wq') { ui.q = v; $('#wlist').innerHTML = whatList(); } else if (t.id === 'sq') $('#sr').innerHTML = results(v); else if (t.id === 'gq') $$('.gloss div').forEach(x => { x.hidden = !x.textContent.toLowerCase().includes(v.toLowerCase()); });
    else if (t.id === 'wdfrom' || t.id === 'wdn') { const f = $('#wdfrom').value, n = parseInt($('#wdn').value, 10); $('#wdout').textContent = f && Math.abs(n) <= 400 ? O.fmt(O.addWD(f, n)) : 'Pick a date and a number up to 400.'; } else if (['lca', 'lcr', 'lcd'].includes(t.id)) $('#lcout').textContent = lateOut(num($('#lca').value), num($('#lcr').value), num($('#lcd').value)); return; }
  save();
});
document.addEventListener('change', async e => {
  const t = e.target, d = t.dataset, m = cf();
  if (d.flag) { const [s, k] = d.flag.split('.'), clash = { ftb: 'additional', additional: 'ftb' }[k]; m[s].x = m[s].x.filter(x => x !== k && !(t.checked && x === clash)); if (t.checked) m[s].x.push(k); update('[data-flag="' + d.flag + '"]'); }
  else if (d.date) { const [s, k] = d.date.split('.'), o = s === 'sell' ? 'buy' : 'sell'; m[s].dates[k] = t.value; if (m.role === 'both' && ['ex', 'comp'].includes(k) && !m[o].dates[k]) m[o].dates[k] = t.value; update('[data-date="' + d.date + '"]'); }
  else if (d.since) { m.st[d.since].at = t.value; update(); } else if (d.enqdone) { m.enq.find(x => x.id === d.enqdone).done = t.checked; update('[data-enqdone="' + d.enqdone + '"]'); }
  else if ('view' in d) { S().view = t.value; update('[data-view]'); } else if (d.approved) { S().approvedOnly = t.checked; update('[data-approved]'); } else if (d.panel) { S().off = S().off.filter(x => x !== d.panel).concat(t.checked ? [] : d.panel); update('[data-panel=' + d.panel + ']'); }
  else if (d.ins && t.value) { const a = $('#tbody'), s = a.selectionStart, n = a.selectionEnd, sel = a.value.slice(s, n); a.setRangeText(d.ins === 'field' ? '{{' + t.value + '}}' : '{{#' + t.value + '}}' + (sel || 'Text for this case only.') + '{{/' + t.value + '}}', s, n, 'end'); t.value = ''; a.focus(); a.dispatchEvent(new Event('input', { bubbles: true })); }
  else if ('import' in d) { const f = t.files[0]; if (!f) return; try { newTpl({ name: f.name.replace(/\.\w+$/, ''), body: /\.docx$/i.test(f.name) ? await O.readDocx(await f.arrayBuffer()) : await f.text() }); toast('Brought in. Now swap the names and dates for details from the file.'); } catch (x) { toast('That file could not be read. It needs to be .docx or .txt.'); } }
  else if ('restore' in d || 'loadsetup' in d) { const old = db; try { const j = JSON.parse(await t.files[0].text()); if ('restore' in d) { if (!Array.isArray(j.files) || !j.settings) throw 0; db = tidy(j); } else { if (j.kind !== 'otk-setup') throw 0; db = { v: 1, course: old.course, files: old.files, settings: Object.assign(tidySettings(j.settings), old.settings.firm.name ? { firm: old.settings.firm } : {}) }; } update(); toast('Loaded.', () => { db = old; }); } catch (x) { db = old; t.value = ''; toast('That is not a file from Offer to Keys.'); } }
});
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target, v = Object.fromEntries(new FormData(f)), m = cf(), id = f.dataset.id; let msg = '';
  if (f.classList.contains('csum')) { const t = taskAt(f), n = num(v.v); if (n === '' || isNaN(n)) return toast('Type a number. If you think it is nothing, type 0.'); return settle(f.dataset, { ok: Math.abs(+n - t.ans) < 1, v: +n }); }
  if (f.id === 'startform') { const only = s => ({ ten: s.ten, reg: s.reg, wales: s.wales, x: s.x }); S().starts.push(clone({ name: v.n, role: m.role, seat: m.seat, sell: only(m.sell), buy: only(m.buy), own: m.own })); msg = 'Saved. Every new file will offer it.'; }
  if (f.id === 'houseform') { const s = O.STEPS.find(x => x.id === id), o = {}; if (v.t.trim() && v.t.trim() !== s.t) o.t = v.t.trim(); if (v.note.trim()) o.note = v.note.trim(); if (v.letter) o.letter = v.letter; if (v.hide) o.hide = true; if (Object.keys(o).length) S().edits[id] = o; else delete S().edits[id]; if (v.hide) msg = 'Hidden. Bring it back from My setup, Steps.'; }
  if (f.id === 'stepform') { const scope = v.scope || f.dataset.scope, o = { id: id || (scope === 'all' ? 'o-' : 'l-') + uid(), t: v.t.trim(), st: +v.st, side: v.side, d: v.d, y: v.y, letter: v.letter, flag: scope === 'all' ? v.flag || '' : '' }, l = scope === 'all' ? S().own : m.own, i = l.findIndex(x => x.id === id); if (i < 0) l.push(o); else l[i] = o; if (m) ui.stage[m.id + o.side] = o.st; msg = 'Step saved.'; }
  shut(); update(); if (msg) toast(msg);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') $('#pop').hidden = true; if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && !$('#sheet').open) { e.preventDefault(); A.search(); } });
$('#sheet').addEventListener('close', () => { $('#pop').hidden = true; document.body.append($('#pop')); });
addEventListener('hashchange', () => { $('#pop').hidden = true; shut(); draw(); });
addEventListener('storage', e => { if (e.key === KEY && e.newValue) { try { db = tidy(JSON.parse(e.newValue)); if (!document.hasFocus()) draw(); } catch (x) { /* another tab wrote something unreadable, so keep what is here */ } } });
$$('[data-ic]').forEach(e => { e.innerHTML = ic(e.dataset.ic); });
draw();
})();
