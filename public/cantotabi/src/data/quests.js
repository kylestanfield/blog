// CantoTabi (粵旅) — Chloe’s 626-to-Guangzhou Roots Quests & Ancestral Chop Stamps (尋根印章)

export const CHOP_STAMPS = [
  {
    id: 'shamian_pearl',
    chapter: 1,
    mapId: 'shamian_pier',
    cantoName: '珠江印',
    jyutpingName: 'zyu1 gong1 jan3',
    englishName: 'Pearl River Welcome',
    sealText: '珠江',
    icon: '⛴️',
    color: '#b91c1c',
    description: 'First ancestral seal for Po-Po’s stamp book! Awarded at Shamian Pier where Gong-Gong used to ride the Pearl River ferry.',
    unlockHint: 'Meet Uncle Wing at Shamian Pier and complete Lesson 1.',
  },
  {
    id: 'sai_kwan_bistro',
    chapter: 2,
    mapId: 'sai_kwan_bistro',
    cantoName: '西關印',
    jyutpingName: 'sai1 gwaan1 jan3',
    englishName: 'Sai Kwan Foodie',
    sealText: '西關',
    icon: '🧋',
    color: '#b91c1c',
    description: 'Awarded in your family’s old Sai Kwan neighborhood for ordering milk tea and silky cheung fun all by yourself!',
    unlockHint: 'Order with Auntie Mei and complete Lesson 2 at Sai Kwan Old Canton Bistro.',
  },
  {
    id: 'shangxiajiu_market',
    chapter: 3,
    mapId: 'shangxiajiu',
    cantoName: '羊城街印',
    jyutpingName: 'joeng4 sing4 gaai1 jan3',
    englishName: 'Shangxiajiu Bargainer',
    sealText: '羊城',
    icon: '🏮',
    color: '#b91c1c',
    description: 'Awarded under Shangxiajiu’s qilou arcades for picking up souvenirs for Po-Po & Mom back in the 626 without paying tourist prices!',
    unlockHint: 'Master numbers and bargaining with Hawker Fan in Lesson 3 on Shangxiajiu Street.',
  },
  {
    id: 'gz_metro_explorer',
    chapter: 4,
    mapId: 'guangzhou_metro',
    cantoName: '地鐵印',
    jyutpingName: 'dei6 tit3 jan3',
    englishName: 'Guangzhou Metro Navigator',
    sealText: '地鐵',
    icon: '🚇',
    color: '#b91c1c',
    description: 'Awarded at Gongyuanqian Station for navigating Guangzhou Metro in Cantonese — way faster than the 10 Freeway!',
    unlockHint: 'Complete the Metro Clerk’s directions lesson (Lesson 4) at Gongyuanqian Station.',
  },
  {
    id: 'liwan_yumcha',
    chapter: 5,
    mapId: 'liwan_teahouse',
    cantoName: '荔灣點心印',
    jyutpingName: 'lai6 waan1 dim2 sam1 jan3',
    englishName: 'Liwan Yum Cha Host',
    sealText: '荔灣',
    icon: '🥟',
    color: '#b91c1c',
    description: 'Awarded at Liwan Grand Tea House where SGV Sunday dim sum traces its roots — proof you can host yum cha and speak like family!',
    unlockHint: 'Complete Chef Keung’s Dim Sum & Particles lesson (Lesson 5) at Liwan Grand Tea House.',
  },
  {
    id: 'yuexiu_master',
    chapter: 6,
    mapId: 'yuexiu_park',
    cantoName: '越秀五羊印',
    jyutpingName: 'jyut6 sau3 ng5 joeng4 jan3',
    englishName: 'Five Rams Roots Master',
    sealText: '五羊',
    icon: '⛰️',
    color: '#b91c1c',
    description: 'The crowning seal of 飲水思源 ("remember the source")! Awarded beside Zhenhai Tower to bring home to Po-Po & Gong-Gong in the SGV.',
    unlockHint: 'Complete Grandmaster Wong’s final Mastery Lesson (Lesson 6) on Yuexiu Hill.',
  },
];

