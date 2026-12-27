/* Pokémon-Amie & Super Training: a page of the Nuzlocke diary, opened from the Team tab.
 *
 * Only games with `amie: true` in their game file show it (Omega Ruby and Alpha Sapphire). It uses the diary's own helpers
 * (G, D, mon, STATS, foldSec…) from nuzlocke-diary.html, and only when it's called, so it can load before them.
 * What you tick is saved on each Pokémon: enc.care = { h: hearts 0-5, t: { atk: 1, spe: 1, last: 1 }, to: the evolution you're planning for }.
 *
 * Numbers: Bulbapedia (Pokémon-Amie, Affection, Super Training, Effort values, Berry Picker talk page for the Poké Puff table)
 * and Serebii (star scores). How to win at Super Training: ORAS Wiki, NamuWiki, Gamer Guides and Bulbapedia. The training plans are worked out here from base stats, level-up moves and nature. */
const CARE_STATS = {
  hp: { i: 0, n: 'HP', ic: '❤️', bots: ['Wailmer', 'Relicanth', 'Wailord'] },
  atk: { i: 1, n: 'Attack', ic: '⚔️', bots: ['Axew', 'Fraxure', 'Haxorus'] },
  def: { i: 2, n: 'Defence', ic: '🛡️', bots: ['Geodude', 'Graveler', 'Golem'] },
  spa: { i: 3, n: 'Sp. Atk', ic: '🔮', bots: ['Magnemite', 'Magneton', 'Magnezone'] },
  spd: { i: 4, n: 'Sp. Def', ic: '🌟', bots: ['Tentacool', 'Tentacruel', 'Dragalge'] },
  spe: { i: 5, n: 'Speed', ic: '💨', bots: ['Noibat', 'Aerodactyl', 'Noivern'] }
};
const CARE_HEARTS = [
  'No hearts yet. Any treat or stroke starts it off.',
  'One heart: no battle help yet.',
  'Two hearts: earns 1.2× experience, and Eevee can become Sylveon.',
  'Three hearts: may hang on at 1 HP (about 1 time in 10).',
  'Four hearts: may also shake off poison, sleep and the like. Close to five hearts it starts dodging too.',
  'All five! Critical hits come twice as often, and it hangs on at 1 HP about 1 time in 4.'
];

/* Super Training: which ball each Pokémon shoots, one letter per National Dex number (- = differs by form, or not known).
 * From Bulbagarden's "Super Training Pokémon ball type" project. Complete up to #493; only partly recorded after that. */
const CARE_SHOTS = 'YYYOOOGGGKKOKKYBBBKKBBYYYYGGYYGYYGKKOOKKBBYYYYYBBGGKKOOGGOOKKGOOOGGGYYYYYGGGKKOOOOBYYKKGGYYOOOGKKGGBBYYBBKGKOOGGKYGBBKKBBOBOBGYKKGOKKOBGKOOG' +
  'GBGOBGKBGOKBBBYYYGGGKKOOYYYYBBBYKKKKBBOOOYOOGOYYYKKGYOOOOBOOKKOYYKYGKKYGYGBKKOOGGOBBBOBOOBGGYKKGKOBGKKBGOKKGBOYBBBKKKGGGOOKKKKBKOOOOBBBBBOOB' +
  'BBYBKKKKGKBYOOOGGOGKKYOGGGKKBBYYYYOYYGGGGOOGKKKGBBYYBBOGKKGGOOYYYYGGKOKKOOOOYOKKYYKKKKGOGBKKBKGGGGGBBOGBYKGGGYYYBBBBBBKKYYOOOYYKKGG--' +
  'BYYYOOYYGGKOOKKOBKKOGGOOGOKBOGGGKOOGGYYYYBBBOYYBOKGYBGKYYBYGBOGOYKKKKYBGGKBKKO-KYOOOGGGBBBKKOOOKKYYGGBBOOBBBKKGGGBBGGKGGGOOOGKYYYGGGYYBBK' +
  '-----Y--KKBKKOOBBYYOOYYBB-OO---KKKYYY--Y---K';
const CARE_BALLS = {
  K: { ic: '⚫', n: 'Black', feel: 'Average in every way, and quick to fire', use: 'Tap steadily at white goals, then as fast as you can at the red one.' },
  B: { ic: '🔵', n: 'Blue', feel: 'Fast and strong, but small', use: 'Great for moving or far-off goals. Aim carefully and charge most shots.' },
  G: { ic: '🟢', n: 'Green', feel: 'Big, slow and the hardest hitter', use: 'Move closer and fire early, where the goal is heading. Save full charges for the red goal.' },
  O: { ic: '🟠', n: 'Orange', feel: 'Huge but weak', use: 'The easiest to land, so clear white goals quickly. Try to catch two with one shot.' },
  Y: { ic: '🟡', n: 'Yellow', feel: 'A charged shot becomes a burst of small ones', use: 'Unleash the burst on the red goal. You can’t move while it fires, so only do it when it’s safe.' }
};
const ballOf = (k) => CARE_BALLS[CARE_SHOTS[mon(k).dex - 1]];

