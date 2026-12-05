// Guangzhou Cantonese Audio, Multi-Voice Character Speech Synthesis & 6-Tone Pitch Contour Engine
// Zero external dependencies; resilient across macOS Safari/Chrome, Windows/Edge, mobile, and headless browsers.
// Note: OS TTS engines package standard Cantonese voices under BCP-47 tags `yue` / `zh-HK`.

import { DEFAULT_SETTINGS } from '../contracts.js';
import { chiptune } from './chiptune.js';

// Authentic Cantonese 5-level Chao tone pitch contours mapped to clear musical frequencies (Hz)
export const TONE_CONTOURS = {
  1: { num: 1, chao: '55', label: 'High Level', start: 440, mid: 440, end: 440 },
  2: { num: 2, chao: '25', label: 'High Rising', start: 277, mid: 300, end: 440 },
  3: { num: 3, chao: '33', label: 'Mid Level', start: 330, mid: 330, end: 330 },
  4: { num: 4, chao: '21', label: 'Low Falling', start: 247, mid: 218, end: 196 },
  5: { num: 5, chao: '23', label: 'Low Rising', start: 247, mid: 262, end: 311 },
  6: { num: 6, chao: '22', label: 'Low Level', start: 262, mid: 262, end: 262 },
};

// Distinct character voice profiles for all 14 Guangzhou NPCs, Chloe/player, and narrator defaults.
// Natural pitch shifts (0.74–1.16) preserve relative Cantonese 6-tone contours even on single-voice OSes,
// while deterministic `voiceSlot` indices distribute distinct OS male/female voices when multiple exist.
export const CHARACTER_VOICES = {
  // --- Male Characters ---
  uncle_wing: {
    id: 'uncle_wing',
    gender: 'male',
    label: 'Warm Elder',
    cantoLabel: '榮叔',
    pitch: 0.80,
    rate: 0.88,
    voiceSlot: 0,
    blipFreq: 310,
    blipWave: 'triangle',
  },
  chef_keung: {
    id: 'chef_keung',
    gender: 'male',
    label: 'Hearty Chef',
    cantoLabel: '強哥',
    pitch: 0.86,
    rate: 0.98,
    voiceSlot: 1,
    blipFreq: 365,
    blipWave: 'triangle',
  },
  master_wong: {
    id: 'master_wong',
    gender: 'male',
    label: 'Deep Grandmaster',
    cantoLabel: '黃師父',
    pitch: 0.74,
    rate: 0.83,
    voiceSlot: 2,
    blipFreq: 255,
    blipWave: 'sine',
  },
  musician_fai: {
    id: 'musician_fai',
    gender: 'male',
    label: 'Upbeat Musician',
    cantoLabel: '輝仔',
    pitch: 0.93,
    rate: 1.03,
    voiceSlot: 3,
    blipFreq: 420,
    blipWave: 'triangle',
  },
  metro_clerk: {
    id: 'metro_clerk',
    gender: 'male',
    label: 'Crisp Staff',
    cantoLabel: '站務員',
    pitch: 0.88,
    rate: 0.96,
    voiceSlot: 4,
    blipFreq: 385,
    blipWave: 'sine',
  },
  tram_driver: {
    id: 'tram_driver',
    gender: 'male',
    label: 'Steady Driver',
    cantoLabel: '司機',
    pitch: 0.82,
    rate: 0.92,
    voiceSlot: 5,
    blipFreq: 330,
    blipWave: 'triangle',
  },
  tea_waiter: {
    id: 'tea_waiter',
    gender: 'male',
    label: 'Lively Waiter',
    cantoLabel: '夥計',
    pitch: 0.91,
    rate: 1.00,
    voiceSlot: 6,
    blipFreq: 400,
    blipWave: 'triangle',
  },
  tourist_sam: {
    id: 'tourist_sam',
    gender: 'male',
    label: 'Friendly Traveller',
    cantoLabel: '山姆',
    pitch: 0.95,
    rate: 0.95,
    voiceSlot: 7,
    blipFreq: 440,
    blipWave: 'sine',
  },
  diner_uncle: {
    id: 'diner_uncle',
    gender: 'male',
    label: 'Regular Uncle',
    cantoLabel: '老街坊',
    pitch: 0.78,
    rate: 0.90,
    voiceSlot: 8,
    blipFreq: 292,
    blipWave: 'triangle',
  },
  scholar_chan: {
    id: 'scholar_chan',
    gender: 'male',
    label: 'Heritage Scholar',
    cantoLabel: '陳師傅',
    pitch: 0.81,
    rate: 0.89,
    voiceSlot: 9,
    blipFreq: 320,
    blipWave: 'sine',
  },
  florist_wah: {
    id: 'florist_wah',
    gender: 'male',
    label: 'Cheerful Florist',
    cantoLabel: '華叔',
    pitch: 0.85,
    rate: 0.97,
    voiceSlot: 10,
    blipFreq: 355,
    blipWave: 'triangle',
  },
  elder_chung: {
    id: 'elder_chung',
    gender: 'male',
    label: 'Mountain Elder',
    cantoLabel: '松叔',
    pitch: 0.77,
    rate: 0.87,
    voiceSlot: 11,
    blipFreq: 280,
    blipWave: 'sine',
  },

  // --- Female Characters ---
  auntie_mei: {
    id: 'auntie_mei',
    gender: 'female',
    label: 'Lively Auntie',
    cantoLabel: '梅姨',
    pitch: 1.03,
    rate: 0.98,
    voiceSlot: 0,
    blipFreq: 555,
    blipWave: 'triangle',
  },
  hawker_fan: {
    id: 'hawker_fan',
    gender: 'female',
    label: 'Energetic Vendor',
    cantoLabel: '芬姐',
    pitch: 1.08,
    rate: 1.04,
    voiceSlot: 1,
    blipFreq: 615,
    blipWave: 'triangle',
  },
  barista_sisi: {
    id: 'barista_sisi',
    gender: 'female',
    label: 'Bright Barista',
    cantoLabel: '思思',
    pitch: 1.16,
    rate: 1.00,
    voiceSlot: 2,
    blipFreq: 695,
    blipWave: 'sine',
  },
  student_lok: {
    id: 'student_lok',
    gender: 'female',
    label: 'Local Student',
    cantoLabel: '阿樂',
    pitch: 1.11,
    rate: 0.99,
    voiceSlot: 3,
    blipFreq: 645,
    blipWave: 'sine',
  },
  granny_ling: {
    id: 'granny_ling',
    gender: 'female',
    label: 'Gentle Granny',
    cantoLabel: '玲婆婆',
    pitch: 0.97,
    rate: 0.87,
    voiceSlot: 4,
    blipFreq: 495,
    blipWave: 'sine',
  },
  player: {
    id: 'player',
    gender: 'female',
    label: 'Chloe',
    cantoLabel: 'Chloe',
    pitch: 1.06,
    rate: 0.95,
    voiceSlot: 5,
    blipFreq: 595,
    blipWave: 'sine',
  },
  chloe: {
    id: 'chloe',
    gender: 'female',
    label: 'Chloe',
    cantoLabel: 'Chloe',
    pitch: 1.06,
    rate: 0.95,
    voiceSlot: 5,
    blipFreq: 595,
    blipWave: 'sine',
  },
  artisan_lan: {
    id: 'artisan_lan',
    gender: 'female',
    label: 'Master Artisan',
    cantoLabel: '蘭師傅',
    pitch: 1.02,
    rate: 0.93,
    voiceSlot: 6,
    blipFreq: 540,
    blipWave: 'sine',
  },
  herbalist_fong: {
    id: 'herbalist_fong',
    gender: 'female',
    label: 'Wise Herbalist',
    cantoLabel: '方醫師',
    pitch: 0.98,
    rate: 0.90,
    voiceSlot: 7,
    blipFreq: 505,
    blipWave: 'sine',
  },
  host_yuet: {
    id: 'host_yuet',
    gender: 'female',
    label: 'Radiant Host',
    cantoLabel: '粵姨',
    pitch: 1.07,
    rate: 0.96,
    voiceSlot: 8,
    blipFreq: 605,
    blipWave: 'triangle',
  },

  // --- Study / Narrator Defaults ---
  default_male: {
    id: 'default_male',
    gender: 'male',
    label: 'Male Voice',
    cantoLabel: '男聲',
    pitch: 0.84,
    rate: 0.94,
    voiceSlot: 0,
    blipFreq: 350,
    blipWave: 'triangle',
  },
  default_female: {
    id: 'default_female',
    gender: 'female',
    label: 'Female Voice',
    cantoLabel: '女聲',
    pitch: 1.04,
    rate: 0.98,
    voiceSlot: 0,
    blipFreq: 580,
    blipWave: 'sine',
  },
  narrator: {
    id: 'narrator',
    gender: 'female',
    label: 'Narrator',
    cantoLabel: '旁白',
    pitch: 1.00,
    rate: 0.96,
    voiceSlot: 0,
    blipFreq: 520,
    blipWave: 'sine',
  },
};

