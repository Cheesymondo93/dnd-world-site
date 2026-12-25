"""Pokémon: Let's Go, Pikachu! Encounters: PokeAPI, with rates from altissimo1.github.io. Battles: typed in from Serebii's gym and
Team Rocket pages and Bulbapedia's walkthrough, levels checked against altissimo1.github.io. Order: Bulbapedia's walkthrough."""
from altissimo import lgpe

ID, VERSION, DEXMAX = 'lets-go-pikachu', 'lets-go-pikachu', 151
EXTRA = {'pikachu-starter': 'Partner Pikachu', 'eevee-starter': 'Partner Eevee', **{f'{k}-alola': 'Alolan ' + n for k, n in (
    ('rattata', 'Rattata'), ('raticate', 'Raticate'), ('raichu', 'Raichu'), ('sandshrew', 'Sandshrew'), ('sandslash', 'Sandslash'), ('vulpix', 'Vulpix'), ('ninetales', 'Ninetales'),
    ('diglett', 'Diglett'), ('dugtrio', 'Dugtrio'), ('meowth', 'Meowth'), ('persian', 'Persian'), ('geodude', 'Geodude'), ('graveler', 'Graveler'), ('golem', 'Golem'),
    ('grimer', 'Grimer'), ('muk', 'Muk'), ('exeggutor', 'Exeggutor'), ('marowak', 'Marowak'))}}
CONDS = []
ENC = lambda dex, conds: lgpe(dex, conds, 'Pikachu')
STAGES = ['', '1', '2', 'r4', '3', '4', 'gio1', 'jj3', 'gio2', '5', '6', '7', '8', 'ca', 'dlc']
GATES = {'chop': 'r4', 'skim': 'jj3', 'ride': 'ca'}
METHODS = {
    'overworld': ('land', 'Walking about in the grass', ''), 'overworld-special': ('rare', 'Rare guests: now and then, or in a long catch combo', '', '✨'),
    'overworld-water': ('water', 'On the water, with Sea Skim', 'skim'), 'overworld-water-special': ('rare', 'Rare guests on the water', 'skim', '✨'),
    'sky': ('land', 'Flying high over the routes', 'ride', '🕊️'),
}
NO_RATES = ('overworld-special', 'overworld-water-special', 'sky')
SPECIAL = []


def RELABEL(meth, g, here, was):
    return was


