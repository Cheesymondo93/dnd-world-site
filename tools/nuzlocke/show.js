// node show.js <game id> [area name filter]: prints a game file's encounters and battles, for checking against a guide
const fs = require('fs'), path = require('path');
global.window = {}; const id = process.argv[2], want = process.argv[3];
const s = fs.readFileSync(path.join(__dirname, '../../assets/nuzlocke', id + '.js'), 'utf8');
const i = s.indexOf('/* GENERATED'), j = s.indexOf('/* END GENERATED */');
const g = new Function(s.slice(i, j) + 'return {CHAPTERS,BATTLES,EVO_HOW,DEX};')();
if (want !== 'battles') for (const c of g.CHAPTERS) for (const a of c.a) if (!want || a.n.includes(want)) { console.log(`## ${c.id} ${a.n} | opens ${a.o || 'start'}`); for (const x of a.g) console.log('  ', x.m, x.l, 'Lv ' + x.lv, x.gate, x.r ? JSON.stringify(x.r) : x.wr ? JSON.stringify(x.wr) : x.k.join(',')); }
if (!want || want === 'battles') for (const b of g.BATTLES) console.log(b.id, b.who, '@', b.at, '|', b.mons.map((m) => `${m.k} ${m.l}${m.vs ? ' vs ' + m.vs : ''}${m.a ? ' ' + m.a : ''}`).join(', '));
