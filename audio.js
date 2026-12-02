// 16-bit Retro Web Audio API Synthesizer for "الطريق إلى السراج"
class RetroAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.bgmTimer = null;
    this.bgmMode = 'none';
    this.step = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) {
      this.stopBgm();
    } else if (this.bgmMode !== 'none') {
      const m = this.bgmMode;
      this.bgmMode = 'none';
      this.startBgm(m);
    }
    return this.muted;
  }

  playTone(freq, duration, type = 'square', gainVal = 0.09, slideTo = null, delay = 0) {
    if (this.muted) return;
    this.init();
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration);
    }
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playNoise(duration, gainVal = 0.12, delay = 0) {
    if (this.muted) return;
    this.init();
    const now = this.ctx.currentTime + delay;
    const bufferSize = Math.floor(this.ctx.sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.4));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    noise.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start(now);
  }

  // SFX Library
  jump() {
    this.playTone(220, 0.14, 'square', 0.08, 520);
  }

  shootTruth() {
    // Angelic harp-like chime for the Heart-with-Wings pistol
    this.playTone(587.33, 0.08, 'triangle', 0.10, 880, 0);
    this.playTone(880, 0.12, 'sine', 0.08, 1174.66, 0.05);
  }

  rescueOppressed() {
    // Warm uplifting chord
    [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => {
      this.playTone(n, 0.18, 'triangle', 0.09, null, i * 0.055);
    });
  }

  throwSlipper() {
    // Spinning whoosh
    this.playTone(340, 0.09, 'sawtooth', 0.06, 170);
  }

  slipperSlap() {
    // Hilarious crisp comic SLAP!
    this.playNoise(0.11, 0.22, 0);
    this.playTone(420, 0.08, 'square', 0.12, 95, 0);
  }

  throwMoney() {
    this.playTone(740, 0.07, 'square', 0.06, 980);
  }

  buyMercenary() {
    // Classic cha-ching!
    this.playTone(987.77, 0.08, 'square', 0.09, null, 0);
    this.playTone(1318.51, 0.22, 'square', 0.10, null, 0.08);
    this.playTone(1567.98, 0.18, 'triangle', 0.08, null, 0.16);
  }

  collectItem() {
    this.playTone(659.25, 0.07, 'square', 0.08, null, 0);
    this.playTone(987.77, 0.12, 'square', 0.08, null, 0.06);
  }

  phdFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5];
    const times = [0, 0.1, 0.2, 0.32, 0.48, 0.6];
    notes.forEach((f, i) => {
      this.playTone(f, i === notes.length - 1 ? 0.38 : 0.12, 'square', 0.10, null, times[i]);
    });
  }

  reviveFanfare() {
    // Heroic Saif Qasim Al-Nadi Meal Revive Jingle!
    const notes = [392, 493.88, 587.33, 783.99, 659.25, 783.99, 1046.5];
    const times = [0, 0.09, 0.18, 0.28, 0.40, 0.50, 0.62];
    notes.forEach((f, i) => {
      this.playTone(f, i === notes.length - 1 ? 0.42 : 0.11, 'square', 0.10, null, times[i]);
      this.playTone(f / 2, 0.14, 'triangle', 0.07, null, times[i]);
    });
  }

  wrongWeapon() {
    this.playTone(165, 0.14, 'sawtooth', 0.09, 110);
  }

  hurt() {
    this.playNoise(0.14, 0.15, 0);
    this.playTone(210, 0.18, 'sawtooth', 0.11, 75);
  }

  bossRoar() {
    this.playTone(140, 0.35, 'sawtooth', 0.13, 62);
    this.playNoise(0.25, 0.14, 0.05);
  }

  victory() {
    const melody = [
      [523.25, 0.12], [659.25, 0.12], [783.99, 0.12], [1046.5, 0.24],
      [783.99, 0.12], [1046.5, 0.45]
    ];
    let t = 0;
    melody.forEach(([f, d]) => {
      this.playTone(f, d, 'square', 0.10, null, t);
      this.playTone(f / 2, d, 'triangle', 0.08, null, t);
      t += d + 0.02;
    });
  }

  // Chiptune BGM sequencer
  startBgm(mode = 'campus') {
    if (this.bgmMode === mode && this.bgmTimer) return;
    this.stopBgm();
    this.bgmMode = mode;
    if (this.muted) return;

    // Dark, tense minor-key 16-bit Noir Soundtrack (Castlevania / Batman 16-bit vibe)
    const campusLead = [
      220, 0, 261.63, 246.94, 220, 0, 196, 207.65,
      220, 0, 293.66, 261.63, 246.94, 0, 207.65, 0,
      329.63, 0, 311.13, 293.66, 261.63, 246.94, 220, 196,
      174.61, 0, 196, 207.65, 220, 0, 164.81, 0
    ];
    const campusBass = [
      110, 110, 110, 130.81, 110, 110, 98, 103.83,
      110, 110, 146.83, 130.81, 123.47, 123.47, 103.83, 82.41
    ];

    const bossLead = [
      164.81, 196, 185, 164.81, 220, 0, 207.65, 196,
      164.81, 146.83, 155.56, 164.81, 246.94, 0, 220, 185
    ];
    const bossBass = [
      82.41, 82.41, 98, 82.41, 73.42, 73.42, 82.41, 110
    ];

    const tempoMs = mode === 'boss' ? 145 : 175;
    this.step = 0;

    this.bgmTimer = setInterval(() => {
      if (this.muted) return;
      const lead = mode === 'boss' ? bossLead : campusLead;
      const bass = mode === 'boss' ? bossBass : campusBass;
      const fLead = lead[this.step % lead.length];
      const fBass = bass[this.step % bass.length];
      if (fLead > 0) {
        this.playTone(fLead, (tempoMs / 1000) * 0.72, 'square', 0.032);
      }
      if (fBass > 0 && this.step % 2 === 0) {
        this.playTone(fBass, (tempoMs / 1000) * 1.1, 'triangle', 0.045);
      }
      this.step++;
    }, tempoMs);
  }

  stopBgm() {
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }
}

window.retroAudio = new RetroAudio();
