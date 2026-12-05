// Pure Web Audio API Lush GBA/SNES JRPG + Guangdong Music (廣東音樂 / Lingnan) Synthesizer
// Features: Master warmth & stereo delay-reverb space bus, DynamicsCompressor,
// Guzheng (古箏), Yangqin (揚琴), Dizi/Gaohu (笛子/高胡 with delayed vibrato & legato),
// Warm Rhodes/GBA Electric Piano & Pad chords, Smooth Bass, and Cantonese Woodblock (木魚) percussion.

import { DEFAULT_SETTINGS } from '../contracts.js';

const NOTE_SEMITONES = {
  C: 0,
  'C#': 1,
  Db: 1,
  D: 2,
  'D#': 3,
  Eb: 3,
  E: 4,
  F: 5,
  'F#': 6,
  Gb: 6,
  G: 7,
  'G#': 8,
  Ab: 8,
  A: 9,
  'A#': 10,
  Bb: 10,
  B: 11,
};

function noteToFreq(note) {
  if (!note || note === '-' || note === '.') return 0;
  const match = /^([A-G][#b]?)(-?\d)$/.exec(note.trim());
  if (!match) return 0;
  const semi = NOTE_SEMITONES[match[1]];
  const octave = parseInt(match[2], 10);
  const midi = (octave + 1) * 12 + semi;
  return 440 * Math.pow(2, (midi - 69) / 12);
}

/**
 * Parse a step token like 'G5:3' or 'G3+B3+D4+E4:8' into { freqs: number[], steps: number }.
 */
function parseStepToken(token) {
  if (!token || token === '.' || token === '-') return null;
  const [pitchPart, durPart] = String(token).split(':');
  const steps = durPart ? Math.max(0.5, parseFloat(durPart) || 1) : 1;
  const freqs = pitchPart
    .split('+')
    .map((n) => noteToFreq(n))
    .filter((f) => f > 0);
  if (freqs.length === 0) return null;
  return { freqs, steps };
}

// Track aliases allow passing either thematic track names or Guangzhou MAP_IDS directly
export const TRACK_ALIASES = {
  title: 'title',
  harbour: 'harbour',
  harbor: 'harbour',
  river: 'harbour',
  pearl_river: 'harbour',
  shamian_pier: 'harbour',
  market: 'market',
  qilou: 'market',
  shangxiajiu: 'market',
  metro: 'metro',
  subway: 'metro',
  guangzhou_metro: 'metro',
  teahouse: 'teahouse',
  bistro: 'teahouse',
  sai_kwan_bistro: 'teahouse',
  liwan_teahouse: 'teahouse',
  peak: 'peak',
  hill: 'peak',
  yuexiu_park: 'peak',
  baiyun_mountain: 'peak',
  ancient: 'ancient',
  heritage: 'ancient',
  beijing_road: 'ancient',
  chen_clan: 'ancient',
  canal: 'canal',
  water: 'canal',
  lychee_bay: 'canal',
  herbal_alley: 'canal',
  finale: 'finale',
  tower: 'finale',
  celebration: 'finale',
  canton_tower: 'finale',
  minigame: 'minigame',
  arcade: 'minigame',
  sai_kwan_rush: 'minigame',
  tone_dash: 'minigame',
};

// =============================================================================
// 64-Step (and 48-Step Waltz) A/B Lingnan & GBA-JRPG Compositions
// =============================================================================
const TRACKS = {
  // 1. TITLE — Pearl River Night Cruise (珠江夜遊 · inspired by 彩雲追月 Colorful Clouds Chasing the Moon)
  // Key: G major pentatonic (G A B D E), 96 BPM, 64 eighth-note steps (8 bars: Section A + soaring Section B)
  title: {
    bpm: 96,
    stepsPerBeat: 2,
    leadInst: 'dizi',
    leadGain: 0.21,
    pluckInst: 'guzheng',
    pluckGain: 0.17,
    chordInst: 'pad',
    chordGain: 0.13,
    bassGain: 0.19,
    percGain: 0.55,
    lead: [
      // Section A (bars 1-4): gentle lyrical rise over Pearl River moonlight
      'D5:2', '.', 'E5:1', 'G5:2', '.', 'A5:1', 'G5:2', '.',
      'E5:1', 'D5:1', 'B4:2', '.', 'D5:4', '.', '.', '.',
      'G5:2', '.', 'A5:1', 'B5:2', '.', 'A5:1', 'G5:2', '.',
      'E5:2', '.', 'G5:1', 'E5:1', 'D5:4', '.', '.', '.',
      // Section B (bars 5-8): soaring emotional lift & warm return home
      'B5:2', '.', 'D6:2', '.', 'B5:1', 'A5:1', 'G5:2', '.',
      'A5:2', '.', 'G5:1', 'E5:1', 'D5:3', '.', '.', 'E5:1',
      'G5:2', '.', 'A5:1', 'B5:1', 'A5:2', '.', 'G5:1', 'E5:1',
      'D5:2', '.', 'E5:2', '.', 'G5:4', '.', '.', '.',
    ],
    pluck: [
      // Flowing guzheng arpeggios & harp rolls
      'G3+D4+G4:2', '.', 'B4:1', 'D5:1', 'E4+B4:2', '.', 'G4:1', 'B4:1',
      'C4+G4:2', '.', 'E4:1', 'G4:1', 'D4+A4:2', '.', 'F#4:1', 'A4:1',
      'G3+D4:2', '.', 'B4:1', 'D5:1', 'E4+B4:2', '.', 'G4:1', 'D5:1',
      'C4+G4:2', '.', 'E4:1', 'A4:1', 'D4+A4+D5:2', '.', 'A4:1', 'F#4:1',
      // Section B shimmer
      'C4+E4+G4:2', '.', 'B4:1', 'E5:1', 'G3+D4+G4:2', '.', 'B4:1', 'D5:1',
      'A3+E4+A4:2', '.', 'C5:1', 'E5:1', 'D4+A4:2', '.', 'F#4:1', 'A4:1',
      'E4+B4:2', '.', 'G4:1', 'D5:1', 'C4+G4:2', '.', 'E4:1', 'B4:1',
      'A3+E4:2', '.', 'D4+A4:2', '.', 'G3+B3+D4+G4:4', '.', '.', '.',
    ],
    chords: [
      'G3+B3+D4+E4:4', '.', '.', '.', 'E3+G3+B3+D4:4', '.', '.', '.',
      'C3+E3+G3+A3:4', '.', '.', '.', 'D3+F#3+A3+D4:4', '.', '.', '.',
      'G3+B3+D4+E4:4', '.', '.', '.', 'E3+G3+B3+D4:4', '.', '.', '.',
      'C3+E3+G3+B3:4', '.', '.', '.', 'D3+F#3+A3+C4:4', '.', '.', '.',
      'C3+E3+G3+B3:4', '.', '.', '.', 'G3+B3+D4+G4:4', '.', '.', '.',
      'A3+C4+E4+G4:4', '.', '.', '.', 'D3+F#3+A3+D4:4', '.', '.', '.',
      'E3+G3+B3+D4:4', '.', '.', '.', 'C3+E3+G3+A3:4', '.', '.', '.',
      'A3+C4+E4:2', '.', 'D3+F#3+A3:2', '.', 'G3+B3+D4+E4:4', '.', '.', '.',
    ],
    bass: [
      'G2:3', '.', '.', 'D2:1', 'E2:3', '.', '.', 'B2:1',
      'C3:3', '.', '.', 'G2:1', 'D3:3', '.', '.', 'A2:1',
      'G2:3', '.', '.', 'B2:1', 'E2:3', '.', '.', 'G2:1',
      'C3:3', '.', '.', 'E2:1', 'D2:3', '.', '.', 'A2:1',
      'C3:3', '.', '.', 'G2:1', 'G2:3', '.', '.', 'D2:1',
      'A2:3', '.', '.', 'E2:1', 'D2:3', '.', '.', 'A2:1',
      'E2:3', '.', '.', 'B2:1', 'C3:3', '.', '.', 'G2:1',
      'A2:2', '.', 'D2:2', '.', 'G2:4', '.', '.', '.',
    ],
    perc: [
      'C', '.', '.', '.', 'W', '.', '.', 'H',
      'K', '.', '.', 'H', 'w', '.', '.', '.',
      'K', '.', '.', 'H', 'W', '.', '.', 'H',
      'K', '.', 'H', '.', 'w', '.', 'H', '.',
      'C', '.', '.', 'H', 'W', '.', '.', 'H',
      'K', '.', '.', 'H', 'w', '.', 'H', '.',
      'K', '.', '.', 'H', 'W', '.', '.', 'H',
      'K', '.', 'W', '.', 'C', '.', '.', '.',
    ],
  },

  // 2. HARBOUR (shamian_pier) — Shamian Island Pearl River Promenade (沙面晨風)
  // Key: C major pentatonic (C D E G A), 110 BPM, 64 eighth-note steps (bright sunny JRPG town theme)
  harbour: {
    bpm: 110,
    stepsPerBeat: 2,
    leadInst: 'dizi',
    leadGain: 0.2,
    pluckInst: 'yangqin',
    pluckGain: 0.14,
    chordInst: 'epiano',
    chordGain: 0.13,
    bassGain: 0.2,
    percGain: 0.72,
    lead: [
      // Section A: breezy harbourfront walk beneath banyan trees
      'E5:1', 'G5:1', 'A5:2', '.', 'G5:1', 'E5:1', 'D5:1', 'C5:1',
      'D5:1', 'E5:1', 'G5:2', '.', 'E5:3', '.', '.', '.',
      'A5:2', '.', 'G5:1', 'E5:1', 'D5:1', 'E5:1', 'G5:1', 'A5:1',
      'G5:1', 'E5:1', 'D5:1', 'E5:1', 'C5:3', '.', '.', '.',
      // Section B: sunny harbour vista & river breeze
      'C6:2', '.', 'A5:1', 'G5:1', 'A5:2', '.', 'G5:1', 'E5:1',
      'D5:2', '.', 'E5:1', 'G5:1', 'A5:3', '.', '.', '.',
      'G5:1', 'A5:1', 'C6:2', '.', 'A5:1', 'G5:1', 'E5:1', 'D5:1',
      'E5:2', '.', 'G5:1', 'D5:1', 'C5:4', '.', '.', '.',
    ],
    pluck: [
      '.', 'G4:1', 'C5:1', 'E5:1', '.', 'E4:1', 'A4:1', 'C5:1',
      '.', 'F4:1', 'A4:1', 'C5:1', '.', 'G4:1', 'B4:1', 'D5:1',
      '.', 'F4:1', 'A4:1', 'C5:1', '.', 'G4:1', 'B4:1', 'D5:1',
      '.', 'E4:1', 'G4:1', 'C5:1', 'G4:1', 'E4:1', 'C4:1', '.',
      // Section B yangqin counter-sparkles
      'F4:1', 'A4:1', 'C5:1', 'F5:1', 'E4:1', 'G4:1', 'C5:1', 'E5:1',
      'D4:1', 'F4:1', 'A4:1', 'D5:1', 'G4:1', 'B4:1', 'D5:1', 'G5:1',
      'E4:1', 'G4:1', 'B4:1', 'E5:1', 'A4:1', 'C5:1', 'E5:1', 'A5:1',
      'F4:1', 'A4:1', 'G4:1', 'B4:1', 'C4+E4+G4+C5:3', '.', '.', '.',
    ],
    chords: [
      'C3+E3+G3+A3:4', '.', '.', '.', 'A3+C4+E4+G4:4', '.', '.', '.',
      'F3+A3+C4+E4:4', '.', '.', '.', 'G3+B3+D4+F4:4', '.', '.', '.',
      'F3+A3+C4+G4:4', '.', '.', '.', 'G3+B3+D4+E4:4', '.', '.', '.',
      'E3+G3+C4+D4:4', '.', '.', '.', 'C3+E3+G3+A3:4', '.', '.', '.',
      'F3+A3+C4+E4:4', '.', '.', '.', 'E3+G3+C4+E4:4', '.', '.', '.',
      'D3+F3+A3+C4:4', '.', '.', '.', 'G3+B3+D4+E4:4', '.', '.', '.',
      'E3+G3+B3+D4:4', '.', '.', '.', 'A3+C4+E4+G4:4', '.', '.', '.',
      'F3+A3+C4:2', '.', 'G3+B3+D4:2', '.', 'C3+E3+G3+A3:4', '.', '.', '.',
    ],
    bass: [
      'C3:2', '.', 'G2:2', '.', 'A2:2', '.', 'E2:2', '.',
      'F2:2', '.', 'C3:2', '.', 'G2:2', '.', 'D3:2', '.',
      'F2:2', '.', 'A2:2', '.', 'G2:2', '.', 'B2:2', '.',
      'E2:2', '.', 'G2:2', '.', 'C3:2', '.', 'G2:2', '.',
      'F2:2', '.', 'C3:2', '.', 'E2:2', '.', 'C3:2', '.',
      'D2:2', '.', 'A2:2', '.', 'G2:2', '.', 'D2:2', '.',
      'E2:2', '.', 'B2:2', '.', 'A2:2', '.', 'E2:2', '.',
      'F2:2', '.', 'G2:2', '.', 'C3:3', '.', '.', 'G2:1',
    ],
    perc: [
      'K', '.', 'H', '.', 'B', '.', 'H', 'W',
      'K', '.', 'H', 'H', 'B', '.', 'H', '.',
      'K', '.', 'H', '.', 'B', '.', 'w', 'H',
      'K', '.', 'H', '.', 'B', 'H', 'W', '.',
      'C', '.', 'H', '.', 'B', '.', 'H', 'W',
      'K', '.', 'H', 'H', 'B', '.', 'w', '.',
      'K', '.', 'H', '.', 'B', '.', 'H', 'W',
      'K', '.', 'B', '.', 'K', 'W', 'w', '.',
    ],
  },

  // 3. TEAHOUSE (sai_kwan_bistro, liwan_teahouse) — Sai Kwan Morning Yum Cha Waltz (西關一盅兩件)
  // Key: F major pentatonic (F G A C D), 102 BPM, 48 eighth-note steps = 8 bars of cozy 3/4 waltz (6 steps/bar)
  teahouse: {
    bpm: 102,
    stepsPerBeat: 2,
    leadInst: 'yangqin',
    leadGain: 0.2,
    pluckInst: 'guzheng',
    pluckGain: 0.14,
    chordInst: 'epiano',
    chordGain: 0.14,
    bassGain: 0.18,
    percGain: 0.52,
    lead: [
      // Section A (bars 1-4 of 3/4): warm tea-house parlor melody
      'C5:2', '.', 'D5:1', 'F5:2', '.', 'D5:1',
      'C5:2', '.', 'A4:1', 'G4:2', '.', 'A4:1',
      'G4:1', 'A4:1', 'C5:2', '.', 'A4:1', 'G4:1',
      'F4:3', '.', '.', 'A4:2', '.', 'C5:1',
      // Section B (bars 5-8 of 3/4): cheerful dim sum cart lilt
      'D5:2', '.', 'F5:1', 'G5:2', '.', 'F5:1',
      'D5:2', '.', 'C5:1', 'A4:3', '.', '.',
      'G4:2', '.', 'A4:1', 'C5:2', '.', 'D5:1',
      'C5:2', '.', 'A4:1', 'F4:3', '.', '.',
    ],
    pluck: [
      '.', '.', 'A4:1', 'C5:1', 'F5:1', '.',
      '.', '.', 'F4:1', 'A4:1', 'D5:1', '.',
      '.', '.', 'G4:1', 'Bb4:1', 'D5:1', '.',
      '.', '.', 'A4:1', 'C5:1', 'F5:1', '.',
      // Section B guzheng sparkles
      'Bb3+F4+Bb4:2', '.', 'D5:1', 'F5:1', 'D5:1', '.',
      'A3+F4+A4:2', '.', 'C5:1', 'F5:1', 'C5:1', '.',
      'G3+D4+G4:2', '.', 'Bb4:1', 'C4+G4+C5:2', '.', '.',
      'F3+C4+F4:2', '.', 'A4:1', 'C5:2', '.', '.',
    ],
    chords: [
      '.', '.', 'F3+A3+C4+D4:2', '.', 'F3+A3+C4+D4:2', '.',
      '.', '.', 'D3+F3+A3+C4:2', '.', 'D3+F3+A3+C4:2', '.',
      '.', '.', 'G3+Bb3+D4+F4:2', '.', 'C3+E3+G3+Bb3:2', '.',
      '.', '.', 'F3+A3+C4+D4:2', '.', 'F3+A3+C4:2', '.',
      '.', '.', 'Bb3+D4+F4+G4:2', '.', 'Bb3+D4+F4+G4:2', '.',
      '.', '.', 'A3+C4+F4+G4:2', '.', 'D3+F3+A3+C4:2', '.',
      '.', '.', 'G3+Bb3+D4+F4:2', '.', 'C3+E3+G3+A3:2', '.',
      '.', '.', 'F3+A3+C4:2', '.', 'F3+A3+C4+D4:2', '.',
    ],
    bass: [
      'F2:2', '.', 'C3:2', '.', 'C3:2', '.',
      'D2:2', '.', 'A2:2', '.', 'A2:2', '.',
      'G2:2', '.', 'D3:2', '.', 'C3:2', '.',
      'F2:2', '.', 'C3:2', '.', 'F2:2', '.',
      'Bb2:2', '.', 'F2:2', '.', 'Bb2:2', '.',
      'A2:2', '.', 'F2:2', '.', 'D2:2', '.',
      'G2:2', '.', 'D2:2', '.', 'C2:2', '.',
      'F2:2', '.', 'C3:2', '.', 'F2:2', '.',
    ],
    perc: [
      'K', '.', 'W', '.', 'H', '.',
      'K', '.', 'w', '.', 'H', '.',
      'K', '.', 'W', '.', 'H', '.',
      'K', '.', 'w', '.', 'H', '.',
      'C', '.', 'W', '.', 'H', '.',
      'K', '.', 'w', '.', 'H', '.',
      'K', '.', 'W', '.', 'w', '.',
      'K', '.', 'H', '.', 'W', '.',
    ],
  },

  // 4. MARKET (shangxiajiu) — Shangxiajiu Qilou Street Festival (上下九騎樓)
  // Key: D major pentatonic (D E F# A B), 124 BPM, 64 eighth-note steps (catchy joyful Cantonese street groove)
  market: {
    bpm: 124,
    stepsPerBeat: 2,
    leadInst: 'yangqin',
    leadGain: 0.21,
    pluckInst: 'dizi',
    pluckGain: 0.14,
    chordInst: 'epiano',
    chordGain: 0.12,
    bassGain: 0.21,
    percGain: 0.8,
    lead: [
      // Section A: vibrant Qilou arcade festival bounce
      'D5:1', 'E5:1', 'F#5:1', 'A5:1', 'B5:2', '.', 'A5:1', 'F#5:1',
      'E5:1', 'F#5:1', 'A5:2', '.', 'F#5:1', 'E5:1', 'D5:2', '.',
      'B5:1', 'A5:1', 'F#5:1', 'E5:1', 'D5:1', 'E5:1', 'F#5:1', 'A5:1',
      'B5:2', '.', 'D6:1', 'B5:1', 'A5:3', '.', '.', '.',
      // Section B: playful call-and-response market chatter
      'D6:1', 'B5:1', 'A5:2', '.', 'B5:1', 'A5:1', 'F#5:2', '.',
      'E5:1', 'F#5:1', 'A5:1', 'B5:1', 'A5:2', '.', 'F#5:2', '.',
      'E5:1', 'D5:1', 'E5:1', 'F#5:1', 'A5:2', '.', 'B5:1', 'D6:1',
      'B5:1', 'A5:1', 'F#5:1', 'E5:1', 'D5:4', '.', '.', '.',
    ],
    pluck: [
      // Dizi answering flourishes between yangqin phrases
      '.', '.', '.', '.', 'F#5:2', '.', '.', '.',
      '.', '.', 'D5:2', '.', '.', '.', 'A4:2', '.',
      '.', '.', '.', '.', 'B4:2', '.', '.', '.',
      '.', '.', 'F#5:2', '.', 'E5:3', '.', '.', '.',
      'F#5:2', '.', '.', '.', 'D5:2', '.', '.', '.',
      '.', '.', '.', '.', 'E5:2', '.', 'D5:2', '.',
      'B4:2', '.', '.', '.', 'F#5:2', '.', '.', '.',
      'G5:2', '.', 'A5:2', '.', 'F#5:4', '.', '.', '.',
    ],
    chords: [
      'D3+F#3+A3+B3:2', '.', '.', '.', 'B3+D4+F#4+A4:2', '.', '.', '.',
      'G3+B3+D4+E4:2', '.', '.', '.', 'A3+C#4+E4+G4:2', '.', '.', '.',
      'G3+B3+D4+F#4:2', '.', '.', '.', 'D3+F#3+A3+E4:2', '.', '.', '.',
      'E3+G3+B3+D4:2', '.', '.', '.', 'A3+C#4+E4+B4:2', '.', '.', '.',
      'G3+B3+D4+F#4:2', '.', '.', '.', 'D3+F#3+A3+B3:2', '.', '.', '.',
      'E3+G3+B3+D4:2', '.', '.', '.', 'A3+C#4+E4+G4:2', '.', '.', '.',
      'B3+D4+F#4+A4:2', '.', '.', '.', 'G3+B3+D4+E4:2', '.', '.', '.',
      'A3+C#4+E4:2', '.', 'A3+E4+G4:2', '.', 'D3+F#3+A3+B3:4', '.', '.', '.',
    ],
    bass: [
      'D3:2', '.', 'D3:1', 'A2:1', 'B2:2', '.', 'B2:1', 'F#2:1',
      'G2:2', '.', 'G2:1', 'B2:1', 'A2:2', '.', 'E2:1', 'A2:1',
      'G2:1', 'G2:1', 'B2:2', '.', 'D3:1', 'D3:1', 'A2:2', '.',
      'E2:2', '.', 'G2:2', '.', 'A2:2', '.', 'A2:1', 'E2:1',
      'G2:2', '.', 'D3:1', 'G2:1', 'D3:2', '.', 'A2:1', 'D3:1',
      'E2:2', '.', 'B2:1', 'E2:1', 'A2:2', '.', 'E2:1', 'A2:1',
      'B2:2', '.', 'F#2:1', 'B2:1', 'G2:2', '.', 'D2:1', 'G2:1',
      'A2:2', '.', 'E2:2', '.', 'D3:3', '.', '.', 'A2:1',
    ],
    perc: [
      'K', 'H', 'W', 'H', 'K', 'H', 'B', 'w',
      'K', 'H', 'W', 'K', 'H', 'W', 'B', 'H',
      'K', 'H', 'W', 'H', 'K', 'w', 'B', 'H',
      'K', 'H', 'W', 'H', 'K', 'B', 'W', 'w',
      'C', 'H', 'W', 'H', 'K', 'H', 'B', 'w',
      'K', 'H', 'W', 'K', 'H', 'w', 'B', 'H',
      'K', 'H', 'W', 'H', 'K', 'K', 'B', 'w',
      'K', 'W', 'B', 'w', 'K', 'W', 'H', '.',
    ],
  },

  // 5. METRO (guangzhou_metro) — Guangzhou Metro Lo-Fi Chill-Hop Groove (羊城地鐵漫遊)
  // Key: A major / F# minor 7th chill pentatonic, 104 BPM, 64 eighth-note steps (sleek modern city RPG)
  metro: {
    bpm: 104,
    stepsPerBeat: 2,
    leadInst: 'dizi',
    leadGain: 0.19,
    pluckInst: 'yangqin',
    pluckGain: 0.11,
    chordInst: 'epiano',
    chordGain: 0.16,
    bassGain: 0.21,
    percGain: 0.75,
    lead: [
      // Section A: sleek mellow Rhodes & breezy flute transit melody
      'E5:2', '.', 'C#5:1', 'E5:1', 'F#5:2', '.', 'E5:2', '.',
      'B4:1', 'C#5:1', 'E5:2', '.', 'C#5:2', '.', 'A4:2', '.',
      'F#5:2', '.', 'E5:1', 'C#5:1', 'B4:2', '.', 'C#5:1', 'E5:1',
      'A5:2', '.', 'F#5:1', 'E5:1', 'C#5:4', '.', '.', '.',
      // Section B: smooth city skyline vista
      'B5:2', '.', 'A5:1', 'F#5:1', 'E5:2', '.', 'C#5:2', '.',
      'F#5:2', '.', 'E5:1', 'C#5:1', 'B4:4', '.', '.', '.',
      'C#5:1', 'E5:1', 'F#5:2', '.', 'A5:2', '.', 'F#5:1', 'E5:1',
      'C#5:2', '.', 'B4:2', '.', 'A4:4', '.', '.', '.',
    ],
    pluck: [
      '.', '.', '.', 'A4:1', '.', '.', 'C#5:1', 'E5:1',
      '.', '.', '.', 'F#4:1', '.', '.', 'A4:1', 'C#5:1',
      '.', '.', '.', 'A4:1', '.', '.', 'B4:1', 'E5:1',
      '.', '.', 'C#5:1', 'E5:1', 'A5:2', '.', '.', '.',
      '.', '.', '.', 'D5:1', '.', '.', 'F#5:1', 'A5:1',
      '.', '.', '.', 'C#5:1', '.', '.', 'E5:1', 'G#5:1',
      '.', '.', '.', 'A4:1', '.', '.', 'C#5:1', 'F#5:1',
      '.', '.', 'B4:1', 'E5:1', 'A4+C#5+E5:3', '.', '.', '.',
    ],
    chords: [
      'A3+C#4+E4+G#4:4', '.', '.', '.', 'F#3+A3+C#4+E4:4', '.', '.', '.',
      'D3+F#3+A3+C#4:4', '.', '.', '.', 'E3+G#3+B3+D4:4', '.', '.', '.',
      'D3+F#3+A3+C#4:4', '.', '.', '.', 'E3+G#3+B3+C#4:4', '.', '.', '.',
      'C#3+E3+G#3+B3:4', '.', '.', '.', 'F#3+A3+C#4+E4:4', '.', '.', '.',
      'D3+F#3+A3+C#4:4', '.', '.', '.', 'C#3+E3+G#3+B3:4', '.', '.', '.',
      'B3+D4+F#4+A4:4', '.', '.', '.', 'E3+G#3+B3+D4:4', '.', '.', '.',
      'D3+F#3+A3+C#4:4', '.', '.', '.', 'F#3+A3+C#4+E4:4', '.', '.', '.',
      'B3+D4+F#4:2', '.', 'E3+G#3+B3+D4:2', '.', 'A3+C#4+E4+G#4:4', '.', '.', '.',
    ],
    bass: [
      'A2:2', '.', 'E2:1', 'A2:1', 'F#2:2', '.', 'C#2:1', 'F#2:1',
      'D2:3', '.', '.', 'A2:1', 'E2:2', '.', 'B2:1', 'E2:1',
      'D2:2', '.', 'D2:1', 'F#2:1', 'E2:2', '.', 'E2:1', 'G#2:1',
      'C#2:2', '.', 'G#2:2', '.', 'F#2:3', '.', '.', 'C#2:1',
      'D2:2', '.', 'A2:2', '.', 'C#2:2', '.', 'G#2:2', '.',
      'B1:2', '.', 'F#2:2', '.', 'E2:2', '.', 'B2:2', '.',
      'D2:2', '.', 'A2:2', '.', 'F#2:2', '.', 'C#2:2', '.',
      'B1:2', '.', 'E2:2', '.', 'A2:4', '.', '.', '.',
    ],
    perc: [
      'K', '.', 'H', 'H', 'B', '.', 'H', '.',
      'K', 'H', 'H', '.', 'B', '.', 'H', 'H',
      'K', '.', 'H', 'H', 'B', '.', 'H', '.',
      'K', '.', 'H', 'K', 'B', '.', 'H', '.',
      'K', '.', 'H', 'H', 'B', '.', 'H', 'w',
      'K', 'H', 'H', '.', 'B', '.', 'H', 'H',
      'K', '.', 'H', 'H', 'B', '.', 'H', '.',
      'K', '.', 'B', '.', 'K', '.', 'H', '.',
    ],
  },

  // 6. PEAK (yuexiu_park) — Yuexiu Hill & Five Rams Heritage (越秀山 · 飲水思源)
  // Key: E minor / G major pentatonic (E G A B D), 84 BPM, 64 eighth-note steps (noble cinematic Lingnan heritage)
  peak: {
    bpm: 84,
    stepsPerBeat: 2,
    leadInst: 'dizi',
    leadGain: 0.22,
    pluckInst: 'guzheng',
    pluckGain: 0.19,
    chordInst: 'pad',
    chordGain: 0.14,
    bassGain: 0.18,
    percGain: 0.45,
    lead: [
      // Section A: serene Zhenhai Pavilion overlooking ancient Guangzhou
      'B4:2', '.', 'D5:1', 'E5:1', 'G5:3', '.', '.', 'E5:1',
      'D5:2', '.', 'B4:1', 'A4:1', 'B4:4', '.', '.', '.',
      'E5:2', '.', 'G5:1', 'A5:1', 'B5:3', '.', '.', 'A5:1',
      'G5:2', '.', 'E5:1', 'D5:1', 'E5:4', '.', '.', '.',
      // Section B: heartfelt 飲水思源 ("remember the source") soaring crest
      'B5:2', '.', 'D6:2', '.', 'B5:1', 'A5:1', 'G5:2', '.',
      'A5:2', '.', 'G5:1', 'E5:1', 'D5:4', '.', '.', '.',
      'E5:2', '.', 'G5:1', 'A5:1', 'B5:2', '.', 'A5:1', 'G5:1',
      'E5:2', '.', 'D5:1', 'B4:1', 'E5:4', '.', '.', '.',
    ],
    pluck: [
      // Expressive guzheng rolls & spacious harp cascades
      'E3+B3+E4+G4:2', '.', 'B4:1', 'E5:1', 'G3+D4+G4:2', '.', 'B4:1', 'D5:1',
      'D3+A3+D4+F#4:2', '.', 'A4:1', 'D5:1', 'E3+B3+E4:2', '.', 'G4:1', 'B4:1',
      'C3+G3+C4+E4:2', '.', 'G4:1', 'C5:1', 'D3+A3+D4:2', '.', 'F#4:1', 'A4:1',
      'B2+F#3+B3+D4:2', '.', 'F#4:1', 'B4:1', 'E3+B3+E4+G4:3', '.', '.', '.',
      // Section B expansive heritage arpeggios
      'G3+D4+G4+B4:2', '.', 'D5:1', 'G5:1', 'D3+A3+D4+F#4:2', '.', 'A4:1', 'D5:1',
      'C3+G3+C4+E4:2', '.', 'G4:1', 'E5:1', 'B2+F#3+B3+D4:2', '.', 'A4:1', 'F#4:1',
      'C3+G3+C4+E4:2', '.', 'B4:1', 'E5:1', 'D3+A3+D4+F#4:2', '.', 'A4:1', 'D5:1',
      'B2+F#3+B3:2', '.', 'D4+A4:2', '.', 'E3+B3+E4+G4+B4:4', '.', '.', '.',
    ],
    chords: [
      'E3+G3+B3+D4:4', '.', '.', '.', 'G3+B3+D4+E4:4', '.', '.', '.',
      'D3+F#3+A3+D4:4', '.', '.', '.', 'E3+G3+B3+E4:4', '.', '.', '.',
      'C3+E3+G3+B3:4', '.', '.', '.', 'D3+F#3+A3+D4:4', '.', '.', '.',
      'B2+D3+F#3+A3:4', '.', '.', '.', 'E3+G3+B3+D4:4', '.', '.', '.',
      'G3+B3+D4+G4:4', '.', '.', '.', 'D3+F#3+A3+D4:4', '.', '.', '.',
      'C3+E3+G3+B3:4', '.', '.', '.', 'B2+D3+F#3+A3:4', '.', '.', '.',
      'C3+E3+G3+D4:4', '.', '.', '.', 'D3+F#3+A3+D4:4', '.', '.', '.',
      'B2+D3+F#3+B3:4', '.', '.', '.', 'E3+G3+B3+E4:4', '.', '.', '.',
    ],
    bass: [
      'E2:4', '.', '.', '.', 'G2:4', '.', '.', '.',
      'D2:4', '.', '.', '.', 'E2:3', '.', '.', 'B1:1',
      'C2:4', '.', '.', '.', 'D2:4', '.', '.', '.',
      'B1:4', '.', '.', '.', 'E2:4', '.', '.', '.',
      'G2:4', '.', '.', '.', 'D2:4', '.', '.', '.',
      'C2:4', '.', '.', '.', 'B1:4', '.', '.', '.',
      'C2:4', '.', '.', '.', 'D2:4', '.', '.', '.',
      'B1:4', '.', '.', '.', 'E2:4', '.', '.', '.',
    ],
    perc: [
      'C', '.', '.', '.', '.', '.', 'W', '.',
      '.', '.', '.', '.', 'w', '.', '.', '.',
      'K', '.', '.', '.', '.', '.', 'W', '.',
      '.', '.', 'H', '.', 'K', '.', '.', '.',
      'C', '.', '.', '.', '.', '.', 'W', '.',
      '.', '.', '.', '.', 'w', '.', '.', '.',
      'K', '.', '.', '.', '.', '.', 'W', '.',
      '.', '.', 'w', '.', 'C', '.', '.', '.',
    ],
  },

  // 7. MINIGAME (sai_kwan_rush, tone_dash) — Dim Sum Arcade Jazz-Pentatonic Bop (點心衝刺)
  // Key: C major / A minor jazzy pentatonic, 136 BPM, 64 eighth-note steps (exciting, crisp, zero ear fatigue!)
  minigame: {
    bpm: 136,
    stepsPerBeat: 2,
    leadInst: 'yangqin',
    leadGain: 0.21,
    pluckInst: 'dizi',
    pluckGain: 0.14,
    chordInst: 'epiano',
    chordGain: 0.13,
    bassGain: 0.22,
    percGain: 0.82,
    lead: [
      // Section A: bouncy jazz-pentatonic arcade bop
      'C5:1', 'E5:1', 'G5:1', 'C6:1', 'A5:1', 'G5:1', 'E5:1', 'G5:1',
      'F5:1', 'A5:1', 'G5:1', 'E5:1', 'D5:1', 'E5:1', 'G5:2', '.',
      'C5:1', 'D5:1', 'E5:1', 'G5:1', 'A5:1', 'C6:1', 'D6:1', 'C6:1',
      'B5:1', 'A5:1', 'G5:1', 'E5:1', 'C5:2', '.', 'G5:2', '.',
      // Section B: upbeat dim sum kitchen rush turnaround
      'A5:1', 'C6:1', 'D6:1', 'C6:1', 'A5:1', 'G5:1', 'E5:2', '.',
      'F5:1', 'G5:1', 'A5:1', 'C6:1', 'G5:2', '.', 'E5:2', '.',
      'D5:1', 'E5:1', 'G5:1', 'A5:1', 'C6:1', 'A5:1', 'G5:1', 'E5:1',
      'D5:1', 'E5:1', 'G5:1', 'B5:1', 'C6:4', '.', '.', '.',
    ],
    pluck: [
      '.', '.', 'G5:2', '.', '.', '.', 'E5:2', '.',
      '.', '.', 'F5:2', '.', '.', '.', 'D5:2', '.',
      '.', '.', 'E5:2', '.', '.', '.', 'A5:2', '.',
      '.', '.', 'G5:2', '.', 'E5:2', '.', '.', '.',
      'C6:2', '.', '.', '.', 'A5:2', '.', '.', '.',
      'A5:2', '.', '.', '.', 'G5:2', '.', '.', '.',
      'F5:2', '.', '.', '.', 'E5:2', '.', '.', '.',
      'G5:2', '.', 'B5:2', '.', 'C6:3', '.', '.', '.',
    ],
    chords: [
      'C3+E3+G3+A3:2', '.', '.', '.', 'A3+C4+E4+G4:2', '.', '.', '.',
      'F3+A3+C4+E4:2', '.', '.', '.', 'G3+B3+D4+F4:2', '.', '.', '.',
      'C3+E3+G3+B3:2', '.', '.', '.', 'F3+A3+C4+G4:2', '.', '.', '.',
      'G3+B3+D4+E4:2', '.', '.', '.', 'C3+E3+G3+A3:2', '.', '.', '.',
      'A3+C4+E4+G4:2', '.', '.', '.', 'E3+G3+B3+D4:2', '.', '.', '.',
      'F3+A3+C4+E4:2', '.', '.', '.', 'C3+E3+G3+B3:2', '.', '.', '.',
      'D3+F3+A3+C4:2', '.', '.', '.', 'E3+G3+B3+D4:2', '.', '.', '.',
      'G3+B3+D4+F4:2', '.', 'G3+B3+D4+E4:2', '.', 'C3+E3+G3+A3:4', '.', '.', '.',
    ],
    bass: [
      'C3:1', 'C3:1', 'G2:1', 'C3:1', 'A2:1', 'A2:1', 'E2:1', 'A2:1',
      'F2:1', 'F2:1', 'C3:1', 'F2:1', 'G2:1', 'G2:1', 'D3:1', 'G2:1',
      'C3:1', 'C3:1', 'E2:1', 'G2:1', 'F2:1', 'F2:1', 'A2:1', 'C3:1',
      'G2:1', 'G2:1', 'B2:1', 'D3:1', 'C3:2', '.', 'G2:2', '.',
      'A2:1', 'A2:1', 'E2:1', 'A2:1', 'E2:1', 'E2:1', 'B2:1', 'E2:1',
      'F2:1', 'F2:1', 'C3:1', 'F2:1', 'C3:1', 'C3:1', 'G2:1', 'C3:1',
      'D2:1', 'D2:1', 'A2:1', 'D2:1', 'E2:1', 'E2:1', 'B2:1', 'E2:1',
      'G2:1', 'G2:1', 'D3:1', 'G2:1', 'C3:2', '.', 'G2:2', '.',
    ],
    perc: [
      'K', 'H', 'B', 'H', 'K', 'W', 'B', 'H',
      'K', 'H', 'B', 'H', 'K', 'K', 'B', 'w',
      'K', 'H', 'B', 'H', 'K', 'W', 'B', 'H',
      'K', 'B', 'W', 'H', 'B', 'w', 'K', 'H',
      'C', 'H', 'B', 'H', 'K', 'W', 'B', 'H',
      'K', 'H', 'B', 'H', 'K', 'w', 'B', 'H',
      'K', 'H', 'B', 'H', 'K', 'W', 'B', 'w',
      'K', 'W', 'B', 'w', 'K', 'B', 'C', '.',
    ],
  },

  // 8. ANCIENT (beijing_road, chen_clan) — Thousand-Year Lingnan Courtyard (千年古道 · 祠堂雅韻)
  // Key: D minor / F major pentatonic (D F G A C), 88 BPM, 64 eighth-note steps (contemplative guzheng & dizi)
  ancient: {
    bpm: 88,
    stepsPerBeat: 2,
    leadInst: 'dizi',
    leadGain: 0.21,
    pluckInst: 'guzheng',
    pluckGain: 0.19,
    chordInst: 'pad',
    chordGain: 0.13,
    bassGain: 0.18,
    percGain: 0.48,
    lead: [
      // Section A: dignified ancient stone path & carved ancestral halls
      'A4:2', '.', 'C5:1', 'D5:1', 'F5:3', '.', '.', 'D5:1',
      'C5:2', '.', 'A4:1', 'G4:1', 'A4:4', '.', '.', '.',
      'D5:2', '.', 'F5:1', 'G5:1', 'A5:3', '.', '.', 'G5:1',
      'F5:2', '.', 'D5:1', 'C5:1', 'D5:4', '.', '.', '.',
      // Section B: warm sunlight across Lingnan ceramic roof ridges (F major glow -> D return)
      'A5:2', '.', 'C6:2', '.', 'A5:1', 'G5:1', 'F5:2', '.',
      'G5:2', '.', 'F5:1', 'D5:1', 'C5:4', '.', '.', '.',
      'D5:2', '.', 'F5:1', 'G5:1', 'A5:2', '.', 'G5:1', 'F5:1',
      'D5:2', '.', 'C5:1', 'A4:1', 'D5:4', '.', '.', '.',
    ],
    pluck: [
      'D3+A3+D4+F4:2', '.', 'A4:1', 'D5:1', 'F3+C4+F4:2', '.', 'A4:1', 'C5:1',
      'C3+G3+C4+E4:2', '.', 'G4:1', 'C5:1', 'D3+A3+D4:2', '.', 'F4:1', 'A4:1',
      'Bb2+F3+Bb3+D4:2', '.', 'F4:1', 'Bb4:1', 'C3+G3+C4:2', '.', 'E4:1', 'G4:1',
      'A2+E3+A3+C4:2', '.', 'E4:1', 'A4:1', 'D3+A3+D4+F4:3', '.', '.', '.',
      // Section B silk-harp cascades
      'F3+C4+F4+A4:2', '.', 'C5:1', 'F5:1', 'C3+G3+C4+E4:2', '.', 'G4:1', 'C5:1',
      'Bb2+F3+Bb3+D4:2', '.', 'F4:1', 'D5:1', 'C3+G3+C4:2', '.', 'A4:1', 'G4:1',
      'Bb2+F3+Bb3+D4:2', '.', 'A4:1', 'D5:1', 'C3+G3+C4+E4:2', '.', 'G4:1', 'C5:1',
      'A2+E3+A3:2', '.', 'C4+G4:2', '.', 'D3+A3+D4+F4+A4:4', '.', '.', '.',
    ],
    chords: [
      'D3+F3+A3+C4:4', '.', '.', '.', 'F3+A3+C4+D4:4', '.', '.', '.',
      'C3+E3+G3+C4:4', '.', '.', '.', 'D3+F3+A3+D4:4', '.', '.', '.',
      'Bb2+D3+F3+A3:4', '.', '.', '.', 'C3+E3+G3+C4:4', '.', '.', '.',
      'A2+C3+E3+G3:4', '.', '.', '.', 'D3+F3+A3+C4:4', '.', '.', '.',
      'F3+A3+C4+D4:4', '.', '.', '.', 'C3+E3+G3+C4:4', '.', '.', '.',
      'Bb2+D3+F3+A3:4', '.', '.', '.', 'C3+E3+G3+A3:4', '.', '.', '.',
      'Bb2+D3+F3+C4:4', '.', '.', '.', 'C3+E3+G3+C4:4', '.', '.', '.',
      'A2+C3+E3+A3:4', '.', '.', '.', 'D3+F3+A3+D4:4', '.', '.', '.',
    ],
    bass: [
      'D2:4', '.', '.', '.', 'F2:4', '.', '.', '.',
      'C2:4', '.', '.', '.', 'D2:3', '.', '.', 'A1:1',
      'Bb1:4', '.', '.', '.', 'C2:4', '.', '.', '.',
      'A1:4', '.', '.', '.', 'D2:4', '.', '.', '.',
      'F2:4', '.', '.', '.', 'C2:4', '.', '.', '.',
      'Bb1:4', '.', '.', '.', 'C2:4', '.', '.', '.',
      'Bb1:4', '.', '.', '.', 'C2:4', '.', '.', '.',
      'A1:4', '.', '.', '.', 'D2:4', '.', '.', '.',
    ],
    perc: [
      'C', '.', '.', '.', 'W', '.', '.', '.',
      '.', '.', 'w', '.', 'K', '.', '.', '.',
      'K', '.', '.', '.', 'W', '.', '.', 'H',
      '.', '.', 'w', '.', 'K', '.', '.', '.',
      'C', '.', '.', '.', 'W', '.', '.', 'H',
      '.', '.', 'w', '.', 'K', '.', '.', '.',
      'K', '.', '.', '.', 'W', '.', '.', 'H',
      '.', '.', 'w', '.', 'C', '.', '.', '.',
    ],
  },

  // 9. CANAL (lychee_bay, herbal_alley) — Moonlit Lychee Bay Canal (平湖秋月 · 荔枝灣韻)
  // Key: Bb major / G minor pentatonic (Bb C D F G), 94 BPM, 64 eighth-note steps (serene water reflections)
  canal: {
    bpm: 94,
    stepsPerBeat: 2,
    leadInst: 'yangqin',
    leadGain: 0.2,
    pluckInst: 'guzheng',
    pluckGain: 0.16,
    chordInst: 'epiano',
    chordGain: 0.14,
    bassGain: 0.18,
    percGain: 0.5,
    lead: [
      // Section A: Autumn Moon Over the Calm Lake (平湖秋月)-inspired gliding arcs
      'F5:2', '.', 'G5:1', 'Bb5:1', 'C6:2', '.', 'Bb5:1', 'G5:1',
      'F5:2', '.', 'D5:1', 'C5:1', 'D5:4', '.', '.', '.',
      'G5:2', '.', 'F5:1', 'D5:1', 'C5:2', '.', 'D5:1', 'F5:1',
      'G5:2', '.', 'F5:2', '.', 'D5:4', '.', '.', '.',
      // Section B: lantern boat drifting beneath stone canal bridge & blooming flowers
      'Bb5:2', '.', 'C6:1', 'D6:1', 'C6:2', '.', 'Bb5:1', 'G5:1',
      'F5:2', '.', 'G5:1', 'Bb5:1', 'G5:4', '.', '.', '.',
      'F5:1', 'G5:1', 'Bb5:2', '.', 'G5:1', 'F5:1', 'D5:1', 'C5:1',
      'D5:2', '.', 'F5:2', '.', 'Bb4:4', '.', '.', '.',
    ],
    pluck: [
      'Bb3+F4+Bb4:2', '.', 'D5:1', 'F5:1', 'G3+D4+G4:2', '.', 'Bb4:1', 'D5:1',
      'Eb3+Bb3+Eb4:2', '.', 'G4:1', 'Bb4:1', 'F3+C4+F4:2', '.', 'A4:1', 'C5:1',
      'G3+D4+G4:2', '.', 'Bb4:1', 'D5:1', 'C3+G3+C4:2', '.', 'Eb4:1', 'G4:1',
      'Eb3+Bb3+Eb4:2', '.', 'F3+C4+F4:2', '.', 'Bb3+D4+F4+Bb4:3', '.', '.', '.',
      // Section B rippling canal water plucks
      'Eb3+Bb3+Eb4+G4:2', '.', 'Bb4:1', 'Eb5:1', 'Bb3+F4+Bb4:2', '.', 'D5:1', 'F5:1',
      'C3+G3+C4+Eb4:2', '.', 'G4:1', 'C5:1', 'G3+D4+G4:2', '.', 'Bb4:1', 'D5:1',
      'Eb3+Bb3+Eb4:2', '.', 'G4:1', 'Bb4:1', 'F3+C4+F4:2', '.', 'A4:1', 'C5:1',
      'G3+D4+G4:2', '.', 'F3+C4+F4:2', '.', 'Bb3+D4+F4+Bb4:4', '.', '.', '.',
    ],
    chords: [
      'Bb3+D4+F4+G4:4', '.', '.', '.', 'G3+Bb3+D4+F4:4', '.', '.', '.',
      'Eb3+G3+Bb3+D4:4', '.', '.', '.', 'F3+A3+C4+Eb4:4', '.', '.', '.',
      'G3+Bb3+D4+F4:4', '.', '.', '.', 'C3+Eb3+G3+Bb3:4', '.', '.', '.',
      'Eb3+G3+Bb3+C4:4', '.', '.', '.', 'Bb3+D4+F4+G4:4', '.', '.', '.',
      'Eb3+G3+Bb3+D4:4', '.', '.', '.', 'Bb3+D4+F4+G4:4', '.', '.', '.',
      'C3+Eb3+G3+Bb3:4', '.', '.', '.', 'G3+Bb3+D4+F4:4', '.', '.', '.',
      'Eb3+G3+Bb3+D4:4', '.', '.', '.', 'F3+A3+C4+G4:4', '.', '.', '.',
      'G3+Bb3+D4:2', '.', 'F3+A3+C4:2', '.', 'Bb3+D4+F4+G4:4', '.', '.', '.',
    ],
    bass: [
      'Bb2:3', '.', '.', 'F2:1', 'G2:3', '.', '.', 'D2:1',
      'Eb2:3', '.', '.', 'Bb2:1', 'F2:3', '.', '.', 'C2:1',
      'G2:3', '.', '.', 'D2:1', 'C2:3', '.', '.', 'G2:1',
      'Eb2:2', '.', 'F2:2', '.', 'Bb2:3', '.', '.', 'F2:1',
      'Eb2:3', '.', '.', 'Bb2:1', 'Bb2:3', '.', '.', 'F2:1',
      'C2:3', '.', '.', 'G2:1', 'G2:3', '.', '.', 'D2:1',
      'Eb2:3', '.', '.', 'Bb2:1', 'F2:3', '.', '.', 'C2:1',
      'G2:2', '.', 'F2:2', '.', 'Bb2:4', '.', '.', '.',
    ],
    perc: [
      'C', '.', 'H', '.', 'W', '.', 'H', '.',
      'K', '.', 'H', '.', 'w', '.', 'H', '.',
      'K', '.', 'H', '.', 'W', '.', 'H', '.',
      'K', '.', 'w', '.', 'B', '.', 'H', '.',
      'C', '.', 'H', '.', 'W', '.', 'H', 'w',
      'K', '.', 'H', '.', 'B', '.', 'H', '.',
      'K', '.', 'H', '.', 'W', '.', 'H', '.',
      'K', '.', 'w', '.', 'C', '.', '.', '.',
    ],
  },

  // 10. FINALE (canton_tower) — Canton Tower & Haixinsha Starlight Celebration (廣州塔星光慶典)
  // Key: G major pentatonic (G A B D E — radiant callback to Title Pearl River Night Cruise!), 114 BPM, 64 steps
  finale: {
    bpm: 114,
    stepsPerBeat: 2,
    leadInst: 'dizi',
    leadGain: 0.22,
    pluckInst: 'yangqin',
    pluckGain: 0.16,
    chordInst: 'pad',
    chordGain: 0.14,
    bassGain: 0.2,
    percGain: 0.72,
    lead: [
      // Section A: radiant starlight callback to Title theme with celebratory lift
      'D5:1', 'E5:1', 'G5:2', '.', 'A5:1', 'B5:1', 'D6:2', '.',
      'B5:1', 'A5:1', 'G5:2', '.', 'E5:2', '.', 'G5:2', '.',
      'A5:1', 'B5:1', 'D6:2', '.', 'E6:2', '.', 'D6:1', 'B5:1',
      'A5:2', '.', 'B5:1', 'A5:1', 'G5:4', '.', '.', '.',
      // Section B: triumphant Canton Tower rainbow skyline finale (飲水思源 pride!)
      'E6:2', '.', 'D6:1', 'B5:1', 'D6:2', '.', 'B5:1', 'A5:1',
      'G5:2', '.', 'A5:1', 'B5:1', 'D6:4', '.', '.', '.',
      'E6:1', 'D6:1', 'B5:1', 'A5:1', 'G5:2', '.', 'A5:1', 'B5:1',
      'D6:2', '.', 'B5:1', 'A5:1', 'G5:4', '.', '.', '.',
    ],
    pluck: [
      'G4:1', 'B4:1', 'D5:1', 'G5:1', 'E4:1', 'G4:1', 'B4:1', 'E5:1',
      'C4:1', 'E4:1', 'G4:1', 'C5:1', 'D4:1', 'F#4:1', 'A4:1', 'D5:1',
      'C4:1', 'E4:1', 'G4:1', 'B4:1', 'G4:1', 'B4:1', 'D5:1', 'G5:1',
      'A4:1', 'C5:1', 'D4:1', 'F#4:1', 'G4+B4+D5+G5:3', '.', '.', '.',
      // Section B sparkling rainbow river reflections
      'C4+E4+G4:2', '.', 'B4:1', 'E5:1', 'G3+B3+D4+G4:2', '.', 'B4:1', 'D5:1',
      'E4+G4+B4:2', '.', 'D5:1', 'G5:1', 'D4+F#4+A4+D5:3', '.', '.', '.',
      'C4+E4+G4:2', '.', 'G5:1', 'E5:1', 'G3+B3+D4:2', '.', 'D5:1', 'B4:1',
      'A3+C4+E4:2', '.', 'D4+F#4+A4:2', '.', 'G3+B3+D4+G4+B4:4', '.', '.', '.',
    ],
    chords: [
      'G3+B3+D4+E4:4', '.', '.', '.', 'E3+G3+B3+D4:4', '.', '.', '.',
      'C3+E3+G3+B3:4', '.', '.', '.', 'D3+F#3+A3+D4:4', '.', '.', '.',
      'C3+E3+G3+B3:4', '.', '.', '.', 'G3+B3+D4+G4:4', '.', '.', '.',
      'A3+C4+E4:2', '.', 'D3+F#3+A3:2', '.', 'G3+B3+D4+E4:4', '.', '.', '.',
      'C3+E3+G3+B3:4', '.', '.', '.', 'G3+B3+D4+G4:4', '.', '.', '.',
      'E3+G3+B3+D4:4', '.', '.', '.', 'D3+F#3+A3+D4:4', '.', '.', '.',
      'C3+E3+G3+B3:4', '.', '.', '.', 'G3+B3+D4+E4:4', '.', '.', '.',
      'A3+C4+E4:2', '.', 'D3+F#3+A3+C4:2', '.', 'G3+B3+D4+G4:4', '.', '.', '.',
    ],
    bass: [
      'G2:2', '.', 'D2:2', '.', 'E2:2', '.', 'B2:2', '.',
      'C3:2', '.', 'G2:2', '.', 'D3:2', '.', 'A2:2', '.',
      'C3:2', '.', 'E2:2', '.', 'G2:2', '.', 'B2:2', '.',
      'A2:2', '.', 'D2:2', '.', 'G2:3', '.', '.', 'D2:1',
      'C3:2', '.', 'G2:2', '.', 'G2:2', '.', 'D2:2', '.',
      'E2:2', '.', 'B2:2', '.', 'D3:2', '.', 'A2:2', '.',
      'C3:2', '.', 'G2:2', '.', 'G2:2', '.', 'B2:2', '.',
      'A2:2', '.', 'D2:2', '.', 'G2:4', '.', '.', '.',
    ],
    perc: [
      'C', '.', 'H', '.', 'B', '.', 'H', 'W',
      'K', '.', 'H', 'H', 'B', '.', 'w', '.',
      'K', '.', 'H', '.', 'B', '.', 'H', 'W',
      'K', '.', 'B', '.', 'K', 'W', 'C', '.',
      'C', '.', 'H', '.', 'B', '.', 'H', 'W',
      'K', '.', 'H', 'H', 'B', '.', 'w', 'H',
      'K', '.', 'H', '.', 'B', '.', 'H', 'W',
      'K', '.', 'W', 'w', 'C', '.', '.', '.',
    ],
  },
};

const SFX_ALIASES = {
  open: 'confirm',
  close: 'cancel',
  click: 'select',
  hover: 'select',
  cursor: 'select',
  win: 'quest',
  fanfare: 'quest',
  complete: 'quest',
  combo: 'correct',
  serve: 'confirm',
  toast: 'lesson',
  unlock: 'lesson',
  error: 'wrong',
  fail: 'wrong',
  door: 'warp',
  talk: 'blip',
};

export class ChiptuneEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.compressor = null;
    this.bgmGain = null;
    this.bgmWarmth = null;
    this.bgmDryBus = null;
    this.bgmWetSend = null;
    this.sfxGain = null;
    this.noiseBuffer = null;
    this._panBuses = null;
    this._trackBus = null;

    this.muted = Boolean(DEFAULT_SETTINGS.muted);
    this.bgmVol = typeof DEFAULT_SETTINGS.bgmVol === 'number' ? DEFAULT_SETTINGS.bgmVol : 0.18;
    this.sfxVol = typeof DEFAULT_SETTINGS.sfxVol === 'number' ? DEFAULT_SETTINGS.sfxVol : 0.7;
    this.ducking = false;

    this.currentTrackKey = null;
    this.desiredTrackKey = null;
    this.stepIndex = 0;
    this.nextStepTime = 0;
    this.schedulerTimer = null;
    this.unlockBound = false;
    this.isUnlocked = false;
    this._prevLeadFreq = 0;
    this._lastLeadEndTime = 0;
  }

  /**
   * Lazily initialize AudioContext, master warmth filter, stereo space delay bus,
   * and DynamicsCompressor. Safe in headless or minimal-mock environments.
   */
  ensureContext() {
    if (this.ctx) return this.ctx;
    if (typeof window === 'undefined') return null;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    try {
      const ctx = new AudioCtx();
      this.ctx = ctx;

      this.masterGain = ctx.createGain();
      this.bgmGain = ctx.createGain();
      this.sfxGain = ctx.createGain();

      // Master safety compressor so lush chords + arpeggios + SFX never clip or sound harsh
      let masterDest = ctx.destination;
      if (typeof ctx.createDynamicsCompressor === 'function') {
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.setValueAtTime(-14, ctx.currentTime);
        comp.knee.setValueAtTime(18, ctx.currentTime);
        comp.ratio.setValueAtTime(4, ctx.currentTime);
        comp.attack.setValueAtTime(0.008, ctx.currentTime);
        comp.release.setValueAtTime(0.16, ctx.currentTime);
        comp.connect(ctx.destination);
        this.compressor = comp;
        masterDest = comp;
      }

      // Master BGM warmth low-pass filter (~4.1kHz keeps melodies silky & rich)
      this.bgmDryBus = ctx.createGain();
      this.bgmWetSend = ctx.createGain();
      this.bgmWarmth = ctx.createBiquadFilter();
      this.bgmWarmth.type = 'lowpass';
      this.bgmWarmth.frequency.setValueAtTime(4100, ctx.currentTime);
      if (this.bgmWarmth.Q && typeof this.bgmWarmth.Q.setValueAtTime === 'function') {
        this.bgmWarmth.Q.setValueAtTime(0.55, ctx.currentTime);
      }

      this.bgmDryBus.connect(this.bgmWarmth);
      this.bgmWarmth.connect(this.bgmGain);

      // Subtle stereo-feel dual feedback delay/reverb space bus (~18% wet)
      if (typeof ctx.createDelay === 'function') {
        this._buildSpaceBus(ctx);
      } else {
        this.bgmWetSend.gain.setValueAtTime(0, ctx.currentTime);
        this.bgmWetSend.connect(this.bgmGain);
      }

      this.bgmGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(masterDest);

      // Initialize exact starting gains before any automation to prevent first-frame pops
      const now = ctx.currentTime;
      this.masterGain.gain.setValueAtTime(this.muted ? 0 : 1, now);
      this.bgmGain.gain.setValueAtTime(this._computeBgmGain(), now);
      this.sfxGain.gain.setValueAtTime(this._computeSfxGain(), now);

      this._createTrackBus();
      this._createNoiseBuffer();

      if (ctx.state === 'running') {
        this.isUnlocked = true;
      }
      return ctx;
    } catch {
      this.ctx = null;
      return null;
    }
  }

  _buildSpaceBus(ctx) {
    const now = ctx.currentTime;
    const delayL = ctx.createDelay(1.0);
    const delayR = ctx.createDelay(1.0);
    delayL.delayTime.setValueAtTime(0.225, now);
    delayR.delayTime.setValueAtTime(0.345, now);

    const dampL = ctx.createBiquadFilter();
    const dampR = ctx.createBiquadFilter();
    dampL.type = 'lowpass';
    dampR.type = 'lowpass';
    dampL.frequency.setValueAtTime(2150, now);
    dampR.frequency.setValueAtTime(1850, now);

    const fbL = ctx.createGain();
    const fbR = ctx.createGain();
    fbL.gain.setValueAtTime(0.27, now);
    fbR.gain.setValueAtTime(0.25, now);

    const wetOutL = ctx.createGain();
    const wetOutR = ctx.createGain();
    wetOutL.gain.setValueAtTime(0.18, now);
    wetOutR.gain.setValueAtTime(0.17, now);

    this.bgmWetSend.gain.setValueAtTime(1.0, now);
    this.bgmWetSend.connect(delayL);
    this.bgmWetSend.connect(delayR);

    delayL.connect(dampL);
    dampL.connect(fbL);
    fbL.connect(delayR); // Cross-feedback creates lush ping-pong concert hall bloom
    dampL.connect(wetOutL);

    delayR.connect(dampR);
    dampR.connect(fbR);
    fbR.connect(delayL);
    dampR.connect(wetOutR);

    if (typeof ctx.createStereoPanner === 'function') {
      const panL = ctx.createStereoPanner();
      const panR = ctx.createStereoPanner();
      panL.pan.setValueAtTime(-0.38, now);
      panR.pan.setValueAtTime(0.38, now);
      wetOutL.connect(panL);
      wetOutR.connect(panR);
      panL.connect(this.bgmGain);
      panR.connect(this.bgmGain);
    } else {
      wetOutL.connect(this.bgmGain);
      wetOutR.connect(this.bgmGain);
    }
  }

  _isContextInactive(ctx) {
    return !ctx || ctx.state === 'suspended' || ctx.state === 'interrupted';
  }

  _createTrackBus() {
    const ctx = this.ctx;
    if (!ctx || !this.bgmDryBus) return null;

    // Smoothly fade out & dispose previous track bus (zero clicks/pops on track switch!)
    const prevBus = this._trackBus;
    const prevPans = this._panBuses;
    if (prevBus) {
      const now = ctx.currentTime;
      try {
        prevBus.gain.cancelScheduledValues?.(now);
        prevBus.gain.setTargetAtTime(0.0001, now, 0.04);
      } catch {
        // Ignore on minimal mocks
      }
      if (typeof setTimeout === 'function') {
        setTimeout(() => {
          try { prevBus.disconnect?.(); } catch {}
          if (Array.isArray(prevPans)) {
            for (const slot of prevPans) {
              try { slot.input.disconnect?.(); } catch {}
              try { slot.panner?.disconnect?.(); } catch {}
              try { slot.wetGain?.disconnect?.(); } catch {}
            }
          }
        }, 260);
      }
    }

    const now = ctx.currentTime;
    const trackBus = ctx.createGain();
    trackBus.gain.setValueAtTime(0.0001, now);
    trackBus.gain.setTargetAtTime(1.0, now, 0.055);
    trackBus.connect(this.bgmDryBus);

    // Pre-allocate 5 reusable stereo pan channels per track session (eliminates per-note StereoPannerNode GC)
    const panPositions = [-0.32, -0.14, 0, 0.14, 0.32];
    const hasPanner = typeof ctx.createStereoPanner === 'function';
    const panBuses = panPositions.map((pos) => {
      const input = ctx.createGain();
      let panner = null;
      let out = input;
      if (hasPanner && Math.abs(pos) > 0.01) {
        panner = ctx.createStereoPanner();
        panner.pan.setValueAtTime(pos, now);
        input.connect(panner);
        out = panner;
      }
      out.connect(trackBus);

      let wetGain = null;
      if (this.bgmWetSend) {
        wetGain = ctx.createGain();
        wetGain.gain.setValueAtTime(0.42, now);
        out.connect(wetGain);
        wetGain.connect(this.bgmWetSend);
      }
      return { pos, input, panner, wetGain };
    });

    this._trackBus = trackBus;
    this._panBuses = panBuses;
    return trackBus;
  }

  _autoDisconnect(sourceNode, nodes) {
    if (!sourceNode || !Array.isArray(nodes)) return;
    sourceNode.onended = () => {
      for (const n of nodes) {
        if (n && typeof n.disconnect === 'function') {
          try {
            n.disconnect();
          } catch {
            // Already disconnected
          }
        }
      }
    };
  }

  _unlockWithSilentBuffer(ctx) {
    if (!ctx || typeof ctx.createBuffer !== 'function' || typeof ctx.createBufferSource !== 'function') {
      return;
    }
    try {
      const silentBuf = ctx.createBuffer(1, 1, 22050);
      const src = ctx.createBufferSource();
      src.buffer = silentBuf;
      src.connect(ctx.destination);
      this._autoDisconnect(src, [src]);
      if (typeof src.start === 'function') {
        src.start(0);
      }
    } catch {
      // Safe no-op on restricted or minimal contexts
    }
  }

  /**
   * Synchronously unlock Web Audio on iOS Safari (silent 1-sample buffer + ctx.resume()).
   */
  unlock() {
    const ctx = this.ensureContext();
    if (!ctx) return false;

    if (this._isContextInactive(ctx)) {
      this._unlockWithSilentBuffer(ctx);
      if (typeof ctx.resume === 'function') {
        ctx.resume().then(() => {
          this.isUnlocked = true;
          this._applyVolumes();
          if (this.desiredTrackKey && !this.schedulerTimer && !this.muted) {
            this._startScheduler(this.desiredTrackKey);
          }
        }).catch(() => {});
      }
      return true;
    }

    if (ctx.state === 'running') {
      this.isUnlocked = true;
      if (this.desiredTrackKey && !this.schedulerTimer && !this.muted) {
        this._startScheduler(this.desiredTrackKey);
      }
      return true;
    }
    return false;
  }

  bindAutoUnlock() {
    if (this.unlockBound || typeof window === 'undefined') return;
    this.unlockBound = true;

    const handleGestureUnlock = () => {
      this.unlock();
    };

    const events = ['touchstart', 'touchend', 'pointerdown', 'keydown', 'click'];
    for (const evt of events) {
      window.addEventListener(evt, handleGestureUnlock, { passive: true });
    }

    // Pause scheduler cleanly on iOS/tab backgrounding (saves battery) and re-resume on return
    const handleVisibility = () => {
      if (typeof document !== 'undefined' && document.hidden) {
        if (this.schedulerTimer) {
          clearInterval(this.schedulerTimer);
          this.schedulerTimer = null;
        }
        return;
      }
      if (!this.ctx) return;
      if (this._isContextInactive(this.ctx)) {
        this.unlock();
      } else if (this.ctx.state === 'running' && this.desiredTrackKey && !this.schedulerTimer && !this.muted) {
        this._startScheduler(this.desiredTrackKey);
      }
    };

    if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
      document.addEventListener('visibilitychange', handleVisibility);
    }
    window.addEventListener('pageshow', handleVisibility, { passive: true });
  }

  _createNoiseBuffer() {
    if (!this.ctx) return;
    const sampleRate = this.ctx.sampleRate;
    const length = Math.floor(sampleRate * 0.35);
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
  }

  _computeBgmGain() {
    const clampedBgm = Math.max(0, Math.min(1, this.bgmVol));
    // Perceptual gain curve keeps BGM genuinely soft & cozy even at saved 35% and never blasts at 100%
    const baseBgm = Math.pow(clampedBgm, 1.3) * 0.34;
    return this.ducking ? baseBgm * 0.25 : baseBgm;
  }

  _computeSfxGain() {
    const clampedSfx = Math.max(0, Math.min(1, this.sfxVol));
    return Math.pow(clampedSfx, 1.15) * 0.72;
  }

  _applyVolumes() {
    if (!this.ctx || !this.masterGain || !this.bgmGain || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const masterTarget = this.muted ? 0 : 1;
    this.masterGain.gain.setTargetAtTime(masterTarget, now, 0.018);

    const bgmTarget = this._computeBgmGain();
    const bgmTau = this.ducking ? 0.04 : 0.16;
    this.bgmGain.gain.setTargetAtTime(bgmTarget, now, bgmTau);

    this.sfxGain.gain.setTargetAtTime(this._computeSfxGain(), now, 0.015);
  }

  setDucking(active) {
    const next = Boolean(active);
    if (this.ducking === next) return this.ducking;
    this.ducking = next;
    this._applyVolumes();
    return this.ducking;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    this._applyVolumes();
    if (!this.muted && this.desiredTrackKey && !this.schedulerTimer) {
      const ctx = this.ensureContext();
      if (ctx && ctx.state === 'running') {
        this._startScheduler(this.desiredTrackKey);
      }
    }
  }

  setVolumes({ bgm, sfx } = {}) {
    if (typeof bgm === 'number' && !Number.isNaN(bgm)) {
      this.bgmVol = Math.max(0, Math.min(1, bgm));
    }
    if (typeof sfx === 'number' && !Number.isNaN(sfx)) {
      this.sfxVol = Math.max(0, Math.min(1, sfx));
    }
    this._applyVolumes();
  }

  resolveTrackName(trackName) {
    if (!trackName || typeof trackName !== 'string') return 'harbour';
    const key = trackName.trim().toLowerCase();
    return TRACK_ALIASES[key] || (TRACKS[key] ? key : 'harbour');
  }

  playBgm(trackName) {
    const resolved = this.resolveTrackName(trackName);
    this.desiredTrackKey = resolved;

    // Avoid restarting if already smoothly playing this track
    if (this.currentTrackKey === resolved && this.schedulerTimer) {
      return resolved;
    }

    const ctx = this.ensureContext();
    if (!ctx) return resolved;

    if (this._isContextInactive(ctx)) {
      this._unlockWithSilentBuffer(ctx);
      ctx.resume().then(() => {
        this.isUnlocked = true;
        if (this.desiredTrackKey === resolved && !this.muted) {
          this._startScheduler(resolved);
        }
      }).catch(() => {});
      return resolved;
    }

    this.isUnlocked = true;
    this._startScheduler(resolved);
    return resolved;
  }

  stopBgm() {
    this.desiredTrackKey = null;
    this.currentTrackKey = null;
    this._prevLeadFreq = 0;
    this._lastLeadEndTime = 0;
    if (this.schedulerTimer) {
      clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    if (this._trackBus && this.ctx) {
      try {
        this._trackBus.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.045);
      } catch {
        // Ignore
      }
    }
  }

  _startScheduler(trackKey) {
    if (this.schedulerTimer) {
      clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    const ctx = this.ctx;
    if (!ctx) return;

    this._createTrackBus();
    this.currentTrackKey = trackKey;
    this.stepIndex = 0;
    this._prevLeadFreq = 0;
    this._lastLeadEndTime = 0;
    this.nextStepTime = ctx.currentTime + 0.08;

    const scheduleAheadTime = 0.16;
    const lookaheadMs = 35;

    this.schedulerTimer = setInterval(() => {
      if (!this.ctx || this.ctx.state !== 'running') return;
      const track = TRACKS[this.currentTrackKey];
      if (!track) return;

      const stepDur = 60 / track.bpm / (track.stepsPerBeat || 2);
      if (this.nextStepTime < this.ctx.currentTime - 0.3) {
        this.nextStepTime = this.ctx.currentTime + 0.05;
        this._prevLeadFreq = 0;
      }

      while (this.nextStepTime < this.ctx.currentTime + scheduleAheadTime) {
        if (!this.muted && this.bgmVol > 0.001) {
          this._scheduleTrackStep(track, this.stepIndex, this.nextStepTime, stepDur);
        }
        this.nextStepTime += stepDur;
        this.stepIndex = (this.stepIndex + 1) % track.lead.length;
      }
    }, lookaheadMs);
  }

  _scheduleTrackStep(track, idx, time, stepDur) {
    const leadTok = parseStepToken(track.lead[idx]);
    const pluckTok = track.pluck ? parseStepToken(track.pluck[idx]) : null;
    const chordTok = track.chords ? parseStepToken(track.chords[idx]) : null;
    const bassTok = track.bass ? parseStepToken(track.bass[idx]) : null;
    const percHit = track.perc ? track.perc[idx] : '.';

    if (leadTok) {
      const freq = leadTok.freqs[0];
      const dur = leadTok.steps * stepDur * 0.96;
      const legatoFrom =
        this._prevLeadFreq > 0 && Math.abs(time - this._lastLeadEndTime) <= stepDur * 0.35
          ? this._prevLeadFreq
          : 0;
      this._playNamedInstrument(track.leadInst || 'dizi', freq, time, dur, {
        gain: track.leadGain ?? 0.2,
        legatoFrom,
        pan: -0.08,
        wetSend: 0.45,
      });
      this._prevLeadFreq = freq;
      this._lastLeadEndTime = time + leadTok.steps * stepDur;
    }

    if (pluckTok) {
      const inst = track.pluckInst || 'guzheng';
      const dur = Math.max(0.32, pluckTok.steps * stepDur * 1.15);
      // Roll multi-note guzheng chords like a real silk-string strum!
      pluckTok.freqs.forEach((f, i) => {
        const strumOffset = pluckTok.freqs.length > 1 ? i * 0.022 : 0;
        this._playNamedInstrument(inst, f, time + strumOffset, dur, {
          gain: (track.pluckGain ?? 0.16) / Math.sqrt(pluckTok.freqs.length),
          pan: pluckTok.freqs.length > 1 ? -0.22 + (i / Math.max(1, pluckTok.freqs.length - 1)) * 0.44 : 0.18,
          wetSend: 0.55,
        });
      });
    }

    if (chordTok) {
      const inst = track.chordInst || 'epiano';
      const dur = chordTok.steps * stepDur * 0.98;
      const perVoiceGain = (track.chordGain ?? 0.13) / Math.sqrt(chordTok.freqs.length);
      chordTok.freqs.forEach((f, i) => {
        const spread = chordTok.freqs.length > 1 ? -0.28 + (i / (chordTok.freqs.length - 1)) * 0.56 : 0;
        const roll = inst === 'epiano' ? i * 0.01 : 0;
        this._playNamedInstrument(inst, f, time + roll, dur, {
          gain: perVoiceGain,
          pan: spread,
          wetSend: inst === 'pad' ? 0.5 : 0.32,
        });
      });
    }

    if (bassTok) {
      const dur = bassTok.steps * stepDur * 0.9;
      this._playBass(bassTok.freqs[0], time, dur, track.bassGain ?? 0.19);
    }

    if (percHit && percHit !== '.') {
      this._playPerc(percHit, time, track.percGain ?? 0.65);
    }
  }

  _routeBgmVoice(node, panValue) {
    const ctx = this.ctx;
    if (!ctx) return;

    if (Array.isArray(this._panBuses) && this._panBuses.length > 0) {
      const targetPan = typeof panValue === 'number' ? Math.max(-1, Math.min(1, panValue)) : 0;
      let best = this._panBuses[0];
      let bestDist = Math.abs(best.pos - targetPan);
      for (let i = 1; i < this._panBuses.length; i++) {
        const dist = Math.abs(this._panBuses[i].pos - targetPan);
        if (dist < bestDist) {
          best = this._panBuses[i];
          bestDist = dist;
        }
      }
      node.connect(best.input);
      return;
    }

    node.connect(this._trackBus || this.bgmDryBus);
  }

  _playNamedInstrument(inst, freq, startTime, duration, opts = {}) {
    switch (inst) {
      case 'guzheng':
        this._playGuzheng(freq, startTime, duration, opts);
        break;
      case 'yangqin':
        this._playYangqin(freq, startTime, duration, opts);
        break;
      case 'dizi':
        this._playDizi(freq, startTime, duration, opts);
        break;
      case 'epiano':
        this._playEpiano(freq, startTime, duration, opts);
        break;
      case 'pad':
        this._playPad(freq, startTime, duration, opts);
        break;
      default:
        this._playDizi(freq, startTime, duration, opts);
        break;
    }
  }

  /**
   * Guzheng (古箏): Warm plucked silk-string harp with overtone bloom & subtle pitch shimmer
   */
  _playGuzheng(freq, t, duration, opts = {}) {
    const ctx = this.ctx;
    if (!ctx || freq <= 0) return;

    const ringDur = Math.max(0.45, Math.min(1.4, duration + 0.35));
    const endTime = t + ringDur;
    const peak = opts.gain ?? 0.16;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const g2 = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc1.type = 'triangle';
    osc2.type = 'sine';

    // Subtle silk-string pluck tension shimmer (+4 cents settling cleanly)
    osc1.frequency.setValueAtTime(freq * 1.0028, t);
    osc1.frequency.exponentialRampToValueAtTime(freq, t + 0.032);
    osc2.frequency.setValueAtTime(freq * 2.002, t);
    osc2.frequency.exponentialRampToValueAtTime(freq * 2.0, t + 0.032);

    g2.gain.setValueAtTime(0.32, t);
    g2.gain.exponentialRampToValueAtTime(0.06, t + ringDur * 0.55);

    // Warm string brightness sweep (bright pluck -> mellow body ring)
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(5200, freq * 7), t);
    filter.frequency.exponentialRampToValueAtTime(Math.max(950, freq * 2.1), t + ringDur * 0.7);

    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(peak, t + 0.007);
    env.gain.exponentialRampToValueAtTime(Math.max(0.0001, peak * 0.35), t + ringDur * 0.32);
    env.gain.exponentialRampToValueAtTime(0.0001, endTime);

    osc1.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    filter.connect(env);
    this._routeBgmVoice(env, opts.pan ?? 0.12);

    osc1.start(t);
    osc2.start(t);
    osc1.stop(endTime + 0.02);
    osc2.stop(endTime + 0.02);
    this._autoDisconnect(osc1, [osc1, osc2, g2, filter, env]);
  }

  /**
   * Yangqin (揚琴): Sparkling Cantonese hammered dulcimer with double-course string shimmer
   */
  _playYangqin(freq, t, duration, opts = {}) {
    const ctx = this.ctx;
    if (!ctx || freq <= 0) return;

    const ringDur = Math.max(0.28, Math.min(0.85, duration + 0.18));
    const endTime = t + ringDur;
    const peak = opts.gain ?? 0.18;

    const oscA = ctx.createOscillator();
    const oscB = ctx.createOscillator();
    const oscHarm = ctx.createOscillator();
    const gHarm = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    // Double-course slightly detuned strings give authentic hammered dulcimer sparkle
    oscA.type = 'triangle';
    oscB.type = 'sine';
    oscHarm.type = 'sine';

    oscA.frequency.setValueAtTime(freq * 1.0014, t);
    oscB.frequency.setValueAtTime(freq * 0.9986, t);
    oscHarm.frequency.setValueAtTime(freq * 3.0, t);

    // Quick bamboo-mallet overtone strike
    gHarm.gain.setValueAtTime(0.22, t);
    gHarm.gain.exponentialRampToValueAtTime(0.001, t + 0.045);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(5400, freq * 6.5), t);
    filter.frequency.exponentialRampToValueAtTime(Math.max(1200, freq * 2.5), t + ringDur * 0.8);

    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(peak, t + 0.004);
    env.gain.exponentialRampToValueAtTime(Math.max(0.0001, peak * 0.28), t + ringDur * 0.36);
    env.gain.exponentialRampToValueAtTime(0.0001, endTime);

    oscA.connect(filter);
    oscB.connect(filter);
    oscHarm.connect(gHarm);
    gHarm.connect(filter);
    filter.connect(env);
    this._routeBgmVoice(env, opts.pan ?? 0.05, opts.wetSend ?? 0.42);

    oscA.start(t);
    oscB.start(t);
    oscHarm.start(t);
    oscA.stop(endTime + 0.02);
    oscB.stop(endTime + 0.02);
    oscHarm.stop(t + 0.06);
    this._autoDisconnect(oscA, [oscA, oscB, oscHarm, gHarm, filter, env]);
  }

  /**
   * Dizi / Gaohu (笛子 / 高胡): Expressive melodic lead with smooth legato portamento,
   * soft breath attack, and delayed vibrato on sustained notes.
   */
  _playDizi(freq, t, duration, opts = {}) {
    const ctx = this.ctx;
    if (!ctx || freq <= 0) return;

    const dur = Math.max(0.14, duration);
    const endTime = t + dur + 0.09;
    const peak = opts.gain ?? 0.2;

    const oscSine = ctx.createOscillator();
    const oscTri = ctx.createOscillator();
    const triGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    oscSine.type = 'sine';
    oscTri.type = 'triangle';
    triGain.gain.setValueAtTime(0.32, t);

    // Smooth legato glide from previous phrase note when closely connected
    if (opts.legatoFrom && opts.legatoFrom > 0 && Math.abs(opts.legatoFrom - freq) > 1) {
      oscSine.frequency.setValueAtTime(opts.legatoFrom, t);
      oscSine.frequency.exponentialRampToValueAtTime(freq, t + 0.036);
      oscTri.frequency.setValueAtTime(opts.legatoFrom, t);
      oscTri.frequency.exponentialRampToValueAtTime(freq, t + 0.036);
    } else {
      oscSine.frequency.setValueAtTime(freq, t);
      oscTri.frequency.setValueAtTime(freq, t);
    }

    // Delayed expressive vibrato on held notes (>= 0.34s)
    let vibOsc = null;
    if (dur >= 0.34) {
      vibOsc = ctx.createOscillator();
      const vibGain = ctx.createGain();
      vibOsc.type = 'sine';
      vibOsc.frequency.setValueAtTime(5.3, t);
      const vibDepth = freq * 0.0085; // ~14 cents warm lyrical vibrato
      vibGain.gain.setValueAtTime(0.0001, t);
      vibGain.gain.setValueAtTime(0.0001, t + 0.14);
      vibGain.gain.linearRampToValueAtTime(vibDepth, t + Math.min(dur * 0.72, 0.34));
      vibOsc.connect(vibGain);
      vibGain.connect(oscSine.frequency);
      vibGain.connect(oscTri.frequency);
      vibOsc.start(t);
      vibOsc.stop(endTime + 0.02);
    }

    // Gentle bamboo-flute breath whisper on fresh note attacks
    if (!opts.legatoFrom && this.noiseBuffer) {
      const breath = ctx.createBufferSource();
      breath.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(Math.min(3600, freq * 2.2), t);
      const bEnv = ctx.createGain();
      bEnv.gain.setValueAtTime(0.0001, t);
      bEnv.gain.linearRampToValueAtTime(peak * 0.085, t + 0.018);
      bEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.075);
      breath.connect(bp);
      bp.connect(bEnv);
      this._routeBgmVoice(bEnv, opts.pan ?? -0.08, 0.25);
      breath.start(t);
      breath.stop(t + 0.09);
      this._autoDisconnect(breath, [breath, bp, bEnv]);
    }

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(3000, freq * 3.4), t);

    const attack = opts.legatoFrom ? 0.022 : 0.038;
    const sustainEnd = Math.max(t + attack + 0.02, t + dur - 0.04);
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(peak, t + attack);
    env.gain.setValueAtTime(peak * 0.88, sustainEnd);
    env.gain.exponentialRampToValueAtTime(0.0001, endTime);

    oscSine.connect(filter);
    oscTri.connect(triGain);
    triGain.connect(filter);
    filter.connect(env);
    this._routeBgmVoice(env, opts.pan ?? -0.08, opts.wetSend ?? 0.45);

    oscSine.start(t);
    oscTri.start(t);
    oscSine.stop(endTime + 0.02);
    oscTri.stop(endTime + 0.02);
    this._autoDisconnect(oscSine, [oscSine, oscTri, triGain, vibOsc, filter, env]);
  }

  /**
   * Warm Rhodes / GBA Electric Piano for cozy yum cha & lo-fi metro chords
   */
  _playEpiano(freq, t, duration, opts = {}) {
    const ctx = this.ctx;
    if (!ctx || freq <= 0) return;

    const dur = Math.max(0.24, duration);
    const endTime = t + dur + 0.14;
    const peak = opts.gain ?? 0.12;

    const oscBody = ctx.createOscillator();
    const oscTine = ctx.createOscillator();
    const tineGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    oscBody.type = 'sine';
    oscTine.type = 'triangle';
    oscBody.frequency.setValueAtTime(freq, t);
    oscTine.frequency.setValueAtTime(freq * 2.0, t);

    // Classic Rhodes glassy bell tine transient
    tineGain.gain.setValueAtTime(0.24, t);
    tineGain.gain.exponentialRampToValueAtTime(0.02, t + 0.12);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2100, t);

    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(peak, t + 0.014);
    env.gain.exponentialRampToValueAtTime(Math.max(0.0001, peak * 0.52), t + dur * 0.72);
    env.gain.exponentialRampToValueAtTime(0.0001, endTime);

    oscBody.connect(filter);
    oscTine.connect(tineGain);
    tineGain.connect(filter);
    filter.connect(env);
    this._routeBgmVoice(env, opts.pan ?? 0, opts.wetSend ?? 0.34);

    oscBody.start(t);
    oscTine.start(t);
    oscBody.stop(endTime + 0.02);
    oscTine.stop(endTime + 0.02);
    this._autoDisconnect(oscBody, [oscBody, oscTine, tineGain, filter, env]);
  }

  /**
   * Lush SNES/GBA Warm Pad for dreamy Pearl River & Yuexiu Hill harmonies
   */
  _playPad(freq, t, duration, opts = {}) {
    const ctx = this.ctx;
    if (!ctx || freq <= 0) return;

    const dur = Math.max(0.4, duration);
    const endTime = t + dur + 0.24;
    const peak = opts.gain ?? 0.11;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc1.type = 'triangle';
    osc2.type = 'sine';
    // Gentle chorus warmth (±3.5 cents)
    osc1.frequency.setValueAtTime(freq * 1.002, t);
    osc2.frequency.setValueAtTime(freq * 0.998, t);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1450, t);

    const attack = Math.min(0.14, dur * 0.32);
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(peak, t + attack);
    env.gain.setValueAtTime(peak * 0.85, Math.max(t + attack + 0.02, t + dur - 0.05));
    env.gain.exponentialRampToValueAtTime(0.0001, endTime);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(env);
    this._routeBgmVoice(env, opts.pan ?? 0);

    osc1.start(t);
    osc2.start(t);
    osc1.stop(endTime + 0.02);
    osc2.stop(endTime + 0.02);
    this._autoDisconnect(osc1, [osc1, osc2, filter, env]);
  }

  /**
   * Smooth Round Acoustic/Synth Bass (warm sine + low-passed triangle body)
   */
  _playBass(freq, t, duration, peakGain = 0.19) {
    const ctx = this.ctx;
    if (!ctx || freq <= 0) return;

    const dur = Math.max(0.14, duration);
    const endTime = t + dur + 0.05;

    const oscSub = ctx.createOscillator();
    const oscBody = ctx.createOscillator();
    const bodyGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    oscSub.type = 'sine';
    oscBody.type = 'triangle';
    oscSub.frequency.setValueAtTime(freq, t);
    oscBody.frequency.setValueAtTime(freq, t);
    bodyGain.gain.setValueAtTime(0.28, t);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520, t);

    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(peakGain, t + 0.012);
    env.gain.exponentialRampToValueAtTime(Math.max(0.0001, peakGain * 0.6), t + dur * 0.72);
    env.gain.exponentialRampToValueAtTime(0.0001, endTime);

    oscSub.connect(filter);
    oscBody.connect(bodyGain);
    bodyGain.connect(filter);
    filter.connect(env);
    // Keep bass centered & dry so the low end stays tight and clean
    env.connect(this._trackBus || this.bgmDryBus);

    oscSub.start(t);
    oscBody.start(t);
    oscSub.stop(endTime + 0.02);
    oscBody.stop(endTime + 0.02);
    this._autoDisconnect(oscSub, [oscSub, oscBody, bodyGain, filter, env]);
  }

  /**
   * Musical Lingnan Wooden Percussion: warm muted kick (K), Cantonese woodblock 木魚 (W/w),
   * soft brushed snare (B), silky shaker hi-hat (H), and resonant jade wind chime (C).
   */
  _playPerc(type, t, scale = 0.7) {
    const ctx = this.ctx;
    if (!ctx) return;

    if (type === 'K') {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(118, t);
      osc.frequency.exponentialRampToValueAtTime(46, t + 0.085);
      env.gain.setValueAtTime(0.19 * scale, t);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 0.105);
      osc.connect(env);
      env.connect(this._trackBus || this.bgmDryBus);
      osc.start(t);
      osc.stop(t + 0.12);
      this._autoDisconnect(osc, [osc, env]);
    } else if (type === 'W' || type === 'w') {
      // Cantonese Woodblock (木魚): warm hollow resonant wooden tap
      const baseFreq = type === 'W' ? 760 : 1020;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const env = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(baseFreq * 1.06, t);
      osc.frequency.exponentialRampToValueAtTime(baseFreq, t + 0.018);
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(baseFreq, t);
      if (filter.Q && typeof filter.Q.setValueAtTime === 'function') {
        filter.Q.setValueAtTime(3.2, t);
      }
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(0.14 * scale, t + 0.003);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 0.068);
      osc.connect(filter);
      filter.connect(env);
      this._routeBgmVoice(env, type === 'W' ? -0.18 : 0.22);
      osc.start(t);
      osc.stop(t + 0.08);
      this._autoDisconnect(osc, [osc, filter, env]);
    } else if (type === 'B' && this.noiseBuffer) {
      // Soft brushed snare
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(2200, t);
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.075 * scale, t);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 0.095);
      src.connect(filter);
      filter.connect(env);
      this._routeBgmVoice(env, 0.08);
      src.start(t);
      src.stop(t + 0.11);
      this._autoDisconnect(src, [src, filter, env]);
    } else if (type === 'H' && this.noiseBuffer) {
      // Silky soft shaker hi-hat
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(6800, t);
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.032 * scale, t);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 0.036);
      src.connect(filter);
      filter.connect(env);
      this._routeBgmVoice(env, 0.2);
      src.start(t);
      src.stop(t + 0.045);
      this._autoDisconnect(src, [src, filter, env]);
    } else if (type === 'C') {
      // Delicate jade/wind chime shimmer on A/B section changes
      const freqs = [1567.98, 2093.0];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, t + idx * 0.025);
        env.gain.setValueAtTime(0.0001, t + idx * 0.025);
        env.gain.linearRampToValueAtTime(0.055 * scale, t + idx * 0.025 + 0.008);
        env.gain.exponentialRampToValueAtTime(0.0001, t + idx * 0.025 + 0.65);
        osc.connect(env);
        this._routeBgmVoice(env, idx === 0 ? -0.3 : 0.3);
        osc.start(t + idx * 0.025);
        osc.stop(t + idx * 0.025 + 0.68);
        this._autoDisconnect(osc, [osc, env]);
      });
    }
  }

  _playSfxVoice(freq, startTime, duration, opts = {}) {
    const ctx = this.ctx;
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = opts.wave || 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(opts.cutoff || 2600, startTime);

    const peak = opts.gain ?? 0.16;
    const attack = opts.attack ?? 0.006;
    const release = opts.release ?? 0.04;
    const endTime = startTime + Math.max(0.03, duration);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peak, startTime + attack);
    env.gain.exponentialRampToValueAtTime(
      Math.max(0.0001, peak * 0.58),
      Math.max(startTime + attack + 0.005, endTime - release)
    );
    env.gain.exponentialRampToValueAtTime(0.0001, endTime);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.sfxGain);

    osc.start(startTime);
    osc.stop(endTime + 0.015);
    this._autoDisconnect(osc, [osc, filter, env]);
  }

  /**
   * Subtle, character-specific RPG dialogue voice blip (pitch & timbre tailored per NPC).
   */
  playCharacterBlip({ freq = 520, wave = 'triangle', gender = 'female' } = {}) {
    if (this.muted || this.sfxVol <= 0.001) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const trigger = () => {
      if (this.muted || this.sfxVol <= 0.001) return;
      const t = ctx.currentTime + 0.004;
      const base = Math.max(180, Math.min(920, Number(freq) || 520));
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const env = ctx.createGain();

      osc.type = wave === 'sine' ? 'sine' : 'triangle';
      // Slight natural speech inflection (warm settle for male, gentle lilt for female)
      const endFreq = gender === 'male' ? base * 0.95 : base * 1.05;
      osc.frequency.setValueAtTime(base, t);
      osc.frequency.exponentialRampToValueAtTime(endFreq, t + 0.048);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(gender === 'male' ? 1400 : 2400, t);

      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(0.11, t + 0.006);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 0.062);

      osc.connect(filter);
      filter.connect(env);
      env.connect(this.sfxGain);

      osc.start(t);
      osc.stop(t + 0.072);
      this._autoDisconnect(osc, [osc, filter, env]);
    };

    if (this._isContextInactive(ctx)) {
      this._unlockWithSilentBuffer(ctx);
      ctx.resume().then(() => {
        this.isUnlocked = true;
        trigger();
      }).catch(() => {});
      return;
    }
    if (ctx.state !== 'running') return;
    trigger();
  }

  /**
   * Warm, crisp procedural RPG sound effects
   */
  playSfx(name) {
    if (this.muted || this.sfxVol <= 0.001) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const raw = String(name || 'select').trim().toLowerCase();
    const key = SFX_ALIASES[raw] || raw;

    if (this._isContextInactive(ctx)) {
      this._unlockWithSilentBuffer(ctx);
      ctx.resume().then(() => {
        this.isUnlocked = true;
        if (!this.muted && this.sfxVol > 0.001) {
          this._triggerSfx(ctx, key);
        }
      }).catch(() => {});
      return;
    }
    if (ctx.state !== 'running') return;

    this._triggerSfx(ctx, key);
  }

  _triggerSfx(ctx, key) {
    const t = ctx.currentTime + 0.004;

    switch (key) {
      case 'step': {
        // Gentle warm footstep tap
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(155, t);
        osc.frequency.exponentialRampToValueAtTime(78, t + 0.036);
        env.gain.setValueAtTime(0.068, t);
        env.gain.exponentialRampToValueAtTime(0.0001, t + 0.044);
        osc.connect(env);
        env.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.05);
        this._autoDisconnect(osc, [osc, env]);
        break;
      }

      case 'blip': {
        // Soft warm wooden dialogue chirp
        this._playSfxVoice(620, t, 0.045, {
          wave: 'triangle',
          gain: 0.13,
          cutoff: 2200,
          attack: 0.004,
          release: 0.02,
        });
        break;
      }

      case 'select': {
        // Tactile wooden marimba menu tick
        this._playSfxVoice(784, t, 0.042, {
          wave: 'triangle',
          gain: 0.13,
          cutoff: 2600,
          attack: 0.003,
          release: 0.018,
        });
        break;
      }

      case 'confirm': {
        // Warm sparkling two-note confirm (E5 -> A5)
        this._playSfxVoice(659.25, t, 0.075, {
          wave: 'triangle',
          gain: 0.15,
          cutoff: 2600,
        });
        this._playSfxVoice(880, t + 0.055, 0.15, {
          wave: 'triangle',
          gain: 0.16,
          cutoff: 3000,
        });
        this._playSfxVoice(1318.5, t + 0.055, 0.11, {
          wave: 'sine',
          gain: 0.06,
          cutoff: 3400,
        });
        break;
      }

      case 'cancel': {
        // Soft descending cancel chime (D5 -> A4)
        this._playSfxVoice(587.33, t, 0.065, {
          wave: 'triangle',
          gain: 0.14,
          cutoff: 1900,
        });
        this._playSfxVoice(440, t + 0.055, 0.12, {
          wave: 'triangle',
          gain: 0.14,
          cutoff: 1500,
        });
        break;
      }

      case 'correct': {
        // Joyful warm bell arpeggio (C5 - E5 - G5 - C6)
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((f, i) => {
          this._playSfxVoice(f, t + i * 0.052, i === 3 ? 0.28 : 0.1, {
            wave: 'triangle',
            gain: i === 3 ? 0.19 : 0.14,
            cutoff: 3200,
          });
          this._playSfxVoice(f * 2, t + i * 0.052, 0.08, {
            wave: 'sine',
            gain: 0.045,
            cutoff: 3800,
          });
        });
        break;
      }

      case 'wrong': {
        // Warm mellow descending bonk (never harsh!)
        this._playSfxVoice(293.66, t, 0.1, {
          wave: 'triangle',
          gain: 0.16,
          cutoff: 900,
        });
        this._playSfxVoice(220, t + 0.095, 0.2, {
          wave: 'triangle',
          gain: 0.16,
          cutoff: 760,
        });
        break;
      }

      case 'stamp': {
        // Satisfying heavy carved seal chop thud + lush pentatonic guzheng/jade chime
        const thudOsc = ctx.createOscillator();
        const thudEnv = ctx.createGain();
        thudOsc.type = 'sine';
        thudOsc.frequency.setValueAtTime(160, t);
        thudOsc.frequency.exponentialRampToValueAtTime(46, t + 0.15);
        thudEnv.gain.setValueAtTime(0.36, t);
        thudEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.19);
        thudOsc.connect(thudEnv);
        thudEnv.connect(this.sfxGain);
        thudOsc.start(t);
        thudOsc.stop(t + 0.2);
        this._autoDisconnect(thudOsc, [thudOsc, thudEnv]);

        if (this.noiseBuffer) {
          const slap = ctx.createBufferSource();
          slap.buffer = this.noiseBuffer;
          const lp = ctx.createBiquadFilter();
          lp.type = 'lowpass';
          lp.frequency.setValueAtTime(850, t);
          const slapEnv = ctx.createGain();
          slapEnv.gain.setValueAtTime(0.18, t);
          slapEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
          slap.connect(lp);
          lp.connect(slapEnv);
          slapEnv.connect(this.sfxGain);
          slap.start(t);
          slap.stop(t + 0.065);
          this._autoDisconnect(slap, [slap, lp, slapEnv]);
        }

        // Celebratory pentatonic jade & silk-harp glissando
        const chime = [523.25, 659.25, 783.99, 1046.5, 1318.5];
        chime.forEach((f, i) => {
          this._playSfxVoice(f, t + 0.11 + i * 0.042, 0.42, {
            wave: 'triangle',
            gain: 0.15,
            cutoff: 3600,
            attack: 0.005,
            release: 0.2,
          });
          this._playSfxVoice(f * 2, t + 0.11 + i * 0.042, 0.2, {
            wave: 'sine',
            gain: 0.045,
            cutoff: 4200,
          });
        });
        break;
      }

      case 'quest': {
        // Warm harmonized classic GBA JRPG Quest Complete fanfare
        const fanfare = [
          { f: 392.0, at: 0.0, dur: 0.095 },
          { f: 523.25, at: 0.095, dur: 0.095 },
          { f: 659.25, at: 0.19, dur: 0.095 },
          { f: 783.99, at: 0.285, dur: 0.16 },
          { f: 659.25, at: 0.45, dur: 0.095 },
          { f: 783.99, at: 0.545, dur: 0.105 },
          { f: 1046.5, at: 0.65, dur: 0.46 },
        ];
        fanfare.forEach(({ f, at, dur }) => {
          this._playSfxVoice(f, t + at, dur, {
            wave: 'triangle',
            gain: 0.17,
            cutoff: 3000,
          });
          this._playSfxVoice(f * 0.5, t + at, dur, {
            wave: 'sine',
            gain: 0.14,
            cutoff: 1600,
          });
          this._playSfxVoice(f * 2, t + at, Math.min(0.14, dur), {
            wave: 'sine',
            gain: 0.04,
            cutoff: 3600,
          });
        });
        break;
      }

      case 'warp': {
        // Silky doorway shimmer sweep
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const env = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(294, t);
        osc.frequency.exponentialRampToValueAtTime(587.33, t + 0.13);
        osc.frequency.exponentialRampToValueAtTime(440, t + 0.25);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1800, t);
        env.gain.setValueAtTime(0.001, t);
        env.gain.linearRampToValueAtTime(0.16, t + 0.03);
        env.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
        osc.connect(filter);
        filter.connect(env);
        env.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.3);
        this._autoDisconnect(osc, [osc, filter, env]);
        break;
      }

      case 'lesson': {
        // Uplifting Lingnan pentatonic harp glissando (C5 - D5 - E5 - G5 - A5 - C6)
        const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
        scale.forEach((f, i) => {
          this._playSfxVoice(f, t + i * 0.055, i === scale.length - 1 ? 0.38 : 0.14, {
            wave: 'triangle',
            gain: 0.16,
            cutoff: 3400,
            attack: 0.005,
            release: 0.14,
          });
        });
        break;
      }

      default: {
        this._playSfxVoice(660, t, 0.055, {
          wave: 'triangle',
          gain: 0.13,
          cutoff: 2400,
        });
        break;
      }
    }
  }
}

export const chiptune = new ChiptuneEngine();
export default chiptune;
