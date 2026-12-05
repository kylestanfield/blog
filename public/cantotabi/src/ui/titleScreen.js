import { DEFAULT_AVATAR, STAMP_IDS, TONE_META } from '../contracts.js';
import { getPlayerSprite } from '../graphics/sprites.js';

const SKIN_OPTIONS = [
  { label: 'Porcelain', color: '#fde2cc' },
  { label: 'Warm Fair', color: '#f3c6a5' },
  { label: 'Honey', color: '#e0a97f' },
  { label: 'Tan', color: '#c6865c' },
  { label: 'Chestnut', color: '#8d5524' },
  { label: 'Deep Espresso', color: '#5c3822' },
];

const HAIR_STYLES = [
  { id: 'short', label: 'Short' },
  { id: 'long', label: 'Long' },
  { id: 'bun', label: 'Bun' },
  { id: 'spiky', label: 'Spiky' },
];

const HAIR_COLORS = [
  { label: 'Ink Black', color: '#1f2937' },
  { label: 'Chestnut', color: '#5b3a29' },
  { label: 'Caramel', color: '#a16207' },
  { label: 'Crimson', color: '#be123c' },
  { label: 'Indigo', color: '#312e81' },
  { label: 'Silver', color: '#cbd5e1' },
];

const OUTFIT_COLORS = [
  { label: 'Neon Coral', color: '#e11d48', accent: '#fbbf24' },
  { label: 'Jade Tea', color: '#059669', accent: '#fde68a' },
  { label: 'Harbour Blue', color: '#2563eb', accent: '#38bdf8' },
  { label: 'Peak Violet', color: '#7c3aed', accent: '#f472b6' },
  { label: 'Tram Amber', color: '#d97706', accent: '#fef3c7' },
  { label: 'Night Slate', color: '#334155', accent: '#f59e0b' },
];

const MAP_LABELS = {
  shamian_pier: '沙面碼頭 Shamian Pier',
  sai_kwan_bistro: '西關食肆 Sai Kwan Bistro',
  shangxiajiu: '上下九步行街 Shangxiajiu Street',
  guangzhou_metro: '廣州地鐵公園前站 Gongyuanqian Metro',
  liwan_teahouse: '荔灣大茶樓 Liwan Tea House',
  yuexiu_park: '越秀山鎮海樓 Yuexiu Hill',
  beijing_road: '北京路步行街 Beijing Road',
  chen_clan: '陳家祠 Chen Clan Hall',
  lychee_bay: '荔枝灣涌 Lychee Bay',
  herbal_alley: '西關涼茶舖 Herbal Tea Alley',
  baiyun_mountain: '白雲山 Baiyun Mountain',
  canton_tower: '廣州塔海心沙 Canton Tower',
};

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatPlayTime(sec = 0) {
  const mins = Math.floor(sec / 60);
  if (mins < 1) return '<1m';
  const hrs = Math.floor(mins / 60);
  const rem = mins % 60;
  return hrs > 0 ? `${hrs}h ${rem}m` : `${mins}m`;
}

