"""Pokémon Platinum. Encounters: PokeAPI. Battles: pret/pokeplatinum. Order: Bulbapedia's Platinum walkthrough, checked
against the road blocks and badge checks in pret/pokeplatinum."""
import os
from pret import ds_party, by_starter

ID, VERSION, DEXMAX = 'platinum', 'platinum', 493
CONDS = [('m', 'time-morning'), ('d', 'time-day'), ('n', 'time-night')]
STAGES = ['', '1', 'mars1', '2', 'jup1', '3', '4', '5', 'cy1', '6', 'mars2', '7', 'mars3', 'cy3', '8', 'ca', 'dlc']
GATES = {'smash': '1', 'honey': '1', 'cut': '2', 'old-rod': '', 'good-rod': '3', 'surf': 'cy1', 'waterfall': '8', 'super-rod': 'ca', 'swarm': 'ca', 'radar': 'ca', 'feebas': '8', 'strength': '6', 'climb': '7', 'dex': 'ca', 'potion': '5'}
METHODS = {
    'walk': ('land', 'Tall grass', ''), 'honey-tree': ('honey', 'Honey tree', 'honey'), 'surf': ('water', 'Surfing', 'surf'),
    'old-rod': ('fish', 'Old Rod', 'old-rod'), 'good-rod': ('fish', 'Good Rod', 'good-rod'), 'super-rod': ('fish', 'Super Rod', 'super-rod'),
    'feebas-tile-fishing': ('fish', 'Fishing on four secret tiles that move every day', 'old-rod'),
}
MIX = {'honey-tree': {'honey-tree-group-a': 7 / 9, 'honey-tree-group-b': 2 / 9}}
marsh = lambda *extra: [f'great-marsh-daily-slot-{i}-of-32' for i in (1, 2, 3, 4, 5)] + list(extra)
SPECIAL = [
    (marsh('story-progress-before-national-dex'), 'land', 'Today’s special visitor (look through the binoculars)', ''),
    (['swarm-yes'], 'swarm', 'Daily swarm, after the National Dex', 'swarm'),
    (['radar-on'], 'radar', 'Poké Radar, after the National Dex', 'radar'),
    (['backlot-mentioned', 'story-progress-national-dex'], 'land', 'Mr. Backlot’s Pokémon of the day', 'dex'),
]
EVO_TEXT = {
    'leafeon': 'Level it up near the mossy rock in Eterna Forest.', 'glaceon': 'Level it up near the icy rock on Route 217.',
    'magnezone': 'Level it up inside Mt. Coronet.', 'probopass': 'Level it up inside Mt. Coronet.',
    'milotic': 'Level it up with its Beauty raised high (feed it dry Poffins).',
}
CHAPTERS = [
    {'id': 'ch1', 't': 'Lake Verity to Oreburgh', 's': 'Two best friends, one briefcase and the Coal Badge',
     'starter': {'n': 'Route 201 (starter)', 'm': ['turtwig', 'chimchar', 'piplup'], 'l': 'From Professor Rowan’s briefcase on Route 201'},
     'areas': '''
twinleaf-town | Twinleaf Town | | twinleaf-town | fl:daisy
route-201 | Route 201 | | sinnoh-route-201
lake-verity | Lake Verity | | lake-verity/before-galactic-intervention | fl:waterlily
route-202 | Route 202 | | sinnoh-route-202
route-203 | Route 203 | | sinnoh-route-203
oreburgh-gate | Oreburgh Gate | | Upstairs=oreburgh-gate/1f; Downstairs@smash=oreburgh-gate/b1f | cave fl:moonflower
oreburgh-mine | Oreburgh Mine | | oreburgh-mine/1f,oreburgh-mine/b1f | cave fl:moonflower
route-204 | Route 204 | | South, by Jubilife=sinnoh-route-204/south-towards-jubilife-city; North, by Floaroma@smash=sinnoh-route-204/north-towards-floaroma-town | fl:buttercup'''},
    {'id': 'ch2', 't': 'Floaroma & Eterna', 's': 'Flowers, windmills and an old, dark forest', 'areas': '''
ravaged-path | Ravaged Path | 1 | ravaged-path | cave fl:moonflower
floaroma-meadow | Floaroma Meadow | 1 | floaroma-meadow | fl:tulip
valley-windworks | Valley Windworks | 1 | valley-windworks | fl:poppy
route-205 | Route 205 | mars1 | South, by Floaroma=sinnoh-route-205/south-towards-floaroma-town; East, by Eterna=sinnoh-route-205/east-towards-eterna-city | fl:tulip
eterna-forest | Eterna Forest | mars1 | eterna-forest | fl:bluebell
eterna-city | Eterna City | mars1 | eterna-city | fl:iris
route-211 | Route 211 | mars1 | West, by Eterna=sinnoh-route-211/west-towards-eterna-city; East, by Celestic@potion=sinnoh-route-211/east-towards-celestic-town | fl:heather
old-chateau | Old Chateau | 2 | old-chateau/entrance,old-chateau/dining-room,old-chateau/2f-private-room,old-chateau/2f,old-chateau/2f-leftmost-room,old-chateau/2f-left-room,old-chateau/2f-middle-room,old-chateau/2f-right-room,old-chateau/2f-rightmost-room | cave fl:spiderlily'''},
    {'id': 'ch3', 't': 'Under Mt. Coronet to Hearthome', 's': 'Cycling Road, the great mountain and a ghostly Gym', 'areas': '''
route-206 | Route 206 | jup1 | sinnoh-route-206 | fl:heather
wayward-cave | Wayward Cave | jup1 | Main cave=wayward-cave/1f; Hidden cave under Cycling Road=wayward-cave/b1f | cave fl:moonflower
route-207 | Route 207 | | sinnoh-route-207 | fl:poppy
mt-coronet | Mt. Coronet | jup1 | Southern tunnel, Routes 207 to 208=mt-coronet/1f-route-207; Northern tunnel, Route 211=mt-coronet/1f-route-211; Deeper in@strength=mt-coronet/1f-route-216,mt-coronet/b1f | cave fl:edelweiss
route-208 | Route 208 | jup1 | sinnoh-route-208 | fl:lavender'''},
    {'id': 'ch4', 't': 'Solaceon & Veilstone', 's': 'Ancient ruins, a sad tower and a city of stone', 'areas': '''
route-209 | Route 209 | 3 | sinnoh-route-209 | fl:heather
lost-tower | Lost Tower | 3 | lost-tower/1f,lost-tower/2f,lost-tower/3f,lost-tower/4f,lost-tower/5f | cave fl:spiderlily
solaceon-ruins | Solaceon Ruins | 3 | solaceon-ruins/2f,solaceon-ruins/1f,solaceon-ruins/b1f-a,solaceon-ruins/b1f-b,solaceon-ruins/b1f-c,solaceon-ruins/b2f-a,solaceon-ruins/b2f-b,solaceon-ruins/b2f-c,solaceon-ruins/b3f-a,solaceon-ruins/b3f-b,solaceon-ruins/b3f-c,solaceon-ruins/b3f-d,solaceon-ruins/b3f-e,solaceon-ruins/b4f-a,solaceon-ruins/b4f-b,solaceon-ruins/b4f-c,solaceon-ruins/b4f-d,solaceon-ruins/b5f | cave fl:iris
route-210 | Route 210 | 3 | South, by Solaceon=sinnoh-route-210/south-towards-solaceon-town; North, in the fog@potion=sinnoh-route-210/west-towards-celestic-town | fl:foxglove
route-215 | Route 215 | 3 | sinnoh-route-215 | fl:waterlily'''},
    {'id': 'ch5', 't': 'Lake Valor to Pastoria', 's': 'Down the coast to the Great Marsh', 'areas': '''
route-214 | Route 214 | 4 | sinnoh-route-214 | fl:thistle
ruin-maniac-cave | Ruin Maniac Cave | 4 | ruin-maniac-cave/0-9-different-unown-caught,ruin-maniac-cave/10-25-different-unown-caught,maniac-tunnel/26-plus-different-unown-caught | cave fl:moonflower
valor-lakefront | Valor Lakefront | 4 | valor-lakefront | fl:bluebell
route-213 | Route 213 | 4 | sinnoh-route-213 | fl:seapink
pastoria-city | Pastoria City | 4 | pastoria-city | fl:waterlily
great-marsh | Great Marsh | 4 | Areas 1 and 2=great-marsh/area-1,great-marsh/area-2; Areas 3 and 4=great-marsh/area-3,great-marsh/area-4; Areas 5 and 6=great-marsh/area-5,great-marsh/area-6 | fl:waterlily
route-212 | Route 212 | 4 | East, by Pastoria=sinnoh-route-212/east-towards-pastoria-city; North, by Hearthome=sinnoh-route-212/north-towards-hearthome-city | fl:rose
trophy-garden | Trophy Garden | 4 | trophy-garden | fl:tulip'''},
    {'id': 'ch6', 't': 'Celestic, Canalave & Iron Island', 's': 'Old legends, and at last the sea', 'areas': '''
celestic-town | Celestic Town | 5 | celestic-town | fl:lavender
fuego-ironworks | Fuego Ironworks | cy1 | fuego-ironworks | fl:firelily
route-219 | Route 219 | | sinnoh-route-219 | fl:seaholly
route-220 | Route 220 | cy1 | sinnoh-sea-route-220 | fl:seapink
route-221 | Route 221 | cy1 | sinnoh-route-221 | fl:buttercup
route-218 | Route 218 | | sinnoh-route-218 | fl:seaholly gate:surf
canalave-city | Canalave City | cy1 | canalave-city | fl:seaholly
iron-island | Iron Island | cy1 | Outside=iron-island/; Inside=iron-island/1f,iron-island/b1f-left,iron-island/b1f-right,iron-island/b2f-right,iron-island/b2f-left,iron-island/b3f | cave fl:thistle'''},
    {'id': 'ch7', 't': 'The three lakes & Snowpoint', 's': 'An explosion, a blizzard and the coldest Gym in Sinnoh', 'areas': '''
lake-valor | Lake Valor | 6 | lake-valor | fl:waterlily
mt-coronet-snow | Mt. Coronet, snowy slopes | mars2 | Outside in the snow=mt-coronet/exterior-snowfall,mt-coronet/exterior-blizzard | fl:edelweiss gate:climb
route-216 | Route 216 | mars2 | sinnoh-route-216 | fl:snowdrop
route-217 | Route 217 | mars2 | sinnoh-route-217 | fl:snowdrop
acuity-lakefront | Acuity Lakefront | mars2 | acuity-lakefront | fl:snowdrop
lake-acuity | Lake Acuity | 7 | lake-acuity | fl:snowdrop'''},
    {'id': 'ch8', 't': 'Spear Pillar to Sunyshore', 's': 'The top of the world, and the world behind it', 'areas': '''
mt-coronet-peak | Mt. Coronet, the climb to Spear Pillar | 7 | mt-coronet/2f,mt-coronet/3f,mt-coronet/4f,mt-coronet/4f-small-room,mt-coronet/5f,mt-coronet/6f,mt-coronet/1f-from-exterior | cave fl:edelweiss
sendoff-spring | Sendoff Spring | cy3 | sendoff-spring | fl:iris
turnback-cave | Turnback Cave | cy3 | turnback-cave/before-pillar-1,turnback-cave/pillar-1,turnback-cave/between-pillars-1-and-2,turnback-cave/pillar-2,turnback-cave/between-pillars-2-and-3,turnback-cave/pillar-3,turnback-cave/after-pillar-3 | cave fl:spiderlily
route-222 | Route 222 | cy3 | sinnoh-route-222 | fl:hibiscus
sunyshore-city | Sunyshore City | cy3 | sunyshore-city | fl:sunflower'''},
    {'id': 'ch9', 't': 'Victory Road & the League', 's': 'One waterfall, one last cave, five battles', 'areas': '''
route-223 | Route 223 | 8 | sinnoh-sea-route-223 | fl:seapink
pokemon-league | Pokémon League | 8 | sinnoh-pokemon-league | fl:rose
victory-road | Victory Road | 8 | Main path=sinnoh-victory-road/1f,sinnoh-victory-road/2f,sinnoh-victory-road/b1f; Back rooms, after the National Dex@dex=sinnoh-victory-road/inside,sinnoh-victory-road/inside-b1f,sinnoh-victory-road/inside-exit | cave fl:moonflower'''},
    {'id': 'after', 't': 'The Battle Zone', 's': 'After the credits', 'dlc': True, 'areas': '''
route-224 | Route 224 | ca | sinnoh-route-224 | fl:hibiscus
route-225 | Route 225 | ca | sinnoh-route-225 | fl:heather
route-226 | Route 226 | ca | sinnoh-sea-route-226 | fl:seaholly
route-227 | Route 227 | ca | sinnoh-route-227,stark-mountain/ | fl:firelily
stark-mountain | Stark Mountain | ca | stark-mountain/entrance,stark-mountain/inside | cave fl:firelily
route-228 | Route 228 | ca | sinnoh-route-228 | fl:cactus
route-229 | Route 229 | ca | sinnoh-route-229 | fl:hibiscus
route-230 | Route 230 | ca | sinnoh-sea-route-230 | fl:seapink
resort-area | Resort Area | ca | resort-area | fl:hibiscus
snowpoint-temple | Snowpoint Temple | ca | snowpoint-temple/1f,snowpoint-temple/b1f,snowpoint-temple/b2f,snowpoint-temple/b3f,snowpoint-temple/b4f,snowpoint-temple/b5f | cave fl:snowdrop'''},
]


