"""Pokémon X. Encounters: PokeAPI. Battles: domtronn/nuzlocke.data. Order: Bulbapedia's X and Y walkthrough."""
import csv, os
from pret import league_txt

ID, VERSION, DEXMAX = 'x', 'x', 721
CONDS = []
STAGES = ['', '1', 'sy1', 'tnt', '2', '3', 'mega', '4', '5', '6', 'cnb', '7', 'l3', 'sy2', 'trv', '8', 'ca', 'dlc']
GATES = {'cut': '1', 'old-rod': 'tnt', 'smash': 'tnt', 'strength': '2', 'surf': 'mega', 'good-rod': 'mega', 'super-rod': 'cnb', 'waterfall': '8'}
METHODS = {
    'walk': ('land', 'Tall grass', ''),
    'yellow-flowers': ('land', 'Yellow flowers', '', '🌼'), 'red-flowers': ('land', 'Red flowers', '', '🌺'), 'purple-flowers': ('land', 'Purple flowers', '', '💜'),
    'rough-terrain': ('land', 'Rough ground', '', '🟤'),
    'rustling-bush-ambush': ('rustle', 'Rustling bushes', ''), 'ceiling-ambush': ('rustle', 'Dropping from the ceiling', '', '🕸️'),
    'ground-ambush': ('rustle', 'Chasing you under the ground', '', '💨'), 'sky-ambush': ('rustle', 'Swooping from the sky', '', '🪶'), 'trash-can-ambush': ('rustle', 'Shaking bins', '', '🗑️'),
    'horde': ('horde', 'Hordes of five', ''), 'rock-smash': ('smash', 'Smashing rocks', 'smash'), 'surf': ('water', 'Surfing', 'surf'),
    'old-rod': ('fish', 'Old Rod', 'old-rod'), 'good-rod': ('fish', 'Good Rod', 'good-rod'), 'super-rod': ('fish', 'Super Rod', 'super-rod'),
}
NO_RATES = ('trash-can-ambush',)
MIX = {'trash-can-ambush': {'trash-can-type-daily': 1, 'trash-can-type-tuesday': 1, 'trash-can-type-thursday': 1}}
SPECIAL = []


def _safari():
    """Everything any friend's Safari can hold, in Pokédex order."""
    d = os.path.join(os.environ.get('POKEAPI', '/home/user/pokeapi/pokeapi'), 'data/v2/csv')
    rows = lambda f: csv.DictReader(open(os.path.join(d, f + '.csv'), encoding='utf-8'))
    loc = next(r['id'] for r in rows('locations') if r['identifier'] == 'friend-safari')
    areas = {r['id'] for r in rows('location_areas') if r['location_id'] == loc}
    sp = {r['id']: r['species_id'] for r in rows('pokemon')}
    key = {r['id']: r['identifier'] for r in rows('pokemon_species')}
    return [key[i] for i in sorted({sp[r['pokemon_id']] for r in rows('encounters') if r['location_area_id'] in areas}, key=int)]


