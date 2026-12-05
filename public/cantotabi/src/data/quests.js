// CantoTabi (粵旅) — Multi-Step Wagotabi-Style Roots Quests & Ancestral Chop Stamps (尋根印章)
// Each main quest follows a 5-step Learn -> Clue/Use -> Deliver/Check -> Learn -> District Master Chop Trial arc!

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
    description: 'First ancestral seal for Po-Po’s stamp book! Awarded at Shamian Pier after passing Uncle Wing’s Chop Trial.',
    unlockHint: 'Complete Lessons 1A–1D and pass Uncle Wing’s Shamian Pier Chop Trial.',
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
    description: 'Awarded in your family’s old Sai Kwan neighborhood for ordering milk tea, congee, and cheung fun all by yourself!',
    unlockHint: 'Complete Lessons 2A–2D and pass Auntie Mei’s Sai Kwan Chop Trial.',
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
    description: 'Awarded under Shangxiajiu’s qilou arcades for bargaining souvenirs for Po-Po & Mom without tourist markups!',
    unlockHint: 'Complete Lessons 3A–3D and pass Hawker Fan’s Shangxiajiu Chop Trial.',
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
    unlockHint: 'Complete Lessons 4A–4D and pass the Metro Clerk’s Gongyuanqian Chop Trial.',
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
    description: 'Awarded at Liwan Grand Tea House where SGV Sunday dim sum traces its roots — proof you can host yum cha like family!',
    unlockHint: 'Complete Lessons 5A–5D and pass Chef Keung’s Liwan Yum Cha Chop Trial.',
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
    description: 'The crowning seal of 飲水思源 ("remember the source")! Awarded beside Zhenhai Tower to bring home to Po-Po in the SGV.',
    unlockHint: 'Complete Lessons 6A–6D and pass Grandmaster Wong’s Five Rams Chop Trial.',
  },
  {
    id: 'beijing_road_seal',
    chapter: 7,
    mapId: 'beijing_road',
    cantoName: '古道印',
    jyutpingName: 'gu2 dou6 jan3',
    englishName: 'Ancient Road Scholar',
    sealText: '古道',
    icon: '🏛️',
    color: '#b91c1c',
    description: 'Awarded on Beijing Road’s thousand-year stone street for mastering family titles, reading characters, and Cantonese history.',
    unlockHint: 'Complete Lessons 7A–7D and pass Scholar Chan’s Beijing Road Chop Trial.',
  },
  {
    id: 'chen_clan_seal',
    chapter: 8,
    mapId: 'chen_clan',
    cantoName: '祠堂印',
    jyutpingName: 'ci4 tong4 jan3',
    englishName: 'Lingnan Craft Connoisseur',
    sealText: '祠堂',
    icon: '🏺',
    color: '#b91c1c',
    description: 'Awarded at Chen Clan Ancestral Hall for describing Lingnan colors, comparisons, and timeless roof sculptures.',
    unlockHint: 'Complete Lessons 8A–8D and pass Artisan Lan’s Chen Clan Chop Trial.',
  },
  {
    id: 'lychee_bay_seal',
    chapter: 9,
    mapId: 'lychee_bay',
    cantoName: '荔枝灣印',
    jyutpingName: 'lai6 zi1 waan1 jan3',
    englishName: 'Flower City Poet',
    sealText: '荔灣',
    icon: '🌸',
    color: '#b91c1c',
    description: 'Awarded beside the stone bridges and flower boats of Lychee Bay Canal for mastering weather, seasons, and heartfelt feelings.',
    unlockHint: 'Complete Lessons 9A–9D and pass Florist Wah’s Lychee Bay Chop Trial.',
  },
  {
    id: 'herbal_alley_seal',
    chapter: 10,
    mapId: 'herbal_alley',
    cantoName: '涼茶印',
    jyutpingName: 'loeng4 caa4 jan3',
    englishName: 'Canton Wellness Keeper',
    sealText: '涼茶',
    icon: '🌿',
    color: '#b91c1c',
    description: 'Awarded at Sai Kwan Herbal Tea Alley for mastering Lingnan wellness wisdom, herbal flavors, and Old Canton comfort food.',
    unlockHint: 'Complete Lessons 10A–10D and pass Herbalist Fong’s Herbal Tea Chop Trial.',
  },
  {
    id: 'baiyun_peak_seal',
    chapter: 11,
    mapId: 'baiyun_mountain',
    cantoName: '白雲印',
    jyutpingName: 'baak6 wan4 jan3',
    englishName: 'White Cloud Mountaineer',
    sealText: '白雲',
    icon: '🏔️',
    color: '#b91c1c',
    description: 'Awarded atop misty Baiyun Mountain for mastering Cantonese clock time, weekend hobbies, and life-experience grammar.',
    unlockHint: 'Complete Lessons 11A–11D and pass Elder Chung’s Baiyun Mountain Chop Trial.',
  },
  {
    id: 'canton_tower_seal',
    chapter: 12,
    mapId: 'canton_tower',
    cantoName: '小蠻腰印',
    jyutpingName: 'siu2 maan4 jiu1 jan3',
    englishName: 'Guangzhou Roots Luminary',
    sealText: '蠻腰',
    icon: '🗼',
    color: '#b91c1c',
    description: 'The twelfth and ultimate Guangzhou seal! Awarded beneath sparkling Canton Tower to celebrate your fluent roots journey home to the 626!',
    unlockHint: 'Complete Lessons 12A–12D and pass Host Yuet’s Canton Tower Grand Finale Chop Trial.',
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
  // MAIN STORY QUESTS (Chapters 1–6 — 5-Step Wagotabi Arc Each)
  // =========================================================================
  {
    id: 'quest_1',
    chapter: 1,
    type: 'main',
    title: 'Touchdown from the 626',
    cantoTitle: '初到沙面碼頭',
    jyutpingTitle: 'co1 dou3 saa1 min2 maa5 tau4',
    description: 'Deliver Po-Po’s letter to Uncle Wing on Shamian Pier, explore the promenade signs and locals across 4 bite-sized lessons, and pass the Shamian Pier Chop Trial!',
    mapId: 'shamian_pier',
    giverNpcId: 'uncle_wing',
    lessonId: 'lesson_1a',
    lessonIds: ['lesson_1a', 'lesson_1b', 'lesson_1c', 'lesson_1d'],
    trialId: 'trial_1',
    stampId: 'shamian_pearl',
    requiredWordIds: ['nei_hou', 'zou_san', 'm_goi', 'do_ze', 'gwong_zau', 'po_po', 'uk_kei'],
    steps: [
      {
        id: 'q1_s1',
        title: 'Deliver Po-Po’s Letter to Uncle Wing (Lesson 1A)',
        text: 'Deliver Po-Po’s Letter to Uncle Wing at Shamian Pier & complete Lesson 1A',
        hint: 'Walk to Uncle Wing on the pier with Po-Po’s Letter in your Bag.',
        targetMapId: 'shamian_pier',
        targetNpcId: 'uncle_wing',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_1a') && getFlag(gs, 'ch1_letter_delivered'),
      },
      {
        id: 'q1_s2',
        title: 'Read Shamian Welcome Board & learn 唔該/多謝 (1B)',
        text: 'Inspect the Shamian Welcome Board and complete Lesson 1B with Uncle Wing',
        hint: 'Inspect the wooden Welcome Board near the pier entrance, then talk to Uncle Wing.',
        targetMapId: 'shamian_pier',
        targetNpcId: 'uncle_wing',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_1b') && getFlag(gs, 'ch1_clue_board'),
      },
      {
        id: 'q1_s3',
        title: 'Greet Student Lok & learn family words (Lesson 1C)',
        text: 'Practice Cantonese greetings with Student Lok & complete Lesson 1C',
        hint: 'Find Student Lok on the Shamian promenade.',
        targetMapId: 'shamian_pier',
        targetNpcId: 'student_lok',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_1c') && getFlag(gs, 'ch1_lok_greeted'),
      },
      {
        id: 'q1_s4',
        title: 'Show Ferry Pass to Tram Driver & finish 1D',
        text: 'Answer the Tram Driver’s check & complete Lesson 1D with Uncle Wing',
        hint: 'Talk to the Tram Driver by the tracks, then check back with Uncle Wing.',
        targetMapId: 'shamian_pier',
        targetNpcId: 'uncle_wing',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_1d') && getFlag(gs, 'ch1_tram_checked'),
      },
      {
        id: 'q1_s5',
        title: 'Pass Uncle Wing’s Shamian Chop Trial (珠江印)',
        text: 'Pass Uncle Wing’s Shamian Pier Chop Trial to earn the Pearl River Stamp',
        hint: 'Talk to Uncle Wing to begin the Shamian Pier Chop Trial!',
        targetMapId: 'shamian_pier',
        targetNpcId: 'uncle_wing',
        check: (gs) => hasInSetOrArr(gs?.completedTrials, 'trial_1') || hasInSetOrArr(gs?.stamps, 'shamian_pearl'),
      },
    ],
    rewardSummary: 'Earns Pearl River Stamp (珠江印), Ferry Pass & 20 Chapter 1 words.',
  },

  {
    id: 'quest_2',
    chapter: 2,
    type: 'main',
    title: 'Valley Blvd vs. Old Sai Kwan',
    cantoTitle: '西關第一碟腸粉',
    jyutpingTitle: 'sai1 gwaan1 dai6 jat1 dip6 coeng2 fan2',
    description: 'Step into Sai Kwan Old Canton Bistro, read the Cantonese menu, customize drinks with Barista Sisi, deliver Diner Uncle’s order tray, and pass Auntie Mei’s Chop Trial!',
    mapId: 'sai_kwan_bistro',
    giverNpcId: 'auntie_mei',
    lessonId: 'lesson_2a',
    lessonIds: ['lesson_2a', 'lesson_2b', 'lesson_2c', 'lesson_2d'],
    trialId: 'trial_2',
    stampId: 'sai_kwan_bistro',
    requiredWordIds: ['naai_caa', 'coeng_fan', 'zuk', 'dung', 'jit', 'jiu', 'maai_daan'],
    steps: [
      {
        id: 'q2_s1',
        title: 'Visit Sai Kwan Bistro & learn Breakfast (2A)',
        text: 'Enter Sai Kwan Bistro from Shamian Pier & complete Lesson 2A with Auntie Mei',
        hint: 'Walk east from Shamian Pier into Sai Kwan Old Canton Bistro.',
        targetMapId: 'sai_kwan_bistro',
        targetNpcId: 'auntie_mei',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_2a'),
      },
      {
        id: 'q2_s2',
        title: 'Read Bistro Menu Sign & learn Classifiers (2B)',
        text: 'Inspect the Sai Kwan Menu Sign & complete Lesson 2B with Auntie Mei',
        hint: 'Check the hanging Sai Kwan Menu board, then speak with Auntie Mei.',
        targetMapId: 'sai_kwan_bistro',
        targetNpcId: 'auntie_mei',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_2b') && getFlag(gs, 'ch2_clue_menu'),
      },
      {
        id: 'q2_s3',
        title: 'Practice Flavors with Barista Sisi (2C)',
        text: 'Pass Barista Sisi’s drink check & complete Lesson 2C',
        hint: 'Talk to Barista Sisi at the Sai Kwan drink bar.',
        targetMapId: 'sai_kwan_bistro',
        targetNpcId: 'barista_sisi',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_2c') && getFlag(gs, 'ch2_sisi_checked'),
      },
      {
        id: 'q2_s4',
        title: 'Deliver Order Tray to Diner Uncle & learn 2D',
        text: 'Deliver the Sai Kwan Order Tray to Diner Uncle & complete Lesson 2D',
        hint: 'Bring the Order Tray to Diner Uncle at the booth, then talk to Auntie Mei.',
        targetMapId: 'sai_kwan_bistro',
        targetNpcId: 'diner_uncle',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_2d') && getFlag(gs, 'ch2_tray_delivered'),
      },
      {
        id: 'q2_s5',
        title: 'Pass Auntie Mei’s Sai Kwan Chop Trial (西關印)',
        text: 'Pass Auntie Mei’s Sai Kwan Chop Trial to earn the Sai Kwan Stamp & Sweet Soy Bottle',
        hint: 'Talk to Auntie Mei to start the Sai Kwan Chop Trial!',
        targetMapId: 'sai_kwan_bistro',
        targetNpcId: 'auntie_mei',
        check: (gs) => hasInSetOrArr(gs?.completedTrials, 'trial_2') || hasInSetOrArr(gs?.stamps, 'sai_kwan_bistro'),
      },
    ],
    rewardSummary: 'Earns Sai Kwan Stamp (西關印), Sweet Soy Bottle, 20 words & Sai Kwan Rush.',
  },

  {
    id: 'quest_3',
    chapter: 3,
    type: 'main',
    title: 'Souvenirs for Po-Po (No Tourist Tax!)',
    cantoTitle: '上下九騎樓買手信',
    jyutpingTitle: 'soeng6 haa6 gau2 ke4 lau4 maai5 sau2 seon3',
    description: 'Master numbers 1–100 under Shangxiajiu’s qilou arcades, inspect market price tags, help Granny Ling compare prices, bargain Po-Po’s Souvenir Box, and pass Hawker Fan’s Chop Trial!',
    mapId: 'shangxiajiu',
    giverNpcId: 'hawker_fan',
    lessonId: 'lesson_3a',
    lessonIds: ['lesson_3a', 'lesson_3b', 'lesson_3c', 'lesson_3d'],
    trialId: 'trial_3',
    stampId: 'shangxiajiu_market',
    requiredWordIds: ['jat', 'ng', 'sap', 'baak', 'gei_do_cin', 'man', 'sau_seon', 'peng'],
    steps: [
      {
        id: 'q3_s1',
        title: 'Visit Shangxiajiu & learn Numbers 1–5 (3A)',
        text: 'Walk north from Shamian Pier to Shangxiajiu & complete Lesson 3A with Hawker Fan',
        hint: 'Take the north road from Shamian Pier to Shangxiajiu Qilou Street.',
        targetMapId: 'shangxiajiu',
        targetNpcId: 'hawker_fan',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_3a'),
      },
      {
        id: 'q3_s2',
        title: 'Read Fruit Stall Prices & learn 6–10 (3B)',
        text: 'Inspect the Shangxiajiu Fruit Stall Price Board & complete Lesson 3B',
        hint: 'Inspect the Fruit Stall Price Board, then talk to Hawker Fan.',
        targetMapId: 'shangxiajiu',
        targetNpcId: 'hawker_fan',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_3b') && getFlag(gs, 'ch3_clue_prices'),
      },
      {
        id: 'q3_s3',
        title: 'Compare Prices with Granny Ling (3C)',
        text: 'Help Granny Ling read prices & complete Lesson 3C',
        hint: 'Chat with Granny Ling browsing near the fruit stalls.',
        targetMapId: 'shangxiajiu',
        targetNpcId: 'granny_ling_market',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_3c') && getFlag(gs, 'ch3_granny_helped'),
      },
      {
        id: 'q3_s4',
        title: 'Bargain Po-Po’s Souvenir Box & learn 3D',
        text: 'Pass Hawker Fan’s bargaining check for Po-Po’s Souvenir Box & complete Lesson 3D',
        hint: 'Talk to Hawker Fan to bargain fairly and learn Lesson 3D!',
        targetMapId: 'shangxiajiu',
        targetNpcId: 'hawker_fan',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_3d') && getFlag(gs, 'ch3_souvenir_bought'),
      },
      {
        id: 'q3_s5',
        title: 'Pass Hawker Fan’s Shangxiajiu Chop Trial (羊城街印)',
        text: 'Pass Hawker Fan’s Chop Trial to earn the Shangxiajiu Street Stamp',
        hint: 'Talk to Hawker Fan to begin the Shangxiajiu Chop Trial!',
        targetMapId: 'shangxiajiu',
        targetNpcId: 'hawker_fan',
        check: (gs) => hasInSetOrArr(gs?.completedTrials, 'trial_3') || hasInSetOrArr(gs?.stamps, 'shangxiajiu_market'),
      },
    ],
    rewardSummary: 'Earns Shangxiajiu Stamp (羊城街印), Souvenir Box, 20 words & Tone Dash.',
  },

  {
    id: 'quest_4',
    chapter: 4,
    type: 'main',
    title: 'No 10 Freeway Down Here',
    cantoTitle: '廣州地鐵公園前指路',
    jyutpingTitle: 'gwong2 zau1 dei6 tit3 gung1 jyun4 cin4 zi2 lou6',
    description: 'Pick up your Yang Cheng Tong card at Gongyuanqian Metro Station, study the Exit Directory, guide Lost Tourist Sam with an Exit Note, and pass the Metro Clerk’s Chop Trial!',
    mapId: 'guangzhou_metro',
    giverNpcId: 'metro_clerk',
    lessonId: 'lesson_4a',
    lessonIds: ['lesson_4a', 'lesson_4b', 'lesson_4c', 'lesson_4d'],
    trialId: 'trial_4',
    stampId: 'gz_metro_explorer',
    requiredWordIds: ['heoi', 'bin_dou', 'zo', 'jau', 'zik_haang', 'dei_tit', 'ceot_hau', 'gei_noi'],
    steps: [
      {
        id: 'q4_s1',
        title: 'Get Yang Cheng Tong & learn Metro Basics (4A)',
        text: 'Enter Gongyuanqian Metro Station & complete Lesson 4A with the Metro Clerk',
        hint: 'Head east from Shangxiajiu Street into Guangzhou Metro Gongyuanqian.',
        targetMapId: 'guangzhou_metro',
        targetNpcId: 'metro_clerk',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_4a'),
      },
      {
        id: 'q4_s2',
        title: 'Read Station Exit Directory & learn 4B',
        text: 'Inspect the Station Exit Directory & complete Lesson 4B with the Metro Clerk',
        hint: 'Read the Station Exit Directory plaque, then speak with the Metro Clerk.',
        targetMapId: 'guangzhou_metro',
        targetNpcId: 'metro_clerk',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_4b') && getFlag(gs, 'ch4_clue_exits'),
      },
      {
        id: 'q4_s3',
        title: 'Guide Lost Tourist Sam & learn Positions (4C)',
        text: 'Deliver the Exit Note to Lost Tourist Sam & complete Lesson 4C',
        hint: 'Help Lost Tourist Sam near the platform and learn Lesson 4C.',
        targetMapId: 'guangzhou_metro',
        targetNpcId: 'tourist_sam_metro',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_4c') && getFlag(gs, 'ch4_tourist_guided'),
      },
      {
        id: 'q4_s4',
        title: 'Check Route Time with Yuexiu Guide & learn 4D',
        text: 'Pass the Yuexiu Guide’s transit check & complete Lesson 4D',
        hint: 'Speak with the Yuexiu Guide by the north exit, then complete Lesson 4D.',
        targetMapId: 'guangzhou_metro',
        targetNpcId: 'yuexiu_guide',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_4d') && getFlag(gs, 'ch4_guide_checked'),
      },
      {
        id: 'q4_s5',
        title: 'Pass Metro Clerk’s Gongyuanqian Chop Trial (地鐵印)',
        text: 'Pass the Metro Clerk’s Chop Trial to earn the Guangzhou Metro Stamp',
        hint: 'Talk to the Metro Clerk to start the Gongyuanqian Chop Trial!',
        targetMapId: 'guangzhou_metro',
        targetNpcId: 'metro_clerk',
        check: (gs) => hasInSetOrArr(gs?.completedTrials, 'trial_4') || hasInSetOrArr(gs?.stamps, 'gz_metro_explorer'),
      },
    ],
    rewardSummary: 'Earns Guangzhou Metro Stamp (地鐵印), Yang Cheng Tong & 20 transit words.',
  },

  {
    id: 'quest_5',
    chapter: 5,
    type: 'main',
    title: 'Where Sunday Dim Sum Began',
    cantoTitle: '荔灣大茶樓歎一盅兩件',
    jyutpingTitle: 'lai6 waan1 daai6 caa4 lau4 taan3 jat1 zung1 loeng5 gin6',
    description: 'Experience historic Liwan Grand Tea House! Collect your Dim Sum Card, learn etiquette, order from the Tea Waiter, share tea with Granny Ling, and pass Chef Keung’s Chop Trial!',
    mapId: 'liwan_teahouse',
    giverNpcId: 'chef_keung',
    lessonId: 'lesson_5a',
    lessonIds: ['lesson_5a', 'lesson_5b', 'lesson_5c', 'lesson_5d'],
    trialId: 'trial_5',
    stampId: 'liwan_yumcha',
    requiredWordIds: ['dim_sam', 'haa_gaau', 'siu_maai', 'caa_siu_baau', 'daan_taat', 'zo_done', 'aa', 'laa'],
    steps: [
      {
        id: 'q5_s1',
        title: 'Get Dim Sum Card & learn the Big Four (5A)',
        text: 'Visit Liwan Grand Tea House & complete Lesson 5A with Chef Keung',
        hint: 'Take the east exit from Guangzhou Metro into Liwan Grand Tea House.',
        targetMapId: 'liwan_teahouse',
        targetNpcId: 'chef_keung',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_5a'),
      },
      {
        id: 'q5_s2',
        title: 'Read Yum Cha Etiquette & learn A-not-A (5B)',
        text: 'Inspect the Yum Cha Etiquette sign & complete Lesson 5B with Chef Keung',
        hint: 'Read the Canton Yum Cha Etiquette sign, then talk to Chef Keung.',
        targetMapId: 'liwan_teahouse',
        targetNpcId: 'chef_keung',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_5b') && getFlag(gs, 'ch5_clue_etiquette'),
      },
      {
        id: 'q5_s3',
        title: 'Order with Tea Waiter & learn Table Talk (5C)',
        text: 'Show your Dim Sum Card to the Tea Waiter & complete Lesson 5C',
        hint: 'Talk to the Tea Waiter pushing the dim sum cart.',
        targetMapId: 'liwan_teahouse',
        targetNpcId: 'tea_waiter',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_5c') && getFlag(gs, 'ch5_waiter_ordered'),
      },
      {
        id: 'q5_s4',
        title: 'Share Tea with Granny Ling & learn 咗/Particles (5D)',
        text: 'Chat with Granny Ling & complete Lesson 5D with Chef Keung',
        hint: 'Chat with Granny Ling at the round tea table, then return to Chef Keung.',
        targetMapId: 'liwan_teahouse',
        targetNpcId: 'granny_ling_dimsum',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_5d') && getFlag(gs, 'ch5_granny_tea'),
      },
      {
        id: 'q5_s5',
        title: 'Pass Chef Keung’s Liwan Chop Trial (荔灣點心印)',
        text: 'Pass Chef Keung’s Chop Trial to earn the Liwan Stamp & Aged Pu-erh Tea Tin',
        hint: 'Talk to Chef Keung to start the Liwan Yum Cha Chop Trial!',
        targetMapId: 'liwan_teahouse',
        targetNpcId: 'chef_keung',
        check: (gs) => hasInSetOrArr(gs?.completedTrials, 'trial_5') || hasInSetOrArr(gs?.stamps, 'liwan_yumcha'),
      },
    ],
    rewardSummary: 'Earns Liwan Stamp (荔灣點心印), Aged Tea Tin & 20 dim sum/particle words.',
  },

  {
    id: 'quest_6',
    chapter: 6,
    type: 'main',
    title: 'Remember the Source (飲水思源)',
    cantoTitle: '越秀山鎮海樓：飲水思源',
    jyutpingTitle: 'jyut6 sau3 saan1 zan3 hoi2 lau4: jam2 seoi2 si1 jyun4',
    description: 'Ascend Yuexiu Hill with your grandparents’ vintage photo, explore the Five Rams & Zhenhai Tower, reunite with friends, and pass Grandmaster Wong’s Five Rams Chop Trial!',
    mapId: 'yuexiu_park',
    giverNpcId: 'master_wong',
    lessonId: 'lesson_6a',
    lessonIds: ['lesson_6a', 'lesson_6b', 'lesson_6c', 'lesson_6d'],
    trialId: 'trial_6',
    stampId: 'yuexiu_master',
    requiredWordIds: ['cam_jat', 'gam_jat', 'ting_jat', 'sik_know', 'gwong_dung_waa', 'gu_hoeng', 'jam_seoi_si_jyun'],
    steps: [
      {
        id: 'q6_s1',
        title: 'Meet Master Wong & learn Time Words (6A)',
        text: 'Ascend to Yuexiu Hill & complete Lesson 6A with Grandmaster Wong',
        hint: 'Take the north exit from Guangzhou Metro up to Yuexiu Hill.',
        targetMapId: 'yuexiu_park',
        targetNpcId: 'master_wong',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_6a'),
      },
      {
        id: 'q6_s2',
        title: 'Inspect Five Rams Statue & learn Cantonese Ability (6B)',
        text: 'Inspect the Five Rams Sculpture plaque & complete Lesson 6B with Master Wong',
        hint: 'Read the Five Rams Sculpture plaque, then return to Grandmaster Wong.',
        targetMapId: 'yuexiu_park',
        targetNpcId: 'master_wong',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_6b') && getFlag(gs, 'ch6_clue_rams'),
      },
      {
        id: 'q6_s3',
        title: 'Share Overlook with Sam & Lok (Lesson 6C)',
        text: 'Chat with Tourist Sam & Student Lok on Yuexiu Hill & complete Lesson 6C',
        hint: 'Speak with Tourist Sam and Student Lok near the skyline overlook.',
        targetMapId: 'yuexiu_park',
        targetNpcId: 'student_lok_yuexiu',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_6c') && getFlag(gs, 'ch6_sam_chatted'),
      },
      {
        id: 'q6_s4',
        title: 'Deliver Family Keepsake & finish Roots Lesson 6D',
        text: 'Reflect with Student Lok & complete final Lesson 6D with Grandmaster Wong',
        hint: 'Talk to Student Lok, then complete Lesson 6D with Grandmaster Wong.',
        targetMapId: 'yuexiu_park',
        targetNpcId: 'master_wong',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_6d') && getFlag(gs, 'ch6_lok_reunited'),
      },
      {
        id: 'q6_s5',
        title: 'Pass Five Rams Master Chop Trial (越秀五羊印)',
        text: 'Pass Grandmaster Wong’s Final Chop Trial for the Five Rams Stamp & Heritage Scroll!',
        hint: 'Talk to Grandmaster Wong beneath Zhenhai Tower for your Final Chop Trial!',
        targetMapId: 'yuexiu_park',
        targetNpcId: 'master_wong',
        check: (gs) => hasInSetOrArr(gs?.completedTrials, 'trial_6') || hasInSetOrArr(gs?.stamps, 'yuexiu_master'),
      },
    ],
    rewardSummary: 'Completes Po-Po’s first 6 ancestral seals, Heritage Scroll & unlocks Chapters 7–12!',
  },

  {
    id: 'quest_7',
    chapter: 7,
    type: 'main',
    title: 'Steps Across a Thousand Years',
    cantoTitle: '北京路千年古道尋字',
    jyutpingTitle: 'bak1 ging1 lou6 cin1 nin4 gu2 dou6 cam4 zi6',
    description: 'Walk Beijing Road’s glass-covered ancient stone street, meet Scholar Chan, learn family titles & reading characters, and pass the Ancient Road Chop Trial!',
    mapId: 'beijing_road',
    giverNpcId: 'scholar_chan',
    lessonId: 'lesson_7a',
    lessonIds: ['lesson_7a', 'lesson_7b', 'lesson_7c', 'lesson_7d'],
    trialId: 'trial_7',
    stampId: 'beijing_road_seal',
    requiredWordIds: ['aa_baa', 'aa_maa', 'gung_gung', 'syu', 'tai', 'zi', 'lik_si', 'gei_dak'],
    steps: [
      {
        id: 'q7_s1',
        title: 'Visit Beijing Road & learn Family Tree (7A)',
        text: 'Travel to Beijing Road Ancient Street & complete Lesson 7A with Scholar Chan',
        hint: 'Take the south exit from Guangzhou Metro Gongyuanqian to Beijing Road.',
        targetMapId: 'beijing_road',
        targetNpcId: 'scholar_chan',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_7a'),
      },
      {
        id: 'q7_s2',
        title: 'Inspect Millennia Road & learn Reading/得明 (7B)',
        text: 'Inspect the Millennia Road glass display & complete Lesson 7B with Scholar Chan',
        hint: 'Examine the ancient Song-dynasty road plaque, then speak with Scholar Chan.',
        targetMapId: 'beijing_road',
        targetNpcId: 'scholar_chan',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_7b') && getFlag(gs, 'ch7_clue_road'),
      },
      {
        id: 'q7_s3',
        title: 'Practice Asking & Helping at Bookshop (7C)',
        text: 'Pass the Bookshop check & complete Lesson 7C',
        hint: 'Chat with Student Lok browsing at Beijing Road’s historic bookshop.',
        targetMapId: 'beijing_road',
        targetNpcId: 'student_lok_beijing',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_7c') && getFlag(gs, 'ch7_bookshop_checked'),
      },
      {
        id: 'q7_s4',
        title: 'Share Family Stories & learn 幫/俾 (7D)',
        text: 'Deliver the Millennia Road Rubbing & complete Lesson 7D with Scholar Chan',
        hint: 'Return to Scholar Chan with your notes & rubbing to learn Lesson 7D.',
        targetMapId: 'beijing_road',
        targetNpcId: 'scholar_chan',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_7d') && getFlag(gs, 'ch7_letter_read'),
      },
      {
        id: 'q7_s5',
        title: 'Pass Scholar Chan’s Ancient Road Chop Trial (古道印)',
        text: 'Pass Scholar Chan’s Chop Trial to earn the Ancient Road Seal & Pocket Glossary',
        hint: 'Speak with Scholar Chan to begin the Beijing Road Chop Trial!',
        targetMapId: 'beijing_road',
        targetNpcId: 'scholar_chan',
        check: (gs) => hasInSetOrArr(gs?.completedTrials, 'trial_7') || hasInSetOrArr(gs?.stamps, 'beijing_road_seal'),
      },
    ],
    rewardSummary: 'Earns Ancient Road Seal (古道印), Pocket Canton Glossary & 20 Chapter 7 words.',
  },

  {
    id: 'quest_8',
    chapter: 8,
    type: 'main',
    title: 'Colors of Chen Clan Hall',
    cantoTitle: '陳家祠嶺南工藝之旅',
    jyutpingTitle: 'can4 gaa1 ci4 ling5 naam4 gung1 ngai6 zi1 leoi5',
    description: 'Explore Chen Clan Ancestral Hall’s carved grey-brick courtyards and ceramic roofs with Artisan Lan, master colors & comparisons, and earn the Ancestral Hall Seal!',
    mapId: 'chen_clan',
    giverNpcId: 'artisan_lan',
    lessonId: 'lesson_8a',
    lessonIds: ['lesson_8a', 'lesson_8b', 'lesson_8c', 'lesson_8d'],
    trialId: 'trial_8',
    stampId: 'chen_clan_seal',
    requiredWordIds: ['hung', 'laam', 'luk_green', 'daai', 'sai', 'sau_gung', 'uk_deng', 'zeoi'],
    steps: [
      {
        id: 'q8_s1',
        title: 'Visit Chen Clan Hall & learn Colors (8A)',
        text: 'Travel to Chen Clan Ancestral Hall & complete Lesson 8A with Artisan Lan',
        hint: 'Travel from Shangxiajiu or the Guangzhou Roots Map to Chen Clan Ancestral Hall.',
        targetMapId: 'chen_clan',
        targetNpcId: 'artisan_lan',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_8a'),
      },
      {
        id: 'q8_s2',
        title: 'Inspect Roof Sculptures & learn Comparisons (8B)',
        text: 'Inspect the Ceramic Roof Ridge plaque & complete Lesson 8B with Artisan Lan',
        hint: 'Read the Shiwan Ceramic Roof plaque, then speak with Artisan Lan.',
        targetMapId: 'chen_clan',
        targetNpcId: 'artisan_lan',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_8b') && getFlag(gs, 'ch8_clue_roof'),
      },
      {
        id: 'q8_s3',
        title: 'Compare Carvings with Apprentice (8C)',
        text: 'Pass the craft check & complete Lesson 8C',
        hint: 'Chat with the Woodcarving visitor in the courtyard.',
        targetMapId: 'chen_clan',
        targetNpcId: 'craft_visitor',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_8c') && getFlag(gs, 'ch8_craft_checked'),
      },
      {
        id: 'q8_s4',
        title: 'Deliver Ceramic Figurine & learn 都 (8D)',
        text: 'Deliver the Ceramic Roof Figurine & complete Lesson 8D with Artisan Lan',
        hint: 'Bring the Ceramic Figurine back to Artisan Lan for Lesson 8D.',
        targetMapId: 'chen_clan',
        targetNpcId: 'artisan_lan',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_8d') && getFlag(gs, 'ch8_fan_delivered'),
      },
      {
        id: 'q8_s5',
        title: 'Pass Artisan Lan’s Chen Clan Chop Trial (祠堂印)',
        text: 'Pass Artisan Lan’s Chop Trial to earn the Ancestral Hall Seal & Canton Silk Fan',
        hint: 'Talk to Artisan Lan to begin the Chen Clan Chop Trial!',
        targetMapId: 'chen_clan',
        targetNpcId: 'artisan_lan',
        check: (gs) => hasInSetOrArr(gs?.completedTrials, 'trial_8') || hasInSetOrArr(gs?.stamps, 'chen_clan_seal'),
      },
    ],
    rewardSummary: 'Earns Ancestral Hall Seal (祠堂印), Canton Silk Fan & 20 Chapter 8 words.',
  },

  {
    id: 'quest_9',
    chapter: 9,
    type: 'main',
    title: 'Flower Boats of Lychee Bay',
    cantoTitle: '荔枝灣涌花船尋芳',
    jyutpingTitle: 'lai6 zi1 waan1 cung1 faa1 syun4 cam4 fong1',
    description: 'Wander beside stone bridges and floating flower boats on Lychee Bay Canal with Florist Wah, master weather, seasons, ongoing 緊, and 因為…所以…!',
    mapId: 'lychee_bay',
    giverNpcId: 'florist_wah',
    lessonId: 'lesson_9a',
    lessonIds: ['lesson_9a', 'lesson_9b', 'lesson_9c', 'lesson_9d'],
    trialId: 'trial_9',
    stampId: 'lychee_bay_seal',
    requiredWordIds: ['tin_hei', 'lok_jyu', 'faa', 'kiu', 'syun', 'cau_tin', 'gui', 'gwaa_zyu'],
    steps: [
      {
        id: 'q9_s1',
        title: 'Visit Lychee Bay & learn Weather (9A)',
        text: 'Walk to Lychee Bay Canal & complete Lesson 9A with Florist Wah',
        hint: 'Visit Lychee Bay Canal from Liwan Tea House or the Guangzhou Roots Map.',
        targetMapId: 'lychee_bay',
        targetNpcId: 'florist_wah',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_9a'),
      },
      {
        id: 'q9_s2',
        title: 'Inspect Stone Bridge & learn Ongoing 緊 (9B)',
        text: 'Read the Five-Arch Stone Bridge plaque & complete Lesson 9B with Florist Wah',
        hint: 'Inspect the stone bridge plaque by the canal, then talk to Florist Wah.',
        targetMapId: 'lychee_bay',
        targetNpcId: 'florist_wah',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_9b') && getFlag(gs, 'ch9_clue_bridge'),
      },
      {
        id: 'q9_s3',
        title: 'Chat with Canal Singer & learn Seasons (9C)',
        text: 'Pass the canal seasons check & complete Lesson 9C',
        hint: 'Meet the canal singer admiring the flower boats.',
        targetMapId: 'lychee_bay',
        targetNpcId: 'canal_singer',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_9c') && getFlag(gs, 'ch9_boat_checked'),
      },
      {
        id: 'q9_s4',
        title: 'Deliver Osmanthus Bouquet & learn 因為/所以 (9D)',
        text: 'Deliver the Osmanthus Bouquet & complete Lesson 9D with Florist Wah',
        hint: 'Deliver the fragrant bouquet and return to Florist Wah for Lesson 9D.',
        targetMapId: 'lychee_bay',
        targetNpcId: 'florist_wah',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_9d') && getFlag(gs, 'ch9_flowers_delivered'),
      },
      {
        id: 'q9_s5',
        title: 'Pass Florist Wah’s Lychee Bay Chop Trial (荔枝灣印)',
        text: 'Pass Florist Wah’s Chop Trial to earn the Lychee Bay Seal & Flower-Boat Lantern',
        hint: 'Talk to Florist Wah to start the Lychee Bay Chop Trial!',
        targetMapId: 'lychee_bay',
        targetNpcId: 'florist_wah',
        check: (gs) => hasInSetOrArr(gs?.completedTrials, 'trial_9') || hasInSetOrArr(gs?.stamps, 'lychee_bay_seal'),
      },
    ],
    rewardSummary: 'Earns Lychee Bay Seal (荔枝灣印), Flower-Boat Lantern & 20 Chapter 9 words.',
  },

  {
    id: 'quest_10',
    chapter: 10,
    type: 'main',
    title: 'Po-Po’s Herbal Tea Remedy',
    cantoTitle: '西關涼茶舖養生之道',
    jyutpingTitle: 'sai1 gwaan1 loeng4 caa4 pou3 joeng5 sang1 zi1 dou6',
    description: 'Visit Sai Kwan Herbal Tea & Snack Alley! Learn herbal flavors, body aches, wonton noodles, double-skin milk pudding, 多啲, and 唔好 with Herbalist Fong!',
    mapId: 'herbal_alley',
    giverNpcId: 'herbalist_fong',
    lessonId: 'lesson_10a',
    lessonIds: ['lesson_10a', 'lesson_10b', 'lesson_10c', 'lesson_10d'],
    trialId: 'trial_10',
    stampId: 'herbal_alley_seal',
    requiredWordIds: ['loeng_caa', 'jit_hei', 'fu', 'hau_lung', 'tung', 'wan_tan_min', 'soeng_pei_naai', 'gin_hong'],
    steps: [
      {
        id: 'q10_s1',
        title: 'Visit Herbal Alley & learn Five Flavors (10A)',
        text: 'Step into Sai Kwan Herbal Tea Alley & complete Lesson 10A with Herbalist Fong',
        hint: 'Head from Sai Kwan Bistro or Lychee Bay into Old Canton Herbal Tea Alley.',
        targetMapId: 'herbal_alley',
        targetNpcId: 'herbalist_fong',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_10a'),
      },
      {
        id: 'q10_s2',
        title: 'Read Brass Gourd Menu & learn Body/多啲 (10B)',
        text: 'Inspect the Herbal Remedy Board & complete Lesson 10B with Herbalist Fong',
        hint: 'Check the Brass Gourd Herbal Menu, then speak with Herbalist Fong.',
        targetMapId: 'herbal_alley',
        targetNpcId: 'herbalist_fong',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_10b') && getFlag(gs, 'ch10_clue_herbs'),
      },
      {
        id: 'q10_s3',
        title: 'Sample Wonton Noodles & Milk Pudding (10C)',
        text: 'Pass the Snack Boss’s check & complete Lesson 10C',
        hint: 'Visit the Old Canton Noodle & Milk Pudding stall in the alley.',
        targetMapId: 'herbal_alley',
        targetNpcId: 'snack_boss',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_10c') && getFlag(gs, 'ch10_noodle_checked'),
      },
      {
        id: 'q10_s4',
        title: 'Deliver Milk Pudding Box & learn 唔好 (10D)',
        text: 'Bring the Double-Skin Milk Box to Herbalist Fong & complete Lesson 10D',
        hint: 'Return to Herbalist Fong with the dessert box for Lesson 10D.',
        targetMapId: 'herbal_alley',
        targetNpcId: 'herbalist_fong',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_10d') && getFlag(gs, 'ch10_tea_delivered'),
      },
      {
        id: 'q10_s5',
        title: 'Pass Herbalist Fong’s Herbal Tea Trial (涼茶印)',
        text: 'Pass Herbalist Fong’s Chop Trial to earn the Herbal Tea Seal & Five-Flower Tea Pack',
        hint: 'Speak with Herbalist Fong to start the Herbal Tea Chop Trial!',
        targetMapId: 'herbal_alley',
        targetNpcId: 'herbalist_fong',
        check: (gs) => hasInSetOrArr(gs?.completedTrials, 'trial_10') || hasInSetOrArr(gs?.stamps, 'herbal_alley_seal'),
      },
    ],
    rewardSummary: 'Earns Herbal Tea Seal (涼茶印), Five-Flower Tea Pack & 20 Chapter 10 words.',
  },

  {
    id: 'quest_11',
    chapter: 11,
    type: 'main',
    title: 'Above the White Clouds',
    cantoTitle: '白雲山摩星嶺行山',
    jyutpingTitle: 'baak6 wan4 saan1 mo1 sing1 ling5 haang4 saan1',
    description: 'Climb misty Baiyun Mountain with Elder Chung! Master parts of the day, clock time, hiking, hobbies, and past-experience 過 to claim the Baiyun Seal!',
    mapId: 'baiyun_mountain',
    giverNpcId: 'elder_chung',
    lessonId: 'lesson_11a',
    lessonIds: ['lesson_11a', 'lesson_11b', 'lesson_11c', 'lesson_11d'],
    trialId: 'trial_11',
    stampId: 'baiyun_peak_seal',
    requiredWordIds: ['ziu_zou', 'aan_zau', 'dim_zung', 'bun', 'haang_saan', 'jing_soeng', 'wan', 'fung_ging'],
    steps: [
      {
        id: 'q11_s1',
        title: 'Reach Baiyun Trail & learn Clock Time (11A)',
        text: 'Ascend to Baiyun Mountain Trail & complete Lesson 11A with Elder Chung',
        hint: 'Head north from Yuexiu Hill (or via Guangzhou Roots Map) to Baiyun Mountain.',
        targetMapId: 'baiyun_mountain',
        targetNpcId: 'elder_chung',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_11a'),
      },
      {
        id: 'q11_s2',
        title: 'Read Trail Timetable & learn Hiking/過 (11B)',
        text: 'Inspect the Baiyun Trail Timetable & complete Lesson 11B with Elder Chung',
        hint: 'Read the trailhead timetable sign, then talk to Elder Chung.',
        targetMapId: 'baiyun_mountain',
        targetNpcId: 'elder_chung',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_11b') && getFlag(gs, 'ch11_clue_trail'),
      },
      {
        id: 'q11_s3',
        title: 'Sing with Fai on the Trail & learn Hobbies (11C)',
        text: 'Pass Musician Fai’s hobby check & complete Lesson 11C',
        hint: 'Find Musician Fai enjoying the mountain breeze along the bamboo trail.',
        targetMapId: 'baiyun_mountain',
        targetNpcId: 'musician_fai_baiyun',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_11c') && getFlag(gs, 'ch11_clock_checked'),
      },
      {
        id: 'q11_s4',
        title: 'Capture Cloud-Sea Photo & finish 11D',
        text: 'Collect the Cloud-Sea Postcard & complete Lesson 11D with Elder Chung',
        hint: 'Take in the Moxing Ridge view and return to Elder Chung for Lesson 11D.',
        targetMapId: 'baiyun_mountain',
        targetNpcId: 'elder_chung',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_11d') && getFlag(gs, 'ch11_summit_photo'),
      },
      {
        id: 'q11_s5',
        title: 'Pass Elder Chung’s Baiyun Chop Trial (白雲印)',
        text: 'Pass Elder Chung’s Chop Trial to earn the Baiyun Seal & Moxing Ridge Badge',
        hint: 'Talk to Elder Chung atop Baiyun Mountain for the Chop Trial!',
        targetMapId: 'baiyun_mountain',
        targetNpcId: 'elder_chung',
        check: (gs) => hasInSetOrArr(gs?.completedTrials, 'trial_11') || hasInSetOrArr(gs?.stamps, 'baiyun_peak_seal'),
      },
    ],
    rewardSummary: 'Earns Baiyun Seal (白雲印), Moxing Ridge Badge & 20 Chapter 11 words.',
  },

  {
    id: 'quest_12',
    chapter: 12,
    type: 'main',
    title: 'Starlight Over Canton Tower',
    cantoTitle: '廣州塔海心沙終章',
    jyutpingTitle: 'gwong2 zau1 taap3 hoi2 sam1 saa1 zung1 zoeng1',
    description: 'Celebrate your final night in Guangzhou beneath sparkling Canton Tower on Haixinsha Plaza! Master future 會, 越…越…, call Po-Po in fluent Cantonese, and earn the 12th Seal!',
    mapId: 'canton_tower',
    giverNpcId: 'host_yuet',
    lessonId: 'lesson_12a',
    lessonIds: ['lesson_12a', 'lesson_12b', 'lesson_12c', 'lesson_12d'],
    trialId: 'trial_12',
    stampId: 'canton_tower_seal',
    requiredWordIds: ['fei_gei', 'je_ging', 'gam_dung', 'giu_ngou', 'lau_lei', 'mung_soeng', 'wing_jyun', 'zoi_wui'],
    steps: [
      {
        id: 'q12_s1',
        title: 'Arrive at Canton Tower & learn Travel/Skyline (12A)',
        text: 'Cross Pearl River to Canton Tower Plaza & complete Lesson 12A with Host Yuet',
        hint: 'Take the Pearl River Cruise from Shamian Pier (or Map) to Canton Tower!',
        targetMapId: 'canton_tower',
        targetNpcId: 'host_yuet',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_12a'),
      },
      {
        id: 'q12_s2',
        title: 'Inspect Skyline Plaque & learn Pride/會 (12B)',
        text: 'Read the Canton Tower Skyline Plaque & complete Lesson 12B with Host Yuet',
        hint: 'Inspect the illuminated Canton Tower plaque, then speak with Host Yuet.',
        targetMapId: 'canton_tower',
        targetNpcId: 'host_yuet',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_12b') && getFlag(gs, 'ch12_clue_skyline'),
      },
      {
        id: 'q12_s3',
        title: 'Celebrate with Uncle Wing & learn Fluency (12C)',
        text: 'Share your journey with Uncle Wing on the plaza & complete Lesson 12C',
        hint: 'Find Uncle Wing admiring the Pearl River skyline on Haixinsha Plaza!',
        targetMapId: 'canton_tower',
        targetNpcId: 'uncle_wing_tower',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_12c') && getFlag(gs, 'ch12_pass_checked'),
      },
      {
        id: 'q12_s4',
        title: 'Call Po-Po in Cantonese & finish 12D (越…越…)',
        text: 'Check in at the Observation Deck & complete final Lesson 12D with Host Yuet',
        hint: 'Share your Cantonese pride and complete Lesson 12D with Host Yuet!',
        targetMapId: 'canton_tower',
        targetNpcId: 'host_yuet',
        check: (gs) => hasInSetOrArr(gs?.completedLessons, 'lesson_12d') && getFlag(gs, 'ch12_call_popo'),
      },
      {
        id: 'q12_s5',
        title: 'Pass Canton Tower Grand Finale Trial (小蠻腰印)',
        text: 'Pass Host Yuet’s Final Chop Trial to earn all 12 Guangzhou Seals & Roots Medallion!',
        hint: 'Speak with Host Yuet beneath Canton Tower for the Grand Finale Trial!',
        targetMapId: 'canton_tower',
        targetNpcId: 'host_yuet',
        check: (gs) => hasInSetOrArr(gs?.completedTrials, 'trial_12') || hasInSetOrArr(gs?.stamps, 'canton_tower_seal'),
      },
    ],
    rewardSummary: 'Completes all 12 Guangzhou Chop Stamps, Roots Medallion & 240-Word 100% Fluency!',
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
        title: 'Score 300+ in Sai Kwan Yum Cha Rush',
        text: 'Score 300+ points in Sai Kwan Yum Cha Rush',
        hint: 'Open Minigames (G) or talk to Auntie Mei in Sai Kwan Bistro.',
        targetMapId: 'sai_kwan_bistro',
        targetNpcId: 'auntie_mei',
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
        title: 'Score 500+ in Tone Dash',
        text: 'Score 500+ points in Tone Dash',
        hint: 'Open Minigames (G) or talk to Musician Fai on Shangxiajiu Street.',
        targetMapId: 'shangxiajiu',
        targetNpcId: 'musician_fai',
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
        title: 'Review 10+ words in Smart Test (SRS)',
        text: 'Review 10+ words using the Smart Test (SRS)',
        hint: 'Press T or click Smart Test in the top toolbar.',
        targetMapId: 'shamian_pier',
        targetNpcId: 'student_lok',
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

export function getQuestStepsStatus(questOrId, gameState) {
  const quest = typeof questOrId === 'string' ? QUESTS_BY_ID[questOrId] : questOrId;
  if (!quest || !Array.isArray(quest.steps)) return [];
  const doneOverride = hasInSetOrArr(gameState?.completedQuests, quest.id);
  let activeAssigned = false;

  return quest.steps.map((step, index) => {
    let completed = doneOverride;
    if (!completed) {
      try {
        completed = Boolean(step.check(gameState));
      } catch {
        completed = false;
      }
    }
    let isCurrent = false;
    if (!completed && !activeAssigned) {
      isCurrent = true;
      activeAssigned = true;
    }
    return {
      ...step,
      index,
      stepNumber: index + 1,
      totalSteps: quest.steps.length,
      completed,
      isCurrent,
    };
  });
}

export function getCurrentStep(questOrState, maybeGameState) {
  // Supports both getCurrentStep(quest, gs) and getCurrentStep(gs)
  let quest = null;
  let gs = null;
  if (maybeGameState !== undefined) {
    quest = typeof questOrState === 'string' ? QUESTS_BY_ID[questOrState] : questOrState;
    gs = maybeGameState;
  } else if (questOrState && typeof questOrState === 'object' && Array.isArray(questOrState.steps)) {
    quest = questOrState;
    gs = null;
  } else {
    gs = questOrState;
    quest = getActiveQuest(gs);
  }
  if (!quest) return null;
  const statuses = getQuestStepsStatus(quest, gs);
  return statuses.find((s) => s.isCurrent) || null;
}

export function getCurrentQuestStep(gameState) {
  return getCurrentStep(gameState);
}

export function getQuestProgress(questOrId, gameState) {
  const quest = typeof questOrId === 'string' ? QUESTS_BY_ID[questOrId] : questOrId;
  if (!quest) {
    return { completedSteps: 0, totalSteps: 0, currentStep: null, isComplete: false, steps: [] };
  }
  const steps = getQuestStepsStatus(quest, gameState);
  const completedSteps = steps.filter((s) => s.completed).length;
  const currentStep = steps.find((s) => s.isCurrent) || null;
  const doneOverride = hasInSetOrArr(gameState?.completedQuests, quest.id);
  return {
    completedSteps,
    totalSteps: steps.length,
    currentStep,
    isComplete: doneOverride || completedSteps === steps.length,
    steps,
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
