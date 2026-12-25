"""Pokémon Black. Encounters: PokeAPI. Battles: domtronn/nuzlocke.data, with places and levels checked against Serebii and
Bulbapedia. Order: Bulbapedia's Black and White walkthrough."""
import os
from pret import league_txt
from black_2 import CONDS, EVO_TEXT, METHODS, NO_RATES, SPECIAL  # noqa: F401  same methods, seasons and mossy and icy rocks

ID, VERSION, DEXMAX = 'black', 'black', 649
STAGES = ['', '1', '2', '3', '4', '5', '6', '7', '8', 'ca', 'dlc']
GATES = {'forest': '2', 'surf': '6', 'relic': '7', 'dreamyard': 'ca', 'super-rod': 'ca'}
CHAPTERS = [
    {'id': 'ch1', 't': 'Nuvema Town to Striaton City', 's': 'Three friends, one present and a speech in the square',
     'starter': {'n': 'Nuvema Town (starter)', 'm': ['snivy', 'tepig', 'oshawott'], 'l': 'From the present box in your bedroom'},
     'areas': '''
route-1 | Route 1 | | unova-route-1 | fl:daisy
route-2 | Route 2 | | unova-route-2 | fl:buttercup
dreamyard | Dreamyard | | Ruins=dreamyard; Basement@dreamyard=dreamyard/b1f | fl:lavender'''},
    {'id': 'ch2', 't': 'Nacrene & Pinwheel Forest', 's': 'A stolen Pokémon, a museum and a missing skull', 'areas': '''
route-3 | Route 3 | 1 | unova-route-3 | fl:tulip
wellspring-cave | Wellspring Cave | 1 | wellspring-cave | cave fl:glowcap
pinwheel-forest | Pinwheel Forest | 1 | Outer forest=pinwheel-forest/outside; Inner forest@forest=pinwheel-forest/inside | fl:bluebell'''},
    {'id': 'ch3', 't': 'The desert & Nimbasa', 's': 'Skyscrapers, sandstorms and a Ferris wheel', 'areas': '''
route-4 | Route 4 | 3 | unova-route-4 | fl:cactus
desert-resort | Desert Resort | 3 | desert-resort/entrance,desert-resort | fl:cactus
relic-castle | Relic Castle | 3 | Upper floors=relic-castle/a,relic-castle/b; Deep below@relic=relic-castle/c,relic-castle/d | cave fl:cactus
route-16 | Route 16 | 3 | unova-route-16 | fl:buttercup
lostlorn-forest | Lostlorn Forest | 3 | lostlorn-forest | fl:bluebell'''},
    {'id': 'ch4', 't': 'Driftveil & Chargestone Cave', 's': 'A frozen warehouse and floating stones', 'areas': '''
route-5 | Route 5 | 4 | unova-route-5 | fl:poppy
driftveil-drawbridge | Driftveil Drawbridge | 4 | driftveil-drawbridge | fl:lavender
cold-storage | Cold Storage | 4 | cold-storage | fl:snowdrop
route-6 | Route 6 | 5 | unova-route-6 | fl:foxglove
chargestone-cave | Chargestone Cave | 5 | chargestone-cave/1f,chargestone-cave/b1f,chargestone-cave/b2f | cave fl:glowcap'''},
    {'id': 'ch5', 't': 'Mistralton & Twist Mountain', 's': 'A bell for the lost, and tunnels in the snow', 'areas': '''
route-7 | Route 7 | 5 | unova-route-7 | fl:heather
celestial-tower | Celestial Tower | 5 | celestial-tower/2f,celestial-tower/3f,celestial-tower/4f,celestial-tower/5f | cave fl:spiderlily
twist-mountain | Twist Mountain | 6 | twist-mountain/b1f-3f | cave fl:snowdrop
icirrus-city | Icirrus City | 6 | icirrus-city | fl:snowdrop
mistralton-cave | Mistralton Cave | 6 | mistralton-cave,guidance-chamber | cave gate:surf fl:moonflower
driftveil-city | Driftveil City | 6 | driftveil-city | fl:seaholly
striaton-city | Striaton City | 6 | striaton-city | fl:rose
route-17 | Route 17 | 6 | unova-route-17 | fl:seaholly
route-18 | Route 18 | 6 | unova-route-18 | fl:seapink gate:surf
p2-laboratory | P2 Laboratory | 6 | p2-laboratory | fl:thistle gate:surf'''},
    {'id': 'ch6', 't': 'Dragonspiral Tower to Opelucid', 's': 'A dragon wakes, and a friend becomes a king', 'areas': '''
dragonspiral-tower | Dragonspiral Tower | 7 | Outside=dragonspiral-tower/entrance,dragonspiral-tower/outside; Inside=dragonspiral-tower/1f,dragonspiral-tower/2f | cave fl:edelweiss
route-8 | Route 8 | 7 | unova-route-8 | fl:waterlily
moor-of-icirrus | Moor of Icirrus | 7 | moor-of-icirrus | fl:iris
route-9 | Route 9 | 7 | unova-route-9 | fl:thistle'''},
    {'id': 'ch7', 't': 'Victory Road & N’s Castle', 's': 'Eight Badges, four masters and one great dragon', 'areas': '''
route-10 | Route 10 | 8 | unova-route-10,unova-route-10/victory-road-gate | fl:iris
victory-road | Victory Road | 8 | Outside=unova-victory-road/outside; Caves=VRCAVE; Ledges and grass=VRGRASS | cave fl:lily'''},
    {'id': 'after', 't': 'The east of Unova', 's': 'Seaside villas, a crater and the bridge home', 'dlc': True, 'areas': '''
route-11 | Route 11 | ca | unova-route-11 | fl:foxglove
village-bridge | Village Bridge | ca | village-bridge | fl:waterlily
route-12 | Route 12 | ca | unova-route-12 | fl:daisy
route-13 | Route 13 | ca | unova-route-13 | fl:seaholly
giant-chasm | Giant Chasm | ca | Outside=giant-chasm/outside; Caves=giant-chasm; Forest in the crater=giant-chasm/forest,giant-chasm/forest-cave | fl:edelweiss
undella-town | Undella Town | ca | undella-town | fl:hibiscus
undella-bay | Undella Bay | ca | undella-bay | fl:seapink
route-14 | Route 14 | ca | unova-route-14 | fl:foxglove
abundant-shrine | Abundant Shrine | ca | abundant-shrine | fl:lily
route-15 | Route 15 | ca | unova-route-15 | fl:poppy
marvelous-bridge | Marvelous Bridge | ca | marvelous-bridge | fl:lavender
challengers-cave | Challenger’s Cave | ca | challengers-cave/1f,challengers-cave/b1f,challengers-cave/b2f | cave fl:moonflower'''},
]
SUBS = {'VRCAVE': 'unova-victory-road/1f-unknown-room,unova-victory-road/unknown-area-53',
        'VRGRASS': ','.join(['unova-victory-road/4f-middle-room', 'trial-chamber'] + [f'unova-victory-road/unknown-area-{i}' for i in (54, 55, 57, 59, 60, 61, 62, 63, 64, 65, 66)])}
