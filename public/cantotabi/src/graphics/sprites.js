// src/graphics/sprites.js
// Crisp 16-bit GBA-inspired procedural pixel-art engine for CantoTabi (粵旅) set in Guangzhou (廣州 · 羊城).
// All tiles (32x32), sprites (32x32), and NPC portraits (64x64) are drawn pixel-by-pixel onto offscreen
// canvases with imageSmoothingEnabled = false and cached for 60fps rendering.

import { TILE_SIZE, DEFAULT_AVATAR } from '../contracts.js';

export const TILE_TYPES = {
  // Ground & terrain
  WATER: 'water',
  PIER_EDGE: 'pier_edge',
  PIER_WOOD: 'pier_wood',
  COBBLESTONE: 'cobblestone',
  SIDEWALK: 'sidewalk',
  ASPHALT: 'asphalt',
  ASPHALT_LINE_H: 'asphalt_line_h',
  ASPHALT_LINE_V: 'asphalt_line_v',
  CROSSWALK: 'crosswalk',
  TRAM_TRACK: 'tram_track',
  GRASS: 'grass',
  GRASS_PATH: 'grass_path',
  STONE_STEPS: 'stone_steps',
  CHECKER_FLOOR: 'checker_floor',
  WOOD_FLOOR: 'wood_floor',
  TEAHOUSE_CARPET: 'teahouse_carpet',
  METRO_FLOOR: 'metro_floor',
  METRO_YELLOW_LINE: 'metro_yellow_line',

  // Walls & Lingnan / Guangzhou architecture
  METRO_WALL: 'metro_wall',
  QILOU_WALL: 'qilou_wall',
  BISTRO_WALL: 'bistro_wall',
  MANZHOU_WALL: 'manzhou_wall',
  WALL_TEAHOUSE: 'wall_teahouse',
  ZHENHAI_WALL: 'zhenhai_wall',
  ROOF_ZHENHAI: 'roof_zhenhai',
  GREY_BRICK: 'grey_brick',

  // Expansion Ch.7-12 terrain & floors
  ANCIENT_ROAD: 'ancient_road',
  CANAL_WATER: 'canal_water',
  STONE_BRIDGE: 'stone_bridge',
  CLOUD_FLOOR: 'cloud_floor',
  PLAZA_LED: 'plaza_led',

  // Warps & gates
  WARP_MAT: 'warp_mat',
  WARP_DOOR: 'warp_door',
  WARP_EXIT: 'warp_exit',
  METRO_GATE: 'metro_gate',
  METRO_GATE_OPEN: 'metro_gate_open',

  // Decor & Lingnan props
  BOLLARD: 'bollard',
  RAILING_H: 'railing_h',
  RAILING_V: 'railing_v',
  CRUISE_BOW: 'cruise_bow',
  CRUISE_CABIN: 'cruise_cabin',
  TAXI_L: 'taxi_l',
  TAXI_R: 'taxi_r',
  BANYAN_TREE: 'banyan_tree',
  KAPOK_TREE: 'kapok_tree',
  PLANTER: 'planter',
  SIGNBOARD: 'signboard',
  STREET_LAMP: 'street_lamp',
  BOOTH_SEAT_L: 'booth_seat_l',
  BOOTH_SEAT_R: 'booth_seat_r',
  BISTRO_TABLE: 'bistro_table',
  MARBLE_COUNTER: 'marble_counter',
  MENU_BOARD: 'menu_board',
  AWNING_RED: 'awning_red',
  AWNING_GREEN: 'awning_green',
  NEON_ZHOU: 'neon_zhou',
  NEON_CHANG: 'neon_chang',
  NEON_CHA: 'neon_cha',
  NEON_MIAN: 'neon_mian',
  NEON_YUE: 'neon_yue',
  FRUIT_STALL: 'fruit_stall',
  SNACK_STALL: 'snack_stall',
  MARKET_LAMP: 'market_lamp',
  METRO_SIGN: 'metro_sign',
  METRO_MAP_BOARD: 'metro_map_board',
  DIMSUM_TABLE: 'dimsum_table',
  DIMSUM_CART: 'dimsum_cart',
  LANTERN: 'lantern',
  PAGODA_PILLAR: 'pagoda_pillar',
  FIVE_RAMS_STATUE: 'five_rams_statue',
  VIEW_TELESCOPE: 'view_telescope',
  PARK_SIGN: 'park_sign',
  GONG_STAND: 'gong_stand',
  BENCH: 'bench',

  // Expansion Ch.7-12 Lingnan decor props
  BOOKSHELF: 'bookshelf',
  CARVED_SCREEN: 'carved_screen',
  FLOWER_STALL: 'flower_stall',
  HERBAL_GOURD: 'herbal_gourd',
  HERB_CABINET: 'herb_cabinet',
  BAMBOO_TREE: 'bamboo_tree',
};

const ANIMATED_TILES = new Set([
  TILE_TYPES.WATER,
  TILE_TYPES.CANAL_WATER,
  TILE_TYPES.PLAZA_LED,
  TILE_TYPES.PIER_EDGE,
  TILE_TYPES.NEON_ZHOU,
  TILE_TYPES.NEON_CHANG,
  TILE_TYPES.NEON_CHA,
  TILE_TYPES.NEON_MIAN,
  TILE_TYPES.NEON_YUE,
  TILE_TYPES.MARKET_LAMP,
  TILE_TYPES.LANTERN,
  TILE_TYPES.DIMSUM_TABLE,
  TILE_TYPES.DIMSUM_CART,
]);

// --- Canvas & Color Helpers ---

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  return { canvas: c, ctx };
}

function px(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
}

