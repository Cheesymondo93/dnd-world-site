"""Pokémon Yellow. Encounters: PokeAPI. Battles: pret/pokeyellow. Order: Bulbapedia's Yellow walkthrough, checked against the gifts
and scripts in pret/pokeyellow. Kanto's places are the same as in Red."""
import copy
import red
from red import *  # noqa: F401,F403
from pret import rb_party, by_starter, yellow_moves

ID, VERSION = 'yellow', 'yellow'
CHAPTERS = copy.deepcopy(red.CHAPTERS)
CHAPTERS[0]['starter'] = {'n': 'Pallet Town (starter)', 'm': ['pikachu'], 'l': 'From Professor Oak’s lab'}
EVO_TEXT = {}


def battles(pret, dex):
    sm = yellow_moves(pret)
    T = lambda n, i=1: rb_party(pret, n, i, slots=sm.get((n.upper().replace('LTSURGE', 'LT_SURGE'), i)))
    # Blue's Eevee becomes a Jolteon, Flareon or Vaporeon depending on how the first two battles went; the game lists them in that order
    R = lambda n, i: by_starter({e: T(n, i + j) for j, e in enumerate(('jolteon', 'flareon', 'vaporeon'))})
    out = []
    for b in red.battles(pret.replace('pokeyellow', 'pokered'), dex):
        leader = b['who'].replace('Gym Leader ', '').replace('Lt. ', 'Lt')
        if b['id'] in ('r1', 'r2', 'r3'): b['mons'] = T('Rival1', int(b['id'][1]))
        elif b['id'] == 'r4': b['mons'] = T('Rival2', 1)
        elif b['id'] in ('r5', 'r6', 'r7'): b['mons'] = R('Rival2', {'r5': 2, 'r6': 5, 'r7': 8}[b['id']])
        elif b['id'] == 'ca': b['mons'] = R('Rival3', 1)
        elif b['id'] in ('gio1', 'gio2', '8'): b['mons'] = T('Giovanni', {'gio1': 1, 'gio2': 2, '8': 3}[b['id']])
        else: b['mons'] = T(leader)
        out.append(b)
    for before, i, at, ch in (('r3', 42, 'Mt. Moon', 'ch2'), ('gio1', 43, 'the Rocket Hideout, Celadon', 'ch4'), ('5', 44, 'the top of Pokémon Tower', 'ch4'), ('gio2', 45, 'Silph Co.', 'ch6')):
        at_no = next(n for n, b in enumerate(out) if b['id'] == before)
        out.insert(at_no, {'id': f'jj{i - 41}', 'who': 'Jessie and James', 'at': at, 'kind': 'boss', 'major': 0, 'ch': ch, 'type': '', 'mons': T('Rocket', i)})
    return out
