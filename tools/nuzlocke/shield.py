"""Pokémon Shield's tables, made from Pokémon Sword's.

Sword's file predates build_game.py and has its own layout (weather tables, Wild Area zones), so Shield starts from it:
each encounter table is matched to the PokeAPI table it came from, and replaced by Shield's table if the two versions differ.
PokeAPI has no expansion pass encounters, so those areas come from domtronn/nuzlocke.data's routes/sh.txt.

    POKEAPI=/path/to/pokeapi python3 shield.py /path/to/nuzlocke.data > /tmp/shield-tables.js
"""
import collections, csv, json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.join(HERE, '../../assets/nuzlocke/')
CSV = os.path.join(os.environ['POKEAPI'], 'data/v2/csv/')
SWORD, SHIELD = '33', '34'
WEATHER = dict(zip('normal overcast raining thunderstorm intense-sun snowing snowstorm sandstorm fog'.split(), 'cortsnbdf'))
FORMS = {'morpeko-full-belly': 'morpeko', 'eiscue-ice': 'eiscue', 'mimikyu-disguised': 'mimikyu', 'aegislash-shield': 'aegislash',
         'wishiwashi-solo': 'wishiwashi', 'darmanitan-galar-standard': 'darmanitan-galar', 'toxtricity-amped': 'toxtricity',
         'mimejr': 'mime-jr', 'slowbrow-galar': 'slowbro-galar', 'nidoranf': 'nidoran-f', 'nidoranm': 'nidoran-m'}
SUFFIXES = ('-male', '-female', '-average', '-small', '-large', '-super', '-red-striped', '-blue-striped')
# Fixed encounters whose lists are written per zone in Sword's file, not per table
STRONG = {'shiftry': 'ludicolo', 'kommo-o': 'tyranitar'}
# PokeAPI only has one of the two walking tables in these places; these are Pokémon Database's rates for Shield
SECOND = {('galar-mine', '❗'): {'rolycoly': 30, 'roggenrola': 30, 'diglett': 15, 'drilbur': 10, 'woobat': 10, 'timburr': 5},
          ('galar-mine-no-2', '❗'): {'wimpod': 20, 'noibat': 20, 'chewtle': 20, 'croagunk': 15, 'shuckle': 10, 'shellos': 10, 'stunfisk-galar': 5},
          ('glimwood-tangle', '👀'): {'morgrem': 20, 'shiinotic': 20, 'sinistea': 11, 'ponyta-galar': 10, 'hattrem': 10, 'phantump': 10, 'spritzee': 10,
                                     'indeedee': 5, 'oranguru': 4}}
# These leaders keep Sword's battle ids, because stages, gates and saved diaries are keyed on them
LEADERS = {'4a': ('4b', 'Gym Leader Allister', 'ghost'), '6a': ('6b', 'Gym Leader Melony', 'ice'), 'e5a': ('e5b', 'Allister', 'ghost'),
           'kl1': ('av1', 'Avery', 'psychic'), 'kl2': ('av2', 'Avery', 'psychic'), 'kl3': ('av3', 'Avery', 'psychic')}
BADGES = {'Fighting Badge': 'Ghost Badge', 'Rock Badge': 'Ice Badge'}


def rows(name):
    with open(CSV + name + '.csv', encoding='utf-8') as f:
        return list(csv.DictReader(f))


def names(table):
    return {r['id']: r['identifier'] for r in rows(table)}


def mon(name):
    if name in FORMS:
        return FORMS[name]
    if name.endswith('galar') and '-' not in name:
        return name[:-5] + '-galar'
    for s in SUFFIXES:
        if name.endswith(s):
            return name[:-len(s)]
    return name


def tables():
    """{version: {(place, method): [(Pokémon, rate, lowest level, highest level, weather)]}} before the Hall of Fame."""
    pokemon, places, methods, values = names('pokemon'), names('locations'), names('encounter_methods'), names('encounter_condition_values')
    areas, slots = {a['id']: a for a in rows('location_areas')}, {s['id']: s for s in rows('encounter_slots')}
    conditions = collections.defaultdict(list)
    for r in rows('encounter_condition_value_map'):
        conditions[r['encounter_id']].append(values[r['encounter_condition_value_id']])
    out = {SWORD: collections.OrderedDict(), SHIELD: collections.OrderedDict()}
    for e in rows('encounters'):
        c = conditions[e['id']]
        if e['version_id'] not in out or 'story-progress-hall-of-fame' in c:
            continue
        area, slot = areas[e['location_area_id']], slots[e['encounter_slot_id']]
        weather = ''.join(WEATHER[x[8:]] for x in c if x.startswith('weather-'))
        out[e['version_id']].setdefault((places[area['location_id']] + '/' + area['identifier'], methods[slot['encounter_method_id']]), []).append(
            (mon(pokemon[e['pokemon_id']]), int(slot['rarity']), int(e['min_level']), int(e['max_level']), weather))
    return out


def rates(found):
    total = collections.OrderedDict()
    for name, rate, *_ in found:
        total[name] = total.get(name, 0) + rate
    return dict(sorted(total.items(), key=lambda t: -t[1]))


def by_weather(found):
    kinds = [w for w in 'cortsnbdf' if any(w == r[4] for r in found)]
    return {w: rates([r for r in found if r[4] == w]) for w in kinds} if len(kinds) > 1 else None


def levels(found):
    lo, hi = min(r[2] for r in found), max(r[3] for r in found)
    return str(lo) if lo == hi else f'{lo}-{hi}'


