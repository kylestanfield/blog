import { DIRECTIONS } from '../contracts.js';

const OPPOSITE_DIR = {
  up: 'down',
  down: 'up',
  left: 'right',
  right: 'left',
};

function dirBetween(ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  if (Math.abs(dx) >= Math.abs(dy)) {
    return dx >= 0 ? 'right' : 'left';
  }
  return dy >= 0 ? 'down' : 'up';
}

function normalizeActions(actions) {
  if (!actions) return [];
  return Array.isArray(actions) ? actions.filter(Boolean) : [actions];
}

export class WorldEngine {
  constructor({
    gameState,
    maps,
    audioEngine = null,
    getCurrentQuest = null,
    getCurrentQuestStep = null,
    onDialogue = () => {},
    onAction = () => {},
    onAreaChange = () => {},
    onToast = () => {},
    onFadeChange = () => {},
  }) {
    this.gameState = gameState;
    this.maps = maps;
    this.audioEngine = audioEngine;
    this.getCurrentQuest = getCurrentQuest;
    this.getCurrentQuestStep = getCurrentQuestStep;
    this.onDialogue = onDialogue;
    this.onAction = onAction;
    this.onAreaChange = onAreaChange;
    this.onToast = onToast;
    this.onFadeChange = onFadeChange;

    this.currentMapId = gameState.currentMap || 'shamian_pier';
    this.map = null;

    this.player = {
      x: gameState.playerPos?.x ?? 10,
      y: gameState.playerPos?.y ?? 9,
      fromX: gameState.playerPos?.x ?? 10,
      fromY: gameState.playerPos?.y ?? 9,
      renderX: gameState.playerPos?.x ?? 10,
      renderY: gameState.playerPos?.y ?? 9,
      dir: gameState.playerPos?.dir || 'down',
      isMoving: false,
      moveProgress: 0,
      moveDuration: 0.16,
      walkPhase: 0,
      frame: 0,
    };

    this.npcs = [];
    this.pathQueue = [];
    this.pendingInteract = null;
    this.isPaused = false;
    this.isTransitioning = false;
    this.transitionAlpha = 0;
    this._stepToggle = false;
    this._timeMs = 0;
    this._saveTimer = 0;

    this.loadMap(this.currentMapId, this.gameState.playerPos, {
      showBanner: false,
      playBgm: false,
      save: false,
    });
  }

  setPaused(paused) {
    this.isPaused = Boolean(paused);
    if (this.isPaused) {
      this.pathQueue = [];
      this.pendingInteract = null;
    }
  }

  _findWalkableNear(map, startX, startY) {
    const clampedX = Math.max(0, Math.min(map.width - 1, Math.round(startX)));
    const clampedY = Math.max(0, Math.min(map.height - 1, Math.round(startY)));
    const warpSet = new Set((map.warps || []).map((w) => `${w.x},${w.y}`));
    const npcSet = new Set((map.npcs || []).map((n) => `${n.x},${n.y}`));
    const isSafeSpawn = (x, y) =>
      !map.solid?.[y]?.[x] && !warpSet.has(`${x},${y}`) && !npcSet.has(`${x},${y}`);

    if (isSafeSpawn(clampedX, clampedY)) {
      return { x: clampedX, y: clampedY };
    }
    const queue = [{ x: clampedX, y: clampedY }];
    const seen = new Set([`${clampedX},${clampedY}`]);
    while (queue.length > 0) {
      const cur = queue.shift();
      for (const { dx, dy } of Object.values(DIRECTIONS)) {
        const nx = cur.x + dx;
        const ny = cur.y + dy;
        const key = `${nx},${ny}`;
        if (nx < 0 || ny < 0 || nx >= map.width || ny >= map.height || seen.has(key)) continue;
        seen.add(key);
        if (isSafeSpawn(nx, ny)) return { x: nx, y: ny };
        queue.push({ x: nx, y: ny });
      }
    }
    return { x: map.spawn?.x ?? 1, y: map.spawn?.y ?? 1 };
  }

