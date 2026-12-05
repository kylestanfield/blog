import { GameState } from './engine/gameState.js';
import { InputManager } from './engine/input.js';
import { WorldEngine } from './engine/worldEngine.js';
import { WorldRenderer } from './graphics/renderer.js';
import { MAPS } from './data/maps.js';
import { LESSONS_BY_ID } from './data/lessons.js';
import { GRAMMAR_BY_ID } from './data/grammar.js';
import { CHOP_STAMPS_BY_ID, QUESTS_BY_ID, getCurrentMainQuest } from './data/quests.js';
import { VOCAB_BY_ID } from './data/vocab.js';
import { audioEngine } from './audio/audioEngine.js';
import { mountTitleScreen } from './ui/titleScreen.js';
import { createHud } from './ui/hud.js';
import { createDialogueBox } from './ui/dialogueBox.js';
import { openLessonModal } from './ui/lessonModal.js';
import { openCantoDexModal } from './ui/cantoDex.js';
import { openSmartTestModal } from './ui/smartTest.js';
import {
  openMapModal,
  openSettingsModal,
  openStampsModal,
} from './ui/stampMapModal.js';
import { openMinigameModal } from './ui/minigames.js';

function initApp() {
  const canvas = document.getElementById('game-canvas');
  const stageFadeEl = document.getElementById('stage-fade');
  const titleRoot = document.getElementById('title-root');
  const hudRoot = document.getElementById('hud-root');
  const dialogueRoot = document.getElementById('dialogue-root');
  const modalRoot = document.getElementById('modal-root');

  const gameState = new GameState();
  if (gameState.hasSave()) {
    gameState.load();
  }

  audioEngine.init();
  audioEngine.setMuted(Boolean(gameState.settings.muted));
  audioEngine.setStudyVoice?.(gameState.settings.studyVoice || 'mix');
  audioEngine.setVolumes({
    bgm: gameState.settings.bgmVol,
    sfx: gameState.settings.sfxVol,
    voiceRate: gameState.settings.voiceRate,
  });

  const renderer = new WorldRenderer(canvas);

  let mode = 'title'; // 'title' | 'playing'
  let activeModal = null; // { name, close }
  let hud = null;
  let dialogueBox = null;
  let titleHandle = null;

  function isWorldBlocked() {
    if (mode !== 'playing') return true;
    if (activeModal) return true;
    if (dialogueBox?.isOpen?.()) return true;
    return false;
  }

  function syncPauseState() {
    worldEngine.setPaused(isWorldBlocked());
  }

  function closeActiveModal() {
    if (!activeModal) return;
    const prev = activeModal;
    activeModal = null;
    try {
      prev.close?.();
    } catch (err) {
      console.error('[main] Error closing modal:', err);
    }
    modalRoot.innerHTML = '';
    syncPauseState();
    hud?.update?.();
  }

  function handleAction(action) {
    if (!action || typeof action !== 'object') return;
    switch (action.type) {
      case 'startLesson': {
        const lesson = LESSONS_BY_ID[action.lessonId];
        if (!lesson) {
          console.warn('[main] Unknown lessonId:', action.lessonId);
          return;
        }
        openModal('lesson', { lesson });
        break;
      }
      case 'openMinigame': {
        openModal('minigames', { gameId: action.gameId || null });
        break;
      }
      case 'openSmartTest': {
        openModal('smartTest', { focusWordIds: action.focusWordIds || null });
        break;
      }
      case 'openCantoDex': {
        openModal('cantoDex', { initialWordId: action.wordId || null });
        break;
      }
      case 'openMap': {
        openModal('map');
        break;
      }
      case 'openStamps': {
        openModal('stamps');
        break;
      }
      default:
        break;
    }
  }

  const worldEngine = new WorldEngine({
    gameState,
    maps: MAPS,
    audioEngine,
    getCurrentQuest: getCurrentMainQuest,
    onDialogue(payload) {
      if (!dialogueBox) return;
      input.clearMovement();
      hud?.hideAreaBanner?.();
      worldEngine.setPaused(true);
      dialogueBox.open({
        ...payload,
        onFinish: () => {
          payload.onComplete?.();
          syncPauseState();
          hud?.update?.();
        },
      });
    },
    onAction(action) {
      handleAction(action);
    },
    onAreaChange(map) {
      hud?.showAreaBanner?.(map);
      hud?.update?.();
    },
    onToast(title, subtitle, icon) {
      hud?.showToast?.(title, subtitle, icon);
    },
    onFadeChange(active) {
      if (stageFadeEl) {
        stageFadeEl.classList.toggle('active', Boolean(active));
      }
    },
  });

  function openModal(name, opts = {}) {
    if (mode !== 'playing') return;
    hud?.hideAreaBanner?.();
    if (dialogueBox?.isOpen?.()) {
      dialogueBox.close();
    }
    closeActiveModal();

    const onClose = () => {
      activeModal = null;
      modalRoot.innerHTML = '';
      syncPauseState();
      hud?.update?.();
    };

    let handle = null;
    if (name === 'cantoDex') {
      handle = openCantoDexModal(modalRoot, {
        gameState,
        audioEngine,
        initialWordId: opts.initialWordId || null,
        initialTab: opts.initialTab || 'vocab',
        onPracticeWord: (wordId) => {
          openModal('smartTest', { focusWordIds: [wordId] });
        },
        onPracticeGrammar: (chapter = null, grammarId = null) => {
          openModal('smartTest', { mode: 'grammar', chapter, grammarId });
        },
        onClose,
      });
    } else if (name === 'smartTest') {
      handle = openSmartTestModal(modalRoot, {
        gameState,
        audioEngine,
        focusWordIds: opts.focusWordIds || null,
        mode: opts.mode || null,
        chapter: opts.chapter ?? null,
        grammarId: opts.grammarId || null,
        completedLessons: gameState.completedLessons,
        onClose,
      });
    } else if (name === 'map') {
      handle = openMapModal(modalRoot, {
        gameState,
        maps: MAPS,
        onFastTravel: (mapId) => {
          const targetMap = MAPS[mapId];
          if (!targetMap) return;
          closeActiveModal();
          worldEngine.warpTo(
            mapId,
            targetMap.spawn?.x ?? 5,
            targetMap.spawn?.y ?? 5,
            targetMap.spawn?.dir || 'down'
          );
        },
        onClose,
      });
    } else if (name === 'stamps') {
      handle = openStampsModal(modalRoot, {
        gameState,
        onClose,
      });
    } else if (name === 'settings') {
      handle = openSettingsModal(modalRoot, {
        gameState,
        audioEngine,
        onResetGame: () => {
          closeActiveModal();
          gameState.reset({ clearStorage: true });
          showTitleScreen();
        },
        onClose,
      });
    } else if (name === 'minigames') {
      audioEngine.playBgm('minigame');
      handle = openMinigameModal(modalRoot, {
        gameId: opts.gameId || null,
        gameState,
        audioEngine,
        onClose: () => {
          onClose();
          if (worldEngine.map?.bgm) {
            audioEngine.playBgm(worldEngine.map.bgm);
          }
        },
      });
    } else if (name === 'lesson') {
      handle = openLessonModal(modalRoot, {
        lesson: opts.lesson,
        gameState,
        audioEngine,
        onComplete: (lesson) => {
          const wordIds = lesson?.wordIds || [];
          const isNew = gameState.completeLesson(lesson.id, wordIds);
          if (isNew) {
            audioEngine.playSfx('quest');
            hud?.showToast?.(
              `Lesson Complete: ${lesson.cantoTitle || lesson.title}`,
              `${wordIds.length} Cantonese words added to your world!`,
              '🎓'
            );
          }
          onClose();
        },
        onClose,
      });
    } else {
      return;
    }

    activeModal = {
      name,
      close: typeof handle === 'function' ? handle : handle?.close,
    };
    syncPauseState();
  }

  const input = new InputManager({
    canvas,
    isBlocked: isWorldBlocked,
    onInteract() {
      worldEngine.interact();
    },
    onShortcut(key) {
      if (key === 'escape') {
        if (activeModal) {
          audioEngine.playSfx('cancel');
          closeActiveModal();
        } else if (dialogueBox?.isOpen?.()) {
          audioEngine.playSfx('cancel');
          dialogueBox.close();
          syncPauseState();
        }
        return;
      }
      if (mode !== 'playing' || activeModal || dialogueBox?.isOpen?.()) return;
      audioEngine.playSfx('select');
      openModal(key);
    },
    onCanvasClick(clientX, clientY) {
      if (isWorldBlocked()) return;
      const tile = renderer.screenToTile(clientX, clientY, worldEngine.getRenderState());
      if (tile) {
        worldEngine.walkToTile(tile.x, tile.y);
      }
    },
  });

  dialogueBox = createDialogueBox(dialogueRoot, {
    gameState,
    audioEngine,
    onWordInspect(wordId) {
      if (dialogueBox?.isOpen?.()) {
        dialogueBox.close();
      }
      openModal('cantoDex', { initialWordId: wordId });
    },
    onAction(action) {
      worldEngine.executeActions(action);
      syncPauseState();
      hud?.update?.();
    },
    onClose() {
      syncPauseState();
      hud?.update?.();
    },
  });

  hud = createHud(hudRoot, {
    gameState,
    audioEngine,
    maps: MAPS,
    onOpenModal(modalName) {
      audioEngine.playSfx('select');
      openModal(modalName);
    },
    onMoveInput(dir) {
      input.setVirtualDirection(dir);
    },
    onActionInput() {
      input.triggerAction();
    },
  });

  gameState.subscribe((_state, reason, payload) => {
    if (reason === 'settings' || reason === 'load' || reason === 'reset') {
      audioEngine.setMuted(Boolean(gameState.settings.muted));
      audioEngine.setStudyVoice?.(gameState.settings.studyVoice || 'mix');
      audioEngine.setVolumes({
        bgm: gameState.settings.bgmVol,
        sfx: gameState.settings.sfxVol,
        voiceRate: gameState.settings.voiceRate,
      });
    }
    if (reason === 'earnStamp' && payload?.stampId) {
      const stamp = CHOP_STAMPS_BY_ID[payload.stampId];
      if (stamp) {
        hud?.showToast?.(`Chop Stamp: ${stamp.cantoName}`, stamp.englishName || stamp.name || '', '🏮');
      }
    }
    if (reason === 'completeQuest' && payload?.questId && payload.isNew) {
      const quest = QUESTS_BY_ID[payload.questId];
      if (quest) {
        hud?.showToast?.(`Quest Cleared: ${quest.cantoTitle}`, quest.title, '✨');
      }
    }
    hud?.update?.();
  });

  function startPlaying({ isNewGame = false, avatar = null } = {}) {
    if (isNewGame) {
      const preservedSettings = { ...gameState.settings };
      gameState.reset({ clearStorage: true });
      gameState.settings = preservedSettings;
      if (avatar) {
        gameState.updateAvatar(avatar);
      }
      gameState.save();
    } else {
      gameState.load();
    }

    titleHandle?.unmount?.();
    titleHandle = null;
    titleRoot.innerHTML = '';
    titleRoot.style.display = 'none';

    mode = 'playing';
    hud?.setVisible?.(true);

    worldEngine.loadMap(gameState.currentMap, gameState.playerPos, {
      showBanner: true,
      playBgm: true,
      save: true,
    });
    syncPauseState();
    hud?.update?.();
  }

  function showTitleScreen() {
    mode = 'title';
    closeActiveModal();
    dialogueBox?.close?.();
    hud?.setVisible?.(false);
    worldEngine.setPaused(true);
    titleRoot.style.display = '';
    titleRoot.innerHTML = '';
    titleHandle = mountTitleScreen(titleRoot, {
      gameState,
      renderer,
      audioEngine,
      onStartGame: startPlaying,
    });
  }

  // Responsive canvas sizing
  function resizeCanvas() {
    const stage = canvas.parentElement;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(240, Math.floor(rect.width));
    const height = Math.max(200, Math.floor(rect.height));
    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    }
  }

  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('orientationchange', () => setTimeout(resizeCanvas, 80));
  window.visualViewport?.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Main game loop (clamps dt to avoid jumps after tab sleep or iOS backgrounding)
  let lastTs = performance.now();
  function frame(ts) {
    const rawDt = (ts - lastTs) / 1000;
    const dt = Number.isFinite(rawDt) && rawDt > 0 ? Math.min(0.05, rawDt) : 0;
    lastTs = ts;

    if (mode === 'playing') {
      const moveDir = input.getMoveDirection();
      worldEngine.update(dt, moveDir);
      renderer.render(worldEngine.getRenderState(), ts);
    }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // Show title screen on boot
  showTitleScreen();

  // Read-only & test helper handle for QA/verifier
  window.__CANTOTABI__ = {
    gameState,
    worldEngine,
    renderer,
    audioEngine,
    maps: MAPS,
    vocab: VOCAB_BY_ID,
    grammar: GRAMMAR_BY_ID,
    lessons: LESSONS_BY_ID,
    quests: QUESTS_BY_ID,
    stamps: CHOP_STAMPS_BY_ID,
    getMode: () => mode,
    getActiveModal: () => activeModal?.name || null,
    isDialogueOpen: () => Boolean(dialogueBox?.isOpen?.()),
    teleport(mapId, x, y, dir = 'down') {
      worldEngine.loadMap(mapId, { x, y, dir }, { showBanner: true, playBgm: true, save: true });
      hud?.update?.();
    },
    interact() {
      return worldEngine.interact();
    },
    openModal(name, opts) {
      openModal(name, opts);
    },
    closeModal() {
      closeActiveModal();
    },
    startGame(opts) {
      startPlaying(opts);
    },
  };
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp, { once: true });
} else {
  initApp();
}
