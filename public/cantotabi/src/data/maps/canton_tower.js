// src/data/maps/canton_tower.js
// Chapter 12: Canton Tower & Haixinsha Plaza (廣州塔海心沙) — Grand Finale
// (Lesson 12A -> Skyline Plaque Clue + tower_ticket + 12B -> Uncle Wing + 12C -> Call Po-Po + 12D -> Final Chop Trial 12!)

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

export function createCantonTower() {
  const width = 22;
  const height = 16;
  const ground = createLayer(width, height, T.PLAZA_LED);
  const decor = createLayer(width, height, null);
  const overhead = createLayer(width, height, null);

  // Shimmering Pearl River waterfront along north edge (y=0..2) with Cruise Dock!
  fillRect(ground, 0, 0, 22, 2, T.WATER);
  fillRect(ground, 0, 2, 22, 1, T.PIER_EDGE);
  // Pearl River Cruise Dock landing at x=9..12, y=1..2
  fillRect(ground, 9, 1, 4, 2, T.PIER_WOOD);
  // Docked Pearl River Night Cruise boat
  setTile(decor, 14, 1, T.CRUISE_CABIN);
  setTile(decor, 15, 1, T.CRUISE_BOW);

  // Waterfront balustrades
  for (let x = 0; x < 9; x++) setTile(decor, x, 3, T.RAILING_H);
  for (let x = 13; x < 22; x++) setTile(decor, x, 3, T.RAILING_H);

  // Sleek illuminated Haixinsha & Canton Tower Promenade Plaza
  fillRect(ground, 1, 3, 20, 12, T.PLAZA_LED);
  fillRect(ground, 8, 4, 6, 9, T.COBBLESTONE);
  // Perimeter garden borders
  fillRect(ground, 0, 3, 1, 13, T.GREY_BRICK);
  fillRect(ground, 21, 3, 1, 13, T.GREY_BRICK);
  fillRect(ground, 0, 15, 22, 1, T.GREY_BRICK);

  // Canton Tower Monument Terrace at south-center (y=11..13)
  fillRect(ground, 7, 11, 8, 3, T.WOOD_FLOOR);
  setTile(decor, 7, 11, T.PAGODA_PILLAR);
  setTile(decor, 14, 11, T.PAGODA_PILLAR);
  setTile(decor, 10, 12, T.FIVE_RAMS_STATUE);
  setTile(decor, 11, 12, T.GONG_STAND);

  // Festive waterfront planters, telescopes, street lamps & benches
  setTile(decor, 3, 4, T.VIEW_TELESCOPE);
  setTile(decor, 18, 4, T.VIEW_TELESCOPE);
  setTile(decor, 2, 7, T.KAPOK_TREE);
  setTile(decor, 19, 7, T.KAPOK_TREE);
  setTile(decor, 2, 12, T.PLANTER);
  setTile(decor, 19, 12, T.PLANTER);
  setTile(decor, 4, 10, T.BENCH);
  setTile(decor, 17, 10, T.BENCH);
  setTile(decor, 6, 5, T.STREET_LAMP);
  setTile(decor, 15, 5, T.STREET_LAMP);

  // Inspectable Canton Tower Skyline Plaque & Departure Board
  setTile(decor, 8, 6, T.SIGNBOARD);
  setTile(decor, 13, 6, T.SIGNBOARD);

  // Celebratory glowing overhead lanterns & Yue neon emblem
  setTile(overhead, 7, 10, T.LANTERN);
  setTile(overhead, 14, 10, T.LANTERN);
  setTile(overhead, 10, 11, T.NEON_YUE);
  setTile(overhead, 11, 11, T.NEON_CHA);

  const warps = [
    {
      x: 10, y: 1,
      targetMap: 'shamian_pier', targetX: 11, targetY: 12, targetDir: 'up',
      label: 'Shamian Pier Cruise', cantoLabel: '返沙面碼頭',
    },
    {
      x: 11, y: 1,
      targetMap: 'shamian_pier', targetX: 12, targetY: 12, targetDir: 'up',
      label: 'Shamian Pier Cruise', cantoLabel: '返沙面碼頭',
    },
  ];

  const solid = buildSolidGrid(width, height, ground, decor, warps);

  const signs = [
    {
      x: 8, y: 6,
      title: 'Canton Tower Skyline Plaque',
      cantoTitle: '廣州塔夜景牌',
      lines: [
        line(
          ['Canton Tower’s rainbow ', w('dang', 'lights'), ' ', w('sim', 'sparkle'), ' over the Pearl River — ', w('gwong_zau', 'Guangzhou'), '’s most iconic ', w('je_ging', 'night view'), '!'],
          '廣州塔七彩燈光喺珠江上閃閃發亮，係廣州最靚嘅夜景！'
        ),
        line(
          ['Clue: keep ', w('lin_zaap', 'practicing'), ' our ', w('jyu_jin', 'language'), ' and ', w('man_faa', 'culture'), ' so your ', w('gwong_dung_waa', 'Cantonese'), ' grows ', w('lau_lei', 'fluent'), '!'],
          '貼士：繼續練習語言同文化，廣東話越講越流利！'
        ),
      ],
      onComplete: [
        { type: 'setFlag', key: 'ch12_clue_skyline', value: true },
        { type: 'toast', title: 'Clue Found: Canton Tower Plaque', subtitle: '七彩燈光閃耀 · 珠江夜景', icon: '🔎' },
      ],
    },
    {
      x: 13, y: 6,
      title: 'Baiyun Airport Flight Reminder',
      cantoTitle: '航班回程提示',
      lines: [
        line(
          ['Pack your ', w('hang_lei', 'luggage'), ' and ', w('lai_mat', 'gifts'), ' for the ', w('fei_gei', 'airplane'), ' at the ', w('gei_coeng', 'airport'), ' — ', w('zan_zung', 'take care'), ' and ', w('zoi_wui', 'see you again'), '!'],
          '執好行李同禮物去機場搭飛機，珍重，後會有期再會！'
        ),
      ],
    },
  ];

  const npcs = [
    {
      id: 'host_yuet',
      name: 'Auntie Yuet',
      cantoName: '粵姨',
      jyutpingName: 'jyut6 ji1',
      style: 'host_yuet',
      x: 10, y: 9, dir: 'up',
      dialogues: [
        // Step 1: Lesson 12A (Travel & Skyline)
        {
          condition: { lessonNotDone: 'lesson_12a' },
          lines: [
            line(
              [w('nei_hou', 'Hello'), '! ', w('fun_jing', 'Welcome'), ' to Canton Tower and Haixinsha Plaza! ', w('ngo', 'I'), ' ', w('hai', 'am'), ' Auntie Yuet.'],
              '你好！歡迎嚟到廣州塔海心沙廣場！我係粵姨。'
            ),
            line(
              ['Before your ', w('fei_gei', 'flight'), ' home to the 626, let’s celebrate beneath the ', w('je_ging', 'night view'), ' with Lesson 12A!'],
              '搭飛機返六二六之前，喺廣州塔夜景下面一齊開始第十二課甲！',
              [
                {
                  label: 'Start Lesson 12A: Flights & Skyline (5 words)',
                  action: { type: 'startLesson', lessonId: 'lesson_12a' },
                },
                {
                  label: 'Let me enjoy the sparkling lights first',
                  reply: line(
                    ['Enjoy the sparkling ', w('dang', 'lights'), ' over the Pearl River!'],
                    '慢慢欣賞珠江上面閃閃發亮嘅燈光！'
                  ),
                },
              ]
            ),
          ],
        },
        // Step 2a: Needs Skyline Plaque clue
        {
          condition: { lessonDone: 'lesson_12a', flagNotSet: 'ch12_clue_skyline', lessonNotDone: 'lesson_12b' },
          lines: [
            line(
              ['Before Lesson 12B, walk north to inspect the Canton Tower Skyline Plaque on the promenade!'],
              '學第十二課乙之前，行去北面睇下廣州塔夜景牌！'
            ),
          ],
        },
        // Step 2b: Clue found -> Retryable check -> Give tower_ticket + Lesson 12B
        {
          condition: { lessonDone: 'lesson_12a', flagSet: 'ch12_clue_skyline', lessonNotDone: 'lesson_12b' },
          lines: [
            line(
              ['You read the skyline plaque! Quick check: which word means ', w('je_ging', 'night view'), '?'],
              '你睇咗廣州塔夜景牌啦！考下你：邊個詞語代表夜景？',
              [
                {
                  segments: [w('je_ging', 'Night view'), '! (Receive Tower Pass & Start 12B)'],
                  action: [
                    { type: 'giveItem', itemId: 'tower_ticket' },
                    { type: 'startLesson', lessonId: 'lesson_12b' },
                  ],
                },
                {
                  segments: [w('hang_lei', 'Luggage'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    [w('hang_lei', 'Luggage'), ' is your suitcase! Try ', w('je_ging', 'night view'), '!'],
                    '行李係行李箱呀！試下揀「夜景」！'
                  ),
                },
              ]
            ),
          ],
        },
        // Step 3 reminder: Celebrate with Uncle Wing on the plaza for 12C
        {
          condition: { lessonDone: 'lesson_12b', lessonNotDone: 'lesson_12c' },
          lines: [
            line(
              ['Take that Canton Tower Observation Pass! Uncle Wing came across the river to celebrate with ', w('nei', 'you'), ' — find him on the east plaza for Lesson 12C!'],
              '你拎好張廣州塔觀景飛！榮叔特登過江慶祝，去東面搵佢學第十二課丙！'
            ),
          ],
          onComplete: [{ type: 'giveItem', itemId: 'tower_ticket' }],
        },
        // Step 4: Call Po-Po in fluent Cantonese + final Lesson 12D!
        {
          condition: { lessonDone: 'lesson_12c', lessonNotDone: 'lesson_12d' },
          lines: [
            line(
              ['It’s time to call ', w('po_po', 'Po-Po'), ' in San Gabriel from beneath Canton Tower! How do you tell her you are ', w('giu_ngou', 'proud'), ' of your ', w('gwong_dung_waa', 'Cantonese'), ' ', w('man_faa', 'culture'), '?'],
              '係時候喺廣州塔下面打電話俾聖蓋博婆婆！點樣同佢講你對廣東話文化好驕傲？',
              [
                {
                  segments: [w('ngo', 'I'), ' am ', w('hou', 'so'), ' ', w('giu_ngou', 'proud'), ' of ', w('gwong_dung_waa', 'Cantonese'), ' ', w('man_faa', 'culture'), '! (Call Po-Po & Start 12D)'],
                  action: [
                    { type: 'setFlag', key: 'ch12_call_popo', value: true },
                    { type: 'startLesson', lessonId: 'lesson_12d' },
                  ],
                },
                {
                  segments: [w('ngo', 'I'), ' ', w('m_sik', 'don’t know'), ' ', w('gwong_dung_waa', 'Cantonese'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    ['Don’t sell yourself short — ', w('nei', 'you'), ' speak ', w('lau_lei', 'fluent'), ' ', w('gwong_dung_waa', 'Cantonese'), ' now! Tell ', w('po_po', 'Po-Po'), ' you are ', w('giu_ngou', 'proud'), '!'],
                    '唔好謙虛啦，你廣東話已經好流利！同婆婆講你好驕傲！'
                  ),
                },
              ]
            ),
          ],
        },
        {
          condition: { lessonDone: 'lesson_12d', flagNotSet: 'ch12_call_popo' },
          lines: [
            line(
              [w('po_po', 'Po-Po'), ' was ', w('hou', 'so'), ' ', w('gam_dung', 'moved'), ' on the phone! Now step forward for the Grand Finale Chop Trial!'],
              '婆婆喺電話度好感動呀！而家準備好終極印章試煉！'
            ),
          ],
          onComplete: [{ type: 'setFlag', key: 'ch12_call_popo', value: true }],
        },
        // Step 5: Grand Finale Chop Trial 12!
        {
          condition: {
            allLessonsDone: ['lesson_12a', 'lesson_12b', 'lesson_12c', 'lesson_12d'],
            trialNotDone: 'trial_12',
          },
          lines: [
            line(
              ['Two hundred forty ', w('gwong_dung_waa', 'Cantonese'), ' words mastered! Pass the Canton Tower Grand Finale Trial to claim the twelfth Chop Stamp and the Roots Medallion!'],
              '二百四十個廣東話詞語全部學齊！通過廣州塔終極印章試煉攞第十二個小蠻腰印同尋根紀念章！',
              [
                {
                  label: 'Start Canton Tower Grand Finale Trial! (小蠻腰印)',
                  action: { type: 'startChopTrial', trialId: 'trial_12' },
                },
                {
                  label: 'Review CantoDex first',
                  action: { type: 'openCantoDex' },
                },
              ]
            ),
          ],
        },
        // Post-finale celebration
        {
          lines: [
            line(
              [w('gou_hing', 'Joyful'), ' and ', w('gam_dung', 'moved'), '! Carry your ', w('mung_soeng', 'dreams'), ' and ', w('gwong_dung_waa', 'Cantonese'), ' ', w('wing_jyun', 'forever'), ' — ', w('zan_zung', 'take care'), ' and ', w('zoi_wui', 'until we meet again'), '!'],
              '好高興又好感動！帶住夢想同廣東話永遠行落去，珍重，再會！',
              [
                {
                  label: 'Take the Full 240-Word Mastery Smart Test!',
                  action: { type: 'openSmartTest' },
                },
                {
                  label: 'Rematch Canton Tower Grand Finale Trial',
                  action: { type: 'startChopTrial', trialId: 'trial_12' },
                },
                {
                  segments: [w('do_ze_saai', 'Thank you so much'), ', Auntie Yuet! ', w('zoi_wui', 'Until we meet again'), '!'],
                  reply: line(
                    [w('zoi_wui', 'Until we meet again'), '! ', w('gwong_zau', 'Guangzhou'), ' will ', w('wing_jyun', 'forever'), ' ', w('fun_jing', 'welcome'), ' ', w('nei', 'you'), ' home!'],
                    '再會！廣州永遠歡迎你返嚟！'
                  ),
                },
              ]
            ),
          ],
        },
      ],
    },
    {
      id: 'uncle_wing_tower',
      name: 'Uncle Wing',
      cantoName: '榮叔',
      jyutpingName: 'wing4 suk1',
      style: 'uncle_wing',
      x: 15, y: 8, dir: 'left',
      dialogues: [
        // Step 3: Retryable fluency check + Lesson 12C!
        {
          condition: { lessonDone: 'lesson_12b', lessonNotDone: 'lesson_12c' },
          lines: [
            line(
              [w('nei_hou', 'Hello'), ', ', w('ngo', 'my'), ' ', w('pang_jau', 'friend'), '! From Shamian Pier to Canton Tower — I am ', w('hou', 'so'), ' ', w('gam_dung', 'moved'), ' and ', w('giu_ngou', 'proud'), '! Quick check: which word means ', w('giu_ngou', 'proud'), '?'],
              '你好我嘅朋友！由沙面碼頭行到廣州塔，我好感動又好驕傲！考下你：邊個詞語代表驕傲？',
              [
                {
                  segments: [w('giu_ngou', 'Proud'), '! (Celebrate & Start 12C)'],
                  action: [
                    { type: 'setFlag', key: 'ch12_pass_checked', value: true },
                    { type: 'startLesson', lessonId: 'lesson_12c' },
                  ],
                },
                {
                  segments: [w('geng', 'Afraid'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    ['Nothing to be ', w('geng', 'afraid'), ' of anymore! Try ', w('giu_ngou', 'proud'), '!'],
                    '你已經完全唔使驚啦！試下揀「驕傲」！'
                  ),
                },
              ]
            ),
          ],
        },
        {
          condition: { lessonDone: 'lesson_12c', flagNotSet: 'ch12_pass_checked' },
          lines: [
            line(
              ['Your ', w('gwong_dung_waa', 'Cantonese'), ' is so ', w('lau_lei', 'fluent'), ' now! Go talk to Auntie Yuet to call ', w('po_po', 'Po-Po'), ' and finish Lesson 12D!'],
              '你嘅廣東話已經好流利啦！去搵粵姨打電話俾婆婆同完成第十二課丁！'
            ),
          ],
          onComplete: [{ type: 'setFlag', key: 'ch12_pass_checked', value: true }],
        },
        {
          lines: [
            line(
              [w('gai_zuk', 'Keep'), ' ', w('lin_zaap', 'practicing'), ' in the ', w('zoeng_loi', 'future'), ' — ', w('po_po', 'Po-Po'), ' and ', w('gung_gung', 'Gong-Gong'), ' will be ', w('hou', 'so'), ' ', w('gou_hing', 'happy'), '!'],
              '將來繼續練習，婆婆同公公實好高興！'
            ),
          ],
        },
      ],
    },
  ];

  return {
    id: 'canton_tower',
    name: 'Canton Tower & Haixinsha Plaza',
    cantoName: '廣州塔海心沙',
    jyutpingName: 'gwong2 zau1 taap3 hoi2 sam1 saa1',
    district: 'Haizhu · Canton Tower',
    bgm: 'finale',
    width,
    height,
    spawn: { x: 11, y: 3, dir: 'down' },
    ground,
    decor,
    overhead,
    solid,
    warps,
    signs,
    npcs,
  };
}
