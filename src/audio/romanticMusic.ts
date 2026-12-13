import { BIRTHDAY_CONFIG } from '../config/birthdayConfig';

// Romantic Nocturne Audio Engine:
// Plays a custom MP3/audio URL if provided in BIRTHDAY_CONFIG.customMusicUrl,
// or falls back seamlessly to a warm Web Audio API piano & strings nocturne.

type ChimeType = 'envelope' | 'cake' | 'celebration' | 'ring';

interface NoteStep {
  melody?: number;
  bass?: number;
  arp?: number;
}

const NOTE = {
  F2: 87.31,
  G2: 98.0,
  A2: 110.0,
  Bb2: 116.54,
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  Bb3: 233.08,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
};

const WALTZ_SEQUENCE: NoteStep[] = [
  { bass: NOTE.F2, arp: NOTE.C4, melody: NOTE.A4 },
  { arp: NOTE.E4 },
  { arp: NOTE.A4, melody: NOTE.C5 },
  { bass: NOTE.F2, arp: NOTE.C4, melody: NOTE.F5 },
  { arp: NOTE.E4, melody: NOTE.E5 },
  { arp: NOTE.A4, melody: NOTE.C5 },
  { bass: NOTE.D3, arp: NOTE.A3, melody: NOTE.D5 },
  { arp: NOTE.E4 },
  { arp: NOTE.F4, melody: NOTE.A4 },
  { bass: NOTE.D3, arp: NOTE.A3, melody: NOTE.C5 },
  { arp: NOTE.F4 },
  { arp: NOTE.A4, melody: NOTE.Bb4 },
  { bass: NOTE.Bb2, arp: NOTE.F3, melody: NOTE.A4 },
  { arp: NOTE.D4 },
  { arp: NOTE.A4, melody: NOTE.G4 },
  { bass: NOTE.G2, arp: NOTE.D4, melody: NOTE.F4 },
  { arp: NOTE.Bb4 },
  { arp: NOTE.D4, melody: NOTE.G4 },
  { bass: NOTE.C3, arp: NOTE.G3, melody: NOTE.A4 },
  { arp: NOTE.D4, melody: NOTE.G4 },
  { arp: NOTE.F4, melody: NOTE.E4 },
  { bass: NOTE.C3, arp: NOTE.G3, melody: NOTE.G4 },
  { arp: NOTE.Bb3 },
  { arp: NOTE.E4, melody: NOTE.A4 },
];

class RomanticMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private customAudio: HTMLAudioElement | null = null;
  private stepIndex = 0;
  private timerId: number | null = null;
  private playing = false;

  private ensureContext() {
    if (this.ctx) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1700, ctx.currentTime);
    filter.Q.setValueAtTime(0.7, ctx.currentTime);

    const delay = ctx.createDelay(1.0);
    delay.delayTime.setValueAtTime(0.36, ctx.currentTime);
    const delayFeedback = ctx.createGain();
    delayFeedback.gain.setValueAtTime(0.28, ctx.currentTime);
    const delayWet = ctx.createGain();
    delayWet.gain.setValueAtTime(0.32, ctx.currentTime);

    filter.connect(masterGain);
    filter.connect(delay);
    delay.connect(delayFeedback);
    delayFeedback.connect(delay);
    delay.connect(delayWet);
    delayWet.connect(masterGain);

    masterGain.connect(ctx.destination);

    this.ctx = ctx;
    this.masterGain = masterGain;
    this.filterNode = filter;
  }

  private playSoftVoice(
    freq: number,
    volume: number,
    attack: number,
    decay: number,
    type: OscillatorType = 'triangle',
    startTimeOffset = 0
  ) {
    if (!this.ctx || !this.filterNode) return;
    const now = this.ctx.currentTime + startTimeOffset;

    const osc = this.ctx.createOscillator();
    const oscSub = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    oscSub.type = 'sine';
    oscSub.frequency.setValueAtTime(freq * 2, now);

    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(0.14, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + attack + decay);

    osc.connect(gain);
    oscSub.connect(subGain);
    subGain.connect(gain);
    gain.connect(this.filterNode);

    osc.start(now);
    oscSub.start(now);
    osc.stop(now + attack + decay + 0.08);
    oscSub.stop(now + attack + decay + 0.08);
  }

  private scheduleBeat = () => {
    if (!this.playing || !this.ctx) return;

    const step = WALTZ_SEQUENCE[this.stepIndex % WALTZ_SEQUENCE.length];
    this.stepIndex += 1;

    if (step.bass) {
      this.playSoftVoice(step.bass, 0.16, 0.08, 2.4, 'sine');
      this.playSoftVoice(step.bass * 1.5, 0.055, 0.25, 2.2, 'sine');
    }
    if (step.arp) {
      this.playSoftVoice(step.arp, 0.07, 0.03, 1.5, 'triangle');
    }
    if (step.melody) {
      this.playSoftVoice(step.melody, 0.11, 0.035, 1.9, 'sine');
    }
  };

  public async start(): Promise<boolean> {
    try {
      // 1. Try custom audio URL first if configured in birthdayConfig.ts
      const customUrl = BIRTHDAY_CONFIG.customMusicUrl?.trim();
      if (customUrl) {
        if (!this.customAudio) {
          const audio = new Audio(customUrl);
          audio.loop = true;
          audio.volume = 0.45;
          this.customAudio = audio;
        }
        await this.customAudio.play();
        this.playing = true;
        return true;
      }
    } catch {
      // Fall back to synthesized romantic nocturne if external file fails
    }

    try {
      this.ensureContext();
      if (!this.ctx || !this.masterGain) return false;
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      if (this.playing) return true;
      this.playing = true;

      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.001, this.masterGain.gain.value), now);
      this.masterGain.gain.linearRampToValueAtTime(0.55, now + 1.4);

      this.scheduleBeat();
      this.timerId = window.setInterval(this.scheduleBeat, 680);
      return true;
    } catch {
      return false;
    }
  }

  public pause(): void {
    this.playing = false;
    if (this.customAudio) {
      this.customAudio.pause();
    }
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.45);
    }
  }

  public async toggle(): Promise<boolean> {
    if (this.playing) {
      this.pause();
      return false;
    }
    return await this.start();
  }

  public playChime(type: ChimeType): void {
    try {
      if (!this.playing) return;
      this.ensureContext();
      if (!this.ctx || !this.filterNode) return;
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      const notesByType: Record<ChimeType, number[]> = {
        envelope: [NOTE.C5, NOTE.E5, NOTE.G5],
        cake: [NOTE.F4, NOTE.A4, NOTE.C5, NOTE.F5],
        celebration: [NOTE.C5, NOTE.E5, NOTE.G5, NOTE.A5],
        ring: [NOTE.F4, NOTE.A4, NOTE.C5, NOTE.E5, NOTE.G5, NOTE.A5],
      };
      notesByType[type].forEach((freq, idx) => {
        this.playSoftVoice(freq, 0.085, 0.02, 1.8, 'sine', idx * 0.09);
      });
    } catch {
      // Ignore audio errors
    }
  }
}

export const romanticMusic = new RomanticMusicEngine();
