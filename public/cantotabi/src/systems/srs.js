// CantoTabi (粵旅) — SM-2 Spaced Repetition System & 6-Mode Smart Test Generator
// Generates balanced Wagotabi-style tests: listening, tone, grammar, sentence, dialogue, and match.

import { TONE_META } from '../contracts.js';
import { VOCAB, VOCAB_BY_ID, getVocabByChapter } from '../data/vocab.js';
import { GRAMMAR_POINTS, getGrammarByChapter, getUnlockedGrammar } from '../data/grammar.js';

const DAY_MS = 24 * 60 * 60 * 1000;
const RETRY_MS = 10 * 60 * 1000;

export function createSrsEntry(wordId, now = Date.now()) {
  return {
    wordId,
    repetitions: 0,
    intervalDays: 0,
    easeFactor: 2.5,
    dueAt: now,
    lastReviewedAt: null,
    correctCount: 0,
    wrongCount: 0,
    streak: 0,
  };
}

/**
 * SM-2 spaced repetition review update.
 * `quality`: 0..5 (0-2 = incorrect/reset, 3 = hard pass, 4 = good, 5 = effortless).
 */
export function reviewSrsEntry(entry, quality, now = Date.now()) {
  const safeNow = Number.isFinite(now) ? now : Date.now();
  const base = entry && typeof entry === 'object'
    ? { ...createSrsEntry(entry.wordId || 'unknown', safeNow), ...entry }
    : createSrsEntry('unknown', safeNow);
  const q = Math.max(0, Math.min(5, Math.round(Number.isFinite(Number(quality)) ? Number(quality) : 0)));

  let repetitions = Number.isFinite(base.repetitions) && base.repetitions >= 0 ? Math.floor(base.repetitions) : 0;
  let intervalDays = Number.isFinite(base.intervalDays) && base.intervalDays >= 0 ? base.intervalDays : 0;
  let easeFactor = Number.isFinite(base.easeFactor) && base.easeFactor >= 1.3 ? base.easeFactor : 2.5;
  let correctCount = Number.isFinite(base.correctCount) && base.correctCount >= 0 ? Math.floor(base.correctCount) : 0;
  let wrongCount = Number.isFinite(base.wrongCount) && base.wrongCount >= 0 ? Math.floor(base.wrongCount) : 0;
  let streak = Number.isFinite(base.streak) && base.streak >= 0 ? Math.floor(base.streak) : 0;

  if (q < 3) {
    repetitions = 0;
    intervalDays = 0;
    streak = 0;
    wrongCount += 1;
  } else {
    repetitions += 1;
    streak += 1;
    correctCount += 1;
    if (repetitions === 1) {
      intervalDays = 1;
    } else if (repetitions === 2) {
      intervalDays = 3;
    } else {
      intervalDays = Math.max(4, Math.round(intervalDays * easeFactor));
    }
  }

  easeFactor = Math.max(
    1.3,
    Number((easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))).toFixed(2)),
  );

  const dueAt = q < 3 ? safeNow + RETRY_MS : safeNow + intervalDays * DAY_MS;

  return {
    ...base,
    repetitions,
    intervalDays,
    easeFactor,
    dueAt,
    lastReviewedAt: safeNow,
    correctCount,
    wrongCount,
    streak,
  };
}

/**
 * Returns 0..100 mastery score combining SM-2 repetitions, interval stability, and accuracy.
 */
export function getMasteryPercent(entry) {
  if (!entry || typeof entry !== 'object') return 0;
  const correct = Number.isFinite(entry.correctCount) && entry.correctCount > 0 ? entry.correctCount : 0;
  const wrong = Number.isFinite(entry.wrongCount) && entry.wrongCount > 0 ? entry.wrongCount : 0;
  const total = correct + wrong;
  if (total === 0) return 0;

  const reps = Number.isFinite(entry.repetitions) && entry.repetitions > 0 ? entry.repetitions : 0;
  const interval = Number.isFinite(entry.intervalDays) && entry.intervalDays > 0 ? entry.intervalDays : 0;
  const accuracy = correct / total;
  const repScore = Math.min(4, reps) * 18; // up to 72
  const intervalBonus = Math.min(18, Math.round(Math.log2(interval + 1) * 5));
  const accBonus = Math.round(accuracy * 10);
  return Math.max(5, Math.min(100, repScore + intervalBonus + accBonus));
}

function toIdArray(collection) {
  if (!collection) return [];
  if (collection instanceof Set) return Array.from(collection);
  if (Array.isArray(collection)) return collection.slice();
  if (typeof collection === 'object') {
    return Object.keys(collection).filter((k) => collection[k]);
  }
  return [];
}

/**
 * Returns learned word IDs that are currently due for SRS review (or never reviewed),
 * sorted most urgent first.
 */
export function getDueWordIds(srsMap = {}, learnedWordIds = [], now = Date.now()) {
  const learned = toIdArray(learnedWordIds).filter((id) => Boolean(VOCAB_BY_ID[id]));
  const due = [];

  for (const wordId of learned) {
    const entry = srsMap?.[wordId];
    if (!entry || !entry.lastReviewedAt || (entry.dueAt ?? 0) <= now) {
      due.push({
        wordId,
        priority: !entry || !entry.lastReviewedAt ? -1 : getMasteryPercent(entry),
        dueAt: entry?.dueAt ?? 0,
      });
    }
  }

  due.sort((a, b) => a.priority - b.priority || a.dueAt - b.dueAt);
  return due.map((d) => d.wordId);
}

