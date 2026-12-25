#!/usr/bin/env python3
"""Builds the generated block of one Nuzlocke diary game file.

  python3 build_game.py <game> --pokeapi <PokeAPI repo>/data/v2/csv [--pret <decompilation repo>]

Reads games/<game>.py (places, order and battles) and rewrites everything between the GENERATED markers in
assets/nuzlocke/<game id>.js. The rest of that file is written by hand and left alone."""
import argparse, importlib.util, json, os, re, sys
from collections import OrderedDict

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [HERE, os.path.join(HERE, 'games')]
from pokeapi import Dex, Encounters

ap = argparse.ArgumentParser()
ap.add_argument('game'); ap.add_argument('--pokeapi', required=True); ap.add_argument('--pret', default='')
args = ap.parse_args()
spec = importlib.util.spec_from_file_location('cfg', os.path.join(HERE, 'games', args.game.replace('-', '_') + '.py'))
cfg = importlib.util.module_from_spec(spec); spec.loader.exec_module(cfg)

dex = Dex(args.pokeapi, cfg.VERSION, cfg.DEXMAX, getattr(cfg, 'REGION', None), getattr(cfg, 'EXTRA', ()), getattr(cfg, 'POKEDEX', None))
enc = cfg.ENC(dex, cfg.CONDS) if hasattr(cfg, 'ENC') else Encounters(dex, cfg.CONDS)  # ENC: wild Pokémon that PokeAPI doesn't have
for place, k in getattr(cfg, 'DROP', ()):  # one-off battles that PokeAPI files under wild Pokémon
    for meth in enc.at[place]: enc.at[place][meth] = [x for x in enc.at[place][meth] if x[0] != k]
for a, z in getattr(cfg, 'MERGE', {}).items():  # methods to list together
    for place in enc.at:
        if a in enc.at[place]: enc.at[place][z] += enc.at[place].pop(a)
stage_no = {s: i for i, s in enumerate(cfg.STAGES)}
later = lambda *s: max(s, key=lambda x: stage_no[x])
used = set()

def area(line, dlc):
    """key | name | stage it opens | places  (places: 'loc/area,loc/area', or 'Label=loc/area; Label@gate=…') | flags"""
    p = [x.strip() for x in line.split('|')] + ['', '']
    key, name, stage, where, flags = p[:5]
    a = OrderedDict(k=key, n=name)
    parts = [(x.split('=')[0].strip(), x.split('=')[1]) if '=' in x else ('', x) for x in where.split(';')]
    parts = [(l, [y.strip() if '/' in y else y.strip() + '/' for y in w.split(',')]) for l, w in parts]
    gs = []
    for lab, places in parts:
        lab, _, own = lab.partition('@')
        for pl in places:
            assert pl in enc.at, f'unknown place {pl}'
            used.add(pl)
        gate2 = re.search(r'gate:([\w-]+)', flags)
        for meth, (m, label, gate, *ic) in cfg.METHODS.items():
            if f'no:{meth}' in flags: continue
            g = enc.mixed(places, meth, cfg.MIX[meth]) if meth in getattr(cfg, 'MIX', {}) else enc.group(places, meth)
            if not g: continue
            if meth == 'grass-spots' and set(g['k']) <= {'drilbur', 'excadrill'}: m, label, gate, *ic = cfg.METHODS['cave-spots']  # filed under grass, but they live in dust clouds
            if hasattr(cfg, 'RELABEL'): m, label, gate, *ic = cfg.RELABEL(meth, g, {x for pl in places for x in enc.at[pl]}, (m, label, gate, *ic))
            if meth == 'walk' and 'cave' in flags: label = 'Walking around inside'
            if meth in ('walk', *getattr(cfg, 'WITH_WALK', ())) and gate2 and not gate: gate = gate2.group(1)
            if own and (not gate or stage_no[cfg.GATES[own]] > stage_no[cfg.GATES[gate]]): gate = own
            gs.append(OrderedDict(m=m, l=label + (f' · {lab}' if lab else ''), lv=g.pop('lv'), gate=gate, **({'ic': ic[0]} if ic else {}), **g))
            if meth in getattr(cfg, 'NO_RATES', ()):
                for x in ('r', 'wr'): gs[-1].pop(x, None)
    allp = [p for _, ps in parts for p in ps]
    for on, m, label, gate, *by in cfg.SPECIAL:
        g = enc.extra_species(allp, by[0] if by else 'walk', on)
        if g: gs.append(OrderedDict(m=m, l=label, lv=g['lv'], gate=gate, k=g['k']))
    for g in getattr(cfg, 'ADD', {}).get(key, []):
        gs.insert(g.get('_at', len(gs)), OrderedDict((k, v) for k, v in g.items() if k != '_at'))
    merged = []  # the same thing in two parts of an area is one group
    for g in gs:
        same = next((x for x in merged if x['m'] == g['m'] and x['gate'] == g['gate'] and x['lv'] == g['lv'] and x.get('r') == g.get('r') and x.get('wr') == g.get('wr') and x['k'] == g['k']), None)
        if same: same['l'] = same['l'].split(' · ')[0]
        else: merged.append(g)
    a['m'] = list(OrderedDict.fromkeys(k for g in merged for k in g['k']))
    opens = [cfg.GATES[g['gate']] if g['gate'] else '' for g in merged]
    first = min(opens, key=lambda s: stage_no[s]) if opens else ''
    a['o'] = 'dlc' if dlc else later(stage, first)
    fl = re.search(r'fl:([\w-]+)', flags)
    if fl: a['f'] = fl.group(1)
    a['g'] = merged
    return a

