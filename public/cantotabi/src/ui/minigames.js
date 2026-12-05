import { TONE_META } from '../contracts.js';
import { VOCAB } from '../data/vocab.js';
import { getNpcPortrait } from '../graphics/sprites.js';
import { renderToneCurveSVG } from '../systems/immersion.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// =========================================================================
// SAI KWAN YUM CHA RUSH MENU & ORDERS (西關茶居落單)
// =========================================================================
const SK_DRINKS = [
  { id: 'naai_caa', trad: '奶茶', jp: 'naai5 caa4', en: 'Milk Tea', orderEn: 'milk tea', emoji: '🧋', vocabId: 'naai_caa' },
  { id: 'caa', trad: '茶', jp: 'caa4', en: 'Tea', orderEn: 'tea', emoji: '🍵', vocabId: 'jam_caa' },
  { id: 'seoi', trad: '水', jp: 'seoi2', en: 'Water', orderEn: 'water', emoji: '💧', vocabId: 'seoi' },
];

const SK_FOODS = [
  { id: 'coeng_fan', trad: '腸粉', jp: 'coeng2 fan2', en: 'Cheung Fun', orderEn: 'rice noodle roll', emoji: '🥢', vocabId: 'coeng_fan' },
  { id: 'haa_gaau', trad: '蝦餃', jp: 'haa1 gaau2', en: 'Har Gow', orderEn: 'har gow', emoji: '🥟', vocabId: 'haa_gaau' },
  { id: 'siu_maai', trad: '燒賣', jp: 'siu1 maai2', en: 'Siu Mai', orderEn: 'siu mai', emoji: '🧆', vocabId: 'siu_maai' },
  { id: 'caa_siu_baau', trad: '叉燒包', jp: 'caa1 siu1 baau1', en: 'Char Siu Bao', orderEn: 'char siu bao', emoji: '🥯', vocabId: 'caa_siu_baau' },
];

const SK_CUSTOMERS = [
  { name: 'Uncle Wing', style: 'uncle_wing', gender: 'male' },
  { name: 'Auntie Mei', style: 'auntie_mei', gender: 'female' },
  { name: 'Chef Keung', style: 'chef_keung', gender: 'male' },
  { name: 'Hawker Fan', style: 'hawker_fan', gender: 'female' },
  { name: 'Musician Fai', style: 'musician_fai', gender: 'male' },
  { name: 'Barista Sisi', style: 'barista_sisi', gender: 'female' },
  { name: 'Metro Clerk', style: 'metro_clerk', gender: 'male' },
  { name: 'Student Lok', style: 'student_lok', gender: 'female' },
];

function generateSaiKwanOrder(difficulty = 0) {
  const customer = pickRandom(SK_CUSTOMERS);
  const wantDrink = Math.random() < 0.85;
  const wantFood = !wantDrink || Math.random() < (difficulty >= 2 ? 0.8 : 0.65);

  const items = [];
  const cantoParts = [];
  const jpParts = [];
  const enParts = [];
  const vocabIds = ['m_goi'];

  if (wantDrink) {
    const temp = Math.random() < 0.55 ? 'dung' : 'jit';
    const drink = pickRandom(SK_DRINKS);
    const key = `${temp}_${drink.id}`;
    items.push({
      key,
      label: `${temp === 'dung' ? '🧊 凍' : '♨️ 熱'}${drink.trad}`,
      en: `${temp === 'dung' ? 'Iced' : 'Hot'} ${drink.en}`,
    });
    cantoParts.push(`一杯${temp === 'dung' ? '凍' : '熱'}${drink.trad}`);
    jpParts.push(`jat1 bui1 ${temp === 'dung' ? 'dung3' : 'jit6'} ${drink.jp}`);
    enParts.push(`one cup of ${temp === 'dung' ? 'iced' : 'hot'} ${drink.orderEn}`);
    vocabIds.push('jat_bui', temp, drink.vocabId);
  }

  if (wantFood) {
    const food = pickRandom(SK_FOODS);
    items.push({
      key: food.id,
      label: `${food.emoji} ${food.trad}`,
      en: food.en,
    });
    cantoParts.push(`一個${food.trad}`);
    jpParts.push(`jat1 go3 ${food.jp}`);
    enParts.push(`one ${food.orderEn}`);
    vocabIds.push('jat_go', food.vocabId);
  }

  const canto = `唔該，${cantoParts.join('同')}！`;
  const jyutping = `m4 goi1, ${jpParts.join(' tung4 ')}!`;
  const english = `Excuse me, ${enParts.join(' and ')}!`;

  return { customer, items, canto, jyutping, english, vocabIds };
}

