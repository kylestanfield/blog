import { TONE_META } from '../contracts.js';
import { VOCAB_BY_ID } from '../data/vocab.js';
import { getNpcPortrait } from '../graphics/sprites.js';
import { renderImmersionHTML, renderToneCurveSVG } from '../systems/immersion.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getSpeakPayloadFromLine(line) {
  if (!line) return { text: '', jyutping: '', tones: [] };
  if (typeof line === 'string') return { text: line, jyutping: '', tones: [] };

  const text = line.fullCanto || line.canto || '';
  if (text) {
    return {
      text,
      jyutping: line.jyutping || '',
      tones: Array.isArray(line.tones) ? line.tones : [],
    };
  }

  if (Array.isArray(line.segments)) {
    const cantoParts = [];
    const jpParts = [];
    const tones = [];
    for (const seg of line.segments) {
      if (seg && typeof seg === 'object' && seg.wordId) {
        const vocab = VOCAB_BY_ID[seg.wordId];
        if (vocab) {
          cantoParts.push(vocab.trad);
          jpParts.push(vocab.jyutping);
          if (Array.isArray(vocab.tones)) tones.push(...vocab.tones);
        }
      }
    }
    return {
      text: cantoParts.join('，'),
      jyutping: jpParts.join(' '),
      tones,
    };
  }

  return { text: line.text || '', jyutping: '', tones: [] };
}

const CHARACTER_GENDER_FALLBACK = {
  uncle_wing: { gender: 'male', label: 'Warm Elder' },
  chef_keung: { gender: 'male', label: 'Hearty Chef' },
  master_wong: { gender: 'male', label: 'Grandmaster' },
  musician_fai: { gender: 'male', label: 'Upbeat Musician' },
  metro_clerk: { gender: 'male', label: 'Metro Staff' },
  tram_driver: { gender: 'male', label: 'Driver' },
  tea_waiter: { gender: 'male', label: 'Tea Waiter' },
  tourist_sam: { gender: 'male', label: 'Traveller' },
  auntie_mei: { gender: 'female', label: 'Bistro Auntie' },
  hawker_fan: { gender: 'female', label: 'Market Vendor' },
  barista_sisi: { gender: 'female', label: 'Bright Barista' },
  student_lok: { gender: 'female', label: 'Local Student' },
  scholar_chan: { gender: 'male', label: 'Ancient Scholar' },
  artisan_lan: { gender: 'female', label: 'Lingnan Artisan' },
  florist_wah: { gender: 'male', label: 'Flower Florist' },
  herbalist_fong: { gender: 'female', label: 'Herbalist' },
  elder_chung: { gender: 'male', label: 'Mountain Elder' },
  host_yuet: { gender: 'female', label: 'Canton Host' },
  player: { gender: 'female', label: 'Chloe' },
  chloe: { gender: 'female', label: 'Chloe' },
};

function resolveVoiceMeta(audioEngine, characterId) {
  if (!characterId) return null;
  const fromEngine = audioEngine?.getCharacterVoiceProfile?.(characterId);
  if (fromEngine && fromEngine.gender) {
    return { gender: fromEngine.gender, label: fromEngine.label || fromEngine.name || '' };
  }
  return CHARACTER_GENDER_FALLBACK[characterId] || null;
}

