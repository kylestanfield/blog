// src/data/maps/shamian_pier.js
// Chapter 1: Shamian Pearl River Pier (沙面碼頭) — 4-beat Wagotabi progression
// (Po-Po's Letter -> Lesson 1A -> Welcome Board Clue + 1B -> Student Lok + 1C -> Tram Driver + 1D -> Chop Trial 1)

import { TILE_TYPES as T } from '../../graphics/sprites.js';
import {
  w,
  line,
  wrongFeedback,
  createLayer,
  fillRect,
  setTile,
  buildSolidGrid,
} from './helpers.js';

export function createShamianPier() {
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
    {
      x: 11, y: 13,
      targetMap: 'canton_tower', targetX: 10, targetY: 3, targetDir: 'down',
      label: 'Canton Tower', cantoLabel: '廣州塔海心沙',
    },
    {
      x: 12, y: 13,
      targetMap: 'canton_tower', targetX: 11, targetY: 3, targetDir: 'down',
      label: 'Canton Tower', cantoLabel: '廣州塔海心沙',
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
          [w('fun_jing', 'Welcome'), ' ', w('faan_lai', 'back'), ' to ', w('gwong_zau', 'Guangzhou'), ', the City of Rams! Walk onto Shamian Pier and say ', w('nei_hou', 'hello'), ' to Uncle Wing!'],
          '歡迎返嚟廣州羊城！行去沙面碼頭同榮叔講聲你好！'
        ),
        line(
          ['Pier greeting clue: say ', w('zou_san', 'good morning'), ' in the morning, and say ', w('m_goi', 'excuse me / thank you'), ' when asking for help!'],
          '碼頭貼士：朝早講早晨，搵人幫手講唔該！'
        ),
      ],
      onComplete: [
        { type: 'setFlag', key: 'ch1_clue_board', value: true },
        { type: 'toast', title: 'Clue Found: Shamian Welcome Board', subtitle: '朝早講早晨 · 搵人幫手講唔該', icon: '🔎' },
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
        // Step 1: Deliver Po-Po's Letter & Lesson 1A
        {
          condition: { lessonNotDone: 'lesson_1a' },
          lines: [
            line(
              [w('nei_hou', 'Hello'), '! ', w('zou_san', 'Good morning'), '! ', w('ngaam_ngaam', 'Just'), ' flew ', w('faan_lai', 'back'), ' to ', w('gwong_zau', 'Guangzhou'), ' from Alhambra in the 626? ', w('fun_jing', 'Welcome'), ' back to ', w('po_po', 'Po-Po'), '’s ', w('gu_hoeng', 'hometown'), '!'],
              '你好！早晨！啱啱由六二六阿罕布拉飛返嚟廣州呀？歡迎返到婆婆嘅故鄉！'
            ),
            line(
              [w('ngo', 'I'), ' ', w('hai', 'am'), ' Uncle Wing, ', w('nei', 'your'), ' Gong-Gong’s old ', w('pang_jau', 'friend'), '! Did ', w('nei', 'you'), ' bring ', w('po_po', 'Po-Po'), '’s letter from San Gabriel?'],
              '我係榮叔，你公公嘅老朋友！你有冇帶聖蓋博婆婆封信嚟呀？',
              [
                {
                  label: 'Hand over Po-Po’s Letter & Start Lesson 1A (5 words)',
                  action: [
                    { type: 'takeItem', itemId: 'popo_letter' },
                    { type: 'setFlag', key: 'ch1_letter_delivered', value: true },
                    { type: 'startLesson', lessonId: 'lesson_1a' },
                  ],
                },
                {
                  label: 'Let me stroll Shamian Pier first',
                  reply: line(
                    ['No rush! Enjoy the Pearl River breeze under Shamian’s ancient banyan trees, and find me anytime', w('laa', '!')],
                    '唔使急！喺沙面古榕樹下吹下珠江風，隨時搵我啦！'
                  ),
                },
              ]
            ),
          ],
        },
        // Step 1 safety net if lesson_1a done but letter flag not set
        {
          condition: { lessonDone: 'lesson_1a', flagNotSet: 'ch1_letter_delivered' },
          lines: [
            line(
              [w('do_ze', 'Thank you'), ' for bringing ', w('po_po', 'Po-Po'), '’s letter! Now go read the Shamian Welcome Board by the pier entrance!'],
              '多謝你帶婆婆封信嚟！而家去睇下碼頭入口塊沙面歡迎牌！'
            ),
          ],
          onComplete: [
            { type: 'takeItem', itemId: 'popo_letter' },
            { type: 'setFlag', key: 'ch1_letter_delivered', value: true },
          ],
        },
        // Step 2a: Needs Welcome Board clue before 1B
        {
          condition: { lessonDone: 'lesson_1a', flagNotSet: 'ch1_clue_board', lessonNotDone: 'lesson_1b' },
          lines: [
            line(
              ['Great job on Lesson 1A! Before Lesson 1B, walk over and read the Shamian Welcome Board near the pier entrance for our morning greeting clue!'],
              '第一課做得好！學下一課之前，去睇下碼頭入口塊沙面歡迎牌嘅貼士！'
            ),
          ],
        },
        // Step 2b: Clue found -> Retryable check -> Lesson 1B + Ferry Pass
        {
          condition: { lessonDone: 'lesson_1a', flagSet: 'ch1_clue_board', lessonNotDone: 'lesson_1b' },
          lines: [
            line(
              [w('nei', 'You'), ' read the Shamian Welcome Board! Quick check: what do ', w('gwong_zau', 'Guangzhou'), ' locals say in the morning?'],
              '你睇咗沙面歡迎牌啦！考下你：廣州街坊朝早見面會講乜嘢？',
              [
                {
                  segments: [w('zou_san', 'Good morning'), '!'],
                  action: [
                    { type: 'giveItem', itemId: 'harbour_pass' },
                    { type: 'startLesson', lessonId: 'lesson_1b' },
                  ],
                },
                {
                  segments: [w('zoi_gin', 'Goodbye'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    ['Haha, ', w('zoi_gin', 'goodbye'), ' is for leaving! Check the Welcome Board clue for the morning greeting!'],
                    '哈哈，再見係走嗰陣講㗎！睇下歡迎牌貼士朝早講乜嘢！'
                  ),
                },
              ]
            ),
          ],
        },
        // Step 3 reminder: Send player to Student Lok for Lesson 1C
        {
          condition: { lessonDone: 'lesson_1b', lessonNotDone: 'lesson_1c' },
          lines: [
            line(
              ['Take that Pearl River Ferry Pass! Next, go greet Student Lok on the promenade and ', w('hok', 'learn'), ' Lesson 1C together!'],
              '袋好張珠江渡輪船飛！下一站去海濱搵樂仔打招呼，一齊學第一課丙！'
            ),
          ],
          onComplete: [{ type: 'giveItem', itemId: 'harbour_pass' }],
        },
        // Step 4a reminder: Send player to Tram Driver before Lesson 1D
        {
          condition: { lessonDone: 'lesson_1c', flagNotSet: 'ch1_tram_checked', lessonNotDone: 'lesson_1d' },
          lines: [
            line(
              ['Nice work with Lok! Now show your Pearl River Ferry Pass to Driver Wah up by the tramway tracks, then come back to me for Lesson 1D!'],
              '同樂仔練習得好好！而家拎張船飛去電車路軌隔離搵華哥，跟住返嚟學第一課丁！'
            ),
          ],
        },
        // Step 4b: Tram checked -> Start Lesson 1D
        {
          condition: { lessonDone: 'lesson_1c', flagSet: 'ch1_tram_checked', lessonNotDone: 'lesson_1d' },
          lines: [
            line(
              ['Driver Wah told me ', w('nei', 'your'), ' ', w('gwong_dung_waa', 'Cantonese'), ' sounds great! Ready for our final five Chapter 1 words and the possession particle?'],
              '華哥話你講廣東話好聽！準備好學第一課最後五個詞語同文法未？',
              [
                {
                  label: 'Start Lesson 1D: Welcome Home (5 words + Grammar)',
                  action: { type: 'startLesson', lessonId: 'lesson_1d' },
                },
                {
                  label: 'Give me a moment',
                  reply: line(
                    ['Come back anytime', w('laa', '!')],
                    '隨時返嚟搵我啦！'
                  ),
                },
              ]
            ),
          ],
        },
        // Step 5: All 4 micro-lessons done -> Chop Trial 1!
        {
          condition: {
            allLessonsDone: ['lesson_1a', 'lesson_1b', 'lesson_1c', 'lesson_1d'],
            trialNotDone: 'trial_1',
          },
          lines: [
            line(
              [w('nei_hou', 'Hello'), ', ', w('ngo', 'my'), ' ', w('pang_jau', 'friend'), '! Now ', w('nei', 'you'), ' can ', w('teng', 'hear'), ' and understand the ', w('gwong_dung_waa', 'Cantonese'), ' ', w('ngo', 'I'), ' ', w('gong', 'speak'), ', ', w('po_po', 'Po-Po'), ' will be ', w('hou', 'so'), ' ', w('hoi_sam', 'happy'), '!'],
              '你好，我嘅朋友！而家你聽得明我講嘅廣東話，婆婆一定好開心！'
            ),
            line(
              ['Pass my Shamian Pier Chop Trial to earn the Pearl River Chop Stamp! Ready?'],
              '通過我嘅沙面碼頭印章試煉就可以攞到珠江印！準備好未？',
              [
                {
                  label: 'Start Shamian Pier Chop Trial! (珠江印)',
                  action: { type: 'startChopTrial', trialId: 'trial_1' },
                },
                {
                  label: 'Let me review my CantoDex first',
                  action: { type: 'openCantoDex' },
                },
              ]
            ),
          ],
        },
        // Post-trial celebration & replay menu
        {
          lines: [
            line(
              [w('zou_san', 'Good morning'), ', ', w('pang_jau', 'friend'), '! ', w('nei', 'You'), ' earned the Pearl River Stamp! Visit Auntie Mei northeast in Sai Kwan Bistro next!'],
              '早晨，朋友！你已經攞到珠江印啦！下一站去東北面西關食肆搵梅姨！',
              [
                {
                  label: 'Rematch Shamian Pier Chop Trial',
                  action: { type: 'startChopTrial', trialId: 'trial_1' },
                },
                {
                  label: 'Review Lesson 1A (Greetings)',
                  action: { type: 'startLesson', lessonId: 'lesson_1a' },
                },
                {
                  label: 'Practice Chapter 1 in Smart Test',
                  action: {
                    type: 'openSmartTest',
                    focusWordIds: ['nei_hou', 'zou_san', 'm_goi', 'do_ze', 'gwong_zau', 'po_po', 'uk_kei', 'gong', 'teng'],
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
        // Step 3: Retryable greeting check + Lesson 1C
        {
          condition: { lessonDone: 'lesson_1b', lessonNotDone: 'lesson_1c' },
          lines: [
            line(
              [w('nei_hou', 'Hello'), '! ', w('ngo', 'I'), ' ', w('hai', 'am'), ' Lok, a ', w('gwong_zau', 'Guangzhou'), ' student! Are ', w('nei', 'you'), ' ', w('ngo', 'my'), ' new ', w('pang_jau', 'friend'), '?'],
              '你好！我係樂仔，廣州大學生！你係唔係我嘅新朋友？',
              [
                {
                  segments: [w('hai', 'Yes'), '! ', w('ngo', 'I'), ' ', w('hai', 'am'), ' ', w('nei', 'your'), ' ', w('pang_jau', 'friend'), '!'],
                  action: [
                    { type: 'setFlag', key: 'ch1_lok_greeted', value: true },
                    { type: 'startLesson', lessonId: 'lesson_1c' },
                  ],
                },
                {
                  segments: [w('m_hai', 'No'), ', ', w('zoi_gin', 'goodbye'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    ['Haha, don’t say ', w('m_hai', 'no'), ' so fast! Try answering with ', w('hai', 'yes'), '!'],
                    '哈哈，唔好咁快講唔係！試下用「係」答我！'
                  ),
                },
              ]
            ),
          ],
        },
        {
          condition: { lessonDone: 'lesson_1c', flagNotSet: 'ch1_lok_greeted' },
          lines: [
            line(
              ['Awesome chatting with ', w('nei', 'you'), ', ', w('pang_jau', 'friend'), '! Go check in with Driver Wah up by the tracks next!'],
              '好開心同你傾偈呀朋友！下一站去電車路軌搵華哥！'
            ),
          ],
          onComplete: [{ type: 'setFlag', key: 'ch1_lok_greeted', value: true }],
        },
        {
          lines: [
            line(
              [w('nei_hou', 'Hello'), '! ', w('ngo', 'I'), ' ', w('hai', 'am'), ' Lok, studying here in ', w('gwong_zau', 'Guangzhou'), '. Want to practice tones in a Smart Test?'],
              '你好！我係樂仔，喺廣州讀書。想唔想做智能測驗練聲調？',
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
        // Step 4: Retryable ferry pass / polite phrase check!
        {
          condition: { lessonDone: 'lesson_1c', flagNotSet: 'ch1_tram_checked' },
          lines: [
            line(
              [w('zou_san', 'Good morning'), '! I see Uncle Wing’s Pearl River Ferry Pass! Quick check: what do you say when thanking someone for helping you or handing over a ticket?'],
              '早晨！見到榮叔張珠江船飛啦！考下你：多謝人幫手或者遞飛應該講乜嘢？',
              [
                {
                  segments: [w('m_goi', 'Thank you (for service)'), '!'],
                  action: [{ type: 'setFlag', key: 'ch1_tram_checked', value: true }],
                  reply: line(
                    ['Spot on! ', w('m_goi', 'Thank you'), ' is polite for service! Head back to Uncle Wing on the pier for Lesson 1D!'],
                    '講得啱！唔該係多謝人幫手！返去碼頭搵榮叔學第一課丁！'
                  ),
                },
                {
                  segments: [w('m_hai', 'Not / No'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    [w('m_hai', 'No'), ' isn’t a thank-you! Remember the Shamian Welcome Board clue: ', w('m_goi', 'excuse me / thank you'), '!'],
                    '唔係唔係多謝呀！記得沙面歡迎牌貼士：搵人幫手講唔該！'
                  ),
                },
              ]
            ),
          ],
        },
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
