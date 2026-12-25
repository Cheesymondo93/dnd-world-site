"""Pokémon Legends: Z-A. Encounters: see lumiose.py. Teams and moves: Serebii's main mission pages and Bulbapedia's walkthrough,
which the order follows too. Rogue Mega Pokémon: Bulbapedia for places and levels; their moves are the last ones they learn."""
from lumiose import lumiose

ID, VERSION, DEXMAX, POKEDEX = 'legends-za', 'legends-za', 1025, 'lumiose-city'
EXTRA = {'slowpoke-galar': 'Galarian Slowpoke', 'slowbro-galar': 'Galarian Slowbro', 'slowking-galar': 'Galarian Slowking', 'stunfisk-galar': 'Galarian Stunfisk', 'raichu-alola': 'Alolan Raichu'}
CONDS = []
ENC = lumiose
STAGES = ['', 'z', 'y', 'x', 'w', 'ra', 'v', 'f', 'e', 'd', 'c', 'b', 'a', 'ca', 'dlc']
GATES = {'later': 'v'}
METHODS = {
    'land': ('land', 'Out and about', ''),
    'later': ('land', 'Later in the story', 'later', '🌆'),
    'alpha': ('rare', 'Only as an alpha', '', '🔴'),
}
NO_RATES = tuple(METHODS)
SPECIAL = []
EVO_TEXT = {'leafeon': 'Use a Leaf Stone.', 'glaceon': 'Use an Ice Stone.', 'sylveon': 'Raise its friendship high while it knows a Fairy-type move.'}

CHAPTERS = [
    {'id': 'ch1', 't': 'A new life in Lumiose', 's': 'A stolen bag, a crooked hotel and a city that never quite sleeps',
     'starter': {'n': 'Hotel Z (partner)', 'm': ['chikorita', 'tepig', 'totodile'], 'l': 'From Urbain or Taunie'}, 'areas': '''
wild-zone-1 | Wild Zone 1 | | wild-zone-1 | fl:daisy
wild-zone-2 | Wild Zone 2 | | wild-zone-2 | fl:waterlily
wild-zone-3 | Wild Zone 3 | | wild-zone-3 | fl:buttercup
wild-zone-4 | Wild Zone 4 | | wild-zone-4 | fl:foxglove
vert-district | Vert District | | vert-district | fl:sunflower
avenues | The avenues & boulevards | | avenues | fl:tulip'''},
    {'id': 'ch2', 't': 'Climbing the Royale', 's': 'Battles by night, coffee by day and somebody watching from the rooftops', 'areas': '''
wild-zone-5 | Wild Zone 5 | | wild-zone-5 | fl:poppy
wild-zone-6 | Wild Zone 6 | | wild-zone-6 | fl:iris
bleu-district | Bleu District | | bleu-district | fl:bluebell
magenta-district | Magenta District | | magenta-district | fl:rose
rouge-district | Rouge District | | rouge-district | fl:spiderlily
jaune-district | Jaune District | | jaune-district | fl:lily'''},
    {'id': 'ch3', 't': 'The secrets of Mega Evolution', 's': 'A tall man’s old story, a shiny office and three very big problems', 'areas': '''
wild-zone-7 | Wild Zone 7 | w | wild-zone-7 | fl:hibiscus
wild-zone-8 | Wild Zone 8 | w | wild-zone-8 | fl:cactus
wild-zone-9 | Wild Zone 9 | w | wild-zone-9 | fl:edelweiss
wild-zone-10 | Wild Zone 10 | w | wild-zone-10 | fl:seapink'''},
    {'id': 'ch4', 't': 'Livestreams & sewers', 's': 'A quiz with electric shocks and a champion of justice', 'areas': '''
wild-zone-11 | Wild Zone 11 | f | wild-zone-11 | fl:waterlily
wild-zone-12 | Wild Zone 12 | f | wild-zone-12 | fl:snowdrop
wild-zone-13 | Wild Zone 13 | f | wild-zone-13 | fl:thistle
the-sewers | The Sewers | f | the-sewers | cave fl:glowcap'''},
    {'id': 'ch5', 't': 'Working off a debt', 's': 'The Rust Syndicate has a list of jobs, and it is a long one', 'areas': '''
wild-zone-14 | Wild Zone 14 | e | wild-zone-14 | fl:heather
wild-zone-15 | Wild Zone 15 | e | wild-zone-15 | fl:forgetmenot'''},
    {'id': 'ch6', 't': 'An invitation from the SBC', 's': 'Good manners, better dresses and a hostess who loves to win', 'areas': '''
wild-zone-16 | Wild Zone 16 | d | wild-zone-16 | fl:seaholly
wild-zone-17 | Wild Zone 17 | d | wild-zone-17 | fl:firelily'''},
    {'id': 'ch7', 't': 'The last ranks', 's': 'Three giants, old laboratories and a match against a friend', 'areas': '''
wild-zone-18 | Wild Zone 18 | c | wild-zone-18 | fl:moonflower
wild-zone-19 | Wild Zone 19 | c | wild-zone-19 | fl:lavender
lysandre-labs | Lysandre Labs | c | lysandre-labs | cave fl:rose'''},
    {'id': 'after', 't': 'After the credits', 's': 'One more Wild Zone, and the oldest friends of Kalos', 'dlc': True, 'areas': '''
wild-zone-20 | Wild Zone 20 | ca | wild-zone-20 | fl:lily'''},
]

