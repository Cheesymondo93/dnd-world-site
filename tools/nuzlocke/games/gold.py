"""Pokémon Gold: Crystal's Johto with its own wild Pokémon, no Eusine, and a Tin Tower that opens with the Fog Badge."""
import copy
import crystal
from crystal import *  # noqa: F401,F403

ID, VERSION, ONLY = 'gold', 'gold', ['MOVES', 'CHAPTERS', 'BATTLES', 'LEARN', 'LMOVES']
CHAPTERS = copy.deepcopy(CHAPTERS)
_c = {c['id']: c for c in CHAPTERS}
_tower = next(l for l in _c['k4']['areas'].splitlines() if l.startswith('bell-tower'))
_c['k4']['areas'] = _c['k4']['areas'].replace(_tower + '\n', '')
_c['ch4']['areas'] += '\n' + _tower.replace('| ca |', '| 4 |')


def battles(pret, dex):
    return crystal.battles(pret, dex, eusine=False)
