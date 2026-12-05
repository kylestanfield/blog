// src/data/maps.js
// Modular map registry re-exporting all 12 Guangzhou chapter maps under src/data/maps/.

import { createShamianPier } from './maps/shamian_pier.js';
import { createSaiKwanBistro } from './maps/sai_kwan_bistro.js';
import { createShangxiajiu } from './maps/shangxiajiu.js';
import { createGuangzhouMetro } from './maps/guangzhou_metro.js';
import { createLiwanTeahouse } from './maps/liwan_teahouse.js';
import { createYuexiuPark } from './maps/yuexiu_park.js';
import { createBeijingRoad } from './maps/beijing_road.js';
import { createChenClan } from './maps/chen_clan.js';
import { createLycheeBay } from './maps/lychee_bay.js';
import { createHerbalAlley } from './maps/herbal_alley.js';
import { createBaiyunMountain } from './maps/baiyun_mountain.js';
import { createCantonTower } from './maps/canton_tower.js';

export const MAPS = {
  shamian_pier: createShamianPier(),
  sai_kwan_bistro: createSaiKwanBistro(),
  shangxiajiu: createShangxiajiu(),
  guangzhou_metro: createGuangzhouMetro(),
  liwan_teahouse: createLiwanTeahouse(),
  yuexiu_park: createYuexiuPark(),
  beijing_road: createBeijingRoad(),
  chen_clan: createChenClan(),
  lychee_bay: createLycheeBay(),
  herbal_alley: createHerbalAlley(),
  baiyun_mountain: createBaiyunMountain(),
  canton_tower: createCantonTower(),
};

export const MAP_LIST = Object.values(MAPS);
