// src/data/maps/beijing_road.js
// Chapter 7: Beijing Road Ancient Street (北京路步行街) — 4-beat Wagotabi progression
// (Lesson 7A -> Millennia Road Clue + ancient_rubbing + 7B -> Bookshop Lok + 7C -> Deliver Rubbing + 7D -> Chop Trial 7)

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

export function createBeijingRoad() {
  const width = 22;
  const height = 16;
  const ground = createLayer(width, height, T.COBBLESTONE);
  const decor = createLayer(width, height, null);
  const overhead = createLayer(width, height, null);

  // Historic Qilou bookshop & heritage facades framing north, east, west & south
  fillRect(ground, 0, 0, 22, 2, T.QILOU_WALL);
  fillRect(ground, 0, 14, 22, 2, T.QILOU_WALL);
  fillRect(ground, 0, 2, 1, 12, T.QILOU_WALL);
  fillRect(ground, 21, 2, 1, 12, T.QILOU_WALL);

  // North exit back to Guangzhou Metro Gongyuanqian (x=10..11, y=0..1)
  fillRect(ground, 10, 0, 2, 2, T.COBBLESTONE);

  // Iconic Beijing Road glass-encased Song/Ming Millennium Ancient Road down the middle!
  fillRect(ground, 9, 4, 4, 8, T.ANCIENT_ROAD);
  // Warm brick pedestrian walkways flanking the ancient road
  fillRect(ground, 1, 2, 8, 12, T.SIDEWALK);
  fillRect(ground, 13, 2, 8, 12, T.SIDEWALK);

  // Historic bookshop alcove on the west sidewalk & reading nooks
  setTile(decor, 2, 2, T.BOOKSHELF);
  setTile(decor, 3, 2, T.BOOKSHELF);
  setTile(decor, 4, 2, T.BOOKSHELF);
  setTile(decor, 17, 2, T.BOOKSHELF);
  setTile(decor, 18, 2, T.BOOKSHELF);
  setTile(decor, 19, 2, T.BOOKSHELF);

  setTile(decor, 2, 7, T.BENCH);
  setTile(decor, 19, 7, T.BENCH);
  setTile(decor, 2, 12, T.PLANTER);
  setTile(decor, 19, 12, T.PLANTER);
  setTile(decor, 7, 3, T.STREET_LAMP);
  setTile(decor, 14, 3, T.STREET_LAMP);
  setTile(decor, 7, 11, T.STREET_LAMP);
  setTile(decor, 14, 11, T.STREET_LAMP);

  // Inspectable Millennium Ancient Road plaque & bookshop signs
  setTile(decor, 8, 6, T.SIGNBOARD);
  setTile(decor, 14, 6, T.SIGNBOARD);
  setTile(decor, 6, 2, T.MENU_BOARD);

  // Warm overhead Lingnan lanterns & subtle heritage signage
  setTile(overhead, 5, 1, T.AWNING_RED);
  setTile(overhead, 6, 1, T.AWNING_RED);
  setTile(overhead, 15, 1, T.AWNING_GREEN);
  setTile(overhead, 16, 1, T.AWNING_GREEN);
  setTile(overhead, 9, 3, T.LANTERN);
  setTile(overhead, 12, 3, T.LANTERN);
  setTile(overhead, 9, 12, T.LANTERN);
  setTile(overhead, 12, 12, T.LANTERN);

  const warps = [
    {
      x: 10, y: 0,
      targetMap: 'guangzhou_metro', targetX: 10, targetY: 12, targetDir: 'up',
      label: 'Guangzhou Metro', cantoLabel: '返廣州地鐵站',
    },
    {
      x: 11, y: 0,
      targetMap: 'guangzhou_metro', targetX: 11, targetY: 12, targetDir: 'up',
      label: 'Guangzhou Metro', cantoLabel: '返廣州地鐵站',
    },
  ];

  const solid = buildSolidGrid(width, height, ground, decor, warps);

  const signs = [
    {
      x: 8, y: 6,
      title: 'Millennium Ancient Road Display',
      cantoTitle: '千年古道玻璃遺址',
      lines: [
        line(
          ['Beneath this glass lies ', w('gwong_zau', 'Guangzhou'), '’s ', w('cin_nin', 'thousand-year'), ' stone road with Song and Ming dynasty ', w('lik_si', 'history'), '!'],
          '玻璃下面係廣州千年石板路，充滿宋代同明代歷史！'
        ),
        line(
          ['Clue: ', w('gei_dak', 'remember'), ' that ', w('zi', 'characters'), ' and ', w('gu_si', 'stories'), ' preserve ', w('cin_nin', 'a thousand years'), ' of ', w('lik_si', 'history'), '!'],
          '貼士：記得文字同故事保存咗千年歷史！'
        ),
      ],
      onComplete: [
        { type: 'setFlag', key: 'ch7_clue_road', value: true },
        { type: 'toast', title: 'Clue Found: Millennium Road', subtitle: '廣州千年歷史古道', icon: '🔎' },
      ],
    },
    {
      x: 14, y: 6,
      title: 'Beijing Road Family Note',
      cantoTitle: '北京路書局告示',
      lines: [
        line(
          [w('tai', 'Read'), ' a ', w('syu', 'book'), ', ', w('se', 'write'), ' a ', w('zi', 'character'), ', and ', w('man_ask', 'ask'), ' about its ', w('ji_si', 'meaning'), ' — every ', w('man_tai', 'question'), ' brings ', w('ming_baak', 'understanding'), '!'],
          '睇書、寫字、問意思，每個問題都會帶嚟明白！'
        ),
      ],
    },
    {
      x: 6, y: 2,
      title: 'Old Canton Bookshop Sign',
      cantoTitle: '古道書局招牌',
      lines: [
        line(
          ['Old Canton Bookshop: ', w('gwong_dung_waa', 'Cantonese'), ' dictionaries, ', w('lik_si', 'history'), ' ', w('syu', 'books'), ', and vintage ', w('soeng', 'photos'), '!'],
          '古道書局：廣東話字典、歷史書同舊相！'
        ),
      ],
    },
  ];

  const npcs = [
    {
      id: 'scholar_chan',
      name: 'Scholar Chan',
      cantoName: '陳師傅',
      jyutpingName: 'can4 si1 fu2',
      style: 'scholar_chan',
      x: 11, y: 3, dir: 'down',
      dialogues: [
        // Step 1: Lesson 7A (Family Tree)
        {
          condition: { lessonNotDone: 'lesson_7a' },
          lines: [
            line(
              [w('nei_hou', 'Hello'), '! ', w('fun_jing', 'Welcome'), ' to Beijing Road’s ', w('cin_nin', 'thousand-year'), ' ancient street! ', w('ngo', 'I'), ' ', w('hai', 'am'), ' Scholar Chan.'],
              '你好！歡迎嚟到北京路千年古道！我係陳師傅。'
            ),
            line(
              ['Let’s start Chapter 7 with Lesson 7A — ', w('aa_baa', 'Dad'), ', ', w('aa_maa', 'Mom'), ', ', w('gung_gung', 'Grandpa'), ', ', w('sai_lou', 'younger brother'), ', and ', w('gaa_ze', 'older sister'), '!'],
              '一齊開始第七課甲：阿爸、阿媽、公公、細佬同家姐！',
              [
                {
                  label: 'Start Lesson 7A: Family Tree (5 words)',
                  action: { type: 'startLesson', lessonId: 'lesson_7a' },
                },
                {
                  label: 'Let me walk the ancient road first',
                  reply: line(
                    ['Take your time exploring the ', w('cin_nin', 'thousand-year'), ' stone road!'],
                    '慢慢行下呢條千年石板古道！'
                  ),
                },
              ]
            ),
          ],
        },
        // Step 2a: Needs Ancient Road clue
        {
          condition: { lessonDone: 'lesson_7a', flagNotSet: 'ch7_clue_road', lessonNotDone: 'lesson_7b' },
          lines: [
            line(
              ['Before Lesson 7B, walk south to inspect the Millennium Ancient Road glass display plaque!'],
              '學第七課乙之前，行去南面睇下千年古道玻璃遺址告示牌！'
            ),
          ],
        },
        // Step 2b: Clue found -> Retryable check -> Lesson 7B
        {
          condition: { lessonDone: 'lesson_7a', flagSet: 'ch7_clue_road', lessonNotDone: 'lesson_7b' },
          lines: [
            line(
              ['You inspected the Millennium Road! Quick check: how many years of ', w('lik_si', 'history'), ' lie beneath this glass road?'],
              '你睇咗千年古道啦！考下你：玻璃下面有幾多年歷史？',
              [
                {
                  segments: [w('cin_nin', 'A thousand years'), '!'],
                  action: { type: 'startLesson', lessonId: 'lesson_7b' },
                },
                {
                  segments: [w('sap', 'Ten'), ' years!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    ['Far older than ', w('sap', 'ten'), ' years! Check the plaque: it is ', w('cin_nin', 'a thousand years'), ' old!'],
                    '唔止十年呀！睇下告示牌：係千年古道！'
                  ),
                },
              ]
            ),
          ],
        },
        // Step 3 reminder: Visit Lok at the bookshop for 7C & ancient_rubbing
        {
          condition: { lessonDone: 'lesson_7b', lessonNotDone: 'lesson_7c' },
          lines: [
            line(
              ['Student Lok is browsing our historic bookshop on the west side! Go practice asking questions with him for Lesson 7C!'],
              '樂仔喺西面古道書局睇書！去搵佢練習問問題，順便學第七課丙！'
            ),
          ],
        },
        // Step 4: Deliver ancient_rubbing & start Lesson 7D!
        {
          condition: { lessonDone: 'lesson_7c', lessonNotDone: 'lesson_7d' },
          lines: [
            line(
              ['You brought the Millennium Road Rubbing from the bookshop! Quick check: which verb means "to ', w('bong', 'help'), '" someone?'],
              '你帶咗古道拓片返嚟啦！考下你：邊個字代表幫人？',
              [
                {
                  segments: [w('bong', 'To help'), '! (Deliver Road Rubbing & Start 7D)'],
                  action: [
                    { type: 'takeItem', itemId: 'ancient_rubbing' },
                    { type: 'setFlag', key: 'ch7_letter_read', value: true },
                    { type: 'startLesson', lessonId: 'lesson_7d' },
                  ],
                },
                {
                  segments: [w('se', 'To write'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    [w('se', 'Write'), ' is for characters! Try ', w('bong', 'help'), '!'],
                    '寫係寫字㗎！試下揀「幫」！'
                  ),
                },
              ]
            ),
          ],
        },
        {
          condition: { lessonDone: 'lesson_7d', flagNotSet: 'ch7_letter_read' },
          lines: [
            line(
              [w('do_ze', 'Thank you'), ' for sharing your ', w('gu_si', 'stories'), ' and rubbing! Now you are ready for the Chop Trial!'],
              '多謝你分享故事同拓片！而家你準備好接受印章試煉啦！'
            ),
          ],
          onComplete: [
            { type: 'takeItem', itemId: 'ancient_rubbing' },
            { type: 'setFlag', key: 'ch7_letter_read', value: true },
          ],
        },
        // Step 5: Chop Trial 7!
        {
          condition: {
            allLessonsDone: ['lesson_7a', 'lesson_7b', 'lesson_7c', 'lesson_7d'],
            trialNotDone: 'trial_7',
          },
          lines: [
            line(
              ['Pass my Ancient Road Chop Trial to earn the Ancient Road Seal and a Pocket Canton Glossary!'],
              '通過我嘅古道印章試煉就可以攞到古道印同袖珍廣州字典！',
              [
                {
                  label: 'Start Beijing Road Chop Trial! (古道印)',
                  action: { type: 'startChopTrial', trialId: 'trial_7' },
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
              [w('gei_dak', 'Remember'), ' to ', w('tai', 'read'), ' ', w('syu', 'books'), ' and call ', w('aa_baa', 'Dad'), ' and ', w('aa_maa', 'Mom'), ' on the ', w('din_waa', 'phone'), '! Visit Chen Clan Ancestral Hall next!'],
              '記得睇書同打電話俾阿爸阿媽！下一站去陳家祠！',
              [
                {
                  label: 'Rematch Beijing Road Chop Trial',
                  action: { type: 'startChopTrial', trialId: 'trial_7' },
                },
                {
                  label: 'Quiz Chapter 7 Family & History Words',
                  action: {
                    type: 'openSmartTest',
                    focusWordIds: ['aa_baa', 'aa_maa', 'gung_gung', 'syu', 'tai', 'zi', 'ming_baak', 'bong', 'lik_si', 'gei_dak'],
                  },
                },
                {
                  segments: [w('do_ze', 'Thank you'), ', Scholar Chan! ', w('zoi_gin', 'Goodbye'), '!'],
                  reply: line(
                    [w('zoi_gin', 'Goodbye'), '! May ', w('lik_si', 'history'), ' guide ', w('nei', 'you'), '!'],
                    '再見！願歷史照亮你嘅路！'
                  ),
                },
              ]
            ),
          ],
        },
      ],
    },
    {
      id: 'student_lok_beijing',
      name: 'Student Lok',
      cantoName: '樂仔',
      jyutpingName: 'lok6 zai2',
      style: 'student_lok',
      x: 4, y: 4, dir: 'down',
      dialogues: [
        // Step 3: Retryable Bookshop check + give ancient_rubbing + Lesson 7C!
        {
          condition: { lessonDone: 'lesson_7b', lessonNotDone: 'lesson_7c' },
          lines: [
            line(
              [w('nei_hou', 'Hello'), '! ', w('ngo', 'I'), ' am ', w('tai', 'reading'), ' a ', w('gwong_zau', 'Guangzhou'), ' ', w('syu', 'book'), ' here! Quick check: what word means "to ', w('tai', 'read / look at'), '" a ', w('syu', 'book'), '?'],
              '你好！我喺度睇廣州書！考下你：睇書嘅動詞係邊個字？',
              [
                {
                  segments: [w('tai', 'Read / look'), '! (Take Road Rubbing & Start 7C)'],
                  action: [
                    { type: 'setFlag', key: 'ch7_bookshop_checked', value: true },
                    { type: 'giveItem', itemId: 'ancient_rubbing' },
                    { type: 'startLesson', lessonId: 'lesson_7c' },
                  ],
                },
                {
                  segments: [w('sik', 'Eat'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    ['Haha, we don’t ', w('sik', 'eat'), ' ', w('syu', 'books'), '! Try ', w('tai', 'read / look'), '!'],
                    '哈哈，我哋唔會食書㗎！試下揀「睇」！'
                  ),
                },
              ]
            ),
          ],
        },
        {
          condition: { lessonDone: 'lesson_7c', flagNotSet: 'ch7_bookshop_checked' },
          lines: [
            line(
              ['Take this Millennium Road Rubbing back to Scholar Chan for Lesson 7D!'],
              '帶張千年古道拓片返去俾陳師傅學第七課丁！'
            ),
          ],
          onComplete: [
            { type: 'setFlag', key: 'ch7_bookshop_checked', value: true },
            { type: 'giveItem', itemId: 'ancient_rubbing' },
          ],
        },
        {
          lines: [
            line(
              ['Reading ', w('gwong_zau', 'Guangzhou'), ' ', w('gu_si', 'stories'), ' in ', w('gwong_dung_waa', 'Cantonese'), ' helps ', w('ngo', 'me'), ' ', w('ming_baak', 'understand'), ' so much ', w('lik_si', 'history'), '!'],
              '用廣東話睇廣州故事令我明白好多歷史！'
            ),
          ],
        },
      ],
    },
  ];

  return {
    id: 'beijing_road',
    name: 'Beijing Road Ancient Street',
    cantoName: '北京路步行街',
    jyutpingName: 'bak1 ging1 lou6 bou6 haang4 gaai1',
    district: 'Yuexiu · Beijing Road',
    bgm: 'ancient',
    width,
    height,
    spawn: { x: 11, y: 2, dir: 'down' },
    ground,
    decor,
    overhead,
    solid,
    warps,
    signs,
    npcs,
  };
}
