import { TONE_META } from '../contracts.js';
import { VOCAB_BY_ID } from '../data/vocab.js';
import { getNpcPortrait } from '../graphics/sprites.js';
import { renderToneCurveSVG } from '../systems/immersion.js';
import { generateSmartTest, getMasteryPercent } from '../systems/srs.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function shuffle(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function openSmartTestModal(
  container,
  { gameState, audioEngine, focusWordIds = null, mode = null, chapter = null, grammarId = null, onClose }
) {
  if (!container) return { close() {} };

  let questions = [];
  let qIndex = 0;
  let score = 0;
  let correctTotal = 0;
  let answered = false;
  let selectedValue = null;
  let wasCorrect = false;
  let closed = false;
  let keyHandler = null;

  // Sentence builder state
  let sentencePicked = []; // chipIds

  // Match board state
  let matchRightOrder = [];
  let matchSelectedLeft = null;
  let matchMatchedIds = new Set();
  let matchMistakes = 0;
  let matchShakePair = null;

  // Mastery delta tracking
  const beforeMastery = {};
  const reviewedWordIds = new Set();

  const backdrop = document.createElement('div');
  backdrop.className = 'ct-modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-label', 'Smart Cantonese SRS Test');

  container.innerHTML = '';
  container.appendChild(backdrop);

  function snapshotMastery(wordId) {
    if (!wordId || beforeMastery[wordId] !== undefined) return;
    beforeMastery[wordId] = getMasteryPercent(gameState?.srs?.[wordId]);
  }

  function recordWordQuality(wordId, quality) {
    if (!wordId) return;
    snapshotMastery(wordId);
    reviewedWordIds.add(wordId);
    gameState?.recordSrsResult?.(wordId, quality);
  }

  function close() {
    if (closed) return;
    closed = true;
    if (keyHandler) {
      window.removeEventListener('keydown', keyHandler);
      keyHandler = null;
    }
    if (backdrop.parentNode === container) {
      container.removeChild(backdrop);
    }
    onClose?.();
  }

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) {
      audioEngine?.playSfx?.('cancel');
      close();
    }
  });

  function startSession() {
    const learnedIds = Array.from(gameState?.learnedWords || []);
    questions = generateSmartTest(gameState?.srs || {}, learnedIds, 8, focusWordIds, {
      mode,
      chapter,
      grammarId,
      completedLessons: gameState?.completedLessons,
    });
    qIndex = 0;
    score = 0;
    correctTotal = 0;
    reviewedWordIds.clear();
    Object.keys(beforeMastery).forEach((k) => delete beforeMastery[k]);
    initQuestionState();
    render();
  }

  function getQuestionStudyGender(idx) {
    const mode = gameState?.settings?.studyVoice || 'mix';
    if (mode === 'female' || mode === 'male') return mode;
    return idx % 2 === 0 ? 'female' : 'male';
  }

  function initQuestionState() {
    answered = false;
    selectedValue = null;
    wasCorrect = false;
    sentencePicked = [];
    matchSelectedLeft = null;
    matchMatchedIds = new Set();
    matchMistakes = 0;
    matchShakePair = null;

    const q = questions[qIndex];
    if (q && q.type === 'match') {
      matchRightOrder = shuffle((q.pairs || []).map((p) => p.id));
    }
    if (q && (q.type === 'listening' || q.type === 'tone')) {
      const gender = getQuestionStudyGender(qIndex);
      window.setTimeout(() => {
        if (!closed && questions[qIndex]?.id === q.id) {
          audioEngine?.speakCantonese?.(q.audioText || q.trad, {
            gender,
            jyutping: q.jyutping,
            tones: q.tones,
          });
        }
      }, 160);
    }
  }

  function renderStepBar() {
    return `
      <div class="ct-step-bar">
        ${questions
          .map(
            (_, i) =>
              `<div class="ct-step-seg ${i < qIndex ? 'done' : i === qIndex ? 'active' : ''}"></div>`
          )
          .join('')}
      </div>
    `;
  }

  function renderQuestionBody(q) {
    if (q.type === 'listening') {
      const g = getQuestionStudyGender(qIndex);
      return `
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="ct-quiz-type-badge">🔊 Listening Comprehension</span>
          <span class="ct-voice-pill ${g}">${g === 'male' ? '♂ Male Voice' : '♀ Female Voice'}</span>
        </div>
        <div class="ct-quiz-prompt">${escapeHtml(q.prompt)}</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;padding:12px;background:#fef3c7;border-radius:12px;border:2px solid #f59e0b;">
          <button type="button" class="ct-btn ct-btn-gold" id="ct-st-play">🔊 Play Audio</button>
          <button type="button" class="ct-btn ct-btn-ghost" id="ct-st-slow">🐢 Slow</button>
          <button type="button" class="ct-btn ct-btn-jade" id="ct-st-tones">🎵 Tone Contours</button>
        </div>
        <div class="ct-quiz-options">
          ${(q.options || [])
            .map((opt) => {
              let cls = '';
              if (answered) {
                if (opt.isCorrect) cls = 'correct';
                else if (opt.value === selectedValue && !opt.isCorrect) cls = 'wrong';
              }
              return `
                <button type="button" class="ct-quiz-option ${cls}" data-st-opt="${escapeHtml(opt.value)}" ${answered ? 'disabled' : ''}>
                  <div class="ct-cjk" style="font-size:18px;font-weight:900;">${escapeHtml(opt.label)}</div>
                  ${answered && opt.sub ? `<div style="font-size:12.5px;color:#475569;margin-top:2px;">${escapeHtml(opt.sub)}</div>` : ''}
                </button>
              `;
            })
            .join('')}
        </div>
      `;
    }

    if (q.type === 'tone') {
      const g = getQuestionStudyGender(qIndex);
      const syls = q.syllables || [];
      const wordHtml = syls
        .map((s, idx) =>
          idx === q.highlightIndex
            ? `<span style="color:#e11d48;text-decoration:underline;text-underline-offset:6px;">${escapeHtml(s.char)}</span>`
            : `<span>${escapeHtml(s.char)}</span>`
        )
        .join('');
      const maskedJp = (q.targetJp || '').replace(/[1-6]$/, '?');

      return `
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="ct-quiz-type-badge">🎵 6-Tone Recognition</span>
          <span class="ct-voice-pill ${g}">${g === 'male' ? '♂ Male Voice' : '♀ Female Voice'}</span>
        </div>
        <div class="ct-quiz-prompt">${escapeHtml(q.prompt)}</div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;padding:14px 16px;background:#0f172a;color:#fffbeb;border-radius:12px;border:2.5px solid #f59e0b;">
          <div>
            <div class="ct-cjk" style="font-size:40px;font-weight:900;line-height:1.1;">${wordHtml}</div>
            <div style="font-size:14px;color:#fde68a;font-weight:800;margin-top:4px;">
              Target: ${escapeHtml(q.targetChar)} (${escapeHtml(maskedJp)}) · "${escapeHtml(q.english || '')}"
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="ct-btn ct-btn-sm ct-btn-gold" id="ct-st-play">🔊 Replay Word</button>
            <button type="button" class="ct-btn ct-btn-sm ct-btn-jade" id="ct-st-contour">🎼 Pitch Hint</button>
          </div>
        </div>
        <div class="ct-tone-pad-grid">
          ${[1, 2, 3, 4, 5, 6]
            .map((num) => {
              const meta = TONE_META[num];
              let cls = '';
              if (answered) {
                if (num === q.correctTone) cls = 'correct';
                else if (num === selectedValue && !wasCorrect) cls = 'wrong';
              }
              return `
                <button type="button" class="ct-tone-pad ${cls}" data-st-tone="${num}" ${answered ? 'disabled' : ''}>
                  <span class="ct-tone-pad-num tone-${num}">Tone ${num}</span>
                  ${renderToneCurveSVG(num, { width: 50, height: 36 })}
                  <span class="ct-tone-pad-label">${escapeHtml(meta.name)}</span>
                  <span style="font-size:10px;font-weight:900;color:${meta.color};">${meta.contour} · ${escapeHtml(meta.jyutping)}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      `;
    }

    if (q.type === 'sentence') {
      const bankById = Object.fromEntries((q.bank || []).map((c) => [c.chipId, c]));
      const pickedChips = sentencePicked.map((cid) => bankById[cid]).filter(Boolean);
      const usedSet = new Set(sentencePicked);

      return `
        <span class="ct-quiz-type-badge">🧩 Sentence Builder</span>
        <div class="ct-quiz-prompt">${escapeHtml(q.prompt)}</div>
        <div style="padding:12px 14px;border-radius:10px;background:#fef3c7;border:2px solid #f59e0b;font-size:16px;font-weight:900;color:#78350f;">
          🎯 "${escapeHtml(q.englishTarget)}"
        </div>

        <div class="ct-sentence-tray" id="ct-st-tray">
          ${
            pickedChips.length === 0
              ? `<span style="color:#94a3b8;font-weight:700;font-size:13.5px;">Click word chips below to build the Cantonese sentence...</span>`
              : pickedChips
                  .map(
                    (ch, idx) => `
                      <button type="button" class="ct-word-chip" data-tray-idx="${idx}" ${answered ? 'disabled' : ''}>
                        <span>${escapeHtml(ch.text)}</span>
                        <small>${escapeHtml(ch.jyutping)}</small>
                      </button>
                    `
                  )
                  .join('')
          }
        </div>

        <div class="ct-sentence-bank">
          ${(q.bank || [])
            .map(
              (ch) => `
                <button type="button" class="ct-word-chip ${usedSet.has(ch.chipId) ? 'used' : ''}" data-bank-chip="${escapeHtml(ch.chipId)}" ${answered ? 'disabled' : ''}>
                  <span>${escapeHtml(ch.text)}</span>
                  <small>${escapeHtml(ch.jyutping)}</small>
                </button>
              `
            )
            .join('')}
        </div>

        ${
          !answered
            ? `<div style="display:flex;gap:8px;justify-content:flex-end;">
                <button type="button" class="ct-btn ct-btn-sm ct-btn-ghost" id="ct-st-sent-clear" ${sentencePicked.length === 0 ? 'disabled' : ''}>Clear</button>
                <button type="button" class="ct-btn ct-btn-primary" id="ct-st-sent-check" ${sentencePicked.length === 0 ? 'disabled' : ''}>✓ Check Answer</button>
              </div>`
            : ''
        }
      `;
    }

    if (q.type === 'grammar') {
      const g = getQuestionStudyGender(qIndex);
      const displayCanto = answered ? q.fullCanto || q.sentenceCanto : q.sentenceCanto;
      const displayJp = answered ? q.fullJyutping || q.sentenceJyutping : q.sentenceJyutping;
      const formattedCanto = escapeHtml(displayCanto || '').replace(
        /___/g,
        '<span style="display:inline-block;min-width:44px;padding:0 6px;border-bottom:3px solid #e11d48;color:#e11d48;text-align:center;">___</span>'
      );

      return `
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="ct-quiz-type-badge">📐 文法 · Grammar Pattern</span>
          ${q.chapter ? `<span class="tone-pill tone-bg-4">Ch.${q.chapter}</span>` : ''}
          ${q.formula ? `<span class="tone-pill tone-bg-3">${escapeHtml(q.formula)}</span>` : ''}
        </div>
        <div class="ct-quiz-prompt">${escapeHtml(q.prompt)}</div>

        <div class="ct-grammar-sentence-box">
          <div>
            <div class="ct-cjk" style="font-size:24px;font-weight:900;color:#14532d;line-height:1.3;">${formattedCanto}</div>
            ${displayJp ? `<div style="font-size:13px;font-weight:800;color:#059669;margin-top:3px;">${escapeHtml(displayJp)}</div>` : ''}
            ${q.english ? `<div style="font-size:13.5px;font-weight:700;color:#475569;margin-top:4px;">🇬🇧 "${escapeHtml(q.english)}"</div>` : ''}
          </div>
          ${
            answered && q.fullCanto
              ? `<button type="button" class="ct-btn ct-btn-sm ct-btn-gold" id="ct-st-play">🔊 Hear Full Sentence (${g === 'male' ? '♂' : '♀'})</button>`
              : ''
          }
        </div>

        <div class="ct-quiz-options">
          ${(q.options || [])
            .map((opt) => {
              let cls = '';
              if (answered) {
                if (opt.isCorrect) cls = 'correct';
                else if (opt.value === selectedValue && !opt.isCorrect) cls = 'wrong';
              }
              return `
                <button type="button" class="ct-quiz-option ${cls}" data-st-opt="${escapeHtml(opt.value)}" ${answered ? 'disabled' : ''}>
                  <div class="ct-cjk" style="font-size:19px;font-weight:900;">${escapeHtml(opt.label || opt.canto)}</div>
                  ${opt.jyutping ? `<div style="font-size:12.5px;color:#059669;font-weight:800;margin-top:2px;">${escapeHtml(opt.jyutping)}</div>` : ''}
                </button>
              `;
            })
            .join('')}
        </div>
      `;
    }

    if (q.type === 'dialogue') {
      const npcStyle = q.npcStyle || q.speakerStyle || null;
      const profile = npcStyle ? audioEngine?.getCharacterVoiceProfile?.(npcStyle) : null;
      const g = profile?.gender || (['auntie_mei', 'hawker_fan', 'barista_sisi', 'student_lok'].includes(npcStyle) ? 'female' : 'male');
      return `
        <span class="ct-quiz-type-badge">💬 Guangzhou Dialogue Challenge</span>
        <div class="ct-sk-counter" style="margin-bottom:4px;">
          <canvas id="ct-st-portrait" class="ct-dialogue-portrait" width="64" height="64"></canvas>
          <div class="ct-sk-bubble">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <strong style="font-size:13px;color:#14532d;display:inline-flex;align-items:center;gap:6px;">
                ${escapeHtml(q.speakerName || 'Guangzhou Local')}
                <span class="ct-voice-pill ${g}">${g === 'male' ? '♂' : '♀'}</span>
              </strong>
              ${q.npcCanto ? `<button type="button" class="ct-btn ct-btn-sm ct-btn-gold" id="ct-st-play">🔊 Hear Prompt</button>` : ''}
            </div>
            <div style="font-size:13px;color:#475569;font-weight:700;margin:3px 0;">${escapeHtml(q.situation || '')}</div>
            ${q.npcCanto ? `<div class="ct-cjk" style="font-size:19px;font-weight:900;color:#1e293b;">"${escapeHtml(q.npcCanto)}"</div>` : ''}
            ${q.npcJyutping ? `<div style="font-size:12.5px;color:#059669;font-weight:800;">${escapeHtml(q.npcJyutping)}</div>` : ''}
          </div>
        </div>
        <div class="ct-quiz-prompt" style="font-size:16px;">${escapeHtml(q.prompt)}</div>
        <div class="ct-quiz-options">
          ${(q.options || [])
            .map((opt) => {
              let cls = '';
              if (answered) {
                if (opt.isCorrect) cls = 'correct';
                else if (opt.value === selectedValue && !opt.isCorrect) cls = 'wrong';
              }
              return `
                <button type="button" class="ct-quiz-option ${cls}" data-st-opt="${escapeHtml(opt.value)}" ${answered ? 'disabled' : ''}>
                  <div class="ct-cjk" style="font-size:17px;font-weight:900;">${escapeHtml(opt.canto)}</div>
                  <div style="font-size:12.5px;color:#059669;font-weight:800;margin-top:2px;">${escapeHtml(opt.jyutping)}</div>
                  ${answered ? `<div style="font-size:12px;color:#475569;margin-top:2px;">${escapeHtml(opt.english)}</div>` : ''}
                </button>
              `;
            })
            .join('')}
        </div>
      `;
    }

    if (q.type === 'match') {
      const pairsById = Object.fromEntries((q.pairs || []).map((p) => [p.id, p]));
      return `
        <span class="ct-quiz-type-badge">🃏 Rapid Pair Match</span>
        <div class="ct-quiz-prompt">${escapeHtml(q.prompt)}</div>
        <div class="ct-match-board">
          <div class="ct-match-col">
            <div class="ct-field-label">Cantonese (粵語)</div>
            ${(q.pairs || [])
              .map((p) => {
                const isMatched = matchMatchedIds.has(p.id);
                const isSel = matchSelectedLeft === p.id;
                const isShake = matchShakePair && matchShakePair[0] === p.id;
                return `
                  <button type="button" class="ct-match-tile ${isMatched ? 'matched' : ''} ${isSel ? 'selected' : ''} ${isShake ? 'shake' : ''}" data-match-left="${p.id}" ${isMatched ? 'disabled' : ''}>
                    <div class="ct-cjk" style="font-size:20px;font-weight:900;">${escapeHtml(p.trad)}</div>
                    <div style="font-size:12px;color:#059669;font-weight:800;">${escapeHtml(p.jyutping)}</div>
                  </button>
                `;
              })
              .join('')}
          </div>

          <div class="ct-match-col">
            <div class="ct-field-label">English Meaning</div>
            ${matchRightOrder
              .map((pid) => {
                const p = pairsById[pid];
                if (!p) return '';
                const isMatched = matchMatchedIds.has(p.id);
                const isShake = matchShakePair && matchShakePair[1] === p.id;
                return `
                  <button type="button" class="ct-match-tile ${isMatched ? 'matched' : ''} ${isShake ? 'shake' : ''}" data-match-right="${p.id}" ${isMatched ? 'disabled' : ''}>
                    ${escapeHtml(p.english)}
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
      `;
    }

    return '';
  }

  function renderSummary() {
    audioEngine?.playSfx?.('quest');
    const acc = questions.length > 0 ? Math.round((correctTotal / questions.length) * 100) : 100;
    const deltasHtml = Array.from(reviewedWordIds)
      .map((wid) => {
        const v = VOCAB_BY_ID[wid];
        if (!v) return '';
        const before = beforeMastery[wid] ?? 0;
        const after = getMasteryPercent(gameState?.srs?.[wid]);
        const diff = after - before;
        return `
          <div class="ct-unlocked-chip" style="background:#fff;">
            <span class="ct-cjk" style="font-size:16px;">${escapeHtml(v.trad)}</span>
            <span style="font-size:12px;color:#475569;">${before}% → <strong style="color:${diff >= 0 ? '#059669' : '#e11d48'};">${after}%</strong></span>
          </div>
        `;
      })
      .join('');

    backdrop.innerHTML = `
      <div class="ct-modal ct-modal-md">
        <div class="ct-modal-header">
          <div class="ct-modal-title-group">
            <span style="font-size:24px;">🏆</span>
            <div>
              <h2 class="ct-modal-title"><span class="ct-cjk">測驗完成</span> Smart Test Complete!</h2>
              <div class="ct-modal-subtitle">Spaced Repetition intervals updated</div>
            </div>
          </div>
          <button type="button" class="ct-modal-close" id="ct-st-close">✕</button>
        </div>
        <div class="ct-modal-body">
          <div class="ct-lesson-complete">
            <div style="font-size:52px;line-height:1;">${acc >= 80 ? '🌟' : acc >= 55 ? '🎯' : '💪'}</div>
            <h3 style="margin:0;font-size:26px;color:#14532d;">Score: ${score} XP · ${acc}% Accuracy</h3>
            <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
              <span class="tone-pill tone-bg-3">Correct: ${correctTotal}/${questions.length}</span>
              <span class="tone-pill tone-bg-4">Words Reviewed: ${reviewedWordIds.size}</span>
            </div>
            ${
              deltasHtml
                ? `<div style="width:100%;max-width:560px;">
                    <div class="ct-field-label" style="margin-bottom:8px;">SRS Mastery Progress</div>
                    <div class="ct-unlocked-chips">${deltasHtml}</div>
                  </div>`
                : ''
            }
          </div>
        </div>
        <div class="ct-modal-footer">
          <button type="button" class="ct-btn ct-btn-ghost" id="ct-st-close-btn">Back to World</button>
          <button type="button" class="ct-btn ct-btn-primary" id="ct-st-again">🔁 Take Another Test</button>
        </div>
      </div>
    `;

    backdrop.querySelector('#ct-st-close')?.addEventListener('click', close);
    backdrop.querySelector('#ct-st-close-btn')?.addEventListener('click', close);
    backdrop.querySelector('#ct-st-again')?.addEventListener('click', startSession);
  }

  function render() {
    if (qIndex >= questions.length) {
      renderSummary();
      return;
    }

    const q = questions[qIndex];
    const isStarterPreview = (gameState?.learnedWords?.size || 0) === 0 && mode !== 'grammar';
    const isGrammarMode = mode === 'grammar';
    backdrop.innerHTML = `
      <div class="ct-modal ct-modal-lg">
        <div class="ct-modal-header">
          <div class="ct-modal-title-group">
            <span style="font-size:22px;">${isGrammarMode ? '📐' : '🧠'}</span>
            <div>
              <h2 class="ct-modal-title"><span class="ct-cjk">${isGrammarMode ? '文法測驗' : '智能測驗'}</span> ${isGrammarMode ? `Grammar Practice${chapter ? ` · Ch.${chapter}` : ''}` : 'Smart SRS Test'}</h2>
              <div class="ct-modal-subtitle">Question ${qIndex + 1} of ${questions.length} · Score: ${score} XP${isStarterPreview ? ' · Starter Preview' : ''}</div>
            </div>
          </div>
          <button type="button" class="ct-modal-close" id="ct-st-close" aria-label="Close Smart Test">✕</button>
        </div>

        <div class="ct-modal-body">
          ${renderStepBar()}
          ${
            isStarterPreview && qIndex === 0
              ? `<div class="ct-lesson-intro-banner" style="padding:8px 12px;margin-bottom:10px;font-size:12.5px;">🌱 <strong>Starter Preview:</strong> Practicing Chapter 1 greetings &amp; grammar! Complete lessons with Guangzhou locals to tailor Smart Tests to your unlocked vocabulary.</div>`
              : ''
          }
          <div class="ct-quiz-card">
            ${renderQuestionBody(q)}
            ${
              answered
                ? `<div class="ct-feedback-bar ${wasCorrect ? 'ok' : 'bad'}">
                    <span>${wasCorrect ? '✅' : '💡'} ${escapeHtml(q.explanation || (wasCorrect ? 'Correct!' : 'Keep practicing!'))}</span>
                    <button type="button" class="ct-btn ct-btn-sm ct-btn-primary" id="ct-st-next">
                      ${qIndex + 1 >= questions.length ? 'Finish Test →' : 'Next →'}
                    </button>
                  </div>`
                : ''
            }
          </div>
        </div>

        <div class="ct-modal-footer">
          <span style="font-size:12px;font-weight:700;color:#475569;">6 Modes: Listening · 6-Tone Pitch · Sentence Builder · Grammar · Dialogue · Pair Match</span>
          <button type="button" class="ct-btn ct-btn-sm ct-btn-ghost" id="ct-st-quit">Exit Test (Esc)</button>
        </div>
      </div>
    `;

    backdrop.querySelector('#ct-st-close')?.addEventListener('click', close);
    backdrop.querySelector('#ct-st-quit')?.addEventListener('click', close);

    // Draw dialogue NPC portrait if present
    const dlgStyle = q.npcStyle || q.speakerStyle;
    if (q.type === 'dialogue' && dlgStyle) {
      const pCanvas = backdrop.querySelector('#ct-st-portrait');
      if (pCanvas) {
        const ctx = pCanvas.getContext('2d');
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, pCanvas.width, pCanvas.height);
        try {
          const portrait = getNpcPortrait(dlgStyle);
          if (portrait) ctx.drawImage(portrait, 0, 0, pCanvas.width, pCanvas.height);
        } catch {
          // Ignore portrait fallback
        }
      }
    }

    // Audio controls
    backdrop.querySelector('#ct-st-play')?.addEventListener('click', () => {
      const spoken =
        q.type === 'dialogue'
          ? q.npcCanto || q.audioText
          : q.type === 'grammar'
            ? q.fullCanto || q.audioText
            : q.audioText || q.trad;
      audioEngine?.speakCantonese?.(spoken, {
        character: q.type === 'dialogue' ? (q.npcStyle || q.speakerStyle || undefined) : undefined,
        gender: q.type === 'dialogue' ? undefined : getQuestionStudyGender(qIndex),
        jyutping:
          q.type === 'dialogue'
            ? q.npcJyutping
            : q.type === 'grammar'
              ? q.fullJyutping
              : q.jyutping || q.npcJyutping,
        tones: q.tones,
      });
    });
    backdrop.querySelector('#ct-st-slow')?.addEventListener('click', () => {
      audioEngine?.speakCantonese?.(q.audioText || q.trad, {
        gender: getQuestionStudyGender(qIndex),
        jyutping: q.jyutping,
        tones: q.tones,
        slow: true,
      });
    });
    backdrop.querySelector('#ct-st-tones')?.addEventListener('click', () => {
      audioEngine?.playWordTones?.(q.tones || q.jyutping);
    });
    backdrop.querySelector('#ct-st-contour')?.addEventListener('click', () => {
      audioEngine?.playToneContour?.(q.correctTone);
    });

    // Listening / Dialogue / Grammar multiple-choice options
    backdrop.querySelectorAll('[data-st-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answered) return;
        selectedValue = btn.getAttribute('data-st-opt');
        const opt = (q.options || []).find((o) => o.value === selectedValue);
        wasCorrect = Boolean(opt?.isCorrect);
        answered = true;
        if (wasCorrect) {
          correctTotal += 1;
          score += q.type === 'grammar' ? 120 : 100;
          audioEngine?.playSfx?.('correct');
          if (q.type === 'grammar' && q.fullCanto) {
            audioEngine?.speakCantonese?.(q.fullCanto, {
              gender: getQuestionStudyGender(qIndex),
              jyutping: q.fullJyutping,
            });
          }
          recordWordQuality(q.wordId, 5);
        } else {
          audioEngine?.playSfx?.('wrong');
          recordWordQuality(q.wordId, 1);
        }
        render();
      });
    });

    // Tone 1-6 pads
    backdrop.querySelectorAll('[data-st-tone]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answered) return;
        const picked = Number(btn.getAttribute('data-st-tone'));
        selectedValue = picked;
        wasCorrect = picked === q.correctTone;
        answered = true;
        if (wasCorrect) {
          correctTotal += 1;
          score += 120;
          audioEngine?.playSfx?.('correct');
          recordWordQuality(q.wordId, 5);
        } else {
          audioEngine?.playSfx?.('wrong');
          window.setTimeout(() => {
            if (!closed) audioEngine?.playToneContour?.(q.correctTone);
          }, 200);
          recordWordQuality(q.wordId, 1);
        }
        render();
      });
    });

    // Sentence chips
    backdrop.querySelectorAll('[data-bank-chip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answered) return;
        const cid = btn.getAttribute('data-bank-chip');
        if (!sentencePicked.includes(cid)) {
          sentencePicked.push(cid);
          audioEngine?.playSfx?.('blip');
          render();
        }
      });
    });

    backdrop.querySelectorAll('[data-tray-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answered) return;
        const idx = Number(btn.getAttribute('data-tray-idx'));
        sentencePicked.splice(idx, 1);
        audioEngine?.playSfx?.('cancel');
        render();
      });
    });

    backdrop.querySelector('#ct-st-sent-clear')?.addEventListener('click', () => {
      sentencePicked = [];
      audioEngine?.playSfx?.('cancel');
      render();
    });

    backdrop.querySelector('#ct-st-sent-check')?.addEventListener('click', () => {
      if (answered) return;
      const bankById = Object.fromEntries((q.bank || []).map((c) => [c.chipId, c]));
      const builtIds = sentencePicked.map((cid) => bankById[cid]?.wordId);
      const expected = q.correctOrder || [];
      wasCorrect =
        builtIds.length === expected.length && builtIds.every((id, idx) => id === expected[idx]);
      answered = true;

      if (wasCorrect) {
        correctTotal += 1;
        score += 130;
        audioEngine?.playSfx?.('correct');
        audioEngine?.speakCantonese?.(q.audioText, { jyutping: q.fullJyutping });
        for (const wid of q.wordIds || [q.wordId]) recordWordQuality(wid, 5);
      } else {
        audioEngine?.playSfx?.('wrong');
        for (const wid of q.wordIds || [q.wordId]) recordWordQuality(wid, 2);
      }
      render();
    });

    // Match tiles
    backdrop.querySelectorAll('[data-match-left]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answered) return;
        const pid = btn.getAttribute('data-match-left');
        matchSelectedLeft = pid;
        matchShakePair = null;
        const pair = (q.pairs || []).find((p) => p.id === pid);
        if (pair) {
          audioEngine?.speakCantonese?.(pair.trad, { jyutping: pair.jyutping, tones: pair.tones });
        }
        render();
      });
    });

    backdrop.querySelectorAll('[data-match-right]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answered || !matchSelectedLeft) return;
        const rightId = btn.getAttribute('data-match-right');
        if (rightId === matchSelectedLeft) {
          matchMatchedIds.add(rightId);
          matchSelectedLeft = null;
          matchShakePair = null;
          audioEngine?.playSfx?.('correct');
          recordWordQuality(rightId, matchMistakes === 0 ? 5 : 4);

          if (matchMatchedIds.size >= (q.pairs || []).length) {
            answered = true;
            wasCorrect = matchMistakes <= 1;
            if (wasCorrect) correctTotal += 1;
            score += Math.max(60, 140 - matchMistakes * 25);
          }
          render();
        } else {
          matchMistakes += 1;
          matchShakePair = [matchSelectedLeft, rightId];
          audioEngine?.playSfx?.('wrong');
          recordWordQuality(matchSelectedLeft, 2);
          render();
        }
      });
    });

    // Next button
    backdrop.querySelector('#ct-st-next')?.addEventListener('click', () => {
      qIndex += 1;
      audioEngine?.playSfx?.('select');
      if (qIndex < questions.length) {
        initQuestionState();
      }
      render();
    });
  }

  keyHandler = (e) => {
    if (closed) return;
    const q = questions[qIndex];
    if (!q) return;
    if (q.type === 'tone' && !answered && /^[1-6]$/.test(e.key)) {
      e.preventDefault();
      backdrop.querySelector(`[data-st-tone="${e.key}"]`)?.click();
    } else if (e.key === 'Enter' && answered) {
      e.preventDefault();
      backdrop.querySelector('#ct-st-next')?.click();
    }
  };
  window.addEventListener('keydown', keyHandler);

  startSession();
  return { close };
}