/* A nature raises one stat by 10% and lowers another. NATURES is in the games' own order: rows raise, columns lower. */
function natureMult(nature, stat) {
  const i = NATURES.indexOf(nature), order = ['atk', 'def', 'spe', 'spa', 'spd'], s = order.indexOf(stat);
  if (i < 0 || s < 0 || Math.floor(i / 5) === i % 5) return 1;
  return Math.floor(i / 5) === s ? 1.1 : i % 5 === s ? .9 : 1;
}
/* Every fully grown Pokémon this one can still become (itself, if it's fully grown). `gender` leaves out the ones it can't be. */
function finalForms(k, gender) {
  const barred = { m: /\(female only\)/, f: /\(male only\)/ }[gender], how = (v) => EVO_HOW[v] || { h: '' };
  const next = (EVOS[k] || []).filter((v) => mon(v) && !how(v).x);
  if (!next.length) return [k];
  const can = next.filter((v) => !(barred && barred.test(how(v).h)));
  return can.length ? [...new Set(can.flatMap((v) => finalForms(v, gender)))] : [k]; // a male Combee, say, never evolves
}
/* What to know before training a Pokémon that can evolve more than one way. `fixed`: the player doesn't get to choose. */
const RALTS_FORK = { note: 'Gallade needs a male and a Dawn Stone. Kirlia becomes Gardevoir at Lv 30, so press B to stop it if you’re waiting for the stone. Gallade also learns False Swipe by levelling, which always leaves a wild Pokémon with at least 1 HP.' };
const CARE_FORKS = {
  ralts: RALTS_FORK, kirlia: RALTS_FORK,
  tyrogue: { note: 'Careful: its training decides how it evolves. At Lv 20, higher Attack gives Hitmonlee, higher Defence gives Hitmonchan and a tie gives Hitmontop. For Hitmonchan or Hitmontop, leave Attack until after it evolves.', wait: ['atk'] },
  wurmple: { note: 'You can’t choose this one, so wait until it evolves at Lv 7 before you train it. Silcoon becomes Beautifly and Cascoon becomes Dustox.', fixed: true },
  nincada: { note: 'You can have both: with a free party slot and a spare Poké Ball, Shedinja appears when Nincada becomes Ninjask, with the same training.' },
  burmy: { note: 'Its gender decides: females become Wormadam and males become Mothim. Fill in its gender on its own page and only the right plan stays.', fixed: true },
  snorunt: { note: 'Froslass needs a female and a Dawn Stone, used before Snorunt becomes Glalie at Lv 42. Press B to stop it if you’re waiting for the stone.' }
};
/* Which evolutions to plan for, and the one picked (null while there's still a choice to make). */
function careGoal(e) {
  const options = finalForms(e.species, e.gender), fork = CARE_FORKS[e.species] || {}, to = (e.care || {}).to;
  return { options, fork, to: options.length === 1 ? options[0] : !fork.fixed && options.includes(to) ? to : null };
}
/* Which `n` of HP, Defence and Sp. Def make it hardest to knock out: compares the total damage it could take at Lv 50. */
function bestBulk(base, n) {
  const tough = (pick) => {
    const v = (s) => base[s] + 7.5 + (s === 'hp' ? 60 : 5) + (pick.includes(s) ? 31 : 0);
    return v('hp') / (1 / v('def') + 1 / v('spd')) * (pick.includes('hp') ? 1.03 : 1); // a near tie goes to HP, which helps against everything
  };
  const picks = n === 1 ? [['hp'], ['def'], ['spd']] : [['hp', 'def'], ['hp', 'spd'], ['def', 'spd']];
  return picks.reduce((a, b) => (tough(b) > tough(a) ? b : a));
}
/* The two stats to max as the fully grown `sp`, the one for the leftover points, and why. */
function trainPlan(e, sp) {
  const name = mon(sp).name, base = {};
  Object.keys(CARE_STATS).forEach((s) => { base[s] = statsOf(sp)[CARE_STATS[s].i] * natureMult(e.nature, s); });
  const done = (main, last, why) => ({ sp, main, last, why });
  if (sp === 'shedinja') return done(['atk', 'spe'], 'def', 'Shedinja always has exactly 1 HP, so never train its HP.');
  if (sp === 'ditto') return done(['hp', 'spe'], 'def', 'Ditto copies every stat except HP. Speed helps it transform first.');
  // Numbers in the reasons are base stats, with the nature counted in.
  const num = (s) => `${CARE_STATS[s].n} (${Math.round(base[s])})`;
  const natured = (...list) => (list.some((s) => natureMult(e.nature, s) !== 1) ? `Counting its ${e.nature} nature, ` : '');
  const wall = (why) => { const b = bestBulk(base, 2); return done(b, ['hp', 'def', 'spd'].find((s) => !b.includes(s)), why); };
  if (sp === 'wobbuffet') return wall('Wobbuffet only throws damage back, so everything goes into surviving.');
  if (sp === 'medicham') return done(['atk', 'spe'], 'hp', 'Medicham’s Ability, Pure Power, doubles its Attack, so it hits far harder than its stats suggest.');
  if (sp === 'azumarill' || sp === 'diggersby') return done(['atk', 'hp'], 'def', `This is for a ${name} with the Ability Huge Power, which doubles its Attack. With any other Ability, max HP and Defence instead.`);
  const moves = learnable(sp, 100);
  // Physical or special? The bigger stat decides; if they're close, the better level-up moves do.
  const power = (cls) => {
    const best = moves.filter((x) => x.m[2] === cls).map((x) => x.m[3] * (x.m[4] || 100) / 100 * (mon(sp).types.includes(x.m[1]) ? 1.5 : 1)).sort((a, b) => b - a);
    return Math.max(40, ((best[0] || 0) + (best[1] || 0)) / 2);
  };
  const gap = base.atk - base.spa, close = Math.abs(gap) <= 15;
  const off = close ? (base.atk * power('p') >= base.spa * power('s') ? 'atk' : 'spa') : gap > 0 ? 'atk' : 'spa';
  const offWord = off === 'atk' ? 'physical' : 'special', bulk = (base.def + base.spd) / 2;
  if (base[off] <= 75 && Math.max(bulk, (base.hp + base.def + base.spd) / 3) > base[off] + 10) return wall(`${name} is a wall, not a hitter: its best attacking stat is only ${Math.round(base[off])}, so train it to take hits.`);
  const weak = off === 'atk' ? 'spa' : 'atk';
  const why = natured('atk', 'spa') + (close ? `${name}’s ${num('atk')} and ${num('spa')} are close, and its own ${offWord} moves are the better ones. If you teach it mostly ${off === 'atk' ? 'special' : 'physical'} moves, train ${CARE_STATS[weak].n} instead.`
    : `${name}’s ${num(off)} is well above its ${num(weak)}, so it hits hardest with ${offWord} moves.`);
  const speed = natured('spe') ? `With its ${e.nature} nature, its ${num('spe')}` : `Its ${num('spe')}`;
  if (base.spe >= 65) return done([off, 'spe'], 'hp', `${why} ${speed} is quick enough to build on, and a foe knocked out first can’t hit back.`);
  const [b] = bestBulk(base, 1);
  return done([off, b], b === 'hp' ? 'def' : 'hp', `${why} ${speed} is too slow to build on, so ${CARE_STATS[b].n} keeps it standing instead.`);
}
/* Extra stat points at a level from this much training (4 points of training = 1 stat point at Lv 100). */
const trainedGain = (points, lv) => Math.floor(Math.floor(points / 4) * lv / 100);

