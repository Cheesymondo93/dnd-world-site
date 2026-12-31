"""Writes assets/nuzlocke/hoenn-rematches.js: the Trainer's Eye rematch teams of Omega Ruby and Alpha Sapphire.

Usage: python3 rematches.py --pokeapi <pokeapi clone>/data/v2/csv
Teams, levels and the badge that brings each team: Bulbapedia (CycloneGU's ORAS Trainer Data), compared with the ORAS route tables.
Moves: a trainer's Pokémon knows the last four moves it would have learned by levelling up (a move it learns twice counts at the
later level). That was checked against Serebii's page for every trainer (December 2026). The few that differ are in CUSTOM."""
import argparse, csv, json, os, re
from collections import defaultdict

ap = argparse.ArgumentParser()
ap.add_argument('--pokeapi', required=True)
CSV = ap.parse_args().pokeapi
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '../../assets/nuzlocke/')

# When: 0 = first battle (before any rematch), S K D H B F M R = the eight badges in order, C = Hall of Fame, Z = after the Delta Episode.
STAGE = {'0': '', 'S': '1', 'K': '2', 'D': '3', 'H': '4', 'B': '5', 'F': '6', 'M': '7', 'R': '8', 'C': 'ca', 'Z': 'd5'}

# id | trainer | place | stage the place opens | reward, % | teams
DATA = '''
calvin | Youngster Calvin | Route 102 | | Ultra Ball 20 | 0 zigzagoon 4; S zigzagoon 12; D taillow 13, zigzagoon 15; B swellow 25, linoone 27; C swellow 47, linoone 47, lickilicky 47
winston | Rich Boy Winston | Route 104 | | Luxury Ball 20 | 0 zigzagoon 8; S zigzagoon 13; D zigzagoon 17; B linoone 29; C linoone 49, pyroar 49
cindy | Lady Cindy | Route 104 | | Luxury Ball 20 | 0 zigzagoon 10; S zigzagoon 13; D zigzagoon 17; B linoone 29; C linoone 49, pyroar 49
haley | Lass Haley | Route 104 | | Ultra Ball 20 | 0 lotad 6, shroomish 8; S lotad 9, shroomish 11; D lombre 14, shroomish 15; H lombre 23, breloom 25; C whimsicott 47, breloom 47, ludicolo 47
james | Bug Catcher James | Petalburg Woods | | Net Ball 20 | 0 nincada 8; S surskit 10, nincada 10; K surskit 12, nincada 12; H surskit 24, ninjask 24; C masquerain 46, ariados 46, ninjask 46, ledian 46
jerry | Schoolkid Jerry | Route 116 | | Nest Ball 20 | 0 ralts 10; K ralts 14; H kirlia 26; F kirlia 32, meditite 30; C gardevoir 48, medicham 47, bisharp 46
karen | Schoolkid Karen | Route 116 | | Nest Ball 20 | 0 shroomish 8, whismur 8; K shroomish 12, whismur 12; H breloom 24, loudred 24; F breloom 31, loudred 31; C breloom 47, dewgong 47, exploud 47
elliot | Fisherman Elliot | Route 106 | 1 | Water Stone 5 | 0 magikarp 10, tentacool 12; K magikarp 12, tentacool 14; B tentacool 26, gyarados 28; M tentacruel 37, whiscash 38, gyarados 39; C tentacruel 46, octillery 47, whiscash 47, gyarados 48
graeme | Backpacker Graeme | Route 106 | 1 | Max Repel 20 | 0 slakoth 13; D slakoth 17; H vigoroth 27; F vigoroth 34; C slaking 51
ricky | Tuber Ricky | Route 109 | 2 | Stardust 20 | 0 zigzagoon 14; H linoone 26; F linoone 33; M linoone 40; C linoone 50
lola | Tuber Lola | Route 109 | 2 | Stardust 20 | 0 azurill 14; H marill 26; F marill 33; M marill 40; C azumarill 50
isabel | Poké Fan Isabel | Route 110 | 2 | Heal Ball 20 | 0 plusle 15, minun 15; H plusle 25, minun 25; B plusle 27, minun 27; F plusle 32, minun 32; C plusle 49, minun 49
edwin | Collector Edwin | Route 110 | 2 | Repeat Ball 20 | 0 lombre 15, nuzleaf 15; H lombre 25, nuzleaf 25; M ludicolo 39, shiftry 39; R ludicolo 43, shiftry 43; C ludicolo 49, shiftry 49
benjamin | Triathlete Benjamin | Route 110 | 2 | Iron 15 | 0 voltorb 17; H voltorb 27; F electrode 34; R electrode 42, klang 42; C electrode 49, klinklang 49
amy-liv | Twins Amy & Liv | Route 103 | 2 | Poké Doll 30 | 0 plusle 16, minun 16; H plusle 26, minun 26; F plusle 33, minun 33; M plusle 40, minun 40; C plusle 50, minun 50
miguel | Poké Fan Miguel | Route 103 | 2 | Heal Ball 20 | 0 skitty 17; H skitty 27; B skitty 29; F skitty 34; C delcatty 51
anna-meg | Teammates Anna & Meg | Route 117 | 2 | Ultra Ball 20 | 0 zigzagoon 17, makuhita 18; H linoone 26, hariyama 27; B linoone 28, hariyama 29; M linoone 40, hariyama 41; C linoone 50, hariyama 51
dylan | Triathlete Dylan | Route 117 | 2 | HP Up 15 | 0 doduo 18; H doduo 27; F dodrio 34; R dodrio 41; C dodrio 48, arcanine 50
lydia | Pokémon Breeder Lydia | Route 117 | 2 | Rare Candy 1 | 0 wingull 17, shroomish 17, azurill 17, budew 17, skitty 17, goldeen 17; H wingull 26, shroomish 26, azurill 26, budew 26, skitty 26, goldeen 26; B wingull 28, shroomish 28, azurill 28, budew 28, skitty 28, goldeen 28; M wingull 40, shroomish 40, azurill 40, budew 40, skitty 40, goldeen 40; C wingull 50, shroomish 50, azurill 50, budew 50, skitty 50, goldeen 50
isaac | Pokémon Breeder Isaac | Route 117 | 2 | Rare Candy 1 | 0 whismur 17, zigzagoon 17, aron 17, poochyena 17, taillow 17, makuhita 17; H whismur 26, zigzagoon 26, aron 26, poochyena 26, taillow 26, makuhita 26; B whismur 29, zigzagoon 29, aron 29, poochyena 29, taillow 29, makuhita 29; M whismur 40, zigzagoon 40, aron 40, poochyena 40, taillow 40, makuhita 40; C whismur 50, zigzagoon 50, aron 50, poochyena 50, taillow 50, makuhita 50
rose | Aroma Lady Rose | Route 118 | 2 | Leaf Stone 5 | 0 oddish 16, roselia 16; H gloom 25, roselia 25; F gloom 32, roselia 32; R sunkern 42, roselia 42, bellossom 42; C bellossom 48, sunflora 48, roserade 48
dalton | Guitarist Dalton | Route 118 | 2 | Thunder Stone 5 | 0 magnemite 16, whismur 16; H magnemite 25, loudred 25; F magneton 32, loudred 32; R magneton 43, exploud 43; C chatot 48, exploud 48, magnezone 48
wilton | Ace Trainer Wilton | Route 111 | 3 | PP Up 10 | 0 electrike 20, makuhita 20, bagon 20; H manectric 26, wailmer 26, hariyama 26; F manectric 33, wailmer 33, hariyama 33; R manectric 43, fraxure 43, hariyama 43, wailord 43; C talonflame 50, manectric 51, wailord 51, hariyama 51, haxorus 52
brooke | Ace Trainer Brooke | Route 111 | 3 | PP Up 10 | 0 wingull 20, numel 20, roselia 20; H pelipper 26, numel 26, roselia 26; F pelipper 33, camerupt 33, roselia 33; R pelipper 44, camerupt 44, roserade 44; C purugly 50, pelipper 51, camerupt 51, roserade 51, lapras 52
dusty | Ruin Maniac Dusty | Route 111 | 4 | Star Piece 15 | 0 baltoy 24, sandslash 26; B baltoy 27, sandslash 27; F baltoy 32, sandslash 32; M sandslash 39, claydol 39; C sandslash 46, tyrantrum 46, aurorus 46, claydol 46, aerodactyl 46
trent | Hiker Trent | Route 112 | 3 | Big Mushroom 15 | 0 geodude 17, geodude 17, geodude 17; H geodude 24, geodude 24, geodude 24; F graveler 31, graveler 31, graveler 31; R graveler 42, graveler 42, golem 42; C golem 48, golem 48, golem 48
lao | Ninja Boy Lao | Route 113 | 3 | Revive 20 | 0 koffing 16, koffing 17, koffing 18; H koffing 22, koffing 23, koffing 24; F koffing 29, koffing 30, koffing 31; R weezing 40, weezing 41, weezing 42; C weezing 46, weezing 47, weezing 48
madeline | Parasol Lady Madeline | Route 113 | 3 | Max Repel 20 | 0 numel 22; H numel 27; F staryu 31, spheal 31, numel 31; R starmie 42, sealeo 42, camerupt 42; C starmie 48, walrein 48, camerupt 48
steve | Poké Maniac Steve | Route 114 | 3 | Quick Ball 20 | 0 aron 23; F lairon 32, rhyhorn 32; M rhyhorn 39, lairon 39; R rhydon 43, aggron 43; C ampharos 47, slowbro 47, aggron 47, rhyperior 47
bernie | Kindler Bernie | Route 114 | 3 | Fire Stone 5 | 0 slugma 20, wingull 22; H slugma 24, pelipper 26; F slugma 31, pelipper 33; M magcargo 38, pelipper 40; C magcargo 48, pelipper 50
nob | Black Belt Nob | Route 115 | 3 | Protein 15 | 0 machop 25; B machoke 30; F machoke 35; R machamp 46; C primeape 50, hitmonlee 50, machamp 50
cyndy | Battle Girl Cyndy | Route 115 | 3 | Carbos 15 | 0 meditite 25; B meditite 30; M medicham 42; R medicham 46; C hitmonchan 50, medicham 52
timothy | Expert Timothy | Route 115 | 3 | Sun Stone 5 | 0 hariyama 30; B hariyama 31; M hariyama 43; R gurdurr 45, hariyama 45; C hawlucha 54, hariyama 55, conkeldurr 56
diana | Picnicker Diana | Jagged Pass | 3 | Tiny Mushroom 20 | 0 gloom 22, swablu 22; B gloom 26, swablu 26; F gloom 31, swablu 31; M gloom 38, altaria 38; C vileplume 48, altaria 48
ethan | Camper Ethan | Jagged Pass | 3 | Tiny Mushroom 20 | 0 gulpin 24; B swalot 28; F swalot 31, golbat 31; M swalot 38, golbat 38; C swalot 47, skuntank 47, crobat 47
shelby | Expert Shelby | Jagged Pass | 3 | Moon Stone 5 | 0 meditite 24, hariyama 26; F meditite 33, hariyama 35; M medicham 40, hariyama 42; R riolu 44, medicham 44, hariyama 44; C medicham 54, hariyama 55, lucario 56
gabby-ty | Interviewers Gabby & Ty | On the move | 3 | | 0 magnemite 20, whismur 20; B magneton 29, loudred 29; F magneton 34, loudred 34; M magneton 41, loudred 41; R magneton 45, exploud 45; C magnezone 51, exploud 51
tony | Swimmer Tony | Route 107 | 5 | Pearl 20 | 0 tentacool 27; F tentacruel 34; M tentacruel 41; R tentacruel 45; C tentacruel 49, jellicent 49
neville | Ace Trainer Neville | Route 108 | 5 | PP Up 10 | 0 zangoose 26, breloom 28; F zangoose 34, breloom 36; M zangoose 40, breloom 42; R zangoose 45, breloom 47; C zangoose 52, breloom 53, chandelure 54
portia | Ace Trainer Portia | Route 109 | 5 | PP Up 10 | 0 kecleon 26, magcargo 28; F kecleon 33, magcargo 35; M kecleon 40, magcargo 42; R kecleon 44, magcargo 44, vanillish 46; C kecleon 52, magcargo 53, vanilluxe 54
lois-hal | Young Couple Lois & Hal | Sea Mauville | 5 | Destiny Knot 10 | 0 illumise 29, volbeat 29; F illumise 34, volbeat 34; M illumise 41, volbeat 41; R illumise 45, volbeat 45; C illumise 51, volbeat 51
scall-ion | Mysterious Sisters Scall & Ion | Sea Mauville | 5 | Dawn Stone 5 | 0 chingling 29, kirlia 28; F chingling 34, gardevoir 33; M chimecho 41, gardevoir 40; R chimecho 45, gardevoir 44; C chimecho 51, gardevoir 50
catherine | Pokémon Ranger Catherine | Route 119 | 5 | Timer Ball 20 | 0 breloom 31; F breloom 35; M pikachu 40, breloom 40; R breloom 44, raichu 44; C breloom 49, raichu 49, excadrill 49
jackson | Pokémon Ranger Jackson | Route 119 | 5 | Timer Ball 20 | 0 seviper 29, vigoroth 29; F seviper 33, vigoroth 33; M seviper 40, slaking 40; R seviper 44, slaking 44; C seviper 49, unfezant 49, slaking 49
jael-kael | Brains & Brawn Jael & Kael | Route 119 | 5 | PP Max 5 | 0 kadabra 31, machoke 31; F kadabra 35, machoke 35; M kadabra 42, machoke 42; R alakazam 46, machamp 46; C alakazam 53, machamp 53
robert | Bird Keeper Robert | Route 120 | 5 | Full Restore 20 | 0 swablu 34; M altaria 41; R fearow 43, altaria 43; C fearow 47, altaria 48, staraptor 49
brandon | Bug Maniac Brandon | Route 120 | 5 | Net Ball 20 | 0 masquerain 34; M masquerain 39, pinsir 39; R masquerain 43, pinsir 43; C masquerain 47, kricketune 47, pinsir 47, vespiquen 47
gomez | Street Thug Gomez | Route 120 | 5 | Dusk Ball 20 | 0 cacturne 34; M cacturne 41; R murkrow 43, cacturne 43; C houndoom 48, cacturne 48, honchkrow 48
sharlene | Delinquent Sharlene | Route 120 | 5 | Dusk Ball 20 | 0 sharpedo 34; M sharpedo 41; R sharpedo 43, sneasel 43; C sharpedo 49, weavile 49
jessica | Beauty Jessica | Route 121 | 6 | Pearl 20 | 0 kecleon 32, seviper 34; M kecleon 38, seviper 40; R kecleon 42, seviper 44; C kecleon 47, seviper 48, krookodile 49
walter | Gentleman Walter | Route 121 | 6 | Nugget 15 | 0 manectric 35; M manectric 41; R manectric 45; C manectric 48, stoutland 50
valerie | Hex Maniac Valerie | Mt. Pyre | 6 | Dusk Stone 5 | 0 sableye 36; M sableye 41; R sableye 41, banette 42, misdreavus 43; C sableye 47, banette 48, mismagius 49
momo | Fairy Tale Girl Momo | Mt. Pyre | 6 | Shiny Stone 5 | 0 jigglypuff 35; M wigglytuff 40; R wigglytuff 42, clefairy 42; C wigglytuff 48, clefable 48
cameron | Psychic Cameron | Route 123 | 6 | Calcium 15 | 0 kadabra 34, solrock 36; M solrock 40, alakazam 42; R exeggcute 42, solrock 43, alakazam 44; C solrock 49, exeggutor 50, alakazam 51
rita-sam | Sis & Bro Rita & Sam | Route 124 | 6 | Big Pearl 15 | 0 pelipper 39, whiscash 38; M pelipper 41, whiscash 39; R pelipper 45, whiscash 44; C pelipper 51, whiscash 50
jenny | Swimmer Jenny | Route 124 | 6 | Pearl 20 | 0 luvdisc 39; R luvdisc 45; C luvdisc 49, alomomola 49
ernest | Sailor Ernest | Route 125 | 6 | Dive Ball 20 | 0 wailmer 36, tentacruel 36, machoke 36; R tentacruel 42, machoke 42, wailord 42; C tentacruel 48, wailord 48, machamp 48
kylan | Scuba Diver Kylan | Route 124, underwater | 7 | Heart Scale 10 | 0 seadra 41; R seadra 45; C kingler 49, kingdra 49
arzu | Free Diver Arzu | Route 124, underwater | 7 | Heart Scale 10 | 0 clamperl 39, clamperl 39; R huntail 43, gorebyss 43; C huntail 48, gorebyss 48, cloyster 48
isaiah | Triathlete Isaiah | Route 128 | 7 | Zinc 15 | 0 starmie 36; M starmie 41; R starmie 45; C floatzel 49, starmie 49
nicolas | Dragon Tamer Nicolas | Meteor Falls | 8 | Full Restore 20 | 0 flygon 47; C noivern 50, druddigon 50, flygon 50
john-jay | Old Couple John & Jay | Meteor Falls | 8 | PP Max 5 | 0 medicham 47, hariyama 47; C medicham 58, hariyama 58
jude-rory | Ace Duo Jude & Rory | Victory Road | 8 | PP Max 5 | 0 armaldo 47, cradily 47; C armaldo 56, cradily 56
wally-1 | Wally (first rematch) | Battle Resort | d5 | | Z altaria 64, delcatty 64, roserade 64, magnezone 64, gallade 66
wally-2 | Wally (every one after) | Battle Resort | d5 | Ability Capsule 1 | Z roserade 79, talonflame 79, azumarill 79, magnezone 79, garchomp 79, gallade 81
'''
DOUBLES = 'amy-liv anna-meg gabby-ty lois-hal scall-ion jael-kael rita-sam john-jay jude-rory'.split()

