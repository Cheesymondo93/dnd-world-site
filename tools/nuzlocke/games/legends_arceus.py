"""Pokémon Legends: Arceus. Encounters: see hisui.py. Trainer teams: dittobase.com, with the missions and their order from
Bulbapedia's walkthrough and Serebii's list of missions; the Nobles from Serebii."""
from hisui import hisui

ID, VERSION, DEXMAX, POKEDEX = 'legends-arceus', 'legends-arceus', 905, 'hisui'
REGION = ('hisui', 'Hisuian', 9)
EXTRA = {'vulpix-alola': 'Alolan Vulpix', 'ninetales-alola': 'Alolan Ninetales'}
CONDS = []
ENC = hisui
STAGES = ['', '1', '2', '3', '4', '5', 'lk', 'ka', 'ca', 'dlc']
GATES = {'swim': '2'}
METHODS = {
    'land': ('land', 'Out and about', ''),
    'night': ('night', 'Only at night', ''),
    'weather': ('weather', 'Only in certain weather', ''),
    'water': ('water', 'In and on the water', ''),
    'tree': ('tree', 'In shaking trees', ''),
    'ore': ('ore', 'In shaking ore deposits', ''),
    'rift': ('rift', 'Inside a space-time distortion', ''),
}
NO_RATES = tuple(METHODS)
WITH_WALK = ('land', 'night', 'weather', 'water', 'tree', 'ore')
SPECIAL = []
DROP = [(f'rift-{land}/', k) for land in ('fieldlands', 'mirelands', 'coastlands', 'highlands', 'icelands') for k in (
    'rowlet', 'dartrix', 'decidueye-hisui', 'cyndaquil', 'quilava', 'typhlosion-hisui', 'oshawott', 'dewott', 'samurott-hisui')]  # only after the credits
CORD, HAPPY = 'Use a Linking Cord. Trading works too.', 'Raise its friendship high.'
EVO_TEXT = {
    **{k: CORD for k in ('alakazam', 'machamp', 'golem', 'gengar')},
    **{k: HAPPY for k in ('pikachu', 'clefairy', 'snorlax', 'crobat', 'togetic', 'blissey', 'lopunny')},
    'espeon': 'Raise its friendship high, by day.', 'umbreon': 'Raise its friendship high, at night.', 'roselia': 'Raise its friendship high, by day.',
    'lucario': 'Raise its friendship high, by day.', 'chimecho': 'Raise its friendship high, at night.', 'sylveon': 'Raise its friendship high while it knows a Fairy-type move.',
    'chansey': 'Use an Oval Stone during the day.', 'steelix': 'Use a Metal Coat.', 'scizor': 'Use a Metal Coat.', 'porygon2': 'Use an Upgrade.', 'porygon-z': 'Use a Dubious Disc.',
    'rhyperior': 'Use a Protector.', 'electivire': 'Use an Electirizer.', 'magmortar': 'Use a Magmarizer.', 'dusknoir': 'Use a Reaper Cloth.',
    'weavile': 'Use a Razor Claw at night, on an ordinary Sneasel from a distortion.', 'gliscor': 'Use a Razor Fang at night.', 'sneasler': 'Use a Razor Claw during the day.',
    'magnezone': 'Use a Thunder Stone.', 'probopass': 'Use a Thunder Stone.', 'leafeon': 'Use a Leaf Stone.', 'glaceon': 'Use an Ice Stone.',
    'goodra-hisui': 'Reach Lv 50, then evolve it in the rain.', 'ursaluna': 'Use a Peat Block under a full moon.', 'kleavor': 'Use a Black Augurite.',
    'wyrdeer': 'Use Psyshield Bash in the agile style 20 times.', 'overqwil': 'Use Barb Barrage in the strong style 20 times.',
    'basculegion': 'Let it lose 294 HP to recoil damage without fainting.',
}