export const CHOP_STAMPS_BY_ID = Object.fromEntries(CHOP_STAMPS.map((s) => [s.id, s]));

function hasInSetOrArr(collection, id) {
  if (!collection) return false;
  if (collection instanceof Set) return collection.has(id);
  if (Array.isArray(collection)) return collection.includes(id);
  return Boolean(collection[id]);
}

function getFlag(gameState, key) {
  return Boolean(gameState?.questFlags?.[key]);
}

function getMinigameBest(gameState, gameId) {
  return Number(gameState?.minigameBest?.[gameId] || 0);
}

export const QUESTS = [
  // =========================================================================
  // MAIN STORY QUESTS (Chapters 1–6: Chloe’s 626-to-Guangzhou Roots Journey)
  // =========================================================================
  {
    id: 'quest_1',
    chapter: 1,
    type: 'main',
    title: 'Touchdown from the 626',
    cantoTitle: '初到沙面碼頭',
    jyutpingTitle: 'co1 dou3 saa1 min2 maa5 tau4',
    description: 'Fresh off the flight from LAX! Meet Uncle Wing on Shamian Pearl River Pier, turn Po-Po’s kitchen Cantonese into real greetings, and earn your first Roots Chop Stamp.',
    mapId: 'shamian_pier',
    giverNpcId: 'uncle_wing',
    lessonId: 'lesson_1',
    stampId: 'shamian_pearl',
    requiredWordIds: ['nei_hou', 'zou_san', 'm_goi', 'do_ze', 'gwong_zau'],
    steps: [
      {
        id: 'q1_s1',
        text: 'Meet Uncle Wing at Shamian Pier and complete Lesson 1',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_1'),
      },
      {
        id: 'q1_s2',
        text: 'Earn the Pearl River Chop Stamp (珠江印) for Po-Po’s book',
        check: (gs) => hasInSetOrArr(gs?.stamps, 'shamian_pearl'),
      },
    ],
    rewardSummary: 'Unlocks Pearl River Stamp (珠江印) & 11 Cantonese greeting words.',
  },
  {
    id: 'quest_2',
    chapter: 2,
    type: 'main',
    title: 'Valley Blvd vs. Old Sai Kwan',
    cantoTitle: '西關第一碟腸粉',
    jyutpingTitle: 'sai1 gwaan1 dai6 jat1 dip6 coeng2 fan2',
    description: 'Visit your grandparents’ old Sai Kwan neighborhood! Learn from Auntie Mei how to order iced milk tea and authentic stone-milled cheung fun without pointing at menus.',
    mapId: 'sai_kwan_bistro',
    giverNpcId: 'auntie_mei',
    lessonId: 'lesson_2',
    stampId: 'sai_kwan_bistro',
    requiredWordIds: ['naai_caa', 'coeng_fan', 'dung', 'jit', 'jiu'],
    steps: [
      {
        id: 'q2_s1',
        text: 'Enter Sai Kwan Old Canton Bistro from Shamian Pier',
        check: (gs) => hasInSetOrArr(gs?.visitedMaps, 'sai_kwan_bistro') || gs?.currentMap === 'sai_kwan_bistro',
      },
      {
        id: 'q2_s2',
        text: 'Complete Auntie Mei’s Sai Kwan Ordering Lesson (Lesson 2)',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_2'),
      },
      {
        id: 'q2_s3',
        text: 'Earn the Sai Kwan Chop Stamp (西關印)',
        check: (gs) => hasInSetOrArr(gs?.stamps, 'sai_kwan_bistro'),
      },
    ],
    rewardSummary: 'Unlocks Sai Kwan Stamp (西關印), 11 bistro words & Sai Kwan Yum Cha Rush minigame.',
  },
  {
    id: 'quest_3',
    chapter: 3,
    type: 'main',
    title: 'Souvenirs for Po-Po (No Tourist Tax!)',
    cantoTitle: '上下九騎樓買手信',
    jyutpingTitle: 'soeng6 haa6 gau2 ke4 lau4 maai5 sau2 seon3',
    description: 'Stroll north under the qilou arcades of Shangxiajiu Street to shop for snacks & gifts for Po-Po and Mom in San Gabriel — Hawker Fan will teach you to bargain in Cantonese!',
    mapId: 'shangxiajiu',
    giverNpcId: 'hawker_fan',
    lessonId: 'lesson_3',
    stampId: 'shangxiajiu_market',
    requiredWordIds: ['jat', 'sap', 'gei_do_cin', 'man', 'peng', 'ni_go'],
    steps: [
      {
        id: 'q3_s1',
        text: 'Walk north from Shamian Pier to Shangxiajiu Qilou Street',
        check: (gs) => hasInSetOrArr(gs?.visitedMaps, 'shangxiajiu') || gs?.currentMap === 'shangxiajiu',
      },
      {
        id: 'q3_s2',
        text: 'Complete Hawker Fan’s Numbers & Bargaining Lesson (Lesson 3)',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_3'),
      },
      {
        id: 'q3_s3',
        text: 'Earn the Shangxiajiu Chop Stamp (羊城街印)',
        check: (gs) => hasInSetOrArr(gs?.stamps, 'shangxiajiu_market'),
      },
    ],
    rewardSummary: 'Unlocks Shangxiajiu Stamp (羊城街印), 13 shopping words & Tone Dash minigame.',
  },
  {
    id: 'quest_4',
    chapter: 4,
    type: 'main',
    title: 'No 10 Freeway Down Here',
    cantoTitle: '廣州地鐵公園前指路',
    jyutpingTitle: 'gwong2 zau1 dei6 tit3 gung1 jyun4 cin4 zi2 lou6',
    description: 'Trade SGV freeway traffic for Guangzhou Metro! Head east from Shangxiajiu to Gongyuanqian Station and master transit directions with the Metro Clerk.',
    mapId: 'guangzhou_metro',
    giverNpcId: 'metro_clerk',
    lessonId: 'lesson_4',
    stampId: 'gz_metro_explorer',
    requiredWordIds: ['heoi', 'bin_dou', 'zo', 'jau', 'zik_haang', 'dei_tit'],
    steps: [
      {
        id: 'q4_s1',
        text: 'Reach Guangzhou Metro Gongyuanqian from Shangxiajiu',
        check: (gs) => hasInSetOrArr(gs?.visitedMaps, 'guangzhou_metro') || gs?.currentMap === 'guangzhou_metro',
      },
      {
        id: 'q4_s2',
        text: 'Complete the Metro Clerk’s Directions Lesson (Lesson 4)',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_4'),
      },
      {
        id: 'q4_s3',
        text: 'Earn the Guangzhou Metro Chop Stamp (地鐵印)',
        check: (gs) => hasInSetOrArr(gs?.stamps, 'gz_metro_explorer'),
      },
    ],
    rewardSummary: 'Unlocks Guangzhou Metro Stamp (地鐵印) & 10 travel/direction words.',
  },
  {
    id: 'quest_5',
    chapter: 5,
    type: 'main',
    title: 'Where Sunday Dim Sum Began',
    cantoTitle: '荔灣大茶樓歎一盅兩件',
    jyutpingTitle: 'lai6 waan1 daai6 caa4 lau4 taan3 jat1 zung1 loeng5 gin6',
    description: 'Visit historic Liwan Grand Tea House! Chef Keung will teach you dim sum classics and warm Cantonese particles so you sound just like family at Sunday yum cha.',
    mapId: 'liwan_teahouse',
    giverNpcId: 'chef_keung',
    lessonId: 'lesson_5',
    stampId: 'liwan_yumcha',
    requiredWordIds: ['sik', 'zung_ji', 'haa_gaau', 'siu_maai', 'caa_siu_baau', 'aa', 'laa'],
    steps: [
      {
        id: 'q5_s1',
        text: 'Visit Liwan Grand Tea House via Guangzhou Metro',
        check: (gs) => hasInSetOrArr(gs?.visitedMaps, 'liwan_teahouse') || gs?.currentMap === 'liwan_teahouse',
      },
      {
        id: 'q5_s2',
        text: 'Complete Chef Keung’s Dim Sum & Particles Lesson (Lesson 5)',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_5'),
      },
      {
        id: 'q5_s3',
        text: 'Earn the Liwan Yum Cha Chop Stamp (荔灣點心印)',
        check: (gs) => hasInSetOrArr(gs?.stamps, 'liwan_yumcha'),
      },
    ],
    rewardSummary: 'Unlocks Liwan Yum Cha Stamp (荔灣點心印) & 10 dim sum/particle words.',
  },
  {
    id: 'quest_6',
    chapter: 6,
    type: 'main',
    title: 'Remember the Source (飲水思源)',
    cantoTitle: '越秀山鎮海樓：飲水思源',
    jyutpingTitle: 'jyut6 sau3 saan1 zan3 hoi2 lau4: jam2 seoi2 si1 jyun4',
    description: 'Climb Yuexiu Hill to Zhenhai Five-Story Pagoda! Unite everything you learned with Grandmaster Wong and earn the Five Rams Master Seal to bring home to Po-Po in the SGV.',
    mapId: 'yuexiu_park',
    giverNpcId: 'master_wong',
    lessonId: 'lesson_6',
    stampId: 'yuexiu_master',
    requiredWordIds: ['gam_jat', 'ting_jat', 'sik_know', 'gwong_dung_waa', 'hok', 'hoi_sam'],
    steps: [
      {
        id: 'q6_s1',
        text: 'Take the Yuexiu Park exit from Guangzhou Metro to Yuexiu Hill',
        check: (gs) => hasInSetOrArr(gs?.visitedMaps, 'yuexiu_park') || gs?.currentMap === 'yuexiu_park',
      },
      {
        id: 'q6_s2',
        text: 'Complete Grandmaster Wong’s Roots Mastery Lesson (Lesson 6)',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_6'),
      },
      {
        id: 'q6_s3',
        text: 'Earn the Five Rams Master Stamp (越秀五羊印) to show Po-Po!',
        check: (gs) => hasInSetOrArr(gs?.stamps, 'yuexiu_master'),
      },
    ],
    rewardSummary: 'Completes Po-Po’s 6-Seal Guangzhou Roots Book & unlocks 100% World Immersion!',
  },

  // =========================================================================
  // OPTIONAL SIDE QUESTS (3)
  // =========================================================================
  {
    id: 'side_saikwan_rush',
    chapter: 2,
    type: 'side',
    title: 'Sai Kwan Tea-Time Rush Hero',
    cantoTitle: '西關茶居落單王',
    jyutpingTitle: 'sai1 gwaan1 caa4 geoi1 lok6 daan1 wong4',
    description: 'Prove a 626 regular can handle the real Sai Kwan morning rush! Score at least 300 points helping Auntie Mei in Sai Kwan Yum Cha Rush.',
    mapId: 'sai_kwan_bistro',
    giverNpcId: 'auntie_mei',
    lessonId: null,
    stampId: null,
    requiredWordIds: ['naai_caa', 'coeng_fan', 'dung', 'jit'],
    steps: [
      {
        id: 'sq1_s1',
        text: 'Score 300+ points in Sai Kwan Yum Cha Rush',
        check: (gs) => getMinigameBest(gs, 'sai_kwan_rush') >= 300 || getFlag(gs, 'side_saikwan_rush_done'),
      },
    ],
    rewardSummary: 'Bragging rights as Auntie Mei’s favorite Sai Kwan bistro helper!',
  },
  {
    id: 'side_tone_dash',
    chapter: 3,
    type: 'side',
    title: 'Six-Tone Qilou Jam',
    cantoTitle: '六聲騎樓音樂挑戰',
    jyutpingTitle: 'luk6 sing1 ke4 lau4 jam1 ngok6 tiu1 zin3',
    description: 'Sharpen your heritage ear! Jam with Musician Fai under the lanterns of Shangxiajiu Street and score at least 500 points in Tone Dash.',
    mapId: 'shangxiajiu',
    giverNpcId: 'musician_fai',
    lessonId: null,
    stampId: null,
    requiredWordIds: ['jat', 'ji', 'saam', 'sei', 'ng', 'sap'],
    steps: [
      {
        id: 'sq2_s1',
        text: 'Score 500+ points in Tone Dash',
        check: (gs) => getMinigameBest(gs, 'tone_dash') >= 500 || getFlag(gs, 'side_tone_dash_done'),
      },
    ],
    rewardSummary: 'Golden Ear recognition from Shangxiajiu’s street busker!',
  },
  {
    id: 'side_smart_scholar',
    chapter: 1,
    type: 'side',
    title: 'CantoDex Roots Scholar',
    cantoTitle: '粵字冊尋根學者',
    jyutpingTitle: 'jyut6 zi6 caak3 cam4 gan1 hok6 ze2',
    description: 'Practice with Student Lok’s study method at Shamian Pier: review at least 10 words in the Smart Test so your Cantonese sticks long after flying back to the 626!',
    mapId: 'shamian_pier',
    giverNpcId: 'student_lok',
    lessonId: null,
    stampId: null,
    requiredWordIds: ['nei_hou', 'm_goi', 'do_ze'],
    steps: [
      {
        id: 'sq3_s1',
        text: 'Review 10+ words using the Smart Test (SRS)',
        check: (gs) => {
          const reviewed = Object.values(gs?.srs || {}).filter((e) => (e.correctCount || 0) + (e.wrongCount || 0) > 0).length;
          return reviewed >= 10 || getFlag(gs, 'side_smart_scholar_done');
        },
      },
    ],
    rewardSummary: 'Deep SRS mastery to surprise Po-Po & Gong-Gong back in San Gabriel!',
  },
];