# Trainers whose Pokémon have hand-picked moves on Serebii: (trainer, species, level) -> moves.
CUSTOM = {}
def custom(who, text):
    for line in text.strip().split('\n'):
        k, lvs, mv = line.strip().split(' ', 2)
        for lv in lvs.split('/'):
            CUSTOM[who, k, int(lv)] = [m.strip().lower().replace(' ', '-') for m in mv.split(',')]
custom('dusty', '''baltoy 24/27/32 Ancient Power, Power Trick, Psybeam, Mud Slap
  sandslash 26/27/32 Dig, Crush Claw, Sand Tomb, Poison Sting''')
custom('elliot', 'magikarp 10/12 Splash, Tackle, Flail')
custom('ricky', '''zigzagoon 14 Sand Attack, Headbutt, Baby Doll Eyes, Surf
  linoone 26 Sand Attack, Headbutt, Tail Whip, Surf
  linoone 33/40 Sand Attack, Slash, Tail Whip, Surf
  linoone 50 Sand Attack, Slash, Play Rough, Surf''')
custom('lao', '''koffing 16/22/29 Poison Gas, Tackle, Smog, Self Destruct
  koffing 17/18/23/24/30/31 Poison Gas, Tackle, Smog
  weezing 40/46/47 Assurance, Double Hit, Sludge Bomb, Explosion
  weezing 41/42/48 Assurance, Double Hit, Sludge Bomb''')
