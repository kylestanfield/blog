// src/data/maps/shangxiajiu.js
// Chapter 3: Shangxiajiu Qilou Street (上下九步行街) — 4-beat Wagotabi progression
// (Lesson 3A -> Price Board Clue + 3B -> Granny Ling + 3C -> Bargain Souvenir Box + 3D -> Chop Trial 3)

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

export function createShangxiajiu() {
  const width = 24;
  const height = 16;
  const ground = createLayer(width, height, T.ASPHALT);
  const decor = createLayer(width, height, null);
  const overhead = createLayer(width, height, null);

  fillRect(ground, 0, 0, 24, 2, T.QILOU_WALL);
  fillRect(ground, 11, 0, 2, 2, T.ASPHALT);
  setTile(ground, 11, 0, T.ASPHALT_LINE_V);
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
    {
      x: 11, y: 0,
      targetMap: 'chen_clan', targetX: 10, targetY: 13, targetDir: 'up',
      label: 'Chen Clan Hall', cantoLabel: '陳家祠',
    },
    {
      x: 12, y: 0,
      targetMap: 'chen_clan', targetX: 11, targetY: 13, targetDir: 'up',
      label: 'Chen Clan Hall', cantoLabel: '陳家祠',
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
          ['Count in ', w('gwong_dung_waa', 'Cantonese'), ': ', w('jat', 'one'), ', ', w('ji', 'two'), ', ', w('saam', 'three'), ', ', w('sei', 'four'), ', ', w('ng', 'five'), ', ', w('luk', 'six'), ', ', w('cat', 'seven'), ', ', w('baat', 'eight'), ', ', w('gau', 'nine'), ', ', w('sap', 'ten'), '!'],
          '用廣東話數數：一、二、三、四、五、六、七、八、九、十！'
        ),
      ],
      onComplete: [
        { type: 'setFlag', key: 'ch3_clue_prices', value: true },
        { type: 'toast', title: 'Clue Found: Stall Price Board', subtitle: '荔枝十蚊 · 甜柑五蚊', icon: '🔎' },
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
        // Step 1: Lesson 3A (Numbers 1-5)
        {
          condition: { lessonNotDone: 'lesson_3a' },
          lines: [
            line(
              ['Come browse ', w('sau_seon', 'souvenirs'), ' under the Qilou arcade! Buying them for ', w('po_po', 'Po-Po'), ' and Mom in San Gabriel?'],
              '埋嚟騎樓下睇手信呀！買俾聖蓋博嘅婆婆同媽咪？'
            ),
            line(
              ['Don’t pay 626 tourist prices! First ', w('hok', 'learn'), ' numbers ', w('jat', 'one'), ' to ', w('ng', 'five'), ' in Lesson 3A!'],
              '唔好俾六二六遊客價呀！先喺第三課甲學數字一到五！',
              [
                {
                  label: 'Start Lesson 3A: Numbers 1-5 (5 words)',
                  action: { type: 'startLesson', lessonId: 'lesson_3a' },
                },
                {
                  label: 'I’ll browse the Qilou stalls first',
                  reply: line(
                    ['Stroll slowly, and find me again whenever you want to ', w('maai', 'buy'), ' ', w('sau_seon', 'souvenirs'), '!'],
                    '慢慢行，想買手信再搵我！'
                  ),
                },
              ]
            ),
          ],
        },
        // Step 2a: Needs price board clue
        {
          condition: { lessonDone: 'lesson_3a', flagNotSet: 'ch3_clue_prices', lessonNotDone: 'lesson_3b' },
          lines: [
            line(
              ['Good counting! Walk two steps east to check my Fruit Stall Price Board first, then come back for Lesson 3B!'],
              '數得好！行過去東面睇下我塊街市價錢牌，再返嚟學第三課乙！'
            ),
          ],
        },
        // Step 2b: Price board clue found -> Retryable check -> Lesson 3B
        {
          condition: { lessonDone: 'lesson_3a', flagSet: 'ch3_clue_prices', lessonNotDone: 'lesson_3b' },
          lines: [
            line(
              ['You read the price board! Quick check: ', w('gei_do_cin', 'how much'), ' are the sweet mandarins?'],
              '你睇咗價錢牌啦！考下你：甜柑幾多錢？',
              [
                {
                  segments: [w('ng', 'Five'), ' ', w('man', 'yuan'), '!'],
                  action: { type: 'startLesson', lessonId: 'lesson_3b' },
                },
                {
                  segments: [w('saam', 'Three'), ' ', w('man', 'yuan'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    ['Not ', w('saam', 'three'), ' ', w('man', 'yuan'), '! Look back at the Fruit Stall Price Board: mandarins are ', w('ng', 'five'), ' ', w('man', 'yuan'), '!'],
                    '唔係三蚊呀！睇真啲價錢牌：甜柑係五蚊！'
                  ),
                },
              ]
            ),
          ],
        },
        // Step 3 reminder: Send player to Granny Ling for 3C
        {
          condition: { lessonDone: 'lesson_3b', lessonNotDone: 'lesson_3c' },
          lines: [
            line(
              ['Numbers one to ten mastered! Go help Granny Ling across the street compare prices and learn Lesson 3C!'],
              '一到十都識晒啦！去對面幫玲婆婆睇價錢，順便學第三課丙！'
            ),
          ],
        },
        // Step 4: Bargain for Po-Po's Souvenir Box + Lesson 3D!
        {
          condition: { lessonDone: 'lesson_3c', lessonNotDone: 'lesson_3d' },
          lines: [
            line(
              ['Granny Ling praised your bargaining! Now this ', w('sau_seon', 'souvenir'), ' box for ', w('po_po', 'Po-Po'), ' is ', w('jat', 'one'), ' ', w('baak', 'hundred'), ' ', w('man', 'yuan'), ' — what do you say if it’s too pricey?'],
              '玲婆婆讚你精明！婆婆呢盒手信一百蚊，太貴應該點講？',
              [
                {
                  segments: [w('taai', 'Too'), ' ', w('gwai', 'expensive'), '!'],
                  action: [
                    { type: 'setFlag', key: 'ch3_souvenir_bought', value: true },
                    { type: 'giveItem', itemId: 'souvenir_box' },
                    { type: 'startLesson', lessonId: 'lesson_3d' },
                  ],
                },
                {
                  segments: [w('hou', 'Very'), ' ', w('peng', 'cheap'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    ['Haha, if you say ', w('hou', 'very'), ' ', w('peng', 'cheap'), ', you’ll pay full tourist price! Try saying ', w('taai', 'too'), ' ', w('gwai', 'expensive'), '!'],
                    '哈哈，你講好平就會俾遊客價㗎！試下講「太貴」！'
                  ),
                },
              ]
            ),
          ],
        },
        {
          condition: { lessonDone: 'lesson_3d', flagNotSet: 'ch3_souvenir_bought' },
          lines: [
            line(
              ['Deal! Take this Shangxiajiu ', w('sau_seon', 'souvenir'), ' box for ', w('po_po', 'Po-Po'), '!'],
              '成交！呢盒上下九手信盒俾你帶返去俾婆婆！'
            ),
          ],
          onComplete: [
            { type: 'setFlag', key: 'ch3_souvenir_bought', value: true },
            { type: 'giveItem', itemId: 'souvenir_box' },
          ],
        },
        // Step 5: Chop Trial 3!
        {
          condition: {
            allLessonsDone: ['lesson_3a', 'lesson_3b', 'lesson_3c', 'lesson_3d'],
            trialNotDone: 'trial_3',
          },
          lines: [
            line(
              ['You’re sharp as a local shopper! Pass my Shangxiajiu Chop Trial to earn the Shangxiajiu Street Stamp!'],
              '你咁醒目！通過我嘅上下九印章試煉就可以攞到羊城街印！',
              [
                {
                  label: 'Start Shangxiajiu Chop Trial! (羊城街印)',
                  action: { type: 'startChopTrial', trialId: 'trial_3' },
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
              [w('nei_hou', 'Hello'), '! ', w('maai', 'Buying'), ' ', w('ni_go', 'this one'), ' for ', w('ng', 'five'), ' ', w('man', 'yuan'), ' is ', w('hou', 'very'), ' ', w('peng', 'cheap'), '! Head east to ', w('gwong_zau', 'Guangzhou'), ' ', w('dei_tit', 'Metro'), ' next!'],
              '你好！買呢個五蚊好平㗎！下一站向東去廣州地鐵站！',
              [
                {
                  label: 'Rematch Shangxiajiu Chop Trial',
                  action: { type: 'startChopTrial', trialId: 'trial_3' },
                },
                {
                  label: 'Quiz Chapter 3 Numbers & Market Words',
                  action: {
                    type: 'openSmartTest',
                    focusWordIds: ['jat', 'ng', 'luk', 'cat', 'baat', 'gau', 'sap', 'baak', 'gei_do_cin', 'sau_seon', 'taai'],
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
              [w('nei_hou', 'Hello'), '! ', w('gwong_zau', 'Guangzhou'), ' ', w('gwong_dung_waa', 'Cantonese'), ' has ', w('luk', 'six'), ' tones — it’s just like singing!'],
              '你好！廣州廣東話六個聲調好似唱歌咁！'
            ),
            line(
              ['Come play Tone Dash and ', w('teng', 'listen'), ' closely to all ', w('luk', 'six'), ' tones! Score ', w('ng', 'five'), ' ', w('baak', 'hundred'), ' points to clear my challenge!'],
              '嚟玩聲調衝刺，聽清楚六個聲調！攞五百分就過關！',
              [
                {
                  label: 'Play Tone Dash! (6-Tone Minigame)',
                  action: { type: 'openMinigame', gameId: 'tone_dash' },
                },
                {
                  label: 'Maybe after shopping',
                  reply: line(
                    ['Come jam with me anytime, ', w('pang_jau', 'friend'), w('aa', '!')],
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
        // Step 3: Retryable price check + Lesson 3C
        {
          condition: { lessonDone: 'lesson_3b', lessonNotDone: 'lesson_3c' },
          lines: [
            line(
              [w('m_goi', 'Excuse me'), ', my eyesight is blurry! On the fruit price board, ', w('gei_do_cin', 'how much'), ' are the Lingnan lychees?'],
              '唔該，我眼矇呀！價錢牌寫嶺南荔枝幾多錢？',
              [
                {
                  segments: [w('sap', 'Ten'), ' ', w('man', 'yuan'), '!'],
                  action: [
                    { type: 'setFlag', key: 'ch3_granny_helped', value: true },
                    { type: 'startLesson', lessonId: 'lesson_3c' },
                  ],
                },
                {
                  segments: [w('sei', 'Four'), ' ', w('man', 'yuan'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    ['Are lychees really ', w('sei', 'four'), ' ', w('man', 'yuan'), '? Check the Fruit Stall Price Board: ', w('sap', 'ten'), ' ', w('man', 'yuan'), '!'],
                    '荔枝真係四蚊？睇真啲價錢牌係十蚊呀！'
                  ),
                },
              ]
            ),
          ],
        },
        {
          condition: { lessonDone: 'lesson_3c', flagNotSet: 'ch3_granny_helped' },
          lines: [
            line(
              [w('do_ze', 'Thank you'), ' for reading the prices for me! Go bargain for ', w('po_po', 'Po-Po'), '’s ', w('sau_seon', 'souvenirs'), ' with Hawker Fan!'],
              '多謝你幫我睇價錢！返去搵芬姐買婆婆嘅手信啦！'
            ),
          ],
          onComplete: [{ type: 'setFlag', key: 'ch3_granny_helped', value: true }],
        },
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
