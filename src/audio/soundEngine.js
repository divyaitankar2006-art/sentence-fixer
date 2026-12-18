import { loadProgress, updateSettings } from '../utils/storage.js';

class SoundEngine {
  constructor() {
    const { settings } = loadProgress();
    this.soundOn = settings.soundOn;
    this.ctx = null;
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
    this.ensureContext();
  }

  toggleSound() {
    this.soundOn = !this.soundOn;
    updateSettings({ soundOn: this.soundOn });
    if (this.soundOn) {
      this.playClick();
    }
    return this.soundOn;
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
}

export const soundEngine = new SoundEngine();
