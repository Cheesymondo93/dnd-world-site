#!/bin/sh
# run.sh <game>: needs PokeAPI and the pret decompilation cloned (see README.md)
python3 "$(dirname "$0")/build_game.py" "$1" --pokeapi "${POKEAPI:-/home/user/pokeapi/pokeapi}/data/v2/csv" --pret "${2:-}"
