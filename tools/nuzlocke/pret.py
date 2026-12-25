"""Reads trainer teams out of the pret decompilations (Gen 3 and 4 games)."""
import json, os, re

SPECIES_FIX = {'NIDORAN_F': 'nidoran-f', 'NIDORAN_M': 'nidoran-m', 'MR_MIME': 'mr-mime', 'MIME_JR': 'mime-jr', 'HO_OH': 'ho-oh', 'PORYGON_Z': 'porygon-z', 'FARFETCHD': 'farfetchd'}
sp = lambda s: SPECIES_FIX.get(s, s.lower().replace('_', '-'))


def ds_party(path):
    """pokeplatinum: res/trainers/data/*.json"""
    return _ds(json.load(open(path, encoding='utf-8'))['party'])


def hg_party(repo, i):
    """pokeheartgold: trainer number i in files/poketool/trainer/trainers.json"""
    return _ds(json.load(open(os.path.join(repo, 'files/poketool/trainer/trainers.json'), encoding='utf-8'))['trainers'][i]['party'])


def dp_party(repo, i):
    """pokediamond: trainer number i in files/poketool/trainer/trdata.json"""
    return _ds(json.load(open(os.path.join(repo, 'files/poketool/trainer/trdata.json'), encoding='utf-8'))['trdata'][i]['party'])


def _ds(party):
    out = []
    for p in party:
        m = {'k': sp(p['species'].replace('SPECIES_', '')), 'l': p['level'], 'm': [x.replace('MOVE_', '') for x in p.get('moves') or [] if x and x != 'MOVE_NONE']}
        i = (p.get('item') or '').replace('ITEM_', '').lower().replace('_', '-')
        if i and i != 'none': m['i'] = i
        out.append(m)
    return out


def gba_party(repo, name):
    """pokeemerald, pokefirered: the party named in src/data/trainers.h, read from src/data/trainer_parties.h.
    Teams without set moves come back without 'm'; build_game.py works out what they know at that level."""
    tr = open(os.path.join(repo, 'src/data/trainers.h'), encoding='utf-8').read()
    party = re.search(r'\[TRAINER_' + name + r'\] =.*?(sParty_\w+)', tr, re.S).group(1)
    src = open(os.path.join(repo, 'src/data/trainer_parties.h'), encoding='utf-8').read()
    body = re.search(r'\b' + party + r'\[\] = \{(.*?)\n\};', src, re.S).group(1)
    out = []
    for b in re.findall(r'\{\s*\.iv.*?\n    \}', body, re.S):
        m = {'k': sp(re.search(r'SPECIES_(\w+)', b).group(1)), 'l': int(re.search(r'\.lvl = (\d+)', b).group(1))}
        mv = [x for x in re.findall(r'MOVE_(\w+)', b) if x != 'NONE']
        if mv: m['m'] = mv
        i = re.search(r'ITEM_(\w+)', b)
        if i and i.group(1) != 'NONE': m['i'] = i.group(1).lower().replace('_', '-')
        out.append(m)
    return out


def ruby_party(repo, name):
    """pokeruby: the party of trainer TRAINER_<name>, like gba_party but with that repository's file names."""
    tr = open(os.path.join(repo, 'src/data/trainers_en.h'), encoding='utf-8').read()
    party = re.search(r'\[TRAINER_' + name + r'\] =.*?(gTrainerParty_\w+)', tr, re.S).group(1)
    src = open(os.path.join(repo, 'src/data/trainer_parties.h'), encoding='utf-8').read()
    body = re.search(r'\b' + party + r'\[\] = \{(.*?)\n\};', src, re.S).group(1)
    out = []
    for b in body.split('.level = ')[1:]:
        m = {'k': sp(re.search(r'SPECIES_(\w+)', b).group(1)), 'l': int(re.match(r'\d+', b).group())}
        mv = [x for x in re.findall(r'MOVE_(\w+)', b) if x != 'NONE']
        if mv: m['m'] = mv
        i = re.search(r'ITEM_(\w+)', b)
        if i and i.group(1) != 'NONE': m['i'] = i.group(1).lower().replace('_', '-')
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


