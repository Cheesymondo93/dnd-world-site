"""Pokémon Scarlet. Encounters: see paldea.py. Battles: domtronn/nuzlocke.data, with the final professor from Serebii.
Order: pokejungle.net's completion path by level, since every road is open from the start; Marriland's walkthrough for the ending."""
import os
from paldea import paldea
from pret import league_txt

ID, VERSION, DEXMAX, POKEDEX = 'scarlet', 'scarlet', 1010, 'paldea'
REGION = ('paldea', 'Paldean', 9)
EXTRA = {'tauros-paldea-combat-breed': 'Paldean Tauros', 'tauros-paldea-blaze-breed': 'Paldean Tauros (Blaze)', 'tauros-paldea-aqua-breed': 'Paldean Tauros (Aqua)'}
CONDS = []
ENC = lambda dex, conds: paldea(dex, conds, 'scarlet')
STAGES = ['', '1', 't1', '2', 't2', 'gi', '3', 'me', 't3', '4', 'at', '5', '6', 't4', '7', '8', 'or', 'er', 't5', 'ca', 'dlc']
GATES = {'swim': 't2'}
METHODS = {
    'land': ('land', 'Walking and flying about', ''),
    'water': ('water', 'In and on the water', ''),
    'sparkling': ('rare', 'Sparkling Tera Pokémon, each waiting in one spot', '', '✨'),
}
NO_RATES = ('land', 'water', 'sparkling')
SPECIAL = []
WALK = 'Let it walk 1,000 steps outside its Poké Ball with the R button, then level it up.'
EVO_TEXT = {
    'magnezone': 'Use a Thunder Stone.', 'leafeon': 'Use a Leaf Stone.', 'glaceon': 'Use an Ice Stone.', 'crabominable': 'Use an Ice Stone.',
    'sylveon': 'Level it up with high friendship while it knows a Fairy-type move.', 'oinkologne': 'Reach Lv 18.',
    'pawmot': WALK, 'brambleghast': WALK, 'rabsca': WALK, 'maushold': 'Reach Lv 25 and level it up in a battle.',
    'annihilape': 'Use Rage Fist (learned at Lv 35) 20 times, then level it up.', 'palafin': 'Reach Lv 38 while you’re playing with a friend in the Union Circle.',
    'kingambit': 'Give it a Leader’s Crest, beat three wild Bisharp that lead a pack and hold one too, then level it up.', 'gholdengo': 'Collect 999 Gimmighoul Coins, then level it up.',
}


def RELABEL(meth, g, here, was):
    return was


