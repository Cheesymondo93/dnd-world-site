"""Pokémon HeartGold. Encounters: PokeAPI. Battles: pret/pokeheartgold. Order: Bulbapedia's HeartGold and SoulSilver
walkthrough, checked against the badge checks and scripts in pret/pokeheartgold."""
import csv, os
from pret import hg_party, by_starter

ID, VERSION, DEXMAX = 'heartgold', 'heartgold', 493
CONDS = [('m', 'time-morning'), ('d', 'time-day'), ('n', 'time-night')]
STAGES = ['', '1', 'proton1', '2', '3', 'r3', '4', '5', '6', 'ari1', '7', 'archer', '8', 'kimono', 'ca', 'dlc']
GATES = {'old-rod': '1', 'cut': '2', 'headbutt': '2', 'smash': '3', 'good-rod': '3', 'surf': '4', 'strength': '4', 'whirlpool': '7', 'waterfall': '8',
         'super-rod': 'ca', 'blackthorn': 'archer', 'dex': 'ca', 'swarm': 'ca', 'radio': 'ca', 'blocks': '5', 'climb': 'ca'}
METHODS = {
    'walk': ('land', 'Tall grass', ''), 'headbutt': ('headbutt', 'Headbutting trees', 'headbutt'), 'rock-smash': ('smash', 'Smashing rocks', 'smash'), 'surf': ('water', 'Surfing', 'surf'),
    'old-rod': ('fish', 'Old Rod', 'old-rod'), 'good-rod': ('fish', 'Good Rod', 'good-rod'), 'super-rod': ('fish', 'Super Rod', 'super-rod'),
}
MIX = {'headbutt': {'headbutt-tree-common': .7, 'headbutt-tree-rare': .3}}
NO_RATES = ('headbutt',)  # which trees are the good ones changes with your Trainer ID


def _blocks():
    p = os.path.join(os.environ.get('POKEAPI', '/home/user/pokeapi/pokeapi'), 'data/v2/csv/encounter_condition_values.csv')
    return [r['identifier'] for r in csv.DictReader(open(p)) if r['identifier'].startswith('johto-safari-blocks-') and 'inactive' not in r['identifier']]