CHAPTERS = [
    {'id': 'ch1', 't': 'The Obsidian Fieldlands', 's': 'Someone from the sky, a village that isn’t sure and a lord with axes for arms',
     'starter': {'n': 'Jubilife Village (partner)', 'm': ['rowlet', 'cyndaquil', 'oshawott'], 'l': 'From Professor Laventon'}, 'areas': '''
aspiration-hill | Aspiration Hill | | aspiration-hill | fl:daisy
horseshoe-plains | Horseshoe Plains | | horseshoe-plains | fl:buttercup
floaro-gardens | Floaro Gardens | | floaro-gardens | fl:poppy
deertrack-path | Deertrack Path | | deertrack-path | fl:heather
deertrack-heights | Deertrack Heights | | deertrack-heights | fl:thistle
windswept-run | Windswept Run | | windswept-run | fl:lavender
grueling-grove | Grueling Grove | | grueling-grove | fl:foxglove
worn-bridge | Worn Bridge | | worn-bridge | fl:iris
natures-pantry | Nature’s Pantry | | natures-pantry | fl:sunflower
oreburrow-tunnel | Oreburrow Tunnel | | oreburrow-tunnel | cave fl:glowcap
obsidian-falls | Obsidian Falls | | obsidian-falls | fl:waterlily
tidewater-dam | Tidewater Dam | | tidewater-dam | fl:tulip
the-heartwood | The Heartwood | | the-heartwood | fl:bluebell
moss-rock | Moss Rock | | moss-rock | fl:lily
sandgem-flats | Sandgem Flats | | sandgem-flats | fl:seapink
lake-verity | Lake Verity | | lake-verity | fl:spiderlily
ramanas-island | Ramanas Island | 2 | ramanas-island | gate:swim fl:hibiscus
rift-fieldlands | Distortions · Obsidian Fieldlands | 1 | rift-fieldlands | fl:moonflower'''},
    {'id': 'ch2', 't': 'The Crimson Mirelands', 's': 'Mud up to the knees, bandits in the reeds and a lady who won’t stop dancing', 'areas': '''
golden-lowlands | Golden Lowlands | 1 | golden-lowlands | fl:sunflower
solaceon-ruins | Solaceon Ruins | 1 | solaceon-ruins | fl:forgetmenot
gapejaw-bog | Gapejaw Bog | 1 | gapejaw-bog | fl:waterlily
scarlet-bog | Scarlet Bog | 1 | scarlet-bog | fl:spiderlily
holm-of-trials | Holm of Trials | 1 | holm-of-trials | fl:iris
sludge-mound | Sludge Mound | 1 | sludge-mound | fl:foxglove
bolderoll-slope | Bolderoll Slope | 1 | bolderoll-slope | fl:heather
diamond-heath | Diamond Heath | 1 | diamond-heath | fl:lavender
cloudpool-ridge | Cloudpool Ridge | 1 | cloudpool-ridge | fl:rose
shrouded-ruins | Shrouded Ruins | 1 | shrouded-ruins | fl:bluebell
cottonsedge-prairie | Cottonsedge Prairie | 1 | cottonsedge-prairie | fl:snowdrop
ursas-ring | Ursa’s Ring | 1 | ursas-ring | fl:thistle
droning-meadow | Droning Meadow | 1 | droning-meadow | fl:buttercup
lake-valor | Lake Valor | 1 | lake-valor | fl:lily
rift-mirelands | Distortions · Crimson Mirelands | 1 | rift-mirelands | fl:moonflower'''},
    {'id': 'ch3', 't': 'The Cobalt Coastlands', 's': 'A song for a ghostly fish and an island that is on fire', 'areas': '''
ginkgo-landing | Ginkgo Landing | 2 | ginkgo-landing | fl:hibiscus
crossing-slope | Crossing Slope | 2 | crossing-slope | fl:heather
aipom-hill | Aipom Hill | 2 | aipom-hill | fl:daisy
windbreak-stand | Windbreak Stand | 2 | windbreak-stand | fl:poppy
veilstone-cape | Veilstone Cape | 2 | veilstone-cape | fl:seapink
castaway-shore | Castaway Shore | 2 | castaway-shore | fl:seaholly
bathers-lagoon | Bathers’ Lagoon | 2 | bathers-lagoon | fl:waterlily
hideaway-bay | Hideaway Bay | 2 | hideaway-bay | fl:iris
tranquility-cove | Tranquility Cove | 2 | tranquility-cove | fl:seapink
deadwood-haunt | Deadwood Haunt | 2 | deadwood-haunt | fl:spiderlily
tombolo-walk | Tombolo Walk | 2 | tombolo-walk | fl:seaholly
sands-reach | Sand’s Reach | 2 | sands-reach | fl:tulip
tidal-passage | Tidal Passage | 2 | tidal-passage | fl:lily
lunkers-lair | Lunker’s Lair | 2 | lunkers-lair | gate:swim fl:glowcap
seagrass-haven | Seagrass Haven | 2 | seagrass-haven | gate:swim fl:seapink
islespy-shore | Islespy Shore | 2 | islespy-shore | fl:lavender
spring-path | Spring Path | 2 | spring-path | fl:buttercup
firespit-island | Firespit Island | 2 | firespit-island | gate:swim fl:firelily
rift-coastlands | Distortions · Cobalt Coastlands | 2 | rift-coastlands | fl:moonflower'''},
    {'id': 'ch4', 't': 'The Coronet Highlands', 's': 'A stranger with no memory, a warden with a bad attitude and a very angry ball', 'areas': '''
heavenward-lookout | Heavenward Lookout | 3 | heavenward-lookout | fl:edelweiss
wayward-wood | Wayward Wood | 3 | wayward-wood | fl:bluebell
wayward-cave | Wayward Cave | 3 | wayward-cave | cave fl:glowcap
sonorous-path | Sonorous Path | 3 | sonorous-path | fl:heather
lonely-spring | Lonely Spring | 3 | lonely-spring | fl:waterlily
ancient-quarry | Ancient Quarry | 3 | ancient-quarry | fl:cactus
celestica-trail | Celestica Trail | 3 | celestica-trail | fl:thistle
fabled-spring | Fabled Spring | 3 | fabled-spring | fl:iris
bolderoll-ravine | Bolderoll Ravine | 3 | bolderoll-ravine | fl:poppy
stonetooth-rows | Stonetooth Rows | 3 | stonetooth-rows | fl:edelweiss
primeval-grotto | Primeval Grotto | 3 | primeval-grotto | cave fl:forgetmenot
clamberclaw-cliffs | Clamberclaw Cliffs | 3 | clamberclaw-cliffs | fl:foxglove
celestica-ruins | Celestica Ruins | 3 | celestica-ruins | fl:lavender
sacred-plaza | Sacred Plaza | 3 | sacred-plaza | fl:lily
cloudcap-pass | Cloudcap Pass | 3 | cloudcap-pass | fl:snowdrop
rift-highlands | Distortions · Coronet Highlands | 3 | rift-highlands | fl:moonflower'''},
    {'id': 'ch5', 't': 'The Alabaster Icelands', 's': 'Snow, more snow, and something the size of a mountain asleep underneath it', 'areas': '''
whiteout-valley | Whiteout Valley | 4 | whiteout-valley | fl:snowdrop
crevasse-passage | Crevasse Passage | 4 | crevasse-passage | fl:edelweiss
bonechill-wastes | Bonechill Wastes | 4 | bonechill-wastes | fl:snowdrop
avaluggs-legacy | Avalugg’s Legacy | 4 | avaluggs-legacy | fl:edelweiss
hearts-crag | Heart’s Crag | 4 | hearts-crag | fl:rose
ice-rock | Ice Rock | 4 | ice-rock | fl:iris
hibernal-cave | Hibernal Cave | 4 | hibernal-cave | cave fl:glowcap
icebound-falls | Icebound Falls | 4 | icebound-falls | fl:snowdrop
ice-column-chamber | Ice Column Chamber | 4 | ice-column-chamber | cave fl:forgetmenot
avalanche-slopes | Avalanche Slopes | 4 | avalanche-slopes | fl:edelweiss
arenas-approach | Arena’s Approach | 4 | arenas-approach | fl:thistle
icepeak-cavern | Icepeak Cavern | 4 | icepeak-cavern | cave fl:glowcap
secret-hollow | Secret Hollow | 4 | secret-hollow | fl:bluebell
glacier-terrace | Glacier Terrace | 4 | glacier-terrace | fl:heather
pearl-settlement | Pearl Settlement | 4 | pearl-settlement | fl:lavender
lake-acuity | Lake Acuity | 4 | lake-acuity | fl:lily
snowpoint-temple | Snowpoint Temple | 4 | snowpoint-temple | cave fl:poppy
rift-icelands | Distortions · Alabaster Icelands | 4 | rift-icelands | fl:moonflower'''},
    {'id': 'ch6', 't': 'The red sky', 's': 'Sent away, three lakes to visit and a very long flight of steps', 'areas': ''},
    {'id': 'after', 't': 'After the credits', 's': 'Twenty plates, one flute and an old friend', 'dlc': True, 'areas': ''},
]