custom('madeline', '''numel 22/27/31 Lava Plume, Amnesia, Magnitude, Sunny Day
  staryu 31 Minimize, Bubble Beam, Psywave, Rain Dance
  spheal 31 Body Slam, Brine, Ice Ball, Hail
  starmie 42/48 Psychic, Surf, Confuse Ray, Rain Dance
  sealeo 42 Blizzard, Body Slam, Brine, Hail
  walrein 48 Blizzard, Body Slam, Brine, Hail
  camerupt 42 Lava Plume, Take Down, Earthquake, Sunny Day
  camerupt 48 Lava Plume, Solar Beam, Earthquake, Sunny Day''')

custom('wally-1', '''altaria 64 Aerial Ace, Safeguard, Dragon Pulse, Cotton Guard
  delcatty 64 Sing, Disarming Voice, Charm, Feint Attack
  roserade 64 Synthesis, Leech Seed, Petal Blizzard, Toxic
  magnezone 64 Screech, Discharge, Tri Attack, Flash Cannon
  gallade 66 Psycho Cut, Close Combat, Slash, Swords Dance''')
custom('wally-2', '''roserade 79 Shadow Ball, Leech Seed, Petal Blizzard, Poison Jab
  talonflame 79 Brave Bird, Flare Blitz, Steel Wing, Tailwind
  azumarill 79 Aqua Jet, Play Rough, Aqua Tail, Iron Tail
  magnezone 79 Thunder Wave, Discharge, Reflect, Flash Cannon
  garchomp 79 Dragon Claw, Crunch, Earthquake, Stone Edge
  gallade 81 Psycho Cut, Close Combat, Leaf Blade, Swords Dance''')
