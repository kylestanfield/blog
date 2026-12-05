import { TONE_META } from '../contracts.js';
import { VOCAB_BY_ID } from '../data/vocab.js';
import { getImmersionPercentage, renderToneCurveSVG } from '../systems/immersion.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function openLessonModal(
  container,
  { lesson, gameState, audioEngine, onComplete, onClose }
) {
  if (!container || !lesson) return { close() {} };

  const groups = Array.isArray(lesson.groups) && lesson.groups.length > 0
    ? lesson.groups
    : [{ title: lesson.title, wordIds: lesson.wordIds || [], tip: lesson.subtitle || '' }];
  const checks = Array.isArray(lesson.checks) ? lesson.checks : [];

  // Steps: 0..groups.length-1 = intro groups, groups.length..groups.length+checks.length-1 = checks, last = complete
  const totalSteps = groups.length + checks.length + 1;
  let stepIndex = 0;
  let checkAnswered = false;
  let checkSelectedVal = null;
  let checkCorrectCount = 0;
  let closed = false;

  const beforeLearned = new Set(gameState?.learnedWords || []);
  const beforeImmersion = Math.round(getImmersionPercentage(beforeLearned));
  const afterLearnedPreview = new Set([...beforeLearned, ...(lesson.wordIds || [])]);
  const afterImmersion = Math.round(getImmersionPercentage(afterLearnedPreview));

  const backdrop = document.createElement('div');
  backdrop.className = 'ct-modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-label', `Cantonese Lesson: ${lesson.title}`);

  container.innerHTML = '';
  container.appendChild(backdrop);

  function close() {
    if (closed) return;
    closed = true;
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

  function renderStepBar() {
    return `
      <div class="ct-step-bar" aria-label="Lesson progress">
        ${Array.from({ length: totalSteps }, (_, i) => {
          const cls = i < stepIndex ? 'done' : i === stepIndex ? 'active' : '';
          return `<div class="ct-step-seg ${cls}"></div>`;
        }).join('')}
      </div>
    `;
  }

  function renderGroupStep(groupIdx) {
    const group = groups[groupIdx];
    const words = (group.wordIds || []).map((id) => VOCAB_BY_ID[id]).filter(Boolean);
    const spotlight = group.toneSpotlight;

    const cardsHtml = words
      .map((w) => {
        const coloredJp = (w.syllables || [])
          .map((s) => `<span class="tone-${s.tone}">${escapeHtml(s.jp)}</span>`)
          .join(' ');
        const curvesHtml = (w.syllables || [])
          .map((s) => {
            const meta = TONE_META[s.tone] || TONE_META[1];
            return `
              <button type="button" class="ct-syllable-curve-box" data-lesson-tone="${s.tone}" title="Play Tone ${s.tone} (${meta.name} ${meta.contour})">
                <span class="ct-cjk" style="font-size:15px;font-weight:900;">${escapeHtml(s.char)}</span>
                ${renderToneCurveSVG(s.tone, { width: 42, height: 32 })}
                <span class="tone-${s.tone}" style="font-size:11px;font-weight:900;">${escapeHtml(s.jp)}</span>
              </button>
            `;
          })
          .join('');

        return `
          <div class="ct-vocab-card">
            <div class="ct-vocab-card-top">
              <div>
                <div class="ct-vocab-trad-lg">${escapeHtml(w.trad)}</div>
                <div class="ct-vocab-jp-row">${coloredJp}</div>
              </div>
              <div style="display:flex;flex-direction:column;gap:5px;">
                <button type="button" class="ct-btn ct-btn-sm ct-btn-gold" data-lesson-speak="${w.id}" title="Listen in Cantonese">🔊 Listen</button>
                <button type="button" class="ct-btn ct-btn-sm ct-btn-jade" data-lesson-tones="${w.id}" title="Hear pitch contour">🎵 Tones</button>
              </div>
            </div>
            <div class="ct-vocab-meaning">${escapeHtml(w.english)}</div>
            ${w.literal ? `<div style="font-size:12px;color:#475569;font-weight:700;">Literal: ${escapeHtml(w.literal)}</div>` : ''}
            <div class="ct-syllable-curves">${curvesHtml}</div>
            ${w.cultureNote ? `<div class="ct-vocab-note">💡 ${escapeHtml(w.cultureNote)}</div>` : ''}
          </div>
        `;
      })
      .join('');

    return `
      <div class="ct-modal ct-modal-lg">
        <div class="ct-modal-header">
          <div class="ct-modal-title-group">
            <span style="font-size:24px;">🎓</span>
            <div>
              <h2 class="ct-modal-title">Chapter ${lesson.chapter}: <span class="ct-cjk">${escapeHtml(lesson.cantoTitle || lesson.title)}</span></h2>
              <div class="ct-modal-subtitle">Part ${groupIdx + 1} of ${groups.length} — ${escapeHtml(group.title)}</div>
            </div>
          </div>
          <button type="button" class="ct-modal-close" id="ct-les-close" aria-label="Close lesson">✕</button>
        </div>

        <div class="ct-modal-body">
          ${renderStepBar()}

          ${
            groupIdx === 0 && lesson.introQuote
              ? `<div class="ct-dex-example" style="margin-bottom:12px;background:#dcfce7;border-color:#14532d;">
                  <div>
                    <div class="ct-cjk" style="font-size:18px;font-weight:900;color:#14532d;">"${escapeHtml(lesson.introQuote.canto)}"</div>
                    <div style="font-size:12.5px;font-weight:800;color:#059669;">${escapeHtml(lesson.introQuote.jyutping)}</div>
                    <div style="font-size:12.5px;font-weight:700;color:#334155;">${escapeHtml(lesson.introQuote.english)}</div>
                  </div>
                  <button type="button" class="ct-btn ct-btn-sm ct-btn-gold" id="ct-les-quote-play">🔊 Hear Greeting</button>
                </div>`
              : ''
          }

          ${group.tip ? `<div class="ct-lesson-intro-banner">🧭 <strong>Local Tip:</strong> ${escapeHtml(group.tip)}</div>` : ''}

          ${
            spotlight
              ? `<div class="ct-dex-example" style="margin-bottom:14px;background:#fff;border-color:${TONE_META[spotlight.tone]?.color || '#f59e0b'};">
                  <div style="display:flex;align-items:center;gap:12px;">
                    ${renderToneCurveSVG(spotlight.tone, { width: 52, height: 38 })}
                    <div>
                      <div style="font-weight:900;font-size:14px;color:${TONE_META[spotlight.tone]?.color || '#1e293b'};">🎵 Tone Spotlight: ${escapeHtml(spotlight.title)}</div>
                      <div style="font-size:12.5px;color:#475569;font-weight:700;">${escapeHtml(spotlight.note)}</div>
                    </div>
                  </div>
                  <button type="button" class="ct-btn ct-btn-sm ct-btn-gold" data-lesson-tone="${spotlight.tone}">🔊 Hear Tone ${spotlight.tone}</button>
                </div>`
              : ''
          }

          <div class="ct-lesson-cards">${cardsHtml}</div>
        </div>

        <div class="ct-modal-footer">
          <button type="button" class="ct-btn ct-btn-ghost" id="ct-les-prev" ${groupIdx === 0 ? 'disabled' : ''}>← Previous</button>
          <span style="font-size:12.5px;font-weight:700;color:#475569;">Tap 🔊 Listen on each card to train your ear!</span>
          <button type="button" class="ct-btn ct-btn-primary" id="ct-les-next">
            ${groupIdx + 1 < groups.length ? 'Next Group →' : checks.length > 0 ? 'Quick Check! →' : 'Complete Lesson →'}
          </button>
        </div>
      </div>
    `;
  }

  function renderCheckStep(checkIdx) {
    const check = checks[checkIdx];
    const targetVocab = check.targetWordId ? VOCAB_BY_ID[check.targetWordId] : null;
    const isListening = check.type === 'listening';

    const selectedOpt = (check.options || []).find((o) => o.value === checkSelectedVal);
    const isRight = Boolean(selectedOpt?.correct);

    return `
      <div class="ct-modal ct-modal-md">
        <div class="ct-modal-header">
          <div class="ct-modal-title-group">
            <span style="font-size:24px;">⚡</span>
            <div>
              <h2 class="ct-modal-title">Quick Check ${checkIdx + 1} of ${checks.length}</h2>
              <div class="ct-modal-subtitle">${escapeHtml(lesson.title)}</div>
            </div>
          </div>
          <button type="button" class="ct-modal-close" id="ct-les-close" aria-label="Close lesson">✕</button>
        </div>

        <div class="ct-modal-body">
          ${renderStepBar()}
          <div class="ct-quiz-card">
            <span class="ct-quiz-type-badge">${isListening ? '🔊 Listening Check' : '💬 Cantonese Check'}</span>
            <div class="ct-quiz-prompt">${escapeHtml(check.prompt)}</div>

            ${
              isListening
                ? `<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:12px;background:#fef3c7;border-radius:10px;border:2px solid #f59e0b;">
                    <button type="button" class="ct-btn ct-btn-gold" id="ct-check-play">🔊 Play Cantonese Audio</button>
                    <button type="button" class="ct-btn ct-btn-ghost" id="ct-check-slow">🐢 Slow</button>
                    ${targetVocab ? `<button type="button" class="ct-btn ct-btn-jade" id="ct-check-tones">🎵 Tones</button>` : ''}
                  </div>`
                : ''
            }

            <div class="ct-quiz-options">
              ${(check.options || [])
                .map((opt) => {
                  let cls = '';
                  if (checkAnswered) {
                    if (opt.correct) cls = 'correct';
                    else if (opt.value === checkSelectedVal && !opt.correct) cls = 'wrong';
                  }
                  return `
                    <button type="button" class="ct-quiz-option ${cls}" data-check-opt="${escapeHtml(opt.value)}" ${checkAnswered ? 'disabled' : ''}>
                      <div class="ct-cjk" style="font-size:18px;font-weight:900;">${escapeHtml(opt.label)}</div>
                      ${opt.sub ? `<div style="font-size:12.5px;color:#475569;margin-top:2px;">${escapeHtml(opt.sub)}</div>` : ''}
                    </button>
                  `;
                })
                .join('')}
            </div>

            ${
              checkAnswered
                ? `<div class="ct-feedback-bar ${isRight ? 'ok' : 'bad'}">
                    <span>
                      ${isRight ? '✅' : '💡'}
                      ${
                        isListening && (check.cantoPrompt || targetVocab?.trad)
                          ? `<strong class="ct-cjk">🗣️ ${escapeHtml(check.cantoPrompt || targetVocab.trad)}</strong>${targetVocab?.jyutping ? ` (${escapeHtml(targetVocab.jyutping)})` : ''} — `
                          : ''
                      }
                      ${escapeHtml(check.explanation || (isRight ? 'Awesome job!' : 'Good try — keep that phrase in mind!'))}
                    </span>
                  </div>`
                : ''
            }
          </div>
        </div>

        <div class="ct-modal-footer">
          <span style="font-size:12.5px;font-weight:700;color:#475569;">Immediate feedback builds strong Cantonese recall!</span>
          <button type="button" class="ct-btn ct-btn-primary" id="ct-les-next" ${checkAnswered ? '' : 'disabled'}>
            ${checkIdx + 1 < checks.length ? 'Next Check →' : 'See Celebration! 🎉'}
          </button>
        </div>
      </div>
    `;
  }

  function renderCompleteStep() {
    const unlockedWords = (lesson.wordIds || []).map((id) => VOCAB_BY_ID[id]).filter(Boolean);

    return `
      <div class="ct-modal ct-modal-md">
        <div class="ct-modal-header">
          <div class="ct-modal-title-group">
            <span style="font-size:24px;">🎉</span>
            <div>
              <h2 class="ct-modal-title">Lesson Complete! <span class="ct-cjk">好犀利！</span></h2>
              <div class="ct-modal-subtitle">${escapeHtml(lesson.cantoTitle || lesson.title)}</div>
            </div>
          </div>
          <button type="button" class="ct-modal-close" id="ct-les-finish-x" aria-label="Finish lesson">✕</button>
        </div>

        <div class="ct-modal-body">
          ${renderStepBar()}
          <div class="ct-lesson-complete">
            <div style="font-size:52px;line-height:1;">🏮</div>
            <h3 style="margin:0;font-size:24px;color:#14532d;">${unlockedWords.length} Cantonese Words Unlocked!</h3>
            <p style="margin:0;font-size:14.5px;color:#475569;font-weight:700;max-width:520px;line-height:1.5;">
              ${escapeHtml(lesson.completionMessage || 'Watch how NPC dialogue and signs across Guangzhou transform into real Cantonese!')}
            </p>

            <div class="ct-immersion-meter">
              <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:900;margin-bottom:6px;">
                <span style="color:#14532d;">🏮 World Cantonese Immersion</span>
                <span style="color:#e11d48;">${beforeImmersion}% → ${afterImmersion}%</span>
              </div>
              <div class="ct-progress-track">
                <div class="ct-progress-fill" style="width:${afterImmersion}%"></div>
              </div>
            </div>

            ${
              checks.length > 0
                ? `<span class="tone-pill tone-bg-3">Quick Check Score: ${checkCorrectCount}/${checks.length}</span>`
                : ''
            }

            <div class="ct-unlocked-chips">
              ${unlockedWords
                .map(
                  (w) => `
                    <button type="button" class="ct-unlocked-chip" data-lesson-speak="${w.id}" title="Click to hear ${escapeHtml(w.trad)}">
                      <span class="ct-cjk" style="font-size:16px;">${escapeHtml(w.trad)}</span>
                      <span style="font-size:12px;color:#059669;">${escapeHtml(w.jyutping)}</span>
                      <span>🔊</span>
                    </button>
                  `
                )
                .join('')}
            </div>
          </div>
        </div>

        <div class="ct-modal-footer">
          <span style="font-size:12.5px;font-weight:700;color:#475569;">All unlocked words are now in your 粵字冊 CantoDex & Smart Test!</span>
          <button type="button" class="ct-btn ct-btn-primary ct-btn-lg" id="ct-les-complete-btn">
            ✨ Back to 廣州!
          </button>
        </div>
      </div>
    `;
  }

  const teacherChar = lesson.teacherId || undefined;

  function wireAudioButtons() {
    backdrop.querySelector('#ct-les-quote-play')?.addEventListener('click', () => {
      if (lesson.introQuote) {
        audioEngine?.speakCantonese?.(lesson.introQuote.canto, {
          character: teacherChar,
          jyutping: lesson.introQuote.jyutping,
        });
      }
    });

    backdrop.querySelectorAll('[data-lesson-speak]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const w = VOCAB_BY_ID[btn.getAttribute('data-lesson-speak')];
        if (w) {
          audioEngine?.speakCantonese?.(w.trad, {
            character: teacherChar,
            jyutping: w.jyutping,
            tones: w.tones,
            wordId: w.id,
          });
        }
      });
    });

    backdrop.querySelectorAll('[data-lesson-tones]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const w = VOCAB_BY_ID[btn.getAttribute('data-lesson-tones')];
        if (w) {
          audioEngine?.playWordTones?.(w.tones || w.jyutping);
        }
      });
    });

    backdrop.querySelectorAll('[data-lesson-tone]').forEach((btn) => {
      btn.addEventListener('click', () => {
        audioEngine?.playToneContour?.(Number(btn.getAttribute('data-lesson-tone')));
      });
    });
  }

  function render() {
    if (stepIndex < groups.length) {
      backdrop.innerHTML = renderGroupStep(stepIndex);
      wireAudioButtons();

      backdrop.querySelector('#ct-les-close')?.addEventListener('click', close);
      backdrop.querySelector('#ct-les-prev')?.addEventListener('click', () => {
        if (stepIndex > 0) {
          stepIndex -= 1;
          audioEngine?.playSfx?.('blip');
          render();
        }
      });
      backdrop.querySelector('#ct-les-next')?.addEventListener('click', () => {
        stepIndex += 1;
        checkAnswered = false;
        checkSelectedVal = null;
        audioEngine?.playSfx?.('select');
        render();
      });
      return;
    }

    const checkIdx = stepIndex - groups.length;
    if (checkIdx < checks.length) {
      const check = checks[checkIdx];
      const targetVocab = check.targetWordId ? VOCAB_BY_ID[check.targetWordId] : null;
      backdrop.innerHTML = renderCheckStep(checkIdx);

      backdrop.querySelector('#ct-les-close')?.addEventListener('click', close);

      const playCheckAudio = (slow = false) => {
        const text = check.cantoPrompt || targetVocab?.trad || '';
        audioEngine?.speakCantonese?.(text, {
          character: teacherChar,
          jyutping: targetVocab?.jyutping,
          tones: targetVocab?.tones,
          slow,
        });
      };

      backdrop.querySelector('#ct-check-play')?.addEventListener('click', () => playCheckAudio(false));
      backdrop.querySelector('#ct-check-slow')?.addEventListener('click', () => playCheckAudio(true));
      backdrop.querySelector('#ct-check-tones')?.addEventListener('click', () => {
        if (targetVocab) audioEngine?.playWordTones?.(targetVocab.tones || targetVocab.jyutping);
      });

      if (check.type === 'listening' && !checkAnswered) {
        window.setTimeout(() => {
          if (!closed) playCheckAudio(false);
        }, 160);
      }

      backdrop.querySelectorAll('[data-check-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (checkAnswered) return;
          checkAnswered = true;
          checkSelectedVal = btn.getAttribute('data-check-opt');
          const opt = (check.options || []).find((o) => o.value === checkSelectedVal);
          if (opt?.correct) {
            checkCorrectCount += 1;
            audioEngine?.playSfx?.('correct');
          } else {
            audioEngine?.playSfx?.('wrong');
          }
          render();
        });
      });

      backdrop.querySelector('#ct-les-next')?.addEventListener('click', () => {
        stepIndex += 1;
        checkAnswered = false;
        checkSelectedVal = null;
        audioEngine?.playSfx?.('select');
        render();
      });
      return;
    }

    // Complete step!
    audioEngine?.playSfx?.('lesson');
    backdrop.innerHTML = renderCompleteStep();
    wireAudioButtons();

    const finish = () => {
      if (closed) return;
      closed = true;
      if (backdrop.parentNode === container) {
        container.removeChild(backdrop);
      }
      onComplete?.(lesson);
    };

    backdrop.querySelector('#ct-les-complete-btn')?.addEventListener('click', finish);
    backdrop.querySelector('#ct-les-finish-x')?.addEventListener('click', finish);
  }

  render();
  return { close };
}