// Known OS Cantonese voice names classified by gender (macOS, iOS, Windows/Edge, ChromeOS, Android)
const MALE_VOICE_KEYWORDS = [
  'wanlung',
  'danny',
  'eddy',
  'reed',
  'grandpa',
  'rocko',
  'ahleung',
  'kaiming',
  'yue-hk-x-yub',
  'yue-hk-x-yum',
  'yue-hk-x-yuc',
  '雲龍',
  '云龙',
  'male',
  'man',
  'boy',
];

const FEMALE_VOICE_KEYWORDS = [
  'sinji',
  'hiumaan',
  'hiugaai',
  'tracy',
  'siuling',
  'shelley',
  'sandy',
  'flo',
  'grandma',
  'shanshan',
  'google 粵語',
  'google 粤语',
  'google cantonese',
  'yue-hk-x-yud',
  'yue-hk-x-yue',
  'yue-hk-x-yuf',
  '善怡',
  '曉曼',
  '曉佳',
  '晓曼',
  '晓佳',
  'female',
  'woman',
  'girl',
];

const PREFERRED_VOICE_NAMES = [
  'sinji',
  'wanlung',
  'hiumaan',
  'hiugaai',
  'danny',
  'tracy',
  'eddy',
  'reed',
  'shelley',
  'sandy',
  'grandpa',
  'grandma',
  'rocko',
  'flo',
  'siuling',
  'cantonese',
];

