import { MAP_IDS } from '../contracts.js';
import { CHOP_STAMPS, QUESTS, isQuestComplete } from '../data/quests.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Stylized 12-District Guangzhou & Pearl River pin coordinates (% inside 16:10 map box)
const MAP_COORDS = {
  // Row 1 — Northern Hills & Historic North
  chen_clan: { x: 20, y: 15, shortLabel: '陳家祠', stampId: 'chen_clan_seal', chapter: 8, region: 'Liwan Ancestral Quarter' },
  yuexiu_park: { x: 50, y: 13, shortLabel: '越秀山', stampId: 'yuexiu_master', chapter: 6, region: 'Yuexiu Hill, Old Guangzhou' },
  baiyun_mountain: { x: 81, y: 14, shortLabel: '白雲山', stampId: 'baiyun_peak_seal', chapter: 11, region: 'Baiyun Mountain Ridge' },
  // Row 2 — Upper Old City & Canal
  lychee_bay: { x: 15, y: 33, shortLabel: '荔枝灣', stampId: 'lychee_bay_seal', chapter: 9, region: 'Lychee Bay Canal · Xiguan' },
  liwan_teahouse: { x: 38, y: 31, shortLabel: '荔灣茶樓', stampId: 'liwan_yumcha', chapter: 5, region: 'Liwan Lake · Xiguan' },
  guangzhou_metro: { x: 61, y: 31, shortLabel: '公園前', stampId: 'gz_metro_explorer', chapter: 4, region: 'Gongyuanqian · Yuexiu' },
  beijing_road: { x: 85, y: 33, shortLabel: '北京路', stampId: 'beijing_road_seal', chapter: 7, region: 'Beijing Road Ancient Axis' },
  // Row 3 — Sai Kwan Old Quarter
  shangxiajiu: { x: 22, y: 51, shortLabel: '上下九', stampId: 'shangxiajiu_market', chapter: 3, region: 'Shangxiajiu Qilou Street' },
  herbal_alley: { x: 50, y: 50, shortLabel: '涼茶舖', stampId: 'herbal_alley_seal', chapter: 10, region: 'Sai Kwan Herbal Tea Alley' },
  sai_kwan_bistro: { x: 78, y: 51, shortLabel: '西關食肆', stampId: 'sai_kwan_bistro', chapter: 2, region: 'Sai Kwan Old Quarter' },
  // Row 4 — Pearl River & Haizhu South Bank
  shamian_pier: { x: 26, y: 71, shortLabel: '沙面碼頭', stampId: 'shamian_pearl', chapter: 1, region: 'Shamian Island · Pearl River' },
  canton_tower: { x: 76, y: 83, shortLabel: '廣州塔', stampId: 'canton_tower_seal', chapter: 12, region: 'Haizhu · Haixinsha Plaza' },
};