chapters = []
for ch in cfg.CHAPTERS:
    A = []
    for line in ch['areas'].strip().splitlines():
        if line.strip(): A.append(area(line, ch.get('dlc', False)))
    if 'starter' in ch:
        s = ch['starter']
        A.insert(0, OrderedDict(k='starter', n=s['n'], m=s['m'], o='', g=[OrderedDict(m='gift', l=s['l'], lv='5', gate='', k=s['m'])]))
    chapters.append(OrderedDict(id=ch['id'], t=ch['t'], s=ch['s'], dlc=ch.get('dlc', False), a=A))
left = [p for p in enc.at if p not in used and any(m in cfg.METHODS for m in enc.at[p])]
if left: print('places not used:', ', '.join(left))

OLD_NAMES = {'faint-attack': 'feint-attack', 'smelling-salt': 'smelling-salts', 'hi-jump-kick': 'high-jump-kick', 'softboiled': 'soft-boiled', 'vicegrip': 'vice-grip'}
def mv(k):
    k = k.lower().replace('_', '-')
    k = OLD_NAMES.get(k, k)
    if k not in dex.move:
        k = {x.replace('-', ''): x for x in dex.move}.get(k.replace('-', ''), k)
    assert k in dex.move, f'unknown move {k}'
    return k
used_moves = set()
battles = []
for b in cfg.battles(args.pret, dex):
    for x in b['mons']:
        assert x['k'] in dex.name and False or x['k'] in dex.key.values(), x['k']
        if not x.get('m'):  # no set moves: the last four it learned
            p = dex.pid[next(i for i, k in dex.key.items() if k == x['k'])]
            known = sorted(((l, i, m) for i, (m, l) in enumerate(dex.levelup[p].items()) if l <= x['l']), key=lambda t: t[:2])
            x['m'] = [m for _, _, m in known[-4:]]
        x['m'] = [mv(m) for m in x['m']]
        used_moves.update(x['m'])
        if 'a' not in x:
            ab = dex.ability.get(dex.pid[next(i for i, k in dex.key.items() if k == x['k'])], [])
            if len(ab) == 1: x['a'] = ab[0]
    battles.append(b)
T = dex.tables(cfg.EVO_TEXT)
MOVES = OrderedDict((m, [dex.move[m]['n'], dex.move[m]['t'], dex.move[m]['c'], dex.move[m]['p']]) for m in sorted(used_moves))
out = OrderedDict(DEX=T['DEX'], MOVES=MOVES, CHAPTERS=chapters, BATTLES=battles, EVO_HOW=T['EVO_HOW'], STATS=T['STATS'], LEARN=T['LEARN'], LMOVES=T['LMOVES'], EVO_LV=T['EVO_LV'])
if hasattr(cfg, 'ONLY'): out = OrderedDict((k, out[k]) for k in cfg.ONLY)  # a paired version that borrows the rest
block = '\n'.join(f'const {k}={json.dumps(v, ensure_ascii=False, separators=(",", ":"))};' for k, v in out.items())
path = os.path.join(HERE, '..', '..', 'assets', 'nuzlocke', cfg.ID + '.js')
A, B = '/* GENERATED by tools/nuzlocke/build_game.py: change the config there, not here */', '/* END GENERATED */'
src = open(path, encoding='utf-8').read() if os.path.exists(path) else f'(() => {{\n{A}\n{B}\n}})();\n'
i, j = src.index(A), src.index(B)
open(path, 'w', encoding='utf-8').write(src[:i] + A + '\n' + block + '\n' + src[j:])
items = sorted({i for e in T['EVO_HOW'].values() for i in e.get('i', [])})
print(cfg.ID, 'areas', sum(len(c['a']) for c in chapters), 'battles', len(battles), 'bytes', len(block)); print('evolution items:', ' '.join(items))
