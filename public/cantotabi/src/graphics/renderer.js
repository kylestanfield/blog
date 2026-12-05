// src/graphics/renderer.js
// Crisp 16-bit multi-layer pixel-art WorldRenderer + animated Pearl River Night Cruise
// & Canton Tower (廣州塔 · 小蠻腰) title skyline for CantoTabi (粵旅).

import { TILE_SIZE, DIRECTIONS } from '../contracts.js';
import {
  createSpriteAtlas,
  getTileCanvas,
  getPlayerSprite,
  getNpcSprite,
  TILE_TYPES,
} from './sprites.js';

const MAP_BG_COLORS = {
  shamian_pier: '#0a5263',
  sai_kwan_bistro: '#2b1e16',
  shangxiajiu: '#14152b',
  guangzhou_metro: '#1e293b',
  liwan_teahouse: '#331212',
  yuexiu_park: '#173828',
  beijing_road: '#231f2e',
  chen_clan: '#2a3038',
  lychee_bay: '#123e3b',
  herbal_alley: '#241e18',
  baiyun_mountain: '#203832',
  canton_tower: '#0c1428',
};

const NEON_TILE_GLOWS = {
  [TILE_TYPES.NEON_ZHOU]: 'rgba(249, 115, 22, 0.24)',
  [TILE_TYPES.NEON_CHANG]: 'rgba(236, 72, 153, 0.25)',
  [TILE_TYPES.NEON_CHA]: 'rgba(244, 63, 94, 0.24)',
  [TILE_TYPES.NEON_MIAN]: 'rgba(245, 158, 11, 0.24)',
  [TILE_TYPES.NEON_YUE]: 'rgba(6, 182, 212, 0.26)',
  [TILE_TYPES.MARKET_LAMP]: 'rgba(251, 146, 60, 0.22)',
  [TILE_TYPES.LANTERN]: 'rgba(239, 68, 68, 0.20)',
};