export function getCharacterVoiceProfile(characterId) {
  if (!characterId || typeof characterId !== 'string') {
    return CHARACTER_VOICES.narrator;
  }
  const key = characterId.trim().toLowerCase();
  if (CHARACTER_VOICES[key]) return CHARACTER_VOICES[key];
  if (key === 'male') return CHARACTER_VOICES.default_male;
  if (key === 'female') return CHARACTER_VOICES.default_female;
  return CHARACTER_VOICES.narrator;
}

export function extractTonesFromJyutping(jyutping) {
  if (!jyutping || typeof jyutping !== 'string') return [];
  const matches = jyutping.match(/[1-6]/g);
  if (!matches) return [];
  return matches.map((d) => parseInt(d, 10));
}

function classifyVoiceGender(voice) {
  const name = String(voice?.name || '').toLowerCase();
  const uri = String(voice?.voiceURI || '').replace(/_/g, '-').toLowerCase();
  const hay = `${name} ${uri}`;

  for (const kw of MALE_VOICE_KEYWORDS) {
    if (hay.includes(kw)) return 'male';
  }
  for (const kw of FEMALE_VOICE_KEYWORDS) {
    if (hay.includes(kw)) return 'female';
  }
  // Standard OS unlabelled Cantonese voices (e.g. generic Chrome/Android zh-HK) default to female register,
  // ensuring femaleCount + maleCount === total cleanly with zero orphaned neutral counts.
  return 'female';
}

function isIOSWebKit() {
  if (typeof navigator === 'undefined') return false;
  const ua = String(navigator.userAgent || '');
  const isIPhoneIPad = /iPad|iPhone|iPod/i.test(ua);
  const isIPadOS = navigator.platform === 'MacIntel' && Number(navigator.maxTouchPoints || 0) > 1;
  return isIPhoneIPad || isIPadOS;
}

