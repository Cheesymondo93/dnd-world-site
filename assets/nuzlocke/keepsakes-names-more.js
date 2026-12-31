/* More names for the diary's nickname helper, by theme and type, so a one-type run never runs dry.
 * Same format as keepsakes-names-food.js. The code at the bottom adds both files to the lists in keepsakes-names.js. */
(() => {
const MORE = {
plants: {
  normal: `Daisy/fh:cheerful on any lawn
Meadow/fg:long grass and sunshine
Barley/g:golden in the breeze
Hay/z:good for a nap
Beech/g:smooth and grey
Bramley/g:an old apple tree
Teasel/c:combs its hair the wrong way
Catkin/g:a tiny fluffy tail
Burdock/c:sticks to your socks
Clover`,
  fire: `Flame Lily/fb:petals like a bonfire
Tigerlily/fb:orange with freckles
Pimpernel/mc:they seek him everywhere
Sunflower/fh:always faces the light
Crocosmia/f:a spray of orange sparks
Zinnia/fh:loves the heat
Azalea/f:blazes in spring
Kindling/b:ready to catch
Maple/g:turns red in autumn
Firethorn/s:red berries, sharp spikes
Autumn/fg:every leaf on fire
Wildfire/b:hard to stop
Saffron/fg:from a purple crocus`,
  water: `Lily/fg:floats on the pond
Waterlily/fg:a seat for frogs
Bulrush/ms:tall by the river
Marsh/y:mind your boots
Brook/fg:a small, chatty stream
Delta/f:where the river meets the sea
Lagoon/z:warm and still
Rain/fg:good for the garden
Puddle/h:made for jumping in
Rill/fy:the smallest of streams
Rapids/b:hold on tight
Cascade/fh:falls beautifully
Current/s:goes with it
Mangrove/s:a forest with wet feet
Iris/fg:a flag beside the water
Sandy/h:from the beach
Driftwood/z:washed up and content`,
  grass: `Ivy/fc:climbs everything
Holly/fc:pretty, but prickly
Laurel/fg:a crown for winners
Myrtle/fg:sweet-smelling evergreen
Bryony/fc:a climbing hedge plant
Primrose/fg:first in spring
Daffodil/h:Welsh and yellow
Tulip/g:neat and upright
Fuchsia/fh:dangling ballerinas
Petunia/fh:always in a hanging basket
Begonia/fg:good in the shade
Oakley/ms:from the oak wood
Oak/ms:slow and mighty
Elm/mg:a grand old tree
Alder/ms:likes its feet wet
Linden/mg:heart-shaped leaves
Sycamore/h:helicopter seeds
Bonsai/g:small but very old
Bamboo/s:grows while you watch
Cactus/c:not a hugger
Sprig/y:just a little bit
Twig/y:a small branch
Thicket/y:easy to hide in
Mulch/mz:cosy round the roots
Topiary/c:cut into a peacock`,
  electric: `Sunny/h:not a cloud in sight
Buttercup/fh:do you like butter?
Primula/fg:yellow and early
Forsythia/f:bright before its leaves
Gorse/s:yellow and spiky
Laburnum/m:golden chains
Broom/c:yellow, and sweeps
Tempest/b:a proper storm
Thunder/s:counts the seconds
Squall/c:sudden and noisy
Static/c:lifts your hair
Aurora`,
  ice: `Snowdrop/fy:first up after winter
Icicle/y:hangs around
Blizzard/s:can’t see a thing
Winter/fg:quiet and white
Drift/z:piles up softly
Flurry/h:a quick dance of snow
Hail/mc:bounces off the roof
Sleet/mc:can’t make its mind up
Glacier/s:slow and unstoppable
Tundra/s:nothing for miles
Permafrost/s:never thaws
Rime/y:frost on every twig
Pine/ms:green all winter
Spruce/ms:smart, and smells of Christmas
Hoarfrost/y:feathery white`,
  fighting: `Oak
Ironwood/s:it sinks in water
Blackthorn/ms:good for a walking stick
Briar/fb:has thorns, will use them
Bramble
Thorn/mb:don’t grab it
Knot/ms:the toughest bit of wood
Teak/ms:hard as anything
Hickory/ms:for baseball bats
Birch/s:bends but holds
Snapdragon/c:pinch it and it bites
Redwood/ms:the tallest there is
Root/ms:won’t be moved
Avalanche/b:here it comes
Gladiolus/ms:named after a sword`,
  poison: `Nightshade/fc:do not eat the berries
Oleander/fc:lovely, and deadly
Aconite/fc:also called wolfsbane
Wolfsbane/c:bad for werewolves
Monkshood/mc:hooded and dangerous
Digitalis/f:foxglove in Latin
Hellebore/fy:blooms in the cold
Mandrake/mc:cover your ears
Toadstool/c:a seat, not a snack
Ragwort/mc:ponies beware
Datura/f:opens at night
Oxalis/f:sour little leaves
Sumac/c:one kind itches
Wisteria/fg:purple waterfalls
Bogbean/c:happy in a swamp
Yew/s:ancient, in the churchyard`,
  ground: `Clay/mg:easy to shape
Sandy
Dusty/mh:needs a bath
Mesa/fs:flat on top
Canyon/ms:deep and echoing
Dune/z:shifts in the wind
Prairie/fg:as far as you can see
Sahara/fs:hot and enormous
Savannah/fg:golden grassland
Burrow/y:snug underground
Furrow/g:a neat little line
Muddy/h:good day out
Peat/mz:thousands of years old
Tumbleweed/c:just passing through
Oasis/g:a welcome sight
Loam/mg:the best soil`,
  flying: `Skye/fg:up there, or in Scotland
Cirrus/y:high and wispy
Cumulus/z:big and fluffy
Nimbus/ms:brings the rain
Stratus/mz:a flat grey blanket
Zephyr/g:the west wind
Gale/fb:hold on to your hat
Gust/mc:took your umbrella
Mistral/ms:a cold French wind
Sirocco/mb:hot from the Sahara
Thistledown/y:floats off
Feather/fg:light as one
Drifter/z:goes where the wind goes
Updraft/b:free ride
Sycamore
Horizon/b:always just ahead`,
  psychic: `Lavender/fz:sweet dreams
Violet/fy:shrinking, supposedly
Pansy/fg:named for a thought
Valerian/mz:helps you sleep
Mugwort/c:for odd dreams
Orchid/fg:rare and particular
Hyacinth/fg:fills the whole room
Jasmine/fg:strongest at night
Bonsai
Moonflower/fy:opens after dark
Passion/fb:a very strange flower
Mimosa/fy:folds up when touched
Magnolia/fg:older than the bees
Honesty/fg:seeds like silver coins`,
  bug: `Buddleia/fh:the butterfly bush
Blossom/fh:buzzing in spring
Petal/fg:dear little thing
Pollen/c:makes you sneeze
Meadow
Garden/g:home
Hedgerow/g:full of life
Leaf Litter/y:where the beetles are
Log Pile/z:five-star hotel
Bark/y:lots going on underneath
Mulberry/fg:silkworms love it
Milkweed/c:monarchs only
Lupin/mc:busy with bees
Aster/fg:last nectar of the year
Foxglove
Honeysuckle/fg:sweet at dusk
Sundew/fc:sticky, and hungry
Twig`,
  rock: `Boulder/ms:not going anywhere
Cobble/mg:smooth underfoot
Crag/ms:rough and high
Cliff/ms:don’t look down
Rocky/mb:gets back up
Ridge/ms:long and high
Gravel/mc:crunches
Shale/fy:splits into layers
Scree/c:slides when you step on it
Summit/b:made it
Everest/ms:the big one
Snowdon/ms:Welsh and windy
Lichen/z:in no hurry at all
Edelweiss/fb:grows where it’s hardest
Tor/ms:a pile on the moor
Cairn/g:shows the way`,
  ghost: `Willow
Wisp/y:lights over the marsh
Haze/fz:not quite there
Fog/my:rolls in quietly
Moonflower
Lichen
Cypress/s:the graveyard tree
Asphodel/fy:the flower of the underworld
Ghost Orchid/y:almost never seen
Deadwood/s:full of life, really
Chrysanth/f:laid on graves in many countries
Yew
Gloaming/y:just after sunset
October/fc:the best month for it
Mildew/mc:in the old attic
Withered/z:past its best`,
  dragon: `Snapdragon
Dracaena/fs:its name means she-dragon
Dragonwort/c:smells dreadful
Tarragon/ms:the little dragon herb
Bearded Iris/b:a flower with a beard
Protea/fs:like a crown on fire
Magma/s:waiting below
Vesuvius/ms:a famous temper
Etna/fs:still smoking
Krakatoa/ms:heard for thousands of miles
Caldera/fs:what’s left after the bang
Volcano/s:may erupt
Cavern/s:plenty of room for gold
Komodo/ms:island of dragons
Monsoon/s:months of rain
Typhoon/s:spins and roars`,
  dark: `Nightshade
Raven/fc:black and clever
Ebony/fs:dark, heavy wood
Blackthorn
Midnight/f:the darkest hour
Shade/y:out of the sun
Umber/m:darkest brown
Soot/mc:black paw prints
Twilight/fy:neither day nor night
Thorn
Sable/fg:black in heraldry
Gloom/mz:needs a lamp
Venus/fc:the flytrap
Bat Orchid/fc:a black flower with whiskers
Black Dahlia/fc:nearly black petals`,
  steel: `Ironwood
Ironbark/ms:a tough Australian tree
Thistle
Holly
Razor Grass/c:cuts if you’re careless
Silver Birch/fg:shines in the wood
Honesty
Spike/mc:pointy
Bristle/mc:stiff and scratchy
Nettle
Sterling Oak/s:solid
Flint
Hailstone/b:dents cars
Ore/m:dug from the hill
Rusty Fern/y:brown in autumn`,
  fairy: `Rose/fg:the classic
Rosie/fh:pink-cheeked
Peony/fg:big, frilly and pink
Blossom
Cherry/fh:blossoms once a year
Sakura/fg:Japanese cherry blossom
Dahlia/fh:a firework of petals
Posy/fg:a little bunch
Camellia/fg:neat winter petals
Hydrangea/fg:pink or blue, by the soil
Lilac/fg:purple and perfumed
Toadstool
Bellflower/fg:rings if you listen
Dewdrop/fy:gone by breakfast
Rainbow/fh:after the rain
Glade/g:where they dance
Forget Me/fy:not
Sweetpea/fg:frilly and fragrant
Marshmallow/fg:it’s a pink flower too`
},
myths: {
  normal: `Argos/mg:Odysseus’s faithful old dog
Arthur/mb:once and future king
Galahad/mg:the purest knight
Gawain/mb:met a green knight
Guinevere/fg:queen of Camelot
Robin/mc:robs the rich
Marian/fb:handy with a bow herself
Pwca/c:a Welsh shape-shifter
Fafnir/mc:guards his gold
Romulus/mb:raised by a wolf
Remus/mc:the other twin
Pandora/fc:opened the box
Midas/mc:everything he touched
Cath Palug/s:a fearsome cat of Welsh legend
Cabal/mb:King Arthur’s hound`,
  fire: `Prometheus/mb:stole fire for everyone
Hephaestus/ms:blacksmith of the gods
Vulcan/ms:Roman god of the forge
Helios/mh:drives the sun across the sky
Phoenix/b:always comes back
Pele/fb:Hawaiian goddess of volcanoes
Agni/mb:Hindu god of fire
Brigid/fg:Irish goddess of poets and smiths
Vesta/fg:Roman goddess of the hearth
Surtr/ms:Norse fire giant
Ifrit/ms:a fiery spirit
Salamander/c:said to live in flames
Kagutsuchi/ms:Japanese god of fire
Chimera/fs:lion, goat, snake and flames
Amaterasu/fg:Japanese goddess of the sun
Hinotori/fb:Japanese firebird`,
  water: `Poseidon/ms:Greek god of the sea
Nereus/mg:the old man of the sea
Nereid/fg:a sea nymph
Naiad/fy:nymph of rivers and springs
Oceanus/ms:the river around the world
Amphitrite/f:queen of the sea
Thetis/fg:mother of Achilles
Siren/fc:don’t listen
Scylla/fs:six heads and a bad mood
Charybdis/fs:a whirlpool with teeth
Kraken/s:takes the whole ship
Leviathan/ms:the great sea monster
Llyr/mg:Welsh god of the sea
Dylan/mh:son of the wave in Welsh legend
Undine/fy:a water spirit
Ondine/fy:a water spirit in love
Kappa/mc:likes cucumbers
Rusalka/fy:Slavic water spirit
Atlantis/f:lost under the waves
Galene/fg:goddess of calm seas
Davy Jones/ms:has a locker
Suijin/mg:Japanese water god
Jason/mb:sailed with the Argonauts
Moby/ms:the white whale
Vivian/fg:the Lady of the Lake`,
  grass: `Demeter/fg:Greek goddess of the harvest
Ceres/fg:Roman goddess of grain
Flora/fh:Roman goddess of flowers
Pan/mc:plays the pipes in the woods
Faunus/mc:Roman god of the wild
Silvanus/mg:Roman god of woods
Dryad/fy:lives in a tree
Daphne/fy:turned into a laurel
Narcissus/mc:loved his reflection
Hyacinthus/mg:became a flower
Blodeuwedd/fc:a Welsh woman made of flowers
Cernunnos/ms:horned god of the forest
Green Man/mg:leaves for a beard
Osiris/mg:Egyptian god of new growth
Kodama/y:a Japanese tree spirit
Idunn/fg:keeper of the golden apples
Yggdrasil/s:the Norse world tree
Pomona/fg:Roman goddess of fruit
Sherwood/mb:where Robin Hood hid`,
  electric: `Zeus/ms:throws the thunderbolts
Jove/mh:Jupiter’s other name
Perun/ms:Slavic god of thunder
Indra/ms:Hindu god of storms
Taranis/ms:Celtic god of thunder
Mjolnir/s:Thor’s hammer
Thunderbird/b:its wings make the thunder
Raiju/c:a Japanese lightning beast
Tlaloc/ms:Aztec god of rain and lightning
Shango/mb:Yoruba god of thunder
Electra/fb:a bright Greek name
Magni/ms:Thor’s strong son
Tesla/mb:a legend of a different sort`,
  ice: `Boreas/ms:the Greek north wind
Ymir/ms:the first frost giant
Jotunn/s:a Norse giant
Jack Frost/mc:nips at your nose
Yeti/ms:big feet, warm coat
Yuki Onna/fy:Japan’s snow woman
Snow Queen/fs:cold heart, nice palace
Kai/my:stolen by the Snow Queen
Gerda/fb:walked through the snow for a friend
Bigfoot/my:only blurry photos
Sedna/fs:Inuit mother of the sea
Morozko/mg:Russian Father Frost
Cailleach/fs:brings winter to Scotland
Ullr/mb:Norse god on skis
Krampus/mc:Santa’s grumpy friend
Rimefax/m:his mane drips the morning dew`,
  fighting: `Ares/mb:Greek god of war
Achilles/ms:mind the heel
Hector/mb:Troy’s champion
Ajax/ms:a giant of a warrior
Spartan/b:one of three hundred
Leonidas/mb:led the three hundred
Theseus/mb:beat the Minotaur
Perseus/mb:beat Medusa
Atalanta/fb:outran everyone
Hippolyta/fb:queen of the Amazons
Xena/fb:warrior princess
Bellona/fs:Roman goddess of war
Beowulf/mb:fought Grendel bare-handed
Tyr/mb:gave a hand for the gods
Valkyrie/fb:carries heroes home
Brunhilde/fb:the best-known Valkyrie
Boudica/fb:queen who took on Rome
Spartacus/mb:no, I am
Cu Chulainn/mb:Ireland’s great hero
Scathach/fs:trained him to fight
Fionn/mb:leader of the Fianna
Lancelot/mb:best knight at the table
Samson/ms:don’t cut his hair
Goliath/ms:the big one
David/mb:beat the big one
Gilgamesh/ms:hero of the oldest epic
Enkidu/mg:his wild best friend
Hachiman/ms:Japanese god of warriors
Benkei/ms:a warrior monk who held a bridge
Momotaro/mb:the peach boy
Mulan/fb:took her father’s place
Sun Wukong/mc:the Monkey King`,
  poison: `Medusa/fs:don’t look
Hydra/fs:cut one off, two grow back
Lamia/fc:half woman, half snake
Echidna/fs:mother of monsters
Circe/fc:turned sailors into pigs
Medea/fc:knew her potions
Hecate/fs:Greek goddess of magic
Basilisk/ms:a deadly stare
Orochi/ms:eight-headed Japanese serpent
Nidhogg/ms:gnaws the world tree’s roots
Grendel/ms:came up from the swamp
Baba Yaga/fc:her house has chicken legs
Apophis/ms:Egyptian serpent of chaos
Cleopatra/f:met an asp
Borgia/fc:careful with the wine
Asclepius/mg:healer with a snake on his staff
Python/ms:the serpent of Delphi
Tsuchigumo/s:Japan’s giant spider`,
  ground: `Gaia/fg:the Earth herself
Geb/mg:Egyptian god of the earth
Minotaur/ms:lost in the maze
Antaeus/ms:strong while he touched the ground
Golem/ms:made of clay
Cerberus/ms:three heads, one tail
Sphinx/fc:answer the riddle
Khufu/ms:had a very big pyramid
Ramses/ms:the great pharaoh
Horus/mb:falcon-headed Egyptian god
Nefertiti/f:a famous profile
Imhotep/mg:designed the first pyramid
Terra/fg:Roman mother earth
Pegasus/mb:struck a spring from the ground
Epona/fg:goddess of horses
Rhiannon/fg:rode a horse nobody could catch
Knocker/c:taps in Cornish mines
Coblyn/mc:a Welsh mine goblin
Set/mc:Egyptian god of the desert`,
  flying: `Pegasus
Daedalus/ms:built the wings
Huginn/mg:Odin’s raven, thought
Muninn/mg:Odin’s raven, memory
Simurgh/fg:wise Persian bird
Roc/ms:carries off elephants
Garuda/ms:king of birds in Hindu legend
Aeolus/mg:keeper of the winds
Zephyrus/mg:god of the west wind
Notus/m:the south wind
Eurus/m:the east wind
Harpy/fc:steals your lunch
Horus
Cupid/mc:watch the arrows
Gabriel/mg:a very important angel
Peter Pan/mc:won’t grow up
Tengu/mc:long nose, fast wings
Quetzal/ms:short for the feathered serpent
Phoenix`,
  psychic: `Oracle/fg:knows already
Delphi/fg:where the oracle sat
Pythia/fs:the priestess of Delphi
Cassandra/fy:always right, never believed
Morpheus/mz:god of dreams
Psyche/fg:goddess of the soul
Sibyl/fg:a prophetess
Taliesin/mg:Welsh poet and shape-shifter
Baku/mz:eats bad dreams
Sandman/mz:brings the sleep
Nimue/fc:out-witched Merlin
Seshat/fg:Egyptian goddess of writing
Minerva/fg:Roman goddess of wisdom
Mimir/mg:the wisest head in Norse myth
Norn/fy:weaves your fate
Clotho/fg:spins the thread of life
Genie/mh:three wishes
Aladdin/mc:found the lamp
Solomon/mg:very wise king
Calliope/fg:muse of epic poetry
Ganesha/mg:remover of obstacles`,
  bug: `Arachne/fc:out-wove a goddess
Anansi/mc:the trickster spider
Khepri/mg:the Egyptian scarab god
Scarab/g:a lucky beetle
Tithonus/mz:turned into a cicada
Jorogumo/fc:Japan’s spider lady
Mothman/my:seen near a bridge
Psyche
Melissa/fg:Greek for honey bee
Deborah/fb:Hebrew for bee
Aristaeus/mg:Greek god of beekeeping
Titania/fg:queen of the fairies
Moth/my:a fairy in A Midsummer Night’s Dream
Mothra/fb:a film legend
Selket/fs:Egyptian scorpion goddess
Pixie/fc:tiny wings, big ideas
Penelope/fg:wove all day, unpicked all night`,
  rock: `Medusa
Golem
Gargoyle/ms:sits on the roof
Sisyphus/ms:keeps pushing
Cyclops/ms:one eye, big rocks
Polyphemus/ms:the most famous cyclops
Cronus/ms:king of the Titans
Rhea/fg:mother of the gods
Petra/fs:a city carved in rock
Troll/ms:stone by sunrise
Ogmore/ms:where a Welsh giant’s treasure lies
Idris/ms:a giant with a mountain chair
Gogmagog/ms:the last giant of Albion
Finn McCool/ms:built the Giant’s Causeway
Stonehenge/s:nobody’s quite sure
Moai/ms:a very long stare
Colossus/ms:stood at Rhodes
Goliath`,
  ghost: `Charon/ms:rows you over the river
Styx/f:the river of the underworld
Lethe/fz:the river of forgetting
Thanatos/mg:Greek god of death
Melinoe/fy:Greek goddess of ghosts
Osiris
Nephthys/fg:Egyptian guardian of the dead
Hel/fs:Norse ruler of the dead
Banshee/fy:wails at the window
Dullahan/ms:Ireland’s headless rider
Poltergeist/c:throws the plates
Wraith/y:barely there
Orpheus/mg:looked back
Eurydice/fy:was right behind him
Marley/mg:rattles his chains
Hamlet/my:saw a ghost
Banquo/my:turned up to dinner
Yurei/fy:a Japanese ghost
Obake/c:a Japanese spook
Casper/mh:the friendly one
Gwyn/ms:Welsh king of the otherworld
Arawn/ms:lord of Annwn
Ankou/mg:collects souls in Brittany
Hollow/my:Sleepy, usually`,
  dragon: `Fafnir
Smaug/ms:also guards his gold
Tiamat/fs:dragon of the sea
Bahamut/ms:holds up the world
Ladon/ms:guarded the golden apples
Nidhogg
Ryujin/ms:Japanese dragon king of the sea
Shenlong/ms:Chinese spirit dragon
Yinglong/ms:a winged Chinese dragon
Quetzal
Wyvern/b:two legs, two wings
Drake/mb:a smaller dragon
Wyrm/ms:no legs, all trouble
Lambton/ms:the worm from the well
Knucker/mc:a Sussex water dragon
George/mb:usually on the other side
Uther/mb:Pendragon
Pendragon/b:head dragon
Sigurd/mb:slew one
Siegfried/mb:bathed in the blood
Ddraig/ms:the red dragon of Wales
Colchis/f:where one guarded the Fleece
Vritra/ms:held back the rivers
Zilant/ms:winged dragon of Kazan
Zmey/mc:three heads, Slavic
Chimera
Hydra
Lindworm/ms:a wingless serpent
Cadmus/mb:planted dragon’s teeth
Melusine/fy:half serpent on Saturdays`,
  dark: `Erebus/ms:darkness itself
Eris/fc:threw the golden apple
Nemesis/fs:always catches up
Hecate
Cerberus
Garm/ms:Hel’s guard dog
Skoll/mb:the wolf who chases the sun
Hati/mb:the wolf who chases the moon
Lycaon/mc:the first werewolf
Mordred/mc:King Arthur’s undoing
Lilith/fs:a night spirit
Vlad/mc:doesn’t drink wine
Dracula/mc:invite him in
Set
Apophis
Rasputin/mc:very hard to get rid of
Reynard/mc:the trickster fox
Coyote/mc:trickster of the desert
Raven/fc:stole the light
Barghest/s:a black dog of Yorkshire
Black Shuck/ms:East Anglia’s ghost dog
Gwyllgi/s:Welsh dog of darkness
Moriarty/mc:a clever villain
Puck/mc:that merry wanderer of the night`,
  steel: `Hephaestus
Vulcan
Talos/ms:the bronze giant
Achilles
Mjolnir
Gungnir/s:Odin’s spear
Gram/mb:the sword that slew Fafnir
Durendal/s:Roland’s sword
Caliburn/b:Excalibur’s older name
Aegis/fg:Athena’s shield
Damocles/my:mind the sword
Wayland/ms:legendary smith
Weyland/ms:another spelling, same hammer
Brokkr/ms:the dwarf who forged Thor’s hammer
Sindri/mc:his clever brother
Dvalin/ms:a Norse dwarf
Tin Man/mg:wanted a heart
Percival/mg:found the Grail
Bedivere/mg:threw the sword back
Camelot/f:shining walls
Galahad
Gauntlet/b:thrown down
Kusanagi/b:Japan’s sacred sword
Ogun/ms:Yoruba god of iron
Goibniu/ms:smith of the Irish gods
Gofannon/ms:Welsh god of the forge`,
  fairy: `Titania
Oberon/ms:king of the fairies
Puck
Mab/fc:queen who brings dreams
Tinkerbell/fc:clap if you believe
Tink/fc:small and cross
Aphrodite/fg:Greek goddess of love
Venus/fg:Roman goddess of love
Cupid
Eros/mc:Greek Cupid
Selene/fg:Greek goddess of the moon
Diana/fb:Roman goddess of the moon
Eos/fh:Greek goddess of the dawn
Aine/fg:Irish fairy queen
Niamh/fg:from the land of youth
Oisin/mg:three hundred years in fairyland
Tylwyth/y:the Welsh fair folk
Unicorn/y:trusts only a few
Pixie
Brownie/mg:tidies up at night
Nymph/fy:lives in the woods
Hebe/fh:Greek goddess of youth
Thalia/fh:one of the three Graces
Cinderella/fg:home by midnight
Sprite/c:quick and small
Cobweb/fy:one of Titania’s fairies
Hathor/fh:Egyptian goddess of joy
Chang’e/fg:the lady in the moon
Arwen/fg:gave up forever`
},
space: {
  normal: `Belka/fb:flew to space and came home
Strelka/fb:Belka’s co-pilot
Felicette/fb:the first cat in space
Earthling/h:from around here
Ham/mc:the first chimp in space
Copernicus/mg:put the sun in the middle`,
  fire: `Solar/h:powered by sunshine
Corona/f:the sun’s crown
Solstice/fh:the longest day
Betelgeuse/ms:a giant red star
Aldebaran/ms:the bull’s red eye
Supernova/fb:goes out with a bang
Venus/fg:the hottest planet
Helix/m:a nebula like an eye
Booster/mb:first stage
Mercury/mb:nearest the sun`,
  water: `Tide/s:pulled by the moon
Enceladus/ms:an icy moon that sprays the sea into space
Aquarius/mg:the water carrier
Pisces/fg:two fish in the stars
Delphinus/mh:the dolphin constellation
Cetus/ms:the whale in the stars
Naiad/fy:Neptune’s innermost moon
Proteus/m:a lumpy moon of Neptune
Hydrus/m:the little water snake
Kepler/mg:worked out the orbits
Ganymede/ms:the biggest moon of all`,
  grass: `Terra/fg:our own planet
Eden/fg:a garden, or a new world
Flora/fg:an asteroid
Ceres/fg:a dwarf planet named for harvest
Biosphere/g:everything alive
Virgo/fg:holds an ear of wheat
Spica/fg:the brightest star in Virgo
Pan/mc:a tiny moon of Saturn
Greenwich/mg:where time starts`,
  electric: `Flash/b:blink and it’s gone
Photon/b:nothing is faster
Ion/mb:charged up
Plasma/f:too hot to be a gas
Proton/mh:always positive
Electron/y:always negative
Magnetar/ms:the strongest magnet out there
Gamma/fb:a powerful ray
Radar/mg:sees you coming
Voyager/b:still sending signals
Marconi/mh:sent the first radio waves over the sea`,
  ice: `Halley/fg:back in 2061
Ariel/fg:a bright moon of Uranus
Miranda/fc:a patchwork moon
Oberon/m:an outer moon of Uranus
Uranus/mc:the sideways planet
Charon/my:Pluto’s biggest moon
Eris/fc:the one that got Pluto demoted
Sedna/fy:a very distant little world
Oort/mz:a cloud of sleeping comets
Hale Bopp/mh:the great comet of 1997
Tethys/fg:an icy moon of Saturn`,
  fighting: `Leo/mb:the lion in the stars
Regulus/mb:the lion’s heart star
Bellatrix/fb:the female warrior, in Orion
Apollo/mb:got to the moon
Armstrong/mb:one small step
Buzz/mb:second on the moon
Gagarin/mb:first into space
Valentina/fb:first woman in space
Ripley/fb:don’t touch her cat`,
  poison: `Venus
Scorpius/ms:the scorpion in the stars
Nebula
Serpens/fc:a snake in two halves
Hydra/fs:the longest constellation
Toxin/mc:not from this planet
Titan
Xeno/mc:from far away
Miasma/fc:an alien fog
Gas Giant/s:mostly hot air`,
  ground: `Rover/mg:drives about on Mars
Curiosity/fc:a Mars rover
Oppy/fb:planned for 90 days, lasted 14 years
Spirit/mb:Oppy’s twin rover
Crater/ms:something landed here
Moondust/fy:gets everywhere
Tharsis/ms:where the biggest volcanoes are
Regolith/m:moon soil, properly
Taurus/ms:the bull in the stars
Ares/mb:the red planet’s Greek name`,
  flying: `Falcon/mb:lands itself
Soyuz/ms:reliable, and Russian
Orbit/h:round and round
Apogee/b:the highest point
Skylab/m:America’s first space station
Eagle/mb:has landed
Artemis/fb:back to the moon
Columbia/f:the first shuttle in space
Ariane/f:a European rocket
Ginny/fb:the little helicopter on Mars
Corvus/mc:the crow constellation
Vulpecula/fc:the little fox in the stars
Stardust/fy:we’re all made of it`,
  psychic: `Galaxy/f:hundreds of billions of stars
Andromeda/fg:the galaxy next door
Cosmos/mg:all of it
Astra/fg:the stars, in Latin
Stella/fg:star, in Italian
Celeste/fg:heavenly
Einstein/mc:it’s all relative
Hawking/mg:a brief history of brilliance
Sagan/mg:billions and billions
Hubble/mg:sees a very long way
Webb/mg:sees even further
Libra/fg:the balanced one
Parallax/m:depends where you stand
Zodiac/c:what’s your sign?
Quark/mc:up, down, strange or charm`,
  bug: `Beetlejuice/mc:don’t say it three times
Scorpio/ms:the sting in the zodiac
Musca/fc:the fly constellation
Butterfly/fg:a nebula with wings
Beehive/h:a buzzing star cluster
Nymph/fy:not fully grown
Lander/mb:six legs and a soft landing
Mantis/s:probably an alien
Ladybird/fh:has been to space
Arabella/fb:a spider who spun a web in space
Anita/fb:Arabella’s fellow space spider
Glowworm/y:a very low star`,
  rock: `Asteroid/s:tumbling through space
Ceres
Vesta/fs:a very bright asteroid
Pallas/fs:one of the biggest asteroids
Moonrock/s:a very expensive souvenir
Meteora/f:a shooting star
Bennu/mg:an asteroid we visited
Deimos/my:Mars’s smaller moon
Crater
Mimas/mc:looks like the Death Star
Olympus/ms:the tallest mountain on Mars
Ganymede`,
  ghost: `Void/s:nothing there
Umbra/fy:the darkest part of a shadow
Penumbra/fy:the edge of a shadow
Black Dwarf/y:what a star leaves behind
White Dwarf/y:a star’s small ghost
Dark Matter/y:there, but unseen
Vacuum/c:no one can hear you
Wormhole/c:out the other side
Roswell/my:definitely just a balloon
Neutrino/y:passes right through you
Boson/mc:hard to find
Lunar/fy:of the moon`,
  dragon: `Thuban/ms:once the pole star, in Draco
Drago/ms:from the stars
Orion
Alphard/ms:the heart of the water snake
Etamin/f:the brightest star in Draco
Rastaban/ms:the head of the serpent
Giausar/m:a star in the dragon’s tail
Galactus/ms:very hungry
Cosmic/b:as big as it gets
Nibiru/ms:the planet that isn’t there
Andromeda
Saturn/ms:the one with the rings
Hyperion/ms:a moon like a sponge
Supergiant/s:won’t last, but what a show
Quasar
Starship/s:the tallest rocket yet`,
  dark: `Void
Black Hole/s:not even light gets out
Horizon/y:the event sort
Dark Star/fs:hard to spot
Vader/ms:breathes heavily
Umbra
New Moon/fy:the one you can’t see
Darkside/mc:of the moon
Lupus/mb:the wolf in the stars
Canis/mb:the dog in the stars
Abyss/s:stares back
Blackout/c:who turned off the stars?
Algol/mc:the winking demon star
Nyx/f:a tiny moon of Pluto`,
  steel: `Voyager
Satellite/g:always overhead
Hubble
Apollo
Curiosity
Probe/mb:goes first
Lander
Pioneer/b:first past Jupiter
Cassini/mg:toured Saturn’s rings
Huygens/mb:landed on Titan
Philae/fy:bounced onto a comet
Rosetta/fb:chased the comet
Canadarm/s:a very long reach
Mir/mg:a Russian space station
Discovery/fb:flew more than any other shuttle
Endeavour/fb:the youngest shuttle
Robby/mg:a very old robot
Android/c:dreams of electric sheep
Shuttle/b:there and back
Capsule/y:small and tough`,
  fairy: `Stardust
Twinkle/fh:how I wonder
Starlight/fg:star bright
Moonbeam/fy:soft and silver
Moonlight/fg:good for dancing
Stella
Celeste
Venus
Cassie/fh:short for Cassiopeia
Titania/fg:the biggest moon of Uranus
Astrid/fh:sounds like the stars
Starry/fh:all over
Maia/fg:one of the seven sisters
Electra/f:another of the seven sisters
Cordelia/fg:a small moon of Uranus
Juliet/fg:another moon of Uranus
Puck/mc:a small dark moon of Uranus`
},
music: {
  normal: `Hum/z:under its breath
Whistle/h:while you work
Ditty/fh:short and silly
Solo/mb:on its own
Duet/g:needs a friend
Chorus/h:everyone knows this bit
Elton/mh:big glasses
Ringo/mh:the one on the drums
Fiddle/c:fit as one`,
  fire: `Salsa/fh:hot steps
Flamenco/mb:stamps and claps
Disco/h:burn, baby, burn
Fuego/mb:fire, on the dancefloor
Hendrix/mb:set his guitar alight
Prodigy/mc:a firestarter
Bolero/ms:builds and builds
Samba/fh:carnival time
Rumba/fh:slow, quick, quick
Inferno/ms:the disco sort
Adele/fs:set fire to the rain`,
  water: `Shanty/h:all together now
Ripple/fg:from a harp
Bubbles/fh:always blowing them
Ebb/z:and flow
Yellow Sub/mh:we all live in one
Wellerman/mb:soon may he come
Handel/mg:wrote music for the water
Swan Lake/fg:Tchaikovsky’s feathers
Debussy/mg:wrote the sea
Marimba/fh:like raindrops
Waves/z:on repeat`,
  grass: `Woodwind/g:made of trees
Reed/mg:makes the clarinet sing
Clarinet/fg:warm and woody
Bluegrass/h:fast banjos
Folk/g:from the village green
Woodstock/mh:peace and mud
Pan Pipe/mc:from the woods
Fern/fg:sings quietly
Vivaldi/mh:four seasons
Maypole/h:round we go`,
  electric: `Techno/b:all night
Synth/mc:plugged in
Amp/ms:goes up to eleven
Fender/ms:a legendary guitar
Gibson/ms:the other legendary guitar
Electro/h:plugged in and dancing
Dubstep/s:wait for the drop
Remix/c:again, but louder
Angus/mc:in school shorts, highly charged
Volt/mb:turned up
Moog/mc:an early synth
Theremin/y:played without touching
Boombox/h:on one shoulder
Daft Punk/c:never took the helmets off
Queenie/fs:will rock you`,
  ice: `Carol/fg:sung in the snow
Jingle/h:all the way
Bells/h:silver ones
Sleigh/h:ride
Elsa/fs:let it go
Nutcracker/mb:a Christmas ballet
Bjork/fc:from Iceland
Ice Ice/mc:baby
Chill/z:lo-fi beats
Bing/mg:dreaming of a white one
Crosby/mg:the voice of Christmas
Mariah/fh:defrosts every November
Triangle/y:one small ting`,
  fighting: `Rocky/mb:runs up the steps
Eye Tiger/b:the thrill of the fight
Rhythm/b:in every punch
Punk/mc:three chords and a shout
Metal/ms:headbangs
Mosh/mc:elbows out
Drummer/ms:hits things for a living
Taiko/ms:big Japanese drums
Haka/ms:stamps the ground
March/ms:left, right
Anthem/s:hand on heart
Wagner/ms:sends in the Valkyries
Conga/h:join the line
Snare/mc:rat-a-tat
Timpani/s:the big ones at the back
Kung Fu/mb:everybody was fighting
Brass/ms:marching band
Bamba/mh:La`,
  poison: `Toxic/fc:taste of a poison paradise
Britney/fh:sang about it
Poison/mc:every rose has its thorn
Grunge/mc:from a damp garage
Sting/mc:every breath you take
Ozzy/mc:bit a bat
Alice/mc:Cooper, that is
Sludge/mz:very slow metal
Venom/mc:a very loud band
Hex/fc:a spell in a song
Purple Haze/c:all in the brain`,
  ground: `Bassline/s:shakes the floor
Rhythm
Didge/mz:a very low hum
Tuba/ms:oom
Oompah/mh:pah
Bagpipe/ms:heard two valleys away
Hoedown/h:in the barn
Cowbell/c:needs more
Cash/ms:walked the line
Johnny/mc:be good
Stomp/ms:stamp, stamp, clap
Boots/b:made for walking
Maraca/fh:shake it`,
  flying: `Piccolo/y:the smallest and highest
Flute/fg:light as air
Falsetto/mh:very high
Soprano/fb:shakes the windows
Whistle
Birdie/fh:does the dance
Songbird/fg:first up in the morning
Lark/fh:ascending
Freebird/b:never ends
Wings/h:McCartney’s other band
Eagles/m:check out any time you like
Trill/fh:a fluttery note
Fanfare/b:announce yourself
Kazoo/c:anyone can play it
Bugle/mb:wakes everyone up`,
  psychic: `Bach/mg:maths you can hear
Chopin/mg:poetry on a piano
Prelude/fy:just the beginning
Opus/mg:a great work
Rhapsody/fb:is this the real life?
Bohemian/c:thunderbolt and lightning
Magic Flute/g:Mozart’s spell
Pink Floyd/mc:shine on
Ziggy
Trance/z:eyes closed
Mantra/g:over and over
Lyric/fg:the words
Etude/fg:practice makes perfect
Satie/mg:quiet and odd
Einaudi/mg:for thinking to
Harp/fg:for angels`,
  bug: `Beatle/mh:one of four
Ringo
McCartney/mh:the cute one
Lennon/mg:imagine
Harrison/mg:the quiet one
Buddy/mh:Holly, with his Crickets
Cricket/mh:sings with its legs
Buzzy/h:makes its own music
Bumblebee/fh:Rimsky-Korsakov’s flight
Cicada/s:the loudest singer of all
Jitterbug/h:a very fast dance
Kazoo
Adam Ant/mc:stand and deliver
Hum
Tarantella/fh:the spider-bite dance
Violin/fg:with tiny legs`,
  rock: `Rocky
Roller/mh:rock and
Rockstar/b:trashes the hotel room
Axl/mc:welcome to the jungle
Slash/mc:big hat, big solo
Jagger/mc:moves like him
Mick/mc:a Rolling Stone
Keith/ms:the other Rolling Stone, still going
Ronnie/mh:also a Stone
Freddie/mb:the champion
Bon Jovi/mb:halfway there
Meatloaf/ms:like a bat out of hell
Lemmy/ms:very loud
Glam Rock/h:glitter and platforms
Stoney/ms:rolls
Granite/ms:heavier than metal
Power Chord/s:no fingers were harmed
Hard Rock/s:has a café
Zeppelin/ms:led the way`,
  ghost: `Thriller/mc:in a red jacket
Requiem/fg:for the departed
Elegy/fy:a sad farewell
Phantom/mc:lives under the opera
Organ/ms:in an empty church
Moonwalk/mc:glides backwards
Danse/fc:macabre
Dirge/mz:slow and sad
Theremin
Hush/fy:quiet now
Whisper/fy:careless
Swansong/fg:the last and best
Fade Out/y:quieter and quieter`,
  dragon: `Puff/mg:the magic dragon
Wagner
Orchestra/s:the whole lot
Opera/fs:until the big one sings
Pavarotti/ms:shook the rafters
Imagine/mb:Dragons
Dio/ms:the horns came from him
Metallica/ms:nothing else matters
Maiden/fs:made of iron
Gong/ms:one hit is plenty
Crescendo/s:louder and louder
Fortissimo/s:as loud as it goes
Finale/b:the big finish
Symphony/fs:four movements
Rex/ms:T, the band
Power Ballad/b:wind machine on`,
  dark: `Goth/y:black eyeliner
Siouxsie/fc:and the Banshees
Morrissey/my:heaven knows he’s miserable
Joy Div/my:tears us apart
Sabbath/ms:black
Zeppelin
Cash
Nick Cave/ms:brings the red right hand
Billie/fc:the bad guy
Eilish/fc:where do we go when we fall asleep?
Noir/mc:a saxophone in the rain
Sax/mc:smooth, after dark
Minor Key/y:the sad one
Emo/my:it’s not a phase
Prince/mc:purple rain`,
  steel: `Metal
Triangle
Trombone/mc:slides
Trumpet/mb:announces itself
Cornet/mb:a small, bright trumpet
Tin Whistle/h:from an Irish pub
Steel Drum/h:Caribbean sunshine
Steely Dan/mc:very smooth
Gong
Harmonica/fg:in the top pocket
Jukebox/h:put a coin in
Vinyl/g:spins and crackles
Gramophone/g:his master’s voice
Brass Band/s:at the bandstand
Iron Maiden/fs:up the irons
Kraftwerk/ms:we are the robots
Tuning Fork/g:perfect pitch
Xylophone/fh:every X in the alphabet
Chime/fg:on the hour`,
  fairy: `Sugar Plum/fg:dances in The Nutcracker
Pop Star/fh:sings into a hairbrush
Kylie/fh:can’t get you out of my head
Taylor/fc:shake it off
Swiftie/fh:friendship bracelets
Dua/fh:has new rules
Ariana/fg:big ponytail, high notes
Cher/fs:believes
Whitney/fh:wants to dance with somebody
Cyndi/fh:just wants to have fun
Madonna/fb:like a prayer
Baby Spice/fh:pigtails
Harp
Twirl/fh:round and round
Ballet/fg:on tiptoes
Pirouette/fg:a spin on one toe
Tutu/fh:pink and stiff
Musicbox/fy:wind it up`
},
treasure: {
  normal: `Button/mh:from the sewing box
Marble/mg:cream and swirly
Penny/fh:find one, pick it up
Tuppence/fh:tiny and dear
Farthing/my:the smallest old coin
Keepsake/g:hold on to it
Heirloom/g:handed down
Ivory/fg:creamy and smooth`,
  fire: `Carnelian/fb:an orange-red stone
Sunstone/h:sparkles like embers
Rubina/fg:little ruby
Scarlet/fb:the brightest red
Brimstone/ms:and fire
Pyrite/mc:fool’s gold, named for fire
Jacinth/fg:a red-orange gem
Copper
Spinel/fc:was mistaken for a ruby for centuries`,
  water: `Marina/fg:where the boats sleep
Azure/fg:bright sky blue
Lapis/mg:deepest blue
Turquoise/fg:sea and sky together
Larimar/fg:blue, from the Caribbean
Doubloon
Booty/c:pirate treasure
Anchor/ms:keeps you steady
Galleon/ms:sunk with all its gold
Nautilus/mg:a perfect spiral
Conch/fg:hear the sea
Cowrie/fg:a shell once used as money
Abalone/fh:rainbow inside
Mizzen/mb:the mast at the back
Seaglass/fy:smoothed by the waves
Cutlass/fb:sharp and shiny`,
  grass: `Peridot/fg:light green and bright
Malachite/ms:green swirls
Olivine/fg:olive-green crystal
Verdite/g:rich green stone
Emerald
Jadeite/ms:the rarer jade
Moss Agate/g:a garden in a stone
Greenback/mc:a dollar
Amberley/fg:tree treasure
Laurels/b:never rest on them
Tsavorite/f:a bright green garnet`,
  electric: `Citrine/fh:yellow quartz
Nugget/mc:struck gold
Bling/c:very shiny
Goldie
Golden/h:a good retriever of things
Midas/mc:everything turned gold
Electrum/ms:gold and silver together
Tourmaline/fc:gets charged when it’s warm
Spark/b:from a flint
Bullion/ms:solid gold bars
Jackpot/h:bells and lights
Sovereign/s:a proper gold coin`,
  ice: `Crystal/fg:clear and bright
Zircon/mh:sparkles like diamond
Selenite/fg:pale as the moon
Larimar
Icebox/c:full of diamonds
Platinum/s:pale and precious
Glass/y:handle with care
Prism/fh:splits the light
Lustre/fg:a soft shine
Tiffany/fg:in a pale blue box
Koh i Noor/fs:the mountain of light
Pearl
Chandelier/fg:swings a bit`,
  fighting: `Trophy/b:top shelf
Medal/b:round the neck
Champion/b:wears the belt
Bloodstone/b:green with red spots
Knuckles/ms:brass ones
Garnet
Bronze
Shield/s:first in the league
Belt/s:heavyweight
Laurels
Victor/mb:to him, the spoils
Carbuncle/mc:a red gem, or a spot
Gauntlet/b:gold, with stones in
Plunder/c:taken fair and square
Red Jasper/s:a warrior’s stone
Rosette/fh:first prize`,
  poison: `Amethyst/fg:purple crystal
Fluorite/fc:glows under UV
Mercury
Arsenic/mc:and old lace
Cinnabar/fc:red, and full of mercury
Sulphur/mc:yellow and smelly
Sugilite/fc:very rare and very purple
Charoite/fg:swirly purple stone
Iolite/fg:violet-blue
Verdigris/mc:green on old copper
Tanzanite/f:found in only one place
Cobra Ring/c:the ruby is its eye
Poison Ring/c:opens on a hinge
Uranium/ms:handle with tongs`,
  ground: `Geode/y:plain outside, sparkly inside
Jasper
Agate/fg:stripes from the earth
Ochre/fg:the first paint
Sienna/fg:warm brown earth
Amber
Nugget
Relic/y:dug up
Fossil/z:been here a while
Pharaoh/ms:buried with the lot
Tigereye/b:gold and brown stripes
Sandstone/mg:warm in the sun
Umber/mg:dark brown earth
Dig Site/h:mind the string
Hoard/s:found with a metal detector
Trove/fh:treasure, usually`,
  flying: `Celestite/fg:sky-blue crystal
Azure
Skylar/fh:blue all over
Plume/fh:for a fancy hat
Quill/mg:for writing maps
Kite/mh:on a long string
Compass/g:points home
Turquoise
Locket
Magpie/fc:steals the shiny things
Spyglass/b:land ahoy
Tiara/fc:for special occasions`,
  psychic: `Amethyst
Crystal
Lapis
Azurite/fg:deep blue, for deep thoughts
Rose Quartz/fg:for love
Iolite
Sapphire
Sapphira/fg:thinks in blue
Talisman/mg:keeps you safe
Amulet/fg:worn for luck
Rune/fy:carved with a secret
Tarot/fc:pick a card
Pendulum/z:back and forth
Mirror/y:who’s the fairest?
Hourglass/g:every grain counts`,
  bug: `Amber
Scarab/g:carved for luck
Brooch/fg:a jewelled beetle
Jewel/fh:a very shiny beetle
Gilded/fg:golden wings
Silk/fg:worth its weight in gold
Goldbug/mc:led to the treasure
Tigereye
Beryl
Bead/fy:one tiny round one
Beady/c:little shiny eyes
Sequin/fh:catches the light
Emerald
Enamel/fg:bright and hard
Filigree/fg:delicate wings of wire
Bijou/fg:small and pretty
Bauble/h:hangs from a branch`,
  rock: `Granite/ms:kitchen worktops, mostly
Basalt/ms:dark volcanic rock
Marble
Agate
Geode
Gneiss/mc:said like nice
Schist/mc:say it carefully
Dolomite/ms:a mountain range’s worth
Rubble/mc:it used to be a wall
Pumice/my:a rock that floats
Limestone/mg:made of old shells
Galena/fs:heavy and silvery
Feldspar/mg:the most common mineral there is
Gemma/fh:Latin for gem
Bedrock/ms:where the Flintstones live
Ingot/ms:heavy for its size
Hematite/ms:shiny and dark
Flintlock/mb:one shot`,
  ghost: `Moonstone
Opal
Onyx
Jet/mc:black, from Whitby
Urn/y:handle with care
Relic
Tarnish/my:needs a polish
Cameo/fy:a face in a brooch
Mourning/fy:Victorian jewellery
Sixpence/fy:no longer spent
Amethyst
Lantern/g:a light in the attic
Phantom Gem/y:a crystal inside a crystal
Antique/z:older than it looks
Obol/y:a coin for the ferryman
Curse/c:should have left it in the tomb
Hope/fc:a cursed blue diamond`,
  dragon: `Hoard
Treasure/fh:mine
Ruby
Bloodstone
Jewel
Sceptre/s:for waving at people
Orb/g:round and royal
Regalia/fs:the whole outfit
Dragonstone/s:fit for an egg
Ransom/mc:pay up
Bullion
Vault/ms:locked
Goldfinger/mc:loves only gold
Jade Dragon/s:carved and coiled
Bounty/c:wanted, dead or alive
Imperial/s:a very big topaz
El Dorado/m:the lost city of gold
Tyrant/ms:wants all of it
Monarch/s:wears the crown
Rex/ms:Latin for king
Regina/fs:Latin for queen
Crown Jewel/f:kept in the Tower`,
  dark: `Obsidian
Jet
Onyx
Ebony/fs:black piano keys
Swag/mc:in a stripy bag
Loot/c:finders keepers
Heist/c:nobody move
Lockpick/c:click
Burglar/mc:in a small black mask
Pickpocket/c:check your wallet
Smuggler/mb:watch the wall, my darling
Contraband/c:hidden in the cellar
Magpie
Black Pearl/fb:very rare, very fast ship
Black Opal/fc:every colour in the dark
Blackbeard/mb:his treasure’s still out there
Raffles/mc:a gentleman thief
Hematite
Jackdaw/mc:a small, clever thief
Tourmaline`,
  steel: `Platinum
Titanium/s:light and very strong
Chrome/s:you can see your face in it
Nickel/mc:five cents
Zinc/mg:stops the rust
Pewter/mg:soft and grey
Bismuth/mh:rainbow staircase crystals
Tungsten/ms:the last metal to melt
Iridium/f:rarer than gold
Osmium/ms:the heaviest of all
Palladium/s:rare and shiny
Rhodium/f:very expensive indeed
Tin/my:the tenth anniversary
Ingot
Anvil/ms:heavy in every way
Rivet/mg:holds it all together
Padlock/ms:nobody’s getting in
Keyring/h:jingles
Hematite
Pyrite
Galena
Cog/mg:keeps things turning
Clockwork/h:wind it up
Gauge/m:reads the pressure
Penny
Shilling/mg:old money
Florin/mh:two shillings
Coppers/c:down the back of the sofa`,
  fairy: `Rose Quartz
Opaline/fg:milky and rainbowed
Crystal
Tiara
Princess/fc:and don’t forget it
Jewel
Sparkle/fh:covered in glitter
Glitter/fh:you’ll never get it all out
Sequin
Diamante/f:pretend diamonds
Amethyst
Pearlie/fh:whites
Charm/fh:on a bracelet
Bracelet/g:made by a friend
Ribbon/fg:tied in a bow
Lacey/fg:delicate edges
Trinket
Bauble
Kunzite/fg:pale pink gem
Morganite/fg:peachy pink gem
Wishbone/h:pull it`
},
people: {
  normal: `Joan/fg:does the church flowers
Barbara/fh:brings a trifle
Brenda/fc:heard it from Sheila
Sheila/fc:heard it first
Derek/mg:has the kettle on
Ronald/mg:wears slippers all day
Gordon/mg:cuts the hedge dead straight
Hilda/fg:knits for everyone
Muriel/fg:keeps mints in her handbag`,
  fire: `Enid/fb:burns the toast, eats it anyway
Seamus/mh:always by the fire
Bridie/fh:makes the hottest curry
Ambrose/mg:toasts crumpets on a fork
Aidan/mb:his name means little fire
Blaze/mb:named his own dog this
Desmond/mc:in charge of the barbecue
Rosalind/fb:a fiery redhead in her day
Ignatius/mb:a name with fire in it
Nora/fb:warms the bed first
Rufus/mb:red hair, once`,
  water: `Marina/fh:swims in the sea in January
Marjorie/fh:never misses aqua aerobics
Morgan/mg:his name means sea-born
Murray/mg:goes crabbing with the grandkids
Neville/mg:keeps an allotment pond
Muriel
Rodney/mc:owns a very small boat
Nigel/mg:likes canals
Dougal/ms:swims in lochs
Meredith/fg:walks along the beach
Barnaby/mh:never without his wellies
Captain Bob/mc:never been to sea
Hamish/ms:fishes in all weathers
Pearl/fg:one string, always on`,
  grass: `Ivy/fc:ninety and still climbing ladders
Olive/fg:makes excellent chutney
Rosemary/fg:has a herb garden
Myrtle/fg:presses flowers
Lilian/fg:won best roses in 1974
Monty/mg:talks to the compost
Percival/mg:very proud of his marrows
Alan/mh:cheerful about gardening
Beatrix/fg:drew rabbits
Forrest/mg:life is like a box of chocolates
Heather/fg:walks ten miles before lunch
Flora/fg:can grow anything`,
  electric: `Eddie/mh:plays the electric organ
Franklin/mb:flew a kite in a storm
Sparky/mh:a retired electrician
Trevor/mg:fixes radios
Len/mg:changes everybody’s light bulbs
Benjamin/mb:very good with keys and kites
Watt/ms:James, of the kettle
Faraday/mg:kept in a cage
Alessandro/m:made the first battery
Mavis/fh:up at five every day
Elaine/fh:dances in the kitchen
Stan/mh:does the Christmas lights`,
  ice: `Noel/mh:born at Christmas
Ingrid/fs:from a long way north
Bjorn/ms:his name means bear
Olaf/mh:likes warm hugs
Sven/mg:skis to the shops
Astrid/fg:knits enormous jumpers
Gudrun/fs:swims in frozen lakes
Lars/mg:built his own sauna
Edmund/mc:tempted by Turkish delight
Shackleton/mb:never lost a man
Amundsen/mb:first to the South Pole
Eirlys/fg:Welsh for snowdrop
Eira/fg:Welsh for snow
Freda/fg:leaves the window open`,
  fighting: `Bruce/ms:quick hands
Sylvester/ms:runs up steps
Mildred
Ali/mb:floats like a butterfly
Henry/mb:boxed in the navy
Matilda/fs:her name means mighty in battle
Louisa/fb:her name means famous warrior
Marcus/mb:named after the god of war
Boris/ms:arm-wrestles in the pub
Bertha/fs:carries the piano herself
Gertrude/fs:her name means strong spear
Duncan/mb:a dark warrior, by name
Kelly/fb:has a black belt
Big Barry/ms:runs the boxing club
Hulk/ms:calm, usually
Tyson/ms:lovely with pigeons
Conan/ms:reads poetry
Arnold/ms:he’ll be back
Rosie/fb:can do it`,
  poison: `Agatha/fc:knows eleven poisons
Morticia/fc:cuts the heads off roses
Lucrezia/fc:pours the tea herself
Edna/fc:her soup is dangerous
Hilary/fc:says what everyone’s thinking
Mortimer/mc:keeps odd jars
Griselda/fc:grows nightshade
Vera/fc:suspects the vicar
Severus/mc:master of potions
Rowena/fc:has a recipe for everything
Nanny Ogg/fc:don’t ask about the hedgehog
Silas/mc:keeps snakes
Esme/fc:won’t say what’s in it
Sidney/mc:smells faintly of pickles`,
  ground: `Doug/ms:digs
Barney/mh:loves a tractor
Clay/mg:a potter
George/mg:his name means farmer
Georgina/fg:rides a big horse
Seth/ms:farms the top field
Jethro/ms:has a combine harvester
Adam/mg:his name means earth
Tony/mg:digs trenches on telly
Mortimer
Digby/mh:the biggest dog in the world
Humphrey/ms:sits down slowly
Dusty/fh:son of a preacher man
Phyllis/fg:excellent leeks`,
  flying: `Amelia/fb:flew the Atlantic alone
Orville/mh:the Wright brother who went first
Wilbur/mb:the other Wright brother
Amy/fb:flew solo to Australia
Biggles/mb:chocks away
Robin/mh:visits every morning
Martin/mh:back every summer
Jay/mc:loud and handsome
Phineas/mc:keeps parrots
Bertrand/mg:races pigeons
Maverick/mb:feels the need for speed
Goose/mh:Maverick’s best friend
Avis/fg:Latin for bird
Jonathan/mb:a seagull with ideas`,
  psychic: `Sybil/fg:sees it in the tea leaves
Mystic Meg/fc:predicts the lottery
Sabrina/fc:has a talking cat
Merle/mg:does card tricks
Cedric/mg:a wizard at crosswords
Hugo/mg:his name means mind
Sophia/fg:Greek for wisdom
Ophelia/fy:a bit dreamy
Ptolemy/mg:maps the stars
Cornelius/mg:has read every book
Prudence/fg:thinks first
Quentin/mg:does sudoku in pen
Archimedes/mg:thinks best in the bath
Hypatia/fg:taught maths in Alexandria
Uri/mc:keep him away from the spoons
Derren/mc:knew you’d pick this one`,
  bug: `Charlotte/fg:some pig
Boris
Buzz/mh:never stops
Bea/fh:busy
Beattie/fh:very busy
Debbie/fh:her name means bee
Melissa/fg:keeps three hives
Vespa/fc:Italian for wasp
Barry/mh:loves jazz, according to him
Adam
Anthony/mh:Ant for short
Antonia/fh:very organised
Shelob/fs:lives up the back stairs
Aragog/ms:has a big family
Webster/mg:a weaver, by name
Woolly/mg:turns into a moth
Jiminy/mg:let your conscience be your guide
Gregor/my:woke up changed`,
  rock: `Peter/ms:his name means rock
Pierre/mc:a French stone
Rocco/ms:built like a wall
Cliff/mh:on a summer holiday
Mason/ms:builds walls
Sandy/mh:from the beach
Craig/ms:his name means rock
Stanley
Fred/mh:yabba dabba doo
Barney
Wilma/fg:Fred’s wife
Dwayne/ms:raises one eyebrow
Mary Anning/fb:found the sea dragons
Doris
Petra/fs:rock, in Greek
Garnet/ms:an old miner
Alun/mh:Welsh and solid
Rhodri/ms:prop forward
Bryn/mg:Welsh for hill`,
  ghost: `Winnie/fg:still in the back bedroom
Ebenezer/mc:visited by three spirits
Jacob/ms:rattles
Agatha
Maud
Cuthbert/my:haunts the pantry
Wednesday/fy:doesn’t smile
Lurch/ms:you rang?
Myrtle
Sir Nick/mg:nearly headless
Beatrice
Elvira/fc:mistress of the dark
Ichabod/my:met a headless horseman
Lenore/fy:nevermore
Edgar/my:wrote about ravens
Annabel/fy:by the sea
Barnabas/my:sleeps in the day
Constance/fy:won’t leave
Abigail/fy:only seen on the stairs`,
  dragon: `Reginald
Drake/mb:finished his game of bowls first
Norbert/mg:hatched in a hut
Elliott/mg:Pete’s dragon
Idris/mg:Ivor the Engine’s dragon
Eustace/mc:turned into one
Daenerys/fb:brought three
Hiccup/mh:trained one
Leonard/ms:a lion’s name
Maximus/ms:the greatest, in Latin
Augustus/ms:an emperor’s name
Victoria/fs:not amused
Barty/mc:a Welsh pirate, Black Bart
Winston/ms:never surrenders
Napoleon/mc:not actually that short
Cassius/ms:shook up the world
Alexander/ms:conquered everything
Olwen
Owain/mb:a Welsh prince
Glyndwr/mb:Owain, last Welsh Prince of Wales
Llewelyn/mb:Wales’s great prince
Genghis/ms:a very big family
Horatio/mb:one eye, one arm, no fear`,
  dark: `Mortimer
Sheila
Ronnie/mc:one of the twins
Reggie/mc:the other twin
Del Boy/mc:this time next year
Rodders/mc:his plonker
Fagin/mc:reviews the situation
Dodger/mc:the artful one
Bonnie/fc:drives the getaway car
Clyde/mc:robs the bank
Capone/mc:forgot his taxes
Corleone/mc:makes you an offer
Vito/mc:remembers favours
Salem/mc:a talking black cat
Damien/mc:it’s all for him
Agnes
Wednesday
Heathcliff/ms:out on the moors
Blackadder/mc:has a cunning plan
Baldrick/mc:had the plan`,
  steel: `Smith/ms:from the forge
Isambard/mb:built bridges in a tall hat
Brunel/mb:never thought small
Ferris/ms:his name means iron
Farrah/f:good with a blowtorch
Wallace/mc:invents things for toast
Gromit/mg:fixes what he invents
Telford/ms:built the bridge
Isaac/mg:an apple told him
Ernie/mh:drove the fastest milk cart
George
Bessie/fs:an old, reliable car
Thomas/mc:a cheeky little tank engine
Gordon
Percy
Tony Stark/mc:made it in a cave
Margaret/fs:the iron one
Rosie
Lovelace/fg:the first programmer
Turing/mg:cracked the code
Babbage/mg:dreamt up the computer
Robbie/mg:a kind robot
Marvin/mz:brain the size of a planet`,
  fairy: `Nerys/fg:makes the best Welsh cakes
Fay/fg:her name means fairy
Faye/fg:another fairy
Tinks/fc:short for something
Poppy/fh:fancies herself a princess
Barbara
Penelope/fh:pink cadillac
Dolores/fc:nothing but kittens on her walls
Ariel/fc:traded her voice
Belle/fg:always reading
Alice/fg:fell down a hole
Wendy/fg:second star to the right
Glinda/fg:the good one
Elphaba/fb:the misunderstood one
Dot/fh:tiny
Dotty/fh:a bit, yes
Cordelia/fg:the kindest daughter
Rosalie/fg:bakes heart-shaped biscuits
Trixie/fc:does magic tricks
Mitzi/fh:very small handbag
Lottie/fh:on a sugar rush
Clara/fg:danced with the Nutcracker`
},
silly: {
  normal: `Floof/g:mostly fur
Fluffy/c:three heads, probably
Mr Tibbs/mc:they call him that
Good Boy/mg:who is?
Goober/mc:a bit daft
Derp/c:tongue out
Bob/mg:just Bob
Potato Cat/z:round and still
Blep/c:tongue sticks out a bit
Mlem/c:licks its own nose
Loaf/z:legs tucked under
Socks/mh:different colours at the ends
Bumbag/c:very useful
Mr Normal/m:nothing to see here
Average Joe/m:solidly fine
Dave/mh:hello, Dave
Nigel/mc:does impressions of nobody
Bargain/c:reduced to clear`,
  fire: `Toasty/h:just right
Hot Stuff/c:and knows it
Smokey/m:sets off the alarm
Singe/mc:where are your eyebrows?
Scorchy/c:mind the curtains
Hot Mess/c:trying its best
Matchstick/c:don’t play with it
Flamey/h:does what it says
Bonfire/h:stand back
Boiler/ms:needs a service
Radiator/z:cats love it
Arson Dave/mc:it wasn’t him
Burnie/mh:feel it
Hot Potato/c:pass it on
Overcooked/c:ten more minutes, they said
Lava Lamp/z:very relaxing
Sir Burny/mc:knighted for arson
Thermostat/c:dad has noticed`,
  water: `Drippy/y:someone fix that tap
Splash/h:everyone’s wet now
Squirt/c:watch out
Blub/y:blub blub
Glub/z:glub
Bubbles/fh:pops up everywhere
Moist/c:sorry
Damp Dave/m:never quite dries
Fishy/c:something’s off
Finn/mh:has several
Gil/mh:short for gills
Jaws/mc:needs a bigger boat
Plop/c:in it goes
Puddles/h:oh, not on the carpet
Wet Wipe/c:a bit feeble
Soup Dragon/f:lives on the moon
Dory/fh:what was I saying?
Nemo/mb:found him
Leaky/y:put a bucket under it
Plumber/m:can’t come till Tuesday
Bath Time/h:all aboard
Snorkel/h:breathes funny
Sharknado/s:too much
Titanic/s:unsinkable
Wavey/h:hello!
Sponge Bob/mh:absorbent
Captain Fin/mb:rules the pond`,
  grass: `Leafy/g:green and proud
Salad Dave/m:came with the burger
Lawnmower/s:hungry
Weedy/y:needs some sunlight
Planty/g:it’s a plant
Mr Leaf/m:turned over a new one
Twiggy/fy:very thin
Groot/ms:is
Hedge Fund/c:very rich bush
Compost/z:warm and smelly
Bushy/h:needs a trim
Hay Fever/c:achoo
Treebeard/ms:don’t be hasty
Photosynth/z:eats sunshine
Kermit/mg:it’s not easy
Sproutlet/y:new here
Veg Box/g:delivered weekly
Mow Money/c:mow problems`,
  electric: `Buzz/h:to infinity
Sparky/h:chews cables
Wifi/c:what’s the password?
Battery/s:not included
Shocker/c:didn’t see that coming
Bzzt/c:ow
Pikaboo/fc:I see you
Low Battery/z:nought per cent
Plug/mc:three pins
Lightbulb/h:had an idea
Watts Up/mc:not much, you?
Ohm/mz:very relaxed
Ampy/h:over-excited
Extension/c:lead the way
Fuse/mc:short one
Power Cut/c:find the candles
Bluetooth/c:won’t connect
Charger/ms:who’s taken it?
Bill/mc:the electricity one
Taser/c:hands up
Hairdryer/h:blows hot`,
  ice: `Brrr/y:put a coat on
Snowy/mb:Tintin’s best friend
Frosty/mh:with a corncob pipe
Chilly/y:shut that door
Freezer/ms:peas on the left
Cold Feet/y:not sure about this
Mr Freeze/mc:full of ice puns
Pingu/mh:noot noot
Icebreaker/h:so, what do you do?
Snot/c:it’s this weather
Sniffles/y:pass a tissue
Thermals/g:mum insisted
Windchill/c:feels like minus nine
Penguini/mh:slides about
Coldplay/m:all yellow
Defrost/z:give it an hour
Cool Bean/h:very relaxed
Snow Joke/c:it’s cold out here
Igloo/g:no corners`,
  fighting: `Biff/mc:a comic-book punch
Pow/b:right in the kisser
Kapow/b:with stars
Wallop/s:that’ll do it
Whack/c:a mole
Slap/c:that’s for nothing
Donk/s:the sound of a headbutt
Gym Bro/ms:do you even lift?
Leg Day/s:never skipped
Biceps/ms:sun’s out
Sweaty/c:did a warm-up
Muscles/ms:has them
Tiny/ms:enormous
Bruiser/ms:soft inside
Hugs/g:squeezes too tightly
Fisticuffs/b:put them up
Karate Kev/mb:yellow belt
Elbow/mc:to the ribs
Mr Punch/mc:that’s the way to do it
Scrappy/mc:let me at him
Sweatband/h:very eighties
Burpee/s:nobody likes them
Dumbbell/ms:heavy, not clever
Headbutt/b:thinks with it
Thumb War/c:one, two, three, four
Suplex/s:mind the table
Nap Time/z:for the other one`,
  poison: `Stinky/c:open a window
Whiffy/c:what is that?
Pongo/mc:smells a bit
Niff/c:faint but there
Fumes/c:hold your breath
Bogey/mc:better out than in
Gunk/c:in the plughole
Ooze/z:slowly, everywhere
Icky/y:do not touch
Yuck/c:put it down
Blergh/c:not well
Bin Bag/c:Tuesdays only
Sewer Dave/m:never invited in
Sir Stinks/mc:knighted from a distance
Smelly Cat/y:it’s not your fault
Febreze/f:nice try
Biohazard/s:wear gloves
Mouldy/y:back of the fridge
Rash/mc:don’t scratch
Itchy/mc:his friend’s Scratchy
Stink Bomb/c:run
Gas Leak/c:it was the dog
Sock Drawer/c:enter at your own risk
Old Trainer/c:left in the car
Trev/mc:always got a cough`,
  ground: `Digger/mh:can he dig it?
Mucky/h:just been washed, too
Dirtbag/c:affectionate
Mudpie/h:made it for you
Sandy Pants/c:should have brought a towel
Muddy Paws/h:all over the sofa
Speed Bump/z:lies in the road
Pothole/c:reported to the council
Mr Mole/my:short-sighted
Bob Build/mh:yes he can
Gary/ms:just Gary
Big Dig/s:mind the pipes
Earthy Dave/m:composts
Tractor/ms:holds up traffic
Quake/s:did you feel that?
Shaky/y:spoons everywhere
Wellies/h:by the back door
Sinkhole/s:where’s the car?
Molehill/y:not a mountain`,
  flying: `Birdbrain/c:pecks its reflection
Flappy/h:mind the pipes
Beaky/mc:sticks it in everything
Birb/h:a very round bird
Seagull Dave/mc:wants your chips
Chip Thief/c:the seaside’s worst
Squawk/c:five in the morning
Tweety/h:thought it saw a cat
Big Bird/mg:friendly and yellow
Ryanair/c:lands with a fanfare
EasyJet/c:no legroom
Turbulence/c:belts on
Jet Lag/z:what day is it?
Pigeon Pete/mc:lives at the station
Mr Beaky/mc:very pointy
Cloud Nine/h:very pleased
Flaps/h:down for landing
Layover/z:nine hours in Frankfurt
Airmiles/h:nearly enough for Leeds
Parachute/y:just in case
Winging It/c:no plan at all
Bird Bath/g:all day long
Sky News/c:breaking`,
  psychic: `Big Brain/g:lots of thoughts
Spoony/mc:bends them
Knew It/c:saw this coming
Mind Reader/c:rude thoughts, please stop
Hmmm/z:thinking
Boffin/mg:in a white coat
Egghead/mc:beat one on the telly
Smarty/c:has the pants
Wizard Dave/mc:does kids’ parties
Overthink/y:but what if
Third Eye/g:needs three-legged glasses
Headache/z:from all the thinking
Know It All/c:actually…
Deja Vu/c:have we met?
Vibes/g:only good ones
Google/c:ask it anything
Brain Fog/z:why did I come in here?
Eureka/h:out of the bath
Abra Dave/mc:and for his next trick
Riddle/mc:me this
Horoscope/c:avoid Geminis
Sudoku/g:always a nine left over`,
  bug: `Buggy/c:needs a patch
Glitch/c:not a feature
Bitey/c:little and nippy
Crawly/c:creepy’s friend
Legs/c:count them
Eight Legs/c:or six
Wriggles/h:can’t hold still
Itchy
Zzz/z:in your ear at night
Buzz Off/c:rude
Bugsy/mc:tiny gangster
Fly Tip/c:council’s been called
Swat/mc:missed
Nope/c:get the glass
Get A Glass/c:and some paper
Big Moth/y:loves the lamp
Lamp Lover/y:it’s so bright
Lampy/y:must reach it
Bath Spider/y:every single morning
Squish/g:please don’t
Splat/c:on the windscreen
Beetle Dave/m:rolls things
Bug Report/c:can’t reproduce it
Creepy/c:not on purpose
Sir Buzz/mb:of the hedge
Antony Ant/mh:very strong for his size
Wormy/y:small and pink
Leggy/f:all the way down
Clicky/h:makes odd noises
Hopper/mh:gone
Speckles/h:dots everywhere
Wingnut/mc:a bit loose
Sticky Feet/c:on the ceiling
Pest/c:affectionate`,
  rock: `Rocky Dave/ms:solid bloke
Dwayne/ms:The, to his friends
Pet Rock/g:very low upkeep
Thud/s:it landed
Clonk/s:right on the toe
Lumpy/g:in all the right places
Craggy/ms:needs moisturiser
Doorstop/z:very good at it
Paperweight/z:its dream job
Rock Bottom/y:only way is up
Paper/c:beats it, somehow
Scissors/c:hates this one
Geoff/ms:short for geology
Sir Rocks/ms:a lot
Speed Bump
Brick/ms:thick as
Breezeblock/ms:holds up a shed
Concrete/s:still setting
Gravel Dave/m:has a driveway
Stubbed Toe/c:every time
Roly/mh:poly
Clumpy/h:heavy feet
Boulderdash/c:and downhill
Hard Hat/b:safety first
Tony Rock/m:his real surname`,
  ghost: `Boo/fc:did I scare you?
Spooky/c:oooooh
Spook/mc:jumps out of cupboards
Boo Hoo/y:cries through walls
Boogie/mc:man
Bedsheet/c:two holes for eyes
Ghosted/y:left on read
Sir Boo/mc:haunts politely
Cold Spot/y:brr
Creaky/y:third stair
Bump/c:in the night
Gary Ghost/mc:haunts a semi
Ghoulia/fc:a beautiful name
Boolean/mc:true or boo
Scooby/mh:would do it for a snack
Shaggy/my:zoinks
Zoinks/y:let’s split up
Not Here/c:definitely nobody
Dead Tired/z:long night haunting
Overdue/c:it’s the library
Lost Sock/y:one of a pair
Unpaid Bill/mc:keeps coming back
Under Bed/y:don’t look
Mr Floaty/mh:no legs, no problem
See Through/y:his excuses
Ex Parrot/mc:has ceased to be
Attic Dave/my:nobody’s told him
Ouija/fc:moved by itself`,
  dragon: `Scaly/c:needs lotion
Sir Scales/mb:on a very small horse
Rawr/c:means I love you in dinosaur
Roary/mh:very loud, very small
Danger/c:his middle name
Big Lad/ms:look at the size of him
Chungus/ms:big
Lizard Dave/m:keeps warm on a rock
Godzilla/ms:mind the buildings
Zilla/fs:Godzilla’s little sister
Barney/mh:loves you
T Wrecks/mc:can’t clap
Dino Dave/mh:short arms
Toothless/mg:has teeth
Mushu/mc:dishonour on your cow
Tiny Tyrant/c:bossy
Big Teeth/c:all the better
Snappy/mc:mind your fingers
Chompy/c:eats shoes
Overlord/s:of the living room
Final Boss/s:save first
Trogdor/mc:burninator
Mr Big/ms:and he is
Hoarder/c:won’t throw it out
Smoke Alarm/c:sorry, that was me
Mildly Cross/c:very small roar
Terry Dactyl/mc:silent P
Dave Dragon/m:accountant
Mega Dave/ms:Dave’s final form`,
  dark: `Edgelord/c:nobody understands
Broody/y:stares out of windows
Batman/ms:because
Nana Nana/fc:Batman
Sneaky/c:didn’t see a thing
Sneaky Pete/mc:up to something
Bad Egg/c:slightly
Evil Dave/mc:not that evil
Menace/c:to society
Rascal/c:but look at that face
Villain/c:has a cat and a chair
Grumpy/mc:one of seven
Moody/y:door slams
Gremlin/c:no food after midnight
Goblin/c:in a dressing gown
Bin Raider/c:two in the morning
Trash Panda/c:a raccoon, officially
Dark Dave/mc:wears black to the beach
Naughty/c:step
Emo Phil/my:writes poems
Lights Out/z:switch it off
Traffic Cone/c:borrowed
Taxman/mc:has questions
Mondays/z:don’t
Mr Shady/mc:will the real one stand up
Suspect/c:number one
Alibi/fc:was at home all night
Robber Dave/mc:stripy jumper`,
  steel: `Clank/s:heavy footsteps
Clunk/s:click, every trip
Tinny/c:rattles
Robo Dave/m:beep
Beep/h:boop
Beep Boop/h:is definitely human
Dishwasher/c:you’ve loaded it wrong
Toaster/c:judges your bread
Ikea/fc:one screw left over
Allen Key/m:lost straight away
WD Forty/m:stops the squeak
Squeaky/y:needs oil
Spanner/mc:in the works
Bolts/mh:a few loose
Nuts/c:and bolts
Hoover/ms:hungry
Forklift/ms:certified
Bin Lid/mc:a decent shield
Tin Can Dan/m:kicked about
Saucepan Sam/m:wears one on his head
Sir Clanky/mb:shining armour
Error/c:turn it off and on
Robot Steve/m:not a robot
Kettle Dave/mh:always on
Heavy/s:yes, thank you
Sat Nav/fc:turn around where possible
Magnet Dave/m:stuck to the fridge
Trolley/c:one wonky wheel
Staples/mc:jammed`,
  fairy: `Sparkles/fh:gets everywhere
Princess Paw/f:on a velvet cushion
Lady Pinks/fg:only wears one colour
Glitterbomb/c:never fully cleaned up
Fluffball/g:all fluff, no ball
Cutie Pants/h:adorable and aware of it
Miss Fluff/fg:won’t get her paws wet
Pinky/fh:swear
Pom Pom/fh:round and fluffy
Snuggles/g:five more minutes
Cuddles/g:wants some
Huggy/g:come here
Fairy Liquid/f:kind to hands
Tooth Fairy/fc:inflation’s hit a pound
Diva/fc:no blue sweets in the dressing room
Drama/fc:queen
Wish List/h:three items max
Hocus/c:pocus
Pocus/c:hocus
Bibbidi/fh:bobbidi
Abra/fc:cadabra
Twinkletoes/f:light on its feet
Squee/h:too cute
Uwu/c:what’s this?
Awww/g:look at its little face
Dreamy/fz:head in the clouds
Lil Bean/g:tiny
Fluffington/m:Lord
Lord Fluff/mg:of Pillow Manor
Dame Sparkle/f:for services to glitter`
}
};
const MOODS = { b: 'brave', g: 'gentle', c: 'cheeky', h: 'happy', z: 'sleepy', y: 'shy', s: 'strong' };
/* Adds 'Name/codes:about' lines to one of the lists. A name that is already there just gains the extra type. */
function add(list, types) {
  const by = new Map(list.map((x) => [x.n.toLowerCase(), x]));
  Object.entries(types).forEach(([type, text]) => text.split('\n').forEach((line) => {
    const at = line.indexOf(':'), [n, codes = ''] = (at < 0 ? line : line.slice(0, at)).split('/'), key = n.toLowerCase();
    let x = by.get(key);
    if (!x) { x = { n, sex: (codes.match(/[mf]/) || [''])[0], tags: [...codes].map((c) => MOODS[c]).filter(Boolean), about: line.slice(at + 1) }; by.set(key, x); list.push(x); }
    if (!x.tags.includes(type)) x.tags.push(type);
  }));
}
const { LISTS } = window.KEEP_NAMES;
add(LISTS.food.list, window.KEEP_NAMES_FOOD);
Object.entries(MORE).forEach(([theme, types]) => add(LISTS[theme].list, types));
})();