ADD = {'friend-safari': [{'m': 'land', 'l': 'Depends on the friends registered on your 3DS', 'lv': '30', 'gate': '', 'k': _safari()}]}
EVO_TEXT = {
    'leafeon': 'Level it up near the mossy rock on Route 20.', 'glaceon': 'Level it up near the icy rock in Frost Cavern.',
    'magnezone': 'Level it up on Route 13.', 'probopass': 'Level it up on Route 13.',
    'pangoro': 'Reach Lv 32 with a Dark-type Pokémon in your party.', 'malamar': 'Reach Lv 30 while you hold the 3DS upside down.',
    'sylveon': 'Level it up while it knows a Fairy move and has at least two hearts in Pokémon-Amie.', 'goodra': 'Reach Lv 50 while it’s raining outside of battle.',
    'milotic': 'Trade it while it holds a Prism Scale (Couriway Town or Pokémon Village).',
    'mantine': 'Level it up with a Remoraid in your party.',
}
CHAPTERS = [
    {'id': 'ch1', 't': 'Vaniville Town to Santalune City', 's': 'Five new friends, a letter to Mum and the Bug Badge',
     'starter': {'n': 'Aquacorde Town (starter)', 'm': ['chespin', 'fennekin', 'froakie'], 'l': 'From Tierno, at the café in Aquacorde Town'},
     'areas': '''
route-2 | Route 2 | | kalos-route-2 | fl:daisy
santalune-forest | Santalune Forest | | santalune-forest | fl:bluebell
route-3 | Route 3 | | kalos-route-3 | fl:buttercup
route-22 | Route 22 | | kalos-route-22 | fl:sunflower'''},
    {'id': 'ch2', 't': 'Lumiose City & Camphrier Town', 's': 'A tower of light, a professor and a palace garden', 'areas': '''
route-4 | Route 4 | 1 | kalos-route-4 | fl:poppy
route-5 | Route 5 | sy1 | kalos-route-5 | fl:lavender
route-7 | Route 7 | sy1 | kalos-route-7 | fl:tulip
route-6 | Route 6 | sy1 | kalos-route-6 | fl:foxglove
parfum-palace | Parfum Palace | sy1 | parfum-palace | fl:rose
connecting-cave | Connecting Cave | tnt | connecting-cave | cave fl:moonflower'''},
    {'id': 'ch3', 't': 'The coast to Cyllage City', 's': 'Fossils, sea air and a wall to climb', 'areas': '''
route-8 | Route 8 | tnt | kalos-route-8 | fl:seaholly
ambrette-town | Ambrette Town | tnt | ambrette-town | fl:hibiscus
route-9 | Route 9 | tnt | kalos-route-9 | fl:cactus
glittering-cave | Glittering Cave | tnt | glittering-cave/unknown-area-303,glittering-cave/unknown-area-304 | cave fl:glowcap
cyllage-city | Cyllage City | tnt | cyllage-city | fl:seapink'''},
    {'id': 'ch4', 't': 'Standing stones to Shalour City', 's': 'Old secrets, a cave of mirrors and Mega Evolution', 'areas': '''
route-10 | Route 10 | 2 | kalos-route-10 | fl:heather
route-11 | Route 11 | 2 | kalos-route-11 | fl:thistle
reflection-cave | Reflection Cave | 2 | reflection-cave/unknown-area-305,reflection-cave/unknown-area-306,reflection-cave/unknown-area-307,reflection-cave/unknown-area-308 | cave fl:iris
shalour-city | Shalour City | 2 | shalour-city | fl:seaholly'''},
    {'id': 'ch5', 't': 'Coumarine City & the desert', 's': 'A borrowed Lapras, a monorail and a power cut', 'areas': '''
route-12 | Route 12 | mega | kalos-route-12 | fl:buttercup
azure-bay | Azure Bay | mega | azure-bay | fl:seapink
route-13 | Route 13 | 4 | kalos-route-13 | fl:cactus'''},
    {'id': 'ch6', 't': 'Laverre City & the Lost Hotel', 's': 'A swamp, a fairy tailor and Team Flare in the factory', 'areas': '''
route-14 | Route 14 | 5 | kalos-route-14 | fl:spiderlily
laverre-city | Laverre City | 5 | laverre-city | fl:waterlily
route-15 | Route 15 | cnb | kalos-route-15 | fl:poppy
lost-hotel | Lost Hotel | cnb | lost-hotel | cave fl:glowcap
route-16 | Route 16 | cnb | kalos-route-16 | fl:sunflower'''},
    {'id': 'ch7', 't': 'Frost Cavern to Anistar City', 's': 'Snow, a Mamoswine to ride and a sundial', 'areas': '''
frost-cavern | Frost Cavern | cnb | Outside=frost-cavern/unknown-area-313; Inside=frost-cavern/unknown-area-314,frost-cavern/unknown-area-315,frost-cavern/unknown-area-316,frost-cavern/unknown-area-317 | cave fl:snowdrop
route-17 | Route 17 | cnb | kalos-route-17 | fl:snowdrop'''},
    {'id': 'ch8', 't': 'After Team Flare to Snowbelle City', 's': 'A sleeping legend, old friends and one last Badge', 'areas': '''
route-18 | Route 18 | l3 | kalos-route-18 | fl:heather
terminus-cave | Terminus Cave | l3 | terminus-cave/1f,terminus-cave/b1f-left,terminus-cave/b1f-right,terminus-cave/b2f,terminus-cave/zygardes-chamber | cave fl:moonflower
couriway-town | Couriway Town | l3 | couriway-town | fl:waterlily
route-19 | Route 19 | sy2 | kalos-route-19 | fl:lavender
route-20 | Route 20 | trv | kalos-route-20 | fl:foxglove
pokemon-village | Pokémon Village | trv | pokemon-village | fl:forgetmenot'''},
    {'id': 'ch9', 't': 'Victory Road & the League', 's': 'One long climb and five battles in a row', 'areas': '''
route-21 | Route 21 | 8 | kalos-route-21 | fl:lily
victory-road | Victory Road | 8 | Inside=kalos-victory-road/unknown-area-322,kalos-victory-road/unknown-area-324,kalos-victory-road/unknown-area-326,kalos-victory-road/unknown-area-328; Outside=kalos-victory-road/outside | cave fl:edelweiss'''},
    {'id': 'after', 't': 'The Friend Safari', 's': 'After the credits', 'dlc': True, 'areas': '''
friend-safari | Friend Safari | ca | friend-safari/grass | fl:tulip no:walk'''},
]


