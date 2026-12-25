"""Pokémon Sun. Encounters: PokeAPI. Battles: domtronn/nuzlocke.data. Order: Bulbapedia's Sun and Moon walkthrough."""
import os
from pret import league_txt
from ultra_sun import REGION, METHODS, NO_RATES, WITH_WALK, RELABEL, CONDS, SPECIAL, EVO_TEXT as _EVO

ID, VERSION, DEXMAX = 'sun', 'sun', 802
EXTRA = {'wishiwashi-school': 'Wishiwashi (School Form)'}
DROP = [('digletts-tunnel/', 'nihilego'), ('wela-volcano-park/', 'nihilego'), ('melemele-meadow/', 'buzzwole'), ('melemele-meadow/', 'pheromosa'), ('memorial-hill/', 'xurkitree'),
        ('malie-garden/', 'kartana'), ('malie-garden/', 'celesteela'), ('resolution-cave/', 'guzzlord'), ('verdant-cavern/trial-site', 'pheromosa'), ('haina-desert/', 'celesteela')]
STAGES = ['', '1', '2', 'gl1', '3', '4', '5', '6', '7', '8', '9', 'lu', '10', '11', 'l2', 'ca', 'dlc']
GATES = {'rod': '3', 'surf': 'gl1', 'tauros': '2', 'mudsdale': '7'}
ADD = {
    'route-8': [{'m': 'static', 'l': 'Scurrying about on the ground', 'lv': '17', 'gate': '', 'k': ['wimpod']}],
    'poni-wilds': [{'m': 'static', 'l': 'Scurrying about on the ground', 'lv': '40', 'gate': '', 'k': ['wimpod']}],
    'poni-breaker-coast': [{'m': 'static', 'l': 'Scurrying about on the ground', 'lv': '40', 'gate': '', 'k': ['wimpod']}],
}
EVO_TEXT = {k: v for k, v in _EVO.items() if k != 'lycanroc'}
EVO_TEXT['lycanroc'] = 'Reach Lv 25.'
CHAPTERS = [
    {'id': 'ch1', 't': 'Iki Town to Verdant Cavern', 's': 'A new island, a new partner and the first trial',
     'starter': {'n': 'Iki Town (starter)', 'm': ['rowlet', 'litten', 'popplio'], 'l': 'From Kahuna Hala, after a rescue on a very old bridge'},
     'areas': '''
route-1 | Route 1 | | =alola-route-1/east,alola-route-1/west; Southern grass@tauros=alola-route-1/south | fl:hibiscus
hauoli-outskirts | Hau’oli Outskirts | | alola-route-1/hauoli-outskirts | fl:seapink
hauoli-city | Hau’oli City | | hauoli-city/shopping-district | fl:hibiscus
route-2 | Route 2 | | alola-route-2/south,alola-route-2/north | fl:buttercup
hauoli-cemetery | Hau’oli Cemetery | | hauoli-cemetery | fl:spiderlily
verdant-cavern | Verdant Cavern | 1 | verdant-cavern/trial-site | cave fl:glowcap'''},
    {'id': 'ch2', 't': 'Melemele Island', 's': 'A meadow, a cave by the sea and Hala’s grand trial', 'areas': '''
route-3 | Route 3 | 1 | alola-route-3/north,alola-route-3/south | fl:poppy
melemele-meadow | Melemele Meadow | 1 | melemele-meadow | fl:sunflower
seaward-cave | Seaward Cave | 1 | seaward-cave | cave fl:seaholly
kalae-bay | Kala’e Bay | 1 | kalae-bay | gate:surf fl:seapink
ten-carat-hill | Ten Carat Hill | 2 | Inside=ten-carat-hill/inside; Farthest Hollow=ten-carat-hill/farthest-hollow | fl:edelweiss
melemele-sea | Melemele Sea | gl1 | melemele-sea | fl:waterlily'''},
    {'id': 'ch3', 't': 'Akala Island: water and fire', 's': 'Cowboys, a fishing rod and a dance on a volcano', 'areas': '''
route-4 | Route 4 | 2 | alola-route-4 | fl:daisy
paniola-town | Paniola Town | 2 | paniola-town | fl:thistle
paniola-ranch | Paniola Ranch | 2 | paniola-ranch | fl:buttercup
route-5 | Route 5 | 2 | alola-route-5 | fl:bluebell
brooklet-hill | Brooklet Hill | gl1 | =brooklet-hill/north,brooklet-hill/south; Totem’s den@rod=brooklet-hill/totems-den | fl:waterlily
route-6 | Route 6 | 3 | alola-route-6/north,alola-route-6/south | fl:poppy
route-7 | Route 7 | 3 | alola-route-7 | fl:seapink
wela-volcano-park | Wela Volcano Park | 3 | wela-volcano-park | fl:firelily'''},
    {'id': 'ch4', 't': 'Akala Island: jungle and ruins', 's': 'A very odd curry and Olivia’s grand trial', 'areas': '''
route-8 | Route 8 | 4 | alola-route-8/main | fl:cactus
lush-jungle | Lush Jungle | 5 | =lush-jungle/north,lush-jungle/south,lush-jungle/west; East cave=lush-jungle/east-cave | fl:hibiscus
digletts-tunnel | Diglett’s Tunnel | 5 | digletts-tunnel | cave fl:moonflower
route-9 | Route 9 | 5 | alola-route-9/main | fl:seapink
memorial-hill | Memorial Hill | 5 | memorial-hill | fl:spiderlily
akala-outskirts | Akala Outskirts | 5 | akala-outskirts | fl:heather
hano-beach | Hano Beach | 6 | hano-beach | fl:seaholly'''},
    {'id': 'ch5', 't': 'Ula’ula Island: Malie City', 's': 'A quiet garden, a tall mountain and a very loud beetle', 'areas': '''
malie-garden | Malie Garden | 6 | malie-garden | fl:iris
outer-cape | Malie City (Outer Cape) | 6 | malie-city/outer-cape | fl:thistle
route-10 | Route 10 | 6 | alola-route-10 | fl:heather
mount-hokulani | Mount Hokulani | 6 | mount-hokulani/main | fl:edelweiss'''},
    {'id': 'ch6', 't': 'Ula’ula Island: deserts and ghosts', 's': 'Tapu Village, a haunted supermarket and Po Town in the rain', 'areas': '''
route-11 | Route 11 | 7 | alola-route-11 | fl:foxglove
route-12 | Route 12 | 7 | alola-route-12 | fl:cactus
blush-mountain | Blush Mountain | 7 | blush-mountain | fl:firelily
secluded-shore | Secluded Shore | 7 | secluded-shore | fl:waterlily
route-13 | Route 13 | 7 | alola-route-13 | fl:seapink
tapu-village | Tapu Village | 7 | tapu-village | fl:snowdrop
route-14 | Route 14 | 7 | alola-route-14 | fl:seaholly
thrifty-megamart | Thrifty Megamart (abandoned) | 8 | thrifty-megamart/abandoned-site | cave fl:spiderlily
route-15 | Route 15 | 7 | alola-route-15/main | fl:seapink
route-16 | Route 16 | 8 | alola-route-16/main | fl:lavender
ulaula-meadow | Ula’ula Meadow | 8 | ulaula-meadow | fl:spiderlily
route-17 | Route 17 | 8 | alola-route-17/northeast,alola-route-17/west | fl:foxglove
haina-desert | Haina Desert | 8 | haina-desert | fl:cactus'''},
    {'id': 'ch7', 't': 'Aether Paradise & Poni Island', 's': 'A rescue, a village of boats and a canyon full of dragons', 'areas': '''
seafolk-village | Seafolk Village | lu | seafolk-village/main | fl:waterlily
poni-wilds | Poni Wilds | lu | poni-wilds | fl:forgetmenot
ancient-poni-path | Ancient Poni Path | lu | ancient-poni-path | fl:heather
poni-breaker-coast | Poni Breaker Coast | lu | poni-breaker-coast | fl:seaholly
exeggutor-island | Exeggutor Island | lu | exeggutor-island | fl:hibiscus
vast-poni-canyon | Vast Poni Canyon | 10 | Outside=vast-poni-canyon/outside; Inside=vast-poni-canyon/inside,vast-poni-canyon/northwest | fl:edelweiss'''},
    {'id': 'ch8', 't': 'Mount Lanakila & the League', 's': 'A trip through Ultra Space, a snowy summit and a professor', 'areas': '''
mount-lanakila | Mount Lanakila | l2 | Outside=mount-lanakila/outside; Inside=mount-lanakila/cave | fl:snowdrop'''},
    {'id': 'after', 't': 'The rest of Poni Island', 's': 'After the credits', 'dlc': True, 'areas': '''
poni-grove | Poni Grove | ca | poni-grove | fl:bluebell
poni-plains | Poni Plains | ca | poni-plains/center,poni-plains/east,poni-plains/north,poni-plains/west | fl:lavender
poni-meadow | Poni Meadow | ca | poni-meadow | fl:foxglove
resolution-cave | Resolution Cave | ca | resolution-cave | cave fl:glowcap
poni-coast | Poni Coast | ca | poni-coast | fl:seapink
poni-gauntlet | Poni Gauntlet | ca | poni-gauntlet | fl:lily'''},
]