# Everything every trainer in the story sends out: species, level, moves
TEAMS = {
    'v1': 'togepi 5 tackle', 'r1': 'pikachu 9 quick-attack thunder-wave thunder-shock', 'ma': 'munchlax 10', 'li': 'goomy 15 bubble acid-armor acid-spray',
    'i1': 'glaceon 17 quick-attack powder-snow swift', '1': 'kleavor 18 aerial-ace double-hit stealth-rock air-slash',
    'r2': 'mime-jr 19 zen-headbutt iron-defense hypnosis|pikachu 20 quick-attack thunder-wave thunder-shock', 'co': 'toxicroak 23 venoshock rock-smash',
    'v2': 'togepi 22 calm-mind draining-kiss tackle|gible 22 twister bulldoze', '2': 'lilligant-hisui 30 stun-spore poison-powder energy-ball rock-smash',
    'i2': 'glaceon 30 quick-attack baby-doll-eyes ice-beam|eevee 15 quick-attack baby-doll-eyes',
    'mf': 'abomasnow 35 icicle-crash energy-ball ice-shard|toxicroak 34 poison-jab mud-bomb rock-smash|rhydon 34 stealth-rock bulldoze rock-slide|gengar 35 dark-pulse hypnosis hex venoshock',
    '3': 'arcanine-hisui 36 fire-fang rock-slide raging-fury crunch', 'ad': 'leafeon 36 leaf-blade quick-attack calm-mind|eevee 18 quick-attack baby-doll-eyes',
    'm1': 'skuntank 40 poison-jab night-slash flamethrower',
    'in': 'machoke 41 bullet-punch bulk-up double-edge rock-smash|tangela 41 stun-spore energy-ball ancient-power|gliscor 42 quick-attack aerial-ace mud-bomb poison-jab',
    'm2': 'skuntank 44 poison-jab night-slash flamethrower|zubat 22 hypnosis gust|skorupi 22 venoshock bite', '4': 'electrode-hisui 46 thunder-wave energy-ball thunderbolt thunder',
    'r3': 'mr-mime 46 psychic calm-mind iron-defense hypnosis|staravia 46 quick-attack brave-bird roost|pikachu 47 quick-attack iron-tail thunderbolt',
    'ga': 'glalie 48 ice-shard crunch icicle-crash|froslass 24 powder-snow hex',
    'sa': 'rhyperior 50 rock-slide high-horsepower rock-smash|magmortar 30 poison-gas flamethrower|electivire 30 thunder-wave thunder-punch',
    '5': 'avalugg-hisui 56 earth-power mountain-gale blizzard double-edge',
    'l1': 'goodra-hisui 58 iron-tail dragon-pulse shelter hydro-pump', 'l2': 'overqwil 58 ice-ball poison-jab aqua-tail double-edge', 'lk': 'zoroark-hisui 58 snarl shadow-claw bitter-malice nasty-plot',
    'be': 'mismagius 59 shadow-ball power-gem extrasensory hypnosis|sneasler 59 dire-claw close-combat quick-attack|gardevoir 60 calm-mind dazzling-gleam psychic|gallade 60 swords-dance drain-punch psycho-cut',
    'ka': 'braviary-hisui 61 esper-wing air-slash quick-attack|golem 61 stealth-rock rock-slide double-edge|clefable 61 draining-kiss psychic calm-mind baby-doll-eyes|snorlax 62 zen-headbutt high-horsepower giga-impact',
    'ch': 'rhydon 61 stealth-rock bulldoze high-horsepower|gengar 62 dark-pulse hypnosis shadow-ball',
    'ca': 'palkia 65 earth-power aqua-tail hydro-pump spacial-rend|dialga 65 earth-power iron-tail flash-cannon roar-of-time',
    'a2': 'leafeon 64 quick-attack baby-doll-eyes leaf-blade|umbreon 32 quick-attack baby-doll-eyes dark-pulse|vaporeon 32 quick-attack baby-doll-eyes aqua-tail',
    'i3': 'glaceon 64 quick-attack baby-doll-eyes ice-beam|espeon 32 quick-attack baby-doll-eyes psychic|flareon 32 quick-attack baby-doll-eyes flamethrower',
    'k2': 'golem 65 iron-head stone-edge thunder-punch bulldoze|clefable 65 draining-kiss psychic calm-mind water-pulse|braviary-hisui 65 esper-wing air-slash quick-attack|heracross 65 close-combat swords-dance pin-missile aerial-ace|snorlax 66 zen-headbutt high-horsepower giga-impact fire-punch',
    'vo': 'spiritomb 68 hypnosis dark-pulse extrasensory shadow-ball|roserade 68 poison-jab petal-dance spikes|togekiss 68 calm-mind moonblast extrasensory air-slash|arcanine-hisui 68 raging-fury crunch rock-slide|lucario 68 close-combat crunch bulk-up bullet-punch|garchomp 68 dragon-claw earth-power slash iron-head|giratina 70 aura-sphere dragon-claw earth-power shadow-force|giratina 70 aura-sphere dragon-claw earth-power shadow-force',
}
NOTES = {('ca', 0): 'if you sided with Adaman', ('ca', 1): 'if you sided with Irida', ('vo', 6): 'straight after, no healing', ('vo', 7): 'gets back up in its Origin Forme'}