// ---------------------------------------------------------------------------
// Curated Guangzhou Cantonese Sentence Builder & Situational Dialogue Templates
// Every wordId is guaranteed to exist in VOCAB_BY_ID.
// ---------------------------------------------------------------------------

const SENTENCE_TEMPLATES = [
  {
    id: 'sent_hello_friend',
    wordIds: ['nei_hou', 'pang_jau'],
    englishTarget: 'Hello, friend!',
    explanation: '你好 (nei5 hou2) + 朋友 (pang4 jau5) = "Hello, friend!"',
  },
  {
    id: 'sent_morning_gz',
    wordIds: ['zou_san', 'gwong_zau'],
    englishTarget: 'Good morning, Guangzhou!',
    explanation: '早晨 (zou2 san4) + 廣州 (gwong2 zau1) = "Good morning, Guangzhou!"',
  },
  {
    id: 'sent_i_am_friend',
    wordIds: ['ngo', 'hai', 'nei', 'pang_jau'],
    englishTarget: 'I am your friend.',
    explanation: '我 (I) + 係 (am) + 你 (you/your) + 朋友 (friend).',
  },
  {
    id: 'sent_thanks_friend',
    wordIds: ['do_ze', 'nei', 'pang_jau'],
    englishTarget: 'Thank you (for the gift), friend!',
    explanation: '多謝 (thank you for a gift) + 你 (you) + 朋友 (friend)!',
  },
  {
    id: 'sent_order_iced_milktea',
    wordIds: ['m_goi', 'jat_bui', 'dung', 'naai_caa'],
    englishTarget: 'Excuse me, one cup of iced milk tea.',
    explanation: '唔該 (excuse me/please) + 一杯 (one cup) + 凍 (iced) + 奶茶 (milk tea).',
  },
  {
    id: 'sent_want_cheungfun',
    wordIds: ['ngo', 'jiu', 'coeng_fan'],
    englishTarget: 'I want cheung fun.',
    explanation: '我 (I) + 要 (want) + 腸粉 (cheung fun).',
  },
  {
    id: 'sent_no_cold_water',
    wordIds: ['ngo', 'm_jiu', 'dung', 'seoi'],
    englishTarget: 'I don’t want cold water.',
    explanation: '我 (I) + 唔要 (don’t want) + 凍 (cold) + 水 (water).',
  },
  {
    id: 'sent_cheungfun_delicious',
    wordIds: ['coeng_fan', 'hou_mei'],
    englishTarget: 'Cheung fun is delicious!',
    explanation: '腸粉 (cheung fun) + 好味 (delicious)!',
  },
  {
    id: 'sent_how_much_this',
    wordIds: ['m_goi', 'ni_go', 'gei_do_cin'],
    englishTarget: 'Excuse me, how much is this one?',
    explanation: '唔該 (excuse me) + 呢個 (this one) + 幾多錢 (how much?).',
  },
  {
    id: 'sent_this_ten_yuan',
    wordIds: ['ni_go', 'sap', 'man'],
    englishTarget: 'This one is ten yuan.',
    explanation: '呢個 (this one) + 十 (ten) + 蚊 (yuan/bucks).',
  },
  {
    id: 'sent_want_buy_this',
    wordIds: ['ngo', 'jiu', 'maai', 'ni_go'],
    englishTarget: 'I want to buy this one.',
    explanation: '我 (I) + 要 (want) + 買 (buy) + 呢個 (this one).',
  },
  {
    id: 'sent_where_going',
    wordIds: ['nei', 'heoi', 'bin_dou'],
    englishTarget: 'Where are you going?',
    explanation: '你 (you) + 去 (go) + 邊度 (where)? Question words stay at the end in Cantonese!',
  },
  {
    id: 'sent_go_metro',
    wordIds: ['ngo', 'heoi', 'dei_tit', 'zaam'],
    englishTarget: 'I am going to the Metro station.',
    explanation: '我 (I) + 去 (go) + 地鐵 (Metro) + 站 (station).',
  },
  {
    id: 'sent_metro_near',
    wordIds: ['dei_tit', 'zaam', 'kan'],
    englishTarget: 'The Metro station is close.',
    explanation: '地鐵 (Metro) + 站 (station) + 近 (near/close).',
  },
  {
    id: 'sent_like_hargow',
    wordIds: ['ngo', 'zung_ji', 'sik', 'haa_gaau'],
    englishTarget: 'I like eating har gow.',
    explanation: '我 (I) + 鍾意 (like) + 食 (eat) + 蝦餃 (har gow).',
  },
  {
    id: 'sent_like_siumai_q',
    wordIds: ['nei', 'zung_ji', 'siu_maai', 'maa'],
    englishTarget: 'Do you like siu mai?',
    explanation: '你 (you) + 鍾意 (like) + 燒賣 (siu mai) + 嗎 (question particle)?',
  },
  {
    id: 'sent_eat_charsiubao',
    wordIds: ['sik', 'caa_siu_baau', 'laa'],
    englishTarget: 'Let’s eat char siu bao!',
    explanation: '食 (eat) + 叉燒包 (char siu bao) + 啦 (warm "let’s" particle)!',
  },
  {
    id: 'sent_today_happy',
    wordIds: ['gam_jat', 'ngo', 'hou', 'hoi_sam'],
    englishTarget: 'Today I am very happy!',
    explanation: '今日 (today) + 我 (I) + 好 (very) + 開心 (happy)!',
  },
  {
    id: 'sent_learn_cantonese',
    wordIds: ['ngo', 'hok', 'gwong_dung_waa'],
    englishTarget: 'I am learning Cantonese.',
    explanation: '我 (I) + 學 (learn) + 廣東話 (Cantonese).',
  },
  {
    id: 'sent_gz_beautiful',
    wordIds: ['gwong_zau', 'hou', 'leng', 'aa'],
    englishTarget: 'Guangzhou is very beautiful!',
    explanation: '廣州 (Guangzhou) + 好 (very) + 靚 (beautiful) + 呀 (warm particle)!',
  },
  {
    id: 'sent_tomorrow_yumcha',
    wordIds: ['ting_jat', 'heoi', 'jam_caa', 'laa'],
    englishTarget: 'Let’s go for yum cha tomorrow!',
    explanation: '聽日 (tomorrow) + 去 (go) + 飲茶 (yum cha) + 啦 (let’s)!',
  },
];

