/* Wording and rules that most games in the Nuzlocke diary share, so each game file only says what is different.
 * NUZ_SHARED.rules({ ids, text, add }): the rules named in ids, in the usual order, with text = { id: new description } and add = extra rules.
 * NUZ_SHARED.presets(have, { desc, hard }): the ready-made challenge modes, leaving out any rule this game doesn't have. */
window.NUZ_SHARED = (() => {
  const ALL = [
    ['firstEncounter', 'core', 'First encounter only', 'You may only catch the first wild Pokémon you meet in each area. If it flees or faints, that area is spent.'],
    ['faintDeath', 'core', 'Fainted means gone', 'A Pokémon that faints has died. Move it to the memorial page and never use it again.'],
    ['nickname', 'core', 'Nickname everyone', 'Every catch gets a nickname, so you get properly attached.'],
    ['whiteout', 'core', 'A whiteout ends the run', 'If your whole party faints, the diary is finished.'],
    ['dupes', 'clause', 'Dupes clause', 'If the first encounter is from an evolution family you already caught, keep looking until you find a new one. The picker marks dupes for you.'],
    ['shiny', 'clause', 'Shiny clause', 'A shiny can always be caught, even in an area you already used. Add it on the Extras tab.'],
    ['gift', 'clause', 'Gift clause', 'Gifts don’t use up an area. Add them on the Extras tab.'],
    ['static', 'clause', 'Legendary clause', 'Story legendaries and fixed encounters don’t count as an area’s encounter.'],
    ['hardCap', 'hard', 'Hard level caps', 'No Pokémon may go above the level of the next big battle’s strongest Pokémon. Over-cap Pokémon sit out until it’s won.'],
    ['setMode', 'hard', 'Set battle style', 'Turn battle style to Set: no free switch when you knock out a foe.'],
    ['noItems', 'hard', 'No items in battle', 'No potions or revives mid-battle. Held items are fine.'],
    ['noExpShare', 'hard', 'No Exp. Share', 'Leave the Exp. Share in your Bag and train everyone yourself.'],
    ['limitHeals', 'hard', 'Limited healing', 'Only one Pokémon Center visit per town.'],
    ['noTrades', 'hard', 'No trades', 'No link trades or trades with people in towns. Everyone comes from your own encounters.'],
    ['mono', 'hard', 'Monotype', 'Only catch and use Pokémon of one type (choose it below). Other catches are boxed.'],
    ['wedlocke', 'hard', 'Wedlocke', 'Pair your Pokémon into male and female partners. Only a partner may switch in, and if one dies its partner is boxed forever.'],
    ['extraEnc', 'easy', 'Two encounters per area', 'Every area gets a second encounter page.'],
    ['revive', 'easy', 'A revive for every badge', 'Earn one revive token per badge. Spend it on the memorial page to bring a friend back.'],
    ['retry', 'easy', 'One retry if it runs', 'If your first encounter flees or faints, you get one more try in that area.'],
    ['starterSafe', 'easy', 'Your starter is safe', 'The first time your starter faints, it goes to the box instead of the memorial.'],
    ['eggs', 'easy', 'Day Care eggs', 'Once per badge you may hatch an egg from two of your own Pokémon at the Day Care as a bonus friend.']
  ];
  /* add: [{ after: 'static', id, g, name, desc }] */
  const rules = ({ drop = [], text = {}, add = [] } = {}) => {
    const out = ALL.filter(([id]) => !drop.includes(id)).map(([id, g, name, desc]) => ({ id, g, name, desc: text[id] || desc, ...(id === 'mono' ? { mono: true } : {}) }));
    add.forEach(({ after, ...r }) => out.splice(out.findIndex((x) => x.id === after) + 1, 0, r));
    return out;
  };
  /* base = extra rules every mode switches on; hard = extra rules for the hardest modes */
  const presets = (RULES, { base = [], hard = [], hardDesc = '' } = {}) => {
    const has = (ids) => ids.filter((id) => RULES.some((r) => r.id === id));
    const BASE = ['firstEncounter', 'faintDeath', 'nickname', 'whiteout', 'dupes', 'shiny', 'gift', 'static', ...base];
    return [
      { id: 'gentle', name: 'Gentle Stroll', level: 'Easy', desc: 'Two encounters per area, revives for badges and lots of second chances.', rules: has([...BASE, 'extraEnc', 'revive', 'retry', 'starterSafe', 'eggs']) },
      { id: 'cosy', name: 'Cosy Nuzlocke', level: 'Easier', desc: 'Classic rules with a revive token for every badge and a retry when things run away.', rules: has([...BASE, 'revive', 'retry']) },
      { id: 'classic', name: 'Classic Nuzlocke', level: 'Standard', desc: 'First encounter per area, fainted means gone, nickname everyone. Dupes and shiny clauses on.', rules: has(BASE) },
      { id: 'hardcore', name: 'Hardcore Nuzlocke', level: 'Hard', desc: `Hard level caps, Set mode, no items in battle and no trades${hardDesc}.`, rules: has([...BASE, 'hardCap', 'setMode', 'noItems', 'noTrades', ...hard]) },
      { id: 'wedlocke', name: 'Wedlocke', level: 'Hard', desc: 'Classic rules, but your team fights in loving pairs.', rules: has([...BASE, 'wedlocke']) },
      { id: 'mono', name: 'Monotype', level: 'Hard', desc: 'Classic rules with a single type. Pick wisely.', rules: has([...BASE, 'mono']) },
      { id: 'ultimate', name: 'Ultimate Challenge', level: 'Brutal', desc: `Hardcore with limited healing${has(['noExpShare'])[0] ? ', no Exp. Share' : ''} and no dupes clause to save you.`, rules: has(['firstEncounter', 'faintDeath', 'nickname', 'whiteout', ...base, 'hardCap', 'setMode', 'noItems', 'noTrades', 'noExpShare', 'limitHeals', ...hard]) }
    ];
  };
  /* A Journey scene: title, the one-picture version, three speech captions, three comic panels. {T} = the trainer and their team. */
  const sc = (t, one, n, p) => ({ t, one, n, p });
  /* [id, name, places or battles that show you've been, what you're doing there, how it looks, scenes] */
  const towns = (LIST) => ({
    TOWNS: LIST.map(([id, n, pre, fun]) => ({ id, n, pre, fun, p: fun })),
    TOWN_SCENES: Object.fromEntries(LIST.map(([id, , , , set, scenes]) => [id, { set, sc: scenes }]))
  });
  const TIME = (intro) => ({ label: 'Time of day', any: '🕰️ Any time', intro, need: 'Icons show the time of day each one needs. No icons means any time.',
    list: [['m', '🌅', 'Morning', 'in the morning'], ['d', '☀️', 'Day', 'in the daytime'], ['n', '🌙', 'Night', 'at night']] });
  return { rules, presets, sc, towns, TIME, EXTRA_KINDS: ['Gift', 'Fossil', 'Egg', 'Static / legendary', 'Trade', 'Shiny', 'Other'] };
})();
