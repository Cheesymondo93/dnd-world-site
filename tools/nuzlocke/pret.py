"""Reads trainer teams out of the pret decompilations (Gen 3 and 4 games)."""
import json, os, re

SPECIES_FIX = {'NIDORAN_F': 'nidoran-f', 'NIDORAN_M': 'nidoran-m', 'MR_MIME': 'mr-mime', 'MIME_JR': 'mime-jr', 'HO_OH': 'ho-oh', 'PORYGON_Z': 'porygon-z', 'FARFETCHD': 'farfetchd'}
sp = lambda s: SPECIES_FIX.get(s, s.lower().replace('_', '-'))


def ds_party(path):
    """pokeplatinum: res/trainers/data/*.json"""
    out = []
    for p in json.load(open(path, encoding='utf-8'))['party']:
        m = {'k': sp(p['species'].replace('SPECIES_', '')), 'l': p['level'], 'm': [x.replace('MOVE_', '') for x in p.get('moves') or [] if x and x != 'MOVE_NONE']}
        i = (p.get('item') or '').replace('ITEM_', '').lower().replace('_', '-')
        if i and i != 'none': m['i'] = i
        out.append(m)
    return out


def by_starter(teams):
    """teams = {type the player picked: party}. Pokémon everyone faces are listed once, the rest say which starter they go with."""
    out, sig = [], lambda m: json.dumps(m, sort_keys=True)
    sets = {t: [sig(m) for m in p] for t, p in teams.items()}
    done = set()
    for i in range(max(len(p) for p in teams.values())):
        for t, p in teams.items():
            if i >= len(p): continue
            s = sig(p[i])
            if all(s in v for v in sets.values()):
                if s not in done: done.add(s); out.append(p[i])
            else: out.append({**p[i], 'vs': t})
    return out