def likeness(group, found):
    """How closely a table in Sword's file matches one of PokeAPI's: 1 is the same."""
    a, b = group.get('wr') or {'': group['r']}, by_weather(found) or {'': rates(found)}
    if set(a) != set(b):
        return 0
    same = sum(min(a[w].get(m, 0), b[w].get(m, 0)) for w in a for m in a[w])
    return same / max(sum(sum(t.values()) for t in a.values()), sum(sum(t.values()) for t in b.values()))


def place(key):
    return ('galar-' + key if key.startswith('route-') else key).replace('-s-', 's-')


def rewrite(group, found):
    group = {k: v for k, v in group.items() if k not in ('wx', 'wr', 'r')}
    group['lv'], wr = levels(found), by_weather(found)
    if wr:
        group['k'] = list(dict.fromkeys(m for t in wr.values() for m in t))
        group['wx'], group['wr'] = {w: list(t) for w, t in wr.items()}, wr
    else:
        group['r'] = rates(found)
        group['k'] = list(group['r'])
    return group


def encounters(chapters, data):
    sword, shield = (tables()[v] for v in (SWORD, SHIELD))
    with open(data + '/routes/sh.txt', encoding='utf-8') as f:
        lists = dict(l.strip().split('|') for l in f if '|' in l and not l.startswith('--'))
    changed = 0
    for area in (a for c in chapters for a in c['a']):
        if 'g' not in area:  # an expansion pass area
            area['m'] = [mon(m) for m in lists[area['n']].split(',')]
            continue
        for i, group in enumerate(area['g']):
            if group['m'] == 'strong':
                group['k'] = [[STRONG.get(m, m), lv] for m, lv in group['k']]
            elif (area['k'], group.get('ic')) in SECOND:
                group['r'] = SECOND[area['k'], group['ic']]
                group['k'] = list(group['r'])
            elif 'r' in group or 'wr' in group:
                score, key = max((likeness(group, t), k) for k, t in sword.items() if k[0].split('/')[0] == place(area['k']))
                if group['k'] == ['solrock']:  # no weather in PokeAPI, one Pokémon in every weather here
                    area['g'][i] = json.loads(json.dumps(group).replace('solrock', 'lunatone'))
                elif score < .7:
                    print('check by hand:', area['k'], group['l'], round(score, 2), key, sword[key] == shield[key], file=sys.stderr)
                elif sword[key] != shield[key]:
                    area['g'][i] = rewrite(group, shield[key])
                    changed += 1
        seen = [m if isinstance(m, str) else m[0] for g in area['g'] for m in g['k']]
        area['m'] = list(dict.fromkeys(seen))
    for c in chapters:
        c['s'] = c['s'].replace('Fighting Badge', 'Ghost Badge').replace('Rock Badge', 'Ice Badge')
    print(changed, 'tables changed', file=sys.stderr)
    return chapters


def battles(sword, data):
    teams, team = {}, None
    with open(data + '/leagues/swsh.txt', encoding='utf-8') as f:
        for line in (l.strip() for l in f):
            if line.startswith('--'):
                team = teams.setdefault(line[2:].split('|')[0], [])
            elif '|' in line and not line.startswith('#'):
                name, level, moves, ability = line.split('|')[:4]
                name = mon(name.split('>')[-1])
                team.append({'k': name, 'l': int(level), 'm': moves.split(','), 'a': ability})
    for b in sword:
        if b['id'] in LEADERS:
            key, b['who'], b['type'] = LEADERS[b['id']]
            b['mons'] = teams[key]
            if 'badge' in b:
                b['badge'] = BADGES[b['badge']]
    # The data set lists Allister's first Yamask as the ordinary one; Galar's own form is the one with Wandering Spirit
    first = next(b for b in sword if b['id'] == '4a')['mons'][0]
    assert first['k'] == 'yamask' and first['a'] == 'wandering-spirit'
    first['k'] = 'yamask-galar'
    return sword


def new_moves(teams, known):
    moves, types = {r['identifier']: r for r in rows('moves')}, names('types')
    classes = {'1': 's', '2': 'p', '3': 's'}
    title = {r['move_id']: r['name'] for r in rows('move_names') if r['local_language_id'] == '9'}
    out = {}
    for m in sorted({m for b in teams for p in b['mons'] for m in p['m']} - set(known)):
        r = moves[m]
        out[m] = [title[r['id']], types[r['type_id']], classes[r['damage_class_id']], int(r['power'] or 0)]
    return out


if __name__ == '__main__':
    js = "global.window={};require('vm').runInThisContext(require('fs').readFileSync(process.argv[1],'utf8'));" \
         'process.stdout.write(JSON.stringify(window.NUZLOCKE_GAMES.sword.data))'
    sword = json.loads(subprocess.run(['node', '-e', js, ASSETS + 'sword.js'], check=True, capture_output=True, text=True).stdout)
    chapters = encounters(sword['CHAPTERS'], sys.argv[1])
    teams = battles(sword['BATTLES'], sys.argv[1])
    unknown = {m for c in chapters for a in c['a'] for m in a['m']} | {p['k'] for b in teams for p in b['mons']}
    assert not unknown - set(sword['DEX']), unknown - set(sword['DEX'])
    for name, value in (('CHAPTERS', chapters), ('BATTLES', teams), ('NEW_MOVES', new_moves(teams, sword['MOVES']))):
        print(f"const {name}={json.dumps(value, ensure_ascii=False, separators=(',', ':'))};")