export function mountTitleScreen(container, { gameState, renderer, audioEngine, onStartGame }) {
  if (!container) return { unmount() {} };

  let rafId = null;
  let unmounted = false;
  let showCustomizer = false;
  let previewDir = 'down';
  let draftAvatar = { ...DEFAULT_AVATAR, ...(gameState?.avatar || {}) };

  const root = document.createElement('div');
  root.className = 'ct-title-screen';

  const bgCanvas = document.createElement('canvas');
  bgCanvas.className = 'ct-title-canvas';

  function syncBgCanvasSize() {
    const vw = Math.max(240, window.innerWidth || 480);
    const vh = Math.max(240, window.innerHeight || 300);
    const targetW = Math.max(220, Math.min(540, Math.round(vw / 2)));
    const targetH = Math.max(220, Math.min(540, Math.round(vh / 2)));
    if (bgCanvas.width !== targetW || bgCanvas.height !== targetH) {
      bgCanvas.width = targetW;
      bgCanvas.height = targetH;
    }
  }
  syncBgCanvasSize();
  window.addEventListener('resize', syncBgCanvasSize);
  window.addEventListener('orientationchange', syncBgCanvasSize);
  root.appendChild(bgCanvas);

  const vignette = document.createElement('div');
  vignette.className = 'ct-title-vignette';
  root.appendChild(vignette);

  const content = document.createElement('div');
  content.className = 'ct-title-content';
  root.appendChild(content);

  container.innerHTML = '';
  container.appendChild(root);

  let previewCanvas = null;

  function drawAvatarPreview(timeMs) {
    if (!previewCanvas) return;
    const ctx = previewCanvas.getContext('2d');
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, previewCanvas.width, previewCanvas.height);

    const frame = Math.floor(timeMs / 240) % 3;
    try {
      const sprite = getPlayerSprite(draftAvatar, previewDir, frame);
      if (sprite) {
        const size = 96;
        const x = Math.floor((previewCanvas.width - size) / 2);
        const y = Math.floor((previewCanvas.height - size) / 2);
        ctx.drawImage(sprite, x, y, size, size);
      }
    } catch {
      // Graceful fallback if sprites not ready yet
    }
  }

  function animate(timeMs) {
    if (unmounted) return;
    if (renderer && typeof renderer.renderTitleBackdrop === 'function') {
      try {
        renderer.renderTitleBackdrop(bgCanvas, timeMs);
      } catch {
        // Ignore transient render errors
      }
    }
    if (showCustomizer) {
      drawAvatarPreview(timeMs);
    }
    rafId = window.requestAnimationFrame(animate);
  }

  function renderView() {
    const hasSave = Boolean(gameState?.hasSave?.());
    const summary = hasSave ? gameState.peekSaveSummary?.() : null;

    const tonePillsHtml = [1, 2, 3, 4, 5, 6]
      .map((num) => {
        const meta = TONE_META[num];
        return `<button type="button" class="tone-pill tone-bg-${num}" data-tone-preview="${num}" title="Hear Tone ${num}: ${meta.name} (${meta.contour})">
          ${num} ${escapeHtml(meta.example)} ${escapeHtml(meta.jyutping)}
        </button>`;
      })
      .join('');

    if (!showCustomizer) {
      content.innerHTML = `
        <div class="ct-title-emblem">
          <div class="ct-title-kicker">From the 626 to Guangzhou · 尋根粵旅</div>
          <h1 class="ct-title-logo">CantoTabi<span class="ct-logo-cjk">粵旅</span></h1>
          <p class="ct-title-tagline">An SGV ABC's Journey Back to Her Cantonese Roots — Beyond kitchen Cantonese in 廣州!</p>
          <div class="ct-title-tone-strip" aria-label="6 Cantonese Tones Preview">
            ${tonePillsHtml}
          </div>
        </div>

        <div class="ct-title-actions">
          ${
            hasSave && summary
              ? `<button type="button" class="ct-save-card" id="ct-btn-continue">
                  <div style="font-size:32px;line-height:1;">🏮</div>
                  <div class="ct-save-meta">
                    <strong>Continue Journey — ${escapeHtml(summary.name)}</strong>
                    <div class="ct-save-stats">
                      <span>📍 ${escapeHtml(MAP_LABELS[summary.currentMap] || summary.currentMap)}</span>
                      <span>📖 ${summary.learnedCount} words</span>
                      <span>🟥 ${summary.stampCount}/${STAMP_IDS.length} stamps</span>
                      <span>⏱ ${formatPlayTime(summary.playTimeSec)}</span>
                    </div>
                  </div>
                </button>`
              : ''
          }
          <button type="button" class="ct-btn ct-btn-primary ct-btn-lg" id="ct-btn-new-journey">
            ✈️ ${hasSave ? 'New Roots Journey' : 'Start Roots Journey'}
          </button>
        </div>
      `;

      previewCanvas = null;

      content.querySelectorAll('[data-tone-preview]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const num = Number(btn.getAttribute('data-tone-preview'));
          audioEngine?.init?.();
          audioEngine?.playToneContour?.(num);
        });
      });

      const continueBtn = content.querySelector('#ct-btn-continue');
      if (continueBtn) {
        continueBtn.addEventListener('click', () => {
          audioEngine?.init?.();
          audioEngine?.playSfx?.('confirm');
          gameState?.load?.();
          unmount();
          onStartGame?.({ isNewGame: false, isNew: false, avatar: { ...gameState?.avatar } });
        });
      }

      const newBtn = content.querySelector('#ct-btn-new-journey');
      if (newBtn) {
        newBtn.addEventListener('click', () => {
          audioEngine?.init?.();
          audioEngine?.playSfx?.('select');
          audioEngine?.playBgm?.('title');
          showCustomizer = true;
          renderView();
        });
      }
      return;
    }

    // Avatar Customizer View
    content.innerHTML = `
      <div class="ct-customizer">
        <div class="ct-customizer-head">
          <div>
            <strong style="font-size:17px;">✈️ LAX → CAN Boarding Pass · 尋根粵旅</strong>
            <div style="font-size:12px;color:#fde68a;">From the 626 (San Gabriel Valley) back to Po-Po's hometown of Guangzhou!</div>
          </div>
          <button type="button" class="ct-btn ct-btn-sm ct-btn-ghost" id="ct-btn-back-title">← Back</button>
        </div>

        <div style="margin:12px 18px 0;padding:10px 14px;border-radius:10px;background:#fef3c7;border:2px solid #f59e0b;font-size:12.5px;line-height:1.45;color:#78350f;font-weight:700;">
          🏮 <strong>飲水思源 (When drinking water, remember the source):</strong> Growing up in the 626 on Valley Blvd dim sum &amp; Po-Po's kitchen Cantonese, you're flying to Guangzhou (廣州) to walk your grandparents' old Sai Kwan &amp; Liwan streets — and bring home all ${STAMP_IDS.length} Roots Chop Stamps!
        </div>

        <div class="ct-customizer-grid">
          <div class="ct-avatar-stage">
            <canvas class="ct-avatar-preview-canvas" id="ct-avatar-preview" width="128" height="128"></canvas>
            <div style="font-weight:900;font-size:15px;color:#14532d;" id="ct-preview-name">${escapeHtml(draftAvatar.name)}</div>
            <div class="ct-dir-switcher" aria-label="Rotate avatar preview">
              ${['down', 'left', 'right', 'up']
                .map(
                  (d) => `<button type="button" class="ct-btn ct-btn-sm ${previewDir === d ? 'ct-btn-gold' : ''}" data-dir="${d}">${
                    d === 'down' ? '↓' : d === 'up' ? '↑' : d === 'left' ? '←' : '→'
                  }</button>`
                )
                .join('')}
            </div>
          </div>

          <div class="ct-customizer-fields">
            <div class="ct-field-row">
              <label class="ct-field-label" for="ct-player-name">Traveller Name</label>
              <input id="ct-player-name" class="ct-input" type="text" maxlength="16" value="${escapeHtml(draftAvatar.name)}" placeholder="Enter your name..." />
            </div>

            <div class="ct-field-row">
              <span class="ct-field-label">Skin Tone</span>
              <div class="ct-swatch-row">
                ${SKIN_OPTIONS.map(
                  (opt) => `<button type="button" class="ct-swatch ${draftAvatar.skin === opt.color ? 'active' : ''}" style="background:${opt.color}" data-skin="${opt.color}" title="${opt.label}" aria-label="${opt.label}"></button>`
                ).join('')}
              </div>
            </div>

            <div class="ct-field-row">
              <span class="ct-field-label">Hair Style</span>
              <div class="ct-chip-row">
                ${HAIR_STYLES.map(
                  (st) => `<button type="button" class="ct-chip ${draftAvatar.hairStyle === st.id ? 'active' : ''}" data-hair-style="${st.id}">${st.label}</button>`
                ).join('')}
              </div>
            </div>

            <div class="ct-field-row">
              <span class="ct-field-label">Hair Color</span>
              <div class="ct-swatch-row">
                ${HAIR_COLORS.map(
                  (opt) => `<button type="button" class="ct-swatch ${draftAvatar.hairColor === opt.color ? 'active' : ''}" style="background:${opt.color}" data-hair-color="${opt.color}" title="${opt.label}" aria-label="${opt.label}"></button>`
                ).join('')}
              </div>
            </div>

            <div class="ct-field-row">
              <span class="ct-field-label">Outfit Style</span>
              <div class="ct-swatch-row">
                ${OUTFIT_COLORS.map(
                  (opt) => `<button type="button" class="ct-swatch ${draftAvatar.outfitColor === opt.color ? 'active' : ''}" style="background:${opt.color}" data-outfit="${opt.color}" data-accent="${opt.accent}" title="${opt.label}" aria-label="${opt.label}"></button>`
                ).join('')}
              </div>
            </div>
          </div>
        </div>

        <div class="ct-modal-footer">
          <span style="font-size:12.5px;font-weight:700;color:#475569;">Touchdown at <strong>沙面碼頭 Shamian Pearl River Pier</strong> · 飲水思源</span>
          <button type="button" class="ct-btn ct-btn-primary ct-btn-lg" id="ct-btn-begin-adventure">
            ✈️ Fly to Guangzhou!
          </button>
        </div>
      </div>
    `;

    previewCanvas = content.querySelector('#ct-avatar-preview');

    content.querySelector('#ct-btn-back-title')?.addEventListener('click', () => {
      audioEngine?.playSfx?.('cancel');
      showCustomizer = false;
      renderView();
    });

    const nameInput = content.querySelector('#ct-player-name');
    const namePreview = content.querySelector('#ct-preview-name');
    nameInput?.addEventListener('input', () => {
      const val = nameInput.value.trim() || 'Chloe';
      draftAvatar.name = val;
      if (namePreview) namePreview.textContent = val;
    });

    content.querySelectorAll('[data-dir]').forEach((btn) => {
      btn.addEventListener('click', () => {
        audioEngine?.playSfx?.('blip');
        previewDir = btn.getAttribute('data-dir');
        renderView();
      });
    });

    content.querySelectorAll('[data-skin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        audioEngine?.playSfx?.('blip');
        draftAvatar.skin = btn.getAttribute('data-skin');
        renderView();
      });
    });

    content.querySelectorAll('[data-hair-style]').forEach((btn) => {
      btn.addEventListener('click', () => {
        audioEngine?.playSfx?.('blip');
        draftAvatar.hairStyle = btn.getAttribute('data-hair-style');
        renderView();
      });
    });

    content.querySelectorAll('[data-hair-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        audioEngine?.playSfx?.('blip');
        draftAvatar.hairColor = btn.getAttribute('data-hair-color');
        renderView();
      });
    });

    content.querySelectorAll('[data-outfit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        audioEngine?.playSfx?.('blip');
        draftAvatar.outfitColor = btn.getAttribute('data-outfit');
        draftAvatar.accentColor = btn.getAttribute('data-accent') || '#fbbf24';
        renderView();
      });
    });

    content.querySelector('#ct-btn-begin-adventure')?.addEventListener('click', () => {
      audioEngine?.init?.();
      audioEngine?.playSfx?.('quest');
      const finalName = (content.querySelector('#ct-player-name')?.value || '').trim() || 'Chloe';
      draftAvatar.name = finalName;
      gameState?.reset?.({ clearStorage: true });
      gameState?.updateAvatar?.({ ...draftAvatar });
      gameState?.save?.();
      unmount();
      onStartGame?.({ isNewGame: true, isNew: true, avatar: { ...draftAvatar } });
    });
  }

  function unmount() {
    if (unmounted) return;
    unmounted = true;
    window.removeEventListener('resize', syncBgCanvasSize);
    window.removeEventListener('orientationchange', syncBgCanvasSize);
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (root.parentNode === container) {
      container.removeChild(root);
    }
  }

  renderView();
  rafId = window.requestAnimationFrame(animate);

  return { unmount };
}
