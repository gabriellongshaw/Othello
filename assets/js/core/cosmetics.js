import { WORLDS } from './worlds.js';

export { WORLDS };

const skin = (id, name, price, p1, p2) => ({ id: `skin:${id}`, name, price, p1, p2 });

export const SKINS = [
  skin('classic', 'Classic', 0, '#1c2230', '#f4f7f6'),
  skin('berrylemon', 'Berry and lemon', 40, '#be185d', '#facc15'),
  skin('oceanfire', 'Ocean and fire', 40, '#0ea5e9', '#f97316'),
  skin('mintplum', 'Mint and plum', 40, '#34d399', '#9333ea'),
  skin('sunsetdusk', 'Sunset and dusk', 45, '#fb923c', '#6366f1'),
  skin('coralteal', 'Coral and teal', 45, '#fb7185', '#14b8a6'),
  skin('cherrycream', 'Cherry and cream', 50, '#dc2626', '#fef3c7'),
  skin('lavalime', 'Lavender and lime', 50, '#a78bfa', '#a3e635'),
  skin('blueberrypeach', 'Blueberry and peach', 55, '#3b82f6', '#fdba74'),
  skin('forestgold', 'Forest and gold', 55, '#15803d', '#fbbf24'),
  skin('inkpaper', 'Ink and paper', 60, '#18181b', '#fafafa'),
  skin('rosemoss', 'Rose and moss', 60, '#f472b6', '#65a30d'),
  skin('skysand', 'Sky and sand', 60, '#38bdf8', '#d6b88a'),
  skin('grapefruit', 'Grapefruit', 65, '#f43f5e', '#fb923c'),
  skin('bubblegumsky', 'Bubblegum and sky', 65, '#f9a8d4', '#7dd3fc'),
  skin('emberice', 'Ember and ice', 70, '#ea580c', '#a5f3fc'),
  skin('tealcoral', 'Teal and coral', 70, '#0d9488', '#fda4af'),
  skin('violetamber', 'Violet and amber', 75, '#7c3aed', '#f59e0b'),
  skin('limeberry', 'Lime and berry', 75, '#84cc16', '#be123c'),
  skin('slategold', 'Slate and gold', 80, '#475569', '#eab308'),
  skin('crimsonsilver', 'Crimson and silver', 80, '#b91c1c', '#cbd5e1'),
  skin('navymint', 'Navy and mint', 85, '#1e3a8a', '#6ee7b7'),
  skin('tangerineplum', 'Tangerine and plum', 85, '#f97316', '#86198f'),
  skin('jadepearl', 'Jade and pearl', 90, '#059669', '#f5f5f4'),
  skin('magentacyan', 'Magenta and cyan', 90, '#d946ef', '#22d3ee'),
  skin('copperteal', 'Copper and teal', 95, '#b45309', '#2dd4bf'),
  skin('blushnavy', 'Blush and navy', 100, '#fecdd3', '#1e3a8a'),
  skin('sunflowerplum', 'Sunflower and plum', 100, '#fde047', '#7e22ce'),
  skin('cocoacream', 'Cocoa and cream', 105, '#78350f', '#fef3c7'),
  skin('cobaltlemon', 'Cobalt and lemon', 110, '#2563eb', '#fde047'),
  skin('wineblush', 'Wine and blush', 115, '#881337', '#fbcfe8'),
  skin('aquaember', 'Aqua and ember', 120, '#06b6d4', '#dc2626'),
  skin('olivecoral', 'Olive and coral', 125, '#4d7c0f', '#fb7185'),
  skin('indigogold', 'Indigo and gold', 135, '#4338ca', '#fcd34d'),
  skin('peachmidnight', 'Peach and midnight', 145, '#fdba74', '#1e1b4b'),
  skin('fuchsialime', 'Fuchsia and lime', 160, '#c026d3', '#bef264'),
  skin('graphitecopper', 'Graphite and copper', 175, '#3f3f46', '#ea8a4c'),
  skin('rubysapphire', 'Ruby and sapphire', 200, '#e11d48', '#2563eb'),
  skin('emeraldtopaz', 'Emerald and topaz', 230, '#10b981', '#f59e0b'),
  skin('onyxpearl', 'Onyx and pearl', 260, '#09090b', '#f4f4f5')
];