# Species, level, then moves; a word with a colon is a field of its own. No moves: the last four it learns by that level.
TEAMS = {
    'u1': 'tepig 5 vs:grass tackle tail-whip|totodile 5 vs:grass tackle leer|chikorita 5 vs:fire tackle tail-whip|totodile 5 vs:fire tackle leer|chikorita 5 vs:water tackle tail-whip|tepig 5 vs:water tackle tail-whip',
    'z': 'slowpoke 8 water-gun growl tackle confusion|pidgey 9 tackle growl gust|pikachu 9 quick-attack growl thunder-wave thunder-shock',
    'y': 'spritzee 15 fairy-wind disarming-voice fake-tears|swirlix 15 fairy-wind fake-tears charm tackle|vivillon 16 draining-kiss infestation gust light-screen',
    'n1': 'spinarak 16 absorb infestation shadow-sneak x-scissor|sableye 16 tackle leer shadow-sneak take-down|scraggy 17 tackle headbutt power-up-punch rock-tomb',
    'x': 'venipede 20 spikes rollout screech pin-missile|roselia 20 spikes sleep-powder razor-leaf magical-leaf|kadabra 21 psybeam reflect shadow-ball confusion|furfrou 21 fire-fang thunder-fang take-down bite',
    'li': 'clauncher 22 mud-shot aqua-jet bubble-beam water-gun|vanillite 22 tackle taunt icy-wind harden|staryu 23 confuse-ray water-gun harden bubble-beam',
    'w': 'simisage 24 protect vine-whip bite magical-leaf|simipour 24 protect bite bubble-beam water-gun|simisear 24 protect bite ember flame-wheel',
    'ra': 'absol 25 mega:dark',
    'u2': 'croconaw 25 vs:grass aqua-jet tackle slash bite|pignite 25 vs:grass power-up-punch rollout flame-wheel tackle|bayleef 25 vs:fire giga-drain leech-seed body-slam disarming-voice|croconaw 25 vs:fire aqua-jet tackle slash bite|'
          'pignite 25 vs:water power-up-punch rollout flame-wheel tackle|bayleef 25 vs:water giga-drain leech-seed body-slam disarming-voice|manectric 26 mega:electric thunder-fang spark bite fire-fang',
    'v': 'houndoom 30 fire-fang fire-spin bite roar|sharpedo 30 whirlpool aqua-jet night-slash slash|buneary 30 charm quick-attack draining-kiss brutal-swing|drampa 32 mega:normal,dragon safeguard icy-wind twister glare',
    'r1': 'slowbro 34 mega:water,psychic', 'r2': 'camerupt 34 mega:fire,ground', 'r3': 'victreebel 34 mega:grass,poison',
    'n2': 'ariados 33 poison-jab pin-missile sticky-web shadow-sneak|sableye 33 shadow-claw night-slash confuse-ray take-down|scraggy 33 brick-break rock-tomb power-up-punch headbutt',
    'mn': 'helioptile 34 parabolic-charge breaking-swipe bulldoze swift|emolga 34 spark wing-attack charge nuzzle|raichu 35 thunderbolt quick-attack brick-break spark',
    'ta': 'hippowdon 36 heavy-slam amnesia crunch stealth-rock|diggersby 36 swords-dance take-down bounce bulldoze|excadrill 37 mega:ground,steel swords-dance dig rock-slide x-scissor',
    'f': 'heliolisk 37 swift parabolic-charge volt-switch bulldoze|ampharos 38 cotton-guard discharge power-gem dragon-pulse|stunfisk 38 discharge spark charge mud-shot|eelektross 39 mega:electric discharge crunch volt-switch eerie-impulse',
    'r4': 'beedrill 41 mega:bug,poison', 'r5': 'hawlucha 41 mega:fighting,flying', 'r6': 'banette 41 mega:ghost',
    'gw': 'banette 43 shadow-sneak shadow-claw knock-off heal-block|gourgeist 44 trick-or-treat shadow-claw bullet-seed brutal-swing|chandelure 45 mega:ghost,fire flamethrower fire-spin shadow-ball protect',
    'e': 'heracross 45 rock-blast pin-missile aerial-ace brick-break|medicham 46 zen-headbutt rock-smash protect ice-punch|machamp 46 bulldoze brick-break brutal-swing bulk-up|falinks 47 mega:fighting iron-head brick-break rock-slide no-retreat',
    'ph': 'steelix 46|scizor 46|skarmory 47 mega:steel,flying',
    'r7': 'mawile 48 mega:steel,fairy', 'r8': 'barbaracle 48 mega:rock,fighting', 'r9': 'ampharos 48 mega:electric,dragon',
    'd': 'arbok 50 poison-jab fire-fang toxic leech-life|gyarados 51 crunch waterfall dragon-rush bounce|roserade 51 giga-drain synthesis sludge-bomb shadow-ball|scolipede 52 mega:bug,poison gunk-shot protect x-scissor earthquake',
    'ld': 'clawitzer 46 dark-pulse aura-sphere water-pulse mud-shot|vanillish 46 ice-beam icy-wind flash-cannon icicle-crash|emolga 47 volt-switch air-slash spark quick-attack|staryu 48 psychic power-gem surf swift',
    'n3': 'ariados 48 megahorn poison-jab sticky-web leech-life|sableye 48 shadow-claw zen-headbutt confuse-ray power-gem|krookodile 49 crunch iron-tail earthquake sand-tomb|scrafty 50 mega:dark,fighting iron-tail ice-punch power-up-punch crunch',
    'r10': 'froslass 53 mega:ice,ghost', 'r11': 'altaria 53 mega:dragon,fairy', 'r12': 'venusaur 53 mega:grass,poison',
    'le': 'noivern 53 hurricane super-fang dragon-pulse air-slash|tyrantrum 53 earthquake breaking-swipe rock-slide crunch|garchomp 53 earthquake swords-dance dragon-claw iron-head|dragalge 54 mega:poison,dragon sludge-bomb dragon-pulse hydro-pump protect',
    't1': 'heliolisk 53 thunder-wave parabolic-charge thunderbolt bulldoze|ampharos 54 dazzling-gleam thunder power-gem ice-punch|stunfisk 54 discharge thunder-shock stealth-rock mud-shot|eelektross 55 mega:electric liquidation thunderbolt zap-cannon giga-drain',
    't2': 'heracross 53 rock-blast megahorn aerial-ace brick-break|medicham 54 zen-headbutt rock-smash protect ice-punch|machamp 54 bulldoze brick-break brutal-swing bulk-up|falinks 55 mega:fighting iron-head close-combat rock-slide no-retreat',
    't3': 'arbok 54 poison-jab fire-fang toxic leech-life|gyarados 55 crunch waterfall dragon-rush bounce|roserade 55 giga-drain synthesis sludge-bomb shadow-ball|scolipede 56 mega:bug,poison gunk-shot protect x-scissor earthquake',
    'c': 'carbink 57 stealth-rock stone-edge moonblast flash-cannon|mawile 58 play-rough iron-head crunch fire-fang|aurorus 58 blizzard freeze-dry rock-blast protect|gardevoir 58 moonblast mystical-fire psychic calm-mind|clefable 59 mega:fairy,flying air-slash moonblast mystical-fire protect',
    'r13': 'dragonite 59 mega:dragon,flying', 'r14': 'tyranitar 59 mega:rock,dark', 'r15': 'starmie 59 mega:water,psychic',
    'b': 'pangoro 61 brick-break crunch bullet-punch protect|malamar 61 hypnosis psyshock night-slash liquidation|pyroar 61 overheat earth-power snarl hyper-voice|tyranitar 62 stone-edge ice-punch crunch earthquake|'
         'salamence 62 aerial-ace earthquake fire-fang draco-meteor|charizard 63 mega:fire,dragon flare-blitz air-slash dragon-rush protect',
    'a': 'meowstic 62 light-screen reflect psychic thunderbolt|goodra 62 surf toxic draco-meteor blizzard|avalugg 62 icicle-crash crunch stone-edge protect|manectric 63 snarl thunder overheat protect|feraligatr 63 vs:grass breaking-swipe liquidation ice-fang bulldoze|meganium 63 vs:fire|emboar 63 vs:water|emboar 64 vs:grass mega:fire,fighting flare-blitz stone-edge thunder-punch bulk-up|feraligatr 64 vs:fire mega:water,dragon|meganium 64 vs:water mega:grass,fairy',
    'ca': 'floette 72 mega:fairy',
    'xe': 'xerneas 75', 'yv': 'yveltal 75', 'zy': 'zygarde 84 core-enforcer',
}

