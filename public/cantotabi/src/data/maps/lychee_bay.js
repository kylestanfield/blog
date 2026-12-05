// src/data/maps/lychee_bay.js
// Chapter 9: Lychee Bay Canal & Flower Market (荔枝灣涌) — 4-beat Wagotabi progression
// (Lesson 9A -> Stone Bridge Clue + 9B -> Canal Singer + lychee_bouquet + 9C -> Deliver Bouquet + 9D -> Chop Trial 9)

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

export function createLycheeBay() {
  const width = 24;
  const height = 16;
  const ground = createLayer(width, height, T.COBBLESTONE);
  const decor = createLayer(width, height, null);
  const overhead = createLayer(width, height, null);

  // North & south Lingnan canal-side Qilou edges
  fillRect(ground, 0, 0, 24, 2, T.QILOU_WALL);
  fillRect(ground, 0, 14, 24, 2, T.QILOU_WALL);
  fillRect(ground, 0, 2, 1, 12, T.QILOU_WALL);
  fillRect(ground, 23, 2, 1, 12, T.QILOU_WALL);

  // West entrance from Liwan Grand Tea House (x=0, y=7..8)
  setTile(ground, 0, 7, T.COBBLESTONE);
  setTile(ground, 0, 8, T.COBBLESTONE);

  // South alley exit into Sai Kwan Herbal Tea Alley (x=11..12, y=14..15)
  fillRect(ground, 11, 13, 2, 3, T.SIDEWALK);

  // Serene emerald Lychee Bay Canal running east-west across rows 6..8 with two arched stone bridges!
  fillRect(ground, 2, 6, 20, 3, T.CANAL_WATER);
  // Two walkable arched Lingnan Stone Bridges crossing the canal (x=6..7 and x=16..17)
  fillRect(ground, 6, 6, 2, 3, T.STONE_BRIDGE);
  fillRect(ground, 16, 6, 2, 3, T.STONE_BRIDGE);
  // Wide west bank landing so west exit at (0,7..8) connects cleanly north & south!
  fillRect(ground, 1, 2, 3, 12, T.COBBLESTONE);
  fillRect(ground, 21, 2, 2, 12, T.COBBLESTONE);

  // Floating flower boat docked along the canal!
  setTile(decor, 11, 7, T.CRUISE_CABIN);
  setTile(decor, 12, 7, T.CRUISE_BOW);

  // Vibrant Guangzhou Flower Market Stalls along north & south banks
  setTile(decor, 5, 2, T.FLOWER_STALL);
  setTile(decor, 6, 2, T.FLOWER_STALL);
  setTile(decor, 14, 2, T.FLOWER_STALL);
  setTile(decor, 15, 2, T.FLOWER_STALL);
  setTile(decor, 18, 2, T.FLOWER_STALL);

  setTile(decor, 4, 12, T.FLOWER_STALL);
  setTile(decor, 5, 12, T.FLOWER_STALL);
  setTile(decor, 18, 12, T.FLOWER_STALL);
  setTile(decor, 19, 12, T.FLOWER_STALL);

  // Lush banyan & kapok trees lining the canal
  setTile(decor, 2, 3, T.BANYAN_TREE);
  setTile(decor, 21, 3, T.KAPOK_TREE);
  setTile(decor, 2, 12, T.KAPOK_TREE);
  setTile(decor, 21, 12, T.BANYAN_TREE);
  setTile(decor, 8, 12, T.BENCH);
  setTile(decor, 15, 12, T.BENCH);

  // Inspectable Stone Bridge plaque & flower market sign
  setTile(decor, 8, 5, T.SIGNBOARD);
  setTile(decor, 14, 10, T.SIGNBOARD);

  // Glowing overhead canal lanterns
  setTile(overhead, 6, 5, T.LANTERN);
  setTile(overhead, 17, 5, T.LANTERN);
  setTile(overhead, 6, 9, T.LANTERN);
  setTile(overhead, 17, 9, T.LANTERN);
  setTile(overhead, 11, 13, T.LANTERN);
  setTile(overhead, 12, 13, T.LANTERN);

  const warps = [
    {
      x: 0, y: 7,
      targetMap: 'liwan_teahouse', targetX: 18, targetY: 7, targetDir: 'left',
      label: 'Liwan Tea House', cantoLabel: '返荔灣大茶樓',
    },
    {
      x: 0, y: 8,
      targetMap: 'liwan_teahouse', targetX: 18, targetY: 8, targetDir: 'left',
      label: 'Liwan Tea House', cantoLabel: '返荔灣大茶樓',
    },
    {
      x: 11, y: 15,
      targetMap: 'herbal_alley', targetX: 10, targetY: 2, targetDir: 'down',
      label: 'Herbal Tea Alley', cantoLabel: '西關涼茶舖',
    },
    {
      x: 12, y: 15,
      targetMap: 'herbal_alley', targetX: 11, targetY: 2, targetDir: 'down',
      label: 'Herbal Tea Alley', cantoLabel: '西關涼茶舖',
    },
  ];

  const solid = buildSolidGrid(width, height, ground, decor, warps);

  const signs = [
    {
      x: 8, y: 5,
      title: 'Five-Arch Stone Bridge Plaque',
      cantoTitle: '荔枝灣石橋牌',
      lines: [
        line(
          ['Cross the ', w('kiu', 'bridge'), ' to watch flower ', w('syun', 'boats'), ' glide beneath green ', w('syu_tree', 'trees'), ' and blooming ', w('faa', 'flowers'), '!'],
          '行過石橋睇花船喺綠樹同鮮花下面飄過！'
        ),
        line(
          ['Clue: in ', w('cau_tin', 'autumn'), ' the ', w('fung', 'breeze'), ' is ', w('loeng', 'cool'), ' and ', w('syu_fuk', 'comfortable'), ', with warm ', w('taai_joeng', 'sunshine'), '!'],
          '貼士：秋天有太陽，微風好涼好舒服！'
        ),
      ],
      onComplete: [
        { type: 'setFlag', key: 'ch9_clue_bridge', value: true },
        { type: 'toast', title: 'Clue Found: Stone Bridge Plaque', subtitle: '秋天微風好涼好舒服', icon: '🔎' },
      ],
    },
    {
      x: 14, y: 10,
      title: 'South Alley to Herbal Tea Shop',
      cantoTitle: '往西關涼茶舖',
      lines: [
        line(
          ['Walk south from Lychee Bay Canal to reach Sai Kwan Herbal Tea Alley for ', w('loeng_caa', 'herbal tea'), ' and ', w('wan_tan_min', 'wonton noodles'), '!'],
          '由荔枝灣涌向南行就到西關涼茶舖飲涼茶食雲吞麵！'
        ),
      ],
    },
  ];

  const npcs = [
    {
      id: 'florist_wah',
      name: 'Florist Wah',
      cantoName: '華叔',
      jyutpingName: 'waa4 suk1',
      style: 'florist_wah',
      x: 10, y: 3, dir: 'down',
      dialogues: [
        // Step 1: Lesson 9A (Weather)
        {
          condition: { lessonNotDone: 'lesson_9a' },
          lines: [
            line(
              [w('nei_hou', 'Hello'), '! ', w('gam_jat', 'Today'), ' the ', w('tin_hei', 'weather'), ' by Lychee Bay Canal is ', w('hou', 'so'), ' ', w('loeng', 'cool'), ' and pleasant! ', w('ngo', 'I'), ' ', w('hai', 'am'), ' Florist Wah.'],
              '你好！今日荔枝灣涌天氣好涼好正！我係華叔。'
            ),
            line(
              ['Ready to ', w('hok', 'learn'), ' weather words — ', w('tin_hei', 'weather'), ', ', w('taai_joeng', 'sun'), ', ', w('lok_jyu', 'rain'), ', ', w('fung', 'wind'), ', and ', w('nyun', 'warm'), ' in Lesson 9A?'],
              '準備好喺第九課甲學天氣、太陽、落雨、風同暖未？',
              [
                {
                  label: 'Start Lesson 9A: Canal Weather (5 words)',
                  action: { type: 'startLesson', lessonId: 'lesson_9a' },
                },
                {
                  label: 'Let me admire the flower boats first',
                  reply: line(
                    ['Enjoy the ', w('faa', 'flowers'), ' and ', w('syun', 'boats'), ' along the canal!'],
                    '慢慢欣賞涌邊嘅鮮花同花船！'
                  ),
                },
              ]
            ),
          ],
        },
        // Step 2a: Needs Stone Bridge Clue
        {
          condition: { lessonDone: 'lesson_9a', flagNotSet: 'ch9_clue_bridge', lessonNotDone: 'lesson_9b' },
          lines: [
            line(
              ['Before Lesson 9B, walk over and read the Five-Arch Stone Bridge plaque beside the canal!'],
              '學第九課乙之前，行過去睇下涌邊塊荔枝灣石橋牌！'
            ),
          ],
        },
        // Step 2b: Clue found -> Retryable check -> Lesson 9B
        {
          condition: { lessonDone: 'lesson_9a', flagSet: 'ch9_clue_bridge', lessonNotDone: 'lesson_9b' },
          lines: [
            line(
              ['You read the Stone Bridge plaque! Quick check: which word means ', w('lok_jyu', 'raining'), '?'],
              '你睇咗石橋牌啦！考下你：邊個詞語代表落雨？',
              [
                {
                  segments: [w('lok_jyu', 'Raining'), '!'],
                  action: { type: 'startLesson', lessonId: 'lesson_9b' },
                },
                {
                  segments: [w('taai_joeng', 'Sun'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    [w('taai_joeng', 'Sun'), ' is bright sunshine! Try ', w('lok_jyu', 'raining'), '!'],
                    '太陽係出太陽呀！試下揀「落雨」！'
                  ),
                },
              ]
            ),
          ],
        },
        // Step 3 reminder: Visit Canal Singer for 9C & lychee_bouquet
        {
          condition: { lessonDone: 'lesson_9b', lessonNotDone: 'lesson_9c' },
          lines: [
            line(
              ['Cross the stone bridge to meet our Canal Singer on the south bank and learn the four seasons in Lesson 9C!'],
              '行過石橋去南岸搵花船歌手傾四季，學第九課丙！'
            ),
          ],
        },
        // Step 4: Deliver Osmanthus Bouquet (lychee_bouquet) & Lesson 9D!
        {
          condition: { lessonDone: 'lesson_9c', lessonNotDone: 'lesson_9d' },
          lines: [
            line(
              ['You brought the fragrant Osmanthus Bouquet back! Quick check: which season has the ', w('loeng', 'coolest'), ' breeze on the bridge plaque?'],
              '你帶返紮桂花束啦！考下你：石橋牌寫邊個季節微風好涼？',
              [
                {
                  segments: [w('cau_tin', 'Autumn'), '! (Deliver Bouquet & Start 9D)'],
                  action: [
                    { type: 'takeItem', itemId: 'lychee_bouquet' },
                    { type: 'setFlag', key: 'ch9_flowers_delivered', value: true },
                    { type: 'startLesson', lessonId: 'lesson_9d' },
                  ],
                },
                {
                  segments: [w('haa_tin', 'Summer'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    [w('haa_tin', 'Summer'), ' in ', w('gwong_zau', 'Guangzhou'), ' is hot! Check the bridge plaque: ', w('cau_tin', 'autumn'), ' is cool!'],
                    '廣州夏天好熱呀！睇下石橋牌：秋天先至涼！'
                  ),
                },
              ]
            ),
          ],
        },
        {
          condition: { lessonDone: 'lesson_9d', flagNotSet: 'ch9_flowers_delivered' },
          lines: [
            line(
              [w('do_ze', 'Thank you'), ' for delivering the ', w('faa', 'flowers'), '! Ready for the Lychee Bay Chop Trial!'],
              '多謝你送返鮮花！而家準備好荔枝灣印章試煉啦！'
            ),
          ],
          onComplete: [
            { type: 'takeItem', itemId: 'lychee_bouquet' },
            { type: 'setFlag', key: 'ch9_flowers_delivered', value: true },
          ],
        },
        // Step 5: Chop Trial 9!
        {
          condition: {
            allLessonsDone: ['lesson_9a', 'lesson_9b', 'lesson_9c', 'lesson_9d'],
            trialNotDone: 'trial_9',
          },
          lines: [
            line(
              ['Pass my Lychee Bay Chop Trial to earn the Lychee Bay Seal and a glowing Flower-Boat Lantern!'],
              '通過我嘅荔枝灣印章試煉就可以攞到荔枝灣印同花船花燈！',
              [
                {
                  label: 'Start Lychee Bay Chop Trial! (荔枝灣印)',
                  action: { type: 'startChopTrial', trialId: 'trial_9' },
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
              [w('fong_sam', 'Don’t worry'), ' when you ', w('gwaa_zyu', 'miss'), ' ', w('po_po', 'Po-Po'), ' — head south to Herbal Tea Alley next for a warm bowl!'],
              '掛住婆婆嗰陣放心啦！下一站向南去西關涼茶舖！',
              [
                {
                  label: 'Rematch Lychee Bay Chop Trial',
                  action: { type: 'startChopTrial', trialId: 'trial_9' },
                },
                {
                  label: 'Quiz Chapter 9 Weather & Seasons',
                  action: {
                    type: 'openSmartTest',
                    focusWordIds: ['tin_hei', 'taai_joeng', 'lok_jyu', 'faa', 'kiu', 'syun', 'ceon_tin', 'cau_tin', 'syu_fuk', 'gwaa_zyu'],
                  },
                },
                {
                  segments: [w('do_ze', 'Thank you'), ', Florist Wah! ', w('zoi_gin', 'Goodbye'), '!'],
                  reply: line(
                    [w('zoi_gin', 'Goodbye'), '! ', w('hei_mong', 'Hope'), ' to see ', w('nei', 'you'), ' in ', w('ceon_tin', 'spring'), '!'],
                    '再見！希望春天再見你！'
                  ),
                },
              ]
            ),
          ],
        },
      ],
    },
    {
      id: 'canal_singer',
      name: 'Canal Singer',
      cantoName: '花船歌手',
      jyutpingName: 'faa1 syun4 go1 sau2',
      style: 'musician_fai',
      x: 11, y: 10, dir: 'up',
      dialogues: [
        // Step 3: Retryable nature check + give lychee_bouquet + Lesson 9C!
        {
          condition: { lessonDone: 'lesson_9b', lessonNotDone: 'lesson_9c' },
          lines: [
            line(
              [w('nei_hou', 'Hello'), '! I am singing beside the ', w('kiu', 'bridge'), ' and ', w('syun', 'boat'), '! Quick check: which word means ', w('faa', 'flower'), '?'],
              '你好！我喺橋邊同船隔離唱歌！考下你：邊個字代表花？',
              [
                {
                  segments: [w('faa', 'Flower'), '! (Take Osmanthus Bouquet & Start 9C)'],
                  action: [
                    { type: 'setFlag', key: 'ch9_boat_checked', value: true },
                    { type: 'giveItem', itemId: 'lychee_bouquet' },
                    { type: 'startLesson', lessonId: 'lesson_9c' },
                  ],
                },
                {
                  segments: [w('syu_tree', 'Tree'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    [w('syu_tree', 'Tree'), ' is the tall banyan! Try ', w('faa', 'flower'), '!'],
                    '樹係大榕樹呀！試下揀「花」！'
                  ),
                },
              ]
            ),
          ],
        },
        {
          condition: { lessonDone: 'lesson_9c', flagNotSet: 'ch9_boat_checked' },
          lines: [
            line(
              ['Bring this fragrant Osmanthus Bouquet back across the ', w('kiu', 'bridge'), ' to Florist Wah for Lesson 9D!'],
              '帶紮桂花束過橋返去俾華叔學第九課丁！'
            ),
          ],
          onComplete: [
            { type: 'setFlag', key: 'ch9_boat_checked', value: true },
            { type: 'giveItem', itemId: 'lychee_bouquet' },
          ],
        },
        {
          lines: [
            line(
              [w('ceon_tin', 'Spring'), ', ', w('haa_tin', 'summer'), ', ', w('cau_tin', 'autumn'), ', and ', w('dung_tin', 'winter'), ' — Lychee Bay is always ', w('syu_fuk', 'comfortable'), '!'],
              '春天、夏天、秋天同冬天，荔枝灣涌永遠都咁舒服！'
            ),
          ],
        },
      ],
    },
  ];

  return {
    id: 'lychee_bay',
    name: 'Lychee Bay Canal',
    cantoName: '荔枝灣涌',
    jyutpingName: 'lai6 zi1 waan1 cung1',
    district: 'Liwan · Lychee Bay',
    bgm: 'canal',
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