export const QUESTS_BY_ID = Object.fromEntries(QUESTS.map((q) => [q.id, q]));

export function isQuestComplete(questOrId, gameState) {
  const quest = typeof questOrId === 'string' ? QUESTS_BY_ID[questOrId] : questOrId;
  if (!quest) return false;
  if (hasInSetOrArr(gameState?.completedQuests, quest.id)) return true;
  if (!quest.steps || quest.steps.length === 0) return false;
  return quest.steps.every((step) => {
    try {
      return Boolean(step.check(gameState));
    } catch {
      return false;
    }
  });
}

export function getQuestProgress(questOrId, gameState) {
  const quest = typeof questOrId === 'string' ? QUESTS_BY_ID[questOrId] : questOrId;
  if (!quest) {
    return { completedSteps: 0, totalSteps: 0, currentStep: null, isComplete: false };
  }
  const doneOverride = hasInSetOrArr(gameState?.completedQuests, quest.id);
  let completedSteps = 0;
  let currentStep = null;
  for (const step of quest.steps) {
    const passed = doneOverride || Boolean(step.check(gameState));
    if (passed) {
      completedSteps += 1;
    } else if (!currentStep) {
      currentStep = step;
    }
  }
  return {
    completedSteps,
    totalSteps: quest.steps.length,
    currentStep,
    isComplete: doneOverride || completedSteps === quest.steps.length,
  };
}

export function getCurrentMainQuest(gameState) {
  const mainQuests = QUESTS.filter((q) => q.type === 'main');
  for (const quest of mainQuests) {
    if (!isQuestComplete(quest, gameState)) {
      return quest;
    }
  }
  return null;
}

export function getActiveQuest(gameState) {
  if (gameState?.activeQuestId && QUESTS_BY_ID[gameState.activeQuestId]) {
    const explicit = QUESTS_BY_ID[gameState.activeQuestId];
    if (!isQuestComplete(explicit, gameState)) {
      return explicit;
    }
  }
  return getCurrentMainQuest(gameState) || QUESTS.find((q) => q.type === 'side' && !isQuestComplete(q, gameState)) || null;
}