const DIALOGUE_TEMPLATES = [
  {
    id: 'dlg_morning_pier',
    wordId: 'zou_san',
    requires: ['zou_san'],
    speakerName: 'Uncle Wing',
    speakerStyle: 'uncle_wing',
    npcStyle: 'uncle_wing',
    situation: 'Fresh off your flight from LAX & the 626, you meet Uncle Wing on Shamian Pier at 8:00 AM.',
    prompt: 'How do you greet Uncle Wing in the morning?',
    correct: { canto: '早晨！', jyutping: 'zou2 san4!', english: 'Good morning!' },
    distractors: [
      { canto: '再見！', jyutping: 'zoi3 gin3!', english: 'Goodbye!' },
      { canto: '唔係！', jyutping: 'm4 hai6!', english: 'No / is not!' },
      { canto: '好貴！', jyutping: 'hou2 gwai3!', english: 'Very expensive!' },
    ],
    explanation: '早晨 (zou2 san4) is Guangzhou’s warm morning greeting — just like Po-Po says in Alhambra!',
  },
  {
    id: 'dlg_service_thanks',
    wordId: 'm_goi',
    requires: ['m_goi'],
    speakerName: 'Auntie Mei',
    speakerStyle: 'auntie_mei',
    npcStyle: 'auntie_mei',
    situation: 'Auntie Mei clears your Sai Kwan table and pours you a fresh cup of hot tea.',
    prompt: 'How do you thank her for her service without mixing up 唔該 and 多謝?',
    correct: { canto: '唔該！', jyutping: 'm4 goi1!', english: 'Thank you (for the service)!' },
    distractors: [
      { canto: '唔要！', jyutping: 'm4 jiu3!', english: 'Don’t want!' },
      { canto: '再見！', jyutping: 'zoi3 gin3!', english: 'Goodbye!' },
      { canto: '唔識！', jyutping: 'm4 sik1!', english: 'Don’t know!' },
    ],
    explanation: 'Always use 唔該 (m4 goi1) for service, favors, or staff helping you!',
  },
  {
    id: 'dlg_gift_thanks',
    wordId: 'do_ze',
    requires: ['do_ze'],
    speakerName: 'Student Lok',
    speakerStyle: 'student_lok',
    npcStyle: 'student_lok',
    situation: 'Student Lok gifts you a vintage Pearl River & Canton Tower postcard to bring home to Po-Po in San Gabriel!',
    prompt: 'How do you thank her for a gift?',
    correct: { canto: '多謝！', jyutping: 'do1 ze6!', english: 'Thank you (for the gift)!' },
    distractors: [
      { canto: '邊度？', jyutping: 'bin1 dou6?', english: 'Where?' },
      { canto: '唔係！', jyutping: 'm4 hai6!', english: 'No / is not!' },
      { canto: '直行！', jyutping: 'zik6 haang4!', english: 'Walk straight!' },
    ],
    explanation: 'Use 多謝 (do1 ze6) whenever someone gives you a gift, red packet, or compliment!',
  },
  {
    id: 'dlg_order_bistro',
    wordId: 'naai_caa',
    requires: ['naai_caa', 'dung'],
    speakerName: 'Barista Sisi',
    speakerStyle: 'barista_sisi',
    npcStyle: 'barista_sisi',
    situation: 'It’s a warm afternoon at the Sai Kwan tea bar — time to order without pointing!',
    npcCanto: '今日想飲乜呀？',
    npcJyutping: 'gam1 jat6 soeng2 jam2 mat1 aa3?',
    npcEnglish: 'What would you like to drink today?',
    prompt: 'You want one cup of iced milk tea. What do you reply?',
    correct: { canto: '唔該，一杯凍奶茶！', jyutping: 'm4 goi1, jat1 bui1 dung3 naai5 caa4!', english: 'Excuse me, one cup of iced milk tea!' },
    distractors: [
      { canto: '唔該，一杯熱水！', jyutping: 'm4 goi1, jat1 bui1 jit6 seoi2!', english: 'Excuse me, one cup of hot water!' },
      { canto: '我返屋企啦！', jyutping: 'ngo5 faan1 uk1 kei2 laa1!', english: 'I am going home!' },
      { canto: '嗰個幾多錢？', jyutping: 'go2 go3 gei2 do1 cin2?', english: 'How much is that one?' },
    ],
    explanation: '一杯 (one cup) + 凍 (iced) + 奶茶 (milk tea) — classic Sai Kwan Cantonese!',
  },
  {
    id: 'dlg_compliment_cheungfun',
    wordId: 'hou_mei',
    requires: ['hou_mei', 'coeng_fan'],
    speakerName: 'Auntie Mei',
    speakerStyle: 'auntie_mei',
    npcStyle: 'auntie_mei',
    situation: 'You taste stone-milled Sai Kwan cheung fun — even silkier than Valley Blvd Sunday brunch!',
    prompt: 'How do you tell Auntie Mei it’s delicious?',
    correct: { canto: '腸粉好味！', jyutping: 'coeng2 fan2 hou2 mei6!', english: 'The cheung fun is delicious!' },
    distractors: [
      { canto: '腸粉好遠！', jyutping: 'coeng2 fan2 hou2 jyun5!', english: 'The cheung fun is very far!' },
      { canto: '我唔要腸粉！', jyutping: 'ngo5 m4 jiu3 coeng2 fan2!', english: 'I don’t want the cheung fun!' },
      { canto: '地鐵站喺邊度？', jyutping: 'dei6 tit3 zaam6 hai2 bin1 dou6?', english: 'Where is the Metro station?' },
    ],
    explanation: '好味 (hou2 mei6) means delicious — Auntie Mei beams with pride!',
  },
  {
    id: 'dlg_ask_price',
    wordId: 'gei_do_cin',
    requires: ['gei_do_cin', 'ni_go'],
    speakerName: 'Hawker Fan',
    speakerStyle: 'hawker_fan',
    npcStyle: 'hawker_fan',
    situation: 'You spot a tin of Po-Po’s favorite pastries under Shangxiajiu’s qilou arcades — no 626 tourist prices today!',
    prompt: 'How do you ask Hawker Fan the price?',
    correct: { canto: '唔該，呢個幾多錢？', jyutping: 'm4 goi1, ni1 go3 gei2 do1 cin2?', english: 'Excuse me, how much is this one?' },
    distractors: [
      { canto: '唔該，你去邊度？', jyutping: 'm4 goi1, nei5 heoi3 bin1 dou6?', english: 'Excuse me, where are you going?' },
      { canto: '今日做乜嘢呀？', jyutping: 'gam1 jat6 zou6 mat1 je5 aa3?', english: 'What are you doing today?' },
      { canto: '我鍾意食蝦餃！', jyutping: 'ngo5 zung1 ji3 sik6 haa1 gaau2!', english: 'I like eating har gow!' },
    ],
    explanation: '呢個幾多錢？ (ni1 go3 gei2 do1 cin2?) is your go-to Shangxiajiu souvenir-hunting question!',
  },
  {
    id: 'dlg_cheap_bargain',
    wordId: 'peng',
    requires: ['peng', 'man'],
    speakerName: 'Hawker Fan',
    speakerStyle: 'hawker_fan',
    npcStyle: 'hawker_fan',
    situation: 'Hawker Fan gives you the local family price on snacks for Mom back in San Gabriel: only ¥10 RMB (十蚊)!',
    prompt: 'How do you react enthusiastically?',
    correct: { canto: '十蚊好平！我要買！', jyutping: 'sap6 man1 hou2 peng4! ngo5 jiu3 maai5!', english: 'Ten yuan is very cheap! I want to buy it!' },
    distractors: [
      { canto: '十蚊好貴！唔要！', jyutping: 'sap6 man1 hou2 gwai3! m4 jiu3!', english: 'Ten yuan is very expensive! I don’t want it!' },
      { canto: '我唔識十蚊！', jyutping: 'ngo5 m4 sik1 sap6 man1!', english: 'I don’t know ten yuan!' },
      { canto: '再見，地鐵站！', jyutping: 'zoi3 gin3, dei6 tit3 zaam6!', english: 'Goodbye, Metro station!' },
    ],
    explanation: '平 (peng4) means cheap/affordable, and 買 (maai5) means to buy!',
  },
  {
    id: 'dlg_metro_clerk_dest',
    wordId: 'heoi',
    requires: ['heoi', 'bin_dou'],
    speakerName: 'Metro Clerk',
    speakerStyle: 'metro_clerk',
    npcStyle: 'metro_clerk',
    situation: 'At Gongyuanqian interchange, the uniformed Metro Clerk greets you by the ticket gates.',
    npcCanto: '你好，你去邊度呀？',
    npcJyutping: 'nei5 hou2, nei5 heoi3 bin1 dou6 aa3?',
    npcEnglish: 'Hello, where are you going?',
    prompt: 'Tell the Metro Clerk you are going to the Metro station!',
    correct: { canto: '我去地鐵站！', jyutping: 'ngo5 heoi3 dei6 tit3 zaam6!', english: 'I am going to the Metro station!' },
    distractors: [
      { canto: '我要一個叉燒包！', jyutping: 'ngo5 jiu3 jat1 go3 caa1 siu1 baau1!', english: 'I want one char siu bao!' },
      { canto: '呢個十蚊好平！', jyutping: 'ni1 go3 sap6 man1 hou2 peng4!', english: 'This one is ten yuan, very cheap!' },
      { canto: '我唔要熱水！', jyutping: 'ngo5 m4 jiu3 jit6 seoi2!', english: 'I don’t want hot water!' },
    ],
    explanation: '我 (I) + 去 (go) + 地鐵站 (Metro station)!',
  },
  {
    id: 'dlg_metro_directions',
    wordId: 'zik_haang',
    requires: ['zik_haang', 'dei_tit'],
    speakerName: 'Lost Tourist',
    speakerStyle: 'tourist_sam',
    npcStyle: 'tourist_sam',
    situation: 'At Gongyuanqian (way smoother than the 10 Freeway!), a traveler asks how to reach the Metro platform straight ahead.',
    npcCanto: '唔該，地鐵站喺邊度呀？',
    npcJyutping: 'm4 goi1, dei6 tit3 zaam6 hai2 bin1 dou6 aa3?',
    npcEnglish: 'Excuse me, where is the Metro station?',
    prompt: 'Tell them to walk straight ahead — it’s very close!',
    correct: { canto: '直行！好近呀！', jyutping: 'zik6 haang4! hou2 kan5 aa3!', english: 'Walk straight ahead! Very close!' },
    distractors: [
      { canto: '我要一杯凍奶茶！', jyutping: 'ngo5 jiu3 jat1 bui1 dung3 naai5 caa4!', english: 'I want one cup of iced milk tea!' },
      { canto: '今日好貴呀！', jyutping: 'gam1 jat6 hou2 gwai3 aa3!', english: 'Today is very expensive!' },
      { canto: '我唔鍾意食燒賣！', jyutping: 'ngo5 m4 zung1 ji3 sik6 siu1 maai2!', english: 'I don’t like eating siu mai!' },
    ],
    explanation: '直行 (walk straight) + 好近 (very close) gets them right to the Guangzhou Metro train!',
  },
  {
    id: 'dlg_dimsum_order',
    wordId: 'haa_gaau',
    requires: ['haa_gaau', 'zung_ji'],
    speakerName: 'Chef Keung',
    speakerStyle: 'chef_keung',
    npcStyle: 'chef_keung',
    situation: 'At Liwan Grand Tea House — where your SGV Sunday dim sum tradition was born — Chef Keung rolls up a steaming cart.',
    npcCanto: '你鍾意食乜嘢點心呀？',
    npcJyutping: 'nei5 zung1 ji3 sik6 mat1 je5 dim2 sam1 aa3?',
    npcEnglish: 'What dim sum do you like to eat?',
    prompt: 'Tell him you like eating har gow and siu mai!',
    correct: { canto: '我鍾意食蝦餃同燒賣呀！', jyutping: 'ngo5 zung1 ji3 sik6 haa1 gaau2 tung4 siu1 maai2 aa3!', english: 'I like eating har gow and siu mai!' },
    distractors: [
      { canto: '我搭地鐵返屋企啦！', jyutping: 'ngo5 daap3 dei6 tit3 faan1 uk1 kei2 laa1!', english: 'I am taking the Metro to go home!' },
      { canto: '唔係，呢個五蚊。', jyutping: 'm4 hai6, ni1 go3 ng5 man1.', english: 'No, this one is five yuan.' },
      { canto: '早晨，你去邊度？', jyutping: 'zou2 san4, nei5 heoi3 bin1 dou6?', english: 'Good morning, where are you going?' },
    ],
    explanation: '鍾意 (like) + 食 (eat) + 蝦餃 (har gow) + 燒賣 (siu mai) + 呀 (warm family particle)!',
  },
  {
    id: 'dlg_yuexiu_mastery',
    wordId: 'gwong_dung_waa',
    requires: ['gwong_dung_waa', 'hoi_sam'],
    speakerName: 'Grandmaster Wong',
    speakerStyle: 'master_wong',
    npcStyle: 'master_wong',
    situation: 'Beneath Zhenhai Tower & the Five Rams Statue on Yuexiu Hill, Master Wong honors your journey from the 626 (飲水思源).',
    npcCanto: '今日學廣東話開心嗎？',
    npcJyutping: 'gam1 jat6 hok6 gwong2 dung1 waa2 hoi1 sam1 maa3?',
    npcEnglish: 'Are you happy learning Cantonese today?',
    prompt: 'Reply that you are very happy and Guangzhou is very beautiful!',
    correct: { canto: '好開心呀！廣州好靚！', jyutping: 'hou2 hoi1 sam1 aa3! gwong2 zau1 hou2 leng3!', english: 'Very happy! Guangzhou is very beautiful!' },
    distractors: [
      { canto: '唔要，一杯熱水。', jyutping: 'm4 jiu3, jat1 bui1 jit6 seoi2.', english: 'I don’t want it, one cup of hot water.' },
      { canto: '呢個十五蚊好貴。', jyutping: 'ni1 go3 sap6 ng5 man1 hou2 gwai3.', english: 'This one is fifteen yuan, very expensive.' },
      { canto: '轉左定轉右呀？', jyutping: 'zyun3 zo2 ding6 zyun3 jau6 aa3?', english: 'Turn left or turn right?' },
    ],
    explanation: '好開心呀 (so happy!) + 廣州好靚 (Guangzhou is so beautiful!) — Po-Po & Gong-Gong will be beaming!',
  },
];