  loadMap(mapId, posOverride = null, { showBanner = true, playBgm = true, save = true } = {}) {
    const resolvedId = this.maps[mapId] ? mapId : 'shamian_pier';
    const map = this.maps[resolvedId];
    if (!map) {
      throw new Error(`[WorldEngine] Unknown map "${mapId}"`);
    }

    this.currentMapId = resolvedId;
    this.map = map;
    this.pathQueue = [];
    this.pendingInteract = null;

    const desiredX = Number.isFinite(posOverride?.x) ? posOverride.x : (map.spawn?.x ?? 5);
    const desiredY = Number.isFinite(posOverride?.y) ? posOverride.y : (map.spawn?.y ?? 5);
    const safePos = this._findWalkableNear(map, desiredX, desiredY);
    const dir = posOverride?.dir || map.spawn?.dir || 'down';

    this.player.x = safePos.x;
    this.player.y = safePos.y;
    this.player.fromX = safePos.x;
    this.player.fromY = safePos.y;
    this.player.renderX = safePos.x;
    this.player.renderY = safePos.y;
    this.player.dir = dir;
    this.player.isMoving = false;
    this.player.moveProgress = 0;
    this.player.frame = 0;

    this.npcs = (map.npcs || []).map((npc, idx) => ({
      ...npc,
      x: npc.x,
      y: npc.y,
      homeX: npc.x,
      homeY: npc.y,
      fromX: npc.x,
      fromY: npc.y,
      renderX: npc.x,
      renderY: npc.y,
      dir: npc.dir || 'down',
      isMoving: false,
      moveProgress: 0,
      moveDuration: 0.28,
      frame: 0,
      patrolIndex: 0,
      patrolTimer: 1.5 + (idx % 4) * 0.65,
      marker: null,
    }));

    this.gameState.setLocation(resolvedId, safePos.x, safePos.y, dir);
    if (save) {
      this.gameState.save();
    }

    if (playBgm && this.audioEngine && map.bgm) {
      this.audioEngine.playBgm(map.bgm);
    }

    if (showBanner) {
      this.onAreaChange(map);
    }
  }

  async warpTo(targetMapId, targetX, targetY, targetDir = 'down', { silent = false } = {}) {
    if (this.isTransitioning || !this.maps[targetMapId]) return;
    this.isTransitioning = true;
    this.pathQueue = [];
    this.pendingInteract = null;

    try {
      if (!silent) {
        this.audioEngine?.playSfx('warp');
      }

      this.transitionAlpha = 1;
      this.onFadeChange(true);

      await new Promise((r) => setTimeout(r, 210));
      this.loadMap(targetMapId, { x: targetX, y: targetY, dir: targetDir }, {
        showBanner: true,
        playBgm: true,
        save: true,
      });
      await new Promise((r) => setTimeout(r, 70));
    } finally {
      this.transitionAlpha = 0;
      this.onFadeChange(false);
      this.isTransitioning = false;
    }
  }

  isTileBlocked(tx, ty, { ignoreNpcId = null, includePlayer = false } = {}) {
    if (!this.map) return true;
    if (tx < 0 || ty < 0 || tx >= this.map.width || ty >= this.map.height) return true;
    if (this.map.solid?.[ty]?.[tx]) return true;

    if (includePlayer) {
      if ((this.player.x === tx && this.player.y === ty) || (this.player.fromX === tx && this.player.fromY === ty)) {
        return true;
      }
    }

    for (const npc of this.npcs) {
      if (ignoreNpcId && npc.id === ignoreNpcId) continue;
      if ((npc.x === tx && npc.y === ty) || (npc.isMoving && npc.fromX === tx && npc.fromY === ty)) {
        return true;
      }
    }

    return false;
  }

  _tryStartPlayerMove(dir) {
    const delta = DIRECTIONS[dir];
    if (!delta) return false;

    this.player.dir = dir;
    const nx = this.player.x + delta.dx;
    const ny = this.player.y + delta.dy;

    if (this.isTileBlocked(nx, ny)) {
      this.player.frame = 0;
      return false;
    }

    this.player.fromX = this.player.x;
    this.player.fromY = this.player.y;
    this.player.x = nx;
    this.player.y = ny;
    this.player.isMoving = true;
    this.player.moveProgress = 0;
    this._stepToggle = !this._stepToggle;
    if (this._stepToggle) {
      this.audioEngine?.playSfx('step');
    }
    return true;
  }

