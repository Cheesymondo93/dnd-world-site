"""Pokémon Red. Encounters: PokeAPI. Battles: pret/pokered. Order: Bulbapedia's Red and Blue walkthrough, checked against the
gifts and scripts in pret/pokered."""
from pret import rb_party, by_starter

ID, VERSION, DEXMAX = 'red', 'red', 151
CONDS = []
STAGES = ['', '1', '2', '3', '4', 'gio1', 'r5', '5', 'gio2', '6', '7', '8', 'ca', 'dlc']
GATES = {'old-rod': '1', 'cut': '2', 'good-rod': 'r5', 'super-rod': 'r5', 'surf': '5'}
METHODS = {
    'walk': ('land', 'Tall grass', ''), 'surf': ('water', 'Surfing', 'surf'),
    'old-rod': ('fish', 'Old Rod', 'old-rod'), 'good-rod': ('fish', 'Good Rod', 'good-rod'), 'super-rod': ('fish', 'Super Rod', 'super-rod'),
}
SPECIAL = []
EVO_TEXT = {}
CHAPTERS = [
    {'id': 'ch1', 't': 'Pallet Town to Pewter City', 's': 'A professor, a parcel and a deep green forest',
     'starter': {'n': 'Pallet Town (starter)', 'm': ['bulbasaur', 'charmander', 'squirtle'], 'l': 'From Professor Oak’s lab'},
     'areas': '''
route-1 | Route 1 | | kanto-route-1 | fl:daisy
route-22 | Route 22 | | kanto-route-22 | fl:foxglove
route-2 | Route 2 | | kanto-route-2/south-towards-viridian-city | fl:buttercup
viridian-forest | Viridian Forest | | viridian-forest | fl:bluebell'''},
    {'id': 'ch2', 't': 'Mt. Moon & Cerulean', 's': 'Fossils in the dark and a bridge full of Trainers', 'areas': '''
route-3 | Route 3 | 1 | kanto-route-3 | fl:tulip
mt-moon | Mt. Moon | 1 | Upper floors=mt-moon/1f; Middle floor=mt-moon/b1f; Bottom floor=mt-moon/b2f | cave fl:moonflower
route-4 | Route 4 | 1 | kanto-route-4 | fl:heather
route-24 | Route 24 | 1 | kanto-route-24 | fl:poppy
route-25 | Route 25 | 1 | kanto-route-25 | fl:seaholly
cerulean-city | Cerulean City | 1 | cerulean-city | fl:forgetmenot'''},
    {'id': 'ch3', 't': 'Vermilion & the S.S. Anne', 's': 'A luxury ship and a very suspicious Gym', 'areas': '''
route-5 | Route 5 | 1 | kanto-route-5 | fl:daisy
route-6 | Route 6 | 1 | kanto-route-6 | fl:bluebell
vermilion-city | Vermilion City | 1 | vermilion-city,vermilion-city/ss-anne-dock | fl:seaholly
route-11 | Route 11 | 1 | kanto-route-11 | fl:sunflower
digletts-cave | Diglett’s Cave | 1 | digletts-cave | cave fl:glowcap
pallet-town | Pallet Town | | pallet-town | fl:seapink
viridian-city | Viridian City | | viridian-city | fl:waterlily'''},
    {'id': 'ch4', 't': 'Rock Tunnel to Celadon', 's': 'Pitch darkness, a big city and Team Rocket’s hideout', 'areas': '''
route-9 | Route 9 | 2 | kanto-route-9 | fl:thistle gate:cut
route-10 | Route 10 | 2 | kanto-route-10 | fl:heather gate:cut
rock-tunnel | Rock Tunnel | 2 | Upper floor=rock-tunnel/b1f; Lower floor=rock-tunnel/b2f | cave fl:glowcap
route-8 | Route 8 | 2 | kanto-route-8 | fl:rose
route-7 | Route 7 | 2 | kanto-route-7 | fl:lavender
celadon-city | Celadon City | 2 | celadon-city | fl:lily
pokemon-tower | Pokémon Tower | gio1 | pokemon-tower/3f,pokemon-tower/4f,pokemon-tower/5f,pokemon-tower/6f,pokemon-tower/7f | cave fl:spiderlily'''},
    {'id': 'ch5', 't': 'Fuchsia & the Safari Zone', 's': 'A sleeping giant, a long ride and a ninja', 'areas': '''
route-16 | Route 16 | r5 | kanto-route-16 | fl:buttercup
route-17 | Route 17 | r5 | kanto-route-17 | fl:seapink
route-18 | Route 18 | r5 | kanto-route-18 | fl:seaholly
safari-zone | Safari Zone | r5 | Centre=kanto-safari-zone/middle; East=kanto-safari-zone/area-1-east; North=kanto-safari-zone/area-2-north; West=kanto-safari-zone/area-3-west | fl:hibiscus
fuchsia-city | Fuchsia City | r5 | fuchsia-city | fl:rose
route-15 | Route 15 | r5 | kanto-route-15 | fl:foxglove
route-14 | Route 14 | r5 | kanto-route-14 | fl:poppy
route-13 | Route 13 | r5 | kanto-route-13 | fl:iris
route-12 | Route 12 | r5 | kanto-route-12 | fl:waterlily'''},
    {'id': 'ch6', 't': 'Saffron, the sea & Cinnabar', 's': 'A tower of offices, icy caves and a burned mansion', 'areas': '''
route-19 | Route 19 | 5 | kanto-sea-route-19 | fl:seapink
route-20 | Route 20 | 5 | kanto-sea-route-20 | fl:hibiscus
seafoam-islands | Seafoam Islands | 5 | Upper floors=seafoam-islands/1f,seafoam-islands/b1f,seafoam-islands/b2f; Icy depths=seafoam-islands/b3f,seafoam-islands/b4f | cave fl:snowdrop
route-21 | Route 21 | 5 | kanto-sea-route-21 | fl:seaholly
power-plant | Power Plant | 5 | kanto-power-plant | cave gate:surf fl:thistle
cinnabar-island | Cinnabar Island | 5 | cinnabar-island | fl:firelily
pokemon-mansion | Pokémon Mansion | 5 | pokemon-mansion/1f,pokemon-mansion/2f,pokemon-mansion/3f,pokemon-mansion/b1f | cave fl:firelily'''},
    {'id': 'ch7', 't': 'Victory Road & the League', 's': 'One last Badge, and the rival you’ve known all your life', 'areas': '''
route-23 | Route 23 | 8 | kanto-route-23 | fl:iris
victory-road | Victory Road | 8 | kanto-victory-road-2/1f,kanto-victory-road-2/2f,kanto-victory-road-2/3f | cave fl:lily'''},
    {'id': 'after', 't': 'Cerulean Cave', 's': 'The strongest Pokémon in the world, waiting in the dark', 'dlc': True, 'areas': '''
cerulean-cave | Cerulean Cave | ca | Upper floors=cerulean-cave/1f,cerulean-cave/2f; Deepest floor=cerulean-cave/b1f | cave fl:moonflower'''},
]


