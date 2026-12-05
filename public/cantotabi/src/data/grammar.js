// CantoTabi (粵旅) — Wagotabi-style Guangzhou Cantonese Grammar Curriculum
// 24 core spoken Guangzhou Cantonese grammar patterns across Chapters 1–12 (2 per chapter).
// Strict 1-to-1 CJK/Jyutping syllable parity and literal English translations.

import { GRAMMAR_POINTS_EXP } from './grammar_exp.js';

export const GRAMMAR_POINTS = [
  // =========================================================================
  // CHAPTER 1 — Shamian Pier (沙面碼頭)
  // =========================================================================
  {
    id: 'gr_hai_neg',
    chapter: 1,
    lessonId: 'lesson_1b',
    title: 'Identity (係) & Negation (唔)',
    cantoTitle: '身份「係」與否定「唔」',
    jyutpingTitle: 'san1 fan2 hai6 jyu5 fau2 ding6 m4',
    formula: 'Subject + 係 / 唔係 + Noun',
    formulaBlocks: [
      { text: 'Subject', role: 'subject' },
      { text: '係 / 唔係', role: 'grammar', jyutping: 'hai6 / m4 hai6' },
      { text: 'Noun', role: 'object' },
    ],
    summary: 'Use 係 (hai6, "to be") to link a subject to a noun, name, or identity. To negate almost any Cantonese verb, put 唔 (m4) right in front of it: 係 → 唔係 ("is not").',
    heritageTip: 'In Po-Po’s kitchen Cantonese you hear "係呀!" ("Yes!") and "唔係呀!" ("No!") nonstop — it is the exact same 係 verb at work!',
    watchOut: 'Only use 係 before NOUNS (like 朋友 or 廣州). Never put 係 directly before adjectives like 好靚 or 好平 — you’ll learn that rule in Chapter 3!',
    examples: [
      {
        canto: '我係你嘅朋友。',
        jyutping: 'ngo5 hai6 nei5 ge3 pang4 jau5.',
        english: 'I am your friend.',
        literal: 'I + am + you + ’s + friend.',
      },
      {
        canto: '呢度唔係洛杉磯，呢度係廣州。',
        jyutping: 'ni1 dou6 m4 hai6 lok6 caam3 gei1, ni1 dou6 hai6 gwong2 zau1.',
        english: 'Here is not Los Angeles, here is Guangzhou.',
        literal: 'this-place + not + be + Los Angeles, this-place + be + Guangzhou.',
      },
    ],
    checks: [
      {
        id: 'gr_hai_neg_c1',
        prompt: 'Complete the sentence to say "I am your friend."',
        sentenceCanto: '我___你嘅朋友。',
        fullCanto: '我係你嘅朋友。',
        sentenceJyutping: 'ngo5 ___ nei5 ge3 pang4 jau5.',
        fullJyutping: 'ngo5 hai6 nei5 ge3 pang4 jau5.',
        english: 'I am your friend.',
        options: [
          { label: '係', canto: '係', jyutping: 'hai6' },
          { label: '唔', canto: '唔', jyutping: 'm4' },
          { label: '嘅', canto: '嘅', jyutping: 'ge3' },
          { label: '嗎', canto: '嗎', jyutping: 'maa3' },
        ],
        correctIndex: 0,
        explanation: '係 (hai6) links the subject 我 (I) to the noun phrase 你嘅朋友 (your friend).',
      },
      {
        id: 'gr_hai_neg_c2',
        prompt: 'How do you negate 係 to say "I am not a tourist"?',
        sentenceCanto: '我___遊客。',
        fullCanto: '我唔係遊客。',
        sentenceJyutping: 'ngo5 ___ jau4 haak3.',
        fullJyutping: 'ngo5 m4 hai6 jau4 haak3.',
        english: 'I am not a tourist.',
        options: [
          { label: '唔係', canto: '唔係', jyutping: 'm4 hai6' },
          { label: '係唔', canto: '係唔', jyutping: 'hai6 m4' },
          { label: '唔好', canto: '唔好', jyutping: 'm4 hou2' },
          { label: '多謝', canto: '多謝', jyutping: 'do1 ze6' },
        ],
        correctIndex: 0,
        explanation: 'Negation always goes BEFORE the verb in Cantonese: 唔 (m4) + 係 (hai6) = 唔係 ("am not").',
      },
    ],
  },

  {
    id: 'gr_ge_poss',
    chapter: 1,
    lessonId: 'lesson_1d',
    title: 'Possession (嘅 ge3)',
    cantoTitle: '領屬助詞「嘅」',
    jyutpingTitle: 'ling5 suk6 zo6 ci4 ge3',
    formula: 'Owner + 嘅 + Noun',
    formulaBlocks: [
      { text: 'Owner', role: 'subject' },
      { text: '嘅', role: 'grammar', jyutping: 'ge3' },
      { text: 'Noun', role: 'object' },
    ],
    summary: 'Place 嘅 (ge3) between the owner and the noun to mean "’s" or "my / your": 我嘅朋友 (my friend), 婆婆嘅故鄉 (Po-Po’s hometown).',
    heritageTip: 'Unlike written/Mandarin 的, spoken Guangzhou Cantonese ALWAYS uses 嘅 (ge3)! With close family or friends, locals sometimes drop 嘅 ("我朋友"), but including 嘅 is always crystal clear.',
    watchOut: 'Never pronounce or write Mandarin 的 in casual spoken Cantonese — 嘅 (ge3) immediately marks your speech as authentic Canton Cantonese!',
    examples: [
      {
        canto: '廣州係婆婆嘅故鄉。',
        jyutping: 'gwong2 zau1 hai6 po4 po2 ge3 gu3 hoeng1.',
        english: 'Guangzhou is Po-Po’s hometown.',
        literal: 'Guangzhou + is + Po-Po + ’s + hometown.',
      },
      {
        canto: '呢個係我嘅朋友。',
        jyutping: 'ni1 go3 hai6 ngo5 ge3 pang4 jau5.',
        english: 'This one is my friend.',
        literal: 'this-one + is + I + ’s + friend.',
      },
    ],
    checks: [
      {
        id: 'gr_ge_poss_c1',
        prompt: 'Choose the authentic Cantonese possessive particle for "Po-Po’s hometown."',
        sentenceCanto: '廣州係婆婆___故鄉。',
        fullCanto: '廣州係婆婆嘅故鄉。',
        sentenceJyutping: 'gwong2 zau1 hai6 po4 po2 ___ gu3 hoeng1.',
        fullJyutping: 'gwong2 zau1 hai6 po4 po2 ge3 gu3 hoeng1.',
        english: 'Guangzhou is Po-Po’s hometown.',
        options: [
          { label: '嘅', canto: '嘅', jyutping: 'ge3' },
          { label: '係', canto: '係', jyutping: 'hai6' },
          { label: '去', canto: '去', jyutping: 'heoi3' },
          { label: '呀', canto: '呀', jyutping: 'aa3' },
        ],
        correctIndex: 0,
        explanation: 'Owner + 嘅 (ge3) + Noun! 婆婆嘅故鄉 = "Po-Po’s hometown."',
      },
      {
        id: 'gr_ge_poss_c2',
        prompt: 'Fill in the blank to say "Thank you for your gift!"',
        sentenceCanto: '多謝你___禮物！',
        fullCanto: '多謝你嘅禮物！',
        sentenceJyutping: 'do1 ze6 nei5 ___ lai5 mat6!',
        fullJyutping: 'do1 ze6 nei5 ge3 lai5 mat6!',
        english: 'Thank you for your gift!',
        options: [
          { label: '嘅', canto: '嘅', jyutping: 'ge3' },
          { label: '唔', canto: '唔', jyutping: 'm4' },
          { label: '咗', canto: '咗', jyutping: 'zo2' },
          { label: '喺', canto: '喺', jyutping: 'hai2' },
        ],
        correctIndex: 0,
        explanation: '你嘅禮物 literally means "your gift" (you + 嘅 + gift).',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 2 — Sai Kwan Bistro (西關食肆)
  // =========================================================================
  {
    id: 'gr_classifiers',
    chapter: 2,
    lessonId: 'lesson_2b',
    title: 'Measure Words / Classifiers (量詞)',
    cantoTitle: '數量結構與量詞',
    jyutpingTitle: 'sou3 loeng6 git3 gau3 jyu5 loeng6 ci4',
    formula: 'Number + Classifier + Noun',
    formulaBlocks: [
      { text: 'Number', role: 'modifier', jyutping: '一 / 三' },
      { text: 'Classifier', role: 'grammar', jyutping: '杯 / 個 / 碟' },
      { text: 'Noun', role: 'object' },
    ],
    summary: 'In Cantonese, you NEVER put a number directly before a noun — a classifier (measure word) must sit between them: 一杯奶茶 (one cup of milk tea), 一個叉燒包 (one char siu bao), 一碟腸粉 (one plate of cheung fun).',
    heritageTip: 'In Cantonese, classifiers are so powerful they can even replace 嘅! Locals say "一杯水" for drinks and "一個…" as the go-to general counter when ordering.',
    watchOut: 'Saying "一奶茶" (skipping 杯) sounds unfinished! Always match drinks with 杯 (bui1) and general items with 個 (go3).',
    examples: [
      {
        canto: '唔該，我要一杯奶茶。',
        jyutping: 'm4 goi1, ngo5 jiu3 jat1 bui1 naai5 caa4.',
        english: 'Excuse me, I want one cup of milk tea.',
        literal: 'excuse-me, I + want + one + cup + milk-tea.',
      },
      {
        canto: '我要一個叉燒包同一杯水。',
        jyutping: 'ngo5 jiu3 jat1 go3 caa1 siu1 baau1 tung4 jat1 bui1 seoi2.',
        english: 'I want one char siu bao and one cup of water.',
        literal: 'I + want + one + [piece] + char-siu-bao + and + one + cup + water.',
      },
    ],
    checks: [
      {
        id: 'gr_classifiers_c1',
        prompt: 'Pick the right classifier for ordering one cup of water.',
        sentenceCanto: '唔該，我要一___水。',
        fullCanto: '唔該，我要一杯水。',
        sentenceJyutping: 'm4 goi1, ngo5 jiu3 jat1 ___ seoi2.',
        fullJyutping: 'm4 goi1, ngo5 jiu3 jat1 bui1 seoi2.',
        english: 'Excuse me, I want one cup of water.',
        options: [
          { label: '杯', canto: '杯', jyutping: 'bui1' },
          { label: '個', canto: '個', jyutping: 'go3' },
          { label: '蚊', canto: '蚊', jyutping: 'man1' },
          { label: '站', canto: '站', jyutping: 'zaam6' },
        ],
        correctIndex: 0,
        explanation: '杯 (bui1, "cup/glass") is the classifier for drinks: 一杯水, 一杯奶茶.',
      },
      {
        id: 'gr_classifiers_c2',
        prompt: 'Choose the right general classifier to order three char siu bao.',
        sentenceCanto: '唔該，我要三___叉燒包。',
        fullCanto: '唔該，我要三個叉燒包。',
        sentenceJyutping: 'm4 goi1, ngo5 jiu3 saam1 ___ caa1 siu1 baau1.',
        fullJyutping: 'm4 goi1, ngo5 jiu3 saam1 go3 caa1 siu1 baau1.',
        english: 'Excuse me, I want three char siu bao.',
        options: [
          { label: '個', canto: '個', jyutping: 'go3' },
          { label: '杯', canto: '杯', jyutping: 'bui1' },
          { label: '蚊', canto: '蚊', jyutping: 'man1' },
          { label: '嘅', canto: '嘅', jyutping: 'ge3' },
        ],
        correctIndex: 0,
        explanation: 'Number + Classifier + Noun: 三個叉燒包 uses the general classifier 個 (go3)!',
      },
    ],
  },

  {
    id: 'gr_adj_noun_want',
    chapter: 2,
    lessonId: 'lesson_2d',
    title: 'Ordering (要 / 唔要) & Modifiers First',
    cantoTitle: '點餐「要／唔要」與形容詞前置',
    jyutpingTitle: 'dim2 caan1 jiu3 m4 jiu3 jyu5 jing4 jung4 ci4 cin4 zi3',
    formula: 'Subject + 要 / 唔要 + Classifier + Adj + Noun',
    formulaBlocks: [
      { text: '我', role: 'subject', jyutping: 'ngo5' },
      { text: '要 / 唔要', role: 'grammar', jyutping: 'jiu3 / m4 jiu3' },
      { text: '一杯', role: 'modifier', jyutping: 'jat1 bui1' },
      { text: '凍 / 熱', role: 'grammar', jyutping: 'dung3 / jit6' },
      { text: '奶茶', role: 'object', jyutping: 'naai5 caa4' },
    ],
    summary: 'Use 要 (jiu3) to order and 唔要 (m4 jiu3) to decline. Descriptive adjectives like 凍 (iced) and 熱 (hot) always go directly BEFORE the noun they describe: 一杯凍奶茶 (one cup of iced milk tea).',
    heritageTip: 'No more pointing at menus on Valley Blvd or in Sai Kwan! Just follow: 唔該 + 我要 + quantity + 凍/熱 + drink!',
    watchOut: 'Do NOT put 凍/熱 after the drink ("奶茶凍" means "the milk tea got cold", NOT "iced milk tea"!). Keep 凍/熱 right before the noun.',
    examples: [
      {
        canto: '唔該，我要一杯凍奶茶。',
        jyutping: 'm4 goi1, ngo5 jiu3 jat1 bui1 dung3 naai5 caa4.',
        english: 'Excuse me, I want one cup of iced milk tea.',
        literal: 'excuse-me, I + want + one + cup + iced + milk-tea.',
      },
      {
        canto: '我唔要凍水，我要熱水。',
        jyutping: 'ngo5 m4 jiu3 dung3 seoi2, ngo5 jiu3 jit6 seoi2.',
        english: 'I don’t want cold water, I want hot water.',
        literal: 'I + not-want + cold + water, I + want + hot + water.',
      },
    ],
    checks: [
      {
        id: 'gr_adj_noun_want_c1',
        prompt: 'Which word order correctly means "one cup of hot milk tea"?',
        sentenceCanto: '唔該，我要___。',
        fullCanto: '唔該，我要一杯熱奶茶。',
        sentenceJyutping: 'm4 goi1, ngo5 jiu3 ___.',
        fullJyutping: 'm4 goi1, ngo5 jiu3 jat1 bui1 jit6 naai5 caa4.',
        english: 'Excuse me, I want one cup of hot milk tea.',
        options: [
          { label: '一杯熱奶茶', canto: '一杯熱奶茶', jyutping: 'jat1 bui1 jit6 naai5 caa4' },
          { label: '一杯奶茶熱', canto: '一杯奶茶熱', jyutping: 'jat1 bui1 naai5 caa4 jit6' },
          { label: '熱一杯奶茶', canto: '熱一杯奶茶', jyutping: 'jit6 jat1 bui1 naai5 caa4' },
          { label: '奶茶熱一杯', canto: '奶茶熱一杯', jyutping: 'naai5 caa4 jit6 jat1 bui1' },
        ],
        correctIndex: 0,
        explanation: 'Number + Classifier + Adjective + Noun: 一杯 (one cup) + 熱 (hot) + 奶茶 (milk tea)!',
      },
      {
        id: 'gr_adj_noun_want_c2',
        prompt: 'Fill in the blank to decline cold water politely.',
        sentenceCanto: '我___凍水，我要熱水。',
        fullCanto: '我唔要凍水，我要熱水。',
        sentenceJyutping: 'ngo5 ___ dung3 seoi2, ngo5 jiu3 jit6 seoi2.',
        fullJyutping: 'ngo5 m4 jiu3 dung3 seoi2, ngo5 jiu3 jit6 seoi2.',
        english: 'I don’t want cold water, I want hot water.',
        options: [
          { label: '唔要', canto: '唔要', jyutping: 'm4 jiu3' },
          { label: '要唔', canto: '要唔', jyutping: 'jiu3 m4' },
          { label: '唔係', canto: '唔係', jyutping: 'm4 hai6' },
          { label: '好味', canto: '好味', jyutping: 'hou2 mei6' },
        ],
        correctIndex: 0,
        explanation: 'Put 唔 (not) directly before 要 (want): 唔要 (m4 jiu3, "don’t want").',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 3 — Shangxiajiu Qilou Street (上下九步行街)
  // =========================================================================
  {
    id: 'gr_no_hai_adj',
    chapter: 3,
    lessonId: 'lesson_3b',
    title: 'No 係 Before Adjectives! (好 + Adj)',
    cantoTitle: '形容詞謂語：「好」代「係」',
    jyutpingTitle: 'jing4 jung4 ci4 wai6 jyu5: hou2 doi6 hai6',
    formula: 'Subject + 好 / 唔 + Adjective',
    formulaBlocks: [
      { text: 'Subject', role: 'subject', jyutping: '呢個' },
      { text: '好 / 唔', role: 'grammar', jyutping: 'hou2 / m4' },
      { text: 'Adjective', role: 'object', jyutping: '平 / 貴 / 靚' },
    ],
    summary: 'In English we say "This IS cheap," so learners often want to insert 係. Don’t! Cantonese links subjects directly to adjectives using 好 (hou2, "very/quite") — or 唔 (m4) when negative: 呢個好平 ("This one is very cheap"), 呢個唔貴 ("This one is not expensive").',
    heritageTip: 'Notice how natural "好味!" ("Delicious!"), "好平!" ("Cheap!"), and "好靚!" ("Pretty!") sound — 好 acts as a smooth bridge before almost every Cantonese adjective!',
    watchOut: 'Avoid saying "呢個係平" or "廣州係靚"! Drop 係 and say 呢個好平 and 廣州好靚.',
    examples: [
      {
        canto: '呢個好平，嗰個好貴。',
        jyutping: 'ni1 go3 hou2 peng4, go2 go3 hou2 gwai3.',
        english: 'This one is very cheap, that one is very expensive.',
        literal: 'this-one + very + cheap, that-one + very + expensive.',
      },
      {
        canto: '西關腸粉唔貴，好好味！',
        jyutping: 'sai1 gwaan1 coeng2 fan2 m4 gwai3, hou2 hou2 mei6!',
        english: 'Sai Kwan cheung fun is not expensive, very delicious!',
        literal: 'Sai Kwan + cheung fun + not + expensive, very + delicious!',
      },
    ],
    checks: [
      {
        id: 'gr_no_hai_adj_c1',
        prompt: 'Which sentence naturally says "This one is very cheap" in Cantonese?',
        sentenceCanto: '___！',
        fullCanto: '呢個好平！',
        sentenceJyutping: '___!',
        fullJyutping: 'ni1 go3 hou2 peng4!',
        english: 'This one is very cheap!',
        options: [
          { label: '呢個好平', canto: '呢個好平', jyutping: 'ni1 go3 hou2 peng4' },
          { label: '呢個係平', canto: '呢個係平', jyutping: 'ni1 go3 hai6 peng4' },
          { label: '好平呢個', canto: '好平呢個', jyutping: 'hou2 peng4 ni1 go3' },
          { label: '呢個去平', canto: '呢個去平', jyutping: 'ni1 go3 heoi3 peng4' },
        ],
        correctIndex: 0,
        explanation: 'Never put 係 before an adjective! Use Subject + 好 + Adjective: 呢個好平.',
      },
      {
        id: 'gr_no_hai_adj_c2',
        prompt: 'How do you say "That one is not expensive"?',
        sentenceCanto: '嗰個___貴。',
        fullCanto: '嗰個唔貴。',
        sentenceJyutping: 'go2 go3 ___ gwai3.',
        fullJyutping: 'go2 go3 m4 gwai3.',
        english: 'That one is not expensive.',
        options: [
          { label: '唔', canto: '唔', jyutping: 'm4' },
          { label: '係', canto: '係', jyutping: 'hai6' },
          { label: '嘅', canto: '嘅', jyutping: 'ge3' },
          { label: '要', canto: '要', jyutping: 'jiu3' },
        ],
        correctIndex: 0,
        explanation: 'Place 唔 directly before the adjective: 嗰個唔貴 ("That one is not expensive").',
      },
    ],
  },

  {
    id: 'gr_insitu_q',
    chapter: 3,
    lessonId: 'lesson_3d',
    title: 'Demonstratives (呢個/嗰個) & In-Situ Questions (幾多錢)',
    cantoTitle: '指示代詞與原位疑問「幾多錢」',
    jyutpingTitle: 'zi2 si6 doi6 ci4 jyu5 jyun4 wai6 ji4 man6 gei2 do1 cin2',
    formula: '呢個 / 嗰個 + 幾多錢？  →  呢個 + [Number] 蚊。',
    formulaBlocks: [
      { text: '呢個 / 嗰個', role: 'subject', jyutping: 'ni1 go3 / go2 go3' },
      { text: '幾多錢？', role: 'grammar', jyutping: 'gei2 do1 cin2' },
    ],
    summary: 'Cantonese question words stay IN SITU — in the exact same position as the answer! Just swap the price ("十蚊") with 幾多錢 ("how much money") without shuffling word order: 呢個幾多錢？ → 呢個十蚊。',
    heritageTip: 'In-situ questions make Cantonese SO much easier than English — no "do/does" or flipping the verb! Point at Po-Po’s pastries under the qilou arcade and ask 呢個幾多錢？',
    watchOut: 'Don’t move 幾多錢 to the front ("幾多錢呢個？" sounds unnatural). Put the item FIRST, then 幾多錢？',
    examples: [
      {
        canto: '唔該，呢個幾多錢？',
        jyutping: 'm4 goi1, ni1 go3 gei2 do1 cin2?',
        english: 'Excuse me, how much is this one?',
        literal: 'excuse-me, this-one + how-much + money?',
      },
      {
        canto: '嗰個十五蚊。',
        jyutping: 'go2 go3 sap6 ng5 man1.',
        english: 'That one is fifteen yuan.',
        literal: 'that-one + ten-five + yuan.',
      },
    ],
    checks: [
      {
        id: 'gr_insitu_q_c1',
        prompt: 'Which sentence uses natural in-situ Cantonese word order to ask "How much is that one?"',
        sentenceCanto: '唔該，___？',
        fullCanto: '唔該，嗰個幾多錢？',
        sentenceJyutping: 'm4 goi1, ___?',
        fullJyutping: 'm4 goi1, go2 go3 gei2 do1 cin2?',
        english: 'Excuse me, how much is that one?',
        options: [
          { label: '嗰個幾多錢', canto: '嗰個幾多錢', jyutping: 'go2 go3 gei2 do1 cin2' },
          { label: '幾多錢嗰個', canto: '幾多錢嗰個', jyutping: 'gei2 do1 cin2 go2 go3' },
          { label: '嗰個係幾多', canto: '嗰個係幾多', jyutping: 'go2 go3 hai6 gei2 do1' },
          { label: '幾多嗰個錢', canto: '幾多嗰個錢', jyutping: 'gei2 do1 go2 go3 cin2' },
        ],
        correctIndex: 0,
        explanation: 'Keep the question word in the answer slot: 嗰個 (that one) + 幾多錢 (how much money)?',
      },
      {
        id: 'gr_insitu_q_c2',
        prompt: 'Complete the answer matching the exact same slot as 幾多錢.',
        sentenceCanto: '呢個十___。',
        fullCanto: '呢個十蚊。',
        sentenceJyutping: 'ni1 go3 sap6 ___.',
        fullJyutping: 'ni1 go3 sap6 man1.',
        english: 'This one is ten yuan.',
        options: [
          { label: '蚊', canto: '蚊', jyutping: 'man1' },
          { label: '杯', canto: '杯', jyutping: 'bui1' },
          { label: '站', canto: '站', jyutping: 'zaam6' },
          { label: '度', canto: '度', jyutping: 'dou6' },
        ],
        correctIndex: 0,
        explanation: '十蚊 (sap6 man1, "ten yuan") drops straight into the 幾多錢 slot — no 係 needed!',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 4 — Guangzhou Metro Gongyuanqian (廣州地鐵公園前站)
  // =========================================================================
  {
    id: 'gr_heoi_place',
    chapter: 4,
    lessonId: 'lesson_4b',
    title: 'Going Places (去 + Place) & In-Situ 邊度',
    cantoTitle: '趨向「去＋地點」與「邊度」',
    jyutpingTitle: 'ceoi1 hoeng3 heoi3 dei6 dim2 jyu5 bin1 dou6',
    formula: 'Subject + 去 + Destination / 邊度？',
    formulaBlocks: [
      { text: 'Subject', role: 'subject', jyutping: '你 / 我' },
      { text: '去', role: 'grammar', jyutping: 'heoi3' },
      { text: 'Place / 邊度？', role: 'object', jyutping: '地鐵站 / bin1 dou6' },
    ],
    summary: 'Attach any destination directly after 去 (heoi3, "to go") with no extra "to" preposition! And just like 幾多錢, 邊度 (bin1 dou6, "where") stays right in the destination slot: 你去邊度？ → 我去越秀山。',
    heritageTip: 'Same rule for asking where to take the Metro or where to eat — swap the place name with 邊度 and you have an instant natural question!',
    watchOut: 'Never front 邊度 like English ("邊度你去？" is backwards!). Always say 你去邊度？',
    examples: [
      {
        canto: '你去邊度呀？',
        jyutping: 'nei5 heoi3 bin1 dou6 aa3?',
        english: 'Where are you going?',
        literal: 'you + go + where + [particle]?',
      },
      {
        canto: '我去公園前地鐵站。',
        jyutping: 'ngo5 heoi3 gung1 jyun4 cin4 dei6 tit3 zaam6.',
        english: 'I am going to Gongyuanqian Metro Station.',
        literal: 'I + go + Gongyuanqian + Metro + station.',
      },
    ],
    checks: [
      {
        id: 'gr_heoi_place_c1',
        prompt: 'Which question naturally asks "Where are you going?"',
        sentenceCanto: '___？',
        fullCanto: '你去邊度？',
        sentenceJyutping: '___?',
        fullJyutping: 'nei5 heoi3 bin1 dou6?',
        english: 'Where are you going?',
        options: [
          { label: '你去邊度', canto: '你去邊度', jyutping: 'nei5 heoi3 bin1 dou6' },
          { label: '邊度你去', canto: '邊度你去', jyutping: 'bin1 dou6 nei5 heoi3' },
          { label: '你邊度去', canto: '你邊度去', jyutping: 'nei5 bin1 dou6 heoi3' },
          { label: '去你邊度', canto: '去你邊度', jyutping: 'heoi3 nei5 bin1 dou6' },
        ],
        correctIndex: 0,
        explanation: 'Subject + 去 + 邊度! Keep 邊度 in the exact destination slot.',
      },
      {
        id: 'gr_heoi_place_c2',
        prompt: 'Complete the sentence: "I am going to Liwan Tea House."',
        sentenceCanto: '我___荔灣茶樓。',
        fullCanto: '我去荔灣茶樓。',
        sentenceJyutping: 'ngo5 ___ lai6 waan1 caa4 lau4.',
        fullJyutping: 'ngo5 heoi3 lai6 waan1 caa4 lau4.',
        english: 'I am going to Liwan Tea House.',
        options: [
          { label: '去', canto: '去', jyutping: 'heoi3' },
          { label: '係', canto: '係', jyutping: 'hai6' },
          { label: '買', canto: '買', jyutping: 'maai5' },
          { label: '飲', canto: '飲', jyutping: 'jam2' },
        ],
        correctIndex: 0,
        explanation: '去 (heoi3) connects directly to any destination: 我去荔灣茶樓.',
      },
    ],
  },

  {
    id: 'gr_hai2_loc',
    chapter: 4,
    lessonId: 'lesson_4d',
    title: 'Location with 喺 (hai2) & Directions',
    cantoTitle: '方位「喺」與指路',
    jyutpingTitle: 'fong1 wai2 hai2 jyu5 zi2 lou6',
    formula: 'Subject + 喺 + Place / Direction',
    formulaBlocks: [
      { text: 'Place / Subject', role: 'subject', jyutping: '地鐵站' },
      { text: '喺', role: 'grammar', jyutping: 'hai2' },
      { text: 'Location / 邊度？', role: 'object', jyutping: '左邊 / bin1 dou6' },
    ],
    summary: 'To say where something IS located, Cantonese uses 喺 (hai2, Tone 2 — "is at / in"), NEVER 係 (hai6, Tone 6)! Ask: 地鐵站喺邊度？ ("Where is the Metro station?") → 地鐵站喺左邊 ("The Metro station is on the left").',
    heritageTip: 'Here is a tone superpower: 喺 (hai2, Tone 2 rising) = "at / located in", while 係 (hai6, Tone 6 low) = "is / to be". One tone shift changes the whole verb!',
    watchOut: 'Don’t confuse 係 (hai6, identity) with 喺 (hai2, location)! "地鐵站喺左邊" (located on the left) is right; "地鐵站係左邊" is wrong.',
    examples: [
      {
        canto: '唔該，地鐵站喺邊度？',
        jyutping: 'm4 goi1, dei6 tit3 zaam6 hai2 bin1 dou6?',
        english: 'Excuse me, where is the Metro station?',
        literal: 'excuse-me, Metro-station + at + where?',
      },
      {
        canto: '地鐵站喺左邊，好近呀！',
        jyutping: 'dei6 tit3 zaam6 hai2 zo2 bin1, hou2 kan5 aa3!',
        english: 'The Metro station is on the left, very close!',
        literal: 'Metro-station + at + left-side, very + close + [particle]!',
      },
    ],
    checks: [
      {
        id: 'gr_hai2_loc_c1',
        prompt: 'Choose the right location verb to ask "Where is the Metro station?"',
        sentenceCanto: '唔該，地鐵站___邊度？',
        fullCanto: '唔該，地鐵站喺邊度？',
        sentenceJyutping: 'm4 goi1, dei6 tit3 zaam6 ___ bin1 dou6?',
        fullJyutping: 'm4 goi1, dei6 tit3 zaam6 hai2 bin1 dou6?',
        english: 'Excuse me, where is the Metro station?',
        options: [
          { label: '喺', canto: '喺', jyutping: 'hai2' },
          { label: '係', canto: '係', jyutping: 'hai6' },
          { label: '嘅', canto: '嘅', jyutping: 'ge3' },
          { label: '要', canto: '要', jyutping: 'jiu3' },
        ],
        correctIndex: 0,
        explanation: '喺 (hai2, Tone 2) marks location ("is at"). 地鐵站喺邊度？ = "Where is the Metro station?"',
      },
      {
        id: 'gr_hai2_loc_c2',
        prompt: 'Complete the direction: "Liwan Tea House is on the right."',
        sentenceCanto: '荔灣茶樓___右邊。',
        fullCanto: '荔灣茶樓喺右邊。',
        sentenceJyutping: 'lai6 waan1 caa4 lau4 ___ jau6 bin1.',
        fullJyutping: 'lai6 waan1 caa4 lau4 hai2 jau6 bin1.',
        english: 'Liwan Tea House is on the right.',
        options: [
          { label: '喺', canto: '喺', jyutping: 'hai2' },
          { label: '係', canto: '係', jyutping: 'hai6' },
          { label: '食', canto: '食', jyutping: 'sik6' },
          { label: '買', canto: '買', jyutping: 'maai5' },
        ],
        correctIndex: 0,
        explanation: 'Subject + 喺 (hai2) + Direction: 荔灣茶樓喺右邊!',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 5 — Liwan Grand Tea House (荔灣大茶樓)
  // =========================================================================
  {
    id: 'gr_anota',
    chapter: 5,
    lessonId: 'lesson_5b',
    title: 'A-not-A Yes/No Questions (V 唔 V)',
    cantoTitle: '正反問句「A 唔 A」',
    jyutpingTitle: 'zing3 faan2 man6 geoi3 A m4 A',
    formula: 'Subject + Verb/Adj + 唔 + Verb/Adj + Object?',
    formulaBlocks: [
      { text: '你', role: 'subject', jyutping: 'nei5' },
      { text: '食 唔 食', role: 'grammar', jyutping: 'sik6 m4 sik6' },
      { text: '蝦餃？', role: 'object', jyutping: 'haa1 gaau2' },
    ],
    summary: 'The most authentic spoken Cantonese way to ask a yes/no question is the A-not-A pattern: repeat the verb or adjective with 唔 in the middle! For two-syllable words like 鍾意 or 好味, repeat just the FIRST syllable: 鍾唔鍾意？ ("Do you like it?"), 好唔好味？ ("Is it delicious?").',
    heritageTip: 'This is how Cantonese families REALLY talk at Sunday dim sum! You hear "飲唔飲茶？" and "好唔好味？" ten times more often than formal 嗎 questions.',
    watchOut: 'Never use BOTH A-not-A AND 嗎 in the same sentence ("你食唔食蝦餃嗎？" is redundant!). Pick either 食唔食…？ or 食…嗎？',
    examples: [
      {
        canto: '你鍾唔鍾意飲茶呀？',
        jyutping: 'nei5 zung1 m4 zung1 ji3 jam2 caa4 aa3?',
        english: 'Do you like going for yum cha?',
        literal: 'you + like-not-like + yum-cha + [particle]?',
      },
      {
        canto: '呢籠蝦餃好唔好味？',
        jyutping: 'ni1 lung4 haa1 gaau2 hou2 m4 hou2 mei6?',
        english: 'Is this steamer basket of har gow delicious?',
        literal: 'this + steamer + har-gow + good-not-good + taste?',
      },
    ],
    checks: [
      {
        id: 'gr_anota_c1',
        prompt: 'Turn 鍾意 ("to like") into a natural spoken A-not-A question!',
        sentenceCanto: '你___食蝦餃呀？',
        fullCanto: '你鍾唔鍾意食蝦餃呀？',
        sentenceJyutping: 'nei5 ___ sik6 haa1 gaau2 aa3?',
        fullJyutping: 'nei5 zung1 m4 zung1 ji3 sik6 haa1 gaau2 aa3?',
        english: 'Do you like eating har gow?',
        options: [
          { label: '鍾唔鍾意', canto: '鍾唔鍾意', jyutping: 'zung1 m4 zung1 ji3' },
          { label: '鍾意唔', canto: '鍾意唔', jyutping: 'zung1 ji3 m4' },
          { label: '唔鍾意嗎', canto: '唔鍾意嗎', jyutping: 'm4 zung1 ji3 maa3' },
          { label: '鍾意係唔係', canto: '鍾意係唔係', jyutping: 'zung1 ji3 hai6 m4 hai6' },
        ],
        correctIndex: 0,
        explanation: 'For two-syllable verbs like 鍾意, repeat the first syllable around 唔: 鍾唔鍾意 (zung1 m4 zung1 ji3)!',
      },
      {
        id: 'gr_anota_c2',
        prompt: 'Ask your friend naturally: "Is this char siu bao delicious?"',
        sentenceCanto: '呢個叉燒包___？',
        fullCanto: '呢個叉燒包好唔好味？',
        sentenceJyutping: 'ni1 go3 caa1 siu1 baau1 ___?',
        fullJyutping: 'ni1 go3 caa1 siu1 baau1 hou2 m4 hou2 mei6?',
        english: 'Is this char siu bao delicious?',
        options: [
          { label: '好唔好味', canto: '好唔好味', jyutping: 'hou2 m4 hou2 mei6' },
          { label: '好味唔', canto: '好味唔', jyutping: 'hou2 mei6 m4' },
          { label: '唔好味嗎', canto: '唔好味嗎', jyutping: 'm4 hou2 mei6 maa3' },
          { label: '係好味', canto: '係好味', jyutping: 'hai6 hou2 mei6' },
        ],
        correctIndex: 0,
        explanation: '好唔好味 (hou2 m4 hou2 mei6) repeats 好 around 唔 — pure Guangzhou yum cha Cantonese!',
      },
    ],
  },

  {
    id: 'gr_sfp_zo',
    chapter: 5,
    lessonId: 'lesson_5d',
    title: 'Completed Action (咗 zo2) & Particles (呀/啦/嗎)',
    cantoTitle: '完成體「咗」與句末語氣詞',
    jyutpingTitle: 'jyun4 sing4 tai2 zo2 jyu5 geoi3 mut6 jyu5 hei3 ci4',
    formula: 'Verb + 咗 (completed)  …  + 呀 / 啦 / 嗎 (mood)',
    formulaBlocks: [
      { text: 'Verb + 咗', role: 'grammar', jyutping: '食咗 (sik6 zo2)' },
      { text: 'Object', role: 'object', jyutping: '蝦餃' },
      { text: '呀 / 啦 / 嗎', role: 'grammar', jyutping: 'aa3 / laa1 / maa3' },
    ],
    summary: 'Cantonese verbs don’t conjugate for past tense — attach 咗 (zo2) right after a verb to show the action is completed: 食咗 (ate / have eaten), 學咗 (learned). Then add a sentence-final particle for tone: 呀 (aa3, warm softener), 啦 (laa1, friendly "let’s!"), or 嗎 (maa3, polite yes/no question).',
    heritageTip: 'Adding 呀 and 啦 is the instant secret to sounding warm like Po-Po and Chef Keung instead of stiff like a textbook!',
    watchOut: 'Put 咗 RIGHT AFTER the verb (not at the end of the sentence): 我食咗蝦餃 (correct), NOT 我食蝦餃咗!',
    examples: [
      {
        canto: '我食咗蝦餃同燒賣呀！',
        jyutping: 'ngo5 sik6 zo2 haa1 gaau2 tung4 siu1 maai2 aa3!',
        english: 'I ate har gow and siu mai!',
        literal: 'I + eat-[done] + har-gow + and + siu-mai + [warm]!',
      },
      {
        canto: '一齊去飲茶啦！',
        jyutping: 'jat1 cai4 heoi3 jam2 caa4 laa1!',
        english: 'Let’s go for yum cha together!',
        literal: 'together + go + yum-cha + [let’s]!',
      },
    ],
    checks: [
      {
        id: 'gr_sfp_zo_c1',
        prompt: 'Mark the verb 學 ("learn") as completed: "Today I learned a lot of Cantonese!"',
        sentenceCanto: '我今日學___好多廣東話！',
        fullCanto: '我今日學咗好多廣東話！',
        sentenceJyutping: 'ngo5 gam1 jat6 hok6 ___ hou2 do1 gwong2 dung1 waa2!',
        fullJyutping: 'ngo5 gam1 jat6 hok6 zo2 hou2 do1 gwong2 dung1 waa2!',
        english: 'Today I learned a lot of Cantonese!',
        options: [
          { label: '咗', canto: '咗', jyutping: 'zo2' },
          { label: '嘅', canto: '嘅', jyutping: 'ge3' },
          { label: '嗎', canto: '嗎', jyutping: 'maa3' },
          { label: '喺', canto: '喺', jyutping: 'hai2' },
        ],
        correctIndex: 0,
        explanation: 'Verb + 咗 (zo2) marks a completed action: 學咗 ("learned / have learned").',
      },
      {
        id: 'gr_sfp_zo_c2',
        prompt: 'Which sentence-final particle turns "Eat char siu bao" into a cheerful "Let’s eat char siu bao!"?',
        sentenceCanto: '一齊食叉燒包___！',
        fullCanto: '一齊食叉燒包啦！',
        sentenceJyutping: 'jat1 cai4 sik6 caa1 siu1 baau1 ___!',
        fullJyutping: 'jat1 cai4 sik6 caa1 siu1 baau1 laa1!',
        english: 'Let’s eat char siu bao together!',
        options: [
          { label: '啦', canto: '啦', jyutping: 'laa1' },
          { label: '嗎', canto: '嗎', jyutping: 'maa3' },
          { label: '咗', canto: '咗', jyutping: 'zo2' },
          { label: '唔', canto: '唔', jyutping: 'm4' },
        ],
        correctIndex: 0,
        explanation: '啦 (laa1) at the end of a suggestion adds a warm, cheerful "let’s!"',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 6 — Yuexiu Hill & Five Rams Pavilion (越秀山鎮海樓)
  // =========================================================================
  {
    id: 'gr_time_first',
    chapter: 6,
    lessonId: 'lesson_6b',
    title: 'Time-First Word Order (Time + Subject + Verb)',
    cantoTitle: '時間詞前置語序',
    jyutpingTitle: 'si4 gaan3 ci4 cin4 zi3 jyu5 zeoi6',
    formula: 'Time + Subject + Verb   OR   Subject + Time + Verb',
    formulaBlocks: [
      { text: '今日 / 聽日', role: 'grammar', jyutping: 'gam1 jat6 / ting1 jat6' },
      { text: 'Subject', role: 'subject', jyutping: '我 / 你' },
      { text: 'Verb + Object', role: 'object', jyutping: '去越秀山' },
    ],
    summary: 'In English we often drop "today" or "tomorrow" at the end ("I’m going to Yuexiu Hill today"). In Cantonese, time words ALWAYS go BEFORE the verb — either at the very start or right after the subject: 今日我去越秀山 or 我今日去越秀山.',
    heritageTip: 'Remember this one rule and your long Cantonese sentences with Po-Po will suddenly click into place effortlessly: TIME always comes before ACTION!',
    watchOut: 'Never put 今日 or 聽日 at the very end ("我去越秀山今日" is English word order, not Cantonese!).',
    examples: [
      {
        canto: '我今日去越秀山。',
        jyutping: 'ngo5 gam1 jat6 heoi3 jyut6 sau3 saan1.',
        english: 'Today I am going to Yuexiu Hill.',
        literal: 'I + today + go + Yuexiu-Hill.',
      },
      {
        canto: '聽日我哋去飲茶啦！',
        jyutping: 'ting1 jat6 ngo5 dei6 heoi3 jam2 caa4 laa1!',
        english: 'Tomorrow let’s go for yum cha!',
        literal: 'tomorrow + we + go + yum-cha + [let’s]!',
      },
    ],
    checks: [
      {
        id: 'gr_time_first_c1',
        prompt: 'Which sentence uses authentic Cantonese time-word placement for "Tomorrow I am going home"?',
        sentenceCanto: '___。',
        fullCanto: '我聽日返屋企。',
        sentenceJyutping: '___.',
        fullJyutping: 'ngo5 ting1 jat6 faan1 uk1 kei2.',
        english: 'Tomorrow I am going home.',
        options: [
          { label: '我聽日返屋企', canto: '我聽日返屋企', jyutping: 'ngo5 ting1 jat6 faan1 uk1 kei2' },
          { label: '我返屋企聽日', canto: '我返屋企聽日', jyutping: 'ngo5 faan1 uk1 kei2 ting1 jat6' },
          { label: '返屋企我聽日', canto: '返屋企我聽日', jyutping: 'faan1 uk1 kei2 ngo5 ting1 jat6' },
          { label: '我返聽日屋企', canto: '我返聽日屋企', jyutping: 'ngo5 faan1 ting1 jat6 uk1 kei2' },
        ],
        correctIndex: 0,
        explanation: 'Time (聽日) goes before the verb (返屋企) — either 聽日我返屋企 or 我聽日返屋企!',
      },
      {
        id: 'gr_time_first_c2',
        prompt: 'Fill in the time slot before the verb to say "Today I am very happy!"',
        sentenceCanto: '我___好開心呀！',
        fullCanto: '我今日好開心呀！',
        sentenceJyutping: 'ngo5 ___ hou2 hoi1 sam1 aa3!',
        fullJyutping: 'ngo5 gam1 jat6 hou2 hoi1 sam1 aa3!',
        english: 'Today I am very happy!',
        options: [
          { label: '今日', canto: '今日', jyutping: 'gam1 jat6' },
          { label: '邊度', canto: '邊度', jyutping: 'bin1 dou6' },
          { label: '幾多錢', canto: '幾多錢', jyutping: 'gei2 do1 cin2' },
          { label: '直行', canto: '直行', jyutping: 'zik6 haang4' },
        ],
        correctIndex: 0,
        explanation: 'Subject + Time (今日) + 好開心呀! Time always sits before the predicate.',
      },
    ],
  },

  {
    id: 'gr_sik_ability',
    chapter: 6,
    lessonId: 'lesson_6d',
    title: 'Learned Ability (識 / 唔識) & 乜嘢 Questions',
    cantoTitle: '能力「識／唔識」與「乜嘢」疑問',
    jyutpingTitle: 'nang4 lik6 sik1 m4 sik1 jyu5 mat1 je5 ji4 man6',
    formula: 'Subject + 識 / 唔識 + Skill   |   Subject + Verb + 乜嘢？',
    formulaBlocks: [
      { text: '我', role: 'subject', jyutping: 'ngo5' },
      { text: '識 / 唔識', role: 'grammar', jyutping: 'sik1 / m4 sik1' },
      { text: '廣東話', role: 'object', jyutping: 'gwong2 dung1 waa2' },
    ],
    summary: 'Use 識 (sik1, Tone 1) for any learned skill, language, or person you know — and 唔識 (m4 sik1) for "don’t know." And for "what?", spoken Cantonese uses 乜嘢 (mat1 je5) right in the object slot: 你今日做乜嘢？ ("What are you doing today?").',
    heritageTip: 'Now when relatives in San Gabriel ask "你識唔識講廣東話呀？" ("Can you speak Cantonese?"), you can smile and answer proudly: 我識廣東話呀！',
    watchOut: 'Watch that Tone 1 vs Tone 6 minimal pair: 識 (sik1, high level) = "to know", while 食 (sik6, low level) = "to eat"!',
    examples: [
      {
        canto: '我識講廣東話呀！',
        jyutping: 'ngo5 sik1 gong2 gwong2 dung1 waa2 aa3!',
        english: 'I know how to speak Cantonese!',
        literal: 'I + know + speak + Cantonese + [particle]!',
      },
      {
        canto: '你今日做乜嘢呀？',
        jyutping: 'nei5 gam1 jat6 zou6 mat1 je5 aa3?',
        english: 'What are you doing today?',
        literal: 'you + today + do + what-thing + [particle]?',
      },
    ],
    checks: [
      {
        id: 'gr_sik_ability_c1',
        prompt: 'Fill in the blank to say "I know Cantonese!"',
        sentenceCanto: '我___廣東話呀！',
        fullCanto: '我識廣東話呀！',
        sentenceJyutping: 'ngo5 ___ gwong2 dung1 waa2 aa3!',
        fullJyutping: 'ngo5 sik1 gwong2 dung1 waa2 aa3!',
        english: 'I know Cantonese!',
        options: [
          { label: '識', canto: '識', jyutping: 'sik1' },
          { label: '食', canto: '食', jyutping: 'sik6' },
          { label: '買', canto: '買', jyutping: 'maai5' },
          { label: '喺', canto: '喺', jyutping: 'hai2' },
        ],
        correctIndex: 0,
        explanation: '識 (sik1, Tone 1) means "to know (a skill/language)" — not 食 (sik6, "to eat")!',
      },
      {
        id: 'gr_sik_ability_c2',
        prompt: 'Which question naturally asks "What are you doing tomorrow?"',
        sentenceCanto: '___？',
        fullCanto: '你聽日做乜嘢呀？',
        sentenceJyutping: '___?',
        fullJyutping: 'nei5 ting1 jat6 zou6 mat1 je5 aa3?',
        english: 'What are you doing tomorrow?',
        options: [
          { label: '你聽日做乜嘢呀', canto: '你聽日做乜嘢呀', jyutping: 'nei5 ting1 jat6 zou6 mat1 je5 aa3' },
          { label: '乜嘢你做聽日呀', canto: '乜嘢你做聽日呀', jyutping: 'mat1 je5 nei5 zou6 ting1 jat6 aa3' },
          { label: '你做聽日乜嘢呀', canto: '你做聽日乜嘢呀', jyutping: 'nei5 zou6 ting1 jat6 mat1 je5 aa3' },
          { label: '你聽日去幾多錢', canto: '你聽日去幾多錢', jyutping: 'nei5 ting1 jat6 heoi3 gei2 do1 cin2' },
        ],
        correctIndex: 0,
        explanation: 'Subject (你) + Time (聽日) + Verb (做) + In-Situ Question (乜嘢) + Particle (呀)!',
      },
    ],
  },
  ...GRAMMAR_POINTS_EXP,
];

export const GRAMMAR_BY_ID = Object.fromEntries(GRAMMAR_POINTS.map((g) => [g.id, g]));

export function getGrammarByChapter(chapter) {
  const num = Number(chapter);
  return GRAMMAR_POINTS.filter((g) => g.chapter === num);
}

export function getUnlockedGrammar(completedLessons) {
  let doneSet;
  if (completedLessons instanceof Set) {
    doneSet = completedLessons;
  } else if (Array.isArray(completedLessons)) {
    doneSet = new Set(completedLessons);
  } else if (completedLessons && typeof completedLessons === 'object') {
    doneSet = new Set(Object.keys(completedLessons).filter((k) => completedLessons[k]));
  } else {
    doneSet = new Set();
  }
  return GRAMMAR_POINTS.filter(
    (g) => doneSet.has(g.lessonId) || doneSet.has(`lesson_${g.chapter}`),
  );
}