# Wally is the only one whose Pokémon hold items, and his abilities are listed (Serebii).
HELD = {('wally-1', 'gallade'): ('steadfast', 'galladite'), ('wally-1', 'magnezone'): ('sturdy', ''), ('wally-2', 'gallade'): ('steadfast', 'galladite'), ('wally-2', 'talonflame'): ('gale-wings', 'life-orb'),
        ('wally-2', 'azumarill'): ('huge-power', 'assault-vest'), ('wally-2', 'magnezone'): ('sturdy', 'air-balloon'), ('wally-2', 'garchomp'): ('rough-skin', 'rocky-helmet'), ('wally-2', 'roserade'): ('poison-point', 'bright-powder')}


def rows(f):
    with open(os.path.join(CSV, f + '.csv'), encoding='utf-8', newline='') as fh:
        return list(csv.DictReader(fh))

VG = '16'  # Omega Ruby and Alpha Sapphire
species = {r['identifier']: r['id'] for r in rows('pokemon_species')}
moves = {r['id']: r for r in rows('moves')}
types = {r['id']: r['identifier'] for r in rows('types')}
name_of = {r['move_id']: r['name'].replace("'", '’') for r in rows('move_names') if r['local_language_id'] == '9'}
ids = {r['identifier']: i for i, r in moves.items()}
learn = defaultdict(list)
with open(os.path.join(CSV, 'pokemon_moves.csv')) as fh:
    for r in csv.DictReader(fh):
        if r['version_group_id'] == VG and r['pokemon_move_method_id'] == '1':
            learn[r['pokemon_id']].append((int(r['level']), int(r['order'] or 0), moves[r['move_id']]['identifier']))
