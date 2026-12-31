/* Randomised encounters: each area rolls a random Pokémon, shown with its National Pokédex number, in place of the wild ones.
 *
 * d.rand = { on, gen, wild, fair, trio, rolls }: gen 0 = every generation up to the game's own, or 1-9 for just that one; wild = only those you can
 * catch (or evolve) in this game; fair = matched to each area's wild levels; trio = the first partner has two evolutions ahead of it, like the
 * usual ones (both on unless switched off); rolls[areaKey] = species key. Rolls stay put until rolled again, and are inside the diary, so undo and
 * backups cover them.
 * Every roll exists in the game being played. A game's DEX only lists Pokémon it has, except Sword and Shield's, which list all 898. */
const RANDOM = (() => {
  const GENS = [[1, 151, 'Kanto'], [152, 251, 'Johto'], [252, 386, 'Hoenn'], [387, 493, 'Sinnoh'], [494, 649, 'Unova'], [650, 721, 'Kalos'], [722, 809, 'Alola'], [810, 905, 'Galar and Hisui'], [906, 1025, 'Paldea']];
  /* Not in Sword and Shield, even with both expansions (PKHeX's personal_swsh, IsPresentInGame off). */
  const NOT_GALAR = '13-24,46-49,56-57,69-71,74-76,84-89,96-97,100-101,152-162,165-168,179-181,187-193,198,200-201,203-205,207,209-210,216-219,228-229,231-232,234-235,261-262,265-269,276-277,283-289,296-297,299-301,307-308,311-314,316-317,322-323,325-327,331-332,335-336,351-354,357-358,366-368,370,386-402,408-414,417-419,424,429-433,441,455-457,469,472,476,489-493,495-505,511-516,522-523,540-542,580-581,585-586,594,602-604,648,650-658,664-673,676,720,731-735,739-741,774-775,779'
    .split(',').map((r) => r.split('-').map(Number));
  /* Forms you can't catch or keep: battle-only ones, fusions, and the two partners of Let's Go. */
  const NOT_A_CATCH = /-(primal|school|ultra|dusk|dawn|starter)$/;
  const NONE = {};
  const set = () => D().rand || NONE;
  const on = () => !!set().on;
  const change = (patch) => { const d = D(); d.rand = { ...(d.rand || { gen: 0, rolls: {} }), ...patch }; save(); };
  const rollOf = (k) => { const r = (set().rolls || {})[k]; return r && DEX[r] ? r : null; };
  const exists = (k) => !NOT_A_CATCH.test(k) && !(['sword', 'shield'].includes(G.id) && NOT_GALAR.some(([a, b = a]) => DEX[k][5] >= a && DEX[k][5] <= b));
  const inGen = (k, g) => !g || (DEX[k][5] >= GENS[g - 1][0] && DEX[k][5] <= GENS[g - 1][1]);
  const pool = (gen = set().gen, wild = set().wild) => Object.keys(DEX).filter((k) => exists(k) && inGen(k, gen) && (!wild || Guide.obtainable(k)));
  const count = (ks) => new Set(ks.map((k) => DEX[k][5])).size;
  const no = (k) => 'No. ' + String(DEX[k][5]).padStart(3, '0');

  /* ---------- One type ---------- */
  const evosOf = (k) => (EVOS[k] || []).filter((v) => exists(v) && !(EVO_HOW[v] && EVO_HOW[v].x));
  const hasType = (k) => mon(k).types.includes(D().monoType);
  /* Who it has the diary's one type as: itself, or the first evolution that gains it. */
  const typedAs = (k) => (hasType(k) ? k : evosOf(k).map(typedAs).find(Boolean) || null);
  const typeOk = (k) => !rule('mono') || (on() ? !!typedAs(k) : hasType(k));

  /* ---------- Fair for the area ---------- */
  const evosAhead = (k) => Math.max(0, ...evosOf(k).map((v) => 1 + evosAhead(v)));
  const evoLv = (k) => ((EVO_LV[DEX[k][4]] || []).find((x) => x[0] === k) || [])[1] || 0;
  /* The lowest level someone this strong should turn up at. Evolving by level says it outright; everyone else goes by base stats:
   * 390 in all (a Sentret evolving, a Growlithe) from about Lv 10, 480 from 25, 540 from 35, the big legendaries from 55. */
  function fromLv(k) {
    const own = evoLv(k), from = DEX[k][4]; if (own) return Math.max(own, DEX[from] ? fromLv(from) : 0);
    const total = statsOf(k).reduce((x, y) => x + y, 0);
    return Math.max(1, Math.round((total - 330) / 6), from && DEX[from] ? fromLv(from) : 0);
  }
  const WET = ['fish', 'water', 'dive'], ODD = ['gift', 'strong', 'swarm', 'radar', 'radio', 'grotto', 'static', 'rustle', 'dexnav', 'rift', 'sos', 'rare', 'weather'];
  const span = (g) => { const n = (String(g.lv).match(/\d+/g) || []).map(Number); return n.length ? [Math.min(...n), Math.max(...n)] : null; };
  /* The level of an area's ordinary wild Pokémon that you can reach. Fishing spots can be far weaker than the road that leads
   * to them, so those go by the last walkable area before them when that's higher. */
  function levels(k) {
    let land = null, wet = null;
    for (const a of allAreas()) {
      if (a.custom) continue;
      const here = a.k === k, gs = (a.g || []).filter(span), open = gs.filter((g) => !lockOf(g)), use = open.length ? open : gs;
      const walk = use.filter((g) => !WET.includes(g.m) && !ODD.includes(g.m)).map(span), swim = use.filter((g) => WET.includes(g.m)).map(span), rest = use.map(span);
      if (walk.length && a.k !== 'starter') { const lv = [Math.min(...walk.map((x) => x[0])), Math.max(...walk.map((x) => x[1]))]; if (here) return lv; land = lv; }
      if (!here) continue;
      if (!gs.length) return a.o === 'dlc' ? [60, 60] : land || [5, 5]; // Galar's expansion areas have no levels here; they grow to about 60
      wet = (swim.length ? swim : rest).sort((x, y) => x[1] - y[1])[0];
      return swim.length && land && land[1] > wet[1] ? land : wet;
    }
    return land || [5, 5];
  }
  const TRIO_NO = [789]; // Cosmog has two evolutions, but grows into a legendary
  /* Filters to try in turn, fairest first. */
  function fairSteps(a) {
    const s = set(), base = a.base || a.k;
    if (base === 'starter' && s.trio !== false) {
      const young = (k) => (!DEX[k][4] || !DEX[DEX[k][4]]) && !TRIO_NO.includes(DEX[k][5]);
      return [(k) => young(k) && evosAhead(k) >= 2, (k) => young(k) && evosAhead(k) === 1 && fromLv(k) <= 12, (k) => young(k) && fromLv(k) <= 20, () => true];
    }
    if (s.fair === false) return [() => true];
    const [, hi] = levels(a.k), grown = (k) => !evosOf(k).some((v) => evoLv(v) && evoLv(v) <= hi - 10); // no Caterpie on Victory Road
    return [(k) => fromLv(k) <= hi && grown(k), (k) => fromLv(k) <= hi, (k) => fromLv(k) <= hi + 8, (k) => fromLv(k) <= hi + 20, () => true];
  }

  /* Follows the rules that say who may be caught, and never gives two waiting areas the same Pokémon. */
  function choices(a) {
    const used = new Set(caughtList().filter((e) => e.k !== a.k && DEX[e.species]).map((e) => e.species)), fams = rule('dupes') ? familiesCaught(a.k) : new Set();
    allAreas().forEach((x) => { const r = x.k !== a.k && !(encOf(x.k) || {}).status && rollOf(x.k); if (r) { used.add(r); if (rule('dupes')) fams.add(DEX[r][3]); } });
    return pool().filter((k) => !used.has(k) && !fams.has(DEX[k][3]) && typeOk(k));
  }
  let fresh = null; // the area just rolled, for its little bounce
  function roll(k) {
    const a = allAreas().find((x) => x.k === k), was = rollOf(k); if (!a) return;
    const all = choices(a), steps = fairSteps(a); let step = 0, list = [];
    for (; step < steps.length; step++) { list = all.filter(steps[step]); if (list.length > 1) list = list.filter((x) => x !== was); if (list.length) break; }
    if (!list.length) { toast('Nobody left to roll with these choices. Try another generation, or change your rules.'); return; }
    const nos = [...new Set(list.map((x) => DEX[x][5]))], n = nos[Math.floor(Math.random() * nos.length)]; // every number is as likely, however many forms it has
    const forms = list.filter((x) => DEX[x][5] === n), pick = forms[Math.floor(Math.random() * forms.length)];
    change({ rolls: { ...(set().rolls || {}), [k]: pick } }); fresh = k; renderPage(); fresh = null;
    if (k === 'starter' ? step : step > 1) toast(k === 'starter' ? 'Nobody with two evolutions fits your choices, so this is the next best thing.' : 'Nobody left at this area’s level fits your choices, so this one is stronger than usual.');
  }
  function tip(a) {
    const e = encOf(a.k) || {}, r = rollOf(a.k), id = esc(a.k);
    if (e.status) return r ? `<div class="tip">🎲 The roll was ${no(r)} ${esc(DEX[r][0])}</div>` : '';
    const fair = set().fair !== false && a.k !== 'starter', [lo, hi] = fair ? levels(a.k) : [], lvs = fair ? `Lv ${lo === hi ? lo : `${lo}-${hi}`}` : '';
    const shut = a.k !== 'starter' && (!stageReached(a.o || '') || ((a.g || []).length && a.g.every(lockOf))); // nobody can be met here yet, so its level belongs to later in the story
    if (!r) return `<div class="tip"><button class="btn small" data-rand-roll="${id}">🎲 Roll a random Pokémon</button>${lvs ? ` <span class="note">${lvs}${shut ? ', opens later' : ''}</span>` : ''}</div>`;
    const as = rule('mono') && typedAs(r);
    return `<div class="rand-roll ${fresh === a.k ? 'fresh' : ''}" role="status">${sprite(r, '', '')}<div><small>${no(r)}${lvs ? ` · ${lvs}` : ''}</small><b>${esc(DEX[r][0])}</b><span class="tys">${mon(r).types.map(tyPill).join('')}</span>${as && as !== r ? `<small>Becomes ${titleCase(D().monoType)} as ${esc(DEX[as][0])}</small>` : ''}</div>
      <div class="rand-acts"><button class="btn small primary" data-rand-take="${id}">Caught it!</button><button class="btn small ghost" data-rand-roll="${id}">🎲 Roll again</button></div></div>`;
  }

  /* The settings, shown on both the Rules and Encounters tabs. */
  function panel() {
    const s = set(), mono = rule('mono'), all = pool(s.gen, s.wild).filter(typeOk), nos = pool(0, false).map((k) => DEX[k][5]);
    const gens = GENS.map((g, i) => [i + 1, g[2], count(pool(i + 1, s.wild).filter(typeOk))]).filter((g) => g[2] || g[0] === s.gen);
    return `<section class="rand-panel ${s.on ? 'on' : ''}"><label class="toggle"><input type="checkbox" data-rand="on" ${s.on ? 'checked' : ''}> <b>🎲 Randomised encounters</b></label>
      ${s.on ? `<div class="toolbar"><label class="toggle">Roll from <select class="line" data-rand="gen" style="width:auto"><option value="0">Every generation, Nos. ${Math.min(...nos)} to ${Math.max(...nos)}</option>${gens.map(([n, name, c]) => `<option value="${n}" ${s.gen === n ? 'selected' : ''}>Generation ${n} only, ${name} (${c})</option>`).join('')}</select></label>
        <label class="toggle"><input type="checkbox" data-rand="wild" ${s.wild ? 'checked' : ''}> Only ones I can catch or evolve in this game</label>
        <label class="toggle"><input type="checkbox" data-rand="trio" ${s.trio !== false ? 'checked' : ''}> My first partner has two evolutions to come</label>
        <label class="toggle"><input type="checkbox" data-rand="fair" ${s.fair !== false ? 'checked' : ''}> Match each area’s level, so nobody too strong turns up early</label></div>
        <p class="note">${count(all)} Pokémon to roll from${mono ? ` that are ${titleCase(D().monoType)} type or evolve into it` : ''}, and all of them exist in ${esc(G.game)}.</p>`
      : '<p class="note">Roll a random Pokémon for each area, with its Pokédex number, instead of the ones that live there.</p>'}</section>`;
  }

  document.addEventListener('click', (ev) => {
    const r = ev.target.closest('[data-rand-roll]'), t = ev.target.closest('[data-rand-take]');
    if (r) roll(r.dataset.randRoll);
    if (t) catchAs(t.dataset.randTake, rollOf(t.dataset.randTake));
  });
  document.addEventListener('change', (ev) => {
    const f = ev.target.dataset && ev.target.dataset.rand; if (!f) return;
    change({ [f]: f === 'gen' ? +ev.target.value : ev.target.checked }); renderPage();
    document.querySelector(`[data-rand="${f}"]`)?.focus({ preventScroll: true });
  });
  return { on, exists, rollOf, roll, tip, panel, pool, no, typeOk, levels, fromLv, evosAhead, typedAs };
})();