function shuffle(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickDistractorWords(targetWord, pool, count = 3) {
  const candidates = pool.filter((w) => w.id !== targetWord.id && w.english !== targetWord.english);
  const fallbackPool = VOCAB.filter((w) => w.id !== targetWord.id && w.english !== targetWord.english);
  const chosen = [];
  const usedIds = new Set([targetWord.id]);

  for (const w of shuffle(candidates)) {
    if (chosen.length >= count) break;
    if (!usedIds.has(w.id)) {
      usedIds.add(w.id);
      chosen.push(w);
    }
  }
  for (const w of shuffle(fallbackPool)) {
    if (chosen.length >= count) break;
    if (!usedIds.has(w.id)) {
      usedIds.add(w.id);
      chosen.push(w);
    }
  }
  return chosen;
}

function makeListeningQuestion(word, pool, idx) {
  const distractors = pickDistractorWords(word, pool, 3);
  const askForTrad = idx % 2 === 1;
  const options = shuffle([word, ...distractors]).map((w) => ({
    label: askForTrad ? w.trad : w.english,
    sub: askForTrad ? w.jyutping : `${w.trad} (${w.jyutping})`,
    value: w.id,
    isCorrect: w.id === word.id,
  }));

  return {
    id: `q_listen_${word.id}_${idx}`,
    type: 'listening',
    wordId: word.id,
    prompt: askForTrad
      ? 'Listen to the Cantonese audio and pick the matching Traditional Chinese characters!'
      : 'Listen carefully! What does this Guangzhou Cantonese word mean?',
    audioText: word.trad,
    trad: word.trad,
    jyutping: word.jyutping,
    tones: word.tones,
    options,
    correctValue: word.id,
    explanation: `${word.trad} (${word.jyutping}) means "${word.english}".`,
  };
}

function makeToneQuestion(word, idx) {
  const syls = word.syllables || [];
  const highlightIndex = syls.length > 1 ? idx % syls.length : 0;
  const targetSyl = syls[highlightIndex] || { char: word.trad[0] || '', jp: word.jyutping, tone: word.tones?.[0] || 1 };
  const toneMeta = TONE_META[targetSyl.tone] || TONE_META[1];

  return {
    id: `q_tone_${word.id}_${idx}`,
    type: 'tone',
    wordId: word.id,
    prompt: `Listen and identify the Cantonese tone (1–6) of the highlighted syllable "${targetSyl.char}"!`,
    trad: word.trad,
    jyutping: word.jyutping,
    english: word.english,
    syllables: syls,
    highlightIndex,
    targetChar: targetSyl.char,
    targetJp: targetSyl.jp,
    correctTone: targetSyl.tone,
    audioText: word.trad,
    tones: word.tones,
    explanation: `"${targetSyl.char}" (${targetSyl.jp}) is Tone ${toneMeta.num} — ${toneMeta.name} (${toneMeta.contour})!`,
  };
}

function makeSentenceQuestion(poolIdsSet, poolWords, idx, focusSet = null) {
  const focusMatching = focusSet && focusSet.size > 0
    ? SENTENCE_TEMPLATES.filter((t) => t.wordIds.some((id) => focusSet.has(id)))
    : [];
  const matching = SENTENCE_TEMPLATES.filter((t) =>
    t.wordIds.every((id) => poolIdsSet.has(id)),
  );
  const partial = SENTENCE_TEMPLATES.filter((t) =>
    t.wordIds.some((id) => poolIdsSet.has(id)),
  );
  const chosenPool = focusMatching.length > 0
    ? focusMatching
    : (matching.length > 0 ? matching : (partial.length > 0 ? partial : SENTENCE_TEMPLATES));
  const tpl = chosenPool[idx % chosenPool.length];

  const targetTokens = tpl.wordIds.map((id) => {
    const w = VOCAB_BY_ID[id];
    return { wordId: id, text: w.trad, jyutping: w.jyutping };
  });

  const usedIds = new Set(tpl.wordIds);
  const distractorWords = shuffle(
    poolWords.filter((w) => !usedIds.has(w.id)),
  ).slice(0, 2);
  if (distractorWords.length < 2) {
    for (const w of shuffle(VOCAB)) {
      if (distractorWords.length >= 2) break;
      if (!usedIds.has(w.id)) {
        usedIds.add(w.id);
        distractorWords.push(w);
      }
    }
  }

  const distractorTokens = distractorWords.map((w) => ({
    wordId: w.id,
    text: w.trad,
    jyutping: w.jyutping,
  }));

  const bank = shuffle([...targetTokens, ...distractorTokens]).map((tok, i) => ({
    ...tok,
    chipId: `chip_${idx}_${i}_${tok.wordId}`,
  }));

  return {
    id: `q_sent_${tpl.id}_${idx}`,
    type: 'sentence',
    wordId: tpl.wordIds[0],
    wordIds: tpl.wordIds.slice(),
    prompt: 'Build this Guangzhou Cantonese sentence by tapping the word tiles in order:',
    englishTarget: tpl.englishTarget,
    targetTokens,
    bank,
    correctOrder: targetTokens.map((t) => t.wordId),
    audioText: targetTokens.map((t) => t.text).join(''),
    fullJyutping: targetTokens.map((t) => t.jyutping).join(' '),
    explanation: tpl.explanation,
  };
}

function makeDialogueQuestion(poolIdsSet, idx, focusSet = null) {
  const focusMatching = focusSet && focusSet.size > 0
    ? DIALOGUE_TEMPLATES.filter((d) => focusSet.has(d.wordId) || d.requires.some((id) => focusSet.has(id)))
    : [];
  const matching = DIALOGUE_TEMPLATES.filter((d) =>
    d.requires.every((id) => poolIdsSet.has(id)),
  );
  const chosenPool = focusMatching.length > 0
    ? focusMatching
    : (matching.length > 0 ? matching : DIALOGUE_TEMPLATES.slice(0, 3));
  const tpl = chosenPool[idx % chosenPool.length];

  const options = shuffle([
    { ...tpl.correct, value: 'correct', isCorrect: true },
    ...tpl.distractors.map((d, i) => ({ ...d, value: `d_${i}`, isCorrect: false })),
  ]);

  return {
    id: `q_dlg_${tpl.id}_${idx}`,
    type: 'dialogue',
    wordId: tpl.wordId,
    speakerName: tpl.speakerName,
    speakerStyle: tpl.speakerStyle,
    npcStyle: tpl.npcStyle || tpl.speakerStyle,
    situation: tpl.situation,
    npcCanto: tpl.npcCanto || null,
    npcJyutping: tpl.npcJyutping || null,
    npcEnglish: tpl.npcEnglish || null,
    prompt: tpl.prompt,
    options,
    correctValue: 'correct',
    audioText: tpl.npcCanto || tpl.correct.canto,
    explanation: tpl.explanation,
  };
}

function makeMatchQuestion(poolWords, focusWord, idx) {
  const selected = [];
  const usedIds = new Set();
  const usedEnglish = new Set();
  const tryAdd = (w) => {
    if (!w || usedIds.has(w.id) || usedEnglish.has(w.english)) return;
    usedIds.add(w.id);
    usedEnglish.add(w.english);
    selected.push(w);
  };
  tryAdd(focusWord);
  for (const w of shuffle(poolWords)) {
    if (selected.length >= 4) break;
    tryAdd(w);
  }
  for (const w of shuffle(VOCAB)) {
    if (selected.length >= 4) break;
    tryAdd(w);
  }

  return {
    id: `q_match_${idx}`,
    type: 'match',
    wordId: selected[0].id,
    wordIds: selected.map((w) => w.id),
    prompt: 'Match each Cantonese word to its English meaning!',
    pairs: selected.map((w) => ({
      id: w.id,
      trad: w.trad,
      jyutping: w.jyutping,
      tones: w.tones,
      english: w.english,
    })),
    explanation: 'Great matching! Reviewing pairs rapidly reinforces character-to-meaning recall.',
  };
}

function makeGrammarQuestion(grammarChecksPool, idx) {
  const pool = grammarChecksPool.length > 0
    ? grammarChecksPool
    : GRAMMAR_POINTS.filter((g) => g.chapter === 1).flatMap((gp) =>
      gp.checks.map((chk) => ({ gp, chk })),
    );
  const picked = pool[idx % pool.length];
  const { gp, chk } = picked;

  const chapterVocab = getVocabByChapter(gp.chapter);
  const fallbackWordId = chapterVocab[idx % Math.max(1, chapterVocab.length)]?.id || VOCAB[0].id;

  const rawOptions = (chk.options || []).map((opt, optIdx) => ({
    label: opt.label,
    canto: opt.canto || opt.label,
    jyutping: opt.jyutping || '',
    value: optIdx === chk.correctIndex ? 'correct' : `g_${optIdx}`,
    isCorrect: optIdx === chk.correctIndex,
  }));

  return {
    id: `q_gram_${gp.id}_${chk.id}_${idx}`,
    type: 'grammar',
    wordId: fallbackWordId,
    grammarId: gp.id,
    chapter: gp.chapter,
    grammarTitle: gp.title,
    grammarCantoTitle: gp.cantoTitle,
    formula: gp.formula,
    prompt: chk.prompt,
    sentenceCanto: chk.sentenceCanto,
    sentenceJyutping: chk.sentenceJyutping,
    fullCanto: chk.fullCanto,
    fullJyutping: chk.fullJyutping,
    english: chk.english,
    audioText: chk.fullCanto,
    options: shuffle(rawOptions),
    correctValue: 'correct',
    explanation: chk.explanation,
  };
}

/**
 * Generates a balanced Smart Test covering all 6 Wagotabi-style question modes:
 * listening, tone, grammar, sentence, dialogue, and match.
 * Supports `options = { mode: 'mixed' | 'grammar', chapter?: number, completedLessons?: Set|Array }`.
 * Safely handles small learned word pools (even 0–4 words) without ever crashing!
 */
export function generateSmartTest(
  srsMap = {},
  learnedWordIds = [],
  count = 8,
  focusWordIds = null,
  options = {},
) {
  const safeCount = Math.max(1, Math.min(20, Number(count) || 8));
  const mode = options?.mode === 'grammar' ? 'grammar' : 'mixed';
  const targetChapter = options?.chapter ? Number(options.chapter) : null;

  const learnedIds = toIdArray(learnedWordIds).filter((id) => Boolean(VOCAB_BY_ID[id]));
  const focusIds = toIdArray(focusWordIds).filter((id) => Boolean(VOCAB_BY_ID[id]));

  // Build active vocab pool with safe starter fallback for brand-new players
  const baseIds = Array.from(new Set([...focusIds, ...learnedIds]));
  const effectiveIds = baseIds.length >= 4
    ? baseIds
    : Array.from(new Set([...baseIds, ...VOCAB.slice(0, 6).map((w) => w.id)]));

  const poolWords = effectiveIds.map((id) => VOCAB_BY_ID[id]).filter(Boolean);
  const poolSet = new Set(effectiveIds);
  const focusSet = new Set(focusIds);

  // Build available grammar pool based on requested chapter, completedLessons, or learned chapters
  let eligibleGrammarPoints = [];
  if (targetChapter && targetChapter >= 1 && targetChapter <= 6) {
    eligibleGrammarPoints = getGrammarByChapter(targetChapter);
  } else {
    const unlockedByLesson = options?.completedLessons
      ? getUnlockedGrammar(options.completedLessons)
      : [];
    const learnedChapters = new Set(learnedIds.map((id) => VOCAB_BY_ID[id]?.chapter).filter(Boolean));
    const unlockedByVocab = GRAMMAR_POINTS.filter((g) => learnedChapters.has(g.chapter));
    const mergedMap = new Map();
    for (const gp of [...unlockedByLesson, ...unlockedByVocab]) {
      mergedMap.set(gp.id, gp);
    }
    eligibleGrammarPoints = Array.from(mergedMap.values());
  }
  if (eligibleGrammarPoints.length === 0) {
    eligibleGrammarPoints = getGrammarByChapter(1);
  }

  const grammarChecksPool = shuffle(
    eligibleGrammarPoints.flatMap((gp) => gp.checks.map((chk) => ({ gp, chk }))),
  );
  if (options?.grammarId) {
    const focusGid = String(options.grammarId);
    grammarChecksPool.sort((a, b) => {
      const aMatch = a.gp.id === focusGid ? 0 : 1;
      const bMatch = b.gp.id === focusGid ? 0 : 1;
      return aMatch - bMatch;
    });
  }

  // Focused Grammar Practice mode (e.g. launched from CantoDex Grammar tab)
  if (mode === 'grammar') {
    const questions = [];
    for (let i = 0; i < safeCount; i += 1) {
      questions.push(makeGrammarQuestion(grammarChecksPool, i));
    }
    return questions;
  }

  // Order target words: explicit focus first -> SRS due words -> lowest mastery -> shuffled rest
  const dueIds = getDueWordIds(srsMap, effectiveIds);
  const priorityOrder = Array.from(
    new Set([
      ...focusIds,
      ...dueIds,
      ...effectiveIds.slice().sort((a, b) => getMasteryPercent(srsMap?.[a]) - getMasteryPercent(srsMap?.[b])),
    ]),
  )
    .map((id) => VOCAB_BY_ID[id])
    .filter(Boolean);

  // Balanced rotation across all 6 question types (all 6 appear in any 6+ question Smart Test!)
  const typeCycle = ['listening', 'tone', 'grammar', 'dialogue', 'sentence', 'match', 'listening', 'grammar'];
  const questions = [];

  for (let i = 0; i < safeCount; i += 1) {
    const qType = typeCycle[i % typeCycle.length];
    const targetWord = priorityOrder[i % priorityOrder.length] || poolWords[0];

    if (qType === 'listening') {
      questions.push(makeListeningQuestion(targetWord, poolWords, i));
    } else if (qType === 'tone') {
      questions.push(makeToneQuestion(targetWord, i));
    } else if (qType === 'grammar') {
      questions.push(makeGrammarQuestion(grammarChecksPool, i));
    } else if (qType === 'sentence') {
      questions.push(makeSentenceQuestion(poolSet, poolWords, i, focusSet));
    } else if (qType === 'dialogue') {
      questions.push(makeDialogueQuestion(poolSet, i, focusSet));
    } else if (qType === 'match') {
      questions.push(makeMatchQuestion(poolWords, targetWord, i));
    }
  }

  return questions;
}
