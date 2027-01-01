const DOWNLOADED = 0.92;
const CATCH_UP = 4;
const LONGEST_STEP = 1 / 30;
const ARRIVED = 0.0005;

/** The logo shown while loading: meat stacks up on the spit while a percentage counts beside it. */
export class Splash {
  constructor(element, atOnce = Infinity) {
    this.element = element;
    this.vacant = atOnce;
    this.waiting = [];
    this.unstacked = element.querySelector('.bare');
    this.slots = [...element.querySelectorAll('#count > path')];
    this.parts = [];
    this.loaded = 0;
    this.shown = 0;
    this.show();
    this.then = performance.now();
    requestAnimationFrame(this.tick);
  }

  /** Loads a file, counting its share by size. */
  async load(loader, url, size) {
    const part = { size, done: 0 };
    this.parts.push(part);
    if (this.vacant > 0) this.vacant--;
    else await new Promise((start) => this.waiting.push(start));
    const loaded = await loader.loadAsync(url, (event) => this.advance(part, Math.min(1, event.loaded / size) * DOWNLOADED));
    this.advance(part, 1);
    const next = this.waiting.shift();
    if (next) next();
    else this.vacant++;
    return loaded;
  }

  advance(part, done) {
    part.done = Math.max(part.done, done);
    const total = this.parts.reduce((sum, { size }) => sum + size, 0);
    this.loaded = Math.max(this.loaded, this.parts.reduce((sum, { size, done }) => sum + size * done, 0) / total);
  }

  tick = (now) => {
    const step = Math.min((now - this.then) / 1000, LONGEST_STEP);
    this.then = now;
    this.shown += (this.loaded - this.shown) * (1 - Math.exp(-CATCH_UP * step));
    if (this.loaded - this.shown < ARRIVED) this.shown = this.loaded;
    this.show();
    if (this.element.isConnected) requestAnimationFrame(this.tick);
  };

  show() {
    this.unstacked.style.transform = `scaleY(${1 - this.shown})`;
    const percent = Math.floor(this.shown * 100 + 1e-6);
    if (percent === this.percent) return;
    this.percent = percent;
    this.element.setAttribute('aria-valuenow', percent);
    [...`${percent}%`.padStart(this.slots.length)].forEach((character, i) => {
      const glyph = this.element.querySelector(`#count${character.charCodeAt(0)}`);
      this.slots[i].setAttribute('d', glyph?.getAttribute('d') ?? '');
    });
  }

  leave() {
    this.loaded = this.shown = 1;
    this.show();
    this.element.addEventListener('transitionend', ({ target }) => target === this.element && this.element.remove());
    this.element.classList.add('done');
  }
}