export function createDialogueBox(
  container,
  { gameState, audioEngine, onWordInspect, onAction, onClose }
) {
  if (!container) {
    return { open() {}, close() {}, isOpen: () => false };
  }

  let openState = false;
  let currentPayload = null;
  let lineIndex = 0;
  let showTranslation = false;
  let showSpokenCaption = false;
  let wrongHint = null; // { speaker, cantoSpeaker, portraitStyle, segments, fullCanto, englishFull, jyutping }
  let triedWrongIndices = new Set();
  let activePopover = null;
  let keyHandler = null;

  function closePopover() {
    if (activePopover && activePopover.parentNode) {
      activePopover.parentNode.removeChild(activePopover);
    }
    activePopover = null;
  }

  function showWordPopover(wordId, anchorEl) {
    closePopover();
    const vocab = VOCAB_BY_ID[wordId];
    if (!vocab) return;

    audioEngine?.playSfx?.('blip');

    const pop = document.createElement('div');
    pop.className = 'ct-word-popover';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', `Word inspector: ${vocab.trad}`);

    const coloredJp = (vocab.syllables || [])
      .map((s) => `<span class="tone-${s.tone}">${escapeHtml(s.jp)}</span>`)
      .join(' ');

    const curvesHtml = (vocab.syllables || [])
      .map((s) => {
        const meta = TONE_META[s.tone] || TONE_META[1];
        return `
          <button type="button" class="ct-syllable-curve-box" data-pop-tone="${s.tone}" title="Play Tone ${s.tone} (${meta.name} ${meta.contour})">
            <span style="font-weight:900;font-size:15px;" class="ct-cjk">${escapeHtml(s.char)}</span>
            ${renderToneCurveSVG(s.tone, { width: 42, height: 32 })}
            <span class="tone-${s.tone}" style="font-size:11px;font-weight:900;">${escapeHtml(s.jp)}</span>
          </button>
        `;
      })
      .join('');

    pop.innerHTML = `
      <div class="ct-word-pop-head">
        <div>
          <div class="ct-word-pop-trad">${escapeHtml(vocab.trad)}</div>
          <div class="ct-word-pop-jp">${coloredJp || escapeHtml(vocab.jyutping)}</div>
        </div>
        <button type="button" class="ct-btn ct-btn-sm ct-btn-ghost" data-pop-close aria-label="Close word inspector">✕</button>
      </div>
      <div class="ct-word-pop-en">${escapeHtml(vocab.english)}</div>
      ${vocab.literal ? `<div class="ct-word-pop-lit"><strong>Literal:</strong> ${escapeHtml(vocab.literal)}</div>` : ''}
      ${vocab.cultureNote ? `<div class="ct-vocab-note" style="margin-bottom:9px;">${escapeHtml(vocab.cultureNote)}</div>` : ''}
      <div class="ct-word-pop-curves">${curvesHtml}</div>
      <div class="ct-word-pop-actions">
        <button type="button" class="ct-btn ct-btn-sm ct-btn-gold" data-pop-listen>🔊 Listen</button>
        <button type="button" class="ct-btn ct-btn-sm ct-btn-jade" data-pop-tones>🎵 Tones</button>
        <button type="button" class="ct-btn ct-btn-sm ct-btn-primary" data-pop-dex>📖 CantoDex</button>
      </div>
    `;

    document.body.appendChild(pop);
    activePopover = pop;

    // Position cleanly above the entire dialogue box & strictly clamped inside viewport (desktop + 390px iOS)
    const pad = 8;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    pop.style.maxWidth = `${Math.max(220, vw - pad * 2)}px`;
    pop.style.maxHeight = `${Math.max(160, vh - pad * 2)}px`;

    const anchorRect = anchorEl.getBoundingClientRect();
    const dlgBox = container.querySelector('.ct-dialogue-box');
    const dlgRect = dlgBox ? dlgBox.getBoundingClientRect() : anchorRect;
    const popRect = pop.getBoundingClientRect();

    let left = anchorRect.left + anchorRect.width / 2 - popRect.width / 2;
    left = Math.max(pad, Math.min(vw - popRect.width - pad, left));

    let top = dlgRect.top - popRect.height - 10;
    if (top < pad) {
      top = Math.max(pad, Math.min(vh - popRect.height - pad, anchorRect.top - popRect.height - 8));
    }
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;

    pop.querySelector('[data-pop-close]')?.addEventListener('click', closePopover);
    pop.querySelector('[data-pop-listen]')?.addEventListener('click', () => {
      audioEngine?.speakCantonese?.(vocab.trad, {
        jyutping: vocab.jyutping,
        tones: vocab.tones,
        wordId: vocab.id,
      });
    });
    pop.querySelector('[data-pop-tones]')?.addEventListener('click', () => {
      audioEngine?.playWordTones?.(vocab.tones || vocab.jyutping);
    });
    pop.querySelector('[data-pop-dex]')?.addEventListener('click', () => {
      closePopover();
      onWordInspect?.(vocab.id);
    });
    pop.querySelectorAll('[data-pop-tone]').forEach((btn) => {
      btn.addEventListener('click', () => {
        audioEngine?.playToneContour?.(Number(btn.getAttribute('data-pop-tone')));
      });
    });
  }

  function finishDialogue() {
    const payload = currentPayload;
    close(false);
    payload?.onFinish?.();
    if (!payload?.onFinish) {
      payload?.onComplete?.();
    }
  }

  function playLineBlip() {
    if (!currentPayload) return;
    const lines = currentPayload.lines || [];
    const line = lines[lineIndex];
    const charId =
      (typeof line === 'object' && (line?.portraitStyle || line?.portrait)) ||
      currentPayload.portraitStyle ||
      currentPayload.portrait ||
      currentPayload.npc?.style ||
      null;
    if (charId && typeof audioEngine?.playCharacterBlip === 'function') {
      audioEngine.playCharacterBlip(charId);
    } else {
      audioEngine?.playSfx?.('blip');
    }
  }

  function advance() {
    if (!openState || !currentPayload) return;
    closePopover();
    const lines = currentPayload.lines || [];
    const currentLine = lines[lineIndex];
    if (currentLine && Array.isArray(currentLine.choices) && currentLine.choices.length > 0) {
      // Wait for player to pick a choice
      return;
    }
    if (lineIndex + 1 < lines.length) {
      lineIndex += 1;
      showTranslation = false;
      showSpokenCaption = false;
      wrongHint = null;
      triedWrongIndices = new Set();
      playLineBlip();
      render();
    } else {
      audioEngine?.playSfx?.('confirm');
      finishDialogue();
    }
  }

  function render() {
    closePopover();
    if (!openState || !currentPayload) {
      container.innerHTML = '';
      return;
    }

    const lines = currentPayload.lines || [];
    const line = lines[lineIndex];
    if (!line) {
      finishDialogue();
      return;
    }

    const speaker = (typeof line === 'object' && line.speaker) || currentPayload.speaker || 'Traveller';
    const cantoSpeaker =
      (typeof line === 'object' && line.cantoSpeaker) || currentPayload.cantoSpeaker || speaker;
    const portraitStyle =
      (typeof line === 'object' && (line.portraitStyle || (line.portrait !== undefined ? line.portrait : undefined))) ??
      currentPayload.portraitStyle ??
      currentPayload.portrait ??
      currentPayload.npc?.style ??
      null;
    const characterId =
      (typeof line === 'object' && line.character) ||
      currentPayload.character ||
      portraitStyle ||
      null;
    const voiceMeta = portraitStyle ? resolveVoiceMeta(audioEngine, characterId) : null;

    const jpMode = gameState?.settings?.jyutpingMode || 'always';
    const showEnHint = Boolean(gameState?.settings?.showEnglishHint);
    const modeClass =
      jpMode === 'hover' ? 'jyutping-hover' : jpMode === 'hidden' || jpMode === 'off' ? 'jyutping-hidden' : 'jyutping-always';

    let bodyHtml = '';
    if (typeof line === 'string') {
      bodyHtml = escapeHtml(line);
    } else if (Array.isArray(line.segments)) {
      bodyHtml = renderImmersionHTML(line.segments, gameState?.learnedWords || new Set(), {
        jyutpingMode: jpMode,
        showEnglishHint: showEnHint,
      });
    } else {
      bodyHtml = escapeHtml(line.text || line.englishFull || line.fullCanto || '');
    }

    const speakInfo = getSpeakPayloadFromLine(line);
    const fullCanto = typeof line === 'object' ? line.fullCanto || line.canto || '' : '';
    const englishFull = typeof line === 'object' ? line.englishFull || line.english || '' : '';
    const choices = typeof line === 'object' && Array.isArray(line.choices) ? line.choices : [];
    const isLast = lineIndex >= lines.length - 1;

    container.innerHTML = `
      <div class="ct-dialogue-wrap">
        <div class="ct-dialogue-box ${portraitStyle ? '' : 'no-portrait'}">
          ${
            portraitStyle
              ? `<div class="ct-dialogue-portrait-col">
                  <canvas class="ct-dialogue-portrait" id="ct-dlg-portrait" width="64" height="64"></canvas>
                </div>`
              : ''
          }
          <div class="ct-dialogue-main">
            <div class="ct-dialogue-top-row">
              <div class="ct-dialogue-speaker">
                <span class="ct-cjk">${escapeHtml(cantoSpeaker)}</span>
                ${cantoSpeaker !== speaker ? `<span class="ct-dialogue-speaker-en">${escapeHtml(speaker)}</span>` : ''}
                ${
                  voiceMeta
                    ? `<span class="ct-voice-pill ${voiceMeta.gender === 'male' ? 'male' : 'female'}" title="Character voice: ${escapeHtml(voiceMeta.label || voiceMeta.gender)}">${voiceMeta.gender === 'male' ? '♂' : '♀'}</span>`
                    : ''
                }
              </div>
              <div class="ct-dialogue-tools">
                ${
                  speakInfo.text
                    ? `<button type="button" class="ct-btn ct-btn-sm ct-btn-gold" id="ct-dlg-listen" title="Listen in ${voiceMeta ? `${voiceMeta.gender} character voice (${voiceMeta.label || portraitStyle})` : 'Cantonese'}">🔊 Listen${voiceMeta ? ` ${voiceMeta.gender === 'male' ? '♂' : '♀'}` : ''}</button>`
                    : ''
                }
                ${
                  englishFull || fullCanto
                    ? `<button type="button" class="ct-btn ct-btn-sm ${showTranslation ? 'ct-btn-jade' : 'ct-btn-ghost'}" id="ct-dlg-translate" title="Toggle exact Cantonese & English subtitle">譯 ${showTranslation ? 'Hide Subtitle' : 'Full Subtitle'}</button>`
                    : ''
                }
                <button type="button" class="ct-btn ct-btn-sm ct-btn-ghost" id="ct-dlg-close" title="Close (Esc)">✕</button>
              </div>
            </div>

            <div class="ct-dialogue-text ${modeClass}" id="ct-dlg-text">${bodyHtml}</div>

            ${
              (showTranslation && (fullCanto || englishFull)) || (showSpokenCaption && fullCanto)
                ? `<div class="ct-dialogue-translation" id="ct-dlg-subtitle">
                    ${fullCanto ? `<div class="ct-cjk" style="color:#14532d;font-size:15px;font-weight:900;margin-bottom:${showTranslation && englishFull ? '3px' : '0'};">🗣️ ${escapeHtml(fullCanto)}</div>` : ''}
                    ${showTranslation && englishFull ? `<div>🇬🇧 ${escapeHtml(englishFull)}</div>` : ''}
                  </div>`
                : ''
            }

            ${
              wrongHint
                ? `<div class="ct-dialogue-hint ${modeClass}" id="ct-dlg-wrong-hint" role="alert">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                      <strong>💡 ${escapeHtml(wrongHint.cantoSpeaker || wrongHint.speaker || cantoSpeaker)} (Try again!):</strong>
                      ${
                        wrongHint.fullCanto
                          ? `<button type="button" class="ct-btn ct-btn-sm ct-btn-gold" id="ct-dlg-hint-listen">🔊 Listen</button>`
                          : ''
                      }
                    </div>
                    <div style="font-size:15px;line-height:1.7;">
                      ${
                        Array.isArray(wrongHint.segments)
                          ? renderImmersionHTML(wrongHint.segments, gameState?.learnedWords || new Set(), {
                              jyutpingMode: jpMode,
                              showEnglishHint: showEnHint,
                            })
                          : escapeHtml(wrongHint.englishFull || wrongHint.text || 'Not quite — try another answer!')
                      }
                    </div>
                    ${
                      wrongHint.fullCanto
                        ? `<div class="ct-cjk" style="font-size:13.5px;color:#14532d;font-weight:900;">🗣️ ${escapeHtml(wrongHint.fullCanto)}</div>`
                        : ''
                    }
                    ${
                      wrongHint.englishFull && Array.isArray(wrongHint.segments)
                        ? `<div style="font-size:12.5px;color:#78350f;">🇬🇧 ${escapeHtml(wrongHint.englishFull)}</div>`
                        : ''
                    }
                  </div>`
                : ''
            }

            ${
              choices.length > 0
                ? `<div class="ct-dialogue-choices" id="ct-dlg-choices">
                    ${choices
                      .map((ch, idx) => {
                        const labelHtml = Array.isArray(ch.segments)
                          ? renderImmersionHTML(ch.segments, gameState?.learnedWords || new Set(), {
                              jyutpingMode: jpMode,
                              showEnglishHint: showEnHint,
                            })
                              .replace(/<button\b([^>]*)>/g, (_m, attrs) => `<span${attrs.replace(/\s*type="button"/g, '')}>`)
                              .replace(/<\/button>/g, '</span>')
                          : escapeHtml(ch.label || ch.cantoLabel || `Option ${idx + 1}`);
                        const isTriedWrong = triedWrongIndices.has(idx);
                        return `<button type="button" class="ct-choice-btn ${modeClass} ${isTriedWrong ? 'tried-wrong' : ''}" data-choice-idx="${idx}">
                          <span>${isTriedWrong ? '✕ ' : '▸ '}${labelHtml}</span>
                          <span class="ct-kbd">${idx + 1}</span>
                        </button>`;
                      })
                      .join('')}
                  </div>`
                : ''
            }

            <div class="ct-dialogue-footer">
              <span>Tip: Tap any highlighted Cantonese word for tones · ${lineIndex + 1}/${lines.length}</span>
              ${
                choices.length === 0
                  ? `<button type="button" class="ct-btn ct-btn-sm ct-btn-primary ct-dialogue-next" id="ct-dlg-next">
                      ${isLast ? 'Finish ✓' : 'Next ▾'}
                    </button>`
                  : `<span style="color:#b45309;font-weight:900;white-space:nowrap;">Choose a reply above</span>`
              }
            </div>
          </div>
        </div>
      </div>
    `;

    // Draw pixel portrait
    if (portraitStyle) {
      const pCanvas = container.querySelector('#ct-dlg-portrait');
      if (pCanvas) {
        const ctx = pCanvas.getContext('2d');
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, pCanvas.width, pCanvas.height);
        try {
          const portraitCanvas = getNpcPortrait(portraitStyle);
          if (portraitCanvas) {
            ctx.drawImage(portraitCanvas, 0, 0, pCanvas.width, pCanvas.height);
          }
        } catch {
          // Graceful fallback
        }
      }
    }

    // Wire learned Cantonese token click in dialogue/hint text -> Word Inspector popover (never hijack choice buttons)
    container
      .querySelectorAll('#ct-dlg-text .canto-token.learned[data-word-id], #ct-dlg-wrong-hint .canto-token.learned[data-word-id]')
      .forEach((el) => {
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          const wid = el.getAttribute('data-word-id');
          if (wid) showWordPopover(wid, el);
        });
      });

    container.querySelector('#ct-dlg-listen')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const spokenText = fullCanto || speakInfo.text;
      if (fullCanto && !showSpokenCaption) {
        showSpokenCaption = true;
        render();
      }
      audioEngine?.speakCantonese?.(spokenText, {
        character: characterId || undefined,
        jyutping: speakInfo.jyutping,
        tones: speakInfo.tones,
      });
    });

    container.querySelector('#ct-dlg-translate')?.addEventListener('click', (e) => {
      e.stopPropagation();
      showTranslation = !showTranslation;
      audioEngine?.playSfx?.('blip');
      render();
    });

    container.querySelector('#ct-dlg-close')?.addEventListener('click', (e) => {
      e.stopPropagation();
      audioEngine?.playSfx?.('cancel');
      close(true);
    });

    container.querySelector('#ct-dlg-next')?.addEventListener('click', (e) => {
      e.stopPropagation();
      advance();
    });

    container.querySelector('#ct-dlg-hint-listen')?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (wrongHint?.fullCanto) {
        audioEngine?.speakCantonese?.(wrongHint.fullCanto, {
          character: wrongHint.portraitStyle || characterId || undefined,
          jyutping: wrongHint.jyutping || '',
        });
      }
    });

    container.querySelectorAll('[data-choice-idx]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = Number(btn.getAttribute('data-choice-idx'));
        const choice = choices[idx];
        if (!choice) return;

        // Retryable comprehension choice: give gentle in-character hint and let player retry!
        if (choice.isWrong) {
          audioEngine?.playSfx?.('wrong');
          triedWrongIndices.add(idx);
          const fb = choice.wrongFeedback;
          if (fb && typeof fb === 'object') {
            wrongHint = fb;
          } else if (typeof fb === 'string') {
            wrongHint = { englishFull: fb };
          } else {
            wrongHint = { englishFull: 'Not quite — check the signs or try another Cantonese reply!' };
          }
          if (wrongHint.fullCanto) {
            audioEngine?.speakCantonese?.(wrongHint.fullCanto, {
              character: wrongHint.portraitStyle || characterId || undefined,
              jyutping: wrongHint.jyutping || '',
            });
          }
          render();
          return;
        }

        audioEngine?.playSfx?.('confirm');
        wrongHint = null;
        triedWrongIndices = new Set();

        const actionToRun = choice.action;
        if (typeof choice.nextLineIndex === 'number' && lines[choice.nextLineIndex]) {
          lineIndex = choice.nextLineIndex;
          showTranslation = false;
          showSpokenCaption = false;
          if (actionToRun) onAction?.(actionToRun);
          render();
          return;
        }
        if (choice.reply) {
          // Insert a follow-up line right after current line
          const nextLines = [...lines];
          nextLines.splice(lineIndex + 1, 0, choice.reply);
          currentPayload = { ...currentPayload, lines: nextLines };
          lineIndex += 1;
          showTranslation = false;
          showSpokenCaption = false;
          if (actionToRun) onAction?.(actionToRun);
          render();
          return;
        }

        // If the choice ends dialogue or triggers an action (e.g., startLesson / openMinigame / startChopTrial)
        const payload = currentPayload;
        close(false);
        if (actionToRun) {
          onAction?.(actionToRun);
        } else {
          payload?.onFinish?.();
        }
      });
    });
  }

  function bindKeys() {
    if (keyHandler) return;
    keyHandler = (e) => {
      if (!openState) return;
      if (e.key === 'Escape') {
        if (activePopover) {
          e.preventDefault();
          e.stopPropagation();
          closePopover();
        }
        return;
      }
      if (e.key === 'Enter' || e.key === ' ') {
        const tag = (e.target?.tagName || '').toLowerCase();
        if (tag === 'button') return; // let focused button activate naturally
        e.preventDefault();
        advance();
      } else if (/^[1-4]$/.test(e.key)) {
        const idx = Number(e.key) - 1;
        const choiceBtn = container.querySelector(`[data-choice-idx="${idx}"]`);
        if (choiceBtn) {
          e.preventDefault();
          choiceBtn.click();
        }
      }
    };
    window.addEventListener('keydown', keyHandler);
  }

  function unbindKeys() {
    if (keyHandler) {
      window.removeEventListener('keydown', keyHandler);
      keyHandler = null;
    }
  }

  function open(payload) {
    if (!payload || !Array.isArray(payload.lines) || payload.lines.length === 0) return;
    currentPayload = payload;
    lineIndex = 0;
    showTranslation = false;
    showSpokenCaption = false;
    wrongHint = null;
    triedWrongIndices = new Set();
    openState = true;
    bindKeys();
    playLineBlip();
    render();
  }

  function close(notifyOnClose = true) {
    closePopover();
    if (!openState) return;
    openState = false;
    currentPayload = null;
    lineIndex = 0;
    unbindKeys();
    container.innerHTML = '';
    if (notifyOnClose) {
      onClose?.();
    }
  }

  return {
    open,
    close: () => close(true),
    isOpen: () => openState,
  };
}
