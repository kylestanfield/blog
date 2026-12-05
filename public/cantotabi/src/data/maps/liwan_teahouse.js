// src/data/maps/liwan_teahouse.js
// Chapter 5: Liwan Grand Dim Sum Tea House (荔灣大茶樓) — 4-beat Wagotabi progression
// (Dim Sum Card + Lesson 5A -> Etiquette Clue + 5B -> Waiter Ming + 5C -> Granny Ling + Family Photo + 5D -> Chop Trial 5)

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

export function createLiwanTeahouse() {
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
  setTile(ground, 19, 7, T.WARP_MAT);
  setTile(ground, 19, 8, T.WARP_MAT);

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

  setTile(decor, 17, 5, T.DIMSUM_CART);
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
    {
      x: 19, y: 7,
      targetMap: 'lychee_bay', targetX: 2, targetY: 7, targetDir: 'right',
      label: 'Lychee Bay Canal', cantoLabel: '荔枝灣涌',
    },
    {
      x: 19, y: 8,
      targetMap: 'lychee_bay', targetX: 2, targetY: 8, targetDir: 'right',
      label: 'Lychee Bay Canal', cantoLabel: '荔枝灣涌',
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
          ['During ', w('gwong_zau', 'Guangzhou'), ' ', w('jam_caa', 'yum cha'), ', when someone pours ', w('caa', 'tea'), ', tap two fingers lightly on the table to mean ', w('m_goi', 'thank you'), '!'],
          '廣州飲茶斟茶嗰陣，用兩隻手指輕敲枱面代表唔該！'
        ),
      ],
      onComplete: [
        { type: 'setFlag', key: 'ch5_clue_etiquette', value: true },
        { type: 'toast', title: 'Clue Found: Yum Cha Etiquette', subtitle: '兩隻手指輕敲枱面 = 唔該', icon: '🔎' },
      ],
    },
    {
      x: 13, y: 3,
      title: 'Steaming Dim Sum Cart',
      cantoTitle: '點心手推車',
      lines: [
        line(
          ['Fresh ', w('dim_sam', 'dim sum'), ' out of the steamer: ', w('haa_gaau', 'har gow'), ', ', w('siu_maai', 'siu mai'), ', ', w('caa_siu_baau', 'char siu bao'), ', and ', w('daan_taat', 'egg tarts'), '!'],
          '新鮮出爐點心：蝦餃、燒賣、叉燒包同蛋撻！'
        ),
      ],
    },
    {
      x: 4, y: 5,
      title: 'One Cup, Two Dishes Table',
      cantoTitle: '一盅兩件圓枱',
      lines: [
        line(
          [w('sik', 'Eat'), ' ', w('haa_gaau', 'har gow'), ' and ', w('jam_caa', 'have yum cha'), ' — ', w('hou_zeng', 'so awesome'), w('aa', '!')],
          '食蝦餃、飲茶，好正呀！'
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
        // Step 1: Give Dim Sum Card + Lesson 5A
        {
          condition: { lessonNotDone: 'lesson_5a' },
          lines: [
            line(
              [w('nei_hou', 'Hello'), '! I heard ', w('nei', 'you'), ' always went for Sunday ', w('jam_caa', 'yum cha'), ' in San Gabriel — try real Liwan ', w('dim_sam', 'dim sum'), w('laa', '!')],
              '你好！聽講你星期日成日喺聖蓋博飲茶，試下真正荔灣點心啦！'
            ),
            line(
              ['Take this Dim Sum Stamp Card and ', w('hok', 'learn'), ' the classic ', w('dim_sam', 'dim sum'), ' favorites in Lesson 5A!'],
              '拎好呢張點心卡，喺第五課甲學經典點心啦！',
              [
                {
                  label: 'Take Dim Sum Card & Start Lesson 5A (5 words)',
                  action: [
                    { type: 'giveItem', itemId: 'dim_sum_card' },
                    { type: 'startLesson', lessonId: 'lesson_5a' },
                  ],
                },
                {
                  label: 'Let me admire the dim sum carts first',
                  reply: line(
                    ['The ', w('dim_sam', 'dim sum'), ' is piping hot waiting for ', w('nei', 'you'), w('aa', '!')],
                    '點心熱辣辣等你呀！'
                  ),
                },
              ]
            ),
          ],
        },
        // Step 2a: Needs Etiquette Clue
        {
          condition: { lessonDone: 'lesson_5a', flagNotSet: 'ch5_clue_etiquette', lessonNotDone: 'lesson_5b' },
          lines: [
            line(
              ['Before Lesson 5B, walk over to the left wall and read our Canton Yum Cha Etiquette sign!'],
              '學第五課乙之前，去左邊睇下廣府飲茶文化牌！'
            ),
          ],
          onComplete: [{ type: 'giveItem', itemId: 'dim_sum_card' }],
        },
        // Step 2b: Clue found -> Retryable etiquette check -> Lesson 5B
        {
          condition: { lessonDone: 'lesson_5a', flagSet: 'ch5_clue_etiquette', lessonNotDone: 'lesson_5b' },
          lines: [
            line(
              ['You read our etiquette sign! Quick check: tapping two fingers when someone pours ', w('caa', 'tea'), ' means what?'],
              '你睇咗飲茶文化牌啦！考下你：斟茶嗰陣敲枱面代表乜嘢？',
              [
                {
                  segments: [w('m_goi', 'Thank you'), '!'],
                  action: { type: 'startLesson', lessonId: 'lesson_5b' },
                },
                {
                  segments: [w('maai_daan', 'Check, please'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    ['Not ', w('maai_daan', 'check please'), ' — we just started! Tapping two fingers means ', w('m_goi', 'thank you'), '!'],
                    '未食完唔係埋單呀！兩隻手指敲枱面係代表「唔該」！'
                  ),
                },
              ]
            ),
          ],
        },
        // Step 3 reminder: Order from Tea Waiter for 5C
        {
          condition: { lessonDone: 'lesson_5b', lessonNotDone: 'lesson_5c' },
          lines: [
            line(
              ['Show your Dim Sum Card to Waiter Ming by the dim sum cart to order and learn Lesson 5C!'],
              '拎張點心卡去搵推車仔嘅茶樓夥計落單，順便學第五課丙！'
            ),
          ],
        },
        // Step 4a reminder: Share tea with Auntie Lin
        {
          condition: { lessonDone: 'lesson_5c', flagNotSet: 'ch5_granny_tea', lessonNotDone: 'lesson_5d' },
          lines: [
            line(
              ['Auntie Lin at the southeast table knew your grandparents! Go share ', w('caa', 'tea'), ' with her, then return to me for Lesson 5D!'],
              '東南面圓枱嘅蓮姨識你公公婆婆！去同佢飲杯茶，再返嚟學第五課丁！'
            ),
          ],
        },
        // Step 4b: Granny tea done -> Lesson 5D
        {
          condition: { lessonDone: 'lesson_5c', flagSet: 'ch5_granny_tea', lessonNotDone: 'lesson_5d' },
          lines: [
            line(
              ['Auntie Lin gave ', w('nei', 'you'), ' your grandparents’ vintage photo! Ready for Lesson 5D to master completed action and warm Cantonese particles?'],
              '蓮姨送咗張公公婆婆嘅舊相俾你！準備好學第五課丁「咗」同語氣助詞未？',
              [
                {
                  label: 'Start Lesson 5D: Particles & Completed Action (5 words + Grammar)',
                  action: { type: 'startLesson', lessonId: 'lesson_5d' },
                },
              ]
            ),
          ],
        },
        // Step 5: Chop Trial 5!
        {
          condition: {
            allLessonsDone: ['lesson_5a', 'lesson_5b', 'lesson_5c', 'lesson_5d'],
            trialNotDone: 'trial_5',
          },
          lines: [
            line(
              ['You sound just like family at the tea table! Pass my Liwan Chop Trial to earn the Liwan Dim Sum Stamp and an Aged Pu-erh Tea Tin for ', w('po_po', 'Po-Po'), '!'],
              '你講廣東話好似屋企人咁親切！通過我嘅荔灣印章試煉就送荔灣點心印同陳年普洱茶葉罐俾婆婆！',
              [
                {
                  label: 'Start Liwan Yum Cha Chop Trial! (荔灣點心印)',
                  action: { type: 'startChopTrial', trialId: 'trial_5' },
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
              [w('sik', 'Eat'), ' ', w('caa_siu_baau', 'char siu bao'), ' and ', w('jam_caa', 'have yum cha'), w('laa', '!'), ' Take the north exit at Gongyuanqian ', w('dei_tit', 'Metro'), ' up to Yuexiu Hill next!'],
              '食叉燒包、飲茶啦！下一站去公園前地鐵站北面出口上越秀山！',
              [
                {
                  label: 'Rematch Liwan Yum Cha Chop Trial',
                  action: { type: 'startChopTrial', trialId: 'trial_5' },
                },
                {
                  label: 'Quiz Chapter 5 Dim Sum & Particles',
                  action: {
                    type: 'openSmartTest',
                    focusWordIds: ['dim_sam', 'haa_gaau', 'siu_maai', 'caa_siu_baau', 'daan_taat', 'fung_zaau', 'zo_done', 'aa', 'laa', 'maa'],
                  },
                },
                {
                  segments: [w('hou_mei', 'Delicious'), w('aa', '!'), ' ', w('do_ze', 'Thank you'), ' Chef Keung!'],
                  reply: line(
                    ['Come back for ', w('jam_caa', 'yum cha'), ' anytime', w('aa', '!')],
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
        // Step 3: Retryable Dim Sum Card order check + Lesson 5C
        {
          condition: { lessonDone: 'lesson_5b', lessonNotDone: 'lesson_5c' },
          lines: [
            line(
              ['Fresh ', w('haa_gaau', 'har gow'), ', ', w('siu_maai', 'siu mai'), ', ', w('daan_taat', 'egg tarts'), ', and ', w('fung_zaau', 'phoenix claws'), '! Which ', w('dim_sam', 'dim sum'), ' do ', w('nei', 'you'), ' ', w('zung_ji', 'like'), ' ', w('sik', 'eating'), '?'],
              '新鮮蝦餃、燒賣、蛋撻同鳳爪！你鍾意食邊款點心？',
              [
                {
                  segments: [w('ngo', 'I'), ' ', w('zung_ji', 'like'), ' ', w('sik', 'eating'), ' ', w('haa_gaau', 'har gow'), '! (Stamp Dim Sum Card)'],
                  action: [
                    { type: 'setFlag', key: 'ch5_waiter_ordered', value: true },
                    { type: 'startLesson', lessonId: 'lesson_5c' },
                  ],
                },
                {
                  segments: [w('ngo', 'I'), ' ', w('m_zung_ji', 'don’t like'), ' ', w('dim_sam', 'dim sum'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    ['Haha, no way! You came all the way to Liwan — try telling me what you ', w('zung_ji', 'like'), ' ', w('sik', 'eating'), '!'],
                    '哈哈唔會掛！嚟到荔灣大茶樓，話我知你鍾意食乜嘢！'
                  ),
                },
              ]
            ),
          ],
        },
        {
          condition: { lessonDone: 'lesson_5c', flagNotSet: 'ch5_waiter_ordered' },
          lines: [
            line(
              ['Stamped your Dim Sum Card! ', w('maan_maan_sik', 'Enjoy your meal'), w('aa', '!')],
              '幫你喺點心卡蓋咗印啦！慢慢食呀！'
            ),
          ],
          onComplete: [{ type: 'setFlag', key: 'ch5_waiter_ordered', value: true }],
        },
        {
          lines: [
            line(
              ['Fresh ', w('haa_gaau', 'har gow'), '! Piping hot ', w('siu_maai', 'siu mai'), '! ', w('caa_siu_baau', 'Char siu bao'), '!'],
              '新鮮蝦餃！熱辣辣燒賣！叉燒包！'
            ),
            line(
              [w('maan_maan_sik', 'Enjoy your meal'), ' ', w('jat_cai', 'together'), w('laa', '!')],
              '一齊慢慢食啦！'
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
        // Step 4: Retryable yum cha chat + give Grandparents' Vintage Photo!
        {
          condition: { lessonDone: 'lesson_5c', flagNotSet: 'ch5_granny_tea' },
          lines: [
            line(
              ['Oh! Are ', w('nei', 'you'), ' ', w('po_po', 'Po-Po'), '’s granddaughter from the 626? Have ', w('nei', 'you'), ' ', w('sik', 'eaten'), ' ', w('dim_sam', 'dim sum'), ' ', w('mei', 'yet'), '?'],
              '哎呀！你係六二六婆婆個孫女呀？你食咗點心未呀？',
              [
                {
                  segments: [w('sik', 'Ate'), ' ', w('zo_done', 'already'), '! ', w('hou_zeng', 'So awesome'), '!'],
                  action: [
                    { type: 'setFlag', key: 'ch5_granny_tea', value: true },
                    { type: 'giveItem', itemId: 'family_photo' },
                  ],
                  reply: line(
                    ['Wonderful! Take this vintage photo of your grandparents at Yuexiu Hill — bring it up to Grandmaster Wong after Lesson 5D!'],
                    '好乖呀！呢張你公公婆婆以前喺越秀山影嘅舊相送俾你，學完第五課丁帶上山見黃師父！'
                  ),
                },
                {
                  segments: [w('ngo', 'I'), ' ', w('m_zung_ji', 'don’t like'), ' ', w('caa', 'tea'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    ['Haha, Auntie Lin was asking if you ', w('sik', 'ate'), ' yet! Try answering "', w('sik', 'ate'), ' ', w('zo_done', 'already'), '"!'],
                    '哈哈，蓮姨問你食咗未呀！試下答「食咗」！'
                  ),
                },
              ]
            ),
          ],
        },
        {
          lines: [
            line(
              [w('ngo', 'I'), ' ', w('zung_ji', 'like'), ' ', w('jam_caa', 'having yum cha'), ' slowly with ', w('pang_jau', 'friends'), w('aa', '!'), ' ', w('ngo', 'I'), ' ', w('m_zung_ji', 'don’t like'), ' rushing!'],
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
