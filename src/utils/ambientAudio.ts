// Procedural Lo-Fi Ambient Study Music & Rain Focus Engine (Web Audio API)
// Zero external MP3 dependencies; plays smoothly alongside AI chapter narrations.

export type SoundscapePreset = 'lofi' | 'focus-pad';

class AmbientStudyEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseSource: AudioBufferSourceNode | null = null;
  private chordTimer: number | null = null;
  private isPlaying = false;
  private volume = 0.28;
  private preset: SoundscapePreset = 'lofi';
  private chordIndex = 0;

  // Warm lo-fi Rhodes chord progression: Fmaj7 -> Em7 -> Dm7 -> Cmaj7
  private readonly lofiChords: number[][] = [
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [164.81, 196.0, 246.94, 293.66], // Em7
    [146.83, 174.61, 220.0, 261.63], // Dm7
    [130.81, 164.81, 196.0, 246.94], // Cmaj7
  ];

  public start(volumeLevel = 0.28, preset: SoundscapePreset = 'lofi') {
    if (this.isPlaying) {
      this.stop();
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.volume = volumeLevel;
    this.preset = preset;
    this.chordIndex = 0;

    const master = this.ctx.createGain();
    master.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(
      Math.max(0.005, this.volume * 0.26),
      this.ctx.currentTime + 0.9
    );
    master.connect(this.ctx.destination);
    this.masterGain = master;

    // Gentle vinyl / soft rain filtered texture
    const bufferSize = this.ctx.sampleRate * 3;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.963 * b1 + white * 0.2965164;
      b2 = 0.57 * b2 + white * 1.0526913;
      // Occasional soft lo-fi vinyl dust click when in lofi mode
      const dust =
        preset === 'lofi' && Math.random() < 0.00035 ? (Math.random() - 0.5) * 0.14 : 0;
      output[i] = (b0 + b1 + b2 + white * 0.1848) * 0.028 + dust;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const noiseFilter = this.ctx.createBiquadFilter();
    noiseFilter.type = 'lowpass';
    noiseFilter.frequency.setValueAtTime(preset === 'lofi' ? 950 : 620, this.ctx.currentTime);

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(preset === 'lofi' ? 0.22 : 0.3, this.ctx.currentTime);

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(master);
    noise.start();
    this.noiseSource = noise;

    if (preset === 'lofi') {
      this.triggerLofiBar();
      this.chordTimer = window.setInterval(() => {
        this.triggerLofiBar();
      }, 3520); // ~68 BPM 4-beat bar
    } else {
      this.triggerFocusPad();
      this.chordTimer = window.setInterval(() => {
        this.triggerFocusPad();
      }, 6000);
    }

    this.isPlaying = true;
  }

  private triggerLofiBar() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const chord = this.lofiChords[this.chordIndex % this.lofiChords.length];
    this.chordIndex += 1;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(760, now);
    filter.connect(this.masterGain);

    // Warm electric-piano chord swell
    chord.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      // Subtle lo-fi tape detune
      osc.frequency.setValueAtTime(freq * (1 + (idx % 2 === 0 ? 0.0018 : -0.0015)), now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.24 : 0.11, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 3.4);

      osc.connect(gain);
      gain.connect(filter);
      osc.start(now);
      osc.stop(now + 3.45);
    });

    // Subtle muted lo-fi kick on beats 1 & 3 (0s and 1.76s)
    [0, 1.76].forEach((offset) => {
      if (!this.ctx || !this.masterGain) return;
      const kickOsc = this.ctx.createOscillator();
      const kickGain = this.ctx.createGain();
      kickOsc.type = 'sine';
      kickOsc.frequency.setValueAtTime(105, now + offset);
      kickOsc.frequency.exponentialRampToValueAtTime(42, now + offset + 0.14);

      kickGain.gain.setValueAtTime(0.001, now + offset);
      kickGain.gain.linearRampToValueAtTime(0.18, now + offset + 0.015);
      kickGain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.22);

      kickOsc.connect(kickGain);
      kickGain.connect(this.masterGain);
      kickOsc.start(now + offset);
      kickOsc.stop(now + offset + 0.24);
    });
  }

  private triggerFocusPad() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const freqs = [130.81, 196.0, 261.63];

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(430, now);
    filter.connect(this.masterGain);

    freqs.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.25 : 0.1, now + 1.5);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 5.9);

      osc.connect(gain);
      gain.connect(filter);
      osc.start(now);
      osc.stop(now + 6.0);
    });
  }

  public setPreset(preset: SoundscapePreset) {
    if (this.preset === preset) return;
    this.preset = preset;
    if (this.isPlaying) {
      this.start(this.volume, preset);
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.min(1, Math.max(0, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        Math.max(0.001, this.volume * 0.26),
        this.ctx.currentTime,
        0.08
      );
    }
  }

  public stop() {
    if (this.chordTimer !== null) {
      window.clearInterval(this.chordTimer);
      this.chordTimer = null;
    }
    if (this.ctx) {
      try {
        this.noiseSource?.stop();
        void this.ctx.close();
      } catch {
        // ignore
      }
    }
    this.noiseSource = null;
    this.masterGain = null;
    this.ctx = null;
    this.isPlaying = false;
  }

  public getIsPlaying() {
    return this.isPlaying;
  }
}

export const ambientEngine = new AmbientStudyEngine();
