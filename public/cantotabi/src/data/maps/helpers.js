// src/data/maps/helpers.js
// Shared tilemap builders & strict 1-to-1 Progressive Immersion dialogue helpers
// for modular Guangzhou chapter maps (Chapters 1-6 and future expansions).

import { TILE_TYPES as T } from '../../graphics/sprites.js';

export const w = (wordId, fallback) => ({ wordId, fallback });

export function segmentsToEnglish(segments) {
  return segments
    .map((seg) => (typeof seg === 'string' ? seg : seg.fallback || ''))
    .join('');
}

export function line(segments, fullCanto, choices = null) {
  const obj = {
    segments,
    fullCanto,
    englishFull: segmentsToEnglish(segments),
  };
  if (choices && choices.length > 0) obj.choices = choices;
  return obj;
}

export function wrongFeedback(segments, fullCanto) {
  return {
    segments,
    fullCanto,
    englishFull: segmentsToEnglish(segments),
  };
}

export const SOLID_GROUND_TILES = new Set([
  T.WATER,
  T.CANAL_WATER,
  T.PIER_EDGE,
  T.QILOU_WALL,
  T.BISTRO_WALL,
  T.MANZHOU_WALL,
  T.WALL_TEAHOUSE,
  T.ZHENHAI_WALL,
  T.ROOF_ZHENHAI,
  T.METRO_WALL,
  T.METRO_GATE,
  T.GREY_BRICK,
]);

export const SOLID_DECOR_TILES = new Set([
  T.BOLLARD,
  T.RAILING_H,
  T.RAILING_V,
  T.CRUISE_BOW,
  T.CRUISE_CABIN,
  T.TAXI_L,
  T.TAXI_R,
  T.BANYAN_TREE,
  T.KAPOK_TREE,
  T.BAMBOO_TREE,
  T.PLANTER,
  T.SIGNBOARD,
  T.STREET_LAMP,
  T.BOOTH_SEAT_L,
  T.BOOTH_SEAT_R,
  T.BISTRO_TABLE,
  T.MARBLE_COUNTER,
  T.MENU_BOARD,
  T.FRUIT_STALL,
  T.SNACK_STALL,
  T.FLOWER_STALL,
  T.METRO_MAP_BOARD,
  T.DIMSUM_TABLE,
  T.DIMSUM_CART,
  T.PAGODA_PILLAR,
  T.FIVE_RAMS_STATUE,
  T.VIEW_TELESCOPE,
  T.PARK_SIGN,
  T.GONG_STAND,
  T.BENCH,
  T.BOOKSHELF,
  T.CARVED_SCREEN,
  T.HERBAL_GOURD,
  T.HERB_CABINET,
]);

export function createLayer(width, height, fill = null) {
  return Array.from({ length: height }, () => Array(width).fill(fill));
}

export function fillRect(layer, x, y, width, height, value) {
  for (let row = y; row < y + height; row++) {
    if (row < 0 || row >= layer.length) continue;
    for (let col = x; col < x + width; col++) {
      if (col < 0 || col >= layer[0].length) continue;
      layer[row][col] = value;
    }
  }
}

export function setTile(layer, x, y, value) {
  if (y >= 0 && y < layer.length && x >= 0 && x < layer[0].length) {
    layer[y][x] = value;
  }
}

export function buildSolidGrid(width, height, ground, decor, warps = []) {
  const warpSet = new Set(warps.map((wp) => `${wp.x},${wp.y}`));
  return Array.from({ length: height }, (_, y) =>
    Array.from({ length: width }, (_, x) => {
      if (warpSet.has(`${x},${y}`)) return false;
      const g = ground[y][x];
      const d = decor[y][x];
      return SOLID_GROUND_TILES.has(g) || (d !== null && SOLID_DECOR_TILES.has(d));
    })
  );
}
