// src/data/maps/yuexiu_park.js
// Chapter 6: Yuexiu Hill & Zhenhai Tower (越秀山鎮海樓) — 4-beat Wagotabi Finale
// (Lesson 6A -> Five Rams Clue + 6B -> Sam & Lok + 6C -> Lok Reflection + 6D -> Final Chop Trial 6 & Five Rams Scroll!)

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

export function createYuexiuPark() {
  const width = 22;
  const height = 16;
  const ground = createLayer(width, height, T.GRASS);
  const decor = createLayer(width, height, null);
  const overhead = createLayer(width, height, null);

  fillRect(ground, 0, 0, 22, 2, T.WATER);
  fillRect(ground, 0, 2, 22, 2, T.COBBLESTONE);
  for (let x = 0; x < 22; x++) setTile(decor, x, 2, T.RAILING_H);
  setTile(decor, 3, 2, T.VIEW_TELESCOPE);
  setTile(decor, 18, 2, T.VIEW_TELESCOPE);

  fillRect(ground, 7, 3, 8, 5, T.WOOD_FLOOR);
  fillRect(ground, 7, 3, 8, 1, T.ZHENHAI_WALL);
  fillRect(overhead, 6, 2, 10, 1, T.ROOF_ZHENHAI);
  setTile(overhead, 7, 3, T.LANTERN);
  setTile(overhead, 14, 3, T.LANTERN);
  setTile(overhead, 7, 7, T.LANTERN);
  setTile(overhead, 14, 7, T.LANTERN);

  setTile(decor, 7, 4, T.PAGODA_PILLAR);
  setTile(decor, 14, 4, T.PAGODA_PILLAR);
  setTile(decor, 7, 7, T.PAGODA_PILLAR);
  setTile(decor, 14, 7, T.PAGODA_PILLAR);
  setTile(decor, 12, 4, T.GONG_STAND);

  setTile(decor, 5, 5, T.FIVE_RAMS_STATUE);

  fillRect(ground, 9, 8, 4, 3, T.STONE_STEPS);
  fillRect(ground, 9, 11, 4, 5, T.GRASS_PATH);
  fillRect(ground, 3, 11, 16, 2, T.GRASS_PATH);
  fillRect(ground, 3, 4, 3, 8, T.GRASS_PATH);
  fillRect(ground, 16, 4, 3, 8, T.GRASS_PATH);

  for (const [tx, ty] of [[1, 4], [1, 10], [20, 4], [20, 10], [5, 14], [16, 14]]) {
    setTile(decor, tx, ty, T.KAPOK_TREE);
  }
  for (const [tx, ty] of [[1, 7], [1, 13], [20, 7], [20, 13]]) {
    setTile(decor, tx, ty, T.BANYAN_TREE);
  }
  setTile(decor, 6, 9, T.PLANTER);
  setTile(decor, 15, 9, T.PLANTER);
  setTile(decor, 6, 13, T.PLANTER);
  setTile(decor, 15, 13, T.PLANTER);
  setTile(decor, 4, 8, T.BENCH);
  setTile(decor, 17, 8, T.BENCH);

  setTile(decor, 8, 13, T.PARK_SIGN);

  setTile(ground, 10, 15, T.WARP_EXIT);
  setTile(ground, 11, 15, T.WARP_EXIT);
  fillRect(ground, 19, 11, 3, 2, T.GRASS_PATH);
  setTile(ground, 21, 11, T.WARP_EXIT);
  setTile(ground, 21, 12, T.WARP_EXIT);

  const warps = [
    {
      x: 10, y: 15,
      targetMap: 'guangzhou_metro', targetX: 10, targetY: 3, targetDir: 'down',
      label: 'Guangzhou Metro', cantoLabel: '返廣州地鐵站',
    },
    {
      x: 11, y: 15,
      targetMap: 'guangzhou_metro', targetX: 11, targetY: 3, targetDir: 'down',
      label: 'Guangzhou Metro', cantoLabel: '返廣州地鐵站',
    },
    {
      x: 21, y: 11,
      targetMap: 'baiyun_mountain', targetX: 10, targetY: 13, targetDir: 'up',
      label: 'Baiyun Mountain', cantoLabel: '白雲山',
    },
    {
      x: 21, y: 12,
      targetMap: 'baiyun_mountain', targetX: 11, targetY: 13, targetDir: 'up',
      label: 'Baiyun Mountain', cantoLabel: '白雲山',
    },
  ];

  const solid = buildSolidGrid(width, height, ground, decor, warps);

  const signs = [
    {
      x: 5, y: 5,
      title: 'Five Rams Sculpture (五羊石像)',
      cantoTitle: '五羊石像傳說',
      lines: [
        line(
          ['Legend says ', w('ng', 'five'), ' immortals rode ', w('ng', 'five'), ' rams carrying rice stalks to ', w('gwong_zau', 'Guangzhou'), ', so ', w('gwong_zau', 'Guangzhou'), ' is called the City of Rams!'],
          '傳說五位仙人騎住五隻仙羊送稻穗到廣州，所以廣州叫做羊城！'
        ),
      ],
      onComplete: [
        { type: 'setFlag', key: 'ch6_clue_rams', value: true },
        { type: 'toast', title: 'Clue Found: Five Rams Legend', subtitle: '五隻仙羊送稻穗 · 羊城', icon: '🔎' },
      ],
    },
    {
      x: 3, y: 2,
      title: 'Pearl River & Canton Tower Overlook',
      cantoTitle: '珠江與廣州塔觀景台',
      lines: [
        line(
          ['Looking from Yuexiu Hill toward the Pearl River and Canton Tower — truly ', w('hou', 'so'), ' ', w('leng', 'beautiful'), '!'],
          '由越秀山望向珠江同廣州塔，真係好靚！'
        ),
      ],
    },
    {
      x: 18, y: 2,
      title: 'Eastern Skyline Telescope',
      cantoTitle: '羊城全景望遠鏡',
      lines: [
        line(
          [w('gam_jat', 'Today'), ' ', w('nei', 'you'), ' can look out at once over every place in ', w('gwong_zau', 'Guangzhou'), ' ', w('nei', 'you'), ' walked!'],
          '今日你可以一次過望晒你行過嘅廣州地方！'
        ),
      ],
    },
    {
      x: 8, y: 13,
      title: 'Zhenhai Five-Story Pavilion Plaque',
      cantoTitle: '鎮海樓歷史牌',
      lines: [
        line(
          ['Built in 1380, Zhenhai Tower ("Five-Story Pagoda") has watched over ', w('gwong_zau', 'Guangzhou'), ' for over six hundred years!'],
          '始建於一三八零年嘅鎮海樓（五層樓），守護廣州六百幾年！'
        ),
      ],
    },
    {
      x: 12, y: 4,
      title: 'Master’s Brass Gong',
      cantoTitle: '武館銅鑼',
      lines: [
        line(
          ['"', w('hok', 'Learn'), ' ', w('gwong_dung_waa', 'Cantonese'), ', ', w('hou', 'very'), ' ', w('hoi_sam', 'happy'), '!"'],
          '「學廣東話，好開心！」'
        ),
      ],
    },
  ];

  const npcs = [
    {
      id: 'master_wong',
      name: 'Grandmaster Wong',
      cantoName: '黃師父',
      jyutpingName: 'wong4 si1 fu2',
      style: 'master_wong',
      x: 10, y: 5, dir: 'down',
      dialogues: [
        // Step 1: Lesson 6A (Time Words)
        {
          condition: { lessonNotDone: 'lesson_6a' },
          lines: [
            line(
              [w('nei_hou', 'Hello'), '! ', w('gam_jat', 'Today'), ' ', w('nei', 'you'), ' returned from the 626 to your grandparents’ ', w('gwong_zau', 'Guangzhou'), ' Yuexiu Hill Zhenhai Tower — truly ', w('jam_seoi_si_jyun', 'remembering the source'), '.'],
              '你好！今日你由六二六返到祖輩嘅廣州越秀山鎮海樓，真正做到飲水思源。'
            ),
            line(
              ['Let’s begin our final chapter with Lesson 6A: ', w('cam_jat', 'yesterday'), ', ', w('gam_jat', 'today'), ', and ', w('ting_jat', 'tomorrow'), '!'],
              '一齊開始最後一章第六課甲：尋日、今日同聽日！',
              [
                {
                  label: 'Start Lesson 6A: Time Words (5 words)',
                  action: { type: 'startLesson', lessonId: 'lesson_6a' },
                },
                {
                  label: 'Let me admire the Five Rams statue first',
                  reply: line(
                    ['Enjoy the kapok blossoms slowly — ', w('gam_jat', 'today'), ' the ', w('gwong_zau', 'Guangzhou'), ' scenery is ', w('hou', 'very'), ' ', w('leng', 'beautiful'), '!'],
                    '慢慢欣賞木棉花，今日廣州風景好靚！'
                  ),
                },
              ]
            ),
          ],
        },
        // Step 2a: Needs Five Rams Clue
        {
          condition: { lessonDone: 'lesson_6a', flagNotSet: 'ch6_clue_rams', lessonNotDone: 'lesson_6b' },
          lines: [
            line(
              ['Before Lesson 6B, step west outside the pavilion and inspect the Five Rams Sculpture plaque!'],
              '學第六課乙之前，行出西面睇下五羊石像傳說牌！'
            ),
          ],
        },
        // Step 2b: Clue found -> Retryable Five Rams check -> Lesson 6B
        {
          condition: { lessonDone: 'lesson_6a', flagSet: 'ch6_clue_rams', lessonNotDone: 'lesson_6b' },
          lines: [
            line(
              ['You read the Five Rams legend! Quick check: how many celestial rams blessed ', w('gwong_zau', 'Guangzhou'), '?'],
              '你睇咗五羊傳說啦！考下你：幾多隻仙羊祝福廣州？',
              [
                {
                  segments: [w('ng', 'Five'), ' rams!'],
                  action: { type: 'startLesson', lessonId: 'lesson_6b' },
                },
                {
                  segments: [w('saam', 'Three'), ' rams!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    ['Not ', w('saam', 'three'), '! Check the sculpture plaque west of the pavilion: ', w('ng', 'five'), ' rams!'],
                    '唔係三隻呀！睇下西面五羊石像牌：係五隻仙羊！'
                  ),
                },
              ]
            ),
          ],
        },
        // Step 3 reminder: Visit Sam & Lok
        {
          condition: { lessonDone: 'lesson_6b', lessonNotDone: 'lesson_6c' },
          lines: [
            line(
              ['Go enjoy the skyline overlook with Traveler Sam to the west, then talk to Student Lok on the eastern garden path for Lesson 6C!'],
              '去西面觀景台搵森姆睇風景，再搵東面樂仔學第六課丙！'
            ),
          ],
        },
        // Step 4a reminder: Reflect with Lok
        {
          condition: { lessonDone: 'lesson_6c', flagNotSet: 'ch6_lok_reunited', lessonNotDone: 'lesson_6d' },
          lines: [
            line(
              ['Share a final reflection with Student Lok on the eastern path, then return here for your final Lesson 6D!'],
              '同東面樂仔傾下你嘅尋根感受，再返嚟學最後嘅第六課丁！'
            ),
          ],
        },
        // Step 4b: Lok reunited -> Final Lesson 6D!
        {
          condition: { lessonDone: 'lesson_6c', flagSet: 'ch6_lok_reunited', lessonNotDone: 'lesson_6d' },
          lines: [
            line(
              ['You brought your grandparents’ vintage photo all the way back to Zhenhai Tower! Ready for our final five words and ', w('jam_seoi_si_jyun', 'remembering the source'), '?'],
              '你帶住公公婆婆嘅舊相返到鎮海樓！準備好學最後五個詞語同飲水思源未？',
              [
                {
                  label: 'Start Lesson 6D: Remember the Source (5 words + Grammar)',
                  action: { type: 'startLesson', lessonId: 'lesson_6d' },
                },
              ]
            ),
          ],
        },
        // Step 5: Final Chop Trial 6!
        {
          condition: {
            allLessonsDone: ['lesson_6a', 'lesson_6b', 'lesson_6c', 'lesson_6d'],
            trialNotDone: 'trial_6',
          },
          lines: [
            line(
              ['All one hundred twenty words learned! Pass my Five Rams Master Chop Trial to earn the sixth Roots Stamp and the Five Rams Heritage Scroll for ', w('po_po', 'Po-Po'), '!'],
              '一百二十個廣東話詞語全部學齊！通過我嘅越秀五羊印章試煉就可以攞到第六個印章同五羊尋根卷軸俾婆婆！',
              [
                {
                  label: 'Start Final Five Rams Master Chop Trial! (越秀五羊印)',
                  action: { type: 'startChopTrial', trialId: 'trial_6' },
                },
                {
                  label: 'Review CantoDex first',
                  action: { type: 'openCantoDex' },
                },
              ]
            ),
          ],
        },
        // Post-trial grandmaster mastery loop
        {
          lines: [
            line(
              [w('gam_jat', 'Today'), ' ', w('zou_mat_je', 'what are you doing'), '? ', w('ji_gaa', 'Now'), ' ', w('nei', 'you'), ' ', w('sik_know', 'know'), ' ', w('gwong_dung_waa', 'Cantonese'), ' — ', w('ngo', 'I'), ' am ', w('hou', 'so'), ' ', w('hoi_sam', 'happy'), '!'],
              '今日做乜嘢？而家你識廣東話，我好開心！',
              [
                {
                  label: 'Take the Full Mastery Smart Test!',
                  action: { type: 'openSmartTest' },
                },
                {
                  label: 'Rematch Five Rams Master Chop Trial',
                  action: { type: 'startChopTrial', trialId: 'trial_6' },
                },
                {
                  segments: [w('do_ze_saai', 'Thank you so much'), '! ', w('haa_ci', 'Next time'), ' ', w('ngo', 'I'), ' will ', w('faan_lai', 'come back'), '!'],
                  reply: line(
                    [w('gaa_jau', 'Keep going'), '! ', w('hok', 'Learning'), ' ', w('gwong_dung_waa', 'Cantonese'), ' every day is ', w('hou', 'so'), ' ', w('hoi_sam', 'happy'), w('aa', '!'), ' ', w('pang_jau', 'Friend'), '!'],
                    '加油！日日學廣東話，好開心呀朋友！'
                  ),
                },
              ]
            ),
          ],
        },
      ],
    },
    {
      id: 'tourist_sam_yuexiu',
      name: 'Traveler Sam',
      cantoName: '遊客森姆',
      jyutpingName: 'jau4 haak3 sam1 mou5',
      style: 'tourist_sam',
      x: 4, y: 4, dir: 'up',
      dialogues: [
        // Step 3a: Retryable skyline check with Sam
        {
          condition: { lessonDone: 'lesson_6b', flagNotSet: 'ch6_sam_chatted' },
          lines: [
            line(
              ['Whoa! Look at Canton Tower and the Five Rams from Yuexiu Hill — how do you say "very beautiful" in ', w('gwong_dung_waa', 'Cantonese'), '?'],
              '嘩！喺越秀山睇廣州塔同五羊石像，廣東話「好靚」點講？',
              [
                {
                  segments: [w('hou', 'Very'), ' ', w('leng', 'beautiful'), '!'],
                  action: [{ type: 'setFlag', key: 'ch6_sam_chatted', value: true }],
                  reply: line(
                    [w('hou', 'Very'), ' ', w('leng', 'beautiful'), '! ', w('do_ze', 'Thank you'), '! Student Lok is waiting for ', w('nei', 'you'), ' on the eastern garden path!'],
                    '好靚！多謝你！樂仔喺東面花園小路等你！'
                  ),
                },
                {
                  segments: [w('taai', 'Too'), ' ', w('gwai', 'expensive'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    ['Haha, the park view is free, not ', w('taai', 'too'), ' ', w('gwai', 'expensive'), '! Try ', w('hou', 'very'), ' ', w('leng', 'beautiful'), '!'],
                    '哈哈，風景免費唔係太貴呀！試下講「好靚」！'
                  ),
                },
              ]
            ),
          ],
        },
        {
          lines: [
            line(
              ['Whoa! The Five Rams Sculpture and ', w('gwong_zau', 'Guangzhou'), ' Yuexiu Hill are ', w('hou', 'so'), ' ', w('leng', 'beautiful'), w('aa', '!'), ' ', w('ngo', 'I'), ' am ', w('hou', 'so'), ' ', w('hoi_sam', 'happy'), '!'],
              '嘩！五羊石像同廣州越秀山好靚呀！我好開心！'
            ),
          ],
        },
      ],
    },
    {
      id: 'student_lok_yuexiu',
      name: 'Student Lok',
      cantoName: '樂仔',
      jyutpingName: 'lok6 zai2',
      style: 'student_lok',
      x: 16, y: 10, dir: 'left',
      dialogues: [
        // Step 3b: Lesson 6C!
        {
          condition: { lessonDone: 'lesson_6b', lessonNotDone: 'lesson_6c' },
          lines: [
            line(
              [w('nei_hou', 'Hello'), ', ', w('pang_jau', 'friend'), '! ', w('ji_cin', 'Before'), ' at Shamian ', w('nei', 'you'), ' ', w('m_sik', 'did not know'), ' a word, and ', w('ji_gaa', 'now'), ' ', w('nei', 'you'), ' ', w('sik_know', 'know'), ' ', w('gwong_dung_waa', 'Cantonese'), '! Ready for Lesson 6C?'],
              '你好朋友！以前喺沙面你唔識講，而家你識廣東話啦！準備好學第六課丙未？',
              [
                {
                  label: 'Start Lesson 6C: Warm Encouragement (5 words)',
                  action: { type: 'startLesson', lessonId: 'lesson_6c' },
                },
              ]
            ),
          ],
        },
        // Step 4: Retryable heritage reflection check!
        {
          condition: { lessonDone: 'lesson_6c', flagNotSet: 'ch6_lok_reunited' },
          lines: [
            line(
              ['Before ', w('nei', 'you'), ' climb up to Grandmaster Wong for Lesson 6D, what encouraging ', w('gwong_dung_waa', 'Cantonese'), ' cheer means "keep going / you got this"?'],
              '你上鎮海樓見黃師父學第六課丁之前，廣東話點樣同人打氣？',
              [
                {
                  segments: [w('gaa_jau', 'Keep going / You got this'), '!'],
                  action: [{ type: 'setFlag', key: 'ch6_lok_reunited', value: true }],
                  reply: line(
                    [w('gaa_jau', 'Keep going'), '! ', w('jat_ding', 'Definitely'), ' show ', w('po_po', 'Po-Po'), ' all six Chop Stamps! Head up to Grandmaster Wong for Lesson 6D!'],
                    '加油！一定要俾婆婆睇晒六個印章！上鎮海樓搵黃師父學第六課丁！'
                  ),
                },
                {
                  segments: [w('zoi_gin', 'Goodbye'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    [w('zoi_gin', 'Goodbye'), ' is farewell! Try the energetic cheer ', w('gaa_jau', 'keep going'), '!'],
                    '再見係講拜拜呀！試下講打氣嘅「加油」！'
                  ),
                },
              ]
            ),
          ],
        },
        {
          lines: [
            line(
              [w('nei_hou', 'Hello'), ', ', w('pang_jau', 'friend'), '! From ', w('m_sik', 'not knowing'), ' at Shamian to ', w('sik_know', 'knowing'), ' ', w('gwong_dung_waa', 'Cantonese'), ' ', w('ji_gaa', 'now'), ' — ', w('hou', 'so'), ' impressive', w('aa', '!')],
              '你好朋友！由沙面唔識講到而家識廣東話，好犀利呀！'
            ),
          ],
        },
      ],
    },
  ];

  return {
    id: 'yuexiu_park',
    name: 'Yuexiu Hill & Zhenhai Tower',
    cantoName: '越秀山鎮海樓',
    jyutpingName: 'jyut6 sau3 saan1 zan3 hoi2 lau4',
    district: 'Yuexiu · Yuexiu Hill',
    bgm: 'peak',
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