  _checkWarpAt(x, y) {
    if (!this.map?.warps) return false;
    const warp = this.map.warps.find((w) => w.x === x && w.y === y);
    if (!warp) return false;
    this.warpTo(warp.targetMap, warp.targetX, warp.targetY, warp.targetDir || this.player.dir);
    return true;
  }

  update(dtSec, inputDir = null) {
    const dt = Number.isFinite(dtSec) ? Math.min(0.05, Math.max(0, dtSec)) : 0;
    this._timeMs += dt * 1000;

    if (!this.isPaused && !this.isTransitioning) {
      this.gameState.tickPlayTime(dt);
      this._saveTimer += dt;
      if (this._saveTimer >= 30) {
        this._saveTimer = 0;
        this.gameState.save();
      }
    }

    // Update player tile movement interpolation
    if (this.player.isMoving) {
      this.player.moveProgress += dt / this.player.moveDuration;
      if (this.player.moveProgress >= 1) {
        this.player.moveProgress = 1;
        this.player.renderX = this.player.x;
        this.player.renderY = this.player.y;
        this.player.fromX = this.player.x;
        this.player.fromY = this.player.y;
        this.player.isMoving = false;
        this.gameState.playerPos = { x: this.player.x, y: this.player.y, dir: this.player.dir };

        if (this._checkWarpAt(this.player.x, this.player.y)) {
          this.player.frame = 0;
          return;
        }
      } else {
        const t = this.player.moveProgress;
        this.player.renderX = this.player.fromX + (this.player.x - this.player.fromX) * t;
        this.player.renderY = this.player.fromY + (this.player.y - this.player.fromY) * t;
        this.player.frame = t < 0.5 ? (this._stepToggle ? 1 : 2) : 0;
      }
    }

    // Start next step if idle and not paused
    if (!this.player.isMoving && !this.isPaused && !this.isTransitioning) {
      if (inputDir) {
        this.pathQueue = [];
        this.pendingInteract = null;
        this._tryStartPlayerMove(inputDir);
      } else if (this.pathQueue.length > 0) {
        const nextTile = this.pathQueue.shift();
        const dir = dirBetween(this.player.x, this.player.y, nextTile.x, nextTile.y);
        const moved = this._tryStartPlayerMove(dir);
        if (!moved) {
          this.pathQueue = [];
          this.pendingInteract = null;
        }
      } else if (this.pendingInteract) {
        const target = this.pendingInteract;
        this.pendingInteract = null;
        this.player.dir = dirBetween(this.player.x, this.player.y, target.x, target.y);
        this.interact();
      } else {
        this.player.frame = 0;
      }
    } else if (this.isPaused && !this.player.isMoving) {
      this.player.frame = 0;
    }

    // Update NPCs (idle/patrol + quest markers)
    this._updateNpcs(dt);
  }