function scoreCantoneseVoice(voice) {
  if (!voice) return -1;
  // Normalize iOS underscore BCP-47 tags (zh_HK -> zh-hk, yue_Hant_HK -> yue-hant-hk)
  const normLang = String(voice.lang || '').replace(/_/g, '-').toLowerCase();
  const name = String(voice.name || '').toLowerCase();
  const normUri = String(voice.voiceURI || '').replace(/_/g, '-').toLowerCase();

  const isCantoneseLocale =
    normLang === 'zh-hk' ||
    normLang.startsWith('zh-hk-') ||
    normLang === 'yue' ||
    normLang.startsWith('yue-') ||
    normLang.includes('yue-hant') ||
    normLang.includes('zh-yue');

  const nameLooksCantonese =
    name.includes('cantonese') ||
    name.includes('粵') ||
    name.includes('粤') ||
    name.includes('sinji') ||
    name.includes('hiumaan') ||
    name.includes('hiugaai') ||
    name.includes('wanlung') ||
    name.includes('tracy') ||
    name.includes('danny') ||
    normUri.includes('zh-hk') ||
    normUri.includes('yue');

  // Never mis-select Mandarin (zh-CN / zh-TW) as Cantonese
  if (!isCantoneseLocale && !nameLooksCantonese) return -1;

  let score = isCantoneseLocale ? 100 : 60;

  for (let i = 0; i < PREFERRED_VOICE_NAMES.length; i++) {
    if (name.includes(PREFERRED_VOICE_NAMES[i])) {
      score += 50 - i * 2;
      break;
    }
  }

  // Prefer higher quality / enhanced / natural voices when multiple Cantonese voices exist
  if (name.includes('enhanced') || name.includes('premium') || name.includes('natural') || name.includes('online')) {
    score += 18;
  }
  if (voice.localService) {
    score += 8;
  }

  return score;
}

export class AudioEngine {
  constructor() {
    this.initialized = false;
    this.voiceRate =
      typeof DEFAULT_SETTINGS.voiceRate === 'number' ? DEFAULT_SETTINGS.voiceRate : 0.92;
    this.studyVoice =
      typeof DEFAULT_SETTINGS.studyVoice === 'string' ? DEFAULT_SETTINGS.studyVoice : 'mix';

    this.cantoneseVoice = null;
    this.cantoneseVoices = [];
    this.maleVoices = [];
    this.femaleVoices = [];
    this.neutralVoices = [];
    this.voicesLoaded = false;

    this._voicesBound = false;
    this._activeUtterance = null;
    this._mixCounter = 0;
    this._duckTimer = null;
    this._iosSpeakTimer = null;
    this.lastUtteranceMeta = null;
  }

  init() {
    if (this.initialized) {
      this._refreshVoices();
      return this;
    }
    this.initialized = true;

    chiptune.bindAutoUnlock();
    this._bindVoicesListener();
    this._bindVisibilityCleanup();
    this._refreshVoices();

    return this;
  }

  unlock() {
    if (!this.initialized) this.init();
    this._refreshVoices();
    return chiptune.unlock();
  }

