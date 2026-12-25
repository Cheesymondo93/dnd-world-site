"""Wild Pokémon from altissimo1/altissimo1.github.io, for the games PokeAPI has no encounters for.
Clone it and set ALTISSIMO to the folder. bdsp() gives the same object as pokeapi.Encounters, so the configs look the same."""
import glob, html, json, os, re, unicodedata
from collections import defaultdict
from pokeapi import Encounters

ROOT = os.environ.get('ALTISSIMO', '/home/user/altissimo1/altissimo1.github.io')


def text(s):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s))).strip()


def norm(s):
    return re.sub(r'[^a-z0-9♀♂]', '', unicodedata.normalize('NFKD', s.lower()).encode('ascii', 'ignore').decode() + ''.join(c for c in s if c in '♀♂'))


class Names:
    def __init__(self, dex):
        self.by = {norm(n): dex.key[i] for i, n in dex.name.items() if i in dex.key}

    def __call__(self, s):
        return self.by[norm(re.sub(r'\(.*?\)', '', s))]


def bdsp(dex, conds, game):
    """game: 'Brilliant Diamond' or 'Shining Pearl'. Places are named like PokeAPI's, 'location/area'."""
    enc, key = Encounters(dex, conds), Names(dex)
    cv = {r['identifier']: r['encounter_condition_id'] for r in dex.rows('encounter_condition_values')}
    names = {'morning': 'time-morning', 'day': 'time-day', 'night': 'time-night', 'swarm': 'swarm-yes', 'no-swarm': 'swarm-no', 'pokeradar': 'radar-on', 'no-pokeradar': 'radar-off'}
    enc.at = defaultdict(lambda: defaultdict(list))
    for f in sorted(glob.glob(os.path.join(ROOT, 'Main-Series/javascript/BDSP/*.js'))):
        s = open(f, encoding='utf-8').read()
        if 'window.BDSP_DATA' not in s: continue
        data = json.JSONDecoder().raw_decode(s[s.index('{'):])[0]['encounters']
        place = os.path.basename(f)[:-3].replace('_', '/', 1)
        if '/' not in place: place += '/'
        rods = data.get('fishing') or {}
        for meth, slots in [('walk', data.get('walking')), ('surf', data.get('surfing')), *((r + '-rod', rods.get(r)) for r in ('old', 'good', 'super'))]:
            for slot in slots or []:
                for o in slot['options']:
                    if game not in o['games']: continue
                    need = defaultdict(set)
                    for c in o['conditions']: need[cv[names[c]]].add(names[c])
                    lv = [int(x) for x in str(o['level']).split('-')]
                    enc.at[place][meth].append((key(o['name']), lv[0], lv[-1], slot['rate'], need))
    return enc


def underground(dex, game):
    """{hideaway id: {when: [species]}}, when being the page's own headings, such as 'After obtaining TM96 Strength'."""
    key, out = Names(dex), {}
    s = open(os.path.join(ROOT, 'Main-Series/Sinnoh-Locations/grand-underground.html'), encoding='utf-8').read()
    for part in re.split(r'<h3 id="', s)[1:]:
        cave = out.setdefault(part.split('"')[0], {})
        for head, body in re.findall(r'<h4>(.*?)</h4>(.*?)(?=<h4>|\Z)', part, re.S):
            if head == 'Items': continue
            ks, mine = [], 'brilliantdiamond-' if game == 'Brilliant Diamond' else 'shiningpearl-'
            for row in re.findall(r'<tr.*?</tr>', body, re.S):
                if re.search(r'"(brilliantdiamond|shiningpearl)-', row) and mine not in row: continue
                for cell in re.findall(r'<td[^>]*>(.*?)</td>', row, re.S):
                    n = text(cell)
                    if '<img' in cell or not n or n[0].isdigit() or n in ('BD', 'SP', 'N/A'): continue
                    if '(' in n and game not in n: continue
                    k = key(n)
                    if k not in ks: ks.append(k)
            if ks: cave[head] = ks
    return out


def add_underground(enc, dex, game, methods):
    """Files the hideaways under 'underground/<hideaway>', one method for each heading: methods = {heading: method}."""
    for cave, heads in underground(dex, game).items():
        for head, ks in heads.items():
            enc.at['underground/' + cave][methods[head]] = [(k, 16, 63, 1, {}) for k in ks]


# Floors that share one page in the Let's Go data: PokeAPI area -> the page's own file
LGPE_FILES = {'mt-moon/b1f': 'mt-moon_1f', 'pokemon-tower/4f': 'pokemon-tower-4', 'pokemon-mansion/2f': 'pokemon-mansion_1f', 'pokemon-mansion/3f': 'pokemon-mansion_1f',
              'seafoam-islands/b1f': 'seafoam-islands_1f', 'seafoam-islands/b2f': 'seafoam-islands_1f', 'seafoam-islands/b3f': 'seafoam-islands_b4f',
              'kanto-victory-road-1/2f': 'victory-road_1f', 'kanto-victory-road-1/3f': 'victory-road_1f', 'cerulean-cave/b1f': 'cerulean-cave_1f',
              'kanto-route-2/south-towards-viridian-city': 'route-2_south', 'kanto-route-2/north-towards-pewter-city': 'route-2_north', 'kanto-sea-route-20/': 'route-20_east'}


def lgpe(dex, conds, game):
    """game: 'Pikachu' or 'Eevee'. PokeAPI knows who lives where in Let's Go but not how often you meet them, so the rates come
    from here. Where the two disagree about who lives there, PokeAPI's list stays and the rates are left out."""
    enc, key = Encounters(dex, conds), Names(dex)
    kinds = {'overworld': 'normal', 'overworld-water': 'water'}
    for place, methods in enc.at.items():
        f = LGPE_FILES.get(place, re.sub(r'^kanto-(sea-)?|/$', '', place).replace('/', '_'))
        path = os.path.join(ROOT, 'Main-Series/javascript/LGPE', f + '.js')
        if not os.path.exists(path): continue
        s = open(path, encoding='utf-8').read()
        data = json.JSONDecoder().raw_decode(s[s.index('{'):])[0]['encounters']
        for method, kind in kinds.items():
            if method not in methods: continue
            rates = {key(o['name']): o['rate'] for o in data.get(kind, []) if game in o['games'] and o['rate']}
            mine = {r[0] for r in methods[method]}
            if set(rates) != mine:
                print('no rates for', place, method, 'only PokeAPI:', mine - set(rates), 'only Altissimo:', set(rates) - mine)
                continue
            methods[method] = [(k, lo, hi, rates[k], need) for k, lo, hi, _, need in methods[method]]
    for place in list(enc.at):  # the same few Pokémon fly over every route, so they get one place of their own
        for method in ('overworld-flying', 'overworld-flying-special'):
            for row in enc.at[place].pop(method, []):
                if row[0] not in [r[0] for r in enc.at['sky/']['sky']]: enc.at['sky/']['sky'].append(row)
    return enc
