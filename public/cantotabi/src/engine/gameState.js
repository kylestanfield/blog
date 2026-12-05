import {
  DEFAULT_AVATAR,
  DEFAULT_SETTINGS,
  MAP_IDS,
  SAVE_STORAGE_KEY,
  STAMP_IDS,
} from '../contracts.js';

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function defaultSrsEntry(wordId) {
  return {
    wordId,
    ease: 2.5,
    interval: 0,
    repetitions: 0,
    nextReview: Date.now(),
    lastReview: null,
    correctCount: 0,
    wrongCount: 0,
  };
}

/**
 * Fallback SM-2 update used internally so GameState has zero circular dependency on srs.js.
 * Matches standard SM-2 fields used by src/systems/srs.js.
 */
function applySm2(entry, quality) {
  const q = Math.max(0, Math.min(5, Math.round(quality)));
  const now = Date.now();
  const next = {
    ...defaultSrsEntry(entry.wordId),
    ...entry,
    lastReview: now,
  };

  if (q >= 3) {
    next.correctCount = (next.correctCount || 0) + 1;
    if (next.repetitions === 0) {
      next.interval = 1;
    } else if (next.repetitions === 1) {
      next.interval = 3;
    } else {
      next.interval = Math.max(1, Math.round(next.interval * next.ease));
    }
    next.repetitions += 1;
  } else {
    next.wrongCount = (next.wrongCount || 0) + 1;
    next.repetitions = 0;
    next.interval = 0;
  }

  next.ease = Math.max(
    1.3,
    Number((next.ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))).toFixed(2))
  );

  const dayMs = 24 * 60 * 60 * 1000;
  next.nextReview = next.interval > 0 ? now + next.interval * dayMs : now + 60 * 1000;
  return next;
}

export class GameState {
  constructor(storageKey = SAVE_STORAGE_KEY) {
    this.storageKey = storageKey;
    this._listeners = new Set();
    this._initDefaults();
  }

  _initDefaults() {
    this.learnedWords = new Set();
    this.srs = {};
    this.completedLessons = new Set();
    this.completedQuests = new Set();
    this.activeQuestId = null;
    this.questFlags = {};
    this.stamps = new Set();
    this.visitedMaps = new Set(['shamian_pier']);
    this.minigameBest = {};
    this.settings = clone(DEFAULT_SETTINGS);
    this.currentMap = 'shamian_pier';
    this.playerPos = { x: 10, y: 9, dir: 'down' };
    this.avatar = clone(DEFAULT_AVATAR);
    this.playTimeSec = 0;
    this.savedAt = null;
  }

  subscribe(fn) {
    if (typeof fn !== 'function') return () => {};
    this._listeners.add(fn);
    return () => this._listeners.delete(fn);
  }

  _emit(reason = 'change', payload = null) {
    for (const fn of this._listeners) {
      try {
        fn(this, reason, payload);
      } catch (err) {
        console.error('[GameState] subscriber error:', err);
      }
    }
  }

  toJSON() {
    return {
      version: 1,
      savedAt: Date.now(),
      learnedWords: Array.from(this.learnedWords),
      srs: this.srs,
      completedLessons: Array.from(this.completedLessons),
      completedQuests: Array.from(this.completedQuests),
      activeQuestId: this.activeQuestId,
      questFlags: this.questFlags,
      stamps: Array.from(this.stamps),
      visitedMaps: Array.from(this.visitedMaps),
      minigameBest: this.minigameBest,
      settings: this.settings,
      currentMap: this.currentMap,
      playerPos: this.playerPos,
      avatar: this.avatar,
      playTimeSec: Math.floor(this.playTimeSec || 0),
    };
  }

