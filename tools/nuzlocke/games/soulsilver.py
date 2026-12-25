"""Pokémon SoulSilver: the same as HeartGold except for who lives where, and which great bird comes first."""
from heartgold import *  # noqa: F401,F403

ID, VERSION, ONLY = 'soulsilver', 'soulsilver', ['CHAPTERS']

# Lugia comes before the League here, and the Bell Tower waits for the Rainbow Wing in Pewter City
import copy
CHAPTERS = copy.deepcopy(CHAPTERS)
_c = {c['id']: c for c in CHAPTERS}
_tower = next(l for l in _c['ch8']['areas'].splitlines() if l.startswith('bell-tower'))
_c['ch8']['areas'] = _c['ch8']['areas'].replace('\n' + _tower, '')
_c['ch8']['s'] = 'Five sisters, two bells and something silver under the sea'
_c['k4']['areas'] += '\n' + _tower.replace('| kimono |', '| ca |')
