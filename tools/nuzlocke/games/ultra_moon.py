"""Pokémon Ultra Moon: the same as Ultra Sun except for who lives where and a few battles."""
import ultra_sun
from ultra_sun import *  # noqa: F401,F403

ID, VERSION, ONLY = 'ultra-moon', 'ultra-moon', ['MOVES', 'CHAPTERS', 'BATTLES']


def battles(data, dex):
    return ultra_sun.battles(data, dex, moon=True)
