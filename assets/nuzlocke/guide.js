/* Nuzlocke diary: the guide. Next on your journey, search, undo and backup, for every game.
 *
 * Loaded before the main script in nuzlocke-diary.html, whose helpers (D, G, allAreas, modal…) it only uses once a diary is on
 * screen. The page calls Guide.changed() from save(), Guide.opened() from openDiary(), Guide.renderNext() for the Next tab and
 * Guide.wishTip() on encounter rows. Any element with data-guide="…" is handled by the click listener at the bottom.
 *
 * Kept in the diary: d.wish = [species you're hoping for], d.backup = when it was last backed up, d.lin = the id it had on the
 * device it was first made on, so a loaded backup can be matched with a copy that's already here. */
const Guide = (() => {
  const $ = (sel, el = document) => el.querySelector(sel);
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const isObj = (x) => !!x && typeof x === 'object' && !Array.isArray(x);

  /* ==========================================================================
   * UNDO
   * Each save is compared with the diary as it was, and the differences are kept as [path, old value] pairs. Undo puts the old
   * values back. This covers everything in the diary without each button having to know about undo.
   * ========================================================================*/
  const KEEP = 60;
  const hist = {}; // diary id → { undo: [], redo: [] }
  let shadowId = null, shadow = null, commitTimer = null, barTimer = null;
  /* Things the page works out or remembers by itself, and photos (the picture files can't be brought back). */
  const ignored = (p) => ['id', 'lin', 'backup', 'fold', 'goals', 'wx'].includes(p[0]) || (p[0] === 'enc' && ['photo', 'cardArt', 'cardFull', 'fullAt'].includes(p[2]))
    || (p[0] === 'journey' && ['pics', 'musicName', 'farewell', 'town'].includes(p[1]))
    || (p[0] === 'keep' && ['got', 'view', 'time', 'all'].includes(p[1]));
  function diff(was, now, path, out) {
    if (path.length && ignored(path)) return out;
    if (path.length === 1 && path[0] === 'journey' && !was) return out; // the Journey tab fills in its own defaults on first view
    const empty = (x) => x === undefined || (isObj(x) && !Object.keys(x).length);
    if (empty(was) && empty(now)) return out;
    if ((isObj(was) && isObj(now)) || (path.length === 1 && (isObj(was) || was === undefined) && (isObj(now) || now === undefined))) {
      const a = was || {}, b = now || {};
      new Set([...Object.keys(a), ...Object.keys(b)]).forEach((k) => diff(a[k], b[k], [...path, k], out));
    } else if (JSON.stringify(was) !== JSON.stringify(now)) out.push([path, was]);
    return out;
  }
  const valueAt = (d, path) => path.reduce((x, k) => (x == null ? undefined : x[k]), d);
  function putBack(d, changes) { // returns the changes that would reverse it
    return changes.map(([path, old]) => {
      const now = valueAt(d, path), back = [path, now === undefined ? undefined : clone(now)];
      let o = d; path.slice(0, -1).forEach((k) => { if (!isObj(o[k])) o[k] = {}; o = o[k]; });
      const last = path[path.length - 1];
      if (old === undefined || old === null && now === undefined) delete o[last]; else o[last] = clone(old);
      return back;
    }).reverse();
  }
  const encName = (e) => (e && e.species && mon(e.species) ? displayName(e) : 'this Pokémon');
  /* What to call a change, and whether it's worth offering Undo on screen straight away. */
  function describe(d, changes) {
    const enc = changes.filter(([p]) => p[0] === 'enc');
    const now = (k) => d.enc[k] || (enc.find(([p]) => p[1] === k && p.length === 2) || [])[1];
    const field = (f) => enc.filter(([p]) => p[2] === f);
    const died = field('state').find(([p]) => valueAt(d, p) === 'dead'), back = field('state').find(([, old]) => old === 'dead');
    if (died) return [`${encName(now(died[0][1]))} fainted`, true];
    if (back) return [`${encName(now(back[0][1]))} came back`, true];
    if (changes.some(([p]) => p[0] === 'extra')) return ['Bonus Pokémon list changed', true];
    const won = changes.find(([p]) => p[0] === 'defeated');
    if (won) { const b = BATTLES.find((x) => x.id === won[0][1]); return [`${valueAt(d, won[0]) ? 'Won against' : 'Unticked'} ${b ? b.who : 'a battle'}`, true]; }
    const re = changes.filter(([p]) => p[0] === 'rematch');
    if (re.length) return [re.some(([p]) => p.length === 1) || new Set(re.map(([p]) => p[1])).size > 1 ? 'Rematch ticks changed' : `${((d.rematch || {})[re[0][0][1]] || {}).at ? 'Beat' : 'Unticked'} ${REMATCH.nameOf(re[0][0][1])}`, true];
    const spot = enc.find(([p]) => p.length === 2 || ['species', 'status'].includes(p[2]));
    if (spot) { const e = now(spot[0][1]); return [`${areaName(spot[0][1])}: ${e && e.status === 'caught' && e.species ? encName(e) : 'entry changed'}`, true]; }
    if (changes.some(([p]) => p[0] === 'keep' && p[1] === 'st')) return ['Stickers changed', false];
    if (field('state').length) return [field('state').length > 1 ? 'Party changed' : `${encName(now(field('state')[0][0][1]))} moved`, true];
    if (enc.length) { const p = enc[0][0], nm = encName(now(p[1])); return [{ level: `${nm}’s level`, nick: 'A nickname', death: `${nm}’s goodbye`, card: `${nm}’s card` }[p[2]] || `${nm}’s page`, false]; }
    const top = changes[0][0][0];
    if (changes.some(([p]) => p[0] === 'preset' || p[0] === 'rules')) return ['Rules changed', true];
    return [{ bag: 'Bag changed', opts: 'A setting', cover: 'Your cover', title: 'Diary title', trainer: 'Trainer name', theme: 'Theme', wish: 'Wishlist changed', journey: 'Journey tab', rand: 'Random encounters', foes: 'Opponent’s team', deck: 'Card settings', monoType: 'Your type' }[top] || 'Last change', false];
  }
  const sessionKey = 'nuzlocke-undo';
  const history = (id) => hist[id] || (hist[id] = { undo: [], redo: [] });
  function remember() { // survives a reload, or the tablet closing the page in the background
    const h = history(shadowId); if (h.undo.length > KEEP) h.undo.splice(0, h.undo.length - KEEP);
    try { sessionStorage.setItem(sessionKey, JSON.stringify({ id: shadowId, undo: h.undo })); } catch (e) { /* undo still works until the page closes */ }
    buttons();
  }
  function watch() { const d = D(); shadowId = d ? d.id : null; shadow = d ? clone(d) : null; }
  function commit() {
    clearTimeout(commitTimer); commitTimer = null;
    const d = D(); if (!d || shadowId !== d.id) { watch(); return; }
    const now = clone(d), changes = diff(shadow, now, [], []);
    shadow = now; if (!changes.length) return;
    const h = history(d.id), [label, big] = describe(d, changes), last = h.undo[h.undo.length - 1], t = Date.now();
    const sig = JSON.stringify(changes.map(([p]) => p));
    if (last && !big && !last.big && last.sig === sig && t - last.t < 3500) { last.t = t; last.label = label; } // still typing, or tapping + and −
    else h.undo.push({ label, big, sig, t, changes });
    h.redo = []; remember();
    if (big) bar(label, 'Undo', undo); else hideBar();
  }
  function changed(now) { if (now) commit(); else if (!commitTimer) commitTimer = setTimeout(commit, 120); }
  function step(from, to, word) {
    commit();
    document.querySelectorAll('.modal-back .x').forEach((x) => x.click()); // an open page would still show the old details
    commit();
    const d = D(), h = d && history(d.id), s = h && h[from].pop(); if (!s) return null;
    h[to].push({ ...s, changes: putBack(d, s.changes) });
    watch(); save(true); remember();
    applyGame(); document.documentElement.style.setProperty('--cover', d.cover.color);
    const y = window.scrollY; renderPage(); window.scrollTo(0, y);
    return s;
  }
  function undo() { const s = step('undo', 'redo'); if (s) bar(`Undone: ${s.label}`, 'Put it back', redo); }
  function redo() { const s = step('redo', 'undo'); if (s) bar(s.label, 'Undo', undo); }
  function hideBar() { clearTimeout(barTimer); $('.undo-bar')?.remove(); document.body.classList.remove('undo-shown'); }
  function bar(label, word, act) {
    hideBar(); if (!$('#page') || $('.show-back')) return;
    const b = document.createElement('div'); b.className = 'undo-bar'; b.setAttribute('role', 'status');
    b.innerHTML = `<span>${esc(label)}</span><button type="button">${esc(word)}</button>`;
    $('button', b).addEventListener('click', act); document.body.appendChild(b); document.body.classList.add('undo-shown');
    barTimer = setTimeout(hideBar, 8000);
  }
  function buttons() {
    const btn = $('#undo-btn'), list = shadowId ? history(shadowId).undo : [];
    if (btn) { btn.disabled = !list.length; btn.title = list.length ? `Undo: ${list[list.length - 1].label}` : 'Nothing to undo yet'; }
  }
  function opened() {
    const d = D(); $('.desk-bar').classList.add('guide-on');
    if (shadowId !== d.id) watch();
    if (!hist[d.id]) { try { const s = JSON.parse(sessionStorage.getItem(sessionKey)); if (s && s.id === d.id && Array.isArray(s.undo)) history(d.id).undo = s.undo; } catch (e) { /* start afresh */ } }
    buttons();
  }
  function closed() { $('.desk-bar').classList.remove('guide-on'); hideBar(); }

  /* ==========================================================================
   * WHERE AND WHEN CAN I CATCH IT?
   * "When" is the battle that opens a spot, as its place in story order: -1 = from the start, DLC = the optional extras.
   * ========================================================================*/
  const DLC = 1e6;
  const order = (id) => (!id ? -1 : id === 'dlc' ? DLC : BATTLES.findIndex((b) => b.id === id));
  const later = (a, b) => (order(b) > order(a) ? b : a);
  function whenText(id) {
    if (id === 'dlc') return G.dlc.tag;
    const st = STAGES.find((s) => s.id === (id || '')); if (st) return st.t;
    const b = BATTLES.find((x) => x.id === id); return b ? `After ${b.badge ? 'the ' + b.badge : b.who}` : '';
  }
  let index = null, indexGame = null;
  function spotIndex() { // species → every place it lives, soonest first
    if (indexGame === G) return index;
    index = {}; indexGame = G;
    const gyms = BATTLES.filter((b) => b.badge), add = (k, s) => (index[k] = index[k] || []).push(s);
    CHAPTERS.forEach((ch) => ch.a.forEach((a) => {
      const from = ch.dlc ? 'dlc' : a.o || '', n = a.c;
      if (!a.g) { (a.m || []).forEach((k) => add(k, { a, ch, n, when: from })); return; }
      a.g.forEach((g) => g.k.forEach((x) => {
        const [k, own] = Array.isArray(x) ? x : [x, 0], lv = own || lvMin(g.lv);
        let when = [g.gate, g.also].reduce((w, x) => (x ? later(w, GATE[x].stage) : w), from);
        const strong = CATCH_LIMIT && g.m !== 'gift' && lv ? badgesFor(lv) : 0;
        if (strong > 0) when = later(when, gyms[Math.min(strong, gyms.length) - 1].id);
        add(k, { a, ch, n, g, own, when, strong });
      }));
    }));
    EXTRA_SPOTS.forEach((x) => x.m.forEach((k) => add(k, { x, n: 1e4, when: x.dlc ? 'dlc' : x.o || '' })));
    Object.values(index).forEach((l) => l.sort((p, q) => order(p.when) - order(q.when) || p.n - q.n));
    return index;
  }
  /* One line per place (the soonest way), leaving out expansion places when they're switched off. */
  function spotsOf(k) {
    const seen = new Set();
    return (spotIndex()[k] || []).filter((s) => (D().opts.dlc || s.when !== 'dlc') && !seen.has(s.a || s.x) && seen.add(s.a || s.x));
  }
  const isOpen = (s) => (s.x ? stageReached(s.when) : (s.ch.dlc || stageReached(s.a.o || '')) && (!s.g || (!lockOf(s.g) && (!s.strong || badges() >= s.strong))));
  const slots = (s) => (s.x ? [] : allAreas().filter((a) => a.k === s.a.k || a.base === s.a.k));
  const isFree = (s) => !!s.x || slots(s).some((a) => !(encOf(a.k) || {}).status);
  /* The Pokémon itself, then whatever evolves into it in this game. */
  function chainOf(k) {
    const out = [k];
    while (DEX[out[0]][4] && DEX[DEX[out[0]][4]] && EVO_HOW[out[0]] && !EVO_HOW[out[0]].x) out.unshift(DEX[out[0]][4]);
    return out.reverse();
  }
  const obtainable = (k) => chainOf(k).some((sp) => spotsOf(sp).length); // can be caught here, or evolved from someone who can
  const rank = (p, q) => isFree(q) - isFree(p) || isOpen(q) - isOpen(p) || order(p.when) - order(q.when) || p.step - q.step || p.n - q.n;
  /* The soonest place for it (or an earlier form), preferring places whose encounter isn't used up. */
  function soonest(k) {
    const all = chainOf(k).flatMap((sp, step) => spotsOf(sp).map((s) => ({ ...s, sp, step })));
    return all.sort(rank)[0] || null;
  }
  const spotName = (s) => (s.x ? s.x.name : s.a.k === 'starter' ? 'Choose it as your first partner' : s.a.n);
  const inDlc = (k) => !D().opts.dlc && chainOf(k).some((sp) => (spotIndex()[sp] || []).some((s) => s.when === 'dlc'));
  /* "Gastly at Watchtower Ruins, open now", or why not. */
  function soonText(k) {
    const s = soonest(k); if (!s) return inDlc(k) ? `Only in “${esc(G.dlc.tag)}”, which is switched off` : 'I can’t find it in this game';
    const first = s.a && s.a.k === 'starter', from = s.sp !== k ? `${esc(mon(s.sp).name)}: ` : '';
    if (!isFree(s)) return from + (first ? 'only as a first partner, and you’ve chosen yours' : `${esc(spotName(s))} (encounter already used)`);
    return `${from}${esc(spotName(s))}${first ? '' : isOpen(s) ? ', open now' : `, ${lower(whenText(s.when))}`}`;
  }
  const lower = (t) => esc(t.replace(/^(After|From) /, (w) => w.toLowerCase()));
  const whenTag = (s) => (isOpen(s) ? '<span class="tag good">You can go there now</span>' : `<span class="tag warn">🔒 ${esc(whenText(s.when))}</span>`);
  function spotHtml(s, k) {
    const wx = s.g && s.g.wx ? weathersFor(s.g, k) : [], rate = s.g ? rateText(s.g, k, 'all') : '', lv = s.own || (s.g && s.g.lv);
    const used = s.a && !isFree(s) ? slots(s).map((a) => encOf(a.k)).find((e) => e && e.status) : null;
    const how = s.x ? esc(s.x.how) : s.g ? `${s.g.ic || METHODS[s.g.m][0]} ${esc(s.g.l)}${lv ? ` · Lv ${esc(lv)}` : ''}${rate ? ` · ${rate}` : ''}${wx.length && wx.length < WEATHERS.length ? ` · only in ${wx.map((w) => `${w[1]} ${esc(w[2].toLowerCase())}`).join(', ')}` : ''}` : '';
    const needs = s.g && lockOf(s.g) ? `${esc(GATE[lockOf(s.g)].text)}. ` : '';
    return `<div class="spot"><div><b>${esc(spotName(s))}</b> ${whenTag(s)}${used ? ` <span class="tag">Encounter used${used.status === 'caught' && used.species ? `: ${esc(displayName(used))}` : ''}</span>` : ''}
      <span class="note">${needs}${how}</span></div>${s.a ? `<button class="btn small" data-guide="area" data-v="${esc(s.a.k)}">Show</button>` : ''}</div>`;
  }
  function evoSteps(k) {
    return chainOf(k).reverse().slice(1).map((v) => { const e = EVO_HOW[v];
      const items = (e.i || []).map((id) => EVO_ITEMS[id]).filter(Boolean).map((it) => ` <span class="note">📍 ${esc(it[0])}: ${esc(it[1])}${it[2] && it[2] !== 'x' ? ` (${esc(whenText(it[2]).toLowerCase())})` : ''}</span>`).join('');
      return `<li>${esc(mon(DEX[v][4]).name)} becomes <b>${esc(mon(v).name)}</b>: ${esc(e.h)}${items}</li>`; });
  }
  const wishes = () => (D().wish || []).filter((k) => DEX[k]);
  const familyOwned = (k) => caughtList().find((e) => mon(e.species) && mon(e.species).family === mon(k).family && e.state !== 'dead');
  function toggleWish(k) {
    const d = D(), on = wishes().includes(k); d.wish = on ? wishes().filter((x) => x !== k) : [...wishes(), k]; save();
    toast(on ? `${mon(k).name} is off your wishlist` : `♡ ${mon(k).name} is on your wishlist. I’ll point out where to find it.`);
  }
  /* On an encounter row: "Vulpix lives here", for Pokémon you're hoping for. */
  function wishTip(a) {
    const list = wishes(); if (!list.length || a.custom || RANDOM.on() || (encOf(a.k) || {}).status) return '';
    return list.filter((k) => !familyOwned(k)).map((k) => {
      const hit = chainOf(k).flatMap((sp) => (spotIndex()[sp] || []).filter((s) => s.a && s.a.k === (a.base || a.k)).map((s) => ({ ...s, sp })))[0];
      return hit ? `<div><span class="wish-tip">♡ <b>${esc(mon(hit.sp).name)}</b> ${isOpen(hit) ? 'is here' : `is here ${lower(whenText(hit.when))}`}${hit.sp !== k ? `, and can become ${esc(mon(k).name)}` : ''}</span></div>` : '';
    }).join('');
  }

  /* ==========================================================================
   * GOING TO THINGS
   * ========================================================================*/
  function go(t) { tab = t; ui.care = ui.rematch = false; syncTabs(); renderPage(); }
  function show(el) {
    if (!el) return;
    el.scrollIntoView({ block: 'center' }); el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
  }
  function goArea(k) {
    const a = allAreas().find((x) => x.k === k); if (!a) return;
    if (a.custom) { go('extras'); show($(`.enc[data-k="${CSS.escape(k)}"]`)); return; }
    if ((encOf(k) || {}).status) ui.onlyOpen = false;
    const d = D(); d.fold = d.fold || {}; d.fold['enc:' + a.ch] = 1; d.fold['stage:' + a.o] = 1; save();
    go('encounters'); show($(`.enc[data-k="${CSS.escape(k)}"]`));
  }
  function goBattle(id) { go('challenges'); const el = $(`.battle[data-b="${CSS.escape(id)}"]`); if (el) el.classList.add('show'); show(el); }

  /* ==========================================================================
   * NEXT ON YOUR JOURNEY (tab)
   * ========================================================================*/
  /* Where you are in the story: the battle after the last one you've ticked. Earlier unticked ones are asked about, not blocking. */
  function battlePlace() {
    const d = D(), story = BATTLES.filter((b) => !isDlcBattle(b)), extra = d.opts.dlc && d.defeated.ca ? BATTLES.filter(isDlcBattle) : [];
    const list = [...story, ...extra], last = list.reduce((m, b, i) => (d.defeated[b.id] ? i : m), -1);
    return { next: list[last + 1] || null, missed: list.slice(0, last + 1).filter((b) => !d.defeated[b.id]) };
  }
  /* Areas you can use right now, newest part of the story first. */
  function freeAreas() {
    const cur = currentStage().id;
    const list = allAreas().filter((a) => !a.custom && a.k !== 'starter' && !(encOf(a.k) || {}).status && stageReached(a.o));
    const weight = (a) => (a.o === 'dlc' ? 2 : a.o === cur ? 0 : 1);
    return list.map((a, i) => [a, i]).sort((x, y) => weight(x[0]) - weight(y[0]) || x[0].c - y[0].c || x[1] - y[1]).map((x) => x[0]);
  }
  const livesHere = (a) => [...new Set(a.g ? a.g.filter(canUse).flatMap(groupMons) : a.m || [])];
  const sprites = (ks, max = 14) => `<div class="mini-sprites">${ks.slice(0, max).map((k) => sprite(k, '', mon(k).name).replace('<img', `<img title="${esc(mon(k).name)}"`)).join('')}${ks.length > max ? `<span class="note">+${ks.length - max} more</span>` : ''}</div>`;
  function catchCard() {
    if (!(encOf('starter') || {}).species) return `<section class="nx main"><span class="nx-k">Start here</span><h2>Choose your first partner</h2><p>${esc(G.data.STAGES[0].s)}</p>
      ${RANDOM.on() ? RANDOM.tip({ k: 'starter' }) : sprites(Object.keys(STARTER_TYPE))}<div class="toolbar"><button class="btn primary" data-guide="pick" data-v="starter">Choose my partner</button></div></section>`;
    if (tipMode() !== 'off') allAreas().forEach((x) => { if (!x.custom) areaGoal(x); }); // goals depend on earlier areas' goals
    const all = freeAreas(), W = waitingAreas(), free = all.filter((x) => !W.has(x.k)), a = free[0], wait = all.map((x) => [x, W.get(x.k)]).filter((x) => x[1] && x[1].k.length && !x[1].at);
    const later = wait.length ? `<p class="note" style="margin-top:12px">Come back later:</p><ul class="nx-list">${wait.slice(0, 4).map(([x, w]) => `<li><div><b>${esc(x.n)}${x.slot === 2 ? ' (2nd)' : ''}</b><span class="note">${esc(waitNames(w))} · ${esc(w.how)}</span></div><button class="btn small" data-guide="area" data-v="${esc(x.k)}">See it</button></li>`).join('')}</ul>${wait.length > 4 ? `<p class="note">and ${wait.length - 4} more</p>` : ''}` : '';
    if (!a) return `<section class="nx main"><span class="nx-k">Next catch</span><h2>${all.length ? 'Nobody new to catch right now' : 'Every open area is written up ✿'}</h2><p>Win your next battle to open more of the map.</p>${later}</section>`;
    const ks = RANDOM.on() ? [] : livesHere(a), more = free.slice(1), tip = tipHtml(a);
    return `<section class="nx main"><span class="nx-k">Next catch</span><h2>${esc(a.n)}${a.slot === 2 ? ' (second encounter)' : ''}</h2>
      ${ks.length ? `<p class="note">Living here right now:</p>${sprites(ks)}` : ''}${tip || wishTip(a)}
      <div class="toolbar"><button class="btn primary" data-guide="pick" data-v="${esc(a.k)}">Write up this encounter</button><button class="btn" data-guide="area" data-v="${esc(a.k)}">See it on Encounters</button></div>
      ${more.length ? `<p class="note" style="margin-top:12px">${more.length} more open area${more.length === 1 ? '' : 's'}:</p><div class="nx-chips">${more.slice(0, 8).map((x) => `<button data-guide="area" data-v="${esc(x.k)}">${esc(x.n)}${x.slot === 2 ? ' (2nd)' : ''}</button>`).join('')}${more.length > 8 ? `<button data-guide="tab" data-v="encounters">+${more.length - 8} more</button>` : ''}</div>` : ''}${later}</section>`;
  }
  function battleCard(b) {
    const cap = levelCap(), big = cap && cap.battle.id !== b.id ? cap.battle : null, ms = battleMons(b);
    return `<section class="nx"><span class="nx-k">Next battle</span><h2>${esc(b.who)}</h2><p>${esc(b.at)} · strongest is Lv ${battleTop(b)}</p>
      ${sprites([...new Set(ms.map((m) => m.k))])}${!rivalKey() && ms.some((m) => m.vs) ? `<p class="note">${G.rivalPath ? G.rivalPath.head(null) : 'The team depends on your first partner. You can choose it on the Challenges tab.'}</p>` : ''}
      ${big ? `<p class="note">Next big one: <b>${esc(big.who)}</b>, ${esc(big.at)}.</p>` : ''}
      <div class="toolbar"><button class="btn primary" data-guide="battle" data-v="${b.id}">Plan this battle</button><button class="btn" data-guide="won" data-v="${b.id}">I won!</button></div></section>`;
  }
  function partyCard() {
    const party = livingMons().filter((e) => e.state === 'team'), cap = levelCap(); if (!party.length) return '';
    return `<section class="nx"><span class="nx-k">Your party</span><h2>${cap ? `Train up to Lv ${cap.level}` : 'No level cap now'}</h2>
      ${cap ? `<p class="note">${esc(cap.who)} sets the level cap.</p>` : ''}
      ${REMATCH.has() ? '<p><button class="link-btn" data-guide="rematches">🔁 See trainers you can battle again</button></p>' : ''}
      <ul class="nx-list">${party.map((e) => {
        const lv = +e.level || 0, evo = (EVO_LV[e.species] || []).filter(([k]) => mon(k)).sort((x, y) => x[1] - y[1])[0];
        const say = !lv ? 'Add its level on the Team tab' : !cap ? `Lv ${lv}` : lv > cap.level ? `Lv ${lv}, over the cap by ${lv - cap.level}` : lv === cap.level ? `Lv ${lv}, ready!` : `Lv ${lv}, ${cap.level - lv} to go`;
        return `<li>${sprite(e.species, '', '', e.shiny)}<div><b>${esc(displayName(e))}</b> ${lv && cap && lv > cap.level ? '<span class="tag bad">over cap</span>' : ''}<span class="note">${say}${lv && evo ? ` · ${evo[1] <= lv ? `can become ${esc(mon(evo[0]).name)} at its next level` : `becomes ${esc(mon(evo[0]).name)} at Lv ${evo[1]}`}` : ''}</span></div><button class="btn small" data-guide="mon" data-v="${esc(e.k)}">Page</button></li>`;
      }).join('')}</ul></section>`;
  }
  function bagCard() {
    const list = KEY_ITEMS.filter((it) => it.when !== 'dlc' && stageReached(it.when) && !hasItem(it.id)).sort((x, y) => order(y.when) - order(x.when)); if (!list.length) return '';
    return `<section class="nx"><span class="nx-k">Pick up</span><h2>Things you can get now</h2><ul class="nx-list">${list.slice(0, 4).map((it) =>
      `<li><span class="nx-ic">${it.icon}</span><div><b>${esc(it.name)}</b><span class="note">${esc(it.where)}</span></div><button class="btn small" data-guide="item" data-v="${it.id}">How</button><button class="btn small" data-guide="got" data-v="${it.id}">Got it</button></li>`).join('')}</ul>
      ${list.length > 4 ? `<p><button class="link-btn" data-guide="tab" data-v="bag">See all ${list.length} in your Bag</button></p>` : ''}</section>`;
  }
  function wishCard() {
    const list = wishes();
    return `<section class="nx"><span class="nx-k">Wishlist</span><h2>Pokémon you’re hoping for</h2>${list.length ? `<ul class="nx-list">${list.map((k) => {
      const own = familyOwned(k), say = own ? `${esc(displayName(own))} is with you ♡` : soonText(k);
      return `<li>${sprite(k, '', '')}<div><b>${esc(mon(k).name)}</b><span class="note">${say}</span></div><button class="btn small" data-guide="dex" data-v="${esc(k)}">Where</button></li>`; }).join('')}</ul>`
      : '<p>Always wanted a certain Pokémon on your team? Search for it, tap ♡, and I’ll tell you when you can catch it.</p>'}
      <div class="toolbar"><button class="btn small" data-guide="search">🔍 Find a Pokémon</button></div></section>`;
  }
  function afterCard() {
    const cur = STAGES.indexOf(currentStage()), nx = STAGES[cur + 1]; if (!nx || nx.id === 'dlc') return '';
    const as = allAreas().filter((a) => a.o === nx.id && a.slot !== 2 && !a.custom).sort((a, b) => a.c - b.c), items = KEY_ITEMS.filter((it) => it.when === nx.id);
    return `<section class="nx soft"><span class="nx-k">Coming up</span><h2>${esc(nx.t)}</h2><p>${esc(nx.s)}</p>
      ${as.length ? `<p><b>New areas:</b> ${as.slice(0, 8).map((a) => esc(a.n)).join(', ')}${as.length > 8 ? ` and ${as.length - 8} more` : ''}</p>` : ''}${items.length ? `<p><b>New items:</b> ${items.map((it) => `${it.icon} ${esc(it.name)}`).join(', ')}</p>` : ''}</section>`;
  }
  function renderNext(page) {
    const st = currentStage(), { next, missed } = battlePlace(), run = runStatus(D());
    page.innerHTML = headHtml('Next on your journey', `📍 ${esc(st.t)}`)
      + '<button class="find-bar" data-guide="search">🔍 Search for a Pokémon, place, trainer or item…</button>'
      + (run === 'lost' ? '<p class="nx-where">This run has ended. Your friends are on the <button class="link-btn" data-guide="tab" data-v="memorial">Memorial</button>, and their story is on the <button class="link-btn" data-guide="tab" data-v="journey">Journey tab</button>.</p>' : `<p class="nx-where">${st.id === '' && !(encOf('starter') || {}).species ? '' : esc(st.s)}</p>`)
      + `<div class="nx-grid">${catchCard()}
        ${missed.length ? `<section class="nx soft"><span class="nx-k">Did you win these too?</span><p class="note">They come before battles you’ve already ticked.</p><ul class="nx-list">${missed.map((b) => `<li><div><b>${esc(b.who)}</b><span class="note">${esc(b.at)}</span></div><button class="btn small" data-guide="won" data-v="${b.id}">I won!</button></li>`).join('')}</ul></section>` : ''}
        ${next ? battleCard(next) : `<section class="nx"><span class="nx-k">Battles</span><h2>You’ve beaten everyone!</h2><p>Your story is ready on the <button class="link-btn" data-guide="tab" data-v="journey">Journey tab</button>.</p></section>`}
        ${partyCard()}${bagCard()}${wishCard()}${afterCard()}</div>`;
    wireGoals(page);
  }
  function wireGoals(page) { page.querySelectorAll('[data-goal-roll]').forEach((b) => b.addEventListener('click', () => { const a = allAreas().find((x) => x.k === b.dataset.goalRoll); if (a) { areaGoal(a, true); renderPage(); } })); }
  function win(id) {
    const d = D(), b = BATTLES.find((x) => x.id === id); d.defeated[id] = Date.now(); save(); renderPage();
    if (b.badge || b.kind === 'champion') { confetti(); toast(b.kind === 'champion' ? `You’re the Champion of ${G.region}!` : `You earned the ${b.badge}!${rule('revive') ? ' +1 revive token' : ''}`); }
  }

  /* ==========================================================================
   * SEARCH
   * ========================================================================*/
  const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f’'.:]/g, '').replace(/♀/g, ' f').replace(/♂/g, ' m').replace(/[-·,()]/g, ' ').replace(/\s+/g, ' ').toLowerCase().trim();
  /* 3 = starts with it, 2 = a word does, 1 = found inside, 0 = no. */
  const score = (text, q) => { const t = norm(text); return t.startsWith(q) ? 3 : t.includes(' ' + q) ? 2 : q.length > 2 && t.includes(q) ? 1 : 0; };
  function best(list, q, texts) {
    return list.map((x, i) => [x, Math.max(...texts(x).map((t, j) => { const s = score(t, q); return s && s * 10 - j; })), i]).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1] || a[2] - b[2]).map((x) => x[0]);
  }
  function typos(a, b) { // edit distance, for "did you mean"
    let row = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) { const nx = [i]; for (let j = 1; j <= b.length; j++) nx[j] = Math.min(row[j] + 1, nx[j - 1] + 1, row[j - 1] + (a[i - 1] !== b[j - 1])); row = nx; }
    return row[b.length];
  }
  const rowHtml = (act, v, pic, name, sub) => `<button class="find-row" data-guide="${act}" data-v="${esc(v)}">${pic}<div><b>${name}</b><small>${sub}</small></div></button>`;
  function monRow(k) {
    const own = familyOwned(k);
    const sub = own ? `${esc(displayName(own))} is already with you` : soonText(k);
    return rowHtml('dex', k, sprite(k, '', ''), `${esc(mon(k).name)}${wishes().includes(k) ? ' ♡' : ''}`, sub);
  }
  function group(title, rows, max = 6) {
    if (!rows.length) return '';
    return `<h3 class="find-h">${title}</h3>${rows.slice(0, max).join('')}${rows.length > max ? `<details class="more-spots"><summary>Show ${rows.length - max} more</summary>${rows.slice(max).join('')}</details>` : ''}`;
  }
  function resultsHtml(raw) {
    const q = norm(raw), ic = (x) => `<span class="nx-ic">${x}</span>`;
    if (!q) {
      const w = wishes(); return w.length ? group('Your wishlist', w.map(monRow), 20) : `<p class="note" style="margin-top:14px">Try a Pokémon to see where and when you can first catch it. You can also look up places, trainers, items, your own Pokémon’s nicknames, or a type such as “fire”.</p>`;
    }
    const dex = Object.keys(DEX), mine = best(caughtList().filter((e) => mon(e.species)), q, (e) => [e.nick, mon(e.species).name]);
    let mons = /^\d+$/.test(q) ? dex.filter((k) => DEX[k][5] === +q) : best(dex, q, (k) => [DEX[k][0]]);
    const type = TYPE_LIST.find((t) => t === q.replace(/ types?$/, ''));
    const byWhen = (x, y) => rank(x[1], y[1]);
    const ofType = type ? dex.filter((k) => DEX[k][2].split('/').includes(type)).map((k) => [k, soonest(k)]).filter((x) => x[1]).sort(byWhen).map((x) => x[0]) : [];
    const areas = best(allAreas().filter((a) => a.slot !== 2), q, (a) => [a.n]);
    const fights = best(visibleBattles(), q, (b) => [b.who, b.at, b.badge]);
    const items = best(KEY_ITEMS.filter((it) => it.when !== 'dlc' || D().opts.dlc), q, (it) => [it.name, it.where]);
    let html = group('Your Pokémon', mine.map((e) => rowHtml('mon', e.k, sprite(e.species, '', '', e.shiny), esc(displayName(e)), `${esc(mon(e.species).name)} · ${e.state === 'dead' ? 'on the memorial' : e.state === 'team' ? 'in your party' : 'in the box'} · met at ${esc(areaName(e.k))}`)))
      + group(type ? `${titleCase(type)} types, soonest first` : 'Pokémon', (type ? ofType : mons).map(monRow), type ? 10 : 6)
      + group('Places', areas.map((a) => { const e = encOf(a.k) || {}, open = stageReached(a.o || ''); return rowHtml('area', a.k, ic('📍'), esc(a.n), e.status ? (e.status === 'caught' && e.species ? `You met ${esc(displayName(e))} here` : 'Encounter used') : a.custom ? 'Bonus page' : open ? 'Encounter still free' : esc(whenText(a.o))); }))
      + group('Trainers', fights.map((b) => rowHtml('battle', b.id, sprite(battleMons(b).reduce((x, y) => (y.l > x.l ? y : x)).k, '', ''), esc(b.who), `${esc(b.at)} · Lv ${battleTop(b)}${D().defeated[b.id] ? ' · beaten ✓' : ''}`)))
      + group('Trainers who battle again', REMATCH.has() ? best(REMATCH.all(), q, (t) => [t.who, t.at]).map((t) => rowHtml('rematch', t.id, sprite(REMATCH.teamOf(t).mons[0].k, '', ''), esc(t.who), `${esc(t.at)} · Lv ${REMATCH.top(REMATCH.teamOf(t))}${REMATCH.open(t) ? '' : ' · later'}${REMATCH.beaten(t) ? ' · ticked ✓' : ''}`)) : [])
      + group('Key items', items.map((it) => rowHtml('item', it.id, ic(it.icon), esc(it.name), `${esc(it.where)}${hasItem(it.id) ? ' · in your Bag ✓' : ` · ${esc(whenText(it.when))}`}`)));
    if (!html) {
      const near = q.length > 3 ? dex.map((k) => [k, typos(q, norm(DEX[k][0]))]).filter((x) => x[1] <= (q.length > 6 ? 3 : 2)).sort((a, b) => a[1] - b[1]).slice(0, 5) : [];
      html = near.length ? group('Did you mean?', near.map((x) => monRow(x[0]))) : `<p class="note" style="margin-top:14px">Nothing called “${esc(raw.trim())}” in ${esc(G.game)}.${D().opts.dlc ? '' : ` ${esc(G.dlc.tag)} places are switched off.`}</p>`;
    }
    return html;
  }
  function dexHtml(k) {
    const m = mon(k), chain = chainOf(k), s = soonest(k), own = familyOwned(k), on = wishes().includes(k);
    const same = Object.keys(DEX).filter((x) => DEX[x][3] === m.family && !chain.includes(x) && spotsOf(x).length);
    const foes = visibleBattles().filter((b) => battleMons(b).some((x) => x.k === k));
    const hiddenDlc = inDlc(k);
    const places = chain.map((sp) => { const l = spotsOf(sp).map((x) => ({ ...x, sp, step: 0 })).sort(rank), rows = l.map((x) => spotHtml(x, sp));
      return rows.length ? `<h3 class="find-h">Where to catch ${esc(mon(sp).name)}</h3>${rows.slice(0, 4).join('')}${rows.length > 4 ? `<details class="more-spots"><summary>${rows.length - 4} more place${rows.length === 5 ? '' : 's'}</summary>${rows.slice(4).join('')}</details>` : ''}` : ''; }).join('');
    const steps = evoSteps(k);
    return `<p><button class="link-btn" data-guide="back">← Back to search</button></p>
      <div class="find-mon">${sprite(k, '', m.name)}<div><h2>${esc(m.name)}</h2>${m.types.map(tyPill).join(' ')}</div><button class="btn ${on ? 'primary' : ''}" data-guide="wish" data-v="${esc(k)}" aria-pressed="${on}">${on ? '♥ On your wishlist' : '♡ I want this one'}</button></div>
      ${own ? `<p>You already have <b>${esc(displayName(own))}</b> the ${esc(mon(own.species).name)} from this family.</p>` : ''}
      ${s && !isFree(s) ? (own ? '' : `<div class="find-best none"><b>You’ve used every place it lives.</b> ${soonText(k)}.</div>`)
        : s ? `<div class="find-best"><b>${isOpen(s) ? 'You can catch it now' : 'First chance'}:</b> ${soonText(k).replace(', open now', '')}.${s.sp !== k ? ` Then evolve it into ${esc(m.name)}.` : ''}</div>`
        : `<div class="find-best none"><b>I can’t find ${esc(m.name)} in ${esc(G.game)}.</b> ${same.length ? `You can catch ${same.map((x) => esc(mon(x).name)).join(' or ')} from the same family.` : `It isn’t in any area, gift or trade this diary knows about.${G.missTip ? ' ' + esc(G.missTip) : ''}`}</div>`}
      ${hiddenDlc ? `<p class="note">More places are in “${esc(G.dlc.tag)}”, which is switched off. <button class="link-btn" data-guide="dlc" data-v="${esc(k)}">Switch it on</button></p>` : ''}
      ${places}${steps.length ? `<h3 class="find-h">How to get to ${esc(m.name)}</h3><ul class="evo-path">${steps.join('')}</ul>` : ''}
      ${foes.length ? `<h3 class="find-h">Who uses it against you</h3>${foes.map((b) => rowHtml('battle', b.id, sprite(k, '', ''), esc(b.who), `${esc(b.at)} · Lv ${Math.max(...battleMons(b).filter((x) => x.k === k).map((x) => x.l))}`)).join('')}` : ''}`;
  }
  let lastQ = '';
  function search(k) {
    modal(`<h2>Search everything</h2><input class="line" id="find-q" type="search" placeholder="Pokémon, place, trainer or item…" autocomplete="off" aria-label="Search the diary"><div id="find-out"></div>`, (box) => {
      const q = $('#find-q', box), out = $('#find-out', box);
      const list = () => { lastQ = q.value; out.innerHTML = resultsHtml(q.value); };
      box.showDex = (x) => { out.innerHTML = dexHtml(x); box.dexOpen = x; box.parentElement.scrollTo(0, 0); box.scrollTo(0, 0); };
      box.showList = () => { list(); q.focus(); };
      q.value = k ? '' : lastQ; if (k) box.showDex(k); else { list(); setTimeout(() => { q.focus(); q.select(); }, 30); }
      q.addEventListener('input', list);
    }, () => { if ($('#page') && tab === 'next') renderPage(); });
  }

  /* ==========================================================================
   * BACKUP AND MOVE
   * One JSON file: { app, version: 3, saved, diaries: [{ diary, files: { "<key after the diary id>": data URL } }] }. files holds
   * photos and the slideshow song. Version 2 files ({ diary }, no photos) still load.
   * ========================================================================*/
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const facts = (d) => `${gameOf(d).game.replace('Pokémon ', '')} · ${plural(gameOf(d).data.BATTLES.filter((b) => b.badge && (d.defeated || {})[b.id]).length, gameOf(d).badgeWord || 'badge')} · ${plural(Object.values(d.enc || {}).filter((e) => e && e.status === 'caught' && e.species).length, 'Pokémon').replace('Pokémons', 'Pokémon')}`;
  const readUrl = (blob) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(r.error); r.readAsDataURL(blob); });
  function toBlob(url) {
    const m = /^data:((?:image|audio|video)\/[\w.+-]+|application\/ogg|application\/octet-stream|)(?:;[^,]*)?;base64,/.exec(url); if (!m) throw new Error('bad file');
    const bin = atob(url.slice(m[0].length)), a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
    return new Blob([a], { type: m[1] });
  }
  async function makeBackup(diaries) {
    const keys = (await photoDb.keys()).map(String), parts = [`{"app":"nuzlocke-diary","version":3,"saved":${Date.now()},"diaries":[`]; let files = 0;
    for (const [i, d] of diaries.entries()) {
      parts.push(`${i ? ',' : ''}{"diary":${JSON.stringify(d)},"files":{`); let first = true;
      for (const key of keys.filter((k) => k.startsWith(d.id + ':'))) {
        const b = await photoDb.get(key); if (!b) continue;
        parts.push(`${first ? '' : ','}${JSON.stringify(key.slice(d.id.length + 1))}:`, new Blob([JSON.stringify(await readUrl(b))])); first = false; files++;
      }
      parts.push('}}');
    }
    parts.push(']}');
    return { blob: new Blob(parts, { type: 'application/json' }), files };
  }
  const sizeText = (n) => (n > 1e6 ? `${(n / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1e3))} KB`);
  async function download(diaries, say) {
    say('Packing your diary…');
    try {
      const { blob, files } = await makeBackup(diaries), day = new Date(), name = diaries.length > 1 ? 'all-nuzlocke-diaries' : diaries[0].title.replace(/[^\w-]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'nuzlocke-diary';
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
      a.download = `${name}-${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}.json`;
      a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
      diaries.forEach((d) => { d.backup = Date.now(); }); save(true);
      say(`Saved ${a.download} to your downloads (${sizeText(blob.size)}, ${files ? `with ${plural(files, 'picture or music file')}` : 'no photos yet'}).`);
    } catch (e) { say('I couldn’t read this diary’s photos, so no backup was made. Try reloading the page.'); }
  }
  async function readBackup(file) {
    const data = JSON.parse(await file.text()); if (!data || data.app !== 'nuzlocke-diary') throw new Error('bad');
    const list = data.diaries || [{ diary: data.diary, files: {} }];
    if (!Array.isArray(list) || !list.length || list.some((x) => !x || !isObj(x.diary) || !isObj(x.diary.enc) || !isObj(x.diary.cover) || !GAME_INDEX.some((g) => g.id === (x.diary.game || 'sword')))) throw new Error('bad');
    for (const x of list) await loadGame(x.diary.game || 'sword');
    return { saved: data.saved, list };
  }
  /* Always written in under a new id, and the old copy only goes once everything has arrived, so a full disk can't lose anything. */
  async function loadDiary({ diary, files }, replaceId) {
    const id = uid(), base = newDiary(0, diary.game || 'sword'), put = [];
    const nd = { ...base, ...diary, id, lin: diary.lin || diary.id || id, game: diary.game || 'sword' };
    if (!/^#[0-9a-f]{3,8}$/i.test(nd.cover.color)) nd.cover = { ...nd.cover, color: base.cover.color };
    nd.title = String(nd.title || base.title); nd.extra = Array.isArray(nd.extra) ? nd.extra : [];
    ['opts', 'rules', 'defeated'].forEach((f) => { if (!isObj(nd[f])) nd[f] = base[f]; });
    try {
      for (const [k, url] of Object.entries(files || {})) { await photoDb.put(`${id}:${k}`, toBlob(url)); put.push(`${id}:${k}`); }
      const all = { ...store.diaries, [id]: nd }; if (replaceId) delete all[replaceId];
      localStorage.setItem(STORE_KEY, JSON.stringify({ ...store, active: id, diaries: all }));
      store.diaries = all; store.active = id;
    } catch (e) { await Promise.all(put.map((k) => photoDb.del(k).catch(() => {}))); throw e; }
    if (replaceId) { try { const old = (await photoDb.keys()).filter((k) => String(k).startsWith(replaceId + ':')); await Promise.all(old.map((k) => photoDb.del(k))); } catch (e) { /* only leaves unused photos behind */ } }
  }
  const lineage = (d) => d.lin || d.id;
  function chooseLoad({ saved, list }) {
    const twins = list.map(({ diary }) => Object.values(store.diaries).filter((x) => lineage(x) === lineage(diary)).sort((a, b) => (b.id === store.active) - (a.id === store.active))[0]);
    modal(`<h2>Load this backup?</h2>${saved ? `<p class="note">Made on ${esc(fmtDate(saved))}.</p>` : ''}
      <div class="bk-list">${list.map(({ diary, files }, i) => { const t = twins[i], n = Object.keys(files || {}).length; return `<div class="bk-row"><div><b>${esc(diary.title)}</b><div class="note">${esc(facts(diary))}${n ? ` · ${plural(n, 'photo')}` : ''}</div>${t ? `<div class="note">Already here: ${esc(t.title)}, ${esc(facts(t))}</div>` : ''}</div>
        <select class="line" data-i="${i}" aria-label="What to do with ${esc(diary.title)}"><option value="add">${t ? 'Keep both copies' : 'Add to my bookshelf'}</option>${t ? '<option value="replace">Replace the copy here</option>' : ''}<option value="skip">Leave it out</option></select></div>`; }).join('')}</div>
      <p class="tag bad" id="bk-warn" hidden style="display:inline-block;text-transform:none;font-size:.85rem">Replacing deletes the copy on this device. That can’t be undone.</p>
      <div class="toolbar"><button class="btn primary" id="bk-go">Load</button><span class="note" id="bk-say" role="status"></span></div>`, (box, close) => {
      const picks = [...box.querySelectorAll('select')], btn = $('#bk-go', box);
      const tell = () => { $('#bk-warn', box).hidden = !picks.some((s) => s.value === 'replace'); btn.disabled = picks.every((s) => s.value === 'skip'); };
      picks.forEach((s) => s.addEventListener('change', tell));
      btn.addEventListener('click', async () => {
        btn.disabled = true; $('#bk-say', box).textContent = 'Unpacking…'; save(true); let n = 0;
        try {
          for (const [i, s] of picks.entries()) if (s.value !== 'skip') { await loadDiary(list[i], s.value === 'replace' ? twins[i].id : null); n++; }
          close(); document.querySelectorAll('.modal-back').forEach((m) => m.remove());
          if (location.hash) clearHash(); closed(); renderCoverScreen(); window.scrollTo(0, 0); toast(`${plural(n, 'diary').replace('diarys', 'diaries')} loaded ✿`);
        } catch (e) { $('#bk-say', box).textContent = `${n ? `${n} loaded, but the next one` : 'It'} couldn’t be saved. This device may be out of space. Your other diaries are safe.`; btn.disabled = false; }
      });
    });
  }
  function backup() {
    const d = D(), all = Object.values(store.diaries);
    modal(`<h2>Back up or move</h2>
      <p>A backup is one file with everything in it: your Pokémon, notes, settings, photos and slideshow song.</p>
      ${d ? `<div class="bk-row"><div><b>${esc(d.title)}</b><div class="note">${esc(facts(d))}<br><span id="bk-when">${d.backup ? `Last backed up ${esc(fmtDate(d.backup))}` : 'Not backed up yet'}</span></div></div><div class="toolbar"><button class="btn primary" id="bk-one">Save this diary</button>${all.length > 1 ? `<button class="btn" id="bk-all">Save all ${all.length}</button>` : ''}</div></div>` : ''}
      <p class="note" id="bk-out" role="status"></p>
      <h3 class="find-h">Moving to another device?</h3>
      <ol style="margin:4px 0 10px;padding-left:22px"><li>Save the file here.</li><li>Send it to the other device, for example with Google Drive or email.</li><li>Open this diary page there, tap “Back up or move”, then “Load a backup”.</li></ol>
      <label class="btn">📂 Load a backup<input type="file" id="bk-file" accept=".json,application/json" hidden></label>`, (box) => {
      const say = (t) => { $('#bk-out', box).textContent = t; };
      const run = (list) => async (ev) => { const bs = box.querySelectorAll('#bk-one, #bk-all'); bs.forEach((b) => { b.disabled = true; }); await download(list, say); if (d.backup) $('#bk-when', box).textContent = `Last backed up ${fmtDate(d.backup)}`; bs.forEach((b) => { b.disabled = false; }); };
      $('#bk-one', box)?.addEventListener('click', run([d])); $('#bk-all', box)?.addEventListener('click', run(all));
      $('#bk-file', box).addEventListener('change', async (ev) => {
        const f = ev.target.files[0]; ev.target.value = ''; if (!f) return; say('Reading the file…');
        try { const b = await readBackup(f); say(''); chooseLoad(b); } catch (e) { say('That file isn’t a diary backup, or it’s damaged.'); }
      });
    });
  }

  /* ---------- Clicks ---------- */
  const closeModals = () => document.querySelectorAll('.modal-back .x').forEach((x) => x.click());
  const ACTS = {
    undo, search: () => search(), backup,
    tab: (v) => { go(v); window.scrollTo(0, 0); },
    area: (v) => { closeModals(); goArea(v); },
    battle: (v) => { closeModals(); goBattle(v); },
    rematches: () => { closeModals(); REMATCH.show(); },
    rematch: (v) => { closeModals(); REMATCH.openTrainer(v); },
    pick: (v) => openPicker(allAreas().find((a) => a.k === v)),
    mon: (v) => { closeModals(); openMonPage(v); },
    item: (v) => openItem(v),
    got: (v) => { const d = D(); d.bag = d.bag || {}; d.bag[v] = Date.now(); save(); renderPage(); },
    won: win,
    dex: (v, el) => { const box = el.closest('.modal'); if (box && box.showDex) box.showDex(v); else search(v); },
    back: (v, el) => el.closest('.modal').showList(),
    wish: (v, el) => { toggleWish(v); el.closest('.modal').showDex(v); },
    dlc: (v, el) => { D().opts.dlc = true; save(); renderPage(); el.closest('.modal').showDex(v); }
  };
  document.addEventListener('click', (ev) => { const el = ev.target.closest('[data-guide]'); if (el && !el.disabled) ACTS[el.dataset.guide](el.dataset.v, el); });
  document.addEventListener('keydown', (ev) => {
    if (!(ev.ctrlKey || ev.metaKey) || ev.key.toLowerCase() !== 'z' || ev.altKey || !$('#page') || ev.target.closest('input:not([type="checkbox"]), textarea, select')) return;
    ev.preventDefault(); if (ev.shiftKey) redo(); else undo();
  });

  return { changed, opened, closed, renderNext, wishTip, obtainable, coverTools: () => '<div class="cover-tools"><button data-guide="backup">📦 Back up or move</button></div>' };
})();
