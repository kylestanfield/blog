// CantoTabi (粵旅) — Progressive Immersion & 6-Tone Pitch Contour Renderer
// Transforms English dialogue tokens into interactive, tone-colored Cantonese live as words are learned!

import { TONE_META } from '../contracts.js';
import { VOCAB, VOCAB_BY_ID } from '../data/vocab.js';

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function toWordSet(learnedWordSet) {
  if (learnedWordSet instanceof Set) return learnedWordSet;
  if (Array.isArray(learnedWordSet)) return new Set(learnedWordSet);
  if (learnedWordSet && typeof learnedWordSet === 'object') {
    return new Set(Object.keys(learnedWordSet).filter((k) => learnedWordSet[k]));
  }
  return new Set();
}

function normalizeJyutpingMode(mode) {
  if (mode === 'off' || mode === 'hidden') return 'hidden';
  if (mode === 'hover') return 'hover';
  return 'always';
}

/**
 * Renders a single vocab entry (or wordId) with Traditional Cantonese characters
 * and color-coded ruby Jyutping according to `jyutpingMode`.
 */
export function renderRubyWordHTML(wordOrId, options = {}) {
  const word = typeof wordOrId === 'string' ? VOCAB_BY_ID[wordOrId] : wordOrId;
  if (!word) return escapeHtml(typeof wordOrId === 'string' ? wordOrId : '');

  const mode = normalizeJyutpingMode(options.jyutpingMode ?? 'always');
  const interactive = Boolean(options.interactive);
  const customText = options.text;

  let innerHtml = '';
  if (customText && customText !== word.trad) {
    const tone = word.tones?.[0] || 1;
    const color = TONE_META[tone]?.color || '#e11d48';
    const rtHtml = mode === 'hidden' ? '' : `<rt class="canto-rt tone-${tone}">${escapeHtml(word.jyutping)}</rt>`;
    innerHtml = `<ruby class="canto-syl tone-${tone}" style="--tone-color:${color}"><span class="canto-char">${escapeHtml(customText)}</span>${rtHtml}</ruby>`;
  } else {
    innerHtml = (word.syllables || [])
      .map((syl) => {
        const tone = syl.tone || 1;
        const color = TONE_META[tone]?.color || '#e11d48';
        const rtHtml = mode === 'hidden'
          ? ''
          : `<rt class="canto-rt tone-${tone}">${escapeHtml(syl.jp)}</rt>`;
        return `<ruby class="canto-syl tone-${tone}" style="--tone-color:${color}"><span class="canto-char">${escapeHtml(syl.char)}</span>${rtHtml}</ruby>`;
      })
      .join('');
  }

  if (interactive) {
    const title = `${word.trad} (${word.jyutping}) — ${word.english}`;
    return `<button type="button" class="canto-token learned jyutping-${mode}" data-word-id="${escapeHtml(word.id)}" data-jyutping-mode="${mode}" title="${escapeHtml(title)}">${innerHtml}</button>`;
  }
  return `<span class="canto-ruby-word jyutping-${mode}" data-word-id="${escapeHtml(word.id)}" data-jyutping-mode="${mode}">${innerHtml}</span>`;
}

/**
 * Core Wagotabi-style Progressive Immersion renderer.
 * `segments`: array of plain strings and `{ wordId, text?, fallback?, english? }` objects.
 * Learned tokens upgrade live into interactive Traditional Cantonese buttons with tone-colored ruby Jyutping;
 * unlearned tokens render as subtle English words ready to transform once learned!
 */
export function renderImmersionHTML(segments, learnedWordSet, options = {}) {
  const learnedSet = toWordSet(learnedWordSet);
  const mode = normalizeJyutpingMode(options.jyutpingMode ?? 'always');
  const showEnglishHint = Boolean(options.showEnglishHint);

  if (typeof segments === 'string') {
    return escapeHtml(segments);
  }
  if (!Array.isArray(segments)) {
    return '';
  }

  return segments
    .map((seg) => {
      if (typeof seg === 'string') {
        return escapeHtml(seg);
      }
      if (!seg || typeof seg !== 'object') {
        return '';
      }

      const wordId = seg.wordId;
      const word = wordId ? VOCAB_BY_ID[wordId] : null;
      const fallback = seg.fallback ?? seg.english ?? word?.english ?? wordId ?? '';

      if (word && learnedSet.has(wordId)) {
        const tokenBtn = renderRubyWordHTML(word, {
          jyutpingMode: mode,
          interactive: true,
          text: seg.text,
        });
        if (showEnglishHint && fallback) {
          return `${tokenBtn}<span class="canto-en-hint">(${escapeHtml(fallback)})</span>`;
        }
        return tokenBtn;
      }

      const hintTitle = word
        ? `Unlearned Cantonese word — keep exploring to unlock ${word.trad}!`
        : 'Unlearned word';
      return `<span class="canto-token unlearned" data-word-id="${escapeHtml(wordId || '')}" title="${escapeHtml(hintTitle)}">${escapeHtml(fallback)}</span>`;
    })
    .join('');
}

