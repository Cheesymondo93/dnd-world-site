/* Names for the diary's nickname helper (nuzlocke-diary.html), topped up by keepsakes-names-food.js and keepsakes-names-more.js. Every name is 12 letters or fewer, so it fits in the games.
 * LISTS   'Name|sex|suits|about': sex is m, f or blank for any. suits = types and moods it goes with.
 * WORDS   the same idea in ten languages: type or mood → [English meaning, then one word per language in LANGS order].
 * MOOD_OF nature → mood. Moods: brave gentle cheeky happy sleepy shy strong. */
window.KEEP_NAMES = (() => {
  const LANGS = [['ja', 'Japanese'], ['cy', 'Welsh'], ['ga', 'Irish'], ['fr', 'French'], ['es', 'Spanish'], ['it', 'Italian'], ['de', 'German'], ['la', 'Latin'], ['el', 'Greek'], ['sv', 'Swedish']];
  const WORDS = {
    fire: ['fire', 'Honoo', 'Tân', 'Tine', 'Flamme', 'Fuego', 'Fuoco', 'Funke:spark', 'Ignis', 'Fotia', 'Eld'],
    water: ['water', 'Mizu', 'Dŵr', 'Uisce', 'Vague:wave', 'Ola:wave', 'Onda:wave', 'Welle:wave', 'Aqua', 'Nero', 'Våg:wave'],
    grass: ['leaf', 'Happa', 'Deilen', 'Duilleog', 'Feuille', 'Hoja', 'Foglia', 'Blatt', 'Folium', 'Fyllo', 'Löv'],
    electric: ['lightning', 'Inazuma', 'Mellten', 'Tintreach', 'Éclair', 'Rayo', 'Fulmine', 'Blitz', 'Fulgur', 'Astrapi', 'Blixt'],
    ice: ['snow', 'Yuki', 'Eira', 'Sneachta', 'Neige', 'Nieve', 'Neve', 'Flocke:snowflake', 'Nix', 'Chioni', 'Snö'],
    rock: ['stone', 'Ishi', 'Carreg', 'Cloch', 'Pierre', 'Piedra', 'Sasso', 'Stein', 'Petra:rock', 'Vrachos:rock', 'Sten'],
    ground: ['earth', 'Daichi', 'Daear', 'Talamh', 'Terre', 'Tierra', 'Terra', 'Erde', 'Tellus', 'Choma:soil', 'Jord'],
    flying: ['wind', 'Kaze', 'Gwynt', 'Gaoth', 'Plume:feather', 'Viento', 'Vento', 'Feder:feather', 'Ventus', 'Anemos', 'Vind'],
    psychic: ['dream', 'Yume', 'Breuddwyd', 'Aisling', 'Rêve', 'Sueño', 'Sogno', 'Traum', 'Somnium', 'Oneiro', 'Dröm'],
    ghost: ['shadow', 'Kage', 'Cysgod', 'Scáth', 'Ombre', 'Sombra', 'Ombra', 'Schatten', 'Umbra', 'Skia', 'Skugga'],
    dragon: ['dragon', 'Ryu', 'Draig', 'Dragan', 'Dragon', 'Dragón', 'Drago', 'Drache', 'Draco', 'Drakos', 'Drake'],
    dark: ['night', 'Yoru', 'Nos', 'Oíche', 'Nuit', 'Noche', 'Notte', 'Nacht', 'Nox', 'Nychta', 'Natt'],
    steel: ['steel', 'Hagane', 'Dur', 'Cruach', 'Acier', 'Acero', 'Acciaio', 'Stahl', 'Ferrum:iron', 'Atsali', 'Stål'],
    fairy: ['fairy', 'Yosei', 'Swyn:magic charm', 'Sióg', 'Fée', 'Hada', 'Fata', 'Fee', 'Nympha:nymph', 'Neraida', 'Älva'],
    poison: ['poison', 'Doku', 'Gwenwyn', 'Nimh', 'Venin', 'Veneno', 'Veleno', 'Gift', 'Venenum', 'Dilitirio', 'Gift'],
    bug: ['butterfly', 'Mushi:insect', 'Pili-pala', 'Féileacán', 'Papillon', 'Mariposa', 'Farfalla', 'Falter', 'Papilio', 'Petalouda', 'Fjäril'],
    fighting: ['courage', 'Yuuki', 'Dewrder', 'Misneach', 'Courage', 'Valor', 'Coraggio', 'Mut', 'Virtus', 'Tharros', 'Mod'],
    normal: ['friend', 'Tomo', 'Ffrind', 'Cara', 'Ami', 'Amigo', 'Amico', 'Kumpel:buddy', 'Amicus', 'Filos', 'Vän'],
    brave: ['brave', 'Isamu', 'Dewr', 'Cróga', 'Brave', 'Audaz:daring', 'Audace:daring', 'Kühn:bold', 'Audax:daring', 'Gennaios', 'Modig'],
    gentle: ['gentle', 'Yasashii', 'Mwyn', 'Séimh', 'Douce', 'Dulce:sweet', 'Dolce:sweet', 'Sanft', 'Mitis', 'Apalos:soft', 'Mild'],
    cheeky: ['cheeky', 'Itazura:mischief', 'Direidi:mischief', 'Dalba:naughty', 'Coquin', 'Travieso', 'Birba:little rascal', 'Frechdachs', '', 'Ataktos:naughty', 'Busig'],
    happy: ['happy', 'Niko:smile', 'Hapus', 'Sona', 'Joyeux', 'Feliz', 'Felice', 'Fröhlich', 'Felix', 'Chara:joy', 'Glad'],
    sleepy: ['sleep', 'Nemuri', 'Cwsg', 'Codladh', 'Dodo:beddy-byes', 'Siesta:nap', 'Nanna:beddy-byes', 'Schlummer:slumber', 'Somnus', 'Ypnos', 'Sömnig:sleepy'],
    shy: ['shy', 'Hanikami:bashful smile', 'Swil', 'Cúthail', 'Timide', 'Tímido', 'Timido', 'Schüchtern', 'Timidus', 'Ntropalos', 'Blyg'],
    strong: ['strong', 'Tsuyoshi', 'Cryf', 'Láidir', 'Costaud:sturdy', 'Fuerte', 'Forte', 'Stark', 'Fortis', 'Dynatos', 'Stark']
  };
  const L = (s) => s.trim().split('\n').map((l) => { const [n, sex, tags, about] = l.trim().split('|'); return { n, sex, tags: tags ? tags.split(' ') : [], about }; });
  const LISTS = {
    food: { n: 'Food & sweets', ic: '🧁', list: L(`Biscuit||normal gentle ground|golden and comforting
      Crumble||ground rock gentle|best served warm
      Mochi||fairy ice normal gentle|soft Japanese rice cake
      Pudding||fairy normal sleepy|wobbly and sweet
      Waffles||normal happy electric|breakfast royalty
      Pickle||grass poison cheeky|small, green and sour
      Peaches|f|fairy grass gentle|soft and sunny
      Nugget||rock ground cheeky|a little golden treasure
      Paprika|f|fire cheeky|a warm kick
      Pepper||fire cheeky brave|small but fiery
      Chilli||fire cheeky|handle with care
      Wasabi||grass poison brave|clears the sinuses
      Ginger|f|fire brave|warm with a bite
      Nacho|m|fire rock happy|crunchy and fun
      Taco|m|ground happy|always a good idea
      Noodle||dragon water happy cheeky|long and slurpy
      Dumpling||normal water gentle sleepy|round and cosy
      Toffee||ground gentle strong|sweet, but tough to crack
      Truffle||poison ground shy|rare and hidden
      Cocoa||ground sleepy gentle|a hug in a mug
      Espresso|m|dark electric strong|tiny and wide awake
      Matcha||grass gentle|calm and green
      Sherbet||ice fairy electric happy|fizzes on the tongue
      Sorbet||ice gentle|cool and fruity
      Popsicle||ice water happy|summer on a stick
      Olive|f|grass gentle|small and quietly elegant
      Basil|m|grass gentle|fresh from the windowsill
      Rosemary|f|grass psychic gentle|for remembrance
      Miso||water ground gentle|warm and savoury
      Maki||water|rolled up neatly
      Kimchi||grass fire brave|sharp and lively
      Brioche||normal sleepy|buttery and soft
      Churro|m|fire ground happy|crunchy and sugary
      Marmite||dark poison cheeky|loved or hated
      Treacle||poison dark sleepy|slow, dark and sticky
      Liquorice||dark poison shy|an acquired taste
      Bubblegum||fairy happy|pink and stretchy
      Macaron||fairy gentle|delicate and fancy
      Crouton|m|rock ground cheeky|small and crunchy
      Scone||rock strong|cream or jam first?`) },
    plants: { n: 'Flowers & nature', ic: '🌷', list: L(`Juniper|f|grass ice strong|evergreen and hardy
      Clover||grass happy gentle|a little bit of luck
      Bramble||grass dark cheeky|thorns and berries
      Fern|f|grass shy gentle|loves the shade
      Thistle||grass brave strong|prickly, and proud of it
      Willow|f|grass water gentle|bends without breaking
      Marigold|f|fire grass happy|keeps the garden safe
      Poppy|f|fire grass sleepy happy|bright, and never forgotten
      Hazel|f|normal grass gentle|the wise tree
      Rowan||grass fairy brave|protects against bad magic
      Ash||fire grass flying strong|tall and steady
      Aspen||electric flying shy|its leaves tremble in any breeze
      Bracken||ground grass strong|covers whole hillsides
      Nettle||poison grass cheeky|stings first, asks later
      Hemlock|m|poison dark|pretty and dangerous
      Belladonna|f|poison dark|beautiful and deadly
      Foxglove||poison fairy cheeky|hats for foxes
      Bluebell|f|fairy water gentle shy|rings in spring
      Heather|f|ground grass gentle|colours the moors
      Lotus||water psychic gentle|rises clean out of the mud
      Reed|m|water grass gentle|sways at the water’s edge
      Moss||grass rock sleepy gentle|soft and unhurried
      Cedar||grass strong gentle|tall and fragrant
      Acorn||grass normal shy|great things to come
      Conker|m|ground fighting brave|champion of the playground
      Pebble||rock water shy gentle|small and smooth
      River||water gentle|always moving on
      Storm||electric flying brave|here comes the weather
      Misty|f|water ghost shy|soft around the edges
      Breeze||flying happy|light on its feet
      Ember|f|fire gentle|a small warm glow
      Cinder||fire dark shy|the glow after the fire
      Flint|m|rock steel fire strong|strikes sparks
      Dusk||dark ghost shy|the quiet hour
      Dawn|f|fire fairy happy|a new start
      Frost||ice strong|patterns on the window
      Aurora|f|ice psychic fairy|lights in the northern sky
      Hawthorn|m|grass fairy brave|where the fairies meet
      Sorrel||normal grass fire cheeky|reddish and sharp
      Dandelion||flying grass happy|make a wish`) },
    myths: { n: 'Myths & legends', ic: '🏛️', list: L(`Athena|f|psychic fighting flying brave|Greek goddess of wisdom
      Apollo|m|fire happy|Greek god of the sun and music
      Artemis|f|dark grass normal brave|Greek goddess of the hunt
      Hermes|m|flying cheeky|messenger of the Greek gods
      Hestia|f|fire gentle|Greek goddess of the hearth
      Iris|f|flying fairy happy|Greek goddess of the rainbow
      Nyx|f|dark ghost shy|Greek goddess of the night
      Hypnos|m|psychic sleepy|Greek god of sleep
      Hades|m|ghost dark strong|ruler of the Greek underworld
      Persephone|f|grass ghost gentle|queen of spring and the underworld
      Triton|m|water strong|Greek herald of the sea
      Echo|f|ghost flying shy|the nymph who could only repeat
      Atlas|m|rock strong|the titan who held up the sky
      Nike|f|flying fighting brave|Greek goddess of victory
      Hercules|m|fighting bug strong|famous for twelve hard jobs
      Icarus|m|flying fire brave|flew a little too high
      Thor|m|electric strong brave|Norse god of thunder
      Loki|m|dark poison cheeky|Norse trickster
      Freya|f|fairy fighting brave|Norse goddess whose chariot is pulled by cats
      Odin|m|psychic flying strong|Norse all-father, always with ravens
      Skadi|f|ice brave|Norse giantess of winter and mountains
      Fenrir|m|dark ice strong|the great Norse wolf
      Sleipnir|m|normal ground|Odin’s eight-legged horse
      Bastet|f|normal dark gentle|Egyptian cat goddess
      Anubis|m|dark ghost ground|jackal-headed guide of the dead
      Thoth|m|flying psychic|Egyptian god of wisdom
      Sekhmet|f|fire fighting brave|Egyptian lioness goddess
      Ra|m|fire flying|Egyptian god of the sun
      Kitsune||fire psychic fairy cheeky|Japanese fox spirit
      Raijin|m|electric strong|Japanese god of thunder
      Fujin|m|flying strong|Japanese god of wind
      Morrigan|f|dark flying ghost|Irish goddess who takes a crow’s shape
      Lugh|m|fighting fire brave|Irish hero-god of many skills
      Cerridwen|f|psychic poison fairy|Welsh enchantress with a magic cauldron
      Bran|m|flying ground gentle|giant king of Welsh legend, whose name means crow
      Gelert|m|normal gentle brave|the faithful hound of Welsh legend
      Merlin|m|psychic flying|the wizard of King Arthur
      Excalibur||steel dragon brave|King Arthur’s sword
      Morgana|f|psychic dark fairy|enchantress of Arthurian legend
      Griffin|m|flying ground brave|half eagle, half lion
      Kelpie||water cheeky|Scottish water horse
      Selkie||water ice shy|seal in the sea, human on land
      Nessie|f|water dragon shy|hard to photograph`) },
    space: { n: 'Stars & space', ic: '🪐', list: L(`Nova|f|fire electric psychic brave|a star that suddenly brightens
      Comet||ice flying happy|a bright visitor with a tail
      Orion|m|fighting dark brave|the hunter in the winter sky
      Lyra|f|psychic fairy gentle|the harp constellation
      Vega|f|electric ice|one of the brightest stars
      Sirius|m|dark ice brave|the dog star, brightest of all
      Altair|m|flying brave|the eagle’s star
      Rigel|m|ice water strong|Orion’s blue-white foot
      Antares|m|fire bug strong|the red heart of the scorpion
      Polaris||ice steel gentle|always shows the way north
      Draco|m|dragon strong|the dragon constellation
      Cosmo|m|psychic happy|short for everything there is
      Luna|f|dark fairy gentle|the moon
      Sol|m|fire happy|the sun
      Eclipse||dark ghost|when the sun hides
      Nebula|f|poison ghost psychic|a cloud where stars are born
      Pulsar|m|electric steel|a star that ticks like a clock
      Quasar|m|electric strong|outshines whole galaxies
      Titan|m|rock ground strong|Saturn’s largest moon
      Europa|f|ice water|an icy moon with a hidden sea
      Callisto|f|ice rock shy|a quiet moon of Jupiter
      Io||fire rock cheeky|the most volcanic moon there is
      Phobos|m|rock dark shy|a small moon of Mars, named for fear
      Triton|m|ice water cheeky|a moon that orbits backwards
      Pluto|m|ice ghost shy|small, far away and much loved
      Mars|m|fire fighting ground brave|the red planet
      Jupiter|m|electric strong|the giant with the great storm
      Neptune|m|water dragon|the deep blue planet
      Meteor||rock fire brave|a streak across the sky
      Zenith||flying brave|the very top of the sky
      Gemini||normal psychic happy|the twins
      Aquila|f|flying|the eagle constellation
      Cygnus|m|water flying gentle|the swan constellation
      Rocket||flying steel happy|straight up
      Sputnik|m|steel electric cheeky|the first satellite
      Laika|f|normal brave|the first dog in orbit`) },
    music: { n: 'Music', ic: '🎵', list: L(`Allegro|m|electric happy|quick and lively
      Adagio||water sleepy gentle|slow and graceful
      Cadence|f|flying gentle|the rhythm of an ending
      Melody|f|fairy flying happy|the part you hum
      Harmony|f|fairy psychic gentle|better together
      Forte|m|strong fighting|loud and strong
      Piano||shy gentle|softly, softly
      Viola|f|grass gentle|warmer than a violin
      Banjo|m|normal happy cheeky|always up for a tune
      Bongo||fighting ground happy|can’t sit still
      Tango||fire brave|takes two
      Waltz||fairy flying gentle|one two three
      Jazz||dark cheeky|makes it up as it goes
      Blues||water ghost shy|a sad song sung well
      Riff||electric rock cheeky|the bit everyone remembers
      Treble||flying happy|up in the high notes
      Bass|m|ground water strong|you feel it in the floor
      Encore||happy brave|one more!
      Sonata|f|psychic water gentle|a moonlit favourite
      Nocturne||dark ghost sleepy|music for the night
      Lullaby|f|fairy sleepy gentle|goodnight
      Aria|f|flying fairy|a song all of its own
      Maestro|m|psychic strong|in charge of everything
      Cymbal||steel happy|crash!
      Ukulele||grass happy|small and sunny
      Reverb||ghost electric|still ringing
      Tempo||electric happy|keep up
      Ziggy||electric cheeky|played guitar
      Bowie|m|electric psychic|changes all the time
      Elvis|m|cheeky rock|has left the building
      Dolly|f|normal happy gentle|working nine to five
      Mozart|m|psychic happy|a genius with a giggle
      Beethoven|m|electric strong|dun dun dun dunnn`) },
    treasure: { n: 'Gems & treasure', ic: '💎', list: L(`Ruby|f|fire brave|deep red, and tough
      Sapphire|f|water gentle|deep blue
      Topaz||electric ground happy|golden and bright
      Opal|f|fairy water ice|every colour at once
      Onyx||dark rock strong|black and polished
      Jasper|m|rock ground strong|striped and earthy
      Jade|f|grass gentle|smooth and green
      Amber|f|fire bug gentle|sunlight turned to stone
      Garnet|f|fire rock strong|dark red
      Pearl|f|water fairy shy|made in the quiet
      Coral|f|water happy|a city under the sea
      Beryl|f|grass water|clear and cool
      Emerald|f|grass|bright green
      Diamond||ice rock strong|the hardest of all
      Quartz||rock electric|keeps perfect time
      Moonstone||fairy psychic shy|glows from inside
      Obsidian||fire dark rock|glass from a volcano
      Slate||rock steel|grey, flat and dependable
      Cobalt|m|steel water|a strong blue metal
      Copper||steel fire happy|warm and shiny
      Bronze||steel strong|third is still a medal
      Silver||steel ice|moonlight you can hold
      Goldie|f|water electric happy|worth her weight
      Rusty|m|steel fire cheeky|seen some weather
      Sterling|m|steel gentle|as good as it gets
      Mercury|m|steel poison flying|never stays still
      Magnet||steel electric happy|very attached to you
      Doubloon||steel water cheeky|pirate money
      Locket|f|fairy ghost shy|keeps a secret
      Trinket||fairy normal cheeky|small and precious
      Crown||dragon brave|fit for a champion
      Lucky||happy|found, not bought`) },
    people: { n: 'Grandparent names', ic: '🧶', list: L(`Mabel|f|gentle fairy|has a biscuit tin full of buttons
      Edith|f|psychic strong|won’t hear a bad word about you
      Agnes|f|gentle ice|remembers everyone’s birthday
      Doris|f|water happy|first on the dance floor
      Ethel|f|poison cheeky|cheats at cards
      Mildred|f|dark strong|sees everything from the window
      Gladys|f|happy grass|talks to her tomatoes
      Winifred|f|flying happy|Winnie to her friends
      Beatrice|f|bug brave|never lost an argument
      Dorothy|f|normal gentle|there’s no place like home
      Maud|f|ghost shy|a bit mysterious
      Peggy|f|normal cheeky|always has a sweet in her pocket
      Nellie|f|ground gentle|never forgets
      Ada|f|steel psychic|very good at sums
      Olwen|f|grass fairy gentle|leaves flowers where she walks
      Blodwen|f|grass fairy gentle|Welsh for white flower
      Harold|m|fighting strong|has a shed
      Cecil|m|poison shy|collects stamps
      Norman|m|normal sleepy|naps with the telly on
      Reginald|m|dragon strong|insists on a tie
      Walter|m|water gentle|goes fishing on Sundays
      Stanley|m|steel strong|can fix anything
      Clive|m|dark cheeky|knows a man who knows a man
      Gerald|m|ground sleepy|very keen on his lawn
      Albert|m|psychic gentle|brilliant hair
      Ernest|m|gentle strong|always means it
      Horace|m|flying dark|wears a splendid hat
      Bernard|m|ice gentle strong|arrives with a flask
      Percy|m|flying brave|small, but gallant
      Wilfred|m|normal gentle|whistles while he walks
      Dilwyn|m|grass gentle|sings in the choir
      Frank|m|fighting cheeky|says what he thinks
      Morris|m|bug happy|does the dance, too
      Archie|m|brave happy|everyone’s favourite
      Betty|f|electric brave|rides a motorbike`) },
    silly: { n: 'Silly', ic: '🤪', list: L(`Sir Bitey|m|dark dragon cheeky|knighted for biting
      Mr Wiggles|m|poison bug water happy|can’t stay still
      Lady Fluff|f|normal fairy ice|very well brushed
      Captain Paws|m|normal brave|in command
      Beans||normal ground happy|toe beans, mostly
      Noot||ice water happy|noot noot
      Bonk||rock fighting strong|the noise it makes
      Boop||happy fairy|right on the nose
      Doof||sleepy ground|not a thought in there
      Chonk||normal strong sleepy|a big one
      Smol||shy bug fairy|a little one
      Big Dave|m|ground rock strong|he’s just Dave
      Kevin|m|normal cheeky|it’s always Kevin
      Steve|m|cheeky steel|yes, Steve
      Sandra|f|poison cheeky|wants to see the manager
      Trousers||cheeky normal|smarty pants
      Wobbles||water poison happy|like jelly
      Snoot||normal cheeky|long in the nose
      Crispy||fire bug|slightly overdone
      Zappy||electric happy|do not stroke
      Tax Return||ghost dark steel|truly frightening
      Monday||ghost dark sleepy|nobody’s favourite
      Snack||cheeky happy|always hungry
      Yeet||flying fighting|and it’s gone
      Spud|m|ground rock gentle|a good solid potato
      Flapjack||flying normal|flaps, and Jack
      Splosh||water happy|in it goes
      Biscuit Thief||cheeky dark|caught in the act
      Professor|m|psychic gentle|has a chart for that
      Legend||dragon brave|in their own lunchtime
      Oops||poison fire cheeky|wasn’t me
      Soggy||water ghost shy|needs a towel`) }
  };
  const MOOD_OF = { Hardy: 'strong', Lonely: 'shy', Brave: 'brave', Adamant: 'strong', Naughty: 'cheeky', Bold: 'brave', Docile: 'gentle', Relaxed: 'sleepy', Impish: 'cheeky', Lax: 'sleepy', Timid: 'shy', Hasty: 'happy', Serious: 'strong', Jolly: 'happy', Naive: 'happy', Modest: 'gentle', Mild: 'gentle', Quiet: 'shy', Bashful: 'shy', Rash: 'brave', Calm: 'gentle', Gentle: 'gentle', Sassy: 'cheeky', Careful: 'gentle', Quirky: 'cheeky' };
  Object.values(LISTS).forEach((x) => { x.list = x.list.filter((n) => n.n.length <= 12); });
  return { LANGS, WORDS, LISTS, MOOD_OF };
})();
