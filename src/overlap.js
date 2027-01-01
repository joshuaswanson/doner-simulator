const CELL = 0.014;
const LAYER = 0.015;
const DARKEST = 0.85;
const MOST = -Math.log(1 - DARKEST);

const key = (x, y, z) => (x & 1023) * 1048576 + (y & 1023) * 1024 + (z & 1023);

/** Keeps soft shadows that lie over each other from adding up to black: however many overlap, together they approach but never pass `DARKEST`. */
export class Overlap {
  constructor() {
    this.density = new Map();
    this.cast = new Map();
  }

  /** Spreads a shadow's density over the cells it covers, or takes it away again. */
  spread({ x, y, z, reach, density }, sign) {
    const wide = Math.ceil(reach / CELL);
    const [column, layer, row] = [Math.round(x / CELL), Math.round(y / LAYER), Math.round(z / CELL)];
    for (let i = -wide; i <= wide; i++) {
      for (let k = -wide; k <= wide; k++) {
        const fade = 1 - Math.hypot((column + i) * CELL - x, (row + k) * CELL - z) / reach;
        if (fade <= 0) continue;
        for (let j = -1; j <= 1; j++) {
          const cell = key(column + i, layer + j, row + k);
          this.density.set(cell, (this.density.get(cell) ?? 0) + sign * density * fade * (j ? 0.5 : 1));
        }
      }
    }
  }

  set(id, { x, y, z }, reach, strength) {
    this.remove(id);
    const shadow = { x, y, z, reach, density: -Math.log(1 - strength) };
    this.cast.set(id, shadow);
    this.spread(shadow, 1);
  }

  remove(id) {
    const shadow = this.cast.get(id);
    if (!shadow) return;
    this.spread(shadow, -1);
    this.cast.delete(id);
  }

  /** Writes how strongly each shadow may be drawn given what it shares its place with. */
  share(strengths) {
    for (const [id, { x, y, z, density }] of this.cast) {
      const together = Math.max(density, this.density.get(key(Math.round(x / CELL), Math.round(y / LAYER), Math.round(z / CELL))) ?? 0);
      const allowed = MOST * (1 - Math.exp(-together / MOST));
      strengths.setX(id, 1 - Math.exp((-density * allowed) / Math.max(together, 1e-6)));
    }
    strengths.needsUpdate = true;
  }
}
