// Shared constants, contracts, and modular chapter registry for CantoTabi (粵旅) — Guangzhou Edition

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

/**
 * Modular Chapter Registry (Chapters 1–12 live; append Ch.13+ here without editing core engine code).
 * See src/data/CHAPTER_SCHEMA.md for the full expansion guide.
 */
export const CHAPTER_REGISTRY = [
  {
    chapter: 1,
    mapId: 'shamian_pier',
    stampId: 'shamian_pearl',
    questId: 'quest_1',
    trialId: 'trial_1',
    masterNpcId: 'uncle_wing',
    lessonIds: ['lesson_1a', 'lesson_1b', 'lesson_1c', 'lesson_1d'],
    grammarIds: ['gr_hai_neg', 'gr_ge_poss'],
  },
  {
    chapter: 2,
    mapId: 'sai_kwan_bistro',
    stampId: 'sai_kwan_bistro',
    questId: 'quest_2',
    trialId: 'trial_2',
    masterNpcId: 'auntie_mei',
    lessonIds: ['lesson_2a', 'lesson_2b', 'lesson_2c', 'lesson_2d'],
    grammarIds: ['gr_classifiers', 'gr_adj_noun_want'],
  },
  {
    chapter: 3,
    mapId: 'shangxiajiu',
    stampId: 'shangxiajiu_market',
    questId: 'quest_3',
    trialId: 'trial_3',
    masterNpcId: 'hawker_fan',
    lessonIds: ['lesson_3a', 'lesson_3b', 'lesson_3c', 'lesson_3d'],
    grammarIds: ['gr_no_hai_adj', 'gr_insitu_q'],
  },
  {
    chapter: 4,
    mapId: 'guangzhou_metro',
    stampId: 'gz_metro_explorer',
    questId: 'quest_4',
    trialId: 'trial_4',
    masterNpcId: 'metro_clerk',
    lessonIds: ['lesson_4a', 'lesson_4b', 'lesson_4c', 'lesson_4d'],
    grammarIds: ['gr_heoi_place', 'gr_hai2_loc'],
  },
  {
    chapter: 5,
    mapId: 'liwan_teahouse',
    stampId: 'liwan_yumcha',
    questId: 'quest_5',
    trialId: 'trial_5',
    masterNpcId: 'chef_keung',
    lessonIds: ['lesson_5a', 'lesson_5b', 'lesson_5c', 'lesson_5d'],
    grammarIds: ['gr_anota', 'gr_sfp_zo'],
  },
  {
    chapter: 6,
    mapId: 'yuexiu_park',
    stampId: 'yuexiu_master',
    questId: 'quest_6',
    trialId: 'trial_6',
    masterNpcId: 'master_wong',
    lessonIds: ['lesson_6a', 'lesson_6b', 'lesson_6c', 'lesson_6d'],
    grammarIds: ['gr_time_first', 'gr_sik_ability'],
  },
  {
    chapter: 7,
    mapId: 'beijing_road',
    stampId: 'beijing_road_seal',
    questId: 'quest_7',
    trialId: 'trial_7',
    masterNpcId: 'scholar_chan',
    lessonIds: ['lesson_7a', 'lesson_7b', 'lesson_7c', 'lesson_7d'],
    grammarIds: ['gr_dak_ability', 'gr_bong_bei'],
  },
  {
    chapter: 8,
    mapId: 'chen_clan',
    stampId: 'chen_clan_seal',
    questId: 'quest_8',
    trialId: 'trial_8',
    masterNpcId: 'artisan_lan',
    lessonIds: ['lesson_8a', 'lesson_8b', 'lesson_8c', 'lesson_8d'],
    grammarIds: ['gr_comparisons', 'gr_dou_also'],
  },
  {
    chapter: 9,
    mapId: 'lychee_bay',
    stampId: 'lychee_bay_seal',
    questId: 'quest_9',
    trialId: 'trial_9',
    masterNpcId: 'florist_wah',
    lessonIds: ['lesson_9a', 'lesson_9b', 'lesson_9c', 'lesson_9d'],
    grammarIds: ['gr_gan_prog', 'gr_jan_wai_so_ji'],
  },
  {
    chapter: 10,
    mapId: 'herbal_alley',
    stampId: 'herbal_alley_seal',
    questId: 'quest_10',
    trialId: 'trial_10',
    masterNpcId: 'herbalist_fong',
    lessonIds: ['lesson_10a', 'lesson_10b', 'lesson_10c', 'lesson_10d'],
    grammarIds: ['gr_di_more', 'gr_m_hou_imperative'],
  },
  {
    chapter: 11,
    mapId: 'baiyun_mountain',
    stampId: 'baiyun_peak_seal',
    questId: 'quest_11',
    trialId: 'trial_11',
    masterNpcId: 'elder_chung',
    lessonIds: ['lesson_11a', 'lesson_11b', 'lesson_11c', 'lesson_11d'],
    grammarIds: ['gr_gwo_experience', 'gr_telling_time'],
  },
  {
    chapter: 12,
    mapId: 'canton_tower',
    stampId: 'canton_tower_seal',
    questId: 'quest_12',
    trialId: 'trial_12',
    masterNpcId: 'host_yuet',
    lessonIds: ['lesson_12a', 'lesson_12b', 'lesson_12c', 'lesson_12d'],
    grammarIds: ['gr_wui_future', 'gr_jeut_jeut'],
  },
];

export const CHAPTER_BY_NUMBER = Object.fromEntries(
  CHAPTER_REGISTRY.map((c) => [c.chapter, c])
);

export const CHAPTER_BY_MAP_ID = Object.fromEntries(
  CHAPTER_REGISTRY.map((c) => [c.mapId, c])
);

export const MAP_IDS = CHAPTER_REGISTRY.map((c) => c.mapId);

export const STAMP_IDS = CHAPTER_REGISTRY.map((c) => c.stampId);

export const STARTER_ITEM_IDS = ['popo_letter'];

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

export const SAVE_STORAGE_KEY = 'cantotabi_save_v4';

export const DIRECTIONS = {
  up: { dx: 0, dy: -1 },
  down: { dx: 0, dy: 1 },
  left: { dx: -1, dy: 0 },
  right: { dx: 1, dy: 0 },
};
