// Guangzhou Cantonese Audio, Speech Synthesis & 6-Tone Pitch Contour Engine for CantoTabi (粵旅)
// Zero external dependencies; resilient across macOS Safari/Chrome (Sinji), Windows/Edge, mobile, and headless browsers.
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

// Preferred Cantonese TTS voices in priority order (macOS, Windows, ChromeOS, iOS, Android)
const PREFERRED_VOICE_NAMES = [
  'sinji',
  'hiumaan',
  'hiugaai',
  'wanlung',
  'tracy',
  'danny',
  'siuling',
  'cantonese',
];

export function extractTonesFromJyutping(jyutping) {
  if (!jyutping || typeof jyutping !== 'string') return [];
  const matches = jyutping.match(/[1-6]/g);
  if (!matches) return [];
  return matches.map((d) => parseInt(d, 10));
}

function scoreCantoneseVoice(voice) {
  if (!voice) return -1;
  const lang = String(voice.lang || '').toLowerCase();
  const name = String(voice.name || '').toLowerCase();
  const uri = String(voice.voiceURI || '').toLowerCase();

  const isCantoneseLocale =
    lang === 'zh-hk' ||
    lang === 'zh_hk' ||
    lang.startsWith('zh-hk') ||
    lang.startsWith('zh_hk') ||
    lang === 'yue' ||
    lang.startsWith('yue-') ||
    lang.startsWith('yue_') ||
    lang.includes('yue-hant') ||
    lang.includes('zh-yue');

  const nameLooksCantonese =
    name.includes('cantonese') ||
    name.includes('粵') ||
    name.includes('粤') ||
    name.includes('sinji') ||
    name.includes('hiumaan') ||
    name.includes('hiugaai') ||
    name.includes('wanlung') ||
    uri.includes('zh-hk') ||
    uri.includes('zh_hk') ||
    uri.includes('yue');

  // Never mis-select Mandarin (zh-CN / zh-TW) as Cantonese
  if (!isCantoneseLocale && !nameLooksCantonese) return -1;

  let score = isCantoneseLocale ? 100 : 60;

  for (let i = 0; i < PREFERRED_VOICE_NAMES.length; i++) {
    if (name.includes(PREFERRED_VOICE_NAMES[i])) {
      score += 50 - i * 3;
      break;
    }
  }

  // Prefer higher quality / enhanced / natural voices when multiple Cantonese voices exist
  if (name.includes('enhanced') || name.includes('premium') || name.includes('natural')) {
    score += 15;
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
    this.cantoneseVoice = null;
    this.voicesLoaded = false;
    this._voicesBound = false;
    this._activeUtterance = null;
  }

  init() {
    if (this.initialized) {
      this._refreshVoices();
      return this;
    }
    this.initialized = true;

    chiptune.bindAutoUnlock();
    this._bindVoicesListener();
    this._refreshVoices();

    return this;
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
      return null;
    }

    try {
      const voices = window.speechSynthesis.getVoices();
      if (!Array.isArray(voices) || voices.length === 0) {
        return this.cantoneseVoice;
      }
      this.voicesLoaded = true;

      let bestVoice = null;
      let bestScore = -1;
      for (const v of voices) {
        const s = scoreCantoneseVoice(v);
        if (s > bestScore) {
          bestScore = s;
          bestVoice = v;
        }
      }
      this.cantoneseVoice = bestVoice;
      return bestVoice;
    } catch {
      this.cantoneseVoice = null;
      return null;
    }
  }

  hasCantoneseVoice() {
    if (!this.cantoneseVoice) {
      this._refreshVoices();
    }
    return Boolean(this.cantoneseVoice);
  }

  stopSpeaking() {
    this._activeUtterance = null;
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
  }

  /**
   * Speak Cantonese text using Web Speech API (prioritizing zh-HK / yue voices like Sinji).
   * Cleanly falls back to musical 6-tone pitch contour preview when no Cantonese voice exists.
   */
  speakCantonese(text, opts = {}) {
    if (!this.initialized) this.init();

    const {
      rate,
      tones,
      jyutping,
      slow = false,
      fallbackToTones = true,
    } = opts || {};

    if (chiptune.muted) {
      return { ok: true, method: 'muted', voice: this.cantoneseVoice?.name || null };
    }

    const cleanText = typeof text === 'string' ? text.trim() : '';
    const resolvedTones = Array.isArray(tones) && tones.length > 0
      ? tones
      : extractTonesFromJyutping(jyutping);

    const voice = this._refreshVoices();
    const canSpeak =
      Boolean(cleanText) &&
      Boolean(voice) &&
      typeof window !== 'undefined' &&
      Boolean(window.speechSynthesis) &&
      typeof window.SpeechSynthesisUtterance === 'function';

    if (canSpeak) {
      try {
        const synth = window.speechSynthesis;
        synth.cancel();

        const utterance = new window.SpeechSynthesisUtterance(cleanText);
        utterance.voice = voice;
        utterance.lang = voice.lang || 'zh-HK';

        const baseRate = typeof rate === 'number' && !Number.isNaN(rate) ? rate : this.voiceRate;
        const effectiveRate = slow ? Math.max(0.55, baseRate * 0.72) : baseRate;
        utterance.rate = Math.max(0.5, Math.min(1.6, effectiveRate));
        utterance.pitch = 1.0;
        utterance.volume = Math.max(0.25, Math.min(1, chiptune.sfxVol));

        utterance.onerror = () => {
          if (this._activeUtterance === utterance) {
            this._activeUtterance = null;
          }
          if (fallbackToTones && !chiptune.muted) {
            this._playFallbackContour(resolvedTones);
          }
        };
        utterance.onend = () => {
          if (this._activeUtterance === utterance) {
            this._activeUtterance = null;
          }
        };

        this._activeUtterance = utterance;
        synth.speak(utterance);

        return { ok: true, method: 'speech', voice: voice.name || 'zh-HK' };
      } catch {
        // Fall through cleanly to pitch contour preview
      }
    }

    // Headless or non-Cantonese-voice fallback: play musical 6-tone pitch contour preview
    if (fallbackToTones) {
      this._playFallbackContour(resolvedTones);
      return { ok: true, method: 'contour', voice: null };
    }

    return { ok: false, method: 'none', voice: null };
  }

  _playFallbackContour(tones) {
    if (Array.isArray(tones) && tones.length > 0) {
      this.playWordTones(tones.slice(0, 8));
    } else {
      // Gentle two-note warm preview when no tones array was passed
      this.playToneContour(3, { duration: 0.2, startOffset: 0 });
      this.playToneContour(1, { duration: 0.22, startOffset: 0.22 });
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

    if (ctx.state === 'suspended') {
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

    const schedulePitch = (param) => {
      param.setValueAtTime(contour.start, t0);
      if (num === 2 || num === 5) {
        // Rising Cantonese tones dip/hold briefly before sweeping up cleanly
        param.exponentialRampToValueAtTime(contour.mid, tMid);
        param.exponentialRampToValueAtTime(contour.end, tGlideEnd);
      } else if (num === 4) {
        // Tone 4 (21) falls smoothly from low to lowest
        param.exponentialRampToValueAtTime(contour.mid, tMid);
        param.exponentialRampToValueAtTime(contour.end, tGlideEnd);
      } else {
        // Level tones (1: 55, 3: 33, 6: 22) hold rock-steady pitch
        param.setValueAtTime(contour.start, tGlideEnd);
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
    let played = false;

    toneList.forEach((toneNum, idx) => {
      const ok = this.playToneContour(toneNum, {
        duration,
        startOffset: idx * (duration + gap),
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
  }

  getState() {
    return {
      initialized: this.initialized,
      unlocked: chiptune.isUnlocked,
      muted: chiptune.muted,
      bgmVol: chiptune.bgmVol,
      sfxVol: chiptune.sfxVol,
      voiceRate: this.voiceRate,
      currentBgm: chiptune.currentTrackKey || chiptune.desiredTrackKey,
      hasCantoneseVoice: this.hasCantoneseVoice(),
      voiceName: this.cantoneseVoice ? this.cantoneseVoice.name : null,
    };
  }
}

export const audioEngine = new AudioEngine();
export default audioEngine;
