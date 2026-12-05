import { ITEMS_BY_ID } from '../data/items.js';
import { CHOP_STAMPS_BY_ID } from '../data/quests.js';
import { getNpcPortrait } from '../graphics/sprites.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const KIND_LABELS = {
  conversation: '💬 Conversation',
  grammar: '📐 Grammar',
  listening: '🔊 Listening',
};

export function openChopTrialModal(
  container,
  { trial, gameState, audioEngine, onComplete, onClose }
) {
  if (!container || !trial) return { close() {} };

  const questions = Array.isArray(trial.questions) ? trial.questions : [];
  let qIndex = 0; // 0..questions.length-1 = questions, questions.length = stamp slam celebration
  let answeredCorrect = false;
  let pickedIndex = null;
  let triedWrong = new Set();
  let wrongHintText = '';
  let closed = false;

  const backdrop = document.createElement('div');
  backdrop.className = 'ct-modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-label', `District Chop Trial: ${trial.title}`);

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

  function drawMasterPortrait(canvasId) {
    const canvas = backdrop.querySelector(`#${canvasId}`);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    try {
      const portrait = getNpcPortrait(trial.masterStyle || trial.masterId);
      if (portrait) ctx.drawImage(portrait, 0, 0, canvas.width, canvas.height);
    } catch {
      // Graceful fallback
    }
  }

  function speakMaster(text, jyutping = '') {
    if (!text) return;
    audioEngine?.speakCantonese?.(text, {
      character: trial.masterStyle || trial.masterId,
      jyutping,
    });
  }

  function renderStepBar() {
    return `
      <div class="ct-step-bar" aria-label="Chop Trial progress">
        ${questions
          .map(
            (_, i) =>
              `<div class="ct-step-seg ${i < qIndex ? 'done' : i === qIndex ? 'active' : ''}"></div>`
          )
          .join('')}
      </div>
    `;
  }

  function renderCelebration() {
    const stamp = CHOP_STAMPS_BY_ID[trial.stampId];
    const rewardItem = trial.rewardItemId ? ITEMS_BY_ID[trial.rewardItemId] : null;
    audioEngine?.playSfx?.('stamp');
    if (trial.passLine?.canto) {
      window.setTimeout(() => {
        if (!closed) speakMaster(trial.passLine.canto, trial.passLine.jyutping);
      }, 280);
    }

    backdrop.innerHTML = `
      <div class="ct-modal ct-modal-md">
        <div class="ct-modal-header" style="background:linear-gradient(135deg,#7f1d1d 0%,#b91c1c 100%);">
          <div class="ct-modal-title-group">
            <span style="font-size:24px;">🏮</span>
            <div>
              <h2 class="ct-modal-title">Chop Trial Passed! <span class="ct-cjk">蓋印成功！</span></h2>
              <div class="ct-modal-subtitle">Chapter ${trial.chapter} · ${escapeHtml(trial.title)}</div>
            </div>
          </div>
          <button type="button" class="ct-modal-close" id="ct-trial-finish-x" aria-label="Accept stamp">✕</button>
        </div>

        <div class="ct-modal-body">
          <div class="ct-stamp-slam-stage">
            <div class="ct-stamp-slam-seal">
              <div style="font-size:18px;line-height:1;">${stamp?.icon || '🏮'}</div>
              <div style="font-size:32px;line-height:1.05;letter-spacing:0.08em;">${escapeHtml(stamp?.sealText || '廣州')}</div>
              <div style="font-size:11px;letter-spacing:0.14em;">廣州</div>
            </div>

            <div>
              <h3 style="margin:0;font-size:23px;color:#991b1b;">
                <span class="ct-cjk">${escapeHtml(stamp?.cantoName || '廣州印')}</span> · ${escapeHtml(stamp?.englishName || 'District Chop Stamp')}
              </h3>
              ${stamp?.jyutpingName ? `<div style="font-size:13px;font-weight:800;color:#059669;margin-top:2px;">${escapeHtml(stamp.jyutpingName)}</div>` : ''}
            </div>

            ${
              trial.passLine
                ? `<div class="ct-sk-counter" style="width:100%;text-align:left;margin-bottom:4px;">
                    <canvas id="ct-trial-pass-portrait" class="ct-dialogue-portrait" width="64" height="64"></canvas>
                    <div class="ct-sk-bubble">
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:3px;">
                        <strong style="font-size:13px;color:#14532d;"><span class="ct-cjk">${escapeHtml(trial.masterCantoName)}</span> ${escapeHtml(trial.masterName)}</strong>
                        <button type="button" class="ct-btn ct-btn-sm ct-btn-gold" id="ct-trial-pass-play">🔊 Listen</button>
                      </div>
                      <div class="ct-cjk" style="font-size:17px;font-weight:900;color:#1e293b;">"${escapeHtml(trial.passLine.canto)}"</div>
                      <div style="font-size:12px;font-weight:800;color:#059669;">${escapeHtml(trial.passLine.jyutping)}</div>
                      <div style="font-size:12.5px;font-weight:700;color:#475569;margin-top:2px;">🇬🇧 ${escapeHtml(trial.passLine.english)}</div>
                    </div>
                  </div>`
                : ''
            }

            ${
              rewardItem
                ? `<div class="ct-heritage-box" style="width:100%;text-align:left;display:flex;align-items:center;gap:10px;">
                    <div class="ct-item-icon-box">${escapeHtml(rewardItem.icon)}</div>
                    <div>
                      <div style="font-size:12px;text-transform:uppercase;letter-spacing:0.05em;color:#b45309;">🎒 Bonus Keepsake Added to Bag!</div>
                      <div style="font-size:15px;font-weight:900;color:#14532d;">
                        <span class="ct-cjk">${escapeHtml(rewardItem.canto)}</span> · ${escapeHtml(rewardItem.name)}
                      </div>
                      <div style="font-size:12px;color:#475569;">${escapeHtml(rewardItem.description)}</div>
                    </div>
                  </div>`
                : ''
            }
          </div>
        </div>

        <div class="ct-modal-footer">
          <span style="font-size:12.5px;font-weight:700;color:#475569;">Stamped permanently into your 尋根印章冊 Guangzhou Roots Chop Book!</span>
          <button type="button" class="ct-btn ct-btn-primary ct-btn-lg" id="ct-trial-accept">
            🏮 Accept Chop Stamp!
          </button>
        </div>
      </div>
    `;

    drawMasterPortrait('ct-trial-pass-portrait');
    backdrop.querySelector('#ct-trial-pass-play')?.addEventListener('click', () => {
      speakMaster(trial.passLine?.canto, trial.passLine?.jyutping);
    });

    const finish = () => {
      if (closed) return;
      closed = true;
      if (backdrop.parentNode === container) {
        container.removeChild(backdrop);
      }
      onComplete?.(trial);
    };

    backdrop.querySelector('#ct-trial-accept')?.addEventListener('click', finish);
    backdrop.querySelector('#ct-trial-finish-x')?.addEventListener('click', finish);
  }

  function renderQuestion() {
    if (qIndex >= questions.length) {
      renderCelebration();
      return;
    }

    const q = questions[qIndex];
    const kindLabel = KIND_LABELS[q.kind] || '💬 Chop Trial';
    const isLast = qIndex >= questions.length - 1;

    backdrop.innerHTML = `
      <div class="ct-modal ct-modal-lg">
        <div class="ct-modal-header" style="background:linear-gradient(135deg,#7f1d1d 0%,#b91c1c 100%);">
          <div class="ct-modal-title-group">
            <span style="font-size:24px;">🏮</span>
            <div>
              <h2 class="ct-modal-title"><span class="ct-cjk">${escapeHtml(trial.cantoTitle)}</span> · ${escapeHtml(trial.title)}</h2>
              <div class="ct-modal-subtitle">Round ${qIndex + 1} of ${questions.length} · Challenge with ${escapeHtml(trial.masterCantoName)} ${escapeHtml(trial.masterName)}</div>
            </div>
          </div>
          <button type="button" class="ct-modal-close" id="ct-trial-close" aria-label="Close Chop Trial">✕</button>
        </div>

        <div class="ct-modal-body">
          ${renderStepBar()}

          ${
            qIndex === 0 && trial.introLine
              ? `<div class="ct-trial-banner">
                  <div style="flex:1;min-width:0;">
                    <div class="ct-cjk" style="font-size:15.5px;font-weight:900;color:#fde68a;">"${escapeHtml(trial.introLine.canto)}"</div>
                    <div style="font-size:12px;color:#fef3c7;font-weight:700;margin-top:2px;">${escapeHtml(trial.introLine.english)}</div>
                  </div>
                  <button type="button" class="ct-btn ct-btn-sm ct-btn-gold" id="ct-trial-intro-play">🔊 Intro</button>
                </div>`
              : ''
          }

          <div class="ct-quiz-card">
            <span class="ct-quiz-type-badge">${kindLabel}</span>

            <div class="ct-sk-counter" style="margin-bottom:2px;">
              <canvas id="ct-trial-portrait" class="ct-dialogue-portrait" width="64" height="64"></canvas>
              <div class="ct-sk-bubble">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                  <strong style="font-size:13px;color:#991b1b;"><span class="ct-cjk">${escapeHtml(trial.masterCantoName)}</span> ${escapeHtml(trial.masterName)} asks:</strong>
                  <button type="button" class="ct-btn ct-btn-sm ct-btn-gold" id="ct-trial-speak">🔊 Listen</button>
                </div>
                <div class="ct-cjk" style="font-size:20px;font-weight:900;color:#1e293b;">"${escapeHtml(q.masterCanto)}"</div>
                ${q.masterJyutping ? `<div style="font-size:12.5px;color:#059669;font-weight:800;margin-top:2px;">${escapeHtml(q.masterJyutping)}</div>` : ''}
                ${q.masterEnglish ? `<div style="font-size:12.5px;color:#475569;font-weight:700;margin-top:2px;">🇬🇧 ${escapeHtml(q.masterEnglish)}</div>` : ''}
              </div>
            </div>

            <div class="ct-quiz-prompt" style="font-size:16px;">${escapeHtml(q.prompt)}</div>

            ${
              wrongHintText && !answeredCorrect
                ? `<div class="ct-dialogue-hint" role="alert">
                    <strong>💡 ${escapeHtml(trial.masterCantoName)} gives you a hint (Try again!):</strong>
                    <span>${escapeHtml(wrongHintText)}</span>
                  </div>`
                : ''
            }

            <div class="ct-quiz-options">
              ${(q.options || [])
                .map((opt, idx) => {
                  const isTriedWrong = triedWrong.has(idx);
                  let cls = '';
                  if (answeredCorrect && opt.isCorrect) cls = 'correct';
                  else if (isTriedWrong) cls = 'wrong';
                  return `
                    <button type="button" class="ct-quiz-option ${cls}" data-trial-opt="${idx}" ${answeredCorrect || isTriedWrong ? 'disabled' : ''}>
                      <div class="ct-cjk" style="font-size:17px;font-weight:900;">${escapeHtml(opt.label || opt.canto)}</div>
                      ${opt.jyutping ? `<div style="font-size:12px;color:#059669;font-weight:800;margin-top:2px;">${escapeHtml(opt.jyutping)}</div>` : ''}
                      ${(answeredCorrect || isTriedWrong) && opt.english ? `<div style="font-size:12px;color:#475569;margin-top:2px;">${escapeHtml(opt.english)}</div>` : ''}
                    </button>
                  `;
                })
                .join('')}
            </div>

            ${
              answeredCorrect
                ? `<div class="ct-feedback-bar ok">
                    <span>✅ ${escapeHtml(q.explanation || 'Excellent Cantonese!')}</span>
                    <button type="button" class="ct-btn ct-btn-sm ct-btn-primary" id="ct-trial-next">
                      ${isLast ? '🏮 Claim Chop Stamp! →' : 'Next Question →'}
                    </button>
                  </div>`
                : ''
            }
          </div>
        </div>

        <div class="ct-modal-footer">
          <span style="font-size:12px;font-weight:700;color:#475569;">No stress — if you miss a question, ${escapeHtml(trial.masterName)} gives a hint so you can retry!</span>
          <button type="button" class="ct-btn ct-btn-sm ct-btn-ghost" id="ct-trial-exit">Leave Trial (Esc)</button>
        </div>
      </div>
    `;

    drawMasterPortrait('ct-trial-portrait');

    backdrop.querySelector('#ct-trial-close')?.addEventListener('click', close);
    backdrop.querySelector('#ct-trial-exit')?.addEventListener('click', close);
    backdrop.querySelector('#ct-trial-intro-play')?.addEventListener('click', () => {
      speakMaster(trial.introLine?.canto, trial.introLine?.jyutping);
    });
    backdrop.querySelector('#ct-trial-speak')?.addEventListener('click', () => {
      speakMaster(q.masterCanto, q.masterJyutping);
    });

    backdrop.querySelectorAll('[data-trial-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answeredCorrect) return;
        const idx = Number(btn.getAttribute('data-trial-opt'));
        const opt = q.options?.[idx];
        if (!opt) return;

        if (opt.isCorrect) {
          answeredCorrect = true;
          pickedIndex = idx;
          wrongHintText = '';
          audioEngine?.playSfx?.('correct');
          if (opt.canto) {
            audioEngine?.speakCantonese?.(opt.canto, {
              character: 'chloe',
              gender: 'female',
              jyutping: opt.jyutping,
            });
          }
          renderQuestion();
        } else {
          triedWrong.add(idx);
          wrongHintText = q.hint || 'Listen closely to the Cantonese prompt and try another reply!';
          audioEngine?.playSfx?.('wrong');
          renderQuestion();
        }
      });
    });

    backdrop.querySelector('#ct-trial-next')?.addEventListener('click', () => {
      qIndex += 1;
      answeredCorrect = false;
      pickedIndex = null;
      triedWrong = new Set();
      wrongHintText = '';
      audioEngine?.playSfx?.('select');
      renderQuestion();
      if (qIndex < questions.length) {
        const nextQ = questions[qIndex];
        window.setTimeout(() => {
          if (!closed && questions[qIndex]?.id === nextQ.id) {
            speakMaster(nextQ.masterCanto, nextQ.masterJyutping);
          }
        }, 180);
      }
    });
  }

  renderQuestion();
  if (questions[0]?.masterCanto) {
    window.setTimeout(() => {
      if (!closed && qIndex === 0) {
        speakMaster(questions[0].masterCanto, questions[0].masterJyutping);
      }
    }, 180);
  }

  return { close };
}