def battles(pret, dex):
    T = lambda n: ds_party(os.path.join(pret, 'res/trainers/data', n + '.json'))
    R = lambda n: by_starter({t: T(f'rival_{n}_{s}') for s, t in (('turtwig', 'grass'), ('chimchar', 'fire'), ('piplup', 'water'))})
    B = lambda id, who, at, kind, ch, mons, major=0, type='', badge='': {'id': id, 'who': who, 'at': at, 'kind': kind, 'major': major, 'ch': ch, 'type': type, **({'badge': badge} if badge else {}), 'mons': mons}
    G = lambda n, who, city, file, type, badge, ch: B(n, 'Gym Leader ' + who, city + ' Gym', 'gym', ch, T('leader_' + file), 1, type, badge + ' Badge')
    return [
        B('r1', 'Barry', 'Route 201', 'rival', 'ch1', R('route_201')),
        B('r2', 'Barry', 'Route 203', 'rival', 'ch1', R('route_203')),
        G('1', 'Roark', 'Oreburgh', 'roark', 'rock', 'Coal', 'ch1'),
        B('mars1', 'Commander Mars', 'Valley Windworks', 'boss', 'ch2', T('commander_mars_valley_windworks'), 1),
        G('2', 'Gardenia', 'Eterna', 'gardenia', 'grass', 'Forest', 'ch2'),
        B('jup1', 'Commander Jupiter', 'the Team Galactic Eterna Building', 'boss', 'ch2', T('commander_jupiter_team_galactic_eterna_building'), 1),
        G('3', 'Fantina', 'Hearthome', 'fantina', 'ghost', 'Relic', 'ch3'),
        B('r3', 'Barry', 'Hearthome City, by the Route 209 gate', 'rival', 'ch4', R('route_209')),
        G('4', 'Maylene', 'Veilstone', 'maylene', 'fighting', 'Cobble', 'ch4'),
        G('5', 'Crasher Wake', 'Pastoria', 'wake', 'water', 'Fen', 'ch5'),
        B('r4', 'Barry', 'Pastoria City', 'rival', 'ch5', R('pastoria_city')),
        B('cy1', 'Cyrus', 'the Celestic Town ruins', 'boss', 'ch6', T('galactic_boss_cyrus_celestic_town_ruins'), 1),
        B('r5', 'Barry', 'Canalave City', 'rival', 'ch6', R('canalave_city')),
        G('6', 'Byron', 'Canalave', 'byron', 'steel', 'Mine', 'ch6'),
        B('sat1', 'Commander Saturn', 'the cavern at Lake Valor', 'boss', 'ch7', T('commander_saturn_valor_cavern'), 1),
        B('mars2', 'Commander Mars', 'Lake Verity', 'boss', 'ch7', T('commander_mars_lake_verity'), 1),
        G('7', 'Candice', 'Snowpoint', 'candice', 'ice', 'Icicle', 'ch7'),
        B('cy2', 'Cyrus', 'Galactic HQ, Veilstone City', 'boss', 'ch8', T('galactic_boss_cyrus_galactic_hq'), 1),
        B('sat2', 'Commander Saturn', 'Galactic HQ, Veilstone City', 'boss', 'ch8', T('commander_saturn_galactic_hq')),
        B('mars3', 'Commanders Mars & Jupiter', 'Spear Pillar (Barry fights beside you)', 'boss', 'ch8',
          [{**m, 'note': n} for n, f in (('Mars’s', 'commander_mars_spear_pillar'), ('Jupiter’s', 'commander_jupiter_spear_pillar')) for m in T(f)], 1),
        B('cy3', 'Cyrus', 'the Distortion World', 'boss', 'ch8', T('galactic_boss_cyrus_distortion_world'), 1),
        G('8', 'Volkner', 'Sunyshore', 'volkner', 'electric', 'Beacon', 'ch8'),
        B('r6', 'Barry', 'the Pokémon League entrance', 'rival', 'ch9', R('pokemon_league')),
        B('e1', 'Aaron', 'the Pokémon League', 'cup', 'ch9', T('elite_four_aaron'), 1, 'bug'),
        B('e2', 'Bertha', 'the Pokémon League', 'cup', 'ch9', T('elite_four_bertha'), 1, 'ground'),
        B('e3', 'Flint', 'the Pokémon League', 'cup', 'ch9', T('elite_four_flint'), 1, 'fire'),
        B('e4', 'Lucian', 'the Pokémon League', 'cup', 'ch9', T('elite_four_lucian'), 1, 'psychic'),
        B('ca', 'Champion Cynthia', 'the Pokémon League', 'champion', 'ch9', T('champion_cynthia'), 1),
        B('p1', 'Flint & Volkner', 'the Fight Area (Barry fights beside you)', 'boss', 'after', T('elite_four_flint_fight_area') + T('leader_volkner_fight_area')),
        B('p2', 'Commanders Mars & Jupiter', 'Stark Mountain (Buck fights beside you)', 'boss', 'after',
          [{**m, 'note': n} for n, f in (('Mars’s', 'commander_mars_stark_mountain'), ('Jupiter’s', 'commander_jupiter_stark_mountain')) for m in T(f)]),
        B('p3', 'Barry', 'the Survival Area', 'rival', 'after', R('survival_area_1')),
    ]