  _bindVisibilityCleanup() {
    if (typeof document === 'undefined' || typeof document.addEventListener !== 'function') return;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this._stopSpeechDucking();
      } else {
        this._refreshVoices();
      }
    });
  }

  _bindVoicesListener() {
    if (this._voicesBound || typeof window === 'undefined') return;
    const synth = window.speechSynthesis;
    if (!synth) return;

    this._voicesBound = true;
    const onVoicesChanged = () => {
      this._refreshVoices();
    };

    try {
      if (typeof synth.addEventListener === 'function') {
        synth.addEventListener('voiceschanged', onVoicesChanged);
      } else {
        synth.onvoiceschanged = onVoicesChanged;
      }
    } catch {
      // Ignore environments with read-only speechSynthesis mocks
    }
  }

  _refreshVoices() {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      this.cantoneseVoice = null;
      this.cantoneseVoices = [];
      this.maleVoices = [];
      this.femaleVoices = [];
      this.neutralVoices = [];
      return null;
    }

    try {
      const voices = window.speechSynthesis.getVoices();
      if (!Array.isArray(voices) || voices.length === 0) {
        return this.cantoneseVoice;
      }
      this.voicesLoaded = true;

      const scored = [];
      for (const v of voices) {
        const s = scoreCantoneseVoice(v);
        if (s > 0) {
          scored.push({ voice: v, score: s, gender: classifyVoiceGender(v) });
        }
      }
      scored.sort((a, b) => b.score - a.score);

      this.cantoneseVoices = scored.map((item) => item.voice);
      this.maleVoices = scored.filter((item) => item.gender === 'male').map((item) => item.voice);
      this.femaleVoices = scored.filter((item) => item.gender === 'female').map((item) => item.voice);
      this.neutralVoices = scored.filter((item) => item.gender === 'neutral').map((item) => item.voice);
      this.cantoneseVoice = this.cantoneseVoices[0] || null;

      return this.cantoneseVoice;
    } catch {
      this.cantoneseVoice = null;
      this.cantoneseVoices = [];
      this.maleVoices = [];
      this.femaleVoices = [];
      this.neutralVoices = [];
      return null;
    }
  }

  hasCantoneseVoice() {
    this._refreshVoices();
    return this.cantoneseVoices.length > 0;
  }

  getAvailableVoicesInfo() {
    this._refreshVoices();
    return {
      total: this.cantoneseVoices.length,
      maleCount: this.maleVoices.length,
      femaleCount: this.femaleVoices.length,
      neutralCount: this.neutralVoices.length,
      maleNames: this.maleVoices.map((v) => v.name),
      femaleNames: this.femaleVoices.map((v) => v.name),
      allNames: this.cantoneseVoices.map((v) => v.name),
    };
  }

  setStudyVoice(mode) {
    const normalized = String(mode || 'mix').trim().toLowerCase();
    if (normalized === 'male' || normalized === 'female' || normalized === 'mix') {
      this.studyVoice = normalized;
    } else {
      this.studyVoice = 'mix';
    }
    return this.studyVoice;
  }

  getCharacterVoiceProfile(characterId) {
    return getCharacterVoiceProfile(characterId);
  }

  playCharacterBlip(characterId) {
    if (!this.initialized) this.init();
    const profile = getCharacterVoiceProfile(characterId);
    chiptune.playCharacterBlip({
      freq: profile.blipFreq,
      wave: profile.blipWave,
      gender: profile.gender,
    });
  }

  setDucking(active) {
    if (!active && this._duckTimer) {
      clearTimeout(this._duckTimer);
      this._duckTimer = null;
    }
    return chiptune.setDucking(Boolean(active));
  }

  _startSpeechDucking(maxMs = 4500) {
    if (this._duckTimer) {
      clearTimeout(this._duckTimer);
      this._duckTimer = null;
    }
    chiptune.setDucking(true);
    if (typeof setTimeout === 'function') {
      this._duckTimer = setTimeout(() => {
        this._duckTimer = null;
        chiptune.setDucking(false);
      }, Math.max(400, maxMs));
    }
  }

  _stopSpeechDucking() {
    if (this._duckTimer) {
      clearTimeout(this._duckTimer);
      this._duckTimer = null;
    }
    chiptune.setDucking(false);
  }

  stopSpeaking() {
    this._activeUtterance = null;
    if (this._iosSpeakTimer) {
      clearTimeout(this._iosSpeakTimer);
      this._iosSpeakTimer = null;
    }
    this._stopSpeechDucking();
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      try {
        const synth = window.speechSynthesis;
        if (synth.speaking || synth.pending) {
          synth.cancel();
        }
      } catch {
        // Ignore
      }
    }
  }

  _resolveVoiceConfig(opts = {}) {
    const { character, gender, rate, pitch, slow } = opts;

    let profile = null;
    let slot = 0;

    if (character && typeof character === 'string') {
      const key = character.trim().toLowerCase();
      if (CHARACTER_VOICES[key]) {
        profile = CHARACTER_VOICES[key];
        slot = profile.voiceSlot || 0;
      }
    }

    if (!profile) {
      let targetGender = null;
      if (gender === 'male' || gender === 'female') {
        targetGender = gender;
      } else if (this.studyVoice === 'male' || this.studyVoice === 'female') {
        targetGender = this.studyVoice;
      } else {
        // 'mix': alternate cleanly between female & male voices across study sessions
        targetGender = this._mixCounter % 2 === 0 ? 'female' : 'male';
        this._mixCounter += 1;
      }
      profile =
        targetGender === 'male' ? CHARACTER_VOICES.default_male : CHARACTER_VOICES.default_female;
      slot = Math.floor(this._mixCounter / 2);
    }

    const resolvedGender = gender === 'male' || gender === 'female' ? gender : profile.gender;
    const resolvedPitchBase =
      typeof pitch === 'number' && !Number.isNaN(pitch)
        ? pitch
        : gender && gender !== profile.gender
          ? (gender === 'male' ? CHARACTER_VOICES.default_male.pitch : CHARACTER_VOICES.default_female.pitch)
          : profile.pitch;
    const effectivePitch = Number(Math.max(0.65, Math.min(1.35, resolvedPitchBase)).toFixed(3));

    const baseRate =
      typeof rate === 'number' && !Number.isNaN(rate)
        ? rate
        : this.voiceRate * (profile.rate || 1.0);
    const slowAdjusted = slow ? Math.max(0.52, baseRate * 0.74) : baseRate;
    const effectiveRate = Number(Math.max(0.5, Math.min(1.55, slowAdjusted)).toFixed(3));

    // Pick matching-gender OS voice when available; otherwise fall back cleanly to any Cantonese voice
    let selectedVoice = null;
    const genderPool = resolvedGender === 'male' ? this.maleVoices : this.femaleVoices;
    if (genderPool.length > 0) {
      selectedVoice = genderPool[slot % genderPool.length];
    } else if (this.cantoneseVoices.length > 0) {
      selectedVoice = this.cantoneseVoices[slot % this.cantoneseVoices.length];
    }

    return {
      character: profile.id,
      gender: resolvedGender,
      pitch: effectivePitch,
      rate: effectiveRate,
      voice: selectedVoice,
      profile,
    };
  }

  /**
   * Speak Cantonese text using Web Speech API with character-specific & male/female voices.
   * Cleanly falls back to musical 6-tone pitch contour preview when no Cantonese voice exists.
   */
  speakCantonese(text, opts = {}) {
    if (!this.initialized) this.init();

    const {
      tones,
      jyutping,
      fallbackToTones = true,
    } = opts || {};

    this._refreshVoices();

    const cleanText = typeof text === 'string' ? text.trim() : '';
    const cfg = this._resolveVoiceConfig(opts);

    if (chiptune.muted) {
      const meta = {
        text: cleanText,
        character: cfg.character,
        gender: cfg.gender,
        voiceName: cfg.voice?.name || null,
        pitch: cfg.pitch,
        rate: cfg.rate,
        method: 'muted',
      };
      this.lastUtteranceMeta = meta;
      return {
        ok: true,
        method: 'muted',
        voice: meta.voiceName,
        character: cfg.character,
        gender: cfg.gender,
        pitch: cfg.pitch,
        rate: cfg.rate,
      };
    }

    const resolvedTones =
      Array.isArray(tones) && tones.length > 0 ? tones : extractTonesFromJyutping(jyutping);

    const canSpeak =
      Boolean(cleanText) &&
      Boolean(cfg.voice) &&
      typeof window !== 'undefined' &&
      Boolean(window.speechSynthesis) &&
      typeof window.SpeechSynthesisUtterance === 'function';

    if (canSpeak) {
      try {
        const synth = window.speechSynthesis;
        if (this._iosSpeakTimer) {
          clearTimeout(this._iosSpeakTimer);
          this._iosSpeakTimer = null;
        }

        const wasBusy = Boolean(synth.speaking || synth.pending);
        if (wasBusy) {
          synth.cancel();
        }

        const utterance = new window.SpeechSynthesisUtterance(cleanText);
        utterance.voice = cfg.voice;
        utterance.lang = String(cfg.voice.lang || 'zh-HK').replace(/_/g, '-');
        utterance.rate = cfg.rate;
        utterance.pitch = cfg.pitch;
        utterance.volume = Math.max(0.25, Math.min(1, chiptune.sfxVol));

        utterance.onerror = () => {
          if (this._activeUtterance === utterance) {
            this._activeUtterance = null;
            this._stopSpeechDucking();
          }
          if (fallbackToTones && !chiptune.muted) {
            this._playFallbackContour(resolvedTones, cfg.gender);
          }
        };
        utterance.onend = () => {
          if (this._activeUtterance === utterance) {
            this._activeUtterance = null;
            this._stopSpeechDucking();
          }
        };

        this._activeUtterance = utterance;
        const estMs = Math.min(12000, Math.max(2200, Math.round((cleanText.length * 420) / Math.max(0.5, cfg.rate))));
        this._startSpeechDucking(estMs);

        // On iOS Safari WebKit, calling speak() immediately after cancel() can drop the utterance;
        // deferring by 45ms ONLY when cancelling active speech on iOS avoids the WebKit race cleanly.
        if (wasBusy && isIOSWebKit() && typeof setTimeout === 'function') {
          this._iosSpeakTimer = setTimeout(() => {
            this._iosSpeakTimer = null;
            if (this._activeUtterance === utterance && !chiptune.muted) {
              try {
                synth.speak(utterance);
              } catch {
                this._stopSpeechDucking();
              }
            }
          }, 45);
        } else {
          synth.speak(utterance);
        }

        const voiceName = cfg.voice.name || 'zh-HK';
        this.lastUtteranceMeta = {
          text: cleanText,
          character: cfg.character,
          gender: cfg.gender,
          voiceName,
          pitch: cfg.pitch,
          rate: cfg.rate,
          method: 'speech',
        };

        return {
          ok: true,
          method: 'speech',
          voice: voiceName,
          character: cfg.character,
          gender: cfg.gender,
          pitch: cfg.pitch,
          rate: cfg.rate,
        };
      } catch {
        // Fall through cleanly to pitch contour preview
      }
    }

    // Headless or non-Cantonese-voice fallback: play musical 6-tone pitch contour preview
    if (fallbackToTones) {
      this._playFallbackContour(resolvedTones, cfg.gender);
      this.lastUtteranceMeta = {
        text: cleanText,
        character: cfg.character,
        gender: cfg.gender,
        voiceName: null,
        pitch: cfg.pitch,
        rate: cfg.rate,
        method: 'contour',
      };
      return {
        ok: true,
        method: 'contour',
        voice: null,
        character: cfg.character,
        gender: cfg.gender,
        pitch: cfg.pitch,
        rate: cfg.rate,
      };
    }

    this.lastUtteranceMeta = {
      text: cleanText,
      character: cfg.character,
      gender: cfg.gender,
      voiceName: null,
      pitch: cfg.pitch,
      rate: cfg.rate,
      method: 'none',
    };
    return {
      ok: false,
      method: 'none',
      voice: null,
      character: cfg.character,
      gender: cfg.gender,
      pitch: cfg.pitch,
      rate: cfg.rate,
    };
  }

  _playFallbackContour(tones, gender = 'female') {
    const pitchScale = gender === 'male' ? 0.84 : 1.0;
    if (Array.isArray(tones) && tones.length > 0) {
      const slice = tones.slice(0, 8);
      this._startSpeechDucking(slice.length * 440 + 300);
      this.playWordTones(slice, { pitchScale });
    } else {
      // Gentle two-note warm preview when no tones array was passed
      this._startSpeechDucking(750);
      this.playToneContour(3, { duration: 0.2, startOffset: 0, pitchScale });
      this.playToneContour(1, { duration: 0.22, startOffset: 0.22, pitchScale });
    }
  }

  /**
   * Play an authentic Cantonese 5-level Chao pitch contour (tones 1–6) via Web Audio API.
   */
  playToneContour(toneNum, opts = {}) {
    if (!this.initialized) this.init();
    if (chiptune.muted || chiptune.sfxVol <= 0.001) return false;

    const num = Math.max(1, Math.min(6, Math.round(Number(toneNum) || 1)));
    const contour = TONE_CONTOURS[num] || TONE_CONTOURS[1];

    const ctx = chiptune.ensureContext();
    if (!ctx) return false;

    if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
      chiptune._unlockWithSilentBuffer(ctx);
      ctx.resume().then(() => {
        chiptune.isUnlocked = true;
        if (!chiptune.muted && chiptune.sfxVol > 0.001) {
          this._scheduleToneContour(ctx, num, contour, opts);
        }
      }).catch(() => {});
      return true;
    }
    if (ctx.state !== 'running') return false;

    return this._scheduleToneContour(ctx, num, contour, opts);
  }

  _scheduleToneContour(ctx, num, contour, opts = {}) {
    const duration = typeof opts.duration === 'number' ? Math.max(0.16, opts.duration) : 0.42;
    const startOffset = typeof opts.startOffset === 'number' ? Math.max(0, opts.startOffset) : 0;
    const scale =
      typeof opts.pitchScale === 'number' && opts.pitchScale > 0.5 && opts.pitchScale < 1.5
        ? opts.pitchScale
        : 1.0;

    const t0 = ctx.currentTime + 0.015 + startOffset;
    const tMid = t0 + duration * 0.42;
    const tGlideEnd = t0 + duration * 0.88;
    const tEnd = t0 + duration;

    // Warm vocal-like blend: sine fundamental + soft triangle warmth
    const oscSine = ctx.createOscillator();
    const oscTri = ctx.createOscillator();
    const triGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    oscSine.type = 'sine';
    oscTri.type = 'triangle';
    triGain.gain.setValueAtTime(0.22, t0);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1450, t0);

    const fStart = contour.start * scale;
    const fMid = contour.mid * scale;
    const fEnd = contour.end * scale;

    const schedulePitch = (param) => {
      param.setValueAtTime(fStart, t0);
      if (num === 2 || num === 5 || num === 4) {
        param.exponentialRampToValueAtTime(fMid, tMid);
        param.exponentialRampToValueAtTime(fEnd, tGlideEnd);
      } else {
        // Level tones (1: 55, 3: 33, 6: 22) hold rock-steady pitch
        param.setValueAtTime(fStart, tGlideEnd);
      }
    };

    schedulePitch(oscSine.frequency);
    schedulePitch(oscTri.frequency);

    const attack = 0.028;
    const peakGain = 0.26;
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.linearRampToValueAtTime(peakGain, t0 + attack);
    env.gain.setValueAtTime(peakGain * 0.9, Math.max(t0 + attack + 0.01, tGlideEnd));
    env.gain.exponentialRampToValueAtTime(0.0001, tEnd);

    oscSine.connect(filter);
    oscTri.connect(triGain);
    triGain.connect(filter);
    filter.connect(env);
    env.connect(chiptune.sfxGain);

    oscSine.start(t0);
    oscTri.start(t0);
    oscSine.stop(tEnd + 0.02);
    oscTri.stop(tEnd + 0.02);
    oscSine.onended = () => {
      for (const n of [oscSine, oscTri, triGain, filter, env]) {
        if (n && typeof n.disconnect === 'function') {
          try { n.disconnect(); } catch {}
        }
      }
    };

    return true;
  }

  /**
   * Play a sequence of Cantonese tone contours for a multi-syllable word or phrase.
   * Accepts an array of tone numbers (e.g. [5, 2]) OR a Jyutping string (e.g. 'nei5 hou2').
   */
  playWordTones(tones, opts = {}) {
    if (!this.initialized) this.init();
    const toneList = Array.isArray(tones)
      ? tones
      : typeof tones === 'string'
        ? extractTonesFromJyutping(tones)
        : [];

    if (toneList.length === 0) return false;

    const duration = typeof opts.duration === 'number' ? opts.duration : 0.34;
    const gap = typeof opts.gap === 'number' ? opts.gap : 0.085;
    const pitchScale = typeof opts.pitchScale === 'number' ? opts.pitchScale : 1.0;
    let played = false;

    toneList.forEach((toneNum, idx) => {
      const ok = this.playToneContour(toneNum, {
        duration,
        startOffset: idx * (duration + gap),
        pitchScale,
      });
      if (ok) played = true;
    });

    return played;
  }

  playSfx(name) {
    if (!this.initialized) this.init();
    chiptune.playSfx(name);
  }

  playBgm(trackName) {
    if (!this.initialized) this.init();
    return chiptune.playBgm(trackName);
  }

  stopBgm() {
    chiptune.stopBgm();
  }

  setMuted(bool) {
    const muted = Boolean(bool);
    chiptune.setMuted(muted);
    if (muted) {
      this.stopSpeaking();
    }
  }

  setVolumes(opts = {}) {
    const bgm = typeof opts.bgm === 'number' ? opts.bgm : opts.bgmVol;
    const sfx = typeof opts.sfx === 'number' ? opts.sfx : opts.sfxVol;
    chiptune.setVolumes({ bgm, sfx });

    if (typeof opts.voiceRate === 'number' && !Number.isNaN(opts.voiceRate)) {
      this.voiceRate = Math.max(0.5, Math.min(1.5, opts.voiceRate));
    }
    if (typeof opts.studyVoice === 'string') {
      this.setStudyVoice(opts.studyVoice);
    }
  }

  getState() {
    return {
      initialized: this.initialized,
      unlocked: chiptune.isUnlocked,
      muted: chiptune.muted,
      ducking: chiptune.ducking,
      bgmVol: chiptune.bgmVol,
      sfxVol: chiptune.sfxVol,
      voiceRate: this.voiceRate,
      studyVoice: this.studyVoice,
      currentBgm: chiptune.currentTrackKey || chiptune.desiredTrackKey,
      hasCantoneseVoice: this.hasCantoneseVoice(),
      voiceName: this.cantoneseVoice ? this.cantoneseVoice.name : null,
      voicesInfo: this.getAvailableVoicesInfo(),
      lastUtteranceMeta: this.lastUtteranceMeta,
    };
  }
}

export const audioEngine = new AudioEngine();
export default audioEngine;