function hexToRgb(hex) {
  const raw = typeof hex === 'string' ? hex.trim().replace('#', '') : '';
  const valid = /^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(raw) ? raw : '888888';
  const full = valid.length === 3
    ? valid.split('').map((c) => c + c).join('')
    : valid;
  const num = parseInt(full, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function shade(hex, delta) {
  const { r, g, b } = hexToRgb(hex);
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
  return `rgb(${clamp(r + delta)},${clamp(g + delta)},${clamp(b + delta)})`;
}

// --- Tile Atlas Generation (32x32 crisp pixel art) ---

const tileCache = new Map();

function buildTile(type, frame = 0) {
  const { canvas, ctx } = makeCanvas(TILE_SIZE, TILE_SIZE);
  const f = frame % 4;

  switch (type) {
    case TILE_TYPES.WATER: {
      // Shimmering Pearl River (珠江) jade-teal water
      px(ctx, 0, 0, 32, 32, '#0d687d');
      for (let y = 0; y < 32; y += 8) {
        px(ctx, 0, y, 32, 2, '#0a5569');
      }
      const shift = f * 8;
      const ripples = [
        [2, 4, 8], [18, 6, 6], [8, 13, 9], [24, 15, 6],
        [4, 21, 7], [16, 23, 10], [10, 29, 8], [26, 28, 5],
      ];
      for (const [rx, ry, rw] of ripples) {
        const x = (rx + shift) % 32;
        px(ctx, x, ry, rw, 2, '#1e8da3');
        if (x + rw > 32) px(ctx, 0, ry, (x + rw) - 32, 2, '#1e8da3');
        const sx = (x + 2) % 32;
        px(ctx, sx, ry, 2, 1, f % 2 === 0 ? '#99f6e4' : '#5eead4');
      }
      break;
    }

    case TILE_TYPES.PIER_EDGE: {
      // Shamian Island carved granite embankment meeting Pearl River
      px(ctx, 0, 0, 32, 14, '#d6d3d1');
      px(ctx, 0, 0, 32, 2, '#f5f5f4');
      px(ctx, 0, 12, 32, 3, '#a8a29e');
      px(ctx, 15, 0, 2, 14, '#a8a29e');
      px(ctx, 31, 0, 1, 14, '#78716c');
      // Riverbank stone wall
      px(ctx, 0, 15, 32, 8, '#78716c');
      px(ctx, 0, 15, 32, 2, '#57534e');
      px(ctx, 0, 21, 32, 2, '#3f625a');
      // Animated river foam
      px(ctx, 0, 23, 32, 9, '#0d687d');
      const foamY = 23 + (f % 2);
      px(ctx, 0, foamY, 32, 2, '#ccfbf1');
      for (let x = (f * 4) % 8; x < 32; x += 8) {
        px(ctx, x, foamY + 2, 4, 1, '#5eead4');
      }
      break;
    }

    case TILE_TYPES.PIER_WOOD: {
      // Warm weathered Pearl River wooden ferry pier planks
      px(ctx, 0, 0, 32, 32, '#9c6b43');
      for (let y = 0; y < 32; y += 8) {
        px(ctx, 0, y, 32, 1, '#6f4525');
        px(ctx, 0, y + 1, 32, 1, '#b57e50');
        px(ctx, 0, y + 6, 32, 1, '#855632');
        const jx = y % 16 === 0 ? 14 : 26;
        px(ctx, jx, y, 1, 8, '#5c371c');
        px(ctx, (jx + 3) % 30, y + 2, 2, 2, '#475569');
        px(ctx, (jx + 3) % 30, y + 5, 2, 2, '#475569');
      }
      break;
    }

    case TILE_TYPES.COBBLESTONE: {
      // Shamian Island granite promenade cobblestones
      px(ctx, 0, 0, 32, 32, '#a8a29e');
      const stones = [
        [1, 1, 14, 6, '#e7e5e4'], [17, 1, 14, 6, '#d6d3d1'],
        [1, 9, 8, 6, '#d6d3d1'], [11, 9, 12, 6, '#e7e5e4'], [25, 9, 6, 6, '#dedbd7'],
        [1, 17, 14, 6, '#dedbd7'], [17, 17, 14, 6, '#e7e5e4'],
        [1, 25, 10, 6, '#e7e5e4'], [13, 25, 12, 6, '#d6d3d1'], [27, 25, 4, 6, '#e7e5e4'],
      ];
      for (const [x, y, w, h, c] of stones) {
        px(ctx, x, y, w, h, c);
        px(ctx, x, y, w, 1, '#fafaf9');
        px(ctx, x, y + h - 1, w, 1, '#a8a29e');
      }
      break;
    }

    case TILE_TYPES.SIDEWALK: {
      // Classic Lingnan Sai Kwan / Shangxiajiu granite & terracotta street pavers
      px(ctx, 0, 0, 32, 32, '#9c6652');
      const brickColors = ['#cc856a', '#c27a5e', '#d69176', '#b87156'];
      for (let row = 0; row < 4; row++) {
        const y = row * 8;
        const offset = (row % 2) * 8;
        for (let col = -1; col < 3; col++) {
          const x = col * 16 + offset;
          const c = brickColors[(row * 3 + col + 4) % brickColors.length];
          px(ctx, Math.max(0, x + 1), y + 1, Math.min(14, 32 - Math.max(0, x + 1)), 6, c);
          if (x + 1 >= 0 && x + 1 < 32) {
            px(ctx, x + 1, y + 1, Math.min(14, 31 - x), 1, '#e6ae96');
          }
        }
      }
      break;
    }

    case TILE_TYPES.ASPHALT: {
      px(ctx, 0, 0, 32, 32, '#3b4252');
      const dots = [[3, 5], [14, 9], [25, 4], [8, 19], [20, 17], [29, 24], [5, 28], [16, 27]];
      for (const [dx, dy] of dots) {
        px(ctx, dx, dy, 2, 1, '#4c566a');
        px(ctx, (dx + 5) % 30, (dy + 3) % 30, 1, 1, '#2e3440');
      }
      break;
    }

    case TILE_TYPES.ASPHALT_LINE_H: {
      ctx.drawImage(getTileCanvas(TILE_TYPES.ASPHALT, 0), 0, 0);
      px(ctx, 2, 14, 12, 3, '#fbbf24');
      px(ctx, 20, 14, 10, 3, '#fbbf24');
      break;
    }

    case TILE_TYPES.ASPHALT_LINE_V: {
      ctx.drawImage(getTileCanvas(TILE_TYPES.ASPHALT, 0), 0, 0);
      px(ctx, 14, 2, 3, 12, '#fbbf24');
      px(ctx, 14, 20, 3, 10, '#fbbf24');
      break;
    }

    case TILE_TYPES.CROSSWALK: {
      ctx.drawImage(getTileCanvas(TILE_TYPES.ASPHALT, 0), 0, 0);
      for (let y = 2; y < 32; y += 8) {
        px(ctx, 2, y, 28, 4, '#f8fafc');
        px(ctx, 2, y + 4, 28, 1, '#cbd5e1');
      }
      break;
    }

    case TILE_TYPES.TRAM_TRACK: {
      // Guangzhou Pearl River sightseeing tramway rails
      ctx.drawImage(getTileCanvas(TILE_TYPES.ASPHALT, 0), 0, 0);
      px(ctx, 0, 2, 32, 2, '#f59e0b');
      px(ctx, 0, 8, 32, 2, '#94a3b8');
      px(ctx, 0, 10, 32, 1, '#1e293b');
      px(ctx, 0, 21, 32, 2, '#94a3b8');
      px(ctx, 0, 23, 32, 1, '#1e293b');
      px(ctx, 0, 28, 32, 2, '#f59e0b');
      break;
    }

    case TILE_TYPES.GRASS: {
      // Lush Yuexiu Hill emerald grass with tiny fallen kapok petals
      px(ctx, 0, 0, 32, 32, '#4ba856');
      const tufts = [[4, 6], [19, 4], [11, 15], [25, 18], [6, 25], [21, 27]];
      for (const [tx, ty] of tufts) {
        px(ctx, tx, ty, 2, 2, '#3a8c44');
        px(ctx, tx + 2, ty - 1, 2, 2, '#68c46e');
        px(ctx, tx - 1, ty + 1, 1, 2, '#3a8c44');
      }
      // Fallen crimson-orange Guangzhou kapok blossom dots
      px(ctx, 14, 8, 2, 2, '#ef4444');
      px(ctx, 26, 24, 2, 2, '#fb923c');
      break;
    }

    case TILE_TYPES.GRASS_PATH: {
      px(ctx, 0, 0, 32, 32, '#e2c99d');
      px(ctx, 0, 0, 32, 2, '#ebd8b2');
      const pebbles = [[4, 5, '#c9ab7a'], [16, 8, '#f0e1c0'], [25, 13, '#c9ab7a'], [9, 21, '#b89867'], [21, 26, '#f0e1c0'], [13, 16, '#c9ab7a']];
      for (const [x, y, c] of pebbles) px(ctx, x, y, 3, 2, c);
      break;
    }

    case TILE_TYPES.STONE_STEPS: {
      // Yuexiu Hill heritage granite steps
      px(ctx, 0, 0, 32, 32, '#cbd5e1');
      for (let y = 0; y < 32; y += 8) {
        px(ctx, 0, y, 32, 2, '#f1f5f9');
        px(ctx, 0, y + 2, 32, 4, '#cbd5e1');
        px(ctx, 0, y + 6, 32, 2, '#64748b');
        px(ctx, 10 + (y % 16) / 2, y, 1, 6, '#94a3b8');
      }
      px(ctx, 0, 0, 2, 32, '#4ba856');
      px(ctx, 30, 0, 2, 32, '#4ba856');
      break;
    }

    case TILE_TYPES.CHECKER_FLOOR: {
      // Calm, low-contrast Sai Kwan warm cream & limestone heritage floor tiles (easy on the eyes!)
      px(ctx, 0, 0, 16, 16, '#efe6d5');
      px(ctx, 16, 16, 16, 16, '#efe6d5');
      px(ctx, 16, 0, 16, 16, '#e6dac3');
      px(ctx, 0, 16, 16, 16, '#e6dac3');
      // Soft limestone grout seams & subtle bevel highlight
      px(ctx, 0, 15, 32, 1, '#d8cab0');
      px(ctx, 15, 0, 1, 32, '#d8cab0');
      px(ctx, 0, 31, 32, 1, '#d8cab0');
      px(ctx, 31, 0, 1, 32, '#d8cab0');
      px(ctx, 1, 1, 13, 1, '#f6efe2');
      px(ctx, 17, 17, 13, 1, '#f6efe2');
      break;
    }

    case TILE_TYPES.WOOD_FLOOR: {
      // Soft warm honey-teak hardwood planks
      px(ctx, 0, 0, 32, 32, '#cfa77b');
      for (let y = 0; y < 32; y += 8) {
        px(ctx, 0, y, 32, 1, '#b0875c');
        px(ctx, 0, y + 1, 32, 1, '#dbb78e');
        const joint = y % 16 === 0 ? 10 : 22;
        px(ctx, joint, y, 1, 8, '#a67d53');
      }
      break;
    }

    case TILE_TYPES.TEAHOUSE_CARPET: {
      // Plush, low-glare velvety burgundy & subtle antique-gold Liwan tea house carpet
      px(ctx, 0, 0, 32, 32, '#8b2626');
      px(ctx, 1, 1, 30, 30, '#9a2e2e');
      // Subtle muted antique-gold woven border motif (calm, no strobing!)
      px(ctx, 3, 3, 26, 1, '#b57b3c');
      px(ctx, 3, 28, 26, 1, '#b57b3c');
      px(ctx, 3, 3, 1, 26, '#b57b3c');
      px(ctx, 28, 3, 1, 26, '#b57b3c');
      px(ctx, 12, 12, 8, 8, '#8b2626');
      px(ctx, 14, 14, 4, 4, '#a66d34');
      px(ctx, 15, 15, 2, 2, '#9a2e2e');
      break;
    }

    case TILE_TYPES.METRO_FLOOR: {
      // Clean polished Guangzhou Metro Gongyuanqian granite floor
      px(ctx, 0, 0, 32, 32, '#e2e8f0');
      px(ctx, 0, 0, 32, 1, '#f8fafc');
      px(ctx, 0, 31, 32, 1, '#cbd5e1');
      px(ctx, 31, 0, 1, 32, '#cbd5e1');
      const specks = [[5, 6], [19, 8], [11, 21], [24, 25], [8, 13], [27, 14]];
      for (const [sx, sy] of specks) px(ctx, sx, sy, 2, 1, '#94a3b8');
      break;
    }

    case TILE_TYPES.METRO_YELLOW_LINE: {
      ctx.drawImage(getTileCanvas(TILE_TYPES.METRO_FLOOR, 0), 0, 0);
      px(ctx, 0, 8, 32, 16, '#facc15');
      px(ctx, 0, 8, 32, 2, '#fef08a');
      px(ctx, 0, 22, 32, 2, '#ca8a04');
      for (let x = 3; x < 30; x += 6) {
        px(ctx, x, 12, 3, 2, '#eab308');
        px(ctx, x, 18, 3, 2, '#eab308');
      }
      break;
    }

    case TILE_TYPES.METRO_WALL: {
      // Guangzhou Metro Gongyuanqian Station clean ceramic wall + refined Line 1/2 transit stripe
      px(ctx, 0, 0, 32, 32, '#eef2f6');
      for (let y = 0; y < 32; y += 8) px(ctx, 0, y, 32, 1, '#dce3ec');
      for (let x = 0; x < 32; x += 16) px(ctx, x, 0, 1, 32, '#dce3ec');
      // Subtle Line 1 Amber + Line 2 Blue + Crimson brand trim
      px(ctx, 0, 13, 32, 4, '#d9a426');
      px(ctx, 0, 17, 32, 3, '#2b5ea8');
      px(ctx, 0, 20, 32, 2, '#b83232');
      // Subtle stylized crimson Ram's-horn Y emblem
      px(ctx, 14, 5, 4, 4, '#b83232');
      px(ctx, 13, 4, 2, 2, '#b83232');
      px(ctx, 17, 4, 2, 2, '#b83232');
      px(ctx, 0, 28, 32, 4, '#475569');
      break;
    }

    case TILE_TYPES.QILOU_WALL: {
      // Iconic Lingnan Qilou (騎樓) arcade building facade (Shangxiajiu & Shamian)
      px(ctx, 0, 0, 32, 32, '#d6c7a9');
      px(ctx, 0, 0, 32, 4, '#f5ecd7');
      px(ctx, 0, 4, 32, 1, '#a89778');
      // Arched Lingnan qilou window with emerald wooden shutters
      px(ctx, 6, 6, 20, 15, '#1e293b');
      px(ctx, 8, 7, 7, 12, '#0f766e');
      px(ctx, 17, 7, 7, 12, '#0f766e');
      px(ctx, 9, 8, 5, 4, '#fef08a'); // warm interior glow
      px(ctx, 18, 8, 5, 4, '#fef08a');
      // Carved cream pilasters
      px(ctx, 1, 5, 3, 25, '#ede3cc');
      px(ctx, 28, 5, 3, 25, '#ede3cc');
      px(ctx, 0, 23, 32, 2, '#9c8c70');
      px(ctx, 0, 25, 32, 7, '#64748b');
      break;
    }

    case TILE_TYPES.BISTRO_WALL: {
      // Cozy, calm Lingnan Sai Kwan cream plaster & warm mahogany wood-paneled interior wall
      px(ctx, 0, 0, 32, 19, '#efe6d5');
      px(ctx, 0, 0, 32, 2, '#5c3a21'); // upper wood cornice
      px(ctx, 0, 2, 32, 1, '#c29b58'); // warm antique-gold picture rail
      px(ctx, 0, 17, 32, 2, '#d6c6aa'); // gentle plaster shadow
      // Warm mahogany lower wood wainscot paneling
      px(ctx, 0, 19, 32, 13, '#6e472b');
      px(ctx, 0, 19, 32, 2, '#8a5d3b');
      px(ctx, 3, 22, 26, 7, '#5c3a21');
      px(ctx, 4, 23, 24, 5, '#6e472b');
      px(ctx, 15, 22, 2, 7, '#5c3a21');
      px(ctx, 0, 30, 32, 2, '#472c18');
      break;
    }

    case TILE_TYPES.MANZHOU_WALL: {
      // Tasteful antique Sai Kwan Manchurian Stained-Glass Accent Window (滿洲窗)
      // Built seamlessly onto the calm cream plaster & mahogany bistro wall with muted jewel tones!
      ctx.drawImage(getTileCanvas(TILE_TYPES.BISTRO_WALL, 0), 0, 0);
      // Warm mahogany window casing
      px(ctx, 5, 3, 22, 18, '#4a2e1a');
      px(ctx, 6, 4, 20, 16, '#5c3a21');
      // Muted, antique heritage jewel-tone stained glass (calm & refined!)
      px(ctx, 7, 5, 8, 6, '#4d6e94'); // antique slate-blue
      px(ctx, 17, 5, 8, 6, '#9b4e4c'); // warm rosewood
      px(ctx, 7, 13, 8, 6, '#4c826b'); // soft dusty jade
      px(ctx, 17, 13, 8, 6, '#c69648'); // muted heritage amber
      // Gentle stained-glass gleam
      px(ctx, 9, 6, 4, 2, '#6c8db3');
      px(ctx, 19, 6, 4, 2, '#b86d6a');
      px(ctx, 9, 14, 4, 2, '#6a9e88');
      px(ctx, 19, 14, 4, 2, '#dab36e');
      // Wood sill
      px(ctx, 4, 21, 24, 2, '#8a5d3b');
      break;
    }

    case TILE_TYPES.WALL_TEAHOUSE: {
      // Liwan Grand Tea House crimson & gold carved wood lattice wall
      px(ctx, 0, 0, 32, 32, '#7f1d1d');
      px(ctx, 0, 0, 32, 3, '#f59e0b');
      px(ctx, 2, 5, 28, 16, '#fef3c7');
      px(ctx, 2, 5, 28, 2, '#991b1b');
      px(ctx, 2, 19, 28, 2, '#991b1b');
      px(ctx, 2, 5, 2, 16, '#991b1b');
      px(ctx, 28, 5, 2, 16, '#991b1b');
      px(ctx, 15, 5, 2, 16, '#b91c1c');
      px(ctx, 2, 12, 28, 2, '#b91c1c');
      // Subtle colored Manchurian glass accents in upper corners
      px(ctx, 5, 7, 4, 4, '#2563eb');
      px(ctx, 23, 7, 4, 4, '#16a34a');
      px(ctx, 0, 23, 32, 2, '#d97706');
      px(ctx, 0, 25, 32, 7, '#450a0a');
      break;
    }

    case TILE_TYPES.ZHENHAI_WALL: {
      // Iconic Yuexiu Hill Zhenhai Tower (鎮海樓) Ming-dynasty crimson-sandstone pagoda wall
      px(ctx, 0, 0, 32, 32, '#991b1b');
      px(ctx, 0, 0, 32, 4, '#7f1d1d');
      px(ctx, 0, 4, 32, 2, '#f59e0b');
      // White stone cornice & crimson columns
      px(ctx, 0, 6, 4, 22, '#dc2626');
      px(ctx, 28, 6, 4, 22, '#dc2626');
      // Ornate round Lingnan pavilion window
      px(ctx, 9, 9, 14, 14, '#fef3c7');
      px(ctx, 11, 11, 10, 10, '#065f46');
      px(ctx, 15, 9, 2, 14, '#b91c1c');
      px(ctx, 9, 15, 14, 2, '#b91c1c');
      px(ctx, 0, 28, 32, 4, '#78716c');
      break;
    }

    case TILE_TYPES.ROOF_ZHENHAI: {
      // Emerald-jade glazed Ming pagoda roof tiles of Zhenhai Tower (鎮海樓)
      px(ctx, 0, 0, 32, 32, '#065f46');
      for (let x = 0; x < 32; x += 6) {
        px(ctx, x, 0, 4, 28, '#059669');
        px(ctx, x + 1, 2, 2, 24, '#10b981');
        px(ctx, x, 26, 5, 4, '#fbbf24');
        px(ctx, x + 1, 27, 3, 2, '#f59e0b');
      }
      px(ctx, 0, 0, 32, 3, '#fbbf24');
      px(ctx, 0, 30, 32, 2, '#022c22');
      break;
    }

    case TILE_TYPES.WARP_MAT: {
      ctx.drawImage(getTileCanvas(TILE_TYPES.WOOD_FLOOR, 0), 0, 0);
      px(ctx, 4, 6, 24, 20, '#b91c1c');
      px(ctx, 6, 8, 20, 16, '#dc2626');
      px(ctx, 6, 8, 20, 2, '#fbbf24');
      px(ctx, 6, 22, 20, 2, '#fbbf24');
      px(ctx, 14, 13, 4, 2, '#fef08a');
      px(ctx, 12, 15, 8, 2, '#fef08a');
      break;
    }

    case TILE_TYPES.WARP_DOOR: {
      // Traditional Lingnan sliding wooden door (趟櫳門) with warm interior glow
      px(ctx, 0, 0, 32, 32, '#475569');
      px(ctx, 4, 2, 24, 30, '#78350f');
      px(ctx, 6, 4, 20, 26, '#fde68a');
      px(ctx, 8, 6, 16, 14, '#fef3c7');
      px(ctx, 15, 4, 2, 26, '#78350f');
      px(ctx, 12, 18, 2, 4, '#d97706');
      px(ctx, 18, 18, 2, 4, '#d97706');
      px(ctx, 6, 28, 20, 4, '#dc2626');
      break;
    }

    case TILE_TYPES.WARP_EXIT: {
      px(ctx, 0, 0, 32, 32, '#94a3b8');
      px(ctx, 3, 3, 26, 26, '#fef9c3');
      px(ctx, 6, 6, 20, 20, '#fde047');
      px(ctx, 13, 12, 6, 8, '#f59e0b');
      break;
    }

    case TILE_TYPES.METRO_GATE: {
      // Guangzhou Metro Yang Cheng Tong (羊城通) silver/gold turnstile gate (closed)
      ctx.drawImage(getTileCanvas(TILE_TYPES.METRO_FLOOR, 0), 0, 0);
      px(ctx, 2, 4, 8, 24, '#64748b');
      px(ctx, 3, 5, 6, 20, '#cbd5e1');
      px(ctx, 4, 6, 4, 4, '#eab308'); // Yang Cheng Tong reader
      px(ctx, 22, 4, 8, 24, '#64748b');
      px(ctx, 23, 5, 6, 20, '#cbd5e1');
      px(ctx, 24, 6, 4, 4, '#2563eb');
      px(ctx, 10, 12, 12, 8, '#dc2626');
      px(ctx, 11, 14, 10, 4, '#fca5a5');
      break;
    }

    case TILE_TYPES.METRO_GATE_OPEN: {
      ctx.drawImage(getTileCanvas(TILE_TYPES.METRO_FLOOR, 0), 0, 0);
      px(ctx, 0, 4, 5, 24, '#64748b');
      px(ctx, 1, 5, 3, 20, '#cbd5e1');
      px(ctx, 27, 4, 5, 24, '#64748b');
      px(ctx, 28, 5, 3, 20, '#cbd5e1');
      px(ctx, 13, 12, 6, 2, '#22c55e');
      px(ctx, 14, 10, 4, 6, '#22c55e');
      break;
    }

    // --- DECOR & LINGNAN OBJECT TILES ---

    case TILE_TYPES.BOLLARD: {
      px(ctx, 8, 22, 16, 6, 'rgba(0,0,0,0.25)');
      px(ctx, 10, 12, 12, 13, '#334155');
      px(ctx, 12, 12, 4, 12, '#64748b');
      px(ctx, 8, 8, 16, 6, '#1e293b');
      px(ctx, 10, 9, 10, 2, '#94a3b8');
      px(ctx, 9, 19, 14, 3, '#d97706');
      px(ctx, 10, 20, 12, 2, '#fbbf24');
      break;
    }

    case TILE_TYPES.RAILING_H: {
      // Shamian Island heritage ivory & bronze riverside balustrade
      px(ctx, 0, 10, 32, 3, '#f5f5f4');
      px(ctx, 0, 13, 32, 2, '#a8a29e');
      px(ctx, 0, 20, 32, 2, '#d6d3d1');
      for (let x = 2; x < 32; x += 8) {
        px(ctx, x, 10, 3, 18, '#78350f');
        px(ctx, x + 1, 10, 1, 18, '#d97706');
      }
      break;
    }

    case TILE_TYPES.RAILING_V: {
      px(ctx, 13, 0, 6, 32, '#78350f');
      px(ctx, 14, 0, 4, 32, '#f5f5f4');
      px(ctx, 15, 0, 1, 32, '#d6d3d1');
      break;
    }

    case TILE_TYPES.CRUISE_BOW: {
      // Festive Pearl River Cruise Boat (珠江遊船) bow in crimson, gold & ivory
      px(ctx, 2, 4, 28, 24, '#fef3c7');
      px(ctx, 4, 2, 24, 4, '#f59e0b');
      px(ctx, 2, 14, 28, 12, '#b91c1c');
      px(ctx, 2, 24, 28, 4, '#7f1d1d');
      px(ctx, 2, 14, 28, 2, '#fbbf24');
      // Lantern emblem & life ring
      px(ctx, 12, 16, 8, 7, '#f8fafc');
      px(ctx, 14, 18, 4, 3, '#b91c1c');
      px(ctx, 14, 6, 4, 5, '#ef4444');
      px(ctx, 15, 7, 2, 3, '#fde047');
      break;
    }

    case TILE_TYPES.CRUISE_CABIN: {
      // Pearl River Cruise Boat double-deck cabin with glowing windows & Lingnan roof trim
      px(ctx, 0, 2, 32, 26, '#fef3c7');
      px(ctx, 0, 2, 32, 4, '#b91c1c');
      px(ctx, 0, 6, 32, 2, '#fbbf24');
      px(ctx, 0, 18, 32, 10, '#b91c1c');
      for (let x = 3; x < 28; x += 7) {
        px(ctx, x, 9, 5, 7, '#1e293b');
        px(ctx, x + 1, 10, 3, 5, '#fef08a');
      }
      px(ctx, 10, 0, 12, 4, '#059669');
      px(ctx, 12, 0, 8, 2, '#fbbf24');
      break;
    }

    case TILE_TYPES.TAXI_L: {
      // Iconic Guangzhou Sky-Blue & Gold-Roof Taxi (left half)
      px(ctx, 2, 24, 30, 5, 'rgba(0,0,0,0.3)');
      px(ctx, 2, 12, 30, 13, '#0284c7');
      px(ctx, 2, 12, 30, 2, '#38bdf8');
      px(ctx, 2, 18, 30, 2, '#facc15');
      // Gold Guangzhou taxi roof
      px(ctx, 10, 5, 22, 8, '#facc15');
      px(ctx, 12, 6, 20, 2, '#fef08a');
      px(ctx, 12, 7, 10, 5, '#bae6fd');
      px(ctx, 2, 15, 3, 4, '#fef08a');
      px(ctx, 1, 20, 5, 3, '#cbd5e1');
      px(ctx, 8, 22, 8, 6, '#1e293b');
      px(ctx, 10, 24, 4, 2, '#cbd5e1');
      break;
    }

    case TILE_TYPES.TAXI_R: {
      // Iconic Guangzhou Sky-Blue & Gold-Roof Taxi (right half)
      px(ctx, 0, 24, 30, 5, 'rgba(0,0,0,0.3)');
      px(ctx, 0, 12, 30, 13, '#0284c7');
      px(ctx, 0, 12, 30, 2, '#38bdf8');
      px(ctx, 0, 18, 30, 2, '#facc15');
      px(ctx, 0, 5, 22, 8, '#facc15');
      px(ctx, 0, 6, 20, 2, '#fef08a');
      px(ctx, 2, 1, 10, 4, '#ffffff');
      px(ctx, 3, 2, 8, 2, '#0284c7');
      px(ctx, 4, 7, 12, 5, '#bae6fd');
      px(ctx, 27, 15, 3, 4, '#ef4444');
      px(ctx, 26, 20, 5, 3, '#cbd5e1');
      px(ctx, 16, 22, 8, 6, '#1e293b');
      px(ctx, 18, 24, 4, 2, '#cbd5e1');
      break;
    }

    case TILE_TYPES.BANYAN_TREE: {
      // Ancient Shamian Island Banyan Tree (古榕樹) with cascading aerial roots
      px(ctx, 4, 24, 24, 7, 'rgba(0,0,0,0.25)');
      px(ctx, 12, 16, 8, 13, '#78350f');
      px(ctx, 10, 24, 12, 5, '#78350f');
      px(ctx, 13, 18, 2, 10, '#92400e');
      px(ctx, 8, 16, 1, 8, '#92400e');
      px(ctx, 23, 16, 1, 7, '#92400e');
      px(ctx, 4, 4, 24, 15, '#15803d');
      px(ctx, 2, 7, 28, 11, '#166534');
      px(ctx, 6, 2, 20, 13, '#22c55e');
      px(ctx, 8, 4, 14, 7, '#4ade80');
      px(ctx, 10, 5, 6, 3, '#86efac');
      break;
    }

    case TILE_TYPES.KAPOK_TREE: {
      // Iconic Guangzhou City Tree — Kapok Tree (木棉樹) bursting with crimson-orange blossoms!
      ctx.drawImage(getTileCanvas(TILE_TYPES.BANYAN_TREE, 0), 0, 0);
      const blossoms = [[7, 6], [15, 4], [21, 8], [10, 12], [18, 13], [13, 9]];
      for (const [bx, by] of blossoms) {
        px(ctx, bx, by, 4, 3, '#dc2626');
        px(ctx, bx + 1, by + 1, 2, 2, '#fb923c');
        px(ctx, bx + 1, by, 1, 1, '#fef08a');
      }
      break;
    }

    case TILE_TYPES.PLANTER: {
      // Lingnan stone planter with fiery crimson Guangzhou Kapok blossoms
      px(ctx, 5, 18, 22, 11, '#94a3b8');
      px(ctx, 4, 16, 24, 4, '#cbd5e1');
      px(ctx, 6, 11, 20, 8, '#15803d');
      px(ctx, 8, 8, 16, 8, '#22c55e');
      px(ctx, 9, 9, 4, 4, '#dc2626');
      px(ctx, 10, 10, 2, 2, '#fde047');
      px(ctx, 18, 8, 4, 4, '#ef4444');
      px(ctx, 19, 9, 2, 2, '#fed7aa');
      px(ctx, 14, 12, 4, 3, '#f97316');
      break;
    }

    case TILE_TYPES.SIGNBOARD: {
      px(ctx, 11, 26, 10, 4, 'rgba(0,0,0,0.22)');
      px(ctx, 14, 16, 4, 13, '#475569');
      px(ctx, 3, 4, 26, 14, '#7f1d1d');
      px(ctx, 4, 5, 24, 12, '#fffbeb');
      px(ctx, 5, 6, 22, 3, '#b91c1c');
      px(ctx, 7, 11, 12, 2, '#1e293b');
      px(ctx, 7, 14, 16, 2, '#64748b');
      px(ctx, 21, 11, 4, 4, '#d97706');
      break;
    }

    case TILE_TYPES.STREET_LAMP: {
      // Vintage Shamian European-style bronze street lamp
      px(ctx, 12, 27, 8, 4, 'rgba(0,0,0,0.25)');
      px(ctx, 14, 8, 4, 21, '#1e293b');
      px(ctx, 15, 8, 1, 20, '#64748b');
      px(ctx, 11, 25, 10, 4, '#1e293b');
      px(ctx, 10, 2, 12, 7, '#fef08a');
      px(ctx, 9, 1, 14, 2, '#1e293b');
      px(ctx, 12, 4, 8, 3, '#ffffff');
      break;
    }

    case TILE_TYPES.BOOTH_SEAT_L: {
      // Warm Sai Kwan rosewood & calm muted heritage sage-jade booth facing right
      px(ctx, 4, 4, 8, 24, '#4a2e1a');
      px(ctx, 5, 5, 6, 22, '#6e472b');
      px(ctx, 12, 8, 14, 18, '#3b7359');
      px(ctx, 12, 24, 14, 4, '#4a2e1a');
      px(ctx, 14, 10, 10, 2, '#579477');
      px(ctx, 14, 18, 10, 2, '#579477');
      break;
    }

    case TILE_TYPES.BOOTH_SEAT_R: {
      px(ctx, 20, 4, 8, 24, '#4a2e1a');
      px(ctx, 21, 5, 6, 22, '#6e472b');
      px(ctx, 6, 8, 14, 18, '#3b7359');
      px(ctx, 6, 24, 14, 4, '#4a2e1a');
      px(ctx, 8, 10, 10, 2, '#579477');
      px(ctx, 8, 18, 10, 2, '#579477');
      break;
    }

    case TILE_TYPES.BISTRO_TABLE: {
      // Sai Kwan marble-inlaid rosewood table with steamed Cheung Fun (腸粉) & milk tea!
      px(ctx, 4, 24, 24, 6, 'rgba(0,0,0,0.22)');
      px(ctx, 13, 20, 6, 8, '#78350f');
      px(ctx, 3, 5, 26, 18, '#78350f');
      px(ctx, 4, 6, 24, 15, '#f8fafc');
      // Milk tea cup
      px(ctx, 7, 9, 6, 6, '#e2e8f0');
      px(ctx, 8, 10, 4, 3, '#b45309');
      // Plate of glossy white Sai Kwan Cheung Fun (腸粉) drizzled with sweet soy sauce!
      px(ctx, 15, 9, 11, 8, '#cbd5e1');
      px(ctx, 16, 10, 9, 6, '#ffffff');
      px(ctx, 17, 11, 7, 2, '#f1f5f9');
      px(ctx, 17, 14, 7, 2, '#f1f5f9');
      px(ctx, 18, 12, 5, 1, '#92400e'); // sweet soy drizzle
      px(ctx, 22, 11, 2, 1, '#22c55e'); // spring onion speck!
      break;
    }

    case TILE_TYPES.MARBLE_COUNTER: {
      // Sai Kwan bistro granite & rosewood steamer counter with Cheung Fun trays
      px(ctx, 0, 2, 32, 12, '#f8fafc');
      px(ctx, 0, 2, 32, 2, '#ffffff');
      px(ctx, 0, 14, 32, 16, '#78350f');
      px(ctx, 0, 14, 32, 2, '#fbbf24');
      for (let x = 4; x < 32; x += 6) {
        px(ctx, x, 16, 2, 12, '#451a03');
      }
      // Steaming Cheung Fun tray & teapot
      px(ctx, 4, 5, 10, 6, '#cbd5e1');
      px(ctx, 5, 6, 8, 4, '#ffffff');
      px(ctx, 6, 7, 6, 1, '#92400e');
      px(ctx, 20, 5, 7, 6, '#0f766e');
      px(ctx, 21, 6, 5, 4, '#2dd4bf');
      break;
    }

    case TILE_TYPES.MENU_BOARD: {
      // Classic Cantonese wooden hanging plaque menu board
      px(ctx, 2, 2, 28, 22, '#78350f');
      px(ctx, 4, 4, 24, 18, '#fffbeb');
      px(ctx, 4, 4, 24, 4, '#b91c1c');
      for (let x = 7; x < 26; x += 6) {
        px(ctx, x, 10, 3, 10, '#b91c1c');
        px(ctx, x + 1, 11, 1, 8, '#fef2f2');
      }
      break;
    }

    case TILE_TYPES.AWNING_RED: {
      for (let x = 0; x < 32; x += 8) {
        px(ctx, x, 0, 4, 24, '#b91c1c');
        px(ctx, x + 4, 0, 4, 24, '#fef3c7');
        px(ctx, x, 24, 4, 4, '#7f1d1d');
        px(ctx, x + 4, 24, 4, 4, '#d6d3d1');
      }
      px(ctx, 0, 28, 32, 3, 'rgba(0,0,0,0.22)');
      break;
    }

    case TILE_TYPES.AWNING_GREEN: {
      for (let x = 0; x < 32; x += 8) {
        px(ctx, x, 0, 4, 24, '#15803d');
        px(ctx, x + 4, 0, 4, 24, '#fef9c3');
        px(ctx, x, 24, 4, 4, '#14532d');
        px(ctx, x + 4, 24, 4, 4, '#cbd5e1');
      }
      px(ctx, 0, 28, 32, 3, 'rgba(0,0,0,0.22)');
      break;
    }

    // --- GLOWING GUANGZHOU QILOU NEON & SHOPFRONT SIGNS (粥, 腸, 茶, 麵, 粵) ---
    case TILE_TYPES.NEON_ZHOU:
    case TILE_TYPES.NEON_CHANG:
    case TILE_TYPES.NEON_CHA:
    case TILE_TYPES.NEON_MIAN:
    case TILE_TYPES.NEON_YUE: {
      const neonSpecs = {
        [TILE_TYPES.NEON_ZHOU]:  { bg: '#27140b', border: '#f97316', glow: '#fed7aa', glyph: '粥', fg: '#fde047' },
        [TILE_TYPES.NEON_CHANG]: { bg: '#3b0a22', border: '#ec4899', glow: '#fbcfe8', glyph: '腸', fg: '#fef08a' },
        [TILE_TYPES.NEON_CHA]:   { bg: '#1e1b4b', border: '#f43f5e', glow: '#fda4af', glyph: '茶', fg: '#38bdf8' },
        [TILE_TYPES.NEON_MIAN]:  { bg: '#1c1917', border: '#f59e0b', glow: '#fde68a', glyph: '麵', fg: '#fb7185' },
        [TILE_TYPES.NEON_YUE]:   { bg: '#0f172a', border: '#06b6d4', glow: '#a5f3fc', glyph: '粵', fg: '#fbbf24' },
      };
      const spec = neonSpecs[type];
      const pulse = f % 2 === 0;
      px(ctx, 2, 1, 28, 30, pulse ? `${spec.border}55` : `${spec.border}33`);
      px(ctx, 4, 3, 24, 26, spec.border);
      px(ctx, 6, 5, 20, 22, spec.bg);
      px(ctx, 5, 4, 22, 1, pulse ? spec.glow : spec.border);
      px(ctx, 5, 27, 22, 1, pulse ? spec.glow : spec.border);
      ctx.font = 'bold 16px "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = pulse ? '#ffffff' : spec.glow;
      ctx.fillText(spec.glyph, 16, 17);
      ctx.fillStyle = spec.fg;
      ctx.fillText(spec.glyph, 16, 16);
      break;
    }

    case TILE_TYPES.FRUIT_STALL: {
      // Vibrant Lingnan fruit stall piled with lychees, mandarins, pomelos & price card
      px(ctx, 2, 22, 28, 8, '#78350f');
      px(ctx, 2, 8, 28, 15, '#92400e');
      px(ctx, 4, 10, 24, 11, '#b45309');
      px(ctx, 5, 11, 5, 5, '#f97316'); px(ctx, 6, 12, 2, 2, '#fdba74');
      px(ctx, 10, 12, 4, 4, '#ea580c');
      // Lingnan lychees (荔枝)
      px(ctx, 15, 11, 5, 5, '#dc2626'); px(ctx, 16, 12, 2, 2, '#fca5a5');
      px(ctx, 16, 16, 5, 4, '#b91c1c');
      px(ctx, 21, 11, 6, 5, '#84cc16'); px(ctx, 22, 12, 2, 2, '#d9f99d');
      px(ctx, 6, 16, 7, 4, '#facc15');
      // Red & gold market price card
      px(ctx, 11, 3, 10, 7, '#ffffff');
      px(ctx, 12, 4, 8, 5, '#ef4444');
      px(ctx, 14, 5, 4, 3, '#fef08a');
      break;
    }

    case TILE_TYPES.SNACK_STALL: {
      // Shangxiajiu traditional Cantonese street-snack & congee stall (粥品小吃檔)
      px(ctx, 2, 22, 28, 8, '#78350f');
      px(ctx, 2, 8, 28, 15, '#991b1b');
      px(ctx, 4, 10, 24, 11, '#fef3c7');
      // Steaming porcelain congee bowls & bamboo baskets
      px(ctx, 5, 11, 7, 5, '#0284c7'); px(ctx, 6, 12, 5, 3, '#fffbeb');
      px(ctx, 14, 11, 7, 5, '#d97706'); px(ctx, 15, 12, 5, 3, '#fde68a');
      px(ctx, 22, 12, 5, 6, '#dc2626'); px(ctx, 23, 13, 3, 4, '#fef08a');
      px(ctx, 6, 17, 14, 3, '#b45309');
      // Hanging red sign
      px(ctx, 11, 2, 10, 6, '#dc2626');
      px(ctx, 13, 4, 6, 2, '#fde047');
      break;
    }

    case TILE_TYPES.MARKET_LAMP: {
      const glowAlpha = f % 2 === 0 ? 0.32 : 0.22;
      px(ctx, 15, 0, 2, 7, '#1e293b');
      px(ctx, 6, 14, 20, 14, `rgba(251, 191, 36, ${glowAlpha})`);
      px(ctx, 12, 6, 8, 3, '#b91c1c');
      px(ctx, 9, 9, 14, 4, '#dc2626');
      px(ctx, 7, 13, 18, 3, '#ef4444');
      px(ctx, 13, 16, 6, 3, '#fef08a');
      px(ctx, 14, 16, 4, 2, '#ffffff');
      break;
    }

    case TILE_TYPES.METRO_SIGN: {
      // Overhead Guangzhou Metro directional sign with crimson Y-emblem & Line 1 yellow badge
      px(ctx, 15, 0, 2, 5, '#475569');
      px(ctx, 2, 5, 28, 16, '#0f172a');
      px(ctx, 3, 6, 26, 14, '#1e293b');
      px(ctx, 5, 9, 6, 6, '#dc2626');
      px(ctx, 6, 10, 4, 2, '#ffffff');
      px(ctx, 7, 12, 2, 2, '#ffffff');
      px(ctx, 13, 9, 11, 2, '#facc15');
      px(ctx, 13, 13, 8, 2, '#93c5fd');
      px(ctx, 24, 10, 3, 4, '#f8fafc');
      break;
    }

    case TILE_TYPES.METRO_MAP_BOARD: {
      // Illuminated Guangzhou Metro Network Map (Line 1 Yellow, Line 2 Blue, Line 3 Orange)
      px(ctx, 2, 4, 28, 22, '#334155');
      px(ctx, 4, 6, 24, 18, '#f8fafc');
      px(ctx, 6, 11, 20, 2, '#eab308'); // Line 1 Yellow
      px(ctx, 14, 7, 2, 15, '#2563eb'); // Line 2 Blue (Gongyuanqian interchange!)
      px(ctx, 6, 17, 20, 2, '#f97316'); // Line 3 Orange
      px(ctx, 14, 11, 3, 3, '#dc2626'); // Gongyuanqian interchange dot
      px(ctx, 9, 11, 2, 2, '#ffffff');
      px(ctx, 21, 17, 2, 2, '#ffffff');
      break;
    }

    case TILE_TYPES.DIMSUM_TABLE: {
      // Round crimson-clothed Liwan tea house table with bamboo dim sum steamers & steam!
      px(ctx, 3, 22, 26, 8, 'rgba(0,0,0,0.24)');
      px(ctx, 3, 7, 26, 19, '#991b1b');
      px(ctx, 4, 6, 24, 17, '#dc2626');
      px(ctx, 6, 8, 20, 13, '#fef3c7');
      px(ctx, 8, 10, 7, 6, '#d97706'); px(ctx, 9, 11, 5, 4, '#fde68a');
      px(ctx, 17, 11, 7, 6, '#d97706'); px(ctx, 18, 12, 5, 4, '#fed7aa');
      px(ctx, 13, 16, 6, 5, '#0f766e'); px(ctx, 14, 17, 4, 3, '#2dd4bf');
      const sy = 5 - (f % 3);
      px(ctx, 10, sy, 2, 3, 'rgba(255,255,255,0.8)');
      px(ctx, 20, sy + 1, 2, 3, 'rgba(255,255,255,0.75)');
      break;
    }

    case TILE_TYPES.DIMSUM_CART: {
      px(ctx, 3, 24, 26, 6, 'rgba(0,0,0,0.26)');
      px(ctx, 4, 11, 24, 14, '#cbd5e1');
      px(ctx, 5, 12, 22, 12, '#e2e8f0');
      px(ctx, 4, 18, 24, 4, '#dc2626');
      px(ctx, 7, 6, 8, 6, '#d97706'); px(ctx, 8, 7, 6, 4, '#fde68a');
      px(ctx, 17, 6, 8, 6, '#d97706'); px(ctx, 18, 7, 6, 4, '#fde68a');
      px(ctx, 6, 25, 4, 4, '#1e293b');
      px(ctx, 22, 25, 4, 4, '#1e293b');
      const sy = 2 + (f % 2);
      px(ctx, 10, sy, 2, 3, 'rgba(255,255,255,0.85)');
      px(ctx, 20, sy, 2, 3, 'rgba(255,255,255,0.85)');
      break;
    }

    case TILE_TYPES.LANTERN: {
      const sway = f === 1 ? 1 : (f === 3 ? -1 : 0);
      px(ctx, 15, 0, 2, 5, '#fbbf24');
      px(ctx, 6 + sway, 4, 20, 18, 'rgba(239, 68, 68, 0.25)');
      px(ctx, 11 + sway, 5, 10, 2, '#f59e0b');
      px(ctx, 11 + sway, 19, 10, 2, '#f59e0b');
      px(ctx, 9 + sway, 7, 14, 12, '#dc2626');
      px(ctx, 11 + sway, 8, 10, 10, '#ef4444');
      px(ctx, 13 + sway, 9, 6, 8, '#f97316');
      px(ctx, 14 + sway, 10, 4, 5, '#fde047');
      px(ctx, 15 + sway, 21, 2, 7, '#f59e0b');
      px(ctx, 14 + sway, 26, 4, 3, '#dc2626');
      break;
    }

    case TILE_TYPES.PAGODA_PILLAR: {
      px(ctx, 9, 25, 14, 5, '#cbd5e1');
      px(ctx, 11, 2, 10, 25, '#b91c1c');
      px(ctx, 13, 2, 3, 24, '#ef4444');
      px(ctx, 10, 2, 12, 3, '#f59e0b');
      px(ctx, 10, 23, 12, 3, '#f59e0b');
      break;
    }

    case TILE_TYPES.FIVE_RAMS_STATUE: {
      // Iconic Guangzhou Five Rams Sculpture (五羊石像) on carved granite plinth!
      px(ctx, 3, 24, 26, 7, 'rgba(0,0,0,0.25)');
      px(ctx, 4, 21, 24, 8, '#78716c');
      px(ctx, 5, 22, 22, 5, '#a8a29e');
      // Sculpted granite cluster of rams with proud tall lead ram at center!
      px(ctx, 6, 15, 7, 7, '#d6d3d1'); // left ram
      px(ctx, 19, 15, 7, 7, '#d6d3d1'); // right ram
      px(ctx, 11, 8, 10, 14, '#e7e5e4'); // middle proud ram body
      px(ctx, 12, 4, 8, 6, '#f5f5f4'); // head
      // Curved granite horns
      px(ctx, 10, 2, 3, 3, '#cbd5e1');
      px(ctx, 19, 2, 3, 3, '#cbd5e1');
      // Golden bundle of rice stalks (稻穗) held in the lead ram's mouth!
      px(ctx, 14, 8, 5, 2, '#facc15');
      px(ctx, 17, 7, 3, 2, '#fbbf24');
      break;
    }

    case TILE_TYPES.VIEW_TELESCOPE: {
      px(ctx, 10, 24, 12, 5, '#64748b');
      px(ctx, 14, 12, 4, 14, '#94a3b8');
      px(ctx, 8, 6, 16, 7, '#334155');
      px(ctx, 10, 7, 12, 3, '#cbd5e1');
      px(ctx, 6, 7, 3, 5, '#38bdf8');
      px(ctx, 23, 7, 3, 5, '#1e293b');
      break;
    }

    case TILE_TYPES.PARK_SIGN: {
      // Yuexiu Park emerald-and-gold scenic heritage signpost
      px(ctx, 14, 16, 4, 14, '#14532d');
      px(ctx, 4, 4, 24, 14, '#14532d');
      px(ctx, 5, 5, 22, 12, '#15803d');
      px(ctx, 6, 6, 20, 10, '#fef9c3');
      px(ctx, 8, 8, 16, 2, '#14532d');
      px(ctx, 10, 12, 12, 2, '#dc2626');
      break;
    }

    case TILE_TYPES.GONG_STAND: {
      px(ctx, 4, 6, 3, 24, '#78350f');
      px(ctx, 25, 6, 3, 24, '#78350f');
      px(ctx, 2, 4, 28, 4, '#b91c1c');
      px(ctx, 3, 4, 26, 2, '#f59e0b');
      px(ctx, 9, 10, 14, 14, '#d97706');
      px(ctx, 10, 11, 12, 12, '#f59e0b');
      px(ctx, 12, 13, 8, 8, '#fde047');
      px(ctx, 14, 15, 4, 4, '#d97706');
      break;
    }

    case TILE_TYPES.BENCH: {
      px(ctx, 2, 22, 28, 6, 'rgba(0,0,0,0.2)');
      px(ctx, 4, 19, 3, 8, '#334155');
      px(ctx, 25, 19, 3, 8, '#334155');
      px(ctx, 2, 9, 28, 5, '#b45309');
      px(ctx, 2, 10, 28, 2, '#d97706');
      px(ctx, 2, 16, 28, 6, '#92400e');
      px(ctx, 2, 17, 28, 2, '#b45309');
      break;
    }

    // --- EXPANSION CHAPTERS 7-12 CALM LINGNAN & GUANGZHOU TILES ---

    case TILE_TYPES.ANCIENT_ROAD: {
      // Beijing Road Millennium Ancient Road (千年古道) glass-covered Song/Ming flagstones
      px(ctx, 0, 0, 32, 32, '#5c4d3e');
      // Ancient weathered sandstone blocks beneath museum glass
      px(ctx, 2, 2, 13, 12, '#9e8b74');
      px(ctx, 17, 2, 13, 12, '#8c7a65');
      px(ctx, 2, 16, 17, 14, '#8f7d67');
      px(ctx, 21, 16, 9, 14, '#a6937b');
      // Subtle warm glass display frame & gentle diagonal sheen
      px(ctx, 0, 0, 32, 2, '#94a3b8');
      px(ctx, 0, 30, 32, 2, '#64748b');
      px(ctx, 4, 4, 8, 1, 'rgba(254, 243, 199, 0.45)');
      px(ctx, 18, 20, 8, 1, 'rgba(254, 243, 199, 0.35)');
      break;
    }

    case TILE_TYPES.GREY_BRICK: {
      // Classic Lingnan Blue-Grey Courtyard Brick Wall (青磚牆 — Chen Clan & Herbal Alley)
      px(ctx, 0, 0, 32, 32, '#54616e');
      const cols = ['#6b7a8a', '#637180', '#738291', '#5e6b78'];
      for (let row = 0; row < 4; row++) {
        const y = row * 8;
        const off = (row % 2) * 8;
        for (let col = -1; col < 3; col++) {
          const x = col * 16 + off;
          const c = cols[(row + col + 4) % cols.length];
          const sx = Math.max(0, x + 1);
          const sw = Math.min(14, 32 - sx);
          if (sw > 0) {
            px(ctx, sx, y + 1, sw, 6, c);
            px(ctx, sx, y + 1, sw, 1, '#8494a4');
          }
        }
      }
      // Subtle dark carved granite cornice at top & base
      px(ctx, 0, 0, 32, 2, '#3d4752');
      px(ctx, 0, 29, 32, 3, '#3d4752');
      break;
    }

    case TILE_TYPES.CANAL_WATER: {
      // Serene emerald-jade Lychee Bay Canal (荔枝灣涌) water with gentle lotus shimmer
      px(ctx, 0, 0, 32, 32, '#1b6e68');
      for (let y = 0; y < 32; y += 8) px(ctx, 0, y, 32, 2, '#165e59');
      const shift = f * 8;
      const ripples = [[3, 5, 8], [18, 9, 7], [6, 17, 9], [20, 24, 7]];
      for (const [rx, ry, rw] of ripples) {
        const x = (rx + shift) % 32;
        px(ctx, x, ry, rw, 2, '#2d8f87');
        if (x + rw > 32) px(ctx, 0, ry, (x + rw) - 32, 2, '#2d8f87');
        px(ctx, (x + 2) % 32, ry, 2, 1, '#99f6e4');
      }
      // Tiny calm green lotus pad accent
      px(ctx, 22, 14, 5, 4, '#228b54');
      px(ctx, 23, 15, 2, 2, '#4ade80');
      break;
    }

    case TILE_TYPES.STONE_BRIDGE: {
      // Arched Lingnan white-granite canal bridge planks & carved stone curbs
      px(ctx, 0, 0, 32, 32, '#dfd8cc');
      for (let x = 0; x < 32; x += 8) {
        px(ctx, x, 2, 7, 28, x % 16 === 0 ? '#e9e3d8' : '#dfd8cc');
        px(ctx, x + 7, 2, 1, 28, '#bfb6a6');
      }
      // Carved stone side curbs
      px(ctx, 0, 0, 32, 3, '#a89f91');
      px(ctx, 0, 29, 32, 3, '#a89f91');
      px(ctx, 0, 1, 32, 1, '#f5f1ea');
      px(ctx, 0, 30, 32, 1, '#8c8375');
      break;
    }

    case TILE_TYPES.CLOUD_FLOOR: {
      // Calm misty sky-stone Baiyun Mountain summit terrace
      px(ctx, 0, 0, 32, 32, '#dde6ed');
      px(ctx, 1, 1, 14, 14, '#e7eef4');
      px(ctx, 17, 17, 14, 14, '#e7eef4');
      px(ctx, 17, 1, 14, 14, '#d8e3ec');
      px(ctx, 1, 17, 14, 14, '#d8e3ec');
      px(ctx, 0, 15, 32, 1, '#c4d2de');
      px(ctx, 15, 0, 1, 32, '#c4d2de');
      break;
    }

    case TILE_TYPES.PLAZA_LED: {
      // Sleek Haixinsha / Canton Tower evening plaza granite with subtle animated rainbow light accent
      px(ctx, 0, 0, 32, 32, '#243047');
      px(ctx, 1, 1, 30, 30, '#2c3a54');
      px(ctx, 0, 31, 32, 1, '#1a2336');
      px(ctx, 31, 0, 1, 32, '#1a2336');
      const ledColors = ['#38bdf8', '#a855f7', '#f472b6', '#fbbf24'];
      const col = ledColors[f % ledColors.length];
      px(ctx, 4, 27, 24, 2, col);
      px(ctx, 10, 27, 12, 1, '#ffffff');
      break;
    }

    case TILE_TYPES.BOOKSHELF: {
      // Warm mahogany Lingnan heritage bookstore shelf filled with stitched books & scrolls
      px(ctx, 2, 2, 28, 28, '#4a2e1a');
      px(ctx, 4, 4, 24, 24, '#6e472b');
      // 3 shelf bays with calm heritage book spines
      for (const sy of [5, 13, 21]) {
        px(ctx, 5, sy, 22, 6, '#3b2414');
        const spines = ['#9b4e4c', '#4d6e94', '#4c826b', '#c69648', '#7c5c8a', '#b56c45'];
        for (let i = 0; i < 6; i++) {
          px(ctx, 6 + i * 3 + (i > 2 ? 2 : 0), sy + 1, 2, 5, spines[(i + sy) % spines.length]);
        }
      }
      break;
    }

    case TILE_TYPES.CARVED_SCREEN: {
      // Ornate Chen Clan Ancestral Hall Lingnan gilded wood-carving screen (嶺南木雕屏風)
      px(ctx, 2, 26, 28, 4, 'rgba(0,0,0,0.22)');
      px(ctx, 3, 3, 26, 25, '#5c3a21');
      px(ctx, 5, 5, 22, 20, '#8a5d3b');
      // Gilded Lingnan filigree medallion
      px(ctx, 8, 7, 16, 15, '#b88a44');
      px(ctx, 10, 9, 12, 11, '#5c3a21');
      px(ctx, 12, 11, 8, 7, '#d9aa52');
      px(ctx, 14, 13, 4, 3, '#4c826b');
      break;
    }

    case TILE_TYPES.FLOWER_STALL: {
      // Guangzhou Flower Market Stall (迎春花市檔) with peach blossoms, orchids & golden kumquats
      px(ctx, 2, 22, 28, 8, '#78350f');
      px(ctx, 2, 9, 28, 14, '#92400e');
      px(ctx, 4, 11, 24, 10, '#3f6b47');
      // Pink peach blossoms (桃花)
      px(ctx, 5, 8, 7, 7, '#ec4899'); px(ctx, 6, 9, 4, 4, '#fbcfe8');
      // Golden potted kumquats (年桔)
      px(ctx, 13, 9, 6, 7, '#15803d');
      px(ctx, 14, 10, 2, 2, '#f97316'); px(ctx, 17, 12, 2, 2, '#fbbf24');
      // Ivory/gold orchids
      px(ctx, 20, 8, 7, 7, '#fde047'); px(ctx, 22, 10, 3, 3, '#fffbeb');
      // Festive crimson price banner
      px(ctx, 10, 2, 12, 6, '#b91c1c');
      px(ctx, 12, 4, 8, 2, '#fde047');
      break;
    }

    case TILE_TYPES.HERBAL_GOURD: {
      // Iconic gleaming brass Old Canton Herbal Tea Gourd (涼茶銅葫蘆) on wooden counter!
      px(ctx, 4, 24, 24, 6, '#5c3a21');
      px(ctx, 6, 22, 20, 3, '#8a5d3b');
      // Lower gourd bulb
      px(ctx, 9, 12, 14, 11, '#b47d2b');
      px(ctx, 10, 13, 12, 9, '#d9a441');
      px(ctx, 11, 14, 4, 6, '#f6d57a');
      // Waist ribbon (red)
      px(ctx, 12, 11, 8, 2, '#b91c1c');
      // Upper gourd bulb + lid
      px(ctx, 11, 5, 10, 6, '#b47d2b');
      px(ctx, 12, 6, 8, 4, '#d9a441');
      px(ctx, 13, 6, 3, 3, '#f6d57a');
      px(ctx, 14, 2, 4, 3, '#854d0e');
      break;
    }

    case TILE_TYPES.HERB_CABINET: {
      // Traditional Cantonese apothecary multi-drawer cabinet (百子櫃)
      px(ctx, 2, 2, 28, 28, '#4a2e1a');
      px(ctx, 3, 3, 26, 26, '#6e472b');
      for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 3; col++) {
          const dx = 5 + col * 8;
          const dy = 5 + row * 6;
          px(ctx, dx, dy, 6, 4, '#8a5d3b');
          px(ctx, dx + 2, dy + 2, 2, 1, '#e6b85c'); // brass ring pull
        }
      }
      break;
    }

    case TILE_TYPES.BAMBOO_TREE: {
      // Graceful Baiyun Mountain emerald bamboo grove (翠竹)
      px(ctx, 6, 25, 20, 5, 'rgba(0,0,0,0.22)');
      // Three slender segmented stalks
      for (const sx of [9, 15, 21]) {
        px(ctx, sx, 6, 3, 22, '#2d7a47');
        px(ctx, sx + 1, 6, 1, 22, '#4ea86b');
        for (let ny = 10; ny < 26; ny += 5) px(ctx, sx, ny, 3, 1, '#1c522e');
      }
      // Soft leafy bamboo canopy tufts
      px(ctx, 4, 3, 24, 9, '#2f854d');
      px(ctx, 7, 2, 18, 7, '#4caf6c');
      px(ctx, 10, 4, 10, 4, '#80d49a');
      break;
    }

    default: {
      px(ctx, 0, 0, 32, 32, '#cbd5e1');
      break;
    }
  }

  return canvas;
}

