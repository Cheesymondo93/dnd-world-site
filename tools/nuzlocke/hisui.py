"""Wild Pokémon of Hisui, which PokeAPI doesn't have. Two sources, both cloned (set PKHEX and ALTISSIMO):
  altissimo1.github.io: every spot on the map where someone appears, with levels, time of day and weather.
  kwsch/PKHeX: which landmarks each of those spots can belong to, and who comes out of space-time distortions.
A spot goes to the nearest landmark it can belong to. Landmarks have no positions of their own in either source, so each one
sits in the middle of its spots, starting from the spots that can only be there. Alphas that stand in one place are left out."""
import collections, json, math, os, re, struct
from altissimo import ROOT
from paldea import RES, linked, places, slug
from pokeapi import Encounters

SPOTS = os.path.join(ROOT, 'Supplementary-Series/Legends/Legends-Arceus/Pokemon/json')
LANDS = {'fieldlands': 7, 'mirelands': 8, 'coastlands': 9, 'highlands': 10, 'icelands': 11}
INSIDE = ('Wayward Cave', 'Snowpoint Temple')
# Camps, arenas and the smallest corners count as part of the landmark next door
JOIN = {'Fieldlands Camp': 'Aspiration Hill', 'Heights Camp': 'Deertrack Heights', 'Grandtree Arena': 'The Heartwood', 'Mirelands Camp': 'Golden Lowlands',
        'Bogbound Camp': 'Sludge Mound', 'Diamond Settlement': 'Diamond Heath', 'Brava Arena': 'Cloudpool Ridge', 'Beachside Camp': 'Ginkgo Landing',
        'Coastlands Camp': 'Deadwood Haunt', 'Molten Arena': 'Firespit Island', 'Summit Camp': 'Cloudcap Pass', 'Moonview Arena': 'Cloudcap Pass',
        'Highlands Camp': 'Heavenward Lookout', 'Mountain Camp': 'Heavenward Lookout', 'Icepeak Camp': 'Secret Hollow', 'Icepeak Arena': 'Arena’s Approach',
        'Snowfall Hot Spring': 'Icepeak Cavern', 'Snowfields Camp': 'Crevasse Passage'}
LEVELS = lambda s: tuple(int(x) for x in (s.split('-') * 2)[:2])


def table(dex):
    """[(landmarks, kind, {(species, form, low, high)})], without alphas."""
    out = []
    names = {dex.no[i]: re.sub('-hisui$', '', k) for i, k in dex.key.items()}
    for a in linked(os.path.join(RES, 'legality/wild/Gen8/encounter_la.pkl')):
        at = a[0] + 1 + (a[0] + 1) % 2
        rows = [struct.unpack_from('<H6B', a, at + 2 + i * 8) for i in range(a[at + 1])]
        out.append((list(a[1:1 + a[0]]), a[at], {(names[r[0]], r[1], r[3], r[4]) for r in rows if not r[2] and r[0] in names}))
    return out


def hisui(dex, conds):
    enc, names, tab = Encounters(dex, conds), places('la'), table(dex)
    base = {re.sub('-hisui$', '', k): k for k in dex.key.values()}
    plain = lambda icon: re.sub(r'-(plant|sandy|trash|east|west|white|hisui)$', '', icon.split('/')[-1][:-4])
    for land, no in LANDS.items():
        spots = []
        for s in json.load(open(os.path.join(SPOTS, land + '-spawns.json'), encoding='utf-8')):
            if any('alpha' in g['conditions'] for g in s['groups']): continue
            full = [x for x in s['full'] if 'Special Event' not in x['headingEng']]
            rows = [(plain(i), *LEVELS(lv), x['headingEng']) for x in full for i, lv in zip(x['icon'], x['levels1']) if lv]
            if not rows: continue
            inside = next((n for n in INSIDE if n in rows[0][3]), None)
            who = {r[:3] for r in rows}
            can = {l for L, kind, e in tab if L[0] == no and kind in (0, 2) and who <= {(k, a, b) for k, _, a, b in e} for l in L[1:]}
            g = s['groups'][0]
            spots.append(((float(g['iconLeft'][:-1]), float(g['iconTop'][:-1])), rows, {names.index(inside)} if inside else can, g['conditions']))
        middle = {}
        for l in set().union(*(c for _, _, c, _ in spots)):
            w = [(1 / len(c) ** 2, p) for p, _, c, _ in spots if l in c]
            middle[l] = tuple(sum(x * p[i] for x, p in w) / sum(x for x, _ in w) for i in (0, 1))
        for _ in range(15):
            home = collections.defaultdict(list)
            for s in spots:
                if s[2] or middle: home[min(s[2] or middle, key=lambda l: math.dist(middle[l], s[0]))].append(s)
            middle.update({l: tuple(sum(s[0][i] for s in v) / len(v) for i in (0, 1)) for l, v in home.items()})
        for a, b in JOIN.items():
            if names.index(a) in home: home[names.index(b)] += home.pop(names.index(a))
        for l, v in home.items():
            seen = collections.defaultdict(lambda: collections.defaultdict(list))  # species -> how -> levels
            for _, rows, _, cond in v:
                way = next((c for c in ('water', 'tree', 'ore') if c in cond), '')
                for k, lo, hi, when in rows:
                    how = way or ('weather' if ' - ' in when.replace('Cave - ', '').replace('Temple - ', '') else 'night' if when.startswith('Night') else 'day' if when.startswith('Day') else 'land')
                    seen[k][how].append((lo, hi))
            for k, hows in seen.items():
                if hows.keys() & {'day', 'land'}:  # the easy way to meet it is enough
                    for h in ('day', 'night', 'weather'): hows['land'] += hows.pop(h, [])
                elif 'night' in hows: hows['night'] += hows.pop('weather', [])
                for h, lv in hows.items():
                    enc.at[slug(names[l]) + '/'][h].append((base[k], min(x[0] for x in lv), max(x[1] for x in lv), 1, {}))
        rift = collections.defaultdict(list)
        for L, kind, e in tab:
            if L[0] == no and kind == 1:
                for k, form, lo, hi in e: rift[(k, form)].append((lo, hi))
        for (k, form), lv in rift.items():
            if k == 'sneasel' and form == 0: continue  # the ordinary one, which would need an entry of its own
            enc.at[f'rift-{land}/']['rift'].append((base.get(k, k), min(x[0] for x in lv), max(x[1] for x in lv), 1, {}))
    dex.ability.clear()  # nobody in Hisui has one
    return enc
