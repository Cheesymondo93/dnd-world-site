"""Pokémon Black 2. Encounters: PokeAPI. Battles: domtronn/nuzlocke.data (Normal Mode), Gym and League levels checked against
Pokémon Database. Order: Bulbapedia's Black 2 and White 2 walkthrough."""
import os
from pret import league_txt

ID, VERSION, DEXMAX = 'black-2', 'black-2', 649
CONDS = [('p', 'season-spring'), ('u', 'season-summer'), ('a', 'season-autumn'), ('w', 'season-winter')]
STAGES = ['', '1', '2', '3', '4', '5', 'pwt', '6', 'zin1', '7', '8', 'ghe', 'ca', 'dlc']
GATES = {'cut': '2', 'strength': '2', 'surf': 'pwt', 'waterfall': 'ghe', 'super-rod': 'ca', 'passage': 'pwt'}
METHODS = {
    'walk': ('land', 'Tall grass', ''), 'dark-grass': ('land', 'Dark grass (often two at once)', '', '🌑'),
    'grass-spots': ('rustle', 'Rustling grass', ''), 'cave-spots': ('rustle', 'Dust clouds', '', '💨'), 'bridge-spots': ('rustle', 'Flying shadows', '', '🪶'),
    'surf': ('water', 'Surfing', 'surf'), 'surf-spots': ('water', 'Surfing in rippling water', 'surf', '💧'),
    'super-rod': ('fish', 'Super Rod', 'super-rod'), 'super-rod-spots': ('fish', 'Super Rod in rippling water', 'super-rod'),
    'hidden-grotto': ('grotto', 'Hidden Grotto', ''),
}
NO_RATES = ('hidden-grotto',)
SPECIAL = []
EVO_TEXT = {
    'leafeon': 'Level it up near the mossy rock in Pinwheel Forest.', 'glaceon': 'Level it up near the icy rock in Twist Mountain.',
    'magnezone': 'Level it up inside Chargestone Cave.', 'probopass': 'Level it up inside Chargestone Cave.',
}
CHAPTERS = [
    {'id': 'ch1', 't': 'Aspertia City to Floccesy Ranch', 's': 'A look-out, a best friend and a missing Herdier',
     'starter': {'n': 'Aspertia City (starter)', 'm': ['snivy', 'tepig', 'oshawott'], 'l': 'From Bianca at the look-out'},
     'areas': '''
route-19 | Route 19 | | unova-route-19 | fl:daisy
route-20 | Route 20 | | unova-route-20 | fl:buttercup
floccesy-ranch | Floccesy Ranch | | Outside=floccesy-ranch/outer; By the barns=floccesy-ranch/inner,floccesy-ranch/hidden-grotto | fl:tulip
aspertia-city | Aspertia City | | aspertia-city | fl:waterlily'''},
    {'id': 'ch2', 't': 'Virbank & Castelia', 's': 'Loud music, film stars and the biggest city in Unova', 'areas': '''
virbank-city | Virbank City | 1 | virbank-city | fl:seaholly
virbank-complex | Virbank Complex | 1 | virbank-complex/outer,virbank-complex/inner | fl:thistle
castelia-sewers | Castelia Sewers | 2 | castelia-sewers,castelia-sewers/unknown-area-38 | cave fl:glowcap
castelia-city | Castelia City’s empty lot | 2 | castelia-city | fl:rose'''},
    {'id': 'ch3', 't': 'The desert & Nimbasa', 's': 'Sandstorms, buried castles and a fairground', 'areas': '''
route-4 | Route 4 | 3 | unova-route-4 | fl:cactus
desert-resort | Desert Resort | 3 | desert-resort/entrance,desert-resort | fl:cactus
relic-castle | Relic Castle | 3 | Upper floors=relic-castle/a; Deep below, from Relic Passage@passage=relic-castle/c,relic-castle/d | cave fl:cactus
route-16 | Route 16 | 3 | unova-route-16 | fl:buttercup
lostlorn-forest | Lostlorn Forest | 3 | lostlorn-forest,lostlorn-forest/hidden-grotto | fl:bluebell'''},
    {'id': 'ch4', 't': 'Driftveil & the tournament', 's': 'Freezing docks, a black ship and Clay’s mine', 'areas': '''
route-5 | Route 5 | 4 | unova-route-5,unova-route-5/hidden-grotto | fl:poppy
driftveil-drawbridge | Driftveil Drawbridge | 4 | driftveil-drawbridge | fl:lavender
relic-passage | Relic Passage | pwt | relic-passage/pwt-entrance,relic-passage/castelia-sewers-entrance,relic-passage/relic-castle-entrance | cave fl:moonflower'''},
    {'id': 'ch5', 't': 'Chargestone Cave to Mistralton', 's': 'Floating stones, a tower of memories and a runway', 'areas': '''
route-6 | Route 6 | pwt | unova-route-6,unova-route-6/hidden-grotto-near-pokemon-breeder,unova-route-6/hidden-grotto-mistralton-cave | fl:foxglove
mistralton-cave | Mistralton Cave | pwt | mistralton-cave,guidance-chamber | cave gate:surf fl:moonflower
chargestone-cave | Chargestone Cave | pwt | chargestone-cave/1f,chargestone-cave/b1f,chargestone-cave/b2f | cave fl:glowcap
route-7 | Route 7 | pwt | unova-route-7,unova-route-7/hidden-grotto | fl:heather
celestial-tower | Celestial Tower | pwt | celestial-tower/2f,celestial-tower/3f,celestial-tower/4f,celestial-tower/5f | cave fl:spiderlily'''},
    {'id': 'ch6', 't': 'Reversal Mountain to Opelucid', 's': 'A smoking mountain, the seaside and a dragon’s city', 'areas': '''
strange-house | Strange House | 6 | strange-house/1f,strange-house/b1f | cave fl:spiderlily
reversal-mountain | Reversal Mountain | 6 | Outside=reversal-mountain/unknown-area-48; Inside=REVERSAL | cave fl:firelily
undella-town | Undella Town | 6 | undella-town | fl:hibiscus
undella-bay | Undella Bay | 6 | undella-bay | fl:seapink
route-13 | Route 13 | 6 | unova-route-13,unova-route-13/hidden-grotto-giant-chasm,unova-route-13/hidden-grotto-stairs | fl:seaholly
route-12 | Route 12 | zin1 | unova-route-12 | fl:daisy
village-bridge | Village Bridge | zin1 | village-bridge | fl:waterlily
route-11 | Route 11 | zin1 | unova-route-11 | fl:foxglove
route-9 | Route 9 | zin1 | unova-route-9,unova-route-9/hidden-grotto | fl:thistle'''},
    {'id': 'ch7', 't': 'Humilau & the frozen ship', 's': 'Warm water, cold metal and one terrible plan', 'areas': '''
humilau-city | Humilau City | 7 | humilau-city | fl:hibiscus
route-22 | Route 22 | 7 | unova-route-22,unova-route-22/hidden-grotto | fl:seapink
route-21 | Route 21 | 8 | unova-route-21 | fl:seaholly
seaside-cave | Seaside Cave | 8 | seaside-cave/1f,seaside-cave/b1f | cave fl:glowcap
giant-chasm | Giant Chasm | 8 | Outside=giant-chasm/outside; Caves=giant-chasm; Forest in the crater=giant-chasm/forest,giant-chasm/forest-cave,giant-chasm/hidden-grotto | fl:edelweiss'''},
    {'id': 'ch8', 't': 'Victory Road & the League', 's': 'The last climb, and a champion with a wild heart', 'areas': '''
route-23 | Route 23 | ghe | unova-route-23,unova-route-23/hidden-grotto | fl:iris
victory-road | Victory Road | ghe | Caves=VRCAVE; Grass and ledges=VRGRASS | cave fl:lily'''},
    {'id': 'after', 't': 'The rest of Unova', 's': 'Old roads from two years ago', 'dlc': True, 'areas': '''
route-14 | Route 14 | ca | unova-route-14 | fl:foxglove
abundant-shrine | Abundant Shrine | ca | abundant-shrine,abundant-shrine/hidden-grotto-near-youngster,abundant-shrine/hidden-grotto-shrine | fl:lily
route-15 | Route 15 | ca | unova-route-15 | fl:poppy
marvelous-bridge | Marvelous Bridge | ca | marvelous-bridge | fl:lavender
route-8 | Route 8 | ca | unova-route-8 | fl:waterlily
moor-of-icirrus | Moor of Icirrus | ca | moor-of-icirrus | fl:iris
icirrus-city | Icirrus City | ca | icirrus-city | fl:snowdrop
dragonspiral-tower | Dragonspiral Tower | ca | Outside=dragonspiral-tower/entrance,dragonspiral-tower/outside; Inside=dragonspiral-tower/1f,dragonspiral-tower/2f | cave fl:edelweiss
twist-mountain | Twist Mountain | ca | twist-mountain/b1f-3f | cave fl:snowdrop
clay-tunnel | Clay Tunnel | ca | clay-tunnel | cave fl:moonflower
underground-ruins | Underground Ruins | ca | underground-ruins,rocky-mountain-room,glacier-room,iron-room | cave fl:moonflower
pinwheel-forest | Pinwheel Forest | ca | Outer forest=pinwheel-forest/outside,pinwheel-forest/hidden-grotto-outer-area; Inner forest=pinwheel-forest/inside,pinwheel-forest/hidden-grotto-inner-area | fl:bluebell
route-3 | Route 3 | ca | unova-route-3,unova-route-3/hidden-grotto-dark-grass,unova-route-3/hidden-grotto-pond | fl:tulip
wellspring-cave | Wellspring Cave | ca | wellspring-cave | cave fl:glowcap
striaton-city | Striaton City | ca | striaton-city | fl:rose
dreamyard | Dreamyard | ca | dreamyard,dreamyard/b1f | fl:lavender
route-2 | Route 2 | ca | unova-route-2,unova-route-2/hidden-grotto | fl:buttercup
route-1 | Route 1 | ca | unova-route-1 | fl:daisy
route-17 | Route 17 | ca | unova-route-17 | fl:seaholly
route-18 | Route 18 | ca | unova-route-18,unova-route-18/hidden-grotto | fl:seapink
p2-laboratory | P2 Laboratory | ca | p2-laboratory | fl:thistle
nature-sanctuary | Nature Preserve | ca | nature-sanctuary | fl:lily
old-victory-road | Old Victory Road | ca | unova-victory-road/7f | cave fl:moonflower'''},
]
SUBS = {'REVERSAL': ','.join(f'reversal-mountain/unknown-area-{i}' for i in range(49, 61)),
        'VRCAVE': ','.join(f'unova-victory-road-2/unknown-area-{i}' for i in (71, 74, 75, 77, 78, 80)),
        'VRGRASS': ','.join(f'unova-victory-road-2/unknown-area-{i}' for i in (72, 73, 76, 79))}
