function noiseBuffer(context, seconds, shape = () => Math.random() * 2 - 1) {
  const buffer = context.createBuffer(1, context.sampleRate * seconds, context.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = shape(i / context.sampleRate);
  return buffer;
}

function sizzle() {
  let crackle = 0;
  return () => {
    if (Math.random() < 0.0009) crackle = 0.4 + Math.random() * 0.6;
    crackle *= 0.985;
    return (Math.random() * 2 - 1) * (0.10 + crackle);
  };
}

export class Ambience {
  start() {
    if (this.context) return;
    const context = (this.context = new AudioContext());
    this.master = context.createGain();
    this.master.gain.setValueAtTime(0, context.currentTime);
    this.master.gain.linearRampToValueAtTime(0.75, context.currentTime + 2.5);
    this.master.connect(context.destination);
    this.white = noiseBuffer(context, 3);

    for (const x of [3.33, 4.11]) this.hum([x, 0.4, -7], x === 3.33 ? 50 : 49.4);
    this.loop(noiseBuffer(context, 4, sizzle()), [0.4, 1.3, -1.3], 'highpass', 2600, 0.30);
    this.oil = this.loop(noiseBuffer(context, 5, sizzle()), [0.4, 1.0, -3.05], 'bandpass', 3800, 0.20);
    this.loop(this.white, [0.5, 2.3, -2.2], 'lowpass', 420, 0.10);
    this.loop(this.white, [2, 1.5, 1.5], 'lowpass', 130, 0.35);
  }

  panner([x, y, z]) {
    const panner = new PannerNode(this.context, {
      panningModel: 'HRTF', distanceModel: 'inverse', refDistance: 0.8, rolloffFactor: 1.4, positionX: x, positionY: y, positionZ: z,
    });
    panner.connect(this.master);
    return panner;
  }

  loop(buffer, position, type, frequency, volume) {
    const source = new AudioBufferSourceNode(this.context, { buffer, loop: true });
    const filter = new BiquadFilterNode(this.context, { type, frequency, Q: 0.6 });
    const gain = new GainNode(this.context, { gain: volume });
    source.connect(filter).connect(gain).connect(this.panner(position));
    source.start();
    return gain;
  }

  frying(amount) {
    this.oil?.gain.setTargetAtTime(0.012 + 0.24 * amount, this.context.currentTime, 0.12);
  }

  hum(position, base) {
    const panner = this.panner(position);
    for (const [harmonic, volume] of [[1, 0.05], [2, 0.06], [4, 0.014], [6, 0.006]]) {
      const oscillator = new OscillatorNode(this.context, { frequency: base * harmonic });
      oscillator.connect(new GainNode(this.context, { gain: volume })).connect(panner);
      oscillator.start();
    }
  }

  motor(running, cutting) {
    if (!this.context) return;
    if (!this.drive) {
      const gain = new GainNode(this.context, { gain: 0 });
      const tone = new BiquadFilterNode(this.context, { type: 'lowpass', frequency: 1500, Q: 0.8 });
      this.whine = [147, 294.6, 589].map((frequency, i) => {
        const oscillator = new OscillatorNode(this.context, { type: i ? 'triangle' : 'sawtooth', frequency });
        oscillator.connect(new GainNode(this.context, { gain: [0.10, 0.07, 0.025][i] })).connect(tone);
        oscillator.start();
        return { oscillator, frequency };
      });
      tone.connect(gain).connect(this.master);
      const wet = new GainNode(this.context, { gain: 0 });
      const rasp = new AudioBufferSourceNode(this.context, { buffer: this.white, loop: true });
      rasp.connect(new BiquadFilterNode(this.context, { type: 'bandpass', frequency: 2100, Q: 0.7 })).connect(wet).connect(this.master);
      rasp.start();
      this.drive = { gain, wet };
    }
    const now = this.context.currentTime;
    this.drive.gain.gain.setTargetAtTime(running ? 0.42 : 0, now, running ? 0.05 : 0.12);
    this.drive.wet.gain.setTargetAtTime(cutting ? 0.075 : 0, now, 0.06);
    for (const { oscillator, frequency } of this.whine) oscillator.frequency.setTargetAtTime(frequency * (running ? (cutting ? 0.9 : 1) : 0.4), now, 0.12);
  }

  burst(position, { type, from, to, volume, attack, hold, release, Q = 0.7 }) {
    const { context } = this;
    const now = context.currentTime;
    const source = new AudioBufferSourceNode(context, { buffer: this.white, loop: true, loopEnd: 3 });
    const filter = new BiquadFilterNode(context, { type, frequency: from, Q });
    filter.frequency.linearRampToValueAtTime(to, now + attack + hold + release);
    const gain = new GainNode(context, { gain: 0 });
    gain.gain.linearRampToValueAtTime(volume, now + attack);
    gain.gain.setValueAtTime(volume, now + attack + hold);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + attack + hold + release);
    source.connect(filter).connect(gain).connect(this.panner(position.toArray()));
    source.start(now, Math.random() * 2);
    source.stop(now + attack + hold + release + 0.05);
  }

  flush(position) {
    if (!this.context) return;
    this.burst(position, { type: 'lowpass', from: 2600, to: 700, volume: 0.85, attack: 0.18, hold: 2.4, release: 1.9 });
    this.burst(position, { type: 'bandpass', from: 900, to: 260, volume: 0.9, attack: 1.2, hold: 1.3, release: 1.2, Q: 2.5 });
    this.burst(position, { type: 'highpass', from: 2400, to: 3600, volume: 0.10, attack: 3.2, hold: 2.6, release: 2.0 });
  }

  door(position, opening) {
    if (!this.context) return;
    if (opening) this.latch(position);
    this.burst(position, { type: 'bandpass', from: opening ? 420 : 560, to: opening ? 640 : 380, volume: 0.10, attack: 0.2, hold: 0.25, release: 0.4, Q: 9 });
  }

  faucet(name, position, running) {
    if (!this.context) return;
    this.held(name, position, 'bandpass', 1900, 0.5).setTargetAtTime(running ? 0.30 : 0, this.context.currentTime, running ? 0.10 : 0.05);
  }

  /** Water drumming on sheet steel. */
  steelSink(position, running) {
    if (!this.context) return;
    this.faucet('sink', position, running);
    this.held('drumming', position, 'bandpass', 620, 3).setTargetAtTime(running ? 0.34 : 0, this.context.currentTime, running ? 0.10 : 0.05);
  }

  clink(position, volume) {
    if (!this.context) return;
    this.burst(position, { type: 'bandpass', from: 2900, to: 2300, volume: 0.42 * volume, attack: 0.002, hold: 0.004, release: 0.07, Q: 8 });
    this.pat(position, volume);
  }

  /** A looping noise that is only heard while its level is raised. */
  held(name, position, type, frequency, Q = 0.7) {
    this.loops ??= {};
    if (!this.loops[name]) {
      const source = new AudioBufferSourceNode(this.context, { buffer: this.white, loop: true });
      const gain = new GainNode(this.context, { gain: 0 });
      source.connect(new BiquadFilterNode(this.context, { type, frequency, Q })).connect(gain).connect(this.panner(position.toArray()));
      source.start();
      this.loops[name] = gain.gain;
    }
    return this.loops[name];
  }

  sawing(position, pace) {
    if (!this.context || (!pace && !this.loops?.saw)) return;
    this.held('saw', position, 'bandpass', 2700, 0.9).setTargetAtTime(pace * 0.34, this.context.currentTime, 0.018);
  }

  spray(position, amount) {
    if (!this.context || (amount < 0.01 && !this.loops?.spray)) return;
    const now = this.context.currentTime;
    this.held('spray', position, 'highpass', 1500, 0.4).setTargetAtTime(amount * 0.42, now, 0.03);
    this.held('gust', position, 'bandpass', 520, 0.6).setTargetAtTime(amount * 0.75, now, 0.05);
  }

  tick(position) {
    if (!this.context) return;
    this.burst(position, { type: 'bandpass', from: 3400, to: 2600, volume: 0.16, attack: 0.001, hold: 0.002, release: 0.028, Q: 7 });
  }

  button(position) {
    if (!this.context) return;
    this.burst(position, { type: 'bandpass', from: 1500, to: 900, volume: 0.6, attack: 0.002, hold: 0.008, release: 0.06, Q: 3 });
    this.burst(position, { type: 'lowpass', from: 500, to: 180, volume: 0.6, attack: 0.05, hold: 0.02, release: 0.12 });
  }

  squirt(position) {
    if (!this.context) return;
    this.burst(position, { type: 'bandpass', from: 700, to: 1900, volume: 0.30, attack: 0.05, hold: 0.06, release: 0.12, Q: 3 });
    this.burst(position, { type: 'lowpass', from: 700, to: 300, volume: 0.35, attack: 0.004, hold: 0.01, release: 0.07 });
  }

  /** Wet meat landing on something hard, or in water. */
  splat(position, wet) {
    if (!this.context) return;
    this.burst(position, { type: 'lowpass', from: 900, to: 260, volume: 0.5, attack: 0.004, hold: 0.014, release: 0.10 });
    if (wet) this.burst(position, { type: 'bandpass', from: 420, to: 1300, volume: 0.45, attack: 0.02, hold: 0.03, release: 0.16, Q: 4 });
  }

  sizzle(position) {
    if (!this.context) return;
    this.burst(position, { type: 'highpass', from: 3800, to: 5200, volume: 0.30, attack: 0.03, hold: 0.7, release: 1.8 });
  }

  neon(position, on) {
    if (!this.context) return;
    this.button(position);
    if (on) for (let i = 0; i < 3; i++) setTimeout(() => this.burst(position, { type: 'bandpass', from: 2400, to: 1700, volume: 0.10, attack: 0.002, hold: 0.03, release: 0.05, Q: 5 }), [80, 400, 620][i]);
  }

  /** A can cracking, a bottle being unscrewed or foil being peeled. */
  open(position, kind) {
    if (!this.context) return;
    if (kind === 'can') {
      this.burst(position, { type: 'bandpass', from: 3200, to: 1500, volume: 0.9, attack: 0.001, hold: 0.008, release: 0.035, Q: 2 });
      this.burst(position, { type: 'highpass', from: 5200, to: 3600, volume: 0.42, attack: 0.012, hold: 0.09, release: 0.55 });
    } else if (kind === 'bottle') {
      this.burst(position, { type: 'bandpass', from: 2100, to: 2600, volume: 0.30, attack: 0.004, hold: 0.02, release: 0.06, Q: 3 });
      this.burst(position, { type: 'highpass', from: 4200, to: 6200, volume: 0.32, attack: 0.05, hold: 0.25, release: 0.70 });
    } else for (let i = 0; i < 6; i++) setTimeout(() => this.burst(position, { type: 'highpass', from: 2600 + Math.random() * 1800, to: 3800, volume: 0.16, attack: 0.003, hold: 0.02, release: 0.05 }), i * 110 + Math.random() * 50);
  }

  unseal(position) {
    if (!this.context) return;
    this.burst(position, { type: 'bandpass', from: 380, to: 900, volume: 0.5, attack: 0.012, hold: 0.04, release: 0.16, Q: 1.2 });
    this.burst(position, { type: 'lowpass', from: 300, to: 120, volume: 0.6, attack: 0.004, hold: 0.02, release: 0.12 });
  }

  thud(position) {
    if (!this.context) return;
    this.burst(position, { type: 'lowpass', from: 480, to: 120, volume: 1.0, attack: 0.004, hold: 0.02, release: 0.15 });
    this.burst(position, { type: 'bandpass', from: 1700, to: 1300, volume: 0.45, attack: 0.002, hold: 0.01, release: 0.12, Q: 6 });
  }

  pat(position, volume) {
    if (!this.context) return;
    this.burst(position, { type: 'lowpass', from: 520, to: 200, volume: 0.45 * volume, attack: 0.008, hold: 0.012, release: 0.09 });
  }

  ding(position) {
    if (!this.context) return;
    const now = this.context.currentTime;
    const panner = this.panner(position.toArray());
    for (const [frequency, volume, seconds] of [[2093, 0.34, 1.5], [5640, 0.10, 0.5], [4190, 0.07, 0.9]]) {
      const oscillator = new OscillatorNode(this.context, { frequency });
      const gain = new GainNode(this.context, { gain: volume });
      gain.gain.exponentialRampToValueAtTime(0.0004, now + seconds);
      oscillator.connect(gain).connect(panner);
      oscillator.start(now);
      oscillator.stop(now + seconds);
    }
  }

  latch(position) {
    if (!this.context) return;
    this.burst(position, { type: 'lowpass', from: 420, to: 160, volume: 1.1, attack: 0.004, hold: 0.012, release: 0.13 });
    this.burst(position, { type: 'bandpass', from: 2300, to: 1700, volume: 0.35, attack: 0.002, hold: 0.006, release: 0.05, Q: 4 });
  }

  clack() {
    if (!this.context) return;
    const now = this.context.currentTime;
    for (const [frequency, volume] of [[1900, 0.10], [3130, 0.06], [640, 0.12]]) {
      const oscillator = new OscillatorNode(this.context, { frequency });
      const gain = new GainNode(this.context, { gain: volume });
      gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.11);
      oscillator.connect(gain).connect(this.master);
      oscillator.start(now);
      oscillator.stop(now + 0.12);
    }
  }

  step(running) {
    if (!this.context) return;
    const now = this.context.currentTime;
    const source = new AudioBufferSourceNode(this.context, { buffer: this.white, playbackRate: 0.8 + Math.random() * 0.3 });
    const filter = new BiquadFilterNode(this.context, { type: 'lowpass', frequency: 420 + Math.random() * 260 });
    const gain = new GainNode(this.context, { gain: 0 });
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(running ? 0.24 : 0.14, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.13);
    source.connect(filter).connect(gain).connect(this.master);
    source.start(now, Math.random() * 2, 0.2);
  }

  follow(camera) {
    if (!this.context) return;
    const { listener } = this.context;
    const e = camera.matrixWorld.elements;
    if (listener.positionX) {
      [listener.positionX.value, listener.positionY.value, listener.positionZ.value] = [e[12], e[13], e[14]];
      [listener.forwardX.value, listener.forwardY.value, listener.forwardZ.value] = [-e[8], -e[9], -e[10]];
    } else {
      listener.setPosition(e[12], e[13], e[14]);
      listener.setOrientation(-e[8], -e[9], -e[10], 0, 1, 0);
    }
  }
}
