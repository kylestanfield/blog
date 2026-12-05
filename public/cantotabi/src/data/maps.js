// src/data/maps.js
// 6 interconnected, richly detailed Guangzhou (廣州 · 羊城) pixel-art maps for CantoTabi (粵旅)
// with Progressive Immersion dialogues, verified bidirectional warps, and zero soft-locks.

import { TILE_TYPES as T } from '../graphics/sprites.js';

// --- Compact Progressive Immersion Dialogue Helpers ---

const w = (wordId, fallback) => ({ wordId, fallback });

function line(segments, fullCanto, englishFull, choices = null) {
  const obj = { segments, fullCanto, englishFull };
  if (choices && choices.length > 0) obj.choices = choices;
  return obj;
}

// --- Tilemap Builder Helpers ---

const SOLID_GROUND_TILES = new Set([
  T.WATER,
  T.PIER_EDGE,
  T.QILOU_WALL,
  T.MANZHOU_WALL,
  T.WALL_TEAHOUSE,
  T.ZHENHAI_WALL,
  T.ROOF_ZHENHAI,
  T.METRO_WALL,
  T.METRO_GATE,
]);

const SOLID_DECOR_TILES = new Set([
  T.BOLLARD,
  T.RAILING_H,
  T.RAILING_V,
  T.CRUISE_BOW,
  T.CRUISE_CABIN,
  T.TAXI_L,
  T.TAXI_R,
  T.BANYAN_TREE,
  T.KAPOK_TREE,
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
  T.METRO_MAP_BOARD,
  T.DIMSUM_TABLE,
  T.DIMSUM_CART,
  T.PAGODA_PILLAR,
  T.FIVE_RAMS_STATUE,
  T.VIEW_TELESCOPE,
  T.PARK_SIGN,
  T.GONG_STAND,
  T.BENCH,
]);

function createLayer(width, height, fill = null) {
  return Array.from({ length: height }, () => Array(width).fill(fill));
}

function fillRect(layer, x, y, width, height, value) {
  for (let row = y; row < y + height; row++) {
    if (row < 0 || row >= layer.length) continue;
    for (let col = x; col < x + width; col++) {
      if (col < 0 || col >= layer[0].length) continue;
      layer[row][col] = value;
    }
  }
}

function setTile(layer, x, y, value) {
  if (y >= 0 && y < layer.length && x >= 0 && x < layer[0].length) {
    layer[y][x] = value;
  }
}

