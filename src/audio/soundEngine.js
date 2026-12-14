import { loadProgress, updateSettings } from '../utils/storage.js';

class SoundEngine {
  constructor() {
    const { settings } = loadProgress();
    this.soundOn = settings.soundOn;
    this.musicOn = settings.musicOn;
    this.ctx = null;
    this.musicTimer = null;
    this.stepIndex = 0;
    this.hasUserGesture = false;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  unlockFromGesture() {
    this.hasUserGesture = true;
    this.ensureContext();
    if (this.musicOn && !this.musicTimer) {
      this.startMusic();
    }
  }

  toggleSound() {
    this.soundOn = !this.soundOn;
    updateSettings({ soundOn: this.soundOn });
    if (this.soundOn) {
      this.playClick();
    }
    return this.soundOn;
  }

  toggleMusic() {
    this.musicOn = !this.musicOn;
    updateSettings({ musicOn: this.musicOn });
    if (this.musicOn) {
      this.ensureContext();
      this.startMusic();
    } else {
      this.stopMusic();
    }
    return this.musicOn;
  }

  playTone({ freq, type = 'sine', duration = 0.16, gain = 0.12, delay = 0, slideTo = null }) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const vol = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    vol.gain.setValueAtTime(0.0001, now);
    vol.gain.exponentialRampToValueAtTime(gain, now + 0.015);
    vol.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(vol);
    vol.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() {
    if (!this.soundOn) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playTone({ freq: 520, slideTo: 680, type: 'sine', duration: 0.07, gain: 0.08 });
  }

  playCorrect() {
    if (!this.soundOn) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      this.playTone({
        freq,
        type: 'triangle',
        duration: 0.18,
        gain: 0.11,
        delay: idx * 0.075
      });
    });
  }

  playWrong() {
    if (!this.soundOn) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playTone({ freq: 330, slideTo: 270, type: 'sine', duration: 0.14, gain: 0.09, delay: 0 });
    this.playTone({ freq: 262, slideTo: 220, type: 'sine', duration: 0.18, gain: 0.08, delay: 0.12 });
  }

  playStar(starNumber = 1) {
    if (!this.soundOn) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const pitches = [659.25, 783.99, 1046.5];
    const freq = pitches[Math.min(2, Math.max(0, starNumber - 1))];
    this.playTone({ freq, type: 'triangle', duration: 0.28, gain: 0.13 });
    this.playTone({ freq: freq * 1.5, type: 'sine', duration: 0.22, gain: 0.06, delay: 0.04 });
  }

  playUnlock() {
    if (!this.soundOn) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const arp = [523.25, 659.25, 783.99, 987.77, 1318.51];
    arp.forEach((freq, idx) => {
      this.playTone({
        freq,
        type: 'sine',
        duration: 0.24,
        gain: 0.1,
        delay: idx * 0.065
      });
    });
  }

  playCelebrate() {
    if (!this.soundOn) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const melody = [
      { f: 523.25, d: 0.14, t: 0 },
      { f: 659.25, d: 0.14, t: 0.11 },
      { f: 783.99, d: 0.14, t: 0.22 },
      { f: 1046.5, d: 0.38, t: 0.34 },
      { f: 783.99, d: 0.14, t: 0.56 },
      { f: 1046.5, d: 0.55, t: 0.7 }
    ];
    melody.forEach((n) => {
      this.playTone({ freq: n.f, type: 'triangle', duration: n.d, gain: 0.12, delay: n.t });
    });
  }

  startMusic() {
    if (!this.musicOn || this.musicTimer || !this.hasUserGesture) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    // Gentle cheerful pentatonic marimba loop (16-step pattern)
    const melody = [
      523.25, 0, 659.25, 783.99,
      659.25, 0, 587.33, 523.25,
      587.33, 0, 659.25, 783.99,
      880.0, 0, 783.99, 659.25
    ];
    const bass = [
      261.63, 0, 0, 0,
      196.0, 0, 0, 0,
      220.0, 0, 0, 0,
      196.0, 0, 0, 0
    ];

    this.musicTimer = window.setInterval(() => {
      if (!this.musicOn || !this.ctx || this.ctx.state !== 'running') return;
      const idx = this.stepIndex % melody.length;
      const mFreq = melody[idx];
      const bFreq = bass[idx];

      if (mFreq > 0) {
        this.playTone({
          freq: mFreq,
          type: 'sine',
          duration: 0.26,
          gain: 0.028
        });
      }
      if (bFreq > 0) {
        this.playTone({
          freq: bFreq,
          type: 'triangle',
          duration: 0.45,
          gain: 0.02
        });
      }
      this.stepIndex += 1;
    }, 340);
  }

  stopMusic() {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }
}

export const soundEngine = new SoundEngine();

