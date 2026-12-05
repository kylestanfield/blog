// src/data/maps.js
// 6 interconnected Guangzhou (廣州 · 羊城) pixel-art maps for CantoTabi (粵旅)
// following Chloe's SGV (626) ABC roots journey back to Guangzhou (飲水思源).
// Every voiced Cantonese line (`fullCanto`) matches its Progressive Immersion `segments`
// and `englishFull` 1-to-1 with zero creative liberties.

import { TILE_TYPES as T } from '../graphics/sprites.js';

// --- Strict 1-to-1 Progressive Immersion Dialogue Helpers ---

const w = (wordId, fallback) => ({ wordId, fallback });

function segmentsToEnglish(segments) {
  return segments
    .map((seg) => (typeof seg === 'string' ? seg : seg.fallback || ''))
    .join('');
}

function line(segments, fullCanto, choices = null) {
  const obj = {
    segments,
    fullCanto,
    englishFull: segmentsToEnglish(segments),
  };
  if (choices && choices.length > 0) obj.choices = choices;
  return obj;
}

// --- Tilemap Builder Helpers ---

const SOLID_GROUND_TILES = new Set([
  T.WATER,
  T.PIER_EDGE,
  T.QILOU_WALL,
  T.BISTRO_WALL,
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

  fillRect(ground, 0, 0, 24, 2, T.QILOU_WALL);
  fillRect(ground, 11, 0, 2, 2, T.ASPHALT);
  setTile(ground, 11, 0, T.ASPHALT_LINE_V);

  fillRect(ground, 0, 2, 24, 2, T.SIDEWALK);
  fillRect(ground, 11, 2, 2, 2, T.ASPHALT);

  setTile(ground, 17, 1, T.MANZHOU_WALL);
  setTile(ground, 18, 1, T.MANZHOU_WALL);
  setTile(ground, 19, 1, T.MANZHOU_WALL);
  setTile(ground, 18, 2, T.WARP_DOOR);
  setTile(overhead, 17, 1, T.AWNING_GREEN);
  setTile(overhead, 18, 1, T.AWNING_GREEN);
  setTile(overhead, 19, 1, T.AWNING_GREEN);
  setTile(overhead, 20, 1, T.NEON_CHANG);

  setTile(overhead, 3, 1, T.AWNING_RED);
  setTile(overhead, 4, 1, T.AWNING_RED);
  setTile(overhead, 5, 1, T.NEON_YUE);
  setTile(overhead, 8, 1, T.AWNING_GREEN);
  setTile(overhead, 14, 1, T.NEON_ZHOU);

  fillRect(ground, 0, 4, 24, 2, T.ASPHALT);
  fillRect(ground, 0, 5, 24, 1, T.TRAM_TRACK);
  setTile(ground, 11, 4, T.CROSSWALK);
  setTile(ground, 12, 4, T.CROSSWALK);
  setTile(ground, 11, 5, T.CROSSWALK);
  setTile(ground, 12, 5, T.CROSSWALK);

  fillRect(ground, 0, 6, 24, 5, T.COBBLESTONE);
  fillRect(ground, 0, 11, 24, 1, T.PIER_EDGE);
  fillRect(ground, 0, 12, 24, 4, T.WATER);
  fillRect(ground, 9, 11, 6, 3, T.PIER_WOOD);

  setTile(decor, 15, 12, T.CRUISE_CABIN);
  setTile(decor, 16, 12, T.CRUISE_CABIN);
  setTile(decor, 17, 12, T.CRUISE_BOW);
  setTile(decor, 15, 13, T.CRUISE_CABIN);
  setTile(decor, 16, 13, T.CRUISE_BOW);

  setTile(decor, 4, 4, T.TAXI_L);
  setTile(decor, 5, 4, T.TAXI_R);

  for (let x = 0; x < 9; x++) setTile(decor, x, 10, T.RAILING_H);
  for (let x = 15; x < 24; x++) setTile(decor, x, 10, T.RAILING_H);

  setTile(decor, 9, 13, T.BOLLARD);
  setTile(decor, 14, 13, T.BOLLARD);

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
          ['Welcome back to ', w('gwong_zau', 'Guangzhou'), ', the City of Rams! Walk onto Shamian Pier and say ', w('nei_hou', 'hello'), ' to Uncle Wing!'],
          '歡迎返到廣州羊城！行去沙面碼頭同榮叔講聲你好！'
        ),
        line(
          ['Every word ', w('nei', 'you'), ' ', w('hok', 'learn'), ', signs and conversations in ', w('gwong_zau', 'Guangzhou'), ' will turn into ', w('gwong_dung_waa', 'Cantonese'), '!'],
          '你每學一個詞語，廣州嘅告示同對話就會變成廣東話！'
        ),
      ],
    },
    {
      x: 14, y: 9,
      title: 'Pearl River Cruise Notice',
      cantoTitle: '珠江遊船時間表',
      lines: [
        line(
          [w('zou_san', 'Good morning'), '! Every evening the Pearl River cruise boat departs from Shamian Pier toward Canton Tower.'],
          '早晨！每晚珠江遊船都會由沙面碼頭開往廣州塔。'
        ),
        line(
          ['Walk north to Shangxiajiu Pedestrian Street, or walk east into Sai Kwan Bistro to ', w('sik', 'eat'), ' ', w('coeng_fan', 'cheung fun'), ' and ', w('jam', 'drink'), ' ', w('naai_caa', 'milk tea'), '!'],
          '向北行去上下九步行街，或者向東行入西關食肆食腸粉同飲奶茶！'
        ),
      ],
    },
    {
      x: 16, y: 2,
      title: 'Sai Kwan Bistro Sign',
      cantoTitle: '西關食肆招牌',
      lines: [
        line(
          ['Sai Kwan Bistro: signature cloth-steamed ', w('coeng_fan', 'cheung fun'), ' and ', w('dung', 'iced'), ' ', w('naai_caa', 'milk tea'), '!'],
          '西關食肆：招牌布拉腸粉同凍奶茶！'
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
              [w('nei_hou', 'Hello'), '! ', w('zou_san', 'Good morning'), '! Just flew back to ', w('gwong_zau', 'Guangzhou'), ' from Alhambra in the 626? Welcome back to Gong-Gong and Po-Po’s hometown!'],
              '你好！早晨！剛由六二六阿罕布拉飛返嚟廣州呀？歡迎返到公公婆婆嘅故鄉！'
            ),
            line(
              [w('ngo', 'I'), ' ', w('hai', 'am'), ' Uncle Wing, ', w('nei', 'your'), ' Gong-Gong’s old ', w('pang_jau', 'friend'), '! Po-Po said ', w('nei', 'you'), ' grew up eating dim sum on Valley Blvd, so this time in ', w('gwong_zau', 'Guangzhou'), ' let’s properly ', w('hok', 'learn'), ' ', w('gwong_dung_waa', 'Cantonese'), '!'],
              '我係榮叔，你公公嘅老朋友！婆婆話你喺山谷大道食點心大，今次返到廣州一齊好好學廣東話！'
            ),
            line(
              ['Collect all six ', w('gwong_zau', 'Guangzhou'), ' Roots Chop Stamps to bring back to San Gabriel to show Po-Po! Ready to start Chapter 1?'],
              '儲齊六個廣州尋根印章帶返聖蓋博俾婆婆睇！準備好開始第一課未？',
              [
                {
                  label: 'Start Chapter 1 Lesson: Pearl River Greetings',
                  action: { type: 'startLesson', lessonId: 'lesson_1' },
                },
                {
                  label: 'Let me stroll Shamian Pier first',
                  reply: line(
                    ['No rush! Enjoy the Pearl River breeze under Shamian’s ancient banyan trees, and find me anytime ', w('laa', '(!)'), '!'],
                    '唔使急！喺沙面古榕樹下吹下珠江風，隨時搵我啦！'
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
              [w('nei_hou', 'Hello'), ', ', w('ngo', 'my'), ' ', w('pang_jau', 'friend'), '! Now ', w('nei', 'you'), ' can understand the ', w('gwong_dung_waa', 'Cantonese'), ' ', w('ngo', 'I'), ' speak, Po-Po will surely be ', w('hou', 'so'), ' ', w('hoi_sam', 'happy'), '!'],
              '你好，我嘅朋友！而家你睇得明我講嘅廣東話，婆婆一定好開心！'
            ),
            line(
              [w('do_ze', 'Thank you'), ' for ', w('hok', 'studying'), ' so earnestly! Anytime ', w('nei', 'you'), ' can click any ', w('gwong_dung_waa', 'Cantonese'), ' word to hear its tones and pronunciation.'],
              '多謝你咁用心學！隨時可以撳任何廣東話詞語聽聲調同發音。'
            ),
            line(
              [w('ni_go', 'This'), ' Pearl River Stamp is for ', w('nei', 'you'), '! Next stop, ', w('heoi', 'go'), ' to Sai Kwan Bistro to the northeast to see Auntie Mei, ', w('sik', 'eat'), ' ', w('coeng_fan', 'cheung fun'), ' and ', w('jam', 'drink'), ' ', w('naai_caa', 'milk tea'), ', ', w('zoi_gin', 'goodbye'), '!'],
              '呢個珠江印送俾你！下一站去東北面嘅西關食肆搵梅姨食腸粉同飲奶茶，再見！'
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
              [w('zou_san', 'Good morning'), ', ', w('pang_jau', 'friend'), '! ', w('nei', 'You'), ' sound more and more like a ', w('gwong_zau', 'Guangzhou'), ' local now!'],
              '早晨，朋友！你而家越嚟越似廣州本地人啦！',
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
                    [w('zoi_gin', 'Goodbye'), '! Have a ', w('hoi_sam', 'happy'), ' time exploring ', w('gwong_zau', 'Guangzhou'), '!'],
                    '再見！喺廣州玩得開心啲！'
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
              [w('nei_hou', 'Hello'), '! ', w('ngo', 'I'), ' ', w('hai', 'am'), ' Lok, a university student studying in ', w('gwong_zau', 'Guangzhou'), '.'],
              '你好！我係樂仔，喺廣州讀書嘅大學生。'
            ),
            line(
              ['The secret to remembering all six tones is doing Smart Tests every day! Would you like to test ', w('nei', 'your'), ' ', w('gwong_dung_waa', 'Cantonese'), '?'],
              '記住六個聲調嘅秘訣係日日做智能測驗！想唔想測驗下你嘅廣東話？',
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
                    ['No problem, ', w('pang_jau', 'friend'), '! Open the Smart Test anytime to practice your tones, ', w('zoi_gin', 'goodbye'), '!'],
                    '冇問題，朋友！隨時打開智能測驗練習聲調，再見！'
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
              [w('zou_san', 'Good morning'), '! Look at our sky-blue ', w('gwong_zau', 'Guangzhou'), ' taxi and Pearl River tramway tracks!'],
              '早晨！睇下我哋廣州藍色的士同珠江有軌電車路軌！'
            ),
            line(
              ['Cross the crosswalk north to Shangxiajiu Pedestrian Street, or head east into Sai Kwan Bistro to ', w('sik', 'eat'), ' fresh ', w('coeng_fan', 'cheung fun'), '!'],
              '向北過斑馬線去上下九步行街，或者向東入西關食肆食新鮮腸粉！'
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

  // Calm warm Lingnan wood-and-plaster perimeter walls (never cluttered!)
  fillRect(ground, 0, 0, 20, 2, T.BISTRO_WALL);
  fillRect(ground, 0, 0, 1, 15, T.BISTRO_WALL);
  fillRect(ground, 19, 0, 1, 15, T.BISTRO_WALL);
  fillRect(ground, 0, 14, 20, 1, T.BISTRO_WALL);

  // Four tasteful antique Manchurian stained-glass accent windows (滿洲窗) on the north wall only
  setTile(ground, 2, 1, T.MANZHOU_WALL);
  setTile(ground, 8, 1, T.MANZHOU_WALL);
  setTile(ground, 11, 1, T.MANZHOU_WALL);
  setTile(ground, 17, 1, T.MANZHOU_WALL);

  // Warm honey-teak hardwood runner down the walkway aisle & kitchen service area
  fillRect(ground, 4, 2, 12, 2, T.WOOD_FLOOR);
  fillRect(ground, 8, 4, 4, 9, T.WOOD_FLOOR);

  // Classic Cantonese wooden menu plaques flanking Auntie Mei's counter
  setTile(decor, 5, 1, T.MENU_BOARD);
  setTile(decor, 14, 1, T.MENU_BOARD);

  fillRect(decor, 4, 3, 6, 1, T.MARBLE_COUNTER);
  fillRect(decor, 11, 3, 5, 1, T.MARBLE_COUNTER);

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

  // Warm overhead silk lanterns (gentle cozy glow, no harsh indoor neon)
  setTile(overhead, 3, 5, T.LANTERN);
  setTile(overhead, 16, 5, T.LANTERN);
  setTile(overhead, 7, 12, T.LANTERN);
  setTile(overhead, 12, 12, T.LANTERN);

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
          ['Sai Kwan specials: cloth-steamed ', w('coeng_fan', 'cheung fun'), ', ', w('dung', 'iced'), ' ', w('naai_caa', 'milk tea'), ', ', w('jit', 'hot'), ' ', w('naai_caa', 'milk tea'), ', and ', w('seoi', 'water'), '!'],
          '西關招牌：布拉腸粉、凍奶茶、熱奶茶、水！'
        ),
        line(
          ['Ordering tip: say ', w('m_goi', 'excuse me'), ', ', w('ngo', 'I'), ' ', w('jiu', 'want'), ' ', w('jat_bui', 'one cup'), ' of ', w('dung', 'iced'), ' ', w('naai_caa', 'milk tea'), '!'],
          '落單貼士：講「唔該，我要一杯凍奶茶！」'
        ),
      ],
    },
    {
      x: 13, y: 3,
      title: 'Cheung Fun Steamer Station',
      cantoTitle: '布拉腸粉蒸櫃',
      lines: [
        line(
          ['Sai Kwan cloth-steamed ', w('coeng_fan', 'cheung fun'), ' drizzled with sweet soy sauce — ', w('hou', 'very'), ' ', w('hou_mei', 'delicious'), '!'],
          '西關布拉腸粉配甜豉油，好好味！'
        ),
      ],
    },
    {
      x: 3, y: 6,
      title: 'Sai Kwan Booth Table',
      cantoTitle: '滿洲窗卡位',
      lines: [
        line(
          ['Beneath the Manchurian stained-glass window sit ', w('jat_go', 'one'), ' plate of ', w('coeng_fan', 'cheung fun'), ' and ', w('jat_bui', 'one cup'), ' of ', w('naai_caa', 'milk tea'), '.'],
          '滿洲窗下面擺住一個腸粉同一杯奶茶。'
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
              [w('nei_hou', 'Hello'), '! Grew up eating at Valley Blvd and Monterey Park bakeries? Try real ', w('gwong_zau', 'Guangzhou'), ' Sai Kwan stone-milled ', w('coeng_fan', 'cheung fun'), '!'],
              '你好！喺山谷大道同蒙特利公園食慣茶點？試下正宗廣州西關石磨腸粉啦！'
            ),
            line(
              ['No more pointing at menus! Would you like to ', w('hok', 'learn'), ' how to order ', w('coeng_fan', 'cheung fun'), ' and ', w('dung', 'iced'), ' ', w('naai_caa', 'milk tea'), ' yourself?'],
              '唔使再指餐牌啦！想唔想學自己叫腸粉同凍奶茶？',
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
                    ['Take your time admiring the Manchurian windows, and call me whenever you’re hungry!'],
                    '慢慢欣賞滿洲窗，肚餓隨時叫我！'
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
              ['Awesome! ', w('jat_bui', 'One cup'), ' of ', w('dung', 'iced'), ' ', w('naai_caa', 'milk tea'), ' and ', w('jat_go', 'one'), ' ', w('coeng_fan', 'cheung fun'), ' — ', w('hou', 'so'), ' ', w('hou_mei', 'delicious'), '!'],
              '好正呀！一杯凍奶茶同一個腸粉，好好味！'
            ),
            line(
              [w('ni_go', 'This'), ' Sai Kwan Stamp is for ', w('nei', 'you'), ' to bring back to show Po-Po!'],
              '呢個西關印送俾你帶返去俾婆婆睇！'
            ),
            line(
              ['Come back anytime to play Sai Kwan Yum Cha Rush, or walk north from Shamian Pier to Shangxiajiu Pedestrian Street to ', w('maai', 'buy'), ' souvenirs!'],
              '得閒返嚟玩西關茶居落單，或者由沙面碼頭向北去上下九步行街買手信！'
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
              [w('nei_hou', 'Hello'), '! Do ', w('nei', 'you'), ' ', w('jiu', 'want'), ' ', w('dung', 'iced'), ' ', w('naai_caa', 'milk tea'), ' or ', w('jit', 'hot'), ' ', w('naai_caa', 'milk tea'), ' with ', w('coeng_fan', 'cheung fun'), '?'],
              '你好！你要凍奶茶定熱奶茶配腸粉？',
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
                    ['See you next time, ', w('pang_jau', 'friend'), '! ', w('zoi_gin', 'Goodbye'), '!'],
                    '下次見，朋友！再見！'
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
              [w('zou_san', 'Good morning'), '! Smooth ', w('naai_caa', 'milk tea'), ' paired with freshly steamed ', w('coeng_fan', 'cheung fun'), ' is truly ', w('hou_mei', 'delicious'), '!'],
              '早晨！香滑奶茶配新鮮腸粉真係好味！'
            ),
            line(
              ['Remember: ', w('dung', 'iced'), ' means with ice, ', w('jit', 'hot'), ' means piping warm, and ', w('seoi', 'water'), ' is free!'],
              '記住：凍係加冰，熱係暖笠笠，水係免費嘅！'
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
              [w('m_goi', 'Excuse me'), '! ', w('ngo', 'I'), ' ', w('jiu', 'want'), ' ', w('jat_go', 'one'), ' ', w('coeng_fan', 'cheung fun'), ' and ', w('jat_bui', 'one cup'), ' of ', w('jit', 'hot'), ' ', w('naai_caa', 'milk tea'), '!'],
              '唔該！我要一個腸粉同一杯熱奶茶！'
            ),
            line(
              [w('hou_mei', 'Delicious'), '! ', w('gwong_zau', 'Guangzhou'), ' Sai Kwan breakfast is the best!'],
              '好味！廣州西關早餐最正！'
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

  fillRect(ground, 0, 0, 24, 2, T.QILOU_WALL);
  fillRect(ground, 0, 14, 24, 2, T.QILOU_WALL);
  fillRect(ground, 11, 13, 2, 3, T.ASPHALT);
  setTile(ground, 11, 14, T.CROSSWALK);
  setTile(ground, 12, 14, T.CROSSWALK);

  fillRect(ground, 0, 2, 24, 3, T.SIDEWALK);
  fillRect(ground, 0, 11, 24, 3, T.SIDEWALK);
  fillRect(ground, 11, 11, 2, 3, T.ASPHALT);

  for (let x = 2; x < 22; x += 4) setTile(ground, x, 7, T.ASPHALT_LINE_H);
  setTile(ground, 11, 6, T.CROSSWALK);
  setTile(ground, 12, 6, T.CROSSWALK);
  setTile(ground, 11, 8, T.CROSSWALK);
  setTile(ground, 12, 8, T.CROSSWALK);

  fillRect(ground, 23, 2, 1, 5, T.QILOU_WALL);
  fillRect(ground, 23, 9, 1, 5, T.QILOU_WALL);
  setTile(ground, 23, 7, T.METRO_FLOOR);
  setTile(ground, 23, 8, T.METRO_FLOOR);
  fillRect(ground, 0, 2, 1, 12, T.QILOU_WALL);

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

  setTile(decor, 3, 12, T.FRUIT_STALL);
  setTile(decor, 4, 12, T.SNACK_STALL);
  setTile(decor, 8, 12, T.BENCH);
  setTile(decor, 15, 12, T.BENCH);
  setTile(decor, 18, 12, T.FRUIT_STALL);
  setTile(decor, 19, 12, T.SNACK_STALL);

  setTile(decor, 21, 5, T.SIGNBOARD);
  setTile(overhead, 22, 6, T.METRO_SIGN);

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
          ['Lingnan lychees: ', w('sap', 'ten'), ' ', w('man', 'yuan'), '! Sweet mandarins: ', w('ng', 'five'), ' ', w('man', 'yuan'), '! ', w('hou', 'So'), ' ', w('peng', 'cheap'), '!'],
          '嶺南荔枝十蚊！甜柑五蚊！好平！'
        ),
        line(
          ['Count in ', w('gwong_dung_waa', 'Cantonese'), ': ', w('jat', 'one'), ', ', w('ji', 'two'), ', ', w('saam', 'three'), ', ', w('sei', 'four'), ', ', w('ng', 'five'), ' ... ', w('sap', 'ten'), '!'],
          '用廣東話數數：一、二、三、四、五……十！'
        ),
      ],
    },
    {
      x: 15, y: 3,
      title: 'Shangxiajiu Qilou Heritage',
      cantoTitle: '上下九騎樓招牌',
      lines: [
        line(
          ['Look up! ', w('gwong_zau', 'Guangzhou'), ' Shangxiajiu Qilou neon signs: congee (粥), cheung fun (腸), tea (茶), noodles (麵), and Cantonese (粵)!'],
          '抬頭睇！廣州上下九騎樓招牌：粥、腸、茶、麵、粵！'
        ),
      ],
    },
    {
      x: 21, y: 5,
      title: 'Guangzhou Metro Entrance',
      cantoTitle: '往廣州地鐵站',
      lines: [
        line(
          ['Walk east to ', w('gwong_zau', 'Guangzhou'), ' ', w('dei_tit', 'Metro'), ' Gongyuanqian ', w('zaam', 'Station'), ', ', w('hou', 'very'), ' ', w('kan', 'near'), '!'],
          '向東行去廣州地鐵公園前站，好近！'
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
              ['Come browse under the Qilou arcade! Buying snacks for Po-Po and Mom in San Gabriel? ', w('jiu', 'Want'), ' ', w('ni_go', 'this one'), ' or ', w('go_go', 'that one'), '?'],
              '埋嚟騎樓下睇手信呀！買俾聖蓋博嘅婆婆同媽咪？要呢個定嗰個？'
            ),
            line(
              ['Don’t pay 626 tourist prices! Knowing how to ask ', w('gei_do_cin', 'how much'), ' in ', w('gwong_zau', 'Guangzhou'), ' gets you local prices! Ready for Chapter 3?'],
              '唔好俾六二六遊客價呀！喺廣州識問幾多錢先至有街坊價！準備好第三課未？',
              [
                {
                  label: 'Start Chapter 3 Lesson: Numbers & Shopping',
                  action: { type: 'startLesson', lessonId: 'lesson_3' },
                },
                {
                  label: 'I’ll browse the Qilou stalls first',
                  reply: line(
                    ['Browse slowly, and find me again whenever you want to ', w('maai', 'buy'), ' souvenirs!'],
                    '慢慢逛，想買手信再搵我！'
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
              [w('ni_go', 'This one'), ' is ', w('sap', 'ten'), ' ', w('man', 'yuan'), ', not ', w('gwai', 'expensive'), ' at all, ', w('hou', 'so'), ' ', w('peng', 'cheap'), '! Your Mom will definitely praise how savvy you are!'],
              '呢個十蚊，唔貴呀，好平！你媽咪實讚你精明！'
            ),
            line(
              ['You’re so sharp — the Shangxiajiu Street Stamp is for ', w('nei', 'you'), '!'],
              '你咁醒目，羊城街印送俾你！'
            ),
            line(
              ['You can play Tone Dash with Fai nearby, then head east to ', w('gwong_zau', 'Guangzhou'), ' ', w('dei_tit', 'Metro'), ' ', w('zaam', 'Station'), '!'],
              '可以搵阿輝玩聲調衝刺，再向東去廣州地鐵站！'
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
              [w('nei_hou', 'Hello'), '! ', w('maai', 'Buying'), ' ', w('ni_go', 'this one'), ' for ', w('ng', 'five'), ' ', w('man', 'yuan'), ' is ', w('hou', 'very'), ' ', w('peng', 'cheap'), ', or want to review Chapter 3?'],
              '你好！買呢個五蚊好平㗎，或者想溫習第三課？',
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
                    '多謝幫襯上下九！再見！'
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
              [w('nei_hou', 'Hello'), '! ', w('gwong_zau', 'Guangzhou'), ' ', w('gwong_dung_waa', 'Cantonese'), ' has six tones — it’s just like singing!'],
              '你好！廣州廣東話六個聲調好似唱歌咁！'
            ),
            line(
              ['Come play Tone Dash and listen closely to all six tones! Score 500 points to clear my challenge!'],
              '嚟玩聲調衝刺，聽清楚六個聲調！攞五百分就過關！',
              [
                {
                  label: 'Play Tone Dash! (6-Tone Minigame)',
                  action: { type: 'openMinigame', gameId: 'tone_dash' },
                },
                {
                  label: 'Maybe after shopping',
                  reply: line(
                    ['Come jam with me anytime, ', w('pang_jau', 'friend'), ' ', w('aa', '(!)'), '!'],
                    '隨時搵我玩呀，朋友！'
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
              [w('m_goi', 'Excuse me'), ', ', w('gei_do_cin', 'how much'), ' is ', w('go_go', 'that one'), '? ', w('saam', 'Three'), ' ', w('man', 'yuan'), ' or ', w('sei', 'four'), ' ', w('man', 'yuan'), '?'],
              '唔該，嗰個幾多錢？三蚊定四蚊？'
            ),
            line(
              ['When ', w('maai', 'buying'), ' things smartly on Shangxiajiu, always compare prices!'],
              '喺上下九精明買嘢一定要格價！'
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

  fillRect(ground, 0, 0, 22, 2, T.METRO_WALL);
  fillRect(ground, 0, 13, 22, 2, T.METRO_WALL);
  fillRect(ground, 0, 2, 1, 11, T.METRO_WALL);
  fillRect(ground, 21, 2, 1, 11, T.METRO_WALL);

  setTile(ground, 10, 1, T.WARP_DOOR);
  setTile(ground, 11, 1, T.WARP_DOOR);

  setTile(ground, 0, 7, T.METRO_FLOOR);
  setTile(ground, 0, 8, T.METRO_FLOOR);
  setTile(ground, 21, 7, T.METRO_FLOOR);
  setTile(ground, 21, 8, T.METRO_FLOOR);

  fillRect(ground, 1, 11, 20, 1, T.METRO_YELLOW_LINE);

  for (let x = 3; x <= 8; x++) setTile(ground, x, 6, T.METRO_GATE);
  for (let x = 9; x <= 12; x++) setTile(ground, x, 6, T.METRO_GATE_OPEN);
  for (let x = 13; x <= 18; x++) setTile(ground, x, 6, T.METRO_GATE);

  setTile(decor, 6, 1, T.METRO_MAP_BOARD);
  setTile(decor, 15, 1, T.METRO_MAP_BOARD);
  setTile(decor, 17, 10, T.SIGNBOARD);
  setTile(decor, 3, 10, T.BENCH);
  setTile(decor, 18, 3, T.PLANTER);
  setTile(decor, 3, 3, T.PLANTER);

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
          [w('gwong_zau', 'Guangzhou'), ' ', w('dei_tit', 'Metro'), ' Gongyuanqian ', w('zaam', 'Station'), ' connects Line ', w('jat', '1'), ' and Line ', w('ji', '2'), ' across ', w('gwong_zau', 'Guangzhou'), '!'],
          '廣州地鐵公園前站連接一號線同二號線，貫通成個廣州！'
        ),
      ],
    },
    {
      x: 15, y: 1,
      title: 'Station Exit Directory',
      cantoTitle: '車站出口指示',
      lines: [
        line(
          [w('zo', 'Left'), ' goes to Shangxiajiu, ', w('jau', 'right'), ' goes to Liwan Grand Tea House, ', w('zik_haang', 'walk straight'), ' to Yuexiu Hill Zhenhai Tower!'],
          '左邊去上下九，右邊去荔灣大茶樓，直行去越秀山鎮海樓！'
        ),
      ],
    },
    {
      x: 17, y: 10,
      title: 'Metro Safety Notice',
      cantoTitle: '月台安全告示',
      lines: [
        line(
          [w('m_goi', 'Please'), ' stand behind the yellow line to wait for the ', w('dei_tit', 'Metro'), ' to ', w('faan_uk_kei', 'go home'), '!'],
          '唔該企喺黃線後面等地鐵返屋企！'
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
              [w('nei_hou', 'Hello'), '! Welcome to ', w('gwong_zau', 'Guangzhou'), ' ', w('dei_tit', 'Metro'), ' Gongyuanqian ', w('zaam', 'Station'), '! There is no 10 Freeway traffic here!'],
              '你好！歡迎嚟到廣州地鐵公園前站！呢度唔似十號公路咁塞車！'
            ),
            line(
              [w('bin_dou', 'Where'), ' do ', w('nei', 'you'), ' want to ', w('heoi', 'go'), '? ', w('ngo', 'I'), ' will teach ', w('nei', 'you'), ' how to ride the ', w('gwong_zau', 'Guangzhou'), ' ', w('dei_tit', 'Metro'), ': ', w('zo', 'left'), ', ', w('jau', 'right'), ', and ', w('zik_haang', 'walk straight'), '!'],
              '你想去邊度？我教你搭廣州地鐵：左、右、直行！',
              [
                {
                  label: 'Start Chapter 4 Lesson: Guangzhou Metro & Directions',
                  action: { type: 'startLesson', lessonId: 'lesson_4' },
                },
                {
                  label: 'Just checking the Metro line map',
                  reply: line(
                    ['Tap your Yang Cheng Tong card through the gate, and ask me anytime if you need directions!'],
                    '嘟羊城通入閘啦，唔識路隨時問我！'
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
              ['So smooth! Now no matter ', w('bin_dou', 'where'), ' someone asks to ', w('heoi', 'go'), ', ', w('nei', 'you'), ' can answer in ', w('gwong_dung_waa', 'Cantonese'), ': ', w('zo', 'left'), ', ', w('jau', 'right'), ', or ', w('zik_haang', 'walk straight'), '!'],
              '好順暢呀！而家無論問去邊度，你都可以用廣東話答左、右定直行！'
            ),
            line(
              ['The ', w('dei_tit', 'Metro'), ' Stamp is for ', w('nei', 'you'), '! Liwan Grand Tea House is ', w('hou', 'very'), ' ', w('kan', 'near'), ' — just walk ', w('jau', 'right'), '!'],
              '地鐵印送俾你！荔灣大茶樓好近，向右行就到！'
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
              [w('nei_hou', 'Hello'), '! ', w('dei_tit', 'Metro'), ' Line ', w('jat', '1'), ' and Line ', w('ji', '2'), ' are running normally — ', w('bin_dou', 'where'), ' do ', w('nei', 'you'), ' want to ', w('heoi', 'go'), '?'],
              '你好！地鐵一號線同二號線服務正常，你想去邊度？',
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
                    ['Please mind the platform gap! ', w('zoi_gin', 'Goodbye'), '!'],
                    '請小心月台空隙！再見！'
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
              [
                {
                  segments: [w('jau', 'Right'), ' (East)! ', w('hou', 'Very'), ' ', w('kan', 'near'), '!'],
                  reply: line(
                    [w('do_ze', 'Thank you'), '! ', w('ngo', 'I'), ' can already smell the aroma of ', w('haa_gaau', 'har gow'), '!'],
                    '多謝你！我已經聞到蝦餃香！'
                  ),
                },
                {
                  segments: [w('zik_haang', 'Walk straight'), ' north to Yuexiu Hill!'],
                  reply: line(
                    ['The Five Rams Sculpture on Yuexiu Hill is to the north? ', w('do_ze', 'Thank you'), ', ', w('pang_jau', 'friend'), '!'],
                    '越秀山五羊石像喺北面呀？多謝朋友！'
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
              ['Walk through ', w('ni_go', 'this'), ' exit to climb Yuexiu Hill and see the Five Rams Sculpture and Zhenhai Tower!'],
              '行入呢個出口就上到越秀山睇五羊石像同鎮海樓！'
            ),
            line(
              ['Grandmaster Wong is waiting for ', w('nei', 'you'), ' at Zhenhai Tower — the kapok blossoms on the hill are ', w('hou', 'very'), ' ', w('leng', 'beautiful'), '!'],
              '黃師父喺鎮海樓等你，山上木棉花好靚！'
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

  fillRect(ground, 0, 0, 20, 2, T.WALL_TEAHOUSE);
  fillRect(ground, 0, 14, 20, 1, T.WALL_TEAHOUSE);
  fillRect(ground, 0, 2, 1, 12, T.WALL_TEAHOUSE);
  fillRect(ground, 19, 2, 1, 12, T.WALL_TEAHOUSE);

  setTile(ground, 0, 7, T.WARP_MAT);
  setTile(ground, 0, 8, T.WARP_MAT);

  fillRect(ground, 4, 2, 12, 2, T.WOOD_FLOOR);
  setTile(decor, 5, 2, T.PAGODA_PILLAR);
  setTile(decor, 14, 2, T.PAGODA_PILLAR);
  setTile(decor, 9, 1, T.MENU_BOARD);
  setTile(decor, 13, 3, T.DIMSUM_CART);
  setTile(decor, 7, 3, T.DIMSUM_CART);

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
          ['During ', w('gwong_zau', 'Guangzhou'), ' ', w('jam_caa', 'yum cha'), ', when someone pours tea, tap two fingers lightly on the table to mean ', w('m_goi', 'thank you'), '!'],
          '廣州飲茶斟茶嗰陣，用兩隻手指輕敲枱面代表唔該！'
        ),
      ],
    },
    {
      x: 13, y: 3,
      title: 'Steaming Dim Sum Cart',
      cantoTitle: '點心手推車',
      lines: [
        line(
          ['Fresh out of the steamer: ', w('haa_gaau', 'har gow'), ', ', w('siu_maai', 'siu mai'), ', and ', w('caa_siu_baau', 'char siu bao'), '!'],
          '新鮮出爐：蝦餃、燒賣、叉燒包！'
        ),
      ],
    },
    {
      x: 4, y: 5,
      title: 'One Cup, Two Dishes Table',
      cantoTitle: '一盅兩件圓枱',
      lines: [
        line(
          [w('sik', 'Eat'), ' ', w('haa_gaau', 'har gow'), ' and ', w('jam_caa', 'have yum cha'), ' — ', w('hou', 'so'), ' ', w('hou_mei', 'delicious'), ' ', w('aa', '(!)'), '!'],
          '食蝦餃、飲茶，好好味呀！'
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
              [w('nei_hou', 'Hello'), '! I heard ', w('nei', 'you'), ' always went for Sunday ', w('jam_caa', 'yum cha'), ' in San Gabriel — try real Liwan "one cup, two dishes" ', w('laa', '(!)'), '!'],
              '你好！聽講你星期日成日喺聖蓋博飲茶，試下真正荔灣一盅兩件啦！'
            ),
            line(
              ['Want your ', w('gwong_dung_waa', 'Cantonese'), ' to sound warm like family? Let’s ', w('hok', 'learn'), ' ', w('haa_gaau', 'har gow'), ', ', w('siu_maai', 'siu mai'), ', ', w('caa_siu_baau', 'char siu bao'), ', and particles ', w('aa', 'aa3'), ', ', w('laa', 'laa1'), ', and ', w('maa', 'maa3'), '!'],
              '想講廣東話好似屋企人咁親切？一齊學蝦餃、燒賣、叉燒包同呀、啦、嗎！',
              [
                {
                  label: 'Start Chapter 5 Lesson: Dim Sum & Particles',
                  action: { type: 'startLesson', lessonId: 'lesson_5' },
                },
                {
                  label: 'Let me admire the dim sum carts first',
                  reply: line(
                    ['The dim sum is piping hot waiting for ', w('nei', 'you'), ' ', w('aa', '(!)'), '!'],
                    '點心熱辣辣等你呀！'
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
              ['Do ', w('nei', 'you'), ' ', w('zung_ji', 'like'), ' ', w('sik', 'eating'), ' ', w('haa_gaau', 'har gow'), ' and ', w('siu_maai', 'siu mai'), ' ', w('maa', '(?)'), ' Let’s ', w('sik', 'eat'), ' together ', w('laa', '(!)'), '!'],
              '你鍾意食蝦餃同燒賣嗎？一齊食啦！'
            ),
            line(
              ['Using ', w('aa', 'aa3'), ' and ', w('laa', 'laa1'), ' makes ', w('gwong_dung_waa', 'Cantonese'), ' sound instantly warm! The Liwan Dim Sum Stamp is for ', w('nei', 'you'), '!'],
              '用多啲呀同啦，廣東話即刻親切晒！荔灣點心印送俾你！'
            ),
            line(
              ['Return to the ', w('dei_tit', 'Metro'), ' ', w('zaam', 'station'), ' and take the north exit up to Yuexiu Hill Zhenhai Tower to meet Grandmaster Wong ', w('laa', '(!)'), '!'],
              '返去地鐵站由北面出口上越秀山鎮海樓見黃師父啦！'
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
              [w('sik', 'Eat'), ' ', w('caa_siu_baau', 'char siu bao'), ' and ', w('jam_caa', 'have yum cha'), ' ', w('laa', '(!)'), '! Want to review Chapter 5?'],
              '食叉燒包、飲茶啦！想唔想溫習第五課？',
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
                    '隨時返嚟飲茶呀！'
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
              ['Fresh ', w('haa_gaau', 'har gow'), '! Piping hot ', w('siu_maai', 'siu mai'), '! ', w('caa_siu_baau', 'Char siu bao'), '!'],
              '新鮮蝦餃！熱辣辣燒賣！叉燒包！'
            ),
            line(
              ['Which dim sum do ', w('nei', 'you'), ' ', w('zung_ji', 'like'), ' ', w('sik', 'eating'), ' most?'],
              '你最鍾意食邊款點心？',
              [
                {
                  segments: [w('ngo', 'I'), ' ', w('zung_ji', 'like'), ' ', w('haa_gaau', 'har gow'), ' ', w('aa', '(!)')],
                  reply: line(
                    ['Great taste ', w('aa', '(!)'), '! ', w('haa_gaau', 'Har gow'), ' ', w('hai', 'is'), ' the king of Canton dim sum ', w('aa', '(!)'), '!'],
                    '識食呀！蝦餃係廣府點心之王呀！'
                  ),
                },
                {
                  segments: [w('ngo', 'I'), ' ', w('zung_ji', 'like'), ' ', w('caa_siu_baau', 'char siu bao'), ' ', w('aa', '(!)')],
                  reply: line(
                    ['Steaming hot ', w('caa_siu_baau', 'char siu bao'), ' coming right up ', w('laa', '(!)'), '!'],
                    '熱騰騰叉燒包即刻嚟啦！'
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
              [w('ngo', 'I'), ' ', w('zung_ji', 'like'), ' ', w('jam_caa', 'having yum cha'), ' slowly with ', w('pang_jau', 'friends'), ' ', w('aa', '(!)'), '! ', w('ngo', 'I'), ' ', w('m_zung_ji', 'don’t like'), ' rushing!'],
              '我鍾意同朋友慢慢飲茶呀！我唔鍾意趕時間！'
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

  fillRect(ground, 0, 0, 22, 2, T.WATER);
  fillRect(ground, 0, 2, 22, 2, T.COBBLESTONE);
  for (let x = 0; x < 22; x++) setTile(decor, x, 2, T.RAILING_H);
  setTile(decor, 3, 2, T.VIEW_TELESCOPE);
  setTile(decor, 18, 2, T.VIEW_TELESCOPE);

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

  setTile(decor, 5, 5, T.FIVE_RAMS_STATUE);

  fillRect(ground, 9, 8, 4, 3, T.STONE_STEPS);
  fillRect(ground, 9, 11, 4, 5, T.GRASS_PATH);
  fillRect(ground, 3, 11, 16, 2, T.GRASS_PATH);
  fillRect(ground, 3, 4, 3, 8, T.GRASS_PATH);
  fillRect(ground, 16, 4, 3, 8, T.GRASS_PATH);

  for (const [tx, ty] of [[1, 4], [1, 10], [20, 4], [20, 10], [5, 14], [16, 14]]) {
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

  setTile(decor, 8, 13, T.PARK_SIGN);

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
          ['Legend says ', w('ng', 'five'), ' immortals rode ', w('ng', 'five'), ' rams carrying rice stalks to ', w('gwong_zau', 'Guangzhou'), ', so ', w('gwong_zau', 'Guangzhou'), ' is called the City of Rams!'],
          '傳說五位仙人騎住五隻仙羊送稻穗到廣州，所以廣州叫做羊城！'
        ),
      ],
    },
    {
      x: 3, y: 2,
      title: 'Pearl River & Canton Tower Overlook',
      cantoTitle: '珠江與廣州塔觀景台',
      lines: [
        line(
          ['Looking from Yuexiu Hill toward the Pearl River and Canton Tower — truly ', w('hou', 'so'), ' ', w('leng', 'beautiful'), '!'],
          '由越秀山望向珠江同廣州塔，真係好靚！'
        ),
      ],
    },
    {
      x: 18, y: 2,
      title: 'Eastern Skyline Telescope',
      cantoTitle: '羊城全景望遠鏡',
      lines: [
        line(
          [w('gam_jat', 'Today'), ' ', w('nei', 'you'), ' can look out at once over every place in ', w('gwong_zau', 'Guangzhou'), ' ', w('nei', 'you'), ' walked!'],
          '今日你可以一次過望晒你行過嘅廣州地方！'
        ),
      ],
    },
    {
      x: 8, y: 13,
      title: 'Zhenhai Five-Story Pavilion Plaque',
      cantoTitle: '鎮海樓歷史牌',
      lines: [
        line(
          ['Built in 1380, Zhenhai Tower ("Five-Story Pagoda") has watched over ', w('gwong_zau', 'Guangzhou'), ' for over six hundred years!'],
          '始建於一三八零年嘅鎮海樓（五層樓），守護廣州六百多年！'
        ),
      ],
    },
    {
      x: 12, y: 4,
      title: 'Master’s Brass Gong',
      cantoTitle: '武館銅鑼',
      lines: [
        line(
          ['"', w('hok', 'Learn'), ' ', w('gwong_dung_waa', 'Cantonese'), ', ', w('hou', 'very'), ' ', w('hoi_sam', 'happy'), '!"'],
          '「學廣東話，好開心！」'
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
              [w('nei_hou', 'Hello'), '! ', w('gam_jat', 'Today'), ' ', w('nei', 'you'), ' returned from the 626 to your grandparents’ ', w('gwong_zau', 'Guangzhou'), ' Yuexiu Hill Zhenhai Tower — truly "when drinking water, remember the source."'],
              '你好！今日你由六二六返到祖輩嘅廣州越秀山鎮海樓，真正做到「飲水思源」。'
            ),
            line(
              [w('hok', 'Learning'), ' ', w('gwong_dung_waa', 'Cantonese'), ' ', w('hai', 'is'), ' carrying on your family’s voice and memories. Ready for the final lesson?'],
              '學廣東話係承傳屋企人嘅聲音同記憶。準備好最後一課未？',
              [
                {
                  label: 'Start Chapter 6 Lesson: Yuexiu Hill Mastery',
                  action: { type: 'startLesson', lessonId: 'lesson_6' },
                },
                {
                  label: 'Let me admire the Five Rams statue first',
                  reply: line(
                    ['Enjoy the kapok blossoms slowly — ', w('gam_jat', 'today'), ' the ', w('gwong_zau', 'Guangzhou'), ' scenery is ', w('hou', 'very'), ' ', w('leng', 'beautiful'), '!'],
                    '慢慢欣賞木棉花，今日廣州風景好靚！'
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
              ['Wonderful! ', w('gam_jat', 'Today'), ' ', w('nei', 'you'), ' ', w('sik_know', 'know'), ' ', w('gwong_dung_waa', 'Cantonese'), ', ', w('ngo', 'I'), ' am ', w('hou', 'so'), ' ', w('hoi_sam', 'happy'), '! Po-Po and Gong-Gong will beam with joy when they hear ', w('nei', 'you'), '!'],
              '好叻呀！今日你識廣東話，我好開心！婆婆公公聽到你講實笑到見牙唔見眼！'
            ),
            line(
              ['Now neighbours and ', w('pang_jau', 'friends'), ' all across ', w('gwong_zau', 'Guangzhou'), ' chat with ', w('nei', 'you'), ' in ', w('gwong_dung_waa', 'Cantonese'), '!'],
              '而家成個廣州嘅街坊朋友都用廣東話同你傾偈！'
            ),
            line(
              ['Accept the Yuexiu Five Rams Stamp! Remember the source, and bring your Roots Chop Book home to San Gabriel to show Po-Po!'],
              '接受越秀五羊印！飲水思源，帶住尋根印章冊返聖蓋博俾婆婆睇！'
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
              [w('gam_jat', 'Today'), ' ', w('zou_mat_je', 'what are you doing'), '? Ready for the ', w('gwong_dung_waa', 'Cantonese'), ' Master Smart Test?'],
              '今日做乜嘢？準備好廣東話大師測驗未？',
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
                  segments: [w('ting_jat', 'Tomorrow'), ' ', w('ngo', 'I'), ' will ', w('hok', 'learn'), ' even more! ', w('do_ze', 'Thank you'), '!'],
                  reply: line(
                    [w('hok', 'Learning'), ' ', w('gwong_dung_waa', 'Cantonese'), ' every day is ', w('hou', 'so'), ' ', w('hoi_sam', 'happy'), ' ', w('aa', '(!)'), ', ', w('pang_jau', 'friend'), '!'],
                    '日日學廣東話，好開心呀朋友！'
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
              ['Whoa! The Five Rams Sculpture and ', w('gwong_zau', 'Guangzhou'), ' Yuexiu Hill are ', w('hou', 'so'), ' ', w('leng', 'beautiful'), ' ', w('aa', '(!)'), '! ', w('ngo', 'I'), ' am ', w('hou', 'so'), ' ', w('hoi_sam', 'happy'), '!'],
              '嘩！五羊石像同廣州越秀山好靚呀！我好開心！'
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
              [w('nei_hou', 'Hello'), ', ', w('pang_jau', 'friend'), '! From ', w('m_sik', 'not knowing'), ' at Shamian to ', w('sik_know', 'knowing'), ' ', w('gwong_dung_waa', 'Cantonese'), ' now — ', w('hou', 'so'), ' impressive ', w('aa', '(!)'), '!'],
              '你好朋友！由沙面唔識講到而家識廣東話，好犀利呀！'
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
