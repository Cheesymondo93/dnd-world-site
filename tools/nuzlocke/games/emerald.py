"""Pokémon Emerald. Encounters: PokeAPI. Battles: pret/pokeemerald. Order: Bulbapedia's Emerald walkthrough, checked
against the badge checks and scripts in pret/pokeemerald."""
from pret import gba_party, by_starter

ID, VERSION, DEXMAX = 'emerald', 'emerald', 386
CONDS = []
STAGES = ['', '1', '2', '3', 'max1', '4', '5', 'shelly1', '6', 'max2', 'matt', '7', 'max3', 'archie', '8', 'ca', 'dlc']
GATES = {'old-rod': '1', 'mach-bike': '2', 'smash': '3', 'goggles': '4', 'surf': '5', 'good-rod': '5', 'super-rod': 'matt', 'dive': 'max3', 'waterfall': '8', 'dex': 'ca'}
METHODS = {
    'walk': ('land', 'Tall grass', ''), 'rock-smash': ('smash', 'Smashing rocks', 'smash'), 'surf': ('water', 'Surfing', 'surf'),
    'old-rod': ('fish', 'Old Rod', 'old-rod'), 'good-rod': ('fish', 'Good Rod', 'good-rod'), 'super-rod': ('fish', 'Super Rod', 'super-rod'),
    'feebas-tile-fishing': ('fish', 'Fishing on six secret tiles in the river', 'surf'), 'seaweed': ('dive', 'Underwater seaweed', 'dive'),
}
SPECIAL = []
EVO_TEXT = {'milotic': 'Level it up with its Beauty raised high (feed it blue Pokéblocks).'}
CHAPTERS = [
    {'id': 'ch1', 't': 'Littleroot, Petalburg & Rustboro', 's': 'A moving truck, a rescue and the first Badge',
     'starter': {'n': 'Route 101 (starter)', 'm': ['treecko', 'torchic', 'mudkip'], 'l': 'From Professor Birch’s Bag on Route 101'},
     'areas': '''
route-101 | Route 101 | | hoenn-route-101
route-103 | Route 103 | | hoenn-route-103
route-102 | Route 102 | | hoenn-route-102
petalburg-city | Petalburg City | | petalburg-city
route-104 | Route 104 | | hoenn-route-104
petalburg-woods | Petalburg Woods | | petalburg-woods
route-116 | Route 116 | | hoenn-route-116'''},
    {'id': 'ch2', 't': 'Rusturf Tunnel & Dewford', 's': 'A stolen parcel and a boat ride with Peeko', 'areas': '''
rusturf-tunnel | Rusturf Tunnel | 1 | rusturf-tunnel | cave
dewford-town | Dewford Town | 1 | dewford-town
route-106 | Route 106 | 1 | hoenn-route-106
granite-cave | Granite Cave | 1 | Main cave=granite-cave/1f,granite-cave/b1f,granite-cave/1fsmall-room; Lowest floor@mach-bike=granite-cave/b2f | cave'''},
    {'id': 'ch3', 't': 'Slateport & Mauville', 's': 'Beaches, bikes and electricity', 'areas': '''
route-109 | Route 109 | 2 | hoenn-route-109
slateport-city | Slateport City | 2 | slateport-city
route-110 | Route 110 | 2 | hoenn-route-110
route-117 | Route 117 | 2 | hoenn-route-117
route-118 | Route 118 | 2 | hoenn-route-118 | gate:surf'''},
    {'id': 'ch4', 't': 'Around Mt. Chimney', 's': 'Ash, meteorites and two rival teams', 'areas': '''
route-112 | Route 112 | 3 | hoenn-route-112
fiery-path | Fiery Path | 3 | fiery-path | cave
route-113 | Route 113 | 3 | hoenn-route-113
route-114 | Route 114 | 3 | hoenn-route-114
meteor-falls | Meteor Falls | 3 | Entrance=meteor-falls/; Deep inside@waterfall=meteor-falls/back,meteor-falls/b1f,meteor-falls/backsmall-room | cave
jagged-pass | Jagged Pass | max1 | jagged-pass
route-111 | Route 111 | 3 | hoenn-route-111 | gate:goggles
mirage-tower | Mirage Tower | 4 | mirage-tower | cave fl:cactus'''},
    {'id': 'ch5', 't': 'Surfing to Fortree', 's': 'Dad’s Badge, open water and a treehouse town', 'areas': '''
route-115 | Route 115 | 5 | hoenn-route-115 | gate:surf
route-105 | Route 105 | 5 | hoenn-route-105
route-107 | Route 107 | 5 | hoenn-route-107
route-108 | Route 108 | 5 | hoenn-route-108
abandoned-ship | Abandoned Ship | 5 | abandoned-ship | fl:seaholly
new-mauville | New Mauville | 5 | new-mauville/entrance,new-mauville/ | cave
route-119 | Route 119 | 5 | hoenn-route-119
route-120 | Route 120 | shelly1 | hoenn-route-120'''},
    {'id': 'ch6', 't': 'Mt. Pyre, Lilycove & Mossdeep', 's': 'Ghosts, a Safari and two secret hideouts', 'areas': '''
route-121 | Route 121 | 6 | hoenn-route-121
safari-zone | Safari Zone | 6 | On foot=hoenn-safari-zone/se,hoenn-safari-zone/sw; Mach Bike area=hoenn-safari-zone/nwmach-bike-area; Acro Bike area=hoenn-safari-zone/neacro-bike-area
route-122 | Route 122 | 6 | hoenn-route-122
mt-pyre | Mt. Pyre | 6 | Inside=mt-pyre/1f,mt-pyre/2f,mt-pyre/3f,mt-pyre/4f,mt-pyre/5f,mt-pyre/6f; Outside=mt-pyre/outside; Summit=mt-pyre/summit | cave
route-123 | Route 123 | 6 | hoenn-route-123
magma-hideout | Magma Hideout, Jagged Pass | 6 | magma-hideout | cave
lilycove-city | Lilycove City | 6 | lilycove-city
route-124 | Route 124 | matt | hoenn-route-124/,hoenn-route-124/underwater
mossdeep-city | Mossdeep City | matt | mossdeep-city
route-125 | Route 125 | matt | hoenn-route-125
shoal-cave | Shoal Cave | matt | High tide=shoal-cave/high-tide; Low tide=shoal-cave/low-tide,shoal-cave/b1f,shoal-cave/b2f; Ice room, low tide=shoal-cave/b3f | cave'''},
    {'id': 'ch7', 't': 'Into the deep', 's': 'Dive, the Seafloor Cavern and a sky full of storms', 'areas': '''
route-127 | Route 127 | 7 | hoenn-route-127
route-128 | Route 128 | 7 | hoenn-route-128
route-126 | Route 126 | 7 | hoenn-route-126/,hoenn-route-126/underwater
seafloor-cavern | Seafloor Cavern | max3 | seafloor-cavern | cave
sootopolis-city | Sootopolis City | max3 | sootopolis-city
cave-of-origin | Cave of Origin | archie | cave-of-origin/entrance,cave-of-origin/1f,cave-of-origin/b1f,cave-of-origin/b2f,cave-of-origin/b3f | cave
sky-pillar | Sky Pillar | archie | sky-pillar/1f,sky-pillar/3f,sky-pillar/5f | cave'''},
    {'id': 'ch8', 't': 'The road to the League', 's': 'Wide seas, Victory Road and the Champion', 'areas': '''
route-129 | Route 129 | 7 | hoenn-route-129
route-130 | Route 130 | 7 | hoenn-route-130 | no:walk
route-131 | Route 131 | 7 | hoenn-route-131
pacifidlog-town | Pacifidlog Town | 7 | pacifidlog-town
route-132 | Route 132 | 7 | hoenn-route-132
route-133 | Route 133 | 7 | hoenn-route-133
route-134 | Route 134 | 7 | hoenn-route-134
ever-grande-city | Ever Grande City | 8 | ever-grande-city
victory-road | Victory Road | 8 | hoenn-victory-road/1f,hoenn-victory-road/b1f,hoenn-victory-road/b2f | cave'''},
    {'id': 'after', 't': 'After the credits', 's': 'New corners of Hoenn, once you’re Champion', 'dlc': True, 'areas': '''
safari-extension | Safari Zone extension | ca | hoenn-safari-zone/expansion-south,hoenn-safari-zone/expansion-north | fl:tulip
desert-underpass | Desert Underpass | ca | desert-underpass | cave fl:cactus
artisan-cave | Artisan Cave, Battle Frontier | ca | artisan-cave | cave fl:iris
altering-cave | Altering Cave | ca | hoenn-altering-cave | cave fl:moonflower
mirage-island | Mirage Island (if it ever appears) | ca | mirage-island | fl:hibiscus'''},
]