  _updateNpcs(dt) {
    for (const npc of this.npcs) {
      npc.marker = this.computeNpcMarker(npc);

      if (npc.isMoving) {
        npc.moveProgress += dt / npc.moveDuration;
        if (npc.moveProgress >= 1) {
          npc.moveProgress = 1;
          npc.renderX = npc.x;
          npc.renderY = npc.y;
          npc.fromX = npc.x;
          npc.fromY = npc.y;
          npc.isMoving = false;
          npc.frame = 0;
        } else {
          const t = npc.moveProgress;
          npc.renderX = npc.fromX + (npc.x - npc.fromX) * t;
          npc.renderY = npc.fromY + (npc.y - npc.fromY) * t;
          npc.frame = t < 0.5 ? 1 : 2;
        }
        continue;
      }

      if (this.isPaused || this.isTransitioning) continue;
      if (!npc.patrol || (Array.isArray(npc.patrol) && npc.patrol.length === 0)) continue;

      npc.patrolTimer -= dt;
      if (npc.patrolTimer > 0) continue;
      npc.patrolTimer = 2.0 + Math.random() * 1.6;

      let nextX = npc.x;
      let nextY = npc.y;
      let nextDir = npc.dir;

      if (Array.isArray(npc.patrol)) {
        const step = npc.patrol[npc.patrolIndex % npc.patrol.length];
        npc.patrolIndex = (npc.patrolIndex + 1) % npc.patrol.length;
        if (typeof step === 'string' && DIRECTIONS[step]) {
          nextDir = step;
          nextX = npc.x + DIRECTIONS[step].dx;
          nextY = npc.y + DIRECTIONS[step].dy;
        } else if (step && Number.isFinite(step.x) && Number.isFinite(step.y)) {
          nextDir = dirBetween(npc.x, npc.y, step.x, step.y);
          nextX = npc.x + Math.sign(step.x - npc.x);
          nextY = npc.y + Math.sign(step.y - npc.y);
        }
      } else if (typeof npc.patrol === 'object' && npc.patrol.radius) {
        const dirs = ['up', 'down', 'left', 'right'];
        nextDir = dirs[Math.floor(Math.random() * dirs.length)];
        nextX = npc.x + DIRECTIONS[nextDir].dx;
        nextY = npc.y + DIRECTIONS[nextDir].dy;
        const dist = Math.abs(nextX - npc.homeX) + Math.abs(nextY - npc.homeY);
        if (dist > npc.patrol.radius) {
          nextX = npc.x;
          nextY = npc.y;
        }
      }

      npc.dir = nextDir;
      if (
        (nextX !== npc.x || nextY !== npc.y) &&
        !this.isTileBlocked(nextX, nextY, { ignoreNpcId: npc.id, includePlayer: true })
      ) {
        // Don't let NPCs stand on warps
        const isWarp = this.map.warps?.some((w) => w.x === nextX && w.y === nextY);
        if (!isWarp) {
          npc.fromX = npc.x;
          npc.fromY = npc.y;
          npc.x = nextX;
          npc.y = nextY;
          npc.isMoving = true;
          npc.moveProgress = 0;
        }
      }
    }
  }

  /** Click-to-walk or click-to-interact using BFS pathfinding */
  walkToTile(targetX, targetY) {
    if (this.isPaused || this.isTransitioning || !this.map) return;
    if (targetX < 0 || targetY < 0 || targetX >= this.map.width || targetY >= this.map.height) return;

    const npcAtTarget = this.npcs.find((n) => n.x === targetX && n.y === targetY);
    const signs = this.map.signs || this.map.inspectables || [];
    const signAtTarget = signs.find((s) => s.x === targetX && s.y === targetY);

    // If clicking an adjacent NPC or sign directly, interact right away
    const dist = Math.abs(this.player.x - targetX) + Math.abs(this.player.y - targetY);
    if ((npcAtTarget || signAtTarget) && dist === 1 && !this.player.isMoving) {
      this.player.dir = dirBetween(this.player.x, this.player.y, targetX, targetY);
      this.interact();
      return;
    }

    const goalInteract = Boolean(npcAtTarget || signAtTarget);
    const path = this._findPath(this.player.x, this.player.y, targetX, targetY, goalInteract);
    if (path && path.length > 0) {
      this.pathQueue = path;
      this.pendingInteract = goalInteract ? { x: targetX, y: targetY } : null;
    } else if (goalInteract && dist === 1) {
      this.pendingInteract = { x: targetX, y: targetY };
    }
  }

