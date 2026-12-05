// src/data/maps/herbal_alley.js
// Chapter 10: Old Canton Herbal Tea & Snack Alley (西關涼茶舖) — 4-beat Wagotabi progression
// (Lesson 10A -> Brass Gourd Clue + 10B -> Snack Boss + milk_pudding_box + 10C -> Deliver Box + 10D -> Chop Trial 10)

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

export function createHerbalAlley() {
  const width = 22;
  const height = 15;
  const ground = createLayer(width, height, T.CHECKER_FLOOR);
  const decor = createLayer(width, height, null);
  const overhead = createLayer(width, height, null);

  // Calm blue-grey Lingnan brick alley walls framing the apothecary & snack lane
  fillRect(ground, 0, 0, 22, 2, T.GREY_BRICK);
  fillRect(ground, 0, 14, 22, 1, T.GREY_BRICK);
  fillRect(ground, 0, 2, 1, 12, T.GREY_BRICK);
  fillRect(ground, 21, 2, 1, 12, T.GREY_BRICK);

  // North gate back to Lychee Bay Canal (x=10..11, y=0..1)
  fillRect(ground, 10, 0, 2, 2, T.SIDEWALK);

  // Warm brick pedestrian lane down the middle & hardwood apothecary hall
  fillRect(ground, 8, 2, 6, 12, T.SIDEWALK);
  fillRect(ground, 2, 2, 6, 5, T.WOOD_FLOOR);
  fillRect(ground, 14, 2, 6, 5, T.WOOD_FLOOR);

  // Traditional Cantonese apothecary cabinets (百子櫃) & gleaming brass Herbal Gourd (銅葫蘆) on west side!
  setTile(decor, 2, 2, T.HERB_CABINET);
  setTile(decor, 3, 2, T.HERB_CABINET);
  setTile(decor, 4, 2, T.HERB_CABINET);
  setTile(decor, 6, 2, T.HERB_CABINET);
  setTile(decor, 3, 4, T.HERBAL_GOURD);
  setTile(decor, 4, 4, T.MARBLE_COUNTER);
  setTile(decor, 5, 4, T.HERBAL_GOURD);

  // Old Canton Wonton Noodle & Double-Skin Milk Pudding stall on east side!
  setTile(decor, 16, 3, T.SNACK_STALL);
  setTile(decor, 17, 3, T.SNACK_STALL);
  setTile(decor, 18, 3, T.BISTRO_TABLE);
  setTile(decor, 16, 9, T.BISTRO_TABLE);
  setTile(decor, 18, 9, T.BISTRO_TABLE);
  setTile(decor, 3, 9, T.BENCH);
  setTile(decor, 5, 9, T.PLANTER);
  setTile(decor, 15, 12, T.PLANTER);
  setTile(decor, 6, 12, T.PLANTER);

  // Inspectable Brass Gourd Herbal Remedy Board & Snack Board
  setTile(decor, 7, 4, T.SIGNBOARD);
  setTile(decor, 14, 5, T.SIGNBOARD);

  // Warm gentle lanterns & subtle shopfront awnings
  setTile(overhead, 3, 1, T.AWNING_GREEN);
  setTile(overhead, 4, 1, T.AWNING_GREEN);
  setTile(overhead, 16, 1, T.AWNING_RED);
  setTile(overhead, 17, 1, T.AWNING_RED);
  setTile(overhead, 8, 6, T.LANTERN);
  setTile(overhead, 13, 6, T.LANTERN);
  setTile(overhead, 8, 11, T.LANTERN);
  setTile(overhead, 13, 11, T.LANTERN);

  const warps = [
    {
      x: 10, y: 0,
      targetMap: 'lychee_bay', targetX: 11, targetY: 13, targetDir: 'up',
      label: 'Lychee Bay', cantoLabel: '返荔枝灣涌',
    },
    {
      x: 11, y: 0,
      targetMap: 'lychee_bay', targetX: 12, targetY: 13, targetDir: 'up',
      label: 'Lychee Bay', cantoLabel: '返荔枝灣涌',
    },
  ];

  const solid = buildSolidGrid(width, height, ground, decor, warps);

  const signs = [
    {
      x: 7, y: 4,
      title: 'Brass Gourd Herbal Remedy Board',
      cantoTitle: '涼茶銅葫蘆招牌',
      lines: [
        line(
          ['Feeling ', w('jit_hei', 'heaty'), ' with a sore ', w('hau_lung', 'throat'), '? Drink ', w('loeng_caa', 'herbal tea'), ' — ', w('fu', 'bitter'), ' in taste, yet ', w('jau_haau', 'effective'), ' for ', w('gin_hong', 'health'), '!'],
          '熱氣喉嚨痛？飲碗涼茶，味道雖苦但對健康好有效！'
        ),
        line(
          ['Clue: ', w('ji_sang', 'doctors'), ' advise ', w('jam_do_di', 'drinking more'), ' ', w('seoi', 'water'), ' and getting ', w('jau_sik', 'rest'), ' to feel ', w('zing_san', 'refreshed'), '!'],
          '貼士：醫生叫你飲多啲水同休息，個人自然精神！'
        ),
      ],
      onComplete: [
        { type: 'setFlag', key: 'ch10_clue_herbs', value: true },
        { type: 'toast', title: 'Clue Found: Herbal Remedy Board', subtitle: '熱氣喉嚨痛 · 飲涼茶好有效', icon: '🔎' },
      ],
    },
    {
      x: 14, y: 5,
      title: 'Old Canton Snack Alley Board',
      cantoTitle: '西關小食牌',
      lines: [
        line(
          [w('san_sin', 'Fresh'), ' ', w('wan_tan_min', 'wonton noodles'), ', simmered ', w('tong', 'soup'), ', ', w('ceng_coi', 'greens'), ', and creamy ', w('soeng_pei_naai', 'double-skin milk pudding'), '!'],
          '新鮮雲吞麵、老火湯、青菜同香滑雙皮奶！'
        ),
      ],
    },
  ];

  const npcs = [
    {
      id: 'herbalist_fong',
      name: 'Herbalist Fong',
      cantoName: '方醫生',
      jyutpingName: 'fong1 ji1 sang1',
      style: 'herbalist_fong',
      x: 5, y: 5, dir: 'down',
      dialogues: [
        // Step 1: Lesson 10A (Herbal Tea & Five Flavors)
        {
          condition: { lessonNotDone: 'lesson_10a' },
          lines: [
            line(
              [w('nei_hou', 'Hello'), '! ', w('fun_jing', 'Welcome'), ' to Sai Kwan Herbal Tea Alley! ', w('ngo', 'I'), ' ', w('hai', 'am'), ' ', w('ji_sang', 'Dr.'), ' Fong.'],
              '你好！歡迎嚟到西關涼茶舖！我係方醫生。'
            ),
            line(
              ['Did ', w('po_po', 'Po-Po'), ' ever warn ', w('nei', 'you'), ' about getting ', w('jit_hei', 'heaty'), '? Let’s learn ', w('loeng_caa', 'herbal tea'), ' and flavors in Lesson 10A!'],
              '婆婆以前有冇話過你熱氣？喺第十課甲學涼茶同味道！',
              [
                {
                  label: 'Start Lesson 10A: Herbal Tea & Flavors (5 words)',
                  action: { type: 'startLesson', lessonId: 'lesson_10a' },
                },
                {
                  label: 'Let me smell the herbs first',
                  reply: line(
                    ['Take a deep breath of our brass herbal gourd!'],
                    '聞下我哋銅葫蘆嘅草本香氣！'
                  ),
                },
              ]
            ),
          ],
        },
        // Step 2a: Needs Herbal Remedy Board clue
        {
          condition: { lessonDone: 'lesson_10a', flagNotSet: 'ch10_clue_herbs', lessonNotDone: 'lesson_10b' },
          lines: [
            line(
              ['Before Lesson 10B, inspect the Brass Gourd Herbal Remedy Board just east of my counter!'],
              '學第十課乙之前，睇下我櫃枱東面塊涼茶銅葫蘆招牌！'
            ),
          ],
        },
        // Step 2b: Clue found -> Retryable check -> Lesson 10B
        {
          condition: { lessonDone: 'lesson_10a', flagSet: 'ch10_clue_herbs', lessonNotDone: 'lesson_10b' },
          lines: [
            line(
              ['You read the remedy board! Quick check: what flavor is traditional ', w('loeng_caa', 'herbal tea'), '?'],
              '你睇咗涼茶招牌啦！考下你：傳統涼茶係乜嘢味道？',
              [
                {
                  segments: [w('fu', 'Bitter'), '!'],
                  action: { type: 'startLesson', lessonId: 'lesson_10b' },
                },
                {
                  segments: [w('haam', 'Salty'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    ['Not ', w('haam', 'salty'), '! Traditional ', w('loeng_caa', 'herbal tea'), ' tastes ', w('fu', 'bitter'), '!'],
                    '唔係鹹呀！傳統涼茶味道係「苦」！'
                  ),
                },
              ]
            ),
          ],
        },
        // Step 3 reminder: Visit Snack Boss for 10C & milk_pudding_box
        {
          condition: { lessonDone: 'lesson_10b', lessonNotDone: 'lesson_10c' },
          lines: [
            line(
              ['After bitter tea, treat yourself! Visit the Snack Boss across the alley for wonton noodles and milk pudding in Lesson 10C!'],
              '飲完苦茶要食甜品！去對面搵小食檔老闆食雲吞麵同雙皮奶，學第十課丙！'
            ),
          ],
        },
        // Step 4: Deliver Double-Skin Milk Box (milk_pudding_box) & Lesson 10D!
        {
          condition: { lessonDone: 'lesson_10c', lessonNotDone: 'lesson_10d' },
          lines: [
            line(
              ['You brought me a ', w('soeng_pei_naai', 'double-skin milk pudding'), ' box — ', w('do_ze', 'thank you'), '! Quick check: which dish is ', w('wan_tan_min', 'wonton noodles'), '?'],
              '你帶咗盒雙皮奶俾我，多謝！考下你：邊款係廣州招牌雲吞麵？',
              [
                {
                  segments: [w('wan_tan_min', 'Wonton noodles'), '! (Deliver Dessert Box & Start 10D)'],
                  action: [
                    { type: 'takeItem', itemId: 'milk_pudding_box' },
                    { type: 'setFlag', key: 'ch10_tea_delivered', value: true },
                    { type: 'startLesson', lessonId: 'lesson_10d' },
                  ],
                },
                {
                  segments: [w('ceng_coi', 'Green vegetables'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    [w('ceng_coi', 'Green vegetables'), ' are healthy greens! Try ', w('wan_tan_min', 'wonton noodles'), '!'],
                    '青菜係蔬菜呀！試下揀「雲吞麵」！'
                  ),
                },
              ]
            ),
          ],
        },
        {
          condition: { lessonDone: 'lesson_10d', flagNotSet: 'ch10_tea_delivered' },
          lines: [
            line(
              [w('do_ze', 'Thank you'), ' for the ', w('soeng_pei_naai', 'double-skin milk pudding'), '! Ready for the Herbal Tea Chop Trial!'],
              '多謝你嘅雙皮奶！而家準備好涼茶印章試煉啦！'
            ),
          ],
          onComplete: [
            { type: 'takeItem', itemId: 'milk_pudding_box' },
            { type: 'setFlag', key: 'ch10_tea_delivered', value: true },
          ],
        },
        // Step 5: Chop Trial 10!
        {
          condition: {
            allLessonsDone: ['lesson_10a', 'lesson_10b', 'lesson_10c', 'lesson_10d'],
            trialNotDone: 'trial_10',
          },
          lines: [
            line(
              ['Pass my Herbal Tea Chop Trial to earn the Herbal Tea Seal and a Five-Flower Herbal Tea Pack for ', w('po_po', 'Po-Po'), '!'],
              '通過我嘅涼茶印章試煉就可以攞到涼茶印同五花茶包俾婆婆！',
              [
                {
                  label: 'Start Herbal Alley Chop Trial! (涼茶印)',
                  action: { type: 'startChopTrial', trialId: 'trial_10' },
                },
                {
                  label: 'Review CantoDex first',
                  action: { type: 'openCantoDex' },
                },
              ]
            ),
          ],
        },
        // Post-trial
        {
          lines: [
            line(
              ['Stay ', w('gin_hong', 'healthy'), ' and ', w('zing_san', 'energetic'), '! Climb misty Baiyun Mountain from Yuexiu Hill next!'],
              '保持健康同精神！下一站由越秀山出發去白雲山！',
              [
                {
                  label: 'Rematch Herbal Alley Chop Trial',
                  action: { type: 'startChopTrial', trialId: 'trial_10' },
                },
                {
                  label: 'Quiz Chapter 10 Health & Snacks',
                  action: {
                    type: 'openSmartTest',
                    focusWordIds: ['loeng_caa', 'jit_hei', 'fu', 'hau_lung', 'tung', 'jau_sik', 'wan_tan_min', 'soeng_pei_naai', 'gin_hong', 'zing_san'],
                  },
                },
                {
                  segments: [w('do_ze', 'Thank you'), ', Dr. Fong! ', w('zoi_gin', 'Goodbye'), '!'],
                  reply: line(
                    [w('zoi_gin', 'Goodbye'), '! Remember to ', w('jam_do_di', 'drink more'), ' ', w('seoi', 'water'), '!'],
                    '再見！記得飲多啲水！'
                  ),
                },
              ]
            ),
          ],
        },
      ],
    },
    {
      id: 'snack_boss',
      name: 'Snack Boss',
      cantoName: '小食檔老闆',
      jyutpingName: 'siu2 sik6 dong3 lou5 baan2',
      style: 'diner_uncle',
      x: 16, y: 5, dir: 'down',
      dialogues: [
        // Step 3: Retryable health/body check + give milk_pudding_box + Lesson 10C!
        {
          condition: { lessonDone: 'lesson_10b', lessonNotDone: 'lesson_10c' },
          lines: [
            line(
              [w('nei_hou', 'Hello'), '! Fresh ', w('wan_tan_min', 'wonton noodles'), ' and ', w('soeng_pei_naai', 'double-skin milk pudding'), '! Quick check: which phrase means "get some ', w('jau_sik', 'rest'), '"?'],
              '你好！新鮮雲吞麵同雙皮奶！考下你：邊個詞語代表休息？',
              [
                {
                  segments: [w('jau_sik', 'Rest'), '! (Take Milk Pudding Box & Start 10C)'],
                  action: [
                    { type: 'setFlag', key: 'ch10_noodle_checked', value: true },
                    { type: 'giveItem', itemId: 'milk_pudding_box' },
                    { type: 'startLesson', lessonId: 'lesson_10c' },
                  ],
                },
                {
                  segments: [w('tung', 'Hurt / ache'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    [w('tung', 'Hurt'), ' means pain! Try ', w('jau_sik', 'rest'), '!'],
                    '痛係唔舒服呀！試下揀「休息」！'
                  ),
                },
              ]
            ),
          ],
        },
        {
          condition: { lessonDone: 'lesson_10c', flagNotSet: 'ch10_noodle_checked' },
          lines: [
            line(
              ['Please bring this Double-Skin Milk Pudding Box across the alley to Dr. Fong for Lesson 10D!'],
              '唔該幫手送呢盒雙皮奶去對面俾方醫師學第十課丁！'
            ),
          ],
          onComplete: [
            { type: 'setFlag', key: 'ch10_noodle_checked', value: true },
            { type: 'giveItem', itemId: 'milk_pudding_box' },
          ],
        },
        {
          lines: [
            line(
              [w('san_sin', 'Fresh'), ' ', w('wan_tan_min', 'wonton noodles'), ' with hot ', w('tong', 'soup'), ' and sweet ', w('soeng_pei_naai', 'double-skin milk pudding'), ' — ', w('hou_zeng', 'awesome'), '!'],
              '新鮮雲吞麵配熱湯同甜雙皮奶，好正！'
            ),
          ],
        },
      ],
    },
  ];

  return {
    id: 'herbal_alley',
    name: 'Old Canton Herbal Tea Alley',
    cantoName: '西關涼茶舖',
    jyutpingName: 'sai1 gwaan1 loeng4 caa4 pou3',
    district: 'Liwan · Herbal Alley',
    bgm: 'canal',
    width,
    height,
    spawn: { x: 10, y: 2, dir: 'down' },
    ground,
    decor,
    overhead,
    solid,
    warps,
    signs,
    npcs,
  };
}
