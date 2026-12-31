const DOWNLOADED = 0.92;
const SPIT_HEIGHT = 260;
const OUTLINE = [[0, 194], [34, 194], [150, 168], [SPIT_HEIGHT, 160]];
const GAP = 14;
const HALF_A_DIGIT = 12;
const SPACING = 2;

function besideMeat(y) {
  const next = Math.max(1, OUTLINE.findIndex(([below]) => below >= y));
  const [[y0, x0], [y1, x1]] = [OUTLINE[next - 1], OUTLINE[next]];
  return x0 + ((x1 - x0) * (y - y0)) / (y1 - y0) + GAP;
}

/** The logo shown while loading: meat stacks up on the spit and a percentage counts along with it. */
export class Splash {
  constructor(element) {
    this.element = element;
    this.unstacked = element.querySelector('.bare');
    this.count = element.querySelector('#count');
    this.parts = [];
    this.show(0);
  }

  /** Loads a file, counting its share by size. */
  async load(loader, url, size) {
    const part = { size, done: 0 };
    this.parts.push(part);
    const loaded = await loader.loadAsync(url, (event) => this.advance(part, Math.min(1, event.loaded / size) * DOWNLOADED));
    this.advance(part, 1);
    return loaded;
  }

  advance(part, done) {
    part.done = Math.max(part.done, done);
    const total = this.parts.reduce((sum, { size }) => sum + size, 0);
    this.show(this.parts.reduce((sum, { size, done }) => sum + size * done, 0) / total);
  }

  show(share) {
    this.unstacked.style.transform = `scaleY(${1 - share})`;
    const top = SPIT_HEIGHT * (1 - share);
    this.count.style.transform = `translate(${besideMeat(top)}px, ${top}px)`;
    const percent = Math.floor(share * 100 + 1e-6);
    if (percent === this.percent) return;
    this.percent = percent;
    this.element.setAttribute('aria-valuenow', percent);
    const glyphs = [...`${percent}%`].map((character) => this.element.querySelector(`#count${character.charCodeAt(0)}`));
    let x = 0;
    this.count.lastElementChild.replaceChildren(...glyphs.map((glyph) => {
      const drawn = glyph.cloneNode();
      drawn.removeAttribute('id');
      drawn.setAttribute('transform', `translate(${x} ${HALF_A_DIGIT})`);
      x += Number(glyph.dataset.advance) + SPACING;
      return drawn;
    }));
  }

  leave() {
    this.element.addEventListener('transitionend', ({ target }) => target === this.element && this.element.remove());
    this.element.classList.add('done');
  }
}
