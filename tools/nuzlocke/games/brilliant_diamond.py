"""Pokémon Brilliant Diamond. Encounters: altissimo1.github.io (PokeAPI has none), honey trees from Diamond, whose table is the same.
Battles: leagues/bdsp.txt in domtronn/nuzlocke.data. Order: Bulbapedia's Brilliant Diamond and Shining Pearl walkthrough, which is
Diamond's plus the Grand Underground."""
import copy, os
import altissimo, diamond
from diamond import SPECIAL, EVO_TEXT, CONDS, DEXMAX, STAGES  # noqa: F401
from pokeapi import Dex, Encounters
from pret import league_txt

ID, VERSION = 'brilliant-diamond', 'brilliant-diamond'
UG = {'Rare Pokémon': 'ug-rare', 'Available from the start': 'ug', 'After obtaining TM96 Strength': 'ug-strength', 'After obtaining TM97 Defog': 'ug-defog',
      'After obtaining the Icicle Badge': 'ug-icicle', 'After obtaining TM99 Waterfall': 'ug-waterfall', 'After obtaining the National Pokédex': 'ug-dex'}
GATES = {**diamond.GATES, 'ug-strength': 'jup1', 'ug-defog': '3', 'ug-icicle': '7', 'ug-waterfall': '8'}
METHODS = {
    **{k: v for k, v in diamond.METHODS.items() if k != 'feebas-tile-fishing'},
    'ug': ('land', 'Wandering about in plain sight', ''), 'ug-rare': ('land', 'A rare visitor, there half the time', ''),
    'ug-strength': ('land', 'Joins in once you have TM96 Strength', 'ug-strength'), 'ug-defog': ('land', 'Joins in once you have TM97 Defog', 'ug-defog'),
    'ug-icicle': ('land', 'Joins in after the Icicle Badge', 'ug-icicle'), 'ug-waterfall': ('land', 'Joins in once you have TM99 Waterfall', 'ug-waterfall'),
    'ug-dex': ('land', 'Joins in after the National Pokédex', 'dex'),
}
NO_RATES = tuple(UG.values())
MIX = diamond.MIX


def wild(game, twin):
    def ENC(dex, conds):
        enc = altissimo.bdsp(dex, conds, game)
        old = Encounters(Dex(dex.folder, twin, DEXMAX), conds)
        for place in old.at:
            if 'honey-tree' in old.at[place]: enc.at[place]['honey-tree'] = old.at[place]['honey-tree']
        altissimo.add_underground(enc, dex, game, UG)
        return enc
    return ENC


