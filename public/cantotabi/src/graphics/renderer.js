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
  sai_kwan_bistro: '#1f2922',
  shangxiajiu: '#14152b',
  guangzhou_metro: '#1e293b',
  liwan_teahouse: '#3b0c0c',
  yuexiu_park: '#173828',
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
    const count = map.id === 'yuexiu_park' ? 28 : map.id === 'shangxiajiu' ? 24 : 18;

    for (let i = 0; i < count; i++) {
      this._particles.push({
        x: Math.random() * worldW,
        y: Math.random() * worldH,
        vx: (Math.random() - 0.5) * 10,
        vy: map.id === 'yuexiu_park' ? (6 + Math.random() * 8) : (-4 - Math.random() * 6),
        size: Math.random() > 0.5 ? 2 : 3,
        phase: Math.random() * Math.PI * 2,
        hue: i % 3,
      });
    }
  }

  _computeZoom(cssW, cssH) {
    if (cssW >= 1100 && cssH >= 680) return 2;
    if (cssW >= 780 && cssH >= 520) return 2;
    if (cssW >= 540) return 1.5;
    return 1.25;
  }

  render(worldState, timeMs = 0) {
    if (!this.canvas || !this.ctx || !worldState?.map) return;

    const ctx = this.ctx;
    const { map, player, npcs = [] } = worldState;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const canvasW = this.canvas.width;
    const canvasH = this.canvas.height;
    const cssW = canvasW / dpr;
    const cssH = canvasH / dpr;
    const zoom = this._computeZoom(cssW, cssH);
    const scale = dpr * zoom;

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

    if (this._lastMapId !== map.id) {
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

    const tileFrame = Math.floor(timeMs / 280) % 4;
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
    this._drawWarpIndicators(ctx, map, timeMs);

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
    this._drawInteractHighlight(ctx, map, player, npcs, timeMs);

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
            const pulse = 0.85 + 0.15 * Math.sin(timeMs / 450 + x + y);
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
        this._drawMarkerBubble(ctx, drawX + 16, drawY - 4, npc.marker, timeMs);
      }
      const dist = Math.hypot(npc.renderX - player.renderX, npc.renderY - player.renderY);
      if (dist <= 2.7) {
        this._drawNamePlate(ctx, drawX + 16, drawY + 34, npc.cantoName || npc.name);
      }
    }
    this._drawWarpLabels(ctx, map, player);

    // 9. Ambient lighting tint & particles
    this._drawAmbientEffects(ctx, map, timeMs);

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
    } else if (map.id === 'yuexiu_park') {
      ctx.fillStyle = 'rgba(254, 243, 199, 0.06)';
      ctx.fillRect(0, 0, map.width * TILE_SIZE, map.height * TILE_SIZE);
    }

    const worldW = map.width * TILE_SIZE;
    const worldH = map.height * TILE_SIZE;
    const t = timeMs / 1000;

    for (const p of this._particles) {
      const px = ((p.x + p.vx * t + Math.sin(t + p.phase) * 8) % worldW + worldW) % worldW;
      const py = ((p.y + p.vy * t) % worldH + worldH) % worldH;

      if (map.id === 'shamian_pier') {
        // Pearl River breeze sparkles
        const a = 0.25 + 0.35 * Math.abs(Math.sin(t * 2 + p.phase));
        ctx.fillStyle = `rgba(153, 246, 228, ${a})`;
        ctx.fillRect(Math.round(px), Math.round(py), p.size, p.size);
      } else if (map.id === 'shangxiajiu') {
        // Glowing Qilou neon street motes
        const cols = ['rgba(249,115,22,0.45)', 'rgba(34,211,238,0.45)', 'rgba(236,72,153,0.45)'];
        ctx.fillStyle = cols[p.hue];
        ctx.fillRect(Math.round(px), Math.round(py), p.size, p.size);
      } else if (map.id === 'yuexiu_park') {
        // Floating crimson-orange Guangzhou Kapok petals (木棉花)!
        ctx.fillStyle = p.hue === 0 ? 'rgba(239, 68, 68, 0.78)' : 'rgba(251, 146, 60, 0.76)';
        ctx.fillRect(Math.round(px), Math.round(py), 3, 2);
        ctx.fillRect(Math.round(px + 1), Math.round(py - 1), 2, 3);
      } else if (map.id === 'sai_kwan_bistro' || map.id === 'liwan_teahouse') {
        // Warm rising dim sum & Cheung Fun steam wisps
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
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;

    const W = canvas.width || 480;
    const H = canvas.height || 300;
    const t = timeMs / 1000;

    // 1. Banded pixel-art Guangzhou Pearl River twilight-to-midnight sky
    const skyBands = [
      [0, 32, '#070a1f'],
      [32, 32, '#0e1438'],
      [64, 30, '#181e4f'],
      [94, 28, '#29225e'],
      [122, 24, '#472363'],
      [146, 22, '#73295c'],
      [168, 16, '#9e3854'],
    ];
    for (const [y, h, c] of skyBands) {
      ctx.fillStyle = c;
      ctx.fillRect(0, y, W, h);
    }

    // 2. Twinkling pixel stars & warm crescent moon
    if (!this._titleStars) {
      this._titleStars = [];
      for (let i = 0; i < 44; i++) {
        this._titleStars.push({
          x: (i * 53 + 17) % W,
          y: (i * 29 + 9) % 116,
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
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(58, 26, 16, 16);
    ctx.fillRect(60, 24, 12, 20);
    ctx.fillStyle = '#0e1438';
    ctx.fillRect(64, 24, 12, 16);

    // 3. Soft Baiyun Mountain (白雲山) distant ridge silhouette
    const horizonY = 186;
    ctx.fillStyle = '#121836';
    for (let x = 0; x < W; x += 4) {
      const ridgeH =
        20 +
        Math.sin(x * 0.011) * 14 +
        Math.exp(-Math.pow((x - 120) / 95, 2)) * 28 +
        Math.exp(-Math.pow((x - 360) / 110, 2)) * 22;
      ctx.fillRect(x, Math.round(horizonY - ridgeH), 4, Math.ceil(ridgeH));
    }

    // 4. Zhujiang New Town (珠江新城) Skyline flanking Canton Tower
    const buildings = [
      { x: 10, w: 26, h: 58, col: '#131d3b', win: '#fbbf24' },
      { x: 40, w: 24, h: 76, col: '#17254a', win: '#38bdf8' },
      // Guangzhou IFC (West Tower — smooth curved crystal skyscraper)
      { x: 70, w: 30, h: 112, col: '#18284f', win: '#bae6fd', type: 'gz_ifc' },
      { x: 106, w: 24, h: 68, col: '#131d3b', win: '#fb923c' },
      // CTF Finance Centre (East Tower — stepped modern silhouette)
      { x: 136, w: 32, h: 120, col: '#162447', win: '#fde68a', type: 'ctf' },
      { x: 174, w: 24, h: 64, col: '#141f3d', win: '#f472b6' },
      // Space around x=204..276 reserved for centerpiece CANTON TOWER!
      { x: 284, w: 26, h: 72, col: '#162244', win: '#fbbf24' },
      { x: 316, w: 30, h: 90, col: '#121c3a', win: '#38bdf8', spire: '#22d3ee' },
      // Liede Bridge golden illuminated arch silhouette on right!
      { x: 356, w: 24, h: 56, col: '#182447', win: '#fde047' },
      { x: 386, w: 28, h: 74, col: '#131d3b', win: '#fb7185' },
      { x: 420, w: 26, h: 62, col: '#162040', win: '#67e8f9' },
      { x: 450, w: 24, h: 50, col: '#121b38', win: '#fbbf24' },
    ];

    for (const b of buildings) {
      const top = horizonY - b.h;
      ctx.fillStyle = b.col;
      ctx.fillRect(b.x, top, b.w, b.h);
      ctx.fillStyle = 'rgba(148, 163, 184, 0.14)';
      ctx.fillRect(b.x, top, 2, b.h);

      if (b.type === 'gz_ifc') {
        // Slanted crystal crown
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(b.x + 4, top - 6, b.w - 8, 6);
        ctx.fillRect(b.x + 8, top - 10, b.w - 16, 4);
      } else if (b.type === 'ctf') {
        // Iconic stepped setbacks of Guangzhou CTF Tower
        ctx.fillStyle = '#fde68a';
        ctx.fillRect(b.x + 3, top - 6, b.w - 6, 6);
        ctx.fillRect(b.x + 8, top - 12, b.w - 16, 6);
        ctx.fillRect(b.x + 12, top - 16, b.w - 24, 4);
      } else if (b.spire) {
        ctx.fillStyle = b.spire;
        ctx.fillRect(b.x + Math.floor(b.w / 2), top - 10, 2, 10);
      }

      ctx.fillStyle = b.win;
      for (let wy = top + 6; wy < horizonY - 8; wy += 6) {
        for (let wx = b.x + 4; wx < b.x + b.w - 5; wx += 5) {
          if ((wx * 7 + wy * 13) % 5 !== 0) {
            ctx.fillRect(wx, wy, 3, 2);
          }
        }
      }
    }

    // 5. CENTERPIECE: CANTON TOWER (廣州塔 / 小蠻腰) with glowing animated rainbow waist & lattice!
    const towerCx = 240;
    const towerBaseY = horizonY;
    const towerTopY = 58;
    const towerH = towerBaseY - towerTopY; // 128px tall body + spire
    const rainbow = ['#f43f5e', '#f97316', '#facc15', '#22c55e', '#06b6d4', '#a855f7'];

    // Soft glowing rainbow aura behind Canton Tower
    const auraColor = rainbow[Math.floor(t * 1.6) % rainbow.length];
    ctx.save();
    ctx.globalAlpha = 0.14;
    ctx.fillStyle = auraColor;
    ctx.fillRect(towerCx - 24, towerTopY - 8, 48, towerH + 8);
    ctx.restore();

    // Tall slender antenna spire on top of Canton Tower
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(towerCx - 1, 20, 2, towerTopY - 20);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(towerCx - 3, 46, 6, 4);
    ctx.fillRect(towerCx - 2, 34, 4, 4);
    if (Math.floor(t * 2.5) % 2 === 0) {
      ctx.fillStyle = '#f43f5e';
      ctx.fillRect(towerCx - 2, 17, 4, 3);
    }

    // Iconic hyperbolic slim-waisted hourglass body ("小蠻腰")
    for (let dy = 0; dy < towerH; dy += 2) {
      const frac = dy / towerH; // 0 = crown, 1 = wide base
      // Narrowest waist around frac = 0.36
      const waistDist = (frac - 0.36);
      const halfW = Math.round(7 + 16 * (waistDist * waistDist * 2.4) + frac * 5);
      const y = towerTopY + dy;

      // Dark metallic core
      ctx.fillStyle = '#111827';
      ctx.fillRect(towerCx - halfW, y, halfW * 2, 2);

      // Cycling rainbow LED band sweeping smoothly up the tower!
      const colorIdx = Math.floor((frac * 6 - t * 1.4 + 60) % rainbow.length);
      const bandCol = rainbow[colorIdx];
      ctx.fillStyle = bandCol;
      // Glowing outer steel ring + diagonal lattice pixels
      ctx.fillRect(towerCx - halfW, y, 2, 2);
      ctx.fillRect(towerCx + halfW - 2, y, 2, 2);
      if (dy % 6 === 0) {
        ctx.fillRect(towerCx - halfW + 1, y, halfW * 2 - 2, 1);
      }
      // Crisscross pixel lattice dots
      const latticeShift = Math.floor((dy / 2) % Math.max(4, halfW));
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(towerCx - halfW + latticeShift, y, 2, 1);
      ctx.fillRect(towerCx + halfW - latticeShift - 2, y, 2, 1);
    }

    // Glowing Pearl River waterfront promenade strip
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, horizonY - 4, W, 6);
    const neonStrips = [
      [16, 26, '#f43f5e'], [72, 28, '#38bdf8'], [138, 30, '#fbbf24'],
      [218, 44, auraColor], [286, 26, '#f97316'], [320, 28, '#22d3ee'],
      [384, 30, '#ec4899'], [430, 32, '#facc15'],
    ];
    for (const [nx, nw, nc] of neonStrips) {
      ctx.fillStyle = nc;
      ctx.fillRect(nx, horizonY - 3, nw, 2);
    }

    // 6. Shimmering Pearl River (珠江) Water + Rainbow Reflections
    ctx.fillStyle = '#071b2e';
    ctx.fillRect(0, horizonY + 2, W, H - horizonY);
    for (let y = horizonY + 4; y < H; y += 4) {
      ctx.fillStyle = y % 8 === 0 ? '#0b2a42' : '#082136';
      ctx.fillRect(0, y, W, 2);
    }

    // Rippling skyscraper & Canton Tower rainbow reflections across the Pearl River
    for (const [nx, nw, nc] of neonStrips) {
      for (let ry = 0; ry < 72; ry += 5) {
        const wave = Math.round(Math.sin(t * 2.8 + ry * 0.25 + nx) * 4);
        const fade = Math.max(0.08, 0.58 - ry / 110);
        ctx.globalAlpha = fade;
        // Center reflection cycles through Canton Tower rainbow bands!
        ctx.fillStyle = nx === 218
          ? rainbow[Math.floor((ry / 10 + t * 1.8) % rainbow.length)]
          : nc;
        ctx.fillRect(nx + wave, horizonY + 5 + ry, Math.max(6, nw - ry * 0.22), 2);
      }
    }
    ctx.globalAlpha = 1;

    // 7. Animated Festive Pearl River Night Cruise Boat (珠江夜遊船) gliding across the river!
    const boatX = ((t * 20) % (W + 140)) - 70;
    const boatY = horizonY + 46 + Math.round(Math.sin(t * 2.3) * 1.5);
    const bx = Math.round(boatX);
    const by = Math.round(boatY);

    // Shimmering wake behind cruise boat
    ctx.fillStyle = 'rgba(153, 246, 228, 0.55)';
    ctx.fillRect(bx - 28, by + 16, 26, 2);
    ctx.fillStyle = 'rgba(94, 234, 212, 0.35)';
    ctx.fillRect(bx - 48, by + 18, 24, 2);

    // Crimson & gold Lingnan sightseeing boat hull + lit upper lantern pavilion deck
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(bx + 2, by + 12, 54, 6);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(bx + 4, by + 10, 50, 4);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(bx + 4, by + 10, 50, 1);
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(bx + 8, by + 3, 42, 7);
    // Upturned emerald-jade Lingnan pavilion roof on the cruise boat!
    ctx.fillStyle = '#059669';
    ctx.fillRect(bx + 6, by + 1, 46, 3);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(bx + 10, by - 1, 38, 2);
    // Glowing golden cabin windows + tiny hanging red lanterns
    for (let wx = bx + 11; wx <= bx + 43; wx += 6) {
      ctx.fillStyle = '#fde047';
      ctx.fillRect(wx, by + 5, 4, 3);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(wx + 1, by + 3, 2, 2);
    }

    // Pearl River water glints
    for (let i = 0; i < 16; i++) {
      const sx = (i * 37 + Math.floor(t * 14)) % W;
      const sy = horizonY + 14 + (i * 19) % (H - horizonY - 22);
      const a = 0.25 + 0.5 * Math.abs(Math.sin(t * 3 + i));
      ctx.fillStyle = `rgba(153, 246, 228, ${a})`;
      ctx.fillRect(sx, sy, 3, 1);
    }
  }
}