CHAPTERS = [
    {'id': 'ch1', 't': 'Cabo Poco to Mesagoza', 's': 'A new school, a lighthouse and a very hungry legend',
     'starter': {'n': 'Cabo Poco (starter)', 'm': ['sprigatito', 'fuecoco', 'quaxly'], 'l': 'From Director Clavell'},
     'areas': '''
poco-path | Poco Path | | poco-path | fl:daisy
inlet-grotto | Inlet Grotto | | inlet-grotto | cave fl:glowcap
south-1 | South Province (Area One) | | south-province-area-one | fl:sunflower'''},
    {'id': 'ch2', 't': 'The treasure hunt begins', 's': 'Olives, a runaway Sunflora and a crab the size of a house', 'areas': '''
south-2 | South Province (Area Two) | | south-province-area-two | fl:buttercup
league-hill | Pokémon League | | pokemon-league | fl:lavender
south-3 | South Province (Area Three) | 1 | south-province-area-three | fl:thistle
west-1 | West Province (Area One) | 2 | west-province-area-one | fl:poppy'''},
    {'id': 'ch3', 't': 'East to Levincia', 's': 'Bright lights, a livestream and the first two crews of Team Star', 'areas': '''
south-4 | South Province (Area Four) | t2 | south-province-area-four | fl:foxglove
south-5 | South Province (Area Five) | t2 | south-province-area-five | fl:tulip
east-1 | East Province (Area One) | t2 | east-province-area-one | fl:iris
south-sea | South Paldean Sea | t2 | south-paldean-sea | gate:swim fl:seapink
east-2 | East Province (Area Two) | gi | east-province-area-two | fl:heather
asado-desert | Asado Desert | gi | asado-desert | fl:cactus'''},
    {'id': 'ch4', 't': 'Iron, water & poison', 's': 'A worm made of steel, a missing wallet and a forest full of traps', 'areas': '''
east-3 | East Province (Area Three) | 3 | east-province-area-three | fl:edelweiss
east-sea | East Paldean Sea | 3 | east-paldean-sea | gate:swim fl:seaholly
west-2 | West Province (Area Two) | t3 | west-province-area-two | fl:rose
tagtree | Tagtree Thicket | 4 | tagtree-thicket | fl:bluebell'''},
    {'id': 'ch5', 't': 'Over the mountains', 's': 'A secret menu item, a snowy peak and a concert for ghosts', 'areas': '''
west-3 | West Province (Area Three) | at | west-province-area-three | fl:lily
dalizapa | Dalizapa Passage | 5 | dalizapa-passage | cave fl:moonflower
glaseado | Glaseado Mountain | 5 | glaseado-mountain | fl:snowdrop
west-sea | West Paldean Sea | 5 | west-paldean-sea | gate:swim fl:waterlily'''},
    {'id': 'ch6', 't': 'Desert giants & deep caves', 's': 'Something ancient in the sand, and the last two Badges', 'areas': '''
south-6 | South Province (Area Six) | 6 | south-province-area-six | fl:firelily
alfornada-cavern | Alfornada Cavern | 6 | alfornada-cavern | cave fl:glowcap'''},
    {'id': 'ch7', 't': 'The far north', 's': 'The biggest lake in Paldea, the last crews and a very small dragon', 'areas': '''
north-3 | North Province (Area Three) | 8 | north-province-area-three | fl:heather
north-sea | North Paldean Sea | 8 | north-paldean-sea | gate:swim fl:seaholly
north-1 | North Province (Area One) | 8 | north-province-area-one | fl:foxglove
north-2 | North Province (Area Two) | or | north-province-area-two | fl:poppy
casseroya | Casseroya Lake | or | casseroya-lake | fl:waterlily
socarrat | Socarrat Trail | or | socarrat-trail | fl:thistle'''},
    {'id': 'ch8', 't': 'The Pokémon League', 's': 'An interview, four masters and the Top Champion', 'areas': ''},
    {'id': 'after', 't': 'The Way Home', 's': 'Three promises to keep, and the bottom of the Great Crater', 'dlc': True, 'areas': '''
area-zero | Area Zero | ca | area-zero | cave fl:forgetmenot'''},
]
SADA = '''slither-wing 66 lunge leech-life low-sweep zen-headbutt|scream-tail 66 play-rough drain-punch ice-punch zen-headbutt|brute-bonnet 66 earth-power giga-drain payback sucker-punch
flutter-mane 66 power-gem mystical-fire shadow-ball thunderbolt|sandy-shocks 66 discharge earth-power flash-cannon power-gem|roaring-moon 67 dragon-claw night-slash stone-edge earthquake'''
TURO = '''iron-moth 66 sludge-wave fiery-dance discharge air-slash|iron-bundle 66 drill-peck water-pulse freeze-dry snowscape|iron-hands 66 thunder-punch drain-punch iron-head fake-out
iron-jugulis 66 air-slash dark-pulse flamethrower flash-cannon|iron-thorns 66 thunder-punch brick-break stone-edge earthquake|iron-valiant 67 psycho-cut brick-break spirit-break poison-jab'''