def battles(pret, dex):
    T = lambda n: gba_party(pret, n)
    R = lambda n: by_starter({t: T(f'BRENDAN_{n}_{s}') for s, t in (('TREECKO', 'grass'), ('TORCHIC', 'fire'), ('MUDKIP', 'water'))})
    B = lambda id, who, at, kind, ch, mons, major=0, type='', badge='': {'id': id, 'who': who, 'at': at, 'kind': kind, 'major': major, 'ch': ch, 'type': type, **({'badge': badge} if badge else {}), 'mons': mons}
    G = lambda n, who, at, file, type, badge, ch: B(n, 'Gym Leader ' + who, at, 'gym', ch, T(file + '_1'), 1, type, badge + ' Badge')
    note = lambda n, ms: [{**m, 'note': n} for m in ms]
    return [
        B('r1', '{rival}', 'Route 103', 'rival', 'ch1', R('ROUTE_103')),
        G('1', 'Roxanne', 'Rustboro Gym', 'ROXANNE', 'rock', 'Stone', 'ch1'),
        B('r1b', '{rival}', 'Rustboro City (optional)', 'rival', 'ch2', R('RUSTBORO')),
        G('2', 'Brawly', 'Dewford Gym', 'BRAWLY', 'fighting', 'Knuckle', 'ch2'),
        B('r2', '{rival}', 'Route 110', 'rival', 'ch3', R('ROUTE_110')),
        B('w1', 'Wally', 'outside Mauville Gym', 'rival', 'ch3', T('WALLY_MAUVILLE')),
        G('3', 'Wattson', 'Mauville Gym', 'WATTSON', 'electric', 'Dynamo', 'ch3'),
        B('tab1', 'Magma Admin Tabitha', 'the summit of Mt. Chimney', 'boss', 'ch4', T('TABITHA_MT_CHIMNEY')),
        B('max1', 'Magma Leader Maxie', 'the summit of Mt. Chimney', 'boss', 'ch4', T('MAXIE_MT_CHIMNEY'), 1),
        G('4', 'Flannery', 'Lavaridge Gym', 'FLANNERY', 'fire', 'Heat', 'ch4'),
        G('5', 'Norman', 'Petalburg Gym (your dad!)', 'NORMAN', 'normal', 'Balance', 'ch4'),
        B('shelly1', 'Aqua Admin Shelly', 'the Weather Institute, Route 119', 'boss', 'ch5', T('SHELLY_WEATHER_INSTITUTE'), 1),
        B('r3', '{rival}', 'Route 119', 'rival', 'ch5', R('ROUTE_119')),
        G('6', 'Winona', 'Fortree Gym', 'WINONA', 'flying', 'Feather', 'ch5'),
        B('r4', '{rival}', 'Lilycove City', 'rival', 'ch6', R('LILYCOVE')),
        B('tab2', 'Magma Admin Tabitha', 'the Magma Hideout', 'boss', 'ch6', T('TABITHA_MAGMA_HIDEOUT')),
        B('max2', 'Magma Leader Maxie', 'the Magma Hideout', 'boss', 'ch6', T('MAXIE_MAGMA_HIDEOUT'), 1),
        B('matt', 'Aqua Admin Matt', 'the Aqua Hideout, Lilycove', 'boss', 'ch6', T('MATT'), 1),
        B('7', 'Gym Leaders Tate & Liza', 'Mossdeep Gym (a double battle)', 'gym', 'ch6', T('TATE_AND_LIZA_1'), 1, 'psychic', 'Mind Badge'),
        B('max3', 'Maxie & Tabitha', 'the Mossdeep Space Center (Steven fights beside you)', 'boss', 'ch7',
          note('Maxie’s', T('MAXIE_MOSSDEEP')) + note('Tabitha’s', T('TABITHA_MOSSDEEP')), 1),
        B('shelly2', 'Aqua Admin Shelly', 'Seafloor Cavern', 'boss', 'ch7', T('SHELLY_SEAFLOOR_CAVERN')),
        B('archie', 'Aqua Leader Archie', 'Seafloor Cavern', 'boss', 'ch7', T('ARCHIE'), 1),
        G('8', 'Juan', 'Sootopolis Gym', 'JUAN', 'water', 'Rain', 'ch7'),
        B('w2', 'Wally', 'Victory Road', 'rival', 'ch8', T('WALLY_VR_1'), 1),
        B('e1', 'Sidney', 'the Pokémon League', 'cup', 'ch8', T('SIDNEY'), 1, 'dark'),
        B('e2', 'Phoebe', 'the Pokémon League', 'cup', 'ch8', T('PHOEBE'), 1, 'ghost'),
        B('e3', 'Glacia', 'the Pokémon League', 'cup', 'ch8', T('GLACIA'), 1, 'ice'),
        B('e4', 'Drake', 'the Pokémon League', 'cup', 'ch8', T('DRAKE'), 1, 'dragon'),
        B('ca', 'Champion Wallace', 'the Pokémon League', 'champion', 'ch8', T('WALLACE'), 1, 'water'),
        B('steven', 'Steven', 'Meteor Falls', 'boss', 'after', T('STEVEN'), 0, 'steel'),
    ]