own = defaultdict(list)
abil = {r['id']: r['identifier'] for r in rows('abilities')}
for r in rows('pokemon_abilities'):
    if r['is_hidden'] == '0':
        own[r['pokemon_id']].append(abil[r['ability_id']])


def last_four(k, lv):
    out = []
    for at, _, m in sorted(learn[species[k]], key=lambda x: x[:2]):
        if 0 < at <= lv:
            if m in out:
                out.remove(m)
            out.append(m)
    return out[-4:]


def game_block(f, name):
    s = open(OUT + f, encoding='utf-8').read()
    return json.loads(re.search(r'^const ' + name + r'=(\{.*\});$', s, re.M).group(1))

have = game_block('omega-ruby.js', 'MOVES')
dex = game_block('omega-ruby.js', 'DEX')
known = {**{k: v[:4] for k, v in game_block('x.js', 'LMOVES').items()}, **{k: v[:4] for k, v in game_block('omega-ruby.js', 'LMOVES').items()}, **game_block('x.js', 'MOVES')}
used, unused, out, extra = set(), set(CUSTOM), [], {}
for line in DATA.strip().split('\n'):
    tid, who, at, o, gift, teams = [x.strip() for x in line.split('|')]
    t = {'id': tid, 'who': who, 'at': at, 'o': o}
    if gift:
        t['gift'], t['pc'] = gift.rsplit(' ', 1)[0], int(gift.rsplit(' ', 1)[1])
    if tid in DOUBLES:
        t['two'] = 1
    t['teams'] = []
    for x in teams.split(';'):
        when, rest = x.strip().split(' ', 1)
        mons = []
        for y in rest.split(','):
            k, lv = y.split()
            assert k in dex, k
            m = CUSTOM.get((tid, k, int(lv))) or last_four(k, int(lv))
            unused.discard((tid, k, int(lv)))
            assert 1 <= len(m) <= 4 and all(v in ids for v in m), (tid, k, m)
            used.update(m)
            ab = own[species[k]]
            a, i = HELD.get((tid, k), (ab[0] if len(ab) == 1 else '', ''))
            mons.append({'k': k, 'l': int(lv), 'm': m, **({'a': a} if a else {}), **({'i': i} if i else {})})
        t['teams'].append({'s': STAGE[when], 'mons': mons})
    out.append(t)
