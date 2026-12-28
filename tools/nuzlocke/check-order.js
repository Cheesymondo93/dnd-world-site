/* Prints each game's areas in the order you can first catch there, after assets/nuzlocke/catch-order.js has moved them, and
 * reports mistakes: unknown areas, stages, gates or items, and areas listed at a stage where nothing can be caught yet.
 * An area marked * has no encounter you can get without an item. Usage: node check-order.js [game] */
const fs = require('fs'), path = require('path'), DIR = path.join(__dirname, '../../assets/nuzlocke/');
global.window = {}; global.document = { write() {} }; global.localStorage = { getItem: () => null }; global.location = { hash: '' };
const loaded = new Set(), run = (f) => { if (!loaded.has(f)) { loaded.add(f); (0, eval)(fs.readFileSync(DIR + f + '.js', 'utf8')); } };
run('catch-order'); run('games');
let bad = 0;
const oops = (...m) => { bad++; console.log('PROBLEM', ...m); };
for (const { id, files } of window.NUZLOCKE_INDEX) {
  files.forEach(run);
  const g = window.NUZLOCKE_GAMES[id], { CHAPTERS, STAGES, GATE, KEY_ITEMS } = g.data, fix = (window.NUZLOCKE_CATCH[id] || { areas: {} }).areas;
  const areas = CHAPTERS.filter((c) => !c.dlc).flatMap((c) => c.a), keys = areas.map((a) => a.k), at = (s) => STAGES.findIndex((x) => x.id === (s || ''));
  Object.entries(fix).forEach(([k, f]) => [k, f.after].forEach((x) => { if (x && !keys.includes(x)) oops(id, 'has no area', x); }));
  window.nuzlockeCatchOrder(g);
  Object.entries(GATE).forEach(([k, v]) => {
    if (at(v.stage) < 0) oops(id, 'gate', k, 'has an unknown stage', v.stage);
    if (v.item && !KEY_ITEMS.some((i) => i.id === v.item)) oops(id, 'gate', k, 'needs an unknown item', v.item);
  });
  areas.forEach((a) => {
    if (at(a.o) < 0) return oops(id, a.k, 'has an unknown stage', a.o);
    if (!a.g) return;
    a.g.forEach((x) => [x.gate, x.also].forEach((y) => { if (y && !GATE[y]) oops(id, a.k, 'has an unknown gate', y); }));
    const first = Math.min(...a.g.map((x) => Math.max(at(a.o), ...[x.gate, x.also].map((y) => (y && GATE[y] ? at(GATE[y].stage) : 0)))));
    if (first !== at(a.o)) oops(id, a.k, `opens at "${a.o}" but nothing can be caught before "${STAGES[first].id}"`);
  });
  if (process.argv[2] && process.argv[2] !== id) continue;
  console.log(`\n${id}`);
  STAGES.forEach((s) => {
    const l = areas.filter((a) => (a.o || '') === s.id).sort((a, b) => a.c - b.c);
    if (l.length) console.log(`  ${s.t}: ${l.map((a) => a.n + (a.g && a.g.every((x) => x.gate) ? '*' : '')).join(', ')}`);
  });
}
console.log(bad ? `\n${bad} problem(s)` : '\nNo problems found');
process.exitCode = bad ? 1 : 0;
