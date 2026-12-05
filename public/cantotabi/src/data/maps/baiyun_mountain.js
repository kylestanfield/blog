// src/data/maps/baiyun_mountain.js
// Chapter 11: Baiyun Mountain Trail (白雲山) — 4-beat Wagotabi progression
// (Lesson 11A -> Trail Timetable Clue + 11B -> Musician Fai + mountain_sketch + 11C -> Summit Reflection + 11D -> Chop Trial 11)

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

export function createBaiyunMountain() {
  const width = 22;
  const height = 16;
  const ground = createLayer(width, height, T.GRASS);
  const decor = createLayer(width, height, null);
  const overhead = createLayer(width, height, null);

  // Misty Cloud-Sea Summit Terrace along the north overlook (y=0..4)
  fillRect(ground, 0, 0, 22, 5, T.CLOUD_FLOOR);
  for (let x = 0; x < 22; x++) setTile(decor, x, 1, T.RAILING_H);
  setTile(decor, 5, 1, T.VIEW_TELESCOPE);
  setTile(decor, 16, 1, T.VIEW_TELESCOPE);

  // Granite mountain hiking steps & winding paths
  fillRect(ground, 9, 5, 4, 3, T.STONE_STEPS);
  fillRect(ground, 9, 8, 4, 8, T.GRASS_PATH);
  fillRect(ground, 3, 9, 16, 2, T.GRASS_PATH);
  fillRect(ground, 3, 5, 3, 5, T.GRASS_PATH);
  fillRect(ground, 16, 5, 3, 5, T.GRASS_PATH);

  // Serene Baiyun Mountain bamboo groves & blooming Kapok trees
  for (const [bx, by] of [
    [1, 3], [1, 6], [1, 9], [1, 12], [1, 14],
    [20, 3], [20, 6], [20, 9], [20, 12], [20, 14],
    [6, 6], [15, 6], [5, 13], [16, 13],
  ]) {
    setTile(decor, bx, by, T.BAMBOO_TREE);
  }
  setTile(decor, 3, 13, T.KAPOK_TREE);
  setTile(decor, 18, 13, T.KAPOK_TREE);
  setTile(decor, 7, 11, T.BENCH);
  setTile(decor, 14, 11, T.BENCH);

  // Inspectable Baiyun Trail Timetable & Moxing Ridge Overlook Plaque
  setTile(decor, 8, 12, T.PARK_SIGN);
  setTile(decor, 13, 3, T.SIGNBOARD);

  // Gentle summit pavilion lanterns
  setTile(overhead, 8, 2, T.LANTERN);
  setTile(overhead, 13, 2, T.LANTERN);

  // South trailhead return to Yuexiu Hill
  setTile(ground, 10, 15, T.WARP_EXIT);
  setTile(ground, 11, 15, T.WARP_EXIT);

  const warps = [
    {
      x: 10, y: 15,
      targetMap: 'yuexiu_park', targetX: 19, targetY: 11, targetDir: 'left',
      label: 'Yuexiu Hill', cantoLabel: '返越秀山',
    },
    {
      x: 11, y: 15,
      targetMap: 'yuexiu_park', targetX: 19, targetY: 12, targetDir: 'left',
      label: 'Yuexiu Hill', cantoLabel: '返越秀山',
    },
  ];

  const solid = buildSolidGrid(width, height, ground, decor, warps);

  const signs = [
    {
      x: 8, y: 12,
      title: 'Baiyun Trail Timetable',
      cantoTitle: '白雲山行山時間表',
      lines: [
        line(
          ['Baiyun ', w('saan', 'Mountain'), ' ', w('haang_saan', 'hiking'), ' club meets ', w('ziu_zou', 'early morning'), ' at ', w('cat', 'seven'), ' ', w('dim_zung', 'o’clock'), ', and walks ', w('bun', 'half'), ' an hour to the overlook!'],
          '白雲山行山隊朝早七點鐘集合，行半個鐘到觀景台！'
        ),
        line(
          ['Clue: don’t be ', w('ci', 'late'), ' — the ', w('wan', 'cloud'), '-sea ', w('fung_ging', 'scenery'), ' is clearest ', w('ziu_zou', 'in the morning'), '!'],
          '貼士：唔好遲到，朝早白雲風景最清楚！'
        ),
      ],
      onComplete: [
        { type: 'setFlag', key: 'ch11_clue_trail', value: true },
        { type: 'toast', title: 'Clue Found: Baiyun Timetable', subtitle: '朝早七點半行山 · 白雲風景', icon: '🔎' },
      ],
    },
    {
      x: 13, y: 3,
      title: 'Moxing Ridge Cloud Overlook',
      cantoTitle: '摩星嶺觀景牌',
      lines: [
        line(
          ['Above the ', w('wan', 'clouds'), ' on Baiyun ', w('saan', 'Mountain'), ' — perfect for ', w('jing_soeng', 'taking photos'), ' of ', w('gwong_zau', 'Guangzhou'), '’s ', w('fung_ging', 'scenery'), '!'],
          '企喺白雲山雲海上面影相，廣州風景一覽無遺！'
        ),
      ],
    },
  ];

  const npcs = [
    {
      id: 'elder_chung',
      name: 'Elder Chung',
      cantoName: '松叔',
      jyutpingName: 'cung4 suk1',
      style: 'elder_chung',
      x: 10, y: 3, dir: 'down',
      dialogues: [
        // Step 1: Lesson 11A (Clock Time & Parts of Day)
        {
          condition: { lessonNotDone: 'lesson_11a' },
          lines: [
            line(
              [w('zou_san', 'Good morning'), '! ', w('fun_jing', 'Welcome'), ' to misty Baiyun ', w('saan', 'Mountain'), '! ', w('ngo', 'I'), ' ', w('hai', 'am'), ' Elder Chung.'],
              '早晨！歡迎上到白雲山！我係松叔。'
            ),
            line(
              ['Up here we live by the mountain rhythm — ', w('ziu_zou', 'morning'), ', ', w('aan_zau', 'afternoon'), ', ', w('je_maan', 'evening'), ', and ', w('dim_zung', 'o’clock'), '! Ready for Lesson 11A?'],
              '山上最講究朝早、晏晝、夜晚同幾點鐘！準備好第十一課甲未？',
              [
                {
                  label: 'Start Lesson 11A: Parts of Day & Time (5 words)',
                  action: { type: 'startLesson', lessonId: 'lesson_11a' },
                },
                {
                  label: 'Let me breathe the bamboo air first',
                  reply: line(
                    ['Enjoy the emerald bamboo and white ', w('wan', 'clouds'), '!'],
                    '慢慢呼吸翠竹同白雲嘅清氣！'
                  ),
                },
              ]
            ),
          ],
        },
        // Step 2a: Needs Trail Timetable clue
        {
          condition: { lessonDone: 'lesson_11a', flagNotSet: 'ch11_clue_trail', lessonNotDone: 'lesson_11b' },
          lines: [
            line(
              ['Before Lesson 11B, walk down to the trailhead and inspect the Baiyun Trail Timetable sign!'],
              '學第十一課乙之前，行落去睇下白雲山行山時間表！'
            ),
          ],
        },
        // Step 2b: Clue found -> Retryable check -> Lesson 11B
        {
          condition: { lessonDone: 'lesson_11a', flagSet: 'ch11_clue_trail', lessonNotDone: 'lesson_11b' },
          lines: [
            line(
              ['You checked the trail timetable! Quick check: what time does the ', w('haang_saan', 'hiking'), ' club meet?'],
              '你睇咗行山時間表啦！考下你：行山隊幾點鐘集合？',
              [
                {
                  segments: [w('ziu_zou', 'Morning'), ' ', w('cat', 'seven'), ' ', w('dim_zung', 'o’clock'), '!'],
                  action: { type: 'startLesson', lessonId: 'lesson_11b' },
                },
                {
                  segments: [w('je_maan', 'Evening'), ' ', w('sap', 'ten'), ' ', w('dim_zung', 'o’clock'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    ['Too dark at ', w('je_maan', 'evening'), ' ', w('sap', 'ten'), '! Check the timetable: ', w('ziu_zou', 'morning'), ' ', w('cat', 'seven'), ' ', w('dim_zung', 'o’clock'), '!'],
                    '夜晚十點太黑啦！睇下時間表：係朝早七點鐘！'
                  ),
                },
              ]
            ),
          ],
        },
        // Step 3 reminder: Visit Musician Fai on the bamboo trail for 11C & mountain_sketch
        {
          condition: { lessonDone: 'lesson_11b', lessonNotDone: 'lesson_11c' },
          lines: [
            line(
              ['Musician Fai is singing along the western bamboo path! Go chat about hobbies and learn Lesson 11C!'],
              '阿輝喺西面竹林小路唱歌！去搵佢傾興趣，學第十一課丙！'
            ),
          ],
        },
        // Step 4: Deliver/confirm Mountain Postcard (mountain_sketch) & Lesson 11D!
        {
          condition: { lessonDone: 'lesson_11c', lessonNotDone: 'lesson_11d' },
          lines: [
            line(
              ['You captured the Cloud-Sea Postcard from Fai! Quick check: which phrase means "to ', w('jing_soeng', 'take photos'), '"?'],
              '你喺阿輝度攞到雲海明信片啦！考下你：邊個詞語代表影相？',
              [
                {
                  segments: [w('jing_soeng', 'Take photos'), '! (Confirm Postcard & Start 11D)'],
                  action: [
                    { type: 'setFlag', key: 'ch11_summit_photo', value: true },
                    { type: 'startLesson', lessonId: 'lesson_11d' },
                  ],
                },
                {
                  segments: [w('coeng_go', 'Sing songs'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    [w('coeng_go', 'Sing songs'), ' is for music! For camera snapshots, try ', w('jing_soeng', 'take photos'), '!'],
                    '唱歌係音樂呀！影風景應該揀「影相」！'
                  ),
                },
              ]
            ),
          ],
        },
        {
          condition: { lessonDone: 'lesson_11d', flagNotSet: 'ch11_summit_photo' },
          lines: [
            line(
              ['Wonderful ', w('fung_ging', 'scenery'), ' postcard! Now you are ready for the Baiyun Mountain Chop Trial!'],
              '張風景明信片好靚！而家準備好白雲山印章試煉啦！'
            ),
          ],
          onComplete: [{ type: 'setFlag', key: 'ch11_summit_photo', value: true }],
        },
        // Step 5: Chop Trial 11!
        {
          condition: {
            allLessonsDone: ['lesson_11a', 'lesson_11b', 'lesson_11c', 'lesson_11d'],
            trialNotDone: 'trial_11',
          },
          lines: [
            line(
              ['Pass my Baiyun Mountain Chop Trial to earn the Baiyun Seal and the Moxing Ridge Hiking Badge!'],
              '通過我嘅白雲山印章試煉就可以攞到白雲印同摩星嶺行山徽章！',
              [
                {
                  label: 'Start Baiyun Mountain Chop Trial! (白雲印)',
                  action: { type: 'startChopTrial', trialId: 'trial_11' },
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
              ['Only one final chapter remains! Board the Pearl River Cruise at Shamian Pier to reach sparkling Canton Tower Plaza!'],
              '仲差最後一章！去沙面碼頭搭珠江遊船去廣州塔海心沙廣場！',
              [
                {
                  label: 'Rematch Baiyun Mountain Chop Trial',
                  action: { type: 'startChopTrial', trialId: 'trial_11' },
                },
                {
                  label: 'Quiz Chapter 11 Time & Hobbies',
                  action: {
                    type: 'openSmartTest',
                    focusWordIds: ['ziu_zou', 'aan_zau', 'je_maan', 'dim_zung', 'bun', 'haang_saan', 'jing_soeng', 'coeng_go', 'saan', 'wan', 'fung_ging'],
                  },
                },
                {
                  segments: [w('do_ze', 'Thank you'), ', Elder Chung! ', w('zoi_gin', 'Goodbye'), '!'],
                  reply: line(
                    [w('zoi_gin', 'Goodbye'), '! Let’s ', w('joek', 'meet up'), ' again next ', w('zau_mut', 'weekend'), '!'],
                    '再見！下個週末再約行山！'
                  ),
                },
              ]
            ),
          ],
        },
      ],
    },
    {
      id: 'musician_fai_baiyun',
      name: 'Musician Fai',
      cantoName: '阿輝',
      jyutpingName: 'aa3 fai1',
      style: 'musician_fai',
      x: 4, y: 9, dir: 'right',
      dialogues: [
        // Step 3: Retryable hobby/hiking check + give mountain_sketch + Lesson 11C!
        {
          condition: { lessonDone: 'lesson_11b', lessonNotDone: 'lesson_11c' },
          lines: [
            line(
              [w('nei_hou', 'Hello'), '! On ', w('zau_mut', 'weekends'), ' I love ', w('haang_saan', 'hiking'), ' and ', w('coeng_go', 'singing'), ' here! Quick check: which word means ', w('haang_saan', 'hiking'), '?'],
              '你好！週末我最鍾意嚟行山同唱歌！考下你：邊個詞語代表行山？',
              [
                {
                  segments: [w('haang_saan', 'Hiking'), '! (Take Cloud-Sea Postcard & Start 11C)'],
                  action: [
                    { type: 'setFlag', key: 'ch11_clock_checked', value: true },
                    { type: 'giveItem', itemId: 'mountain_sketch' },
                    { type: 'startLesson', lessonId: 'lesson_11c' },
                  ],
                },
                {
                  segments: [w('teng_go', 'Listen to music'), '!'],
                  isWrong: true,
                  wrongFeedback: wrongFeedback(
                    [w('teng_go', 'Listen to music'), ' is great on headphones, but climbing the trail is ', w('haang_saan', 'hiking'), '!'],
                    '聽歌係戴耳機聽音樂呀！行上山頂係「行山」！'
                  ),
                },
              ]
            ),
          ],
        },
        {
          condition: { lessonDone: 'lesson_11c', flagNotSet: 'ch11_clock_checked' },
          lines: [
            line(
              ['Take this Cloud-Sea Postcard up to Elder Chung for Lesson 11D!'],
              '帶張雲海明信片上去搵松叔學第十一課丁！'
            ),
          ],
          onComplete: [
            { type: 'setFlag', key: 'ch11_clock_checked', value: true },
            { type: 'giveItem', itemId: 'mountain_sketch' },
          ],
        },
        {
          lines: [
            line(
              [w('coeng_go', 'Singing'), ' and ', w('teng_go', 'listening to songs'), ' beneath Baiyun ', w('wan', 'clouds'), ' is pure magic!'],
              '喺白雲山白雲下面唱歌同聽歌真係好正！'
            ),
          ],
        },
      ],
    },
  ];

  return {
    id: 'baiyun_mountain',
    name: 'Baiyun Mountain Trail',
    cantoName: '白雲山',
    jyutpingName: 'baak6 wan4 saan1',
    district: 'Baiyun · Moxing Ridge',
    bgm: 'peak',
    width,
    height,
    spawn: { x: 10, y: 13, dir: 'up' },
    ground,
    decor,
    overhead,
    solid,
    warps,
    signs,
    npcs,
  };
}
