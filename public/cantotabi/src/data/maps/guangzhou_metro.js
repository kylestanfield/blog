// src/data/maps/guangzhou_metro.js
// Chapter 4: Guangzhou Metro Gongyuanqian Station (廣州地鐵公園前站) — 4-beat Wagotabi progression
// (Yang Cheng Tong + Lesson 4A -> Exit Directory Clue + Exit Note + 4B -> Guide Sam + 4C -> Yuexiu Guide + 4D -> Chop Trial 4)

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

export function createGuangzhouMetro() {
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
  fillRect(ground, 10, 13, 2, 2, T.METRO_FLOOR);
  setTile(ground, 10, 14, T.WARP_EXIT);
  setTile(ground, 11, 14, T.WARP_EXIT);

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
    {
      x: 10, y: 14,
      targetMap: 'beijing_road', targetX: 10, targetY: 2, targetDir: 'down',
      label: 'Beijing Road', cantoLabel: '北京路步行街',
    },
    {
      x: 11, y: 14,
      targetMap: 'beijing_road', targetX: 11, targetY: 2, targetDir: 'down',
      label: 'Beijing Road', cantoLabel: '北京路步行街',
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
          [w('gwong_zau', 'Guangzhou'), ' ', w('dei_tit', 'Metro'), ' Gongyuanqian ', w('zaam', 'Station'), ' connects Line ', w('jat', '1'), ' and Line ', w('ji', '2'), ' — easy to ', w('zyun_ce', 'transfer'), '!'],
          '廣州地鐵公園前站連接一號線同二號線，好方便轉車！'
        ),
      ],
    },
    {
      x: 15, y: 1,
      title: 'Station Exit Directory',
      cantoTitle: '車站出口指示',
      lines: [
        line(
          [w('ceot_hau', 'Exit'), ' guide: ', w('zo', 'left'), ' goes to Shangxiajiu, ', w('jau', 'right'), ' goes to Liwan Grand Tea House, ', w('zik_haang', 'walk straight'), ' to Yuexiu Hill Zhenhai Tower!'],
          '出口指示：左邊去上下九，右邊去荔灣大茶樓，直行去越秀山鎮海樓！'
        ),
        line(
          [w('haang_lou', 'Walking'), ' to Liwan Grand Tea House takes only ', w('ng', 'five'), ' ', w('fan_zung', 'minutes'), ' — ', w('hou', 'very'), ' ', w('kan', 'near'), '!'],
          '行路去荔灣大茶樓只需五分鐘，好近！'
        ),
      ],
      onComplete: [
        { type: 'setFlag', key: 'ch4_clue_exits', value: true },
        { type: 'toast', title: 'Clue Found: Station Exits', subtitle: '左：上下九 · 右：荔灣大茶樓 · 直行：越秀山', icon: '🔎' },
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
        // Step 1: Give Yang Cheng Tong + Lesson 4A
        {
          condition: { lessonNotDone: 'lesson_4a' },
          lines: [
            line(
              [w('nei_hou', 'Hello'), '! ', w('fun_jing', 'Welcome'), ' to ', w('gwong_zau', 'Guangzhou'), ' ', w('dei_tit', 'Metro'), ' Gongyuanqian ', w('zaam', 'Station'), '! There is no 10 Freeway traffic here!'],
              '你好！歡迎嚟到廣州地鐵公園前站！呢度唔似十號公路咁塞車！'
            ),
            line(
              ['Take this Yang Cheng Tong transit card to ', w('jap_zaap', 'enter the gate'), ', and let’s start Lesson 4A!'],
              '拎好呢張羊城通入閘，一齊開始第四課甲！',
              [
                {
                  label: 'Take Yang Cheng Tong & Start Lesson 4A (5 words)',
                  action: [
                    { type: 'giveItem', itemId: 'yang_cheng_tong' },
                    { type: 'startLesson', lessonId: 'lesson_4a' },
                  ],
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
        // Step 2a: Needs Exit Directory Clue
        {
          condition: { lessonDone: 'lesson_4a', flagNotSet: 'ch4_clue_exits', lessonNotDone: 'lesson_4b' },
          lines: [
            line(
              ['Before Lesson 4B, walk east along the north wall and read the Station Exit Directory plaque!'],
              '學第四課乙之前，去北牆東面睇下車站出口指示牌！'
            ),
          ],
          onComplete: [{ type: 'giveItem', itemId: 'yang_cheng_tong' }],
        },
        // Step 2b: Clue found -> Retryable Exit check -> Give Metro Exit Note + Lesson 4B
        {
          condition: { lessonDone: 'lesson_4a', flagSet: 'ch4_clue_exits', lessonNotDone: 'lesson_4b' },
          lines: [
            line(
              ['You checked the ', w('ceot_hau', 'exit'), ' directory! Quick check: which way ', w('heoi', 'goes'), ' to Liwan Grand Tea House?'],
              '你睇咗出口指示牌啦！考下你：邊邊去荔灣大茶樓？',
              [
                {
                  segments: [w('jau', 'Right'), ' (East)!'],
                  action: [
                    { type: 'giveItem', itemId: 'metro_map_clue' },
                    { type: 'startLesson', lessonId: 'lesson_4b' },
                  ],
                },
                {
                  segments: [w('zo', 'Left'), ' (West)!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    [w('zo', 'Left'), ' goes back to Shangxiajiu! Check the exit board: Liwan Tea House is to the ', w('jau', 'right'), '!'],
                    '左邊係返去上下九㗎！睇下出口指示：荔灣大茶樓喺右邊！'
                  ),
                },
              ]
            ),
          ],
        },
        // Step 3 reminder: Deliver Exit Note to Sam
        {
          condition: { lessonDone: 'lesson_4b', flagNotSet: 'ch4_tourist_guided', lessonNotDone: 'lesson_4c' },
          lines: [
            line(
              ['Take that Metro Exit Note to Lost Traveler Sam down by the yellow platform line so he can find Liwan Tea House!'],
              '唔該拎張出口路線紙去黃線隔離幫遊客森姆搵荔灣大茶樓！'
            ),
          ],
          onComplete: [{ type: 'giveItem', itemId: 'metro_map_clue' }],
        },
        // Step 3b: Sam guided -> Lesson 4C
        {
          condition: { lessonDone: 'lesson_4b', flagSet: 'ch4_tourist_guided', lessonNotDone: 'lesson_4c' },
          lines: [
            line(
              ['Sam found his way thanks to ', w('nei', 'you'), '! Ready for Lesson 4C: Positions and Station Gates?'],
              '多得你森姆識路啦！準備好學第四課丙位置同入閘出閘未？',
              [
                {
                  label: 'Start Lesson 4C: Positions & Gates (5 words)',
                  action: { type: 'startLesson', lessonId: 'lesson_4c' },
                },
              ]
            ),
          ],
        },
        // Step 4a reminder: Check with Yuexiu Exit Guide
        {
          condition: { lessonDone: 'lesson_4c', flagNotSet: 'ch4_guide_checked', lessonNotDone: 'lesson_4d' },
          lines: [
            line(
              ['Now go speak with the Yuexiu Exit Guide by the north doorway, then return here for Lesson 4D!'],
              '而家去北面出口搵越秀山導覽員，跟住返嚟學第四課丁！'
            ),
          ],
        },
        // Step 4b: Guide checked -> Lesson 4D
        {
          condition: { lessonDone: 'lesson_4c', flagSet: 'ch4_guide_checked', lessonNotDone: 'lesson_4d' },
          lines: [
            line(
              ['Awesome navigation! Ready for Lesson 4D: Travel Time and Location Grammar?'],
              '指路好叻！準備好學第四課丁時間同位置文法未？',
              [
                {
                  label: 'Start Lesson 4D: Time & Distance (5 words + Grammar)',
                  action: { type: 'startLesson', lessonId: 'lesson_4d' },
                },
              ]
            ),
          ],
        },
        // Step 5: Chop Trial 4!
        {
          condition: {
            allLessonsDone: ['lesson_4a', 'lesson_4b', 'lesson_4c', 'lesson_4d'],
            trialNotDone: 'trial_4',
          },
          lines: [
            line(
              ['You mastered all twenty Metro and direction words! Pass my Gongyuanqian Chop Trial to earn the Guangzhou Metro Stamp!'],
              '你學齊廿個地鐵同問路詞語啦！通過我嘅公園前印章試煉就可以攞到地鐵印！',
              [
                {
                  label: 'Start Gongyuanqian Chop Trial! (地鐵印)',
                  action: { type: 'startChopTrial', trialId: 'trial_4' },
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
              [w('nei_hou', 'Hello'), '! ', w('dei_tit', 'Metro'), ' Line ', w('jat', '1'), ' and Line ', w('ji', '2'), ' are running normally — ', w('bin_dou', 'where'), ' do ', w('nei', 'you'), ' want to ', w('heoi', 'go'), '?'],
              '你好！地鐵一號線同二號線服務正常，你想去邊度？',
              [
                {
                  label: 'Rematch Gongyuanqian Chop Trial',
                  action: { type: 'startChopTrial', trialId: 'trial_4' },
                },
                {
                  label: 'Quiz Chapter 4 Directions',
                  action: {
                    type: 'openSmartTest',
                    focusWordIds: ['heoi', 'bin_dou', 'zo', 'jau', 'zik_haang', 'dei_tit', 'ceot_hau', 'zyun_ce', 'gei_noi', 'fan_zung'],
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
        // Step 3: Deliver Metro Exit Note with retryable direction check + start Lesson 4C!
        {
          condition: { lessonDone: 'lesson_4b', flagNotSet: 'ch4_tourist_guided' },
          lines: [
            line(
              [w('m_goi', 'Excuse me'), '! ', w('ngo', 'I'), ' want to ', w('heoi', 'go'), ' to Liwan Grand Tea House — ', w('bin_dou', 'where'), ' is it? Is it ', w('jyun', 'far'), '?'],
              '唔該！我想去荔灣大茶樓，喺邊度？遠唔遠？',
              [
                {
                  segments: [w('jau', 'Right'), '! ', w('hou', 'Very'), ' ', w('kan', 'near'), '! (Hand over Metro Exit Note)'],
                  action: [
                    { type: 'takeItem', itemId: 'metro_map_clue' },
                    { type: 'setFlag', key: 'ch4_tourist_guided', value: true },
                    { type: 'startLesson', lessonId: 'lesson_4c' },
                  ],
                },
                {
                  segments: [w('zo', 'Left'), '! ', w('hou', 'Very'), ' ', w('jyun', 'far'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    ['Wait, isn’t ', w('zo', 'left'), ' back toward Shangxiajiu? Check the Exit Directory: Liwan Tea House is ', w('jau', 'right'), ' and ', w('kan', 'near'), '!'],
                    '等陣，左邊唔係返上下九咩？睇下出口牌：荔灣大茶樓喺右邊好近呀！'
                  ),
                },
              ]
            ),
          ],
        },
        {
          lines: [
            line(
              [w('do_ze', 'Thank you'), '! ', w('ngo', 'I'), ' can already smell the aroma of ', w('haa_gaau', 'har gow'), ' to the ', w('jau', 'right'), '!'],
              '多謝你！我已經聞到右邊飄過嚟嘅蝦餃香！'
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
        // Step 4: Retryable transit/exit check!
        {
          condition: { lessonDone: 'lesson_4c', flagNotSet: 'ch4_guide_checked' },
          lines: [
            line(
              ['Heading to Yuexiu Hill later? Quick check: from the Station Exit Directory, how do you walk to Yuexiu Hill Zhenhai Tower?'],
              '陣間上越秀山呀？考下你：出口指示寫點樣去越秀山鎮海樓？',
              [
                {
                  segments: [w('zik_haang', 'Walk straight'), ' ahead!'],
                  action: [{ type: 'setFlag', key: 'ch4_guide_checked', value: true }],
                  reply: line(
                    ['Exactly right! ', w('zik_haang', 'Walk straight'), ' north! Return to the Metro Clerk for Lesson 4D!'],
                    '答啱晒！直行向北！返去搵地鐵站務員學第四課丁！'
                  ),
                },
                {
                  segments: [w('zo', 'Left'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    ['Not ', w('zo', 'left'), '! Look at the north doorway right beside me — ', w('zik_haang', 'walk straight'), '!'],
                    '唔係左邊呀！睇下我隔離北面出口：係直行！'
                  ),
                },
              ]
            ),
          ],
        },
        {
          lines: [
            line(
              ['Walk through ', w('ni_go', 'this'), ' ', w('ceot_hau', 'exit'), ' to climb Yuexiu Hill and see the Five Rams Sculpture and Zhenhai Tower!'],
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
