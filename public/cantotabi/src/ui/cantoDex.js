import { TONE_META } from '../contracts.js';
import { VOCAB, VOCAB_BY_ID, VOCAB_CATEGORIES } from '../data/vocab.js';
import { renderToneCurveSVG } from '../systems/immersion.js';
import { getMasteryPercent } from '../systems/srs.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getSafeMastery(gameState, wordId) {
  try {
    const entry = gameState?.srs?.[wordId];
    return entry ? Math.round(getMasteryPercent(entry)) : 0;
  } catch {
    return 0;
  }
}

export function openCantoDexModal(
  container,
  { gameState, audioEngine, initialWordId = null, onPracticeWord, onClose }
) {
  if (!container) return { close() {} };

  let search = '';
  let chapterFilter = 'all';
  let statusFilter = 'all';
  let categoryFilter = 'all';
  let toneFilter = 'all';
  let selectedId =
    initialWordId && VOCAB_BY_ID[initialWordId]
      ? initialWordId
      : VOCAB.find((v) => gameState?.learnedWords?.has(v.id))?.id || VOCAB[0]?.id || null;

  let closed = false;

  const backdrop = document.createElement('div');
  backdrop.className = 'ct-modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-label', 'CantoDex Cantonese Dictionary');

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

  function getFilteredVocab() {
    const q = search.trim().toLowerCase();
    return VOCAB.filter((v) => {
      const isLearned = Boolean(gameState?.learnedWords?.has(v.id));
      if (chapterFilter !== 'all' && v.chapter !== Number(chapterFilter)) return false;
      if (statusFilter === 'learned' && !isLearned) return false;
      if (statusFilter === 'locked' && isLearned) return false;
      if (categoryFilter !== 'all' && v.category !== categoryFilter) return false;
      if (toneFilter !== 'all' && !(v.tones || []).includes(Number(toneFilter))) return false;
      if (q) {
        const hay = `${v.trad} ${v.jyutping} ${v.english} ${v.literal || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderDetail(vocab) {
    if (!vocab) {
      return `<div style="text-align:center;padding:48px 16px;color:#64748b;font-weight:700;">Select a word to inspect its tones, radicals, and cultural notes.</div>`;
    }

    const isLearned = Boolean(gameState?.learnedWords?.has(vocab.id));
    const mastery = getSafeMastery(gameState, vocab.id);
    const coloredJp = (vocab.syllables || [])
      .map((s) => `<span class="tone-${s.tone}">${escapeHtml(s.jp)}</span>`)
      .join(' ');

    const curvesHtml = (vocab.syllables || [])
      .map((s) => {
        const meta = TONE_META[s.tone] || TONE_META[1];
        return `
          <button type="button" class="ct-syllable-curve-box" data-dex-tone="${s.tone}" title="Play Tone ${s.tone}: ${meta.name} (${meta.contour})">
            <span class="ct-cjk" style="font-size:18px;font-weight:900;">${escapeHtml(s.char)}</span>
            ${renderToneCurveSVG(s.tone, { width: 48, height: 36 })}
            <span class="tone-${s.tone}" style="font-size:12px;font-weight:900;">${escapeHtml(s.jp)}</span>
            <span style="font-size:10px;color:#64748b;font-weight:700;">T${s.tone} ${meta.contour}</span>
          </button>
        `;
      })
      .join('');

    const examplesHtml = (vocab.examples || [])
      .map(
        (ex, idx) => `
          <div class="ct-dex-example">
            <div>
              <div class="ct-cjk" style="font-size:16px;font-weight:900;color:#1e293b;">${escapeHtml(ex.canto)}</div>
              <div style="font-size:12.5px;color:#059669;font-weight:800;">${escapeHtml(ex.jyutping)}</div>
              <div style="font-size:12.5px;color:#475569;font-weight:700;">${escapeHtml(ex.english)}</div>
            </div>
            <button type="button" class="ct-btn ct-btn-sm ct-btn-gold" data-dex-example="${idx}" title="Play example sentence">🔊</button>
          </div>
        `
      )
      .join('');

    return `
      <div class="ct-dex-hero">
        <div>
          <div style="display:flex;gap:6px;align-items:center;margin-bottom:5px;flex-wrap:wrap;">
            <span class="tone-pill" style="background:${isLearned ? '#dcfce7' : '#f1f5f9'};color:${isLearned ? '#14532d' : '#64748b'};">
              ${isLearned ? '✓ Learned' : '🔒 Not Yet Unlocked'}
            </span>
            <span class="tone-pill" style="background:#fef3c7;color:#92400e;">Chapter ${vocab.chapter}</span>
            ${isLearned ? `<span class="tone-pill" style="background:#dbeafe;color:#1d4ed8;">Mastery ${mastery}%</span>` : ''}
          </div>
          <div class="ct-dex-hero-trad">${escapeHtml(vocab.trad)}</div>
          <div style="font-size:18px;font-weight:900;margin-top:4px;">${coloredJp}</div>
        </div>
        <div class="ct-dex-audio-grid">
          <button type="button" class="ct-btn ct-btn-sm ct-btn-gold" id="ct-dex-speak">🔊 Listen</button>
          <button type="button" class="ct-btn ct-btn-sm ct-btn-ghost" id="ct-dex-slow">🐢 Slow</button>
          <button type="button" class="ct-btn ct-btn-sm ct-btn-ghost" id="ct-dex-female" title="Listen in Female Cantonese voice" style="color:#be123c;border-color:#fb7185;">♀ Female</button>
          <button type="button" class="ct-btn ct-btn-sm ct-btn-ghost" id="ct-dex-male" title="Listen in Male Cantonese voice" style="color:#1d4ed8;border-color:#60a5fa;">♂ Male</button>
          <button type="button" class="ct-btn ct-btn-sm ct-btn-jade" id="ct-dex-tones" style="grid-column:1/-1;">🎵 Tone Contours</button>
        </div>
      </div>

      <div>
        <div style="font-size:18px;font-weight:900;color:#14532d;">${escapeHtml(vocab.english)}</div>
        ${vocab.literal ? `<div style="font-size:13px;color:#475569;font-weight:700;margin-top:2px;">Literal: ${escapeHtml(vocab.literal)}</div>` : ''}
      </div>

      <div>
        <div class="ct-field-label" style="margin-bottom:6px;">Syllable Tone Pitch Contours (click to hear)</div>
        <div class="ct-syllable-curves">${curvesHtml}</div>
      </div>

      ${
        vocab.radicalHint
          ? `<div class="ct-vocab-note"><strong>🖌️ Character & Radical Hint:</strong> ${escapeHtml(vocab.radicalHint)}</div>`
          : ''
      }

      ${
        vocab.cultureNote
          ? `<div class="ct-vocab-note" style="background:#fefce8;border-color:#f59e0b;"><strong>🏮 Guangzhou Culture Note:</strong> ${escapeHtml(vocab.cultureNote)}</div>`
          : ''
      }

      ${
        examplesHtml
          ? `<div style="display:flex;flex-direction:column;gap:7px;">
              <div class="ct-field-label">Everyday Guangzhou Examples</div>
              ${examplesHtml}
            </div>`
          : ''
      }

      <div style="display:flex;justify-content:flex-end;margin-top:4px;">
        <button type="button" class="ct-btn ct-btn-primary" id="ct-dex-practice">
          🎯 Practice This Word
        </button>
      </div>
    `;
  }

  function renderListAndDetail() {
    const filtered = getFilteredVocab();
    if (selectedId && !filtered.some((v) => v.id === selectedId) && filtered.length > 0) {
      selectedId = filtered[0].id;
    }
    const selectedVocab = (selectedId && VOCAB_BY_ID[selectedId]) || filtered[0] || null;

    const gridEl = backdrop.querySelector('#ct-dex-grid');
    const detailEl = backdrop.querySelector('#ct-dex-detail');
    const countEl = backdrop.querySelector('#ct-dex-count');

    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${VOCAB.length} words · Learned: ${gameState?.learnedWords?.size || 0}/${VOCAB.length}`;
    }

    if (gridEl) {
      if (filtered.length === 0) {
        const emptyMsg =
          statusFilter === 'learned' && (gameState?.learnedWords?.size || 0) === 0
            ? 'No learned words yet! Talk to Uncle Wing (榮叔) at 沙面碼頭 Shamian Pier to unlock your first Cantonese words.'
            : 'No Cantonese words match your current filter.';
        gridEl.innerHTML = `<div style="grid-column:1/-1;padding:28px 12px;text-align:center;color:#64748b;font-weight:800;">${emptyMsg}</div>`;
      } else {
        gridEl.innerHTML = filtered
          .map((v) => {
            const isLearned = Boolean(gameState?.learnedWords?.has(v.id));
            const mastery = getSafeMastery(gameState, v.id);
            const active = selectedVocab && selectedVocab.id === v.id;
            return `
              <button type="button" class="ct-dex-item ${active ? 'selected' : ''} ${isLearned ? '' : 'locked'}" data-word-id="${v.id}">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <span class="ct-dex-item-trad">${escapeHtml(v.trad)}</span>
                  <span style="font-size:10.5px;font-weight:900;color:#92400e;">Ch.${v.chapter}</span>
                </div>
                <div class="ct-dex-item-jp">${escapeHtml(v.jyutping)}</div>
                <div class="ct-dex-item-en">${isLearned ? escapeHtml(v.english) : '🔒 Locked'}</div>
                <div class="ct-mastery-mini">
                  <div class="ct-mastery-mini-fill" style="width:${isLearned ? Math.max(10, mastery) : 0}%"></div>
                </div>
              </button>
            `;
          })
          .join('');

        gridEl.querySelectorAll('[data-word-id]').forEach((btn) => {
          btn.addEventListener('click', () => {
            selectedId = btn.getAttribute('data-word-id');
            audioEngine?.playSfx?.('blip');
            renderListAndDetail();
          });
        });
      }
    }

    if (detailEl) {
      detailEl.innerHTML = renderDetail(selectedVocab);

      if (selectedVocab) {
        detailEl.querySelector('#ct-dex-speak')?.addEventListener('click', () => {
          audioEngine?.speakCantonese?.(selectedVocab.trad, {
            jyutping: selectedVocab.jyutping,
            tones: selectedVocab.tones,
            wordId: selectedVocab.id,
          });
        });

        detailEl.querySelector('#ct-dex-slow')?.addEventListener('click', () => {
          audioEngine?.speakCantonese?.(selectedVocab.trad, {
            jyutping: selectedVocab.jyutping,
            tones: selectedVocab.tones,
            slow: true,
            wordId: selectedVocab.id,
          });
        });

        detailEl.querySelector('#ct-dex-female')?.addEventListener('click', () => {
          audioEngine?.speakCantonese?.(selectedVocab.trad, {
            gender: 'female',
            jyutping: selectedVocab.jyutping,
            tones: selectedVocab.tones,
            wordId: selectedVocab.id,
          });
        });

        detailEl.querySelector('#ct-dex-male')?.addEventListener('click', () => {
          audioEngine?.speakCantonese?.(selectedVocab.trad, {
            gender: 'male',
            jyutping: selectedVocab.jyutping,
            tones: selectedVocab.tones,
            wordId: selectedVocab.id,
          });
        });

        detailEl.querySelector('#ct-dex-tones')?.addEventListener('click', () => {
          audioEngine?.playWordTones?.(selectedVocab.tones || selectedVocab.jyutping);
        });

        detailEl.querySelectorAll('[data-dex-tone]').forEach((btn) => {
          btn.addEventListener('click', () => {
            audioEngine?.playToneContour?.(Number(btn.getAttribute('data-dex-tone')));
          });
        });

        detailEl.querySelectorAll('[data-dex-example]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.getAttribute('data-dex-example'));
            const ex = selectedVocab.examples?.[idx];
            if (ex) {
              audioEngine?.speakCantonese?.(ex.canto, { jyutping: ex.jyutping });
            }
          });
        });

        detailEl.querySelector('#ct-dex-practice')?.addEventListener('click', () => {
          audioEngine?.playSfx?.('confirm');
          const wid = selectedVocab.id;
          close();
          onPracticeWord?.(wid);
        });
      }
    }
  }

  backdrop.innerHTML = `
    <div class="ct-modal ct-modal-lg">
      <div class="ct-modal-header">
        <div class="ct-modal-title-group">
          <span style="font-size:24px;">📖</span>
          <div>
            <h2 class="ct-modal-title"><span class="ct-cjk">粵字冊</span> CantoDex</h2>
            <div class="ct-modal-subtitle" id="ct-dex-count">Smart Cantonese Dictionary & Tone Guide</div>
          </div>
        </div>
        <button type="button" class="ct-modal-close" id="ct-dex-close" aria-label="Close CantoDex">✕</button>
      </div>

      <div class="ct-modal-body">
        <div class="ct-dex-filters">
          <input type="search" class="ct-input ct-dex-search" id="ct-dex-search" placeholder="Search English, Jyutping (e.g. naai5), or 漢字..." />
          <select class="ct-select" id="ct-dex-ch" aria-label="Filter by chapter">
            <option value="all">All Chapters</option>
            <option value="1">Ch 1 · Shamian Pier</option>
            <option value="2">Ch 2 · Sai Kwan Bistro</option>
            <option value="3">Ch 3 · Shangxiajiu Street</option>
            <option value="4">Ch 4 · Guangzhou Metro</option>
            <option value="5">Ch 5 · Liwan Tea House</option>
            <option value="6">Ch 6 · Yuexiu Hill</option>
          </select>
          <select class="ct-select" id="ct-dex-status" aria-label="Filter by learned status">
            <option value="all">All Status</option>
            <option value="learned">✓ Learned</option>
            <option value="locked">🔒 Locked</option>
          </select>
          <select class="ct-select" id="ct-dex-cat" aria-label="Filter by category">
            <option value="all">All Categories</option>
            ${VOCAB_CATEGORIES.map((c) => `<option value="${c.id}">${escapeHtml(c.cantoLabel)} ${escapeHtml(c.label)}</option>`).join('')}
          </select>
          <select class="ct-select" id="ct-dex-tone" aria-label="Filter by tone">
            <option value="all">All 6 Tones</option>
            ${[1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}">Tone ${n} (${TONE_META[n].contour} ${TONE_META[n].name})</option>`).join('')}
          </select>
        </div>

        <div class="ct-dex-layout">
          <div class="ct-dex-grid" id="ct-dex-grid"></div>
          <div class="ct-dex-detail" id="ct-dex-detail"></div>
        </div>
      </div>

      <div class="ct-modal-footer">
        <span style="font-size:12px;font-weight:700;color:#475569;">6 Cantonese Tones: <span class="tone-1">1(55)</span> · <span class="tone-2">2(25)</span> · <span class="tone-3">3(33)</span> · <span class="tone-4">4(21)</span> · <span class="tone-5">5(23)</span> · <span class="tone-6">6(22)</span></span>
        <button type="button" class="ct-btn ct-btn-sm" id="ct-dex-done">Close (Esc)</button>
      </div>
    </div>
  `;

  backdrop.querySelector('#ct-dex-close')?.addEventListener('click', () => {
    audioEngine?.playSfx?.('cancel');
    close();
  });
  backdrop.querySelector('#ct-dex-done')?.addEventListener('click', () => {
    audioEngine?.playSfx?.('cancel');
    close();
  });

  backdrop.querySelector('#ct-dex-search')?.addEventListener('input', (e) => {
    search = e.target.value;
    renderListAndDetail();
  });
  backdrop.querySelector('#ct-dex-ch')?.addEventListener('change', (e) => {
    chapterFilter = e.target.value;
    renderListAndDetail();
  });
  backdrop.querySelector('#ct-dex-status')?.addEventListener('change', (e) => {
    statusFilter = e.target.value;
    renderListAndDetail();
  });
  backdrop.querySelector('#ct-dex-cat')?.addEventListener('change', (e) => {
    categoryFilter = e.target.value;
    renderListAndDetail();
  });
  backdrop.querySelector('#ct-dex-tone')?.addEventListener('change', (e) => {
    toneFilter = e.target.value;
    renderListAndDetail();
  });

  renderListAndDetail();

  return { close };
}
