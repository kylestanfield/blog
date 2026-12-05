import { STAMP_IDS } from '../contracts.js';
import { getCurrentMainQuest, getCurrentStep } from '../data/quests.js';
import { getImmersionPercentage } from '../systems/immersion.js';
import { getDueWordIds } from '../systems/srs.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function createHud(
  container,
  { gameState, audioEngine, maps, onOpenModal, onMoveInput, onActionInput }
) {
  if (!container) {
    return { update() {}, showToast() {}, showAreaBanner() {}, setVisible() {} };
  }

  let visible = false;
  const isTouchDevice =
    typeof window !== 'undefined' &&
    (Boolean(window.matchMedia?.('(pointer: coarse)')?.matches) ||
      (typeof navigator !== 'undefined' && (navigator.maxTouchPoints || 0) > 0) ||
      window.innerWidth <= 768);
  let showTouchPad = isTouchDevice;
  let bannerTimer = null;

  const hudRoot = document.createElement('div');
  hudRoot.className = 'ct-hud ct-hidden';

  const toastStack = document.createElement('div');
  toastStack.className = 'ct-toast-stack';
  toastStack.setAttribute('aria-live', 'polite');

  const bannerHost = document.createElement('div');

  container.innerHTML = '';
  container.appendChild(hudRoot);
  container.appendChild(toastStack);
  container.appendChild(bannerHost);

  // Build persistent HUD structure
  hudRoot.innerHTML = `
    <div class="ct-hud-top">
      <div class="ct-hud-left">
        <div class="ct-district-badge" id="ct-hud-district">
          <span style="font-size:20px;line-height:1;">🏮</span>
          <div>
            <div class="ct-district-canto" id="ct-district-canto">沙面碼頭</div>
            <div class="ct-district-sub" id="ct-district-sub">saa1 min2 maa5 tau4 · Shamian Pearl River Pier</div>
          </div>
        </div>
        <button type="button" class="ct-quest-pill" id="ct-hud-quest" title="Open Quest Journal (J)">
          <span class="ct-quest-dot"></span>
          <span id="ct-quest-text">Touch down at Shamian Pier &amp; meet Uncle Wing!</span>
        </button>
      </div>

      <div class="ct-hud-right">
        <div class="ct-hud-stats">
          <button type="button" class="ct-stat-pill" id="ct-stat-words" title="Open CantoDex">
            <span>📖</span>
            <span><span class="ct-stat-val" id="ct-words-count">0</span> words</span>
            <span>·</span>
            <span><span class="ct-stat-val" id="ct-immersion-pct">0%</span> 粵語</span>
          </button>
          <button type="button" class="ct-stat-pill stamps" id="ct-stat-stamps" title="Open Guangzhou Roots Chop Book (尋根印章冊)">
            <span>🟥</span>
            <span>Stamps <span class="ct-stat-val" id="ct-stamps-count">0/${STAMP_IDS.length}</span></span>
          </button>
        </div>

        <nav class="ct-toolbar" aria-label="Game Menu Toolbar">
          <button type="button" class="ct-tool-btn" data-modal="cantoDex" title="CantoDex Dictionary (C)">
            <span class="ct-tool-cjk">粵字冊</span>
            <span class="ct-tool-label">CantoDex</span>
            <span class="ct-kbd">C</span>
          </button>
          <button type="button" class="ct-tool-btn" data-modal="smartTest" title="Smart SRS Test (T)">
            <span class="ct-tool-cjk">測驗</span>
            <span class="ct-tool-label">Test</span>
            <span class="ct-kbd">T</span>
            <span class="ct-due-badge ct-hidden" id="ct-due-badge">0</span>
          </button>
          <button type="button" class="ct-tool-btn" data-modal="bag" title="Travel Bag & Key Items (I)">
            <span class="ct-tool-cjk">背囊</span>
            <span class="ct-tool-label">Bag</span>
            <span class="ct-kbd">I</span>
            <span class="ct-due-badge" id="ct-bag-badge" style="background:#059669;">1</span>
          </button>
          <button type="button" class="ct-tool-btn" data-modal="map" title="Guangzhou Map & Fast Travel (M)">
            <span class="ct-tool-cjk">地圖</span>
            <span class="ct-tool-label">Map</span>
            <span class="ct-kbd">M</span>
          </button>
          <button type="button" class="ct-tool-btn" data-modal="stamps" title="Guangzhou Roots Chop Book (B)">
            <span class="ct-tool-cjk">尋根印</span>
            <span class="ct-tool-label">Stamps</span>
            <span class="ct-kbd">B</span>
          </button>
          <button type="button" class="ct-tool-btn" data-modal="minigames" title="Cantonese Minigames (G)">
            <span class="ct-tool-cjk">小遊戲</span>
            <span class="ct-tool-label">Games</span>
            <span class="ct-kbd">G</span>
          </button>
          <button type="button" class="ct-tool-btn" data-modal="settings" title="Settings">
            <span>⚙️</span>
            <span class="ct-tool-label">Settings</span>
          </button>
          <button type="button" class="ct-tool-btn" id="ct-btn-mute" title="Toggle Audio Mute" aria-label="Toggle Audio">
            <span id="ct-mute-icon">🔊</span>
          </button>
        </nav>
      </div>
    </div>

    <div class="ct-hud-bottom">
      <div class="ct-dpad-container ${showTouchPad ? '' : 'ct-hidden'}" id="ct-dpad-wrap">
        <div class="ct-dpad-grid" aria-label="On-screen directional pad">
          <div></div>
          <button type="button" class="ct-dpad-btn" data-move="up" aria-label="Move Up">▲</button>
          <div></div>
          <button type="button" class="ct-dpad-btn" data-move="left" aria-label="Move Left">◀</button>
          <div></div>
          <button type="button" class="ct-dpad-btn" data-move="right" aria-label="Move Right">▶</button>
          <div></div>
          <button type="button" class="ct-dpad-btn" data-move="down" aria-label="Move Down">▼</button>
          <div></div>
        </div>
        <button type="button" class="ct-action-a-btn" id="ct-btn-a" aria-label="Interact">A</button>
      </div>

      <div class="ct-controls-hint">
        <span class="ct-desktop-only-hint"><span class="ct-kbd">WASD</span> / <span class="ct-kbd">↑↓←→</span> Move</span>
        <span class="ct-desktop-only-hint"><span class="ct-kbd">E</span> / <span class="ct-kbd">Space</span> Talk</span>
        <span>Tap/Click to Walk</span>
        <button type="button" class="ct-btn ct-btn-sm ct-btn-ghost" id="ct-toggle-dpad" style="padding:3px 7px;font-size:11px;color:#fffbeb;background:rgba(255,255,255,0.12);border-color:rgba(255,255,255,0.3);">
          🎮 ${showTouchPad ? 'Hide Pad' : 'Touch Pad'}
        </button>
      </div>
    </div>
  `;

  // Wire toolbar modal buttons
  hudRoot.querySelectorAll('[data-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-modal');
      onOpenModal?.(target);
    });
  });

  hudRoot.querySelector('#ct-stat-words')?.addEventListener('click', () => onOpenModal?.('cantoDex'));
  hudRoot.querySelector('#ct-stat-stamps')?.addEventListener('click', () => onOpenModal?.('stamps'));
  hudRoot.querySelector('#ct-hud-quest')?.addEventListener('click', () => onOpenModal?.('quests'));

  // Audio mute button
  hudRoot.querySelector('#ct-btn-mute')?.addEventListener('click', () => {
    const nextMuted = !gameState.settings.muted;
    gameState.updateSettings({ muted: nextMuted });
    audioEngine?.setMuted?.(nextMuted);
    if (!nextMuted) {
      audioEngine?.playSfx?.('blip');
    }
    update();
  });

  // Toggle on-screen D-Pad
  const dpadWrap = hudRoot.querySelector('#ct-dpad-wrap');
  const toggleDpadBtn = hudRoot.querySelector('#ct-toggle-dpad');
  toggleDpadBtn?.addEventListener('click', () => {
    showTouchPad = !showTouchPad;
    dpadWrap?.classList.toggle('ct-hidden', !showTouchPad);
    toggleDpadBtn.textContent = `🎮 ${showTouchPad ? 'Hide Pad' : 'Touch Pad'}`;
    audioEngine?.playSfx?.('blip');
  });

  // Wire virtual D-pad with smooth thumb-slide across directions (iOS touch + pointer)
  const dpadGrid = hudRoot.querySelector('.ct-dpad-grid');
  const dpadBtns = Array.from(hudRoot.querySelectorAll('[data-move]'));
  let activeDpadDir = null;
  let activeTouchId = null;
  let pointerSliding = false;

  function setDpadDirection(dir) {
    if (activeDpadDir === dir) return;
    activeDpadDir = dir;
    for (const b of dpadBtns) {
      b.classList.toggle('pressed', Boolean(dir) && b.getAttribute('data-move') === dir);
    }
    onMoveInput?.(dir);
  }

  function dirFromPoint(clientX, clientY) {
    const el = document.elementFromPoint(clientX, clientY);
    const btn = el?.closest?.('[data-move]');
    return btn ? btn.getAttribute('data-move') : null;
  }

  if (dpadGrid) {
    // Touch thumb-slide support for iOS Safari
    dpadGrid.addEventListener(
      'touchstart',
      (e) => {
        if (e.changedTouches.length === 0) return;
        if (e.cancelable) e.preventDefault();
        const t = e.changedTouches[0];
        activeTouchId = t.identifier;
        setDpadDirection(dirFromPoint(t.clientX, t.clientY));
      },
      { passive: false }
    );

    dpadGrid.addEventListener(
      'touchmove',
      (e) => {
        if (activeTouchId === null) return;
        if (e.cancelable) e.preventDefault();
        for (const t of e.touches) {
          if (t.identifier === activeTouchId) {
            const d = dirFromPoint(t.clientX, t.clientY);
            if (d) setDpadDirection(d);
            break;
          }
        }
      },
      { passive: false }
    );

    const endTouch = (e) => {
      if (activeTouchId === null) return;
      for (const t of e.changedTouches) {
        if (t.identifier === activeTouchId) {
          if (e.cancelable) e.preventDefault();
          activeTouchId = null;
          setDpadDirection(null);
          break;
        }
      }
    };
    dpadGrid.addEventListener('touchend', endTouch, { passive: false });
    dpadGrid.addEventListener('touchcancel', endTouch, { passive: false });

    // Pointer/mouse support (desktop & non-touch pointer testing)
    dpadGrid.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') return; // handled by touchstart above
      if (e.cancelable) e.preventDefault();
      pointerSliding = true;
      setDpadDirection(dirFromPoint(e.clientX, e.clientY));
    });
    dpadGrid.addEventListener('pointermove', (e) => {
      if (!pointerSliding || e.pointerType === 'touch') return;
      const d = dirFromPoint(e.clientX, e.clientY);
      if (d) setDpadDirection(d);
    });
    const endPointer = (e) => {
      if (e.pointerType === 'touch') return;
      if (!pointerSliding) return;
      pointerSliding = false;
      setDpadDirection(null);
    };
    window.addEventListener('pointerup', endPointer);
    window.addEventListener('pointercancel', endPointer);
    window.addEventListener('blur', () => {
      activeTouchId = null;
      pointerSliding = false;
      setDpadDirection(null);
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        activeTouchId = null;
        pointerSliding = false;
        setDpadDirection(null);
      }
    });
  }

  let lastActionTs = 0;
  const triggerA = (e) => {
    if (e.cancelable) e.preventDefault();
    const now = Date.now();
    if (now - lastActionTs < 120) return;
    lastActionTs = now;
    onActionInput?.();
  };
  const aBtn = hudRoot.querySelector('#ct-btn-a');
  aBtn?.addEventListener('touchstart', triggerA, { passive: false });
  aBtn?.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') return;
    triggerA(e);
  });

  function update() {
    if (!gameState) return;
    const currentMap = maps?.[gameState.currentMap];
    const badgeEl = hudRoot.querySelector('#ct-hud-district');
    const cantoEl = hudRoot.querySelector('#ct-district-canto');
    const subEl = hudRoot.querySelector('#ct-district-sub');
    if (currentMap) {
      const jp = currentMap.jyutpingName ? `${currentMap.jyutpingName} · ` : '';
      const subText = `${jp}${currentMap.name}`;
      if (cantoEl) cantoEl.textContent = currentMap.cantoName || currentMap.name;
      if (subEl) subEl.textContent = subText;
      if (badgeEl) badgeEl.title = `${currentMap.cantoName || currentMap.name} — ${subText}`;
    }

    // Active quest sub-step objective
    const questEl = hudRoot.querySelector('#ct-quest-text');
    try {
      const quest = getCurrentMainQuest ? getCurrentMainQuest(gameState) : null;
      if (questEl) {
        if (quest) {
          const curStep = getCurrentStep ? getCurrentStep(quest, gameState) : null;
          if (curStep) {
            questEl.innerHTML = `<strong style="color:#14532d;">Ch.${quest.chapter} · Step ${curStep.stepNumber}/${curStep.totalSteps}:</strong> ${escapeHtml(curStep.title || curStep.text)}`;
          } else {
            questEl.innerHTML = `<span class="ct-cjk" style="color:#14532d;">${escapeHtml(quest.cantoTitle || '')}</span> ${escapeHtml(quest.title)}`;
          }
        } else {
          questEl.textContent = `🎉 All ${STAMP_IDS.length} Guangzhou Roots Seals Earned! Po-Po in the 626 will be so proud!`;
        }
      }
    } catch {
      if (questEl) questEl.textContent = 'Explore Guangzhou & talk to locals!';
    }

    // Travel Bag item count badge
    const bagBadge = hudRoot.querySelector('#ct-bag-badge');
    if (bagBadge) {
      const itemCount = gameState.inventory?.size || 0;
      bagBadge.textContent = String(itemCount);
      bagBadge.classList.toggle('ct-hidden', itemCount === 0);
    }

    // Words & Immersion %
    const learnedCount = gameState.learnedWords?.size || 0;
    const wordsEl = hudRoot.querySelector('#ct-words-count');
    const immEl = hudRoot.querySelector('#ct-immersion-pct');
    if (wordsEl) wordsEl.textContent = String(learnedCount);
    if (immEl) {
      try {
        const pct = getImmersionPercentage(gameState.learnedWords);
        immEl.textContent = `${Math.round(pct)}%`;
      } catch {
        immEl.textContent = '0%';
      }
    }

    // Stamps
    const stampsEl = hudRoot.querySelector('#ct-stamps-count');
    if (stampsEl) {
      stampsEl.textContent = `${gameState.stamps?.size || 0}/${STAMP_IDS.length}`;
    }

    // Due SRS reviews badge
    const dueEl = hudRoot.querySelector('#ct-due-badge');
    if (dueEl) {
      try {
        const learnedIds = Array.from(gameState.learnedWords || []);
        const dueIds = getDueWordIds(gameState.srs || {}, learnedIds, Date.now());
        const count = Array.isArray(dueIds) ? dueIds.length : 0;
        dueEl.textContent = count > 99 ? '99+' : String(count);
        dueEl.classList.toggle('ct-hidden', count === 0);
      } catch {
        dueEl.classList.add('ct-hidden');
      }
    }

    // Mute icon
    const muteIcon = hudRoot.querySelector('#ct-mute-icon');
    if (muteIcon) {
      muteIcon.textContent = gameState.settings?.muted ? '🔇' : '🔊';
    }
  }

  function showToast(title, subtitle = '', icon = '✨') {
    const toast = document.createElement('div');
    toast.className = 'ct-toast';
    toast.innerHTML = `
      <div class="ct-toast-icon">${escapeHtml(icon)}</div>
      <div style="min-width:0;">
        <div class="ct-toast-title">${escapeHtml(title)}</div>
        ${subtitle ? `<div class="ct-toast-sub">${escapeHtml(subtitle)}</div>` : ''}
      </div>
    `;
    toastStack.appendChild(toast);

    while (toastStack.children.length > 4) {
      toastStack.removeChild(toastStack.firstChild);
    }

    window.setTimeout(() => {
      toast.classList.add('leaving');
      window.setTimeout(() => {
        if (toast.parentNode === toastStack) {
          toastStack.removeChild(toast);
        }
      }, 240);
    }, 3600);
  }

  function showAreaBanner(map) {
    if (!map) return;
    if (bannerTimer) {
      window.clearTimeout(bannerTimer);
      bannerTimer = null;
    }
    bannerHost.innerHTML = '';

    const banner = document.createElement('div');
    banner.className = 'ct-area-banner';
    banner.innerHTML = `
      <div class="ct-area-banner-canto">${escapeHtml(map.cantoName || map.name)}</div>
      <div class="ct-area-banner-en">${map.jyutpingName ? `${escapeHtml(map.jyutpingName)} · ` : ''}${escapeHtml(map.name)}</div>
    `;
    // Dynamically position cleanly below the top HUD bar on every viewport (Desktop, iPhone Portrait & Landscape)
    const hudTop = hudRoot.querySelector('.ct-hud-top');
    if (hudTop) {
      const rect = hudTop.getBoundingClientRect();
      if (rect.bottom > 0) {
        banner.style.top = `${Math.round(rect.bottom + 10)}px`;
      }
    }
    bannerHost.appendChild(banner);

    bannerTimer = window.setTimeout(() => {
      banner.classList.add('leaving');
      window.setTimeout(() => {
        if (banner.parentNode === bannerHost) {
          bannerHost.removeChild(banner);
        }
      }, 360);
    }, 2400);
  }

  function hideAreaBanner() {
    if (bannerTimer) {
      window.clearTimeout(bannerTimer);
      bannerTimer = null;
    }
    bannerHost.innerHTML = '';
  }

  function setVisible(val) {
    visible = Boolean(val);
    hudRoot.classList.toggle('ct-hidden', !visible);
    if (!visible) {
      hideAreaBanner();
    } else {
      update();
    }
  }

  update();

  return {
    update,
    showToast,
    showAreaBanner,
    hideAreaBanner,
    setVisible,
  };
}
