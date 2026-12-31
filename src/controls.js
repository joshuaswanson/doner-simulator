import * as THREE from 'three';

const TAP_SLOP = 12;
const TOUCH_LOOK = 2.1;
const PAD_RADIUS = 46;
const CENTRE = new THREE.Vector2();
const THROWS_TO_LEARN = 3;

const nearest = (targets) => [...targets].sort((a, b) => a.distance - b.distance)[0];

/** Routes keys, mouse and any number of fingers to looking, walking and whatever is within reach. */
export class Controls {
  constructor({ element, player, slicer, kitchen, drinks, extinguisher, tongs, tools, thrower, places, pad, reticle, keys, buttons }) {
    Object.assign(this, { element, player, slicer, kitchen, drinks, extinguisher, tongs, tools, thrower, places, pad, reticle, keys, buttons });
    this.fingers = new Map();
    this.knob = pad.firstElementChild;
    this.hovered = null;
    this.usingButton = false;
    this.thrown = 0;
    this.mouse = new THREE.Vector2(9, 9);
    if (matchMedia('(pointer: coarse)').matches) this.showPad();

    element.addEventListener('pointerdown', (event) => (event.pointerType === 'mouse' ? this.mouseDown(event) : this.fingerDown(event)));
    addEventListener('pointermove', (event) => (event.pointerType === 'mouse' ? this.mouseMove(event) : this.fingerMove(event)));
    for (const name of ['pointerup', 'pointercancel']) {
      addEventListener(name, (event) => (event.pointerType === 'mouse' ? this.mouseUp(event) : this.fingerUp(event, name === 'pointerup')));
    }
    addEventListener('keydown', (event) => this.keyDown(event));
    addEventListener('keyup', (event) => event.code === 'KeyG' && this.letFly());
    addEventListener('blur', () => this.stop());
    pad.addEventListener('pointerdown', (event) => this.padDown(event));
    for (const button of buttons.children) this.wire(button);
    for (const name of ['contextmenu', 'gesturestart', 'dblclick']) addEventListener(name, (event) => event.preventDefault());
    element.addEventListener('touchstart', (event) => event.preventDefault(), { passive: false });
  }

  get locked() {
    return document.pointerLockElement === this.element;
  }

  get pointer() {
    return this.locked ? CENTRE : this.mouse;
  }

  get tool() {
    return this.tools.find(({ held }) => held);
  }

  get working() {
    return this.slicer.pressing || this.kitchen.cutting || this.extinguisher.spraying;
  }

  toScreen(event) {
    return new THREE.Vector2((event.clientX / innerWidth) * 2 - 1, 1 - (event.clientY / innerHeight) * 2);
  }

  /** What can be done at this screen position: with the hands (act) and with the tool in them (use). */
  under(pointer) {
    const ray = this.slicer.castFrom(pointer).clone();
    const found = [this.slicer, this.kitchen, this.extinguisher, this.tongs, ...this.places].flatMap((place) => place.under(ray) ?? []);
    return { act: this.actable(found), use: this.usable(found) };
  }

  actable(found) {
    const { holding } = this.thrower;
    const near = found.filter(({ spray, meat }) => !spray && (!meat || holding?.meat));
    const otherHand = near.filter(({ meat, vessel, act }) => act && !vessel && !meat);
    if (near.some(({ drops }) => drops)) return nearest(otherHand);
    const bread = holding?.meat && nearest(otherHand.filter(({ puts, loaf, over }) => puts || (loaf && over)));
    if (bread) return bread;
    const first = near.some(({ meat }) => meat) ? nearest(near.filter(({ meat, swings, act }) => meat || (swings && act))) : nearest(near);
    return first?.act ? first : null;
  }

  usable(found) {
    if (!this.tool) return null;
    const spray = found.find((target) => target.spray);
    if (spray) return spray;
    const near = found.filter(({ drops, vessel }) => !drops && !vessel);
    const first = near.some(({ meat }) => meat) ? nearest(near.filter(({ meat, swings, act }) => meat || (swings && act))) : nearest(near);
    const { filling } = this.tongs;
    if (filling && !first?.bin && !first?.loaf) return filling;
    return first && (first.press || first.meat || (first.bin && this.tongs.clump.length)) ? first : null;
  }

  /** Works the tool in the hand on whatever is there. */
  use(pointer) {
    const { use } = this.under(pointer);
    if (use?.press) use.press(pointer);
    else if (use) use.act();
    else if (this.slicer.held) this.slicer.press(pointer);
  }

