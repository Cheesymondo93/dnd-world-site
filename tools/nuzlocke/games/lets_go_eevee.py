"""Pokémon: Let's Go, Eevee! The same journey as Let's Go, Pikachu!, with its own wild Pokémon and Trace's Pikachu."""
import copy
import lets_go_pikachu as lgp
from lets_go_pikachu import *  # noqa: F401,F403
from altissimo import lgpe

ID, VERSION = 'lets-go-eevee', 'lets-go-eevee'
ONLY = ['CHAPTERS', 'BATTLES']
ENC = lambda dex, conds: lgpe(dex, conds, 'Eevee')
CHAPTERS = copy.deepcopy(lgp.CHAPTERS)
CHAPTERS[0]['starter']['m'] = ['eevee-starter']
PARTNER = {'r1': 'pikachu 6 thunder-shock growl', 'r2': 'pikachu 7 thunder-shock quick-attack', 'r3': 'pikachu 13 thunder-shock quick-attack double-team', 'r4': 'pikachu 21 thunder-shock quick-attack double-kick',
           'r5': 'raichu 28 thunder-shock quick-attack thunder-punch', 'r6': 'raichu 51 thunder quick-attack thunder-punch slam', 'ca': 'raichu 57 thunder quick-attack iron-tail'}


def battles(pret, dex):
    return lgp.battles(pret, dex, PARTNER)
