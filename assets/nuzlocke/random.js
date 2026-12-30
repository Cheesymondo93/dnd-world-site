/* Randomised encounters: each area rolls a random Pokémon, shown with its National Pokédex number, in place of the wild ones.
 *
 * d.rand = { on, gen, wild, rolls }: gen 0 = every generation up to the game's own, or 1-9 for just that one; wild = only those you can
 * catch (or evolve) in this game; rolls[areaKey] = species key. Rolls stay put until rolled again, and are inside the diary, so undo and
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

  /* Follows the rules that say who may be caught, and never gives two waiting areas the same Pokémon. */
  function choices(a) {
    const d = D(), used = new Set(caughtList().filter((e) => e.k !== a.k && DEX[e.species]).map((e) => e.species)), fams = rule('dupes') ? familiesCaught(a.k) : new Set();
    allAreas().forEach((x) => { const r = x.k !== a.k && !(encOf(x.k) || {}).status && rollOf(x.k); if (r) { used.add(r); if (rule('dupes')) fams.add(DEX[r][3]); } });
    return pool().filter((k) => !used.has(k) && !fams.has(DEX[k][3]) && (!rule('mono') || DEX[k][2].split('/').includes(d.monoType)));
  }
  let fresh = null; // the area just rolled, for its little bounce
  function roll(k) {
    const a = allAreas().find((x) => x.k === k), was = rollOf(k); if (!a) return;
    const all = choices(a), list = all.length > 1 ? all.filter((x) => x !== was) : all;
    if (!list.length) { toast('Nobody left to roll with these choices. Try another generation, or change your rules.'); return; }
    const nos = [...new Set(list.map((x) => DEX[x][5]))], n = nos[Math.floor(Math.random() * nos.length)]; // every number is as likely, however many forms it has
    const forms = list.filter((x) => DEX[x][5] === n), pick = forms[Math.floor(Math.random() * forms.length)];
    change({ rolls: { ...(set().rolls || {}), [k]: pick } }); fresh = k; renderPage(); fresh = null;
  }
  function tip(a) {
    const e = encOf(a.k) || {}, r = rollOf(a.k), id = esc(a.k);
    if (e.status) return r ? `<div class="tip">🎲 The roll was ${no(r)} ${esc(DEX[r][0])}</div>` : '';
    if (!r) return `<div class="tip"><button class="btn small" data-rand-roll="${id}">🎲 Roll a random Pokémon</button></div>`;
    return `<div class="rand-roll ${fresh === a.k ? 'fresh' : ''}" role="status">${sprite(r, '', '')}<div><small>${no(r)}</small><b>${esc(DEX[r][0])}</b><span class="tys">${mon(r).types.map(tyPill).join('')}</span></div>
      <div class="rand-acts"><button class="btn small primary" data-rand-take="${id}">Caught it!</button><button class="btn small ghost" data-rand-roll="${id}">🎲 Roll again</button></div></div>`;
  }

  /* The settings, shown on both the Rules and Encounters tabs. */
  function panel() {
    const s = set(), all = pool(s.gen, s.wild), nos = pool(0, false).map((k) => DEX[k][5]);
    const gens = GENS.map((g, i) => [i + 1, g[2], count(pool(i + 1, s.wild))]).filter((g) => g[2] || g[0] === s.gen);
    return `<section class="rand-panel ${s.on ? 'on' : ''}"><label class="toggle"><input type="checkbox" data-rand="on" ${s.on ? 'checked' : ''}> <b>🎲 Randomised encounters</b></label>
      ${s.on ? `<div class="toolbar"><label class="toggle">Roll from <select class="line" data-rand="gen" style="width:auto"><option value="0">Every generation, Nos. ${Math.min(...nos)} to ${Math.max(...nos)}</option>${gens.map(([n, name, c]) => `<option value="${n}" ${s.gen === n ? 'selected' : ''}>Generation ${n} only, ${name} (${c})</option>`).join('')}</select></label>
        <label class="toggle"><input type="checkbox" data-rand="wild" ${s.wild ? 'checked' : ''}> Only ones I can catch or evolve in this game</label></div>
        <p class="note">${count(all)} Pokémon to roll from, and all of them exist in ${esc(G.game)}.</p>`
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
  return { on, rollOf, roll, tip, panel, pool, no };
})();