export function getTileCanvas(type, frame = 0) {
  const f = ANIMATED_TILES.has(type) ? (frame % 4) : 0;
  const key = `${type}:${f}`;
  if (!tileCache.has(key)) {
    tileCache.set(key, buildTile(type, f));
  }
  return tileCache.get(key);
}

// --- Character Sprite Engine (16x16 logical pixel grid scaled 2x -> 32x32 crisp GBA sprite) ---

const playerSpriteCache = new Map();
const npcSpriteCache = new Map();
const portraitCache = new Map();

function drawCharacter16(ctx, spec, dir = 'down', frame = 0) {
  const S = 2;
  const step = frame % 3;
  const bob = step === 0 ? 0 : -1;

  const skin = spec.skin || '#f3c6a5';
  const skinShadow = shade(skin, -24);
  const hair = spec.hairColor || '#1f2937';
  const hairHi = shade(hair, 32);
  const outfit = spec.outfitColor || '#e11d48';
  const outfitDark = shade(outfit, -34);
  const outfitHi = shade(outfit, 24);
  const accent = spec.accentColor || '#fbbf24';
  const pants = spec.pantsColor || '#1e293b';
  const outline = '#111827';

  const r = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(x * S, y * S, w * S, h * S);
  };

  ctx.fillStyle = 'rgba(15, 23, 42, 0.30)';
  ctx.fillRect(3 * S, 14 * S, 10 * S, 2 * S);

  const leftLegY = step === 1 ? 12 : 13;
  const rightLegY = step === 2 ? 12 : 13;

  if (dir === 'down' || dir === 'up') {
    r(5, leftLegY, 2, 2, pants);
    r(9, rightLegY, 2, 2, pants);
    r(5, leftLegY + 1, 2, 1, outline);
    r(9, rightLegY + 1, 2, 1, outline);
  } else {
    const stride = step === 1 ? -1 : (step === 2 ? 1 : 0);
    r(7 + stride, 13, 2, 2, pants);
    r(7 - stride, 13, 2, 2, outline);
  }

  const ty = 8 + bob;
  r(4, ty, 8, 5, outline);
  r(5, ty + 1, 6, 4, outfit);
  r(5, ty + 1, 2, 3, outfitHi);
  r(9, ty + 1, 2, 4, outfitDark);

  if (spec.accessory === 'apron') {
    r(5, ty + 2, 6, 3, '#fffbeb');
    r(6, ty + 2, 4, 1, accent);
  } else if (spec.accessory === 'vest') {
    r(5, ty + 1, 2, 4, accent);
    r(9, ty + 1, 2, 4, accent);
    r(7, ty + 1, 2, 4, '#f8fafc');
  } else if (spec.accessory === 'tangzhuang') {
    r(7, ty + 1, 2, 4, accent);
    r(6, ty + 2, 4, 1, accent);
  } else if (spec.accessory === 'tie') {
    r(7, ty + 1, 2, 3, accent);
  } else if (spec.accessory === 'towel') {
    r(5, ty, 6, 2, '#f8fafc');
    r(5, ty + 2, 1, 2, '#e2e8f0');
    r(10, ty + 2, 1, 2, '#e2e8f0');
  } else if (spec.accessory === 'camera') {
    r(7, ty + 2, 2, 2, '#1e293b');
    r(7, ty + 2, 1, 1, '#38bdf8');
  } else {
    r(6, ty + 1, 4, 1, accent);
  }

  if (dir === 'down' || dir === 'up') {
    const lArmY = ty + 1 + (step === 2 ? 1 : 0);
    const rArmY = ty + 1 + (step === 1 ? 1 : 0);
    r(3, lArmY, 2, 3, outfitDark);
    r(3, lArmY + 2, 2, 1, skin);
    r(11, rArmY, 2, 3, outfitDark);
    r(11, rArmY + 2, 2, 1, skin);
  } else if (dir === 'left') {
    r(6, ty + 1, 3, 3, outfitHi);
    r(6, ty + 3, 2, 1, skin);
  } else {
    r(7, ty + 1, 3, 3, outfitHi);
    r(8, ty + 3, 2, 1, skin);
  }

  const hy = 2 + bob;
  r(4, hy, 8, 7, outline);
  r(5, hy + 1, 6, 5, skin);
  r(5, hy + 5, 6, 1, skinShadow);

  const style = spec.hairStyle || 'short';
  if (dir === 'up') {
    r(4, hy, 8, 6, hair);
    r(5, hy + 1, 5, 2, hairHi);
    if (style === 'long') r(4, hy + 5, 8, 3, hair);
    if (style === 'bun') { r(6, hy - 1, 4, 2, hair); r(7, hy - 1, 2, 1, accent); }
    if (style === 'spiky') { r(4, hy - 1, 2, 2, hair); r(7, hy - 1, 2, 2, hair); r(10, hy - 1, 2, 2, hair); }
  } else {
    r(4, hy, 8, 2, hair);
    r(5, hy, 5, 1, hairHi);
    if (dir === 'down') {
      r(4, hy + 1, 1, 3, hair);
      r(11, hy + 1, 1, 3, hair);
      r(6, hy + 3, 1, 2, '#111827');
      r(9, hy + 3, 1, 2, '#111827');
      r(5, hy + 4, 1, 1, '#fda4af');
      r(10, hy + 4, 1, 1, '#fda4af');
      if (spec.beard) {
        r(6, hy + 5, 4, 2, hair);
        r(7, hy + 6, 2, 1, hairHi);
      }
      if (spec.glasses) {
        r(5, hy + 3, 3, 2, '#0f172a');
        r(8, hy + 3, 3, 2, '#0f172a');
        r(6, hy + 3, 1, 1, '#38bdf8');
        r(9, hy + 3, 1, 1, '#38bdf8');
      }
    } else if (dir === 'left') {
      r(9, hy + 1, 3, 4, hair);
      r(6, hy + 3, 1, 2, '#111827');
      if (spec.beard) r(5, hy + 5, 2, 2, hair);
      if (spec.glasses) { r(5, hy + 3, 2, 2, '#0f172a'); r(5, hy + 3, 1, 1, '#38bdf8'); }
    } else {
      r(4, hy + 1, 3, 4, hair);
      r(9, hy + 3, 1, 2, '#111827');
      if (spec.beard) r(9, hy + 5, 2, 2, hair);
      if (spec.glasses) { r(9, hy + 3, 2, 2, '#0f172a'); r(10, hy + 3, 1, 1, '#38bdf8'); }
    }

    if (style === 'long') {
      if (dir === 'down') { r(4, hy + 2, 1, 6, hair); r(11, hy + 2, 1, 6, hair); }
      else if (dir === 'left') r(10, hy + 2, 2, 6, hair);
      else r(4, hy + 2, 2, 6, hair);
    } else if (style === 'bun') {
      r(6, hy - 1, 4, 2, hair);
      r(7, hy - 1, 2, 1, accent);
    } else if (style === 'spiky') {
      r(4, hy - 1, 2, 2, hair);
      r(7, hy - 1, 2, 2, hair);
      r(10, hy - 1, 2, 2, hair);
    }
  }

  if (spec.hat === 'chef') {
    r(4, hy - 2, 8, 3, '#ffffff');
    r(5, hy - 3, 6, 2, '#ffffff');
    r(4, hy, 8, 1, '#cbd5e1');
  } else if (spec.hat === 'cap') {
    r(4, hy - 1, 8, 2, spec.hatColor || '#1e3a8a');
    r(4, hy + 1, 8, 1, accent);
  } else if (spec.hat === 'sunhat') {
    r(2, hy, 12, 1, '#fbbf24');
    r(4, hy - 2, 8, 2, '#fde047');
    r(4, hy - 1, 8, 1, '#ef4444');
  } else if (spec.hat === 'headphones') {
    r(4, hy - 1, 8, 1, '#a855f7');
    r(3, hy + 2, 1, 3, '#c084fc');
    r(12, hy + 2, 1, 3, '#c084fc');
  }
}

