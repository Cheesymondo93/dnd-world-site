"""Pokémon Moon: the same as Sun except for who lives where and two battles."""
import sun
from sun import *  # noqa: F401,F403

ID, VERSION, ONLY = 'moon', 'moon', ['MOVES', 'CHAPTERS', 'BATTLES']


def battles(data, dex):
    return sun.battles(data, dex, moon=True)