SPECIAL = [
    (['bug-catching-contest-yes', 'story-progress-before-national-dex'], 'land', 'Only in the Bug-Catching Contest', ''),
    (['bug-catching-contest-yes', 'story-progress-national-dex', 'weekday-tuesday', 'weekday-thursday', 'weekday-saturday'], 'land', 'Bug-Catching Contest, after the National Dex', 'dex'),
    (['swarm-yes'], 'swarm', 'Daily swarm, after the National Dex', 'swarm'),
    (['radio-hoenn'], 'radio', 'Hoenn Sound on the radio (Wednesdays), after the National Dex', 'radio'),
    (['radio-sinnoh'], 'radio', 'Sinnoh Sound on the radio (Thursdays), after the National Dex', 'radio'),
    (_blocks(), 'land', 'Drawn in by the right Safari Objects', 'blocks'),
]
EVO_TEXT = {
    'leafeon': 'It needs a mossy rock, and this game doesn’t have one.', 'glaceon': 'It needs an icy rock, and this game doesn’t have one.',
    'magnezone': 'It needs a special magnetic field, and this game doesn’t have one.', 'probopass': 'It needs a special magnetic field, and this game doesn’t have one.',
    'milotic': 'Level it up with its Beauty raised high, which this game has no easy way to do.',
}
CHAPTERS = [
    {'id': 'ch1', 't': 'New Bark Town to Violet City', 's': 'A mystery egg, a swaying tower and the Zephyr Badge',
     'starter': {'n': 'New Bark Town (starter)', 'm': ['chikorita', 'cyndaquil', 'totodile'], 'l': 'From Professor Elm’s lab'},
     'areas': '''
route-29 | Route 29 | | johto-route-29 | fl:daisy
route-46 | Route 46 | | johto-route-46 | fl:thistle
route-30 | Route 30 | | johto-route-30 | fl:buttercup
route-31 | Route 31 | | johto-route-31 | fl:bluebell
dark-cave | Dark Cave | | By Violet City=dark-cave/violet-city-entrance; By Blackthorn City@blackthorn=dark-cave/blackthorn-city-entrance | cave fl:glowcap
sprout-tower | Sprout Tower | | sprout-tower/2f,sprout-tower/3f | cave fl:lily'''},
    {'id': 'ch2', 't': 'Ruins of Alph to Azalea Town', 's': 'Strange letters, a long cave and stolen Slowpoke Tails', 'areas': '''
route-32 | Route 32 | 1 | johto-route-32 | fl:seaholly
ruins-of-alph | Ruins of Alph | 1 | Outside=ruins-of-alph/outside; Inside, once you solve a puzzle=ruins-of-alph/interior-a,ruins-of-alph/interior-b,ruins-of-alph/interior-c,ruins-of-alph/interior-d | fl:iris
union-cave | Union Cave | 1 | Upper floor=union-cave/1f; Lower floor=union-cave/b1f; Lowest floor@surf=union-cave/b2f | cave fl:moonflower
route-33 | Route 33 | 1 | johto-route-33 | fl:heather
slowpoke-well | Slowpoke Well | 1 | Upper floor=slowpoke-well/1f; Lower floor@surf=slowpoke-well/b1f | cave fl:waterlily
azalea-town | Azalea Town | 2 | azalea-town/area | fl:forgetmenot'''},
    {'id': 'ch3', 't': 'Ilex Forest to Goldenrod City', 's': 'Farfetch’d, a dark wood and that Miltank', 'areas': '''
ilex-forest | Ilex Forest | 2 | ilex-forest | fl:foxglove
route-34 | Route 34 | 2 | johto-route-34 | fl:poppy
route-35 | Route 35 | 2 | johto-route-35 | fl:sunflower
national-park | National Park | 2 | national-park | fl:tulip
route-36 | Route 36 | 2 | johto-route-36 | fl:daisy'''},
    {'id': 'ch4', 't': 'Ecruteak City', 's': 'Dancing sisters, three beasts and a Gym full of ghosts', 'areas': '''
route-37 | Route 37 | 3 | johto-route-37 | fl:lavender
ecruteak-city | Ecruteak City | 3 | ecruteak-city | fl:spiderlily
burned-tower | Burned Tower | 3 | Ground floor=burned-tower/1f; Basement=burned-tower/b1f | cave fl:firelily'''},
    {'id': 'ch5', 't': 'Olivine & Cianwood', 's': 'A poorly lighthouse and medicine across the sea', 'areas': '''
route-38 | Route 38 | 3 | johto-route-38 | fl:buttercup
route-39 | Route 39 | 3 | johto-route-39 | fl:daisy
olivine-city | Olivine City | 3 | olivine-city | fl:seaholly
route-40 | Route 40 | 4 | johto-sea-route-40 | fl:seapink
route-41 | Route 41 | 4 | johto-sea-route-41 | fl:seapink
cianwood-city | Cianwood City | 4 | cianwood-city | fl:hibiscus
route-47 | Route 47 | 5 | Outside=johto-route-47/,johto-route-47/cave-gate; Cliff Cave=johto-route-47/inside-cave | fl:seaholly
route-48 | Route 48 | 5 | johto-route-48 | fl:sunflower
safari-zone-gate | Safari Zone Gate | 5 | safari-zone-gate | fl:hibiscus
safari-zone | Safari Zone | 5 | Plains and Meadow=johto-safari-zone/plains,johto-safari-zone/meadow; Savannah and Desert=johto-safari-zone/savannah,johto-safari-zone/desert,johto-safari-zone/wasteland; Peak and Mountain=johto-safari-zone/peak,johto-safari-zone/mountain; Rocky Beach=johto-safari-zone/rocky-beach; Wetland, Swamp and Marshland=johto-safari-zone/wetland,johto-safari-zone/swamp,johto-safari-zone/marshland; Forest=johto-safari-zone/forest | fl:cactus no:old-rod no:good-rod no:super-rod'''},
    {'id': 'ch6', 't': 'Mahogany & the Lake of Rage', 's': 'A red Gyarados and a very suspicious souvenir shop', 'areas': '''
route-42 | Route 42 | 4 | johto-route-42 | fl:thistle
mt-mortar | Mt. Mortar | 4 | Ground floor=mt-mortar/1f,mt-mortar/lower-cave; Upper caves@waterfall=mt-mortar/upper-cave; Basement@waterfall=mt-mortar/b1f | cave fl:heather
route-43 | Route 43 | 4 | johto-route-43 | fl:rose
lake-of-rage | Lake of Rage | 4 | lake-of-rage | fl:waterlily'''},
    {'id': 'ch7', 't': 'The Ice Path to Blackthorn', 's': 'The Radio Tower, a slippery floor and a proud dragon tamer', 'areas': '''
route-44 | Route 44 | archer | johto-route-44 | fl:snowdrop
ice-path | Ice Path | archer | Top floor=ice-path/1f; Lower floors=ice-path/b1f,ice-path/b2f,ice-path/b3f | cave fl:edelweiss
blackthorn-city | Blackthorn City | archer | blackthorn-city | fl:iris
route-45 | Route 45 | archer | johto-route-45 | fl:thistle
dragons-den | Dragon’s Den | 8 | dragons-den | cave fl:waterlily'''},
    {'id': 'ch8', 't': 'Bells and wings', 's': 'Five sisters, two bells and something rainbow-coloured', 'areas': '''
new-bark-town | New Bark Town | 4 | new-bark-town | fl:daisy
cherrygrove-city | Cherrygrove City | 1 | cherrygrove-city | fl:forgetmenot
violet-city | Violet City | 2 | violet-city | fl:lily
whirl-islands | Whirl Islands | 7 | whirl-islands/1f,whirl-islands/b1f,whirl-islands/b2f,whirl-islands/b3f | cave fl:seapink
bell-tower | Bell Tower | kimono | bell-tower/2f,bell-tower/3f,bell-tower/4f,bell-tower/5f,bell-tower/6f,bell-tower/7f,bell-tower/8f,bell-tower/9f,bell-tower/10f | cave fl:spiderlily'''},
    {'id': 'ch9', 't': 'Tohjo Falls to the League', 's': 'Over the waterfall into Kanto, and five battles in a row', 'areas': '''
route-27 | Route 27 | kimono | kanto-route-27 | fl:seaholly
tohjo-falls | Tohjo Falls | kimono | tohjo-falls | cave fl:waterlily
route-26 | Route 26 | kimono | kanto-route-26 | fl:rose
victory-road | Victory Road | kimono | kanto-victory-road-1/1f,kanto-victory-road-1/2f,kanto-victory-road-1/3f | cave fl:edelweiss'''},
    {'id': 'k1', 't': 'Kanto: Vermilion to Cerulean', 's': 'Off the S.S. Aqua and into a whole second region', 'dlc': True, 'areas': '''
vermilion-city | Vermilion City | ca | vermilion-city/,vermilion-city/ss-anne-dock | fl:seaholly
route-6 | Route 6 | ca | kanto-route-6 | fl:daisy
route-8 | Route 8 | ca | kanto-route-8 | fl:lavender
route-10 | Route 10 | ca | kanto-route-10 | fl:thistle
rock-tunnel | Rock Tunnel | ca | Upper floor=rock-tunnel/1f; Lower floor=rock-tunnel/b1f | cave fl:glowcap
route-9 | Route 9 | ca | kanto-route-9 | fl:poppy
cerulean-city | Cerulean City | ca | cerulean-city | fl:bluebell
route-24 | Route 24 | ca | kanto-route-24 | fl:poppy
route-25 | Route 25 | ca | kanto-route-25 | fl:tulip
route-5 | Route 5 | ca | kanto-route-5 | fl:buttercup'''},
    {'id': 'k2', 't': 'Kanto: Celadon to Fuchsia', 's': 'Perfume, Cycling Road and a ninja’s daughter', 'dlc': True, 'areas': '''
route-7 | Route 7 | ca | kanto-route-7 | fl:tulip
celadon-city | Celadon City | ca | celadon-city | fl:rose
route-16 | Route 16 | ca | kanto-route-16 | fl:heather
route-17 | Route 17 | ca | kanto-route-17 | fl:sunflower
route-18 | Route 18 | ca | kanto-route-18 | fl:sunflower
fuchsia-city | Fuchsia City | ca | fuchsia-city | fl:hibiscus
route-15 | Route 15 | ca | kanto-route-15 | fl:lavender
route-14 | Route 14 | ca | kanto-route-14 | fl:foxglove
route-13 | Route 13 | ca | kanto-route-13 | fl:seaholly
route-12 | Route 12 | ca | kanto-route-12 | fl:seapink
route-11 | Route 11 | ca | kanto-route-11 | fl:daisy'''},
    {'id': 'k3', 't': 'Kanto: Pewter to Cinnabar', 's': 'The oldest roads of all, and what became of the volcano', 'dlc': True, 'areas': '''
digletts-cave | Diglett’s Cave | ca | digletts-cave | cave fl:moonflower
route-2 | Route 2 | ca | kanto-route-2/north-towards-pewter-city,kanto-route-2/south-towards-viridian-city | fl:buttercup
viridian-forest | Viridian Forest | ca | viridian-forest | fl:bluebell
pewter-city | Pewter City | ca | pewter-city | fl:thistle
route-3 | Route 3 | ca | kanto-route-3 | fl:tulip
mt-moon | Mt. Moon | ca | mt-moon/1f,mt-moon/2f; Mt. Moon Square=mt-moon/mt-moon-square | cave fl:moonflower
route-4 | Route 4 | ca | kanto-route-4 | fl:heather
viridian-city | Viridian City | ca | viridian-city | fl:lily
route-1 | Route 1 | ca | kanto-route-1 | fl:daisy
pallet-town | Pallet Town | ca | pallet-town | fl:forgetmenot
route-21 | Route 21 | ca | kanto-sea-route-21 | fl:seapink
cinnabar-island | Cinnabar Island | ca | cinnabar-island | fl:firelily
route-20 | Route 20 | ca | kanto-sea-route-20 | fl:seapink
route-19 | Route 19 | ca | kanto-sea-route-19 | fl:seaholly
seafoam-islands | Seafoam Islands | ca | seafoam-islands/1f,seafoam-islands/b1f,seafoam-islands/b2f,seafoam-islands/b3f,seafoam-islands/b4f | cave fl:snowdrop'''},
    {'id': 'k4', 't': 'Mt. Silver', 's': 'Sixteen badges, falling snow and someone who doesn’t say much', 'dlc': True, 'areas': '''
route-22 | Route 22 | ca | kanto-route-22 | fl:foxglove
route-28 | Route 28 | ca | kanto-route-28 | fl:snowdrop
cerulean-cave | Cerulean Cave | ca | cerulean-cave/1f,cerulean-cave/2f,cerulean-cave/b1f | cave fl:glowcap
mt-silver | Mt. Silver | ca | Outside=mt-silver/outside,mt-silver/mountainside; Inside=mt-silver/1f,mt-silver/1f-top,mt-silver/2f,mt-silver/3f,mt-silver/4f,mt-silver/top | fl:edelweiss'''},
]


