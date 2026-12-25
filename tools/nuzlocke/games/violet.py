"""Pokémon Violet. The same journey as Scarlet, with its own wild Pokémon, desert Titan and professor."""
import scarlet
from scarlet import *  # noqa: F401,F403
from paldea import paldea

ID, VERSION = 'violet', 'violet'
ONLY = ['CHAPTERS', 'BATTLES']
ENC = lambda dex, conds: paldea(dex, conds, 'violet')


def battles(data, dex):
    return scarlet.battles(data, dex, True)