def battles(data, dex):
    T = league_txt(os.path.join(data, 'leagues/xy.txt'))
    for t in T.values():
        for m in t: m['k'] = {'meowstic-female': 'meowstic', 'gourgeist-large': 'gourgeist', 'aegislash-shield': 'aegislash'}.get(m['k'], m['k'])
    pair = lambda *who: [{**m, 'note': n} for n, k in who for m in T[k]]
    B = lambda id, who, at, kind, ch, mons, major=0, type='', badge='': {'id': id, 'who': who, 'at': at, 'kind': kind, 'major': major, 'ch': ch, 'type': type, **({'badge': badge} if badge else {}), 'mons': T[mons] if isinstance(mons, str) else mons}
    G = lambda n, who, city, type, badge, ch: B(n, 'Gym Leader ' + who, city + ' Gym', 'gym', ch, n, 1, type, badge + ' Badge')
    return [
        B('sh1', 'Shauna', 'Aquacorde Town', 'rival', 'ch1', 'sh1'),
        G('1', 'Viola', 'Santalune', 'bug', 'Bug', 'ch1'),
        B('sy1', 'Professor Sycamore', 'the Sycamore Pokémon Lab, Lumiose City', 'boss', 'ch2', 'sy1'),
        B('ti1', 'Tierno', 'Route 5', 'rival', 'ch2', 'ti1'),
        B('tnt', 'Tierno & Trevor', 'Route 7 (your neighbour fights beside you)', 'rival', 'ch2', 'tnt'),
        G('2', 'Grant', 'Cyllage', 'rock', 'Cliff', 'ch3'),
        B('ko1', 'Korrina', 'Geosenge Town', 'boss', 'ch4', '3a'),
        B('se1', 'Serena or Calem', 'the Tower of Mastery, Shalour City', 'rival', 'ch4', 'se1'),
        G('3', 'Korrina', 'Shalour', 'fighting', 'Rumble', 'ch4'),
        B('mega', 'Korrina', 'the top of the Tower of Mastery (your Lucario against hers)', 'boss', 'ch4', '3b'),
        B('se2', 'Serena or Calem', 'Coumarine City', 'rival', 'ch5', 'se2'),
        G('4', 'Ramos', 'Coumarine', 'grass', 'Plant', 'ch5'),
        B('al1', 'Aliana', 'the Kalos Power Plant', 'boss', 'ch5', 'al1'),
        G('5', 'Clemont', 'Lumiose', 'electric', 'Voltage', 'ch5'),
        B('se3', 'Serena or Calem', 'Route 14', 'rival', 'ch6', 'se3'),
        G('6', 'Valerie', 'Laverre', 'fairy', 'Fairy', 'ch6'),
        B('cnb', 'Celosia & Bryony', 'the Poké Ball Factory (your neighbour fights beside you)', 'boss', 'ch6', 'cnb', 1),
        B('m1', 'Mable', 'Frost Cavern', 'boss', 'ch7', 'm1'),
        B('se4', 'Serena or Calem', 'Anistar City', 'rival', 'ch7', 'se4'),
        G('7', 'Olympia', 'Anistar', 'psychic', 'Psychic', 'ch7'),
        B('l1', 'Lysandre', 'Lysandre Labs, Lumiose City', 'boss', 'ch8', 'l1', 1),
        B('sci', 'Aliana, Celosia, Bryony & Mable', 'Lysandre Labs, one after another', 'boss', 'ch8', pair(('Aliana’s', 'al2'), ('Celosia’s', 'c'), ('Bryony’s', 'b'), ('Mable’s', 'm2'))),
        B('xer', 'Xerosic', 'Lysandre Labs', 'boss', 'ch8', 'x'),
        B('l2', 'Lysandre', 'the Team Flare Secret HQ, Geosenge Town', 'boss', 'ch8', 'l2', 1),
        B('l3', 'Lysandre', 'the Team Flare Secret HQ (straight after the legend)', 'boss', 'ch8', 'l3', 1),
        B('sy2', 'Professor Sycamore', 'Couriway Town', 'boss', 'ch8', 'sy2'),
        B('sh2', 'Shauna', 'Route 19', 'rival', 'ch8', 'sh2'),
        B('ti2', 'Tierno', 'Route 19', 'rival', 'ch8', 'ti2'),
        B('trv', 'Trevor', 'Route 19', 'rival', 'ch8', 'trv'),
        G('8', 'Wulfric', 'Snowbelle', 'ice', 'Iceberg', 'ch8'),
        B('se5', 'Serena or Calem', 'Victory Road', 'rival', 'ch9', 'se5', 1),
        B('e1', 'Malva', 'the Pokémon League', 'cup', 'ch9', 'e1', 1, 'fire'),
        B('e2', 'Siebold', 'the Pokémon League', 'cup', 'ch9', 'e2', 1, 'water'),
        B('e3', 'Wikstrom', 'the Pokémon League', 'cup', 'ch9', 'e3', 1, 'steel'),
        B('e4', 'Drasna', 'the Pokémon League', 'cup', 'ch9', 'e4', 1, 'dragon'),
        B('ca', 'Champion Diantha', 'the Pokémon League', 'champion', 'ch9', 'c1', 1),
        B('az', 'AZ', 'the parade in Lumiose City', 'boss', 'after', 'c2'),
    ]