# The guides give a level for only the first rogue Mega Pokémon of each three
SAME_LEVEL = ('r2', 'r3', 'r5', 'r6', 'r8', 'r9', 'r11', 'r12', 'r14', 'r15')
NOTES = {'ca': 'level is a guess, we found no source for it', **{id: 'level is a guess, going by the one before' for id in SAME_LEVEL}}


def battles(data, dex):
    def team(id):
        out = []
        for r in TEAMS[id].split('|'):
            k, l, *rest = r.split()
            f = dict(w.split(':') for w in rest if ':' in w)
            m = [w for w in rest if ':' not in w]
            out.append({'k': k, 'l': int(l), **({'m': m} if m else {}), **({'note': NOTES[id]} if id in NOTES else {}), **({'vs': f['vs']} if 'vs' in f else {}), **({'mega': f['mega'].split(',')} if 'mega' in f else {})})
        return out
    B = lambda id, who, at, kind, ch, major=0, type='', badge='': {'id': id, 'who': who, 'at': at, 'kind': kind, 'major': major, 'ch': ch, 'type': type, **({'badge': badge} if badge else {}), 'mons': team(id)}
    P = lambda id, who, at, rank, ch, type='': B(id, who, at, 'boss', ch, 1, type, f'Rank {rank}')
    R = lambda id, who, at, ch: B(id, who, at, 'rival', ch)
    W = lambda id, who, at, ch, type='': B(id, who, at, 'boss', ch, 0, type)
    M = lambda id, name, at, ch, type: B(id, f'Rogue Mega {name}', at, 'boss', ch, 1, type)
    royale = 'the Z-A Royale, at night'
    return [
        R('u1', 'Urbain or Taunie', 'Hotel Z', 'ch1'),
        P('z', 'Zach', royale, 'Y', 'ch1'),
        P('y', 'Yvon', royale, 'X', 'ch2', 'fairy'),
        R('n1', 'Naveen', 'on the way to Rank W', 'ch2'),
        P('x', 'Xavi', royale, 'W', 'ch2'),
        R('li', 'Lida', 'the court in Vert Sector 5', 'ch2'),
        P('w', 'Rintaro', royale, 'V', 'ch2'),
        M('ra', 'Absol', 'Jaune Sector 6', 'ch3', 'dark'),
        R('u2', 'Urbain or Taunie', 'Hotel Z', 'ch3'),
        P('v', 'Vinnie of Quasartico Inc.', 'the court outside Quasartico Inc.', 'F', 'ch3'),
        M('r1', 'Slowbro', 'Aymlis Park', 'ch4', 'water'),
        M('r2', 'Camerupt', 'Jaune Sector 3', 'ch4', 'fire'),
        M('r3', 'Victreebel', 'Magenta Sector 9', 'ch4', 'grass'),
        R('n2', 'Naveen', 'on the way to Rank E', 'ch4'),
        W('mn', 'Mani of DYN4MO', 'on the way to Rank E', 'ch4', 'electric'),
        W('ta', 'Tarragon of DYN4MO', 'on the way to Rank E', 'ch4', 'ground'),
        P('f', 'Canari of DYN4MO', royale, 'E', 'ch4', 'electric'),
        M('r4', 'Beedrill', 'Vert Sector 5', 'ch4', 'bug'),
        M('r5', 'Hawlucha', 'Magenta Sector 3', 'ch4', 'fighting'),
        M('r6', 'Banette', 'Jaune Sector 9', 'ch4', 'ghost'),
        W('gw', 'Gwynn of the Fist of Justice', 'the Sewers', 'ch4', 'ghost'),
        P('e', 'Ivor of the Fist of Justice', royale, 'D', 'ch4', 'fighting'),
        W('ph', 'Philippe of the Rust Syndicate', 'on the way to Rank C', 'ch5', 'steel'),
        M('r7', 'Mawile', 'Magenta Sector 6', 'ch5', 'steel'),
        M('r8', 'Barbaracle', 'Bleu Sector 5', 'ch5', 'rock'),
        M('r9', 'Ampharos', 'Rouge Sector 6', 'ch5', 'electric'),
        P('d', 'Corbeau of the Rust Syndicate', royale, 'C', 'ch5', 'poison'),
        R('ld', 'Lida', 'the court in Vert Sector 4', 'ch6'),
        R('n3', 'Naveen', 'the court in Vert Sector 4', 'ch6'),
        W('le', 'Lebanne of the SBC', 'on the way to Rank B', 'ch6', 'dragon'),
        M('r10', 'Froslass', 'Aymlis Park', 'ch6', 'ice'),
        M('r11', 'Altaria', 'Magenta Sector 4', 'ch6', 'dragon'),
        M('r12', 'Venusaur', 'Jaune Sector 8', 'ch6', 'grass'),
        W('t1', 'Canari', 'Jacinthe’s tournament', 'ch6', 'electric'),
        W('t2', 'Ivor', 'Jacinthe’s tournament', 'ch6', 'fighting'),
        W('t3', 'Corbeau', 'Jacinthe’s tournament', 'ch6', 'poison'),
        P('c', 'Jacinthe of the SBC', 'Jacinthe’s tournament', 'B', 'ch6', 'fairy'),
        M('r13', 'Dragonite', 'Vert Sector 3', 'ch7', 'dragon'),
        M('r14', 'Tyranitar', 'Jaune Sector 4', 'ch7', 'rock'),
        M('r15', 'Starmie', 'Bleu Sector 9', 'ch7', 'water'),
        P('b', 'Grisham', royale, 'A', 'ch7'),
        B('a', 'Urbain or Taunie, the last match', 'the Z-A Royale', 'boss', 'ch7', 1, '', 'Top of the Royale'),
        B('ca', 'Ange, with everyone beside you', 'Prism Tower', 'champion', 'ch7', 1, 'fairy'),
        W('xe', 'Xerneas', 'Wild Zone 11', 'after', 'fairy'),
        W('yv', 'Yveltal', 'above Galerie de la Lune', 'after', 'dark'),
        W('zy', 'Zygarde', 'Wild Zone 20', 'after', 'dragon'),
    ]