EVO_TEXT = {}
CHAPTERS = [
    {'id': 'ch1', 't': 'Pallet Town to Pewter City', 's': 'A partner on your shoulder and a deep green forest',
     'starter': {'n': 'Pallet Town (your partner)', 'm': ['pikachu-starter'], 'l': 'It jumps out of the grass and picks you'},
     'areas': '''
route-1 | Route 1 | | kanto-route-1 | fl:daisy
route-22 | Route 22 | | kanto-route-22 | fl:foxglove
route-2 | Route 2 | | South=kanto-route-2/south-towards-viridian-city; North=kanto-route-2/north-towards-pewter-city | fl:buttercup
viridian-forest | Viridian Forest | | viridian-forest | fl:bluebell'''},
    {'id': 'ch2', 't': 'Mt. Moon & Cerulean', 's': 'Fossils in the dark and a bridge full of Trainers', 'areas': '''
route-3 | Route 3 | 1 | kanto-route-3 | fl:tulip
route-4 | Route 4 | 1 | kanto-route-4 | fl:heather
mt-moon | Mt. Moon | 1 | Upper floors=mt-moon/1f,mt-moon/b1f; Bottom floor=mt-moon/b2f | cave fl:moonflower
route-24 | Route 24 | 1 | kanto-route-24 | fl:poppy
route-25 | Route 25 | 1 | kanto-route-25 | fl:seaholly'''},
    {'id': 'ch3', 't': 'Vermilion & the S.S. Anne', 's': 'A luxury ship and a very suspicious Gym', 'areas': '''
route-5 | Route 5 | 1 | kanto-route-5 | fl:daisy
route-6 | Route 6 | 1 | kanto-route-6 | fl:bluebell
route-11 | Route 11 | 1 | kanto-route-11 | fl:sunflower
digletts-cave | Diglett’s Cave | 1 | digletts-cave | cave fl:glowcap'''},
    {'id': 'ch4', 't': 'Rock Tunnel to Celadon', 's': 'Pitch darkness, a lonely Cubone and Team Rocket’s hideout', 'areas': '''
route-9 | Route 9 | r4 | kanto-route-9 | fl:thistle gate:chop
route-10 | Route 10 | r4 | kanto-route-10 | fl:heather gate:chop
rock-tunnel | Rock Tunnel | r4 | Upper floor=rock-tunnel/1f; Lower floor=rock-tunnel/b1f | cave fl:glowcap
route-8 | Route 8 | r4 | kanto-route-8 | fl:rose
route-7 | Route 7 | r4 | kanto-route-7 | fl:lavender
pokemon-tower | Pokémon Tower | gio1 | pokemon-tower/3f,pokemon-tower/4f,pokemon-tower/5f,pokemon-tower/6f | cave fl:spiderlily'''},
    {'id': 'ch5', 't': 'Saffron & Fuchsia', 's': 'A tower of offices, a long road by the sea and a ninja', 'areas': '''
route-16 | Route 16 | jj3 | kanto-route-16 | fl:buttercup
route-17 | Route 17 | jj3 | kanto-route-17 | fl:seapink
route-18 | Route 18 | jj3 | kanto-route-18 | fl:seaholly
route-15 | Route 15 | jj3 | kanto-route-15 | fl:foxglove
route-14 | Route 14 | jj3 | kanto-route-14 | fl:poppy
route-13 | Route 13 | jj3 | kanto-route-13 | fl:iris
route-12 | Route 12 | jj3 | kanto-route-12 | fl:waterlily'''},
    {'id': 'ch6', 't': 'The sea & Cinnabar', 's': 'Icy caves, a burned mansion and a quiz', 'areas': '''
route-19 | Route 19 | jj3 | kanto-sea-route-19 | fl:seapink
route-20 | Route 20 | jj3 | kanto-sea-route-20 | fl:hibiscus
seafoam-islands | Seafoam Islands | jj3 | Upper floors=seafoam-islands/1f,seafoam-islands/b1f,seafoam-islands/b2f; Icy depths=seafoam-islands/b3f,seafoam-islands/b4f | cave gate:skim fl:snowdrop
pokemon-mansion | Pokémon Mansion | jj3 | pokemon-mansion/1f,pokemon-mansion/2f,pokemon-mansion/3f,pokemon-mansion/b1f | cave gate:skim fl:firelily
route-21 | Route 21 | jj3 | kanto-sea-route-21 | gate:skim fl:seaholly
power-plant | Power Plant | jj3 | kanto-power-plant | cave gate:skim fl:thistle'''},
    {'id': 'ch7', 't': 'Victory Road & the League', 's': 'One last Badge, and the friend who set off the same day as you', 'areas': '''
route-23 | Route 23 | 8 | kanto-route-23 | fl:iris
victory-road | Victory Road | 8 | First floor=kanto-victory-road-1/1f; Second floor=kanto-victory-road-1/2f; Third floor=kanto-victory-road-1/3f | cave fl:lily'''},
    {'id': 'after', 't': 'After the credits', 's': 'A cave with a legend in it, and the open sky', 'dlc': True, 'areas': '''
cerulean-cave | Cerulean Cave | ca | cerulean-cave/1f,cerulean-cave/2f,cerulean-cave/b1f | cave fl:moonflower
sky | The sky over Kanto | ca | sky | fl:forgetmenot'''},
]
PARTNER = {'r1': 'eevee 6 tackle growl', 'r2': 'eevee 7 tackle quick-attack', 'r3': 'eevee 13 quick-attack tail-whip double-kick', 'r4': 'eevee 21 double-kick quick-attack bite',
           'r5': 'jolteon 28 thunder-shock quick-attack pin-missile', 'r6': 'jolteon 51 thunder quick-attack pin-missile double-kick', 'ca': 'jolteon 57 thunder quick-attack pin-missile'}
JJ = ('arbok %d poison-jab glare crunch', 'weezing %d dark-pulse sludge-bomb')


def team(*mons):
    """'name level move move…'. Nobody in this game has an ability, so none is ever filled in."""
    out = []
    for m in mons:
        k, lv, *moves = m.split()
        out.append({'k': k, 'l': int(lv), 'm': moves, 'a': ''})
    return out