/**
 * Renders a crisp inline SVG pitch contour chart (Chao 1–5 tone scale) for Cantonese tones 1–6.
 */
export function renderToneCurveSVG(toneNum, options = {}) {
  const tone = TONE_META[Number(toneNum)] || TONE_META[1];
  const width = Math.max(24, Number(options.width) || 56);
  const height = Math.max(16, Number(options.height) || 36);
  const showLabel = Boolean(options.showLabel);
  const animated = Boolean(options.animated);

  const padX = 7;
  const padY = 5;
  const plotW = width - padX * 2;
  const plotH = height - padY * 2;

  const yForLevel = (level) => {
    const clamped = Math.max(1, Math.min(5, Number(level) || 3));
    return +(padY + ((5 - clamped) / 4) * plotH).toFixed(1);
  };

  const [pStart, pMid, pEnd] = tone.pitch || [3, 3, 3];
  const x0 = padX;
  const x1 = +(padX + plotW * 0.5).toFixed(1);
  const x2 = +(padX + plotW).toFixed(1);
  const y0 = yForLevel(pStart);
  const y1 = yForLevel(pMid);
  const y2 = yForLevel(pEnd);

  const gridLines = [5, 4, 3, 2, 1]
    .map((lvl) => {
      const y = yForLevel(lvl);
      const opacity = lvl === 5 || lvl === 3 || lvl === 1 ? '0.28' : '0.13';
      return `<line x1="${padX - 2}" y1="${y}" x2="${x2 + 2}" y2="${y}" stroke="currentColor" stroke-opacity="${opacity}" stroke-width="0.8" />`;
    })
    .join('');

  const pathD = `M ${x0} ${y0} Q ${x1} ${y1} ${x2} ${y2}`;
  const animClass = animated ? ' tone-curve-animated' : '';
  const labelHtml = showLabel
    ? `<text x="${width - 3}" y="${height - 2}" text-anchor="end" font-size="8" font-weight="700" fill="${tone.color}">${escapeHtml(tone.contour)}</text>`
    : '';

  return `<svg class="tone-curve-svg tone-${tone.num}${animClass}" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Tone ${tone.num} ${escapeHtml(tone.name)} (${escapeHtml(tone.contour)})" xmlns="http://www.w3.org/2000/svg">${gridLines}<path d="${pathD}" fill="none" stroke="${tone.color}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" /><circle cx="${x0}" cy="${y0}" r="2.2" fill="${tone.color}" /><circle cx="${x2}" cy="${y2}" r="2.6" fill="${tone.color}" />${labelHtml}</svg>`;
}

/**
 * Renders color-coded tone pill badges for an array of Cantonese tone numbers (1–6).
 */
export function renderTonePills(tones) {
  if (!Array.isArray(tones) || tones.length === 0) return '';
  return tones
    .map((t) => {
      const meta = TONE_META[Number(t)] || TONE_META[1];
      return `<span class="tone-pill tone-${meta.num}" style="--tone-color:${meta.color}" title="Tone ${meta.num}: ${escapeHtml(meta.name)} (${escapeHtml(meta.contour)})">T${meta.num} ${escapeHtml(meta.contour)}</span>`;
    })
    .join('');
}

/**
 * Returns integer 0..100 representing percentage of total curriculum words learned.
 */
export function getImmersionPercentage(learnedWordSet) {
  if (!VOCAB.length) return 0;
  const set = toWordSet(learnedWordSet);
  let count = 0;
  for (const word of VOCAB) {
    if (set.has(word.id)) count += 1;
  }
  return Math.round((count / VOCAB.length) * 100);
}