  _findPath(startX, startY, goalX, goalY, stopAdjacent = false) {
    if (startX === goalX && startY === goalY) return [];
    const maxVisited = 320;
    const queue = [{ x: startX, y: startY }];
    const parent = new Map();
    const startKey = `${startX},${startY}`;
    parent.set(startKey, null);

    let bestKey = null;
    while (queue.length > 0 && parent.size < maxVisited) {
      const cur = queue.shift();
      if (stopAdjacent && Math.abs(cur.x - goalX) + Math.abs(cur.y - goalY) === 1) {
        bestKey = `${cur.x},${cur.y}`;
        break;
      }
      if (!stopAdjacent && cur.x === goalX && cur.y === goalY) {
        bestKey = `${cur.x},${cur.y}`;
        break;
      }

      for (const { dx, dy } of Object.values(DIRECTIONS)) {
        const nx = cur.x + dx;
        const ny = cur.y + dy;
        const key = `${nx},${ny}`;
        if (parent.has(key)) continue;
        if (this.isTileBlocked(nx, ny)) continue;
        parent.set(key, `${cur.x},${cur.y}`);
        queue.push({ x: nx, y: ny });
      }
    }

    if (!bestKey) return null;
    const path = [];
    let cursor = bestKey;
    while (cursor && cursor !== startKey) {
      const [px, py] = cursor.split(',').map(Number);
      path.unshift({ x: px, y: py });
      cursor = parent.get(cursor);
    }
    return path;
  }

  interact() {
    if (this.isPaused || this.isTransitioning || !this.map) return false;

    const delta = DIRECTIONS[this.player.dir] || DIRECTIONS.down;
    const fx = this.player.x + delta.dx;
    const fy = this.player.y + delta.dy;

    const npc = this.npcs.find((n) => n.x === fx && n.y === fy);
    if (npc) {
      npc.dir = OPPOSITE_DIR[this.player.dir] || 'down';
      const branch = this.selectDialogueBranch(npc);
      if (branch && Array.isArray(branch.lines) && branch.lines.length > 0) {
        this.audioEngine?.playSfx('select');
        this.onDialogue({
          npc,
          speaker: npc.name,
          cantoSpeaker: npc.cantoName || npc.name,
          jyutpingSpeaker: npc.jyutpingName || '',
          portrait: npc.style,
          portraitStyle: npc.style,
          character: npc.style,
          lines: branch.lines,
          onComplete: () => {
            this.executeActions(branch.onComplete);
          },
        });
        return true;
      }
    }

    const signs = this.map.signs || this.map.inspectables || [];
    const sign =
      signs.find((s) => s.x === fx && s.y === fy) ||
      signs.find((s) => s.x === this.player.x && s.y === this.player.y);
    if (sign && Array.isArray(sign.lines) && sign.lines.length > 0) {
      this.audioEngine?.playSfx('select');
      this.onDialogue({
        sign,
        speaker: sign.title || 'Notice Board',
        cantoSpeaker: sign.cantoTitle || '告示牌',
        portrait: null,
        portraitStyle: null,
        character: 'narrator',
        lines: sign.lines,
        onComplete: () => {
          this.executeActions(sign.onComplete);
        },
      });
      return true;
    }

    return false;
  }

