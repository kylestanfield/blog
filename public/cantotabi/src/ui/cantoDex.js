import { TONE_META } from '../contracts.js';
import { GRAMMAR_BY_ID, GRAMMAR_POINTS, getUnlockedGrammar } from '../data/grammar.js';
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

function renderFormulaBlocksHTML(blocks = []) {
  return blocks
    .map((blk, i) => {
      const plus = i > 0 ? `<span class="ct-formula-plus">+</span>` : '';
      const roleCls = blk.role ? `role-${escapeHtml(blk.role)}` : '';
      return `${plus}<div class="ct-formula-block ${roleCls}">
        <span class="ct-formula-block-text">${escapeHtml(blk.text)}</span>
        ${blk.jyutping ? `<span style="font-size:11px;font-weight:800;color:#059669;">${escapeHtml(blk.jyutping)}</span>` : ''}
        ${blk.role ? `<span class="ct-formula-block-role">${escapeHtml(blk.role)}</span>` : ''}
      </div>`;
    })
    .join('');
}

export function openCantoDexModal(
  container,
  {
    gameState,
    audioEngine,
    initialWordId = null,
    initialTab = 'vocab',
    onPracticeWord,
    onPracticeGrammar,
    onClose,
  }
) {
  if (!container) return { close() {} };

  let activeTab = initialTab === 'grammar' ? 'grammar' : 'vocab';
  let search = '';
  let chapterFilter = 'all';
  let statusFilter = 'all';
  let categoryFilter = 'all';
  let toneFilter = 'all';
  let selectedId =
    initialWordId && VOCAB_BY_ID[initialWordId]
      ? initialWordId
      : VOCAB.find((v) => gameState?.learnedWords?.has(v.id))?.id || VOCAB[0]?.id || null;

  let grammarSearch = '';
  let grammarChapter = 'all';
  let selectedGrammarId =
    getUnlockedGrammar(gameState?.completedLessons)[0]?.id || GRAMMAR_POINTS[0]?.id || null;

  let closed = false;

  const backdrop = document.createElement('div');
  backdrop.className = 'ct-modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-label', 'CantoDex Cantonese Dictionary & Grammar Guide');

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

  function isGrammarUnlocked(gp) {
    return Boolean(gameState?.completedLessons?.has(gp.lessonId));
  }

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

  function getFilteredGrammar() {
    const q = grammarSearch.trim().toLowerCase();
    return GRAMMAR_POINTS.filter((gp) => {
      if (grammarChapter !== 'all' && gp.chapter !== Number(grammarChapter)) return false;
      if (q) {
        const hay = `${gp.title} ${gp.cantoTitle} ${gp.jyutpingTitle} ${gp.formula} ${gp.summary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderVocabDetail(vocab) {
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
          ? `<div class="ct-vocab-note"><strong>🖌️ Character &amp; Radical Hint:</strong> ${escapeHtml(vocab.radicalHint)}</div>`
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

  function renderGrammarDetail(gp) {
    if (!gp) {
      return `<div style="text-align:center;padding:48px 16px;color:#64748b;font-weight:700;">Select a Guangzhou Cantonese grammar pattern to study its structure &amp; voiced examples.</div>`;
    }

    const unlocked = isGrammarUnlocked(gp);
    const examplesHtml = (gp.examples || [])
      .map(
        (ex, idx) => `
          <div class="ct-dex-example" style="flex-wrap:wrap;">
            <div style="flex:1 1 200px;">
              <div class="ct-cjk" style="font-size:16.5px;font-weight:900;color:#1e293b;">${escapeHtml(ex.canto)}</div>
              <div style="font-size:12.5px;color:#059669;font-weight:800;">${escapeHtml(ex.jyutping)}</div>
              <div style="font-size:12.5px;color:#334155;font-weight:700;">${escapeHtml(ex.english)}</div>
              ${ex.literal ? `<div style="font-size:11.5px;color:#64748b;font-weight:700;">Literal: ${escapeHtml(ex.literal)}</div>` : ''}
            </div>
            <div style="display:flex;gap:5px;flex-shrink:0;">
              <button type="button" class="ct-btn ct-btn-sm ct-btn-gold" data-gr-ex="${idx}" data-gr-gender="" title="Listen">🔊</button>
              <button type="button" class="ct-btn ct-btn-sm ct-btn-ghost" data-gr-ex="${idx}" data-gr-gender="female" title="Female Cantonese voice" style="color:#be123c;border-color:#fb7185;">♀</button>
              <button type="button" class="ct-btn ct-btn-sm ct-btn-ghost" data-gr-ex="${idx}" data-gr-gender="male" title="Male Cantonese voice" style="color:#1d4ed8;border-color:#60a5fa;">♂</button>
            </div>
          </div>
        `
      )
      .join('');

    return `
      <div style="padding-bottom:10px;border-bottom:2px dashed rgba(20,83,45,0.2);">
        <div style="display:flex;gap:6px;align-items:center;margin-bottom:6px;flex-wrap:wrap;">
          <span class="tone-pill" style="background:${unlocked ? '#dcfce7' : '#fef3c7'};color:${unlocked ? '#14532d' : '#92400e'};">
            ${unlocked ? '✓ Unlocked in Lesson' : '👀 Study Preview (Ch.' + gp.chapter + ')'}
          </span>
          <span class="tone-pill tone-bg-4">Chapter ${gp.chapter}</span>
        </div>
        <h3 class="ct-cjk" style="margin:0;font-size:24px;color:#14532d;">${escapeHtml(gp.cantoTitle)}</h3>
        <div style="font-size:13px;font-weight:800;color:#059669;margin-top:2px;">${escapeHtml(gp.jyutpingTitle)}</div>
        <div style="font-size:16px;font-weight:900;color:#1e293b;margin-top:3px;">${escapeHtml(gp.title)}</div>
      </div>

      <div>
        <div class="ct-field-label" style="margin-bottom:6px;">Sentence Pattern Formula</div>
        <div class="ct-formula-strip">${renderFormulaBlocksHTML(gp.formulaBlocks)}</div>
      </div>

      <div style="font-size:13.5px;line-height:1.55;color:#334155;font-weight:700;">
        ${escapeHtml(gp.summary)}
      </div>

      ${gp.watchOut ? `<div class="ct-watchout-box">⚠️ <strong>Watch Out!</strong> ${escapeHtml(gp.watchOut)}</div>` : ''}
      ${gp.heritageTip ? `<div class="ct-heritage-box">🏮 <strong>626 Heritage Tip:</strong> ${escapeHtml(gp.heritageTip)}</div>` : ''}

      <div style="display:flex;flex-direction:column;gap:7px;">
        <div class="ct-field-label">Voiced Guangzhou Examples (1-to-1)</div>
        ${examplesHtml}
      </div>

      <div style="display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap;margin-top:4px;">
        <button type="button" class="ct-btn ct-btn-ghost ct-btn-sm" id="ct-gr-practice-all">
          📐 Practice All Grammar
        </button>
        <button type="button" class="ct-btn ct-btn-primary" id="ct-gr-practice-ch">
          📐 Practice Grammar (Ch.${gp.chapter})
        </button>
      </div>
    `;
  }

  function renderVocabListAndDetail() {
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
            renderVocabListAndDetail();
          });
        });
      }
    }

    if (detailEl) {
      detailEl.innerHTML = renderVocabDetail(selectedVocab);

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

  function renderGrammarListAndDetail() {
    const filtered = getFilteredGrammar();
    if (selectedGrammarId && !filtered.some((g) => g.id === selectedGrammarId) && filtered.length > 0) {
      selectedGrammarId = filtered[0].id;
    }
    const selectedGp = (selectedGrammarId && GRAMMAR_BY_ID[selectedGrammarId]) || filtered[0] || null;
    const unlockedCount = getUnlockedGrammar(gameState?.completedLessons).length;

    const listEl = backdrop.querySelector('#ct-gr-list');
    const detailEl = backdrop.querySelector('#ct-gr-detail');
    const countEl = backdrop.querySelector('#ct-dex-count');

    if (countEl) {
      countEl.textContent = `Guangzhou Cantonese Grammar Guide · Unlocked: ${unlockedCount}/${GRAMMAR_POINTS.length} patterns`;
    }

    if (listEl) {
      if (filtered.length === 0) {
        listEl.innerHTML = `<div style="padding:28px 12px;text-align:center;color:#64748b;font-weight:800;">No grammar patterns match your filter.</div>`;
      } else {
        listEl.innerHTML = filtered
          .map((gp) => {
            const unlocked = isGrammarUnlocked(gp);
            const active = selectedGp && selectedGp.id === gp.id;
            return `
              <button type="button" class="ct-grammar-list-item ${active ? 'selected' : ''} ${unlocked ? '' : 'locked'}" data-grammar-id="${gp.id}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <span style="font-size:11px;font-weight:900;color:#92400e;">Ch.${gp.chapter}</span>
                  <span style="font-size:10.5px;font-weight:900;color:${unlocked ? '#15803d' : '#64748b'};">${unlocked ? '✓ Unlocked' : '👀 Preview'}</span>
                </div>
                <div class="ct-cjk" style="font-size:15.5px;font-weight:900;color:#14532d;">${escapeHtml(gp.cantoTitle)}</div>
                <div style="font-size:12px;font-weight:800;color:#1e293b;">${escapeHtml(gp.title)}</div>
                <div style="font-size:11px;font-weight:700;color:#059669;">${escapeHtml(gp.formula)}</div>
              </button>
            `;
          })
          .join('');

        listEl.querySelectorAll('[data-grammar-id]').forEach((btn) => {
          btn.addEventListener('click', () => {
            selectedGrammarId = btn.getAttribute('data-grammar-id');
            audioEngine?.playSfx?.('blip');
            renderGrammarListAndDetail();
          });
        });
      }
    }

    if (detailEl) {
      detailEl.innerHTML = renderGrammarDetail(selectedGp);

      if (selectedGp) {
        detailEl.querySelectorAll('[data-gr-ex]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.getAttribute('data-gr-ex'));
            const gender = btn.getAttribute('data-gr-gender') || undefined;
            const ex = selectedGp.examples?.[idx];
            if (ex) {
              audioEngine?.speakCantonese?.(ex.canto, {
                gender,
                jyutping: ex.jyutping,
              });
            }
          });
        });

        detailEl.querySelector('#ct-gr-practice-ch')?.addEventListener('click', () => {
          audioEngine?.playSfx?.('confirm');
          const ch = selectedGp.chapter;
          const gid = selectedGp.id;
          close();
          onPracticeGrammar?.(ch, gid);
        });

        detailEl.querySelector('#ct-gr-practice-all')?.addEventListener('click', () => {
          audioEngine?.playSfx?.('confirm');
          close();
          onPracticeGrammar?.(null, null);
        });
      }
    }
  }

  function renderShell() {
    backdrop.innerHTML = `
      <div class="ct-modal ct-modal-lg">
        <div class="ct-modal-header">
          <div class="ct-modal-title-group">
            <span style="font-size:24px;">${activeTab === 'grammar' ? '📐' : '📖'}</span>
            <div>
              <h2 class="ct-modal-title"><span class="ct-cjk">粵字冊</span> CantoDex</h2>
              <div class="ct-modal-subtitle" id="ct-dex-count">Smart Cantonese Dictionary &amp; Grammar Guide</div>
            </div>
          </div>
          <button type="button" class="ct-modal-close" id="ct-dex-close" aria-label="Close CantoDex">✕</button>
        </div>

        <div class="ct-modal-body">
          <div class="ct-dex-tabs" role="tablist" aria-label="CantoDex sections">
            <button type="button" role="tab" aria-selected="${activeTab === 'vocab'}" class="ct-dex-tab ${activeTab === 'vocab' ? 'active' : ''}" data-dex-tab="vocab">
              <span>📖</span> <span class="ct-cjk">詞彙</span> Vocab (${VOCAB.length})
            </button>
            <button type="button" role="tab" aria-selected="${activeTab === 'grammar'}" class="ct-dex-tab ${activeTab === 'grammar' ? 'active' : ''}" data-dex-tab="grammar">
              <span>📐</span> <span class="ct-cjk">文法</span> Grammar (${GRAMMAR_POINTS.length})
            </button>
          </div>

          ${
            activeTab === 'vocab'
              ? `
                <div class="ct-dex-filters">
                  <input type="search" class="ct-input ct-dex-search" id="ct-dex-search" value="${escapeHtml(search)}" placeholder="Search English, Jyutping (e.g. naai5), or 漢字..." />
                  <select class="ct-select" id="ct-dex-ch" aria-label="Filter by chapter">
                    <option value="all" ${chapterFilter === 'all' ? 'selected' : ''}>All 12 Chapters</option>
                    <option value="1" ${chapterFilter === '1' ? 'selected' : ''}>Ch 1 · Shamian Pier</option>
                    <option value="2" ${chapterFilter === '2' ? 'selected' : ''}>Ch 2 · Sai Kwan Bistro</option>
                    <option value="3" ${chapterFilter === '3' ? 'selected' : ''}>Ch 3 · Shangxiajiu Street</option>
                    <option value="4" ${chapterFilter === '4' ? 'selected' : ''}>Ch 4 · Guangzhou Metro</option>
                    <option value="5" ${chapterFilter === '5' ? 'selected' : ''}>Ch 5 · Liwan Tea House</option>
                    <option value="6" ${chapterFilter === '6' ? 'selected' : ''}>Ch 6 · Yuexiu Hill</option>
                    <option value="7" ${chapterFilter === '7' ? 'selected' : ''}>Ch 7 · Beijing Road</option>
                    <option value="8" ${chapterFilter === '8' ? 'selected' : ''}>Ch 8 · Chen Clan Hall</option>
                    <option value="9" ${chapterFilter === '9' ? 'selected' : ''}>Ch 9 · Lychee Bay</option>
                    <option value="10" ${chapterFilter === '10' ? 'selected' : ''}>Ch 10 · Herbal Tea Alley</option>
                    <option value="11" ${chapterFilter === '11' ? 'selected' : ''}>Ch 11 · Baiyun Mountain</option>
                    <option value="12" ${chapterFilter === '12' ? 'selected' : ''}>Ch 12 · Canton Tower</option>
                  </select>
                  <select class="ct-select" id="ct-dex-status" aria-label="Filter by learned status">
                    <option value="all" ${statusFilter === 'all' ? 'selected' : ''}>All Status</option>
                    <option value="learned" ${statusFilter === 'learned' ? 'selected' : ''}>✓ Learned</option>
                    <option value="locked" ${statusFilter === 'locked' ? 'selected' : ''}>🔒 Locked</option>
                  </select>
                  <select class="ct-select" id="ct-dex-cat" aria-label="Filter by category">
                    <option value="all" ${categoryFilter === 'all' ? 'selected' : ''}>All Categories</option>
                    ${VOCAB_CATEGORIES.map((c) => `<option value="${c.id}" ${categoryFilter === c.id ? 'selected' : ''}>${escapeHtml(c.cantoLabel)} ${escapeHtml(c.label)}</option>`).join('')}
                  </select>
                  <select class="ct-select" id="ct-dex-tone" aria-label="Filter by tone">
                    <option value="all" ${toneFilter === 'all' ? 'selected' : ''}>All 6 Tones</option>
                    ${[1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}" ${toneFilter === String(n) ? 'selected' : ''}>Tone ${n} (${TONE_META[n].contour} ${TONE_META[n].name})</option>`).join('')}
                  </select>
                </div>

                <div class="ct-dex-layout">
                  <div class="ct-dex-grid" id="ct-dex-grid"></div>
                  <div class="ct-dex-detail" id="ct-dex-detail"></div>
                </div>
              `
              : `
                <div class="ct-dex-filters">
                  <input type="search" class="ct-input ct-dex-search" id="ct-gr-search" value="${escapeHtml(grammarSearch)}" placeholder="Search grammar patterns (e.g. 唔, 嘅, classifier, A-not-A, 咗)..." />
                  <select class="ct-select" id="ct-gr-ch" aria-label="Filter grammar by chapter">
                    <option value="all" ${grammarChapter === 'all' ? 'selected' : ''}>All 12 Chapters (${GRAMMAR_POINTS.length})</option>
                    <option value="1" ${grammarChapter === '1' ? 'selected' : ''}>Ch 1 · Identity &amp; Possession</option>
                    <option value="2" ${grammarChapter === '2' ? 'selected' : ''}>Ch 2 · Classifiers &amp; Ordering</option>
                    <option value="3" ${grammarChapter === '3' ? 'selected' : ''}>Ch 3 · Adjectives &amp; Questions</option>
                    <option value="4" ${grammarChapter === '4' ? 'selected' : ''}>Ch 4 · Travel &amp; Location (喺)</option>
                    <option value="5" ${grammarChapter === '5' ? 'selected' : ''}>Ch 5 · A-not-A, 咗 &amp; Particles</option>
                    <option value="6" ${grammarChapter === '6' ? 'selected' : ''}>Ch 6 · Time-First &amp; Ability (識)</option>
                    <option value="7" ${grammarChapter === '7' ? 'selected' : ''}>Ch 7 · Potential (得) &amp; Benefactive (幫/俾)</option>
                    <option value="8" ${grammarChapter === '8' ? 'selected' : ''}>Ch 8 · Comparisons (過) &amp; 都</option>
                    <option value="9" ${grammarChapter === '9' ? 'selected' : ''}>Ch 9 · Progressive (緊) &amp; Because/So</option>
                    <option value="10" ${grammarChapter === '10' ? 'selected' : ''}>Ch 10 · More (啲) &amp; Don't (唔好)</option>
                    <option value="11" ${grammarChapter === '11' ? 'selected' : ''}>Ch 11 · Experience (過) &amp; Telling Time</option>
                    <option value="12" ${grammarChapter === '12' ? 'selected' : ''}>Ch 12 · Future (會) &amp; 越…越…</option>
                  </select>
                </div>

                <div class="ct-dex-layout">
                  <div class="ct-dex-grid" id="ct-gr-list" style="grid-template-columns:1fr;"></div>
                  <div class="ct-dex-detail" id="ct-gr-detail"></div>
                </div>
              `
          }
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

    backdrop.querySelectorAll('[data-dex-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextTab = btn.getAttribute('data-dex-tab');
        if (nextTab === activeTab) return;
        activeTab = nextTab;
        audioEngine?.playSfx?.('select');
        renderShell();
      });
    });

    if (activeTab === 'vocab') {
      backdrop.querySelector('#ct-dex-search')?.addEventListener('input', (e) => {
        search = e.target.value;
        renderVocabListAndDetail();
      });
      backdrop.querySelector('#ct-dex-ch')?.addEventListener('change', (e) => {
        chapterFilter = e.target.value;
        renderVocabListAndDetail();
      });
      backdrop.querySelector('#ct-dex-status')?.addEventListener('change', (e) => {
        statusFilter = e.target.value;
        renderVocabListAndDetail();
      });
      backdrop.querySelector('#ct-dex-cat')?.addEventListener('change', (e) => {
        categoryFilter = e.target.value;
        renderVocabListAndDetail();
      });
      backdrop.querySelector('#ct-dex-tone')?.addEventListener('change', (e) => {
        toneFilter = e.target.value;
        renderVocabListAndDetail();
      });
      renderVocabListAndDetail();
    } else {
      backdrop.querySelector('#ct-gr-search')?.addEventListener('input', (e) => {
        grammarSearch = e.target.value;
        renderGrammarListAndDetail();
      });
      backdrop.querySelector('#ct-gr-ch')?.addEventListener('change', (e) => {
        grammarChapter = e.target.value;
        renderGrammarListAndDetail();
      });
      renderGrammarListAndDetail();
    }
  }

  renderShell();

  return { close };
}