// =========================================================================
// 1. GUANGZHOU & PEARL RIVER DISTRICT MAP + FAST TRAVEL MODAL
// =========================================================================
export function openMapModal(container, { gameState, maps, audioEngine, onFastTravel, onClose }) {
  if (!container) return { close() {} };

  let selectedMapId = gameState?.currentMap || 'shamian_pier';
  let closed = false;

  const backdrop = document.createElement('div');
  backdrop.className = 'ct-modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-label', 'Guangzhou District Map');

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

  function render() {
    const selectedMap = maps?.[selectedMapId];
    const meta = MAP_COORDS[selectedMapId] || { chapter: 1, region: 'Guangzhou' };
    const isVisited =
      selectedMapId === 'shamian_pier' || Boolean(gameState?.visitedMaps?.has(selectedMapId));
    const isCurrent = gameState?.currentMap === selectedMapId;
    const hasStamp = meta.stampId && gameState?.stamps?.has(meta.stampId);
    const districtQuest = QUESTS.find((q) => q.type === 'main' && q.mapId === selectedMapId);
    const questDone = districtQuest ? isQuestComplete(districtQuest, gameState) : false;

    const nodesHtml = MAP_IDS.map((id) => {
      const m = maps?.[id];
      const pos = MAP_COORDS[id];
      if (!m || !pos) return '';
      const visited = id === 'shamian_pier' || Boolean(gameState?.visitedMaps?.has(id));
      const cur = gameState?.currentMap === id;
      const stamped = Boolean(pos.stampId && gameState?.stamps?.has(pos.stampId));
      const sel = selectedMapId === id;

      return `
        <button
          type="button"
          class="ct-map-node ${sel ? 'selected' : ''} ${cur ? 'current' : ''}"
          style="left:${pos.x}%;top:${pos.y}%;${visited ? '' : 'opacity:0.82;'}"
          data-map-node="${id}"
          title="Ch.${pos.chapter} ${escapeHtml(m.cantoName || m.name)} — ${escapeHtml(m.name)}"
        >
          <span>${cur ? '📍' : stamped ? '🟥' : visited ? '🏮' : '🔒'}</span>
          <span class="ct-cjk">${escapeHtml(pos.shortLabel || m.cantoName || m.name)}</span>
        </button>
      `;
    }).join('');

    backdrop.innerHTML = `
      <div class="ct-modal ct-modal-lg">
        <div class="ct-modal-header">
          <div class="ct-modal-title-group">
            <span style="font-size:24px;">🗺️</span>
            <div>
              <h2 class="ct-modal-title"><span class="ct-cjk">廣州地圖</span> Guangzhou Roots Map</h2>
              <div class="ct-modal-subtitle">Follow Po-Po's footsteps across all ${MAP_IDS.length} Guangzhou districts · Fast-travel via Pearl River Ferry &amp; Guangzhou Metro!</div>
            </div>
          </div>
          <button type="button" class="ct-modal-close" id="ct-map-close" aria-label="Close map">✕</button>
        </div>

        <div class="ct-modal-body">
          <div class="ct-map-layout">
            <div class="ct-map-stage">
              <svg class="ct-map-svg" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <!-- Pearl River water base -->
                <rect width="640" height="400" fill="#38bdf8" />
                <path d="M0 265 Q180 245 340 278 T640 268 L640 318 Q470 330 310 312 T0 322 Z" fill="#0284c7" opacity="0.34" />

                <!-- North Bank: Old Guangzhou (越秀 · 荔灣 · 白雲) -->
                <path d="M0 0 L640 0 L640 244 Q520 262 415 248 Q300 236 225 256 Q130 276 0 248 Z" fill="#86efac" stroke="#14532d" stroke-width="5" />
                <!-- Yuexiu Hill & Baiyun Mountain lush greenery -->
                <ellipse cx="320" cy="54" rx="95" ry="34" fill="#4ade80" opacity="0.7" />
                <ellipse cx="520" cy="54" rx="88" ry="36" fill="#22c55e" opacity="0.45" />
                <text x="20" y="24" font-size="11.5" font-weight="900" fill="#14532d" opacity="0.72">廣州老城區 OLD GUANGZHOU</text>

                <!-- Shamian Island (沙面島) nestled on the north Pearl River channel -->
                <ellipse cx="168" cy="284" rx="62" ry="19" fill="#bbf7d0" stroke="#14532d" stroke-width="3.5" />
                <text x="134" y="314" font-size="11" font-weight="900" fill="#e0f2fe">沙面島 SHAMIAN</text>

                <!-- Pearl River label -->
                <text x="296" y="294" font-size="13" font-weight="900" fill="#e0f2fe" letter-spacing="1.5">珠江 PEARL RIVER</text>

                <!-- South Bank: Haizhu (海珠) with Canton Tower (廣州塔) -->
                <path d="M0 334 Q180 320 340 328 Q490 334 640 314 L640 400 L0 400 Z" fill="#4ade80" stroke="#14532d" stroke-width="5" />
                <text x="36" y="376" font-size="13" font-weight="900" fill="#14532d" opacity="0.72">海珠 HAIZHU</text>

                <!-- Glowing Canton Tower (廣州塔 / 小蠻腰) landmark on Haizhu bank -->
                <g transform="translate(556, 250)">
                  <ellipse cx="16" cy="48" rx="22" ry="44" fill="#f43f5e" opacity="0.18" />
                  <line x1="16" y1="2" x2="16" y2="26" stroke="#fbbf24" stroke-width="3" stroke-linecap="round" />
                  <circle cx="16" cy="2" r="3" fill="#fef08a" />
                  <path d="M8 26 Q14 58 11 72 Q6 92 2 108 L30 108 Q26 92 21 72 Q18 58 24 26 Z" fill="#e11d48" stroke="#1e293b" stroke-width="2" />
                  <path d="M10 38 L22 46 M22 38 L10 46 M11 54 L21 62 M21 54 L11 62 M9 74 L23 84 M23 74 L9 84 M6 92 L26 102 M26 92 L6 102" stroke="#fde68a" stroke-width="1.3" opacity="0.88" />
                </g>

                <!-- Dashed Transit Routes connecting all 12 Guangzhou Districts -->
                <g stroke="#fffbeb" stroke-width="2.5" stroke-dasharray="6 5" fill="none" opacity="0.88">
                  <line x1="166" y1="284" x2="141" y2="204" />
                  <line x1="166" y1="284" x2="499" y2="204" />
                  <line x1="141" y1="204" x2="320" y2="200" />
                  <line x1="320" y1="200" x2="499" y2="204" />
                  <line x1="141" y1="204" x2="96" y2="132" />
                  <line x1="96" y1="132" x2="128" y2="60" />
                  <line x1="96" y1="132" x2="243" y2="124" />
                  <line x1="243" y1="124" x2="390" y2="124" />
                  <line x1="390" y1="124" x2="544" y2="132" />
                  <line x1="390" y1="124" x2="320" y2="52" />
                  <line x1="320" y1="52" x2="518" y2="56" />
                  <line x1="390" y1="124" x2="486" y2="332" />
                  <line x1="544" y1="132" x2="486" y2="332" />
                </g>
              </svg>
              ${nodesHtml}
            </div>

            <div class="ct-map-info">
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <span class="tone-pill tone-bg-2">Chapter ${meta.chapter}</span>
                <span class="tone-pill" style="background:${isCurrent ? '#ffe4e6' : isVisited ? '#dcfce7' : '#f1f5f9'};color:${isCurrent ? '#be123c' : isVisited ? '#14532d' : '#64748b'};">
                  ${isCurrent ? '📍 You Are Here' : isVisited ? '✓ Visited' : '🧭 Unvisited'}
                </span>
                ${hasStamp ? `<span class="tone-pill tone-bg-1">🟥 Chop Earned</span>` : ''}
              </div>

              <div>
                <h3 class="ct-cjk" style="margin:0;font-size:24px;color:#14532d;">${escapeHtml(selectedMap?.cantoName || selectedMapId)}</h3>
                <div style="font-size:13px;font-weight:800;color:#059669;">${escapeHtml(selectedMap?.jyutpingName || '')}</div>
                <div style="font-size:15px;font-weight:900;color:#1e293b;margin-top:2px;">${escapeHtml(selectedMap?.name || '')}</div>
                <div style="font-size:12px;color:#64748b;font-weight:700;">${escapeHtml(meta.region)}</div>
              </div>

              ${
                districtQuest
                  ? `<div class="ct-vocab-note">
                      <strong>${questDone ? '✅ Quest Cleared:' : '⭐ District Quest:'}</strong>
                      <span class="ct-cjk">${escapeHtml(districtQuest.cantoTitle)}</span> (${escapeHtml(districtQuest.title)})
                      <div style="margin-top:4px;">${escapeHtml(districtQuest.description)}</div>
                    </div>`
                  : ''
              }

              <div style="margin-top:auto;display:flex;flex-direction:column;gap:8px;">
                ${
                  isCurrent
                    ? `<button type="button" class="ct-btn ct-btn-ghost" disabled>📍 Currently Exploring Here</button>`
                    : `<button type="button" class="ct-btn ${isVisited ? 'ct-btn-primary' : 'ct-btn-gold'}" id="ct-map-travel">
                        ${isVisited ? '⛴️ Fast Travel Here' : '🚇 Travel to District'}
                      </button>`
                }
              </div>
            </div>
          </div>
        </div>

        <div class="ct-modal-footer">
          <span style="font-size:12px;font-weight:700;color:#475569;">Visited: ${gameState?.visitedMaps?.size || 1}/${MAP_IDS.length} districts · Stamps: ${gameState?.stamps?.size || 0}/${CHOP_STAMPS.length}</span>
          <button type="button" class="ct-btn ct-btn-sm" id="ct-map-done">Close (Esc)</button>
        </div>
      </div>
    `;

    backdrop.querySelector('#ct-map-close')?.addEventListener('click', close);
    backdrop.querySelector('#ct-map-done')?.addEventListener('click', close);

    backdrop.querySelectorAll('[data-map-node]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedMapId = btn.getAttribute('data-map-node');
        audioEngine?.playSfx?.('blip');
        render();
      });
    });

    backdrop.querySelector('#ct-map-travel')?.addEventListener('click', () => {
      audioEngine?.playSfx?.('confirm');
      const target = selectedMapId;
      close();
      onFastTravel?.(target);
    });
  }

  render();
  return { close };
}

