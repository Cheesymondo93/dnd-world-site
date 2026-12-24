/* ============================================================================
 * KEEPSAKES for nuzlocke-diary.html: nickname helper, sticker book, party camp,
 * friendship pages and the memory garden.
 * ----------------------------------------------------------------------------
 * Loaded before the page's own script; it only uses that script's helpers (D, encOf, caughtList, modal…) once it is running.
 * The page calls: KEEP.render (Keepsakes tab), KEEP.after (end of renderPage), KEEP.nickButton, KEEP.coverHtml / coverArt (stickers on
 * the cover), KEEP.gardenHtml / wireGarden / graveFlower (Memorial tab), KEEP.whereField (goodbye window).
 * Saved in the diary itself:
 *   diary.keep = { got: {stickerId: time}, st: {board: [{i, x, y, s, r}]}, pages, hand, view, time, all }
 *     boards: 'cover', 'p1'… (sticker book pages), 'f:<encounter key>' (friendship pages). x, y, s are % of the board.
 *   on an encounter: bff (chosen best friend), bye (goodbye note), close (close calls survived), diedIn ('a:<area>' or 'b:<battle>')
 * ==========================================================================*/
window.KEEP = (() => {
  const A = window.KEEP_ART, MARKS_OF = window.KEEP_MARKS, NAMES = window.KEEP_NAMES;
  const K = () => { const d = D(); return d.keep || {}; };                         // read only: never changes the diary
  const KW = () => { const d = D(); d.keep = d.keep || {}; return d.keep; };       // about to write
  const hash = (s) => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  const pick = (list, seed) => list[hash(seed) % list.length];
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const img = (svg, cls = '', alt = '') => `<img class="${cls}" src="${A.uri(svg)}" alt="${esc(alt)}" draggable="false">`;
  const living = () => caughtList().filter((e) => e.state !== 'dead' && mon(e.species));
  const fallen = () => caughtList().filter((e) => e.state === 'dead' && mon(e.species));
  const lv = (e) => parseInt(e.level, 10) || parseInt(e.metLevel, 10) || 0;

  /* ======================== NICKNAME HELPER ======================== */
  const nick = { theme: 'any', lang: 'any', sex: true, nature: true };
  const nickButton = (k, cls = '') => `<button type="button" class="nick-help ${cls}" data-nick-for="${esc(k)}" title="Suggest a nickname" aria-label="Suggest a nickname">✨</button>`;
  function usedNames() { const s = new Set(); Object.values(store.diaries).forEach((d) => Object.values(d.enc || {}).forEach((e) => { if (e.nick) s.add(e.nick.trim().toLowerCase()); })); return s; }
  function namePool() {
    const out = [];
    if (nick.theme !== 'words') Object.entries(NAMES.LISTS).forEach(([id, t]) => { if (nick.theme === 'any' || nick.theme === id) t.list.forEach((x) => out.push({ ...x, from: t.n })); });
    if (nick.theme === 'words' || nick.theme === 'any') NAMES.LANGS.forEach(([code, lang], i) => {
      if (nick.theme === 'words' && nick.lang !== 'any' && nick.lang !== code) return;
      Object.entries(NAMES.WORDS).forEach(([tag, row]) => { const [w, own] = (row[i + 1] || '').split(':'); if (w) out.push({ n: w, sex: '', tags: [tag], about: `“${own || row[0]}” in ${lang}`, word: true }); });
    });
    return out;
  }
  function suggest(e, count, skip) {
    const m = mon(e.species), mood = nick.nature && e.nature ? NAMES.MOOD_OF[e.nature] : '', used = usedNames(), seen = new Set(), res = [];
    const scored = namePool().filter((x) => !used.has(x.n.toLowerCase()) && !skip.has(x.n) && !(nick.sex && e.gender && x.sex && x.sex !== e.gender)).map((x) => {
      const type = m.types.find((t) => x.tags.includes(t)), md = mood && x.tags.includes(mood);
      // whole-language lists only make sense when the word fits; themed lists can surprise you
      return { ...x, type, md, score: Math.random() * 2.2 + (type ? 2 : 0) + (md ? 2 : 0) + (nick.sex && e.gender && x.sex === e.gender ? .7 : 0) - (x.word ? (type || md ? (nick.theme === 'any' ? .5 : 0) : 9) : 0) };
    }).sort((a, b) => b.score - a.score);
    for (const x of scored) { const id = x.n.toLowerCase(); if (seen.has(id)) continue; seen.add(id); res.push(x); if (res.length >= count) break; }
    return res;
  }
  function openNames(k, after) {
    const e0 = encOf(k); if (!e0 || !e0.species) return;
    const skip = new Set();
    modal(`<div class="nh"></div>`, (box, close) => {
      const el = box.querySelector('.nh');
      const draw = () => {
        const e = encOf(k), m = mon(e.species); let list = suggest(e, 8, skip);
        if (list.length < 8) { skip.clear(); list = suggest(e, 8, skip); }
        list.forEach((x) => skip.add(x.n));
        const th = [['any', '🎲', 'Anything'], ...Object.entries(NAMES.LISTS).map(([id, t]) => [id, t.ic, t.n]), ['words', '🌍', 'Other languages']];
        el.innerHTML = `<div class="nh-top">${sprite(e.species, '', m.name, e.shiny)}<div><h2>Name this ${esc(m.name)}</h2><p class="note">Tap a name you like. Ones you’ve used in any diary are left out.</p></div></div>
          <div class="nh-themes" role="group" aria-label="Theme">${th.map(([id, ic, n]) => `<button class="kp-chip" data-th="${id}" aria-pressed="${nick.theme === id}">${ic} ${esc(n)}</button>`).join('')}</div>
          ${nick.theme === 'words' ? `<div class="nh-themes langs" role="group" aria-label="Language"><button class="kp-chip sm" data-lang="any" aria-pressed="${nick.lang === 'any'}">All ten</button>${NAMES.LANGS.map(([c, n]) => `<button class="kp-chip sm" data-lang="${c}" aria-pressed="${nick.lang === c}">${n}</button>`).join('')}</div>` : ''}
          <div class="nh-suit">
            <span><label class="toggle"><input type="checkbox" data-use="sex" ${nick.sex ? 'checked' : ''}> Suit their sex</label> <select class="line" data-set="gender" aria-label="Sex"><option value="">Not set</option><option value="m" ${e.gender === 'm' ? 'selected' : ''}>♂ Male</option><option value="f" ${e.gender === 'f' ? 'selected' : ''}>♀ Female</option></select></span>
            <span><label class="toggle"><input type="checkbox" data-use="nature" ${nick.nature ? 'checked' : ''}> Suit their nature</label> <select class="line" data-set="nature" aria-label="Nature"><option value="">Not set</option>${NATURES.map((n) => `<option ${e.nature === n ? 'selected' : ''}>${n}</option>`).join('')}</select></span>
          </div>
          <div class="nh-list">${list.map((x) => `<button class="nh-name" data-name="${esc(x.n)}"><b>${esc(x.n)}</b><span>${esc(x.about)}</span>${x.md || x.type ? `<i>${[x.type ? titleCase(x.type) + ' type' : '', x.md ? e.nature + ' nature' : ''].filter(Boolean).join(' · ')}</i>` : ''}</button>`).join('')}</div>
          <div class="toolbar"><button class="btn primary" data-more>🎲 More names</button><label class="nh-own">Or your own: <input class="line" maxlength="24" value="${esc(e.nick || '')}" data-own></label></div>`;
        el.querySelectorAll('[data-th]').forEach((b) => b.addEventListener('click', () => { nick.theme = b.dataset.th; skip.clear(); draw(); }));
        el.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => { nick.lang = b.dataset.lang; skip.clear(); draw(); }));
        el.querySelectorAll('[data-use]').forEach((b) => b.addEventListener('change', () => { nick[b.dataset.use] = b.checked; skip.clear(); draw(); }));
        el.querySelectorAll('[data-set]').forEach((b) => b.addEventListener('change', () => { setEnc(k, { [b.dataset.set]: b.value }); skip.clear(); draw(); }));
        el.querySelector('[data-more]').addEventListener('click', draw);
        el.querySelector('[data-own]').addEventListener('change', (ev) => setEnc(k, { nick: ev.target.value.trim() }));
        el.querySelectorAll('[data-name]').forEach((b) => b.addEventListener('click', () => { setEnc(k, { nick: b.dataset.name }); close(); after(); toast(`Hello, ${b.dataset.name}!`); }));
      };
      draw();
    }, after);
  }
  document.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-nick-for]'); if (!b) return;
    const k = b.dataset.nickFor, inModal = b.closest('.modal');
    openNames(k, () => { // refresh whatever is showing the name, without closing the Pokémon's page
      const e = encOf(k); if (!inModal) { renderPage(); return; }
      inModal.querySelector('#mp-nick').value = e.nick || ''; inModal.querySelector('#mp-gender').value = e.gender || ''; inModal.querySelector('#mp-nature').value = e.nature || ''; inModal.querySelector('h2').textContent = displayName(e);
    });
  });

  /* ======================== STICKERS ======================== */
  const everyone = () => caughtList().filter((e) => mon(e.species));
  const wonGym = (type) => BATTLES.some((b) => b.badge && b.type === type && D().defeated[b.id]);
  const gym = (type, n) => ({ n, how: () => { const b = BATTLES.find((x) => x.badge && x.type === type); return `Beat ${b ? b.who.replace(/^Gym Leaders? /, '') : 'the gym'} for the ${b ? b.badge : 'badge'}`; }, on: () => wonGym(type), show: () => BATTLES.some((x) => x.badge && x.type === type), ord: () => BATTLES.findIndex((x) => x.badge && x.type === type) });
  const STICK = {
    friend: { n: 'First friend', how: 'Catch your first Pokémon', on: () => everyone().length > 0 },
    name: { n: 'What’s your name?', how: 'Give six Pokémon a nickname', on: () => everyone().filter((e) => e.nick).length >= 6 },
    camp: { n: 'Camp crew', how: 'Fill all six party spots', on: () => everyone().filter((e) => e.state === 'team').length >= 6 },
    evolve: { n: 'Look at you!', how: 'See someone evolve', on: () => everyone().some((e) => (e.history || []).length > 1) },
    fishing: { n: 'Gone fishing', how: 'Catch a Water type', on: () => everyone().some((e) => mon(e.species).types.includes('water')) },
    ten: { n: 'Ten friends', how: 'Catch 10 Pokémon', on: () => everyone().length >= 10 },
    crowd: { n: 'Quite the party', how: 'Catch 25 Pokémon', on: () => everyone().length >= 25 },
    rainbow: { n: 'Every colour', how: 'Meet Pokémon of 10 different types', on: () => new Set(everyone().flatMap((e) => mon(e.species).types)).size >= 10 },
    explorer: { n: 'Explorer', how: 'Write up 15 areas', on: () => Object.entries(D().enc).filter(([k, e]) => e.status && !k.startsWith('x-')).length >= 15 },
    buddies: { n: 'Best buddies', how: 'Grow 20 levels with one Pokémon', on: () => everyone().some((e) => grown(e) >= 20) },
    close: { n: 'Phew!', how: 'Log a close call on a friendship page', on: () => everyone().some((e) => e.close) },
    photo: { n: 'Say cheese', how: 'Add a photo to a Pokémon’s page', on: () => everyone().some((e) => e.photo) },
    fifty: { n: 'Top of the world', how: 'Raise someone to level 50', on: () => everyone().some((e) => lv(e) >= 50) },
    clover: { n: 'Lucky lot', how: 'Earn four badges without losing anyone', on: () => badges() >= 4 && !everyone().some((e) => e.state === 'dead' || (e.pastDeaths || []).length) },
    farewell: { n: 'Forget-me-not', how: 'For remembering a friend you lost', on: () => everyone().some((e) => e.state === 'dead' || (e.pastDeaths || []).length) },
    revive: { n: 'Second chance', how: 'Use a revive token', on: () => (D().revivesUsed || 0) > 0 },
    shiny: { n: 'Sparkle!', how: 'Catch a shiny Pokémon', foil: true, on: () => everyone().some((e) => e.shiny) },
    ...Object.fromEntries([['grass', 'Little sprout'], ['water', 'Splash'], ['fire', 'Cosy flame'], ['electric', 'Bright spark'], ['fighting', 'One-two!'], ['fairy', 'Make a wish'], ['rock', 'Hidden gem'], ['normal', 'Forty winks'], ['flying', 'Over the rainbow'], ['psychic', 'I see…'], ['dark', 'Goodnight, moon'], ['dragon', 'Little dragon']].map(([t, n]) => [t, gym(t, n)])),
    badges: { n: 'All eight', how: 'Earn all eight badges', on: () => badges() >= 8 },
    champion: { n: 'Champion', how: 'Become the Champion', foil: true, on: () => !!D().defeated.ca }
  };
  const stickList = () => Object.entries(STICK).filter(([, s]) => !s.show || s.show());
  const howTo = (s) => (typeof s.how === 'function' ? s.how() : s.how);
  const earned = () => { const got = K().got || {}; return stickList().filter(([id, s]) => got[id] || s.on()).map(([id]) => id); }; // once earned, always yours
  /* Called after every page is drawn: hands out new stickers. Saved with the change that earned them. */
  let seenTimer = null;
  function after() {
    const d = D(); if (!d) return;
    const got = { ...(K().got || {}) }, slip = Object.keys(got).filter((id) => STICK[id] && Date.now() - got[id] < 6e5 && !STICK[id].on());
    if (slip.length) { slip.forEach((id) => delete got[id]); KW().got = got; } // undone within ten minutes: it was a slip of the finger
    const fresh = stickList().filter(([id, s]) => !got[id] && s.on()).map(([id]) => id);
    if (!fresh.length) return;
    const k = KW(); k.got = { ...got }; fresh.forEach((id) => { k.got[id] = Date.now(); }); save();
    clearTimeout(seenTimer);
    seenTimer = setTimeout(() => { if (D() === d && document.getElementById('page')) stickerToast(fresh); }, document.querySelector('.toast') ? 2600 : 700);
  }
  function stickerToast(ids) {
    document.querySelectorAll('.st-toast').forEach((x) => x.remove());
    const b = document.createElement('button'); b.className = 'st-toast'; b.type = 'button';
    b.innerHTML = `${ids.slice(-3).map((id) => img(A.sticker(id))).join('')}<span>${ids.length === 1 ? `New sticker: <b>${esc(STICK[ids[0]].n)}</b>` : `<b>${ids.length} new stickers</b> for your book`}</span>`;
    b.addEventListener('click', () => { b.remove(); KW().view = 'stickers'; document.querySelectorAll('.modal-back').forEach((m) => m.remove()); tab = 'keepsakes'; syncTabs(); renderPage(); window.scrollTo(0, 0); });
    document.body.appendChild(b); setTimeout(() => b.remove(), 6000);
  }
  const placed = (d, board) => (((d.keep || {}).st || {})[board] || []).filter((s) => STICK[s.i]);
  const stuckHtml = (d, board) => placed(d, board).map((s, n) => `<span class="stuck ${STICK[s.i].foil ? 'foil' : ''}" data-n="${n}" style="left:${s.x}%;top:${s.y}%;width:${s.s}%;transform:translate(-50%,-50%) rotate(${s.r}deg)${STICK[s.i].foil ? `;--m:url('${A.uri(A.sticker(s.i)).replace(/'/g, '%27')}')` : ''}">${img(A.sticker(s.i), '', STICK[s.i].n)}</span>`).join('');
  const coverHtml = (d) => `<span class="stuck-layer">${stuckHtml(d, 'cover')}</span>`;
  /* For the slideshow's closing cover: the stickers as pictures it can draw. */
  const coverArt = (d) => Promise.all(placed(d, 'cover').map((s) => loadImg(A.uri(A.sticker(s.i))).then((im) => ({ ...s, im }))));
  const drawCoverArt = (ctx, list, x, y, w, h) => (list || []).forEach((s) => { if (!s.im) return; const z = w * s.s / 100; ctx.save(); ctx.translate(x + w * s.x / 100, y + h * s.y / 100); ctx.rotate(s.r * Math.PI / 180); ctx.drawImage(s.im, -z / 2, -z / 2, z, z * 1.01); ctx.restore(); });

  /* A board you can stick things on: drag to move; the bar under it turns, resizes and removes the chosen sticker. */
  function boardEditor(host, board, inner, cls, size) {
    host.innerHTML = `<div class="board ${cls}" data-board>${inner}<div class="stuck-layer edit"></div></div>
      <div class="st-bar" hidden><button data-do="l" aria-label="Turn left">↺</button><button data-do="r" aria-label="Turn right">↻</button><button data-do="s" aria-label="Smaller">−</button><button data-do="b" aria-label="Bigger">＋</button><button data-do="f" aria-label="Bring to front">To front</button><button data-do="x" aria-label="Take off">Take off</button></div>
      <div class="st-tray"><p class="note">Tap a sticker to add it, then drag it where you want it. You can use each one as often as you like.</p><div class="st-tray-in">${earned().map((id) => `<button data-add="${id}" title="${esc(STICK[id].n)}">${img(A.sticker(id), '', STICK[id].n)}</button>`).join('') || '<span class="note">No stickers yet. Catch your first Pokémon to earn one!</span>'}</div></div>`;
    const el = host.querySelector('[data-board]'), layer = host.querySelector('.stuck-layer'), bar = host.querySelector('.st-bar');
    let sel = -1;
    const list = () => { const k = KW(); k.st = k.st || {}; return (k.st[board] = (k.st[board] || []).filter((s) => STICK[s.i])); };
    const draw = () => { layer.innerHTML = stuckHtml(D(), board); bar.hidden = sel < 0; const s = layer.children[sel]; if (s) s.classList.add('sel'); };
    const r1 = (v) => Math.round(v * 10) / 10;
    layer.addEventListener('pointerdown', (ev) => {
      const s = ev.target.closest('.stuck'); if (!s) { sel = -1; draw(); return; }
      ev.preventDefault(); sel = +s.dataset.n; draw();
      const it = list()[sel], node = layer.children[sel], box = el.getBoundingClientRect(), ox = it.x - (ev.clientX - box.left) / box.width * 100, oy = it.y - (ev.clientY - box.top) / box.height * 100;
      let moved = false;
      const mv = (e2) => { moved = true; it.x = r1(Math.max(2, Math.min(98, (e2.clientX - box.left) / box.width * 100 + ox))); it.y = r1(Math.max(2, Math.min(98, (e2.clientY - box.top) / box.height * 100 + oy))); node.style.left = it.x + '%'; node.style.top = it.y + '%'; };
      const up = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); if (moved) save(); };
      window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    });
    bar.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-do]'), l = list(), it = l[sel]; if (!b || !it) return;
      const a = b.dataset.do;
      if (a === 'l') it.r = (it.r - 12) % 360; if (a === 'r') it.r = (it.r + 12) % 360;
      if (a === 's') it.s = r1(Math.max(6, it.s * .87)); if (a === 'b') it.s = r1(Math.min(70, it.s * 1.15));
      if (a === 'f') { l.splice(sel, 1); l.push(it); sel = l.length - 1; }
      if (a === 'x') { l.splice(sel, 1); sel = -1; }
      save(); draw();
    });
    host.querySelectorAll('[data-add]').forEach((b) => b.addEventListener('click', () => {
      const l = list(); l.push({ i: b.dataset.add, x: r1(30 + Math.random() * 40), y: r1(30 + Math.random() * 40), s: size, r: Math.round(Math.random() * 24 - 12) }); sel = l.length - 1; save(); draw();
      layer.children[sel].classList.add('pop'); if (el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));
    draw();
  }
  let stickAt = 'p1';
  function renderStickers(box) {
    const have = new Set(earned()), all = stickList(), pages = Math.max(1, K().pages || 1), got = K().got || {};
    if (stickAt !== 'cover' && +stickAt.slice(1) > pages) stickAt = 'p1';
    box.innerHTML = `<div class="kp-row" role="group" aria-label="Where to stick">${Array.from({ length: pages }, (_, i) => `<button class="kp-chip" data-at="p${i + 1}" aria-pressed="${stickAt === 'p' + (i + 1)}">Page ${i + 1}</button>`).join('')}
        ${pages < 8 ? '<button class="kp-chip" data-new-page>＋ New page</button>' : ''}<button class="kp-chip" data-at="cover" aria-pressed="${stickAt === 'cover'}">Front cover</button></div>
      <div class="st-host ${stickAt === 'cover' ? 'cov' : ''}"></div>
      <h2 class="ch"><small>${have.size} of ${all.length} earned</small>Sticker sheet</h2>
      <div class="st-sheet">${all.map(([id, s]) => `<div class="st-cell ${have.has(id) ? 'have' : ''}"><span class="st-pic ${s.foil && have.has(id) ? 'foil' : ''}" ${s.foil ? `style="--m:url('${A.uri(A.sticker(id)).replace(/'/g, '%27')}')"` : ''}>${img(A.sticker(id), '', '')}</span><b>${esc(s.n)}</b><span>${esc(howTo(s))}</span>${have.has(id) && got[id] ? `<i>${fmtDate(got[id])}</i>` : ''}</div>`).join('')}</div>`;
    const host = box.querySelector('.st-host');
    if (stickAt === 'cover') {
      const d = D(), html = bookHtml(d).replace('<button class="cover"', '<div class="cover"').replace('</button>', '</div>').replace(/<span class="stuck-layer">.*?<\/span><!--k-->/s, '').replace('Tap to open', '');
      boardEditor(host, 'cover', html, 'b-cover', 26);
    } else boardEditor(host, stickAt, '<span class="wash a"></span><span class="wash b"></span>', 'b-page', 17);
    box.querySelectorAll('[data-at]').forEach((b) => b.addEventListener('click', () => { stickAt = b.dataset.at; renderStickers(box); }));
    box.querySelector('[data-new-page]')?.addEventListener('click', () => { KW().pages = pages + 1; stickAt = 'p' + (pages + 1); save(); renderStickers(box); });
  }

  /* ======================== FRIENDSHIP PAGES ======================== */
  const PERSON = {
    Hardy: 'Never complains. Walks through rain as if it isn’t there.', Lonely: 'Sleeps closest to the tent door, just in case you go somewhere.', Brave: 'Steps in front of everyone at the first rustle in the grass.', Adamant: 'Has picked a favourite rock and will not be moved from it.', Naughty: 'Has definitely eaten something from your bag today.',
    Bold: 'Introduces themselves to everybody, including the scary ones.', Docile: 'Will follow you anywhere, and never asks how far it is.', Relaxed: 'Can fall asleep in the middle of a sentence. Yours.', Impish: 'Hides your hat, then helps you look for it.', Lax: 'Considers breakfast an all-day event.',
    Timid: 'Peeks out from behind your legs, and is braver than they think.', Hasty: 'Already at the next route. Do keep up.', Serious: 'Practises after everyone else has gone to bed.', Jolly: 'Hums while walking. Louder when it rains.', Naive: 'Believes every story told around the campfire.',
    Modest: 'Goes quiet when praised, then glows for hours.', Mild: 'Lets smaller Pokémon have the warm spot.', Quiet: 'Says little, notices everything.', Bashful: 'Turns pink if you look for more than a second.', Rash: 'Acts first. Thinks on the way down.',
    Calm: 'Watches sunsets all the way to the end.', Gentle: 'Carries lost bugs back to their leaves.', Sassy: 'Has opinions about your hair.', Careful: 'Checks the ice before anyone else steps on it.', Quirky: 'Collects bottle caps. Nobody knows why.'
  };
  const HANDS = ['#e0607e', '#ee8130', '#e5b32a', '#5fa86b', '#3aa6a0', '#4a7fc8', '#8a63c0', '#6d5c55'];
  const grown = (e) => Math.max(0, lv(e) - (parseInt(e.metLevel, 10) || lv(e)));
  function bestFriend(e) {
    const others = living().filter((x) => x.k !== e.k); if (!others.length) return null;
    if (e.bff) { const b = others.find((x) => x.k === e.bff); if (b) return b; }
    const mates = others.filter((x) => x.state === 'team'), pool = e.state === 'team' && mates.length ? mates : others;
    const m = mon(e.species), mood = NAMES.MOOD_OF[e.nature];
    const score = (x) => { const o = mon(x.species); return hash([e.k, x.k].sort().join()) % 100 + (o.types.some((t) => m.types.includes(t)) ? 25 : 0) + (mood && NAMES.MOOD_OF[x.nature] === mood ? 30 : 0) + (x.bff === e.k ? 200 : 0) + (e.partner === x.k ? 300 : 0); };
    return pool.sort((a, b) => score(b) - score(a))[0];
  }
  const TYPE_MARK = { water: 'fin', fire: 'scorch', grass: 'leaf', electric: 'spark', ice: 'frost', ghost: 'wisp', bug: 'bugs', flying: 'bird', rock: 'rock', steel: 'gear', psychic: 'swirl', fairy: 'dust', poison: 'blob' };
  function markOf(sp) {
    const p = MARKS_OF.prints[sp], t = MARKS_OF.tokens[sp];
    if (p) return { ...p, big: false }; if (t) return { ...t, big: true };
    const ty = mon(sp).types[0]; return { kind: TYPE_MARK[ty] || 'claw', c: [TYPE_COLORS[ty]], label: 'print', big: false };
  }
  /* One mark per stage they've been, so an evolved friend shows their baby print beside what they leave now. */
  function marksOf(e) {
    const out = [], hist = e.history && e.history.length ? e.history : [e.species];
    hist.filter((s) => mon(s)).forEach((sp) => { const m = markOf(sp), last = out[out.length - 1]; if (last && last.kind === m.kind && last.c[0] === m.c[0] && last.big === m.big) { last.sp = sp; return; } out.push({ ...m, sp }); });
    return out;
  }
  const poss = (n) => n + '’s';
  function marksHtml(e) {
    const ms = marksOf(e), name = displayName(e), small = ms.filter((m) => !m.big), big = ms.filter((m) => m.big), hand = K().hand || HANDS[0];
    const cap = (m) => (ms.length > 1 && m.sp !== e.species ? `as a little ${mon(m.sp).name}` : m.label);
    return `<div class="mk ${small.length && big.length ? 'both' : ''}">
      ${small.length ? `<div class="mk-prints"><div class="mk-feet n${small.length}">${small.map((m, i) => `<figure style="--tilt:${(hash(e.k + i) % 13) - 6}deg">${img(A.print(m.kind, m.c[0], 2 + hash(e.k) % 7), '', `${name}’s ${m.label}`)}<figcaption>${esc(small.length > 1 || big.length ? cap(m) : `${poss(name)} ${m.label}`)}</figcaption></figure>`).join('')}</div>
        <figure class="mk-hand">${img(A.hand(hand), '', 'Your handprint')}<figcaption>${esc(D().trainer ? `and ${D().trainer}’s hand` : 'and my hand')}</figcaption></figure></div>` : ''}
      ${big.length ? `<div class="mk-tokens">${big.map((m, i) => `<figure class="mk-tok" style="--tilt:${(hash(e.k + 't' + i) % 11) - 5}deg"><span class="tape"></span>${img(A.token(m.kind, m.c[0], m.c[1]), '', m.label)}<figcaption>${esc(m.sp !== e.species ? `${m.label}, from when they were ${mon(m.sp).name}` : `${m.label}, from ${name}`)}</figcaption></figure>`).join('')}</div>` : ''}</div>`;
  }
  function milestones(e) {
    const d = D(), end = e.state === 'dead' && e.diedAt ? e.diedAt : Date.now(), met = e.met || e.created || end, days = Math.floor((end - met) / 864e5), g = grown(e);
    const won = BATTLES.filter((b) => b.badge && d.defeated[b.id] && d.defeated[b.id] >= met && d.defeated[b.id] <= end).length;
    const M = [[true, '🌱', `Met at ${areaName(e.k)}`], [!!e.nick, '🏷️', `Got the name ${e.nick || '…'}`]];
    [5, 10, 20, 30, 40].forEach((n) => M.push([g >= n, '📈', `${n} levels together`]));
    [1, 4, 8].forEach((n) => M.push([won >= n, '🏅', n === 1 ? 'First badge together' : `${n} badges together`]));
    [7, 30, 100].forEach((n) => M.push([days >= n, '📅', n === 7 ? 'A week of friendship' : n === 30 ? 'A month of friendship' : '100 days of friendship']));
    if ((e.history || []).length > 1) M.push([true, '✨', `Grew up into ${mon(e.species).name}`]);
    if (e.close) M.push([true, '🩹', e.close === 1 ? 'Survived a close call' : `Survived ${e.close} close calls`]);
    if ((e.pastDeaths || []).length) M.push([true, '💗', 'Came back from the brink']);
    if (d.defeated.ca && e.state === 'team') M.push([true, '👑', 'Became Champions together']);
    const done = M.filter((m) => m[0]), next = e.state === 'dead' ? [] : M.filter((m) => !m[0]).slice(0, 2);
    return { done, next, hearts: Math.min(5, 1 + Math.floor(g / 14 + won * .3 + days / 60 + (e.close || 0) * .5)) };
  }
  let friendAt = null;
  function renderFriends(box) {
    const list = [...living().sort((a, b) => (b.state === 'team') - (a.state === 'team')), ...fallen()];
    if (!list.length) { box.innerHTML = '<div class="empty"><span class="big">No friends to write about yet</span>Catch someone on the Encounters page and they’ll get a page here.</div>'; return; }
    if (friendAt && list.some((e) => e.k === friendAt)) { renderFriend(box, list); return; }
    friendAt = null;
    box.innerHTML = `<p class="note">Everyone gets a page, with a mark they made themselves. Small Pokémon press a print next to your hand. Bigger ones leave something for you to keep.</p><div class="fr-grid">${list.map((e) => { const ms = marksOf(e), m = ms[ms.length - 1], h = milestones(e).hearts; return `<button class="fr-card ${e.state === 'dead' ? 'gone' : ''}" data-fr="${esc(e.k)}"><span class="fr-mark">${m.big ? img(A.token(m.kind, m.c[0], m.c[1])) : img(A.print(m.kind, m.c[0], 2 + hash(e.k) % 7))}</span>${sprite(e.species, 'fr-spr', '', e.shiny)}<b>${esc(displayName(e))}</b><span class="fr-h" aria-label="${h} of 5 hearts">${'♥'.repeat(h)}<i>${'♥'.repeat(5 - h)}</i></span></button>`; }).join('')}</div>`;
    box.querySelectorAll('[data-fr]').forEach((b) => b.addEventListener('click', () => { friendAt = b.dataset.fr; renderFriends(box); window.scrollTo({ top: 0 }); }));
  }
  function renderFriend(box, list) {
    const e = list.find((x) => x.k === friendAt), m = mon(e.species), name = displayName(e), i = list.indexOf(e), bf = e.state === 'dead' ? null : bestFriend(e), ms = milestones(e);
    const small = marksOf(e).some((x) => !x.big), pals = living().filter((x) => x.k !== e.k);
    box.innerHTML = `<div class="kp-row"><button class="kp-chip" data-back>← Everyone</button><span class="sp"></span><button class="kp-chip" data-go="${esc(list[(i + list.length - 1) % list.length].k)}" aria-label="Previous friend">‹</button><button class="kp-chip" data-go="${esc(list[(i + 1) % list.length].k)}" aria-label="Next friend">›</button></div>
      <article class="fp">
        <header class="fp-h">${sprite(e.species, 'fp-spr', m.name, e.shiny)}<div><h2>${esc(name)}</h2><p>${esc(m.name)}${e.gender ? (e.gender === 'm' ? ' ♂' : ' ♀') : ''}${lv(e) ? ' · Lv ' + lv(e) : ''}</p><p class="fr-h big" aria-label="${ms.hearts} of 5 hearts">${'♥'.repeat(ms.hearts)}<i>${'♥'.repeat(5 - ms.hearts)}</i></p></div></header>
        <div class="fp-host"></div>
        ${small ? `<div class="fp-paint"><span>My paint</span>${HANDS.map((c) => `<button style="--c:${c}" data-hand="${c}" aria-label="Paint colour ${c}" aria-pressed="${(K().hand || HANDS[0]) === c}"></button>`).join('')}</div>` : ''}
        <div class="fp-cols"><section><h3>What they’re like</h3><p>${e.nature ? `<b>${esc(e.nature)}.</b> ${esc(PERSON[e.nature] || '')}` : 'Still finding out! Set their nature and you’ll see.'}</p>
            ${e.nature ? '' : `<select class="line" data-nature aria-label="Nature"><option value="">Choose a nature…</option>${NATURES.map((n) => `<option>${n}</option>`).join('')}</select>`}
            ${e.state === 'dead' ? (e.bye ? `<h3>Goodbye</h3><p class="fp-bye">${esc(e.bye)}</p>` : '') : `<h3>Best friend</h3>${bf ? `<div class="fp-bf">${sprite(bf.species, '', mon(bf.species).name, bf.shiny)}<div><b>${esc(displayName(bf))}</b><p>${esc(pick([`${name} saves them the best bit of lunch.`, 'They share a blanket on cold nights.', 'They race to every signpost.', `${displayName(bf)} laughs at all of ${poss(name)} jokes.`, 'You can’t tell them off separately.', 'They watch the stars together.', 'They have a secret handshake.'], [e.k, bf.k].sort().join()))}</p></div></div><select class="line" data-bff aria-label="Best friend"><option value="">Choose for me</option>${pals.map((x) => `<option value="${esc(x.k)}" ${e.bff === x.k ? 'selected' : ''}>${esc(displayName(x))}</option>`).join('')}</select>` : '<p>Waiting for a second friend to come along.</p>'}`}
          </section><section><h3>Our story so far</h3><ul class="fp-ms">${ms.done.map(([, ic, t]) => `<li><span>${ic}</span>${esc(t)}</li>`).join('')}${ms.next.map(([, ic, t]) => `<li class="next"><span>${ic}</span>${esc(t)}</li>`).join('')}</ul>
            <div class="toolbar">${e.state === 'dead' ? '' : `<button class="btn small" data-close>🩹 That was close!</button>${e.close ? '<button class="link-btn" data-unclose>take one back</button>' : ''}`}<button class="btn small" data-cards>${CARDS.unlocked(e) ? '✨ Full art card' : '🃏 Their card'}</button><button class="btn small ghost" data-page>Diary page</button></div></section></div>
      </article>`;
    boardEditor(box.querySelector('.fp-host'), 'f:' + e.k, marksHtml(e), 'b-friend', 15);
    const again = () => renderFriends(box);
    box.querySelector('[data-back]').addEventListener('click', () => { friendAt = null; again(); });
    box.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => { friendAt = b.dataset.go; again(); }));
    box.querySelectorAll('[data-hand]').forEach((b) => b.addEventListener('click', () => { KW().hand = b.dataset.hand; save(); again(); }));
    box.querySelector('[data-nature]')?.addEventListener('change', (ev) => { setEnc(e.k, { nature: ev.target.value }); again(); });
    box.querySelector('[data-bff]')?.addEventListener('change', (ev) => { setEnc(e.k, { bff: ev.target.value }); again(); });
    box.querySelector('[data-close]')?.addEventListener('click', () => { setEnc(e.k, { close: (e.close || 0) + 1 }); toast(`Phew! Well done, ${name}.`); again(); after(); });
    box.querySelector('[data-unclose]')?.addEventListener('click', () => { setEnc(e.k, { close: e.close - 1 }); again(); });
    box.querySelector('[data-page]').addEventListener('click', () => openMonPage(e.k));
    box.querySelector('[data-cards]').addEventListener('click', () => CARDS.open(e.k, CARDS.unlocked(e) ? 'full' : 'card'));
  }

  /* ======================== PARTY CAMP ======================== */
  const SCENE_OF = { scrapbook: 'meadow', magma: 'ember', abyss: 'cove', shores: 'beach', heraldry: 'castle', starlit: 'lake' };
  const clock = () => { const h = new Date().getHours(); return h >= 21 || h < 6 ? 'night' : h >= 17 || h < 8 ? 'dusk' : 'day'; };
  const gifUrl = (id, shiny) => `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/${shiny ? 'shiny/' : ''}${id}.gif`;
  const SAY = {
    brave: ['Ready when you are!', 'I’ll keep watch.', '*puffs out chest*'], gentle: ['♡', '*leans on you*', 'Nice here, isn’t it?'], cheeky: ['Wasn’t me!', '*steals your hat*', 'Hehe.'], happy: ['Yay!', '*happy wiggle*', 'Best day ever!'],
    sleepy: ['*yawn*', 'Five more minutes…', 'zzz'], shy: ['!', '*peeks out*', '…hello.'], strong: ['*flexes*', 'Again!', 'Hmph. ♡'], any: ['♡', '♪', '*nuzzles you*', '!']
  };
  function renderCamp(box) {
    const k = K(), party = living().filter((e) => e.state === 'team'), rest = living().filter((e) => e.state !== 'team');
    const who = (k.all || !party.length ? [...party, ...rest] : party).slice(0, 14);
    if (!who.length) { box.innerHTML = '<div class="empty"><span class="big">The campfire’s lit…</span>Catch someone on the Encounters page and they’ll come and join you.</div>'; return; }
    const time = k.time || clock(), id = SCENE_OF[themeOf(D())] || 'meadow', lost = time === 'night' ? fallen() : [];
    box.innerHTML = `<div class="camp t-${time}" tabindex="-1"><img class="camp-bg" src="${A.uri(A.scene(id, time))}" alt="${esc(A.SCENES[id].n)}" draggable="false">
        ${lost.map((e) => `<button class="camp-star" data-star="${esc(e.k)}" style="left:${8 + hash(e.k) % 84}%;top:${5 + hash(e.k + 'y') % 26}%" aria-label="A star for ${esc(displayName(e))}">✦</button>`).join('')}
        ${time === 'night' ? Array.from({ length: 12 }, (_, i) => `<i class="fly" style="left:${(i * 37 + 9) % 96}%;top:${56 + (i * 23) % 38}%;animation-delay:-${i * 1.3}s"></i>`).join('') : ''}
        <span class="camp-fire" aria-hidden="true"><svg viewBox="0 0 60 80"><path class="f1" d="M30 2c3 18 24 26 24 50 0 16-10 26-24 26S6 68 6 52c0-13 8-18 10-28 6 4 8 8 8 14 6-8 8-20 6-36z" fill="#ff7a2f"/><path class="f2" d="M31 26c2 12 15 17 15 32 0 11-7 18-16 18s-16-7-16-17c0-12 12-17 17-33z" fill="#ffc23d"/><path class="f3" d="M30 48c2 7 8 10 8 17 0 7-3 11-8 11s-8-4-8-10c0-7 6-10 8-18z" fill="#fff3c0"/></svg></span>
        <div class="camp-floor"></div></div>
      <div class="kp-row camp-bar"><button class="btn small" data-camp="berry">🫐 Toss a berry</button><button class="btn small" data-camp="ball">🎾 Throw a ball</button><button class="btn small" data-camp="song">🎵 Sing together</button><span class="sp"></span>
        ${rest.length && party.length ? `<label class="toggle"><input type="checkbox" data-camp-all ${k.all ? 'checked' : ''}> Invite the box too</label>` : ''}
        <select class="line" data-camp-time aria-label="Time of day">${[['', 'Time: right now'], ['day', '☀️ Day'], ['dusk', '🌇 Sunset'], ['night', '🌙 Night']].map(([v, n]) => `<option value="${v}" ${(k.time || '') === v ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
      <p class="note camp-say">Tap a friend to say hello, or tap the ground to drop a berry there.${lost.length ? ' The bright stars are the friends you’ve lost, watching over the camp.' : ''}</p>`;
    box.querySelector('[data-camp-all]')?.addEventListener('change', (ev) => { KW().all = ev.target.checked; save(); renderCamp(box); });
    box.querySelector('[data-camp-time]').addEventListener('change', (ev) => { KW().time = ev.target.value; save(); renderCamp(box); });
    runCamp(box, who, time);
  }
  function runCamp(box, who, time) {
    const camp = box.querySelector('.camp'), floor = box.querySelector('.camp-floor'), say = box.querySelector('.camp-say'), still = calm();
    const Y0 = 69, Y1 = 92, rand = (a, b) => a + Math.random() * (b - a), items = [];
    // keep feet out of the campfire
    const clear = (x, y) => Math.hypot((x - 50) / 11, (y - 76) / 6) > 1;
    const spot = () => { let best = [20, 88], room = -1; for (let i = 0; i < 12; i++) { const x = rand(7, 93), y = rand(Y0, Y1); if (!clear(x, y)) continue; const gap = Math.min(99, ...actors.map((a) => Math.hypot(a.tx - x, (a.ty - y) * 1.5))); if (gap > 13) return [x, y]; if (gap > room) { room = gap; best = [x, y]; } } return best; };
    const actors = who.map((e, i) => {
      const m = mon(e.species), mood = NAMES.MOOD_OF[e.nature] || 'any', el = document.createElement('button');
      el.className = 'pal'; el.type = 'button'; el.setAttribute('aria-label', `${displayName(e)} the ${m.name}`);
      el.innerHTML = `<span class="pal-sh"></span><span class="pal-b"><img src="${still ? spriteUrl(m.sprite, e.shiny) : gifUrl(m.sprite, e.shiny)}" alt="" draggable="false" class="${still ? 'px' : ''}"></span><span class="pal-n">${esc(displayName(e))}</span>`;
      const im = el.querySelector('img'); im.addEventListener('error', () => { if (!im.classList.contains('px')) { im.classList.add('px'); im.src = spriteUrl(m.sprite, e.shiny); } else im.style.visibility = 'hidden'; });
      floor.appendChild(el);
      // spread out to start with
      let x = 10 + ((i + .5) / who.length) * 80; if (Math.abs(x - 50) < 10) x += x < 50 ? -9 : 9; // not on top of the fire
      const y = Math.abs(x - 50) < 13 ? 91 : Y0 + 3 + (i * 7.7) % (Y1 - Y0 - 5);
      const a = { e, m, mood, el, im, x, y, tx: x, ty: y, wait: rand(.5, 4), speed: { happy: 9, brave: 8, cheeky: 8, sleepy: 4, shy: 5 }[mood] || 6.5, face: 1, doing: '' };
      el.addEventListener('click', (ev) => { ev.stopPropagation(); pet(a); });
      return a;
    });
    const bubble = (a, text, ms = 1900) => { a.el.querySelector('.pal-say')?.remove(); const s = document.createElement('span'); s.className = 'pal-say'; s.textContent = text; a.el.appendChild(s); clearTimeout(a.bt); a.bt = setTimeout(() => s.remove(), ms); };
    const hop = (a, cls = 'hop', ms = 700) => { const b = a.el.querySelector('.pal-b'); b.classList.remove('hop', 'jig'); void b.offsetWidth; b.classList.add(cls); setTimeout(() => b.classList.remove(cls), ms); };
    const float = (a, ch) => { for (let i = 0; i < 4; i++) { const s = document.createElement('i'); s.className = 'pal-fx'; s.textContent = ch; s.style.cssText = `--dx:${rand(-34, 34)}px;animation-delay:${i * .12}s`; a.el.appendChild(s); setTimeout(() => s.remove(), 1700); } };
    function wake(a) { a.doing = ''; a.el.classList.remove('nap'); }
    function pet(a) {
      const asleep = a.doing === 'nap'; wake(a); a.tx = a.x; a.ty = a.y; a.wait = 2.6; a.goal = null; hop(a); float(a, '♥');
      bubble(a, asleep ? '*blinks awake* ♡' : SAY[a.mood][Math.floor(Math.random() * SAY[a.mood].length)]);
      const bf = bestFriend(a.e);
      say.innerHTML = `<b>${esc(displayName(a.e))}</b> the ${esc(a.m.name)}${a.e.nature ? ` · ${esc(a.e.nature)}` : ''}${bf ? ` · best friends with ${esc(displayName(bf))}` : ''} · <button class="link-btn" data-fp>friendship page</button>`;
      say.querySelector('[data-fp]').addEventListener('click', () => { friendAt = a.e.k; KW().view = 'friends'; renderPage(); window.scrollTo(0, 0); });
      if (bf && Math.random() < .45) { const b = actors.find((x) => x.e.k === bf.k); if (b && b.doing !== 'nap' && !b.goal) setTimeout(() => { hop(b); bubble(b, '♪'); }, 600); }
    }
    function drop(kind, x, y) {
      const s = document.createElement('span'); s.className = 'camp-item'; s.textContent = kind === 'berry' ? '🫐' : '🎾'; s.style.left = x + '%'; s.style.top = y + '%'; s.style.zIndex = Math.round(y * 10); floor.appendChild(s);
      const it = { kind, x, y, s }; items.push(it);
      const near = actors.filter((a) => !a.goal).sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y)).slice(0, kind === 'berry' ? 2 : 3);
      near.forEach((a, i) => { wake(a); a.goal = it; a.tx = x + (i ? (a.x < x ? -5 : 5) : 0); a.ty = y; a.wait = 0; bubble(a, '!', 700); });
      if (!near.length || still) setTimeout(() => finish(it, near[0]), 900);
    }
    function finish(it, a) {
      if (!items.includes(it)) return; items.splice(items.indexOf(it), 1); it.s.remove();
      actors.forEach((x) => { if (x.goal === it) { x.goal = null; x.wait = rand(1.5, 3); if (x !== a) { x.tx = x.x; x.ty = x.y; bubble(x, it.kind === 'berry' ? '…next time' : 'So close!'); } } });
      if (a) { hop(a); if (it.kind === 'berry') { bubble(a, 'Nom nom!'); float(a, '♥'); } else { bubble(a, 'Got it!'); float(a, '★'); } }
    }
    camp.addEventListener('click', (ev) => {
      if (ev.target.closest('button')) return;
      const r = camp.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * 100, y = (ev.clientY - r.top) / r.height * 100;
      if (y > 62 && items.length < 4) drop('berry', Math.max(4, Math.min(96, x)), Math.max(Y0, Math.min(Y1, y)));
    });
    box.querySelectorAll('[data-star]').forEach((b) => b.addEventListener('click', () => { const e = encOf(b.dataset.star); say.innerHTML = `<b>${esc(displayName(e))}</b> is watching over the camp tonight. ♡`; b.classList.remove('tw'); void b.offsetWidth; b.classList.add('tw'); }));
    box.querySelectorAll('[data-camp]').forEach((b) => b.addEventListener('click', () => {
      const what = b.dataset.camp;
      if (what === 'song') { actors.forEach((a, i) => { wake(a); a.goal = null; a.tx = a.x; a.ty = a.y; a.wait = 5; setTimeout(() => { hop(a, 'jig', 4200); float(a, i % 2 ? '♪' : '♫'); setTimeout(() => float(a, '♫'), 1500); }, i * 130); }); say.textContent = 'Everyone knows this one!'; } else if (items.length < 4) drop(what, ...spot());
    }));
    // sizes: gifs are drawn to scale with each other, so let the scene's width set one scale for all, within limits
    const place = (a) => {
      const depth = .78 + (a.y - Y0) / (Y1 - Y0) * .42, w = camp.clientWidth, base = a.im.naturalHeight || 60, px = a.im.classList.contains('px');
      const unit = Math.max(.62, Math.min(1.35, w / 820)), h = Math.max(px ? 74 : 38, Math.min(px ? 96 : 104, base)) * unit * depth;
      a.im.style.height = h.toFixed(1) + 'px';
      a.el.style.left = a.x + '%'; a.el.style.top = a.y + '%'; a.el.style.zIndex = Math.round(a.y * 10);
      a.el.querySelector('.pal-b').style.setProperty('--f', a.face);
    };
    actors.forEach((a) => { place(a); a.im.addEventListener('load', () => place(a)); });
    if (still) return;
    const think = (a) => {
      const night = time === 'night', r = Math.random();
      if (a.doing === 'nap') { if (r < .25) { wake(a); a.wait = 1; } else { a.wait = 5; bubble(a, 'z z z', 2600); } return; }
      if (r < (a.mood === 'sleepy' ? .3 : night ? .2 : .04)) { a.doing = 'nap'; a.el.classList.add('nap'); a.wait = rand(6, 12); bubble(a, 'z z z', 2600); return; }
      if (r < .5) { [a.tx, a.ty] = spot(); return; }
      if (r < .7 && actors.length > 1) { // visit someone, best friend first
        const bf = bestFriend(a.e), b = (bf && Math.random() < .7 && actors.find((x) => x.e.k === bf.k)) || actors[Math.floor(Math.random() * actors.length)];
        if (b !== a && !b.goal) { a.tx = Math.max(5, Math.min(95, b.x + (a.x < b.x ? -11 : 11))); a.ty = b.y; a.visit = b; if (b.doing !== 'nap') { b.tx = b.x; b.ty = b.y; b.wait = Math.max(b.wait, 4); } return; }
      }
      if (r < .8) { a.tx = 50 + (a.x < 50 ? -1 : 1) * rand(12, 18); a.ty = rand(75, 80); a.fire = true; return; }
      if (r < .9) { hop(a); if (Math.random() < .4) bubble(a, SAY[a.mood][0]); }
      a.wait = rand(1.5, 4.5);
    };
    // friends standing on top of each other shuffle apart, so everyone can be seen
    const makeRoom = (dt) => {
      const W = camp.clientWidth, step = 9 * dt;
      actors.forEach((a) => { if (!a.goal && !clear(a.tx, a.ty)) a.tx = 50 + (a.tx < 50 ? -1 : 1) * 12; }); // nudged into the campfire: step back out
      actors.forEach((a, i) => actors.slice(i + 1).forEach((b) => {
        if (a.goal || b.goal || Math.abs(a.y - b.y) > Math.max(13, Math.max(a.im.clientHeight, b.im.clientHeight) * .7 / camp.clientHeight * 100)) return;
        const need = Math.min(17, (a.im.clientWidth + b.im.clientWidth) * .43 / W * 100), gap = b.x - a.x;
        if (Math.abs(gap) >= need) return;
        const dir = gap < 0 ? -1 : 1, move = Math.min(step, (need - Math.abs(gap)) / 2);
        [[a, -dir], [b, dir]].forEach(([p, d]) => { const x = Math.max(6, Math.min(94, p.x + d * move)), by = x - p.x; p.x = x; p.tx = Math.max(6, Math.min(94, p.tx + by));
          const y = Math.max(Y0, Math.min(Y1, p.y + (a.y <= b.y ? d * dir : -d * dir) * step * .5)); p.ty = Math.max(Y0, Math.min(Y1, p.ty + y - p.y)); p.y = y; place(p); });
      }));
    };
    let last = 0;
    const tick = (t) => {
      if (!camp.isConnected) return;
      requestAnimationFrame(tick);
      const dt = Math.min(.05, (t - last) / 1000); last = t; if (!dt || document.hidden) return;
      const ratio = camp.clientHeight / camp.clientWidth;
      actors.forEach((a) => {
        const dx = a.tx - a.x, dy = a.ty - a.y, dist = Math.hypot(dx, dy * ratio), v = a.speed * (a.goal ? 2.6 : 1) * dt * (camp.clientWidth < 520 ? 1.6 : 1);
        if (dist > .4) {
          const s = Math.min(1, v / dist); a.x += dx * s; a.y += dy * s; if (Math.abs(dx) > .3) a.face = dx > 0 ? -1 : 1; a.el.classList.add('walk');
          if (a.goal && Math.hypot(a.goal.x - a.x, (a.goal.y - a.y) * ratio) < 3) finish(a.goal, a);
          place(a);
        } else {
          a.el.classList.remove('walk');
          if (a.goal) { finish(a.goal, a); return; }
          if (a.visit) { const b = a.visit; a.visit = null; a.wait = rand(2, 4); a.face = b.x > a.x ? -1 : 1; if (b.doing !== 'nap') b.face = -a.face; place(a); place(b); const c = bestFriend(a.e), love = c && c.k === b.e.k; bubble(a, love ? '♥' : '♪'); if (b.doing !== 'nap') setTimeout(() => { bubble(b, love ? '♥' : '…!'); hop(b); }, 500); return; }
          if (a.fire) { a.fire = false; a.face = a.x < 50 ? -1 : 1; place(a); a.wait = rand(4, 7); return; }
          a.wait -= dt; if (a.wait <= 0) think(a);
        }
      });
      makeRoom(dt);
    };
    requestAnimationFrame((t) => { last = t; tick(t); });
  }

  /* ======================== MEMORY GARDEN ======================== */
  /* The flower that grows in each place. Same key = same flower in every game. */
  const FL = {
    daisy: 'route-1 route-101 slateport-city wedgehurst route-102', buttercup: 'route-2 route-103 rolling-fields petalburg-city', bluebell: 'dappled-grove petalburg-woods forest-of-focus mirage-forest', foxglove: 'slumbering-weald route-121', poppy: 'route-3 route-110 fields-of-honor',
    moonflower: 'galar-mine galar-mine-no-2 granite-cave rusturf-tunnel meteor-falls cave-of-origin seafloor-cavern mirage-cave warm-up-tunnel tunnel-to-the-top lakeside-cave brawlers-cave courageous-cavern shoal-cave roaring-sea-caves sealed-chamber victory-road scorched-slab new-mauville',
    tulip: 'route-5 route-117 motostoke lilycove-city', sunflower: 'route-4 route-118 training-lowlands', thistle: 'motostoke-outskirts stony-wilderness challenge-road mirage-mountain rock-peak-ruins', heather: 'giant-s-seat bridge-field hammerlocke-hills giant-s-foot', lavender: 'watchtower-ruins route-7 split-decision-ruins route-115',
    waterlily: 'west-lake-axewell east-lake-axewell south-lake-miloch north-lake-miloch motostoke-riverbank soothing-wetlands ballimere-lake lake-of-outrage route-120 safari-zone', iris: 'giant-s-mirror axew-s-eye route-119 route-114 loop-lagoon',
    cactus: 'dusty-bowl route-6 route-111 potbottom-desert', glowcap: 'glimwood-tangle', edelweiss: 'giant-s-cap route-8 path-to-the-peak crown-shrine giant-s-bed route-116', snowdrop: 'route-10 slippery-slope freezington frostpoint-field snowslide-slope iceberg-ruins three-point-pass',
    seaholly: 'route-9 challenge-beach route-106 route-109 route-105 route-107 frigrid-sea route-125 route-134', seapink: 'hulbury dewford-town route-104 route-108 workout-sea stepping-stone-sea insular-sea honeycalm-sea sea-mauville route-122 route-124 route-133', hibiscus: 'honeycalm-island mossdeep-city pacifidlog-town route-127 route-128 route-129 route-130 route-131 route-132 mirage-island battle-resort route-126',
    firelily: 'motostoke-gym fiery-path jagged-pass route-112 magma-hideout iron-ruins', spiderlily: 'old-cemetery mt-pyre route-113', rose: 'route-123 ever-grande-city', lily: 'sootopolis-city sky-pillar aqua-hideout'
  };
  const AREA_FL = {}; Object.entries(FL).forEach(([f, ks]) => ks.split(' ').forEach((k) => { AREA_FL[k] = f; }));
  const FL_NAME = { daisy: 'daisy', buttercup: 'buttercups', bluebell: 'bluebells', foxglove: 'foxglove', poppy: 'poppy', moonflower: 'moonflower', tulip: 'tulip', sunflower: 'sunflower', thistle: 'thistle', heather: 'heather', lavender: 'lavender', waterlily: 'water lily', iris: 'iris', cactus: 'cactus flower', glowcap: 'glowcaps', edelweiss: 'edelweiss', snowdrop: 'snowdrop', seaholly: 'sea holly', seapink: 'sea pinks', hibiscus: 'hibiscus', firelily: 'fire lily', spiderlily: 'red spider lily', rose: 'rose', lily: 'lily', forgetmenot: 'forget-me-nots' };
  const FL_TYPE = { grass: 'sunflower', water: 'waterlily', fire: 'firelily', fighting: 'thistle', fairy: 'glowcap', rock: 'edelweiss', dark: 'rose', dragon: 'lavender', electric: 'buttercup', normal: 'tulip', flying: 'bluebell', psychic: 'iris', ghost: 'spiderlily', ice: 'snowdrop', poison: 'foxglove', steel: 'seaholly', ground: 'cactus' };
  const FL_CHAP = ['tulip', 'heather', 'rose', 'lily', 'iris', 'lavender', 'poppy'];
  const baseArea = (k) => String(k).split('#')[0];
  /* 'a:<area>' or 'b:<battle>' → { n: place name, f: flower } */
  function placeInfo(v) {
    const id = String(v || '').slice(2);
    if (String(v).startsWith('a:')) { const a = CHAPTERS.flatMap((c) => c.a).find((x) => x.k === id); return a ? { n: a.n.replace(/ \(.*\)/, ''), f: id === 'starter' ? 'daisy' : AREA_FL[id] || 'forgetmenot' } : null; }
    const b = BATTLES.find((x) => x.id === id); if (!b) return null;
    const at = b.at.replace(/^the /, ''), area = CHAPTERS.flatMap((c) => c.a).filter((x) => at.includes(x.n)).sort((x, y) => y.n.length - x.n.length)[0];
    return { n: b.at.replace(/ \(.*\)/, ''), f: (b.badge && FL_TYPE[b.type]) || (area && AREA_FL[area.k]) || FL_TYPE[b.type] || pick(FL_CHAP, b.at) };
  }
  /* Before you say where it happened: a battle named in "What happened?", or else the last place you'd reached. */
  function guessPlace(e) {
    const said = String(e.death || '').toLowerCase(), titles = /^(gym|leaders?|champion|elite|four|master|chairman|magma|aqua|team|admin|a|an|the|grunt|&)$/i;
    const real = (b) => b.who.replace('{rival}', D().opts.rival || (G.rivals || [''])[0]);
    if (said) {
      const area = CHAPTERS.flatMap((c) => c.a).filter((a) => a.k !== 'starter' && said.includes(a.n.toLowerCase())).sort((x, y) => y.n.length - x.n.length)[0]; if (area) return 'a:' + area.k;
      const words = said.split(/[^a-zà-ÿ]+/), at = e.diedAt || Date.now(), hits = BATTLES.filter((b) => real(b).split(' ').some((w) => w.length > 2 && !titles.test(w) && words.includes(w.toLowerCase())));
      const b = hits.find((x) => !D().defeated[x.id] || D().defeated[x.id] >= at) || hits[hits.length - 1]; if (b) return 'b:' + b.id;
    }
    const until = e.diedAt || Date.now(), keys = new Set(CHAPTERS.flatMap((c) => c.a).map((a) => a.k));
    const last = Object.entries(D().enc).filter(([k, x]) => x.status && keys.has(baseArea(k)) && (x.met || x.created || 0) <= until).sort((a, b) => (b[1].met || b[1].created || 0) - (a[1].met || a[1].created || 0))[0];
    return 'a:' + (last ? baseArea(last[0]) : 'starter');
  }
  const whereDied = (e) => placeInfo(e.diedIn) || placeInfo(guessPlace(e)) || { n: '', f: 'forgetmenot' };
  function whereField(e, id = 'fa') {
    const cur = e.diedIn || guessPlace(e), dlc = D().opts.dlc;
    const opt = (v, n) => `<option value="${esc(v)}" ${v === cur ? 'selected' : ''}>${esc(n)}</option>`;
    return `<div class="field"><label for="${id}">Where did it happen? <span class="note">(their flower grows there)</span></label><select class="line" id="${id}">${CHAPTERS.filter((c) => !c.dlc || dlc).map((c) => `<optgroup label="${esc(c.t)}">${c.a.map((a) => opt('a:' + a.k, a.n)).join('')}${BATTLES.filter((b) => b.ch === c.id).map((b) => opt('b:' + b.id, `Battle: ${b.who.replace('{rival}', D().opts.rival || (G.rivals || [''])[0])}, ${b.at}`)).join('')}</optgroup>`).join('')}</select></div>`;
  }
  const graveFlower = (e) => img(A.flower(whereDied(e).f), 'flower grown', FL_NAME[whereDied(e).f]);
  function gardenHtml() {
    const list = fallen().sort((a, b) => (a.diedAt || 0) - (b.diedAt || 0)); if (!list.length) return '';
    return `<h2 class="ch"><small>A flower for everyone, from the place they fell</small>Memory garden</h2><div class="garden"><svg class="g-sky" viewBox="0 0 1000 170" preserveAspectRatio="none" aria-hidden="true"><path d="M0 170V96q120-50 270-30t260-10 250-6 220 30v90z" fill="#bfe0ae"/><path d="M0 170v-42q180-46 390-20t360-22 250 28v56z" fill="#a3d08e"/><path d="M0 170v-14q260-26 520-10t480-12v36z" fill="#8ac46f"/></svg><span class="g-sun"></span><div class="g-bed ${list.length < 7 ? 'few' : ''}">${list.map((e, i) => { const w = whereDied(e), c = TYPE_COLORS[mon(e.species).types[0]]; return `<button class="g-plot" data-plot="${esc(e.k)}" style="--d:-${(i * 1.7) % 6}s" aria-label="${esc(displayName(e))}, ${esc(FL_NAME[w.f])}">${img(A.flower(w.f), 'g-fl')}${sprite(e.species, 'g-gh', '', e.shiny)}<span class="g-tag" style="--c:${c}">${esc(displayName(e))}</span></button>`; }).join('')}</div><i class="g-bf">🦋</i></div><p class="note">Tap a flower to read or write a goodbye.</p>`;
  }
  function wireGarden(page) {
    page.querySelectorAll('[data-plot]').forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.plot, e = encOf(k), m = mon(e.species);
      modal(`<div class="gm"><div class="gm-fl"></div><div><h2>${esc(displayName(e))}</h2><p>${esc(m.name)}${e.diedLevel ? ` · Lv ${esc(e.diedLevel)}` : ''}${e.diedAt ? ` · ${fmtDate(e.diedAt)}` : ''}</p><p class="note gm-say"></p>${e.death ? `<p><i>“${esc(e.death)}”</i></p>` : ''}
        ${whereField(e, 'gm-where')}<div class="field"><label for="gm-bye">Goodbye note</label><textarea class="line" id="gm-bye" rows="4" maxlength="600" placeholder="Thank you for…">${esc(e.bye || '')}</textarea></div></div></div>`, (box) => {
        const show = () => { const w = whereDied(encOf(k)); box.querySelector('.gm-fl').innerHTML = img(A.flower(w.f), '', FL_NAME[w.f]) + sprite(e.species, '', m.name, e.shiny); const n = FL_NAME[w.f]; box.querySelector('.gm-say').textContent = `${n[0].toUpperCase() + n.slice(1)}${w.n ? ` from ${w.n}` : ''}.`; };
        show();
        box.querySelector('#gm-where').addEventListener('change', (ev) => { setEnc(k, { diedIn: ev.target.value }); show(); });
        box.querySelector('#gm-bye').addEventListener('input', (ev) => setEnc(k, { bye: ev.target.value }));
      }, () => renderPage());
    }));
  }

  /* ======================== THE TAB ======================== */
  const VIEWS = [['camp', '🏕️ Camp', 'Sit down for a while. Everyone’s here.'], ['friends', '🐾 Friendship', 'The marks your friends have left on you.'], ['stickers', '⭐ Stickers', 'Earn them on the road, stick them anywhere.'], ['cards', '🃏 Cards', 'A card for everyone, with a picture you make together.']];
  function render(page) {
    const v = VIEWS.find((x) => x[0] === K().view) || VIEWS[0];
    page.innerHTML = headHtml('Keepsakes', esc(v[2])) + `<div class="kp-tabs" role="tablist" aria-label="Keepsakes">${VIEWS.map(([id, n]) => `<button role="tab" aria-selected="${id === v[0]}" data-view="${id}">${n}</button>`).join('')}</div><div class="kp-body"></div>`;
    page.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => { if (b.dataset.view === 'friends') friendAt = null; if (b.dataset.view === 'cards') CARDS.home(); KW().view = b.dataset.view; save(); renderPage(); }));
    ({ camp: renderCamp, friends: renderFriends, stickers: renderStickers, cards: CARDS.render })[v[0]](page.querySelector('.kp-body'));
  }
  return { render, after, nickButton, coverHtml, coverArt, drawCoverArt, gardenHtml, wireGarden, graveFlower, whereField, openFriend: (k) => { friendAt = k; KW().view = 'friends'; save(); renderPage(); window.scrollTo(0, 0); }, friend: { milestones, bestFriend, markOf, PERSON } }; // friend: used by cards.js
})();