def battles(data, dex, moon=False):
    T = league_txt(os.path.join(data, 'leagues/sm.txt'))
    FIX = {'lycanroc-midnight': 'lycanroc', 'lycanroc-midday': 'lycanroc', 'mimikyu-disguised': 'mimikyu', 'oricorio-baile': 'oricorio', 'wishiwashi-solo': 'wishiwashi'}
    for t in T.values():
        for m in t:
            m['k'] = m['k'].split('>')[0]
            m['k'] = FIX.get(m['k'], m['k'])
    us = lambda a, b: b if moon else a
    B = lambda id, who, at, kind, ch, mons, major=0, type='', badge='': {'id': id, 'who': who, 'at': at, 'kind': kind, 'major': major, 'ch': ch, 'type': type, **({'badge': badge} if badge else {}), 'mons': T[mons]}
    P = lambda n, who, at, type, z, ch, t=None: B(n, who, at, 'gym', ch, t or n, 1, type, z + 'ium Z')
    return [
        B('h1', 'Hau', 'Iki Town', 'rival', 'ch1', 'r1'),
        B('h2', 'Hau', 'the festival in Iki Town', 'rival', 'ch1', 'r2'),
        B('il', 'Captain Ilima', 'Hau’oli City', 'boss', 'ch1', '1'),
        P('1', us('Totem Gumshoos', 'Totem Raticate'), 'Verdant Cavern (Ilima’s trial)', us('normal', 'dark'), 'Normal', 'ch1', us('1a', '1b')),
        B('h3', 'Hau', 'Route 3', 'rival', 'ch2', 'r3'),
        P('2', 'Kahuna Hala', 'Iki Town (grand trial)', 'fighting', 'Fightin', 'ch2'),
        B('ds', us('Dexio', 'Sina'), 'Heahea City', 'boss', 'ch3', us('dsa', 'dsb')),
        B('h4', 'Hau', 'Paniola Town', 'rival', 'ch3', 'r4'),
        B('gl1', 'Gladion', 'Route 5', 'rival', 'ch3', 'g1'),
        P('3', 'Totem Wishiwashi', 'Brooklet Hill (Lana’s trial)', 'water', 'Water', 'ch3'),
        P('4', 'Totem Salazzle', 'Wela Volcano Park (Kiawe’s trial)', 'fire', 'Fir', 'ch3'),
        P('5', 'Totem Lurantis', 'Lush Jungle (Mallow’s trial)', 'grass', 'Grass', 'ch4', '6'),
        B('pl1', 'Plumeria', 'Akala Outskirts', 'boss', 'ch4', 'p1'),
        P('6', 'Kahuna Olivia', 'the Ruins of Life (grand trial)', 'rock', 'Rock', 'ch4', '7'),
        B('h5', 'Hau', 'Malie City', 'rival', 'ch5', 'r5'),
        B('mol', 'Molayne', 'the summit of Mount Hokulani', 'boss', 'ch5', 'mol'),
        P('7', 'Totem Vikavolt', 'Hokulani Observatory (Sophocles’ trial)', 'electric', 'Electr', 'ch5', '8'),
        B('gz1', 'Guzma', 'Malie Garden', 'boss', 'ch6', 'gz1'),
        P('8', 'Totem Mimikyu', 'the abandoned Thrifty Megamart (Acerola’s trial)', 'ghost', 'Ghost', 'ch6', '9'),
        B('pl2', 'Plumeria', 'Route 15', 'boss', 'ch6', 'p2'),
        B('gz2', 'Guzma', 'the Shady House, Po Town', 'boss', 'ch6', 'gz2'),
        B('gl2', 'Gladion', 'the Aether House, Route 15', 'rival', 'ch6', 'g3'),
        P('9', 'Kahuna Nanu', 'Malie City (grand trial)', 'dark', 'Darkin', 'ch6', '10'),
        B('fa1', 'Faba', 'Aether Paradise', 'boss', 'ch7', 'f1'),
        B('fa2', 'Faba & an employee', 'Aether Paradise (you have a partner beside you)', 'boss', 'ch7', 'f2'),
        B('gz3', 'Guzma', 'Lusamine’s mansion, Aether Paradise', 'boss', 'ch7', 'gz3'),
        B('lu', 'Lusamine', 'Lusamine’s mansion, Aether Paradise', 'boss', 'ch7', 'l1', 1),
        P('10', 'Kahuna Hapu', 'Poni Island (grand trial)', 'ground', 'Ground', 'ch7', '11'),
        P('11', 'Totem Kommo-o', 'Vast Poni Canyon (the trial with no captain)', 'dragon', 'Dragon', 'ch7', '12'),
        B('l2', 'Lusamine', 'Ultra Space', 'boss', 'ch8', 'l2', 1),
        B('gl3', 'Gladion', 'the foot of Mount Lanakila', 'rival', 'ch8', 'g4', 1),
        B('h6', 'Hau', 'Mount Lanakila, near the Pokémon Center', 'rival', 'ch8', 'r6', 1),
        B('e1', 'Hala', 'the Pokémon League', 'cup', 'ch8', 'e1', 1, 'fighting'),
        B('e2', 'Olivia', 'the Pokémon League', 'cup', 'ch8', 'e2', 1, 'rock'),
        B('e3', 'Acerola', 'the Pokémon League', 'cup', 'ch8', 'e3', 1, 'ghost'),
        B('e4', 'Kahili', 'the Pokémon League', 'cup', 'ch8', 'e4', 1, 'flying'),
        B('ca', 'Professor Kukui', 'the Pokémon League (the title match)', 'champion', 'ch8', 'c', 1),
    ]