def battles(data, dex):
    def team(id):
        out = []
        for n, r in enumerate(TEAMS[id].split('|')):
            k, l, *m = r.split()
            out.append({'k': k, 'l': int(l), **({'m': m} if m else {}), **({'note': NOTES[(id, n)]} if (id, n) in NOTES else {})})
        return out
    B = lambda id, who, at, kind, ch, major=0, type='', badge='': {'id': id, 'who': who, 'at': at, 'kind': kind, 'major': major, 'ch': ch, 'type': type, **({'badge': badge} if badge else {}), 'mons': team(id)}
    N = lambda n, who, at, type, ch: B(n, who, at, 'boss', ch, 1, type, who.split(',')[0] + ' calmed')
    R = lambda id, who, at, ch: B(id, who, at, 'rival', ch)
    W = lambda id, who, at, ch, type='': B(id, who, at, 'boss', ch, 0, type)
    return [
        R('v1', 'Volo', 'the front gate of Jubilife Village', 'ch1'),
        R('r1', 'Rei or Akari', 'the training grounds, Jubilife Village', 'ch1'),
        W('ma', 'Warden Mai', 'the Obsidian Fieldlands', 'ch1', 'normal'),
        W('li', 'Warden Lian', 'the Obsidian Fieldlands', 'ch1', 'dragon'),
        W('i1', 'Irida', 'the Obsidian Fieldlands', 'ch1', 'ice'),
        N('1', 'Kleavor, Lord of the Woods', 'Grandtree Arena', 'bug', 'ch1'),
        R('r2', 'Rei or Akari', 'the front gate of Jubilife Village', 'ch2'),
        W('co', 'Coin of the Miss Fortunes', 'Golden Lowlands', 'ch2', 'poison'),
        R('v2', 'Volo', 'Solaceon Ruins', 'ch2'),
        N('2', 'Lilligant, Lady of the Ridge', 'Brava Arena', 'grass', 'ch2'),
        W('i2', 'Irida (both at once)', 'Beachside Camp', 'ch3', 'ice'),
        W('mf', 'The Miss Fortune sisters', 'Firespit Island', 'ch3'),
        N('3', 'Arcanine, Lord of the Isles', 'Molten Arena', 'fire', 'ch3'),
        W('ad', 'Adaman (both at once)', 'outside Galaxy Hall, Jubilife Village', 'ch4', 'grass'),
        W('m1', 'Warden Melli', 'the way out of Wayward Cave', 'ch4', 'poison'),
        W('in', 'Warden Ingo', 'Clamberclaw Cliffs', 'ch4'),
        W('m2', 'Warden Melli (all three at once)', 'Moonview Arena', 'ch4', 'poison'),
        N('4', 'Electrode, Lord of the Hollow', 'Moonview Arena', 'electric', 'ch4'),
        R('r3', 'Rei or Akari', 'the front gate of Jubilife Village', 'ch5'),
        W('ga', 'Warden Gaeric (both at once)', 'near Avalugg’s Legacy', 'ch5', 'ice'),
        W('sa', 'Warden Sabi (all three at once)', 'Snowpoint Temple', 'ch5'),
        N('5', 'Avalugg, Lord of the Tundra', 'Icepeak Arena', 'ice', 'ch5'),
        B('l1', 'The trial of Lake Verity', 'Lake Verity, an alpha', 'boss', 'ch6', 1, 'dragon'),
        B('l2', 'The trial of Lake Valor', 'Lake Valor, an alpha', 'boss', 'ch6', 1, 'poison'),
        B('lk', 'The trial of Lake Acuity', 'Lake Acuity, an alpha', 'boss', 'ch6', 1, 'ghost'),
        W('be', 'Beni', 'the Stone Portal, Mount Coronet', 'ch6'),
        B('ka', 'Commander Kamado', 'the Temple of Sinnoh', 'boss', 'ch6', 1),
        W('ch', 'Charm of the Miss Fortunes', 'Primeval Grotto', 'ch6'),
        B('ca', 'The other Pokémon of Sinnoh, in its Origin Forme', 'the Temple of Sinnoh', 'champion', 'ch6', 1, 'dragon'),
        B('a2', 'Adaman (all three at once)', 'west of Lake Valor', 'boss', 'after', 0, 'grass'),
        B('i3', 'Irida (all three at once)', 'Pearl Settlement', 'boss', 'after', 0, 'ice'),
        B('k2', 'Commander Kamado', 'Prelude Beach', 'boss', 'after', 1),
        B('vo', 'Volo, Pokémon Wielder', 'the Temple of Sinnoh', 'boss', 'after', 1),
    ]