def battles(pret, dex):
    T = lambda n: hg_party(pret, n)
    R = lambda grass, fire, water: by_starter({'grass': T(grass), 'fire': T(fire), 'water': T(water)})
    B = lambda id, who, at, kind, ch, mons, major=0, type='', badge='': {'id': id, 'who': who, 'at': at, 'kind': kind, 'major': major, 'ch': ch, 'type': type, **({'badge': badge} if badge else {}), 'mons': mons}
    G = lambda n, who, city, i, type, badge, ch: B(n, 'Gym Leader ' + who, city + ' Gym', 'gym', ch, T(i), 1, type, badge + ' Badge')
    return [
        B('r1', 'Silver', 'Cherrygrove City', 'rival', 'ch1', R(2, 3, 265)),
        B('li', 'Elder Li', 'the top of Sprout Tower', 'boss', 'ch1', T(290)),
        G('1', 'Falkner', 'Violet', 20, 'flying', 'Zephyr', 'ch1'),
        B('proton1', 'Executive Proton', 'Slowpoke Well', 'boss', 'ch2', T(486), 1),
        G('2', 'Bugsy', 'Azalea', 21, 'bug', 'Hive', 'ch2'),
        B('r2', 'Silver', 'Azalea Town, by Ilex Forest', 'rival', 'ch2', R(266, 269, 1)),
        G('3', 'Whitney', 'Goldenrod', 30, 'normal', 'Plain', 'ch3'),
        B('r3', 'Silver', 'the Burned Tower', 'rival', 'ch4', R(267, 270, 263)),
        G('4', 'Morty', 'Ecruteak', 31, 'ghost', 'Fog', 'ch4'),
        G('5', 'Chuck', 'Cianwood', 34, 'fighting', 'Storm', 'ch5'),
        B('eusine', 'Eusine', 'the beach in Cianwood City', 'rival', 'ch5', T(498)),
        G('6', 'Jasmine', 'Olivine', 33, 'steel', 'Mineral', 'ch5'),
        B('petrel1', 'Executive Petrel', 'the Team Rocket HQ, Mahogany Town', 'boss', 'ch6', T(488)),
        B('ari1', 'Executive Ariana', 'the Team Rocket HQ (Lance fights beside you)', 'boss', 'ch6', T(479), 1),
        G('7', 'Pryce', 'Mahogany', 32, 'ice', 'Glacier', 'ch6'),
        B('petrel2', 'Executive Petrel', 'Goldenrod Radio Tower, dressed as the Director', 'boss', 'ch7', T(487), 1),
        B('r4', 'Silver', 'the Goldenrod Tunnel', 'rival', 'ch7', R(289, 271, 288)),
        B('proton2', 'Executive Proton', 'Goldenrod Radio Tower', 'boss', 'ch7', T(706)),
        B('ari2', 'Executive Ariana', 'Goldenrod Radio Tower', 'boss', 'ch7', T(478)),
        B('archer', 'Executive Archer', 'the top of Goldenrod Radio Tower', 'boss', 'ch7', T(485), 1),
        G('8', 'Clair', 'Blackthorn', 35, 'dragon', 'Rising', 'ch7'),
        B('kimono', 'The Kimono Girls', 'the Ecruteak Dance Theater, five battles in a row', 'boss', 'ch8',
          [{**T(i)[0], 'note': n} for i, n in ((162, 'Zuki’s'), (160, 'Naoko’s'), (164, 'Miki’s'), (161, 'Sayo’s'), (163, 'Kuni’s'))], 1),
        B('r5', 'Silver', 'Victory Road', 'rival', 'ch9', R(268, 272, 264)),
        B('e1', 'Will', 'the Indigo Plateau', 'cup', 'ch9', T(245), 1, 'psychic'),
        B('e2', 'Koga', 'the Indigo Plateau', 'cup', 'ch9', T(247), 1, 'poison'),
        B('e3', 'Bruno', 'the Indigo Plateau', 'cup', 'ch9', T(418), 1, 'fighting'),
        B('e4', 'Karen', 'the Indigo Plateau', 'cup', 'ch9', T(246), 1, 'dark'),
        B('ca', 'Champion Lance', 'the Indigo Plateau', 'champion', 'ch9', T(244), 1),
        G('k1', 'Lt. Surge', 'Vermilion', 255, 'electric', 'Thunder', 'k1'),
        G('k2', 'Sabrina', 'Saffron', 258, 'psychic', 'Marsh', 'k1'),
        G('k3', 'Misty', 'Cerulean', 254, 'water', 'Cascade', 'k1'),
        G('k4', 'Erika', 'Celadon', 256, 'grass', 'Rainbow', 'k2'),
        G('k5', 'Janine', 'Fuchsia', 257, 'poison', 'Soul', 'k2'),
        G('k6', 'Brock', 'Pewter', 253, 'rock', 'Boulder', 'k3'),
        B('r6', 'Silver', 'Mt. Moon', 'rival', 'k3', R(286, 287, 285)),
        G('k7', 'Blaine', 'Seafoam Islands', 259, 'fire', 'Volcano', 'k3'),
        G('k8', 'Blue', 'Viridian', 261, '', 'Earth', 'k3'),
        B('red', 'Red', 'the summit of Mt. Silver', 'champion', 'k4', T(260), 1),
    ]