def battles(_, dex, partner=PARTNER):
    B = lambda id, who, at, kind, ch, mons, major=0, type='', badge='': {'id': id, 'who': who, 'at': at, 'kind': kind, 'major': major, 'ch': ch, 'type': type, **({'badge': badge + ' Badge'} if badge else {}), 'mons': team(*mons)}
    R = lambda id, at, ch, *mons, **k: B(id, 'Trace', at, k.pop('kind', 'rival'), ch, [*mons, partner[id]], **k)
    G = lambda n, who, city, type, badge, ch, *mons: B(n, 'Gym Leader ' + who, city + ' Gym', 'gym', ch, mons, 1, type, badge)
    return [
        R('r1', 'Professor Oak’s lab', 'ch1'),
        R('r2', 'Route 22 (optional, before Pewter City)', 'ch1', 'pidgey 3 tackle sand-attack'),
        G('1', 'Brock', 'Pewter', 'rock', 'Boulder', 'ch1', 'geodude 11 tackle', 'onix 12 headbutt bind rock-throw'),
        B('jj1', 'Jessie and James', 'Mt. Moon (two against two)', 'boss', 'ch2', ['ekans 12 wrap acid', 'koffing 12 poison-gas tackle']),
        R('r3', 'Cerulean City', 'ch2', 'pidgey 12 quick-attack sand-attack gust', 'oddish 12 absorb acid poison-powder'),
        G('2', 'Misty', 'Cerulean', 'water', 'Cascade', 'ch2', 'psyduck 18 water-gun confusion', 'starmie 19 scald psywave swift'),
        R('r4', 'the S.S. Anne', 'ch3', 'pidgeotto 20 quick-attack sand-attack wing-attack', 'oddish 20 razor-leaf acid sleep-powder'),
        G('3', 'Lt. Surge', 'Vermilion', 'electric', 'Thunder', 'ch3', 'voltorb 25 thunderbolt swift light-screen', 'magnemite 25 thunderbolt sonic-boom', 'raichu 26 thunderbolt quick-attack double-kick'),
        R('r5', 'Pokémon Tower', 'ch4', 'pidgeotto 27 quick-attack wing-attack sand-attack', 'gloom 27 razor-leaf sleep-powder acid'),
        G('4', 'Erika', 'Celadon', 'grass', 'Rainbow', 'ch4', 'tangela 33 mega-drain sleep-powder bind', 'weepinbell 33 mega-drain poison-jab', 'vileplume 34 mega-drain moonblast'),
        B('jj2', 'Jessie and James', 'the Rocket Hideout (two against two)', 'boss', 'ch4', [JJ[0] % 32, 'weezing 32 toxic sludge']),
        B('arch1', 'Rocket Admin Archer', 'the Rocket Hideout', 'boss', 'ch4', ['weezing 33 sludge-bomb flamethrower dark-pulse', 'golbat 33 air-slash crunch']),
        B('gio1', 'Team Rocket Boss Giovanni', 'the Rocket Hideout, Celadon', 'boss', 'ch4', ['persian 35 slash feint fake-out', 'rhyhorn 35 drill-run take-down megahorn rock-throw'], 1),
        B('jj3', 'Jessie and James', 'the top of Pokémon Tower (two against two)', 'boss', 'ch4', [m % 34 for m in JJ]),
        B('blue1', 'Blue', 'the lobby of Silph Co.', 'rival', 'ch5', ['exeggutor 38 power-whip psychic light-screen', 'charizard 40 heat-wave air-slash slash']),
        B('arch2', 'Rocket Admin Archer', 'Silph Co., with Trace on your side', 'boss', 'ch5', ['electrode 37 self-destruct thunderbolt swift', 'golbat 37 air-slash crunch', 'weezing 37 sludge-bomb flamethrower dark-pulse protect']),
        B('jj4', 'Jessie and James', 'Silph Co. (two against two)', 'boss', 'ch5', [JJ[0] % 36 + ' rock-slide', 'weezing 36 sludge-bomb dark-pulse flamethrower thunderbolt']),
        B('gio2', 'Team Rocket Boss Giovanni', 'Silph Co., Saffron City', 'boss', 'ch5', ['persian 39 slash feint fake-out play-rough', 'rhyhorn 39 drill-run take-down megahorn rock-throw', 'nidoqueen 39 body-slam crunch'], 1),
        G('5', 'Koga', 'Fuchsia', 'poison', 'Soul', 'ch5', 'weezing 43 toxic protect sludge-bomb explosion', 'muk 43 toxic protect sludge-bomb moonblast', 'golbat 43 toxic protect fly leech-life', 'venomoth 44 sludge-bomb protect psychic bug-buzz'),
        G('6', 'Sabrina', 'Saffron', 'psychic', 'Marsh', 'ch5', 'mr-mime 43 psychic reflect light-screen double-slap', 'slowbro 43 psychic yawn surf calm-mind', 'jynx 43 psychic lovely-kiss ice-punch', 'alakazam 44 psychic night-shade'),
        G('7', 'Blaine', 'Cinnabar', 'fire', 'Volcano', 'ch6', 'magmar 47 flamethrower low-kick confuse-ray', 'rapidash 47 flare-blitz quick-attack fury-attack', 'ninetales 47 fire-blast quick-attack', 'arcanine 48 flare-blitz outrage crunch'),
        G('8', 'Giovanni', 'Viridian', 'ground', 'Earth', 'ch6', 'dugtrio 49 earthquake sucker-punch slash', 'nidoqueen 49 earthquake super-fang crunch', 'nidoking 49 earthquake horn-drill megahorn poison-jab', 'rhydon 50 earthquake rock-slide megahorn'),
        R('r6', 'Route 22', 'ch7', 'pidgeot 50 quick-attack air-slash sand-attack roost', 'vileplume 50 petal-dance toxic acid', 'marowak 50 focus-energy bonemerang thrash swords-dance'),
        B('e1', 'Lorelei', 'the Pokémon League', 'cup', 'ch7', ['dewgong 51 aqua-jet ice-shard waterfall', 'jynx 51 lovely-kiss psychic blizzard', 'cloyster 51 ice-beam spike-cannon hydro-pump', 'slowbro 51 surf flamethrower psychic', 'lapras 52 blizzard dragon-pulse hydro-pump'], 1, 'ice'),
        B('e2', 'Bruno', 'the Pokémon League', 'cup', 'ch7', ['onix 52 stealth-rock iron-tail earthquake', 'hitmonchan 52 fire-punch ice-punch thunder-punch', 'hitmonlee 52 brick-break feint rock-slide', 'poliwrath 52 waterfall body-slam superpower', 'machamp 53 earthquake rock-slide superpower'], 1, 'fighting'),
        B('e3', 'Agatha', 'the Pokémon League', 'cup', 'ch7', ['arbok 53 glare crunch poison-jab', 'gengar 53 shadow-ball will-o-wisp sludge-bomb', 'golbat 53 air-slash crunch quick-attack', 'weezing 53 sludge-bomb shadow-ball thunderbolt', 'gengar 54 shadow-ball sludge-bomb dazzling-gleam'], 1, 'ghost'),
        B('e4', 'Lance', 'the Pokémon League', 'cup', 'ch7', ['seadra 54 hydro-pump dragon-pulse hyper-beam', 'aerodactyl 54 rock-slide earthquake hyper-beam', 'gyarados 54 waterfall iron-tail hyper-beam', 'charizard 54 air-slash dragon-pulse hyper-beam', 'dragonite 55 outrage fire-punch hyper-beam'], 1, 'dragon'),
        R('ca', 'the Pokémon League', 'ch7', 'pidgeot 56 quick-attack air-slash heat-wave', 'vileplume 56 solar-beam reflect sludge-bomb', 'marowak 56 fire-punch bonemerang brick-break',
          'rapidash 56 flare-blitz quick-attack poison-jab', 'slowbro 56 psychic surf light-screen', kind='champion', major=1),
        B('green', 'Green', 'the bottom of Cerulean Cave', 'rival', 'after', ['clefable 66 moonblast tri-attack reflect light-screen', 'ninetales 66 fire-blast dark-pulse foul-play hyper-beam', 'victreebel 66 power-whip poison-jab sucker-punch leech-life',
          'gengar 66 shadow-ball sludge-bomb will-o-wisp dark-pulse', 'kangaskhan 66 dizzy-punch sucker-punch thunder-punch brick-break', 'blastoise 68 fake-out hydro-pump ice-beam']),
        B('blue2', 'Gym Leader Blue', 'Viridian Gym', 'rival', 'after', ['tauros 66 double-edge earthquake rock-slide iron-tail', 'gyarados 66 waterfall earthquake crunch outrage', 'exeggutor 66 power-whip psychic stomp light-screen',
          'aerodactyl 66 rock-slide earthquake iron-tail crunch', 'alakazam 66 psychic dazzling-gleam foul-play reflect', 'charizard 68 fire-blast air-slash dragon-pulse hyper-beam']),
        B('red', 'Red', 'outside the Pokémon League', 'champion', 'after', ['pikachu 85 thunderbolt brick-break iron-tail reflect', 'lapras 85 waterfall ice-shard body-slam megahorn', 'machamp 85 superpower earthquake fire-blast hyper-beam',
          'snorlax 85 body-slam toxic protect rest', 'arcanine 85 heat-wave crunch will-o-wisp roar', 'venusaur 85 mega-drain sludge-bomb leech-seed amnesia']),
    ]
