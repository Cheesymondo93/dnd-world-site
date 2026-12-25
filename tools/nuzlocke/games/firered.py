"""Pokémon FireRed. Encounters: PokeAPI. Battles: pret/pokefirered. Order: Bulbapedia's FireRed and LeafGreen walkthrough,
checked against the gifts and scripts in pret/pokefirered."""
from pret import gba_party, by_starter

ID, VERSION, DEXMAX = 'firered', 'firered', 386
CONDS = []
STAGES = ['', '1', '2', '3', '4', 'gio1', 'r5', '5', 'gio2', '6', '7', '8', 'ca', 'dlc']
GATES = {'old-rod': '1', 'cut': '2', 'good-rod': 'r5', 'super-rod': 'r5', 'surf': '5', 'smash': '7', 'waterfall': 'ca', 'dex': 'ca'}
METHODS = {
    'walk': ('land', 'Tall grass', ''), 'rock-smash': ('smash', 'Smashing rocks', 'smash'), 'surf': ('water', 'Surfing', 'surf'),
    'old-rod': ('fish', 'Old Rod', 'old-rod'), 'good-rod': ('fish', 'Good Rod', 'good-rod'), 'super-rod': ('fish', 'Super Rod', 'super-rod'),
}
SPECIAL = []
EVO_TEXT = {
    'espeon': 'It can’t evolve this way here: this game has no clock, so trade Eevee to a game that does.',
    'umbreon': 'It can’t evolve this way here: this game has no clock, so trade Eevee to a game that does.',
}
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
vermilion-city | Vermilion City | 1 | vermilion-city,ss-anne | fl:seaholly
route-11 | Route 11 | 1 | kanto-route-11 | fl:sunflower
digletts-cave | Diglett’s Cave | 1 | digletts-cave | cave fl:glowcap
pallet-town | Pallet Town | | pallet-town | fl:seapink
viridian-city | Viridian City | | viridian-city | fl:waterlily'''},
    {'id': 'ch4', 't': 'Rock Tunnel to Celadon', 's': 'Pitch darkness, a big city and Team Rocket’s hideout', 'areas': '''
route-9 | Route 9 | 2 | kanto-route-9 | fl:thistle gate:cut
route-10 | Route 10 | 2 | kanto-route-10 | fl:heather gate:cut
rock-tunnel | Rock Tunnel | 2 | Upper floor=rock-tunnel/1f; Lower floor=rock-tunnel/b1f | cave fl:glowcap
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
    {'id': 'ch7', 't': 'One, Two and Three Island', 's': 'A holiday with Bill, a hot spring and some rowdy bikers', 'areas': '''
kindle-road | Kindle Road | 7 | kindle-road | fl:firelily
treasure-beach | Treasure Beach | 7 | treasure-beach | fl:hibiscus
one-island | One Island | 7 | one-island | fl:seapink
mt-ember | Mt. Ember | 7 | Outside=mt-ember; Inside=mt-ember/inside,mt-ember/cave,mt-ember/summit; Ruby Path@dex=mt-ember/1f-cave-behind-team-rocket,mt-ember/b1f,mt-ember/b2f,mt-ember/b3f | cave fl:firelily
cape-brink | Cape Brink | 7 | cape-brink | fl:poppy
bond-bridge | Bond Bridge | 7 | bond-bridge | fl:seaholly
three-isle-port | Three Isle Port | 7 | three-isle-port | fl:daisy
berry-forest | Berry Forest | 7 | berry-forest | fl:rose'''},
    {'id': 'ch8', 't': 'Victory Road & the League', 's': 'One last Badge, and the rival you’ve known all your life', 'areas': '''
route-23 | Route 23 | 8 | kanto-route-23 | fl:iris
victory-road | Victory Road | 8 | kanto-victory-road-2/1f,kanto-victory-road-2/2f,kanto-victory-road-2/3f | cave fl:lily'''},
    {'id': 'after', 't': 'The far Sevii Islands', 's': 'Two gems, a signal to Hoenn and a cave of legends', 'dlc': True, 'areas': '''
four-island | Four Island | ca | four-island | fl:snowdrop
icefall-cave | Icefall Cave | ca | Entrance=icefall-cave/entrance; Ice floors@waterfall=icefall-cave/1f,icefall-cave/b1f; Behind the waterfall@waterfall=icefall-cave/waterfall | cave fl:snowdrop
five-island | Five Island | ca | five-island | fl:seapink
five-isle-meadow | Five Isle Meadow | ca | five-isle-meadow | fl:daisy
memorial-pillar | Memorial Pillar | ca | memorial-pillar | fl:lily
water-labyrinth | Water Labyrinth | ca | water-labyrinth | fl:waterlily
resort-gorgeous | Resort Gorgeous | ca | resort-gorgeous | fl:rose
lost-cave | Lost Cave | ca | LOST | cave fl:spiderlily
water-path | Water Path | ca | water-path | fl:foxglove
ruin-valley | Ruin Valley | ca | ruin-valley | fl:heather
green-path | Green Path | ca | green-path | fl:seaholly
pattern-bush | Pattern Bush | ca | pattern-bush | fl:bluebell
outcast-island | Outcast Island | ca | outcast-island | fl:thistle
altering-cave | Altering Cave | ca | kanto-altering-cave/a | cave fl:glowcap
canyon-entrance | Canyon Entrance | ca | canyon-entrance | fl:poppy
sevault-canyon | Sevault Canyon | ca | sevault-canyon | fl:cactus
trainer-tower | Trainer Tower | ca | trainer-tower | fl:seapink
tanoby-ruins | Tanoby Ruins | ca | Outside=tanoby-ruins; The seven chambers=monean-chamber,liptoo-chamber,weepth-chamber,dilford-chamber,scufib-chamber,rixy-chamber,viapos-chamber | cave fl:moonflower
cerulean-cave | Cerulean Cave | ca | cerulean-cave/1f,cerulean-cave/2f,cerulean-cave/b1f | cave fl:moonflower'''},
]
for c in CHAPTERS: c['areas'] = c['areas'].replace('LOST', ','.join(['lost-cave/item-rooms'] + [f'lost-cave/room-{i}' for i in range(1, 11)]))


