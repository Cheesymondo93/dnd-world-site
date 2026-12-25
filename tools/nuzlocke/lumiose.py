"""Wild Pokémon of Lumiose City (Legends: Z-A), which PokeAPI doesn't have. From kwsch/PKHeX (set PKHEX): who can be met in
each Wild Zone and city block, with levels. Each Wild Zone is a place of its own; the blocks of a district are one place."""
import collections, os, struct
from paldea import RES, places, slug
from pokeapi import Encounters

DISTRICTS = ('Vert', 'Bleu', 'Magenta', 'Rouge', 'Jaune')
NEAR = {'Coulant Waterway': 'Vert', 'Aymlis Park': 'Bleu', 'Espace Vide': 'Bleu', 'Académie Étoile': 'Rouge', 'Saison Canalside': 'Jaune'}
LATER = 26  # city Pokémon that never appear below this level only move in later in the story
FORMS = {('slowpoke', 1): 'slowpoke-galar', ('slowbro', 1): 'slowbro-galar', ('stunfisk', 1): 'stunfisk-galar', ('raichu', 1): 'raichu-alola'}


def linked16(path):
    """Like paldea.linked, for the tables with 16-bit offsets."""
    d = open(path, 'rb').read()
    n = struct.unpack_from('<H', d, 2)[0]
    at = struct.unpack_from(f'<{n + 1}H', d, 4)
    return [d[at[i]:at[i + 1]] for i in range(n)]


def lumiose(dex, conds):
    dex.ability.clear()  # Pokémon have no Abilities in this game
    enc, names = Encounters(dex, conds), places('za')
    by_no = {dex.no[i]: k for i, k in dex.key.items() if k not in FORMS.values()}
    seen = collections.defaultdict(lambda: collections.defaultdict(list))
    for a in linked16(os.path.join(RES, 'legality/wild/Gen9/encounter_za.pkl')):
        n = names[struct.unpack_from('<H', a)[0]]
        district = NEAR.get(n) or next((d for d in DISTRICTS if n.startswith(d + ' ')), '')
        place = district + ' District' if district else n if n.startswith('Wild Zone') or n in ('The Sewers', 'Lysandre Labs') else 'Avenues'
        for j in range(4, len(a), 8):
            no, form, _, lo, hi, alpha = struct.unpack_from('<H5B', a, j)
            if no not in by_no: continue  # only known to those with the Mega Dimension expansion
            k = by_no[no]
            seen[place][FORMS.get((k, form), k)].append((lo, hi, alpha))
    for place, who in seen.items():
        city = place == 'Avenues' or place.endswith('District')
        for k, lv in who.items():
            calm = [x for x in lv if not x[2]]
            lo, hi = min(x[0] for x in calm or lv), max(x[1] for x in calm or lv)
            enc.at[slug(place) + '/']['alpha' if not calm else 'later' if city and lo >= LATER else 'land'].append((k, lo, hi, 1, {}))
    return enc
