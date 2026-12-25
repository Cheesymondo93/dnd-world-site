"""Pokémon Sapphire: Ruby's Hoenn with its own wild Pokémon, and Team Aqua instead of Team Magma."""
import ruby
from ruby import *  # noqa: F401,F403

ID, VERSION, ONLY = 'sapphire', 'sapphire', ['CHAPTERS', 'BATTLES', 'MOVES']
CHAPTERS = ruby.CHAPTERS


def battles(pret, dex):
    return ruby.battles(pret, dex, ruby.AQUA)