def battles(pret, dex):
    T = lambda n: gba_party(pret, n)
    # the trainer's name ends in the rival's starter, so CHARMANDER is who you meet when you picked Bulbasaur
    R = lambda n: by_starter({t: T(f'{n}_{s}') for s, t in (('CHARMANDER', 'grass'), ('SQUIRTLE', 'fire'), ('BULBASAUR', 'water'))})
    B = lambda id, who, at, kind, ch, mons, major=0, type='', badge='': {'id': id, 'who': who, 'at': at, 'kind': kind, 'major': major, 'ch': ch, 'type': type, **({'badge': badge} if badge else {}), 'mons': mons}
    G = lambda n, who, city, file, type, badge, ch: B(n, 'Gym Leader ' + who, city + ' Gym', 'gym', ch, T('LEADER_' + file), 1, type, badge + ' Badge')
    return [
        B('r1', 'Blue', 'Professor Oak’s lab', 'rival', 'ch1', R('RIVAL_OAKS_LAB')),
        B('r2', 'Blue', 'Route 22 (optional)', 'rival', 'ch1', R('RIVAL_ROUTE22_EARLY')),
        G('1', 'Brock', 'Pewter', 'BROCK', 'rock', 'Boulder', 'ch1'),
        B('r3', 'Blue', 'Cerulean City', 'rival', 'ch2', R('RIVAL_CERULEAN')),
        G('2', 'Misty', 'Cerulean', 'MISTY', 'water', 'Cascade', 'ch2'),
        B('r4', 'Blue', 'the S.S. Anne', 'rival', 'ch3', R('RIVAL_SS_ANNE')),
        G('3', 'Lt. Surge', 'Vermilion', 'LT_SURGE', 'electric', 'Thunder', 'ch3'),
        G('4', 'Erika', 'Celadon', 'ERIKA', 'grass', 'Rainbow', 'ch4'),
        B('gio1', 'Team Rocket Boss Giovanni', 'the Rocket Hideout, Celadon', 'boss', 'ch4', T('BOSS_GIOVANNI'), 1),
        B('r5', 'Blue', 'Pokémon Tower', 'rival', 'ch4', R('RIVAL_POKEMON_TOWER')),
        G('5', 'Koga', 'Fuchsia', 'KOGA', 'poison', 'Soul', 'ch5'),
        B('r6', 'Blue', 'Silph Co.', 'rival', 'ch6', R('RIVAL_SILPH')),
        B('gio2', 'Team Rocket Boss Giovanni', 'Silph Co.', 'boss', 'ch6', T('BOSS_GIOVANNI_2'), 1),
        G('6', 'Sabrina', 'Saffron', 'SABRINA', 'psychic', 'Marsh', 'ch6'),
        G('7', 'Blaine', 'Cinnabar', 'BLAINE', 'fire', 'Volcano', 'ch6'),
        G('8', 'Giovanni', 'Viridian', 'GIOVANNI', 'ground', 'Earth', 'ch8'),
        B('r7', 'Blue', 'Route 22', 'rival', 'ch8', R('RIVAL_ROUTE22_LATE'), 1),
        B('e1', 'Lorelei', 'the Indigo Plateau', 'cup', 'ch8', T('ELITE_FOUR_LORELEI'), 1, 'ice'),
        B('e2', 'Bruno', 'the Indigo Plateau', 'cup', 'ch8', T('ELITE_FOUR_BRUNO'), 1, 'fighting'),
        B('e3', 'Agatha', 'the Indigo Plateau', 'cup', 'ch8', T('ELITE_FOUR_AGATHA'), 1, 'ghost'),
        B('e4', 'Lance', 'the Indigo Plateau', 'cup', 'ch8', T('ELITE_FOUR_LANCE'), 1, 'dragon'),
        B('ca', 'Champion Blue', 'the Indigo Plateau', 'champion', 'ch8', R('CHAMPION_FIRST'), 1),
        B('adm1', 'Rocket Admin', 'the Rocket Warehouse, Five Island', 'boss', 'after', T('TEAM_ROCKET_ADMIN')),
        B('adm2', 'Rocket Admin', 'the Rocket Warehouse, Five Island', 'boss', 'after', T('TEAM_ROCKET_ADMIN_2')),
        B('re1', 'Lorelei', 'the Indigo Plateau, round two', 'boss', 'after', T('ELITE_FOUR_LORELEI_2'), 0, 'ice'),
        B('re2', 'Bruno', 'the Indigo Plateau, round two', 'boss', 'after', T('ELITE_FOUR_BRUNO_2'), 0, 'fighting'),
        B('re3', 'Agatha', 'the Indigo Plateau, round two', 'boss', 'after', T('ELITE_FOUR_AGATHA_2'), 0, 'ghost'),
        B('re4', 'Lance', 'the Indigo Plateau, round two', 'boss', 'after', T('ELITE_FOUR_LANCE_2'), 0, 'dragon'),
        B('rca', 'Champion Blue', 'the Indigo Plateau, round two', 'boss', 'after', R('CHAMPION_REMATCH'), 1),
    ]