  evaluateCondition(cond) {
    if (!cond) return true;
    if (typeof cond === 'function') {
      try {
        return Boolean(cond(this.gameState));
      } catch {
        return false;
      }
    }

    const gs = this.gameState;
    const checkList = (val, predicate) => {
      if (Array.isArray(val)) return val.every(predicate);
      return predicate(val);
    };

    if (cond.lessonNotDone !== undefined) {
      if (!checkList(cond.lessonNotDone, (id) => !gs.completedLessons.has(id))) return false;
    }
    if (cond.lessonDone !== undefined) {
      if (!checkList(cond.lessonDone, (id) => gs.completedLessons.has(id))) return false;
    }
    if (cond.allLessonsDone !== undefined) {
      if (!checkList(cond.allLessonsDone, (id) => gs.completedLessons.has(id))) return false;
    }
    if (cond.anyLessonDone !== undefined) {
      const list = Array.isArray(cond.anyLessonDone) ? cond.anyLessonDone : [cond.anyLessonDone];
      if (!list.some((id) => gs.completedLessons.has(id))) return false;
    }
    if (cond.trialDone !== undefined) {
      if (!checkList(cond.trialDone, (id) => gs.completedTrials?.has(id))) return false;
    }
    if (cond.trialNotDone !== undefined) {
      if (!checkList(cond.trialNotDone, (id) => !gs.completedTrials?.has(id))) return false;
    }
    if (cond.hasItem !== undefined) {
      if (!checkList(cond.hasItem, (id) => gs.hasItem(id))) return false;
    }
    if (cond.notHasItem !== undefined) {
      if (!checkList(cond.notHasItem, (id) => !gs.hasItem(id))) return false;
    }
    if (cond.questCompleted !== undefined) {
      if (!checkList(cond.questCompleted, (id) => gs.completedQuests.has(id))) return false;
    }
    if (cond.questNotCompleted !== undefined) {
      if (!checkList(cond.questNotCompleted, (id) => !gs.completedQuests.has(id))) return false;
    }
    if (cond.questActive !== undefined) {
      const currentMain = this.getCurrentQuest ? this.getCurrentQuest(gs) : null;
      const activeId = gs.activeQuestId || currentMain?.id || null;
      if (activeId !== cond.questActive || gs.completedQuests.has(cond.questActive)) {
        return false;
      }
    }
    if (cond.hasStamp !== undefined) {
      if (!checkList(cond.hasStamp, (id) => gs.stamps.has(id))) return false;
    }
    if (cond.notHasStamp !== undefined) {
      if (!checkList(cond.notHasStamp, (id) => !gs.stamps.has(id))) return false;
    }
    if (cond.flagSet !== undefined) {
      if (!checkList(cond.flagSet, (k) => Boolean(gs.getFlag(k)))) return false;
    }
    if (cond.flagNotSet !== undefined) {
      if (!checkList(cond.flagNotSet, (k) => !gs.getFlag(k))) return false;
    }
    if (cond.allFlagsSet !== undefined) {
      if (!checkList(cond.allFlagsSet, (k) => Boolean(gs.getFlag(k)))) return false;
    }
    if (cond.anyFlagSet !== undefined) {
      const list = Array.isArray(cond.anyFlagSet) ? cond.anyFlagSet : [cond.anyFlagSet];
      if (!list.some((k) => Boolean(gs.getFlag(k)))) return false;
    }
    if (cond.wordLearned !== undefined) {
      if (!checkList(cond.wordLearned, (id) => gs.learnedWords.has(id))) return false;
    }
    if (cond.wordNotLearned !== undefined) {
      if (!checkList(cond.wordNotLearned, (id) => !gs.learnedWords.has(id))) return false;
    }
    if (Number.isFinite(cond.minWordsLearned)) {
      if (gs.learnedWords.size < cond.minWordsLearned) return false;
    }
    if (Number.isFinite(cond.maxWordsLearned)) {
      if (gs.learnedWords.size > cond.maxWordsLearned) return false;
    }

    return true;
  }

  selectDialogueBranch(npc) {
    if (!npc || !Array.isArray(npc.dialogues) || npc.dialogues.length === 0) return null;
    for (const branch of npc.dialogues) {
      if (this.evaluateCondition(branch.condition)) {
        return branch;
      }
    }
    return npc.dialogues[npc.dialogues.length - 1];
  }