for c in CHAPTERS:
    for k, v in SUBS.items(): c['areas'] = c['areas'].replace(k, v)


def battles(data, dex, white=False):
    T = league_txt(os.path.join(data, 'leagues/bw.txt'))
    for m in T['c2']: m['l'] = 8  # Bulbapedia and Serebii both have his partner at Lv 8 here
    for m in T['b4']:  # Serebii and Bulbapedia both have Musharna here
        if m['k'] == 'munna': m['k'] = 'musharna'
    B = lambda id, who, at, kind, ch, key, major=0, type='', badge='': {'id': id, 'who': who, 'at': at, 'kind': kind, 'major': major, 'ch': ch, 'type': type, **({'badge': badge} if badge else {}), 'mons': T[key]}
    G = lambda n, who, city, type, badge, ch, key='': B(n, who, city + ' Gym', 'gym', ch, key or n, 1, type, badge + ' Badge')
    top = 'the Pokémon League'
    return [
        B('b1', 'Bianca', 'your bedroom, Nuvema Town', 'rival', 'ch1', 'b1'),
        B('c1', 'Cheren', 'your bedroom, Nuvema Town', 'rival', 'ch1', 'c1'),
        B('n1', 'N', 'Accumula Town', 'rival', 'ch1', 'n1'),
        B('b2', 'Bianca', 'Route 2', 'rival', 'ch1', 'b2'),
        B('c2', 'Cheren', 'the Trainers’ School, Striaton City', 'rival', 'ch1', 'c2'),
        G('1', 'Gym Leader Cilan, Chili or Cress', 'Striaton', '', 'Trio', 'ch1'),
        B('c3', 'Cheren', 'Route 3', 'rival', 'ch2', 'c3'),
        B('n2', 'N', 'outside Nacrene Gym', 'rival', 'ch2', 'n2'),
        G('2', 'Gym Leader Lenora', 'Nacrene', 'normal', 'Basic', 'ch2'),
        G('3', 'Gym Leader Burgh', 'Castelia', 'bug', 'Insect', 'ch2'),
        B('b3', 'Bianca', 'the gate leaving Castelia City', 'rival', 'ch3', 'b3'),
        B('c4', 'Cheren', 'Route 4', 'rival', 'ch3', 'c4'),
        B('n3', 'N', 'the Nimbasa City fairground', 'rival', 'ch3', 'n3', 1),
        G('4', 'Gym Leader Elesa', 'Nimbasa', 'electric', 'Bolt', 'ch3'),
        B('c5', 'Cheren', 'Route 5', 'rival', 'ch4', 'c5'),
        G('5', 'Gym Leader Clay', 'Driftveil', 'ground', 'Quake', 'ch4'),
        B('b4', 'Bianca', 'Driftveil City', 'rival', 'ch4', 'b4'),
        B('n4', 'N', 'Chargestone Cave', 'rival', 'ch4', 'n4', 1),
        G('6', 'Gym Leader Skyla', 'Mistralton', 'flying', 'Jet', 'ch5'),
        B('c6', 'Cheren', 'Route 7, outside Twist Mountain', 'rival', 'ch5', 'c55'),
        G('7', 'Gym Leader Brycen', 'Icirrus', 'ice', 'Freeze', 'ch5'),
        B('b5', 'Bianca', 'Route 8, by the Tubeline Bridge', 'rival', 'ch6', 'b5'),
        G('8', 'Gym Leader Iris' if white else 'Gym Leader Drayden', 'Opelucid', 'dragon', 'Legend', 'ch6', '8b' if white else '8a'),
        B('c7', 'Cheren', 'Route 10', 'rival', 'ch7', 'c6', 1),
        B('e1', 'Shauntal', top, 'cup', 'ch7', 'e1', 1, 'ghost'),
        B('e2', 'Grimsley', top, 'cup', 'ch7', 'e2', 1, 'dark'),
        B('e3', 'Caitlin', top, 'cup', 'ch7', 'e3', 1, 'psychic'),
        B('e4', 'Marshal', top, 'cup', 'ch7', 'e4', 1, 'fighting'),
        B('n5', 'N', 'N’s Castle', 'boss', 'ch7', 'n5b' if white else 'n5a', 1),
        B('ca', 'Ghetsis', 'N’s Castle', 'champion', 'ch7', 'gh', 1),
        B('c8', 'Cheren', 'the top of Victory Road', 'rival', 'after', 'c7'),
        B('re1', 'Shauntal', top + ', round two', 'boss', 'after', 'e5', 0, 'ghost'),
        B('re2', 'Grimsley', top + ', round two', 'boss', 'after', 'e6', 0, 'dark'),
        B('re3', 'Caitlin', top + ', round two', 'boss', 'after', 'e7', 0, 'psychic'),
        B('re4', 'Marshal', top + ', round two', 'boss', 'after', 'e8', 0, 'fighting'),
        B('ald', 'Champion Alder', top + ', round two', 'boss', 'after', 'c', 1),
        B('cyn', 'Cynthia', 'Caitlin’s villa, Undella Town', 'boss', 'after', 'cc', 1),
    ]