  _hydrate(data) {
    this._initDefaults();
    if (!data || typeof data !== 'object') return;

    if (Array.isArray(data.learnedWords)) {
      this.learnedWords = new Set(data.learnedWords.filter(Boolean));
    }
    if (data.srs && typeof data.srs === 'object') {
      this.srs = clone(data.srs);
    }
    if (Array.isArray(data.completedLessons)) {
      this.completedLessons = new Set(data.completedLessons.filter(Boolean));
    }
    if (Array.isArray(data.completedQuests)) {
      this.completedQuests = new Set(data.completedQuests.filter(Boolean));
    }
    if (typeof data.activeQuestId === 'string' || data.activeQuestId === null) {
      this.activeQuestId = data.activeQuestId;
    }
    if (data.questFlags && typeof data.questFlags === 'object') {
      this.questFlags = clone(data.questFlags);
    }
    if (Array.isArray(data.stamps)) {
      this.stamps = new Set(data.stamps.filter((id) => STAMP_IDS.includes(id) || typeof id === 'string'));
    }
    if (Array.isArray(data.visitedMaps)) {
      this.visitedMaps = new Set(data.visitedMaps.filter(Boolean));
    }
    if (data.minigameBest && typeof data.minigameBest === 'object') {
      this.minigameBest = clone(data.minigameBest);
    }
    if (data.settings && typeof data.settings === 'object') {
      this.settings = { ...clone(DEFAULT_SETTINGS), ...data.settings };
      if (this.settings.jyutpingMode === 'off') {
        this.settings.jyutpingMode = 'hidden';
      }
    }
    if (typeof data.currentMap === 'string' && MAP_IDS.includes(data.currentMap)) {
      this.currentMap = data.currentMap;
    }
    this.visitedMaps.add(this.currentMap);

    if (data.playerPos && typeof data.playerPos === 'object') {
      this.playerPos = {
        x: Number.isFinite(data.playerPos.x) ? data.playerPos.x : 10,
        y: Number.isFinite(data.playerPos.y) ? data.playerPos.y : 9,
        dir: ['up', 'down', 'left', 'right'].includes(data.playerPos.dir)
          ? data.playerPos.dir
          : 'down',
      };
    }
    if (data.avatar && typeof data.avatar === 'object') {
      this.avatar = { ...clone(DEFAULT_AVATAR), ...data.avatar };
    }
    if (Number.isFinite(data.playTimeSec)) {
      this.playTimeSec = Math.max(0, data.playTimeSec);
    }
    this.savedAt = data.savedAt || null;
  }

  hasSave() {
    try {
      const raw = window.localStorage.getItem(this.storageKey);
      return Boolean(raw && raw.trim().length > 2);
    } catch {
      return false;
    }
  }

  peekSaveSummary() {
    try {
      const raw = window.localStorage.getItem(this.storageKey);
      if (!raw) return null;
      const data = JSON.parse(raw);
      return {
        name: data?.avatar?.name || DEFAULT_AVATAR.name,
        avatar: { ...clone(DEFAULT_AVATAR), ...(data?.avatar || {}) },
        currentMap: data?.currentMap || 'shamian_pier',
        learnedCount: Array.isArray(data?.learnedWords) ? data.learnedWords.length : 0,
        stampCount: Array.isArray(data?.stamps) ? data.stamps.length : 0,
        lessonCount: Array.isArray(data?.completedLessons) ? data.completedLessons.length : 0,
        playTimeSec: data?.playTimeSec || 0,
        savedAt: data?.savedAt || null,
      };
    } catch {
      return null;
    }
  }

  save() {
    const snapshot = this.toJSON();
    this.savedAt = snapshot.savedAt;
    try {
      window.localStorage.setItem(this.storageKey, JSON.stringify(snapshot));
      this._emit('save', snapshot);
      return true;
    } catch (err) {
      console.warn('[GameState] Failed to save to localStorage:', err);
      return false;
    }
  }

  load() {
    try {
      const raw = window.localStorage.getItem(this.storageKey);
      if (!raw) return false;
      const data = JSON.parse(raw);
      this._hydrate(data);
      this._emit('load', data);
      return true;
    } catch (err) {
      console.warn('[GameState] Failed to load save:', err);
      return false;
    }
  }

  reset({ clearStorage = true } = {}) {
    this._initDefaults();
    if (clearStorage) {
      try {
        window.localStorage.removeItem(this.storageKey);
      } catch {
        // Ignore storage errors
      }
    }
    this._emit('reset');
  }

  exportSave() {
    return JSON.stringify(this.toJSON(), null, 2);
  }

  importSave(jsonStr) {
    const parsed = typeof jsonStr === 'string' ? JSON.parse(jsonStr) : jsonStr;
    this._hydrate(parsed);
    this.save();
    this._emit('import', parsed);
    return true;
  }

