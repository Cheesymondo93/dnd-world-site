"""Level-up moves whose power varies (Magnitude, Gyro Ball...). PokeAPI gives them no power, so the game files' LEARN leaves them out.
Writes assets/nuzlocke/var-moves.js, which the page merges into LEARN and LMOVES. Power here is a usual value, only for comparing.
Run: python3 -I tools/nuzlocke/var_moves.py <folder with PokeAPI's moves.csv and pokemon_moves.csv>"""
import csv, json, os, sys
from collections import defaultdict
POWER = {'magnitude': 70, 'low-kick': 60, 'grass-knot': 60, 'gyro-ball': 60, 'heavy-slam': 70, 'heat-crash': 70, 'electro-ball': 60, 'flail': 40,
         'reversal': 40, 'punishment': 60, 'wring-out': 60, 'crush-grip': 60, 'return': 70, 'poltergeist': 110}
TYPES = {'1': 'normal', '2': 'fighting', '5': 'ground', '8': 'ghost', '9': 'steel', '10': 'fire', '12': 'grass', '13': 'electric', '17': 'dark'}
GROUPS = {'1': 'red blue', '2': 'yellow', '3': 'gold silver', '4': 'crystal', '5': 'ruby sapphire', '6': 'emerald', '7': 'firered leafgreen', '8': 'diamond pearl', '9': 'platinum',
          '10': 'heartgold soulsilver', '11': 'black white', '14': 'black-2 white-2', '15': 'x y', '16': 'omega-ruby alpha-sapphire', '17': 'sun moon', '18': 'ultra-sun ultra-moon',
          '19': 'lets-go-pikachu lets-go-eevee', '20': 'sword shield', '23': 'brilliant-diamond shining-pearl', '24': 'legends-arceus', '25': 'scarlet violet', '30': 'legends-za'}
rd = lambda f: csv.DictReader(open(os.path.join(sys.argv[1], f), encoding='utf-8', newline=''))
mv = {r['id']: r for r in rd('moves.csv') if r['identifier'] in POWER}
moves = {r['identifier']: [r['identifier'].replace('-', ' ').title(), TYPES[r['type_id']], 'p' if r['damage_class_id'] == '2' else 's', POWER[r['identifier']], int(r['accuracy'] or 100), 1] for r in mv.values()}
by = defaultdict(lambda: defaultdict(list))
for r in rd('pokemon_moves.csv'):
    if r['pokemon_move_method_id'] == '1' and r['move_id'] in mv and r['version_group_id'] in GROUPS:
        by[r['version_group_id']][int(r['pokemon_id'])].append(f"{mv[r['move_id']]['identifier']}:{r['level']}")
out = {'moves': moves, 'games': {g: v for v, gs in GROUPS.items() for g in gs.split() if v in by}, 'learn': {v: {p: ','.join(sorted(set(x))) for p, x in sorted(d.items())} for v, d in by.items()}}
here = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'assets', 'nuzlocke', 'var-moves.js')
open(here, 'w', encoding='utf-8').write('/* Made by tools/nuzlocke/var_moves.py from PokeAPI: level-up moves with no fixed power, by Pokémon number. */\nwindow.NUZLOCKE_VAR_MOVES = ' + json.dumps(out, separators=(',', ':')) + ';\n')
print({v: len(d) for v, d in by.items()})
