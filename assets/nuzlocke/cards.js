/* ============================================================================
 * MEMENTO CARDS for nuzlocke-diary.html: a collectible card of every Pokémon, with your own AI picture on it.
 * ----------------------------------------------------------------------------
 * The page does everything except the picture: it writes the prompt, frames what you bring back, and lays the cards out for printing.
 * Everyone has a normal card. A full art card (the picture fills the whole card) is earned with full friendship.
 * Scene ideas live in cards-scenes.js. Like keepsakes.js it only uses the page's helpers (D, mon, caughtList…) once it is running.
 * The page calls: CARDS.render (the Cards view in Keepsakes), CARDS.after (end of renderPage), CARDS.open (go to one Pokémon's card).
 * Saved in the diary itself:
 *   on an encounter: card = { mv: move name, line, text, wear, solo, card: PICTURE, full: PICTURE }, PICTURE = { t, p, w: the scene; x, y, z: crop }
 *     cardArt / cardFull: true when that picture has been added; fullAt: when the full art card was earned
 *   diary.deck = { style, fullStyle, layout, paper, backs }
 * Pictures are in the photo store as "<diaryId>:card:<encounter>" and "<diaryId>:full:<encounter>", so backups include them.
 * ==========================================================================*/
window.CARDS = (() => {
  const S = window.CARD_SCENES;
  const W = 1000, H = 1397; // 63 × 88 mm, the usual trading card size, at about 400 dots per inch
  const at = { v: 'binder', k: null, kind: 'card', show: 'all', page: 0, leaf: 0, off: new Set() };
  const hash = (s) => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  const deck = () => D().deck || {};
  const setDeck = (patch) => { D().deck = { ...deck(), ...patch }; save(); };
  const all = () => caughtList().filter((e) => mon(e.species)).sort((a, b) => (a.met || a.created || 0) - (b.met || b.created || 0));
  const get = (k) => all().find((e) => e.k === k);
  const cardOf = (e) => e.card || {};
  const setCard = (k, patch) => setEnc(k, { card: { ...(encOf(k).card || {}), ...patch } });
  const setPic = (k, kind, patch) => setCard(k, { [kind]: { ...((encOf(k).card || {})[kind] || {}), ...patch } });
  const artFlag = (kind) => (kind === 'full' ? 'cardFull' : 'cardArt');
  const artKey = (k, kind) => `${D().id}:${kind}:${k}`;
  const callMe = (e) => e.nick || `the ${mon(e.species).name}`;
  const poss = (n) => n + '’s';
  const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);
  const upper = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  /* ======================== FULL FRIENDSHIP ======================== */
  const amieHearts = (e) => (G.amie && !rule('noAmie') ? (e.care || {}).h || 0 : 0);
  const reached = (e) => KEEP.friend.milestones(e).hearts >= 5 || amieHearts(e) >= 5;
  const unlocked = (e) => !!(e.fullAt || e.cardFull || reached(e)); // once earned, always yours
  let toastTimer = null;
  function after() {
    if (tab !== 'keepsakes') clearPrint();
    const d = D(); if (!d) return;
    const fresh = []; let slip = false;
    caughtList().forEach((e) => {
      if (!mon(e.species)) return;
      const ok = reached(e), o = encOf(e.k);
      if (ok && !o.fullAt) { o.fullAt = Date.now(); fresh.push(e); } else if (!ok && o.fullAt && !o.cardFull && Date.now() - o.fullAt < 6e5) { delete o.fullAt; slip = true; } // a slip of the finger, put right
    });
    if (fresh.length || slip) save();
    if (!fresh.length) return;
    clearTimeout(toastTimer);
    const say = () => {
      if (D() !== d || !document.getElementById('page')) return;
      if (document.querySelector('.toast, .st-toast')) { toastTimer = setTimeout(say, 1500); return; }
      const b = document.createElement('button'); b.type = 'button'; b.className = 'st-toast cd-toast';
      b.innerHTML = `<span>✨ ${fresh.length === 1 ? `<b>${esc(displayName(fresh[0]))}</b> earned a full art card` : `<b>${fresh.length} friends</b> earned full art cards`}</span>`;
      b.addEventListener('click', () => { b.remove(); if (fresh.length === 1) open(fresh[0].k, 'full'); else go(); });
      document.body.appendChild(b); setTimeout(() => b.remove(), 7000);
    };
    toastTimer = setTimeout(say, 900);
  }

  /* ======================== BEST MOVE ======================== */
  const COSTLY = /^(Explosion|Self-Destruct|Hyper Beam|Giga Impact|Frenzy Plant|Blast Burn|Hydro Cannon|Rock Wrecker|Roar of Time|Prismatic Laser|Steel Beam|Mind Blown|Dream Eater|Focus Punch|Last Resort|Synchronoise|Belch|Future Sight|Doom Desire)$/;
  /* Level-up moves it can know by now, strongest first: power × accuracy × same-type bonus × the attack stat it uses. */
  function moveList(e) {
    const st = statsOf(e.species), types = mon(e.species).types;
    const score = (x) => x.m[3] * (x.m[4] || 100) / 100 * (types.includes(x.m[1]) ? 1.5 : 1) * (x.m[2] === 'p' ? st[1] : st[3]) * (COSTLY.test(x.m[0]) ? .5 : 1);
    return learnable(e.species, myLevel(e) || 100).sort((a, b) => score(b) - score(a)).map((x) => x.m);
  }
  const allMoves = () => { const m = new Map(); [...Object.values(MOVES), ...Object.values(LMOVES)].forEach((x) => m.set(x[0].toLowerCase(), x)); return m; };
  function moveOf(e) {
    const own = (cardOf(e).mv || '').trim();
    if (own) { const m = allMoves().get(own.toLowerCase()); return m ? { n: m[0], type: m[1], pow: m[3] || 0 } : { n: own, type: mon(e.species).types[0], pow: 0 }; }
    const m = moveList(e)[0];
    return m ? { n: m[0], type: m[1], pow: m[3] } : { n: 'Moral Support', type: mon(e.species).types[0], pow: 0 };
  }
  /* The biggest battle you said this one won for you (Journey tab). */
  function battleWon(e) {
    const who = (D().journey || {}).who || {};
    return BATTLES.filter((b) => who[b.id] === e.k && D().defeated[b.id]).sort((a, b) => !!b.major - !!a.major || D().defeated[b.id] - D().defeated[a.id])[0];
  }
  const LINES = ['Best used with a shout of encouragement.', 'Practised every evening before dinner.', 'Nobody ever sees it coming twice.', 'Works even better with someone cheering.', 'The move the whole team stops to watch.', 'Learned the hard way, never forgotten.'];
  const lineDefault = (e) => { const b = battleWon(e); return b ? `Won the day against ${b.who} at ${b.at.replace(/ \(.*\)/, '')}.` : LINES[hash(e.k) % LINES.length]; };
  const textDefault = (e) => {
    if (e.state === 'dead') return e.bye && e.bye.length <= 140 ? e.bye : 'Every step of this journey still has your footprints next to mine.';
    return KEEP.friend.PERSON[e.nature] || `${e.k === 'starter' ? 'Chosen first, and first in everything since' : `Found at ${areaName(e.k)}, and part of the family ever since`}.`;
  };

  /* ======================== SCENES ======================== */
  const fill = (s, e) => upper(s.replace(/\{P\}/g, callMe(e)));
  const visited = (t) => t.pre.some((x) => D().defeated[x] || (encOf(x) || {}).status);
  /* Scenes only this Pokémon could have, from what's written in the diary. */
  function ownScenes(e, kind) {
    const out = [], big = kind === 'full', m = mon(e.species), place = areaName(e.k).replace(/ \(.*\)/, ''), met = mon((e.history || [e.species])[0]) || m, mv = moveOf(e), won = battleWon(e), bf = e.state === 'dead' ? null : KEEP.friend.bestFriend(e);
    out.push({ t: `Back to ${place}`, p: `{P} returns to ${place} in the ${G.region} region, the very place where it was first met${met !== m ? ` as a little ${met.name}` : ''}${big ? ', the whole landscape opening up behind it in golden evening light' : ''}`, w: 'stands beside it, remembering that day with a smile' });
    if (mv.n !== 'Moral Support') out.push({ t: `Showing off ${mv.n}`, p: `{P} uses its best move, ${mv.n}, at the most spectacular moment${big ? ', the energy of it sweeping right across the picture' : ''}`, w: 'calls out the move from just behind, one arm thrown forward' });
    if (won) out.push({ t: `The win over ${won.who.replace(/^Gym Leaders? /, '')}`, p: `{P} stands tired and proud in the middle of ${won.at.replace(/ \(.*\)/, '')} seconds after winning the battle against ${won.who}, dust and sparks still settling`, w: 'runs towards it with arms wide open' });
    if (bf) out.push({ t: `Best friends with ${displayName(bf)}`, p: `{P} and its best friend, ${monWho(bf)}, ${big ? 'watch the sun go down from the top of a hill, leaning against each other' : 'share one blanket and one snack'}`, w: 'takes care not to disturb them, smiling' });
    if ((e.history || []).length > 1) out.push({ t: 'Look how you’ve grown', p: `{P} looks at its reflection in still water, and the reflection shows the little ${met.name} it used to be`, w: 'kneels beside it, looking at the reflection too' });
    TOWNS.filter((t) => TOWN_SCENES[t.id] && visited(t)).forEach((t) => out.push({ t: `A day in ${t.n}`, p: `{P} explores ${TOWN_SCENES[t.id].set}, ${big ? 'seen from a high place with the whole town spread out behind it' : 'stopping to look at absolutely everything'}`, w: 'walks along with a bag of souvenirs' }));
    return out;
  }
  function scenesFor(e, kind) {
    const m = mon(e.species), mood = S.MOOD[window.KEEP_NAMES.MOOD_OF[e.nature]] || [], seed = (x) => hash(e.k + kind + x.t);
    const mix = (l) => l.slice().sort((a, b) => seed(a) - seed(b));
    const taken = new Set(all().flatMap((x) => ['card', 'full'].filter((kd) => x.k !== e.k || kd !== kind).map((kd) => (cardOf(x)[kd] || {}).t)).filter(Boolean)); // every card gets its own scene
    const size = KEEP.friend.markOf(e.species).big ? S.BIG : m.from ? [] : S.SMALL;
    const own = mix(ownScenes(e, kind)), set = e.state === 'dead' ? [...S.MEMORY[kind], ...mix(m.types.flatMap((t) => S.TYPE[t][kind]))] : mix([...m.types.flatMap((t) => S.TYPE[t][kind]), ...S.ANY[kind], ...mood, ...size]);
    const out = []; while (own.length || set.length) { out.push(...set.splice(0, 2), ...own.splice(0, 2)); }
    return out.filter((x) => !taken.has(x.t)).map((x) => ({ t: x.t, p: fill(x.p, e), w: x.w }));
  }
  const sceneOf = (e, kind) => { const c = cardOf(e)[kind]; return c && c.p != null ? c : { ...(scenesFor(e, kind)[0] || { t: '', p: '', w: '' }), ...(c || {}) }; };

  /* ======================== THE PROMPT ======================== */
  const STYLES = [
    { id: 'paint', n: 'Painted card art', p: 'Richly detailed hand-painted digital illustration with bold colour, dynamic lighting and a strong clear silhouette, like the art on a premium collectible card.' },
    ...['story', 'anime', '3d', 'photo'],
    { id: 'gouache', n: 'Vintage gouache poster', p: 'Vintage travel-poster style in flat gouache, a limited palette, big simple shapes and soft paper grain.' },
    { id: 'glass', n: 'Stained glass', p: 'In the style of a luminous stained-glass window, thick dark outlines and jewel-bright glowing colours.' },
    { id: 'clay', n: 'Handmade clay', p: 'A handmade clay stop-motion scene, visible fingerprints, miniature props and soft studio lighting.' }
  ];
  const styles = () => STYLES.map((s) => (typeof s === 'string' ? ART_STYLES.find((x) => x.id === s) : s));
  const styleId = (kind) => (kind === 'full' ? deck().fullStyle : deck().style) || (D().journey || {}).style || 'paint';
  function promptFor(e, kind) {
    const c = cardOf(e), sc = sceneOf(e, kind), m = mon(e.species), st = styles().find((s) => s.id === styleId(kind)) || styles()[0], full = kind === 'full';
    const dot = (s) => (/[.!?…]$/.test(s) ? s : s + '.');
    const out = [`Artwork for a collectible card. The star of the picture is ${monWho(e)}${e.nature ? `, ${an(e.nature)} Pokémon by nature (${NATURE_FEEL[e.nature]}), which shows in its face and pose` : ''}.`];
    if (markText(e)) out.push(KEEP_LOOK);
    if (sc.p.trim()) out.push(`Scene: ${dot(sc.p.trim())}`);
    if ((c.wear || '').trim()) out.push(`For this picture ${callMe(e)} is also wearing ${dot(c.wear.trim())}`);
    out.push(c.solo ? 'There are no people in the picture.' : `${upper(trainerWho())}${sc.w.trim() ? ` ${dot(lower(sc.w.trim()))}` : ' is there too.'} The trainer is clearly visible, but smaller or further back than the ${m.name}.`);
    if (e.shiny) out.push(`Use the correct shiny colours for ${m.name}${markText(e) ? ', apart from the features above' : ''}.`);
    out.push(st.p);
    out.push(full ? `Tall portrait picture, 5:7. The scene fills the whole picture to every edge. Keep ${callMe(e)}’s face in the upper middle, and keep the very top and the bottom third simple (sky, ground, water or shadow), because words will be printed there.`
      : `Landscape picture, 4:3. ${upper(callMe(e))} is large and in the middle, with its whole face visible.`);
    out.push('No other Pokémon appear besides the ones named. Only the picture itself: no card frame, no border, no text, no logos.');
    return out.join(' ');
  }

  /* ======================== DRAWING A CARD ======================== */
  const GLYPH = { // one simple 24 × 24 mark per type
    normal: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 4.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9z', fire: 'M12.5 2c1 4.500 6.500 6.500 6.500 12.500A7 7 0 0 1 12 22a7 7 0 0 1-7-7.300c0-3 1.800-4.700 2.600-7 1.500.7 2.400 1.800 2.700 3.300C11.800 8.800 12.800 5.500 12.500 2z', water: 'M12 2c3.600 5 6.500 8.300 6.500 12.500a6.500 6.500 0 0 1-13 0C5.500 10.300 8.400 7 12 2z',
    electric: 'M14 2 5 13.500h5.500L9 22l10-12.500h-6z', grass: 'M20 3C10 3 4 8 4 15c0 1.500.3 2.800.8 4L3 21.500l1.200 1 2.200-2.400c1 .6 2.300.9 3.600.9C17 21 20.500 14 20 3zM8 17c2-4 5-7 8.500-9-2.500 3-5 6-7 10z', ice: 'M11 2h2v5l3.500-2 1 1.700L14 8.800v1.500l1.300-.8 7-.0-7.300 3.500 6.300 3.600-1 1.700-6.300-3.600V22h-2v-7.300l-6.300 3.600-1-1.700L10 13 3.700 9.400l1-1.700L11 11.300z',
    fighting: 'M6 8a2 2 0 0 1 3-1.700A2 2 0 0 1 12.500 6 2 2 0 0 1 16 6.700 2 2 0 0 1 19 8.500V14a6 6 0 0 1-6 6h-1.500A6.500 6.500 0 0 1 5 13.500V11h7v2H8v1.200h5.500V9.500H6z', poison: 'M9 4a5.500 5.500 0 1 0 0 11A5.500 5.500 0 0 0 9 4zm8.500 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM8.500 17a2.200 2.200 0 1 0 0 4.400 2.200 2.200 0 0 0 0-4.400z', ground: 'M2 18 8.500 6l4 7 2.500-4 7 9zM2 19.500h20v1.800H2z',
    flying: 'M3 6c7 0 12 1 18 0-1 3-3 4.500-5.500 5 1 .3 2 .3 3 .2-1.500 2.300-3.500 3.300-6 3.300.6.500 1.300.8 2 .9C10.500 19 4 16 3 6z', psychic: 'M12 5c5 0 8.500 4 10 7-1.500 3-5 7-10 7S3.500 15 2 12c1.500-3 5-7 10-7zm0 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0 2.200a1.800 1.800 0 1 1 0 3.600 1.800 1.800 0 0 1 0-3.600z', bug: 'M8 3l2.500 3h3L16 3l1.500 1-2 3A4 4 0 0 1 16 9H8c0-.7.200-1.400.500-2l-2-3zM5 10.500h6.200V21C7.500 20.500 5 17 5 13zm7.800 0H19V13c0 4-2.500 7.500-6.200 8z',
    rock: 'M8 4h8l5 7-4 9H7l-4-9zm1.300 2L6 11l3 6 1.500-6z', ghost: 'M12 2.500A7.500 7.500 0 0 1 19.500 10v11l-3-2-2.200 2.300L12 19l-2.300 2.300L7.500 19l-3 2V10A7.500 7.500 0 0 1 12 2.500zM9.200 8.500a1.600 1.900 0 1 0 0 3.800 1.600 1.900 0 0 0 0-3.800zm5.600 0a1.600 1.900 0 1 0 0 3.800 1.600 1.900 0 0 0 0-3.800z', dragon: 'M12 2l3 5 6-2-3 6 3 4-6 1-3 6-3-6-6-1 3-4-3-6 6 2z', dark: 'M15.500 3A9.500 9.500 0 1 0 21 16.500 8 8 0 0 1 15.500 3z',
    steel: 'M7 3.300h10l5 8.700-5 8.700H7L2 12zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', fairy: 'M12 2c.8 5.500 4 9 10 10-6 1-9.200 4.500-10 10-.8-5.500-4-9-10-10 6-1 9.200-4.500 10-10z'
  };
  const HEART = 'M12 21C5 16 2 12.500 2 8.500A5.200 5.200 0 0 1 12 6a5.200 5.200 0 0 1 10 2.500C22 12.500 19 16 12 21z';
  const mix = (hex, to, t) => { const a = parseInt(hex.slice(1), 16), b = parseInt(to.slice(1), 16); return '#' + [16, 8, 0].map((s) => Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t).toString(16).padStart(2, '0')).join(''); };
  const dark = (c, t = .45) => mix(c, '#1a1020', t), pale = (c, t = .8) => mix(c, '#fffaf0', t);
  const NAME = (px) => `800 ${px}px "Baloo 2", sans-serif`, UI = (px, w = 800) => `${w} ${px}px Nunito, sans-serif`, HAND = (px) => `700 ${px}px Caveat, cursive`;
  let fonts = null;
  const loadFonts = () => fonts || (fonts = Promise.race([Promise.all([NAME(40), UI(40), UI(40, 700), HAND(40)].map((f) => document.fonts.load(f, 'Aé♂'))).catch(() => {}), new Promise((r) => setTimeout(r, 4000))]));
  function path(ctx, d, x, y, size, color) { ctx.save(); ctx.translate(x - size / 2, y - size / 2); ctx.scale(size / 24, size / 24); ctx.fillStyle = color; ctx.fill(new Path2D(d), 'evenodd'); ctx.restore(); }
  function badge(ctx, type, x, y, r) {
    const c = TYPE_COLORS[type], g = ctx.createRadialGradient(x - r * .4, y - r * .5, r * .1, x, y, r);
    g.addColorStop(0, mix(c, '#ffffff', .4)); g.addColorStop(1, dark(c, .12));
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = r * .12; ctx.strokeStyle = '#fff'; ctx.stroke();
    path(ctx, GLYPH[type], x, y, r * 1.25, '#fff');
  }
  function fit(ctx, s, x, y, max, font, size, color, align = 'left') { // one line, made smaller until it fits
    ctx.textAlign = align; ctx.fillStyle = color; ctx.font = font(size);
    while (ctx.measureText(s).width > max && size > 14) ctx.font = font(size -= 2);
    ctx.fillText(s, x, y); return size;
  }
  /* Up to `lines` lines, made smaller rather than cut short. Returns the height used. */
  function para(ctx, s, x, y, max, lines, font, size, color, align = 'left', lead = 1.18) {
    let l; for (;; size -= 2) { ctx.font = font(size); l = wrapLines(ctx, s, max, 99); if ((l.length <= lines && l.every((t) => ctx.measureText(t).width <= max)) || size <= 20) break; }
    ctx.textAlign = align; ctx.fillStyle = color; l.slice(0, lines).forEach((t, i) => ctx.fillText(t, x, y + i * size * lead)); return Math.min(l.length, lines) * size * lead;
  }
  const rr = (ctx, x, y, w, h, r) => roundRect(ctx, x, y, w, h, [r, r]);
  function grad(ctx, stops, x0 = 0, y0 = 0, x1 = W, y1 = H) { const g = ctx.createLinearGradient(x0, y0, x1, y1); stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c)); return g; }
  const HOLO = ['#ffd1e3', '#ffeec2', '#cff5d8', '#c5e9ff', '#dccbff', '#ffd1e3', '#ffeec2'];
  const GOLD = ['#fff3c4', '#e2b34a', '#fff1bd', '#b98322', '#ffe9a6', '#d9a63c'];
  function drawArt(ctx, a, e, kind, x, y, w, h) {
    const c = (cardOf(e)[kind] || {}), t = TYPE_COLORS[mon(e.species).types[0]];
    if (a.art) { coverDraw(ctx, a.art, x, y, w, h, c.z || 1, c.x || 0, c.y || 0); return; }
    ctx.fillStyle = grad(ctx, [mix(t, '#ffffff', .55), t, dark(t, .4)], x, y, x + w * .3, y + h); ctx.fillRect(x, y, w, h);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.translate(x + w / 2, y + h * (kind === 'full' ? .38 : .52)); ctx.fillStyle = 'rgba(255,255,255,.13)';
    for (let i = 0; i < 14; i++) { ctx.rotate(Math.PI / 7); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-w * .16, -h * 1.4); ctx.lineTo(w * .04, -h * 1.4); ctx.fill(); }
    ctx.restore();
    if (a.spr) { const z = Math.min(w, h) * .86, k = Math.min(z / a.spr.width, z / a.spr.height), cy = y + h * (kind === 'full' ? .38 : .5); ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14; ctx.imageSmoothingEnabled = a.spr.width > 150; ctx.drawImage(a.spr, x + (w - a.spr.width * k) / 2, cy - a.spr.height * k / 2, a.spr.width * k, a.spr.height * k); ctx.restore(); }
  }
  function hearts(ctx, n, x, y, size, on, off) { for (let i = 0; i < 5; i++) path(ctx, HEART, x + i * size * 1.12, y, size, i < n ? on : off); }
  function facts(e) {
    const m = mon(e.species), hist = (e.history || []).map((s) => mon(s)).filter(Boolean), prev = hist.length > 1 ? hist[hist.length - 2] : null, list = all(), lv = myLevel(e), hp = statsOf(e.species)[0], L = lv || 50;
    const base = m.key === 'shedinja' ? 1 : Math.max(10, Math.round((Math.floor((2 * hp + 31) * L / 100) + L + 10) / 10) * 10);
    const sex = e.gender === 'm' ? ' ♂' : e.gender === 'f' ? ' ♀' : '';
    return { m, lv, hp: base, small: [e.nick ? m.name + sex : 'My partner' + sex, prev ? `was ${prev.name}` : '', lv ? `Lv ${lv}` : ''].filter(Boolean).join('  ·  '), no: `${String(list.findIndex((x) => x.k === e.k) + 1).padStart(3, '0')}/${String(list.length).padStart(3, '0')}`,
      where: e.state === 'dead' ? [e.met ? fmtDate(e.met) : '', e.diedAt ? fmtDate(e.diedAt) : ''].filter(Boolean).join(' to ') : `Met at ${areaName(e.k).replace(/ \(.*\)/, '')}${e.metLevel ? `, Lv ${e.metLevel}` : ''}${e.met ? `, ${fmtDate(e.met)}` : ''}`,
      hearts: Math.max(KEEP.friend.milestones(e).hearts, amieHearts(e), e.fullAt ? 5 : 0), look: markLabel(e).split(' + ').map((x) => x.replace(/^[^\p{L}\p{N}]+/u, '')).join(' + '), line: (cardOf(e).line || '').trim() || lineDefault(e), text: (cardOf(e).text || '').trim() || textDefault(e), move: moveOf(e), owner: D().trainer ? `${poss(D().trainer)} partner` : 'My partner' };
  }
  function drawCard(ctx, e, a) {
    const f = facts(e), types = f.m.types, t = e.state === 'dead' ? mix(TYPE_COLORS[types[0]], '#9a93a8', .6) : TYPE_COLORS[types[0]], ink = '#2b1f26';
    ctx.fillStyle = e.shiny ? grad(ctx, HOLO) : grad(ctx, [mix(t, '#ffffff', .35), t, dark(t, .3), t]); ctx.fillRect(0, 0, W, H);
    rr(ctx, 40, 40, W - 80, H - 80, 36); ctx.fillStyle = grad(ctx, [pale(t, .9), pale(t, .72)], 0, 0, 0, H); ctx.fill();
    ctx.save(); ctx.clip(); ctx.globalAlpha = .09; ctx.translate(790, 1130); ctx.rotate(-.25); path(ctx, GLYPH[types[0]], 0, 0, 560, dark(t, .3)); ctx.restore();
    ctx.lineWidth = 4; ctx.strokeStyle = dark(t, .35); ctx.stroke();
    // name, HP and types
    const tx = types.length > 1 ? 178 : 108; ctx.textBaseline = 'alphabetic';
    fit(ctx, f.small, 76, 96, 560, UI, 28, dark(t, .5));
    types.forEach((ty, i) => badge(ctx, ty, W - 104 - (types.length - 1 - i) * 66, 124, 34));
    const hw = (ctx.font = NAME(72), ctx.measureText(String(f.hp)).width);
    ctx.textAlign = 'right'; ctx.fillStyle = ink; ctx.fillText(String(f.hp), W - tx + (types.length > 1 ? -36 : -46), 150); ctx.font = UI(26); ctx.fillText('HP', W - tx - hw + (types.length > 1 ? -44 : -54), 150);
    fit(ctx, displayName(e), 74, 160, W - tx - hw - 225, NAME, 78, ink);
    // picture
    ctx.save(); ctx.shadowColor = 'rgba(40,20,40,.35)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 8; ctx.fillStyle = '#fff'; ctx.fillRect(66, 186, 868, 650); ctx.restore();
    ctx.fillStyle = e.shiny ? grad(ctx, HOLO, 66, 186, 934, 836) : grad(ctx, GOLD, 66, 186, 934, 836); ctx.fillRect(66, 186, 868, 650);
    ctx.save(); ctx.beginPath(); ctx.rect(78, 198, 844, 626); ctx.clip(); drawArt(ctx, a, e, 'card', 78, 198, 844, 626); if (e.state === 'dead' && !a.art) { ctx.fillStyle = 'rgba(120,110,135,.35)'; ctx.fillRect(78, 198, 844, 626); } ctx.restore();
    // where you met
    ctx.beginPath(); ctx.moveTo(120, 812); ctx.lineTo(904, 812); ctx.lineTo(880, 862); ctx.lineTo(96, 862); ctx.closePath(); ctx.fillStyle = dark(t, .5); ctx.fill();
    fit(ctx, e.state === 'dead' ? `In loving memory${f.where ? '  ·  ' + f.where : ''}` : f.where, W / 2, 847, 720, UI, 28, '#fff', 'center');
    // best move
    badge(ctx, f.move.type, 112, 936, 36);
    const pow = f.move.pow ? String(f.move.pow) : '♡', pw = (ctx.font = NAME(68), ctx.measureText(pow).width);
    if (f.move.pow) { ctx.textAlign = 'right'; ctx.fillStyle = ink; ctx.fillText(pow, 922, 960); } else path(ctx, HEART, 890, 936, 58, '#d9486f');
    fit(ctx, f.move.n, 168, 955, 730 - pw, NAME, 58, ink);
    para(ctx, f.line, 78, 1014, 844, 2, (px) => UI(px, 700), 33, mix(ink, '#ffffff', .15));
    ctx.fillStyle = dark(t, .35); ctx.globalAlpha = .45; ctx.fillRect(78, 1080, 844, 3); ctx.globalAlpha = 1;
    // little facts
    const days = e.met ? Math.floor(((e.state === 'dead' && e.diedAt) || Date.now()) / 864e5 - e.met / 864e5) : 0, g = Math.max(0, (f.lv || 0) - (parseInt(e.metLevel, 10) || f.lv || 0)), cols = [['Nature', e.nature || 'Mystery'], ['Together', g ? `${g} level${g === 1 ? '' : 's'}` : days > 0 ? `${days} day${days === 1 ? '' : 's'}` : 'Just met'], ['Look', f.look || (e.shiny ? 'Shiny!' : 'Naturally lovely')]];
    cols.forEach(([h, v], i) => { const x = 78 + [0, 230, 470][i]; ctx.textAlign = 'left'; ctx.font = UI(21); ctx.fillStyle = dark(t, .4); ctx.fillText(h.toUpperCase(), x, 1118); fit(ctx, v, x, 1155, [210, 220, 372][i], UI, 32, ink); });
    // flavour
    rr(ctx, 70, 1180, 860, 108, 16); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill();
    ctx.font = HAND(42); const one = wrapLines(ctx, f.text, 800, 9).length < 2; para(ctx, f.text, W / 2, one ? 1247 : 1223, 800, 2, HAND, 42, ink, 'center', 1.05);
    fit(ctx, f.owner, 78, 1334, 330, UI, 25, dark(t, .5)); hearts(ctx, f.hearts, 434, 1326, 29, '#d9486f', 'rgba(60,30,50,.2)'); fit(ctx, `${f.no}${e.shiny ? '  ✦' : ''}`, 922, 1334, 260, UI, 25, dark(t, .5), 'right');
  }
  function drawFull(ctx, e, a) {
    const f = facts(e), types = f.m.types, t = TYPE_COLORS[types[0]], night = dark(t, .82);
    drawArt(ctx, a, e, 'full', 0, 0, W, H);
    const rgba = (hex, o) => hex + Math.round(o * 255).toString(16).padStart(2, '0');
    ctx.fillStyle = grad(ctx, [rgba(night, .82), rgba(night, .45), rgba(night, 0)], 0, 0, 0, 290); ctx.fillRect(0, 0, W, 290);
    ctx.fillStyle = grad(ctx, [rgba(night, 0), rgba(night, .62), rgba(night, .86), rgba(night, .93)], 0, 860, 0, H); ctx.fillRect(0, 860, W, H - 860);
    // foil edge
    ctx.fillStyle = e.shiny ? grad(ctx, HOLO) : grad(ctx, GOLD); ctx.beginPath(); ctx.rect(0, 0, W, H); const p = new Path2D(); p.rect(0, 0, W, H); p.roundRect(30, 30, W - 60, H - 60, 40); ctx.fill(p, 'evenodd');
    rr(ctx, 40, 40, W - 80, H - 80, 32); ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.stroke();
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 3; ctx.textBaseline = 'alphabetic';
    fit(ctx, f.small, 82, 106, 560, UI, 30, '#fff');
    ctx.font = NAME(76); const hw = ctx.measureText(String(f.hp)).width, right = W - 74 - types.length * 72;
    ctx.textAlign = 'right'; ctx.fillStyle = '#fff'; ctx.fillText(String(f.hp), right - 6, 158); ctx.font = UI(28); ctx.fillText('HP', right - 16 - hw, 158);
    fit(ctx, displayName(e), 80, 180, right - hw - 195, NAME, 92, '#fff'); ctx.restore();
    types.forEach((ty, i) => badge(ctx, ty, W - 108 - (types.length - 1 - i) * 72, 130, 34));
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 2;
    if (f.move.pow) { ctx.font = NAME(76); ctx.textAlign = 'right'; ctx.fillStyle = '#fff'; ctx.fillText(String(f.move.pow), 918, 1082); } else path(ctx, HEART, 886, 1054, 62, '#ff8fb0');
    fit(ctx, f.move.n, 174, 1078, 590, NAME, 66, '#fff');
    para(ctx, f.line, 82, 1136, 836, 1, (px) => UI(px, 700), 34, 'rgba(255,255,255,.93)');
    ctx.fillStyle = grad(ctx, GOLD, 82, 0, 918, 0); ctx.fillRect(82, 1160, 836, 3);
    ctx.font = HAND(46); const one = wrapLines(ctx, f.text, 820, 9).length < 2; para(ctx, f.text, W / 2, one ? 1232 : 1210, 820, 2, HAND, 46, '#fff', 'center', 1.05);
    fit(ctx, e.state === 'dead' ? 'In loving memory' : f.owner, 82, 1326, 320, UI, 26, '#fff'); fit(ctx, `Full art  ·  ${f.no}`, 918, 1326, 300, UI, 26, '#ffe9a6', 'right'); ctx.restore();
    hearts(ctx, f.hearts, 434, 1317, 31, '#ff7fa3', 'rgba(255,255,255,.3)');
    badge(ctx, f.move.type, 118, 1056, 38);
  }
  /* The back of every card is your diary's cover. */
  async function drawBack() {
    const d = D(), ca = await coverAssets(d.cover), c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), col = d.cover.color; await loadFonts();
    x.fillStyle = col; x.fillRect(0, 0, W, H);
    if (ca.tile) { x.save(); x.globalAlpha = .28; x.scale(3, 3); x.fillStyle = x.createPattern(ca.tile, 'repeat'); x.fillRect(0, 0, W, H); x.restore(); }
    x.fillStyle = 'rgba(0,0,0,.16)'; const p = new Path2D(); p.rect(0, 0, W, H); p.roundRect(56, 56, W - 112, H - 112, 44); x.fill(p, 'evenodd');
    rr(x, 56, 56, W - 112, H - 112, 44); x.lineWidth = 6; x.strokeStyle = 'rgba(255,255,255,.7)'; x.stroke();
    x.beginPath(); x.arc(W / 2, 600, 250, 0, 7); x.fillStyle = '#fffaf0'; x.fill(); x.lineWidth = 14; x.strokeStyle = 'rgba(0,0,0,.18)'; x.stroke();
    if (ca.sticker) x.drawImage(ca.sticker, W / 2 - 170, 430, 340, 340); else path(x, HEART, W / 2, 610, 300, col);
    x.save(); x.shadowColor = 'rgba(0,0,0,.4)'; x.shadowBlur = 12; x.textBaseline = 'alphabetic'; fit(x, d.title, W / 2, 1010, 800, HAND, 110, '#fff', 'center'); fit(x, adventureOf(d), W / 2, 1080, 780, UI, 40, '#fff', 'center'); x.restore();
    return c;
  }
  const pics = {}; // sprite pictures already fetched
  const officialArt = (e) => { const id = mon(e.species).sprite, base = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/'; const key = id + (e.shiny ? 's' : ''); return pics[key] || (pics[key] = loadImg(`${base}other/official-artwork/${e.shiny ? 'shiny/' : ''}${id}.png`, true).then((i) => i || loadImg(spriteUrl(id, e.shiny), true)).then((i) => { if (!i) delete pics[key]; return i; })); };
  /* Until you add a picture, the card shows the Pokémon's own artwork. */
  let last = {}; // the picture used most recently, so typing or moving it doesn't open the file again
  async function assets(e, kind) {
    const url = e[artFlag(kind)] ? await photoUrl(artKey(e.k, kind)) : null, art = !url ? null : last.url === url ? last.art : await loadImg(url);
    if (art) last = { url, art };
    const [spr] = await Promise.all([art ? null : officialArt(e), loadFonts()]); return { art, spr };
  }
  async function draw(e, kind, width, canvas = document.createElement('canvas')) {
    const a = await assets(e, kind), c = document.createElement('canvas'), k = width / W; c.width = Math.round(width); c.height = Math.round(H * k); // drawn aside first, so a card never shows half finished
    const x = c.getContext('2d'); x.scale(k, k); x.imageSmoothingQuality = 'high'; (kind === 'full' ? drawFull : drawCard)(x, e, a);
    canvas.width = c.width; canvas.height = c.height; canvas.getContext('2d').drawImage(c, 0, 0); return canvas;
  }
  const label = (e, kind) => `${displayName(e)}’s ${kind === 'full' ? 'full art card' : 'card'}`;
  const slot = (e, kind, attrs = '') => `<canvas class="cd-img" width="250" height="349" role="img" aria-label="${esc(label(e, kind))}" data-cv="${esc(e.k)}" data-kind="${kind}" ${attrs}></canvas>`;
  /* Draws the cards in `box` as they scroll into view. */
  function paint(box, width) {
    const wait = []; let busy = false;
    const next = async () => { // one at a time with a breather between, so the page keeps scrolling smoothly
      if (busy) return; busy = true;
      while (wait.length) { const cv = wait.shift(), e = cv.isConnected && get(cv.dataset.cv); if (!e) continue; try { await draw(e, cv.dataset.kind, width, cv); cv.classList.add('ready'); } catch (err) { /* leave it blank */ } await new Promise((r) => (window.requestIdleCallback ? requestIdleCallback(r, { timeout: 120 }) : setTimeout(r, 16))); }
      busy = false;
    };
    const io = new IntersectionObserver((list) => { list.forEach((x) => { if (x.isIntersecting) { io.unobserve(x.target); wait.push(x.target); } }); next(); }, { rootMargin: '200px' });
    box.querySelectorAll('[data-cv]').forEach((c) => io.observe(c));
  }

  /* ======================== THE BINDER ======================== */
  function deckList(show) {
    const l = all().flatMap((e) => [{ e, kind: 'card' }, ...(unlocked(e) ? [{ e, kind: 'full' }] : [])]);
    return show === 'art' ? l.filter((c) => c.e[artFlag(c.kind)]) : show === 'full' ? l.filter((c) => c.kind === 'full') : show === 'team' ? l.filter((c) => c.e.state === 'team') : l;
  }
  const PER = 12;
  const FILTERS = [['all', 'Every card'], ['team', 'My party'], ['art', 'With my pictures'], ['full', 'Full art']];
  const chips = () => `<div class="kp-row" role="group" aria-label="Which cards">${FILTERS.map(([id, n]) => `<button class="kp-chip" data-show="${id}" aria-pressed="${at.show === id}">${n} <small>${deckList(id).length}</small></button>`).join('')}<span class="sp"></span>${at.v === 'binder' ? '<button class="btn small primary" data-print>🖨️ Print cards</button>' : ''}</div>`;
  const NONE = { team: 'Nobody’s in your party just now.', art: 'No pictures yet. Open a card, copy its prompt into your AI picture app, and bring the picture back.', full: 'No full art cards yet. You earn one when a Pokémon reaches five hearts on its friendship page.' };
  function renderBinder(box) {
    if (!all().length) { box.innerHTML = '<div class="empty"><span class="big">An empty binder</span>Catch someone on the Encounters page and their first card appears here.</div>'; return; }
    const found = deckList(at.show), pages = Math.max(1, Math.ceil(found.length / PER)); at.leaf = Math.min(at.leaf, pages - 1);
    const l = found.slice(at.leaf * PER, at.leaf * PER + PER); // a page at a time keeps it quick on a tablet
    box.innerHTML = `<p class="note">Everyone you catch gets a card. Tap one to give it a picture of its own. Reach full friendship and they earn a <b>full art card</b> too.</p>${chips()}
      ${l.length ? `<div class="cd-binder">${l.map(({ e, kind }) => `<button class="cd-pocket ${kind}" data-card="${esc(e.k)}" data-kind="${kind}">${slot(e, kind)}<span class="cd-cap"><b>${esc(displayName(e))}</b>${e[artFlag(kind)] ? '' : '<i>＋ add a picture</i>'}</span></button>`).join('')}</div>` : `<div class="empty">${NONE[at.show]}</div>`}
      ${pages > 1 ? `<div class="cd-leaves"><button class="btn small" data-leaf="-1" ${at.leaf ? '' : 'disabled'}>‹ Back</button><span>Page ${at.leaf + 1} of ${pages}</span><button class="btn small" data-leaf="1" ${at.leaf < pages - 1 ? '' : 'disabled'}>Next ›</button></div>` : ''}`;
    box.querySelectorAll('[data-show]').forEach((b) => b.addEventListener('click', () => { at.show = b.dataset.show; at.leaf = 0; renderBinder(box); }));
    box.querySelectorAll('[data-leaf]').forEach((b) => b.addEventListener('click', () => { at.leaf += +b.dataset.leaf; renderBinder(box); box.scrollIntoView({ block: 'start' }); }));
    box.querySelectorAll('.cd-pocket').forEach((b) => b.addEventListener('click', () => { at.v = 'make'; at.k = b.dataset.card; at.kind = b.dataset.kind; at.page = 0; render(box); window.scrollTo(0, 0); }));
    box.querySelector('[data-print]').addEventListener('click', () => { at.v = 'print'; render(box); window.scrollTo(0, 0); });
    paint(box, 400);
  }

  /* ======================== MAKING A CARD ======================== */
  function lockedHtml(e) {
    const ms = KEEP.friend.milestones(e), n = displayName(e), amie = G.amie && !rule('noAmie') && e.state !== 'dead';
    return `<div class="cd-locked"><div class="cd-back">${sprite(e.species, '', '', e.shiny)}<span aria-hidden="true">🔒</span></div><div><h3>${esc(n)}’s full art card</h3>
      <p class="fr-h big" aria-label="${ms.hearts} of 5 hearts">${'♥'.repeat(ms.hearts)}<i>${'♥'.repeat(5 - ms.hearts)}</i></p>
      ${e.state === 'dead' ? `<p>Full art cards are for friends who reached five hearts. ${esc(n)} still has their own card to remember them by.</p>` : `<p>The picture fills the whole card. ${esc(n)} earns it at full friendship: five hearts on their friendship page${amie ? ', or all five Pokémon-Amie hearts' : ''}.</p><p class="note">Hearts grow with levels gained together, badges won, days together and close calls survived.</p>`}
      <button class="btn small" data-friend>🐾 Friendship page</button></div></div>`;
  }
  function renderMaker(box) {
    const e = get(at.k), list = all(); if (!e) { at.v = 'binder'; renderBinder(box); return; }
    const kind = at.kind, i = list.findIndex((x) => x.k === e.k), n = displayName(e), open1 = kind === 'card' || unlocked(e), full = kind === 'full', has = !!e[artFlag(kind)];
    const top = `<div class="kp-row"><button class="kp-chip" data-back>← All cards</button><span class="sp"></span><button class="kp-chip" data-go="${esc(list[(i + list.length - 1) % list.length].k)}" aria-label="Previous Pokémon">‹</button><button class="kp-chip" data-go="${esc(list[(i + 1) % list.length].k)}" aria-label="Next Pokémon">›</button></div>
      <div class="cd-kinds" role="group" aria-label="Which card"><button data-kind="card" aria-pressed="${!full}">🃏 ${esc(n)}’s card</button><button data-kind="full" aria-pressed="${full}">${unlocked(e) ? '✨' : '🔒'} Full art</button></div>`;
    if (!open1) box.innerHTML = top + lockedHtml(e);
    else {
      const c = cardOf(e), sc = sceneOf(e, kind), mv = moveOf(e), moves = moveList(e), listed = moves.some((m) => m[0] === mv.n), other = !!c.mv && !listed, ideas = scenesFor(e, kind), pages = Math.max(1, Math.ceil(ideas.length / 4)), show = ideas.slice((at.page % pages) * 4, (at.page % pages) * 4 + 4), crop = c[kind] || {};
      box.innerHTML = `${top}<div class="cd-make"><div class="cd-side"><div class="cd-stage ${full ? 'full' : ''} ${e.shiny || full ? 'shine' : ''}">${slot(e, kind)}<span class="cd-foil" aria-hidden="true"></span></div>
          <div class="toolbar cd-acts"><button class="btn ${has ? '' : 'primary'}" data-up>📷 ${has ? 'Change picture' : 'Add picture'}</button><button class="btn" data-save>⬇ Save card</button>${has ? '<button class="btn small ghost" data-rm>Remove picture</button>' : ''}</div><input type="file" accept="image/*" hidden>
          ${has ? `<div class="cd-crop">${[['z', 'Zoom', 1, 3, 1], ['x', 'Left and right', -1, 1, 0], ['y', 'Up and down', -1, 1, 0]].map(([f, l, lo, hi, df]) => `<label>${l}<input type="range" min="${lo}" max="${hi}" step=".02" value="${crop[f] ?? df}" data-crop="${f}"></label>`).join('')}</div>` : ''}
        </div><div class="cd-form">
        <section><h3><span>1</span> Pick a scene</h3>
          <div class="cd-ideas">${show.map((x, j) => `<button data-idea="${j}" aria-pressed="${x.t === sc.t}"><b>${esc(x.t)}</b><span>${esc(x.p)}</span></button>`).join('')}</div>
          <button class="btn small" data-more>🎲 More ideas</button>
          <div class="field"><label for="cd-p">What’s happening <span class="note">(change anything you like)</span></label><textarea class="line" id="cd-p" rows="3" maxlength="500">${esc(sc.p)}</textarea></div>
          <label class="toggle"><input type="checkbox" id="cd-me" ${c.solo ? '' : 'checked'}> I’m in the picture too</label>
          <div class="cd-me" ${c.solo ? 'hidden' : ''}><div class="field"><label for="cd-w">What I’m doing</label><textarea class="line" id="cd-w" rows="2" maxlength="250">${esc(sc.w)}</textarea></div>
            <div class="field"><label for="cd-look">What I look like <span class="note">(the same in every picture)</span></label><input class="line" id="cd-look" maxlength="140" value="${esc((D().journey || {}).look || '')}" placeholder="e.g. a girl with curly red hair, a yellow raincoat and green trainers"></div></div></section>
        <section><h3><span>2</span> Dress them up</h3>${markFieldHtml(e)}
          <div class="field"><label for="cd-wear">Extra accessories, just for these cards</label><input class="line" id="cd-wear" maxlength="140" value="${esc(c.wear || '')}" placeholder="e.g. a flower crown"></div>
          <div class="cd-wears">${S.WEAR.slice().sort((a, b) => hash(e.k + a) - hash(e.k + b)).slice(0, 5).map((w) => `<button class="kp-chip sm" data-wear="${esc(w)}">＋ ${esc(w.replace(/^an? /, ''))}</button>`).join('')}</div></section>
        <section><h3><span>3</span> Make the picture</h3>
          <div class="field"><label for="cd-style">Art style <span class="note">(shared by all your ${full ? 'full art' : 'normal'} cards, so they match)</span></label><select class="line" id="cd-style">${styles().map((s) => `<option value="${s.id}" ${s.id === styleId(kind) ? 'selected' : ''}>${esc(s.n)}</option>`).join('')}</select></div>
          <details class="jm-prompt" open><summary>Your prompt</summary><p id="cd-prompt"></p></details>
          <div class="toolbar"><button class="btn primary" data-copy>📋 Copy prompt</button><button class="btn" data-up>📷 Add the picture</button></div>
          <p class="note">Paste it into your AI picture app, save the picture it makes, then add it here. ${full ? 'Ask for a tall picture if the app has a shape setting.' : 'Ask for a wide picture if the app has a shape setting.'}</p></section>
        <section><h3><span>4</span> The words</h3>
          <div class="form-grid"><div class="field"><label for="cd-mv">Best move</label><select class="line" id="cd-mv"><option value="">Strongest it knows${moves[0] ? ` (${esc(moves[0][0])})` : ''}</option>${moves.map((m) => `<option ${c.mv === m[0] ? 'selected' : ''} value="${esc(m[0])}">${esc(m[0])}${m[3] ? ` (${m[3]})` : ''}</option>`).join('')}<option value="*" ${other ? 'selected' : ''}>✏️ Another move…</option></select>
            <input class="line" id="cd-mv-own" ${other ? '' : 'hidden'} list="cd-mvs" maxlength="28" value="${other ? esc(c.mv) : ''}" placeholder="Type any move"><datalist id="cd-mvs">${[...allMoves().values()].map((m) => `<option value="${esc(m[0])}">`).join('')}</datalist></div>
          <div class="field"><label for="cd-line">What it’s known for</label><input class="line" id="cd-line" maxlength="90" value="${esc(c.line || '')}" placeholder="${esc(lineDefault(e))}"></div></div>
          <div class="field"><label for="cd-text">Words at the bottom</label><textarea class="line" id="cd-text" rows="2" maxlength="140" placeholder="${esc(textDefault(e))}">${esc(c.text || '')}</textarea></div>
          <p class="note">Nickname, level, nature and shiny come from <button class="link-btn" data-page>${esc(n)}’s diary page</button>.</p></section></div></div>`;
    }
    const $ = (s) => box.querySelector(s), again = () => { const y = window.scrollY; renderMaker(box); window.scrollTo(0, y); };
    $('[data-back]').addEventListener('click', () => { at.v = 'binder'; render(box); window.scrollTo(0, 0); });
    box.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => { at.k = b.dataset.go; at.page = 0; renderMaker(box); }));
    box.querySelectorAll('.cd-kinds [data-kind]').forEach((b) => b.addEventListener('click', () => { at.kind = b.dataset.kind; at.page = 0; renderMaker(box); }));
    $('[data-friend]')?.addEventListener('click', () => KEEP.openFriend(e.k));
    if (!open1) return;
    const cv = $('.cd-stage canvas'), now = () => get(e.k); let busy = false, again2 = false, timer = null;
    const redraw = async () => { if (busy) { again2 = true; return; } busy = true; try { await draw(now(), kind, 900, cv); cv.classList.add('ready'); } catch (err) { /* keep the last one */ } busy = false; if (again2) { again2 = false; redraw(); } };
    const soon = () => { clearTimeout(timer); timer = setTimeout(redraw, 200); };
    const say = () => { $('#cd-prompt').textContent = promptFor(now(), kind); };
    say(); redraw(); tilt($('.cd-stage'));
    const keepScene = (patch) => { const s = sceneOf(now(), kind); setPic(e.k, kind, { t: s.t, p: s.p, w: s.w, ...patch }); say(); };
    const show = scenesFor(e, kind), pages = Math.max(1, Math.ceil(show.length / 4)), off = (at.page % pages) * 4;
    box.querySelectorAll('[data-idea]').forEach((b) => b.addEventListener('click', () => { const x = show[off + +b.dataset.idea]; setPic(e.k, kind, x); $('#cd-p').value = x.p; $('#cd-w').value = x.w; box.querySelectorAll('[data-idea]').forEach((y) => y.setAttribute('aria-pressed', y === b)); say(); }));
    $('[data-more]').addEventListener('click', () => { at.page = (at.page + 1) % pages; again(); });
    $('#cd-p').addEventListener('input', (ev) => keepScene({ p: ev.target.value })); $('#cd-w').addEventListener('input', (ev) => keepScene({ w: ev.target.value }));
    $('#cd-me').addEventListener('change', (ev) => { setCard(e.k, { solo: !ev.target.checked }); $('.cd-me').hidden = !ev.target.checked; say(); });
    $('#cd-look').addEventListener('input', (ev) => { J().look = ev.target.value.trim(); save(); say(); });
    wireMarkField(box, e.k, () => { say(); soon(); });
    $('#cd-wear').addEventListener('input', (ev) => { setCard(e.k, { wear: ev.target.value }); say(); });
    box.querySelectorAll('[data-wear]').forEach((b) => b.addEventListener('click', () => { const el = $('#cd-wear'), v = el.value.trim(); if (v.includes(b.dataset.wear)) return; el.value = (v ? v + ' and ' : '') + b.dataset.wear; setCard(e.k, { wear: el.value }); say(); }));
    $('#cd-style').addEventListener('change', (ev) => { setDeck({ [full ? 'fullStyle' : 'style']: ev.target.value }); say(); });
    $('[data-copy]').addEventListener('click', () => { keepScene({}); copyText($('#cd-prompt').textContent, $('.jm-prompt')); });
    const setMove = (v) => { setCard(e.k, { mv: v }); soon(); say(); };
    $('#cd-mv').addEventListener('change', (ev) => { const own = ev.target.value === '*'; $('#cd-mv-own').hidden = !own; if (own) $('#cd-mv-own').focus(); setMove(own ? $('#cd-mv-own').value.trim() : ev.target.value); });
    $('#cd-mv-own').addEventListener('input', (ev) => setMove(ev.target.value.trim()));
    $('#cd-line').addEventListener('input', (ev) => { setCard(e.k, { line: ev.target.value }); soon(); }); $('#cd-text').addEventListener('input', (ev) => { setCard(e.k, { text: ev.target.value }); soon(); });
    $('[data-page]').addEventListener('click', () => openMonPage(e.k));
    box.querySelectorAll('[data-crop]').forEach((r) => r.addEventListener('input', () => { setPic(e.k, kind, { [r.dataset.crop]: +r.value }); redraw(); }));
    const file = $('input[type="file"]'), key = artKey(e.k, kind), forget = () => { if (photoUrls[key]) URL.revokeObjectURL(photoUrls[key]); delete photoUrls[key]; };
    box.querySelectorAll('[data-up]').forEach((b) => b.addEventListener('click', () => file.click()));
    file.addEventListener('change', async () => {
      const f = file.files[0]; if (!f) return;
      try { await photoDb.put(key, await shrinkImage(f)); forget(); keepScene({ x: 0, y: 0, z: 1 }); setEnc(e.k, { [artFlag(kind)]: true }); toast('What a card! ♡'); if (box.isConnected && at.v === 'make' && at.k === e.k && at.kind === kind) { renderMaker(box); $('.cd-stage').scrollIntoView({ block: 'center' }); } } catch (err) { toast('That picture could not be saved.'); }
    });
    $('[data-rm]')?.addEventListener('click', async () => { try { await photoDb.del(key); } catch (err) { /* ignore */ } forget(); setEnc(e.k, { [artFlag(kind)]: false }); again(); });
    $('[data-save]').addEventListener('click', async () => {
      try { const c = await draw(now(), kind, 1500); c.toBlob((b) => (b ? download(b, `${fileName(n)}-${full ? 'full-art' : 'card'}.png`) : toast('That card could not be saved.')), 'image/png'); } catch (err) { toast('That card could not be saved.'); }
    });
  }
  const fileName = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'pokemon';
  function download(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
  function tilt(el) { // the card leans towards the mouse, and the foil moves with it
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.addEventListener('pointermove', (ev) => { if (ev.pointerType !== 'mouse') return; const r = el.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height; el.style.cssText = `--rx:${((.5 - y) * 14).toFixed(1)}deg;--ry:${((x - .5) * 16).toFixed(1)}deg;--fx:${(x * 100).toFixed(0)}%;--fy:${(y * 100).toFixed(0)}%`; });
    ['pointerleave', 'pointercancel'].forEach((t) => el.addEventListener(t, () => { el.style.cssText = ''; }));
  }

  /* ======================== PRINTING ======================== */
  const PAPER = { a4: { n: 'A4', w: 210, h: 297, css: 'A4' }, letter: { n: 'US Letter', w: 215.9, h: 279.4, css: 'letter' } };
  const LAYOUT = { card: { n: 'Real card size, 9 to a page', w: 63, h: 88, c: 3, r: 3, px: 1000 }, big: { n: 'Large, 4 to a page', w: 88, h: 122.9, c: 2, r: 2, px: 1400 }, one: { n: 'Mini poster, 1 to a page', w: 180, h: 251.4, c: 1, r: 1, px: 2000 } };
  const cardId = (c) => c.kind + ':' + c.e.k;
  const chosen = () => deckList(at.show).filter((c) => !at.off.has(cardId(c)));
  function sheet() {
    const p = PAPER[deck().paper] || PAPER.a4, l = LAYOUT[deck().layout] || LAYOUT.card, x0 = (p.w - l.c * l.w) / 2, y0 = (p.h - l.r * l.h) / 2;
    const marks = []; // short lines outside the cards to cut along, [x, y, w, h] in mm
    for (let i = 0; i <= l.c; i++) [y0 - 5, y0 + l.r * l.h + 1].forEach((y) => marks.push([x0 + i * l.w - .1, y, .2, 4]));
    for (let i = 0; i <= l.r; i++) [x0 - 5, x0 + l.c * l.w + 1].forEach((x) => marks.push([x, y0 + i * l.h - .1, 4, .2]));
    return { p, l, marks, spot: (i, back) => { const col = i % l.c; return [x0 + (back ? l.c - 1 - col : col) * l.w, y0 + Math.floor(i / l.c) * l.h]; } }; // backs run the other way, so they line up when the paper is turned over
  }
  const jpeg = (c) => new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error('encode'))), 'image/jpeg', .93));
  /* → { sheet, images: [{ blob, w, h }], pages: [[{ i: image, x, y }]] } */
  async function makeSheets(say) {
    const cards = chosen(), s = sheet(), per = s.l.c * s.l.r, images = [], pages = [];
    let back = -1; if (deck().backs) { const c = await drawBack(); images.push({ blob: await jpeg(c), w: c.width, h: c.height }); back = 0; }
    for (let i = 0; i < cards.length; i += per) {
      const page = [];
      for (const [n, c] of cards.slice(i, i + per).entries()) { say(`Drawing card ${i + n + 1} of ${cards.length}…`); const cv = await draw(c.e, c.kind, s.l.px); images.push({ blob: await jpeg(cv), w: cv.width, h: cv.height }); const [x, y] = s.spot(n); page.push({ i: images.length - 1, x, y }); }
      pages.push(page); if (back >= 0) pages.push(page.map((_, n) => { const [x, y] = s.spot(n, true); return { i: back, x, y }; }));
    }
    return { s, images, pages };
  }
  /* A small PDF by hand: one JPEG per card, placed at its exact size in millimetres. */
  async function makePdf({ s, images, pages }) {
    const parts = [], offs = []; let len = 0; const enc = new TextEncoder(), add = (x) => { const b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); len += b.length; };
    const pt = (mm) => (mm * 72 / 25.4).toFixed(2), obj = (n, body) => { offs[n] = len; add(`${n} 0 obj\n`); body(); add('\nendobj\n'); };
    const img = (i) => 3 + i, pg = (i) => 3 + images.length + i * 2;
    add('%PDF-1.4\n'); add(new Uint8Array([37, 226, 227, 207, 211, 10]));
    obj(1, () => add('<</Type/Catalog/Pages 2 0 R/ViewerPreferences<</PrintScaling/None>>>>'));
    obj(2, () => add(`<</Type/Pages/Count ${pages.length}/Kids[${pages.map((_, i) => `${pg(i)} 0 R`).join(' ')}]>>`));
    for (const [i, im] of images.entries()) { const b = new Uint8Array(await im.blob.arrayBuffer()); obj(img(i), () => { add(`<</Type/XObject/Subtype/Image/Width ${im.w}/Height ${im.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${b.length}>>\nstream\n`); add(b); add('\nendstream'); }); }
    pages.forEach((page, i) => {
      const y = (top, h) => pt(s.p.h - top - h), used = [...new Set(page.map((c) => c.i))];
      const body = `.6 g ${s.marks.map((m) => `${pt(m[0])} ${y(m[1], m[3])} ${pt(m[2])} ${pt(m[3])} re f`).join(' ')}\n` + page.map((c) => `q ${pt(s.l.w)} 0 0 ${pt(s.l.h)} ${pt(c.x)} ${y(c.y, s.l.h)} cm /I${c.i} Do Q`).join('\n');
      obj(pg(i), () => add(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${pt(s.p.w)} ${pt(s.p.h)}]/Contents ${pg(i) + 1} 0 R/Resources<</XObject<<${used.map((u) => `/I${u} ${img(u)} 0 R`).join('')}>>>>>>`));
      obj(pg(i) + 1, () => add(`<</Length ${body.length}>>\nstream\n${body}\nendstream`));
    });
    const start = len, n = offs.length; add(`xref\n0 ${n}\n0000000000 65535 f \n${offs.slice(1).map((o) => String(o).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<</Size ${n}/Root 1 0 R>>\nstartxref\n${start}\n%%EOF`);
    return new Blob(parts, { type: 'application/pdf' });
  }
  let printUrls = [];
  function clearPrint() { document.getElementById('card-print')?.remove(); document.getElementById('card-print-css')?.remove(); document.body.classList.remove('card-printing'); printUrls.forEach((u) => URL.revokeObjectURL(u)); printUrls = []; }
  async function printNow({ s, images, pages }) {
    clearPrint(); printUrls = images.map((i) => URL.createObjectURL(i.blob));
    const css = document.createElement('style'); css.id = 'card-print-css'; css.textContent = `@page { size: ${s.p.css} portrait; margin: 0; }`; document.head.appendChild(css);
    const el = document.createElement('div'); el.id = 'card-print';
    el.innerHTML = pages.map((page) => `<div class="cp-page" style="width:${s.p.w}mm;height:${s.p.h - .5}mm">${s.marks.map((m) => `<i style="left:${m[0]}mm;top:${m[1]}mm;width:${m[2]}mm;height:${m[3]}mm"></i>`).join('')}${page.map((c) => `<img src="${printUrls[c.i]}" alt="" style="left:${c.x}mm;top:${c.y}mm;width:${s.l.w}mm;height:${s.l.h}mm">`).join('')}</div>`).join('');
    document.body.appendChild(el); document.body.classList.add('card-printing');
    await Promise.all([...el.querySelectorAll('img')].map((i) => i.decode().catch(() => {})));
    window.print(); // the sheets stay until the page next changes: some phones print a moment after this returns
  }
  function renderPrint(box) {
    const d = deck(), l = deckList(at.show), on = chosen(), s = sheet(), n = Math.ceil(on.length / (s.l.c * s.l.r));
    box.innerHTML = `<div class="kp-row"><button class="kp-chip" data-back>← All cards</button></div><h2 class="ch"><small>Tap a card to leave it out</small>Print your cards</h2>${chips()}
      <div class="cd-print"><div class="form-grid"><div class="field"><label for="cd-lay">Size</label><select class="line" id="cd-lay">${Object.entries(LAYOUT).map(([id, x]) => `<option value="${id}" ${x === s.l ? 'selected' : ''}>${x.n}</option>`).join('')}</select></div>
        <div class="field"><label for="cd-pap">Paper</label><select class="line" id="cd-pap">${Object.entries(PAPER).map(([id, x]) => `<option value="${id}" ${x === s.p ? 'selected' : ''}>${x.n}</option>`).join('')}</select></div></div>
        <label class="toggle"><input type="checkbox" id="cd-backs" ${d.backs ? 'checked' : ''}> Print backs too, with your diary’s cover on them</label>
        <div class="toolbar"><button class="btn primary" data-do="print" ${on.length ? '' : 'disabled'}>🖨️ Print</button><button class="btn" data-do="pdf" ${on.length ? '' : 'disabled'}>⬇ Save as PDF</button><span class="note cd-say" role="status">${on.length} card${on.length === 1 ? '' : 's'} on ${n} sheet${n === 1 ? '' : 's'}${d.backs ? ', both sides' : ''}</span></div>
        <p class="note">Print at 100% (“actual size”), on thick card or photo paper, then cut along the little grey marks.${d.backs ? ' Choose two-sided and “flip on long edge”.' : ''} The PDF is the one to use for a print shop.</p></div>
      ${l.length ? `<div class="cd-picks">${l.map((c) => `<button class="cd-pick" data-pick="${esc(cardId(c))}" aria-pressed="${!at.off.has(cardId(c))}">${sprite(c.e.species, '', '', c.e.shiny)}<span><b>${esc(displayName(c.e))}</b>${c.kind === 'full' ? '<i>✨ Full art</i>' : ''}${c.e[artFlag(c.kind)] ? '' : '<i>no picture yet</i>'}</span></button>`).join('')}</div>` : `<div class="empty">${NONE[at.show]}</div>`}`;
    const $ = (x) => box.querySelector(x), again = () => { const y = window.scrollY; renderPrint(box); window.scrollTo(0, y); };
    $('[data-back]').addEventListener('click', () => { at.v = 'binder'; render(box); window.scrollTo(0, 0); });
    box.querySelectorAll('[data-show]').forEach((b) => b.addEventListener('click', () => { at.show = b.dataset.show; again(); }));
    box.querySelectorAll('[data-pick]').forEach((b) => b.addEventListener('click', () => { const id = b.dataset.pick; if (at.off.has(id)) at.off.delete(id); else at.off.add(id); again(); }));
    $('#cd-lay').addEventListener('change', (ev) => { setDeck({ layout: ev.target.value }); again(); }); $('#cd-pap').addEventListener('change', (ev) => { setDeck({ paper: ev.target.value }); again(); }); $('#cd-backs').addEventListener('change', (ev) => { setDeck({ backs: ev.target.checked }); again(); });
    box.querySelectorAll('[data-do]').forEach((b) => b.addEventListener('click', async () => {
      const say = $('.cd-say'), was = say.textContent, btns = [...box.querySelectorAll('[data-do]')]; btns.forEach((x) => { x.disabled = true; });
      try { const out = await makeSheets((t) => { say.textContent = t; }); if (b.dataset.do === 'pdf') { download(await makePdf(out), `${fileName(D().title)}-cards.pdf`); toast('Your cards are ready to print ♡'); } else await printNow(out); } catch (err) { toast('Those cards could not be made. Try fewer at once.'); }
      say.textContent = was; btns.forEach((x) => { x.disabled = false; });
    }));
  }

  /* ======================== GETTING HERE ======================== */
  let seenDiary = null;
  function render(box) {
    clearPrint();
    if (seenDiary !== D().id) { seenDiary = D().id; Object.assign(at, { v: 'binder', k: null, kind: 'card', show: 'all', page: 0, leaf: 0 }); at.off.clear(); if (want) { Object.assign(at, want); } }
    want = null;
    ({ binder: renderBinder, make: renderMaker, print: renderPrint })[at.v](box);
  }
  let want = null;
  function go() { document.querySelectorAll('.modal-back').forEach((m) => m.remove()); const d = D(); d.keep = d.keep || {}; d.keep.view = 'cards'; save(); tab = 'keepsakes'; syncTabs(); renderPage(); window.scrollTo(0, 0); }
  function open(k, kind = 'card') { want = { v: 'make', k, kind, page: 0 }; Object.assign(at, want); go(); }
  const home = () => { at.v = 'binder'; };
  return { render, after, open, home, unlocked, promptFor: (k, kind) => promptFor(get(k), kind) };
})();
