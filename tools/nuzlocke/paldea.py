"""Wild Pokémon of Paldea, which PokeAPI doesn't have. Three sources, all cloned (set PKHEX and SV_GENERATOR):
  kwsch/PKHeX: every species met in each place with its levels, and the Pokémon that wait in one spot, sparkling.
  detrucid/sv-nuzlocke-generator: which of them really live in each area (PKHeX also counts those that stroll over a border),
  who lives in water, and which version they belong to.
Only Pokémon on both lists are kept."""
import collections, os, re, struct
from pokeapi import Encounters

PKHEX = os.environ.get('PKHEX', '/home/user/kwsch/pkhex')
GENERATOR = os.environ.get('SV_GENERATOR', '/home/user/detrucid/sv-nuzlocke-generator')
RES = os.path.join(PKHEX, 'PKHeX.Core/Resources')
AREA_ZERO = 124  # the crater has two entries of this name in the game's own list
# Evolutions of version-exclusive Pokémon that only turn up sparkling
MORE = {'scarlet': {'hydreigon', 'tyranitar'}, 'violet': {'salamence', 'dragapult'}}


def linked(path):
    """PKHeX's packed tables: a count, then where each one starts."""
    d = open(path, 'rb').read()
    n = struct.unpack_from('<H', d, 2)[0]
    at = struct.unpack_from(f'<{n + 1}I', d, 4)
    return [d[at[i]:at[i + 1]] for i in range(n)]


def places(game):
    folder = {'sv': 'gen9/text_sv', 'la': 'gen8a/text_la', 'za': 'gen9a/text_za'}[game]
    return [x.rstrip('\n') for x in open(os.path.join(RES, 'text/locations', folder + '_00000_en.txt'), encoding='utf-8-sig')]


def slug(n):
    return re.sub(r'[^a-z0-9]+', '-', n.lower().replace('é', 'e').replace('’', '')).strip('-')


def spread(rows):
    """[(low, high)] to one range, leaving out the few that wandered in from a much weaker or stronger place."""
    lo, hi = sorted(r[0] for r in rows), sorted(r[1] for r in rows)
    return lo[len(lo) // 8], hi[-1 - len(hi) // 8]


def paldea(dex, conds, game):
    enc, names = Encounters(dex, conds), places('sv')
    form = {('wooper', 1): 'wooper-paldea', ('tauros', 1): 'tauros-paldea-combat-breed', ('tauros', 2): 'tauros-paldea-blaze-breed', ('tauros', 3): 'tauros-paldea-aqua-breed'}
    by_no = {dex.no[i]: k for i, k in dex.key.items() if '-paldea' not in k or k == 'wooper-paldea'}
    lives, src = {}, open(os.path.join(GENERATOR, 'src/service/routeGenerator.ts'), encoding='utf-8').read()
    only = {'scarlet': set(MORE['scarlet']), 'violet': set(MORE['violet'])}
    for part in re.split(r"\n\s*name: '", src)[1:]:
        who = lives[part[:part.index("'")]] = {}
        for n, s, v, _, w in re.findall(r"\{ name: ['\"](.*?)['\"], isScarletExclusive: (\w+), isVioletExclusive: (\w+), probability: ([\d.]+), isWaterEncounter: (\w+)", part):
            who[slug(n)] = w == 'true'
            if s == 'true': only['scarlet'].add(slug(n))
            if v == 'true': only['violet'].add(slug(n))
    fish = {k for who in lives.values() for k, wet in who.items() if wet} - {'buizel', 'floatzel', 'wingull', 'surskit'}  # those four come ashore
    other = only['violet' if game == 'scarlet' else 'scarlet']
    gone = {'scarlet': 'tauros-paldea-aqua-breed', 'violet': 'tauros-paldea-blaze-breed'}[game]
    seen = collections.defaultdict(lambda: collections.defaultdict(list))
    for a in linked(os.path.join(RES, 'legality/wild/Gen9/encounter_wild_paldea.pkl')):
        if a[2]: continue  # met here but living next door
        for j in range(4, len(a), 8):
            no, f, _, lo, hi = struct.unpack_from('<H4B', a, j)
            if no in by_no: seen[a[0]][(by_no[no], f)].append((lo, hi))
    for name, who in lives.items():
        if name == 'Starter': continue
        loc = AREA_ZERO if name == 'Area Zero' else names.index(name)
        place = slug(name) + '/'
        here = [r for (k, _), rows in seen[loc].items() if k.replace('-paldea', '') in who for r in rows]
        least, most = spread(here) if here else (0, 0)
        for (k, f), rows in seen[loc].items():
            base = k.replace('-paldea', '')
            full = form.get((base, f), k)
            if base not in who or base in other or full == gone: continue
            enc.at[place]['water' if who[base] or base in fish else 'land'].append((full, min(max(min(r[0] for r in rows), least), most), max(min(max(r[1] for r in rows), most), least), 1, {}))
    d = open(os.path.join(RES, 'legality/wild/Gen9/encounter_fixed_paldea.pkl'), 'rb').read()
    for i in range(0, len(d), 20):
        no, f, lv = struct.unpack_from('<H2B', d, i)
        place = slug(names[d[i + 16]]) + '/'
        if no not in by_no or place not in enc.at: continue
        base = by_no[no].replace('-paldea', '')
        full = form.get((base, f), by_no[no])
        if base in other or full == gone: continue
        enc.at[place]['sparkling'].append((full, lv, lv, 1, {}))
    return enc
