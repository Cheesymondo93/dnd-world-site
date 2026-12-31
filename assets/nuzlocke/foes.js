/* Who your opponents really have, when the diary can't tell: a random first partner says nothing about what the rival took, and a
 * randomised game changes everyone.
 *
 * d.foes = { vs, team, swap }
 *   vs    which version of the rival's team to show, as in mons[].vs. Missing = worked out from your first partner.
 *   team  { battleId: [{ k, l, f }] } a whole team set by hand. f = the family it stands in for in the game's own team.
 *   swap  { rival: { family: { k, at } } } a change that carries on into that rival's battles from `at` onwards, evolving by level.
 * battleMons() passes every team through apply(), so level caps, matchups and team advice all follow. */
const FOES = (() => {
  const set = () => (D() && D().foes) || {};
  const change = (patch) => { const d = D(); d.foes = { ...(d.foes || {}), ...patch }; Object.keys(d.foes).forEach((f) => { if (d.foes[f] === undefined) delete d.foes[f]; }); Object.keys(CAVEATS).forEach((k) => delete CAVEATS[k]); save(); };
  const at = (id) => BATTLES.findIndex((b) => b.id === id);
  const nameOf = (b) => (b.who0 ? 'rival' : b.who.split(' ').pop()); // "Champion Blue" is still Blue; May or Brendan is a setting
  const vs = () => { const v = set().vs; return v && BATTLES.some((b) => b.mons.some((m) => m.vs === v)) ? v : null; };

  function grow(k, l) { // by level only: anything else is up to you
    for (;;) { const nx = (EVO_LV[k] || []).filter(([v, lv]) => lv <= l && DEX[v]); if (!nx.length) return k; k = nx[0][0]; }
  }
  /* The last four moves it would know at that level, as wild and randomised Pokémon do. */
  function make(b, k, l) {
    const own = b.mons.find((m) => m.k === k && m.l === l) || b.mons.find((m) => m.k === k);
    if (own) return { ...own, l, vs: undefined };
    return { k, l, m: [...new Set(learnable(k, l).sort((x, y) => x.l - y.l).map((x) => x.k))].slice(-4), note: 'Moves guessed from its level' };
  }
  function apply(b, mons) {
    const s = set(), team = ((s.team || {})[b.id] || []).filter((x) => DEX[x.k]);
    if (team.length) return team.map((x) => make(b, x.k, x.l));
    const sw = (s.swap || {})[nameOf(b)]; if (!sw) return mons;
    return mons.map((m) => { const x = sw[DEX[m.k][3]]; return x && DEX[x.k] && at(b.id) >= at(x.at) ? { ...make(b, grow(x.k, m.l), m.l), vs: m.vs } : m; });
  }

  /* ---------- Which starter did they take? ---------- */
  const starters = () => new Set(Object.keys(STARTER_TYPE).map((k) => DEX[k][3]));
  function versions() {
    const starts = starters(), out = {};
    BATTLES.filter((b) => b.kind === 'rival').forEach((b) => b.mons.forEach((m) => {
      if (!m.vs || (!starts.has(DEX[m.k][3]) && !G.rivalPath)) return;
      const o = out[m.vs] = out[m.vs] || {}; const x = o[nameOf(b)] = o[nameOf(b)] || { who: b.who, b, ks: [] }; if (x.b === b) x.ks.push(m.k);
    }));
    return Object.entries(out).map(([v, o]) => { const l = Object.values(o); return [v, G.rivalPath ? `Eevee became ${titleCase(v)}` : l.map((x) => listOf(x.ks.map((k) => { const y = v === vs() && ((set().swap || {})[nameOf(x.b)] || {})[DEX[k][3]]; return y && DEX[y.k] ? `${mon(y.k).name}, in place of ${mon(k).name}` : mon(k).name; })) + (l.length > 1 ? ` (${x.who})` : '')).join(', ')]; });
  }
  function panel() {
    const vers = versions(), cur = vs(); if (vers.length < 2) return '';
    const auto = !cur && !rivalKey();
    return `<section class="foe-panel ${auto ? 'ask' : ''}"><label class="toggle"><b>Your rival has</b> <select class="line" id="foe-vs" style="width:auto"><option value="">${G.rivalPath ? 'Work it out from our battles' : 'Work it out from my first partner'}</option>${vers.map(([v, t]) => `<option value="${esc(v)}" ${cur === v ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>
      <p class="note">${auto && !G.rivalPath ? 'I can’t tell from your first partner, so every version is shown until you choose. ' : ''}Someone else entirely? Tap “Change this team” on a rival battle.</p></section>`;
  }
  /* Choosing a version puts that starter back wherever you'd swapped it for someone else; your other changes stay. */
  function choose(v) {
    const s = set(), starts = starters(), patch = { vs: v || undefined };
    if (v) {
      patch.swap = Object.fromEntries(Object.entries(s.swap || {}).map(([w, o]) => [w, Object.fromEntries(Object.entries(o).filter(([f]) => !starts.has(+f)))]));
      patch.team = Object.fromEntries(Object.entries(s.team || {}).map(([id, rows]) => {
        const b = BATTLES.find((x) => x.id === id), own = b && b.mons.find((m) => m.vs === v && starts.has(DEX[m.k][3]));
        return [id, own ? rows.map((x) => (starts.has(x.f) ? { k: own.k, l: own.l, f: DEX[own.k][3] } : x)) : rows];
      }));
    }
    change(patch);
  }
  const canEdit = (b) => b.kind === 'rival' || b.mons.some((m) => m.vs) || RANDOM.on() || edited(b);
  const edited = (b) => !!((set().team || {})[b.id] || Object.values((set().swap || {})[nameOf(b)] || {}).some((x) => at(b.id) >= at(x.at)));
  const button = (b) => (canEdit(b) ? `<div class="foe-edit"><button class="btn small ghost" data-foe="${esc(b.id)}">✏️ Change this team</button>${edited(b) ? '<span class="tag">Set by you</span>' : ''}</div>` : '');

  /* ---------- Setting a team by hand ---------- */
  function edit(id) {
    const b = BATTLES.find((x) => x.id === id), known = rivalKey(), first = known || (b.mons.find((m) => m.vs) || {}).vs;
    const game = b.mons.filter((m) => !m.vs || m.vs === first), saved = (set().team || {})[id];
    let rows = saved ? saved.filter((x) => DEX[x.k]).map((x) => ({ ...x })) : apply(b, game).map((m, i) => ({ k: m.k, l: m.l, f: DEX[game[i].k][3] }));
    const start = rows.map((r) => ({ ...r })), later = BATTLES.filter((x) => nameOf(x) === nameOf(b) && at(x.id) > at(id));
    let open = -1; // the row being changed, or rows.length for a new one
    modal(`<h2>${esc(b.who)}’s team</h2><p class="note">${esc(b.at)}. Tap a Pokémon to swap it for the one you met.</p><div id="foe-rows"></div>
      ${later.length ? `<label class="toggle foe-carry"><input type="checkbox" id="foe-carry" checked> Use my swaps in their later battles too, evolving as levels rise</label>` : ''}
      <div class="toolbar"><button class="btn primary" id="foe-save">Save team</button>${edited(b) ? '<button class="btn ghost" id="foe-reset">Back to the game’s own team</button>' : ''}</div>`, (box, close) => {
      const list = box.querySelector('#foe-rows');
      const all = Object.keys(DEX).filter(RANDOM.exists).sort((x, y) => DEX[x][5] - DEX[y][5]);
      const found = (q) => { const t = q.trim().toLowerCase(), hit = t ? all.filter((k) => DEX[k][0].toLowerCase().includes(t) || String(DEX[k][5]) === t) : []; return hit.slice(0, 24).map((k) => `<button class="pk" data-to="${k}">${sprite(k, '', '')}<span class="pkn">${esc(DEX[k][0])}</span></button>`).join('') || `<p class="note" style="grid-column:1/-1">${t ? 'Nobody by that name in this game.' : 'Type a name or Pokédex number.'}</p>`; };
      const draw = () => {
        const find = '<div class="foe-find"><input class="line" type="search" placeholder="Name or number…" autocomplete="off" aria-label="Find a Pokémon"><div class="picker-grid"></div></div>';
        list.innerHTML = rows.map((r, i) => `<div class="foe-row"><button class="foe-who" data-open="${i}" aria-expanded="${open === i}">${sprite(r.k, '', '')}<b>${esc(DEX[r.k][0])}</b><small>Change</small></button>
          <label>Lv <input class="line" type="number" inputmode="numeric" min="1" max="100" value="${r.l}" data-lv="${i}" aria-label="Level of ${esc(DEX[r.k][0])}"></label>${rows.length > 1 ? `<button class="btn small ghost" data-drop="${i}" aria-label="Remove ${esc(DEX[r.k][0])}">Remove</button>` : ''}</div>${open === i ? find : ''}`).join('')
          + (rows.length < 6 ? (open === rows.length ? find : '<button class="btn small" data-open="new">+ Add a Pokémon</button>') : '');
        const q = list.querySelector('.foe-find input'); if (!q) return;
        const grid = list.querySelector('.picker-grid'), show = () => { grid.innerHTML = found(q.value); }; show(); q.addEventListener('input', show); q.focus();
      };
      draw();
      list.addEventListener('input', (ev) => { const i = ev.target.dataset.lv; if (i !== undefined) rows[i].l = Math.max(1, Math.min(100, parseInt(ev.target.value, 10) || 1)); });
      list.addEventListener('click', (ev) => {
        const o = ev.target.closest('[data-open]'), x = ev.target.closest('[data-drop]'), t = ev.target.closest('[data-to]');
        if (o) { const i = o.dataset.open === 'new' ? rows.length : +o.dataset.open; open = open === i ? -1 : i; } else if (x) { rows.splice(+x.dataset.drop, 1); open = -1; }
        else if (t) { if (rows[open]) rows[open].k = t.dataset.to; else rows.push({ k: t.dataset.to, l: Math.max(...rows.map((r) => r.l)) }); open = -1; } else return;
        draw();
      });
      box.querySelector('#foe-save').addEventListener('click', () => {
        const s = set(), patch = { team: { ...(s.team || {}), [id]: rows } }, who = nameOf(b);
        if (box.querySelector('#foe-carry')?.checked) {
          const sw = { ...((s.swap || {})[who] || {}) };
          rows.forEach((r) => { const was = start.find((x) => x.f === r.f); if (r.f && was && was.k !== r.k) sw[r.f] = { k: r.k, at: id }; });
          if (Object.keys(sw).length) patch.swap = { ...(s.swap || {}), [who]: sw };
        }
        if (!known && first && !G.rivalPath) patch.vs = first; // later battles then show one version, not all three
        change(patch); close(); renderPage(); toast(`${b.who}’s team saved`);
      });
      box.querySelector('#foe-reset')?.addEventListener('click', () => {
        const s = set(), team = { ...(s.team || {}) }, swap = { ...(s.swap || {}) }; delete team[id];
        const mine = Object.fromEntries(Object.entries(swap[nameOf(b)] || {}).filter(([, x]) => at(x.at) > at(id))); if (Object.keys(mine).length) swap[nameOf(b)] = mine; else delete swap[nameOf(b)];
        change({ team, swap }); close(); renderPage(); toast(`${b.who} has the game’s own team again`);
      });
    });
  }
  document.addEventListener('click', (ev) => { const x = ev.target.closest('[data-foe]'); if (x) edit(x.dataset.foe); });
  document.addEventListener('change', (ev) => { if (ev.target.id === 'foe-vs') { choose(ev.target.value); renderPage(); document.getElementById('foe-vs')?.focus({ preventScroll: true }); } });
  return { vs, apply, panel, button, edited };
})();
