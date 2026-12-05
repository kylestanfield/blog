import { ITEMS } from '../data/items.js';
import {
  QUESTS,
  getCurrentMainQuest,
  getQuestStepsStatus,
  isQuestComplete,
} from '../data/quests.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function openBagQuestModal(
  container,
  { gameState, audioEngine, initialTab = 'quests', onClose }
) {
  if (!container) return { close() {} };

  let activeTab = initialTab === 'bag' ? 'bag' : 'quests';
  let closed = false;

  const backdrop = document.createElement('div');
  backdrop.className = 'ct-modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-label', 'Quest Journal & Travel Bag');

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

  function renderQuestsTab() {
    const activeMain = getCurrentMainQuest(gameState);
    const mainQuests = QUESTS.filter((q) => q.type === 'main');
    const sideQuests = QUESTS.filter((q) => q.type === 'side');

    const renderQuestCard = (quest) => {
      const done = isQuestComplete(quest, gameState);
      const isActive = activeMain && activeMain.id === quest.id;
      const steps = getQuestStepsStatus(quest, gameState);
      const doneSteps = steps.filter((s) => s.completed).length;

      const stepsHtml = steps
        .map((s) => {
          const cls = s.completed ? 'done' : s.isCurrent ? 'current' : '';
          const icon = s.completed ? '✅' : s.isCurrent ? '👉' : '○';
          return `
            <div class="ct-quest-step ${cls}">
              <span style="flex-shrink:0;">${icon}</span>
              <div style="min-width:0;">
                <div>${escapeHtml(s.title || s.text)}</div>
                ${s.isCurrent && s.hint ? `<div style="font-size:11.5px;color:#92400e;margin-top:2px;">💡 ${escapeHtml(s.hint)}</div>` : ''}
              </div>
            </div>
          `;
        })
        .join('');

      return `
        <div class="ct-quest-card ${done ? 'done' : isActive ? 'active' : ''}">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
            <div>
              <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:4px;">
                ${quest.chapter ? `<span class="tone-pill tone-bg-4">Ch.${quest.chapter}</span>` : `<span class="tone-pill tone-bg-5">Side Quest</span>`}
                <span class="tone-pill" style="background:${done ? '#dcfce7' : isActive ? '#ffe4e6' : '#f1f5f9'};color:${done ? '#14532d' : isActive ? '#be123c' : '#64748b'};">
                  ${done ? '✓ Cleared' : isActive ? '⭐ Active Story' : `${doneSteps}/${steps.length} Steps`}
                </span>
              </div>
              <div class="ct-cjk" style="font-size:17px;font-weight:900;color:#14532d;">${escapeHtml(quest.cantoTitle)}</div>
              <div style="font-size:14.5px;font-weight:900;color:#1e293b;">${escapeHtml(quest.title)}</div>
            </div>
            <div style="font-size:12px;font-weight:900;color:#059669;">${doneSteps}/${steps.length}</div>
          </div>

          <div style="font-size:13px;color:#475569;font-weight:700;line-height:1.45;">
            ${escapeHtml(quest.description)}
          </div>

          ${isActive || done || quest.type === 'side' ? `<div class="ct-quest-steps">${stepsHtml}</div>` : ''}

          ${
            quest.rewardSummary
              ? `<div style="font-size:12px;font-weight:800;color:#92400e;background:#fef3c7;padding:6px 10px;border-radius:8px;">
                  🎁 Reward: ${escapeHtml(quest.rewardSummary)}
                </div>`
              : ''
          }
        </div>
      `;
    };

    // Put active quest first for immediate visibility
    const orderedMain = activeMain
      ? [activeMain, ...mainQuests.filter((q) => q.id !== activeMain.id)]
      : mainQuests;

    return `
      <div class="ct-quest-list">
        <div class="ct-field-label">Main Guangzhou Roots Journey (Chapters 1–${mainQuests.length})</div>
        ${orderedMain.map(renderQuestCard).join('')}
        ${
          sideQuests.length > 0
            ? `<div class="ct-field-label" style="margin-top:8px;">Side Adventures</div>
               ${sideQuests.map(renderQuestCard).join('')}`
            : ''
        }
      </div>
    `;
  }

  function renderBagTab() {
    const ownedSet = gameState?.inventory || new Set();
    const ownedItems = ITEMS.filter((item) => ownedSet.has(item.id));
    const lockedItems = ITEMS.filter((item) => !ownedSet.has(item.id));

    return `
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div>
          <div class="ct-field-label" style="margin-bottom:8px;">
            In Chloe's Travel Bag (${ownedItems.length}/${ITEMS.length} Keepsakes &amp; Key Items)
          </div>
          ${
            ownedItems.length === 0
              ? `<div style="padding:22px;text-align:center;color:#64748b;font-weight:800;background:#fff;border-radius:12px;border:2px dashed #cbd5e1;">
                  Your travel bag is currently empty — explore Guangzhou and talk to locals to collect keepsakes!
                </div>`
              : `<div class="ct-bag-grid">
                  ${ownedItems
                    .map(
                      (item) => `
                        <div class="ct-item-card">
                          <div class="ct-item-card-head">
                            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                              <div class="ct-item-icon-box">${escapeHtml(item.icon)}</div>
                              <div style="min-width:0;">
                                <div class="ct-cjk" style="font-size:17px;font-weight:900;color:#14532d;">${escapeHtml(item.canto)}</div>
                                <div style="font-size:12px;font-weight:800;color:#059669;">${escapeHtml(item.jyutping)}</div>
                              </div>
                            </div>
                            <button type="button" class="ct-btn ct-btn-sm ct-btn-gold" data-item-speak="${item.id}" title="Hear item name in Cantonese">🔊</button>
                          </div>
                          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                            <strong style="font-size:14px;color:#1e293b;">${escapeHtml(item.name)}</strong>
                            <span class="tone-pill tone-bg-2">Ch.${item.chapter}</span>
                          </div>
                          <div style="font-size:12.5px;color:#475569;line-height:1.45;font-weight:700;">
                            ${escapeHtml(item.description)}
                          </div>
                        </div>
                      `
                    )
                    .join('')}
                </div>`
          }
        </div>

        ${
          lockedItems.length > 0
            ? `<div>
                <div class="ct-field-label" style="margin-bottom:8px;">Undiscovered Keepsakes (${lockedItems.length} remaining)</div>
                <div class="ct-bag-grid">
                  ${lockedItems
                    .map(
                      (item) => `
                        <div class="ct-item-card" style="opacity:0.62;background:#f8fafc;border-style:dashed;box-shadow:none;">
                          <div class="ct-item-card-head">
                            <div style="display:flex;align-items:center;gap:10px;">
                              <div class="ct-item-icon-box" style="background:#e2e8f0;border-color:#94a3b8;">❓</div>
                              <div>
                                <div style="font-size:14px;font-weight:900;color:#64748b;">Chapter ${item.chapter} Item</div>
                                <div style="font-size:12px;font-weight:700;color:#94a3b8;">Explore Guangzhou to discover</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      `
                    )
                    .join('')}
                </div>
              </div>`
            : ''
        }
      </div>
    `;
  }

  function render() {
    const ownedCount = gameState?.inventory?.size || 0;
    const totalMain = QUESTS.filter((q) => q.type === 'main').length;
    const completedMain = QUESTS.filter((q) => q.type === 'main' && isQuestComplete(q, gameState)).length;

    backdrop.innerHTML = `
      <div class="ct-modal ct-modal-lg">
        <div class="ct-modal-header">
          <div class="ct-modal-title-group">
            <span style="font-size:24px;">${activeTab === 'bag' ? '🎒' : '📜'}</span>
            <div>
              <h2 class="ct-modal-title">
                <span class="ct-cjk">${activeTab === 'bag' ? '尋根背囊' : '尋根任務誌'}</span>
                ${activeTab === 'bag' ? 'Travel Bag & Key Items' : 'Roots Quest Journal'}
              </h2>
              <div class="ct-modal-subtitle">
                ${
                  activeTab === 'bag'
                    ? `${ownedCount}/${ITEMS.length} Guangzhou keepsakes & quest items collected`
                    : `${completedMain}/${totalMain} Guangzhou chapters cleared · Follow step-by-step hints!`
                }
              </div>
            </div>
          </div>
          <button type="button" class="ct-modal-close" id="ct-bq-close" aria-label="Close">✕</button>
        </div>

        <div class="ct-modal-body">
          <div class="ct-dex-tabs" role="tablist" aria-label="Quests and Travel Bag">
            <button type="button" role="tab" aria-selected="${activeTab === 'quests'}" class="ct-dex-tab ${activeTab === 'quests' ? 'active' : ''}" data-bq-tab="quests">
              <span>📜</span> <span class="ct-cjk">任務</span> Quests (${completedMain}/${totalMain})
            </button>
            <button type="button" role="tab" aria-selected="${activeTab === 'bag'}" class="ct-dex-tab ${activeTab === 'bag' ? 'active' : ''}" data-bq-tab="bag">
              <span>🎒</span> <span class="ct-cjk">背囊</span> Bag (${ownedCount})
            </button>
          </div>

          ${activeTab === 'bag' ? renderBagTab() : renderQuestsTab()}
        </div>

        <div class="ct-modal-footer">
          <span style="font-size:12px;font-weight:700;color:#475569;">Shortcuts: J = Quest Journal · I = Travel Bag</span>
          <button type="button" class="ct-btn ct-btn-sm" id="ct-bq-done">Close (Esc)</button>
        </div>
      </div>
    `;

    backdrop.querySelector('#ct-bq-close')?.addEventListener('click', () => {
      audioEngine?.playSfx?.('cancel');
      close();
    });
    backdrop.querySelector('#ct-bq-done')?.addEventListener('click', () => {
      audioEngine?.playSfx?.('cancel');
      close();
    });

    backdrop.querySelectorAll('[data-bq-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-bq-tab');
        if (next === activeTab) return;
        activeTab = next;
        audioEngine?.playSfx?.('select');
        render();
      });
    });

    backdrop.querySelectorAll('[data-item-speak]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-item-speak');
        const item = ITEMS.find((it) => it.id === id);
        if (item) {
          audioEngine?.speakCantonese?.(item.audioText || item.canto, {
            jyutping: item.jyutping,
          });
        }
      });
    });
  }

  render();
  return { close };
}
