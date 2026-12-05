// src/data/maps/sai_kwan_bistro.js
// Chapter 2: Sai Kwan Old Canton Bistro (西關食肆) — 4-beat Wagotabi progression
// (Lesson 2A -> Bistro Menu Clue + 2B -> Barista Sisi + Order Tray + 2C -> Deliver to Uncle Hung + 2D -> Chop Trial 2)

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

export function createSaiKwanBistro() {
  const width = 20;
  const height = 15;
  const ground = createLayer(width, height, T.CHECKER_FLOOR);
  const decor = createLayer(width, height, null);
  const overhead = createLayer(width, height, null);

  // Calm warm Lingnan wood-and-plaster perimeter walls
  fillRect(ground, 0, 0, 20, 2, T.BISTRO_WALL);
  fillRect(ground, 0, 0, 1, 15, T.BISTRO_WALL);
  fillRect(ground, 19, 0, 1, 15, T.BISTRO_WALL);
  fillRect(ground, 0, 14, 20, 1, T.BISTRO_WALL);

  // Four tasteful antique Manchurian stained-glass accent windows on north wall
  setTile(ground, 2, 1, T.MANZHOU_WALL);
  setTile(ground, 8, 1, T.MANZHOU_WALL);
  setTile(ground, 11, 1, T.MANZHOU_WALL);
  setTile(ground, 17, 1, T.MANZHOU_WALL);

  // Warm honey-teak hardwood runner
  fillRect(ground, 4, 2, 12, 2, T.WOOD_FLOOR);
  fillRect(ground, 8, 4, 4, 9, T.WOOD_FLOOR);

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
          ['Sai Kwan ', w('zou_caan', 'breakfast'), ' specials: ', w('jat_go', 'one'), ' ', w('coeng_fan', 'cheung fun'), ', ', w('jat_wun', 'one bowl'), ' of ', w('zuk', 'congee'), ', ', w('dung', 'iced'), ' ', w('naai_caa', 'milk tea'), ', and ', w('jit', 'hot'), ' ', w('caa', 'tea'), '!'],
          '西關早餐招牌：一個腸粉、一碗粥、凍奶茶同熱茶！'
        ),
        line(
          ['Ordering clue: say ', w('m_goi', 'excuse me'), ', ', w('ngo', 'I'), ' ', w('jiu', 'want'), ' ', w('jat_bui', 'one cup'), ' of ', w('dung', 'iced'), ' ', w('naai_caa', 'milk tea'), ', ', w('siu_tim', 'less sweet'), '!'],
          '落單貼士：講「唔該，我要一杯凍奶茶，少甜！」'
        ),
      ],
      onComplete: [
        { type: 'setFlag', key: 'ch2_clue_menu', value: true },
        { type: 'toast', title: 'Clue Found: Sai Kwan Menu', subtitle: '一個腸粉 · 一碗粥 · 一杯凍奶茶', icon: '🔎' },
      ],
    },
    {
      x: 13, y: 3,
      title: 'Cheung Fun Steamer Station',
      cantoTitle: '布拉腸粉蒸櫃',
      lines: [
        line(
          ['Sai Kwan cloth-steamed ', w('coeng_fan', 'cheung fun'), ' drizzled with ', w('tim', 'sweet'), ' soy sauce — ', w('hou', 'very'), ' ', w('hou_mei', 'delicious'), '!'],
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
          ['Beneath the Manchurian stained-glass window sit ', w('jat_go', 'one'), ' ', w('coeng_fan', 'cheung fun'), ' and ', w('jat_bui', 'one cup'), ' of ', w('naai_caa', 'milk tea'), '.'],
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
        // Step 1: Lesson 2A
        {
          condition: { lessonNotDone: 'lesson_2a' },
          lines: [
            line(
              [w('nei_hou', 'Hello'), '! Grew up eating at Valley Blvd and Monterey Park bakeries? Try real ', w('gwong_zau', 'Guangzhou'), ' Sai Kwan ', w('zou_caan', 'breakfast'), ' — ', w('coeng_fan', 'cheung fun'), ' and ', w('zuk', 'congee'), '!'],
              '你好！喺山谷大道同蒙特利公園食慣茶點？試下正宗廣州西關早餐腸粉同粥啦！'
            ),
            line(
              ['No more pointing at menus! Ready to ', w('hok', 'learn'), ' Lesson 2A so you can order ', w('coeng_fan', 'cheung fun'), ' and ', w('naai_caa', 'milk tea'), ' yourself?'],
              '唔使再指餐牌啦！準備好學第二課甲自己叫腸粉同奶茶未？',
              [
                {
                  label: 'Start Lesson 2A: Sai Kwan Breakfast (5 words)',
                  action: { type: 'startLesson', lessonId: 'lesson_2a' },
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
        // Step 2a: Needs Menu Clue
        {
          condition: { lessonDone: 'lesson_2a', flagNotSet: 'ch2_clue_menu', lessonNotDone: 'lesson_2b' },
          lines: [
            line(
              ['Nice start! Walk over to the counter menu on my left and read our Sai Kwan specials first, then come back for Lesson 2B!'],
              '學得好快！先去我左邊睇下西關食肆餐牌，再返嚟學第二課乙！'
            ),
          ],
        },
        // Step 2b: Menu clue found -> Retryable check -> Lesson 2B
        {
          condition: { lessonDone: 'lesson_2a', flagSet: 'ch2_clue_menu', lessonNotDone: 'lesson_2b' },
          lines: [
            line(
              ['You read our Sai Kwan menu! Quick check: which measure word goes with ', w('zuk', 'congee'), '?'],
              '你睇咗我哋西關餐牌啦！考下你：粥用邊個量詞？',
              [
                {
                  segments: [w('jat_wun', 'One bowl'), ' of ', w('zuk', 'congee'), '!'],
                  action: { type: 'startLesson', lessonId: 'lesson_2b' },
                },
                {
                  segments: [w('jat_bui', 'One cup'), ' of ', w('zuk', 'congee'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    [w('jat_bui', 'One cup'), ' is for drinks like ', w('naai_caa', 'milk tea'), '! Check the menu for ', w('zuk', 'congee'), ': ', w('jat_wun', 'one bowl'), '!'],
                    '一杯係用嚟叫奶茶等飲品㗎！睇下餐牌寫粥係一碗粥！'
                  ),
                },
              ]
            ),
          ],
        },
        // Step 3 reminder: Send player to Barista Sisi for 2C
        {
          condition: { lessonDone: 'lesson_2b', lessonNotDone: 'lesson_2c' },
          lines: [
            line(
              ['Awesome classifiers! Now go visit Tea Maker Sisi by the drink bar to customize drinks and learn Lesson 2C!'],
              '量詞學得好！而家去飲品吧搵思思學點嗌飲品，完成第二課丙！'
            ),
          ],
        },
        // Step 4a reminder: Deliver tray to Uncle Hung
        {
          condition: { lessonDone: 'lesson_2c', flagNotSet: 'ch2_tray_delivered', lessonNotDone: 'lesson_2d' },
          lines: [
            line(
              ['Please carry that Sai Kwan Order Tray over to Uncle Hung sitting at the left booth, then come back for Lesson 2D!'],
              '唔該幫手端份西關早餐去左邊卡位俾雄叔，再返嚟學第二課丁！'
            ),
          ],
          onComplete: [{ type: 'giveItem', itemId: 'sai_kwan_order' }],
        },
        // Step 4b: Tray delivered -> Lesson 2D
        {
          condition: { lessonDone: 'lesson_2c', flagSet: 'ch2_tray_delivered', lessonNotDone: 'lesson_2d' },
          lines: [
            line(
              [w('do_ze', 'Thank you'), ' for delivering Uncle Hung’s ', w('zou_caan', 'breakfast'), '! Ready for Lesson 2D to learn flavors and ', w('maai_daan', 'paying the bill'), '?'],
              '多謝你幫手送早餐俾雄叔！準備好學第二課丁點樣嗌口味同埋單未？',
              [
                {
                  label: 'Start Lesson 2D: Flavors & Paying (5 words + Grammar)',
                  action: { type: 'startLesson', lessonId: 'lesson_2d' },
                },
                {
                  label: 'Give me a second',
                  reply: line(
                    ['Take your time', w('laa', '!')],
                    '慢慢嚟啦！'
                  ),
                },
              ]
            ),
          ],
        },
        // Step 5: All 4 micro-lessons done -> Chop Trial 2!
        {
          condition: {
            allLessonsDone: ['lesson_2a', 'lesson_2b', 'lesson_2c', 'lesson_2d'],
            trialNotDone: 'trial_2',
          },
          lines: [
            line(
              ['You learned all twenty Sai Kwan words! Pass my Sai Kwan Chop Trial to win the Sai Kwan Stamp and my secret Sweet Soy Bottle!'],
              '你學齊廿個西關詞語啦！通過我嘅西關印章試煉就可以攞到西關印同秘製甜豉油！',
              [
                {
                  label: 'Start Sai Kwan Chop Trial! (西關印)',
                  action: { type: 'startChopTrial', trialId: 'trial_2' },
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
              [w('nei_hou', 'Hello'), '! Do ', w('nei', 'you'), ' ', w('jiu', 'want'), ' ', w('dung', 'iced'), ' ', w('naai_caa', 'milk tea'), ' or ', w('jit', 'hot'), ' ', w('naai_caa', 'milk tea'), ' with ', w('coeng_fan', 'cheung fun'), '?'],
              '你好！你要凍奶茶定熱奶茶配腸粉？',
              [
                {
                  label: 'Play Sai Kwan Yum Cha Rush! (Minigame)',
                  action: { type: 'openMinigame', gameId: 'sai_kwan_rush' },
                },
                {
                  label: 'Rematch Sai Kwan Chop Trial',
                  action: { type: 'startChopTrial', trialId: 'trial_2' },
                },
                {
                  label: 'Quiz Chapter 2 Food Words',
                  action: {
                    type: 'openSmartTest',
                    focusWordIds: ['naai_caa', 'coeng_fan', 'zuk', 'dung', 'jit', 'jiu', 'siu_tim', 'zau_bing', 'maai_daan'],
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
        // Step 3: Drink check + Order Tray handoff + Lesson 2C
        {
          condition: { lessonDone: 'lesson_2b', lessonNotDone: 'lesson_2c' },
          lines: [
            line(
              [w('zou_san', 'Good morning'), '! Uncle Hung’s order is ready — how do you ask for ', w('dung', 'iced'), ' ', w('naai_caa', 'milk tea'), ' with no ice or cold? First, which word means iced/cold?'],
              '早晨！雄叔份早餐準備好啦！考下你：凍奶茶入面邊個字代表冰涼？',
              [
                {
                  segments: [w('dung', 'Iced / cold'), '!'],
                  action: [
                    { type: 'setFlag', key: 'ch2_sisi_checked', value: true },
                    { type: 'giveItem', itemId: 'sai_kwan_order' },
                    { type: 'startLesson', lessonId: 'lesson_2c' },
                  ],
                },
                {
                  segments: [w('jit', 'Hot'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    [w('jit', 'Hot'), ' is steaming warm! Try ', w('dung', 'iced'), ' instead!'],
                    '熱係暖笠笠㗎！試下揀「凍」！'
                  ),
                },
              ]
            ),
          ],
        },
        {
          condition: { lessonDone: 'lesson_2c', flagNotSet: 'ch2_sisi_checked' },
          lines: [
            line(
              ['Here is Uncle Hung’s Sai Kwan Order Tray — please bring it to him at the left booth!'],
              '呢份係雄叔嘅西關餐盤，唔該端去左邊卡位俾佢！'
            ),
          ],
          onComplete: [
            { type: 'setFlag', key: 'ch2_sisi_checked', value: true },
            { type: 'giveItem', itemId: 'sai_kwan_order' },
          ],
        },
        {
          lines: [
            line(
              [w('zou_san', 'Good morning'), '! Smooth ', w('naai_caa', 'milk tea'), ' paired with freshly steamed ', w('coeng_fan', 'cheung fun'), ' is truly ', w('hou_mei', 'delicious'), '!'],
              '早晨！香滑奶茶配新鮮腸粉真係好味！'
            ),
            line(
              ['Remember: ', w('siu_tim', 'less sweet'), ' cuts sugar, ', w('zau_bing', 'no ice'), ' skips ice, and ', w('seoi', 'water'), ' is free!'],
              '記住：少甜係減糖，走冰係唔加冰，水係免費嘅！'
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
        // Step 4: Deliver Sai Kwan Order Tray with retryable comprehension check!
        {
          condition: { lessonDone: 'lesson_2c', flagNotSet: 'ch2_tray_delivered' },
          lines: [
            line(
              [w('m_goi', 'Excuse me'), '! ', w('ngo', 'I'), ' ordered ', w('jat_go', 'one'), ' ', w('coeng_fan', 'cheung fun'), ' and ', w('jat_bui', 'one cup'), ' of ', w('jit', 'hot'), ' ', w('naai_caa', 'milk tea'), ' — did ', w('nei', 'you'), ' bring my ', w('zou_caan', 'breakfast'), '?'],
              '唔該！我叫咗一個腸粉同一杯熱奶茶，你端咗我份早餐嚟呀？',
              [
                {
                  segments: [w('hai', 'Yes'), '! Here is ', w('jat_go', 'one'), ' ', w('coeng_fan', 'cheung fun'), ' and ', w('jat_bui', 'one cup'), ' of ', w('jit', 'hot'), ' ', w('naai_caa', 'milk tea'), '!'],
                  action: [
                    { type: 'takeItem', itemId: 'sai_kwan_order' },
                    { type: 'setFlag', key: 'ch2_tray_delivered', value: true },
                  ],
                  reply: line(
                    [w('m_goi', 'Thank you'), '! Mmm, ', w('hou_mei', 'delicious'), '! Go tell Auntie Mei you delivered my tray so she can teach you Lesson 2D!'],
                    '唔該晒！嘩，好味！返去同梅姨講送咗餐，佢會教你第二課丁！'
                  ),
                },
                {
                  segments: [w('m_jiu', 'Don’t want'), ' ', w('seoi', 'water'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    ['Haha, ', w('ngo', 'I'), ' didn’t ask for ', w('seoi', 'water'), ' — confirm my ', w('coeng_fan', 'cheung fun'), ' and ', w('jit', 'hot'), ' ', w('naai_caa', 'milk tea'), '!'],
                    '哈哈，我唔係叫水呀！確認下我嘅腸粉同熱奶茶！'
                  ),
                },
              ]
            ),
          ],
        },
        {
          lines: [
            line(
              [w('hou_mei', 'Delicious'), '! ', w('gwong_zau', 'Guangzhou'), ' Sai Kwan ', w('zou_caan', 'breakfast'), ' is the best!'],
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