// =========================================================================
// 2. TRADITIONAL RED INK CHOP STAMP BOOK (廣州印章冊)
// =========================================================================
export function openStampsModal(container, { gameState, audioEngine, onClose }) {
  if (!container) return { close() {} };

  let closed = false;

  const backdrop = document.createElement('div');
  backdrop.className = 'ct-modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-label', 'Guangzhou Roots Chop Book');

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

  const earnedCount = gameState?.stamps?.size || 0;
  const pct = Math.round((earnedCount / CHOP_STAMPS.length) * 100);

  const slotsHtml = CHOP_STAMPS.map((stamp) => {
    const earned = Boolean(gameState?.stamps?.has(stamp.id));
    return `
      <div class="ct-stamp-slot ${earned ? 'earned' : ''}">
        <div class="ct-chop-seal ${earned ? 'earned' : 'locked'}">
          <div style="font-size:15px;line-height:1;">${earned ? stamp.icon : '？'}</div>
          <div class="ct-chop-chars">${earned ? escapeHtml(stamp.sealText) : '印章'}</div>
          <div style="font-size:10px;letter-spacing:0.12em;">${earned ? '廣州' : 'LOCKED'}</div>
        </div>
        <div style="font-weight:900;font-size:15.5px;color:${earned ? '#991b1b' : '#64748b'};">
          <span class="ct-cjk">${escapeHtml(stamp.cantoName)}</span> · ${escapeHtml(stamp.englishName)}
        </div>
        <div style="font-size:11.5px;font-weight:800;color:#059669;">${escapeHtml(stamp.jyutpingName)}</div>
        <div style="font-size:12px;color:#475569;line-height:1.4;">
          ${earned ? escapeHtml(stamp.description) : `🔒 ${escapeHtml(stamp.unlockHint)}`}
        </div>
      </div>
    `;
  }).join('');

  backdrop.innerHTML = `
    <div class="ct-modal ct-modal-lg">
      <div class="ct-modal-header">
        <div class="ct-modal-title-group">
          <span style="font-size:24px;">🏮</span>
          <div>
            <h2 class="ct-modal-title"><span class="ct-cjk">尋根印章冊</span> Guangzhou Roots Chop Book</h2>
            <div class="ct-modal-subtitle">Collect all ${CHOP_STAMPS.length} ancestral Guangzhou red-ink seals to bring home to Po-Po in the 626! (${earnedCount}/${CHOP_STAMPS.length})</div>
          </div>
        </div>
        <button type="button" class="ct-modal-close" id="ct-stamps-close" aria-label="Close Stamp Book">✕</button>
      </div>

      <div class="ct-modal-body">
        <div style="margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:900;margin-bottom:5px;color:#92400e;">
            <span>Journey Seal Completion</span>
            <span>${earnedCount}/${CHOP_STAMPS.length} Stamps (${pct}%)</span>
          </div>
          <div class="ct-progress-track">
            <div class="ct-progress-fill" style="width:${pct}%"></div>
          </div>
        </div>

        <div class="ct-stamp-book">${slotsHtml}</div>
      </div>

      <div class="ct-modal-footer">
        <span style="font-size:12.5px;font-weight:700;color:#475569;">飲水思源 — Bring all ${CHOP_STAMPS.length} Guangzhou district seals home to Po-Po in the San Gabriel Valley!</span>
        <button type="button" class="ct-btn ct-btn-sm" id="ct-stamps-done">Close (Esc)</button>
      </div>
    </div>
  `;

  backdrop.querySelector('#ct-stamps-close')?.addEventListener('click', close);
  backdrop.querySelector('#ct-stamps-done')?.addEventListener('click', close);

  return { close };
}