/* ---------- Pieces of other pages ---------- */
function careCardHtml() {
  return `<button class="care-card" id="open-care"><span class="cc-ic" aria-hidden="true">🧁</span><span><b>Pokémon-Amie & Super Training</b><small>Who should train what, five hearts, and treats fast</small></span><span class="cc-go" aria-hidden="true">→</span></button>`;
}
function wireCareCard(page) {
  page.querySelector('#open-care')?.addEventListener('click', () => { ui.care = true; renderPage(); window.scrollTo(0, 0); });
}
/* Hearts and training on a Pokémon's own page. The same ticks as the Amie & Super Training page. */
function carePanelHtml(e) {
  return e.state === 'dead' ? '' : `<section class="care-mon care-panel" data-k="${esc(e.k)}"><h3 class="care-h">Super Training & hearts</h3>${careBodyHtml(e)}</section>`;
}
function wireCarePanel(box, k) {
  const wire = () => { const el = box.querySelector('.care-panel'); if (el) wireCare(el, k, carePanelHtml); };
  wire();
  ['#mp-nature', '#mp-gender', '#mp-lvl', '#mp-state'].forEach((id) => box.querySelector(id)?.addEventListener('change', () => { // these change the plan or the numbers
    const el = box.querySelector('.care-panel'); if (el) { el.outerHTML = carePanelHtml({ ...encOf(k), k }); wire(); }
  }));
}

