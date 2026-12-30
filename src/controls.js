import * as THREE from 'three';

const TAP_SLOP = 12;
const TOUCH_LOOK = 2.1;
const PAD_RADIUS = 46;
const CENTRE = new THREE.Vector2();

/** Routes mouse and any number of fingers to looking, walking and the slicer. */
export class Controls {
  constructor({ element, player, slicer, washroom, pad, reticle }) {
    Object.assign(this, { element, player, slicer, washroom, pad, reticle });
    this.fingers = new Map();
    this.knob = pad.firstElementChild;
    this.hovered = null;
    this.mouse = new THREE.Vector2(9, 9);
    if (matchMedia('(pointer: coarse)').matches) this.showPad();

    element.addEventListener('pointerdown', (event) => (event.pointerType === 'mouse' ? this.mouseDown(event) : this.fingerDown(event)));
    addEventListener('pointermove', (event) => (event.pointerType === 'mouse' ? this.mouseMove(event) : this.fingerMove(event)));
    for (const name of ['pointerup', 'pointercancel']) {
      addEventListener(name, (event) => (event.pointerType === 'mouse' ? slicer.release() : this.fingerUp(event, name === 'pointerup')));
    }
    pad.addEventListener('pointerdown', (event) => this.padDown(event));
    for (const name of ['contextmenu', 'gesturestart', 'dblclick']) addEventListener(name, (event) => event.preventDefault());
    element.addEventListener('touchstart', (event) => event.preventDefault(), { passive: false });
  }

  get locked() {
    return document.pointerLockElement === this.element;
  }

  toScreen(event) {
    return new THREE.Vector2((event.clientX / innerWidth) * 2 - 1, 1 - (event.clientY / innerHeight) * 2);
  }

  /** 'tool', 'dock' or 'meat' for the slicer, a washroom target with an act(), or null. */
  under(pointer) {
    return this.slicer.under(pointer) ?? this.washroom.under(this.slicer.castFrom(pointer));
  }

  use(target) {
    if (target === 'tool' || target === 'dock') this.slicer.toggle();
    else target?.act?.();
  }

  mouseDown(event) {
    if (event.button !== 0) return;
    const pointer = this.locked ? CENTRE : this.toScreen(event);
    const target = this.under(pointer);
    this.use(target);
    if (target === 'meat' || (this.locked && !target)) this.slicer.press(pointer);
    if (!this.locked) this.element.requestPointerLock()?.catch?.(() => {});
  }

  mouseMove(event) {
    this.mouse.copy(this.toScreen(event));
    if (!this.locked) {
      if (this.slicer.pressing) this.slicer.aim.copy(this.mouse);
      else if (event.buttons & 1) this.player.look(event.movementX, event.movementY);
      return;
    }
    const care = this.slicer.pressing ? 0.45 : 1;
    this.player.look(event.movementX * care, event.movementY * care);
  }

  showPad() {
    this.pad.hidden = false;
  }

  fingerDown(event) {
    this.showPad();
    event.preventDefault();
    const target = this.under(this.toScreen(event));
    const shaving = target === 'meat' && ![...this.fingers.values()].some(({ role }) => role === 'shave');
    this.fingers.set(event.pointerId, { role: shaving ? 'shave' : 'look', target, x: event.clientX, y: event.clientY, travelled: 0 });
    if (shaving) this.slicer.press(this.toScreen(event));
  }

  padDown(event) {
    event.preventDefault();
    event.stopPropagation();
    const box = this.pad.getBoundingClientRect();
    this.fingers.set(event.pointerId, { role: 'walk', x: box.left + box.width / 2, y: box.top + box.height / 2 });
    this.pad.classList.add('active');
    this.fingerMove(event);
  }

  fingerMove(event) {
    const finger = this.fingers.get(event.pointerId);
    if (!finger) return;
    const dx = event.clientX - finger.x;
    const dy = event.clientY - finger.y;
    if (finger.role === 'walk') {
      const length = Math.hypot(dx, dy);
      const limit = Math.min(1, PAD_RADIUS / (length || 1));
      this.knob.style.transform = `translate(${dx * limit}px, ${dy * limit}px)`;
      const strength = Math.max(0, Math.min(1, (length / PAD_RADIUS - 0.12) / 0.88));
      this.player.stick.set((dx / (length || 1)) * strength, (-dy / (length || 1)) * strength);
      return;
    }
    if (finger.role === 'shave') this.slicer.aim.copy(this.toScreen(event));
    else this.player.look(dx * TOUCH_LOOK, dy * TOUCH_LOOK);
    finger.travelled += Math.hypot(dx, dy);
    finger.x = event.clientX;
    finger.y = event.clientY;
  }

  fingerUp(event, completed) {
    const finger = this.fingers.get(event.pointerId);
    if (!finger) return;
    this.fingers.delete(event.pointerId);
    if (finger.role === 'walk') {
      this.player.stick.set(0, 0);
      this.knob.style.transform = '';
      this.pad.classList.remove('active');
    } else if (finger.role === 'shave') this.slicer.release();
    else if (completed && finger.travelled < TAP_SLOP) this.use(finger.target);
  }

  update() {
    const { slicer, reticle, element } = this;
    if (this.locked) slicer.aim.copy(CENTRE);
    this.hovered = this.locked ? this.under(CENTRE) : this.fingers.size ? null : this.under(this.mouse);
    reticle.classList.toggle('shown', this.locked);
    reticle.classList.toggle('inviting', this.hovered !== null && !slicer.pressing);
    element.classList.toggle('inviting', this.hovered !== null);
    return this.hovered;
  }
}
