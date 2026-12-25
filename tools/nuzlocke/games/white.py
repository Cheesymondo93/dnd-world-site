"""Pokémon White: the same as Black except for who lives where, Iris's Gym and N's dragon."""
import black
from black import *  # noqa: F401,F403

ID, VERSION, ONLY = 'white', 'white', ['CHAPTERS', 'BATTLES', 'MOVES']


def battles(data, dex): return black.battles(data, dex, True)
