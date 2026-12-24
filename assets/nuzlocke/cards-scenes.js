/* Scene ideas for the memento cards (cards.js). One idea per line: title | what the Pokémon is doing | what you are doing.
 * {P} is the Pokémon ("Biscuit" or "the Pikachu"). The last part follows your description ("A young trainer … sits on the bank"), and is
 * left out if you keep yourself off the card. `card` ideas suit the small picture on a normal card, `full` ideas fill a whole full art card.
 * They have to work for a Pokémon of any size, so nobody is ridden or carried here (see SMALL and BIG for those). */
window.CARD_SCENES = (() => {
  const L = (s) => s.trim().split('\n').map((x) => { const [t, p, w] = x.split('|').map((y) => y.trim()); return { t, p, w }; });
  const TYPE = {
    normal: { card: L(`
      Sunday morning kitchen | {P} waits beside a wobbling stack of pancakes in a sunny farmhouse kitchen, nose twitching, flour everywhere | stands at the stove mid-flip, a pancake in the air
      Rainy day blanket fort | {P} peeks out of a blanket fort strung with fairy lights while rain runs down the window behind | lies inside the fort reading by torchlight`), full: L(`
      The endless wheat field | {P} stands in a golden wheat field at sunset that rolls away to the horizon, seeds drifting through the light like sparks | walks a few steps behind, one hand trailing through the wheat
      Lantern festival | {P} gazes up as hundreds of paper lanterns rise over the rooftops of an old town, every colour reflected in its eyes | lets go of one last glowing lantern beside it`) },
    fire: { card: L(`
      The blacksmith’s forge | {P} keeps a village forge burning, orange light and flying sparks all around it | hammers a glowing horseshoe in a leather apron far too big for them
      Toasting marshmallows | {P} toasts a marshmallow to perfection with its own warmth under a starry sky, looking very proud | holds out a second marshmallow on a long stick, laughing`), full: L(`
      Heart of the volcano | {P} stands on a ledge of black rock above a glowing lava lake, embers swirling up around it like a crown | stands just behind with a scarf blowing in the hot wind, face lit orange
      Phoenix sky | {P} calls out as the clouds behind it catch the sunset and seem to burst into the shape of huge burning wings | shields their eyes and smiles up at the blazing sky`) },
    water: { card: L(`
      Puddle champion | {P} lands in an enormous puddle on a cobbled street, the splash frozen in mid-air like glass | jumps in at the very same moment in bright wellington boots
      Lighthouse keeper | {P} watches a storm roll in from the gallery of a red-and-white lighthouse, spray flying | leans on the railing in a yellow raincoat, holding a lamp`), full: L(`
      Under the glass sea | {P} glides through a sunken temple, shafts of blue light pouring past broken columns and ribbons of kelp | swims alongside in an old brass diving helmet, one hand reaching out
      Riding out the great wave | {P} rises in front of a towering curling wave, every drop catching the light, in the spirit of an old woodblock print | stands steady in a tiny wooden boat below, pointing the way`) },
    electric: { card: L(`
      The old arcade | {P} brings a dusty arcade back to life, every machine around it suddenly blinking and glowing | mashes the buttons of the nearest game, tongue poking out
      Midnight radio | {P} powers a crackling old radio on a rooftop full of aerials, the city lights spread out behind | sits cross-legged with headphones on, turning the dial`), full: L(`
      Catching the storm | {P} stands on a mountain peak as a huge branching bolt of lightning lights up the whole sky behind it | stands beside it with hair on end and arms thrown wide
      Neon rain | {P} walks down a rain-soaked city street at night, neon signs in pink and blue reflected in every puddle | walks alongside under a clear umbrella, face lit by the signs`) },
    grass: { card: L(`
      The secret greenhouse | {P} dozes among giant ferns in an overgrown glass greenhouse, sunlight falling in green and gold patches | waters a row of seedlings, sleeves rolled up
      Harvest morning | {P} sits proudly on a wooden cart piled with pumpkins, apples and sunflowers | leads the cart down a leafy lane with a straw in their mouth`), full: L(`
      The ancient tree | {P} rests between the roots of a colossal ancient tree, its branches filling the whole sky, glowing pollen drifting down | sits against the trunk looking straight up in wonder
      Spring follows you | {P} walks across a grey winter field and bright flowers burst open in every footprint, spring spreading out behind it | follows along the path of flowers, coat open, catching petals`) },
    ice: { card: L(`
      Frozen pond waltz | {P} spins across a frozen pond, scratching a perfect spiral into the ice | wobbles after it on skates with arms windmilling
      Snow café | {P} serves snow cones from a little stall built out of ice bricks | sits at the counter in a bobble hat, choosing a flavour`), full: L(`
      Beneath the northern lights | {P} stands on a snowy ridge beneath green and violet northern lights that sweep across the whole sky | stands next to it wrapped in a thick coat, breath glowing in the cold
      The crystal cave | {P} stands inside a cavern of towering blue ice crystals, its reflection repeated a hundred times around it | holds up a lantern that turns every crystal gold`) },
    fighting: { card: L(`
      Dawn training | {P} holds a perfect fighting stance on a wooden dojo porch as the sun comes up through the mist | copies the pose next to it, slightly wobbly, headband on
      Arm-wrestling night | {P} grins across a table in a packed mountain inn, ready for an arm-wrestling match | rolls up a sleeve on the other side of the table, already losing`), full: L(`
      The waterfall trial | {P} stands unmoved beneath a thundering waterfall, water exploding off its shoulders into mist and rainbows | trains on the rocks below, soaked and determined
      The final round | {P} raises its head in the middle of an ancient arena, dust hanging in beams of light, thousands of petals falling from the stands | runs in from the edge of the ring to hug it`) },
    poison: { card: L(`
      The potion shop | {P} watches bubbling purple bottles in a crooked little potion shop, very pleased with the smell | stirs a cauldron in goggles, eyebrows slightly singed
      Neon mushrooms | {P} sits under glowing violet mushrooms, painting patterns on the caps | draws in a notebook by the light of the mushrooms`), full: L(`
      The violet marsh | {P} emerges from a moonlit marsh of glowing purple flowers and drifting mist, beautiful and a little dangerous | crosses the marsh behind it on stepping stones, lantern in hand
      Alchemist’s tower | {P} stands before a round tower window, swirls of violet and green vapour curling into constellations around it | reaches up to touch one of the vapour stars`) },
    ground: { card: L(`
      Dig site discovery | {P} uncovers a huge fossil in a desert dig, covered head to toe in sand | brushes dust off a bone in an explorer’s hat, mouth wide open
      Mud day | {P} is absolutely covered in mud and has never been happier | sits in the mud next to it, just as covered, holding up two thumbs`), full: L(`
      Canyon at dusk | {P} stands on a sandstone arch above a vast red canyon, the sun setting behind it and long shadows stretching for miles | sits on the edge of the arch, looking out over it all
      Sleeping giants | {P} walks between colossal half-buried stone statues as a sandstorm clears and the first stars appear | walks beside it with a scarf over their face, looking tiny next to the statues`) },
    flying: { card: L(`
      Kite day | {P} tangles itself in the string of a bright patchwork kite on a windy hill | runs downhill holding the other end of the string
      The post office in the clouds | {P} sorts letters at a tiny post office on a mountain top, stamps stuck all over it | passes over a parcel tied with string, wearing a postal cap`), full: L(`
      Above the clouds | {P} soars over a sea of golden clouds at sunrise, islands of rock floating in the distance | flies just behind in a patched-up little glider, whooping
      City of windmills | {P} is caught in a spiral of feathers and petals high above a valley of hundreds of turning windmills | stands on the tallest windmill with arms stretched into the wind`) },
    psychic: { card: L(`
      Floating library | {P} makes every book in a grand old library float open around it, pages fluttering | hangs in mid-air among the books, upside down and still reading
      Fortune teller’s tent | {P} gazes into a crystal ball in a velvet tent, soft light swirling inside it | leans in from the other side of the table, wide-eyed`), full: L(`
      Dreamscape | {P} drifts through a dream of endless staircases, floating doors and paper moons under a violet sky | steps out of one of the doors in pyjamas, reaching towards it
      The star map | {P} stands at the centre of a dark observatory as glowing constellations unfold in rings all around it | turns slowly beside it, face lit by the stars`) },
    bug: { card: L(`
      Firefly jar | {P} opens a jar and lets a cloud of fireflies out into a summer evening | kneels in the long grass, fireflies landing on their sleeves
      Tiny tea party | {P} sits at a tree-stump table laid with acorn-cup tea and leaf plates | lies on their stomach in the moss to be the right height for tea`), full: L(`
      The giant garden | {P} looks as grand as a king in a garden seen from an insect’s height, dewdrops like glass globes and flowers like towers | shrunk to insect size, shelters under a daisy beside it
      Cathedral of leaves | {P} rests in a cathedral of glowing leaves, sunlight pouring through them like stained glass | stands below in the coloured light, looking up`) },
    rock: { card: L(`
      Gem hunters | {P} proudly shows off a sparkling geode it has just cracked open in a lamplit mine | wears a miner’s helmet and pretends to faint at the size of it
      Best seat on the mountain | {P} sits on a sunny mountain ledge that fits it perfectly, a picnic spread out in front | leans back against the warm rock, passing over a sandwich`), full: L(`
      The mountain wakes | {P} stands on a cliff as the first sunlight hits a ring of enormous peaks, clouds pouring between them like a river | climbs up the last few steps to join it, hand on the rock
      Vault of gems | {P} glows with reflected colour in an underground vault whose walls are solid amethyst, ruby and emerald | raises a torch behind it and the whole vault lights up`) },
    ghost: { card: L(`
      Haunted sleepover | {P} jumps out from behind a curtain in a creaky old mansion, absolutely delighted with itself | throws a pillow in the air in fright, already laughing
      The midnight clock | {P} sits on the big hand of an old clock tower at one minute to midnight, moon behind it | sits next to it, legs dangling, sharing a bag of sweets`), full: L(`
      The lantern forest | {P} drifts through a black forest lit only by hundreds of floating blue spirit lights | follows with an old lantern, not scared at all
      Ballroom of echoes | {P} dances through a ruined moonlit ballroom where the ghosts of the old guests still waltz | bows to it in a borrowed velvet coat`) },
    dragon: { card: L(`
      Guardian of the treasure | {P} guards a treasure hoard made up entirely of biscuits, buttons and bottle caps | tries to sneak a biscuit out from the bottom of the pile
      Castle rampart | {P} keeps watch from a mossy castle rampart with banners snapping in the wind | stands guard next to it in a cardboard helmet`), full: L(`
      Storm crown | {P} roars above a sea of storm clouds that spiral around it, lightning and gold light breaking through | stands on a cliff beneath it, cloak flying, completely unafraid
      The old legend | {P} appears as in an illuminated manuscript come to life, gold-leaf clouds and painted mountains curling around it | stands before it as the hero of the tale, hand held out in friendship`) },
    dark: { card: L(`
      Rooftop heist | {P} slinks across moonlit rooftops with a stolen string of sausages | tiptoes behind it in a stripy scarf, finger to their lips
      Midnight snack | {P} is caught in the light of an open fridge at midnight, crumbs all over its face | stands in the kitchen doorway in pyjamas, also here for a snack`), full: L(`
      Eclipse | {P} stands on a hill in front of a total eclipse, a ring of white fire around the black sun behind it | stands at its side, their silhouette edged in light
      Alley of masks | {P} steps out of the shadows of a night carnival, hundreds of painted masks hanging in the dark around it | lowers a silver mask and grins`) },
    steel: { card: L(`
      The clockmaker’s workshop | {P} helps out in a workshop full of ticking clocks and brass gears | peers through a magnifying glass at a tiny spring, oil on their nose
      Night train | {P} rides in the cab of a gleaming steam train, firelight shining on polished metal | pulls the whistle with both hands`), full: L(`
      City of gears | {P} stands on a balcony above a vast city of turning brass gears and airships, all gold in the evening light | leans over the railing in goggles and a long coat
      The silver knight | {P} stands in a ruined cathedral like a knight from a story, light from a rose window sliding over its gleaming body | kneels to tie a ribbon of honour around it`) },
    fairy: { card: L(`
      Toadstool bakery | {P} is up to its elbows in icing at a tiny toadstool bakery, a wonky cake in front of it | adds one last cherry on tiptoe
      Bubble afternoon | {P} chases giant shimmering bubbles through a garden of pink blossom | blows the biggest one yet from a loop of string`), full: L(`
      The moonlit ring | {P} dances in a ring of glowing toadstools under an enormous full moon, trails of stardust following every step | dances on the other side of the ring, barefoot in the grass
      Blossom river | {P} floats down a river completely covered in pink petals, cherry trees meeting overhead like a tunnel | sits in the same little boat, trailing one hand in the petals`) }
  };
  const MOOD = {
    brave: L(`Between you and the dark | {P} stands guard at the mouth of a cave, chest out, wind howling outside | sleeps soundly behind it in a sleeping bag, perfectly safe
      Top of the cliff | {P} stands at the very edge of a high cliff, wind in its face, daring the whole world to come closer | holds on to a rock a sensible distance behind, cheering`),
    gentle: L(`Little rescue | {P} carefully helps a lost butterfly out of a puddle and into the sun | crouches beside it, holding their breath
      Night nurse | {P} sits up all night beside a small campfire keeping watch over someone with a cold | is wrapped in three blankets with a red nose, smiling at it`),
    cheeky: L(`Not guilty | {P} sits innocently beside a completely wrecked picnic, jam on its face | stares at the ruined picnic with hands on their head
      Hat thief | {P} races through a busy market wearing a hat that is clearly not its own | sprints after it through the crowd, bare-headed`),
    happy: L(`First snow | {P} sees snow for the first time and leaps up to catch every flake | falls backwards into the snow laughing
      Carnival day | {P} beams from a carousel, all lights and painted horses, confetti in the air | waves from the next seat with candyfloss in hand`),
    sleepy: L(`Hammock afternoon | {P} is fast asleep in a hammock between two palm trees, one drink with a paper umbrella beside it | is asleep too, hat over their face
      Last train home | {P} has nodded off on the seat of an evening train, orange light sliding across it | lets it lean on them, watching the fields go by`),
    shy: L(`Behind the curtain | {P} peeks out from behind a red stage curtain at a crowd it can hear but not see | kneels backstage beside it, whispering that it will be wonderful
      A quiet corner | {P} has found the quietest corner of a bookshop and made itself a nest of cushions | sits an arm’s length away with a book, not saying a word`),
    strong: L(`Moving day | {P} balances an absurd tower of boxes, furniture and one potted plant | carries a single lamp and looks exhausted
      Trophy shelf | {P} strikes a champion’s pose in front of a shelf of shining cups | polishes the biggest cup, seeing both their faces in it`)
  };
  const ANY = {
    card: L(`Photo booth | {P} squeezes into a tiny photo booth and pulls its silliest face | pulls an even sillier face, squashed in at the edge of the frame
      Lost in the map | {P} sits right in the middle of a huge unfolded map, on exactly the part that matters | tries to look under it for the way to go
      Birthday morning | {P} sees a cake with its own name on it, candles lit, paper streamers everywhere | holds the cake out with both hands, in a paper hat
      The great bath | {P} is mostly bubbles in a tin bathtub in a sunny garden, a rubber duck on its head | is just as wet, holding a scrubbing brush
      Travelling circus | {P} takes a bow in the ring of a small striped circus tent, spotlight on it | bows next to it in a ringmaster’s coat
      Window seat | {P} watches the rain from a cosy window seat, nose against the glass | sits behind it with two mugs of hot chocolate`),
    full: L(`The edge of the world | {P} stands where the land ends and an ocean of stars begins, waves of light lapping at its feet | stands at its side, their hand resting on it
      Night train through the stars | {P} looks out from the open platform of a train that crosses the night sky on rails of light | leans out beside it, scarf streaming
      Victory parade | {P} walks down the main street of a great city under a storm of confetti and ribbons, crowds cheering from every balcony | walks beside it waving, trying not to cry
      A thousand paper birds | {P} sits in a high tower room as a thousand folded paper birds come to life and stream past it into the sunrise | lets the last paper bird go from an open palm
      Through the seasons | {P} stands at the heart of a scene split into spring blossom, summer sun, autumn leaves and winter snow, all swirling into one | stands with it in the very centre, coat half on
      The mural | {P} steps out of an enormous painted wall mural of its own adventures, paint still dripping from it | stands with a paintbrush and paint-covered hands, amazed`)
  };
  const SMALL = L(`Passenger in the hood | {P} rides in the hood of a coat, looking out over one shoulder at a winding mountain road | walks along the road with it in their hood, map in hand
    Pocket-sized explorer | {P} stands at the front of a toy sailing boat on a park lake like the captain of a great ship | wades after the boat with trousers rolled up`);
  const BIG = L(`Shelter from the storm | {P} curls its body into a wall against the wind and rain on an open moor | sits warm and dry against its side with a lamp and a book
    Back of the giant | {P} strides through a misty valley at dawn like a walking hill | sits high up on its back, pointing towards the light`);
  /* For a friend you've lost. Kind rather than sad. */
  const MEMORY = {
    card: L(`Their favourite spot | {P} naps in a patch of afternoon sun on a grassy hill, perfectly content | sits quietly beside it, picking daisies
      The old photo | {P} looks out from a faded photograph in a wooden frame on a windowsill, wild flowers in a jam jar next to it | is in the photograph too, much younger, hugging it tight
      One more walk | {P} trots ahead down a lane lined with autumn trees, looking back over its shoulder | follows a few steps behind, smiling`),
    full: L(`Across the rainbow | {P} stands at the top of a glowing rainbow bridge above soft clouds, healthy and happy, looking back with love | stands in the meadow at the other end, waving
      Among the stars | {P} is drawn in stars across a deep blue night sky, a new constellation watching over a small camp | sits by the campfire below, looking up at it
      The field of flowers | {P} runs free through an endless field of flowers in golden light, petals flying up behind it | stands far off at the gate, letting it run`)
  };
  const WEAR = ['a flower crown', 'a tiny leather backpack', 'a string of gym badges pinned to a ribbon', 'a knitted woolly hat', 'an explorer’s hat', 'a royal blue cape', 'a paper party hat', 'round aviator goggles', 'a garland of autumn leaves', 'a gold medal on a red ribbon', 'a striped bow tie', 'a string of fairy lights'];
  return { TYPE, MOOD, ANY, SMALL, BIG, MEMORY, WEAR };
})();