function normalizeGameId(gameId) {
  if (!gameId) return null;
  const id = String(gameId).toLowerCase();
  if (id.includes('tone')) return 'tone_dash';
  if (id.includes('sai') || id.includes('kwan') || id.includes('rush') || id.includes('bistro') || id.includes('yum')) {
    return 'sai_kwan_rush';
  }
  return null;
}

export function openMinigameModal(
  container,
  { gameId = null, gameState, audioEngine, onClose }
) {
  if (!container) return { close() {} };

  let activeGame = normalizeGameId(gameId); // null | 'tone_dash' | 'sai_kwan_rush'
  let closed = false;
  let timerId = null;
  let keyHandler = null;

  const backdrop = document.createElement('div');
  backdrop.className = 'ct-modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-label', 'Cantonese Minigames');

  container.innerHTML = '';
  container.appendChild(backdrop);

  function clearActiveTimersAndKeys() {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
    if (keyHandler) {
      window.removeEventListener('keydown', keyHandler);
      keyHandler = null;
    }
  }

  function close() {
    if (closed) return;
    closed = true;
    clearActiveTimersAndKeys();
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

  // =========================================================================
  // VIEW 0: MINIGAME SELECTOR
  // =========================================================================
  function renderPicker() {
    clearActiveTimersAndKeys();
    const toneBest = gameState?.minigameBest?.tone_dash || 0;
    const skBest = gameState?.minigameBest?.sai_kwan_rush || 0;

    backdrop.innerHTML = `
      <div class="ct-modal ct-modal-md">
        <div class="ct-modal-header">
          <div class="ct-modal-title-group">
            <span style="font-size:24px;">🎮</span>
            <div>
              <h2 class="ct-modal-title"><span class="ct-cjk">小遊戲</span> Guangzhou Arcade</h2>
              <div class="ct-modal-subtitle">Train your ear & order dim sum like a Guangzhou local!</div>
            </div>
          </div>
          <button type="button" class="ct-modal-close" id="ct-mg-close" aria-label="Close Minigames">✕</button>
        </div>

        <div class="ct-modal-body">
          <div class="ct-mg-picker">
            <div class="ct-mg-card">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span style="font-size:32px;">🎵</span>
                <span class="tone-pill tone-bg-2">Best: ${toneBest}</span>
              </div>
              <h3 style="margin:0;font-size:19px;color:#14532d;"><span class="ct-cjk">聲調衝刺</span> Tone Dash</h3>
              <p style="margin:0;font-size:13.5px;color:#475569;line-height:1.45;">
                Hear real Cantonese words & 6-tone pitch contours! Slam the matching tone pad (1–6) to build huge combo multipliers over 10 rounds.
              </p>
              <button type="button" class="ct-btn ct-btn-primary" id="ct-play-tonedash" style="margin-top:auto;">
                ▶ Play Tone Dash
              </button>
            </div>

            <div class="ct-mg-card">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span style="font-size:32px;">🥢</span>
                <span class="tone-pill tone-bg-3">Best: ${skBest}</span>
              </div>
              <h3 style="margin:0;font-size:19px;color:#14532d;"><span class="ct-cjk">西關茶居落單</span> Sai Kwan Yum Cha Rush</h3>
              <p style="margin:0;font-size:13.5px;color:#475569;line-height:1.45;">
                60-second Sai Kwan bistro rush — way livelier than Sunday dim sum on Valley Blvd! Listen to locals ordering milk tea, cheung fun &amp; dim sum, build their tray, and serve fast!
              </p>
              <button type="button" class="ct-btn ct-btn-jade" id="ct-play-saikwan" style="margin-top:auto;">
                ▶ Play Sai Kwan Rush
              </button>
            </div>
          </div>
        </div>

        <div class="ct-modal-footer">
          <span style="font-size:12.5px;font-weight:700;color:#475569;">Minigames also boost your SRS word mastery!</span>
          <button type="button" class="ct-btn ct-btn-sm" id="ct-mg-cancel">Close (Esc)</button>
        </div>
      </div>
    `;

    backdrop.querySelector('#ct-mg-close')?.addEventListener('click', close);
    backdrop.querySelector('#ct-mg-cancel')?.addEventListener('click', close);
    backdrop.querySelector('#ct-play-tonedash')?.addEventListener('click', () => {
      audioEngine?.playSfx?.('confirm');
      activeGame = 'tone_dash';
      startToneDash();
    });
    backdrop.querySelector('#ct-play-saikwan')?.addEventListener('click', () => {
      audioEngine?.playSfx?.('confirm');
      activeGame = 'sai_kwan_rush';
      startSaiKwanRush();
    });
  }

  // =========================================================================
  // MINIGAME 1: TONE DASH (聲調衝刺)
  // =========================================================================
  function startToneDash() {
    clearActiveTimersAndKeys();

    const learnedPool = VOCAB.filter(
      (v) => gameState?.learnedWords?.has(v.id) && Array.isArray(v.syllables) && v.syllables.length > 0
    );
    const pool = learnedPool.length >= 6 ? learnedPool : VOCAB.filter((v) => v.chapter <= 2 && v.syllables?.length > 0);

    const TOTAL_ROUNDS = 10;
    let round = 0;
    let score = 0;
    let streak = 0;
    let bestStreak = 0;
    let correctCount = 0;
    let locked = false;
    let currentQ = null;
    let feedback = null;

    function nextQuestion() {
      const vocab = pickRandom(pool);
      const sylIdx = Math.floor(Math.random() * vocab.syllables.length);
      const targetSyl = vocab.syllables[sylIdx];
      currentQ = { vocab, sylIdx, targetSyl };
      locked = false;
      feedback = null;
      renderToneDash();
      window.setTimeout(() => {
        if (!closed && activeGame === 'tone_dash') {
          playCurrentAudio();
        }
      }, 140);
    }

    function playCurrentAudio() {
      if (!currentQ) return;
      audioEngine?.speakCantonese?.(currentQ.vocab.trad, {
        jyutping: currentQ.vocab.jyutping,
        tones: currentQ.vocab.tones,
      });
    }

    function submitTone(pickedTone) {
      if (locked || !currentQ) return;
      locked = true;
      const expected = currentQ.targetSyl.tone;
      const isRight = pickedTone === expected;

      if (isRight) {
        streak += 1;
        bestStreak = Math.max(bestStreak, streak);
        correctCount += 1;
        const mult = streak >= 6 ? 3 : streak >= 3 ? 2 : streak >= 2 ? 1.5 : 1;
        const pts = Math.round(100 * mult);
        score += pts;
        audioEngine?.playSfx?.('correct');
        feedback = {
          ok: true,
          picked: pickedTone,
          expected,
          msg: `Spot on! Tone ${expected} (${TONE_META[expected].name} ${TONE_META[expected].contour}) · +${pts} pts`,
        };
        if (gameState?.learnedWords?.has(currentQ.vocab.id)) {
          gameState.recordSrsResult(currentQ.vocab.id, 4);
        }
      } else {
        streak = 0;
        audioEngine?.playSfx?.('wrong');
        window.setTimeout(() => {
          if (!closed && activeGame === 'tone_dash') audioEngine?.playToneContour?.(expected);
        }, 220);
        feedback = {
          ok: false,
          picked: pickedTone,
          expected,
          msg: `Close! "${currentQ.targetSyl.char}" is ${currentQ.targetSyl.jp} — Tone ${expected} (${TONE_META[expected].name} ${TONE_META[expected].contour}).`,
        };
      }

      renderToneDash();
    }

    function renderToneDashSummary() {
      clearActiveTimersAndKeys();
      const isNewBest = gameState?.recordMinigameScore?.('tone_dash', score);
      const best = gameState?.minigameBest?.tone_dash || score;
      audioEngine?.playSfx?.('quest');

      backdrop.innerHTML = `
        <div class="ct-modal ct-modal-md">
          <div class="ct-modal-header">
            <div class="ct-modal-title-group">
              <span style="font-size:24px;">🏆</span>
              <div>
                <h2 class="ct-modal-title"><span class="ct-cjk">聲調衝刺</span> Tone Dash Complete!</h2>
                <div class="ct-modal-subtitle">${isNewBest ? '🎉 New High Score!' : `Personal Best: ${best}`}</div>
              </div>
            </div>
            <button type="button" class="ct-modal-close" id="ct-td-close">✕</button>
          </div>
          <div class="ct-modal-body">
            <div class="ct-lesson-complete">
              <div style="font-size:52px;line-height:1;">${correctCount >= 8 ? '🌟' : correctCount >= 5 ? '🎵' : '💪'}</div>
              <h3 style="margin:0;font-size:26px;color:#14532d;">Score: ${score}</h3>
              <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;">
                <span class="tone-pill tone-bg-3">Accuracy: ${correctCount}/${TOTAL_ROUNDS}</span>
                <span class="tone-pill tone-bg-2">Best Streak: ${bestStreak}🔥</span>
                <span class="tone-pill tone-bg-5">High Score: ${best}</span>
              </div>
              <p style="margin:4px 0 0;color:#475569;font-weight:700;max-width:440px;">
                ${
                  correctCount >= 8
                    ? 'Incredible ear for Cantonese pitch contours! You hear the 6 tones like a Shangxiajiu regular.'
                    : 'Great warm-up! Listen for high vs. low level tones (1, 3, 6) and rising glides (2, 5).'
                }
              </p>
            </div>
          </div>
          <div class="ct-modal-footer">
            <button type="button" class="ct-btn ct-btn-ghost" id="ct-td-menu">← All Minigames</button>
            <div style="display:flex;gap:8px;">
              <button type="button" class="ct-btn ct-btn-primary" id="ct-td-again">🔁 Play Again</button>
              <button type="button" class="ct-btn ct-btn-jade" id="ct-td-done">Finish</button>
            </div>
          </div>
        </div>
      `;

      backdrop.querySelector('#ct-td-close')?.addEventListener('click', close);
      backdrop.querySelector('#ct-td-done')?.addEventListener('click', close);
      backdrop.querySelector('#ct-td-menu')?.addEventListener('click', renderPicker);
      backdrop.querySelector('#ct-td-again')?.addEventListener('click', startToneDash);
    }

    function renderToneDash() {
      const mult = streak >= 6 ? 'x3' : streak >= 3 ? 'x2' : streak >= 2 ? 'x1.5' : 'x1';
      const wordHtml = currentQ.vocab.syllables
        .map((s, idx) =>
          idx === currentQ.sylIdx
            ? `<span class="ct-tonedash-highlight">${escapeHtml(s.char)}</span>`
            : `<span>${escapeHtml(s.char)}</span>`
        )
        .join('');

      const jpMask = currentQ.targetSyl.jp.replace(/[1-6]$/, '?');

      backdrop.innerHTML = `
        <div class="ct-modal ct-modal-lg">
          <div class="ct-modal-header">
            <div class="ct-modal-title-group">
              <span style="font-size:22px;">🎵</span>
              <div>
                <h2 class="ct-modal-title"><span class="ct-cjk">聲調衝刺</span> Tone Dash</h2>
                <div class="ct-modal-subtitle">Identify the tone (1–6) of the highlighted syllable · Keys 1–6 supported!</div>
              </div>
            </div>
            <button type="button" class="ct-modal-close" id="ct-td-close">✕</button>
          </div>

          <div class="ct-modal-body">
            <div class="ct-mg-hud">
              <div class="ct-mg-metric"><span>Round</span><strong>${round + 1}/${TOTAL_ROUNDS}</strong></div>
              <div class="ct-mg-metric"><span>Score</span><strong>${score}</strong></div>
              <div class="ct-mg-metric"><span>Streak</span><strong>${streak} 🔥</strong></div>
              <div class="ct-mg-metric"><span>Combo</span><strong style="color:#fbbf24;">${mult}</strong></div>
            </div>

            <div class="ct-tonedash-stage">
              <div style="font-size:13px;font-weight:800;color:#fde68a;">Which tone is the highlighted character?</div>
              <div class="ct-tonedash-word">${wordHtml}</div>
              <div style="font-size:18px;font-weight:900;color:#fff;">
                Target syllable: <span style="color:#fb7185;">${escapeHtml(currentQ.targetSyl.char)} (${escapeHtml(jpMask)})</span>
                <span style="color:#cbd5e1;font-size:14px;margin-left:8px;">— "${escapeHtml(currentQ.vocab.english)}"</span>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
                <button type="button" class="ct-btn ct-btn-sm ct-btn-gold" id="ct-td-replay">🔊 Replay Word</button>
                <button type="button" class="ct-btn ct-btn-sm ct-btn-jade" id="ct-td-contour">🎼 Hear Pitch Contour</button>
              </div>
            </div>

            <div class="ct-tone-pad-grid">
              ${[1, 2, 3, 4, 5, 6]
                .map((num) => {
                  const meta = TONE_META[num];
                  let cls = '';
                  if (feedback) {
                    if (num === feedback.expected) cls = 'correct';
                    else if (num === feedback.picked && !feedback.ok) cls = 'wrong';
                  }
                  return `
                    <button type="button" class="ct-tone-pad ${cls}" data-tone-pick="${num}" ${locked ? 'disabled' : ''}>
                      <span class="ct-tone-pad-num tone-${num}">Tone ${num}</span>
                      ${renderToneCurveSVG(num, { width: 52, height: 38 })}
                      <span class="ct-tone-pad-label">${escapeHtml(meta.name)}</span>
                      <span style="font-size:10px;font-weight:900;color:${meta.color};">${meta.contour} · ${escapeHtml(meta.jyutping)}</span>
                    </button>
                  `;
                })
                .join('')}
            </div>

            ${
              feedback
                ? `<div class="ct-feedback-bar ${feedback.ok ? 'ok' : 'bad'}" style="margin-top:12px;">
                    <span>${feedback.ok ? '✅' : '💡'} ${escapeHtml(feedback.msg)}</span>
                    <button type="button" class="ct-btn ct-btn-sm ct-btn-primary" id="ct-td-next">
                      ${round + 1 >= TOTAL_ROUNDS ? 'See Results →' : 'Next Round →'}
                    </button>
                  </div>`
                : ''
            }
          </div>

          <div class="ct-modal-footer">
            <button type="button" class="ct-btn ct-btn-sm ct-btn-ghost" id="ct-td-back">← Minigames</button>
            <span style="font-size:12px;color:#475569;font-weight:700;">Tip: Press keys 1–6 to dash fast, Enter for next!</span>
          </div>
        </div>
      `;

      backdrop.querySelector('#ct-td-close')?.addEventListener('click', close);
      backdrop.querySelector('#ct-td-back')?.addEventListener('click', renderPicker);
      backdrop.querySelector('#ct-td-replay')?.addEventListener('click', playCurrentAudio);
      backdrop.querySelector('#ct-td-contour')?.addEventListener('click', () => {
        audioEngine?.playToneContour?.(currentQ.targetSyl.tone);
      });

      backdrop.querySelectorAll('[data-tone-pick]').forEach((btn) => {
        btn.addEventListener('click', () => submitTone(Number(btn.getAttribute('data-tone-pick'))));
      });

      backdrop.querySelector('#ct-td-next')?.addEventListener('click', () => {
        round += 1;
        if (round >= TOTAL_ROUNDS) {
          renderToneDashSummary();
        } else {
          nextQuestion();
        }
      });
    }

    keyHandler = (e) => {
      if (closed || activeGame !== 'tone_dash') return;
      if (/^[1-6]$/.test(e.key) && !locked) {
        e.preventDefault();
        submitTone(Number(e.key));
      } else if (e.key === 'Enter' && locked) {
        e.preventDefault();
        backdrop.querySelector('#ct-td-next')?.click();
      }
    };
    window.addEventListener('keydown', keyHandler);

    nextQuestion();
  }

  // =========================================================================
  // MINIGAME 2: SAI KWAN YUM CHA RUSH (西關茶居落單)
  // =========================================================================
  function startSaiKwanRush() {
    clearActiveTimersAndKeys();

    let timeLeft = 60;
    let score = 0;
    let served = 0;
    let streak = 0;
    let bestStreak = 0;
    let selectedTemp = 'dung'; // 'dung' (iced) | 'jit' (hot)
    let tray = []; // [{ key, label }]
    let currentOrder = generateSaiKwanOrder(0);
    let flashMsg = null;
    let showEnglish = false;

    function speakOrder() {
      audioEngine?.speakCantonese?.(currentOrder.canto, {
        character: currentOrder.customer.style,
        gender: currentOrder.customer.gender,
        jyutping: currentOrder.jyutping,
      });
    }

    function addDrinkToTray(drink) {
      const key = `${selectedTemp}_${drink.id}`;
      const label = `${selectedTemp === 'dung' ? '🧊 凍' : '♨️ 熱'}${drink.trad}`;
      tray.push({ key, label });
      audioEngine?.playSfx?.('blip');
      renderSaiKwan();
    }

    function addFoodToTray(food) {
      tray.push({ key: food.id, label: `${food.emoji} ${food.trad}` });
      audioEngine?.playSfx?.('blip');
      renderSaiKwan();
    }

    function serveTray() {
      const expectedKeys = currentOrder.items.map((i) => i.key).sort().join('|');
      const gotKeys = tray.map((i) => i.key).sort().join('|');

      if (expectedKeys === gotKeys) {
        served += 1;
        streak += 1;
        bestStreak = Math.max(bestStreak, streak);
        const pts = 120 + streak * 25;
        score += pts;
        audioEngine?.playSfx?.('correct');
        flashMsg = { ok: true, text: `好味！(hou2 mei6! Delicious!) Order served! +${pts} pts` };

        // Boost SRS mastery on order vocab words if learned
        for (const wid of currentOrder.vocabIds) {
          if (gameState?.learnedWords?.has(wid)) {
            gameState.recordSrsResult(wid, 4);
          }
        }

        tray = [];
        showEnglish = false;
        currentOrder = generateSaiKwanOrder(served);
        renderSaiKwan();
        window.setTimeout(() => {
          if (!closed && activeGame === 'sai_kwan_rush' && timeLeft > 0) speakOrder();
        }, 180);
      } else {
        streak = 0;
        audioEngine?.playSfx?.('wrong');
        flashMsg = {
          ok: false,
          text: `Oops! Check the Cantonese order carefully (or click Clear / Peek EN).`,
        };
        renderSaiKwan();
      }
    }

    function renderSaiKwanSummary() {
      clearActiveTimersAndKeys();
      const isNewBest = gameState?.recordMinigameScore?.('sai_kwan_rush', score);
      const best = gameState?.minigameBest?.sai_kwan_rush || score;
      audioEngine?.playSfx?.('quest');

      backdrop.innerHTML = `
        <div class="ct-modal ct-modal-md">
          <div class="ct-modal-header">
            <div class="ct-modal-title-group">
              <span style="font-size:24px;">🥢</span>
              <div>
                <h2 class="ct-modal-title"><span class="ct-cjk">西關茶居落單</span> Shift Complete!</h2>
                <div class="ct-modal-subtitle">${isNewBest ? '🎉 New Bistro High Score!' : `Personal Best: ${best}`}</div>
              </div>
            </div>
            <button type="button" class="ct-modal-close" id="ct-sk-close">✕</button>
          </div>
          <div class="ct-modal-body">
            <div class="ct-lesson-complete">
              <div style="font-size:52px;line-height:1;">${served >= 7 ? '🏆' : served >= 4 ? '🥢' : '🥟'}</div>
              <h3 style="margin:0;font-size:26px;color:#14532d;">Score: ${score}</h3>
              <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
                <span class="tone-pill tone-bg-3">Orders Served: ${served}</span>
                <span class="tone-pill tone-bg-2">Best Streak: ${bestStreak}🔥</span>
                <span class="tone-pill tone-bg-1">High Score: ${best}</span>
              </div>
              <p style="margin:4px 0 0;color:#475569;font-weight:700;max-width:440px;">
                Auntie Mei says: "好犀利！(hou2 sai1 lei6! So impressive!) Po-Po back in the 626 would be so proud — you handled the Sai Kwan rush like a true local!"
              </p>
            </div>
          </div>
          <div class="ct-modal-footer">
            <button type="button" class="ct-btn ct-btn-ghost" id="ct-sk-menu">← All Minigames</button>
            <div style="display:flex;gap:8px;">
              <button type="button" class="ct-btn ct-btn-primary" id="ct-sk-again">🔁 Play Again</button>
              <button type="button" class="ct-btn ct-btn-jade" id="ct-sk-done">Finish</button>
            </div>
          </div>
        </div>
      `;

      backdrop.querySelector('#ct-sk-close')?.addEventListener('click', close);
      backdrop.querySelector('#ct-sk-done')?.addEventListener('click', close);
      backdrop.querySelector('#ct-sk-menu')?.addEventListener('click', renderPicker);
      backdrop.querySelector('#ct-sk-again')?.addEventListener('click', startSaiKwanRush);
    }

    function renderSaiKwan() {
      const jpMode = gameState?.settings?.jyutpingMode || 'always';
      const showJp = jpMode !== 'hidden' && jpMode !== 'off';

      backdrop.innerHTML = `
        <div class="ct-modal ct-modal-lg">
          <div class="ct-modal-header">
            <div class="ct-modal-title-group">
              <span style="font-size:22px;">🥢</span>
              <div>
                <h2 class="ct-modal-title"><span class="ct-cjk">西關茶居落單</span> Sai Kwan Yum Cha Rush</h2>
                <div class="ct-modal-subtitle">Read or listen to the Cantonese order, build the tray & serve!</div>
              </div>
            </div>
            <button type="button" class="ct-modal-close" id="ct-sk-close">✕</button>
          </div>

          <div class="ct-modal-body">
            <div class="ct-mg-hud">
              <div class="ct-mg-metric"><span>Time</span><strong id="ct-sk-timer" style="color:${timeLeft <= 10 ? '#fb7185' : '#fbbf24'};">${timeLeft}s</strong></div>
              <div class="ct-mg-metric"><span>Score</span><strong>${score}</strong></div>
              <div class="ct-mg-metric"><span>Served</span><strong>${served}</strong></div>
              <div class="ct-mg-metric"><span>Streak</span><strong>${streak} 🔥</strong></div>
            </div>

            <div class="ct-sk-counter">
              <canvas id="ct-sk-portrait" class="ct-dialogue-portrait" width="64" height="64"></canvas>
              <div class="ct-sk-bubble">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px;flex-wrap:wrap;">
                  <strong style="color:#14532d;font-size:13px;display:inline-flex;align-items:center;gap:6px;">
                    ${escapeHtml(currentOrder.customer.name)} orders:
                    <span class="ct-voice-pill ${currentOrder.customer.gender === 'male' ? 'male' : 'female'}">${currentOrder.customer.gender === 'male' ? '♂ Male' : '♀ Female'}</span>
                  </strong>
                  <div style="display:flex;gap:6px;">
                    <button type="button" class="ct-btn ct-btn-sm ct-btn-gold" id="ct-sk-speak">🔊 Listen</button>
                    <button type="button" class="ct-btn ct-btn-sm ct-btn-ghost" id="ct-sk-peek">${showEnglish ? 'Hide EN' : '譯 Peek EN'}</button>
                  </div>
                </div>
                <div class="ct-sk-order-canto">${escapeHtml(currentOrder.canto)}</div>
                ${showJp ? `<div style="font-size:13px;font-weight:800;color:#059669;margin-top:2px;">${escapeHtml(currentOrder.jyutping)}</div>` : ''}
                ${showEnglish ? `<div style="font-size:13px;font-weight:700;color:#92400e;margin-top:4px;">🇬🇧 ${escapeHtml(currentOrder.english)}</div>` : ''}
              </div>
            </div>

            <div class="ct-sk-tray">
              <div class="ct-sk-tray-items">
                <strong style="font-size:13px;color:#78350f;">Serving Tray:</strong>
                ${
                  tray.length === 0
                    ? `<span style="font-size:13px;color:#94a3b8;font-weight:700;">Tap drinks & dim sum below to add to tray...</span>`
                    : tray
                        .map(
                          (item, idx) =>
                            `<button type="button" class="ct-unlocked-chip" data-tray-remove="${idx}" title="Click to remove">${escapeHtml(item.label)} ✕</button>`
                        )
                        .join('')
                }
              </div>
              <div style="display:flex;gap:8px;">
                <button type="button" class="ct-btn ct-btn-sm ct-btn-ghost" id="ct-sk-clear">Clear</button>
                <button type="button" class="ct-btn ct-btn-primary" id="ct-sk-serve" ${tray.length === 0 ? 'disabled' : ''}>🍽️ Serve 上菜!</button>
              </div>
            </div>

            ${
              flashMsg
                ? `<div class="ct-feedback-bar ${flashMsg.ok ? 'ok' : 'bad'}" style="margin-bottom:10px;">
                    <span>${flashMsg.ok ? '✅' : '⚠️'} ${escapeHtml(flashMsg.text)}</span>
                  </div>`
                : ''
            }

            <div class="ct-sk-temp-row">
              <span class="ct-field-label">1. Temp:</span>
              <button type="button" class="ct-sk-item-btn ${selectedTemp === 'dung' ? 'selected-mod' : ''}" id="ct-temp-dung" style="flex-direction:row;padding:6px 12px;gap:5px;">
                <span>🧊</span><strong class="ct-cjk">凍</strong><span style="font-size:11.5px;">dung3 (Iced)</span>
              </button>
              <button type="button" class="ct-sk-item-btn ${selectedTemp === 'jit' ? 'selected-mod hot' : ''}" id="ct-temp-jit" style="flex-direction:row;padding:6px 12px;gap:5px;">
                <span>♨️</span><strong class="ct-cjk">熱</strong><span style="font-size:11.5px;">jit6 (Hot)</span>
              </button>
            </div>

            <div class="ct-field-label" style="margin-bottom:6px;">2. Drinks (uses selected 凍/熱) & Sai Kwan Dim Sum Classics:</div>
            <div class="ct-sk-menu-grid">
              ${SK_DRINKS.map(
                (d) => `
                  <button type="button" class="ct-sk-item-btn" data-add-drink="${d.id}">
                    <span style="font-size:21px;line-height:1;">${d.emoji}</span>
                    <strong class="ct-cjk" style="font-size:15px;">${selectedTemp === 'dung' ? '凍' : '熱'}${d.trad}</strong>
                    <span style="font-size:11px;color:#475569;font-weight:700;line-height:1.15;">${selectedTemp === 'dung' ? 'Iced' : 'Hot'} ${d.en}</span>
                  </button>
                `
              ).join('')}
              ${SK_FOODS.map(
                (f) => `
                  <button type="button" class="ct-sk-item-btn" data-add-food="${f.id}">
                    <span style="font-size:21px;line-height:1;">${f.emoji}</span>
                    <strong class="ct-cjk" style="font-size:15px;">${f.trad}</strong>
                    <span style="font-size:11px;color:#475569;font-weight:700;line-height:1.15;">${f.en}</span>
                  </button>
                `
              ).join('')}
            </div>
          </div>

          <div class="ct-modal-footer">
            <button type="button" class="ct-btn ct-btn-sm ct-btn-ghost" id="ct-sk-back">← Minigames</button>
            <span style="font-size:12px;color:#475569;font-weight:700;">一杯 (jat1 bui1) = 1 cup · 一個 (jat1 go3) = 1 order</span>
          </div>
        </div>
      `;

      // Draw customer portrait
      const pCanvas = backdrop.querySelector('#ct-sk-portrait');
      if (pCanvas) {
        const ctx = pCanvas.getContext('2d');
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, pCanvas.width, pCanvas.height);
        try {
          const portrait = getNpcPortrait(currentOrder.customer.style);
          if (portrait) ctx.drawImage(portrait, 0, 0, pCanvas.width, pCanvas.height);
        } catch {
          // Ignore portrait fallback
        }
      }

      backdrop.querySelector('#ct-sk-close')?.addEventListener('click', close);
      backdrop.querySelector('#ct-sk-back')?.addEventListener('click', renderPicker);
      backdrop.querySelector('#ct-sk-speak')?.addEventListener('click', speakOrder);
      backdrop.querySelector('#ct-sk-peek')?.addEventListener('click', () => {
        showEnglish = !showEnglish;
        renderSaiKwan();
      });
      backdrop.querySelector('#ct-temp-dung')?.addEventListener('click', () => {
        selectedTemp = 'dung';
        audioEngine?.playSfx?.('blip');
        renderSaiKwan();
      });
      backdrop.querySelector('#ct-temp-jit')?.addEventListener('click', () => {
        selectedTemp = 'jit';
        audioEngine?.playSfx?.('blip');
        renderSaiKwan();
      });

      backdrop.querySelectorAll('[data-add-drink]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const drink = SK_DRINKS.find((d) => d.id === btn.getAttribute('data-add-drink'));
          if (drink) addDrinkToTray(drink);
        });
      });

      backdrop.querySelectorAll('[data-add-food]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const food = SK_FOODS.find((f) => f.id === btn.getAttribute('data-add-food'));
          if (food) addFoodToTray(food);
        });
      });

      backdrop.querySelectorAll('[data-tray-remove]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-tray-remove'));
          tray.splice(idx, 1);
          audioEngine?.playSfx?.('cancel');
          renderSaiKwan();
        });
      });

      backdrop.querySelector('#ct-sk-clear')?.addEventListener('click', () => {
        tray = [];
        audioEngine?.playSfx?.('cancel');
        renderSaiKwan();
      });

      backdrop.querySelector('#ct-sk-serve')?.addEventListener('click', serveTray);
    }

    renderSaiKwan();
    window.setTimeout(() => {
      if (!closed && activeGame === 'sai_kwan_rush') speakOrder();
    }, 180);

    timerId = window.setInterval(() => {
      if (closed || activeGame !== 'sai_kwan_rush') {
        clearActiveTimersAndKeys();
        return;
      }
      timeLeft -= 1;
      const timerEl = backdrop.querySelector('#ct-sk-timer');
      if (timerEl) {
        timerEl.textContent = `${Math.max(0, timeLeft)}s`;
        if (timeLeft <= 10) timerEl.style.color = '#fb7185';
      }
      if (timeLeft <= 0) {
        renderSaiKwanSummary();
      }
    }, 1000);
  }

  if (activeGame === 'tone_dash') {
    startToneDash();
  } else if (activeGame === 'sai_kwan_rush') {
    startSaiKwanRush();
  } else {
    renderPicker();
  }

  return { close };
}