  computeNpcMarker(npc) {
    const branch = this.selectDialogueBranch(npc);
    if (!branch) return null;

    const actions = [...normalizeActions(branch.onComplete)];
    for (const line of branch.lines || []) {
      if (Array.isArray(line.choices)) {
        for (const ch of line.choices) {
          if (!ch?.isWrong) {
            actions.push(...normalizeActions(ch.action));
          }
        }
      }
    }

    const hasAction = (type) => actions.some((a) => a && a.type === type);

    // 1. Ready for Chop Trial, item delivery, quest turn-in, or Chop Stamp award ('?')
    const chopTrialAct = actions.find(
      (a) => a?.type === 'startChopTrial' && !this.gameState.completedTrials?.has(a.trialId)
    );
    const earnStampAct = actions.find(
      (a) => a?.type === 'earnStamp' && !this.gameState.stamps.has(a.stampId)
    );
    const completeQuestAct = actions.find(
      (a) => a?.type === 'completeQuest' && !this.gameState.completedQuests.has(a.questId)
    );
    const deliveryAct = actions.find(
      (a) => a?.type === 'takeItem' && this.gameState.hasItem(a.itemId)
    );
    if (chopTrialAct || earnStampAct || completeQuestAct || deliveryAct) {
      return '?';
    }

    // 2. Has an uncompleted micro-lesson to teach ('!')
    const lessonAct = actions.find(
      (a) => a?.type === 'startLesson' && !this.gameState.completedLessons.has(a.lessonId)
    );
    if (lessonAct) {
      return '!';
    }

    // 3. Active quest step explicitly targets this NPC on the current map ('!' or '?')
    const currentQuest = this.getCurrentQuest ? this.getCurrentQuest(this.gameState) : null;
    if (currentQuest && !this.gameState.completedQuests.has(currentQuest.id)) {
      const activeStep = this.getCurrentQuestStep
        ? this.getCurrentQuestStep(currentQuest, this.gameState)
        : null;
      if (activeStep && activeStep.targetNpcId === npc.id) {
        return activeStep.marker || (activeStep.isTurnIn ? '?' : '!');
      }
      if (!activeStep && currentQuest.giverNpcId === npc.id) {
        return '!';
      }
    }

    // 4. Offers a new key item not yet owned ('!')
    const giveItemAct = actions.find(
      (a) => a?.type === 'giveItem' && !this.gameState.hasItem(a.itemId)
    );
    if (giveItemAct) {
      return '!';
    }

    // 5. Minigame or Smart Test host ('★' -> rendered as ♪)
    if (hasAction('openMinigame') || hasAction('openSmartTest')) {
      return '★';
    }

    return null;
  }

  executeActions(rawActions) {
    const actions = normalizeActions(rawActions);
    for (const action of actions) {
      if (!action || typeof action !== 'object') continue;
      switch (action.type) {
        case 'learnWords': {
          const added = this.gameState.learnWords(action.wordIds || []);
          if (added.length > 0) {
            this.audioEngine?.playSfx('lesson');
            this.onToast('New Cantonese Unlocked!', `Learned ${added.length} word${added.length > 1 ? 's' : ''}`, '📖');
          }
          break;
        }
        case 'giveItem': {
          const isNew = this.gameState.addItem(action.itemId);
          if (isNew) {
            this.audioEngine?.playSfx('confirm');
          }
          break;
        }
        case 'takeItem': {
          const removed = this.gameState.removeItem(action.itemId);
          if (removed) {
            this.audioEngine?.playSfx('select');
          }
          break;
        }
        case 'setFlag': {
          this.gameState.setFlag(action.key, action.value !== undefined ? action.value : true);
          break;
        }
        case 'startQuest': {
          this.gameState.setActiveQuest(action.questId);
          this.audioEngine?.playSfx('quest');
          break;
        }
        case 'completeQuest': {
          const isNew = this.gameState.completeQuest(action.questId);
          if (isNew) {
            this.audioEngine?.playSfx('quest');
          }
          break;
        }
        case 'earnStamp': {
          const isNew = this.gameState.earnStamp(action.stampId);
          if (isNew) {
            this.audioEngine?.playSfx('stamp');
          }
          break;
        }
        case 'warp': {
          this.warpTo(action.targetMap, action.targetX, action.targetY, action.targetDir || 'down');
          break;
        }
        case 'toast': {
          this.onToast(action.title || 'Notice', action.subtitle || '', action.icon || '💬');
          break;
        }
        case 'startLesson':
        case 'startChopTrial':
        case 'openMinigame':
        case 'openSmartTest':
        case 'openCantoDex':
        case 'openStamps':
        case 'openMap':
        case 'openBag':
        case 'openQuests': {
          this.onAction(action);
          break;
        }
        default:
          this.onAction(action);
      }
    }
  }

  getRenderState() {
    return {
      map: this.map,
      mapId: this.currentMapId,
      player: {
        ...this.player,
        avatar: this.gameState.avatar,
      },
      npcs: this.npcs,
      transitionAlpha: this.transitionAlpha,
      timeMs: this._timeMs,
    };
  }
}
