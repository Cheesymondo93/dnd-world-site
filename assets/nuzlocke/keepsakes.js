/* ============================================================================
 * KEEPSAKES for nuzlocke-diary.html: nickname helper, friendship pages and the
 * memory garden.
 * ----------------------------------------------------------------------------
 * Loaded before the page's own script; it only uses that script's helpers (D, encOf, caughtList, modal…) once it is running.
 * The page calls: KEEP.render (Keepsakes tab), KEEP.nickButton, KEEP.gardenHtml / wireGarden / graveFlower (Memorial tab),
 * KEEP.whereField (goodbye window).
 * Saved in the diary itself:
 *   diary.keep = { hand: paint colour }. Diaries from version 51 can also hold got, st, pages, view, time and all, from the
 *   sticker book and camp that were taken out in version 53. Nothing reads them now.
 *   on an encounter: bff (chosen best friend), bye (goodbye note), close (close calls survived), diedIn ('a:<area>' or 'b:<battle>')
 * ==========================================================================*/
window.KEEP = (() => {
  const A = window.KEEP_ART, MARKS_OF = window.KEEP_MARKS, NAMES = window.KEEP_NAMES;
  const K = () => { const d = D(); return d.keep || {}; };                         // read only: never changes the diary
  const KW = () => { const d = D(); d.keep = d.keep || {}; return d.keep; };       // about to write
  const hash = (s) => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  const pick = (list, seed) => list[hash(seed) % list.length];
  const img = (svg, cls = '', alt = '') => `<img class="${cls}" src="${A.uri(svg)}" alt="${esc(alt)}" draggable="false">`;
  /* The drawings use SVG filters, which a tablet repaints slowly on every scroll. Swap each one for a flat picture, made once and reused. */
  const flat = new Map();
  function flatten(box) {
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    box.querySelectorAll('img[src^="data:image/svg"]').forEach((el) => {
      const uri = el.src, w = Math.ceil((el.offsetWidth || 120) * dpr / 40) * 40, key = w + uri;
      if (!flat.has(key)) flat.set(key, loadImg(uri).then((im) => new Promise((ok) => {
        if (!im) { ok(''); return; }
        const c = document.createElement('canvas'); c.width = w; c.height = Math.round(w * im.naturalHeight / im.naturalWidth);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); c.toBlob((b) => ok(b ? URL.createObjectURL(b) : ''));
      })).catch(() => '')); // if the browser won't do it, the drawing itself stays
      flat.get(key).then((url) => { if (url && el.isConnected && el.src === uri) el.src = url; });
    });
  }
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
  /* Every name this Pokémon could still have: not used in any diary, right for its sex, and short enough (10 letters before generation 6, then 12). */
  function namesLeft(e) {
    const used = usedNames(), max = G.gen < 6 ? 10 : 12;
    return namePool().filter((x) => x.n.length <= max && !used.has(x.n.toLowerCase()) && !(nick.sex && e.gender && x.sex && x.sex !== e.gender));
  }
  function suggest(e, count, skip) {
    const m = mon(e.species), mood = nick.nature && e.nature ? NAMES.MOOD_OF[e.nature] : '', seen = new Set(), res = [];
    const scored = namesLeft(e).filter((x) => !skip.has(x.n)).map((x) => {
      const type = m.types.find((t) => x.tags.includes(t)), md = mood && x.tags.includes(mood);
      // names for its type always come first, with its nature deciding which of those lead;
      // whole-language lists only make sense when the word fits; themed lists can surprise you
      return { ...x, type, md, score: Math.random() * 2.2 + (type ? 4.5 : 0) + (md ? 2 : 0) + (nick.sex && e.gender && x.sex === e.gender ? .7 : 0) - (x.word ? (type || md ? (nick.theme === 'any' ? .5 : 0) : 9) : 0) };
    }).sort((a, b) => b.score - a.score);
    for (const x of scored) { const id = x.n.toLowerCase(); if (seen.has(id)) continue; seen.add(id); res.push(x); if (res.length >= count) break; }
    return res;
  }
  const leftText = (e, m) => {
    const left = namesLeft(e), n = (t) => new Set(left.filter((x) => x.tags.includes(t)).map((x) => x.n.toLowerCase())).size;
    return `Still to use here: ${m.types.map((t) => `<b>${n(t)}</b> ${titleCase(t)}`).join(' and ')} names.`;
  };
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
          <p class="note nh-left">${leftText(e, m)}</p>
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
    [1, 4, 8].forEach((n) => M.push([won >= n, '🏅', n === 1 ? `First ${badgeWord(1)} together` : `${n} ${badgeWord(n)} together`]));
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
    flatten(box);
    box.querySelectorAll('[data-fr]').forEach((b) => b.addEventListener('click', () => { friendAt = b.dataset.fr; renderFriends(box); window.scrollTo({ top: 0 }); }));
  }
  function renderFriend(box, list) {
    const e = list.find((x) => x.k === friendAt), m = mon(e.species), name = displayName(e), i = list.indexOf(e), bf = e.state === 'dead' ? null : bestFriend(e), ms = milestones(e);
    const small = marksOf(e).some((x) => !x.big), pals = living().filter((x) => x.k !== e.k);
    box.innerHTML = `<div class="kp-row"><button class="kp-chip" data-back>← Everyone</button><span class="sp"></span><button class="kp-chip" data-go="${esc(list[(i + list.length - 1) % list.length].k)}" aria-label="Previous friend">‹</button><button class="kp-chip" data-go="${esc(list[(i + 1) % list.length].k)}" aria-label="Next friend">›</button></div>
      <article class="fp">
        <header class="fp-h">${sprite(e.species, 'fp-spr', m.name, e.shiny)}<div><h2>${esc(name)}</h2><p>${esc(m.name)}${e.gender ? (e.gender === 'm' ? ' ♂' : ' ♀') : ''}${lv(e) ? ' · Lv ' + lv(e) : ''}</p><p class="fr-h big" aria-label="${ms.hearts} of 5 hearts">${'♥'.repeat(ms.hearts)}<i>${'♥'.repeat(5 - ms.hearts)}</i></p></div></header>
        <div class="b-friend">${marksHtml(e)}</div>
        ${small ? `<div class="fp-paint"><span>My paint</span>${HANDS.map((c) => `<button style="--c:${c}" data-hand="${c}" aria-label="Paint colour ${c}" aria-pressed="${(K().hand || HANDS[0]) === c}"></button>`).join('')}</div>` : ''}
        <div class="fp-cols"><section><h3>What they’re like</h3><p>${e.nature ? `<b>${esc(e.nature)}.</b> ${esc(PERSON[e.nature] || '')}` : 'Still finding out! Set their nature and you’ll see.'}</p>
            ${e.nature ? '' : `<select class="line" data-nature aria-label="Nature"><option value="">Choose a nature…</option>${NATURES.map((n) => `<option>${n}</option>`).join('')}</select>`}
            ${e.state === 'dead' ? (e.bye ? `<h3>Goodbye</h3><p class="fp-bye">${esc(e.bye)}</p>` : '') : `<h3>Best friend</h3>${bf ? `<div class="fp-bf">${sprite(bf.species, '', mon(bf.species).name, bf.shiny)}<div><b>${esc(displayName(bf))}</b><p>${esc(pick([`${name} saves them the best bit of lunch.`, 'They share a blanket on cold nights.', 'They race to every signpost.', `${displayName(bf)} laughs at all of ${poss(name)} jokes.`, 'You can’t tell them off separately.', 'They watch the stars together.', 'They have a secret handshake.'], [e.k, bf.k].sort().join()))}</p></div></div><select class="line" data-bff aria-label="Best friend"><option value="">Choose for me</option>${pals.map((x) => `<option value="${esc(x.k)}" ${e.bff === x.k ? 'selected' : ''}>${esc(displayName(x))}</option>`).join('')}</select>` : '<p>Waiting for a second friend to come along.</p>'}`}
          </section><section><h3>Our story so far</h3><ul class="fp-ms">${ms.done.map(([, ic, t]) => `<li><span>${ic}</span>${esc(t)}</li>`).join('')}${ms.next.map(([, ic, t]) => `<li class="next"><span>${ic}</span>${esc(t)}</li>`).join('')}</ul>
            <div class="toolbar">${e.state === 'dead' ? '' : `<button class="btn small" data-close>🩹 That was close!</button>${e.close ? '<button class="link-btn" data-unclose>take one back</button>' : ''}`}<button class="btn small" data-cards>${CARDS.unlocked(e) ? '✨ Full art card' : '🃏 Their card'}</button><button class="btn small ghost" data-page>Diary page</button></div></section></div>
      </article>`;
    flatten(box);
    const again = () => renderFriends(box);
    box.querySelector('[data-back]').addEventListener('click', () => { friendAt = null; again(); });
    box.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => { friendAt = b.dataset.go; again(); }));
    box.querySelectorAll('[data-hand]').forEach((b) => b.addEventListener('click', () => { KW().hand = b.dataset.hand; save(); again(); }));
    box.querySelector('[data-nature]')?.addEventListener('change', (ev) => { setEnc(e.k, { nature: ev.target.value }); again(); });
    box.querySelector('[data-bff]')?.addEventListener('change', (ev) => { setEnc(e.k, { bff: ev.target.value }); again(); });
    box.querySelector('[data-close]')?.addEventListener('click', () => { setEnc(e.k, { close: (e.close || 0) + 1 }); toast(`Phew! Well done, ${name}.`); again(); });
    box.querySelector('[data-unclose]')?.addEventListener('click', () => { setEnc(e.k, { close: e.close - 1 }); again(); });
    box.querySelector('[data-page]').addEventListener('click', () => openMonPage(e.k));
    box.querySelector('[data-cards]').addEventListener('click', () => CARDS.open(e.k, CARDS.unlocked(e) ? 'full' : 'card'));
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
    if (String(v).startsWith('a:')) { const a = CHAPTERS.flatMap((c) => c.a).find((x) => x.k === id); return a ? { n: a.n.replace(/ \(.*\)/, ''), f: id === 'starter' ? 'daisy' : a.f || AREA_FL[id] || 'forgetmenot' } : null; }
    const b = BATTLES.find((x) => x.id === id); if (!b) return null;
    const at = b.at.replace(/^the /, ''), area = CHAPTERS.flatMap((c) => c.a).filter((x) => at.includes(x.n)).sort((x, y) => y.n.length - x.n.length)[0];
    return { n: b.at.replace(/ \(.*\)/, ''), f: (b.badge && FL_TYPE[b.type]) || (area && (area.f || AREA_FL[area.k])) || FL_TYPE[b.type] || pick(FL_CHAP, b.at) };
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
  const VIEWS = [['friends', '🐾 Friendship', 'The marks your friends have left on you.'], ['cards', '🃏 Cards', 'A card for everyone, with a picture you make together.']];
  function render(page) {
    const v = VIEWS.find((x) => x[0] === K().view) || VIEWS[0];
    page.innerHTML = headHtml('Keepsakes', esc(v[2])) + `<div class="kp-tabs" role="tablist" aria-label="Keepsakes">${VIEWS.map(([id, n]) => `<button role="tab" aria-selected="${id === v[0]}" data-view="${id}">${n}</button>`).join('')}</div><div class="kp-body"></div>`;
    page.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => { if (b.dataset.view === 'friends') friendAt = null; else CARDS.home(); KW().view = b.dataset.view; save(); renderPage(); }));
    ({ friends: renderFriends, cards: CARDS.render })[v[0]](page.querySelector('.kp-body'));
  }
  const openFriend = (k) => { friendAt = k; KW().view = 'friends'; save(); renderPage(); window.scrollTo(0, 0); };
  return { render, nickButton, gardenHtml, wireGarden, graveFlower, whereField, openFriend, friend: { milestones, bestFriend, markOf, PERSON } }; // friend: used by cards.js
})();
