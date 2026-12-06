// Synthesised sound for Gull Rock: no audio files, everything is built
// with the Web Audio API at run time. Short effects for clicks, pickups,
// doors and the lamp; a quiet wind bed that loops under the game.

export class SoundBank {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.windNodes = null;
  }

  // The context is created on the first user gesture, so browsers allow it.
  ensure() {
    if (!this.ctx) {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (!Ctor) return null;
      this.ctx = new Ctor();
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    return this.ctx;
  }

  setEnabled(on) {
    this.enabled = on;
    if (on) {
      this.ensure();
      this.startWind();
    } else {
      this.stopWind();
    }
  }

  // A short tone with a soft attack and a quick fall.
  tone(freq, dur, type, vol, when = 0, slideTo = null) {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const t0 = ctx.currentTime + when;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo !== null) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  // Filtered noise, for wind, creaks and the strike of flint.
  noise(dur, filterFreq, vol, when = 0, type = 'bandpass') {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const t0 = ctx.currentTime + when;
    const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = filterFreq;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(vol, t0);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start(t0);
    src.stop(t0 + dur + 0.05);
  }

  click() { this.tone(660, 0.07, 'triangle', 0.12); }
  pickup() {
    this.tone(523, 0.12, 'sine', 0.16);
    this.tone(784, 0.18, 'sine', 0.16, 0.09);
    this.tone(1047, 0.22, 'sine', 0.12, 0.18);
  }
  talk() { this.tone(392, 0.1, 'triangle', 0.1); this.tone(330, 0.12, 'triangle', 0.08, 0.08); }
  creak() { this.noise(0.7, 220, 0.2, 0, 'lowpass'); this.tone(90, 0.6, 'sawtooth', 0.05, 0, 60); }
  unlock() {
    this.tone(1200, 0.05, 'square', 0.08);
    this.tone(900, 0.05, 'square', 0.08, 0.12);
    this.tone(1500, 0.07, 'square', 0.08, 0.26);
  }
  page() { this.noise(0.25, 1800, 0.12, 0, 'highpass'); }
  strike() {
    this.noise(0.12, 3200, 0.3, 0, 'highpass');
    this.tone(1800, 0.09, 'square', 0.06);
  }
  ignite() {
    this.strike();
    this.noise(0.9, 900, 0.18, 0.12, 'lowpass');
    this.tone(220, 1.1, 'sine', 0.12, 0.15, 440);
    this.tone(330, 1.0, 'sine', 0.08, 0.3, 660);
  }
  wrong() { this.tone(220, 0.16, 'square', 0.07); this.tone(180, 0.2, 'square', 0.06, 0.12); }
  // A soft chime when the objective changes, so the player hears progress.
  objective() { this.tone(880, 0.25, 'sine', 0.1); this.tone(1175, 0.35, 'sine', 0.08, 0.14); }
  win() {
    const notes = [523, 659, 784, 1047];
    notes.forEach((n, i) => this.tone(n, 0.5, 'sine', 0.14, i * 0.16));
    this.tone(1319, 0.9, 'sine', 0.1, 0.68);
  }

  // A quiet looping wind bed: two detuned noise loops through a low filter.
  startWind() {
    if (!this.enabled || this.windNodes) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const len = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    const gain = ctx.createGain();
    gain.gain.value = 0.05;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.09;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.02;
    lfo.connect(lfoGain).connect(gain.gain);
    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start();
    lfo.start();
    this.windNodes = { src, lfo, gain };
  }

  stopWind() {
    if (!this.windNodes) return;
    try {
      this.windNodes.src.stop();
      this.windNodes.lfo.stop();
      this.windNodes.gain.disconnect();
    } catch {
      // Already stopped; nothing to clean up.
    }
    this.windNodes = null;
  }
}
