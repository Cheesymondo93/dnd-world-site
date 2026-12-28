/* When each area can first give you an encounter, where that differs from the order the walkthrough visits it in.
 * nuzlocke-diary.html applies this to a game as it loads (prepGame), so the generated game files stay as the scripts made them.
 *   o      stage it opens (the battle you have just won)
 *   after  in "When I can first catch there", list it after this area: usually the place that gives you the rod or the ride
 *   gate   { old: new } moves encounter groups from one gate to another; '' is a group with no gate
 *   gates  gates only this file uses
 *   horde  a second gate for every horde (group.also), with `except` for places where hordes also turn up by themselves
 * What can be reached on foot, by rod or by Surf was traced on the games' own maps (the pret decompilations) for Red, Blue, Yellow,
 * FireRed, LeafGreen, Crystal, HeartGold, SoulSilver, Ruby, Sapphire, Emerald and Platinum. Gold and Silver share Crystal's map, and
 * Diamond, Pearl and their remakes share Platinum's. Other games were checked against Bulbapedia, Serebii and Gamer Guides. */
(() => {
  const all = (o, ...ks) => Object.fromEntries(ks.map((k) => [k, { o }]));
  const seas = ['route-127', 'route-128', 'route-126', 'route-129', 'route-130', 'route-131', 'pacifidlog-town', 'route-132', 'route-133', 'route-134'];

  /* Hoenn: a fisherman in Dewford gives you the Old Rod, so waters you walked past earlier come after Dewford. */
  const hoenn = {
    'rusturf-tunnel': { o: '' }, // open before the first Gym
    'route-107': { o: '1', after: 'route-106' }, // from Dewford's beach
    'petalburg-city': { o: '1', after: 'granite-cave' },
    'route-115': { o: '1', after: 'petalburg-city', gate: { '': 'surf' } }, // the beach north of Rustboro; the grass is across the water
  };
  const oldHoenn = (sea) => ({ ...hoenn, 'route-111': { after: 'route-118' }, ...all(sea, ...seas) });
  const newHoenn = { ...hoenn, 'route-116': { o: '' },
    'route-118': { o: '2', after: 'route-117', gate: { '': 'surf' } }, // the west bank has water but no grass
    ...all('7', ...seas.slice(3), 'sealed-chamber') };

  /* Kanto: the Old Rod is in Vermilion, and the way back west to Viridian needs Cut. */
  const kanto = {
    'cerulean-city': { o: '5', gate: { 'old-rod': 'surf', 'good-rod': 'surf', 'super-rod': 'surf' } }, // no water you can reach on foot
    'pallet-town': { o: '2' }, 'viridian-city': { o: '2' }, 'route-22': { gate: { 'old-rod': 'west-rod' } },
    'route-12': { o: '2', after: 'rock-tunnel', gate: { '': 'flute' } }, // the pier south of Lavender Town, before the Snorlax
    'route-16': { o: '2' }, // the grass by Celadon is behind a small tree, not the Snorlax
    'route-19': { o: 'r5', after: 'fuchsia-city' }, // from Fuchsia's beach
  };
  const kantoGates = {
    'west-rod': { stage: '2', item: 'cut', text: 'Needs the Old Rod (Vermilion City), and Cut to walk back this way' },
    flute: { stage: 'r5', item: 'poke-flute', text: 'Past the Snorlax: needs the Poké Flute (Lavender Town)' },
  };

  const johto = {
    'mt-mortar': { o: '3' }, 'route-42': { o: '3', gate: { '': 'surf' } }, // you can walk to the water from Ecruteak; the grass is across it
    'route-40': { o: '3' }, // Olivine's beach
  };
  const oldJohto = { ...johto, 'route-36': { o: '', after: 'sprout-tower' }, 'ruins-of-alph': { o: '', after: 'route-36' }, 'ilex-forest': { o: '1' },
    'route-27': { o: '4', gate: { '': 'waterfall' } }, 'tohjo-falls': { o: '4' } }; // Surf east from New Bark Town
  const newJohto = { ...johto, 'route-36': { o: '1', after: 'sprout-tower' }, 'ilex-forest': { o: 'proton1' }, 'new-bark-town': { o: '1' }, 'violet-city': { o: '1' } };

  /* Sinnoh: the Old Rod is by Route 218, just west of Jubilife. */
  const sinnoh = {
    'route-218': { after: 'route-202' }, 'route-204': { after: 'route-218' }, 'twinleaf-town': { after: 'route-207' }, 'route-219': { after: 'twinleaf-town' },
    'route-205': { o: '1', gate: { '': 'windworks', honey: 'windworks' } }, // the stream before the bridge that Team Galactic block
  };
  const sinnohGates = { windworks: { stage: 'mars1', text: 'Past the bridge, once Team Galactic leave the Valley Windworks' } };
  // the reporters leave Hearthome's south gate once you've been to Solaceon Town (Pastoria City in Platinum)
  const south = { ...sinnoh, 'route-212': { o: 'jup1', after: 'solaceon-ruins' }, 'trophy-garden': { o: 'jup1', after: 'route-212' } };

  const unova = { 'route-8': { o: '6', after: 'icirrus-city' }, 'moor-of-icirrus': { o: '6', after: 'route-8' } };
  const unova2 = { 'aspertia-city': { after: 'route-6' }, 'virbank-city': { after: 'aspertia-city' } }; // Cheren gives you Surf on Route 6
  /* In Omega Ruby and Alpha Sapphire a horde only comes to Honey or Sweet Scent, except in long grass (Bulbapedia, "Horde Encounter").
   * In X and Y about 1 battle in 20 is a horde anyway, so those stay open. own: true = never taken for granted, only once it's ticked in the Bag. */
  const hordeGate = { 'sweet-scent': { stage: '2', item: 'sweet-scent', text: 'Hordes need Honey (free every day in Fallarbor Town’s Pokémon Center) or a Pokémon with Sweet Scent', quiet: true, own: true,
    move: 'Sweet Scent', knows: {oddish: [5, 14], gloom: [1, 14], roselia: [31, 42], illumise: [5, 18], surskit: [9, 24], masquerain: [1, 21], mawile: [13, 28], tropius: [6, 25]} } }; // knows: the levels at which a wild one has the move (PokeAPI, last four level-up moves)
  const ORAS = { areas: newHoenn, gates: hordeGate, horde: { gate: 'sweet-scent', except: ['route-119', 'route-120'] } };

  const kalos = { 'parfum-palace': { after: 'ambrette-town' } }; // the Old Rod is in Ambrette
  const alola = { 'kalae-bay': { after: 'brooklet-hill' }, 'melemele-sea': { after: 'kalae-bay' } }; // Lapras is at Brooklet Hill
  const ultra = { ...alola, 'sandy-cave': { after: 'melemele-sea' } };

  const K = { areas: kanto, gates: kantoGates }, GS = { areas: oldJohto }, HS = { areas: newJohto }, DP = { areas: south, gates: sinnohGates };
  window.NUZLOCKE_CATCH = {
    red: K, blue: K, yellow: K, firered: K, leafgreen: K,
    gold: GS, silver: GS, crystal: GS, heartgold: HS, soulsilver: HS,
    ruby: { areas: oldHoenn('hide') }, sapphire: { areas: oldHoenn('hide') }, emerald: { areas: oldHoenn('matt') },
    'omega-ruby': ORAS, 'alpha-sapphire': ORAS,
    diamond: DP, pearl: DP, 'brilliant-diamond': DP, 'shining-pearl': DP, platinum: { areas: sinnoh, gates: sinnohGates },
    black: { areas: unova }, white: { areas: unova }, 'black-2': { areas: unova2 }, 'white-2': { areas: unova2 },
    x: { areas: kalos }, y: { areas: kalos },
    sun: { areas: alola }, moon: { areas: alola }, 'ultra-sun': { areas: ultra }, 'ultra-moon': { areas: ultra },
    'legends-arceus': { areas: { 'ramanas-island': { after: 'firespit-island' } } }, // Basculegion joins you in the Coastlands
  };

  /* Moves the areas, then numbers every area (a.c) in the order you can first catch there. Safe to run twice on shared data. */
  window.nuzlockeCatchOrder = (g) => {
    const { CHAPTERS, GATE } = g.data, fix = window.NUZLOCKE_CATCH[g.id] || { areas: {} }, areas = CHAPTERS.flatMap((ch) => ch.a);
    Object.assign(GATE, fix.gates);
    const order = areas.map((a) => a.k);
    Object.entries(fix.areas).forEach(([k, f]) => {
      const a = areas.find((x) => x.k === k); if (!a) return;
      if (f.o !== undefined) a.o = f.o;
      if (f.gate) a.g.forEach((x) => { const to = f.gate[x.gate || '']; if (to) x.gate = to; });
      if (f.after) { order.splice(order.indexOf(k), 1); order.splice(order.indexOf(f.after) + 1, 0, k); }
    });
    if (fix.horde) areas.forEach((a) => { if (!fix.horde.except.includes(a.k)) (a.g || []).forEach((x) => { if (x.m === 'horde') x.also = fix.horde.gate; }); });
    areas.forEach((a) => { a.c = order.indexOf(a.k); });
  };
})();
