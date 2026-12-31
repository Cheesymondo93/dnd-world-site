/* Trainer rematches: a page of the Nuzlocke diary, opened from the Challenges tab (ui.rematch).
 *
 * Only games with a `rematches` list show it (Omega Ruby and Alpha Sapphire: hoenn-rematches.js). Like the other pages it uses the
 * diary's own helpers (G, D, mon, MOVES, foldSec, openMatchup…), and only when it's called, so it can load before them.
 * d.rematch[trainer id] = { at: when you ticked them, s: which team you beat, n: times beaten }. at: 0 = unticked again.
 * A tick only counts for the team it was made for: when a badge brings a stronger team, the trainer is back on the list. */
const REMATCH = (() => {
  const NOTES = {
    'gabby-ty': 'You first meet them on Route 111. After each interview they move on, so they can turn up anywhere in Hoenn.',
    'scall-ion': 'Fans weren’t sure exactly when their Lv 34 team appears. The others are confirmed.',
    'wally-1': 'He waits at the Battle Maison once you’ve beaten a Battle Chatelaine there in a Super Battle.',
    'wally-2': 'His team for every rematch after the first.'
  };
  /* Moves that cost Nuzlockes, worst first: [how bad, what it does]. */
  const WATCH = {};
  const add = (n, text, moves) => moves.split(' ').forEach((m) => { WATCH[m] = [n, text]; });
  add(9, 'knocks out in one hit if it lands. It can’t work on anyone a higher level than the user', 'guillotine horn-drill sheer-cold fissure');
  add(8, 'an enormous blast that also knocks out the user', 'explosion self-destruct');
  add(7, 'everyone in battle faints three turns later, so switch out', 'perish-song');
  add(6, 'doubles its Attack or more, so don’t give it a free turn', 'swords-dance belly-drum');
  add(6, 'makes it stronger and faster at once', 'dragon-dance shell-smash');
  add(6, 'makes it stronger every time it’s used', 'nasty-plot tail-glow calm-mind bulk-up coil');
  add(5, 'puts you to sleep', 'spore sleep-powder sing hypnosis grass-whistle yawn');
  add(5, 'pays your physical hit back double', 'counter');
  add(5, 'pays your special hit back double', 'mirror-coat');
  add(5, 'pays your last hit back, and a half more', 'metal-burst');
  add(5, 'stops you switching out', 'mean-look spider-web');
  add(4, 'drags out someone else from your party', 'roar whirlwind dragon-tail');
  add(4, 'cuts your HP down to match its own', 'endeavor');
  add(4, 'halves your HP', 'super-fang');
  add(4, 'gets stronger the less HP it has left', 'reversal flail');
  add(4, 'traps you and hurts you each turn', 'wrap clamp whirlpool sand-tomb');
  add(4, 'uses your own Attack against you', 'foul-play');
  add(4, 'always a critical hit', 'storm-throw');
  add(4, 'poison that gets worse each turn', 'toxic');
  add(3, 'lands two turns later, even after a switch', 'future-sight');
  add(3, 'hits before you can move', 'extreme-speed sucker-punch mach-punch aqua-jet quick-attack');
  add(3, 'drains HP every turn', 'leech-seed');
  const FIXED = { 'dragon-rage': 40, 'sonic-boom': 20 };
  const LAZY = ['slakoth', 'slaking'];

  const has = () => !!(G.rematches && G.rematches.length);
  const all = () => (G.rematches || []).filter((t) => t.at !== 'Battle Resort' || D().opts.dlc || D().defeated.d5);
  const reached = (s) => s === '' || !!D().defeated[s];
  const teamOf = (t) => t.teams.filter((x, i) => !i || reached(x.s)).pop();
  const nextOf = (t) => t.teams[t.teams.indexOf(teamOf(t)) + 1];
  const open = (t) => reached(t.o);
  const recOf = (t) => (D().rematch || {})[t.id] || {};
  const beaten = (t) => { const r = recOf(t); return !!r.at && r.s === teamOf(t).s; };
  const grown = (t) => { const r = recOf(t); return !!r.at && r.s !== teamOf(t).s; };
  const top = (team) => Math.max(...team.mons.map((m) => m.l));
  const when = (s) => (s === '' ? 'First battle' : s === 'd5' ? 'After the Delta Episode' : (STAGES.find((x) => x.id === s) || {}).t || '');
  const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);
  const names = (team) => team.mons.map((m) => `${esc(mon(m.k).name)} ${m.l}`).join(', ');
  const battleOf = (t) => ({ id: 'rematch:' + t.id, who: t.who, at: t.at, kind: 'rematch', major: 0, mons: teamOf(t).mons });
  const party = () => livingMons().filter((e) => e.state === 'team');

  function put(ids, on) {
    const d = D(); d.rematch = { ...(d.rematch || {}) };
    all().filter((t) => ids.includes(t.id)).forEach((t) => { const r = recOf(t); d.rematch[t.id] = on ? { at: Date.now(), s: teamOf(t).s, n: (r.n || 0) + 1 } : { ...r, at: 0 }; });
    save();
  }

  /* ---------- What to watch out for ---------- */
  const isHit = (x) => x[3] > 0;
  function stab(m, x) { const st = statsOf(m.k); return x[3] * (mon(m.k).types.includes(x[1]) ? 1.5 : 1) * (x[2] === 'p' ? st[1] : st[3]) / 80; }
  function watchHtml(t) {
    const mons = teamOf(t).mons, seen = new Map(), lv = top(teamOf(t));
    const put = (mv, m, n, text) => { const w = seen.get(mv); if (w) w.who.add(mon(m.k).name); else seen.set(mv, { mv, n, text, who: new Set([mon(m.k).name]) }); };
    mons.forEach((m) => m.m.forEach((mv) => {
      const x = MOVES[mv]; if (!x) return;
      if (WATCH[mv]) put(mv, m, ...WATCH[mv]);
      else if (FIXED[mv]) { if (lv <= 30) put(mv, m, 6, `always takes ${FIXED[mv]} HP, whatever your defences`); } else if (isHit(x) && x[3] >= 80 && stab(m, x) >= 100) put(mv, m, 4 + stab(m, x) / 1000, `a very hard ${titleCase(x[1])} hit (${x[3]} power)`);
    }));
    /* Super effective on someone in the party right now. */
    const us = party(), hits = new Map();
    mons.forEach((m) => m.m.forEach((mv) => {
      const x = MOVES[mv]; if (!x || !isHit(x)) return;
      us.forEach((e) => {
        const f = typeEff(x[1], mon(e.species).types); if (f < 2) return;
        const h = hits.get(mv) || { mv, who: new Set(), us: new Map(), pow: 0 }; hits.set(mv, h);
        h.who.add(mon(m.k).name); h.us.set(e.k, [displayName(e), f]); h.pow = Math.max(h.pow, stab(m, x) * f);
      });
    }));
    const pill = (mv) => { const x = MOVES[mv]; return `<span class="move" style="--tyc:${TYPE_COLORS[x[1]]}">${esc(x[0])}</span>`; };
    const rows = [...hits.values()].sort((a, b) => b.pow - a.pow).slice(0, 3).map((h) => `<li>${pill(h.mv)} <span>from ${esc([...h.who].join(' and '))} is super effective on ${[...h.us.values()].map(([n, f]) => `<b>${esc(n)}</b>${f >= 4 ? ' (×4)' : ''}`).join(', ')}</span></li>`);
    const more = [...seen.values()].sort((a, b) => b.n - a.n).slice(0, 4).map((w) => `<li>${pill(w.mv)} <span>(${esc([...w.who].join(', '))}) ${esc(w.text)}</span></li>`);
    const lazy = mons.find((m) => LAZY.includes(m.k));
    const tip = lazy ? `<li><span class="tag good">Tip</span> <span>${esc(mon(lazy.k).name)} only attacks every other turn (Truant), so heal or switch while it loafs about.</span></li>` : '';
    return rows.length || more.length || tip ? `<h4 class="rm-h">⚠ Moves to watch out for</h4><ul class="rm-watch">${rows.join('')}${more.join('')}${tip}</ul>` : '<p class="note">Nothing nasty on this team.</p>';
  }

  /* ---------- One trainer ---------- */
  function monHtml(m, i) {
    const p = mon(m.k);
    return `<div class="tmon" role="button" tabindex="0" data-rm-mu="${i}" aria-label="Type matchups for ${esc(p.name)}">${sprite(m.k, '', p.name)}<div class="tn">${esc(p.name)}<b>Lv ${m.l}</b></div><div>${p.types.map(tyPill).join(' ')}</div>
      <div class="ab">${m.a ? esc(titleCase(m.a)) : ''}${m.i ? ' · holds ' + esc(titleCase(m.i)) : ''}</div>
      <div class="mv">${m.m.map((mv) => { const x = MOVES[mv]; return x ? `<span class="move" style="--tyc:${TYPE_COLORS[x[1]]}" title="${esc(titleCase(x[1]))}${x[3] ? ` · ${x[3]} power` : ''}">${esc(x[0])}${x[3] ? `<i>${x[3]}</i>` : ''}</span>` : ''; }).join('')}</div><span class="mu-hint">⚔ Tap for matchups</span></div>`;
  }
  function levelTag(t) {
    const hi = top(teamOf(t)), cap = levelCap(), best = Math.max(0, ...party().map(myLevel));
    if (cap && hi > cap.level) return '<span class="tag bad">Above your level cap</span>';
    if (best && hi > best + 2) return '<span class="tag warn">Stronger than your party</span>';
    return best && hi >= best - 6 ? '<span class="tag good">Good practice</span>' : '';
  }
  function trainerHtml(t) {
    const team = teamOf(t), nx = nextOf(t), r = recOf(t), done = beaten(t);
    const head = `<div class="rm-head"><b class="rm-who">${esc(t.who)}</b> ${t.two ? '<span class="tag">Double battle</span>' : ''} ${grown(t) ? '<span class="tag warn">New stronger team</span>' : ''} ${done ? '' : levelTag(t)}
      <div class="rm-mini">${team.mons.map((m) => sprite(m.k, '', mon(m.k).name)).join('')}<span class="note">Lv ${top(team)}</span></div></div>`;
    const body = `<p class="note rm-when">${team.s === '' ? `Their first battle team${nx ? '. It hasn’t grown yet' : ''}.` : `Their rematch team, ${esc(lower(when(team.s)))}. Never battled them? The first time they only have ${names(t.teams[0])}.`}${NOTES[t.id] ? ' ' + esc(NOTES[t.id]) : ''}</p>
      <div class="mons">${team.mons.map(monHtml).join('')}</div>${watchHtml(t)}
      <p class="rm-next">${nx ? `<b>Next, ${esc(lower(when(nx.s)))}:</b> ${names(nx)}` : 'This is the strongest their team gets.'}</p>
      <p class="note">${t.gift ? `Possible rematch prize: ${esc(t.gift)} (${t.pc}% chance).` : ''}${r.n ? ` You’ve ticked them ${r.n === 1 ? 'once' : r.n + ' times'}.` : ''}</p>
      ${t.teams.length > 1 ? `<details class="more-spots"><summary>See all ${t.teams.length} teams</summary><ul class="rm-all">${t.teams.map((x) => `<li class="${x === team ? 'on' : ''}"><b>${esc(when(x.s))}:</b> ${names(x)}</li>`).join('')}</ul></details>` : ''}`;
    return `<article class="rm ${done ? 'done' : ''}" data-rm="${t.id}"><label class="rm-tick" title="${done ? 'Ready to battle again? Take the tick off' : 'Tick when you’ve beaten them'}"><input type="checkbox" ${done ? 'checked' : ''} aria-label="Beat ${esc(t.who)}"></label>${foldSec('rm:' + t.id, foldOpen('rm:' + t.id, false), head, '', body, 'rm-fold')}</article>`;
  }

  /* ---------- The page ---------- */
  function cardHtml() {
    if (!has()) return '';
    const now = all().filter(open), left = now.filter((t) => !beaten(t)).length;
    return `<button class="care-card rm-card" id="open-rematch"><span class="cc-ic" aria-hidden="true">🔁</span><span><b>Trainer rematches</b><small>${left} of ${now.length} left to battle, with their teams right now</small></span><span class="cc-go" aria-hidden="true">→</span></button>`;
  }
  const show = () => { tab = 'challenges'; ui.care = false; ui.rematch = true; syncTabs(); renderPage(); window.scrollTo(0, 0); };
  const wireCard = (page) => page.querySelector('#open-rematch')?.addEventListener('click', show);
  /* From the search box: open the page with this trainer unfolded. */
  function openTrainer(id) {
    const d = D(); d.fold = { ...(d.fold || {}), ['rm:' + id]: 1 }; ui.rmHide = false; if (!open(all().find((t) => t.id === id))) d.fold['rm-later'] = 1; show();
    (document.querySelector(`[data-rm="${CSS.escape(id)}"]`) || document.querySelector('.fold[data-fold="rm-later"]'))?.scrollIntoView({ block: 'center' });
  }
  function render(page) {
    const list = all(), now = list.filter(open), later = list.filter((t) => !open(t)), ticked = now.filter(beaten), hide = !!ui.rmHide;
    const places = (ts) => [...new Set(ts.map((t) => t.at))];
    let html = '<button class="btn small care-back" id="rm-back">← Back to challenges</button>' + headHtml('Trainer rematches', `📍 ${esc(currentStage().t)}`);
    html += `<p>These trainers battle you again, and their teams grow as you earn badges. You’re seeing the teams they have <b>right now</b>.</p>
      <ul class="rm-how"><li><b>Beat one?</b> Tick them off.</li><li><b>Ready again?</b> Open the Trainers tab of your PokéNav’s AreaNav. A white dot on the map means someone there wants to battle, so take their tick off.</li><li><b>New badge?</b> Anyone with a stronger team comes back onto the list by themselves.</li></ul>
      ${reached('1') ? '' : '<p class="care-warn"><b>Rematches start after the Stone Badge.</b> Until then these are their first battle teams.</p>'}
      <div class="toolbar"><span class="pill">${ticked.length} of ${now.length} ticked</span><label class="toggle"><input type="checkbox" id="rm-hide" ${hide ? 'checked' : ''}> Hide ticked trainers</label>
        ${ticked.length ? '<button class="btn small" id="rm-clear">Untick everyone</button>' : ''}</div>`;
    places(now).forEach((at) => {
      const ts = now.filter((t) => t.at === at), vis = hide ? ts.filter((t) => !beaten(t)) : ts; if (!vis.length) return;
      html += `<h2 class="ch"><small>${ts.filter(beaten).length} of ${ts.length} ticked</small>${esc(at)}</h2>${vis.map(trainerHtml).join('')}`;
    });
    if (hide && ticked.length === now.length) html += '<div class="empty"><span class="big">Everyone’s beaten!</span>Check your AreaNav for white dots, then untick whoever is ready.</div>';
    if (later.length) {
      html += foldSec('rm-later', foldOpen('rm-later', false), '<h2 class="ch">Later in your journey</h2>', `${later.length} more trainers`,
        `<ul class="rm-later">${places(later).map((at) => { const ts = later.filter((t) => t.at === at); return `<li><b>${esc(at)}</b> <span class="note">${esc(when(ts[0].o))}</span><br>${ts.map((t) => `${esc(t.who)} (from Lv ${top(t.teams[0])})`).join(', ')}</li>`; }).join('')}</ul>`);
    }
    html += `<p class="source">Teams and when they change are from <a href="https://bulbapedia.bulbagarden.net/wiki/User:CycloneGU/ORAS_Trainer_Data" target="_blank" rel="noopener">Bulbapedia’s rematch tables</a>, and moves and rewards from <a href="https://serebii.net/omegarubyalphasapphire/trainer" target="_blank" rel="noopener">Serebii</a>. Nobody has worked out exactly how long a trainer takes to be ready again, so the AreaNav is the way to know.</p>`;
    page.innerHTML = html;
    wireFolds(page);
    const again = () => { const y = window.scrollY; renderPage(); window.scrollTo(0, y); };
    page.querySelector('#rm-back').addEventListener('click', () => { ui.rematch = false; renderPage(); window.scrollTo(0, 0); });
    page.querySelector('#rm-hide').addEventListener('change', (ev) => { ui.rmHide = ev.target.checked; again(); });
    page.querySelector('#rm-clear')?.addEventListener('click', () => { put(ticked.map((t) => t.id), false); again(); });
    page.querySelectorAll('.rm').forEach((art) => {
      const t = list.find((x) => x.id === art.dataset.rm);
      art.querySelector('.rm-tick input').addEventListener('change', (ev) => { put([t.id], ev.target.checked); again(); document.querySelector(`[data-rm="${CSS.escape(t.id)}"] .rm-tick input`)?.focus({ preventScroll: true }); });
      art.querySelectorAll('[data-rm-mu]').forEach((el) => {
        const go = (ev) => { ev.preventDefault(); openMatchup(battleOf(t), teamOf(t).mons[+el.dataset.rmMu]); };
        el.addEventListener('click', go);
        el.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') go(ev); });
      });
    });
  }
  return { has, all, open, teamOf, beaten, top, cardHtml, wireCard, show, openTrainer, render, nameOf: (id) => (all().find((t) => t.id === id) || {}).who || 'a trainer' };
})();