/* ---------- The page ---------- */
const statNames = (list) => list.map((s) => CARE_STATS[s].n).join(' and ');
/* How the nature treats a plan's two stats, to help choose between evolutions. */
function natureFit(e, p) {
  const up = p.main.find((s) => natureMult(e.nature, s) > 1), down = p.main.find((s) => natureMult(e.nature, s) < 1);
  return (up ? ` 👍 Its ${e.nature} nature raises ${CARE_STATS[up].n}.` : '') + (down ? ` 👎 Its ${e.nature} nature lowers ${CARE_STATS[down].n}.` : '');
}
/* Every evolution side by side: what to train, why, and a button to plan for it. */
function careForkHtml(e, goal) {
  const { options, fork, to } = goal, name = mon(e.species).name;
  const rows = options.map((sp) => {
    const p = trainPlan(e, sp), on = sp === to;
    return `<li class="${on ? 'on' : ''}">${sprite(sp, '', '')}<div><b>${esc(mon(sp).name)}: ${statNames(p.main)}</b>
      <small>${esc(p.why + natureFit(e, p))}</small>${EVO_HOW[sp] && !fork.fixed ? `<small>How: ${esc(EVO_HOW[sp].h)}</small>` : ''}
      ${fork.fixed ? '' : `<button class="btn small${on ? '' : ' ghost'}" data-to="${sp}" aria-pressed="${on}">${on ? '✓ Planning for' : 'Plan for'} ${esc(mon(sp).name)}</button>`}</div></li>`;
  }).join('');
  return `<details class="care-fork" ${to ? '' : 'open'}><summary>${to ? `Planned as ${esc(mon(to).name)}. Compare or change` : `${esc(name)} can evolve ${options.length} ways`}</summary>
    <ul>${rows}</ul>
    <p class="care-why">These come from each one’s own stats, moves and nature. They aren’t a community vote.</p></details>`;
}
function careBodyHtml(e) {
  const ball = ballOf(e.species), goal = careGoal(e), { options, fork, to } = goal;
  const c = e.care || {}, t = c.t || {}, h = c.h || 0, lv = myLevel(e) || 5, noAmie = rule('noAmie');
  const step = (id, title, sub) => `<li><label><input type="checkbox" data-train="${id}" ${t[id] ? 'checked' : ''}><span><b>${title}</b><small>${sub}</small></span></label></li>`;
  const max = (s) => step(s, `${CARE_STATS[s].ic} Max ${CARE_STATS[s].n}`, `${CARE_STATS[s].bots[0]} 3 times, ${CARE_STATS[s].bots[1]} 12, then ${CARE_STATS[s].bots[2]} 12. Worth about +${trainedGain(252, lv)} at Lv ${lv} and +63 at Lv 100.`);
  const p = to && trainPlan(e, to);
  // Until an evolution is picked, only offer the stats that every one of them wants.
  const plans = options.map((sp) => trainPlan(e, sp).main), safe = p ? p.main : plans[0].filter((s) => plans.every((m) => m.includes(s)) && !(fork.wait || []).includes(s));
  const stray = Object.keys(CARE_STATS).filter((s) => t[s] && !safe.includes(s));
  const steps = safe.map(max).join('') + (p ? step('last', `${CARE_STATS[p.last].ic} Finish with a little ${CARE_STATS[p.last].n}`, 'One Level 1 session uses up the last points.') : '')
    + stray.map((s) => step(s, `${CARE_STATS[s].ic} ${CARE_STATS[s].n}, already ticked`, p ? `Not part of ${esc(mon(to).name)}’s plan. If you did train it, a Reset Bag wipes all its training so you can start again.` : 'Not every evolution wants this, so check the plans above.')).join('');
  const only = options.length === 1 && finalForms(e.species).length > 1;
  return `${options.length > 1 ? careForkHtml(e, goal) + (fork.note ? `<p class="care-why">${esc(fork.note)}</p>` : '') : ''}
    ${p ? '' : `<p class="care-why">${safe.length ? `<b>Safe to train now: ${statNames(safe)}.</b> Every evolution wants ${safe.length > 1 ? 'these' : 'it'}.${fork.fixed ? '' : ' Pick an evolution above for its full plan.'}`
    : `<b>${fork.fixed ? 'Wait before you train it.' : 'Pick an evolution before you train it.'}</b> No one stat suits them all.`}</p>`}
    ${steps ? `<ul class="care-steps">${steps}</ul>` : ''}
    ${p ? `<p class="care-why">${esc(p.why)}${only ? ` As a ${e.gender === 'm' ? 'male' : 'female'}, it can only become ${esc(mon(to).name)}.` : ''}</p>` : ''}
    ${ball ? `<p class="care-why"><b>${ball.ic} Shoots ${ball.n.toLowerCase()} balls.</b> ${ball.use}</p>` : ''}
    <div class="care-hearts" role="group" aria-label="${esc(displayName(e))}’s Pokémon-Amie hearts">${[1, 2, 3, 4, 5].map((n) => `<button data-heart="${n}" class="${n <= h ? 'on' : ''}" aria-pressed="${n <= h}" aria-label="${n} heart${n > 1 ? 's' : ''}">${n <= h ? '♥' : '♡'}</button>`).join('')}<small>${noAmie && h >= 2 ? 'Your rules say to stay below two hearts. Hearts never go down, so be careful with this one.' : CARE_HEARTS[h]}</small></div>`;
}
function careMonHtml(e) {
  const m = mon(e.species), { to } = careGoal(e);
  return `<div class="care-mon" data-k="${esc(e.k)}">
    <div class="care-top">${sprite(e.species, '', m.name, e.shiny)}<div><b>${esc(displayName(e))}</b><small>${esc(m.name)}${!to ? ' · evolution not picked yet' : to !== e.species ? ` · planned as ${esc(mon(to).name)}` : ''}${e.nature ? ` · ${esc(e.nature)}` : ''}</small></div></div>
    ${careBodyHtml(e)}
  </div>`;
}
const careTable = (head, rows, hi = -1) => `<div class="care-scroll"><table class="care-table"><thead><tr>${head.map((x) => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.map((r, i) => `<tr class="${i === hi ? 'hi' : ''}">${r.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const careList = (items, tag = 'ul') => `<${tag} class="care-list">${items.map((x) => `<li>${x}</li>`).join('')}</${tag}>`;

/* A game says what differs in its own `care`: { open: where to find both, contests: false if it has none }. Without it, this is Hoenn. */
const careContests = () => (G.care || {}).contests !== false;
function careTrainingHtml() {
  return `<h3 class="care-h">Two stats, not all six</h3>
    <p>Each Pokémon can hold 510 training points in total, and only 252 of them in one stat. That fills two stats, with a few points left over. You can’t max everything. Spreading them evenly gives every stat a small boost that you’ll hardly notice:</p>
    ${careTable(['At level', 'A maxed stat', 'Spread over all six'], [20, 50, 100].map((l) => [`Lv ${l}`, `+${trainedGain(252, l)} in two stats`, `+${trainedGain(85, l)} in each`]))}
    <h3 class="care-h">The quickest way</h3>
    ${careList([
      (G.care || {}).open || 'Get the PlayNav from Wally in Petalburg Gym, just after you help him catch Ralts. Super Training and Pokémon-Amie are both in it.',
      '<b>Share out the unlocking.</b> All six Level 1 sessions open Level 2, and all six Level 2 sessions open Level 3. Different Pokémon can each do one, so give every session to someone who needs that stat.',
      '<b>Train the attacking stat first.</b> It makes every shot score more, whichever session you play.',
      '<b>Climb, don’t jump.</b> For each stat, play Level 1 three times, Level 2 twelve times, then Level 3 twelve times. That’s exactly 252 points in 27 sessions. Level 3 alone takes 21, but with an untrained Pokémon it’s miserable.',
      'Move up when you win with time to spare. Move back down if you keep running out of time. Losing costs nothing.',
      'Finish with one Level 1 session in a third stat.'
    ], 'ol')}
    <h3 class="care-h">Why Level 3 hurts</h3>
    <p>The targets leap up while your Pokémon’s shots stay weak. Each stat you train also makes it better at the game itself:</p>
    ${careTable(['Session', 'Level 1', 'Level 2', 'Level 3'], [['❤️ HP', '500', '2,500', '4,000'], ['⚔️ Attack', '300', '1,500', '2,500'], ['🛡️ Defence', '250', '1,500', '2,500'], ['🔮 Sp. Atk', '300', '1,500', '2,500'], ['🌟 Sp. Def', '200', '1,000', '2,000'], ['💨 Speed', '200', '1,000', '2,000']])}
    ${careTable(['Training this', 'Does this in the game'], [['Attack, Sp. Atk', 'Shots score more'], ['HP', 'Bigger balls, and you lose fewer points when hit'], ['Defence, Sp. Def', 'Charge refills faster, and your shield lasts longer'], ['Speed', 'You and your shots move faster']])}
    <h3 class="care-h">The trick: clear the whole set</h3>
    <p><b>White goals aren’t the main prize. They’re how you get the red goal.</b> From Level 2, score in every white goal before any vanish and a big red one appears. You can hit it again and again, so it’s your best source of points.</p>
    ${careList([
      '<b>White goals: be quick.</b> They turn yellow after about 8 seconds and vanish about 4 seconds later. Go for yellow ones first, and don’t wait for a full charge if a small shot will reach.',
      '<b>Look for pairs.</b> One shot can score in two goals.',
      '<b>Red goal: pour everything in.</b> It stays until you go about 10 seconds without scoring, so keep hitting it. Arrive with a full charge, then keep firing.',
      '<b>Then start the next set.</b> Goals come back in the same places, so you’ll soon know where to aim.'
    ], 'ol')}
    <h3 class="care-h">Staying out of trouble</h3>
    ${careList([
      'A purple glow means the balloon is about to fire. Let go of your shot, then move.',
      'Its shots chase where you’ve been, so keep sliding one way instead of wobbling on the spot.',
      'L blocks one hit. You can’t shoot while it’s up or use it twice in a row, so save it for shots you can’t dodge. Getting hit can cost 50 to 400 points.',
      'If the balloon raises a barrier, hit the yellow target on it once to break it.',
      'Up and down move you closer and further away. Closer helps slow balls land.'
    ])}
    <h3 class="care-h">Know your ball</h3>
    <p>Each kind of Pokémon has its own ball, shown at the top right of the touch screen. It changes how you should play, and evolving can change it.</p>
    ${careTable(['Ball', 'What it’s like', 'How to use it'], Object.values(CARE_BALLS).map((b) => [`${b.ic} ${b.n}`, b.feel, b.use]))}
    <h3 class="care-h">Punching bags worth keeping</h3>
    ${careTable(['Bag', 'What it does'], [['Double-Up', 'Doubles your next session, so Level 3 gives 24. Save it for Level 3.'], ['Large stat bag', '12 points without playing (Medium gives 4, Small gives 1).'], ['Strength', 'Your shots score double in the next session. The best one for your first try at Level 3.'], ['Big Shot, Toughen-Up, Swiftness', 'For the next session: bigger balls, fewer points lost when hit, or faster movement.'], ['Soothing', '+20 friendship, handy for Pokémon that evolve through friendship.'], ['Reset', 'Wipes all its training so you can start again. Tap the empty bag spot to find one; sessions never give it.']])}
    <h3 class="care-h">For a Nuzlocke</h3>
    ${careList([
      'Super Training gives no experience and nobody can faint, so it makes your team stronger without touching the level cap.',
      'Battles hand out training points too, and Exp. Share gives them to the whole party. Train a new catch before it battles much, or the wrong stats fill up the 510. If that has happened, use a Reset Bag.',
      'A Pokémon that fills all 510 unlocks secret sessions. They can give Fire, Water, Leaf, Thunder, Dusk, Shiny and Dawn Stones, and later Sun and Moon Stones, so one trained Pokémon can win stones for the others. You keep the unlock even after a Reset Bag.'
    ])}`;
}
function careAmieHtml() {
  return `<h3 class="care-h">What the hearts do</h3>
    ${careTable(['Hearts', 'Points', 'In story battles'], [['♥', '1', 'Nothing yet'], ['♥♥', '50', '1.2× experience. Lovely, but watch the level cap'], ['♥♥♥', '100', 'May survive a knockout hit at 1 HP (10%)'], ['♥♥♥♥', '150', 'Survives 15% of the time, 20% chance each turn to cure itself. From 200 points, foes miss it more often'], ['♥♥♥♥♥', '255', 'Survives 25% of the time, and double the critical hits']], 4)}
    <p>These don’t work while a Pokémon is Mega Evolved, or in the Battle Maison. Hearts never drop, unless you trade the Pokémon away. For a Nuzlocke, hanging on at 1 HP is the big one, so go for five hearts on the Pokémon you’d hate to lose.</p>
    <h3 class="care-h">The loop to five hearts</h3>
    ${careList([
      '<b>Play</b> a minigame. Three Pokémon join in, and winning makes all three happier and hungrier.',
      '<b>Stroke</b> each one until the hearts stop. Find its favourite spot: it looks delighted there and the same mood lasts longer. If it flinches, move away.',
      '<b>Feed</b> it your best treats until it’s full. Each win makes room for about two.',
      'Go again with the same three.'
    ], 'ol')}
    <p>Each round is worth about 15 points to each Pokémon with Deluxe treats, so five hearts takes about 17 rounds, and three Pokémon get there together. That’s worked out from the numbers below. One Smogon writer says it takes an hour or less.</p>
    <h3 class="care-h">Other good boosts</h3>
    ${careList([
      ...(careContests() ? ['<b>Contests: +20 each time</b> for a Pokémon you caught yourself, so 13 contests go from nothing to five hearts. They open in Slateport City.'] : []),
      '<b>Making Faces: +8.</b> When a smiley appears in the corner, copy five faces for the camera. It also lifts its mood for more strokes. Use good light.',
      'Battles make Pokémon hungrier, so feed them after a training session, not before.',
      'Metapod, Kakuna, Pineco, Silcoon, Cascoon and Shedinja can’t eat treats. Stroke those.'
    ])}
    <h3 class="care-h">What each thing is worth</h3>
    ${careTable(['Do this', 'Points'], [['Stroke (good mood)', '+3 a time'], ['Basic Poké Puff', '+2'], ['Frosted', '+3'], ['Fancy', '+4'], ['Deluxe', '+5'], ['Supreme (seasonal)', '+6'], ['Supreme Wish or Honor', '+10'], ['Making Faces', '+8'], ...(careContests() ? [['Contest', '+20']] : [])])}`;
}
function carePuffsHtml() {
  return `<p><b>Pick one minigame and get it to Unlimited.</b> Three stars on Easy opens Normal, then Hard, then Unlimited. Unlimited is where the Deluxe and Supreme treats are. How well you play matters more than how many you win, because a Pokémon only has room for about two treats after each game.</p>
    <h3 class="care-h">What a game pays</h3>
    ${careTable(['Stars', 'Easy', 'Normal', 'Hard', 'Unlimited'], [['★', '2 Basic', '2 Frosted', '2 Fancy', '2 Deluxe'], ['★★', '3 Basic', '3 Frosted', '3 Fancy', '3 Deluxe'], ['★★★', '4 Basic', '4 Frosted', '4 Fancy', '4 Deluxe, 1 Fancy'], ['★★★★', '5 Basic', '5 Frosted', '5 Fancy', '4 Deluxe, 2 Fancy'], ['★★★★½', '5 Basic, 1 Frosted', '5 Frosted, 1 Fancy', '5 Fancy, 1 Deluxe', '5 Deluxe, 1 Fancy'], ['★★★★★', '4 Basic, 2 Frosted', '4 Frosted, 2 Fancy', '4 Fancy, 2 Deluxe', '4 Deluxe, 2 Supreme']], 2)}
    <p>Three stars on Unlimited is the sweet spot: five good treats, nearly enough to fill all three players. Five stars only adds a little and takes a lot longer.</p>
    <h3 class="care-h">Which game?</h3>
    ${careTable(['Game', '3 stars on Unlimited', 'How to win it'], [
      ['🧶 Head It', '200 points', '<b>My pick.</b> Tap just as the yarn touches the head for 3 points instead of 1. After 15 good hits in a row, Fever doubles everything, so keeping the streak beats being fast. Blue yarn falls quickest. Three misses end it.'],
      ['🧩 Tile Puzzle', '1,000 points', 'The calm choice. Corners first, then edges, then the middle. The picture moves, so match colours, not details. Finishing a puzzle adds time.'],
      ['🍓 Berry Picker', '40 berries', 'Learn where each berry sits, then serve left to right. If they arrive at different times, serve whoever came first. Three mistakes end it.']
    ], 0)}
    <p class="note">No source I found names a fastest game. Head It is my pick because Fever doubles your points and a good run is short. If rhythm games aren’t your thing, Hard Tile Puzzle in 50 seconds or less pays 4 Fancy and 2 Deluxe.</p>
    <h3 class="care-h">Free treats</h3>
    ${careList(['Leave a good treat out in Decorate mode. Better ones bring more visitors, who can leave gifts, and changing the treat sends them away.', 'Once you’ve entered the Hall of Fame, visitors can bring Supreme Honor puffs (+10). On your birthday, look for Supreme Wish.'])}`;
}
function renderCare(page) {
  const list = caughtList().filter((e) => e.state !== 'dead' && mon(e.species));
  const party = list.filter((e) => e.state === 'team'), box = list.filter((e) => e.state !== 'team');
  let html = `<button class="btn small care-back" id="care-back">← Back to my team</button>` + headHtml('Amie & Super Training', 'Love and hard work, in the quickest order.');
  if (rule('noAmie')) html += '<p class="care-warn"><b>Your rules say no Pokémon-Amie boosts.</b> Keep everyone below two hearts (50 points). Super Training is still fine.</p>';
  html += `<dl class="care-qa">
    <div><dt>Can I train everything the same?</dt><dd>No. There are only enough points to max two stats, so pick two for each Pokémon.</dd></div>
    <div><dt>Which two?</dt><dd>Usually its best attack, then Speed if it’s quick or something sturdy if it’s slow. Your own team’s plans are below.</dd></div>
    <div><dt>What if it can evolve two ways?</dt><dd>You pick. Each evolution shows its own plan and the reasons, worked out from its stats, moves and nature. It isn’t a community vote.</dd></div>
    <div><dt>Winning Super Training?</dt><dd>Score in every white goal before any vanish. A big red goal appears, and you can hit it over and over. Work up through the levels.</dd></div>
    <div><dt>Five hearts, fast?</dt><dd>${rule('noAmie') ? 'Not with your rules on. Everyone stays below two hearts.' : 'Play, stroke, feed, repeat, with three Pokémon at once.' + (careContests() ? ' Contests give the biggest single boost.' : '')}</dd></div>
    <div><dt>Best treats, fast?</dt><dd>Get one minigame to Unlimited and aim for three stars each time.</dd></div>
  </dl>`;
  html += '<h2 class="ch"><small>Tick things off as you go</small>Who trains what</h2>';
  if (!list.length) html += '<p class="note">Catch someone on the Encounters page and their training plan appears here.</p>';
  if (party.length) html += `<div class="care-grid">${party.map(careMonHtml).join('')}</div>`;
  if (box.length) html += foldSec('care:box', !party.length, '<h3 class="care-h">In the box</h3>', `${box.length} resting`, `<div class="care-grid">${box.map(careMonHtml).join('')}</div>`);
  const sec = (id, title, sum, body) => foldSec('care:' + id, false, `<h2 class="ch">${title}</h2>`, sum, body);
  html += sec('train', '🏋️ Super Training guide', 'The red goal trick, when to move up a level, and punching bags', careTrainingHtml());
  html += sec('amie', '💗 Five hearts in Pokémon-Amie', 'What hearts do and the loop that fills them', careAmieHtml());
  html += sec('puffs', '🧁 The best treats, fast', 'Which minigame, star scores and rewards', carePuffsHtml());
  html += `<p class="source">Numbers are from <a href="https://bulbapedia.bulbagarden.net/wiki/Pokemon-Amie" target="_blank" rel="noopener">Bulbapedia</a> and <a href="https://www.serebii.net/xy/pokemonamie.shtml" target="_blank" rel="noopener">Serebii</a>. The Super Training tips also use the <a href="https://oraswiki.com/extras-side-quests/secret-super-training/" target="_blank" rel="noopener">ORAS Wiki</a>. The treat rewards were noted down by players, so yours may differ slightly. Training plans are worked out from base stats, level-up moves and nature. Bulbapedia also lists <a href="https://bulbapedia.bulbagarden.net/wiki/Petting" target="_blank" rel="noopener">favourite stroking spots</a>.</p>`;
  page.innerHTML = html;
  wireFolds(page);
  page.querySelector('#care-back').addEventListener('click', () => { ui.care = false; renderPage(); window.scrollTo(0, 0); });
  page.querySelectorAll('.care-mon').forEach((card) => wireCare(card, card.dataset.k, careMonHtml));
}
/* Saves ticks and hearts, then redraws just that card with `html`. */
function wireCare(card, k, html) {
  const put = (patch, focus) => {
    setEnc(k, { care: { ...(encOf(k).care || {}), ...patch } });
    const box = document.createElement('div'); box.innerHTML = html({ ...encOf(k), k });
    const fresh = box.firstElementChild; card.replaceWith(fresh); wireCare(fresh, k, html); fresh.querySelector(focus)?.focus();
  };
  card.querySelectorAll('[data-train]').forEach((c) => c.addEventListener('change', () => put({ t: { ...((encOf(k).care || {}).t || {}), [c.dataset.train]: c.checked ? 1 : 0 } }, `[data-train="${c.dataset.train}"]`)));
  card.querySelectorAll('[data-to]').forEach((b) => b.addEventListener('click', () => { // tap the picked one again to undo it
    const now = (encOf(k).care || {}).to; put({ to: now === b.dataset.to ? '' : b.dataset.to }, '.care-fork summary');
  }));
  card.querySelectorAll('[data-heart]').forEach((b) => b.addEventListener('click', () => {
    const n = +b.dataset.heart, now = (encOf(k).care || {}).h || 0;
    put({ h: n === now ? n - 1 : n }, `[data-heart="${n}"]`); // tap the last heart again to take it off
  }));
}