export function getPlayerSprite(avatar = DEFAULT_AVATAR, dir = 'down', frame = 0) {
  const a = { ...DEFAULT_AVATAR, ...(avatar || {}) };
  const key = `${a.skin}|${a.hairStyle}|${a.hairColor}|${a.outfitColor}|${a.accentColor}|${dir}|${frame % 3}`;
  if (!playerSpriteCache.has(key)) {
    if (playerSpriteCache.size >= 144) {
      playerSpriteCache.clear();
    }
    const { canvas, ctx } = makeCanvas(TILE_SIZE, TILE_SIZE);
    drawCharacter16(ctx, a, dir, frame);
    playerSpriteCache.set(key, canvas);
  }
  return playerSpriteCache.get(key);
}

// --- 14 Distinct Guangzhou NPC Definitions ---

export const NPC_STYLES = {
  uncle_wing: {
    label: 'Uncle Wing (榮叔)',
    skin: '#e8b994',
    hairStyle: 'short',
    hairColor: '#cbd5e1',
    outfitColor: '#f8fafc',
    accentColor: '#b45309',
    pantsColor: '#475569',
    accessory: 'vest',
    bgColor: '#0c4a6e',
  },
  auntie_mei: {
    label: 'Auntie Mei (梅姨)',
    skin: '#f3c6a5',
    hairStyle: 'bun',
    hairColor: '#292524',
    outfitColor: '#15803d',
    accentColor: '#e11d48',
    pantsColor: '#1f2937',
    accessory: 'apron',
    bgColor: '#14532d',
  },
  chef_keung: {
    label: 'Chef Keung (強哥)',
    skin: '#e8b994',
    hairStyle: 'short',
    hairColor: '#1f2937',
    outfitColor: '#f8fafc',
    accentColor: '#dc2626',
    pantsColor: '#1e293b',
    hat: 'chef',
    accessory: 'tie',
    bgColor: '#7f1d1d',
  },
  hawker_fan: {
    label: 'Hawker Fan (芬姐)',
    skin: '#e2ae84',
    hairStyle: 'bun',
    hairColor: '#3f3f46',
    outfitColor: '#0d9488',
    accentColor: '#fbbf24',
    pantsColor: '#334155',
    accessory: 'towel',
    bgColor: '#4c1d95',
  },
  metro_clerk: {
    label: 'Guangzhou Metro Clerk (地鐵站務員)',
    skin: '#f3c6a5',
    hairStyle: 'short',
    hairColor: '#1e293b',
    outfitColor: '#38bdf8',
    accentColor: '#dc2626',
    pantsColor: '#1e3a8a',
    hat: 'cap',
    hatColor: '#1e3a8a',
    accessory: 'tie',
    bgColor: '#1e3a8a',
  },
  master_wong: {
    label: 'Master Wong (黃師父)',
    skin: '#e8b994',
    hairStyle: 'short',
    hairColor: '#e2e8f0',
    outfitColor: '#1e293b',
    accentColor: '#f59e0b',
    pantsColor: '#0f172a',
    accessory: 'tangzhuang',
    beard: true,
    bgColor: '#064e3b',
  },
  student_lok: {
    label: 'Student Lok (樂仔)',
    skin: '#f6d0b1',
    hairStyle: 'spiky',
    hairColor: '#1f2937',
    outfitColor: '#f8fafc',
    accentColor: '#1d4ed8',
    pantsColor: '#334155',
    accessory: 'tie',
    bgColor: '#0369a1',
  },
  barista_sisi: {
    label: 'Tea Maker Sisi (思思)',
    skin: '#f8d7be',
    hairStyle: 'long',
    hairColor: '#451a03',
    outfitColor: '#d97706',
    accentColor: '#fef3c7',
    pantsColor: '#292524',
    accessory: 'apron',
    bgColor: '#78350f',
  },
  tourist_sam: {
    label: 'Traveler Sam (遊客森姆)',
    skin: '#f5cba7',
    hairStyle: 'short',
    hairColor: '#b45309',
    outfitColor: '#0ea5e9',
    accentColor: '#f43f5e',
    pantsColor: '#78716c',
    hat: 'sunhat',
    accessory: 'camera',
    bgColor: '#0284c7',
  },
  tram_driver: {
    label: 'Tram Guide (電車司機)',
    skin: '#e8b994',
    hairStyle: 'short',
    hairColor: '#334155',
    outfitColor: '#14532d',
    accentColor: '#fbbf24',
    pantsColor: '#1e293b',
    hat: 'cap',
    hatColor: '#14532d',
    accessory: 'tie',
    bgColor: '#14532d',
  },
  tea_waiter: {
    label: 'Tea Waiter (茶樓夥計)',
    skin: '#f3c6a5',
    hairStyle: 'short',
    hairColor: '#1f2937',
    outfitColor: '#991b1b',
    accentColor: '#fbbf24',
    pantsColor: '#1e293b',
    accessory: 'vest',
    bgColor: '#7f1d1d',
  },
  musician_fai: {
    label: 'Musician Fai (阿輝)',
    skin: '#f3c6a5',
    hairStyle: 'spiky',
    hairColor: '#312e81',
    outfitColor: '#7c3aed',
    accentColor: '#22d3ee',
    pantsColor: '#0f172a',
    hat: 'headphones',
    glasses: true,
    bgColor: '#3b0764',
  },
  diner_uncle: {
    label: 'Regular Diner (食客)',
    skin: '#e5b48c',
    hairStyle: 'short',
    hairColor: '#52525b',
    outfitColor: '#0284c7',
    accentColor: '#fef08a',
    pantsColor: '#334155',
    bgColor: '#1e293b',
  },
  granny_ling: {
    label: 'Granny Ling (玲婆婆)',
    skin: '#f0c4a0',
    hairStyle: 'bun',
    hairColor: '#e5e7eb',
    outfitColor: '#be185d',
    accentColor: '#fde68a',
    pantsColor: '#3f3f46',
    bgColor: '#831843',
  },
  // --- Chapters 7-12 District Masters ---
  scholar_chan: {
    label: 'Scholar Chan (陳師傅)',
    skin: '#ebc09b',
    hairStyle: 'short',
    hairColor: '#475569',
    outfitColor: '#31496e',
    accentColor: '#d9a441',
    pantsColor: '#1e293b',
    accessory: 'tangzhuang',
    glasses: true,
    bgColor: '#1e293b',
  },
  artisan_lan: {
    label: 'Artisan Lan (蘭師傅)',
    skin: '#f4cbb0',
    hairStyle: 'bun',
    hairColor: '#1f2937',
    outfitColor: '#3a7a63',
    accentColor: '#e07a5f',
    pantsColor: '#292524',
    accessory: 'apron',
    bgColor: '#1f4a3c',
  },
  florist_wah: {
    label: 'Uncle Wah (華叔)',
    skin: '#e5b288',
    hairStyle: 'short',
    hairColor: '#52525b',
    outfitColor: '#0f766e',
    accentColor: '#f59e0b',
    pantsColor: '#334155',
    hat: 'sunhat',
    accessory: 'apron',
    bgColor: '#134e4a',
  },
  herbalist_fong: {
    label: 'Dr. Fong (方醫師)',
    skin: '#f6d2b6',
    hairStyle: 'long',
    hairColor: '#292524',
    outfitColor: '#f5f0e6',
    accentColor: '#3b7a57',
    pantsColor: '#334155',
    accessory: 'tangzhuang',
    bgColor: '#1e3f2f',
  },
  elder_chung: {
    label: 'Elder Chung (松叔)',
    skin: '#e8b994',
    hairStyle: 'short',
    hairColor: '#e2e8f0',
    outfitColor: '#e7e2d5',
    accentColor: '#4d6e94',
    pantsColor: '#334155',
    accessory: 'tangzhuang',
    beard: true,
    bgColor: '#2c4a63',
  },
  host_yuet: {
    label: 'Auntie Yuet (粵姨)',
    skin: '#f5cdb0',
    hairStyle: 'bun',
    hairColor: '#1f2937',
    outfitColor: '#be123c',
    accentColor: '#fbbf24',
    pantsColor: '#4c0519',
    accessory: 'tangzhuang',
    bgColor: '#4c0519',
  },
};