const board = (id, name, price, frame, cell) => ({ id: `board:${id}`, name, price, frame, cell });

export const BOARDS = [
  board('classic', 'Classic', 0, null, null),
  board('ocean', 'Ocean', 30, '#ffffff', '#2b8fd6'),
  board('midnight', 'Midnight', 35, '#334155', '#1e293b'),
  board('slate', 'Slate', 40, '#e2e8f0', '#64748b'),
  board('forest', 'Forest', 45, '#14532d', '#2f855a'),
  board('sunset', 'Sunset', 50, '#7c2d12', '#e0702b'),
  board('grape', 'Grape', 55, '#4c1d95', '#8b5cf6'),
  board('rose', 'Rose', 60, '#831843', '#e0558f'),
  board('teal', 'Teal', 65, '#134e4a', '#14b8a6'),
  board('sand', 'Sand', 70, '#78350f', '#c9a26b'),
  board('cherry', 'Cherry', 75, '#4c0519', '#be1e45'),
  board('graphite', 'Graphite', 80, '#09090b', '#3f3f46'),
  board('ice', 'Ice', 85, '#0c4a6e', '#5fb0d8'),
  board('mint', 'Mint', 90, '#065f46', '#58c9a0'),
  board('peachy', 'Peachy', 95, '#9a3412', '#f0996a'),
  board('lilac', 'Lilac', 100, '#5b21b6', '#a78bdb'),
  board('gold', 'Gold', 110, '#422006', '#c28a14'),
  board('neon', 'Neon night', 120, '#0f0a1f', '#3b2a7a'),
  board('coral', 'Coral', 130, '#9f1239', '#ef6a7a'),
  board('moss', 'Moss', 145, '#1a2e05', '#5b8a22'),
  board('denim', 'Denim', 160, '#172554', '#3563c9'),
  board('cocoa', 'Cocoa', 180, '#2a1205', '#8a5a3c'),
  board('ink', 'Ink', 200, '#000000', '#1e293b'),
  board('bubblegum', 'Bubblegum', 225, '#be185d', '#f08cbf'),
  board('lagoon', 'Lagoon', 250, '#083344', '#1599b3')
];

const finish = (id, name, price) => ({ id: `finish:${id}`, name, price, style: id });

export const FINISHES = [
  finish('glossy', 'Glossy', 0),
  finish('flat', 'Flat', 30),
  finish('ring', 'Ring', 40),
  finish('dimple', 'Dimple', 50),
  finish('stripe', 'Striped', 60),
  finish('gem', 'Gem', 80),
  finish('glass', 'Glass', 100),
  finish('outline', 'Outline', 120)
];

export const ITEMS = [...SKINS, ...FINISHES, ...BOARDS, ...WORLDS];

const priceFor = base => Math.max(100, Math.round((base * base) / 200) * 5);

for (const item of ITEMS) if (item.price > 0) item.price = priceFor(item.price);

export const GIFT_GROUPS = [
  ['Pieces', SKINS],
  ['Finishes', FINISHES],
  ['Boards', BOARDS],
  ['Skies', WORLDS]
];

export const KINDS = ['skin', 'finish', 'board', 'world'];

export const DEFAULT_EQUIPPED = { skin: 'skin:classic', finish: 'finish:glossy', board: 'board:classic', world: 'world:dawn' };

export const DEFAULT_OWNED = Object.values(DEFAULT_EQUIPPED);

const BY_ID = new Map(ITEMS.map(item => [item.id, item]));

export const findItem = id => (typeof id === 'string' ? BY_ID.get(id) || null : null);

export const kindOf = id => (typeof id === 'string' ? id.split(':')[0] : '');

export function resolveLook(equipped) {
  const pick = kind => findItem(equipped[kind]) || findItem(DEFAULT_EQUIPPED[kind]);
  return { skin: pick('skin'), finish: pick('finish'), board: pick('board'), world: pick('world') };
}