assert not unused, unused
for m in sorted(used - set(have)):
    r = moves[ids[m]]
    if m in known:
        extra[m] = known[m]
    else:
        cat = {'1': 's', '2': 'p', '3': 's'}[r['damage_class_id']]
        if r['damage_class_id'] != '1':
            print('check by hand (value may be from a later game):', m, r['power'])
        extra[m] = [name_of[ids[m]], types[r['type_id']], cat, int(r['power'] or 0) if r['damage_class_id'] != '1' else 0]
dump = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
with open(OUT + 'hoenn-rematches.js', 'w', encoding='utf-8') as fh:
    fh.write("""/* The trainers of Omega Ruby and Alpha Sapphire who battle you again (Trainer’s Eye), and the team each one has after each badge.
 * Generated by tools/nuzlocke/rematches.py; change it there. Loads after omega-ruby.js and before alpha-sapphire.js, which copies it.
 * teams: s = the stage (see STAGES) that brings this team, '' = the very first battle. a = ability, only where it is certain. i = held item. */
(() => {
const MOVES=%s;
const LIST=%s;
const OR = window.NUZLOCKE_GAMES['omega-ruby'];
OR.data.MOVES = { ...MOVES, ...OR.data.MOVES };
OR.rematches = LIST;
})();
""" % (dump(extra), dump(out)))
print(len(out), 'trainers,', sum(len(t['teams']) for t in out), 'teams,', len(extra), 'extra moves')