function buildSolidGrid(width, height, ground, decor, warps = []) {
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

// ============================================================================
// 1. SHAMIAN PEARL RIVER PIER (沙面碼頭) — Chapter 1
// ============================================================================
function createShamianPier() {
  const width = 24;
  const height = 16;
  const ground = createLayer(width, height, T.COBBLESTONE);
  const decor = createLayer(width, height, null);
  const overhead = createLayer(width, height, null);

  // North Lingnan Qilou building facade (y=0..1) with road north to Shangxiajiu (x=11..12)
  fillRect(ground, 0, 0, 24, 2, T.QILOU_WALL);
  fillRect(ground, 11, 0, 2, 2, T.ASPHALT);
  setTile(ground, 11, 0, T.ASPHALT_LINE_V);

  // Sidewalk row (y=2..3)
  fillRect(ground, 0, 2, 24, 2, T.SIDEWALK);
  fillRect(ground, 11, 2, 2, 2, T.ASPHALT);

  // Sai Kwan Old Canton Bistro entrance on northeast facade (x=18, y=2) with Manchurian stained glass!
  setTile(ground, 17, 1, T.MANZHOU_WALL);
  setTile(ground, 18, 1, T.MANZHOU_WALL);
  setTile(ground, 19, 1, T.MANZHOU_WALL);
  setTile(ground, 18, 2, T.WARP_DOOR);
  setTile(overhead, 17, 1, T.AWNING_GREEN);
  setTile(overhead, 18, 1, T.AWNING_GREEN);
  setTile(overhead, 19, 1, T.AWNING_GREEN);
  setTile(overhead, 20, 1, T.NEON_CHANG);

  // Classic Lingnan awnings & glowing Cantonese signs along north-west arcade
  setTile(overhead, 3, 1, T.AWNING_RED);
  setTile(overhead, 4, 1, T.AWNING_RED);
  setTile(overhead, 5, 1, T.NEON_YUE);
  setTile(overhead, 8, 1, T.AWNING_GREEN);
  setTile(overhead, 14, 1, T.NEON_ZHOU);

  // Riverside Avenue with sightseeing tramway & crosswalk (y=4..5)
  fillRect(ground, 0, 4, 24, 2, T.ASPHALT);
  fillRect(ground, 0, 5, 24, 1, T.TRAM_TRACK);
  setTile(ground, 11, 4, T.CROSSWALK);
  setTile(ground, 12, 4, T.CROSSWALK);
  setTile(ground, 11, 5, T.CROSSWALK);
  setTile(ground, 12, 5, T.CROSSWALK);

  // Shamian Island granite riverside promenade (y=6..10)
  fillRect(ground, 0, 6, 24, 5, T.COBBLESTONE);

  // Pearl River embankment & shimmering river water (y=11..15)
  fillRect(ground, 0, 11, 24, 1, T.PIER_EDGE);
  fillRect(ground, 0, 12, 24, 4, T.WATER);

  // Wooden Pearl River Ferry Pier jutting south (x=9..14, y=11..13)
  fillRect(ground, 9, 11, 6, 3, T.PIER_WOOD);

  // Festive Pearl River Cruise Boat docked beside the pier!
  setTile(decor, 15, 12, T.CRUISE_CABIN);
  setTile(decor, 16, 12, T.CRUISE_CABIN);
  setTile(decor, 17, 12, T.CRUISE_BOW);
  setTile(decor, 15, 13, T.CRUISE_CABIN);
  setTile(decor, 16, 13, T.CRUISE_BOW);

  // Iconic Guangzhou sky-blue & gold-roof taxi parked along Riverside Avenue
  setTile(decor, 4, 4, T.TAXI_L);
  setTile(decor, 5, 4, T.TAXI_R);

  // Heritage riverside balustrades
  for (let x = 0; x < 9; x++) setTile(decor, x, 10, T.RAILING_H);
  for (let x = 15; x < 24; x++) setTile(decor, x, 10, T.RAILING_H);

  // Pier bollards
  setTile(decor, 9, 13, T.BOLLARD);
  setTile(decor, 14, 13, T.BOLLARD);

  // Ancient Shamian Banyan trees, Kapok tree, crimson Kapok planters, lamps & benches
  setTile(decor, 1, 6, T.BANYAN_TREE);
  setTile(decor, 22, 6, T.KAPOK_TREE);
  setTile(decor, 2, 2, T.PLANTER);
  setTile(decor, 9, 2, T.PLANTER);
  setTile(decor, 15, 2, T.PLANTER);
  setTile(decor, 21, 2, T.PLANTER);
  setTile(decor, 4, 7, T.BENCH);
  setTile(decor, 19, 7, T.BENCH);
  setTile(decor, 8, 6, T.STREET_LAMP);
  setTile(decor, 15, 6, T.STREET_LAMP);
  setTile(decor, 2, 9, T.PLANTER);
  setTile(decor, 21, 9, T.PLANTER);

  // Inspectable signboards
  setTile(decor, 9, 9, T.SIGNBOARD);
  setTile(decor, 14, 9, T.SIGNBOARD);
  setTile(decor, 16, 2, T.MENU_BOARD);

  const warps = [
    {
      x: 11, y: 0,
      targetMap: 'shangxiajiu', targetX: 11, targetY: 14, targetDir: 'up',
      label: 'Shangxiajiu Street', cantoLabel: '上下九步行街',
    },
    {
      x: 12, y: 0,
      targetMap: 'shangxiajiu', targetX: 12, targetY: 14, targetDir: 'up',
      label: 'Shangxiajiu Street', cantoLabel: '上下九步行街',
    },
    {
      x: 18, y: 2,
      targetMap: 'sai_kwan_bistro', targetX: 9, targetY: 12, targetDir: 'up',
      label: 'Sai Kwan Bistro', cantoLabel: '西關食肆',
    },
  ];

  const solid = buildSolidGrid(width, height, ground, decor, warps);

  const signs = [
    {
      x: 9, y: 9,
      title: 'Shamian Island Welcome Board',
      cantoTitle: '沙面碼頭歡迎牌',
      lines: [
        line(
          ['Welcome home to ', w('gwong_zau', 'Guangzhou'), '! Fresh off the LAX flight from the 626 — walk onto Shamian Pier to greet Uncle Wing with ', w('nei_hou', 'hello'), '.'],
          '歡迎返到廣州羊城！行去沙面碼頭同榮叔講聲你好！',
          'Welcome home to Guangzhou! Fresh off the LAX flight from the 626 — walk onto Shamian Pier to greet Uncle Wing with hello.'
        ),
        line(
          ['Time to level up past Po-Po’s "kitchen Cantonese" — every word you learn transforms ', w('gwong_zau', 'Guangzhou'), ' from English into living Cantonese!'],
          '喺廣州一步一步學好廣東話！',
          'Time to level up past Po-Po’s "kitchen Cantonese" — every word you learn transforms Guangzhou from English into living Cantonese!'
        ),
      ],
    },
    {
      x: 14, y: 9,
      title: 'Pearl River Cruise Notice',
      cantoTitle: '珠江遊船時間表',
      lines: [
        line(
          [w('zou_san', 'Good morning'), '! Pearl River cruises sail past Shamian Island all the way to Canton Tower every evening.'],
          '早晨！珠江遊船由沙面開往廣州塔。',
          'Good morning! Pearl River cruises sail past Shamian Island all the way to Canton Tower every evening.'
        ),
        line(
          ['Head north up the street to Shangxiajiu Qilou Street, or step east into Sai Kwan Bistro for ', w('coeng_fan', 'cheung fun'), ' and ', w('naai_caa', 'milk tea'), '!'],
          '去西關食肆食腸粉同飲奶茶！',
          'Head north up the street to Shangxiajiu Qilou Street, or step east into Sai Kwan Bistro for cheung fun and milk tea!'
        ),
      ],
    },
    {
      x: 16, y: 2,
      title: 'Sai Kwan Bistro Sign',
      cantoTitle: '西關食肆招牌',
      lines: [
        line(
          ['Sai Kwan Old Canton Bistro — Famous for silky ', w('coeng_fan', 'cheung fun'), ' rice rolls and ', w('dung', 'iced'), ' ', w('naai_caa', 'milk tea'), '!'],
          '西關食肆：招牌布拉腸粉同凍奶茶！',
          'Sai Kwan Old Canton Bistro — Famous for silky cheung fun rice rolls and iced milk tea!'
        ),
      ],
    },
  ];

  const npcs = [
    {
      id: 'uncle_wing',
      name: 'Uncle Wing',
      cantoName: '榮叔',
      jyutpingName: 'wing4 suk1',
      style: 'uncle_wing',
      x: 11, y: 11, dir: 'up',
      dialogues: [
        {
          condition: { lessonNotDone: 'lesson_1' },
          lines: [
            line(
              [w('nei_hou', 'Hello'), '! ', w('zou_san', 'Good morning'), '! Fresh off the plane from Alhambra and the 626? Welcome back to your grandparents’ Pearl River hometown — ', w('gwong_zau', 'Guangzhou'), '!'],
              '你好！早晨！由美國返嚟廣州探親呀？歡迎返到屋企！',
              'Hello! Good morning! Fresh off the plane from Alhambra and the 626? Welcome back to your grandparents’ Pearl River hometown — Guangzhou!'
            ),
            line(
              [w('ngo', 'I'), ' ', w('hai', 'am'), ' Uncle Wing — your Gong-Gong’s old neighbour! Po-Po told me you grew up on Valley Blvd dim sum and "kitchen Cantonese." Ready to turn that into fluent ', w('gwong_zau', 'Guangzhou'), ' Cantonese and make a new ', w('pang_jau', 'friend'), '?'],
              '我係榮叔，你公公嘅老街坊！喺廣州學好廣東話、交個朋友！',
              'I am Uncle Wing — your Gong-Gong’s old neighbour! Po-Po told me you grew up on Valley Blvd dim sum and "kitchen Cantonese." Ready to turn that into fluent Guangzhou Cantonese and make a new friend?'
            ),
            line(
              ['Collect all 6 Guangzhou Roots Chop Stamps (尋根印章) to bring back to Po-Po in the San Gabriel Valley! Shall we start Chapter 1?'],
              '儲齊六個廣州尋根印章帶返去俾婆婆睇！準備好第一課未？',
              'Collect all 6 Guangzhou Roots Chop Stamps to bring back to Po-Po in the San Gabriel Valley! Shall we start Chapter 1?',
              [
                {
                  label: 'Start Chapter 1 Lesson: Pearl River Greetings',
                  action: { type: 'startLesson', lessonId: 'lesson_1' },
                },
                {
                  label: 'Let me stroll Shamian Pier first',
                  reply: line(
                    ['Shake off that LAX jet lag! Enjoy the Pearl River breeze under the ancient banyan trees, and talk to me anytime!'],
                    '慢慢行，感受下沙面珠江微風，隨時搵我！',
                    'Shake off that LAX jet lag! Enjoy the Pearl River breeze under the ancient banyan trees, and talk to me anytime!'
                  ),
                },
              ]
            ),
          ],
        },
        {
          condition: { lessonDone: 'lesson_1', notHasStamp: 'shamian_pearl' },
          lines: [
            line(
              [w('nei_hou', 'Hello'), ', ', w('ngo', 'my'), ' ', w('pang_jau', 'friend'), '! Look — now ', w('nei', 'you'), ' can read my Cantonese! Po-Po is going to be SO proud!'],
              '你好，我嘅朋友！而家你睇得明我講廣東話啦，婆婆實好開心！',
              'Hello, my friend! Look — now you can read my Cantonese! Po-Po is going to be SO proud!'
            ),
            line(
              [w('do_ze', 'Thank you'), ' for studying with such heart! Click any highlighted Cantonese word anytime to hear its 6-tone contour again.'],
              '多謝你咁用心學！撳任何廣東話詞語都可以聽發音！',
              'Thank you for studying with such heart! Click any highlighted Cantonese word anytime to hear its 6-tone contour again.'
            ),
            line(
              ['Here is your first Roots Seal — the Pearl River Chop Stamp (珠江印)! Next, visit Auntie Mei inside Sai Kwan Bistro to the northeast for stone-milled ', w('coeng_fan', 'cheung fun'), ' and ', w('naai_caa', 'milk tea'), '! ', w('zoi_gin', 'Goodbye'), '!'],
              '珠江印送俾你！去西關食肆搵梅姨食腸粉飲奶茶啦，再見！',
              'Here is your first Roots Seal — the Pearl River Chop Stamp! Next, visit Auntie Mei inside Sai Kwan Bistro to the northeast for stone-milled cheung fun and milk tea! Goodbye!'
            ),
          ],
          onComplete: [
            { type: 'earnStamp', stampId: 'shamian_pearl', title: '珠江印 — Pearl River Welcome' },
            { type: 'completeQuest', questId: 'quest_1', title: 'Pearl River Welcome' },
          ],
        },
        {
          lines: [
            line(
              [w('zou_san', 'Good morning'), ', ', w('pang_jau', 'friend'), '! ', w('nei', 'You'), ' ', w('hai', 'are'), ' becoming a true ', w('gwong_zau', 'Guangzhou'), ' explorer!'],
              '早晨，朋友！你係廣州探險家啦！',
              'Good morning, friend! You are becoming a true Guangzhou explorer!',
              [
                {
                  segments: [w('m_goi', 'Please'), ', let’s review Chapter 1 Lesson!'],
                  action: { type: 'startLesson', lessonId: 'lesson_1' },
                },
                {
                  label: 'Practice Chapter 1 words in Smart Test',
                  action: {
                    type: 'openSmartTest',
                    focusWordIds: ['nei_hou', 'zou_san', 'm_goi', 'do_ze', 'zoi_gin', 'ngo', 'nei', 'hai', 'm_hai', 'pang_jau', 'gwong_zau'],
                  },
                },
                {
                  segments: [w('do_ze', 'Thank you'), ', Uncle Wing! ', w('zoi_gin', 'Goodbye'), '!'],
                  reply: line(
                    [w('zoi_gin', 'Goodbye'), '! Have fun exploring ', w('gwong_zau', 'Guangzhou'), '!'],
                    '再見！喺廣州玩得開心啲！',
                    'Goodbye! Have fun exploring Guangzhou!'
                  ),
                },
              ]
            ),
          ],
        },
      ],
    },
    {
      id: 'student_lok',
      name: 'Student Lok',
      cantoName: '樂仔',
      jyutpingName: 'lok6 zai2',
      style: 'student_lok',
      x: 7, y: 8, dir: 'right',
      patrol: { radius: 1 },
      dialogues: [
        {
          lines: [
            line(
              [w('nei_hou', 'Hello'), '! ', w('ngo', 'I'), ' ', w('hai', 'am'), ' Lok, a local university student here in ', w('gwong_zau', 'Guangzhou'), '.'],
              '你好！我係樂仔，喺廣州讀書嘅學生。',
              'Hello! I am Lok, a local university student here in Guangzhou.'
            ),
            line(
              ['My secret for mastering all 6 Cantonese tones? Short spaced-repetition Smart Tests every day! Want to quiz your ', w('gwong_dung_waa', 'Cantonese'), '?'],
              '日日做智能測驗，廣東話六聲好快識！',
              'My secret for mastering all 6 Cantonese tones? Short spaced-repetition Smart Tests every day! Want to quiz your Cantonese?',
              [
                {
                  label: 'Take a Smart Test now! (Side Quest)',
                  action: { type: 'openSmartTest' },
                },
                {
                  label: 'Open my CantoDex dictionary',
                  action: { type: 'openCantoDex' },
                },
                {
                  segments: [w('m_goi', 'Thanks'), ', maybe later! ', w('zoi_gin', 'Goodbye'), '!'],
                  reply: line(
                    ['No problem, ', w('pang_jau', 'friend'), '! Press T anytime to train your tones!'],
                    '冇問題，朋友！隨時按 T 做測驗！再見！',
                    'No problem, friend! Press T anytime to train your tones!'
                  ),
                },
              ]
            ),
          ],
        },
      ],
    },
    {
      id: 'tram_driver_shamian',
      name: 'Driver Wah',
      cantoName: '華哥',
      jyutpingName: 'waa4 go1',
      style: 'tram_driver',
      x: 6, y: 3, dir: 'down',
      dialogues: [
        {
          lines: [
            line(
              [w('zou_san', 'Good morning'), '! See our sky-blue ', w('gwong_zau', 'Guangzhou'), ' taxi and Pearl River tramway tracks?'],
              '早晨！睇下我哋廣州藍色的士同珠江有軌電車！',
              'Good morning! See our sky-blue Guangzhou taxi and Pearl River tramway tracks?'
            ),
            line(
              ['Walk north across the crosswalk to reach Shangxiajiu Qilou Street, or step east into Sai Kwan Bistro for fresh ', w('coeng_fan', 'cheung fun'), '!'],
              '直行去上下九步行街，或者去西關食肆食腸粉！',
              'Walk north across the crosswalk to reach Shangxiajiu Qilou Street, or step east into Sai Kwan Bistro for fresh cheung fun!'
            ),
          ],
        },
      ],
    },
  ];

  return {
    id: 'shamian_pier',
    name: 'Shamian Pearl River Pier',
    cantoName: '沙面碼頭',
    jyutpingName: 'saa1 min2 maa5 tau4',
    district: 'Liwan · Shamian Island',
    bgm: 'harbour',
    width,
    height,
    spawn: { x: 11, y: 8, dir: 'down' },
    ground,
    decor,
    overhead,
    solid,
    warps,
    signs,
    npcs,
  };
}

// ============================================================================
// 2. SAI KWAN OLD CANTON BISTRO (西關食肆) — Chapter 2
// ============================================================================
function createSaiKwanBistro() {
  const width = 20;
  const height = 15;
  const ground = createLayer(width, height, T.CHECKER_FLOOR);
  const decor = createLayer(width, height, null);
  const overhead = createLayer(width, height, null);

  // Perimeter Sai Kwan Manchurian stained-glass (滿洲窗) walls!
  fillRect(ground, 0, 0, 20, 2, T.MANZHOU_WALL);
  fillRect(ground, 0, 0, 1, 15, T.MANZHOU_WALL);
  fillRect(ground, 19, 0, 1, 15, T.MANZHOU_WALL);
  fillRect(ground, 0, 14, 20, 1, T.MANZHOU_WALL);

  // Hanging Cantonese wooden menu boards & glowing Sai Kwan neon signs
  setTile(decor, 5, 1, T.MENU_BOARD);
  setTile(decor, 7, 1, T.MENU_BOARD);
  setTile(decor, 12, 1, T.MENU_BOARD);
  setTile(decor, 14, 1, T.MENU_BOARD);
  setTile(overhead, 9, 0, T.NEON_CHANG);
  setTile(overhead, 10, 0, T.NEON_ZHOU);

  // Service counter (y=3) with walkable service gap at x=10 where Auntie Mei stands
  fillRect(decor, 4, 3, 6, 1, T.MARBLE_COUNTER);
  fillRect(decor, 11, 3, 5, 1, T.MARBLE_COUNTER);

  // Classic Sai Kwan rosewood & emerald booths along left & right walls
  for (const row of [6, 9, 12]) {
    setTile(decor, 2, row, T.BOOTH_SEAT_L);
    setTile(decor, 3, row, T.BISTRO_TABLE);
    setTile(decor, 4, row, T.BOOTH_SEAT_R);
  }
  for (const row of [6, 9, 12]) {
    setTile(decor, 15, row, T.BOOTH_SEAT_L);
    setTile(decor, 16, row, T.BISTRO_TABLE);
    setTile(decor, 17, row, T.BOOTH_SEAT_R);
  }

  setTile(decor, 7, 13, T.PLANTER);
  setTile(decor, 12, 13, T.PLANTER);

  setTile(overhead, 3, 5, T.LANTERN);
  setTile(overhead, 16, 5, T.LANTERN);
  setTile(overhead, 3, 8, T.MARKET_LAMP);
  setTile(overhead, 16, 8, T.MARKET_LAMP);

  // South doorway return mats to Shamian Pier
  setTile(ground, 9, 13, T.WARP_MAT);
  setTile(ground, 10, 13, T.WARP_MAT);

  const warps = [
    {
      x: 9, y: 13,
      targetMap: 'shamian_pier', targetX: 18, targetY: 3, targetDir: 'down',
      label: 'Shamian Pier', cantoLabel: '返回沙面碼頭',
    },
    {
      x: 10, y: 13,
      targetMap: 'shamian_pier', targetX: 18, targetY: 3, targetDir: 'down',
      label: 'Shamian Pier', cantoLabel: '返回沙面碼頭',
    },
  ];

  const solid = buildSolidGrid(width, height, ground, decor, warps);

  const signs = [
    {
      x: 7, y: 3,
      title: 'Sai Kwan Bistro Menu',
      cantoTitle: '西關食肆餐牌',
      lines: [
        line(
          ['Old Canton Specials: ', w('coeng_fan', 'Cheung fun'), ' rice rolls, ', w('dung', 'iced'), ' ', w('naai_caa', 'milk tea'), ', ', w('jit', 'hot'), ' ', w('naai_caa', 'milk tea'), ', and ', w('seoi', 'water'), '!'],
          '西關招牌：布拉腸粉、凍奶茶、熱奶茶、水！',
          'Old Canton Specials: Cheung fun rice rolls, iced milk tea, hot milk tea, and water!'
        ),
        line(
          ['Tip: Say ', w('m_goi', 'excuse me / please'), ', ', w('ngo', 'I'), ' ', w('jiu', 'want'), ' ', w('jat_bui', 'one cup'), ' ', w('dung', 'iced'), ' ', w('naai_caa', 'milk tea'), '!'],
          '唔該，我要一杯凍奶茶！',
          'Tip: Say excuse me / please, I want one cup iced milk tea!'
        ),
      ],
    },
    {
      x: 13, y: 3,
      title: 'Cheung Fun Steamer Station',
      cantoTitle: '布拉腸粉蒸櫃',
      lines: [
        line(
          ['Hand-pulled Sai Kwan ', w('coeng_fan', 'cheung fun'), ' steamed on cotton cloth and drizzled with sweet soy sauce — super ', w('hou_mei', 'delicious'), '!'],
          '西關布拉腸粉配甜豉油，好好味！',
          'Hand-pulled Sai Kwan cheung fun steamed on cotton cloth and drizzled with sweet soy sauce — super delicious!'
        ),
      ],
    },
    {
      x: 3, y: 6,
      title: 'Sai Kwan Booth Table',
      cantoTitle: '滿洲窗卡位',
      lines: [
        line(
          ['Sunbeams glow through colored Manchurian glass onto ', w('jat_go', 'one'), ' plate of silky ', w('coeng_fan', 'cheung fun'), ' and ', w('jat_bui', 'one cup'), ' of ', w('naai_caa', 'milk tea'), '.'],
          '滿洲窗下嘅一碟腸粉同一杯奶茶。',
          'Sunbeams glow through colored Manchurian glass onto one plate of silky cheung fun and one cup of milk tea.'
        ),
      ],
    },
  ];

  const npcs = [
    {
      id: 'auntie_mei',
      name: 'Auntie Mei',
      cantoName: '梅姨',
      jyutpingName: 'mui4 ji1',
      style: 'auntie_mei',
      x: 10, y: 3, dir: 'down',
      dialogues: [
        {
          condition: { lessonNotDone: 'lesson_2' },
          lines: [
            line(
              [w('nei_hou', 'Hello'), ', sweetheart! So you grew up on Valley Blvd and Monterey Park bakeries? Wait till you taste real Sai Kwan stone-milled ', w('coeng_fan', 'cheung fun'), ' in ', w('gwong_zau', 'Guangzhou'), '!'],
              '你好！喺羅省食慣唐人街點心？試下真正廣州西關石磨腸粉啦！',
              'Hello, sweetheart! So you grew up on Valley Blvd and Monterey Park bakeries? Wait till you taste real Sai Kwan stone-milled cheung fun in Guangzhou!'
            ),
            line(
              ['No more pointing at pictures or asking Mom to order for you! Want to learn how to order ', w('coeng_fan', 'cheung fun'), ' and ', w('dung', 'iced'), ' ', w('naai_caa', 'milk tea'), ' yourself?'],
              '唔使再指餐牌啦！想唔想學自己叫腸粉同凍奶茶？',
              'No more pointing at pictures or asking Mom to order for you! Want to learn how to order cheung fun and iced milk tea yourself?',
              [
                {
                  label: 'Start Chapter 2 Lesson: Sai Kwan Ordering',
                  action: { type: 'startLesson', lessonId: 'lesson_2' },
                },
                {
                  label: 'Play Sai Kwan Yum Cha Rush! (Minigame)',
                  action: { type: 'openMinigame', gameId: 'sai_kwan_rush' },
                },
                {
                  label: 'Just admiring the stained glass first',
                  reply: line(
                    ['Look at our colorful Manchurian windows — your grandparents used to eat right here! Call me whenever you’re hungry!'],
                    '慢慢睇滿洲窗，肚餓就叫我！',
                    'Look at our colorful Manchurian windows — your grandparents used to eat right here! Call me whenever you’re hungry!'
                  ),
                },
              ]
            ),
          ],
        },
        {
          condition: { lessonDone: 'lesson_2', notHasStamp: 'sai_kwan_bistro' },
          lines: [
            line(
              ['Aiyah, listen to you! ', w('jat_bui', 'One cup'), ' ', w('dung', 'iced'), ' ', w('naai_caa', 'milk tea'), ' and ', w('jat_go', 'one'), ' ', w('coeng_fan', 'cheung fun'), ' — ', w('hou_mei', 'delicious'), '! Way better than any 626 boba run!'],
              '一杯凍奶茶同一個腸粉，好好味！',
              'Aiyah, listen to you! One cup iced milk tea and one cheung fun — delicious! Way better than any 626 boba run!'
            ),
            line(
              ['You sound like a true Sai Kwan girl! Take your Sai Kwan Roots Chop Stamp (西關印) to show Po-Po!'],
              '呢個西關印送俾你帶返去俾婆婆睇！',
              'You sound like a true Sai Kwan girl! Take your Sai Kwan Roots Chop Stamp to show Po-Po!'
            ),
            line(
              ['Come back anytime to help me serve trays in Sai Kwan Yum Cha Rush, or walk north from Shamian Pier to Shangxiajiu Qilou Street to shop for family gifts!'],
              '得閒返嚟玩西關茶居落單，或者北上去上下九買手信！',
              'Come back anytime to help me serve trays in Sai Kwan Yum Cha Rush, or walk north from Shamian Pier to Shangxiajiu Qilou Street to shop for family gifts!'
            ),
          ],
          onComplete: [
            { type: 'earnStamp', stampId: 'sai_kwan_bistro', title: '西關印 — Sai Kwan Foodie' },
            { type: 'completeQuest', questId: 'quest_2', title: 'Sai Kwan Cheung Fun & Tea' },
          ],
        },
        {
          lines: [
            line(
              [w('nei_hou', 'Hello'), '! ', w('nei', 'You'), ' ', w('jiu', 'want'), ' ', w('dung', 'iced'), ' or ', w('jit', 'hot'), ' ', w('naai_caa', 'milk tea'), ' with your ', w('coeng_fan', 'cheung fun'), ' today?'],
              '你好！你要凍奶茶定熱奶茶配腸粉？',
              'Hello! You want iced or hot milk tea with your cheung fun today?',
              [
                {
                  label: 'Play Sai Kwan Yum Cha Rush! (Minigame)',
                  action: { type: 'openMinigame', gameId: 'sai_kwan_rush' },
                },
                {
                  label: 'Review Chapter 2 Lesson',
                  action: { type: 'startLesson', lessonId: 'lesson_2' },
                },
                {
                  label: 'Quiz Chapter 2 Food Words',
                  action: {
                    type: 'openSmartTest',
                    focusWordIds: ['jam_caa', 'naai_caa', 'coeng_fan', 'dung', 'jit', 'jiu', 'm_jiu', 'jat_bui', 'jat_go', 'hou_mei', 'seoi'],
                  },
                },
                {
                  segments: [w('m_jiu', 'No thanks'), ', ', w('do_ze', 'thank you'), ' Auntie Mei!'],
                  reply: line(
                    ['See you soon, ', w('pang_jau', 'friend'), '! ', w('zoi_gin', 'Goodbye'), '!'],
                    '下次見，朋友！再見！',
                    'See you soon, friend! Goodbye!'
                  ),
                },
              ]
            ),
          ],
        },
      ],
    },
    {
      id: 'barista_sisi',
      name: 'Tea Maker Sisi',
      cantoName: '思思',
      jyutpingName: 'si1 si1',
      style: 'barista_sisi',
      x: 7, y: 5, dir: 'down',
      dialogues: [
        {
          lines: [
            line(
              [w('zou_san', 'Good morning'), '! Smooth Cantonese ', w('naai_caa', 'milk tea'), ' pairs wonderfully with freshly steamed ', w('coeng_fan', 'cheung fun'), '!'],
              '早晨！香滑奶茶配新鮮腸粉真係絕配！',
              'Good morning! Smooth Cantonese milk tea pairs wonderfully with freshly steamed cheung fun!'
            ),
            line(
              ['Remember: ', w('dung', 'iced'), ' is chilled, ', w('jit', 'hot'), ' is steaming warm, and ', w('seoi', 'water'), ' is always complimentary!'],
              '凍係加冰，熱係暖笠笠，水免費！',
              'Remember: iced is chilled, hot is steaming warm, and water is always complimentary!'
            ),
          ],
        },
      ],
    },
    {
      id: 'diner_uncle',
      name: 'Uncle Hung',
      cantoName: '雄叔',
      jyutpingName: 'hung4 suk1',
      style: 'diner_uncle',
      x: 5, y: 9, dir: 'left',
      dialogues: [
        {
          lines: [
            line(
              [w('m_goi', 'Excuse me'), '! ', w('ngo', 'I'), ' ', w('jiu', 'want'), ' ', w('jat_go', 'one'), ' ', w('coeng_fan', 'cheung fun'), ' and ', w('jat_bui', 'one cup'), ' ', w('jit', 'hot'), ' ', w('naai_caa', 'milk tea'), '!'],
              '唔該！我要一個腸粉同一杯熱奶茶！',
              'Excuse me! I want one cheung fun and one cup hot milk tea!'
            ),
            line(
              ['Mmm... ', w('hou_mei', 'delicious'), '! Nothing beats Sai Kwan breakfast in ', w('gwong_zau', 'Guangzhou'), '!'],
              '好味！廣州西關早餐最正！',
              'Mmm... delicious! Nothing beats Sai Kwan breakfast in Guangzhou!'
            ),
          ],
        },
      ],
    },
  ];

  return {
    id: 'sai_kwan_bistro',
    name: 'Sai Kwan Old Canton Bistro',
    cantoName: '西關食肆',
    jyutpingName: 'sai1 gwaan1 sik6 si3',
    district: 'Liwan · Old Sai Kwan',
    bgm: 'teahouse',
    width,
    height,
    spawn: { x: 9, y: 11, dir: 'up' },
    ground,
    decor,
    overhead,
    solid,
    warps,
    signs,
    npcs,
  };
}

// ============================================================================
// 3. SHANGXIAJIU QILOU STREET (上下九步行街) — Chapter 3
// ============================================================================
function createShangxiajiu() {
  const width = 24;
  const height = 16;
  const ground = createLayer(width, height, T.ASPHALT);
  const decor = createLayer(width, height, null);
  const overhead = createLayer(width, height, null);

  // North & south Lingnan Qilou (騎樓) arcade walls
  fillRect(ground, 0, 0, 24, 2, T.QILOU_WALL);
  fillRect(ground, 0, 14, 24, 2, T.QILOU_WALL);
  fillRect(ground, 11, 13, 2, 3, T.ASPHALT);
  setTile(ground, 11, 14, T.CROSSWALK);
  setTile(ground, 12, 14, T.CROSSWALK);

  // Shaded Qilou pedestrian sidewalks
  fillRect(ground, 0, 2, 24, 3, T.SIDEWALK);
  fillRect(ground, 0, 11, 24, 3, T.SIDEWALK);
  fillRect(ground, 11, 11, 2, 3, T.ASPHALT);

  for (let x = 2; x < 22; x += 4) {
    setTile(ground, x, 7, T.ASPHALT_LINE_H);
  }
  setTile(ground, 11, 6, T.CROSSWALK);
  setTile(ground, 12, 6, T.CROSSWALK);
  setTile(ground, 11, 8, T.CROSSWALK);
  setTile(ground, 12, 8, T.CROSSWALK);

  // East passage into Guangzhou Metro Gongyuanqian Station (x=23, y=7..8)
  fillRect(ground, 23, 2, 1, 5, T.QILOU_WALL);
  fillRect(ground, 23, 9, 1, 5, T.QILOU_WALL);
  setTile(ground, 23, 7, T.METRO_FLOOR);
  setTile(ground, 23, 8, T.METRO_FLOOR);

  // West boundary arcade wall
  fillRect(ground, 0, 2, 1, 12, T.QILOU_WALL);

  // Vibrant Shangxiajiu fruit & traditional Cantonese snack/congee stalls
  setTile(decor, 3, 3, T.FRUIT_STALL);
  setTile(decor, 4, 3, T.FRUIT_STALL);
  setTile(decor, 6, 3, T.SNACK_STALL);
  setTile(decor, 7, 3, T.FRUIT_STALL);
  setTile(decor, 9, 3, T.FRUIT_STALL);
  setTile(decor, 10, 3, T.SIGNBOARD);

  setTile(decor, 14, 3, T.SNACK_STALL);
  setTile(decor, 15, 3, T.SIGNBOARD);
  setTile(decor, 19, 3, T.FRUIT_STALL);
  setTile(decor, 20, 3, T.SNACK_STALL);

  // South sidewalk stalls & benches
  setTile(decor, 3, 12, T.FRUIT_STALL);
  setTile(decor, 4, 12, T.SNACK_STALL);
  setTile(decor, 8, 12, T.BENCH);
  setTile(decor, 15, 12, T.BENCH);
  setTile(decor, 18, 12, T.FRUIT_STALL);
  setTile(decor, 19, 12, T.SNACK_STALL);

  // Guangzhou Metro directional sign at east street corner
  setTile(decor, 21, 5, T.SIGNBOARD);
  setTile(overhead, 22, 6, T.METRO_SIGN);

  // Iconic Guangzhou Qilou overhead glowing neon signs (粥, 腸, 茶, 麵, 粵) & market lamps!
  setTile(overhead, 3, 2, T.MARKET_LAMP);
  setTile(overhead, 7, 2, T.MARKET_LAMP);
  setTile(overhead, 9, 2, T.MARKET_LAMP);
  setTile(overhead, 14, 2, T.MARKET_LAMP);
  setTile(overhead, 19, 2, T.MARKET_LAMP);

  setTile(overhead, 4, 5, T.NEON_ZHOU);
  setTile(overhead, 8, 5, T.NEON_CHANG);
  setTile(overhead, 13, 5, T.NEON_MIAN);
  setTile(overhead, 17, 4, T.NEON_YUE);
  setTile(overhead, 20, 5, T.NEON_CHA);

  setTile(overhead, 5, 10, T.NEON_CHA);
  setTile(overhead, 16, 10, T.NEON_ZHOU);
  setTile(overhead, 3, 11, T.MARKET_LAMP);
  setTile(overhead, 18, 11, T.MARKET_LAMP);

  setTile(decor, 1, 5, T.STREET_LAMP);
  setTile(decor, 1, 10, T.STREET_LAMP);

  const warps = [
    {
      x: 11, y: 15,
      targetMap: 'shamian_pier', targetX: 11, targetY: 1, targetDir: 'down',
      label: 'Shamian Pier', cantoLabel: '沙面碼頭',
    },
    {
      x: 12, y: 15,
      targetMap: 'shamian_pier', targetX: 12, targetY: 1, targetDir: 'down',
      label: 'Shamian Pier', cantoLabel: '沙面碼頭',
    },
    {
      x: 23, y: 7,
      targetMap: 'guangzhou_metro', targetX: 2, targetY: 7, targetDir: 'right',
      label: 'Guangzhou Metro', cantoLabel: '廣州地鐵站',
    },
    {
      x: 23, y: 8,
      targetMap: 'guangzhou_metro', targetX: 2, targetY: 8, targetDir: 'right',
      label: 'Guangzhou Metro', cantoLabel: '廣州地鐵站',
    },
  ];

  const solid = buildSolidGrid(width, height, ground, decor, warps);

  const signs = [
    {
      x: 10, y: 3,
      title: 'Shangxiajiu Fruit Stall Prices',
      cantoTitle: '上下九街市價錢牌',
      lines: [
        line(
          ['Sweet Lingnan lychees: ', w('sap', 'ten'), ' ', w('man', 'dollars'), '! Fresh mandarins: ', w('ng', 'five'), ' ', w('man', 'dollars'), '! So ', w('peng', 'cheap'), '!'],
          '嶺南荔枝十蚊！甜柑五蚊！好平！',
          'Sweet Lingnan lychees: ten dollars! Fresh mandarins: five dollars! So cheap!'
        ),
        line(
          ['Count in Cantonese: ', w('jat', 'one'), ', ', w('ji', 'two'), ', ', w('saam', 'three'), ', ', w('sei', 'four'), ', ', w('ng', 'five'), ' ... ', w('sap', 'ten'), '!'],
          '一、二、三、四、五……十！',
          'Count in Cantonese: one, two, three, four, five ... ten!'
        ),
      ],
    },
    {
      x: 15, y: 3,
      title: 'Shangxiajiu Qilou Heritage',
      cantoTitle: '上下九騎樓招牌',
      lines: [
        line(
          ['Look up! ', w('gwong_zau', 'Guangzhou'), '’s historic Qilou arcades glow with neon signs for 粥 (congee), 腸 (cheung fun), 茶 (tea), 麵 (noodles), and 粵 (Cantonese)!'],
          '廣州上下九騎樓招牌：粥、腸、茶、麵、粵！',
          'Look up! Guangzhou’s historic Qilou arcades glow with neon signs for congee, cheung fun, tea, noodles, and Cantonese!'
        ),
      ],
    },
    {
      x: 21, y: 5,
      title: 'Guangzhou Metro Entrance',
      cantoTitle: '往廣州地鐵站',
      lines: [
        line(
          ['Head east to enter Gongyuanqian ', w('dei_tit', 'Metro'), ' ', w('zaam', 'station'), '! Very ', w('kan', 'near'), '!'],
          '向東行去廣州地鐵公園前站，好近！',
          'Head east to enter Gongyuanqian Metro station! Very near!'
        ),
      ],
    },
  ];

  const npcs = [
    {
      id: 'hawker_fan',
      name: 'Hawker Fan',
      cantoName: '芬姐',
      jyutpingName: 'fan1 ze2',
      style: 'hawker_fan',
      x: 8, y: 4, dir: 'down',
      dialogues: [
        {
          condition: { lessonNotDone: 'lesson_3' },
          lines: [
            line(
              ['Step right up under the Qilou arcade! Shopping for snacks and souvenirs for Po-Po and Mom back in San Gabriel? ', w('ni_go', 'This one'), ' or ', w('go_go', 'that one'), '?'],
              '埋嚟騎樓下睇手信呀！買俾美國婆婆同媽咪？要呢個定嗰個？',
              'Step right up under the Qilou arcade! Shopping for snacks and souvenirs for Po-Po and Mom back in San Gabriel? This one or that one?'
            ),
            line(
              ['Haha, don’t pay "626 tourist prices"! In ', w('gwong_zau', 'Guangzhou'), ', knowing numbers and asking ', w('gei_do_cin', 'how much'), ' in Cantonese earns you the local discount! Ready for Chapter 3?'],
              '識問幾多錢，喺上下九買手信先至唔會俾人當遊客！',
              'Haha, don’t pay "626 tourist prices"! In Guangzhou, knowing numbers and asking how much in Cantonese earns you the local discount! Ready for Chapter 3?',
              [
                {
                  label: 'Start Chapter 3 Lesson: Numbers & Shopping',
                  action: { type: 'startLesson', lessonId: 'lesson_3' },
                },
                {
                  label: 'I’ll browse the Qilou stalls first',
                  reply: line(
                    ['Take a stroll! Come back whenever you want to ', w('maai', 'buy'), ' gifts for the family!'],
                    '慢慢逛，想買手信再搵我！',
                    'Take a stroll! Come back whenever you want to buy gifts for the family!'
                  ),
                },
              ]
            ),
          ],
        },
        {
          condition: { lessonDone: 'lesson_3', notHasStamp: 'shangxiajiu_market' },
          lines: [
            line(
              ['Aha! ', w('ni_go', 'This one'), ' is only ', w('sap', 'ten'), ' ', w('man', 'dollars'), ' — not ', w('gwai', 'expensive'), ' at all, super ', w('peng', 'cheap'), '! Your Mom would be thrilled with your bargaining skills!'],
              '呢個十蚊，唔貴呀，好平！你媽咪實讚你精明！',
              'Aha! This one is only ten dollars — not expensive at all, super cheap! Your Mom would be thrilled with your bargaining skills!'
            ),
            line(
              ['No tourist prices for you! Accept the Shangxiajiu Chop Stamp (羊城街印) for your Roots Book!'],
              '你咁醒目，羊城街印送俾你！',
              'No tourist prices for you! Accept the Shangxiajiu Chop Stamp for your Roots Book!'
            ),
            line(
              ['Try jamming with Musician Fai nearby on Tone Dash, then head east to Gongyuanqian ', w('dei_tit', 'Metro'), ' ', w('zaam', 'station'), '!'],
              '可以搵阿輝玩聲調衝刺，再向東去廣州地鐵站！',
              'Try jamming with Musician Fai nearby on Tone Dash, then head east to Gongyuanqian Metro station!'
            ),
          ],
          onComplete: [
            { type: 'earnStamp', stampId: 'shangxiajiu_market', title: '羊城街印 — Shangxiajiu Bargainer' },
            { type: 'completeQuest', questId: 'quest_3', title: 'Shangxiajiu Bargains' },
          ],
        },
        {
          lines: [
            line(
              [w('nei_hou', 'Hello'), '! Want to ', w('maai', 'buy'), ' ', w('ni_go', 'this one'), ' for ', w('ng', 'five'), ' ', w('man', 'dollars'), ', or review Chapter 3?'],
              '你好！買呢個五蚊好平㗎！',
              'Hello! Want to buy this one for five dollars, or review Chapter 3?',
              [
                {
                  label: 'Review Chapter 3 Lesson',
                  action: { type: 'startLesson', lessonId: 'lesson_3' },
                },
                {
                  label: 'Quiz Chapter 3 Numbers & Market Words',
                  action: {
                    type: 'openSmartTest',
                    focusWordIds: ['jat', 'ji', 'saam', 'sei', 'ng', 'sap', 'gei_do_cin', 'man', 'maai', 'peng', 'gwai', 'ni_go', 'go_go'],
                  },
                },
                {
                  segments: [w('do_ze', 'Thank you'), ' Hawker Fan! ', w('zoi_gin', 'Goodbye'), '!'],
                  reply: line(
                    [w('do_ze', 'Thank you'), ' for visiting Shangxiajiu! ', w('zoi_gin', 'Goodbye'), '!'],
                    '多謝幫襯上下九！再見！',
                    'Thank you for visiting Shangxiajiu! Goodbye!'
                  ),
                },
              ]
            ),
          ],
        },
      ],
    },
    {
      id: 'musician_fai',
      name: 'Musician Fai',
      cantoName: '阿輝',
      jyutpingName: 'aa3 fai1',
      style: 'musician_fai',
      x: 17, y: 6, dir: 'down',
      dialogues: [
        {
          lines: [
            line(
              ['Yo! ', w('nei_hou', 'Hello'), '! Cantonese has 6 musical tones — speaking in ', w('gwong_zau', 'Guangzhou'), ' is like singing under the Qilou lights!'],
              '你好！廣州廣東話六個聲調好似唱歌咁！',
              'Yo! Hello! Cantonese has 6 musical tones — speaking in Guangzhou is like singing under the Qilou lights!'
            ),
            line(
              ['Listen to each pitch contour in my Shangxiajiu **Tone Dash** challenge! Score 500+ for my Six-Tone Jam side quest!'],
              '嚟玩聲調衝刺，聽清楚六個聲調！',
              'Listen to each pitch contour in my Shangxiajiu Tone Dash challenge! Score 500+ for my Six-Tone Jam side quest!',
              [
                {
                  label: 'Play Tone Dash! (6-Tone Minigame)',
                  action: { type: 'openMinigame', gameId: 'tone_dash' },
                },
                {
                  label: 'Maybe after shopping',
                  reply: line(
                    ['Anytime, ', w('pang_jau', 'friend'), '! Keep your ears tuned to the rhythm of Canton!'],
                    '隨時搵我玩呀，朋友！',
                    'Anytime, friend! Keep your ears tuned to the rhythm of Canton!'
                  ),
                },
              ]
            ),
          ],
        },
      ],
    },
    {
      id: 'granny_ling_market',
      name: 'Granny Ling',
      cantoName: '玲婆婆',
      jyutpingName: 'ling4 po4 po2',
      style: 'granny_ling',
      x: 6, y: 10, dir: 'up',
      patrol: { radius: 1 },
      dialogues: [
        {
          lines: [
            line(
              [w('m_goi', 'Excuse me'), ', ', w('go_go', 'that one'), ' is ', w('gei_do_cin', 'how much'), '? ', w('saam', 'Three'), ' ', w('man', 'dollars'), ' or ', w('sei', 'four'), ' ', w('man', 'dollars'), '?'],
              '唔該，嗰個幾多錢？三蚊定四蚊？',
              'Excuse me, that one is how much? Three dollars or four dollars?'
            ),
            line(
              ['Smart shoppers in Shangxiajiu always compare before they ', w('maai', 'buy'), '!'],
              '精明買嘢一定要格價！',
              'Smart shoppers in Shangxiajiu always compare before they buy!'
            ),
          ],
        },
      ],
    },
  ];

  return {
    id: 'shangxiajiu',
    name: 'Shangxiajiu Qilou Street',
    cantoName: '上下九步行街',
    jyutpingName: 'soeng6 haa6 gau2 bou6 haang4 gaai1',
    district: 'Liwan · Shangxiajiu',
    bgm: 'market',
    width,
    height,
    spawn: { x: 11, y: 13, dir: 'up' },
    ground,
    decor,
    overhead,
    solid,
    warps,
    signs,
    npcs,
  };
}

// ============================================================================
// 4. GUANGZHOU METRO GONGYUANQIAN STATION (廣州地鐵公園前站) — Chapter 4
// ============================================================================
function createGuangzhouMetro() {
  const width = 22;
  const height = 15;
  const ground = createLayer(width, height, T.METRO_FLOOR);
  const decor = createLayer(width, height, null);
  const overhead = createLayer(width, height, null);

  // Sleek Guangzhou Metro Line 1/2 Gongyuanqian concourse walls
  fillRect(ground, 0, 0, 22, 2, T.METRO_WALL);
  fillRect(ground, 0, 13, 22, 2, T.METRO_WALL);
  fillRect(ground, 0, 2, 1, 11, T.METRO_WALL);
  fillRect(ground, 21, 2, 1, 11, T.METRO_WALL);

  // North Exit A doorway to Yuexiu Hill & Five Rams Pavilion (x=10..11, y=1)
  setTile(ground, 10, 1, T.WARP_DOOR);
  setTile(ground, 11, 1, T.WARP_DOOR);

  // West exit to Shangxiajiu (x=0, y=7..8) & East exit to Liwan Grand Tea House (x=21, y=7..8)
  setTile(ground, 0, 7, T.METRO_FLOOR);
  setTile(ground, 0, 8, T.METRO_FLOOR);
  setTile(ground, 21, 7, T.METRO_FLOOR);
  setTile(ground, 21, 8, T.METRO_FLOOR);

  // Tactile yellow Guangzhou Metro platform safety line along row 11
  fillRect(ground, 1, 11, 20, 1, T.METRO_YELLOW_LINE);

  // Silver Yang Cheng Tong (羊城通) fare gates across row 6 with 4 wide open lanes (x=9..12)
  for (let x = 3; x <= 8; x++) setTile(ground, x, 6, T.METRO_GATE);
  for (let x = 9; x <= 12; x++) setTile(ground, x, 6, T.METRO_GATE_OPEN);
  for (let x = 13; x <= 18; x++) setTile(ground, x, 6, T.METRO_GATE);

  // Illuminated Guangzhou Metro route maps & exit signs
  setTile(decor, 6, 1, T.METRO_MAP_BOARD);
  setTile(decor, 15, 1, T.METRO_MAP_BOARD);
  setTile(decor, 17, 10, T.SIGNBOARD);
  setTile(decor, 3, 10, T.BENCH);
  setTile(decor, 18, 3, T.PLANTER);
  setTile(decor, 3, 3, T.PLANTER);

  // Overhead Guangzhou Metro directional signs
  setTile(overhead, 2, 6, T.METRO_SIGN);
  setTile(overhead, 10, 2, T.METRO_SIGN);
  setTile(overhead, 11, 2, T.METRO_SIGN);
  setTile(overhead, 19, 6, T.METRO_SIGN);

  const warps = [
    {
      x: 0, y: 7,
      targetMap: 'shangxiajiu', targetX: 21, targetY: 7, targetDir: 'left',
      label: 'Shangxiajiu Street', cantoLabel: '上下九步行街',
    },
    {
      x: 0, y: 8,
      targetMap: 'shangxiajiu', targetX: 21, targetY: 8, targetDir: 'left',
      label: 'Shangxiajiu Street', cantoLabel: '上下九步行街',
    },
    {
      x: 21, y: 7,
      targetMap: 'liwan_teahouse', targetX: 2, targetY: 7, targetDir: 'right',
      label: 'Liwan Tea House', cantoLabel: '荔灣大茶樓',
    },
    {
      x: 21, y: 8,
      targetMap: 'liwan_teahouse', targetX: 2, targetY: 8, targetDir: 'right',
      label: 'Liwan Tea House', cantoLabel: '荔灣大茶樓',
    },
    {
      x: 10, y: 1,
      targetMap: 'yuexiu_park', targetX: 10, targetY: 13, targetDir: 'up',
      label: 'Yuexiu Hill', cantoLabel: '往越秀山鎮海樓',
    },
    {
      x: 11, y: 1,
      targetMap: 'yuexiu_park', targetX: 11, targetY: 13, targetDir: 'up',
      label: 'Yuexiu Hill', cantoLabel: '往越秀山鎮海樓',
    },
  ];

  const solid = buildSolidGrid(width, height, ground, decor, warps);

  const signs = [
    {
      x: 6, y: 1,
      title: 'Guangzhou Metro System Map',
      cantoTitle: '廣州地鐵路線圖',
      lines: [
        line(
          ['Gongyuanqian ', w('dei_tit', 'Metro'), ' ', w('zaam', 'Station'), ' links Line 1 and Line 2 across Old ', w('gwong_zau', 'Guangzhou'), ' and Zhujiang New Town!'],
          '廣州地鐵公園前站連接一號線同二號線，貫通成個廣州！',
          'Gongyuanqian Metro Station links Line 1 and Line 2 across Old Guangzhou and Zhujiang New Town!'
        ),
      ],
    },
    {
      x: 15, y: 1,
      title: 'Station Exit Directory',
      cantoTitle: '車站出口指示',
      lines: [
        line(
          [w('zo', 'Left'), ' (West): Shangxiajiu · ', w('jau', 'Right'), ' (East): Liwan Tea House · ', w('zik_haang', 'Straight ahead'), ' (North): Yuexiu Hill & Zhenhai Tower!'],
          '左邊去上下九，右邊去荔灣大茶樓，直行去越秀山鎮海樓！',
          'Left (West): Shangxiajiu · Right (East): Liwan Tea House · Straight ahead (North): Yuexiu Hill & Zhenhai Tower!'
        ),
      ],
    },
    {
      x: 17, y: 10,
      title: 'Metro Safety Notice',
      cantoTitle: '月台安全告示',
      lines: [
        line(
          [w('m_goi', 'Please'), ' stand behind the yellow line while waiting for the ', w('dei_tit', 'Metro'), ' to ', w('faan_uk_kei', 'go home'), '!'],
          '唔該企喺黃線後面等地鐵返屋企！',
          'Please stand behind the yellow line while waiting for the Metro to go home!'
        ),
      ],
    },
  ];

  const npcs = [
    {
      id: 'metro_clerk',
      name: 'Metro Clerk Wing-Yan',
      cantoName: '地鐵站務員',
      jyutpingName: 'dei6 tit3 zaam6 mou6 jyun4',
      style: 'metro_clerk',
      x: 10, y: 4, dir: 'down',
      dialogues: [
        {
          condition: { lessonNotDone: 'lesson_4' },
          lines: [
            line(
              [w('nei_hou', 'Hello'), '! Welcome to ', w('gwong_zau', 'Guangzhou'), ' ', w('dei_tit', 'Metro'), ' Gongyuanqian ', w('zaam', 'Station'), '! No 10 Freeway traffic jams down here — trains glide every two minutes!'],
              '你好！歡迎嚟到廣州地鐵公園前站！呢度唔塞車，話咁快就到！',
              'Hello! Welcome to Guangzhou Metro Gongyuanqian Station! No 10 Freeway traffic jams down here — trains glide every two minutes!'
            ),
            line(
              ['Where do ', w('nei', 'you'), ' want to ', w('heoi', 'go'), '? Let me teach you how to navigate the ', w('dei_tit', 'Metro'), ' in Cantonese — ', w('zo', 'left'), ', ', w('jau', 'right'), ', and ', w('zik_haang', 'walk straight'), '!'],
              '你想去邊度？我教你搭廣州地鐵：左、右、直行！',
              'Where do you want to go? Let me teach you how to navigate the Metro in Cantonese — left, right, and walk straight!',
              [
                {
                  label: 'Start Chapter 4 Lesson: Guangzhou Metro & Directions',
                  action: { type: 'startLesson', lessonId: 'lesson_4' },
                },
                {
                  label: 'Just checking the Metro line map',
                  reply: line(
                    ['Tap your Yang Cheng Tong card through the open gates and ask me whenever you need directions!'],
                    '嘟羊城通入閘啦，有路唔識隨時問我！',
                    'Tap your Yang Cheng Tong card through the open gates and ask me whenever you need directions!'
                  ),
                },
              ]
            ),
          ],
        },
        {
          condition: { lessonDone: 'lesson_4', notHasStamp: 'gz_metro_explorer' },
          lines: [
            line(
              ['Way smoother than driving across the SGV, right? Now if anyone asks ', w('heoi', 'go'), ' ', w('bin_dou', 'where'), ', you can guide them ', w('zo', 'left'), ', ', w('jau', 'right'), ', or ', w('zik_haang', 'walk straight'), '!'],
              '好叻呀！去邊度都可以用廣東話答左、右定直行！',
              'Way smoother than driving across the SGV, right? Now if anyone asks go where, you can guide them left, right, or walk straight!'
            ),
            line(
              ['Here is your Guangzhou Metro Chop Stamp (地鐵印)! Liwan Grand Tea House is ', w('kan', 'near'), ' — just head ', w('jau', 'right'), ' (east)!'],
              '地鐵印送俾你！荔灣大茶樓好近，向右行就到！',
              'Here is your Guangzhou Metro Chop Stamp! Liwan Grand Tea House is near — just head right (east)!'
            ),
          ],
          onComplete: [
            { type: 'earnStamp', stampId: 'gz_metro_explorer', title: '地鐵印 — Guangzhou Metro Navigator' },
            { type: 'completeQuest', questId: 'quest_4', title: 'Guangzhou Metro Navigator' },
          ],
        },
        {
          lines: [
            line(
              [w('nei_hou', 'Hello'), '! ', w('dei_tit', 'Metro'), ' Line 1 and Line 2 are running smoothly. Where will ', w('nei', 'you'), ' ', w('heoi', 'go'), ' next?'],
              '你好！地鐵一號線同二號線服務正常，你想去邊度？',
              'Hello! Metro Line 1 and Line 2 are running smoothly. Where will you go next?',
              [
                {
                  label: 'Review Chapter 4 Lesson',
                  action: { type: 'startLesson', lessonId: 'lesson_4' },
                },
                {
                  label: 'Quiz Chapter 4 Directions',
                  action: {
                    type: 'openSmartTest',
                    focusWordIds: ['heoi', 'bin_dou', 'zo', 'jau', 'zik_haang', 'dei_tit', 'zaam', 'kan', 'jyun', 'faan_uk_kei'],
                  },
                },
                {
                  segments: [w('do_ze', 'Thank you'), '! ', w('zoi_gin', 'Goodbye'), '!'],
                  reply: line(
                    ['Mind the platform gap! ', w('zoi_gin', 'Goodbye'), '!'],
                    '請小心月台空隙！再見！',
                    'Mind the platform gap! Goodbye!'
                  ),
                },
              ]
            ),
          ],
        },
      ],
    },
    {
      id: 'tourist_sam_metro',
      name: 'Traveler Sam',
      cantoName: '遊客森姆',
      jyutpingName: 'jau4 haak3 sam1 mou5',
      style: 'tourist_sam',
      x: 6, y: 9, dir: 'right',
      dialogues: [
        {
          lines: [
            line(
              [w('m_goi', 'Excuse me'), '! ', w('ngo', 'I'), ' want to ', w('heoi', 'go'), ' to Liwan Grand Tea House — ', w('bin_dou', 'where'), ' is it? Is it ', w('jyun', 'far'), '?'],
              '唔該！我想去荔灣大茶樓，喺邊度？遠唔遠？',
              'Excuse me! I want to go to Liwan Grand Tea House — where is it? Is it far?',
              [
                {
                  segments: [w('jau', 'Right'), ' (East)! Very ', w('kan', 'near'), '!'],
                  reply: line(
                    [w('do_ze', 'Thank you'), ' so much! I can already smell the fresh ', w('haa_gaau', 'har gow'), '!'],
                    '多謝你！我已經聞到蝦餃香！',
                    'Thank you so much! I can already smell the fresh har gow!'
                  ),
                },
                {
                  segments: [w('zik_haang', 'Walk straight'), ' north for Yuexiu Hill!'],
                  reply: line(
                    ['Ooh, the Five Rams statue on Yuexiu Hill is straight north? ', w('do_ze', 'Thank you'), ', ', w('pang_jau', 'friend'), '!'],
                    '越秀山五羊石像喺北面呀？多謝朋友！',
                    'Ooh, the Five Rams statue on Yuexiu Hill is straight north? Thank you, friend!'
                  ),
                },
              ]
            ),
          ],
        },
      ],
    },
    {
      id: 'yuexiu_guide',
      name: 'Yuexiu Exit Guide',
      cantoName: '越秀山導覽員',
      jyutpingName: 'jyut6 sau3 saan1 dou6 laam5 jyun4',
      style: 'tram_driver',
      x: 13, y: 2, dir: 'down',
      dialogues: [
        {
          lines: [
            line(
              ['Step through this northern exit to climb Yuexiu Hill — home to the Five Rams Sculpture and Ming-dynasty Zhenhai Tower!'],
              '行入呢個出口就上到越秀山睇五羊石像同鎮海樓！',
              'Step through this northern exit to climb Yuexiu Hill — home to the Five Rams Sculpture and Ming-dynasty Zhenhai Tower!'
            ),
            line(
              ['Grandmaster Wong awaits at the crimson pavilion — the blooming kapok trees are ', w('hou', 'very'), ' ', w('leng', 'beautiful'), '!'],
              '黃師父喺鎮海樓等你，山上木棉花好靚！',
              'Grandmaster Wong awaits at the crimson pavilion — the blooming kapok trees are very beautiful!'
            ),
          ],
        },
      ],
    },
  ];

  return {
    id: 'guangzhou_metro',
    name: 'Guangzhou Metro Gongyuanqian',
    cantoName: '廣州地鐵公園前站',
    jyutpingName: 'gwong2 zau1 dei6 tit3 gung1 jyun4 cin4 zaam6',
    district: 'Yuexiu · Gongyuanqian',
    bgm: 'metro',
    width,
    height,
    spawn: { x: 3, y: 7, dir: 'right' },
    ground,
    decor,
    overhead,
    solid,
    warps,
    signs,
    npcs,
  };
}

// ============================================================================
// 5. LIWAN GRAND DIM SUM TEA HOUSE (荔灣大茶樓) — Chapter 5
// ============================================================================
function createLiwanTeahouse() {
  const width = 20;
  const height = 15;
  const ground = createLayer(width, height, T.TEAHOUSE_CARPET);
  const decor = createLayer(width, height, null);
  const overhead = createLayer(width, height, null);

  // Ornate crimson & gold Cantonese tea house walls with Manchurian lattice accents
  fillRect(ground, 0, 0, 20, 2, T.WALL_TEAHOUSE);
  fillRect(ground, 0, 14, 20, 1, T.WALL_TEAHOUSE);
  fillRect(ground, 0, 2, 1, 12, T.WALL_TEAHOUSE);
  fillRect(ground, 19, 2, 1, 12, T.WALL_TEAHOUSE);

  // West entrance from Guangzhou Metro (x=0, y=7..8)
  setTile(ground, 0, 7, T.WARP_MAT);
  setTile(ground, 0, 8, T.WARP_MAT);

  // Raised hardwood dim sum showcase stage along north wall
  fillRect(ground, 4, 2, 12, 2, T.WOOD_FLOOR);
  setTile(decor, 5, 2, T.PAGODA_PILLAR);
  setTile(decor, 14, 2, T.PAGODA_PILLAR);
  setTile(decor, 9, 1, T.MENU_BOARD);
  setTile(decor, 13, 3, T.DIMSUM_CART);
  setTile(decor, 7, 3, T.DIMSUM_CART);

  // Round dim sum banquet tables loaded with steaming bamboo baskets
  setTile(decor, 4, 5, T.DIMSUM_TABLE);
  setTile(decor, 15, 5, T.DIMSUM_TABLE);
  setTile(decor, 4, 10, T.DIMSUM_TABLE);
  setTile(decor, 10, 10, T.DIMSUM_TABLE);
  setTile(decor, 15, 10, T.DIMSUM_TABLE);

  setTile(decor, 17, 7, T.DIMSUM_CART);
  setTile(decor, 3, 3, T.SIGNBOARD);
  setTile(decor, 17, 3, T.PLANTER);
  setTile(decor, 17, 12, T.PLANTER);
  setTile(decor, 2, 12, T.PLANTER);

  // Glowing overhead red & gold silk lanterns
  for (const [lx, ly] of [[4, 1], [8, 1], [11, 1], [15, 1], [6, 6], [13, 6], [6, 11], [13, 11]]) {
    setTile(overhead, lx, ly, T.LANTERN);
  }

  const warps = [
    {
      x: 0, y: 7,
      targetMap: 'guangzhou_metro', targetX: 19, targetY: 7, targetDir: 'left',
      label: 'Guangzhou Metro', cantoLabel: '廣州地鐵站',
    },
    {
      x: 0, y: 8,
      targetMap: 'guangzhou_metro', targetX: 19, targetY: 8, targetDir: 'left',
      label: 'Guangzhou Metro', cantoLabel: '廣州地鐵站',
    },
  ];

  const solid = buildSolidGrid(width, height, ground, decor, warps);

  const signs = [
    {
      x: 3, y: 3,
      title: 'Canton Yum Cha Etiquette',
      cantoTitle: '廣府飲茶文化牌',
      lines: [
        line(
          ['In ', w('gwong_zau', 'Guangzhou'), ', when someone pours tea during ', w('jam_caa', 'yum cha'), ', tap two fingers lightly on the table to say ', w('m_goi', 'thank you'), '!'],
          '廣州飲茶斟茶嗰陣，用兩隻手指輕敲枱面代表唔該！',
          'In Guangzhou, when someone pours tea during yum cha, tap two fingers lightly on the table to say thank you!'
        ),
      ],
    },
    {
      x: 13, y: 3,
      title: 'Steaming Dim Sum Cart',
      cantoTitle: '點心手推車',
      lines: [
        line(
          ['Fresh from our Liwan kitchen: ', w('haa_gaau', 'har gow'), ', ', w('siu_maai', 'siu mai'), ', and fluffy ', w('caa_siu_baau', 'char siu bao'), '!'],
          '新鮮出爐：蝦餃、燒賣、叉燒包！',
          'Fresh from our Liwan kitchen: har gow, siu mai, and fluffy char siu bao!'
        ),
      ],
    },
    {
      x: 4, y: 5,
      title: 'One Cup, Two Dishes Table',
      cantoTitle: '一盅兩件圓枱',
      lines: [
        line(
          ['Bamboo steamers stacked high! ', w('sik', 'Eat'), ' ', w('haa_gaau', 'har gow'), ' and ', w('jam', 'drink'), ' fragrant Pu’er tea — ', w('hou_mei', 'delicious'), ' ', w('aa', '(warm!)'), '!'],
          '食蝦餃、飲靚茶，好好味呀！',
          'Bamboo steamers stacked high! Eat har gow and drink fragrant Pu’er tea — delicious!'
        ),
      ],
    },
  ];

  const npcs = [
    {
      id: 'chef_keung',
      name: 'Chef Keung',
      cantoName: '強哥',
      jyutpingName: 'koeng4 go1',
      style: 'chef_keung',
      x: 10, y: 3, dir: 'down',
      dialogues: [
        {
          condition: { lessonNotDone: 'lesson_5' },
          lines: [
            line(
              [w('nei_hou', 'Hello'), '! Welcome to Liwan Grand Tea House! I heard you grew up on Sunday dim sum back in the San Gabriel Valley — wait till you experience centuries-old Liwan "一盅兩件" ', w('jam_caa', 'yum cha'), '!'],
              '你好！聽講你細個成日喺美國飲早茶，試下真正荔灣一盅兩件啦！',
              'Hello! Welcome to Liwan Grand Tea House! I heard you grew up on Sunday dim sum back in the San Gabriel Valley — wait till you experience centuries-old Liwan yum cha!'
            ),
            line(
              ['Want to sound just like family at Po-Po’s table? The secret is warm Cantonese ending particles — ', w('aa', 'aa3'), ', ', w('laa', 'laa1'), ', and ', w('maa', 'maa3'), ' — plus classic dim sum! Ready for Chapter 5?'],
              '想講廣東話好似屋企人咁親切？一齊學蝦餃、燒賣、叉燒包同呀、啦、嗎！',
              'Want to sound just like family at Po-Po’s table? The secret is warm Cantonese ending particles — aa3, laa1, and maa3 — plus classic dim sum! Ready for Chapter 5?',
              [
                {
                  label: 'Start Chapter 5 Lesson: Dim Sum & Particles',
                  action: { type: 'startLesson', lessonId: 'lesson_5' },
                },
                {
                  label: 'Let me admire the dim sum carts first',
                  reply: line(
                    ['The bamboo steamers stay piping hot whenever you’re ready!'],
                    '點心熱辣辣等你呀！',
                    'The bamboo steamers stay piping hot whenever you’re ready!'
                  ),
                },
              ]
            ),
          ],
        },
        {
          condition: { lessonDone: 'lesson_5', notHasStamp: 'liwan_yumcha' },
          lines: [
            line(
              [w('nei', 'You'), ' ', w('zung_ji', 'like'), ' ', w('sik', 'eating'), ' ', w('haa_gaau', 'har gow'), ' and ', w('siu_maai', 'siu mai'), ' ', w('maa', '(?)'), ' Let’s ', w('sik', 'eat'), ' ', w('laa', '(!)'), '!'],
              '你鍾意食蝦餃同燒賣嗎？一齊食啦！',
              'Do you like eating har gow and siu mai? Let’s eat!'
            ),
            line(
              ['Adding ', w('aa', 'aa3'), ' and ', w('laa', 'laa1'), ' makes your Cantonese sound warm and natural — wait till your cousins in Monterey Park hear you! Accept the Liwan Yum Cha Chop Stamp (荔灣點心印)!'],
              '講多啲呀同啦，廣東話即時親切晒！荔灣點心印送俾你！',
              'Adding aa3 and laa1 makes your Cantonese sound warm and natural — wait till your cousins in Monterey Park hear you! Accept the Liwan Yum Cha Chop Stamp!'
            ),
            line(
              ['One final stop remains: return to Gongyuanqian ', w('dei_tit', 'Metro'), ' and take the northern exit up to Yuexiu Hill & Zhenhai Tower to meet Grandmaster Wong!'],
              '返去地鐵站由北面出口上越秀山鎮海樓見黃師父啦！',
              'One final stop remains: return to Gongyuanqian Metro and take the northern exit up to Yuexiu Hill & Zhenhai Tower to meet Grandmaster Wong!'
            ),
          ],
          onComplete: [
            { type: 'earnStamp', stampId: 'liwan_yumcha', title: '荔灣點心印 — Liwan Yum Cha Host' },
            { type: 'completeQuest', questId: 'quest_5', title: 'Yum Cha at Liwan' },
          ],
        },
        {
          lines: [
            line(
              [w('sik', 'Eat'), ' ', w('caa_siu_baau', 'char siu bao'), ' and ', w('jam', 'drink'), ' tea ', w('laa', '(!)'), '! Want to review Chapter 5?'],
              '食叉燒包、飲茶啦！',
              'Eat char siu bao and drink tea! Want to review Chapter 5?',
              [
                {
                  label: 'Review Chapter 5 Lesson',
                  action: { type: 'startLesson', lessonId: 'lesson_5' },
                },
                {
                  label: 'Quiz Chapter 5 Dim Sum & Particles',
                  action: {
                    type: 'openSmartTest',
                    focusWordIds: ['sik', 'jam', 'zung_ji', 'm_zung_ji', 'haa_gaau', 'siu_maai', 'caa_siu_baau', 'aa', 'laa', 'maa'],
                  },
                },
                {
                  segments: [w('hou_mei', 'Delicious'), ' ', w('aa', '(!)'), '! ', w('do_ze', 'Thank you'), ' Chef Keung!'],
                  reply: line(
                    ['Come back for ', w('jam_caa', 'yum cha'), ' anytime ', w('aa', '(!)'), '!'],
                    '隨時返嚟飲茶呀！',
                    'Come back for yum cha anytime!'
                  ),
                },
              ]
            ),
          ],
        },
      ],
    },
    {
      id: 'tea_waiter',
      name: 'Waiter Ming',
      cantoName: '茶樓夥計',
      jyutpingName: 'caa4 lau4 fo2 gei3',
      style: 'tea_waiter',
      x: 7, y: 8, dir: 'right',
      patrol: { radius: 1 },
      dialogues: [
        {
          lines: [
            line(
              ['Fresh ', w('haa_gaau', 'har gow'), '! Hot ', w('siu_maai', 'siu mai'), '! Fluffy ', w('caa_siu_baau', 'char siu bao'), '!'],
              '新鮮蝦餃！熱辣辣燒賣！叉燒包！',
              'Fresh har gow! Hot siu mai! Fluffy char siu bao!'
            ),
            line(
              ['Which dim sum do ', w('nei', 'you'), ' ', w('zung_ji', 'like'), ' most?'],
              '你最鍾意食邊款點心？',
              'Which dim sum do you like most?',
              [
                {
                  segments: [w('ngo', 'I'), ' ', w('zung_ji', 'like'), ' ', w('haa_gaau', 'har gow'), ' ', w('aa', '(!)')],
                  reply: line(
                    ['Excellent taste! ', w('haa_gaau', 'Har gow'), ' is the crown jewel of Canton dim sum ', w('aa', '(!)'), '!'],
                    '識食呀！蝦餃係廣府點心之王呀！',
                    'Excellent taste! Har gow is the crown jewel of Canton dim sum!'
                  ),
                },
                {
                  segments: [w('ngo', 'I'), ' ', w('zung_ji', 'like'), ' ', w('caa_siu_baau', 'char siu bao'), ' ', w('aa', '(!)')],
                  reply: line(
                    ['Steaming fluffy ', w('caa_siu_baau', 'char siu bao'), ' coming right up ', w('laa', '(!)'), '!'],
                    '熱騰騰叉燒包即刻嚟啦！',
                    'Steaming fluffy char siu bao coming right up!'
                  ),
                },
              ]
            ),
          ],
        },
      ],
    },
    {
      id: 'granny_ling_dimsum',
      name: 'Auntie Lin',
      cantoName: '蓮姨',
      jyutpingName: 'lin4 ji1',
      style: 'granny_ling',
      x: 13, y: 10, dir: 'right',
      dialogues: [
        {
          lines: [
            line(
              [w('ngo', 'I'), ' ', w('zung_ji', 'like'), ' leisurely morning ', w('jam_caa', 'yum cha'), ' with ', w('pang_jau', 'friends'), ' ', w('aa', '(!)'), '! ', w('ngo', 'I'), ' ', w('m_zung_ji', 'don’t like'), ' rushing!'],
              '我鍾意同朋友慢慢飲早茶呀！我唔鍾意趕時間！',
              'I like leisurely morning yum cha with friends! I don’t like rushing!'
            ),
          ],
        },
      ],
    },
  ];

  return {
    id: 'liwan_teahouse',
    name: 'Liwan Grand Tea House',
    cantoName: '荔灣大茶樓',
    jyutpingName: 'lai6 waan1 daai6 caa4 lau4',
    district: 'Liwan · Old Canton',
    bgm: 'teahouse',
    width,
    height,
    spawn: { x: 2, y: 7, dir: 'right' },
    ground,
    decor,
    overhead,
    solid,
    warps,
    signs,
    npcs,
  };
}

// ============================================================================
// 6. YUEXIU HILL & ZHENHAI PAVILION (越秀山鎮海樓) — Chapter 6
// ============================================================================
function createYuexiuPark() {
  const width = 22;
  const height = 16;
  const ground = createLayer(width, height, T.GRASS);
  const decor = createLayer(width, height, null);
  const overhead = createLayer(width, height, null);

  // Scenic Pearl River & Guangzhou skyline overlook along north terrace (y=0..2)
  fillRect(ground, 0, 0, 22, 2, T.WATER);
  fillRect(ground, 0, 2, 22, 2, T.COBBLESTONE);
  for (let x = 0; x < 22; x++) {
    setTile(decor, x, 2, T.RAILING_H);
  }
  setTile(decor, 3, 2, T.VIEW_TELESCOPE);
  setTile(decor, 18, 2, T.VIEW_TELESCOPE);

  // Ming-dynasty Crimson Zhenhai Tower Pavilion (鎮海樓) centered at x=7..14, y=3..7
  fillRect(ground, 7, 3, 8, 5, T.WOOD_FLOOR);
  fillRect(ground, 7, 3, 8, 1, T.ZHENHAI_WALL);
  fillRect(overhead, 6, 2, 10, 1, T.ROOF_ZHENHAI);
  setTile(overhead, 7, 3, T.LANTERN);
  setTile(overhead, 14, 3, T.LANTERN);
  setTile(overhead, 7, 7, T.LANTERN);
  setTile(overhead, 14, 7, T.LANTERN);

  setTile(decor, 7, 4, T.PAGODA_PILLAR);
  setTile(decor, 14, 4, T.PAGODA_PILLAR);
  setTile(decor, 7, 7, T.PAGODA_PILLAR);
  setTile(decor, 14, 7, T.PAGODA_PILLAR);
  setTile(decor, 12, 4, T.GONG_STAND);

  // Iconic Guangzhou FIVE RAMS SCULPTURE (五羊石像) on the western garden plaza!
  setTile(decor, 5, 5, T.FIVE_RAMS_STATUE);

  // Mountain granite steps & garden footpaths
  fillRect(ground, 9, 8, 4, 3, T.STONE_STEPS);
  fillRect(ground, 9, 11, 4, 5, T.GRASS_PATH);
  fillRect(ground, 3, 11, 16, 2, T.GRASS_PATH);
  fillRect(ground, 3, 4, 3, 8, T.GRASS_PATH);
  fillRect(ground, 16, 4, 3, 8, T.GRASS_PATH);

  // Blooming fiery crimson Guangzhou Kapok trees & ancient Banyans
  for (const [tx, ty] of [
    [1, 4], [1, 10], [20, 4], [20, 10], [5, 14], [16, 14],
  ]) {
    setTile(decor, tx, ty, T.KAPOK_TREE);
  }
  for (const [tx, ty] of [[1, 7], [1, 13], [20, 7], [20, 13]]) {
    setTile(decor, tx, ty, T.BANYAN_TREE);
  }
  setTile(decor, 6, 9, T.PLANTER);
  setTile(decor, 15, 9, T.PLANTER);
  setTile(decor, 6, 13, T.PLANTER);
  setTile(decor, 15, 13, T.PLANTER);
  setTile(decor, 4, 8, T.BENCH);
  setTile(decor, 17, 8, T.BENCH);

  // Yuexiu Park Heritage Sign
  setTile(decor, 8, 13, T.PARK_SIGN);

  // South Park Gate return to Guangzhou Metro Gongyuanqian
  setTile(ground, 10, 15, T.WARP_EXIT);
  setTile(ground, 11, 15, T.WARP_EXIT);

  const warps = [
    {
      x: 10, y: 15,
      targetMap: 'guangzhou_metro', targetX: 10, targetY: 3, targetDir: 'down',
      label: 'Guangzhou Metro', cantoLabel: '返廣州地鐵站',
    },
    {
      x: 11, y: 15,
      targetMap: 'guangzhou_metro', targetX: 11, targetY: 3, targetDir: 'down',
      label: 'Guangzhou Metro', cantoLabel: '返廣州地鐵站',
    },
  ];

  const solid = buildSolidGrid(width, height, ground, decor, warps);

  const signs = [
    {
      x: 5, y: 5,
      title: 'Five Rams Sculpture (五羊石像)',
      cantoTitle: '五羊石像傳說',
      lines: [
        line(
          ['Legend says five immortals rode five rams carrying rice stalks to bless ', w('gwong_zau', 'Guangzhou'), ' — giving the city its poetic name 羊城 (City of Rams)!'],
          '傳說五位仙人騎住五隻仙羊送稻穗到廣州，所以廣州叫「羊城」！',
          'Legend says five immortals rode five rams carrying rice stalks to bless Guangzhou — giving the city its poetic name City of Rams!'
        ),
      ],
    },
    {
      x: 3, y: 2,
      title: 'Pearl River & Canton Tower Overlook',
      cantoTitle: '珠江與廣州塔觀景台',
      lines: [
        line(
          ['You gaze south across all of ', w('gwong_zau', 'Guangzhou'), ' toward glowing Canton Tower and the Pearl River — ', w('hou', 'so'), ' ', w('leng', 'beautiful'), '!'],
          '由越秀山望向珠江同廣州塔，真係好靚！',
          'You gaze south across all of Guangzhou toward glowing Canton Tower and the Pearl River — so beautiful!'
        ),
      ],
    },
    {
      x: 18, y: 2,
      title: 'Eastern Skyline Telescope',
      cantoTitle: '羊城全景望遠鏡',
      lines: [
        line(
          ['From Shamian Pier to Shangxiajiu and Liwan — ', w('gam_jat', 'today'), ' you can see every corner of ', w('gwong_zau', 'Guangzhou'), ' you explored!'],
          '今日可以一次過望晒你行過嘅廣州地方！',
          'From Shamian Pier to Shangxiajiu and Liwan — today you can see every corner of Guangzhou you explored!'
        ),
      ],
    },
    {
      x: 8, y: 13,
      title: 'Zhenhai Five-Story Pavilion Plaque',
      cantoTitle: '鎮海樓歷史牌',
      lines: [
        line(
          ['Built in 1380 atop Yuexiu Hill, crimson Zhenhai Tower ("Five-Story Pagoda") has watched over ', w('gwong_zau', 'Guangzhou'), ' for over six centuries!'],
          '始建於一三八零年嘅鎮海樓（五層樓），守護廣州六百多年！',
          'Built in 1380 atop Yuexiu Hill, crimson Zhenhai Tower ("Five-Story Pagoda") has watched over Guangzhou for over six centuries!'
        ),
      ],
    },
    {
      x: 12, y: 4,
      title: 'Master’s Brass Gong',
      cantoTitle: '武館銅鑼',
      lines: [
        line(
          ['Engraved in gold: "', w('hok', 'Learn'), ' ', w('gwong_dung_waa', 'Cantonese'), ', ', w('hou', 'very'), ' ', w('hoi_sam', 'happy'), '!"'],
          '「學廣東話，好開心！」',
          'Engraved in gold: "Learn Cantonese, very happy!"'
        ),
      ],
    },
  ];

  const npcs = [
    {
      id: 'master_wong',
      name: 'Grandmaster Wong',
      cantoName: '黃師父',
      jyutpingName: 'wong4 si1 fu2',
      style: 'master_wong',
      x: 10, y: 5, dir: 'down',
      dialogues: [
        {
          condition: { lessonNotDone: 'lesson_6' },
          lines: [
            line(
              [w('nei_hou', 'Hello'), ', child of the 626! ', w('gam_jat', 'Today'), ' you stand beneath the Five Rams and Zhenhai Tower, completing your journey from the San Gabriel Valley back to your grandparents’ ', w('gwong_zau', 'Guangzhou'), '.'],
              '你好！今日你由遠方返到祖輩嘅廣州越秀山鎮海樓，真正做到「飲水思源」。',
              'Hello, child of the 626! Today you stand beneath the Five Rams and Zhenhai Tower, completing your journey from the San Gabriel Valley back to your grandparents’ Guangzhou.'
            ),
            line(
              ['We call this 飲水思源 — "when drinking water, remember the source." To ', w('hok', 'learn'), ' ', w('gwong_dung_waa', 'Cantonese'), ' is to keep your family’s living voice bright across generations. Ready for Chapter 6?'],
              '學廣東話係承傳屋企人嘅聲音同記憶。準備好最後一課未？',
              'We call this "when drinking water, remember the source." To learn Cantonese is to keep your family’s living voice bright across generations. Ready for Chapter 6?',
              [
                {
                  label: 'Start Chapter 6 Lesson: Yuexiu Hill Mastery',
                  action: { type: 'startLesson', lessonId: 'lesson_6' },
                },
                {
                  label: 'Let me admire the Five Rams statue first',
                  reply: line(
                    ['Enjoy the crimson kapok blossoms! The view over ', w('gwong_zau', 'Guangzhou'), ' is ', w('hou', 'very'), ' ', w('leng', 'beautiful'), ' ', w('gam_jat', 'today'), '.'],
                    '慢慢欣賞木棉花，今日廣州風景好靚！',
                    'Enjoy the crimson kapok blossoms! The view over Guangzhou is very beautiful today.'
                  ),
                },
              ]
            ),
          ],
        },
        {
          condition: { lessonDone: 'lesson_6', notHasStamp: 'yuexiu_master' },
          lines: [
            line(
              ['Magnificent! ', w('gam_jat', 'Today'), ' ', w('nei', 'you'), ' ', w('sik_know', 'know'), ' ', w('gwong_dung_waa', 'Cantonese'), ' — ', w('ngo', 'I'), ' am ', w('hou', 'so'), ' ', w('hoi_sam', 'happy'), '! Imagine Po-Po and Gong-Gong’s smiles back in San Gabriel when they hear you speak!'],
              '好叻呀！今日你識廣東話，我好開心！婆婆公公聽到實笑到見牙唔見眼！',
              'Magnificent! Today you know Cantonese — I am so happy! Imagine Po-Po and Gong-Gong’s smiles back in San Gabriel when they hear you speak!'
            ),
            line(
              ['From kitchen Cantonese to fluent conversations across ', w('gwong_zau', 'Guangzhou'), ' — every street, tea house, and ', w('pang_jau', 'friend'), ' here now speaks with you in living Cantonese!'],
              '而家成個廣州嘅街坊朋友都用廣東話同你傾偈！',
              'From kitchen Cantonese to fluent conversations across Guangzhou — every street, tea house, and friend here now speaks with you in living Cantonese!'
            ),
            line(
              ['Receive the sixth and highest Roots Seal — the Five Rams Master Chop Stamp (越秀五羊印)! 飲水思源 — bring your Roots Book home with pride!'],
              '接受越秀五羊印！飲水思源，帶住尋根印章冊返屋企俾婆婆睇！',
              'Receive the sixth and highest Roots Seal — the Five Rams Master Chop Stamp! Bring your Roots Book home with pride!'
            ),
          ],
          onComplete: [
            { type: 'earnStamp', stampId: 'yuexiu_master', title: '越秀五羊印 — Five Rams Cantonese Master' },
            { type: 'completeQuest', questId: 'quest_6', title: 'Trial of Yuexiu Hill' },
          ],
        },
        {
          lines: [
            line(
              [w('gam_jat', 'Today'), ' ', w('zou_mat_je', 'what are you doing'), '? Ready for the Grandmaster’s Mastery Trial across all your ', w('gwong_dung_waa', 'Cantonese'), ' words?'],
              '今日做乜嘢？準備好廣東話大師測驗未？',
              'What are you doing today? Ready for the Grandmaster’s Mastery Trial across all your Cantonese words?',
              [
                {
                  label: 'Take the Final Mastery Trial! (Full Smart Test)',
                  action: { type: 'openSmartTest' },
                },
                {
                  label: 'Review Chapter 6 Lesson',
                  action: { type: 'startLesson', lessonId: 'lesson_6' },
                },
                {
                  segments: [w('ting_jat', 'Tomorrow'), ' I will ', w('hok', 'learn'), ' even more! ', w('do_ze', 'Thank you'), '!'],
                  reply: line(
                    ['Every day you ', w('hok', 'learn'), ' brings new joy! ', w('hou', 'Very'), ' ', w('hoi_sam', 'happy'), ' to see you, ', w('pang_jau', 'friend'), '!'],
                    '日日學廣東話，好開心呀朋友！',
                    'Every day you learn brings new joy! Very happy to see you, friend!'
                  ),
                },
              ]
            ),
          ],
        },
      ],
    },
    {
      id: 'tourist_sam_yuexiu',
      name: 'Traveler Sam',
      cantoName: '遊客森姆',
      jyutpingName: 'jau4 haak3 sam1 mou5',
      style: 'tourist_sam',
      x: 4, y: 4, dir: 'up',
      dialogues: [
        {
          lines: [
            line(
              ['Whoa! The Five Rams statue and ', w('gwong_zau', 'Guangzhou'), ' from Yuexiu Hill are ', w('hou', 'so'), ' ', w('leng', 'beautiful'), '! ', w('ngo', 'I'), ' am ', w('hou', 'so'), ' ', w('hoi_sam', 'happy'), '!'],
              '嘩！五羊石像同廣州越秀山好靚呀！我好開心！',
              'Whoa! The Five Rams statue and Guangzhou from Yuexiu Hill are so beautiful! I am so happy!'
            ),
          ],
        },
      ],
    },
    {
      id: 'student_lok_yuexiu',
      name: 'Student Lok',
      cantoName: '樂仔',
      jyutpingName: 'lok6 zai2',
      style: 'student_lok',
      x: 16, y: 10, dir: 'left',
      dialogues: [
        {
          lines: [
            line(
              [w('nei_hou', 'Hello'), ', ', w('pang_jau', 'friend'), '! ', w('nei', 'You'), ' started at Shamian Pier ', w('m_sik', 'not knowing'), ' a word, and now ', w('nei', 'you'), ' ', w('sik_know', 'know'), ' ', w('gwong_dung_waa', 'Cantonese'), '!'],
              '你好朋友！由沙面唔識講到而家識廣東話，好犀利呀！',
              'Hello, friend! You started at Shamian Pier not knowing a word, and now you know Cantonese!'
            ),
          ],
        },
      ],
    },
  ];

  return {
    id: 'yuexiu_park',
    name: 'Yuexiu Hill & Zhenhai Tower',
    cantoName: '越秀山鎮海樓',
    jyutpingName: 'jyut6 sau3 saan1 zan3 hoi2 lau4',
    district: 'Yuexiu · Yuexiu Hill',
    bgm: 'peak',
    width,
    height,
    spawn: { x: 11, y: 13, dir: 'up' },
    ground,
    decor,
    overhead,
    solid,
    warps,
    signs,
    npcs,
  };
}

export const MAPS = {
  shamian_pier: createShamianPier(),
  sai_kwan_bistro: createSaiKwanBistro(),
  shangxiajiu: createShangxiajiu(),
  guangzhou_metro: createGuangzhouMetro(),
  liwan_teahouse: createLiwanTeahouse(),
  yuexiu_park: createYuexiuPark(),
};

export const MAP_LIST = Object.values(MAPS);