def league_txt(path, tera=False):
    """domtronn/nuzlocke.data: leagues/<game>.txt, blocks of 'species|level|moves|ability|item|starter type'. tera: a seventh column says what it Terastallizes into."""
    out, cur = {}, None
    for line in open(path, encoding='utf-8'):
        line = line.strip()
        if line.startswith('--'): cur = out[line[2:].split('|')[0]] = []
        elif line and not line.startswith('#') and cur is not None:
            k, l, m, a, i, vs = (line.split('|') + [''] * 6)[:6]
            cur.append({'k': k, 'l': int(l), 'm': m.split(','), **({'a': a} if a else {}), **({'i': i} if i else {}), **({'vs': vs} if vs else {}), **({'tera': line.split('|')[6]} if tera and line.count('|') > 5 and line.split('|')[6] else {})})
    return out


def gb_party(repo, group, n):
    """pokecrystal, pokegold: team number n of a group in data/trainers/parties.asm. Teams without set moves come back without 'm'."""
    src = open(os.path.join(repo, 'data/trainers/parties.asm'), encoding='utf-8').read()
    body = re.search(r'^' + group + r'Group:(.*?)(?=^\w+Group:|\Z)', src, re.S | re.M).group(1)
    kind, rows = re.findall(r'TRAINERTYPE_(\w+)\n(.*?)db -1', body, re.S)[n - 1]
    assert kind in ('NORMAL', 'MOVES'), kind
    out = []
    for r in re.findall(r'db +(.+)', rows):
        l, k, *mv = [x.strip() for x in r.split(',')]
        k = {'FARFETCH_D': 'farfetchd', 'MR__MIME': 'mr-mime'}.get(k) or sp(k)
        out.append({'k': k, 'l': int(l), **({'m': [x.replace('PSYCHIC_M', 'PSYCHIC') for x in mv if x != 'NO_MOVE']} if mv else {})})
    return out


def rb_party(repo, group, n, lone=None, slots=None):
    """pokered, pokeyellow: team number n of <group>Data in data/trainers/parties.asm. Everyone knows the last four moves learned by
    that level. lone = (Pokémon, move) for Red and Blue's Gym Leaders; slots = [(Pokémon, slot, move)]; all counted from 1."""
    read = lambda f: open(os.path.join(repo, f), encoding='utf-8').read()
    body = re.search(r'^' + group + r'Data:\n(.*?)(?=^\w+Data:|\Z)', read('data/trainers/parties.asm'), re.S | re.M).group(1)
    row = [x.strip() for x in re.findall(r'^\s*db (.+?)(?:;.*)?$', body, re.M)[n - 1].split(',')]
    assert row.pop() == '0', row
    team = [(int(row[i]), row[i + 1]) for i in range(1, len(row), 2)] if row[0] == '$FF' else [(int(row[0]), k) for k in row[1:]]
    out = []
    for l, k in team:
        name = k.lower().replace('_', '')
        mv = [x for x in re.findall(r'\w+', re.search(r'db (.+?) *; level 1 learnset', read(f'data/pokemon/base_stats/{name}.asm')).group(1)) if x != 'NO_MOVE']
        learn = re.search(r'^' + name + r'EvosMoves:.*?; Learnset\n(.*?)db 0\n', read('data/pokemon/evos_moves.asm'), re.S | re.M | re.I).group(1)
        for at, m in re.findall(r'db (\d+), (\w+)', learn):
            if int(at) <= l and m not in mv: mv = (mv + [m])[-4:]
        out.append({'k': {'mrmime': 'mr-mime', 'nidoranm': 'nidoran-m', 'nidoranf': 'nidoran-f'}.get(name, name), 'l': l, 'm': mv})
    for i, slot, m in ([(lone[0], 3, lone[1])] if lone else []) + list(slots or []):
        out[i - 1]['m'][slot - 1:slot] = [m]
    for x in out: x['m'] = [m.replace('PSYCHIC_M', 'PSYCHIC') for m in dict.fromkeys(x['m'])]
    return out


def yellow_moves(repo):
    """pokeyellow: {(trainer class, team number): [(Pokémon, slot, move)]} from data/trainers/special_moves.asm"""
    out = {}
    for block in re.split(r'\n\s*db 0\n', open(os.path.join(repo, 'data/trainers/special_moves.asm'), encoding='utf-8').read()):
        head = re.search(r'db ([A-Z]\w*), (\d+)', block)
        if head: out[head.group(1), int(head.group(2))] = [(int(a), int(b), m) for a, b, m in re.findall(r'db (\d+), (\d+), (\w+)', block)]
    return out