export function getNpcSprite(style = 'uncle_wing', dir = 'down', frame = 0) {
  const spec = NPC_STYLES[style] || NPC_STYLES.uncle_wing;
  const key = `${style}|${dir}|${frame % 3}`;
  if (!npcSpriteCache.has(key)) {
    const { canvas, ctx } = makeCanvas(TILE_SIZE, TILE_SIZE);
    drawCharacter16(ctx, spec, dir, frame);
    npcSpriteCache.set(key, canvas);
  }
  return npcSpriteCache.get(key);
}

// --- 64x64 Expressive Pixel-Art Dialogue Portraits (32x32 logical pixels scaled 2x) ---

export function getNpcPortrait(style = 'uncle_wing') {
  if (portraitCache.has(style)) return portraitCache.get(style);

  const spec = NPC_STYLES[style] || NPC_STYLES.uncle_wing;
  const { canvas, ctx } = makeCanvas(64, 64);
  const S = 2;
  const r = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(x * S, y * S, w * S, h * S);
  };

  const bg = spec.bgColor || '#1e293b';
  const skin = spec.skin || '#f3c6a5';
  const skinShadow = shade(skin, -22);
  const skinHi = shade(skin, 14);
  const hair = spec.hairColor || '#1f2937';
  const hairHi = shade(hair, 32);
  const outfit = spec.outfitColor || '#e11d48';
  const outfitDark = shade(outfit, -30);
  const accent = spec.accentColor || '#fbbf24';

  r(0, 0, 32, 32, bg);
  r(2, 2, 28, 28, shade(bg, 18));
  r(4, 4, 24, 6, shade(bg, 28));
  r(6, 6, 20, 4, shade(bg, 36));

  r(5, 22, 22, 10, '#111827');
  r(6, 23, 20, 9, outfit);
  r(6, 23, 5, 9, outfitDark);
  r(21, 23, 5, 9, outfitDark);

  if (spec.accessory === 'apron') {
    r(10, 24, 12, 8, '#fffbeb');
    r(10, 24, 2, 8, accent);
    r(20, 24, 2, 8, accent);
  } else if (spec.accessory === 'vest') {
    r(12, 23, 8, 9, '#f8fafc');
    r(8, 23, 4, 9, accent);
    r(20, 23, 4, 9, accent);
  } else if (spec.accessory === 'tangzhuang') {
    r(14, 23, 4, 9, accent);
    r(12, 25, 8, 1, accent);
    r(12, 28, 8, 1, accent);
  } else if (spec.accessory === 'tie') {
    r(12, 23, 8, 3, '#f8fafc');
    r(15, 24, 2, 7, accent);
  } else if (spec.accessory === 'towel') {
    r(10, 22, 12, 4, '#f8fafc');
    r(10, 26, 3, 5, '#e2e8f0');
    r(19, 26, 3, 5, '#e2e8f0');
  } else if (spec.accessory === 'camera') {
    r(13, 25, 6, 5, '#1e293b');
    r(15, 26, 2, 3, '#38bdf8');
  } else {
    r(12, 23, 8, 2, accent);
  }

  r(13, 20, 6, 4, skinShadow);

  if (spec.hairStyle === 'long') {
    r(7, 10, 18, 15, hair);
  }

  r(9, 7, 14, 15, '#111827');
  r(10, 8, 12, 13, skin);
  r(11, 9, 10, 3, skinHi);
  r(10, 19, 12, 2, skinShadow);
  r(8, 13, 2, 4, skinShadow);
  r(22, 13, 2, 4, skinShadow);

  r(9, 6, 14, 5, hair);
  r(10, 7, 10, 2, hairHi);
  r(9, 9, 2, 5, hair);
  r(21, 9, 2, 5, hair);

  if (spec.hairStyle === 'bun') {
    r(12, 3, 8, 4, hair);
    r(13, 4, 6, 1, accent);
  } else if (spec.hairStyle === 'spiky') {
    r(9, 4, 3, 3, hair);
    r(14, 3, 4, 4, hair);
    r(20, 4, 3, 3, hair);
  }

  if (spec.glasses) {
    r(10, 13, 5, 3, '#0f172a');
    r(17, 13, 5, 3, '#0f172a');
    r(15, 14, 2, 1, '#0f172a');
    r(11, 14, 2, 1, '#38bdf8');
    r(18, 14, 2, 1, '#38bdf8');
  } else {
    r(11, 13, 3, 3, '#111827');
    r(18, 13, 3, 3, '#111827');
    r(11, 13, 1, 1, '#ffffff');
    r(18, 13, 1, 1, '#ffffff');
    r(11, 11, 3, 1, hair);
    r(18, 11, 3, 1, hair);
  }

  r(10, 16, 2, 1, '#fda4af');
  r(20, 16, 2, 1, '#fda4af');
  r(14, 18, 4, 1, '#9f1239');
  r(13, 17, 1, 1, '#be123c');
  r(18, 17, 1, 1, '#be123c');

  if (spec.beard) {
    r(11, 19, 10, 3, hair);
    r(13, 22, 6, 2, hair);
    r(14, 20, 4, 1, hairHi);
  }

  if (spec.hat === 'chef') {
    r(8, 2, 16, 6, '#ffffff');
    r(10, 1, 12, 2, '#ffffff');
    r(8, 7, 16, 2, '#e2e8f0');
  } else if (spec.hat === 'cap') {
    r(8, 4, 16, 4, spec.hatColor || '#1e3a8a');
    r(8, 7, 17, 2, accent);
    r(14, 5, 4, 2, '#fbbf24');
  } else if (spec.hat === 'sunhat') {
    r(5, 6, 22, 2, '#fbbf24');
    r(9, 2, 14, 4, '#fde047');
    r(9, 5, 14, 1, '#ef4444');
  } else if (spec.hat === 'headphones') {
    r(8, 5, 16, 2, '#a855f7');
    r(7, 11, 2, 6, '#c084fc');
    r(23, 11, 2, 6, '#c084fc');
  }

  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, 62, 62);

  portraitCache.set(style, canvas);
  return canvas;
}

export function createSpriteAtlas() {
  for (const type of Object.values(TILE_TYPES)) {
    getTileCanvas(type, 0);
  }
  return {
    TILE_TYPES,
    NPC_STYLES,
    getTileCanvas,
    getPlayerSprite,
    getNpcSprite,
    getNpcPortrait,
  };
}
