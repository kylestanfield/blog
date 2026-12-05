// src/data/maps/chen_clan.js
// Chapter 8: Chen Clan Ancestral Hall (陳家祠) — 4-beat Wagotabi progression
// (Lesson 8A -> Roof Sculpture Clue + 8B -> Craft Visitor + glazed_tile + 8C -> Deliver Figurine + 8D -> Chop Trial 8)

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

export function createChenClan() {
  const width = 22;
  const height = 15;
  const ground = createLayer(width, height, T.COBBLESTONE);
  const decor = createLayer(width, height, null);
  const overhead = createLayer(width, height, null);

  // Classic Lingnan blue-grey brick walls (青磚牆) enclosing the Ancestral Hall courtyard
  fillRect(ground, 0, 0, 22, 2, T.GREY_BRICK);
  fillRect(ground, 0, 14, 22, 1, T.GREY_BRICK);
  fillRect(ground, 0, 2, 1, 12, T.GREY_BRICK);
  fillRect(ground, 21, 2, 1, 12, T.GREY_BRICK);

  // Main Ancestral Hall glazed roof pavilion across north court
  fillRect(ground, 5, 2, 12, 3, T.WOOD_FLOOR);
  fillRect(overhead, 4, 1, 14, 1, T.ROOF_ZHENHAI);

  // Warm courtyard stone paths & symmetrical Lingnan gardens
  fillRect(ground, 9, 5, 4, 10, T.CHECKER_FLOOR);
  fillRect(ground, 2, 7, 18, 2, T.CHECKER_FLOOR);

  // Ornate gilded Lingnan wood-carving screens, pillars & planters
  setTile(decor, 6, 2, T.PAGODA_PILLAR);
  setTile(decor, 15, 2, T.PAGODA_PILLAR);
  setTile(decor, 4, 4, T.CARVED_SCREEN);
  setTile(decor, 17, 4, T.CARVED_SCREEN);
  setTile(decor, 3, 10, T.CARVED_SCREEN);
  setTile(decor, 18, 10, T.CARVED_SCREEN);

  setTile(decor, 2, 5, T.KAPOK_TREE);
  setTile(decor, 19, 5, T.KAPOK_TREE);
  setTile(decor, 6, 11, T.PLANTER);
  setTile(decor, 15, 11, T.PLANTER);
  setTile(decor, 2, 12, T.BENCH);
  setTile(decor, 19, 12, T.BENCH);

  // Inspectable Shiwan Ceramic Roof plaque & craft plaques
  setTile(decor, 8, 5, T.SIGNBOARD);
  setTile(decor, 13, 5, T.SIGNBOARD);

  // Warm heritage lanterns
  setTile(overhead, 6, 3, T.LANTERN);
  setTile(overhead, 15, 3, T.LANTERN);
  setTile(overhead, 9, 12, T.LANTERN);
  setTile(overhead, 12, 12, T.LANTERN);

  // South exit gate back to Shangxiajiu Qilou Street
  setTile(ground, 10, 14, T.WARP_EXIT);
  setTile(ground, 11, 14, T.WARP_EXIT);

  const warps = [
    {
      x: 10, y: 14,
      targetMap: 'shangxiajiu', targetX: 11, targetY: 2, targetDir: 'down',
      label: 'Shangxiajiu Street', cantoLabel: '返上下九步行街',
    },
    {
      x: 11, y: 14,
      targetMap: 'shangxiajiu', targetX: 12, targetY: 2, targetDir: 'down',
      label: 'Shangxiajiu Street', cantoLabel: '返上下九步行街',
    },
  ];

  const solid = buildSolidGrid(width, height, ground, decor, warps);

  const signs = [
    {
      x: 8, y: 5,
      title: 'Shiwan Ceramic Roof Ridge Plaque',
      cantoTitle: '石灣陶塑屋頂牌',
      lines: [
        line(
          ['Look up at the ', w('uk_deng', 'roof'), '! The ', w('sau_gung', 'craftsmanship'), ' blends ', w('hung', 'red'), ', ', w('laam', 'blue'), ', ', w('luk_green', 'green'), ', and ', w('wong', 'yellow'), ' ', w('ngaan_sik', 'colors'), '!'],
          '抬頭望屋頂！精細手工融合紅、藍、綠同黃色顏色！'
        ),
        line(
          ['Clue: the ceramic dragons on the ', w('uk_deng', 'roof'), ' are ', w('dak_bit', 'especially'), ' ', w('coeng', 'long'), ' and ', w('gou', 'tall'), '!'],
          '貼士：屋頂陶塑龍特別長同高！'
        ),
      ],
      onComplete: [
        { type: 'setFlag', key: 'ch8_clue_roof', value: true },
        { type: 'toast', title: 'Clue Found: Ceramic Roof Ridge', subtitle: '屋頂陶塑：紅、藍、綠、黃', icon: '🔎' },
      ],
    },
    {
      x: 13, y: 5,
      title: 'Lingnan Woodcarving Gallery',
      cantoTitle: '嶺南木雕簡介',
      lines: [
        line(
          ['Every screen here is ', w('gau_old', 'old'), ' Lingnan ', w('sau_gung', 'craftsmanship'), ' — ', w('daai', 'big'), ' panels and ', w('sai', 'small'), ' carvings are all ', w('zeoi', 'most'), ' ', w('leng', 'beautiful'), '!'],
          '呢度每幅屏風都係舊嶺南手工，大塊同細雕都最靚！'
        ),
      ],
    },
  ];

  const npcs = [
    {
      id: 'artisan_lan',
      name: 'Artisan Lan',
      cantoName: '蘭師傅',
      jyutpingName: 'laan4 si1 fu2',
      style: 'artisan_lan',
      x: 11, y: 3, dir: 'down',
      dialogues: [
        // Step 1: Lesson 8A (Colors)
        {
          condition: { lessonNotDone: 'lesson_8a' },
          lines: [
            line(
              [w('nei_hou', 'Hello'), '! ', w('fun_jing', 'Welcome'), ' to Chen Clan Ancestral Hall! ', w('ngo', 'I'), ' ', w('hai', 'am'), ' Artisan Lan.'],
              '你好！歡迎嚟到陳家祠！我係蘭師傅。'
            ),
            line(
              ['First let’s ', w('hok', 'learn'), ' the vivid ', w('ngaan_sik', 'colors'), ' of our pottery — ', w('hung', 'red'), ', ', w('laam', 'blue'), ', ', w('luk_green', 'green'), ', ', w('wong', 'yellow'), ', and ', w('baak_white', 'white'), ' in Lesson 8A!'],
              '先喺第八課甲學陶塑顏色：紅、藍、綠、黃同白！',
              [
                {
                  label: 'Start Lesson 8A: Ancestral Hall Colors (5 words)',
                  action: { type: 'startLesson', lessonId: 'lesson_8a' },
                },
                {
                  label: 'Let me admire the carvings first',
                  reply: line(
                    ['Enjoy the grey-brick courtyard and gilded carvings!'],
                    '慢慢欣賞青磚庭院同金漆木雕！'
                  ),
                },
              ]
            ),
          ],
        },
        // Step 2a: Needs Roof Sculpture clue
        {
          condition: { lessonDone: 'lesson_8a', flagNotSet: 'ch8_clue_roof', lessonNotDone: 'lesson_8b' },
          lines: [
            line(
              ['Before Lesson 8B, step down to inspect the Shiwan Ceramic Roof Ridge plaque in the courtyard!'],
              '學第八課乙之前，行落去睇下石灣陶塑屋頂牌！'
            ),
          ],
        },
        // Step 2b: Clue found -> Retryable check -> Lesson 8B
        {
          condition: { lessonDone: 'lesson_8a', flagSet: 'ch8_clue_roof', lessonNotDone: 'lesson_8b' },
          lines: [
            line(
              ['You inspected the ', w('uk_deng', 'roof'), ' plaque! Quick check: which word means ', w('hung', 'red'), ', the lucky color of Lingnan halls?'],
              '你睇咗屋頂牌啦！考下你：代表喜慶嘅紅色係邊個字？',
              [
                {
                  segments: [w('hung', 'Red'), '!'],
                  action: { type: 'startLesson', lessonId: 'lesson_8b' },
                },
                {
                  segments: [w('hak', 'Black'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    [w('hak', 'Black'), ' is dark ink! Try ', w('hung', 'red'), '!'],
                    '黑係墨水色呀！試下揀「紅」！'
                  ),
                },
              ]
            ),
          ],
        },
        // Step 3 reminder: Visit Craft Visitor for 8C & glazed_tile
        {
          condition: { lessonDone: 'lesson_8b', lessonNotDone: 'lesson_8c' },
          lines: [
            line(
              ['Go chat with our woodcarving visitor over on the west courtyard to compare carvings and learn Lesson 8C!'],
              '去西面庭院搵木雕訪客傾下手工，順便學第八課丙！'
            ),
          ],
        },
        // Step 4: Deliver Ceramic Figurine (glazed_tile) & Lesson 8D!
        {
          condition: { lessonDone: 'lesson_8c', lessonNotDone: 'lesson_8d' },
          lines: [
            line(
              ['You brought the Ceramic Roof Figurine back safely! Quick check: what is the opposite of ', w('gau_old', 'old'), '?'],
              '你安全帶返件陶塑屋頂擺件啦！考下你：「舊」嘅相反詞係乜嘢？',
              [
                {
                  segments: [w('san', 'New'), '! (Deliver Ceramic Figurine & Start 8D)'],
                  action: [
                    { type: 'takeItem', itemId: 'glazed_tile' },
                    { type: 'setFlag', key: 'ch8_fan_delivered', value: true },
                    { type: 'startLesson', lessonId: 'lesson_8d' },
                  ],
                },
                {
                  segments: [w('dyun', 'Short'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    [w('dyun', 'Short'), ' is the opposite of ', w('coeng', 'long'), '! The opposite of ', w('gau_old', 'old'), ' is ', w('san', 'new'), '!'],
                    '短係長嘅相反詞呀！舊嘅相反詞係「新」！'
                  ),
                },
              ]
            ),
          ],
        },
        {
          condition: { lessonDone: 'lesson_8d', flagNotSet: 'ch8_fan_delivered' },
          lines: [
            line(
              [w('do_ze', 'Thank you'), ' for delivering the Ceramic Figurine! Ready for the Chen Clan Chop Trial!'],
              '多謝你送返陶塑擺件！而家準備好陳家祠印章試煉啦！'
            ),
          ],
          onComplete: [
            { type: 'takeItem', itemId: 'glazed_tile' },
            { type: 'setFlag', key: 'ch8_fan_delivered', value: true },
          ],
        },
        // Step 5: Chop Trial 8!
        {
          condition: {
            allLessonsDone: ['lesson_8a', 'lesson_8b', 'lesson_8c', 'lesson_8d'],
            trialNotDone: 'trial_8',
          },
          lines: [
            line(
              ['Pass my Chen Clan Chop Trial to earn the Ancestral Hall Seal and a hand-painted Canton Silk Fan!'],
              '通過我嘅陳家祠印章試煉就可以攞到祠堂印同廣繡絹扇！',
              [
                {
                  label: 'Start Chen Clan Chop Trial! (祠堂印)',
                  action: { type: 'startChopTrial', trialId: 'trial_8' },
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
              ['Both ', w('san', 'new'), ' and ', w('gau_old', 'old'), ' ', w('sau_gung', 'crafts'), ' are ', w('dak_bit', 'special'), '! Visit Lychee Bay Canal east of Liwan Tea House next!'],
              '新舊手工都好特別！下一站由荔灣大茶樓東面去荔枝灣涌！',
              [
                {
                  label: 'Rematch Chen Clan Chop Trial',
                  action: { type: 'startChopTrial', trialId: 'trial_8' },
                },
                {
                  label: 'Quiz Chapter 8 Colors & Craft Words',
                  action: {
                    type: 'openSmartTest',
                    focusWordIds: ['hung', 'laam', 'luk_green', 'wong', 'daai', 'sai', 'san', 'gau_old', 'sau_gung', 'uk_deng', 'zeoi'],
                  },
                },
                {
                  segments: [w('do_ze', 'Thank you'), ', Artisan Lan! ', w('zoi_gin', 'Goodbye'), '!'],
                  reply: line(
                    [w('zoi_gin', 'Goodbye'), '! Keep admiring Lingnan ', w('sau_gung', 'craftsmanship'), '!'],
                    '再見！繼續欣賞嶺南手工！'
                  ),
                },
              ]
            ),
          ],
        },
      ],
    },
    {
      id: 'craft_visitor',
      name: 'Woodcarving Apprentice',
      cantoName: '木雕學徒',
      jyutpingName: 'muk6 diu1 hok6 tou4',
      style: 'barista_sisi',
      x: 5, y: 8, dir: 'right',
      dialogues: [
        // Step 3: Retryable comparison check + give glazed_tile + Lesson 8C!
        {
          condition: { lessonDone: 'lesson_8b', lessonNotDone: 'lesson_8c' },
          lines: [
            line(
              [w('nei_hou', 'Hello'), '! Look at these ', w('daai', 'big'), ' and ', w('sai', 'small'), ' carvings! Quick check: which word means ', w('daai', 'big'), '?'],
              '你好！睇下呢啲大細唔同嘅木雕！考下你：邊個字代表大？',
              [
                {
                  segments: [w('daai', 'Big'), '! (Take Ceramic Figurine & Start 8C)'],
                  action: [
                    { type: 'setFlag', key: 'ch8_craft_checked', value: true },
                    { type: 'giveItem', itemId: 'glazed_tile' },
                    { type: 'startLesson', lessonId: 'lesson_8c' },
                  ],
                },
                {
                  segments: [w('sai', 'Small'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    [w('sai', 'Small'), ' is tiny! Try ', w('daai', 'big'), '!'],
                    '細係細小呀！試下揀「大」！'
                  ),
                },
              ]
            ),
          ],
        },
        {
          condition: { lessonDone: 'lesson_8c', flagNotSet: 'ch8_craft_checked' },
          lines: [
            line(
              ['Please bring this Ceramic Roof Figurine back up to Artisan Lan for Lesson 8D!'],
              '唔該幫手拎件陶塑擺件返去俾蘭師傅學第八課丁！'
            ),
          ],
          onComplete: [
            { type: 'setFlag', key: 'ch8_craft_checked', value: true },
            { type: 'giveItem', itemId: 'glazed_tile' },
          ],
        },
        {
          lines: [
            line(
              ['The ceramic dragons look ', w('hou_ci', 'like'), ' they are flying across the ', w('uk_deng', 'roof'), ' — ', w('zeoi', 'most'), ' ', w('dak_bit', 'special'), '!'],
              '屋頂陶塑龍好似飛緊咁，最特別！'
            ),
          ],
        },
      ],
    },
  ];

  return {
    id: 'chen_clan',
    name: 'Chen Clan Ancestral Hall',
    cantoName: '陳家祠',
    jyutpingName: 'can4 gaa1 ci4',
    district: 'Liwan · Chen Clan Hall',
    bgm: 'ancient',
    width,
    height,
    spawn: { x: 10, y: 12, dir: 'up' },
    ground,
    decor,
    overhead,
    solid,
    warps,
    signs,
    npcs,
  };
}