def battles(data, dex, violet=False):
    T = league_txt(os.path.join(data, 'leagues/sv.txt'), tera=True)
    FIX = {'lycanroc-midday': 'lycanroc', 'mimikyu-disguised': 'mimikyu', 'toxtricity-low-key': 'toxtricity', 'oricorio-pom-pom': 'oricorio'}
    for t in T.values():
        for m in t: m['k'] = FIX.get(m['k'], m['k'])
    def professor(rows, ability):
        out = [{'k': r.split()[0], 'l': int(r.split()[1]), 'm': r.split()[2:], 'a': ability} for r in rows.replace('\n', '|').split('|')]
        out[-1]['i'] = 'booster-energy'
        return out
    B = lambda id, who, at, kind, ch, mons, major=0, type='', badge='': {'id': id, 'who': who, 'at': at, 'kind': kind, 'major': major, 'ch': ch, 'type': type, **({'badge': badge} if badge else {}), 'mons': T[mons] if isinstance(mons, str) else mons}
    G = lambda n, who, city, type, ch: B(n, 'Gym Leader ' + who, city + ' Gym', 'gym', ch, n, 1, type, type.capitalize() + ' Badge')
    N = lambda id, at, ch, t: B(id, 'Nemona', at, 'rival', ch, t)
    S = lambda id, who, squad, at, type, ch, t: B(id, f'{who} of Team Star', f'{squad} Squad’s base, {at}', 'boss', ch, t, 1, type)
    X = lambda id, who, at, type, ch, t: B(id, who, at, 'boss', ch, t, 1, type)
    return [
        N('n1', 'the beach at Cabo Poco', 'ch1', 'r0'),
        B('ar0', 'Arven', 'the lighthouse on Poco Path', 'rival', 'ch1', [{'k': 'skwovet', 'l': 5}]),
        N('n2', 'the gates of Mesagoza', 'ch1', 'r00'),
        G('1', 'Katy', 'Cortondo', 'bug', 'ch2'),
        X('t1', 'Klawf, the Stony Cliff Titan', 'South Province (Area Three)', 'rock', 'ch2', 't1'),
        G('2', 'Brassius', 'Artazon', 'grass', 'ch2'),
        X('t2', 'Bombirdier, the Open Sky Titan', 'West Province (Area One)', 'flying', 'ch2', 't2'),
        S('gi', 'Giacomo', 'Segin', 'West Province (Area One)', 'dark', 'ch3', 'giacomo'),
        N('n3', 'Levincia', 'ch3', 'r1'),
        G('3', 'Iono', 'Levincia', 'electric', 'ch3'),
        S('me', 'Mela', 'Schedar', 'East Province (Area One)', 'fire', 'ch4', 'mela'),
        X('t3', 'Orthworm, the Lurking Steel Titan', 'East Province (Area Three)', 'steel', 'ch4', 't3'),
        G('4', 'Kofu', 'Cascarrafa', 'water', 'ch4'),
        S('at', 'Atticus', 'Navi', 'Tagtree Thicket', 'poison', 'ch4', 'atticus'),
        N('n4', 'Medali', 'ch5', 'r2'),
        G('5', 'Larry', 'Medali', 'normal', 'ch5'),
        G('6', 'Ryme', 'Montenevera', 'ghost', 'ch5'),
        X('t4', 'Iron Treads, the Quaking Earth Titan' if violet else 'Great Tusk, the Quaking Earth Titan', 'Asado Desert', 'ground', 'ch6', 't4v' if violet else 't4s'),
        N('n5', 'Alfornada', 'ch6', 'r3'),
        G('7', 'Tulip', 'Alfornada', 'psychic', 'ch6'),
        G('8', 'Grusha', 'Glaseado', 'ice', 'ch6'),
        S('or', 'Ortega', 'Ruchbah', 'North Province (Area Three)', 'fairy', 'ch7', 'ortega'),
        S('er', 'Eri', 'Caph', 'North Province (Area Two)', 'fighting', 'ch7', 'eri'),
        X('t5', 'Tatsugiri, the False Dragon Titan', 'Casseroya Lake (with a Dondozo to beat first)', 'dragon', 'ch7', 't5'),
        B('e1', 'Rika', 'the Pokémon League', 'cup', 'ch8', 'e1', 1, 'ground'),
        B('e2', 'Poppy', 'the Pokémon League', 'cup', 'ch8', 'e2', 1, 'steel'),
        B('e3', 'Larry', 'the Pokémon League', 'cup', 'ch8', 'e3', 1, 'flying'),
        B('e4', 'Hassel', 'the Pokémon League', 'cup', 'ch8', 'e4', 1, 'dragon'),
        B('ca', 'Top Champion Geeta', 'the roof of the Pokémon League', 'champion', 'ch8', 'ec', 1),
        X('ar', 'Arven', 'the lighthouse on Poco Path', '', 'after', 'arv'),
        X('cl', 'Clive', 'the gates of the academy, Mesagoza', '', 'after', 'clive'),
        X('pe', 'Penny', 'the schoolyard, Mesagoza', '', 'after', 'penny'),
        B('n6', 'Champion Nemona', 'the middle of Mesagoza', 'rival', 'after', 'ec2', 1),
        X('ai', 'The professor in the Zero Lab', 'the bottom of Area Zero', '', 'after', professor(TURO if violet else SADA, 'quark-drive' if violet else 'protosynthesis')),
    ]
