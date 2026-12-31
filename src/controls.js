import * as THREE from 'three';

const TAP_SLOP = 12;
const TOUCH_LOOK = 2.1;
const PAD_RADIUS = 46;
const CENTRE = new THREE.Vector2();
const SWIPE_MEMORY_MS = 90;

/** Routes mouse and any number of fingers to looking, walking and whatever is within reach. */
export class Controls {
  constructor({ element, player, slicer, kitchen, extinguisher, tongs, thrower, places, pad, reticle }) {
    Object.assign(this, { element, player, slicer, kitchen, extinguisher, tongs, thrower, places, pad, reticle });
    this.pending = null;
    this.fingers = new Map();
    this.knob = pad.firstElementChild;
    this.hovered = null;
    this.mouse = new THREE.Vector2(9, 9);
    if (matchMedia('(pointer: coarse)').matches) this.showPad();

    element.addEventListener('pointerdown', (event) => (event.pointerType === 'mouse' ? this.mouseDown(event) : this.fingerDown(event)));
    addEventListener('pointermove', (event) => (event.pointerType === 'mouse' ? this.mouseMove(event) : this.fingerMove(event)));
    for (const name of ['pointerup', 'pointercancel']) {
      addEventListener(name, (event) => (event.pointerType === 'mouse' ? this.mouseUp() : this.fingerUp(event, name === 'pointerup')));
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

  /** The nearest thing at this screen position that can be tapped (act) or held down on (press), or null. */
  under(pointer) {
    const ray = this.slicer.castFrom(pointer).clone();
    const everything = [this.slicer, this.kitchen, this.extinguisher, this.tongs, ...this.places].flatMap((place) => place.under(ray) ?? []);
    const found = this.extinguisher.held ? everything.filter(({ swings, act, hook, spray }) => spray || hook || (swings && act)) : everything;
    if (found.some(({ drops }) => drops)) return found.filter(({ vessel, act, press }) => !vessel && (act || press)).sort((a, b) => a.distance - b.distance)[0];
    found.sort((a, b) => a.distance - b.distance);
    const nearest = found.some(({ meat }) => meat) ? found.find(({ meat, swings, act }) => meat || (swings && act)) : found[0];
    return nearest?.act || nearest?.press ? nearest : null;
  }

  get working() {
    return this.slicer.pressing || this.kitchen.cutting || this.extinguisher.spraying;
  }

  /** The shaver and the extinguisher do their own work while the button is held. */
  get atWork() {
    const { holding } = this.thrower;
    return Boolean(holding?.tool) && (holding.owner === this.slicer || holding.owner === this.extinguisher);
  }

  aim(pointer) {
    this.slicer.aim.copy(pointer);
    this.kitchen.aim.copy(pointer);
    this.extinguisher.aim.copy(pointer);
  }

  release() {
    this.slicer.release();
    this.kitchen.release();
    this.extinguisher.release();
  }

  /** With something in the hands a tap uses or puts it down, while holding on winds up for a throw. */
  mouseDown(event) {
    if (event.button !== 0 && event.button !== 2) return;
    const pointer = this.locked ? CENTRE : this.toScreen(event);
    if (event.button === 2) {
      if (this.thrower.begin(pointer)) this.pending = { alwaysThrows: true };
      return;
    }
    const target = this.under(pointer);
    if (!target?.press && !this.atWork && this.thrower.begin(pointer)) this.pending = { target };
    else {
      target?.act?.();
      target?.press?.(pointer);
      if (this.locked && !target) this.slicer.press(pointer);
    }
    if (!this.locked) this.element.requestPointerLock()?.catch?.(() => {});
  }

  mouseUp() {
    this.release();
    this.letFly();
  }

  letFly() {
    const { pending, thrower } = this;
    this.pending = null;
    if (!pending) return;
    if (pending.alwaysThrows || !thrower.tapped) thrower.release();
    else {
      thrower.cancel();
      pending.target?.act?.();
    }
  }

  mouseMove(event) {
    this.mouse.copy(this.toScreen(event));
    if (this.pending && !this.locked) this.thrower.pointer.copy(this.mouse);
    if (!this.locked) {
      if (this.working) this.aim(this.mouse);
      else if (event.buttons & 1) this.player.look(-event.movementX, -event.movementY);
      return;
    }
    const care = this.working ? 0.45 : 1;
    this.player.look(event.movementX * care, event.movementY * care);
  }

  showPad() {
    this.pad.hidden = false;
  }

  fingerDown(event) {
    this.showPad();
    event.preventDefault();
    const target = this.under(this.toScreen(event));
    const pressing = target?.press && ![...this.fingers.values()].some(({ role }) => role === 'press');
    const at = this.toScreen(event);
    const alone = !this.pending;
    const gripped = !pressing && alone && this.thrower.grips(this.slicer.castFrom(at).clone());
    this.fingers.set(event.pointerId, { role: pressing ? 'press' : gripped ? 'grip' : 'look', target, x: event.clientX, y: event.clientY, travelled: 0, trail: [] });
    if (pressing) target.press(at);
    else if (alone && !this.atWork && this.thrower.begin(at)) this.pending = { target, finger: event.pointerId };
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
    finger.trail = [...finger.trail, { y: event.clientY, at: event.timeStamp }].filter(({ at }) => event.timeStamp - at < SWIPE_MEMORY_MS);
    if (finger.role === 'press') this.aim(this.toScreen(event));
    else if (finger.role === 'look') this.player.look(-dx * TOUCH_LOOK, -dy * TOUCH_LOOK);
    finger.travelled += Math.hypot(dx, dy);
    finger.x = event.clientX;
    finger.y = event.clientY;
    if (this.pending?.finger === event.pointerId && finger.travelled > TAP_SLOP) {
      this.pending = null;
      this.thrower.cancel();
    }
  }

  fingerUp(event, completed) {
    const finger = this.fingers.get(event.pointerId);
    if (!finger) return;
    this.fingers.delete(event.pointerId);
    if (finger.role === 'walk') {
      this.player.stick.set(0, 0);
      this.knob.style.transform = '';
      this.pad.classList.remove('active');
    } else if (finger.role === 'press') this.release();
    else if (this.pending?.finger === event.pointerId) {
      if (completed) this.letFly();
      this.pending = null;
      this.thrower.cancel();
    } else if (completed && finger.role === 'grip') this.thrower.flick(this.swipe(finger, event));
    else if (completed && finger.travelled < TAP_SLOP) finger.target?.act?.();
  }

  /** How fast a finger was going upwards when it left the screen, in screen heights a second. */
  swipe({ trail }, { clientY, timeStamp }) {
    const [first] = trail;
    return first && timeStamp > first.at ? ((first.y - clientY) / innerHeight / (timeStamp - first.at)) * 1000 : 0;
  }

  update() {
    const { reticle, element } = this;
    if (this.locked) this.aim(CENTRE);
    this.hovered = this.locked ? this.under(CENTRE) : this.fingers.size ? null : this.under(this.mouse);
    reticle.classList.toggle('shown', this.locked);
    reticle.classList.toggle('inviting', this.hovered !== null && !this.hovered.spray && !this.working);
    element.classList.toggle('inviting', this.hovered !== null && !this.hovered.spray);
    return this.hovered;
  }
}