// =========================================================================
// 3. SETTINGS MODAL
// =========================================================================
export function openSettingsModal(
  container,
  { gameState, audioEngine, onResetGame, onClose }
) {
  if (!container) return { close() {} };

  let closed = false;
  let confirmingReset = false;
  let savedBanner = false;
  let testedSample = null; // null | 'male' | 'female'

  const backdrop = document.createElement('div');
  backdrop.className = 'ct-modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-label', 'Game Settings');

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

  function render() {
    const s = gameState?.settings || {};
    const jpMode = s.jyutpingMode === 'off' ? 'hidden' : s.jyutpingMode || 'always';
    const studyVoice = s.studyVoice || 'mix';
    const voiceState = audioEngine?.getState?.() || {};
    const voicesInfo = audioEngine?.getAvailableVoicesInfo?.() || null;
    let detectedLabel = 'Using Web Audio 6-Tone Pitch Synthesizer fallback';
    if (voicesInfo && voicesInfo.total > 0) {
      const otherCount = Math.max(0, voicesInfo.total - (voicesInfo.femaleCount || 0) - (voicesInfo.maleCount || 0));
      const parts = [`${voicesInfo.femaleCount || 0}♀`, `${voicesInfo.maleCount || 0}♂`];
      if (otherCount > 0) parts.push(`${otherCount} neutral`);
      detectedLabel = `Detected ${voicesInfo.total} Cantonese voice${voicesInfo.total > 1 ? 's' : ''} (${parts.join(' / ')})`;
    } else if (voiceState.hasCantoneseVoice) {
      detectedLabel = `Voice: ${voiceState.voiceName || 'Cantonese'}`;
    }

    backdrop.innerHTML = `
      <div class="ct-modal ct-modal-md">
        <div class="ct-modal-header">
          <div class="ct-modal-title-group">
            <span style="font-size:22px;">⚙️</span>
            <div>
              <h2 class="ct-modal-title"><span class="ct-cjk">設定</span> Settings</h2>
              <div class="ct-modal-subtitle">Customize Jyutping furigana, Cantonese speech & audio</div>
            </div>
          </div>
          <button type="button" class="ct-modal-close" id="ct-set-close" aria-label="Close Settings">✕</button>
        </div>

        <div class="ct-modal-body">
          <div class="ct-settings-list">
            <div class="ct-setting-row">
              <div>
                <div style="font-weight:900;font-size:14.5px;">Jyutping (粵拼) Display</div>
                <div style="font-size:12px;color:#475569;font-weight:700;">Choose when tone-numbered Jyutping appears above characters</div>
              </div>
              <div class="ct-segmented" role="group" aria-label="Jyutping Display Mode">
                <button type="button" data-jp-mode="always" class="${jpMode === 'always' ? 'active' : ''}">Always</button>
                <button type="button" data-jp-mode="hover" class="${jpMode === 'hover' ? 'active' : ''}">On Hover</button>
                <button type="button" data-jp-mode="hidden" class="${jpMode === 'hidden' ? 'active' : ''}">Hidden</button>
              </div>
            </div>

            <div class="ct-setting-row">
              <div>
                <div style="font-weight:900;font-size:14.5px;">Inline English Hints</div>
                <div style="font-size:12px;color:#475569;font-weight:700;">Show compact English glosses beside learned Cantonese tokens</div>
              </div>
              <button type="button" class="ct-btn ct-btn-sm ${s.showEnglishHint ? 'ct-btn-jade' : 'ct-btn-ghost'}" id="ct-set-enhint">
                ${s.showEnglishHint ? '✓ Enabled' : 'Off'}
              </button>
            </div>

            <div class="ct-setting-row">
              <div>
                <div style="font-weight:900;font-size:14.5px;">Study Voice (讀音聲線)</div>
                <div style="font-size:12px;color:#475569;font-weight:700;">Preferred voice gender for CantoDex &amp; Smart Tests (NPCs always keep their own character voices!)</div>
              </div>
              <div class="ct-segmented" role="group" aria-label="Study Voice Gender">
                <button type="button" data-study-voice="mix" class="${studyVoice === 'mix' ? 'active' : ''}">Mix ♀/♂</button>
                <button type="button" data-study-voice="female" class="${studyVoice === 'female' ? 'active' : ''}">Female ♀</button>
                <button type="button" data-study-voice="male" class="${studyVoice === 'male' ? 'active' : ''}">Male ♂</button>
              </div>
            </div>

            <div class="ct-setting-row">
              <div>
                <div style="font-weight:900;font-size:14.5px;">Cantonese Voice Speed (${Number(s.voiceRate || 0.92).toFixed(2)}x)</div>
                <div style="font-size:12px;color:#475569;font-weight:700;">
                  ${escapeHtml(detectedLabel)}
                </div>
                ${
                  testedSample === 'male'
                    ? `<div style="font-size:12px;color:#1d4ed8;font-weight:800;margin-top:4px;">🗣️ 榮叔 (♂): <span class="ct-cjk">你好，歡迎嚟到廣州！</span> (nei5 hou2, fun1 jing4 lai4 dou3 gwong2 zau1!) — "Hello, welcome to Guangzhou!"</div>`
                    : testedSample === 'female'
                      ? `<div style="font-size:12px;color:#be123c;font-weight:800;margin-top:4px;">🗣️ 梅姨 (♀): <span class="ct-cjk">早晨，食咗早餐未呀？</span> (zou2 san4, sik6 zo2 zou2 caan1 mei6 aa3?) — "Good morning, have you eaten breakfast yet?"</div>`
                      : ''
                }
              </div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <input type="range" class="ct-range" id="ct-set-rate" min="0.6" max="1.3" step="0.04" value="${s.voiceRate ?? 0.92}" />
                <button type="button" class="ct-btn ct-btn-sm ct-btn-gold" id="ct-set-test-male">🔊 Male (榮叔)</button>
                <button type="button" class="ct-btn ct-btn-sm ct-btn-primary" id="ct-set-test-female">🔊 Female (梅姨)</button>
              </div>
            </div>

            <div class="ct-setting-row">
              <div>
                <div style="font-weight:900;font-size:14.5px;">Background Music (${Math.round((s.bgmVol ?? 0.18) * 100)}%)</div>
                <div style="font-size:12px;color:#475569;font-weight:700;">Lush Guangdong Music (廣東音樂) guzheng, dizi &amp; Rhodes soundtrack</div>
              </div>
              <input type="range" class="ct-range" id="ct-set-bgm" min="0" max="1" step="0.05" value="${s.bgmVol ?? 0.18}" />
            </div>

            <div class="ct-setting-row">
              <div>
                <div style="font-weight:900;font-size:14.5px;">Sound Effects & Tone Synth (${Math.round((s.sfxVol ?? 0.7) * 100)}%)</div>
                <div style="font-size:12px;color:#475569;font-weight:700;">UI blips, chop stamp thud, and 6-tone pitch curves</div>
              </div>
              <input type="range" class="ct-range" id="ct-set-sfx" min="0" max="1" step="0.05" value="${s.sfxVol ?? 0.7}" />
            </div>

            <div class="ct-setting-row">
              <div>
                <div style="font-weight:900;font-size:14.5px;">Save & Journey Data</div>
                <div style="font-size:12px;color:#475569;font-weight:700;">Progress auto-saves to your browser's local storage</div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="ct-btn ct-btn-sm ct-btn-jade" id="ct-set-save">
                  ${savedBanner ? '✅ Saved!' : '💾 Save Now'}
                </button>
                ${
                  !confirmingReset
                    ? `<button type="button" class="ct-btn ct-btn-sm ct-btn-danger" id="ct-set-reset">🗑️ Reset Progress</button>`
                    : `<button type="button" class="ct-btn ct-btn-sm ct-btn-danger" id="ct-set-reset-confirm">Confirm Reset!</button>
                       <button type="button" class="ct-btn ct-btn-sm ct-btn-ghost" id="ct-set-reset-cancel">Cancel</button>`
                }
              </div>
            </div>
          </div>
        </div>

        <div class="ct-modal-footer">
          <span style="font-size:12px;font-weight:700;color:#475569;">CantoTabi 粵旅 · Guangzhou Cantonese RPG</span>
          <button type="button" class="ct-btn ct-btn-primary ct-btn-sm" id="ct-set-done">Done (Esc)</button>
        </div>
      </div>
    `;

    backdrop.querySelector('#ct-set-close')?.addEventListener('click', close);
    backdrop.querySelector('#ct-set-done')?.addEventListener('click', close);

    backdrop.querySelectorAll('[data-jp-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-jp-mode');
        gameState?.updateSettings?.({ jyutpingMode: mode });
        audioEngine?.playSfx?.('blip');
        render();
      });
    });

    backdrop.querySelector('#ct-set-enhint')?.addEventListener('click', () => {
      gameState?.updateSettings?.({ showEnglishHint: !gameState.settings.showEnglishHint });
      audioEngine?.playSfx?.('blip');
      render();
    });

    backdrop.querySelectorAll('[data-study-voice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-study-voice');
        gameState?.updateSettings?.({ studyVoice: mode });
        audioEngine?.setStudyVoice?.(mode);
        audioEngine?.playSfx?.('blip');
        render();
      });
    });

    backdrop.querySelector('#ct-set-rate')?.addEventListener('input', (e) => {
      const rate = Number(e.target.value);
      gameState?.updateSettings?.({ voiceRate: rate });
      audioEngine?.setVolumes?.({ voiceRate: rate });
      render();
    });

    backdrop.querySelector('#ct-set-test-male')?.addEventListener('click', () => {
      testedSample = 'male';
      render();
      audioEngine?.speakCantonese?.('你好，歡迎嚟到廣州！', {
        character: 'uncle_wing',
        gender: 'male',
        jyutping: 'nei5 hou2, fun1 jing4 lai4 dou3 gwong2 zau1!',
        tones: [5, 2, 1, 4, 4, 3, 2, 1],
      });
    });

    backdrop.querySelector('#ct-set-test-female')?.addEventListener('click', () => {
      testedSample = 'female';
      render();
      audioEngine?.speakCantonese?.('早晨，食咗早餐未呀？', {
        character: 'auntie_mei',
        gender: 'female',
        jyutping: 'zou2 san4, sik6 zo2 zou2 caan1 mei6 aa3?',
        tones: [2, 4, 6, 2, 2, 1, 6, 3],
      });
    });

    backdrop.querySelector('#ct-set-bgm')?.addEventListener('input', (e) => {
      const bgmVol = Number(e.target.value);
      gameState?.updateSettings?.({ bgmVol });
      audioEngine?.setVolumes?.({ bgm: bgmVol });
      render();
    });

    backdrop.querySelector('#ct-set-sfx')?.addEventListener('input', (e) => {
      const sfxVol = Number(e.target.value);
      gameState?.updateSettings?.({ sfxVol });
      audioEngine?.setVolumes?.({ sfx: sfxVol });
      audioEngine?.playSfx?.('blip');
      render();
    });

    backdrop.querySelector('#ct-set-save')?.addEventListener('click', () => {
      gameState?.save?.();
      audioEngine?.playSfx?.('confirm');
      savedBanner = true;
      render();
      window.setTimeout(() => {
        savedBanner = false;
        if (!closed) render();
      }, 1800);
    });

    backdrop.querySelector('#ct-set-reset')?.addEventListener('click', () => {
      confirmingReset = true;
      audioEngine?.playSfx?.('blip');
      render();
    });

    backdrop.querySelector('#ct-set-reset-cancel')?.addEventListener('click', () => {
      confirmingReset = false;
      audioEngine?.playSfx?.('cancel');
      render();
    });

    backdrop.querySelector('#ct-set-reset-confirm')?.addEventListener('click', () => {
      audioEngine?.playSfx?.('cancel');
      close();
      onResetGame?.();
    });
  }

  render();
  return { close };
}