export class WorldRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    if (this.ctx) {
      this.ctx.imageSmoothingEnabled = false;
    }

    this.atlas = createSpriteAtlas();
    this.camX = 0;
    this.camY = 0;
    this._lastMapId = null;
    this._lastView = null;
    this._particles = [];
    this._particleMapId = null;
    this._titleStars = null;
  }

  _initParticles(map) {
    this._particleMapId = map.id;
    this._particles = [];
    const worldW = map.width * TILE_SIZE;
    const worldH = map.height * TILE_SIZE;
    const count = (map.id === 'yuexiu_park' || map.id === 'lychee_bay' || map.id === 'canton_tower')
      ? 26
      : (map.id === 'shangxiajiu' || map.id === 'baiyun_mountain' ? 22 : 16);

    for (let i = 0; i < count; i++) {
      this._particles.push({
        x: Math.random() * worldW,
        y: Math.random() * worldH,
        vx: map.id === 'baiyun_mountain' ? (8 + Math.random() * 8) : (Math.random() - 0.5) * 10,
        vy: (map.id === 'yuexiu_park' || map.id === 'lychee_bay') ? (6 + Math.random() * 8) : (-4 - Math.random() * 6),
        size: Math.random() > 0.5 ? 2 : 3,
        phase: Math.random() * Math.PI * 2,
        hue: i % 3,
      });
    }
  }

  _computeZoom(cssW, cssH) {
    // Crisp, finger-friendly GBA pixel zoom across desktop, iPad, iPhone portrait & landscape
    if (cssW >= 780 && cssH >= 520) return 2;
    if (cssW <= 360 || cssH <= 320) return 1.25;
    return 1.5;
  }

  render(worldState, timeMs = 0) {
    if (!this.canvas || !this.ctx || !worldState?.map) return;

    const safeTimeMs = Number.isFinite(timeMs) ? timeMs : 0;
    const ctx = this.ctx;
    const { map, player, npcs = [] } = worldState;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const canvasW = this.canvas.width;
    const canvasH = this.canvas.height;
    if (canvasW <= 0 || canvasH <= 0) return;
    const rect = typeof this.canvas.getBoundingClientRect === 'function'
      ? this.canvas.getBoundingClientRect()
      : null;
    const cssW = rect && rect.width > 0 ? rect.width : canvasW / dpr;
    const cssH = rect && rect.height > 0 ? rect.height : canvasH / dpr;
    const zoom = this._computeZoom(cssW, cssH);
    const backingRatio = cssW > 0 ? canvasW / cssW : dpr;
    const scale = backingRatio * zoom;
    if (!Number.isFinite(scale) || scale <= 0) return;

    const viewWorldW = canvasW / scale;
    const viewWorldH = canvasH / scale;
    const mapPixelW = map.width * TILE_SIZE;
    const mapPixelH = map.height * TILE_SIZE;

    const playerCenterX = (player.renderX + 0.5) * TILE_SIZE;
    const playerCenterY = (player.renderY + 0.5) * TILE_SIZE;

    let targetCamX = playerCenterX - viewWorldW / 2;
    let targetCamY = playerCenterY - viewWorldH / 2;

    if (mapPixelW <= viewWorldW) {
      targetCamX = (mapPixelW - viewWorldW) / 2;
    } else {
      targetCamX = Math.max(0, Math.min(mapPixelW - viewWorldW, targetCamX));
    }

    if (mapPixelH <= viewWorldH) {
      targetCamY = (mapPixelH - viewWorldH) / 2;
    } else {
      targetCamY = Math.max(0, Math.min(mapPixelH - viewWorldH, targetCamY));
    }

    if (this._lastMapId !== map.id || !Number.isFinite(this.camX) || !Number.isFinite(this.camY)) {
      this.camX = targetCamX;
      this.camY = targetCamY;
      this._lastMapId = map.id;
      this._initParticles(map);
    } else {
      this.camX += (targetCamX - this.camX) * 0.18;
      this.camY += (targetCamY - this.camY) * 0.18;
    }

    const snapCamX = Math.round(this.camX);
    const snapCamY = Math.round(this.camY);

    this._lastView = {
      camX: snapCamX,
      camY: snapCamY,
      scale,
      dpr,
      zoom,
      canvasW,
      canvasH,
    };

    ctx.save();
    ctx.imageSmoothingEnabled = false;

    // 1. Backdrop fill
    ctx.fillStyle = MAP_BG_COLORS[map.id] || '#0f172a';
    ctx.fillRect(0, 0, canvasW, canvasH);

    // Apply pixel-snapped camera transform
    ctx.scale(scale, scale);
    ctx.translate(-snapCamX, -snapCamY);

    const tileFrame = Math.floor(safeTimeMs / 280) % 4;
    const startCol = Math.max(0, Math.floor(snapCamX / TILE_SIZE) - 1);
    const endCol = Math.min(map.width - 1, Math.ceil((snapCamX + viewWorldW) / TILE_SIZE) + 1);
    const startRow = Math.max(0, Math.floor(snapCamY / TILE_SIZE) - 1);
    const endRow = Math.min(map.height - 1, Math.ceil((snapCamY + viewWorldH) / TILE_SIZE) + 1);

    // 2. Ground layer
    for (let y = startRow; y <= endRow; y++) {
      const row = map.ground?.[y];
      if (!row) continue;
      for (let x = startCol; x <= endCol; x++) {
        const tileId = row[x];
        if (!tileId) continue;
        const tileCanvas = getTileCanvas(tileId, tileFrame);
        ctx.drawImage(tileCanvas, x * TILE_SIZE, y * TILE_SIZE);
      }
    }

    // 3. Warp floor chevron indicators
    this._drawWarpIndicators(ctx, map, safeTimeMs);

    // 4. Decor layer
    if (map.decor) {
      for (let y = startRow; y <= endRow; y++) {
        const row = map.decor[y];
        if (!row) continue;
        for (let x = startCol; x <= endCol; x++) {
          const tileId = row[x];
          if (!tileId) continue;
          const tileCanvas = getTileCanvas(tileId, tileFrame);
          ctx.drawImage(tileCanvas, x * TILE_SIZE, y * TILE_SIZE);
        }
      }
    }

    // 5. Interactable facing highlight bracket
    this._drawInteractHighlight(ctx, map, player, npcs, safeTimeMs);

    // 6. Y-sorted entities (player + NPCs)
    const entities = [];
    entities.push({
      type: 'player',
      renderX: player.renderX,
      renderY: player.renderY,
      dir: player.dir || 'down',
      frame: player.frame || 0,
      avatar: player.avatar,
    });
    for (const npc of npcs) {
      entities.push({
        type: 'npc',
        npc,
        renderX: npc.renderX,
        renderY: npc.renderY,
        dir: npc.dir || 'down',
        frame: npc.frame || 0,
      });
    }
    entities.sort((a, b) => a.renderY - b.renderY);

    for (const ent of entities) {
      const drawX = Math.round(ent.renderX * TILE_SIZE);
      const drawY = Math.round(ent.renderY * TILE_SIZE) - 4;
      if (ent.type === 'player') {
        const sprite = getPlayerSprite(ent.avatar, ent.dir, ent.frame);
        ctx.drawImage(sprite, drawX, drawY);
      } else {
        const sprite = getNpcSprite(ent.npc.style, ent.dir, ent.frame);
        ctx.drawImage(sprite, drawX, drawY);
      }
    }

    // 7. Overhead layer (qilou neon signs, lanterns, hanging lamps, awnings, pagoda eaves)
    if (map.overhead) {
      for (let y = startRow; y <= endRow; y++) {
        const row = map.overhead[y];
        if (!row) continue;
        for (let x = startCol; x <= endCol; x++) {
          const tileId = row[x];
          if (!tileId) continue;
          const glowColor = NEON_TILE_GLOWS[tileId];
          if (glowColor) {
            const pulse = 0.85 + 0.15 * Math.sin(safeTimeMs / 450 + x + y);
            ctx.save();
            ctx.globalAlpha = pulse;
            ctx.fillStyle = glowColor;
            ctx.beginPath();
            ctx.arc(x * TILE_SIZE + 16, y * TILE_SIZE + 16, 26, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
          const tileCanvas = getTileCanvas(tileId, tileFrame);
          ctx.drawImage(tileCanvas, x * TILE_SIZE, y * TILE_SIZE);
        }
      }
    }

    // 8. NPC floating quest bubbles (!, ?, ★, ♪), proximity nameplates, and grouped warp labels
    for (const npc of npcs) {
      const drawX = Math.round(npc.renderX * TILE_SIZE);
      const drawY = Math.round(npc.renderY * TILE_SIZE) - 4;
      if (npc.marker) {
        this._drawMarkerBubble(ctx, drawX + 16, drawY - 4, npc.marker, safeTimeMs);
      }
      const dist = Math.hypot(npc.renderX - player.renderX, npc.renderY - player.renderY);
      if (dist <= 2.7) {
        this._drawNamePlate(ctx, drawX + 16, drawY + 34, npc.cantoName || npc.name);
      }
    }
    this._drawWarpLabels(ctx, map, player);

    // 9. Ambient lighting tint & particles
    this._drawAmbientEffects(ctx, map, safeTimeMs);

    ctx.restore();
  }

  _drawWarpIndicators(ctx, map, timeMs) {
    if (!Array.isArray(map.warps)) return;
    const pulse = (Math.sin(timeMs / 320) + 1) * 0.5;

    for (const w of map.warps) {
      const wx = w.x * TILE_SIZE;
      const wy = w.y * TILE_SIZE;

      ctx.fillStyle = `rgba(251, 191, 36, ${0.14 + pulse * 0.16})`;
      ctx.fillRect(wx + 3, wy + 3, TILE_SIZE - 6, TILE_SIZE - 6);

      const bob = Math.round(Math.sin(timeMs / 260 + w.x) * 2);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(wx + 12, wy + 13 + bob, 8, 2);
      ctx.fillRect(wx + 14, wy + 15 + bob, 4, 2);
      ctx.fillRect(wx + 15, wy + 17 + bob, 2, 2);
    }
  }

  _drawWarpLabels(ctx, map, player) {
    if (!Array.isArray(map.warps) || map.warps.length === 0) return;

    const groups = [];
    for (const w of map.warps) {
      const text = w.cantoLabel || w.label;
      if (!text) continue;
      let matched = null;
      for (const g of groups) {
        if (g.targetMap !== w.targetMap) continue;
        const adjacent = g.warps.some(
          (gw) => Math.abs(gw.x - w.x) + Math.abs(gw.y - w.y) <= 2
        );
        if (adjacent) {
          matched = g;
          break;
        }
      }
      if (matched) {
        matched.warps.push(w);
      } else {
        groups.push({ targetMap: w.targetMap, text, warps: [w] });
      }
    }

    const mapPixelW = map.width * TILE_SIZE;
    for (const g of groups) {
      let minDist = Infinity;
      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;

      for (const w of g.warps) {
        const d = Math.hypot(w.x - player.renderX, w.y - player.renderY);
        if (d < minDist) minDist = d;
        if (w.x < minX) minX = w.x;
        if (w.x > maxX) maxX = w.x;
        if (w.y < minY) minY = w.y;
        if (w.y > maxY) maxY = w.y;
      }

      if (minDist <= 3.5) {
        const rawCx = ((minX + maxX) / 2 + 0.5) * TILE_SIZE;
        const cx = Math.max(38, Math.min(mapPixelW - 38, rawCx));
        const cy = minY === 0
          ? (maxY + 1) * TILE_SIZE + 8
          : minY * TILE_SIZE - 6;
        this._drawNamePlate(ctx, cx, cy, `▸ ${g.text}`, '#0f172a', '#fde047');
      }
    }
  }

  _drawInteractHighlight(ctx, map, player, npcs, timeMs) {
    const delta = DIRECTIONS[player.dir] || DIRECTIONS.down;
    const fx = player.x + delta.dx;
    const fy = player.y + delta.dy;
    const hasNpc = npcs.some((n) => n.x === fx && n.y === fy);
    const signs = map.signs || [];
    const hasSign = signs.some((s) => s.x === fx && s.y === fy);
    if (!hasNpc && !hasSign) return;

    const pulse = 0.55 + 0.45 * Math.sin(timeMs / 200);
    const x = fx * TILE_SIZE;
    const y = fy * TILE_SIZE;
    ctx.save();
    ctx.strokeStyle = `rgba(254, 240, 138, ${pulse})`;
    ctx.lineWidth = 2;
    const L = 7;
    ctx.beginPath();
    ctx.moveTo(x + 2, y + L); ctx.lineTo(x + 2, y + 2); ctx.lineTo(x + L, y + 2);
    ctx.moveTo(x + 30 - L, y + 2); ctx.lineTo(x + 30, y + 2); ctx.lineTo(x + 30, y + L);
    ctx.moveTo(x + 2, y + 30 - L); ctx.lineTo(x + 2, y + 30); ctx.lineTo(x + L, y + 30);
    ctx.moveTo(x + 30 - L, y + 30); ctx.lineTo(x + 30, y + 30); ctx.lineTo(x + 30, y + 30 - L);
    ctx.stroke();
    ctx.restore();
  }

  _drawMarkerBubble(ctx, cx, cy, marker, timeMs) {
    const bob = Math.round(Math.sin(timeMs / 220) * 2.5);
    const y = Math.round(cy + bob);
    const x = Math.round(cx);

    let bg = '#fbbf24';
    let border = '#78350f';
    let fg = '#451a03';
    let symbol = marker;

    if (marker === '?') {
      bg = '#34d399';
      border = '#064e3b';
      fg = '#022c22';
    } else if (marker === '★' || marker === '♪') {
      bg = '#22d3ee';
      border = '#164e63';
      fg = '#083344';
      symbol = '♪';
    }

    ctx.fillStyle = border;
    ctx.fillRect(x - 8, y - 14, 16, 13);
    ctx.fillRect(x - 2, y - 1, 4, 3);
    ctx.fillStyle = bg;
    ctx.fillRect(x - 7, y - 13, 14, 11);
    ctx.fillRect(x - 1, y - 2, 2, 3);
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.fillRect(x - 6, y - 12, 5, 2);

    ctx.fillStyle = fg;
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(symbol, x, y - 7);
  }

  _drawNamePlate(ctx, cx, cy, text, bg = 'rgba(15, 23, 42, 0.82)', fg = '#f8fafc') {
    ctx.save();
    ctx.font = 'bold 8px "PingFang TC", "Noto Sans TC", sans-serif';
    const w = Math.ceil(ctx.measureText(text).width) + 8;
    const h = 12;
    const x = Math.round(cx - w / 2);
    const y = Math.round(cy - h / 2);
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    ctx.fillStyle = fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, cx, cy + 0.5);
    ctx.restore();
  }

  _drawAmbientEffects(ctx, map, timeMs) {
    if (map.id === 'shangxiajiu') {
      ctx.fillStyle = 'rgba(20, 12, 46, 0.22)';
      ctx.fillRect(0, 0, map.width * TILE_SIZE, map.height * TILE_SIZE);
    } else if (map.id === 'canton_tower') {
      ctx.fillStyle = 'rgba(10, 16, 40, 0.18)';
      ctx.fillRect(0, 0, map.width * TILE_SIZE, map.height * TILE_SIZE);
    } else if (map.id === 'yuexiu_park' || map.id === 'chen_clan') {
      ctx.fillStyle = 'rgba(254, 243, 199, 0.05)';
      ctx.fillRect(0, 0, map.width * TILE_SIZE, map.height * TILE_SIZE);
    }

    const worldW = map.width * TILE_SIZE;
    const worldH = map.height * TILE_SIZE;
    const t = timeMs / 1000;

    for (const p of this._particles) {
      const px = ((p.x + p.vx * t + Math.sin(t + p.phase) * 8) % worldW + worldW) % worldW;
      const py = ((p.y + p.vy * t) % worldH + worldH) % worldH;

      if (map.id === 'shamian_pier') {
        const a = 0.25 + 0.35 * Math.abs(Math.sin(t * 2 + p.phase));
        ctx.fillStyle = `rgba(153, 246, 228, ${a})`;
        ctx.fillRect(Math.round(px), Math.round(py), p.size, p.size);
      } else if (map.id === 'shangxiajiu' || map.id === 'canton_tower') {
        const cols = ['rgba(249,115,22,0.45)', 'rgba(34,211,238,0.48)', 'rgba(236,72,153,0.45)'];
        ctx.fillStyle = cols[p.hue];
        ctx.fillRect(Math.round(px), Math.round(py), p.size, p.size);
      } else if (map.id === 'yuexiu_park') {
        ctx.fillStyle = p.hue === 0 ? 'rgba(239, 68, 68, 0.78)' : 'rgba(251, 146, 60, 0.76)';
        ctx.fillRect(Math.round(px), Math.round(py), 3, 2);
        ctx.fillRect(Math.round(px + 1), Math.round(py - 1), 2, 3);
      } else if (map.id === 'lychee_bay') {
        // Drifting pink peach-blossom petals over Lychee Bay Canal
        ctx.fillStyle = p.hue === 0 ? 'rgba(244, 114, 182, 0.72)' : 'rgba(251, 207, 232, 0.72)';
        ctx.fillRect(Math.round(px), Math.round(py), 3, 2);
      } else if (map.id === 'baiyun_mountain') {
        // Soft drifting White Cloud mountain mist
        ctx.fillStyle = 'rgba(241, 245, 249, 0.22)';
        ctx.fillRect(Math.round(px), Math.round(py), 12, 4);
      } else if (map.id === 'beijing_road' || map.id === 'chen_clan') {
        const a = 0.2 + 0.2 * Math.sin(t * 1.6 + p.phase);
        ctx.fillStyle = `rgba(253, 224, 71, ${a})`;
        ctx.fillRect(Math.round(px), Math.round(py), 2, 2);
      } else if (map.id === 'sai_kwan_bistro' || map.id === 'liwan_teahouse' || map.id === 'herbal_alley') {
        const a = 0.14 + 0.14 * Math.sin(t * 1.8 + p.phase);
        ctx.fillStyle = `rgba(255, 251, 235, ${a})`;
        ctx.fillRect(Math.round(px), Math.round(py), 3, 2);
      }
    }
  }

  screenToTile(clientX, clientY, worldState) {
    if (!this.canvas || !this._lastView || !worldState?.map) return null;
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;

    const { camX, camY, scale } = this._lastView;
    const canvasX = (clientX - rect.left) * (this.canvas.width / rect.width);
    const canvasY = (clientY - rect.top) * (this.canvas.height / rect.height);

    const worldX = canvasX / scale + camX;
    const worldY = canvasY / scale + camY;

    const tx = Math.floor(worldX / TILE_SIZE);
    const ty = Math.floor(worldY / TILE_SIZE);

    if (tx < 0 || ty < 0 || tx >= worldState.map.width || ty >= worldState.map.height) {
      return null;
    }
    return { x: tx, y: ty };
  }

  // --- Animated Pixel-Art Pearl River Night Cruise (珠江夜遊) & Canton Tower (廣州塔) Skyline ---
  renderTitleBackdrop(canvas, timeMs = 0) {
    if (!canvas) return;

    // Match internal pixel-art resolution to the displayed CSS aspect ratio so pixels
    // stay crisp and square on both desktop (16:10) and tall portrait iPhones (390x844)!
    if (typeof canvas.getBoundingClientRect === 'function') {
      const rect = canvas.getBoundingClientRect();
      if (rect && rect.width > 40 && rect.height > 40) {
        const aspect = rect.width / rect.height;
        let targetW;
        let targetH;
        if (aspect < 1) {
          // Portrait mobile (e.g. 390x844 iPhone)
          targetW = 240;
          targetH = Math.max(260, Math.min(600, Math.round(targetW / aspect)));
        } else {
          // Landscape desktop / tablet / landscape phone
          targetH = rect.height < 450 ? 250 : 300;
          targetW = Math.max(320, Math.min(680, Math.round(targetH * aspect)));
        }
        if (Math.abs(canvas.width - targetW) > 2 || Math.abs(canvas.height - targetH) > 2) {
          canvas.width = targetW;
          canvas.height = targetH;
          this._titleStars = null;
        }
      }
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;

    const W = canvas.width || 480;
    const H = canvas.height || 300;
    const t = (Number.isFinite(timeMs) ? timeMs : 0) / 1000;
    const horizonY = Math.round(H * 0.62);
    const towerCx = Math.round(W / 2);

    // 1. Banded pixel-art Guangzhou Pearl River twilight-to-midnight sky
    const skyColors = ['#070a1f', '#0e1438', '#181e4f', '#29225e', '#472363', '#73295c', '#9e3854'];
    const bandWeights = [0.18, 0.18, 0.16, 0.15, 0.13, 0.11, 0.09];
    let sy = 0;
    for (let i = 0; i < skyColors.length; i++) {
      const bh = i === skyColors.length - 1
        ? horizonY - sy + 2
        : Math.max(8, Math.round(horizonY * bandWeights[i]));
      ctx.fillStyle = skyColors[i];
      ctx.fillRect(0, sy, W, bh);
      sy += bh;
    }

    // 2. Twinkling pixel stars & warm crescent moon
    if (!this._titleStars) {
      this._titleStars = [];
      const starMaxY = Math.max(48, Math.round(horizonY * 0.62));
      for (let i = 0; i < 48; i++) {
        this._titleStars.push({
          x: (i * 53 + 17) % W,
          y: (i * 29 + 9) % starMaxY,
          phase: i * 0.7,
          size: i % 5 === 0 ? 2 : 1,
        });
      }
    }
    for (const s of this._titleStars) {
      const alpha = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.4 + s.phase));
      ctx.fillStyle = `rgba(254, 249, 195, ${alpha})`;
      ctx.fillRect(s.x, s.y, s.size, s.size);
    }
    const moonX = Math.max(22, Math.round(W * 0.13));
    const moonY = Math.max(18, Math.round(horizonY * 0.14));
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(moonX, moonY + 2, 16, 16);
    ctx.fillRect(moonX + 2, moonY, 12, 20);
    ctx.fillStyle = '#0e1438';
    ctx.fillRect(moonX + 6, moonY, 12, 16);

    // 3. Soft Baiyun Mountain (白雲山) distant ridge silhouette
    ctx.fillStyle = '#121836';
    for (let x = 0; x < W; x += 4) {
      const ridgeH =
        18 +
        Math.sin((x / W) * Math.PI * 2.2) * 12 +
        Math.exp(-Math.pow((x - W * 0.25) / (W * 0.22), 2)) * 24 +
        Math.exp(-Math.pow((x - W * 0.78) / (W * 0.24), 2)) * 20;
      ctx.fillRect(x, Math.round(horizonY - ridgeH), 4, Math.ceil(ridgeH));
    }

    // 4. Zhujiang New Town (珠江新城) Skyline anchored cleanly relative to Canton Tower
    const bldScale = H > 380 ? 1.15 : 1;
    const rawBuildings = [
      { dx: -230, w: 26, h: 58, col: '#131d3b', win: '#fbbf24' },
      { dx: -200, w: 24, h: 76, col: '#17254a', win: '#38bdf8' },
      { dx: -170, w: 30, h: 112, col: '#18284f', win: '#bae6fd', type: 'gz_ifc' },
      { dx: -134, w: 24, h: 68, col: '#131d3b', win: '#fb923c' },
      { dx: -104, w: 32, h: 118, col: '#162447', win: '#fde68a', type: 'ctf' },
      { dx: -66,  w: 24, h: 64, col: '#141f3d', win: '#f472b6' },
      // Center gap (-36..+36) reserved for CANTON TOWER!
      { dx: 44,   w: 26, h: 72, col: '#162244', win: '#fbbf24' },
      { dx: 76,   w: 30, h: 92, col: '#121c3a', win: '#38bdf8', spire: '#22d3ee' },
      { dx: 114,  w: 24, h: 58, col: '#182447', win: '#fde047' },
      { dx: 144,  w: 28, h: 76, col: '#131d3b', win: '#fb7185' },
      { dx: 178,  w: 26, h: 62, col: '#162040', win: '#67e8f9' },
      { dx: 210,  w: 26, h: 52, col: '#121b38', win: '#fbbf24' },
    ];

    for (const b of rawBuildings) {
      const bx = towerCx + b.dx;
      if (bx + b.w < 0 || bx > W) continue;
      const bh = Math.round(b.h * bldScale);
      const top = horizonY - bh;
      ctx.fillStyle = b.col;
      ctx.fillRect(bx, top, b.w, bh);
      ctx.fillStyle = 'rgba(148, 163, 184, 0.14)';
      ctx.fillRect(bx, top, 2, bh);

      if (b.type === 'gz_ifc') {
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(bx + 4, top - 6, b.w - 8, 6);
        ctx.fillRect(bx + 8, top - 10, b.w - 16, 4);
      } else if (b.type === 'ctf') {
        ctx.fillStyle = '#fde68a';
        ctx.fillRect(bx + 3, top - 6, b.w - 6, 6);
        ctx.fillRect(bx + 8, top - 12, b.w - 16, 6);
        ctx.fillRect(bx + 12, top - 16, b.w - 24, 4);
      } else if (b.spire) {
        ctx.fillStyle = b.spire;
        ctx.fillRect(bx + Math.floor(b.w / 2), top - 10, 2, 10);
      }

      ctx.fillStyle = b.win;
      for (let wy = top + 6; wy < horizonY - 8; wy += 6) {
        for (let wx = bx + 4; wx < bx + b.w - 5; wx += 5) {
          if ((wx * 7 + wy * 13) % 5 !== 0) {
            ctx.fillRect(wx, wy, 3, 2);
          }
        }
      }
    }

    // 5. CENTERPIECE: CANTON TOWER (廣州塔 / 小蠻腰) with animated rainbow waist & lattice!
    const towerBaseY = horizonY;
    const towerH = Math.min(148, Math.max(104, Math.round(horizonY * 0.68)));
    const towerTopY = towerBaseY - towerH;
    const spireTopY = Math.max(14, towerTopY - Math.round(towerH * 0.30));
    const rainbow = ['#f43f5e', '#f97316', '#facc15', '#22c55e', '#06b6d4', '#a855f7'];

    const auraColor = rainbow[Math.floor(t * 1.6) % rainbow.length];
    ctx.save();
    ctx.globalAlpha = 0.14;
    ctx.fillStyle = auraColor;
    ctx.fillRect(towerCx - 24, towerTopY - 8, 48, towerH + 8);
    ctx.restore();

    // Slender antenna spire
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(towerCx - 1, spireTopY, 2, towerTopY - spireTopY);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(towerCx - 3, towerTopY - 12, 6, 4);
    ctx.fillRect(towerCx - 2, towerTopY - 24, 4, 4);
    if (Math.floor(t * 2.5) % 2 === 0) {
      ctx.fillStyle = '#f43f5e';
      ctx.fillRect(towerCx - 2, spireTopY - 3, 4, 3);
    }

    // Hyperbolic slim-waisted hourglass body ("小蠻腰")
    for (let dy = 0; dy < towerH; dy += 2) {
      const frac = dy / towerH;
      const waistDist = frac - 0.36;
      const halfW = Math.round(7 + 16 * (waistDist * waistDist * 2.4) + frac * 5);
      const y = towerTopY + dy;

      ctx.fillStyle = '#111827';
      ctx.fillRect(towerCx - halfW, y, halfW * 2, 2);

      const colorIdx = Math.floor((frac * 6 - t * 1.4 + 60) % rainbow.length);
      ctx.fillStyle = rainbow[colorIdx];
      ctx.fillRect(towerCx - halfW, y, 2, 2);
      ctx.fillRect(towerCx + halfW - 2, y, 2, 2);
      if (dy % 6 === 0) {
        ctx.fillRect(towerCx - halfW + 1, y, halfW * 2 - 2, 1);
      }
      const latticeShift = Math.floor((dy / 2) % Math.max(4, halfW));
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(towerCx - halfW + latticeShift, y, 2, 1);
      ctx.fillRect(towerCx + halfW - latticeShift - 2, y, 2, 1);
    }

    // Glowing Pearl River waterfront promenade strip (relative to towerCx)
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, horizonY - 4, W, 6);
    const neonOffsets = [
      [-224, 26, '#f43f5e'], [-168, 28, '#38bdf8'], [-102, 30, '#fbbf24'],
      [-22, 44, auraColor, true],
      [46, 26, '#f97316'], [80, 28, '#22d3ee'], [144, 30, '#ec4899'], [190, 32, '#facc15'],
    ];
    for (const [dx, nw, nc] of neonOffsets) {
      const nx = towerCx + dx;
      if (nx + nw < 0 || nx > W) continue;
      ctx.fillStyle = nc;
      ctx.fillRect(nx, horizonY - 3, nw, 2);
    }

    // 6. Shimmering Pearl River (珠江) Water + Rainbow Reflections
    const waterH = H - horizonY;
    ctx.fillStyle = '#071b2e';
    ctx.fillRect(0, horizonY + 2, W, waterH);
    for (let y = horizonY + 4; y < H; y += 4) {
      ctx.fillStyle = y % 8 === 0 ? '#0b2a42' : '#082136';
      ctx.fillRect(0, y, W, 2);
    }

    const maxRefl = Math.min(waterH - 12, 92);
    for (const [dx, nw, nc, isTower] of neonOffsets) {
      const nx = towerCx + dx;
      if (nx + nw < 0 || nx > W) continue;
      for (let ry = 0; ry < maxRefl; ry += 5) {
        const wave = Math.round(Math.sin(t * 2.8 + ry * 0.25 + nx) * 4);
        const fade = Math.max(0.08, 0.58 - ry / (maxRefl * 1.4));
        ctx.globalAlpha = fade;
        ctx.fillStyle = isTower
          ? rainbow[Math.floor((ry / 10 + t * 1.8) % rainbow.length)]
          : nc;
        ctx.fillRect(nx + wave, horizonY + 5 + ry, Math.max(6, nw - ry * 0.22), 2);
      }
    }
    ctx.globalAlpha = 1;

    // 7. Animated Festive Pearl River Night Cruise Boat (珠江夜遊船)
    const boatX = ((t * 20) % (W + 140)) - 70;
    const boatY = horizonY + Math.round(waterH * 0.38) + Math.round(Math.sin(t * 2.3) * 1.5);
    const bx = Math.round(boatX);
    const by = Math.round(boatY);

    ctx.fillStyle = 'rgba(153, 246, 228, 0.55)';
    ctx.fillRect(bx - 28, by + 16, 26, 2);
    ctx.fillStyle = 'rgba(94, 234, 212, 0.35)';
    ctx.fillRect(bx - 48, by + 18, 24, 2);

    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(bx + 2, by + 12, 54, 6);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(bx + 4, by + 10, 50, 4);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(bx + 4, by + 10, 50, 1);
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(bx + 8, by + 3, 42, 7);
    ctx.fillStyle = '#059669';
    ctx.fillRect(bx + 6, by + 1, 46, 3);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(bx + 10, by - 1, 38, 2);
    for (let wx = bx + 11; wx <= bx + 43; wx += 6) {
      ctx.fillStyle = '#fde047';
      ctx.fillRect(wx, by + 5, 4, 3);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(wx + 1, by + 3, 2, 2);
    }

    // Pearl River water glints
    for (let i = 0; i < 16; i++) {
      const sx = (i * 37 + Math.floor(t * 14)) % W;
      const sy = horizonY + 14 + (i * 19) % Math.max(16, waterH - 22);
      const a = 0.25 + 0.5 * Math.abs(Math.sin(t * 3 + i));
      ctx.fillStyle = `rgba(153, 246, 228, ${a})`;
      ctx.fillRect(sx, sy, 3, 1);
    }
  }
}
