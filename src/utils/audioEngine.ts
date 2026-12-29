/**
 * Romantic Audio Engine
 * - Gracefully attempts to play `/assets/music.mp3` if the user adds their own song.
 * - Falls back seamlessly to a warm, synthesized Web Audio romantic music-box & pad lullaby.
 * - Starts ONLY after an explicit user interaction.
 */

class RomanticAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private htmlAudio: HTMLAudioElement | null = null;
  private usingHtmlAudio = false;
  private playing = false;
  private muted = false;
  private sequenceTimer: number | null = null;
  private stepIndex = 0;

  // Soft romantic progression: Fmaj7 -> Dm7 -> Bbmaj7 -> C6 (gentle warm key of F major)
  private readonly chords: number[][] = [
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [146.83, 220.0, 261.63, 349.23], // Dm7
    [233.08, 293.66, 349.23, 440.0], // Bbmaj7
    [196.0, 261.63, 329.63, 392.0], // C6/G
  ];

  // Delicate music-box melody notes (Hz) paired to 16 eighth-note slots per bar
  private readonly melody: (number | null)[][] = [
    [659.25, null, 587.33, null, 523.25, null, 659.25, null, 523.25, null, null, null, 440.0, null, null, null],
    [698.46, null, 659.25, null, 587.33, null, 523.25, null, 587.33, null, null, null, 440.0, null, null, null],
    [587.33, null, 523.25, null, 466.16, null, 587.33, null, 698.46, null, null, null, 587.33, null, null, null],
    [659.25, null, 587.33, null, 523.25, null, 440.0, null, 523.25, null, null, null, null, null, null, null],
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.28;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public async startMusic(): Promise<void> {
    if (this.playing) return;
    this.playing = true;

    // Try optional local music file first (silently fall back to synth if absent)
    if (!this.htmlAudio) {
      try {
        const res = await fetch(`${import.meta.env.BASE_URL}assets/music.mp3`, { method: 'HEAD' });
        if (res.ok && (res.headers.get('content-type') || '').includes('audio')) {
          this.htmlAudio = new Audio(`${import.meta.env.BASE_URL}assets/music.mp3`);
          this.htmlAudio.loop = true;
          this.htmlAudio.volume = this.muted ? 0 : 0.42;
          await this.htmlAudio.play();
          this.usingHtmlAudio = true;
          return;
        }
      } catch {
        // Silently fall back to Web Audio lullaby
      }
    }

    if (this.usingHtmlAudio && this.htmlAudio) {
      this.htmlAudio.volume = this.muted ? 0 : 0.42;
      this.htmlAudio.play().catch(() => {});
      return;
    }

    this.startSynthLoop();
  }

  private startSynthLoop(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    if (this.sequenceTimer !== null) {
      window.clearInterval(this.sequenceTimer);
    }

    const tickMs = 460; // slow, dreamy tempo (~65 BPM eighth-feel)
    const playStep = () => {
      if (!this.playing || !this.ctx || !this.masterGain) return;
      const bar = Math.floor(this.stepIndex / 16) % this.chords.length;
      const slot = this.stepIndex % 16;

      // Soft warm pad chord at start of every bar
      if (slot === 0) {
        this.playPadChord(this.chords[bar], (tickMs * 16) / 1000);
      }

      // Gentle harp-like arpeggio note on even slots
      if (slot % 4 === 0) {
        const arpIdx = (slot / 4) % this.chords[bar].length;
        this.playSoftNote(this.chords[bar][arpIdx] * 2, 2.2, 0.08, 'sine');
      }

      // Delicate music-box melody note
      const melFreq = this.melody[bar][slot];
      if (melFreq) {
        this.playSoftNote(melFreq, 2.6, 0.13, 'triangle');
      }

      this.stepIndex++;
    };

    playStep();
    this.sequenceTimer = window.setInterval(playStep, tickMs);
  }

  private playPadChord(freqs: number[], durationSec: number): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 620;

    const chordGain = this.ctx.createGain();
    chordGain.gain.setValueAtTime(0.0001, now);
    chordGain.gain.linearRampToValueAtTime(0.11, now + 1.4);
    chordGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec + 0.8);

    filter.connect(chordGain);
    chordGain.connect(this.masterGain);

    freqs.forEach((f) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = f;
      osc.connect(filter);
      osc.start(now);
      osc.stop(now + durationSec + 0.9);
    });
  }

  private playSoftNote(
    freq: number,
    durationSec: number,
    peakGain: number,
    type: OscillatorType
  ): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    osc.type = type;
    osc.frequency.value = freq;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = type === 'triangle' ? 1800 : 1200;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + durationSec + 0.08);
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    if (this.htmlAudio) {
      this.htmlAudio.volume = this.muted ? 0 : 0.42;
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.muted ? 0 : 0.28,
        this.ctx.currentTime,
        0.15
      );
    }
    if (!this.muted && !this.playing) {
      this.startMusic();
    }
    return this.muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  // Gentle sparkling chime for envelope open, secret heart, candles
  public playSparkleChime(variant: 'envelope' | 'wish' | 'soft' = 'soft'): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const notes =
      variant === 'wish'
        ? [523.25, 659.25, 783.99, 1046.5, 1318.5]
        : variant === 'envelope'
          ? [523.25, 659.25, 783.99, 987.77]
          : [659.25, 880.0];

    const now = ctx.currentTime;
    notes.forEach((freq, idx) => {
      const start = now + idx * 0.085;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.075, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.15);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 1.2);
    });
  }
}

export const audioEngine = new RomanticAudioEngine();
