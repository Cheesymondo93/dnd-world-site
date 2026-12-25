"""Pokémon Ruby. Encounters: PokeAPI. Battles: pret/pokeruby. Order: Bulbapedia's Ruby and Sapphire walkthrough, checked against the
badge checks and scripts in pret/pokeruby. The places are Emerald's Hoenn, without the corners that only Emerald added."""
import copy
import emerald
from emerald import METHODS, SPECIAL, EVO_TEXT, CONDS, DEXMAX  # noqa: F401
from pret import ruby_party, by_starter

ID, VERSION = 'ruby', 'ruby'
STAGES = ['', '1', '2', '3', 'evil1', '4', '5', 'wi', '6', 'hide', '7', 'evil2', '8', 'ca', 'dlc']
GATES = {'old-rod': '1', 'mach-bike': '2', 'smash': '3', 'goggles': '4', 'surf': '5', 'good-rod': '5', 'super-rod': 'hide', 'dive': '7', 'waterfall': '8'}
TITLES = {
    'ch4': ('Around Mt. Chimney', 'Ash, a stolen meteorite and a very hot Gym'), 'ch6': ('Mt. Pyre, Lilycove & Mossdeep', 'Ghosts, a Safari and a secret hideout'),
    'ch7': ('Into the deep', 'Dive, the Seafloor Cavern and something very old waking up'), 'after': ('After the credits', 'New corners of Hoenn, once you’re Champion'),
}
STAGE = {'max1': 'evil1', 'shelly1': 'wi', 'matt': 'hide', 'max3': '7', 'archie': 'evil2'}
GONE = {'mirage-tower', 'magma-hideout', 'safari-extension', 'desert-underpass', 'artisan-cave', 'altering-cave'}


def _areas(text):
    rows = [[x.strip() for x in l.split('|')] for l in text.strip().splitlines()]
    return [[r[0], r[1], STAGE.get(r[2], r[2]), *r[3:]] for r in rows if r[0] not in GONE]


CHAPTERS, _sky = [], None
for _c in copy.deepcopy(emerald.CHAPTERS):
    _rows = _areas(_c['areas'])
    for _r in _rows:
        if _r[0] == 'sky-pillar': _sky = [*_r[:2], 'ca', *_r[3:]]  # the tower only opens to Champions here
    _rows = [r for r in _rows if r[0] != 'sky-pillar']
    if _c['id'] == 'after': _rows.insert(0, _sky)
    _c['t'], _c['s'] = TITLES.get(_c['id'], (_c['t'], _c['s']))
    _c['areas'] = '\n'.join(' | '.join(r) for r in _rows)
    CHAPTERS.append(_c)

MAGMA = {'team': 'Magma', 'leader': 'Maxie', 'a': 'Tabitha', 'b': 'Courtney', 'files': {'chimney': 'MAXIE_3', 'chimney-admin': 'TABITHA_2', 'wi': 'COURTNEY_1', 'hide': 'TABITHA_1', 'sea-admin': 'COURTNEY_2', 'sea': 'MAXIE_2'}}
AQUA = {'team': 'Aqua', 'leader': 'Archie', 'a': 'Matt', 'b': 'Shelly', 'files': {'chimney': 'ARCHIE_3', 'chimney-admin': 'MATT_2', 'wi': 'SHELLY_1', 'hide': 'MATT_1', 'sea-admin': 'SHELLY_2', 'sea': 'ARCHIE_2'}}


def battles(pret, dex, foe=MAGMA):
    T = lambda n: ruby_party(pret, n)
    E = lambda k: T(foe['files'][k])
    # the numbers follow the player's starter: Treecko, Torchic, Mudkip
    R = lambda *n: by_starter({t: T(f'BRENDAN_{x}') for t, x in zip(('grass', 'fire', 'water'), n)})
    B = lambda id, who, at, kind, ch, mons, major=0, type='', badge='': {'id': id, 'who': who, 'at': at, 'kind': kind, 'major': major, 'ch': ch, 'type': type, **({'badge': badge} if badge else {}), 'mons': mons}
    G = lambda n, who, at, type, badge, ch: B(n, 'Gym Leader ' + who, at, 'gym', ch, T(who.upper()), 1, type, badge + ' Badge')
    team, lead, a, b = (foe[k] for k in ('team', 'leader', 'a', 'b'))
    return [
        B('r1', '{rival}', 'Route 103', 'rival', 'ch1', R(4, 7, 1)),
        G('1', 'Roxanne', 'Rustboro Gym', 'rock', 'Stone', 'ch1'),
        G('2', 'Brawly', 'Dewford Gym', 'fighting', 'Knuckle', 'ch2'),
        B('r2', '{rival}', 'Route 110', 'rival', 'ch3', R(5, 8, 2)),
        B('w1', 'Wally', 'outside Mauville Gym', 'rival', 'ch3', T('WALLY_2')),
        G('3', 'Wattson', 'Mauville Gym', 'electric', 'Dynamo', 'ch3'),
        B('adm1', f'{team} Admin {a}', 'the summit of Mt. Chimney', 'boss', 'ch4', E('chimney-admin')),
        B('evil1', f'{team} Leader {lead}', 'the summit of Mt. Chimney', 'boss', 'ch4', E('chimney'), 1),
        G('4', 'Flannery', 'Lavaridge Gym', 'fire', 'Heat', 'ch4'),
        G('5', 'Norman', 'Petalburg Gym (your dad!)', 'normal', 'Balance', 'ch4'),
        B('wi', f'{team} Admin {b}', 'the Weather Institute, Route 119', 'boss', 'ch5', E('wi'), 1),
        B('r3', '{rival}', 'Route 119', 'rival', 'ch5', R(6, 9, 3)),
        G('6', 'Winona', 'Fortree Gym', 'flying', 'Feather', 'ch5'),
        B('r4', '{rival}', 'Lilycove City', 'rival', 'ch6', R('LILYCOVE_TREECKO', 'LILYCOVE_TORCHIC', 'LILYCOVE_MUDKIP')),
        B('hide', f'{team} Admin {a}', f'the {team} Hideout, Lilycove', 'boss', 'ch6', E('hide'), 1),
        B('7', 'Gym Leaders Tate & Liza', 'Mossdeep Gym (a double battle)', 'gym', 'ch6', T('TATE_AND_LIZA'), 1, 'psychic', 'Mind Badge'),
        B('adm2', f'{team} Admin {b}', 'Seafloor Cavern', 'boss', 'ch7', E('sea-admin')),
        B('evil2', f'{team} Leader {lead}', 'Seafloor Cavern', 'boss', 'ch7', E('sea'), 1),
        G('8', 'Wallace', 'Sootopolis Gym', 'water', 'Rain', 'ch7'),
        B('w2', 'Wally', 'Victory Road', 'rival', 'ch8', T('WALLY_1'), 1),
        B('e1', 'Sidney', 'the Pokémon League', 'cup', 'ch8', T('SIDNEY'), 1, 'dark'),
        B('e2', 'Phoebe', 'the Pokémon League', 'cup', 'ch8', T('PHOEBE'), 1, 'ghost'),
        B('e3', 'Glacia', 'the Pokémon League', 'cup', 'ch8', T('GLACIA'), 1, 'ice'),
        B('e4', 'Drake', 'the Pokémon League', 'cup', 'ch8', T('DRAKE'), 1, 'dragon'),
        B('ca', 'Champion Steven', 'the Pokémon League', 'champion', 'ch8', T('STEVEN'), 1, 'steel'),
    ]
