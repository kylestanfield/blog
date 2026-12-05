// CantoTabi (粵旅) — Wagotabi-style Bite-Sized Interactive Guangzhou Cantonese Lessons
// Chloe’s heritage journey from the San Gabriel Valley (626) back to her grandparents’ hometown of Guangzhou (廣州).

export const LESSONS = [
  {
    id: 'lesson_1',
    chapter: 1,
    mapId: 'shamian_pier',
    teacherId: 'uncle_wing',
    stampId: 'shamian_pearl',
    grammarIds: ['gr_hai_neg', 'gr_ge_poss'],
    title: 'Pearl River Greetings & Self',
    cantoTitle: '沙面碼頭：問候與自我介紹',
    jyutpingTitle: 'saa1 min2 maa5 tau4: man6 hau6 jyu5 zi6 ngo5 gaai3 siu6',
    subtitle: 'Fresh off the plane from LAX & the 626! Turn Po-Po’s kitchen Cantonese into real Shamian Pier greetings and nail 唔該 vs 多謝.',
    introQuote: {
      canto: '早晨呀！歡迎由洛杉磯返嚟廣州！',
      jyutping: 'zou2 san4 aa3! fun1 jing4 jau4 lok6 caam3 gei1 faan1 lai4 gwong2 zau1!',
      english: 'Good morning! Welcome back to Guangzhou from Los Angeles!',
    },
    wordIds: [
      'nei_hou', 'zou_san', 'm_goi', 'do_ze', 'zoi_gin',
      'ngo', 'nei', 'hai', 'm_hai', 'pang_jau', 'gwong_zau',
    ],
    groups: [
      {
        title: 'Pearl River Hellos',
        wordIds: ['nei_hou', 'zou_san', 'zoi_gin', 'gwong_zau'],
        tip: 'You grew up hearing Po-Po say 早晨 (zou2 san4) on Sunday mornings in Alhambra — now say it right along the Pearl River in her hometown of 廣州 (gwong2 zau1)!',
        toneSpotlight: {
          tone: 2,
          title: 'Tone 2 (25) — High Rising',
          note: 'Like asking a surprised "Huh?" in English! Hear it rise crisply in 好 (hou2), 早 (zou2), and 廣 (gwong2).',
        },
      },
      {
        title: 'Polite Canton Essentials',
        wordIds: ['m_goi', 'do_ze', 'pang_jau'],
        tip: 'Every SGV kid knows getting 唔該 and 多謝 mixed up gets a gentle laugh from Gong-Gong: use 唔該 (m4 goi1) for services/favors and 多謝 (do1 ze6) for gifts or red packets!',
        toneSpotlight: {
          tone: 1,
          title: 'Tone 1 (55) — High Level',
          note: 'Bright, steady, and high like a flute note! Hear it in 該 (goi1), 多 (do1), and 州 (zau1).',
        },
      },
      {
        title: 'Self & Being',
        wordIds: ['ngo', 'nei', 'hai', 'm_hai'],
        tip: 'Put 唔 (m4, "not") directly before 係 (hai6, "to be") to make 唔係 (m4 hai6, "is not / no"). Ready to introduce yourself in full sentences instead of just nodding!',
        toneSpotlight: {
          tone: 5,
          title: 'Tone 5 (23) — Low Rising',
          note: 'Starts low and lifts gently just a notch — compare 我 (ngo5), 你 (nei5), and 友 (jau5)!',
        },
      },
    ],
    checks: [
      {
        id: 'l1_c1',
        type: 'choice',
        prompt: 'A Pearl River ferry attendant helps carry your suitcase off the pier. Which "thank you" would make Po-Po proud?',
        targetWordId: 'm_goi',
        options: [
          { label: '唔該', sub: 'm4 goi1 — thank you (service)', value: 'm_goi', correct: true },
          { label: '多謝', sub: 'do1 ze6 — thank you (gift)', value: 'do_ze', correct: false },
          { label: '再見', sub: 'zoi3 gin3 — goodbye', value: 'zoi_gin', correct: false },
        ],
        explanation: 'Spot on! Use 唔該 (m4 goi1) for any service, favor, or "excuse me", and save 多謝 (do1 ze6) for gifts or compliments.',
      },
      {
        id: 'l1_c2',
        type: 'listening',
        prompt: 'Listen to Uncle Wing’s morning greeting by the river. What did he say?',
        cantoPrompt: '早晨',
        targetWordId: 'zou_san',
        options: [
          { label: 'Good morning', sub: '早晨 (zou2 san4)', value: 'zou_san', correct: true },
          { label: 'Friend', sub: '朋友 (pang4 jau5)', value: 'pang_jau', correct: false },
          { label: 'Goodbye', sub: '再見 (zoi3 gin3)', value: 'zoi_gin', correct: false },
        ],
        explanation: '早晨 (zou2 san4) means "Good morning" — just like Po-Po says every morning in San Gabriel!',
      },
      {
        id: 'l1_c3',
        type: 'choice',
        prompt: 'How do you say "I am your friend" in natural spoken Cantonese?',
        targetWordId: 'hai',
        options: [
          { label: '我係你朋友', sub: 'ngo5 hai6 nei5 pang4 jau5', value: 'hai', correct: true },
          { label: '我唔係你朋友', sub: 'ngo5 m4 hai6 nei5 pang4 jau5', value: 'm_hai', correct: false },
          { label: '你再見廣州', sub: 'nei5 zoi3 gin3 gwong2 zau1', value: 'zoi_gin', correct: false },
        ],
        explanation: '我 (I) + 係 (am) + 你 (your) + 朋友 (friend)! Remember 唔係 means "am not".',
      },
      {
        id: 'l1_c4',
        type: 'choice',
        grammarId: 'gr_ge_poss',
        prompt: 'Grammar check: Which Cantonese particle means "’s" in "廣州係婆婆___故鄉" ("Guangzhou is Po-Po’s hometown")?',
        targetWordId: 'pang_jau',
        options: [
          { label: '嘅', sub: 'ge3 — Cantonese possessive particle', value: 'ge', correct: true },
          { label: '係', sub: 'hai6 — to be', value: 'hai', correct: false },
          { label: '唔', sub: 'm4 — not', value: 'm', correct: false },
        ],
        explanation: 'Owner + 嘅 (ge3) + Noun! Spoken Cantonese uses 嘅 (ge3) for possession: 婆婆嘅故鄉, 我嘅朋友.',
      },
    ],
    completionMessage: 'Brilliant start! Watch how greetings and pronouns across Shamian Pier now transform into real Cantonese — Po-Po is going to be so proud!',
  },

  {
    id: 'lesson_2',
    chapter: 2,
    mapId: 'sai_kwan_bistro',
    teacherId: 'auntie_mei',
    stampId: 'sai_kwan_bistro',
    grammarIds: ['gr_classifiers', 'gr_adj_noun_want'],
    title: 'Sai Kwan Bistro Ordering',
    cantoTitle: '西關食肆：落單點餐',
    jyutpingTitle: 'sai1 gwaan1 sik6 si3: lok6 daan1 dim2 caan1',
    subtitle: 'Move past pointing at photos on Valley Blvd! Order iced milk tea and silky stone-milled Sai Kwan cheung fun in real Cantonese.',
    introQuote: {
      canto: '由聖蓋博返嚟嘅朋友呀？試下我哋正宗西關腸粉啦！',
      jyutping: 'jau4 sing3 goi3 bok3 faan1 lai4 ge3 pang4 jau5 aa3? si3 haa5 ngo5 dei6 zing3 zung1 sai1 gwaan1 coeng2 fan2 laa1!',
      english: 'Friend returning from San Gabriel? Try our authentic Sai Kwan cheung fun!',
    },
    wordIds: [
      'jam_caa', 'naai_caa', 'coeng_fan', 'dung', 'jit',
      'jiu', 'm_jiu', 'jat_bui', 'jat_go', 'hou_mei', 'seoi',
    ],
    groups: [
      {
        title: 'Old Sai Kwan Classics',
        wordIds: ['jam_caa', 'naai_caa', 'coeng_fan', 'seoi'],
        tip: 'Monterey Park has great dim sum, sure — wait until you taste cloth-steamed Sai Kwan 腸粉 (coeng2 fan2) where your grandparents grew up!',
        toneSpotlight: {
          tone: 4,
          title: 'Tone 4 (21) — Low Falling',
          note: 'Drops gently down to the bottom of your voice — feel it in 茶 (caa4), contrasting with high rising 腸粉 (coeng2 fan2)!',
        },
      },
      {
        title: 'Iced, Hot & Delicious',
        wordIds: ['dung', 'jit', 'hou_mei'],
        tip: 'Always put 凍 (iced) or 熱 (hot) BEFORE the drink name: 凍奶茶 (iced milk tea), 熱水 (hot water — Po-Po’s favorite cure for everything)!',
        toneSpotlight: {
          tone: 6,
          title: 'Tone 6 (22) — Low Level',
          note: 'Steady and low without dropping — hear it in 熱 (jit6) and 味 (mei6)!',
        },
      },
      {
        title: 'Ordering Like a Local',
        wordIds: ['jiu', 'm_jiu', 'jat_bui', 'jat_go'],
        tip: 'No more asking Mom to order for you! Combine 唔該 + 我要 + 一杯 (one cup) or 一個 (one piece) to order with total confidence.',
        toneSpotlight: {
          tone: 3,
          title: 'Tone 3 (33) — Mid Level',
          note: 'Relaxed, flat middle pitch — hear it in 凍 (dung3), 要 (jiu3), and 個 (go3)!',
        },
      },
    ],
    checks: [
      {
        id: 'l2_c1',
        type: 'choice',
        prompt: 'You’re craving iced milk tea at Auntie Mei’s Sai Kwan Bistro (just like boba runs in the 626, Canton-style!). What do you say?',
        targetWordId: 'naai_caa',
        options: [
          { label: '唔該，我要一杯凍奶茶', sub: 'm4 goi1, ngo5 jiu3 jat1 bui1 dung3 naai5 caa4', value: 'dung_naai_caa', correct: true },
          { label: '唔該，我唔要一杯熱水', sub: 'm4 goi1, ngo5 m4 jiu3 jat1 bui1 jit6 seoi2', value: 'no_water', correct: false },
          { label: '唔該，我要腸粉', sub: 'm4 goi1, ngo5 jiu3 coeng2 fan2', value: 'cheungfun', correct: false },
        ],
        explanation: '一杯 (one cup) + 凍 (iced) + 奶茶 (milk tea) — Auntie Mei says your Cantonese already beats half the regulars!',
      },
      {
        id: 'l2_c2',
        type: 'listening',
        prompt: 'Listen closely! Which silky Sai Kwan dish is Auntie Mei calling out from the steamer?',
        cantoPrompt: '腸粉',
        targetWordId: 'coeng_fan',
        options: [
          { label: 'Cheung fun (steamed rice noodle roll)', sub: '腸粉 (coeng2 fan2)', value: 'coeng_fan', correct: true },
          { label: 'Yum cha', sub: '飲茶 (jam2 caa4)', value: 'jam_caa', correct: false },
          { label: 'Delicious', sub: '好味 (hou2 mei6)', value: 'hou_mei', correct: false },
        ],
        explanation: '腸粉 (coeng2 fan2) — silky Sai Kwan steamed rice noodle rolls, even fresher than Sunday dim sum on Valley Blvd!',
      },
      {
        id: 'l2_c3',
        type: 'choice',
        prompt: 'One bite of Auntie Mei’s cheung fun and you’re hooked! How do you compliment her?',
        targetWordId: 'hou_mei',
        options: [
          { label: '好味！', sub: 'hou2 mei6! — Delicious!', value: 'hou_mei', correct: true },
          { label: '唔要！', sub: 'm4 jiu3! — Don’t want!', value: 'm_jiu', correct: false },
          { label: '一杯水！', sub: 'jat1 bui1 seoi2! — One cup of water!', value: 'seoi', correct: false },
        ],
        explanation: '好味 (hou2 mei6) literally means "good taste" — guaranteed to make any Guangzhou auntie pile extra food on your plate!',
      },
      {
        id: 'l2_c4',
        type: 'choice',
        grammarId: 'gr_adj_noun_want',
        prompt: 'Grammar check: Which word order correctly says "one cup of hot milk tea"?',
        targetWordId: 'naai_caa',
        options: [
          { label: '一杯熱奶茶', sub: 'Number + Classifier + Adj + Noun', value: 'correct_order', correct: true },
          { label: '一杯奶茶熱', sub: 'adjective placed after noun', value: 'wrong_after', correct: false },
          { label: '熱一杯奶茶', sub: 'adjective before classifier', value: 'wrong_before', correct: false },
        ],
        explanation: 'Always follow Number + Classifier + Adjective + Noun: 一杯 (one cup) + 熱 (hot) + 奶茶 (milk tea)!',
      },
    ],
    completionMessage: 'You ordered all by yourself like a true Sai Kwan local! Try Auntie Mei’s Sai Kwan Yum Cha Rush minigame anytime to sharpen your ordering speed!',
  },

  {
    id: 'lesson_3',
    chapter: 3,
    mapId: 'shangxiajiu',
    teacherId: 'hawker_fan',
    stampId: 'shangxiajiu_market',
    grammarIds: ['gr_no_hai_adj', 'gr_insitu_q'],
    title: 'Shangxiajiu Numbers & Deals',
    cantoTitle: '上下九步行街：數字與講價',
    jyutpingTitle: 'soeng6 haa6 gau2 bou6 haang4 gaai1: sou3 zi6 jyu5 gong2 gaa3',
    subtitle: 'Shop for Guangzhou snacks & souvenirs for Po-Po and Mom back in San Gabriel — without ever paying "626 tourist prices"!',
    introQuote: {
      canto: '買手信返去俾婆婆呀？跟我學講價啦，平靚正！',
      jyutping: 'maai5 sau2 seon3 faan1 heoi3 bei2 po4 po2 aa3? gan1 ngo5 hok6 gong2 gaa3 laa1, peng4 leng3 zeng3!',
      english: 'Buying souvenirs to bring back for Po-Po? Learn to bargain with me — cheap, beautiful, and great!',
    },
    wordIds: [
      'jat', 'ji', 'saam', 'sei', 'ng', 'sap',
      'gei_do_cin', 'man', 'maai', 'peng', 'gwai', 'ni_go', 'go_go',
    ],
    groups: [
      {
        title: 'Counting 1 to 4',
        wordIds: ['jat', 'ji', 'saam', 'sei'],
        tip: 'Count faster than a Mahjong table in Monterey Park! 一 (jat1) clips softly on -t, and 三 (saam1) closes the lips on -m.',
        toneSpotlight: {
          tone: 3,
          title: 'Tone 3 vs Tone 6',
          note: 'Compare 四 (sei3, mid level) against 二 (ji6, low level) — both are flat, just one step apart in pitch!',
        },
      },
      {
        title: 'Five, Ten & Spoken Yuan',
        wordIds: ['ng', 'sap', 'man', 'gei_do_cin'],
        tip: 'Combine 十 (10) with 1–5 to read prices instantly: 十二蚊 (¥12), 二十蚊 (¥20), 五十蚊 (¥50)! Just like Mom says "蚊" for bucks back home, Guangzhou says 蚊 (man1) for yuan!',
        toneSpotlight: {
          tone: 5,
          title: 'Nasal Syllable 五 (ng5)',
          note: 'Hum "ng" on low rising Tone 5 with no vowel at all — the exact 五 in Guangzhou’s iconic Five Rams (五羊)!',
        },
      },
      {
        title: 'Pointing & Bargaining',
        wordIds: ['ni_go', 'go_go', 'maai', 'peng', 'gwai'],
        tip: 'Channel your inner SGV auntie at Shangxiajiu! Ask 呢個幾多錢？ ("How much is this?") — if it’s too 貴 (gwai3), smile and ask for a 平 (peng4) deal!',
        toneSpotlight: {
          tone: 4,
          title: 'Low Falling 平 (peng4)',
          note: 'Slides smoothly down to pitch 1 — contrast with mid-flat 貴 (gwai3, expensive)!',
        },
      },
    ],
    checks: [
      {
        id: 'l3_c1',
        type: 'choice',
        prompt: 'You spot a tin of Po-Po’s favorite wife cakes at Hawker Fan’s qilou stall. How do you ask "How much is this one?"',
        targetWordId: 'gei_do_cin',
        options: [
          { label: '呢個幾多錢？', sub: 'ni1 go3 gei2 do1 cin2?', value: 'ni_go_price', correct: true },
          { label: '嗰個好味', sub: 'go2 go3 hou2 mei6', value: 'tasty', correct: false },
          { label: '我買五蚊', sub: 'ngo5 maai5 ng5 man1', value: 'buy_five', correct: false },
        ],
        explanation: '呢個 (this one) + 幾多錢 (how much money?) — zero tourist markup for you!',
      },
      {
        id: 'l3_c2',
        type: 'listening',
        prompt: 'Hawker Fan gives you the local family price: "十五蚊" (sap6 ng5 man1). How much is it?',
        cantoPrompt: '十五蚊',
        targetWordId: 'sap',
        options: [
          { label: '¥15 RMB', sub: '十 (10) + 五 (5) + 蚊 (yuan)', value: '15', correct: true },
          { label: '¥50 RMB', sub: '五十蚊 (ng5 sap6 man1)', value: '50', correct: false },
          { label: '¥5 RMB', sub: '五蚊 (ng5 man1)', value: '5', correct: false },
        ],
        explanation: '十 (10) + 五 (5) = 15, plus 蚊 (man1, yuan/bucks) = ¥15 RMB!',
      },
      {
        id: 'l3_c3',
        type: 'choice',
        prompt: 'Which word means "cheap / affordable" in spoken Guangzhou Cantonese?',
        targetWordId: 'peng',
        options: [
          { label: '平', sub: 'peng4 — cheap', value: 'peng', correct: true },
          { label: '貴', sub: 'gwai3 — expensive', value: 'gwai', correct: false },
          { label: '買', sub: 'maai5 — to buy', value: 'maai', correct: false },
        ],
        explanation: '平 (peng4) means cheap — and 貴 (gwai3) means expensive! Mom would be impressed with your bargaining skills!',
      },
      {
        id: 'l3_c4',
        type: 'choice',
        grammarId: 'gr_no_hai_adj',
        prompt: 'Grammar check: How do you naturally say "This one is very cheap" (remember: NO 係 before adjectives!)?',
        targetWordId: 'peng',
        options: [
          { label: '呢個好平', sub: 'ni1 go3 hou2 peng4 — Subject + 好 + Adj', value: 'correct_adj', correct: true },
          { label: '呢個係平', sub: 'uses 係 before an adjective', value: 'wrong_hai', correct: false },
          { label: '幾多錢呢個', sub: 'question word in wrong slot', value: 'wrong_q', correct: false },
        ],
        explanation: 'Drop 係 before adjectives! Use Subject + 好 + Adjective: 呢個好平 ("This one is very cheap").',
      },
    ],
    completionMessage: 'Qilou shopfronts on Shangxiajiu Street just came alive in Cantonese — and your suitcase for Po-Po is off to a great start! Chat with Musician Fai nearby to test your ear in Tone Dash!',
  },

  {
    id: 'lesson_4',
    chapter: 4,
    mapId: 'guangzhou_metro',
    teacherId: 'metro_clerk',
    stampId: 'gz_metro_explorer',
    grammarIds: ['gr_heoi_place', 'gr_hai2_loc'],
    title: 'Guangzhou Metro & Directions',
    cantoTitle: '廣州地鐵公園前站：問路與交通',
    jyutpingTitle: 'gwong2 zau1 dei6 tit3 gung1 jyun4 cin4 zaam6: man6 lou6 jyu5 gaau1 tung1',
    subtitle: 'Goodbye 10 Freeway traffic! Navigate Guangzhou Metro’s historic Gongyuanqian interchange and ask directions in pure Cantonese.',
    introQuote: {
      canto: '呢度唔會似十號公路咁塞車！搭廣州地鐵去邊度都得！',
      jyutping: 'ni1 dou6 m4 wui5 ci5 sap6 hou6 gung1 lou6 gam3 sak1 ce1! daap3 gwong2 zau1 dei6 tit3 heoi3 bin1 dou6 dou1 dak1!',
      english: 'Here there is no traffic jam like Highway 10! Take Guangzhou Metro to go anywhere!',
    },
    wordIds: [
      'heoi', 'bin_dou', 'zo', 'jau', 'zik_haang',
      'dei_tit', 'zaam', 'kan', 'jyun', 'faan_uk_kei',
    ],
    groups: [
      {
        title: 'Where Are You Going?',
        wordIds: ['heoi', 'bin_dou', 'dei_tit', 'zaam'],
        tip: 'In Cantonese, question words stay right where the answer goes: 你去邊度？ ("You go where?"). Combine 地鐵 + 站 = Metro station!',
        toneSpotlight: {
          tone: 6,
          title: 'Low Level 地 (dei6), 站 (zaam6) & 度 (dou6)',
          note: 'All three sit cleanly on low steady Tone 6 — hear the closed-lip -m at the end of 站 (zaam6)!',
        },
      },
      {
        title: 'Left, Right & Straight',
        wordIds: ['zo', 'jau', 'zik_haang'],
        tip: 'Remember: spoken Cantonese uses 行 (haang4) for "walk", so 直行 (zik6 haang4) means "walk straight ahead" — handy when transferring between Line 1 and Line 2!',
        toneSpotlight: {
          tone: 2,
          title: '左 (zo2) vs 右 (jau6)',
          note: 'Left 左 rises brightly on Tone 2, while right 右 sits low and steady on Tone 6!',
        },
      },
      {
        title: 'Near, Far & Going Home',
        wordIds: ['kan', 'jyun', 'faan_uk_kei'],
        tip: 'Both 近 (kan5, near) and 遠 (jyun5, far) share Tone 5! And 返屋企 (faan1 uk1 kei2) is that cozy phrase you heard every time Mom called you home for dinner.',
        toneSpotlight: {
          tone: 5,
          title: 'Tone 5 Twins: 近 & 遠',
          note: 'Feel the same gentle low rise (23) in both 近 (kan5) and 遠 (jyun5)!',
        },
      },
    ],
    checks: [
      {
        id: 'l4_c1',
        type: 'choice',
        prompt: 'A fellow traveler at Gongyuanqian looks lost at the platform map. How do you ask "Where are you going?"',
        targetWordId: 'bin_dou',
        options: [
          { label: '你去邊度？', sub: 'nei5 heoi3 bin1 dou6?', value: 'where_go', correct: true },
          { label: '你買幾多錢？', sub: 'nei5 maai5 gei2 do1 cin2?', value: 'price', correct: false },
          { label: '我返屋企', sub: 'ngo5 faan1 uk1 kei2', value: 'go_home', correct: false },
        ],
        explanation: '你 (you) + 去 (go) + 邊度 (where) — way smoother than arguing with GPS on the 10 Freeway!',
      },
      {
        id: 'l4_c2',
        type: 'listening',
        prompt: 'Listen to the Metro clerk’s directions to Exit D. Which way should you go?',
        cantoPrompt: '直行',
        targetWordId: 'zik_haang',
        options: [
          { label: 'Walk straight ahead', sub: '直行 (zik6 haang4)', value: 'zik_haang', correct: true },
          { label: 'Turn left', sub: '左 (zo2)', value: 'zo', correct: false },
          { label: 'Go home', sub: '返屋企 (faan1 uk1 kei2)', value: 'faan_uk_kei', correct: false },
        ],
        explanation: '直行 (zik6 haang4) = walk straight ahead!',
      },
      {
        id: 'l4_c3',
        type: 'choice',
        prompt: 'What is the warm spoken Cantonese phrase for "go home"?',
        targetWordId: 'faan_uk_kei',
        options: [
          { label: '返屋企', sub: 'faan1 uk1 kei2', value: 'faan_uk_kei', correct: true },
          { label: '地鐵站', sub: 'dei6 tit3 zaam6', value: 'dei_tit', correct: false },
          { label: '好遠', sub: 'hou2 jyun5', value: 'jyun', correct: false },
        ],
        explanation: '返 (return) + 屋企 (home) = 返屋企 (faan1 uk1 kei2) — feels warm whether home is San Gabriel or Guangzhou!',
      },
      {
        id: 'l4_c4',
        type: 'choice',
        grammarId: 'gr_hai2_loc',
        prompt: 'Grammar check: Fill in the location verb in "唔該，地鐵站___邊度？" ("Excuse me, where is the Metro station?").',
        targetWordId: 'bin_dou',
        options: [
          { label: '喺', sub: 'hai2 (Tone 2) — is located at', value: 'hai2', correct: true },
          { label: '係', sub: 'hai6 (Tone 6) — identity "to be"', value: 'hai6', correct: false },
          { label: '要', sub: 'jiu3 — to want', value: 'jiu3', correct: false },
        ],
        explanation: 'Use 喺 (hai2, Tone 2) for location ("at / in"), never 係 (hai6)! 地鐵站喺邊度？',
      },
    ],
    completionMessage: 'Every Metro sign at Gongyuanqian now reads clearly in Cantonese! Help the lost traveler on the concourse before taking Line 1 to Liwan Grand Tea House!',
  },

  {
    id: 'lesson_5',
    chapter: 5,
    mapId: 'liwan_teahouse',
    teacherId: 'chef_keung',
    stampId: 'liwan_yumcha',
    grammarIds: ['gr_anota', 'gr_sfp_zo'],
    title: 'Liwan Dim Sum & Particles',
    cantoTitle: '荔灣大茶樓：點心與語氣助詞',
    jyutpingTitle: 'lai6 waan1 daai6 caa4 lau4: dim2 sam1 jyu5 jyu5 hei3 zo6 ci4',
    subtitle: 'Experience centuries-old Liwan 一盅兩件 where your SGV Sunday dim sum tradition began — and master the particles that make you sound like family!',
    introQuote: {
      canto: '聖蓋博飲茶好熱鬧，但荔灣茶樓先係一盅兩件嘅發源地！快啲食啦！',
      jyutping: 'sing3 goi3 bok3 jam2 caa4 hou2 jit6 naau6, daan6 lai6 waan1 caa4 lau4 sin1 hai6 jat1 zung1 loeng5 gin6 ge3 faat3 jyun4 dei6! faai3 di1 sik6 laa1!',
      english: 'Yum cha in San Gabriel is very lively, but Liwan Tea House is the birthplace of one-pot-two-plates! Hurry and eat!',
    },
    wordIds: [
      'sik', 'jam', 'zung_ji', 'm_zung_ji',
      'haa_gaau', 'siu_maai', 'caa_siu_baau', 'aa', 'laa', 'maa',
    ],
    groups: [
      {
        title: 'Eat, Drink & Preferences',
        wordIds: ['sik', 'jam', 'zung_ji', 'm_zung_ji'],
        tip: 'You’ve heard Po-Po ask "食飯未呀？" your whole life — now pair 食 (sik6), 飲 (jam2), and 鍾意 (zung1 ji3) to share everything you love!',
        toneSpotlight: {
          tone: 6,
          title: 'Clipped Stop 食 (sik6)',
          note: 'Ends in an unreleased -k stop on low Tone 6 — crisp, short, and punchy!',
        },
      },
      {
        title: 'The Dim Sum Big Three',
        wordIds: ['haa_gaau', 'siu_maai', 'caa_siu_baau'],
        tip: 'Every 626 dim sum brunch starts with these three icons: 蝦餃 (1–2), 燒賣 (1–2), and 叉燒包 (1–1–1) — now order them straight from a Liwan master chef!',
        toneSpotlight: {
          tone: 1,
          title: 'High Tone Trio: 叉燒包',
          note: 'All three syllables (caa1 siu1 baau1) ring cleanly on high Tone 1 (55-55-55)!',
        },
      },
      {
        title: 'Musical Sentence Particles',
        wordIds: ['aa', 'laa', 'maa'],
        tip: 'Here is the secret that turns textbook Cantonese into real family Cantonese: 呀 (aa3) softens warmly, 啦 (laa1) invites ("let’s!"), and 嗎 (maa3) asks a polite yes/no question!',
        toneSpotlight: {
          tone: 3,
          title: 'Soft Particles 呀 (aa3) & 嗎 (maa3)',
          note: 'Gentle mid-level Tone 3 adds warmth without sounding abrupt — suddenly you sound just like family!',
        },
      },
    ],
    checks: [
      {
        id: 'l5_c1',
        type: 'choice',
        prompt: 'Chef Keung rolls the bamboo steamer cart to your table. How do you say "I like eating har gow!" naturally?',
        targetWordId: 'haa_gaau',
        options: [
          { label: '我鍾意食蝦餃呀！', sub: 'ngo5 zung1 ji3 sik6 haa1 gaau2 aa3!', value: 'like_hargow', correct: true },
          { label: '我唔鍾意飲水嗎？', sub: 'ngo5 m4 zung1 ji3 jam2 seoi2 maa3?', value: 'no_water', correct: false },
          { label: '我買燒賣去邊度？', sub: 'ngo5 maai5 siu1 maai2 heoi3 bin1 dou6?', value: 'where_siumai', correct: false },
        ],
        explanation: '我 (I) + 鍾意 (like) + 食 (eat) + 蝦餃 (har gow) + 呀 (warm family tone)!',
      },
      {
        id: 'l5_c2',
        type: 'listening',
        prompt: 'Listen to the steaming basket Chef Keung recommends!',
        cantoPrompt: '叉燒包',
        targetWordId: 'caa_siu_baau',
        options: [
          { label: 'Char siu bao (BBQ pork bun)', sub: '叉燒包 (caa1 siu1 baau1)', value: 'caa_siu_baau', correct: true },
          { label: 'Siu mai', sub: '燒賣 (siu1 maai2)', value: 'siu_maai', correct: false },
          { label: 'Cheung fun', sub: '腸粉 (coeng2 fan2)', value: 'coeng_fan', correct: false },
        ],
        explanation: '叉燒包 (caa1 siu1 baau1) — three crisp Tone 1 syllables for fluffy Canton BBQ pork buns!',
      },
      {
        id: 'l5_c3',
        type: 'choice',
        prompt: 'You want to warmly invite Po-Po on FaceTime: "Let’s eat dim sum!" Which particle fits best at the end?',
        targetWordId: 'laa',
        options: [
          { label: '啦 (laa1)', sub: 'warm invitation ("let’s!")', value: 'laa', correct: true },
          { label: '嗎 (maa3)', sub: 'yes/no question marker', value: 'maa', correct: false },
          { label: '唔係 (m4 hai6)', sub: 'is not', value: 'm_hai', correct: false },
        ],
        explanation: '食啦！(sik6 laa1!) and 去飲茶啦！use 啦 (laa1) so you sound warm, natural, and completely at home!',
      },
      {
        id: 'l5_c4',
        type: 'choice',
        grammarId: 'gr_anota',
        prompt: 'Grammar check: Turn 鍾意 ("to like") into a natural spoken A-not-A question: "你___食蝦餃呀？"',
        targetWordId: 'zung_ji',
        options: [
          { label: '鍾唔鍾意', sub: 'zung1 m4 zung1 ji3 — A-not-A pattern', value: 'anota_ok', correct: true },
          { label: '鍾意唔', sub: 'missing repeated syllable', value: 'anota_short', correct: false },
          { label: '鍾唔鍾意嗎', sub: 'mixes A-not-A and 嗎 together', value: 'anota_maa', correct: false },
        ],
        explanation: 'Repeat the first syllable around 唔: 鍾唔鍾意 (zung1 m4 zung1 ji3) — and never combine A-not-A with 嗎!',
      },
    ],
    completionMessage: 'Liwan Grand Tea House feels just like Sunday with family! One last climb: ascend Yuexiu Hill to Zhenhai Tower and meet Grandmaster Wong!',
  },

  {
    id: 'lesson_6',
    chapter: 6,
    mapId: 'yuexiu_park',
    teacherId: 'master_wong',
    stampId: 'yuexiu_master',
    grammarIds: ['gr_time_first', 'gr_sik_ability'],
    title: 'Yuexiu Hill & Roots Mastery',
    cantoTitle: '越秀山鎮海樓：飲水思源與融會貫通',
    jyutpingTitle: 'jyut6 sau3 saan1 zan3 hoi2 lau4: jam2 seoi2 si1 jyun4 jyu5 jung4 wui6 gun3 tung1',
    subtitle: 'Beneath the Five Rams Statue and Zhenhai Tower, bring all your Cantonese together and celebrate 飲水思源 — remembering the source!',
    introQuote: {
      canto: '飲水思源！由聖蓋博飛返廣州學廣東話，婆婆一定好開心！',
      jyutping: 'jam2 seoi2 si1 jyun4! jau4 sing3 goi3 bok3 fei1 faan1 gwong2 zau1 hok6 gwong2 dung1 waa2, po4 po2 jat1 ding6 hou2 hoi1 sam1!',
      english: 'When drinking water, remember the source! Flying back from San Gabriel to Guangzhou to learn Cantonese, Po-Po will definitely be very happy!',
    },
    wordIds: [
      'gam_jat', 'ting_jat', 'zou_mat_je', 'sik_know', 'm_sik',
      'gwong_dung_waa', 'hok', 'hou', 'leng', 'hoi_sam',
    ],
    groups: [
      {
        title: 'Today, Tomorrow & Plans',
        wordIds: ['gam_jat', 'ting_jat', 'zou_mat_je'],
        tip: 'Now when Po-Po asks on the phone "今日做乜嘢呀？" ("What are you up to today?"), you can answer her back in full Cantonese — and make plans for 聽日 (tomorrow)!',
        toneSpotlight: {
          tone: 1,
          title: 'Time Starters: 今 (gam1) & 聽 (ting1)',
          note: 'Both 今日 and 聽日 follow the same crisp Tone 1 → Tone 6 melody!',
        },
      },
      {
        title: 'Knowing & Learning Cantonese',
        wordIds: ['sik_know', 'm_sik', 'gwong_dung_waa', 'hok'],
        tip: 'From "I only understand a little" to "我識廣東話！" — watch the famous minimal pair: 識 (sik1, Tone 1) = "to know", while 食 (sik6, Tone 6) = "to eat"!',
        toneSpotlight: {
          tone: 1,
          title: 'Minimal Pair: 識 (sik1) vs 食 (sik6)',
          note: 'Exact same consonants and vowel — ONLY high Tone 1 vs low Tone 6 separates "know" from "eat"!',
        },
      },
      {
        title: 'Expressing Joy at Five Rams Pavilion',
        wordIds: ['hou', 'leng', 'hoi_sam'],
        tip: 'Put 好 (hou2) before any adjective to mean "very": 好靚 (so gorgeous!), 好平 (so cheap!), 好開心 (so happy!) — ready to tell Po-Po all about your trip!',
        toneSpotlight: {
          tone: 2,
          title: 'Intensifier 好 (hou2)',
          note: 'A lively Tone 2 boost before 靚 (leng3) or 開心 (hoi1 sam1) makes your Cantonese burst with warmth!',
        },
      },
    ],
    checks: [
      {
        id: 'l6_c1',
        type: 'choice',
        prompt: 'What is the difference between 識 (sik1) and 食 (sik6)?',
        targetWordId: 'sik_know',
        options: [
          { label: '識 (Tone 1) = know; 食 (Tone 6) = eat', sub: 'sik1 vs sik6', value: 'correct_pair', correct: true },
          { label: '識 (Tone 1) = eat; 食 (Tone 6) = buy', sub: 'reversed', value: 'wrong1', correct: false },
          { label: 'They mean the exact same thing', sub: 'no tone difference', value: 'wrong2', correct: false },
        ],
        explanation: 'You nailed one of Cantonese’s most famous tone contrasts: 識 (sik1) = know, 食 (sik6) = eat!',
      },
      {
        id: 'l6_c2',
        type: 'listening',
        prompt: 'Listen to Grandmaster Wong admiring Guangzhou from Zhenhai Tower!',
        cantoPrompt: '廣州好靚，我好開心！',
        targetWordId: 'hoi_sam',
        options: [
          { label: 'Guangzhou is very beautiful, I am very happy!', sub: '廣州好靚，我好開心！', value: 'happy_view', correct: true },
          { label: 'Tomorrow I take the Metro to go home.', sub: '聽日我搭地鐵返屋企。', value: 'metro_home', correct: false },
          { label: 'I don’t know what you are doing today.', sub: '我唔識你今日做乜嘢。', value: 'dont_know', correct: false },
        ],
        explanation: '好靚 (so beautiful) + 好開心 (so happy) — you’ve truly bridged the 626 and Guangzhou!',
      },
      {
        id: 'l6_c3',
        type: 'choice',
        prompt: 'How do you proudly tell Po-Po and Grandmaster Wong "I really like learning Cantonese!"?',
        targetWordId: 'gwong_dung_waa',
        options: [
          { label: '我好鍾意學廣東話！', sub: 'ngo5 hou2 zung1 ji3 hok6 gwong2 dung1 waa2!', value: 'love_canto', correct: true },
          { label: '我唔識聽日去邊度！', sub: 'ngo5 m4 sik1 ting1 jat6 heoi3 bin1 dou6!', value: 'wrong_where', correct: false },
          { label: '今日幾多錢呀？', sub: 'gam1 jat6 gei2 do1 cin2 aa3?', value: 'wrong_price', correct: false },
        ],
        explanation: '我 (I) + 好鍾意 (really like) + 學 (learning) + 廣東話 (Cantonese)! Grandmaster Wong bows in respect — 飲水思源!',
      },
      {
        id: 'l6_c4',
        type: 'choice',
        grammarId: 'gr_time_first',
        prompt: 'Grammar check: Which sentence places the time word 聽日 ("tomorrow") in natural Cantonese word order?',
        targetWordId: 'ting_jat',
        options: [
          { label: '我聽日去飲茶', sub: 'Subject + Time + Verb + Object', value: 'time_before', correct: true },
          { label: '我去飲茶聽日', sub: 'time placed at the end (English order)', value: 'time_end', correct: false },
          { label: '去飲茶我聽日', sub: 'verb placed before subject and time', value: 'verb_first', correct: false },
        ],
        explanation: 'Time words (今日/聽日) ALWAYS come BEFORE the verb in Cantonese: 我聽日去飲茶 or 聽日我去飲茶!',
      },
    ],
    completionMessage: '飲水思源! You flew from the 626 with kitchen Cantonese and now every street in Guangzhou speaks to you fluently. Bring your 6 Roots Chop Stamps home to Po-Po!',
  },
];

export const LESSONS_BY_ID = Object.fromEntries(LESSONS.map((lesson) => [lesson.id, lesson]));

export function getLessonByChapter(chapter) {
  const num = Number(chapter);
  return LESSONS.find((lesson) => lesson.chapter === num) || null;
}