for c in CHAPTERS:
    for k, v in SUBS.items(): c['areas'] = c['areas'].replace(k, v)


def battles(data, dex):
    T = league_txt(os.path.join(data, 'leagues/b2w2.txt'))
    B = lambda id, who, at, kind, ch, key, major=0, type='', badge='': {'id': id, 'who': who, 'at': at, 'kind': kind, 'major': major, 'ch': ch, 'type': type, **({'badge': badge} if badge else {}), 'mons': T[key]}
    G = lambda n, who, city, type, badge, ch: B(n, 'Gym Leader ' + who, city + ' Gym', 'gym', ch, n + 'n', 1, type, badge + ' Badge')
    return [
        B('r1', 'Hugh', 'Aspertia City', 'rival', 'ch1', 'r1'),
        B('r2', 'Hugh', 'Floccesy Ranch', 'rival', 'ch1', 'r2'),
        G('1', 'Cheren', 'Aspertia', 'normal', 'Basic', 'ch1'),
        G('2', 'Roxie', 'Virbank', 'poison', 'Toxic', 'ch2'),
        G('3', 'Burgh', 'Castelia', 'bug', 'Insect', 'ch2'),
        B('col1', 'Colress', 'Route 4', 'boss', 'ch3', 'col1', 1),
        G('4', 'Elesa', 'Nimbasa', 'electric', 'Bolt', 'ch3'),
        G('5', 'Clay', 'Driftveil', 'ground', 'Quake', 'ch4'),
        B('rood', 'Rood', 'Driftveil City', 'boss', 'ch4', 'rood'),
        B('t1', 'Hugh', 'the Driftveil Tournament', 'rival', 'ch4', 'r3'),
        B('t2', 'Cheren', 'the Driftveil Tournament', 'boss', 'ch4', 'ch'),
        B('pwt', 'Colress', 'the Driftveil Tournament final', 'boss', 'ch4', 'col2'),
        G('6', 'Skyla', 'Mistralton', 'flying', 'Jet', 'ch5'),
        B('r4', 'Hugh', 'Undella Town', 'rival', 'ch6', 'r4'),
        B('zin1', 'Zinzolin & a Plasma Grunt', 'Lacunosa Town (Hugh fights beside you)', 'boss', 'ch6', 'zinz1', 1),
        G('7', 'Drayden', 'Opelucid', 'dragon', 'Legend', 'ch6'),
        B('zin2', 'Zinzolin', 'Opelucid City', 'boss', 'ch6', 'zinz2'),
        B('shad', 'The Shadow Triad', 'Opelucid City', 'boss', 'ch6', 'shad'),
        G('8', 'Marlon', 'Humilau', 'water', 'Wave', 'ch7'),
        B('zin3', 'Zinzolin', 'the Plasma Frigate', 'boss', 'ch7', 'zinz4', 1),
        B('col3', 'Colress', 'the Plasma Frigate', 'boss', 'ch7', 'col3', 1),
        B('ghe', 'Ghetsis', 'Giant Chasm (straight after Kyurem)', 'boss', 'ch7', 'ghetsis', 1),
        B('r5', 'Hugh', 'Victory Road', 'rival', 'ch8', 'r5', 1),
        B('e1', 'Shauntal', 'the Pokémon League', 'cup', 'ch8', 'e1n', 1, 'ghost'),
        B('e2', 'Grimsley', 'the Pokémon League', 'cup', 'ch8', 'e2n', 1, 'dark'),
        B('e3', 'Caitlin', 'the Pokémon League', 'cup', 'ch8', 'e3n', 1, 'psychic'),
        B('e4', 'Marshal', 'the Pokémon League', 'cup', 'ch8', 'e4n', 1, 'fighting'),
        B('ca', 'Champion Iris', 'the Pokémon League', 'champion', 'ch8', 'cn', 1, 'dragon'),
        B('ald', 'Alder', 'Floccesy Town', 'boss', 'after', 'alder'),
    ]
