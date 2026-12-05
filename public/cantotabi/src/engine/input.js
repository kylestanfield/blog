// Unified Keyboard, Mouse/Touch Click-to-Walk & Virtual D-Pad Input Controller

const KEY_TO_DIR = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  KeyW: 'up',
  KeyS: 'down',
  KeyA: 'left',
  KeyD: 'right',
};

const INTERACT_KEYS = new Set(['Space', 'Enter', 'KeyE']);

export class InputManager {
  constructor({
    canvas,
    isBlocked = () => false,
    onInteract = () => {},
    onShortcut = () => {},
    onCanvasClick = () => {},
  } = {}) {
    this.canvas = canvas;
    this.isBlocked = isBlocked;
    this.onInteract = onInteract;
    this.onShortcut = onShortcut;
    this.onCanvasClick = onCanvasClick;

    this._dirStack = [];
    this._virtualDir = null;
    this._lastCanvasTapMs = 0;
    this._destroyed = false;

    this._onKeyDown = this._handleKeyDown.bind(this);
    this._onKeyUp = this._handleKeyUp.bind(this);
    this._onBlur = this._handleBlur.bind(this);
    this._onVisibilityChange = this._handleVisibilityChange.bind(this);
    this._onTouchEnd = this._handleTouchEnd.bind(this);
    this._onTouchCancel = this._handleTouchCancel.bind(this);
    this._onPointerCancel = this._handlePointerCancel.bind(this);
    this._onPointerDown = this._handlePointerDown.bind(this);

    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('blur', this._onBlur);
    window.addEventListener('touchend', this._onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', this._onTouchCancel, { passive: true });
    window.addEventListener('pointercancel', this._onPointerCancel, { passive: true });
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this._onVisibilityChange);
    }
    if (this.canvas) {
      this.canvas.addEventListener('pointerdown', this._onPointerDown);
    }
  }

  _isTextInputFocused(target) {
    if (!target) return false;
    const tag = target.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
  }

  _handleKeyDown(e) {
    if (this._destroyed) return;
    if (this._isTextInputFocused(e.target)) {
      if (e.code === 'Escape') {
        e.target.blur();
        this.onShortcut('escape');
      }
      return;
    }

    if (e.code === 'Escape') {
      e.preventDefault();
      this.clearMovement();
      this.onShortcut('escape');
      return;
    }

    // If a modal, title screen, or dialogue is open, pause world movement
    if (this.isBlocked()) {
      this.clearMovement();
      return;
    }

    const dir = KEY_TO_DIR[e.code];
    if (dir && !e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      this._pushDir(dir);
      return;
    }

    if (INTERACT_KEYS.has(e.code) && !e.repeat) {
      e.preventDefault();
      this.onInteract();
      return;
    }

    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;

    // Non-conflicting menu shortcuts (WASD reserved for movement; Shift+D/S also supported)
    if (e.code === 'KeyM') {
      e.preventDefault();
      this.clearMovement();
      this.onShortcut('map');
    } else if (e.code === 'KeyT') {
      e.preventDefault();
      this.clearMovement();
      this.onShortcut('smartTest');
    } else if (e.code === 'KeyG') {
      e.preventDefault();
      this.clearMovement();
      this.onShortcut('minigames');
    } else if (e.code === 'KeyI') {
      e.preventDefault();
      this.clearMovement();
      this.onShortcut('bag');
    } else if (e.code === 'KeyJ') {
      e.preventDefault();
      this.clearMovement();
      this.onShortcut('quests');
    } else if (e.code === 'KeyC' || (e.code === 'KeyD' && e.shiftKey)) {
      e.preventDefault();
      this.clearMovement();
      this.onShortcut('cantoDex');
    } else if (e.code === 'KeyB' || e.code === 'KeyP' || (e.code === 'KeyS' && e.shiftKey)) {
      e.preventDefault();
      this.clearMovement();
      this.onShortcut('stamps');
    }
  }

  _handleKeyUp(e) {
    const dir = KEY_TO_DIR[e.code];
    if (dir) {
      this._removeDir(dir);
    }
  }

  _handleBlur() {
    this.clearMovement();
  }

  _handleVisibilityChange() {
    if (typeof document !== 'undefined' && document.hidden) {
      this.clearMovement();
    }
  }

  _handleTouchEnd(e) {
    // Only release virtual direction when all touches have lifted (preserves D-Pad + A multi-touch)
    if (!e?.touches || e.touches.length === 0) {
      this._virtualDir = null;
    }
  }

  _handleTouchCancel() {
    this._virtualDir = null;
  }

  _handlePointerCancel() {
    this._virtualDir = null;
  }

  _handlePointerDown(e) {
    if (this._destroyed || this.isBlocked()) return;
    if (e.isPrimary === false) return;
    if (e.pointerType === 'mouse' && e.button !== undefined && e.button !== 0) return;
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (now - this._lastCanvasTapMs < 60) return;
    this._lastCanvasTapMs = now;
    this.onCanvasClick(e.clientX, e.clientY);
  }

  _pushDir(dir) {
    const idx = this._dirStack.indexOf(dir);
    if (idx !== -1) this._dirStack.splice(idx, 1);
    this._dirStack.push(dir);
  }

  _removeDir(dir) {
    const idx = this._dirStack.indexOf(dir);
    if (idx !== -1) this._dirStack.splice(idx, 1);
  }

  /** Hook for on-screen virtual D-Pad (pass 'up'|'down'|'left'|'right' or null on release) */
  setVirtualDirection(dir) {
    this._virtualDir = dir || null;
  }

  /** Hook for on-screen virtual A / Interact button */
  triggerAction() {
    if (!this.isBlocked()) {
      this.onInteract();
    }
  }

  getMoveDirection() {
    if (this.isBlocked()) return null;
    if (this._virtualDir) return this._virtualDir;
    if (this._dirStack.length === 0) return null;
    return this._dirStack[this._dirStack.length - 1];
  }

  clearMovement() {
    this._dirStack.length = 0;
    this._virtualDir = null;
  }

  destroy() {
    this._destroyed = true;
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    window.removeEventListener('blur', this._onBlur);
    window.removeEventListener('touchend', this._onTouchEnd);
    window.removeEventListener('touchcancel', this._onTouchCancel);
    window.removeEventListener('pointercancel', this._onPointerCancel);
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this._onVisibilityChange);
    }
    if (this.canvas) {
      this.canvas.removeEventListener('pointerdown', this._onPointerDown);
    }
  }
}