  learnWords(ids = []) {
    const list = Array.isArray(ids) ? ids : [ids];
    const newlyLearned = [];
    for (const id of list) {
      if (!id || typeof id !== 'string') continue;
      if (!this.learnedWords.has(id)) {
        this.learnedWords.add(id);
        newlyLearned.push(id);
      }
      if (!this.srs[id]) {
        this.srs[id] = defaultSrsEntry(id);
      }
    }
    if (newlyLearned.length > 0) {
      this.save();
      this._emit('learnWords', { wordIds: newlyLearned });
    }
    return newlyLearned;
  }

  completeLesson(lessonId, wordIds = []) {
    if (!lessonId) return false;
    const isNew = !this.completedLessons.has(lessonId);
    this.completedLessons.add(lessonId);
    const newlyLearned = this.learnWords(wordIds);
    // Give newly completed lesson words an initial boost if still at 0 reps
    for (const id of wordIds) {
      if (this.srs[id] && this.srs[id].repetitions === 0) {
        this.srs[id] = applySm2(this.srs[id], 4);
      }
    }
    this.save();
    this._emit('completeLesson', { lessonId, isNew, wordIds, newlyLearned });
    return isNew;
  }

  earnStamp(stampId) {
    if (!stampId) return false;
    const isNew = !this.stamps.has(stampId);
    this.stamps.add(stampId);
    if (isNew) {
      this.save();
      this._emit('earnStamp', { stampId });
    }
    return isNew;
  }

  recordSrsResult(wordId, quality) {
    if (!wordId) return null;
    if (!this.learnedWords.has(wordId)) {
      this.learnedWords.add(wordId);
    }
    const existing = this.srs[wordId] || defaultSrsEntry(wordId);
    const updated = applySm2(existing, quality);
    this.srs[wordId] = updated;
    this.save();
    this._emit('srs', { wordId, quality, entry: updated });
    return updated;
  }

  setFlag(key, value = true) {
    if (!key) return;
    this.questFlags[key] = value;
    this.save();
    this._emit('flag', { key, value });
  }

  getFlag(key) {
    return this.questFlags[key];
  }

  setActiveQuest(questId) {
    if (this.activeQuestId === questId) return;
    this.activeQuestId = questId;
    this.save();
    this._emit('activeQuest', { questId });
  }

  completeQuest(questId) {
    if (!questId) return false;
    const isNew = !this.completedQuests.has(questId);
    this.completedQuests.add(questId);
    if (this.activeQuestId === questId) {
      this.activeQuestId = null;
    }
    this.save();
    this._emit('completeQuest', { questId, isNew });
    return isNew;
  }

  markMapVisited(mapId) {
    if (!mapId) return;
    const isNew = !this.visitedMaps.has(mapId);
    this.visitedMaps.add(mapId);
    if (isNew) {
      this.save();
      this._emit('visitMap', { mapId });
    }
  }

  setLocation(mapId, x, y, dir = 'down') {
    this.currentMap = mapId;
    this.playerPos = { x, y, dir };
    this.visitedMaps.add(mapId);
    this._emit('location', { mapId, x, y, dir });
  }

  recordMinigameScore(gameId, score) {
    if (!gameId || !Number.isFinite(score)) return false;
    const prev = this.minigameBest[gameId] || 0;
    const isBest = score > prev;
    if (isBest) {
      this.minigameBest[gameId] = score;
      this.save();
    }
    this._emit('minigameScore', { gameId, score, best: this.minigameBest[gameId] || score, isBest });
    return isBest;
  }

  updateSettings(partial = {}) {
    const normalized = { ...partial };
    if (normalized.jyutpingMode === 'off') {
      normalized.jyutpingMode = 'hidden';
    }
    this.settings = { ...this.settings, ...normalized };
    this.save();
    this._emit('settings', this.settings);
  }

  updateAvatar(partial = {}) {
    this.avatar = { ...this.avatar, ...partial };
    this._emit('avatar', this.avatar);
  }

  tickPlayTime(deltaSec) {
    if (Number.isFinite(deltaSec) && deltaSec > 0) {
      this.playTimeSec += deltaSec;
    }
  }
}