ENC = wild('Brilliant Diamond', 'diamond')
ADD = {
    'mt-coronet': [{'m': 'fish', 'l': 'Fishing on four secret tiles that move every day', 'lv': '10-20', 'gate': 'feebas', 'k': ['feebas']}],
    'great-marsh': [
        {'m': 'land', 'l': 'Today’s special visitors (look through the binoculars)', 'lv': '20-24', 'gate': '', 'k': ['skorupi', 'croagunk', 'carnivine', 'golduck', 'roselia', 'staravia', 'wooper', 'azurill', 'quagsire', 'marill', 'bidoof', 'bibarel']},
        {'m': 'land', 'l': 'More special visitors, after the National Pokédex', 'lv': '34-38', 'gate': 'dex', 'k': ['drapion', 'exeggcute', 'shroomish', 'paras', 'kangaskhan', 'gulpin', 'yanma', 'toxicroak']}],
    'trophy-garden': [{'m': 'land', 'l': 'Mr. Backlot’s Pokémon of the day', 'lv': '16-18', 'gate': 'dex', 'k': ['clefairy', 'jigglypuff', 'meowth', 'chansey', 'eevee', 'porygon', 'cleffa', 'igglybuff', 'marill', 'azurill', 'plusle', 'minun', 'castform', 'bonsly', 'mime-jr', 'happiny']}],
}
PLACES = {  # the areas this source splits differently from PokeAPI
    'lake-verity': 'lake-verity',
    'old-chateau': 'old-chateau',
    'mt-coronet': 'Southern tunnel, Routes 207 to 208=mt-coronet/1f-south; Northern tunnel, Route 211=mt-coronet/1f-north-toward-route-211; Deeper in@strength=mt-coronet/b1f',
    'solaceon-ruins': 'solaceon-ruins/1f',
    'great-marsh': 'Areas 1 and 2=great-marsh/area-1; Areas 3 and 4=great-marsh/area-3; Area 5=great-marsh/area-5; Area 6=great-marsh/area-6',
    'iron-island': 'Outside=iron-island/; Inside=iron-island/1f,iron-island/b1f,iron-island/b2f-right,iron-island/b3f',
    'mt-coronet-snow': 'Outside in the snow=mt-coronet/mountainside',
    'mt-coronet-peak': 'mt-coronet/2f,mt-coronet/4f,mt-coronet/4f-room-3,mt-coronet/5f,mt-coronet/tunnel-room',
    'turnback-cave': 'turnback-cave/before-pillar-1,turnback-cave/between-pillars-1-and-2,turnback-cave/between-pillars-2-and-3',
    'victory-road': 'Main path=sinnoh-victory-road/1f,sinnoh-victory-road/2f,sinnoh-victory-road/b1f; Back rooms, after the National Dex@dex=sinnoh-victory-road/1f-back-1,sinnoh-victory-road/1f-back-2',
    'route-227': 'sinnoh-route-227,bdsp-stark-mountain',
    'stark-mountain': 'bdsp-stark-mountain-2,bdsp-stark-mountain-3',
    'snowpoint-temple': 'snowpoint-temple/1f,snowpoint-temple/b1f,snowpoint-temple/b4f',
}
# hideaway, when the walkthrough first reaches one, flower
CAVES = [('Spacious Cave', 'mars1', 'daisy'), ('Grassland Cave', 'mars1', 'buttercup'), ('Fountainspring Cave', 'mars1', 'waterlily'), ('Rocky Cave', 'mars1', 'edelweiss'), ('Swampy Cave', 'mars1', 'foxglove'),
         ('Riverbank Cave', 'mars1', 'iris'), ('Volcanic Cave', 'mars1', 'firelily'), ('Sandsear Cave', 'mars1', 'cactus'), ('Dazzling Cave', 'mars1', 'glowcap'), ('Still-Water Cavern', 'mars1', 'waterlily'),
         ('Big Bluff Cavern', 'mars1', 'thistle'), ('Icy Cave', '4', 'snowdrop'), ('Stargleam Cavern', '4', 'moonflower'), ('Sunlit Cavern', '5', 'sunflower'), ('Whiteout Cave', 'mars2', 'snowdrop'),
         ('Glacial Cavern', 'mars2', 'snowdrop'), ('Bogsunk Cavern', 'cy2', 'foxglove'), ('Typhlo Cavern', 'ca', 'firelily')]

CHAPTERS = []
for _c in copy.deepcopy(diamond.CHAPTERS):
    _rows = [l.split(' | ') for l in _c['areas'].splitlines()]
    for _r in _rows: _r[3] = PLACES.get(_r[0], _r[3])
    _c['areas'] = '\n'.join(' | '.join(r) for r in _rows)
    CHAPTERS.append(_c)
    if _c['id'] == 'ch2':
        CHAPTERS.append({'id': 'ug', 't': 'The Grand Underground', 's': 'A whole hidden world under your feet',
                         'areas': '\n'.join(f"ug-{n.split()[0].lower()} | {n} | {s} | underground/{n.lower().replace(' ', '-')} | cave fl:{f}" for n, s, f in CAVES)})


def battles(data, dex):
    T = league_txt(os.path.join(data, 'leagues/bdsp.txt'))
    TEAM = {'r2': 'b1', 'r3': 'b2', 'r4': 'b3', 'r5': 'b4', 'r6': 'b5', 'cy1': 'cyr1', 'cy2': 'cyr2', 'ca': 'c'}
    out = []
    for b in diamond.BATTLES:
        if b['id'] == 'p1': continue
        mons = T['mnj' if b['id'] == 'mars3' else TEAM.get(b['id'], b['id'])]
        if b['id'] == 'mars3': mons = [{**m, 'note': 'Mars’s' if i in (0, 2, 4) else 'Jupiter’s'} for i, m in enumerate(mons)]
        out.append({**{k: v for k, v in b.items() if k != 'team'}, 'mons': mons})
    return out
