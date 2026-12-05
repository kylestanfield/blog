import {
  DEFAULT_AVATAR,
  DEFAULT_SETTINGS,
  MAP_IDS,
  SAVE_STORAGE_KEY,
  STAMP_IDS,
  STARTER_ITEM_IDS,
} from '../contracts.js';

const VALID_DIRS = new Set(['up', 'down', 'left', 'right']);
const VALID_HAIR_STYLES = new Set(['short', 'long', 'bun', 'spiky']);
const VALID_JP_MODES = new Set(['always', 'hover', 'hidden']);
const VALID_STUDY_VOICES = new Set(['mix', 'female', 'male']);
const HEX_COLOR_RE = /^#[0-9a-fA-F]{3,8}$/;
const SAFE_ID_RE = /^[a-zA-Z0-9_-]{1,64}$/;

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function isPlainObject(val) {
  return Boolean(val) && typeof val === 'object' && !Array.isArray(val);
}

function isSafeId(val) {
  return typeof val === 'string' && SAFE_ID_RE.test(val.trim());
}

function clampNum(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

function sanitizeColor(val, fallback) {
  return typeof val === 'string' && HEX_COLOR_RE.test(val.trim()) ? val.trim() : fallback;
}

function sanitizeAvatarName(val) {
  if (typeof val !== 'string') return DEFAULT_AVATAR.name;
  // Strip HTML-sensitive chars and control characters to keep plain-text safe everywhere
  const cleaned = val
    .replace(/[<>&"'`\u0000-\u001f\u007f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 24);
  return cleaned || DEFAULT_AVATAR.name;
}

export function sanitizeAvatar(raw = {}) {
  const src = isPlainObject(raw) ? raw : {};
  return {
    name: sanitizeAvatarName(src.name),
    skin: sanitizeColor(src.skin, DEFAULT_AVATAR.skin),
    hairStyle: VALID_HAIR_STYLES.has(src.hairStyle) ? src.hairStyle : DEFAULT_AVATAR.hairStyle,
    hairColor: sanitizeColor(src.hairColor, DEFAULT_AVATAR.hairColor),
    outfitColor: sanitizeColor(src.outfitColor, DEFAULT_AVATAR.outfitColor),
    accentColor: sanitizeColor(src.accentColor, DEFAULT_AVATAR.accentColor),
  };
}

export function sanitizeSettings(raw = {}) {
  const src = isPlainObject(raw) ? raw : {};
  let jpMode = src.jyutpingMode === 'off' ? 'hidden' : src.jyutpingMode;
  if (!VALID_JP_MODES.has(jpMode)) jpMode = DEFAULT_SETTINGS.jyutpingMode;

  const studyVoice = VALID_STUDY_VOICES.has(src.studyVoice)
    ? src.studyVoice
    : DEFAULT_SETTINGS.studyVoice;

  return {
    jyutpingMode: jpMode,
    showEnglishHint: Boolean(src.showEnglishHint),
    studyVoice,
    muted: Boolean(src.muted),
    bgmVol: Number(clampNum(src.bgmVol, 0, 1, DEFAULT_SETTINGS.bgmVol).toFixed(2)),
    sfxVol: Number(clampNum(src.sfxVol, 0, 1, DEFAULT_SETTINGS.sfxVol).toFixed(2)),
    voiceRate: Number(clampNum(src.voiceRate, 0.5, 1.5, DEFAULT_SETTINGS.voiceRate).toFixed(2)),
  };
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

function sanitizeSrsEntry(wordId, raw) {
  const base = defaultSrsEntry(wordId);
  if (!isPlainObject(raw)) return base;
  return {
    wordId,
    ease: Number(clampNum(raw.ease, 1.3, 4.0, base.ease).toFixed(2)),
    interval: Math.max(0, Math.round(clampNum(raw.interval, 0, 3650, base.interval))),
    repetitions: Math.max(0, Math.round(clampNum(raw.repetitions, 0, 10000, base.repetitions))),
    nextReview: Number.isFinite(raw.nextReview) ? raw.nextReview : base.nextReview,
    lastReview: Number.isFinite(raw.lastReview) ? raw.lastReview : null,
    correctCount: Math.max(0, Math.round(clampNum(raw.correctCount, 0, 100000, 0))),
    wrongCount: Math.max(0, Math.round(clampNum(raw.wrongCount, 0, 100000, 0))),
  };
}

/**
 * Fallback SM-2 update used internally so GameState has zero circular dependency on srs.js.
 * Matches standard SM-2 fields used by src/systems/srs.js.
 */
function applySm2(entry, quality) {
  const q = Math.max(0, Math.min(5, Math.round(Number.isFinite(quality) ? quality : 0)));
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
    this.completedTrials = new Set();
    this.inventory = new Set(STARTER_ITEM_IDS);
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
      version: 4,
      savedAt: Date.now(),
      learnedWords: Array.from(this.learnedWords),
      srs: this.srs,
      completedLessons: Array.from(this.completedLessons),
      completedQuests: Array.from(this.completedQuests),
      completedTrials: Array.from(this.completedTrials),
      inventory: Array.from(this.inventory),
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
    if (!isPlainObject(data)) return;

    if (Array.isArray(data.learnedWords)) {
      this.learnedWords = new Set(data.learnedWords.filter(isSafeId).map((s) => s.trim()));
    }
    if (isPlainObject(data.srs)) {
      const cleanSrs = {};
      for (const [wid, entry] of Object.entries(data.srs)) {
        if (isSafeId(wid)) {
          cleanSrs[wid.trim()] = sanitizeSrsEntry(wid.trim(), entry);
        }
      }
      this.srs = cleanSrs;
    }
    if (Array.isArray(data.completedLessons)) {
      this.completedLessons = new Set(data.completedLessons.filter(isSafeId).map((s) => s.trim()));
    }
    if (Array.isArray(data.completedQuests)) {
      this.completedQuests = new Set(data.completedQuests.filter(isSafeId).map((s) => s.trim()));
    }
    if (Array.isArray(data.completedTrials)) {
      this.completedTrials = new Set(data.completedTrials.filter(isSafeId).map((s) => s.trim()));
    }
    if (Array.isArray(data.inventory)) {
      this.inventory = new Set(data.inventory.filter(isSafeId).map((s) => s.trim()));
    }
    if (isSafeId(data.activeQuestId) || data.activeQuestId === null) {
      this.activeQuestId = data.activeQuestId;
    }
    if (isPlainObject(data.questFlags)) {
      this.questFlags = clone(data.questFlags);
    }
    if (Array.isArray(data.stamps)) {
      this.stamps = new Set(data.stamps.filter((id) => STAMP_IDS.includes(id)));
    }
    if (Array.isArray(data.visitedMaps)) {
      this.visitedMaps = new Set(data.visitedMaps.filter((id) => MAP_IDS.includes(id)));
    }
    if (isPlainObject(data.minigameBest)) {
      const cleanBest = {};
      for (const [gid, score] of Object.entries(data.minigameBest)) {
        if (isSafeId(gid) && Number.isFinite(score) && score >= 0) {
          cleanBest[gid.trim()] = Math.round(score);
        }
      }
      this.minigameBest = cleanBest;
    }
    if (isPlainObject(data.settings)) {
      this.settings = sanitizeSettings({ ...DEFAULT_SETTINGS, ...data.settings });
    }
    if (typeof data.currentMap === 'string' && MAP_IDS.includes(data.currentMap)) {
      this.currentMap = data.currentMap;
    }
    this.visitedMaps.add(this.currentMap);

    if (isPlainObject(data.playerPos)) {
      this.playerPos = {
        x: Math.max(0, Math.round(clampNum(data.playerPos.x, 0, 200, 10))),
        y: Math.max(0, Math.round(clampNum(data.playerPos.y, 0, 200, 9))),
        dir: VALID_DIRS.has(data.playerPos.dir) ? data.playerPos.dir : 'down',
      };
    }
    if (isPlainObject(data.avatar)) {
      this.avatar = sanitizeAvatar({ ...DEFAULT_AVATAR, ...data.avatar });
    }
    if (Number.isFinite(data.playTimeSec)) {
      this.playTimeSec = Math.max(0, data.playTimeSec);
    }
    this.savedAt = Number.isFinite(data.savedAt) ? data.savedAt : null;
  }

  hasSave() {
    try {
      const raw = window.localStorage.getItem(this.storageKey);
      if (!raw || raw.trim().length <= 2) return false;
      const parsed = JSON.parse(raw);
      return isPlainObject(parsed);
    } catch {
      return false;
    }
  }

  peekSaveSummary() {
    try {
      const raw = window.localStorage.getItem(this.storageKey);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (!isPlainObject(data)) return null;
      const safeAvatar = sanitizeAvatar(data.avatar);
      const validStamps = Array.isArray(data.stamps)
        ? data.stamps.filter((id) => STAMP_IDS.includes(id))
        : [];
      const currentMap =
        typeof data.currentMap === 'string' && MAP_IDS.includes(data.currentMap)
          ? data.currentMap
          : 'shamian_pier';
      return {
        name: safeAvatar.name,
        avatar: safeAvatar,
        currentMap,
        learnedCount: Array.isArray(data.learnedWords) ? data.learnedWords.length : 0,
        stampCount: validStamps.length,
        lessonCount: Array.isArray(data.completedLessons) ? data.completedLessons.length : 0,
        trialCount: Array.isArray(data.completedTrials) ? data.completedTrials.length : 0,
        itemCount: Array.isArray(data.inventory) ? data.inventory.length : STARTER_ITEM_IDS.length,
        playTimeSec: Number.isFinite(data.playTimeSec) ? Math.max(0, data.playTimeSec) : 0,
        savedAt: Number.isFinite(data.savedAt) ? data.savedAt : null,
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
      if (!isPlainObject(data)) {
        this._initDefaults();
        return false;
      }
      this._hydrate(data);
      this._emit('load', data);
      return true;
    } catch (err) {
      console.warn('[GameState] Failed to load save; using defaults:', err);
      this._initDefaults();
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
    try {
      const parsed = typeof jsonStr === 'string' ? JSON.parse(jsonStr) : jsonStr;
      if (!isPlainObject(parsed)) return false;
      this._hydrate(parsed);
      this.save();
      this._emit('import', parsed);
      return true;
    } catch {
      return false;
    }
  }

  learnWords(ids = []) {
    const list = Array.isArray(ids) ? ids : [ids];
    const newlyLearned = [];
    for (const id of list) {
      if (!isSafeId(id)) continue;
      const cleanId = id.trim();
      if (!this.learnedWords.has(cleanId)) {
        this.learnedWords.add(cleanId);
        newlyLearned.push(cleanId);
      }
      if (!this.srs[cleanId]) {
        this.srs[cleanId] = defaultSrsEntry(cleanId);
      }
    }
    if (newlyLearned.length > 0) {
      this.save();
      this._emit('learnWords', { wordIds: newlyLearned });
    }
    return newlyLearned;
  }

  completeLesson(lessonId, wordIds = []) {
    if (!isSafeId(lessonId)) return false;
    const cleanId = lessonId.trim();
    const isNew = !this.completedLessons.has(cleanId);
    this.completedLessons.add(cleanId);
    const newlyLearned = this.learnWords(wordIds);
    // Give newly completed lesson words an initial boost if still at 0 reps
    for (const id of wordIds) {
      if (this.srs[id] && this.srs[id].repetitions === 0) {
        this.srs[id] = applySm2(this.srs[id], 4);
      }
    }
    this.save();
    this._emit('completeLesson', { lessonId: cleanId, isNew, wordIds, newlyLearned });
    return isNew;
  }

  addItem(itemId) {
    if (!isSafeId(itemId)) return false;
    const cleanId = itemId.trim();
    const isNew = !this.inventory.has(cleanId);
    this.inventory.add(cleanId);
    if (isNew) {
      this.save();
      this._emit('addItem', { itemId: cleanId });
    }
    return isNew;
  }

  removeItem(itemId) {
    if (!isSafeId(itemId)) return false;
    const cleanId = itemId.trim();
    const existed = this.inventory.delete(cleanId);
    if (existed) {
      this.save();
      this._emit('removeItem', { itemId: cleanId });
    }
    return existed;
  }

  hasItem(itemId) {
    return typeof itemId === 'string' && this.inventory.has(itemId);
  }

  completeTrial(trialId, stampId = null) {
    if (!isSafeId(trialId)) return false;
    const cleanId = trialId.trim();
    const isNew = !this.completedTrials.has(cleanId);
    this.completedTrials.add(cleanId);
    let earnedNewStamp = false;
    if (stampId && STAMP_IDS.includes(stampId)) {
      earnedNewStamp = this.earnStamp(stampId);
    }
    this.save();
    this._emit('completeTrial', { trialId: cleanId, isNew, stampId, earnedNewStamp });
    return isNew;
  }

  earnStamp(stampId) {
    if (!stampId || !STAMP_IDS.includes(stampId)) return false;
    const isNew = !this.stamps.has(stampId);
    this.stamps.add(stampId);
    if (isNew) {
      this.save();
      this._emit('earnStamp', { stampId });
    }
    return isNew;
  }

  recordSrsResult(wordId, quality) {
    if (!isSafeId(wordId)) return null;
    const cleanId = wordId.trim();
    if (!this.learnedWords.has(cleanId)) {
      this.learnedWords.add(cleanId);
    }
    const existing = this.srs[cleanId] || defaultSrsEntry(cleanId);
    const updated = applySm2(existing, quality);
    this.srs[cleanId] = updated;
    this.save();
    this._emit('srs', { wordId: cleanId, quality, entry: updated });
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
    if (!isSafeId(questId)) return false;
    const cleanId = questId.trim();
    const isNew = !this.completedQuests.has(cleanId);
    this.completedQuests.add(cleanId);
    if (this.activeQuestId === cleanId) {
      this.activeQuestId = null;
    }
    this.save();
    this._emit('completeQuest', { questId: cleanId, isNew });
    return isNew;
  }

  markMapVisited(mapId) {
    if (!mapId || !MAP_IDS.includes(mapId)) return;
    const isNew = !this.visitedMaps.has(mapId);
    this.visitedMaps.add(mapId);
    if (isNew) {
      this.save();
      this._emit('visitMap', { mapId });
    }
  }

  setLocation(mapId, x, y, dir = 'down') {
    if (MAP_IDS.includes(mapId)) {
      this.currentMap = mapId;
      this.visitedMaps.add(mapId);
    }
    this.playerPos = {
      x: Number.isFinite(x) ? Math.round(x) : this.playerPos.x,
      y: Number.isFinite(y) ? Math.round(y) : this.playerPos.y,
      dir: VALID_DIRS.has(dir) ? dir : 'down',
    };
    this._emit('location', { mapId: this.currentMap, ...this.playerPos });
  }

  recordMinigameScore(gameId, score) {
    if (!isSafeId(gameId) || !Number.isFinite(score) || score < 0) return false;
    const cleanId = gameId.trim();
    const prev = this.minigameBest[cleanId] || 0;
    const rounded = Math.round(score);
    const isBest = rounded > prev;
    if (isBest) {
      this.minigameBest[cleanId] = rounded;
      this.save();
    }
    this._emit('minigameScore', {
      gameId: cleanId,
      score: rounded,
      best: this.minigameBest[cleanId] || rounded,
      isBest,
    });
    return isBest;
  }

  updateSettings(partial = {}) {
    if (!isPlainObject(partial)) return;
    this.settings = sanitizeSettings({ ...this.settings, ...partial });
    this.save();
    this._emit('settings', this.settings);
  }

  updateAvatar(partial = {}) {
    if (!isPlainObject(partial)) return;
    this.avatar = sanitizeAvatar({ ...this.avatar, ...partial });
    this._emit('avatar', this.avatar);
  }

  tickPlayTime(deltaSec) {
    if (Number.isFinite(deltaSec) && deltaSec > 0) {
      this.playTimeSec += deltaSec;
    }
  }
}
