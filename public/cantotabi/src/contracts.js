// Shared constants and contracts for CantoTabi (粵旅) — Guangzhou Edition

export const TILE_SIZE = 32;

export const TONE_META = {
  1: {
    num: 1,
    name: 'High Level',
    cantoName: '陰平',
    contour: '55',
    pitch: [5, 5, 5],
    color: '#ef4444',
    example: '詩',
    jyutping: 'si1',
    meaning: 'poem',
  },
  2: {
    num: 2,
    name: 'High Rising',
    cantoName: '陰上',
    contour: '25',
    pitch: [2, 3.5, 5],
    color: '#f59e0b',
    example: '史',
    jyutping: 'si2',
    meaning: 'history',
  },
  3: {
    num: 3,
    name: 'Mid Level',
    cantoName: '陰去',
    contour: '33',
    pitch: [3, 3, 3],
    color: '#10b981',
    example: '試',
    jyutping: 'si3',
    meaning: 'try',
  },
  4: {
    num: 4,
    name: 'Low Falling',
    cantoName: '陽平',
    contour: '21',
    pitch: [2, 1.5, 1],
    color: '#3b82f6',
    example: '時',
    jyutping: 'si4',
    meaning: 'time',
  },
  5: {
    num: 5,
    name: 'Low Rising',
    cantoName: '陽上',
    contour: '23',
    pitch: [2, 2.5, 3],
    color: '#8b5cf6',
    example: '市',
    jyutping: 'si5',
    meaning: 'market',
  },
  6: {
    num: 6,
    name: 'Low Level',
    cantoName: '陽去',
    contour: '22',
    pitch: [2, 2, 2],
    color: '#ec4899',
    example: '事',
    jyutping: 'si6',
    meaning: 'matter',
  },
};

export const MAP_IDS = [
  'shamian_pier',
  'sai_kwan_bistro',
  'shangxiajiu',
  'guangzhou_metro',
  'liwan_teahouse',
  'yuexiu_park',
];

export const STAMP_IDS = [
  'shamian_pearl',
  'sai_kwan_bistro',
  'shangxiajiu_market',
  'gz_metro_explorer',
  'liwan_yumcha',
  'yuexiu_master',
];

export const DEFAULT_AVATAR = {
  name: 'Chloe',
  skin: '#f3c6a5',
  hairStyle: 'long',
  hairColor: '#1f2937',
  outfitColor: '#e11d48',
  accentColor: '#fbbf24',
};

export const DEFAULT_SETTINGS = {
  jyutpingMode: 'always', // 'always' | 'hover' | 'hidden'
  showEnglishHint: false,
  studyVoice: 'mix', // 'mix' | 'female' | 'male'
  muted: false,
  bgmVol: 0.18,
  sfxVol: 0.7,
  voiceRate: 0.92,
};

export const SAVE_STORAGE_KEY = 'cantotabi_save_v2';

export const DIRECTIONS = {
  up: { dx: 0, dy: -1 },
  down: { dx: 0, dy: 1 },
  left: { dx: -1, dy: 0 },
  right: { dx: 1, dy: 0 },
};
