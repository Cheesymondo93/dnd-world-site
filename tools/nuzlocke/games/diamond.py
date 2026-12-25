"""Pokémon Diamond. Encounters: PokeAPI. Battles: pret/pokediamond. Order: Bulbapedia's and PokéDream's Diamond and Pearl
walkthroughs, checked against the badge checks in pret/pokediamond. The places are Platinum's Sinnoh in a different order: Maylene
comes third, Wake fourth and Fantina fifth, Surf needs the Relic Badge, and there is no Distortion World."""
import copy
import platinum
from platinum import METHODS, MIX, SPECIAL, EVO_TEXT, CONDS, DEXMAX  # noqa: F401
from pret import dp_party, by_starter

ID, VERSION = 'diamond', 'diamond'
STAGES = ['', '1', 'mars1', '2', 'jup1', '3', '4', '5', '6', 'mars2', '7', 'cy2', '8', 'ca', 'dlc']
GATES = {**platinum.GATES, 'good-rod': 'jup1', 'surf': '5', 'potion': '4'}
STAGE = {'3': 'jup1', '4': '3', '5': '4', 'cy1': '5', 'cy3': 'cy2'}
TITLES = {
    'ch3': ('Under Mt. Coronet to Hearthome', 'Cycling Road, the great mountain and a Gym with nobody home'),
    'ch6': ('Celestic, Hearthome again & Canalave', 'Old legends, a ghostly Gym, and at last the sea'),
    'ch8': ('Spear Pillar to Sunyshore', 'The top of the world, and the one who made it'),
}
LATE = ('sendoff-spring', 'turnback-cave')  # their path only appears with the National Pokédex

CHAPTERS, _late = [], []
for _c in copy.deepcopy(platinum.CHAPTERS):
    _rows = [[x.strip() for x in l.split('|')] for l in _c['areas'].strip().splitlines()]
    for _r in _rows: _r[2] = STAGE.get(_r[2], _r[2])
    _late += [[*r[:2], 'ca', *r[3:]] for r in _rows if r[0] in LATE]
    _rows = [r for r in _rows if r[0] not in LATE]
    if _c['id'] == 'after': _rows = _late + _rows
    _c['t'], _c['s'] = TITLES.get(_c['id'], (_c['t'], _c['s']))
    _c['areas'] = '\n'.join(' | '.join(r) for r in _rows)
    if 'starter' in _c: _c['starter'] = {'n': 'Lake Verity (starter)', 'm': _c['starter']['m'], 'l': 'From the briefcase left behind at Lake Verity'}
    CHAPTERS.append(_c)


def battles(pret, dex):
    T = lambda i: dp_party(pret, i)
    R = lambda i: by_starter({t: T(i + n) for n, t in enumerate(('water', 'grass', 'fire'))})  # Barry with Turtwig, Chimchar, Piplup
    B = lambda id, who, at, kind, ch, mons, major=0, type='', badge='': {'id': id, 'who': who, 'at': at, 'kind': kind, 'major': major, 'ch': ch, 'type': type, **({'badge': badge} if badge else {}), 'mons': mons}
    G = lambda n, who, city, i, type, badge, ch: B(n, 'Gym Leader ' + who, city + ' Gym', 'gym', ch, T(i), 1, type, badge + ' Badge')
    return [
        B('r2', 'Barry', 'Route 203', 'rival', 'ch1', R(247)),
        G('1', 'Roark', 'Oreburgh', 246, 'rock', 'Coal', 'ch1'),
        B('mars1', 'Commander Mars', 'Valley Windworks', 'boss', 'ch2', T(295), 1),
        G('2', 'Gardenia', 'Eterna', 315, 'grass', 'Forest', 'ch2'),
        B('jup1', 'Commander Jupiter', 'the Team Galactic Eterna Building', 'boss', 'ch2', T(406), 1),
        B('r3', 'Barry', 'Hearthome City, by the Route 209 gate', 'rival', 'ch4', R(470)),
        G('3', 'Maylene', 'Veilstone', 317, 'fighting', 'Cobble', 'ch4'),
        G('4', 'Crasher Wake', 'Pastoria', 316, 'water', 'Fen', 'ch5'),
        B('r4', 'Barry', 'Pastoria City', 'rival', 'ch5', R(473)),
        G('5', 'Fantina', 'Hearthome', 318, 'ghost', 'Relic', 'ch6'),
        B('r5', 'Barry', 'Canalave City', 'rival', 'ch6', R(476)),
        G('6', 'Byron', 'Canalave', 250, 'steel', 'Mine', 'ch6'),
        B('sat1', 'Commander Saturn', 'the cavern at Lake Valor', 'boss', 'ch7', T(408), 1),
        B('mars2', 'Commander Mars', 'Lake Verity', 'boss', 'ch7', T(405), 1),
        G('7', 'Candice', 'Snowpoint', 319, 'ice', 'Icicle', 'ch7'),
        B('cy1', 'Cyrus', 'Galactic HQ, Veilstone City', 'boss', 'ch8', T(403), 1),
        B('sat2', 'Commander Saturn', 'Galactic HQ, Veilstone City', 'boss', 'ch8', T(409)),
        B('mars3', 'Commanders Mars & Jupiter', 'Spear Pillar (Barry fights beside you)', 'boss', 'ch8',
          [{**m, 'note': n} for n, i in (('Mars’s', 528), ('Jupiter’s', 407)) for m in T(i)], 1),
        B('cy2', 'Cyrus', 'Spear Pillar', 'boss', 'ch8', T(404), 1),
        G('8', 'Volkner', 'Sunyshore', 320, 'electric', 'Beacon', 'ch8'),
        B('r6', 'Barry', 'the Pokémon League entrance', 'rival', 'ch9', R(479)),
        B('e1', 'Aaron', 'the Pokémon League', 'cup', 'ch9', T(261), 1, 'bug'),
        B('e2', 'Bertha', 'the Pokémon League', 'cup', 'ch9', T(262), 1, 'ground'),
        B('e3', 'Flint', 'the Pokémon League', 'cup', 'ch9', T(263), 1, 'fire'),
        B('e4', 'Lucian', 'the Pokémon League', 'cup', 'ch9', T(264), 1, 'psychic'),
        B('ca', 'Champion Cynthia', 'the Pokémon League', 'champion', 'ch9', T(267), 1),
        B('p1', 'Barry', 'the Fight Area', 'rival', 'after', R(837)),
    ]
