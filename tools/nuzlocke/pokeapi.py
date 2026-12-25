"""Reads PokeAPI's CSVs and turns them into the generated block at the top of a Nuzlocke diary game file.

Used by build_game.py. Everything is worked out for one version, with changes from later games undone."""
import csv, json, os, re, sys
from collections import OrderedDict, defaultdict

csv.field_size_limit(10**9)


class Dex:
    def __init__(self, folder, version, dexmax, region=None, extra=(), pokedex=None):
        """region: (suffix, 'Alolan', region id) when every wild Pokémon with a form from there has it, whatever PokeAPI says.
        extra: {pokemon identifier: name} for forms that need their own entry, such as a boss with other types.
        pokedex: name of a regional Pokédex, for games that don't know every Pokémon."""
        self.folder = folder
        rows = self.rows
        vs = {r['identifier']: r for r in rows('versions')}
        self.version = vs[version]['id']
        self.vg = vs[version]['version_group_id']
        groups = {r['id']: r for r in rows('version_groups')}
        self.order = {k: int(r['order']) for k, r in groups.items()}
        self.gen_of = {k: int(r['generation_id']) for k, r in groups.items()}
        self.gen = self.gen_of[self.vg]
        self.now = self.order[self.vg]
        self.dexmax = dexmax
        self.species = OrderedDict((r['id'], r) for r in rows('pokemon_species') if int(r['id']) <= dexmax)
        if pokedex:
            no = next(r['id'] for r in rows('pokedexes') if r['identifier'] == pokedex)
            here = {r['species_id'] for r in rows('pokemon_dex_numbers') if r['pokedex_id'] == no}
            self.species = OrderedDict((i, r) for i, r in self.species.items() if i in here)
        self.key = {i: r['identifier'] for i, r in self.species.items()}
        self.pid = {}  # species id -> default pokemon id
        self.sp_of = {}
        for r in rows('pokemon'):
            if r['species_id'] in self.species:
                self.sp_of[r['id']] = r['species_id']
                if r['is_default'] == '1':
                    self.pid[r['species_id']] = r['id']
        self.name = self.names('pokemon_species_names', 'pokemon_species_id')
        self.no = {i: int(i) for i in self.species}  # National Dex number
        self.region = region
        self.regional = set()
        by_id = {r['identifier']: r for r in rows('pokemon')}
        if region:
            for i, r in self.species.items():
                f = by_id.get(f"{r['identifier']}-{region[0]}")
                if f:
                    self.regional.add(i)
                    self.key[i], self.pid[i], self.name[i] = f['identifier'], f['id'], f'{region[1]} {self.name[i]}'
        for k, n in dict(extra).items():
            f = by_id[k]
            self.no[f['id']] = int(f['species_id'])
            self.species[f['id']] = {**self.species[f['species_id']], 'id': f['id'], 'identifier': k, 'evolves_from_species_id': ''}
            self.key[f['id']], self.pid[f['id']], self.name[f['id']] = k, f['id'], n
        self._types(); self._stats(); self._moves(); self._abilities(); self._evolutions()

    def rows(self, f):
        with open(os.path.join(self.folder, f + '.csv'), encoding='utf-8', newline='') as fh:
            return list(csv.DictReader(fh))

    def names(self, f, col):
        return {r[col]: r['name'].replace("'", '’') for r in self.rows(f) if r['local_language_id'] == '9'}

    def _past(self, f):
        """Rows of a *_past table that were still true in this generation: {pokemon: rows of the nearest generation}."""
        out = defaultdict(lambda: defaultdict(list))
        for r in self.rows(f):
            if int(r['generation_id']) >= self.gen:
                out[r['pokemon_id']][int(r['generation_id'])].append(r)
        return out

    def _types(self):
        self.tname = {r['id']: r['identifier'] for r in self.rows('types')}
        cur = defaultdict(list)
        for r in self.rows('pokemon_types'):
            cur[r['pokemon_id']].append((int(r['slot']), r['type_id']))
        for p, g in self._past('pokemon_types_past').items():
            cur[p] = [(int(r['slot']), r['type_id']) for r in g[min(g)]]
        self.types = {p: '/'.join(self.tname[t] for _, t in sorted(v)) for p, v in cur.items()}

    def _stats(self):
        cur = defaultdict(dict)
        for r in self.rows('pokemon_stats'):
            cur[r['pokemon_id']][r['stat_id']] = r['base_stat']
        for p, g in self._past('pokemon_stats_past').items():
            for gen in sorted(g, reverse=True):  # nearest generation last, so it wins
                for r in g[gen]:
                    cur[p][r['stat_id']] = r['base_stat']
        if self.gen == 1:  # one Special stat, listed under both
            for v in cur.values():
                if '9' in v: v['4'] = v['5'] = v['9']
        self.stats = {p: '/'.join(v[s] for s in '123456') for p, v in cur.items() if all(s in v for s in '123456')}

    def _moves(self):
        mv = {r['id']: r for r in self.rows('moves')}
        ch = defaultdict(list)
        for r in self.rows('move_changelog'):
            if self.order[r['changed_in_version_group_id']] > self.now:
                ch[r['move_id']].append(r)
        for m, rs in ch.items():  # each row holds the values from before that change; the earliest later change wins
            if m not in mv:
                continue
            for f in ('type_id', 'power', 'accuracy'):
                for r in sorted(rs, key=lambda r: self.order[r['changed_in_version_group_id']]):
                    if r[f]:
                        mv[m][f] = r[f]
                        break
        nm = self.names('move_names', 'move_id')
        special = {'fire', 'water', 'grass', 'electric', 'ice', 'psychic', 'dragon', 'dark'}
        self.move = {}
        for i, r in mv.items():
            if int(r['generation_id']) > self.gen:
                continue
            t = self.tname[r['type_id']]
            c = {'1': 's', '2': 'p', '3': 's'}[r['damage_class_id']]
            status = r['damage_class_id'] == '1'
            if self.gen < 4 and not status:
                c = 's' if t in special else 'p'  # before Diamond and Pearl the type decided
            self.move[r['identifier']] = {'id': i, 'n': nm.get(i, r['identifier']), 't': t, 'c': c, 'p': 0 if status else int(r['power'] or 0), 'a': int(r['accuracy'] or 100)}
        self.move_key = {v['id']: k for k, v in self.move.items()}
        lv = defaultdict(dict)
        with open(os.path.join(self.folder, 'pokemon_moves.csv'), encoding='utf-8', newline='') as fh:
            for r in csv.DictReader(fh):
                if r['version_group_id'] == self.vg and r['pokemon_move_method_id'] == '1' and r['pokemon_id'] in self.sp_of:
                    k = self.move_key.get(r['move_id'])
                    if k:
                        d = lv[r['pokemon_id']]
                        d[k] = min(d.get(k, 999), int(r['level']))
        self.levelup = lv

    def _abilities(self):
        an = {r['id']: r['identifier'] for r in self.rows('abilities')}
        ag = {r['id']: int(r['generation_id']) for r in self.rows('abilities')}
        cur = defaultdict(dict)
        for r in self.rows('pokemon_abilities'):
            cur[r['pokemon_id']][r['slot']] = r['ability_id']
        for p, g in self._past('pokemon_abilities_past').items():
            for gen in sorted(g, reverse=True):
                for r in g[gen]:
                    cur[p][r['slot']] = r['ability_id']
        self.ability = {p: [an[v[s]] for s in '12' if v.get(s) and ag[v[s]] <= self.gen] for p, v in cur.items()}

    def _evolutions(self):
        items = {r['id']: r['identifier'] for r in self.rows('items')}
        inames = self.names('item_names', 'item_id')
        trig = {r['id']: r['identifier'] for r in self.rows('evolution_triggers')}
        pick = {}
        for r in self.rows('pokemon_evolution'):
            sp = r['evolved_species_id']
            if sp not in self.species or self.order.get(r['version_group_id'], 999) > self.now or (r['region_id'] and not (self.region and r['region_id'] == str(self.region[2]))):
                continue
            pick.setdefault(sp, []).append(r)
        self.evo = {}
        for sp, rs in pick.items():
            if sp in self.regional:  # its own way of evolving, where it has one
                rs = [r for r in rs if self.gen_of[r['version_group_id']] == self.gen] or rs
            best = max(self.gen_of[r['version_group_id']] for r in rs if r['location_id']) if any(r['location_id'] for r in rs) else None
            r = next((x for x in rs if x['location_id'] and self.gen_of[x['version_group_id']] == best), rs[0])
            t, bits, use = trig[r['evolution_trigger_id']], [], []
            nm = lambda i: inames.get(i, items[i])
            if t == 'level-up':
                if r['minimum_level']:
                    s = f"Reach Lv {r['minimum_level']}"
                    if r['relative_physical_stats']:
                        s += {'1': ' with Attack higher than Defense', '-1': ' with Defense higher than Attack', '0': ' with Attack and Defense equal'}[r['relative_physical_stats']]
                    if r['gender_id']:
                        s += {'1': ' (female only)', '2': ' (male only)'}[r['gender_id']]
                    if r['time_of_day']:
                        s += {'day': ' during the day', 'night': ' at night'}.get(r['time_of_day'], '')
                else:
                    s = 'Level it up'
                    if r['minimum_happiness']: s += ' with high friendship'
                    if r['known_move_id']: s += f" while it knows {self.move[self.move_key[r['known_move_id']]]['n']}"
                    if r['party_species_id']: s += f" with a {self.name[r['party_species_id']]} in your party"
                    if r['time_of_day']: s += {'day': ' during the day', 'night': ' at night'}.get(r['time_of_day'], '')
                    if r['held_item_id']:
                        s += f" while it holds {article(nm(r['held_item_id']))}"; use.append(items[r['held_item_id']])
                    if r['minimum_beauty']: s += ' with its Beauty raised high'
                    if r['location_id']: s = f"@{sp}"
            elif t == 'trade':
                s = 'Trade it'
                if r['held_item_id']:
                    s += f" while it holds {article(nm(r['held_item_id']))}"; use.append(items[r['held_item_id']])
                if r['trade_species_id']: s += f" for a {self.name[r['trade_species_id']]}"
            elif t == 'use-item':
                s = f"Use {article(nm(r['trigger_item_id']))}"; use.append(items[r['trigger_item_id']])
                if r['gender_id']: s += {'1': ' (female only)', '2': ' (male only)'}[r['gender_id']]
            elif t == 'shed':
                s = 'Reach Lv 20 with a free party slot and a spare Poké Ball' if self.gen > 3 else 'Reach Lv 20 with a free party slot'
            else:
                s = t
            self.evo[sp] = {'h': s + '.', 'i': use, 'lv': int(r['minimum_level']) if t == 'level-up' and r['minimum_level'] else 0, 'from': self.species[sp]['evolves_from_species_id']}

    # ---- the tables a game file needs ----
    def tables(self, evo_text, drop=()):
        fam, seen = {}, {}
        dex, stats, learn, evo_how, evo_lv, used = OrderedDict(), OrderedDict(), OrderedDict(), OrderedDict(), OrderedDict(), set()
        order = sorted(self.species.values(), key=lambda r: (self.no[r['id']], int(r['id'])))
        for r in order:
            c = r['evolution_chain_id']
            fam[r['id']] = seen.setdefault(c, len(seen) + 1)
        for r in order:
            sp, k, p = r['id'], self.key[r['id']], self.pid[r['id']]
            frm = r['evolves_from_species_id']
            dex[k] = [self.name[sp], int(p), self.types[p], fam[sp], self.key.get(frm, ''), self.no[sp]]
            stats[k] = self.stats[p]
            ls = sorted(((l, m) for m, l in self.levelup.get(p, {}).items() if self.move[m]['p'] > 0), key=lambda x: x[0])
            if ls:
                learn[k] = ','.join(f'{m}:{l}' for l, m in ls)
                used.update(m for _, m in ls)
        for sp, e in self.evo.items():
            k, frm = self.key[sp], e['from']
            if frm not in self.key:
                continue
            o = {'h': evo_text.get(k, e['h'])}
            assert not o['h'].startswith('@'), f'needs evo_text: {k}'
            if e['i'] and k not in evo_text: o['i'] = e['i']
            w = self.waits(self.pid[frm], self.pid[sp], e['lv'])
            if w: o['w'] = w
            evo_how[k] = o
            if e['lv']: evo_lv.setdefault(self.key[frm], []).append([k, e['lv']])
        lm = OrderedDict((m, [v['n'], v['t'], v['c'], v['p'], v['a']]) for m, v in self.move.items() if m in used)
        return {'DEX': dex, 'STATS': stats, 'LEARN': learn, 'LMOVES': lm, 'EVO_HOW': evo_how, 'EVO_LV': evo_lv}

    SLEEP = {'sleep-powder', 'spore', 'swords-dance', 'calm-mind', 'dragon-dance', 'nasty-plot'}

    def waits(self, a, b, at=0):
        """Strong moves the earlier form learns at least 6 levels sooner than the later one.
        at = the level it evolves at: nobody holds off for more than a dozen levels past that."""
        A, B, out = self.levelup.get(a, {}), self.levelup.get(b, {}), []
        for m, l in A.items():
            v = self.move[m]
            if l < 12 or l > (at + 12 if at else 45) or not (v['p'] >= 75 or m in self.SLEEP) or m in ('self-destruct', 'explosion', 'dream-eater', 'focus-punch', 'last-resort', 'giga-impact', 'hyper-beam'):
                continue
            lb = B.get(m, 0)
            if m in B and lb < l + 6:
                continue
            out.append((v['p'] * v['a'] or 9000, [v['n'], l, lb]))
        return [x for _, x in sorted(out, key=lambda x: -x[0])[:2]]


