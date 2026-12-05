// CantoTabi (粵旅) — 48 Bite-Sized 5-Word Guangzhou Cantonese Micro-Lessons
// 4 micro-lessons per district (lesson_Xa..lesson_Xd) × 5 words = 240 words across Chapters 1–12.
// Grammar spotlights sit on Xb and Xd (24 core grammar points total) so every lesson feels snappy!

import { LESSONS_EXP } from './lessons_exp.js';

export const LESSONS = [
  // =========================================================================
  // CHAPTER 1 — Shamian Pearl River Pier (沙面碼頭)
  // =========================================================================
  {
    id: 'lesson_1a',
    chapter: 1,
    part: 'a',
    mapId: 'shamian_pier',
    teacherId: 'uncle_wing',
    stampId: null,
    grammarIds: [],
    title: '1A · Shamian Pier Hellos',
    cantoTitle: '沙面碼頭：初見問候',
    jyutpingTitle: 'saa1 min2 maa5 tau4: co1 gin3 man6 hau6',
    subtitle: 'Fresh off the plane from LAX & the 626! Learn your first 5 Pearl River greetings with Uncle Wing.',
    introQuote: {
      canto: '早晨呀！歡迎由洛杉磯返嚟廣州！',
      jyutping: 'zou2 san4 aa3! fun1 jing4 jau4 lok6 caam3 gei1 faan1 lai4 gwong2 zau1!',
      english: 'Good morning! Welcome back to Guangzhou from Los Angeles!',
    },
    wordIds: ['nei_hou', 'zou_san', 'zoi_gin', 'gwong_zau', 'fun_jing'],
    groups: [
      {
        title: 'First Hellos in Guangzhou',
        wordIds: ['nei_hou', 'zou_san', 'zoi_gin', 'gwong_zau', 'fun_jing'],
        tip: 'You grew up hearing Po-Po say 早晨 (zou2 san4) in San Gabriel — now use it along the Pearl River in her hometown of 廣州 (gwong2 zau1)!',
        toneSpotlight: {
          tone: 2,
          title: 'Tone 2 (25) — High Rising',
          note: 'Like asking a surprised "Huh?" in English! Hear it rise crisply in 好 (hou2), 早 (zou2), and 廣 (gwong2).',
        },
      },
    ],
    checks: [
      {
        id: 'l1a_c1',
        type: 'listening',
        prompt: 'Listen to Uncle Wing’s morning greeting by the river. What did he say?',
        cantoPrompt: '早晨',
        targetWordId: 'zou_san',
        options: [
          { label: 'Good morning', sub: '早晨 (zou2 san4)', value: 'zou_san', correct: true },
          { label: 'Goodbye', sub: '再見 (zoi3 gin3)', value: 'zoi_gin', correct: false },
          { label: 'Welcome', sub: '歡迎 (fun1 jing4)', value: 'fun_jing', correct: false },
        ],
        explanation: '早晨 (zou2 san4) means "Good morning"!',
      },
      {
        id: 'l1a_c2',
        type: 'choice',
        prompt: 'How do you say "Welcome to Guangzhou!"?',
        targetWordId: 'gwong_zau',
        options: [
          { label: '歡迎嚟到廣州！', sub: 'fun1 jing4 lai4 dou3 gwong2 zau1!', value: 'welcome_gz', correct: true },
          { label: '再見廣州！', sub: 'zoi3 gin3 gwong2 zau1!', value: 'bye_gz', correct: false },
          { label: '早晨再見！', sub: 'zou2 san4 zoi3 gin3!', value: 'morn_bye', correct: false },
        ],
        explanation: '歡迎 (welcome) + 廣州 (Guangzhou)!',
      },
    ],
    completionMessage: '5 new words unlocked! Notice how greetings on Shamian Pier already turn into real Cantonese!',
  },

  {
    id: 'lesson_1b',
    chapter: 1,
    part: 'b',
    mapId: 'shamian_pier',
    teacherId: 'uncle_wing',
    stampId: null,
    grammarIds: ['gr_hai_neg'],
    title: '1B · Polite Canton & Self',
    cantoTitle: '沙面碼頭：禮貌與自我',
    jyutpingTitle: 'saa1 min2 maa5 tau4: lai5 maau6 jyu5 zi6 ngo5',
    subtitle: 'Master the golden rule of 唔該 vs 多謝 and introduce yourself using 係 (hai6).',
    introQuote: {
      canto: '唔該同多謝有分別，我教你分清楚！',
      jyutping: 'm4 goi1 tung4 do1 ze6 jau5 fan1 bit6, ngo5 gaau3 nei5 fan1 cing1 co2!',
      english: 'Excuse me and thank you have a difference, I will teach you to distinguish them clearly!',
    },
    wordIds: ['m_goi', 'do_ze', 'ngo', 'nei', 'hai'],
    groups: [
      {
        title: 'Thank You & Self',
        wordIds: ['m_goi', 'do_ze', 'ngo', 'nei', 'hai'],
        tip: 'Use 唔該 (m4 goi1) for services, favors, or "excuse me", and save 多謝 (do1 ze6) for gifts, red packets, or compliments!',
        toneSpotlight: {
          tone: 5,
          title: 'Tone 5 (23) — Low Rising',
          note: 'Starts low and lifts gently a notch — compare 我 (ngo5) and 你 (nei5)!',
        },
      },
    ],
    checks: [
      {
        id: 'l1b_c1',
        type: 'choice',
        prompt: 'A Pearl River ferry worker helps carry your bag. Which "thank you" fits a service?',
        targetWordId: 'm_goi',
        options: [
          { label: '唔該', sub: 'm4 goi1 — thank you (service)', value: 'm_goi', correct: true },
          { label: '多謝', sub: 'do1 ze6 — thank you (gift)', value: 'do_ze', correct: false },
          { label: '我係', sub: 'ngo5 hai6 — I am', value: 'hai', correct: false },
        ],
        explanation: '唔該 (m4 goi1) is always used for services, favors, and "excuse me"!',
      },
      {
        id: 'l1b_c2',
        type: 'choice',
        grammarId: 'gr_hai_neg',
        prompt: 'Grammar check: Which verb links a subject to a noun ("I ___ Chloe")?',
        targetWordId: 'hai',
        options: [
          { label: '係', sub: 'hai6 — to be (links nouns)', value: 'hai', correct: true },
          { label: '唔該', sub: 'm4 goi1 — excuse me', value: 'm_goi', correct: false },
          { label: '多謝', sub: 'do1 ze6 — thank you', value: 'do_ze', correct: false },
        ],
        explanation: 'Subject + 係 (hai6) + Noun! Spoken Cantonese uses 係 for identity.',
      },
    ],
    completionMessage: 'Awesome! You nailed 唔該 vs 多謝 and Cantonese 係 — go chat with Student Lok!',
  },

  {
    id: 'lesson_1c',
    chapter: 1,
    part: 'c',
    mapId: 'shamian_pier',
    teacherId: 'student_lok',
    stampId: null,
    grammarIds: [],
    title: '1C · Family, Friends & Home',
    cantoTitle: '沙面碼頭：屋企同朋友',
    jyutpingTitle: 'saa1 min2 maa5 tau4: uk1 kei2 tung4 pang4 jau5',
    subtitle: 'Learn the warm family words at the heart of your journey: 婆婆, 屋企, 朋友, and 唔係!',
    introQuote: {
      canto: '你好，我係樂仔！我哋一齊學屋企同朋友！',
      jyutping: 'nei5 hou2, ngo5 hai6 lok6 zai2! ngo5 dei6 jat1 cai4 hok6 uk1 kei2 tung4 pang4 jau5!',
      english: 'Hello, I am Lok! Let us learn home and friend together!',
    },
    wordIds: ['m_hai', 'pang_jau', 'po_po', 'uk_kei', 'jan'],
    groups: [
      {
        title: 'Home, Po-Po & Friends',
        wordIds: ['m_hai', 'pang_jau', 'po_po', 'uk_kei', 'jan'],
        tip: 'Combine 屋企 (home) + 人 (person) = 屋企人 ("family members"), and 廣州 + 人 = 廣州人 ("Guangzhou local")!',
        toneSpotlight: {
          tone: 4,
          title: 'Tone 4 (21) — Low Falling',
          note: 'Drops gently down to the lowest pitch — hear it in 唔 (m4), 朋 (pang4), 人 (jan4), and the first 婆 (po4)!',
        },
      },
    ],
    checks: [
      {
        id: 'l1c_c1',
        type: 'listening',
        prompt: 'Listen to Lok’s warm word for "home / family"!',
        cantoPrompt: '屋企',
        targetWordId: 'uk_kei',
        options: [
          { label: 'Home / family', sub: '屋企 (uk1 kei2)', value: 'uk_kei', correct: true },
          { label: 'Friend', sub: '朋友 (pang4 jau5)', value: 'pang_jau', correct: false },
          { label: 'Is not / no', sub: '唔係 (m4 hai6)', value: 'm_hai', correct: false },
        ],
        explanation: '屋企 (uk1 kei2) is the quintessential spoken Cantonese word for home!',
      },
      {
        id: 'l1c_c2',
        type: 'choice',
        prompt: 'How do you politely say "No, I am not a tourist"?',
        targetWordId: 'm_hai',
        options: [
          { label: '唔係', sub: 'm4 hai6 — not + be', value: 'm_hai', correct: true },
          { label: '婆婆', sub: 'po4 po2 — Po-Po', value: 'po_po', correct: false },
          { label: '朋友', sub: 'pang4 jau5 — friend', value: 'pang_jau', correct: false },
        ],
        explanation: 'Put 唔 (m4) right before 係 (hai6): 唔係 ("is not / no")!',
      },
    ],
    completionMessage: 'Now you can talk about Po-Po, family, and friends in Cantonese! Check in with the Tram Driver next!',
  },

  {
    id: 'lesson_1d',
    chapter: 1,
    part: 'd',
    mapId: 'shamian_pier',
    teacherId: 'uncle_wing',
    stampId: null,
    grammarIds: ['gr_ge_poss'],
    title: '1D · Speaking, Listening & Returning',
    cantoTitle: '沙面碼頭：講聽同返嚟',
    jyutpingTitle: 'saa1 min2 maa5 tau4: gong2 teng1 tung4 faan1 lai4',
    subtitle: 'Finish Chapter 1’s 20 words with 講, 聽, 名, 啱啱, 返嚟, and Cantonese possession (嘅)!',
    introQuote: {
      canto: '你啱啱返嚟廣州，講多啲聽多啲就好快識！',
      jyutping: 'nei5 ngaam1 ngaam1 faan1 lai4 gwong2 zau1, gong2 do1 di1 teng1 do1 di1 zau6 hou2 faai3 sik1!',
      english: 'You just now came back to Guangzhou, speak more and listen more and you will quickly know!',
    },
    wordIds: ['gong', 'teng', 'meng', 'ngaam_ngaam', 'faan_lai'],
    groups: [
      {
        title: 'Speak, Listen & Come Back',
        wordIds: ['gong', 'teng', 'meng', 'ngaam_ngaam', 'faan_lai'],
        tip: 'Notice pure spoken Cantonese gems: 講 (gong2, speak), 聽 (teng1, listen), 啱啱 (ngaam1 ngaam1, just now), and 返嚟 (faan1 lai4, come back)!',
        toneSpotlight: {
          tone: 1,
          title: 'Tone 1 (55) — High Level',
          note: 'Bright, steady, and high — hear it ring in 聽 (teng1), 啱啱 (ngaam1 ngaam1), and 返 (faan1)!',
        },
      },
    ],
    checks: [
      {
        id: 'l1d_c1',
        type: 'choice',
        prompt: 'How do you say "I just now came back to Guangzhou"?',
        targetWordId: 'ngaam_ngaam',
        options: [
          { label: '我啱啱返嚟廣州', sub: 'ngo5 ngaam1 ngaam1 faan1 lai4 gwong2 zau1', value: 'just_back', correct: true },
          { label: '我講你嘅名', sub: 'ngo5 gong2 nei5 ge3 meng2', value: 'say_name', correct: false },
          { label: '你聽我再見', sub: 'nei5 teng1 ngo5 zoi3 gin3', value: 'listen_bye', correct: false },
        ],
        explanation: '啱啱 (just now) + 返嚟 (come back) = "just came back"!',
      },
      {
        id: 'l1d_c2',
        type: 'choice',
        grammarId: 'gr_ge_poss',
        prompt: 'Grammar check: Which Cantonese possessive particle means "’s" in "廣州係婆婆___故鄉"?',
        targetWordId: 'meng',
        options: [
          { label: '嘅', sub: 'ge3 — authentic Cantonese possessive', value: 'ge', correct: true },
          { label: '講', sub: 'gong2 — to speak', value: 'gong', correct: false },
          { label: '聽', sub: 'teng1 — to listen', value: 'teng', correct: false },
        ],
        explanation: 'Owner + 嘅 (ge3) + Noun: 婆婆嘅故鄉 ("Po-Po’s hometown"), 你嘅名 ("your name")!',
      },
    ],
    completionMessage: 'All 20 Chapter 1 words mastered! Talk to Uncle Wing to take the Shamian Pier Chop Trial and earn the Pearl River Seal (珠江印)!',
  },

  // =========================================================================
  // CHAPTER 2 — Sai Kwan Old Canton Bistro (西關食肆)
  // =========================================================================
  {
    id: 'lesson_2a',
    chapter: 2,
    part: 'a',
    mapId: 'sai_kwan_bistro',
    teacherId: 'auntie_mei',
    stampId: null,
    grammarIds: [],
    title: '2A · Sai Kwan Breakfast Classics',
    cantoTitle: '西關食肆：早餐招牌',
    jyutpingTitle: 'sai1 gwaan1 sik6 si3: zou2 caan1 ziu1 paai4',
    subtitle: 'Step into your grandparents’ old neighborhood! Learn 早餐, 飲茶, 腸粉, 粥, and 茶.',
    introQuote: {
      canto: '由聖蓋博返嚟嘅朋友呀？試下我哋正宗西關腸粉啦！',
      jyutping: 'jau4 sing3 goi3 bok3 faan1 lai4 ge3 pang4 jau5 aa3? si3 haa5 ngo5 dei6 zing3 zung1 sai1 gwaan1 coeng2 fan2 laa1!',
      english: 'Friend returning from San Gabriel? Try our authentic Sai Kwan cheung fun!',
    },
    wordIds: ['zou_caan', 'jam_caa', 'coeng_fan', 'zuk', 'caa'],
    groups: [
      {
        title: 'Sai Kwan Morning Menu',
        wordIds: ['zou_caan', 'jam_caa', 'coeng_fan', 'zuk', 'caa'],
        tip: '布拉腸粉 (cloth-steamed cheung fun) and 艇仔粥 (sampan congee) are the twin legends of Sai Kwan breakfasts!',
        toneSpotlight: {
          tone: 2,
          title: 'Bouncy Double Tone 2: 腸粉',
          note: 'Both syllables of 腸粉 (coeng2 fan2) rise crisply on Tone 2!',
        },
      },
    ],
    checks: [
      {
        id: 'l2a_c1',
        type: 'listening',
        prompt: 'Listen closely! Which signature Sai Kwan rice noodle roll is Auntie Mei calling out?',
        cantoPrompt: '腸粉',
        targetWordId: 'coeng_fan',
        options: [
          { label: 'Cheung fun (rice noodle roll)', sub: '腸粉 (coeng2 fan2)', value: 'coeng_fan', correct: true },
          { label: 'Congee', sub: '粥 (zuk1)', value: 'zuk', correct: false },
          { label: 'Breakfast', sub: '早餐 (zou2 caan1)', value: 'zou_caan', correct: false },
        ],
        explanation: '腸粉 (coeng2 fan2) — silky Sai Kwan steamed rice noodle rolls!',
      },
      {
        id: 'l2a_c2',
        type: 'choice',
        prompt: 'Which word means creamy Cantonese rice porridge ("congee")?',
        targetWordId: 'zuk',
        options: [
          { label: '粥', sub: 'zuk1 — congee', value: 'zuk', correct: true },
          { label: '茶', sub: 'caa4 — tea', value: 'caa', correct: false },
          { label: '飲茶', sub: 'jam2 caa4 — yum cha', value: 'jam_caa', correct: false },
        ],
        explanation: '粥 (zuk1) is congee — clipped -k ending on high Tone 1!',
      },
    ],
    completionMessage: 'Delicious start! Inspect the Sai Kwan Bistro Menu sign, then learn drink classifiers next!',
  },

  {
    id: 'lesson_2b',
    chapter: 2,
    part: 'b',
    mapId: 'sai_kwan_bistro',
    teacherId: 'auntie_mei',
    stampId: null,
    grammarIds: ['gr_classifiers'],
    title: '2B · Drinks, Bowls & Classifiers',
    cantoTitle: '西關食肆：飲品同量詞',
    jyutpingTitle: 'sai1 gwaan1 sik6 si3: jam2 ban2 tung4 loeng6 ci4',
    subtitle: 'Pair drinks and bowls like a local with 奶茶, 水, 一杯, 一個, and 一碗!',
    introQuote: {
      canto: '落單記得講量詞：一杯奶茶、一碗粥！',
      jyutping: 'lok6 daan1 gei3 dak1 gong2 loeng6 ci4: jat1 bui1 naai5 caa4, jat1 wun2 zuk1!',
      english: 'When ordering remember to say classifiers: one cup of milk tea, one bowl of congee!',
    },
    wordIds: ['naai_caa', 'seoi', 'jat_bui', 'jat_go', 'jat_wun'],
    groups: [
      {
        title: 'Essential Dining Classifiers',
        wordIds: ['naai_caa', 'seoi', 'jat_bui', 'jat_go', 'jat_wun'],
        tip: 'Match every food with its measure word: 一杯 (cup — milk tea/water), 一碗 (bowl — congee/soup), 一個 (general piece/item)!',
        toneSpotlight: {
          tone: 1,
          title: 'High Tone Pair: 一杯',
          note: 'Both syllables of 一杯 (jat1 bui1) ring cleanly on high Tone 1!',
        },
      },
    ],
    checks: [
      {
        id: 'l2b_c1',
        type: 'choice',
        grammarId: 'gr_classifiers',
        prompt: 'Grammar check: Which classifier fits congee ("one ___ of congee")?',
        targetWordId: 'jat_wun',
        options: [
          { label: '一碗', sub: 'jat1 wun2 — one bowl', value: 'jat_wun', correct: true },
          { label: '一杯', sub: 'jat1 bui1 — one cup', value: 'jat_bui', correct: false },
          { label: '一個', sub: 'jat1 go3 — one piece', value: 'jat_go', correct: false },
        ],
        explanation: '一碗粥 (one bowl of congee) uses 碗 (bowl), while drinks use 杯 (cup)!',
      },
      {
        id: 'l2b_c2',
        type: 'listening',
        prompt: 'Listen to the drink being ordered at the counter!',
        cantoPrompt: '奶茶',
        targetWordId: 'naai_caa',
        options: [
          { label: 'Milk tea', sub: '奶茶 (naai5 caa4)', value: 'naai_caa', correct: true },
          { label: 'Water', sub: '水 (seoi2)', value: 'seoi', correct: false },
          { label: 'One bowl', sub: '一碗 (jat1 wun2)', value: 'jat_wun', correct: false },
        ],
        explanation: '奶茶 (naai5 caa4) — rich Cantonese milk tea!',
      },
    ],
    completionMessage: 'Classifiers unlocked! Talk to Barista Sisi at the drink counter to learn temperatures and flavors!',
  },

  {
    id: 'lesson_2c',
    chapter: 2,
    part: 'c',
    mapId: 'sai_kwan_bistro',
    teacherId: 'barista_sisi',
    stampId: null,
    grammarIds: [],
    title: '2C · Iced, Hot & Flavors',
    cantoTitle: '西關食肆：冷熱同味道',
    jyutpingTitle: 'sai1 gwaan1 sik6 si3: laang5 jit6 tung4 mei6 dou6',
    subtitle: 'Describe every sip and bite with Barista Sisi: 凍, 熱, 甜, 辣, and 好味!',
    introQuote: {
      canto: '飲凍定飲熱呀？好味最緊要！',
      jyutping: 'jam2 dung3 ding6 jam2 jit6 aa3? hou2 mei6 zeoi3 gan2 jiu3!',
      english: 'Drink iced or drink hot? Delicious is most important!',
    },
    wordIds: ['dung', 'jit', 'tim', 'laat', 'hou_mei'],
    groups: [
      {
        title: 'Temperature & Taste',
        wordIds: ['dung', 'jit', 'tim', 'laat', 'hou_mei'],
        tip: 'Put 凍 (iced) or 熱 (hot) BEFORE the drink name: 凍奶茶 (iced milk tea), 熱水 (hot water)!',
        toneSpotlight: {
          tone: 6,
          title: 'Clipped Tone 6: 熱 & 辣',
          note: 'Both 熱 (jit6) and 辣 (laat6) end with a crisp -t stop on steady low Tone 6!',
        },
      },
    ],
    checks: [
      {
        id: 'l2c_c1',
        type: 'choice',
        prompt: 'You love the sweet soy sauce on Sai Kwan cheung fun! How do you compliment Auntie Mei?',
        targetWordId: 'hou_mei',
        options: [
          { label: '好味！', sub: 'hou2 mei6! — Delicious!', value: 'hou_mei', correct: true },
          { label: '辣！', sub: 'laat6! — Spicy!', value: 'laat', correct: false },
          { label: '凍！', sub: 'dung3! — Iced!', value: 'dung', correct: false },
        ],
        explanation: '好味 (hou2 mei6) literally means "good taste"!',
      },
      {
        id: 'l2c_c2',
        type: 'listening',
        prompt: 'Listen to Barista Sisi’s flavor word!',
        cantoPrompt: '甜',
        targetWordId: 'tim',
        options: [
          { label: 'Sweet', sub: '甜 (tim4)', value: 'tim', correct: true },
          { label: 'Spicy', sub: '辣 (laat6)', value: 'laat', correct: false },
          { label: 'Hot', sub: '熱 (jit6)', value: 'jit', correct: false },
        ],
        explanation: '甜 (tim4) means sweet — ends with closed-lip -m on Tone 4!',
      },
    ],
    completionMessage: 'Flavor vocabulary unlocked! Head back to Auntie Mei to pick up Diner Uncle’s order tray and learn custom drink orders!',
  },

  {
    id: 'lesson_2d',
    chapter: 2,
    part: 'd',
    mapId: 'sai_kwan_bistro',
    teacherId: 'auntie_mei',
    stampId: null,
    grammarIds: ['gr_adj_noun_want'],
    title: '2D · Custom Orders & Check Please',
    cantoTitle: '西關食肆：落單同埋單',
    jyutpingTitle: 'sai1 gwaan1 sik6 si3: lok6 daan1 tung4 maai4 daan1',
    subtitle: 'Order like a true Canton insider with 要, 唔要, 少甜, 走冰, and 埋單!',
    introQuote: {
      canto: '少甜、走冰、唔該埋單，學識呢五個就係老街坊！',
      jyutping: 'siu2 tim4, zau2 bing1, m4 goi1 maai4 daan1, hok6 sik1 ni1 ng5 go3 zau6 hai6 lou5 gaai1 fong1!',
      english: 'Less sweet, no ice, excuse me check please, learn these five and you are an old local!',
    },
    wordIds: ['jiu', 'm_jiu', 'siu_tim', 'zau_bing', 'maai_daan'],
    groups: [
      {
        title: 'Ordering Like a Regular',
        wordIds: ['jiu', 'm_jiu', 'siu_tim', 'zau_bing', 'maai_daan'],
        tip: 'Order iced milk tea with zero ice and less sugar: 唔該，我要一杯凍奶茶，走冰少甜！ And finish with 唔該埋單! ("Check please!").',
        toneSpotlight: {
          tone: 3,
          title: 'Mid Level Tone 3: 要',
          note: 'Steady relaxed middle pitch in 要 (jiu3) and 唔要 (m4 jiu3)!',
        },
      },
    ],
    checks: [
      {
        id: 'l2d_c1',
        type: 'choice',
        grammarId: 'gr_adj_noun_want',
        prompt: 'Grammar check: Which word order correctly says "one cup of hot milk tea"?',
        targetWordId: 'jiu',
        options: [
          { label: '一杯熱奶茶', sub: 'Number + Classifier + Adj + Noun', value: 'ok_order', correct: true },
          { label: '一杯奶茶熱', sub: 'adjective after noun', value: 'bad_after', correct: false },
          { label: '熱一杯奶茶', sub: 'adjective before classifier', value: 'bad_before', correct: false },
        ],
        explanation: 'Number + Classifier + Adjective + Noun: 一杯熱奶茶!',
      },
      {
        id: 'l2d_c2',
        type: 'choice',
        prompt: 'You finished breakfast and want to pay the bill. What do you say?',
        targetWordId: 'maai_daan',
        options: [
          { label: '唔該埋單！', sub: 'm4 goi1 maai4 daan1! — Check please!', value: 'maai_daan', correct: true },
          { label: '走冰少甜！', sub: 'zau2 bing1 siu2 tim4! — No ice less sweet!', value: 'zau_bing', correct: false },
          { label: '我唔要！', sub: 'ngo5 m4 jiu3! — I don’t want it!', value: 'm_jiu', correct: false },
        ],
        explanation: '唔該埋單！(m4 goi1 maai4 daan1!) is the authentic Cantonese call for the check!',
      },
    ],
    completionMessage: 'All 20 Sai Kwan Bistro words unlocked! Challenge Auntie Mei’s Sai Kwan Chop Trial to claim the 西關印!',
  },

  // =========================================================================
  // CHAPTER 3 — Shangxiajiu Qilou Street (上下九步行街)
  // =========================================================================
  {
    id: 'lesson_3a',
    chapter: 3,
    part: 'a',
    mapId: 'shangxiajiu',
    teacherId: 'hawker_fan',
    stampId: null,
    grammarIds: [],
    title: '3A · Counting 1 to 5',
    cantoTitle: '上下九街：數數一至五',
    jyutpingTitle: 'soeng6 haa6 gau2 gaai1: sou2 sou3 jat1 zi3 ng5',
    subtitle: 'Start shopping under the qilou arcades by mastering Cantonese numbers 一, 二, 三, 四, 五!',
    introQuote: {
      canto: '買手信返去俾婆婆呀？跟我學數字同講價啦！',
      jyutping: 'maai5 sau2 seon3 faan1 heoi3 bei2 po4 po2 aa3? gan1 ngo5 hok6 sou3 zi6 tung4 gong2 gaa3 laa1!',
      english: 'Buying souvenirs to bring back for Po-Po? Learn numbers and bargaining with me!',
    },
    wordIds: ['jat', 'ji', 'saam', 'sei', 'ng'],
    groups: [
      {
        title: 'Numbers 1 to 5',
        wordIds: ['jat', 'ji', 'saam', 'sei', 'ng'],
        tip: 'Notice the rich Cantonese sounds: 一 (jat1) clips on -t, 三 (saam1) closes on -m, and 五 (ng5) hums purely on nasal "ng"!',
        toneSpotlight: {
          tone: 5,
          title: 'Nasal Tone 5: 五 (ng5)',
          note: 'No vowel at all — hum "ng" on low rising Tone 5, just like Guangzhou’s Five Rams (五羊)!',
        },
      },
    ],
    checks: [
      {
        id: 'l3a_c1',
        type: 'listening',
        prompt: 'Listen to Hawker Fan counting! Which number is this?',
        cantoPrompt: '五',
        targetWordId: 'ng',
        options: [
          { label: 'Five (5)', sub: '五 (ng5)', value: 'ng', correct: true },
          { label: 'Three (3)', sub: '三 (saam1)', value: 'saam', correct: false },
          { label: 'Four (4)', sub: '四 (sei3)', value: 'sei', correct: false },
        ],
        explanation: '五 (ng5) is 5 — a pure nasal syllable on Tone 5!',
      },
      {
        id: 'l3a_c2',
        type: 'choice',
        prompt: 'Which number sits on mid-level Tone 3 (sei3)?',
        targetWordId: 'sei',
        options: [
          { label: '四 (4)', sub: 'sei3', value: 'sei', correct: true },
          { label: '二 (2)', sub: 'ji6', value: 'ji', correct: false },
          { label: '一 (1)', sub: 'jat1', value: 'jat', correct: false },
        ],
        explanation: '四 (sei3) is Tone 3, while 二 (ji6) is Tone 6!',
      },
    ],
    completionMessage: '1 to 5 locked in! Inspect the Fruit Stall Price Board, then learn 6 to 10 next!',
  },

  {
    id: 'lesson_3b',
    chapter: 3,
    part: 'b',
    mapId: 'shangxiajiu',
    teacherId: 'hawker_fan',
    stampId: null,
    grammarIds: ['gr_no_hai_adj'],
    title: '3B · Counting 6 to 10 & No 係 + Adj',
    cantoTitle: '上下九街：數數六至十',
    jyutpingTitle: 'soeng6 haa6 gau2 gaai1: sou2 sou3 luk6 zi3 sap6',
    subtitle: 'Complete 1–10 with 六, 七, 八, 九, 十 and learn why Cantonese drops 係 before adjectives!',
    introQuote: {
      canto: '六七八九十！學埋呢五個就識數到九十九！',
      jyutping: 'luk6 cat1 baat3 gau2 sap6! hok6 maai4 ni1 ng5 go3 zau6 sik1 sou2 dou3 gau2 sap6 gau2!',
      english: 'Six seven eight nine ten! Learn these five too and you know how to count to ninety-nine!',
    },
    wordIds: ['luk', 'cat', 'baat', 'gau', 'sap'],
    groups: [
      {
        title: 'Numbers 6 to 10',
        wordIds: ['luk', 'cat', 'baat', 'gau', 'sap'],
        tip: 'Now build any two-digit price up to 99: 十五 (15), 二十八 (28), 八十八 (88 — double fortune)!',
        toneSpotlight: {
          tone: 3,
          title: 'Lucky Number 八 (baat3)',
          note: 'Long "aa" with a crisp -t stop on Tone 3 — rhymes with 發 (prosper)!',
        },
      },
    ],
    checks: [
      {
        id: 'l3b_c1',
        type: 'listening',
        prompt: 'Hawker Fan quotes a price: "十八" (sap6 baat3). What number is that?',
        cantoPrompt: '十八',
        targetWordId: 'baat',
        options: [
          { label: '18', sub: '十 (10) + 八 (8)', value: '18', correct: true },
          { label: '80', sub: '八十 (baat3 sap6)', value: '80', correct: false },
          { label: '16', sub: '十六 (sap6 luk6)', value: '16', correct: false },
        ],
        explanation: '十 (10) + 八 (8) = 18!',
      },
      {
        id: 'l3b_c2',
        type: 'choice',
        grammarId: 'gr_no_hai_adj',
        prompt: 'Grammar check: Which sentence naturally says "This one is very cheap" (no 係 before adjectives!)?',
        targetWordId: 'sap',
        options: [
          { label: '呢個好平', sub: 'Subject + 好 + Adjective', value: 'ok_adj', correct: true },
          { label: '呢個係平', sub: 'incorrectly puts 係 before adjective', value: 'bad_hai', correct: false },
          { label: '好平係呢個', sub: 'reversed order', value: 'bad_rev', correct: false },
        ],
        explanation: 'Drop 係 before adjectives! Use Subject + 好 + Adjective: 呢個好平!',
      },
    ],
    completionMessage: 'You can count all the way to 99! Chat with Granny Ling at the market stall to learn prices and souvenirs!',
  },

  {
    id: 'lesson_3c',
    chapter: 3,
    part: 'c',
    mapId: 'shangxiajiu',
    teacherId: 'granny_ling',
    stampId: null,
    grammarIds: [],
    title: '3C · Prices, Yuan & Souvenirs',
    cantoTitle: '上下九街：價錢同手信',
    jyutpingTitle: 'soeng6 haa6 gau2 gaai1: gaa3 cin2 tung4 sau2 seon3',
    subtitle: 'Compare prices with Granny Ling using 百, 蚊, 幾多錢, 手信, and 買!',
    introQuote: {
      canto: '精明買手信一定要識問幾多錢！',
      jyutping: 'zing1 ming4 maai5 sau2 seon3 jat1 ding6 jiu3 sik1 man6 gei2 do1 cin2!',
      english: 'Smartly buying souvenirs definitely requires knowing how to ask how much money!',
    },
    wordIds: ['baak', 'man', 'gei_do_cin', 'sau_seon', 'maai'],
    groups: [
      {
        title: 'Market Money & Gifts',
        wordIds: ['baak', 'man', 'gei_do_cin', 'sau_seon', 'maai'],
        tip: 'Combine digits + 百/十 + 蚊 (man1, yuan): 二十蚊 (¥20), 一百蚊 (¥100)! And 手信 (sau2 seon3) is the warm Cantonese word for souvenirs!',
        toneSpotlight: {
          tone: 2,
          title: 'Changed Tone: 錢 (cin2)',
          note: 'In 幾多錢 (gei2 do1 cin2), both 幾 and 錢 bounce cleanly on rising Tone 2!',
        },
      },
    ],
    checks: [
      {
        id: 'l3c_c1',
        type: 'choice',
        prompt: 'You want to buy travel gifts for Po-Po and Mom. Which word means "souvenir / travel gift"?',
        targetWordId: 'sau_seon',
        options: [
          { label: '手信', sub: 'sau2 seon3 — souvenir', value: 'sau_seon', correct: true },
          { label: '幾多錢', sub: 'gei2 do1 cin2 — how much?', value: 'gei_do_cin', correct: false },
          { label: '一百蚊', sub: 'jat1 baak3 man1 — 100 yuan', value: 'baak', correct: false },
        ],
        explanation: '手信 (sau2 seon3) — literally gifts carried home by hand!',
      },
      {
        id: 'l3c_c2',
        type: 'listening',
        prompt: 'Listen to the market question Granny Ling teaches!',
        cantoPrompt: '幾多錢',
        targetWordId: 'gei_do_cin',
        options: [
          { label: 'How much (money)?', sub: '幾多錢 (gei2 do1 cin2)', value: 'gei_do_cin', correct: true },
          { label: 'To buy', sub: '買 (maai5)', value: 'maai', correct: false },
          { label: 'One hundred', sub: '百 (baak3)', value: 'baak', correct: false },
        ],
        explanation: '幾多錢 (gei2 do1 cin2) = how much money?',
      },
    ],
    completionMessage: 'Now you can read prices like a local! Return to Hawker Fan for the final bargaining micro-lesson!',
  },

  {
    id: 'lesson_3d',
    chapter: 3,
    part: 'd',
    mapId: 'shangxiajiu',
    teacherId: 'hawker_fan',
    stampId: null,
    grammarIds: ['gr_insitu_q'],
    title: '3D · Pointing & Smart Bargaining',
    cantoTitle: '上下九街：揀貨講價',
    jyutpingTitle: 'soeng6 haa6 gau2 gaai1: gaan2 fo3 gong2 gaa3',
    subtitle: 'Beat tourist markups with 呢個, 嗰個, 平, 貴, 太, and in-situ Cantonese questions!',
    introQuote: {
      canto: '呢個平，嗰個太貴啦！識講呢五個就唔會蝕底！',
      jyutping: 'ni1 go3 peng4, go2 go3 taai3 gwai3 laa1! sik1 gong2 ni1 ng5 go3 zau6 m4 wui5 sit6 dai2!',
      english: 'This one is cheap, that one is too expensive! Knowing how to say these five you will not lose out!',
    },
    wordIds: ['ni_go', 'go_go', 'peng', 'gwai', 'taai'],
    groups: [
      {
        title: 'This, That, Cheap & Too Expensive',
        wordIds: ['ni_go', 'go_go', 'peng', 'gwai', 'taai'],
        tip: 'Point at a souvenir box and say 呢個幾多錢？ ("How much is this one?"). If it’s 太貴 ("too expensive"), ask for a 平 (peng4, "cheap") price!',
        toneSpotlight: {
          tone: 4,
          title: 'Low Falling 平 (peng4)',
          note: 'Slides smoothly down to pitch 1 — contrast with mid-flat 貴 (gwai3) and 太 (taai3)!',
        },
      },
    ],
    checks: [
      {
        id: 'l3d_c1',
        type: 'choice',
        grammarId: 'gr_insitu_q',
        prompt: 'Grammar check: Which uses natural in-situ Cantonese word order for "How much is that one?"',
        targetWordId: 'go_go',
        options: [
          { label: '嗰個幾多錢？', sub: 'go2 go3 gei2 do1 cin2?', value: 'insitu_ok', correct: true },
          { label: '幾多錢嗰個？', sub: 'question word moved to front', value: 'insitu_bad', correct: false },
          { label: '太貴嗰個？', sub: 'adjective before subject', value: 'adj_bad', correct: false },
        ],
        explanation: 'Keep 幾多錢 right in the answer slot: 嗰個幾多錢？ → 嗰個十蚊！',
      },
      {
        id: 'l3d_c2',
        type: 'choice',
        prompt: 'How do you say "This one is too expensive!"?',
        targetWordId: 'taai',
        options: [
          { label: '呢個太貴啦！', sub: 'ni1 go3 taai3 gwai3 laa1!', value: 'too_exp', correct: true },
          { label: '呢個好平呀！', sub: 'ni1 go3 hou2 peng4 aa3!', value: 'so_cheap', correct: false },
          { label: '嗰個五蚊！', sub: 'go2 go3 ng5 man1!', value: 'five_yuan', correct: false },
        ],
        explanation: '太 (taai3, "too") + 貴 (gwai3, "expensive") = 太貴 ("too expensive")!',
      },
    ],
    completionMessage: 'All 20 Shangxiajiu words unlocked! Take Hawker Fan’s Shangxiajiu Chop Trial to earn the 羊城街印!',
  },

  // =========================================================================
  // CHAPTER 4 — Guangzhou Metro Gongyuanqian (廣州地鐵公園前站)
  // =========================================================================
  {
    id: 'lesson_4a',
    chapter: 4,
    part: 'a',
    mapId: 'guangzhou_metro',
    teacherId: 'metro_clerk',
    stampId: null,
    grammarIds: [],
    title: '4A · Metro Basics & Going Home',
    cantoTitle: '廣州地鐵：搭車問路',
    jyutpingTitle: 'gwong2 zau1 dei6 tit3: daap3 ce1 man6 lou6',
    subtitle: 'Goodbye 10 Freeway traffic! Learn 去, 邊度, 地鐵, 站, and 返屋企 with the Metro Clerk.',
    introQuote: {
      canto: '呢度唔會似十號公路咁塞車！搭廣州地鐵去邊度都得！',
      jyutping: 'ni1 dou6 m4 wui5 ci5 sap6 hou6 gung1 lou6 gam3 sak1 ce1! daap3 gwong2 zau1 dei6 tit3 heoi3 bin1 dou6 dou1 dak1!',
      english: 'Here there is no traffic jam like Highway 10! Take Guangzhou Metro to go anywhere!',
    },
    wordIds: ['heoi', 'bin_dou', 'dei_tit', 'zaam', 'faan_uk_kei'],
    groups: [
      {
        title: 'Metro & Destinations',
        wordIds: ['heoi', 'bin_dou', 'dei_tit', 'zaam', 'faan_uk_kei'],
        tip: 'Combine 地鐵 + 站 = 地鐵站 ("Metro station")! And 返屋企 (faan1 uk1 kei2) means "go home".',
        toneSpotlight: {
          tone: 6,
          title: 'Low Level 地 (dei6), 站 (zaam6) & 度 (dou6)',
          note: 'All three sit cleanly on steady low Tone 6 — hear the closed-lip -m in 站 (zaam6)!',
        },
      },
    ],
    checks: [
      {
        id: 'l4a_c1',
        type: 'choice',
        prompt: 'What is the warm spoken Cantonese phrase for "go home"?',
        targetWordId: 'faan_uk_kei',
        options: [
          { label: '返屋企', sub: 'faan1 uk1 kei2', value: 'faan_uk_kei', correct: true },
          { label: '地鐵站', sub: 'dei6 tit3 zaam6', value: 'dei_tit', correct: false },
          { label: '去邊度', sub: 'heoi3 bin1 dou6', value: 'bin_dou', correct: false },
        ],
        explanation: '返 (return) + 屋企 (home) = 返屋企!',
      },
      {
        id: 'l4a_c2',
        type: 'listening',
        prompt: 'Listen to the Cantonese word for "subway / Metro"!',
        cantoPrompt: '地鐵',
        targetWordId: 'dei_tit',
        options: [
          { label: 'Metro / subway', sub: '地鐵 (dei6 tit3)', value: 'dei_tit', correct: true },
          { label: 'Where', sub: '邊度 (bin1 dou6)', value: 'bin_dou', correct: false },
          { label: 'Station', sub: '站 (zaam6)', value: 'zaam', correct: false },
        ],
        explanation: '地鐵 (dei6 tit3) = underground rail / Metro!',
      },
    ],
    completionMessage: 'Yang Cheng Tong ready! Inspect the Station Exit Directory, then learn left/right/exit next!',
  },

  {
    id: 'lesson_4b',
    chapter: 4,
    part: 'b',
    mapId: 'guangzhou_metro',
    teacherId: 'metro_clerk',
    stampId: null,
    grammarIds: ['gr_heoi_place'],
    title: '4B · Left, Right, Walk & Exit',
    cantoTitle: '廣州地鐵：左右同出口',
    jyutpingTitle: 'gwong2 zau1 dei6 tit3: zo2 jau6 tung4 ceot1 hau2',
    subtitle: 'Navigate every Gongyuanqian concourse with 左, 右, 直行, 行路, 出口, and 去 + Place!',
    introQuote: {
      canto: '公園前站好多出口，睇清楚左、右同直行！',
      jyutping: 'gung1 jyun4 cin4 zaam6 hou2 do1 ceot1 hau2, tai2 cing1 co2 zo2, jau6 tung4 zik6 haang4!',
      english: 'Gongyuanqian Station has many exits, look clearly at left, right, and walk straight!',
    },
    wordIds: ['zo', 'jau', 'zik_haang', 'haang_lou', 'ceot_hau'],
    groups: [
      {
        title: 'Directions & Exits',
        wordIds: ['zo', 'jau', 'zik_haang', 'haang_lou', 'ceot_hau'],
        tip: 'Spoken Cantonese uses 行 (haang4) for walking: 直行 (walk straight) and 行路 (walk / go on foot)!',
        toneSpotlight: {
          tone: 2,
          title: '左 (zo2) vs 右 (jau6)',
          note: 'Left 左 rises brightly on Tone 2, while right 右 rests low and steady on Tone 6!',
        },
      },
    ],
    checks: [
      {
        id: 'l4b_c1',
        type: 'listening',
        prompt: 'Listen to the Metro clerk’s direction!',
        cantoPrompt: '直行',
        targetWordId: 'zik_haang',
        options: [
          { label: 'Walk straight ahead', sub: '直行 (zik6 haang4)', value: 'zik_haang', correct: true },
          { label: 'Exit', sub: '出口 (ceot1 hau2)', value: 'ceot_hau', correct: false },
          { label: 'Left', sub: '左 (zo2)', value: 'zo', correct: false },
        ],
        explanation: '直行 (zik6 haang4) = walk straight ahead!',
      },
      {
        id: 'l4b_c2',
        type: 'choice',
        grammarId: 'gr_heoi_place',
        prompt: 'Grammar check: Which sentence uses natural Cantonese word order for "Where are you going?"',
        targetWordId: 'ceot_hau',
        options: [
          { label: '你去邊度？', sub: 'Subject + 去 + 邊度', value: 'ok_where', correct: true },
          { label: '邊度你去？', sub: 'question word moved to front', value: 'bad_front', correct: false },
          { label: '去邊度你？', sub: 'subject at the end', value: 'bad_end', correct: false },
        ],
        explanation: 'Keep 邊度 in the destination slot after 去: 你去邊度？',
      },
    ],
    completionMessage: 'Directions sharp! Help Lost Tourist Sam on the concourse and learn spatial words next!',
  },

  {
    id: 'lesson_4c',
    chapter: 4,
    part: 'c',
    mapId: 'guangzhou_metro',
    teacherId: 'metro_clerk',
    stampId: null,
    grammarIds: [],
    title: '4C · Front, Back, Opposite & Distance',
    cantoTitle: '廣州地鐵：前後對面同遠近',
    jyutpingTitle: 'gwong2 zau1 dei6 tit3: cin4 hau6 deoi3 min6 tung4 jyun5 kan5',
    subtitle: 'Pinpoint every landmark with 前面, 後面, 對面, 近, and 遠!',
    introQuote: {
      canto: '前面、後面定對面？學識呢五個就唔怕迷路！',
      jyutping: 'cin4 min6, hau6 min6 ding6 deoi3 min6? hok6 sik1 ni1 ng5 go3 zau6 m4 paa3 mai4 lou6!',
      english: 'In front, behind, or opposite? Learn these five and you will not fear getting lost!',
    },
    wordIds: ['cin_min', 'hau_min', 'deoi_min', 'kan', 'jyun'],
    groups: [
      {
        title: 'Positions & Distance',
        wordIds: ['cin_min', 'hau_min', 'deoi_min', 'kan', 'jyun'],
        tip: 'Both 近 (kan5, near) and 遠 (jyun5, far) share Tone 5! And 對面 (deoi3 min6) means right across the street!',
        toneSpotlight: {
          tone: 5,
          title: 'Tone 5 Twins: 近 & 遠',
          note: 'Feel the exact same gentle low rise (23) in 近 (kan5) and 遠 (jyun5)!',
        },
      },
    ],
    checks: [
      {
        id: 'l4c_c1',
        type: 'choice',
        prompt: 'How do you say "across from / opposite" in Cantonese?',
        targetWordId: 'deoi_min',
        options: [
          { label: '對面', sub: 'deoi3 min6 — across from', value: 'deoi_min', correct: true },
          { label: '前面', sub: 'cin4 min6 — in front', value: 'cin_min', correct: false },
          { label: '後面', sub: 'hau6 min6 — behind', value: 'hau_min', correct: false },
        ],
        explanation: '對面 (deoi3 min6) = facing / across the street!',
      },
      {
        id: 'l4c_c2',
        type: 'listening',
        prompt: 'Listen to the distance word!',
        cantoPrompt: '近',
        targetWordId: 'kan',
        options: [
          { label: 'Near / close', sub: '近 (kan5)', value: 'kan', correct: true },
          { label: 'Far', sub: '遠 (jyun5)', value: 'jyun', correct: false },
          { label: 'Behind', sub: '後面 (hau6 min6)', value: 'hau_min', correct: false },
        ],
        explanation: '近 (kan5) means near/close!',
      },
    ],
    completionMessage: 'Spatial sense unlocked! Talk to the Yuexiu Guide and learn fare gates & travel time next!',
  },

  {
    id: 'lesson_4d',
    chapter: 4,
    part: 'd',
    mapId: 'guangzhou_metro',
    teacherId: 'metro_clerk',
    stampId: null,
    grammarIds: ['gr_hai2_loc'],
    title: '4D · Gates, Transfers & Travel Time',
    cantoTitle: '廣州地鐵：入閘轉車同幾耐',
    jyutpingTitle: 'gwong2 zau1 dei6 tit3: jap6 zaap6 zyun3 ce1 tung4 gei2 noi6',
    subtitle: 'Ride like a daily commuter with 入閘, 出閘, 轉車, 幾耐, 分鐘, and location 喺 (hai2)!',
    introQuote: {
      canto: '拍羊城通入閘，轉車五分鐘就到啦！',
      jyutping: 'paak3 joeng4 sing4 tung1 jap6 zaap6, zyun3 ce1 ng5 fan1 zung1 zau6 dou3 laa1!',
      english: 'Tap Yang Cheng Tong to enter the gate, transfer trains five minutes and you will arrive!',
    },
    wordIds: ['jap_zaap', 'ceot_zaap', 'zyun_ce', 'gei_noi', 'fan_zung'],
    groups: [
      {
        title: 'Commuter Essentials',
        wordIds: ['jap_zaap', 'ceot_zaap', 'zyun_ce', 'gei_noi', 'fan_zung'],
        tip: 'Ask 要幾耐呀？ ("How long does it take?") and listen for 五分鐘 ("five minutes")! Remember 入閘 (enter gate) vs 出閘 (exit gate).',
        toneSpotlight: {
          tone: 6,
          title: 'Clipped Stops: 入閘 (jap6 zaap6)',
          note: 'Both syllables close softly on -p at steady low Tone 6!',
        },
      },
    ],
    checks: [
      {
        id: 'l4d_c1',
        type: 'choice',
        grammarId: 'gr_hai2_loc',
        prompt: 'Grammar check: Fill in the location verb in "地鐵站___邊度？" ("Where is the Metro station?").',
        targetWordId: 'gei_noi',
        options: [
          { label: '喺', sub: 'hai2 (Tone 2) — is located at', value: 'hai2', correct: true },
          { label: '係', sub: 'hai6 (Tone 6) — identity "to be"', value: 'hai6', correct: false },
          { label: '幾耐', sub: 'gei2 noi6 — how long', value: 'gei_noi', correct: false },
        ],
        explanation: 'Always use 喺 (hai2, Tone 2) for location ("at / in"), never 係 (hai6)!',
      },
      {
        id: 'l4d_c2',
        type: 'choice',
        prompt: 'How do you ask "How long does it take to go to Yuexiu Hill?"',
        targetWordId: 'gei_noi',
        options: [
          { label: '去越秀山要幾耐呀？', sub: 'heoi3 jyut6 sau3 saan1 jiu3 gei2 noi6 aa3?', value: 'how_long', correct: true },
          { label: '去越秀山入閘呀？', sub: 'heoi3 jyut6 sau3 saan1 jap6 zaap6 aa3?', value: 'enter_gate', correct: false },
          { label: '越秀山五分鐘出閘？', sub: 'jyut6 sau3 saan1 ng5 fan1 zung1 ceot1 zaap6?', value: 'exit_gate', correct: false },
        ],
        explanation: '幾耐 (gei2 noi6) = how long (time duration)!',
      },
    ],
    completionMessage: 'All 20 Guangzhou Metro words unlocked! Take the Metro Clerk’s Chop Trial to earn the 地鐵印!',
  },

  // =========================================================================
  // CHAPTER 5 — Liwan Grand Dim Sum Tea House (荔灣大茶樓)
  // =========================================================================
  {
    id: 'lesson_5a',
    chapter: 5,
    part: 'a',
    mapId: 'liwan_teahouse',
    teacherId: 'chef_keung',
    stampId: null,
    grammarIds: [],
    title: '5A · The Dim Sum Four Heavenly Kings',
    cantoTitle: '荔灣茶樓：點心四大天王',
    jyutpingTitle: 'lai6 waan1 caa4 lau4: dim2 sam1 sei3 daai6 tin1 wong4',
    subtitle: 'Step into where SGV Sunday dim sum began! Learn 點心, 蝦餃, 燒賣, 叉燒包, and 蛋撻!',
    introQuote: {
      canto: '聖蓋博飲茶好熱鬧，但荔灣茶樓先係一盅兩件嘅發源地！快啲食啦！',
      jyutping: 'sing3 goi3 bok3 jam2 caa4 hou2 jit6 naau6, daan6 lai6 waan1 caa4 lau4 sin1 hai6 jat1 zung1 loeng5 gin6 ge3 faat3 jyun4 dei6! faai3 di1 sik6 laa1!',
      english: 'Yum cha in San Gabriel is very lively, but Liwan Tea House is the birthplace of one-pot-two-plates! Hurry and eat!',
    },
    wordIds: ['dim_sam', 'haa_gaau', 'siu_maai', 'caa_siu_baau', 'daan_taat'],
    groups: [
      {
        title: 'Classic Canton Dim Sum',
        wordIds: ['dim_sam', 'haa_gaau', 'siu_maai', 'caa_siu_baau', 'daan_taat'],
        tip: '虾餃 (har gow), 燒賣 (siu mai), 叉燒包 (char siu bao), and 蛋撻 (egg tart) are the legendary Four Heavenly Kings of Guangzhou dim sum!',
        toneSpotlight: {
          tone: 1,
          title: 'High Tone Trio: 叉燒包',
          note: 'All three syllables of 叉燒包 (caa1 siu1 baau1) sing brightly on Tone 1!',
        },
      },
    ],
    checks: [
      {
        id: 'l5a_c1',
        type: 'listening',
        prompt: 'Listen to the freshly baked treat Chef Keung calls out!',
        cantoPrompt: '蛋撻',
        targetWordId: 'daan_taat',
        options: [
          { label: 'Egg tart', sub: '蛋撻 (daan6 taat1)', value: 'daan_taat', correct: true },
          { label: 'Har gow', sub: '蝦餃 (haa1 gaau2)', value: 'haa_gaau', correct: false },
          { label: 'Char siu bao', sub: '叉燒包 (caa1 siu1 baau1)', value: 'caa_siu_baau', correct: false },
        ],
        explanation: '蛋撻 (daan6 taat1) = flaky Canton custard egg tart!',
      },
      {
        id: 'l5a_c2',
        type: 'choice',
        prompt: 'Which Cantonese dim sum classic literally means "touch the heart"?',
        targetWordId: 'dim_sam',
        options: [
          { label: '點心', sub: 'dim2 sam1 — dim sum', value: 'dim_sam', correct: true },
          { label: '燒賣', sub: 'siu1 maai2 — siu mai', value: 'siu_maai', correct: false },
          { label: '蝦餃', sub: 'haa1 gaau2 — har gow', value: 'haa_gaau', correct: false },
        ],
        explanation: '點 (touch) + 心 (heart) = 點心 (dim sum)!',
      },
    ],
    completionMessage: 'Dim Sum Card stamped! Read the Yum Cha Etiquette sign, then learn likes & A-not-A questions!',
  },

  {
    id: 'lesson_5b',
    chapter: 5,
    part: 'b',
    mapId: 'liwan_teahouse',
    teacherId: 'chef_keung',
    stampId: null,
    grammarIds: ['gr_anota'],
    title: '5B · Eat, Drink, Likes & A-not-A',
    cantoTitle: '荔灣茶樓：鍾唔鍾意食點心',
    jyutpingTitle: 'lai6 waan1 caa4 lau4: zung1 m4 zung1 ji3 sik6 dim2 sam1',
    subtitle: 'Share your dim sum favorites with 食, 飲, 鍾意, 唔鍾意, 鳳爪, and spoken A-not-A questions!',
    introQuote: {
      canto: '你鍾唔鍾意食鳳爪呀？飲多杯茶啦！',
      jyutping: 'nei5 zung1 m4 zung1 ji3 sik6 fung6 zaau2 aa3? jam2 do1 bui1 caa4 laa1!',
      english: 'Do you like eating phoenix claws? Drink one more cup of tea!',
    },
    wordIds: ['sik', 'jam', 'zung_ji', 'm_zung_ji', 'fung_zaau'],
    groups: [
      {
        title: 'Preferences & Phoenix Claws',
        wordIds: ['sik', 'jam', 'zung_ji', 'm_zung_ji', 'fung_zaau'],
        tip: 'Speak like family at Sunday yum cha: ask 你鍾唔鍾意食鳳爪？ ("Do you like eating phoenix claws?") using A-not-A!',
        toneSpotlight: {
          tone: 6,
          title: 'Clipped Stop 食 (sik6)',
          note: 'Short, punchy -k ending on low Tone 6 — distinct from Tone 1 識 (sik1, "to know")!',
        },
      },
    ],
    checks: [
      {
        id: 'l5b_c1',
        type: 'choice',
        grammarId: 'gr_anota',
        prompt: 'Grammar check: Turn 鍾意 ("to like") into a natural spoken A-not-A question: "你___食蝦餃呀？"',
        targetWordId: 'zung_ji',
        options: [
          { label: '鍾唔鍾意', sub: 'zung1 m4 zung1 ji3 — A-not-A pattern', value: 'anota_ok', correct: true },
          { label: '鍾意唔', sub: 'missing repeated syllable', value: 'anota_short', correct: false },
          { label: '鍾唔鍾意嗎', sub: 'mixes A-not-A and 嗎 together', value: 'anota_maa', correct: false },
        ],
        explanation: 'Repeat the first syllable around 唔: 鍾唔鍾意 (zung1 m4 zung1 ji3) — never combine with 嗎!',
      },
      {
        id: 'l5b_c2',
        type: 'choice',
        prompt: 'Which dim sum favorite literally means "phoenix claws"?',
        targetWordId: 'fung_zaau',
        options: [
          { label: '鳳爪', sub: 'fung6 zaau2 — braised chicken feet', value: 'fung_zaau', correct: true },
          { label: '唔鍾意', sub: 'm4 zung1 ji3 — don’t like', value: 'm_zung_ji', correct: false },
          { label: '飲', sub: 'jam2 — to drink', value: 'jam', correct: false },
        ],
        explanation: '鳳爪 (fung6 zaau2) — braised black-bean phoenix claws, Po-Po’s dim sum favorite!',
      },
    ],
    completionMessage: 'A-not-A mastered! Order from the Tea Waiter to learn hungry, full, and yum cha cheers!',
  },

  {
    id: 'lesson_5c',
    chapter: 5,
    part: 'c',
    mapId: 'liwan_teahouse',
    teacherId: 'tea_waiter',
    stampId: null,
    grammarIds: [],
    title: '5C · Hungry, Full & Enjoy Your Meal',
    cantoTitle: '荔灣茶樓：一齊慢慢食',
    jyutpingTitle: 'lai6 waan1 caa4 lau4: jat1 cai4 maan6 maan2 sik6',
    subtitle: 'Join the lively tea-house chatter with 肚餓, 飽, 一齊, 慢慢食, and 好正!',
    introQuote: {
      canto: '好肚餓呀？點心嚟啦，一齊慢慢食！',
      jyutping: 'hou2 tou5 ngo6 aa3? dim2 sam1 lai4 laa1, jat1 cai4 maan6 maan2 sik6!',
      english: 'Very hungry? Dim sum is here, eat slowly together!',
    },
    wordIds: ['tou_ngo', 'baau', 'jat_cai', 'maan_maan_sik', 'hou_zeng'],
    groups: [
      {
        title: 'Table Warmth & Praise',
        wordIds: ['tou_ngo', 'baau', 'jat_cai', 'maan_maan_sik', 'hou_zeng'],
        tip: 'Walk in saying 好肚餓 ("so hungry!"), praise the har gow with 好正 ("awesome!"), and leave saying 好飽 ("so full!")!',
        toneSpotlight: {
          tone: 2,
          title: 'Warm Tone Shift: 慢慢食',
          note: 'Notice the affectionate second-syllable Tone 2 rise in 慢慢食 (maan6 maan2 sik6)!',
        },
      },
    ],
    checks: [
      {
        id: 'l5c_c1',
        type: 'listening',
        prompt: 'Listen to the warm Cantonese version of "bon appétit / enjoy your meal"!',
        cantoPrompt: '慢慢食',
        targetWordId: 'maan_maan_sik',
        options: [
          { label: 'Enjoy your meal / eat slowly', sub: '慢慢食 (maan6 maan2 sik6)', value: 'maan_maan_sik', correct: true },
          { label: 'Very hungry', sub: '肚餓 (tou5 ngo6)', value: 'tou_ngo', correct: false },
          { label: 'Together', sub: '一齊 (jat1 cai4)', value: 'jat_cai', correct: false },
        ],
        explanation: '慢慢食 (maan6 maan2 sik6) = take your time and enjoy your meal!',
      },
      {
        id: 'l5c_c2',
        type: 'choice',
        prompt: 'Which lively Guangzhou expression means "awesome / amazing"?',
        targetWordId: 'hou_zeng',
        options: [
          { label: '好正', sub: 'hou2 zeng3 — awesome', value: 'hou_zeng', correct: true },
          { label: '飽', sub: 'baau2 — full', value: 'baau', correct: false },
          { label: '肚餓', sub: 'tou5 ngo6 — hungry', value: 'tou_ngo', correct: false },
        ],
        explanation: '好正 (hou2 zeng3) is pure everyday Guangzhou praise!',
      },
    ],
    completionMessage: 'Table banter unlocked! Pour tea with Granny Ling to learn completed 咗 and musical particles!',
  },

  {
    id: 'lesson_5d',
    chapter: 5,
    part: 'd',
    mapId: 'liwan_teahouse',
    teacherId: 'chef_keung',
    stampId: null,
    grammarIds: ['gr_sfp_zo'],
    title: '5D · Completed 咗 & Musical Particles',
    cantoTitle: '荔灣茶樓：完成「咗」同語氣詞',
    jyutpingTitle: 'lai6 waan1 caa4 lau4: jyun4 sing4 zo2 tung4 jyu5 hei3 ci4',
    subtitle: 'Sound genuinely like family with 咗, 未, 呀, 啦, and 嗎!',
    introQuote: {
      canto: '食咗點心未呀？用啱語氣詞就似屋企人！',
      jyutping: 'sik6 zo2 dim2 sam1 mei6 aa3? jung6 ngaam1 jyu5 hei3 ci4 zau6 ci5 uk1 kei2 jan4!',
      english: 'Have you eaten dim sum yet? Using the right particles you sound like family!',
    },
    wordIds: ['zo_done', 'mei', 'aa', 'laa', 'maa'],
    groups: [
      {
        title: 'Aspect & Sentence-Final Particles',
        wordIds: ['zo_done', 'mei', 'aa', 'laa', 'maa'],
        tip: 'Snap 咗 (zo2) after a verb for completed actions ("食咗" = ate), ask "...yet?" with 未 (mei6), and warm up sentences with 呀/啦/嗎!',
        toneSpotlight: {
          tone: 3,
          title: 'Soft Particles 呀 (aa3) & 嗎 (maa3)',
          note: 'Gentle mid-level Tone 3 softens statements and questions naturally!',
        },
      },
    ],
    checks: [
      {
        id: 'l5d_c1',
        type: 'choice',
        grammarId: 'gr_sfp_zo',
        prompt: 'Grammar check: Mark 學 ("learn") as completed: "我今日學___好多廣東話！"',
        targetWordId: 'zo_done',
        options: [
          { label: '咗', sub: 'zo2 — completed action marker', value: 'zo_done', correct: true },
          { label: '未', sub: 'mei6 — not yet', value: 'mei', correct: false },
          { label: '嗎', sub: 'maa3 — question particle', value: 'maa', correct: false },
        ],
        explanation: 'Verb + 咗 (zo2) marks completion: 學咗 ("learned / have learned")!',
      },
      {
        id: 'l5d_c2',
        type: 'choice',
        prompt: 'Which particle warmly invites someone: "Let’s eat dim sum!"?',
        targetWordId: 'laa',
        options: [
          { label: '啦 (laa1)', sub: 'cheerful "let’s!" invitation', value: 'laa', correct: true },
          { label: '嗎 (maa3)', sub: 'yes/no question marker', value: 'maa', correct: false },
          { label: '未 (mei6)', sub: 'not yet', value: 'mei', correct: false },
        ],
        explanation: '一齊食點心啦！ uses 啦 (laa1) for a warm invitation!',
      },
    ],
    completionMessage: 'All 20 Liwan Tea House words unlocked! Challenge Chef Keung’s Chop Trial to earn the 荔灣點心印!',
  },

  // =========================================================================
  // CHAPTER 6 — Yuexiu Hill & Five Rams Pavilion (越秀山鎮海樓)
  // =========================================================================
  {
    id: 'lesson_6a',
    chapter: 6,
    part: 'a',
    mapId: 'yuexiu_park',
    teacherId: 'master_wong',
    stampId: null,
    grammarIds: [],
    title: '6A · Yesterday, Today, Tomorrow & Now',
    cantoTitle: '越秀山：尋日、今日同而家',
    jyutpingTitle: 'jyut6 sau3 saan1: cam4 jat6, gam1 jat6 tung4 ji4 gaa1',
    subtitle: 'Talk smoothly across past, present, and future with 尋日, 今日, 聽日, 以前, and 而家!',
    introQuote: {
      canto: '飲水思源！由聖蓋博飛返廣州學廣東話，婆婆一定好開心！',
      jyutping: 'jam2 seoi2 si1 jyun4! jau4 sing3 goi3 bok3 fei1 faan1 gwong2 zau1 hok6 gwong2 dung1 waa2, po4 po2 jat1 ding6 hou2 hoi1 sam1!',
      english: 'When drinking water, remember the source! Flying back from San Gabriel to Guangzhou to learn Cantonese, Po-Po will definitely be very happy!',
    },
    wordIds: ['cam_jat', 'gam_jat', 'ting_jat', 'ji_cin', 'ji_gaa'],
    groups: [
      {
        title: 'Cantonese Time Expressions',
        wordIds: ['cam_jat', 'gam_jat', 'ting_jat', 'ji_cin', 'ji_gaa'],
        tip: 'Every day word ends in 日 (jat6): 尋日 (yesterday), 今日 (today), 聽日 (tomorrow)! Contrast 以前 ("before") with 而家 ("now")!',
        toneSpotlight: {
          tone: 1,
          title: 'Time Starters: 今 (gam1) & 聽 (ting1)',
          note: 'Both 今日 and 聽日 follow the crisp Tone 1 → Tone 6 melody!',
        },
      },
    ],
    checks: [
      {
        id: 'l6a_c1',
        type: 'listening',
        prompt: 'Listen to the authentic spoken Cantonese word for "yesterday"!',
        cantoPrompt: '尋日',
        targetWordId: 'cam_jat',
        options: [
          { label: 'Yesterday', sub: '尋日 (cam4 jat6)', value: 'cam_jat', correct: true },
          { label: 'Tomorrow', sub: '聽日 (ting1 jat6)', value: 'ting_jat', correct: false },
          { label: 'Now', sub: '而家 (ji4 gaa1)', value: 'ji_gaa', correct: false },
        ],
        explanation: '尋日 (cam4 jat6) = yesterday!',
      },
      {
        id: 'l6a_c2',
        type: 'choice',
        prompt: 'Which pair means "before ... now"?',
        targetWordId: 'ji_gaa',
        options: [
          { label: '以前 …… 而家', sub: 'ji5 cin4 ... ji4 gaa1', value: 'before_now', correct: true },
          { label: '今日 …… 聽日', sub: 'gam1 jat6 ... ting1 jat6', value: 'today_tmrw', correct: false },
          { label: '尋日 …… 今日', sub: 'cam4 jat6 ... gam1 jat6', value: 'yest_today', correct: false },
        ],
        explanation: '以前 (before) vs 而家 (now)!',
      },
    ],
    completionMessage: 'Time expressions mastered! Inspect the Five Rams Sculpture & Zhenhai Tower plaques next!',
  },

  {
    id: 'lesson_6b',
    chapter: 6,
    part: 'b',
    mapId: 'yuexiu_park',
    teacherId: 'master_wong',
    stampId: null,
    grammarIds: ['gr_time_first'],
    title: '6B · Knowing & Learning Cantonese',
    cantoTitle: '越秀山：學識廣東話',
    jyutpingTitle: 'jyut6 sau3 saan1: hok6 sik1 gwong2 dung1 waa2',
    subtitle: 'Master 做乜嘢, 識, 唔識, 廣東話, 學, and Cantonese time-first word order!',
    introQuote: {
      canto: '以前唔識唔緊要，今日學廣東話就越講越叻！',
      jyutping: 'ji5 cin4 m4 sik1 m4 gan2 jiu3, gam1 jat6 hok6 gwong2 dung1 waa2 zau6 jyut6 gong2 jyut6 lek1!',
      english: 'Not knowing before does not matter, learning Cantonese today you speak better and better!',
    },
    wordIds: ['zou_mat_je', 'sik_know', 'm_sik', 'gwong_dung_waa', 'hok'],
    groups: [
      {
        title: 'Skills, Plans & Cantonese',
        wordIds: ['zou_mat_je', 'sik_know', 'm_sik', 'gwong_dung_waa', 'hok'],
        tip: 'Watch the famous tone minimal pair: 識 (sik1, Tone 1) = "to know", while 食 (sik6, Tone 6) = "to eat"!',
        toneSpotlight: {
          tone: 1,
          title: 'Minimal Pair: 識 (sik1) vs 食 (sik6)',
          note: 'Exact same consonants and vowel — ONLY high Tone 1 vs low Tone 6 separates "know" from "eat"!',
        },
      },
    ],
    checks: [
      {
        id: 'l6b_c1',
        type: 'choice',
        prompt: 'What is the difference between 識 (sik1) and 食 (sik6)?',
        targetWordId: 'sik_know',
        options: [
          { label: '識 (Tone 1) = know; 食 (Tone 6) = eat', sub: 'sik1 vs sik6', value: 'pair_ok', correct: true },
          { label: '識 (Tone 1) = eat; 食 (Tone 6) = know', sub: 'reversed', value: 'pair_rev', correct: false },
          { label: 'They mean the same thing', sub: 'identical', value: 'pair_same', correct: false },
        ],
        explanation: '識 (sik1) = know, 食 (sik6) = eat!',
      },
      {
        id: 'l6b_c2',
        type: 'choice',
        grammarId: 'gr_time_first',
        prompt: 'Grammar check: Which sentence puts 聽日 ("tomorrow") in natural Cantonese word order?',
        targetWordId: 'hok',
        options: [
          { label: '我聽日學廣東話', sub: 'Subject + Time + Verb + Object', value: 'time_ok', correct: true },
          { label: '我學廣東話聽日', sub: 'time placed at the end', value: 'time_end', correct: false },
          { label: '學廣東話我聽日', sub: 'verb before subject', value: 'verb_first', correct: false },
        ],
        explanation: 'Time always comes BEFORE the verb: 我聽日學廣東話 or 聽日我學廣東話!',
      },
    ],
    completionMessage: 'Time-first grammar locked in! Chat with Tourist Sam at the Canton Tower overlook next!',
  },

  {
    id: 'lesson_6c',
    chapter: 6,
    part: 'c',
    mapId: 'yuexiu_park',
    teacherId: 'student_lok',
    stampId: null,
    grammarIds: [],
    title: '6C · Joy, Beauty & Cheering On',
    cantoTitle: '越秀山：好靚好開心',
    jyutpingTitle: 'jyut6 sau3 saan1: hou2 leng3 hou2 hoi1 sam1',
    subtitle: 'Celebrate the skyline view with 好, 靚, 開心, 少少, and 加油!',
    introQuote: {
      canto: '睇下珠江同廣州塔幾靚！我哋一齊加油呀！',
      jyutping: 'tai2 haa5 zyu1 gong1 tung4 gwong2 zau1 taap3 gei2 leng3! ngo5 dei6 jat1 cai4 gaa1 jau2 aa3!',
      english: 'Look how beautiful the Pearl River and Canton Tower are! Let us keep going together!',
    },
    wordIds: ['hou', 'leng', 'hoi_sam', 'siu_siu', 'gaa_jau'],
    groups: [
      {
        title: 'Heartfelt Feelings',
        wordIds: ['hou', 'leng', 'hoi_sam', 'siu_siu', 'gaa_jau'],
        tip: 'Put 好 (hou2, "very") before adjectives: 好靚 (very beautiful), 好開心 (very happy)! Cheer on friends with 加油 (gaa1 jau2)!',
        toneSpotlight: {
          tone: 1,
          title: 'Bright Double Tone 1: 開心',
          note: 'Both syllables of 開心 (hoi1 sam1, "open heart = happy") shine on high Tone 1!',
        },
      },
    ],
    checks: [
      {
        id: 'l6c_c1',
        type: 'listening',
        prompt: 'Listen to the famous Cantonese cheer of encouragement!',
        cantoPrompt: '加油',
        targetWordId: 'gaa_jau',
        options: [
          { label: 'Keep going / you’ve got this!', sub: '加油 (gaa1 jau2)', value: 'gaa_jau', correct: true },
          { label: 'A little bit', sub: '少少 (siu2 siu2)', value: 'siu_siu', correct: false },
          { label: 'Happy', sub: '開心 (hoi1 sam1)', value: 'hoi_sam', correct: false },
        ],
        explanation: '加油 (gaa1 jau2) literally means "add fuel" — you’ve got this!',
      },
      {
        id: 'l6c_c2',
        type: 'choice',
        prompt: 'How do you say "Guangzhou is very beautiful, I am very happy!"?',
        targetWordId: 'hoi_sam',
        options: [
          { label: '廣州好靚，我好開心！', sub: 'gwong2 zau1 hou2 leng3, ngo5 hou2 hoi1 sam1!', value: 'happy_gz', correct: true },
          { label: '廣州少少，我加油！', sub: 'gwong2 zau1 siu2 siu2, ngo5 gaa1 jau2!', value: 'little_gz', correct: false },
          { label: '我唔識好靚！', sub: 'ngo5 m4 sik1 hou2 leng3!', value: 'dont_know', correct: false },
        ],
        explanation: '好靚 (very beautiful) + 好開心 (very happy)!',
      },
    ],
    completionMessage: 'One final micro-lesson left! Return to Grandmaster Wong for 故鄉 and 飲水思源!',
  },

  {
    id: 'lesson_6d',
    chapter: 6,
    part: 'd',
    mapId: 'yuexiu_park',
    teacherId: 'master_wong',
    stampId: null,
    grammarIds: ['gr_sik_ability'],
    title: '6D · Hometown, Gratitude & Roots',
    cantoTitle: '越秀山：故鄉與飲水思源',
    jyutpingTitle: 'jyut6 sau3 saan1: gu3 hoeng1 jyu5 jam2 seoi2 si1 jyun4',
    subtitle: 'Complete all 120 words with 故鄉, 多謝晒, 一定, 下次, and 飲水思源!',
    introQuote: {
      canto: '飲水思源，下次一定再返嚟廣州故鄉！',
      jyutping: 'jam2 seoi2 si1 jyun4, haa6 ci3 jat1 ding6 zoi3 faan1 lai4 gwong2 zau1 gu3 hoeng1!',
      english: 'When drinking water remember the source, next time definitely come back to ancestral hometown Guangzhou again!',
    },
    wordIds: ['gu_hoeng', 'do_ze_saai', 'jat_ding', 'haa_ci', 'jam_seoi_si_jyun'],
    groups: [
      {
        title: 'Roots & Promises',
        wordIds: ['gu_hoeng', 'do_ze_saai', 'jat_ding', 'haa_ci', 'jam_seoi_si_jyun'],
        tip: 'Bring everything home to Po-Po: 飲水思源 ("when drinking water, remember the source"), 多謝晒 ("thank you so much"), and 下次一定返嚟 ("next time I will definitely come back")!',
        toneSpotlight: {
          tone: 4,
          title: 'Proverb Cadence: 飲水思源',
          note: 'Tones 2 → 2 → 1 → 4 (jam2 seoi2 si1 jyun4) rise brightly then settle with deep heritage resonance!',
        },
      },
    ],
    checks: [
      {
        id: 'l6d_c1',
        type: 'choice',
        prompt: 'What does the proverb 飲水思源 (jam2 seoi2 si1 jyun4) mean?',
        targetWordId: 'jam_seoi_si_jyun',
        options: [
          { label: 'When drinking water, remember the source', sub: '飲水思源 — honoring your roots', value: 'roots', correct: true },
          { label: 'Thank you so much for next time', sub: '多謝晒下次', value: 'thanks_next', correct: false },
          { label: 'Definitely drink iced water', sub: '一定飲凍水', value: 'iced_water', correct: false },
        ],
        explanation: '飲水思源 honors where you came from — the heart of Chloe’s journey from the 626 to Guangzhou!',
      },
      {
        id: 'l6d_c2',
        type: 'choice',
        grammarId: 'gr_sik_ability',
        prompt: 'Grammar check: Which verb expresses a learned skill in "我___講廣東話" ("I know how to speak Cantonese")?',
        targetWordId: 'jat_ding',
        options: [
          { label: '識', sub: 'sik1 (Tone 1) — know a skill/language', value: 'sik1', correct: true },
          { label: '食', sub: 'sik6 (Tone 6) — to eat', value: 'sik6', correct: false },
          { label: '下次', sub: 'haa6 ci3 — next time', value: 'haa_ci', correct: false },
        ],
        explanation: 'Subject + 識 (sik1) + Skill: 我識講廣東話！',
      },
    ],
    completionMessage: 'ALL 120 GUANGZHOU CANTONESE WORDS UNLOCKED! Step up to Grandmaster Wong for the final Five Rams Chop Trial!',
  },
  ...LESSONS_EXP,
];

export const LESSONS_BY_ID = Object.fromEntries(LESSONS.map((lesson) => [lesson.id, lesson]));

export function getLessonsByChapter(chapter) {
  const num = Number(chapter);
  return LESSONS.filter((lesson) => lesson.chapter === num);
}

// Backwards-compatible alias returning the first micro-lesson of the chapter
export function getLessonByChapter(chapter) {
  const num = Number(chapter);
  return LESSONS.find((lesson) => lesson.chapter === num) || null;
}