def battles(pret, dex):
    T = lambda n, i=1, **kw: rb_party(pret, n, i, **kw)
    # Blue's three teams for each meeting stand in this order in the game: his Squirtle, his Bulbasaur, his Charmander
    R = lambda n, i: by_starter({t: T(n, i + j) for j, t in enumerate(('fire', 'water', 'grass'))})
    last = {t: T('Rival3', 1 + j, slots=[(1, 3, 'SKY_ATTACK'), (6, 3, m)]) for j, (t, m) in enumerate((('fire', 'BLIZZARD'), ('water', 'MEGA_DRAIN'), ('grass', 'FIRE_BLAST')))}
    B = lambda id, who, at, kind, ch, mons, major=0, type='', badge='': {'id': id, 'who': who, 'at': at, 'kind': kind, 'major': major, 'ch': ch, 'type': type, **({'badge': badge} if badge else {}), 'mons': mons}
    G = lambda n, who, city, file, type, badge, ch, lone, i=1: B(n, 'Gym Leader ' + who, city + ' Gym', 'gym', ch, T(file, i, lone=lone), 1, type, badge + ' Badge')
    E = lambda n, who, type, move: B(n, who, 'the Indigo Plateau', 'cup', 'ch7', T(who, slots=[(5, 3, move)]), 1, type)
    return [
        B('r1', 'Blue', 'Professor Oak’s lab', 'rival', 'ch1', R('Rival1', 1)),
        B('r2', 'Blue', 'Route 22 (optional)', 'rival', 'ch1', R('Rival1', 4)),
        G('1', 'Brock', 'Pewter', 'Brock', 'rock', 'Boulder', 'ch1', (1, 'BIDE')),
        B('r3', 'Blue', 'Cerulean City', 'rival', 'ch2', R('Rival1', 7)),
        G('2', 'Misty', 'Cerulean', 'Misty', 'water', 'Cascade', 'ch2', (1, 'BUBBLEBEAM')),
        B('r4', 'Blue', 'the S.S. Anne', 'rival', 'ch3', R('Rival2', 1)),
        G('3', 'Lt. Surge', 'Vermilion', 'LtSurge', 'electric', 'Thunder', 'ch3', (2, 'THUNDERBOLT')),
        G('4', 'Erika', 'Celadon', 'Erika', 'grass', 'Rainbow', 'ch4', (2, 'MEGA_DRAIN')),
        B('gio1', 'Team Rocket Boss Giovanni', 'the Rocket Hideout, Celadon', 'boss', 'ch4', T('Giovanni', 1), 1),
        B('r5', 'Blue', 'Pokémon Tower', 'rival', 'ch4', R('Rival2', 4)),
        G('5', 'Koga', 'Fuchsia', 'Koga', 'poison', 'Soul', 'ch5', (3, 'TOXIC')),
        B('r6', 'Blue', 'Silph Co.', 'rival', 'ch6', R('Rival2', 7)),
        B('gio2', 'Team Rocket Boss Giovanni', 'Silph Co.', 'boss', 'ch6', T('Giovanni', 2), 1),
        G('6', 'Sabrina', 'Saffron', 'Sabrina', 'psychic', 'Marsh', 'ch6', (3, 'PSYWAVE')),
        G('7', 'Blaine', 'Cinnabar', 'Blaine', 'fire', 'Volcano', 'ch6', (3, 'FIRE_BLAST')),
        G('8', 'Giovanni', 'Viridian', 'Giovanni', 'ground', 'Earth', 'ch7', (4, 'FISSURE'), 3),
        B('r7', 'Blue', 'Route 22', 'rival', 'ch7', R('Rival2', 10), 1),
        E('e1', 'Lorelei', 'ice', 'BLIZZARD'), E('e2', 'Bruno', 'fighting', 'FISSURE'), E('e3', 'Agatha', 'ghost', 'TOXIC'), E('e4', 'Lance', 'dragon', 'BARRIER'),
        B('ca', 'Champion Blue', 'the Indigo Plateau', 'champion', 'ch7', by_starter(last), 1),
    ]