def article(n):
    return ('an ' if n[0] in 'AEIOU' else 'a ') + n


class Encounters:
    """Encounter rates by place, in every state of a changing condition (time of day, season)."""

    def __init__(self, dex, conds):
        self.dex, self.conds = dex, conds  # conds: [(code, condition value name)]
        R = dex.rows
        locs = {r['id']: r['identifier'] for r in R('locations')}
        areas = {r['id']: locs[r['location_id']] + '/' + r['identifier'] for r in R('location_areas')}
        meth = {r['id']: r['identifier'] for r in R('encounter_methods')}
        slots = {r['id']: (meth[r['encounter_method_id']], int(r['rarity'] or 0)) for r in R('encounter_slots')}
        cv = {r['id']: (r['encounter_condition_id'], r['identifier'], r['is_default'] == '1') for r in R('encounter_condition_values')}
        self.default = defaultdict(set)
        for c, n, d in cv.values():
            if d: self.default[c].add(n)
        self.cond_of = {n: c for c, n, _ in cv.values()}
        cm = defaultdict(list)
        for r in R('encounter_condition_value_map'):
            cm[r['encounter_id']].append(cv[r['encounter_condition_value_id']][:2])
        self.at = defaultdict(lambda: defaultdict(list))
        for r in R('encounters'):
            if r['version_id'] != dex.version or r['pokemon_id'] not in dex.sp_of:
                continue
            m, rate = slots[r['encounter_slot_id']]
            need = defaultdict(set)
            for c, n in cm.get(r['id'], []):
                need[c].add(n)
            self.at[areas[r['location_area_id']]][m].append((dex.key[dex.sp_of[r['pokemon_id']]], int(r['min_level']), int(r['max_level']), rate, need))

    def state(self, *on):
        s = {c: set(v) for c, v in self.default.items()}
        for c in {self.cond_of[n] for n in on}:
            s[c] = {n for n in on if self.cond_of[n] == c}
        return s

    def table(self, place, method, state):
        rates, lv = defaultdict(float), []
        for k, lo, hi, rate, need in self.at[place][method]:
            if all(state.get(c, set()) & ns for c, ns in need.items()):
                rates[k] += rate
                lv += [lo, hi]
        return rates, lv

    def group(self, places, method, on=()):
        """One encounter group for these places together (rates averaged), or None."""
        places = [p for p in places if method in self.at[p]]
        by, lv = OrderedDict(), []
        for code, name in self.conds or [('', None)]:
            tot = defaultdict(float)
            n = 0
            for p in places:
                r, l = self.table(p, method, self.state(*on, *([name] if name else [])))
                if not r:
                    continue
                n += 1
                s = sum(r.values())
                for k, v in r.items():
                    tot[k] += v / s * 100
                lv += l
            by[code] = OrderedDict(sorted(((k, max(1, round(v / n))) for k, v in tot.items()), key=lambda x: (-x[1], self.dex_no(x[0])))) if n else {}
        if not lv:
            return None
        ks = sorted({k for r in by.values() for k in r}, key=lambda k: (-max(r.get(k, 0) for r in by.values()), self.dex_no(k)))
        g = {'lv': f'{min(lv)}-{max(lv)}' if min(lv) != max(lv) else str(lv[0]), 'k': ks}
        vals = list(by.values())
        if all(dict(v) == dict(vals[0]) for v in vals):
            g['r'] = vals[0]
        else:
            g['wx'] = OrderedDict((c, list(r)) for c, r in by.items())
            g['wr'] = by
        return g

    def mixed(self, places, method, mix):
        """A method whose table is itself picked at random: mix = {condition: weight}."""
        tot, lv = defaultdict(float), []
        for cond, w in mix.items():
            for p in places:
                r, l = self.table(p, method, self.state(cond))
                s = sum(r.values())
                for k, v in r.items(): tot[k] += v / s * w * 100 / len(places)
                lv += l
        if not lv: return None
        r = OrderedDict((k, max(1, round(v))) for k, v in sorted(tot.items(), key=lambda x: -x[1]))
        return {'lv': f'{min(lv)}-{max(lv)}', 'k': list(r), 'r': r}

    def dex_no(self, k):
        return next(self.dex.no[i] for i, x in self.dex.key.items() if x == k)

    def extra_species(self, places, method, on):
        """Species that only turn up with these conditions on (swarms, the Poké Radar…)."""
        base, out, lv = set(), [], []
        for p in places:
            for _, name in self.conds or [('', None)]:
                t = [name] if name else []
                base |= set(self.table(p, method, self.state(*t))[0])
        for p in places:
            for _, name in self.conds or [('', None)]:
                t = [name] if name else []
                st = self.state(*on, *t)
                for k, lo, hi, _, need in self.at[p][method]:
                    if k not in base and all(st.get(c, set()) & ns for c, ns in need.items()):
                        lv += [lo, hi]
                        if k not in out: out.append(k)
        return {'lv': f'{min(lv)}-{max(lv)}' if min(lv) != max(lv) else str(lv[0]), 'k': out} if out else None
