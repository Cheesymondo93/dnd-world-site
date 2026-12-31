# Adding a game to the Nuzlocke diary

Each game is one file in `assets/nuzlocke/`. Its tables (Pokémon, encounters, battles, evolutions, moves) are built by the
scripts here; its words (key items, rules, gifts, Journey scenes) are written by hand underneath and never overwritten.

1. Get the data, outside this repository:
   - `PokeAPI/pokeapi`: only `data/v2/csv` is used (encounters, stats, moves, evolutions, rolled back to the game's generation).
   - Wild Pokémon that PokeAPI lacks (Brilliant Diamond, Shining Pearl) or has without rates (Let's Go): `altissimo1/altissimo1.github.io`, read by `altissimo.py` through the config's `ENC`; set `ALTISSIMO`.
   - Trainer teams: a `pret` decompilation such as `pret/pokeplatinum`, `leagues/<game>.txt` from `domtronn/nuzlocke.data` (see `black_2.py`),
     or type them into the config from a guide. A paired version only needs `ONLY = [...]` (see `white_2.py`).
2. Write `games/<game>.py`, copying the closest one. It holds the version id, the chapters with one line per area, what each
   stage and gate means, and the battles. An area line is `key | name | stage it opens | places | flags`.
3. `POKEAPI=/path/to/pokeapi ./run.sh <game> /path/to/pret-repo`. It stops on any unknown place, move or Pokémon, and lists places you left out.
4. `node show.js <game> [area]` prints the result, to check against a walkthrough. `node show.js <game> battles` prints the teams.
5. Write the hand half (see `platinum.js`; shared wording is in `shared.js`), add the game to `games.js` (bump `V`), give it a theme in
   `THEMES` (`nuzlocke-diary.html`) and `themes.css`, give it a picture (`lowpoly.py`, plus its face in `NUZLOCKE_FACES`), add it to `NUZLOCKE_RELEASES` in `games.js` (its line on the games page), and to `NUZLOCKE_GAMES` in `game-guides.html`.
6. The scripts list areas in walkthrough order. Where a rod, Surf or a blocked road makes the first possible catch earlier or later than that,
   add the area to `assets/nuzlocke/catch-order.js`, then run `node check-order.js <game>` to read the result and catch mistakes.

Paldea's wild Pokémon (Scarlet, Violet) come from `kwsch/PKHeX` and `detrucid/sv-nuzlocke-generator`, read by `paldea.py`; set `PKHEX` and `SV_GENERATOR`.

Hisui (Legends: Arceus) comes from `altissimo1/altissimo1.github.io` and `kwsch/PKHeX`, read by `hisui.py`: each spawn point goes to its nearest landmark, and small camps join the landmark next door.
Lumiose (Legends: Z-A) comes from `kwsch/PKHeX` alone, read by `lumiose.py`: each Wild Zone is one place, and the blocks of a district are joined.

Pokémon Shield is the exception: `sword.js` is older than these scripts, so `shield.py` makes Shield's tables from it (see the note at its top).

Battle advice (`knownMoves` in the page) only counts level-up moves. Set `reminderFrom` in a game's config to the stage that opens its Move Reminder (leave it out if it's there from the start). `var_moves.py` makes `assets/nuzlocke/var-moves.js`: moves with no fixed power, like Magnitude, which PokeAPI lists without one.

`rematches.py` writes `assets/nuzlocke/hoenn-rematches.js`, the trainers of Omega Ruby and Alpha Sapphire who battle again and their team after each badge:
`python3 rematches.py --pokeapi <pokeapi clone>/data/v2/csv`