  /** Puts down what is in the hands, or lets it drop where nothing is in reach. */
  putDown() {
    const { act } = this.under(CENTRE);
    if (act?.puts || act?.drops || act?.meat) act.act();
    else if (this.thrower.begin(CENTRE)) this.thrower.release();
  }

  aim(pointer) {
    this.slicer.aim.copy(pointer);
    this.kitchen.aim.copy(pointer);
    this.extinguisher.aim.copy(pointer);
  }

  release() {
    this.usingButton = false;
    this.slicer.release();
    this.kitchen.release();
    this.extinguisher.release();
  }

  letFly() {
    if (!this.thrower.drawing) return;
    const { hand } = this.drinks;
    if (this.byClick && this.thrower.tapped && hand && !hand.opened) {
      this.thrower.cancel();
      this.drinks.open(hand);
      return;
    }
    if (!this.byClick) this.thrown++;
    this.thrower.release();
  }

  windUp(pointer, byClick = false) {
    if (this.thrower.drawing || !this.thrower.begin(pointer)) return;
    this.byClick = byClick;
  }

  stop() {
    this.release();
    this.thrower.cancel();
  }

  keyDown(event) {
    if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.code === 'KeyE') this.under(this.pointer).act?.act();
    if (event.code === 'KeyG') this.windUp(this.pointer);
  }

  mouseDown(event) {
    if (event.button !== 0) return;
    const pointer = this.locked ? CENTRE : this.toScreen(event);
    if (this.tool) this.use(pointer);
    else if (this.thrower.holding) this.windUp(pointer, true);
    else this.under(pointer).act?.act();
    if (!this.locked) this.element.requestPointerLock()?.catch?.(() => {});
  }

  mouseUp(event) {
    if (event.button !== 0) return;
    this.release();
    if (this.byClick) this.letFly();
  }

  mouseMove(event) {
    this.mouse.copy(this.toScreen(event));
    if (this.thrower.drawing && !this.locked) this.thrower.pointer.copy(this.mouse);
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

  /** The round buttons beside the right thumb work towards the middle of the screen. */
  wire(button) {
    const [press, lift] = {
      use: [() => { this.usingButton = true; this.use(CENTRE); }, () => this.release()],
      throw: [() => this.windUp(CENTRE), () => this.letFly()],
      put: [() => this.putDown(), () => {}],
    }[button.name];
    button.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      button.classList.add('active');
      press();
    });
    button.addEventListener('lostpointercapture', () => {
      button.classList.remove('active');
      lift();
    });
  }

  fingerDown(event) {
    this.showPad();
    event.preventDefault();
    const at = this.toScreen(event);
    const { act, use } = this.under(at);
    const pressing = use?.press && !use.spray && ![...this.fingers.values()].some(({ role }) => role === 'press');
    this.fingers.set(event.pointerId, { role: pressing ? 'press' : 'look', target: use?.meat && !act?.swings ? use : act, x: event.clientX, y: event.clientY, travelled: 0 });
    if (pressing) use.press(at);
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
    if (finger.role === 'press') this.aim(this.toScreen(event));
    else this.player.look(-dx * TOUCH_LOOK, -dy * TOUCH_LOOK);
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
    } else if (finger.role === 'press') this.release();
    else if (completed && finger.travelled < TAP_SLOP) finger.target?.act?.();
  }

  update() {
    const { reticle, element, keys, buttons, pad, tool, locked } = this;
    const touching = !pad.hidden && !locked;
    if (locked || this.usingButton) this.aim(CENTRE);
    const holding = Boolean(this.thrower.holding);
    const idle = !locked && this.fingers.size;
    const { act, use } = idle ? {} : this.under(locked || touching ? CENTRE : this.mouse);
    const working = use && !use.spray;
    this.hovered = touching ? null : (working ? use : act) ?? null;
    const inviting = Boolean(this.hovered) && !this.working;
    reticle.classList.toggle('shown', locked || (touching && holding));
    reticle.classList.toggle('inviting', inviting);
    element.classList.toggle('inviting', inviting);
    keys.act.classList.toggle('shown', locked && Boolean(act) && !this.working);
    keys.throw.classList.toggle('shown', locked && holding && this.thrown < THROWS_TO_LEARN);
    buttons.hidden = !touching || !holding;
    buttons.dataset.tool = tool ? ['shaver', 'knife', 'extinguisher', 'tongs'][this.tools.indexOf(tool)] : '';
    return this.hovered;
  }
}
