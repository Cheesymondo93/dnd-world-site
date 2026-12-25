/* The list of games the Nuzlocke diary knows, and which files each one needs, in the order they load.
 * The game files are big, so the page only loads the ones you have diaries for (plus one named in the link, like #platinum).
 * Any other game is fetched when you choose it. Bump V when any game file changes. */
(() => {
  const V = 65, DIR = './assets/nuzlocke/';
  window.NUZLOCKE_GAMES = window.NUZLOCKE_GAMES || {}; // each game file adds itself here
  const INDEX = window.NUZLOCKE_INDEX = [
    { id: 'ultra-sun', game: 'Pokémon Ultra Sun', region: 'Alola', theme: 'blazingsun', blurb: 'Sunshine, trials, Totem Pokémon and the fight for Alola’s light.', cover: { color: '#d9622b', pattern: 'tapa', sticker: 'sunburst' }, starters: [722, 725, 728], files: ['shared', 'alola', 'ultra-sun'] },
    { id: 'ultra-moon', game: 'Pokémon Ultra Moon', region: 'Alola', theme: 'velvetmoon', blurb: 'Moonlight, trials, Totem Pokémon and the fight for Alola’s light.', cover: { color: '#4b3b9c', pattern: 'tapa', sticker: 'crescent' }, starters: [722, 725, 728], files: ['shared', 'alola', 'ultra-sun', 'ultra-moon'] },
    { id: 'sun', game: 'Pokémon Sun', region: 'Alola', theme: 'sunstone', blurb: 'Where Alola began: trials, Team Skull, Lillie, Nebby and Solgaleo.', cover: { color: '#c98a12', pattern: 'rays', sticker: 'sunmane' }, starters: [722, 725, 728], files: ['shared', 'alola', 'sun'] },
    { id: 'moon', game: 'Pokémon Moon', region: 'Alola', theme: 'moonstone', blurb: 'Where Alola began: trials, Team Skull, Lillie, Nebby and Lunala.', cover: { color: '#2b4a8c', pattern: 'rays', sticker: 'moonwing' }, starters: [722, 725, 728], files: ['shared', 'alola', 'sun', 'moon'] },
    { id: 'x', game: 'Pokémon X', region: 'Kalos', theme: 'lifetree', blurb: 'Kalos in bloom, Mega Evolution, Team Flare and Xerneas, the giver of life.', cover: { color: '#2f6fb0', pattern: 'helix', sticker: 'antlers' }, starters: [650, 653, 656], files: ['shared', 'x'] },
    { id: 'y', game: 'Pokémon Y', region: 'Kalos', theme: 'cocoon', blurb: 'Kalos in bloom, Mega Evolution, Team Flare and Yveltal, the wings of destruction.', cover: { color: '#8c1f2f', pattern: 'helix', sticker: 'darkwing' }, starters: [650, 653, 656], files: ['shared', 'x', 'y'] },
    { id: 'heartgold', game: 'Pokémon HeartGold', region: 'Johto', theme: 'rainbowwing', blurb: 'Johto’s old towers and festivals, a partner at your heels, Ho-Oh, and all of Kanto after the credits.', cover: { color: '#b8761a', pattern: 'feathers', sticker: 'rainbowfeather' }, starters: [152, 155, 158], files: ['shared', 'johto', 'heartgold'] },
    { id: 'soulsilver', game: 'Pokémon SoulSilver', region: 'Johto', theme: 'silverwing', blurb: 'Johto’s old towers and festivals, a partner at your heels, Lugia, and all of Kanto after the credits.', cover: { color: '#5a7690', pattern: 'feathers', sticker: 'silverfeather' }, starters: [152, 155, 158], files: ['shared', 'johto', 'heartgold', 'soulsilver'] },
    { id: 'crystal', game: 'Pokémon Crystal', region: 'Johto', theme: 'crystalbell', blurb: 'The first journey through Johto: Suicune’s trail, the Odd Egg, sixteen Badges and Red on the mountain.', cover: { color: '#2f8fae', pattern: 'gems', sticker: 'northwind' }, starters: [152, 155, 158], files: ['shared', 'johto', 'crystal'] },
    { id: 'gold', game: 'Pokémon Gold', region: 'Johto', theme: 'phoenixgold', blurb: 'The first journey through Johto: roaming beasts, Ho-Oh over the Tin Tower, sixteen Badges and Red on the mountain.', cover: { color: '#b98a1e', pattern: 'pixels', sticker: 'rainbowfeather' }, starters: [152, 155, 158], files: ['shared', 'johto', 'crystal', 'gold'] },
    { id: 'silver', game: 'Pokémon Silver', region: 'Johto', theme: 'tidesilver', blurb: 'The first journey through Johto: roaming beasts, Lugia under the Whirl Islands, sixteen Badges and Red on the mountain.', cover: { color: '#6f7f8f', pattern: 'pixels', sticker: 'silverfeather' }, starters: [152, 155, 158], files: ['shared', 'johto', 'crystal', 'gold', 'silver'] },
    { id: 'firered', game: 'Pokémon FireRed', region: 'Kanto', theme: 'kantored', blurb: 'Where it all began: Kanto, Team Rocket, the Sevii Islands and one lifelong rival.', cover: { color: '#c8402c', pattern: 'pixels', sticker: 'flame' }, starters: [1, 4, 7], files: ['shared', 'firered'] },
    { id: 'leafgreen', game: 'Pokémon LeafGreen', region: 'Kanto', theme: 'kantogreen', blurb: 'Where it all began: Kanto, Team Rocket, the Sevii Islands and one lifelong rival.', cover: { color: '#4f9a4a', pattern: 'pixels', sticker: 'leafy' }, starters: [1, 4, 7], files: ['shared', 'firered', 'leafgreen'] },
    { id: 'black', game: 'Pokémon Black', region: 'Unova', theme: 'truth', blurb: 'Two friends, Team Plasma, a young king called N and a dragon of white fire.', cover: { color: '#26262b', pattern: 'halves', sticker: 'lightstone' }, starters: [495, 498, 501], files: ['shared', 'black'] },
    { id: 'white', game: 'Pokémon White', region: 'Unova', theme: 'ideals', blurb: 'Two friends, Team Plasma, a young king called N and a dragon of black lightning.', cover: { color: '#6b7480', pattern: 'halves', sticker: 'darkstone' }, starters: [495, 498, 501], files: ['shared', 'black', 'white'] },
    { id: 'black-2', game: 'Pokémon Black 2', region: 'Unova', theme: 'frozen', blurb: 'Unova two years on, a flying ship of ice, Hidden Grottoes and Champion Iris.', cover: { color: '#1d2b44', pattern: 'shards', sticker: 'blackkyurem' }, starters: [495, 498, 501], files: ['shared', 'black-2'] },
    { id: 'white-2', game: 'Pokémon White 2', region: 'Unova', theme: 'snowlight', blurb: 'Unova two years on, a flying ship of ice, Hidden Grottoes and Champion Iris.', cover: { color: '#3f82ab', pattern: 'shards', sticker: 'whitekyurem' }, starters: [495, 498, 501], files: ['shared', 'black-2', 'white-2'] },
    { id: 'platinum', game: 'Pokémon Platinum', region: 'Sinnoh', theme: 'distortion', blurb: 'Sinnoh’s snow and legends, Team Galactic, the Distortion World and Champion Cynthia.', cover: { color: '#5b5672', pattern: 'islands', sticker: 'griseous' }, starters: [387, 390, 393], files: ['shared', 'platinum'] },
    { id: 'emerald', game: 'Pokémon Emerald', region: 'Hoenn', theme: 'jade', blurb: 'The original Hoenn, with both teams at once, Rayquaza’s sky and Champion Wallace.', cover: { color: '#0f7a55', pattern: 'rings', sticker: 'emerald' }, starters: [252, 255, 258], files: ['shared', 'hoenn', 'emerald'] },
    { id: 'omega-ruby', game: 'Pokémon Omega Ruby', region: 'Hoenn', theme: 'magma', blurb: 'Hoenn’s routes and seas, Team Magma and the road to Champion Steven.', cover: { color: '#a3192b', pattern: 'lava', sticker: 'ruby' }, starters: [252, 255, 258], files: ['hoenn', 'omega-ruby'] },
    { id: 'alpha-sapphire', game: 'Pokémon Alpha Sapphire', region: 'Hoenn', theme: 'abyss', blurb: 'Hoenn’s routes and seas, Team Aqua and the road to Champion Steven.', cover: { color: '#14509e', pattern: 'bubbles', sticker: 'sapphire' }, starters: [252, 255, 258], files: ['hoenn', 'omega-ruby', 'alpha-sapphire'] },
    { id: 'sword', game: 'Pokémon Sword', region: 'Galar', theme: 'scrapbook', blurb: 'Galar’s gyms, the Wild Area and the road to Champion Leon.', cover: { color: '#c8506a', pattern: 'dots', sticker: 'star' }, starters: [810, 813, 816], files: ['sword'] }
  ];
  const src = (f) => `${DIR}${f}.js?v=${V}`, asked = {};
  const filesFor = (id) => (INDEX.find((g) => g.id === id) || { files: [] }).files;
  let want = [];
  try { want = Object.values(JSON.parse(localStorage.getItem('nuzlocke-sword-v1')).diaries).map((d) => d.game || 'sword'); } catch (e) { /* no diaries yet */ }
  want.push(location.hash.slice(1));
  [...new Set(want.flatMap(filesFor))].forEach((f) => { asked[f] = Promise.resolve(); document.write(`<script src="${src(f)}"><\/script>`); });
  const load = (f) => asked[f] || (asked[f] = new Promise((res, rej) => {
    const s = document.createElement('script'); s.src = src(f); s.onload = res;
    s.onerror = () => { delete asked[f]; s.remove(); rej(new Error('offline')); };
    document.head.append(s);
  }));
  window.nuzlockeLoad = async (id) => { for (const f of filesFor(id)) await load(f); if (!(window.NUZLOCKE_GAMES || {})[id]) { filesFor(id).forEach((f) => delete asked[f]); throw new Error('missing'); } };
})();
