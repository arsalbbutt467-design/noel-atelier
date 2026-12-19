// Gentle synthesized music-box celesta loop for holiday greeting cards.
// Plays only in response to user gesture and cleans up cleanly on stop.

const MELODY_NOTES: Array<{ freq: number; delay: number; duration: number }> = [
  // Soft festive motif inspired by classic winter music-box chimes (C major / G)
  { freq: 659.25, delay: 0.0, duration: 1.4 }, // E5
  { freq: 659.25, delay: 0.55, duration: 1.4 }, // E5
  { freq: 659.25, delay: 1.1, duration: 1.8 }, // E5
  { freq: 659.25, delay: 2.1, duration: 1.4 }, // E5
  { freq: 659.25, delay: 2.65, duration: 1.4 }, // E5
  { freq: 659.25, delay: 3.2, duration: 1.8 }, // E5
  { freq: 659.25, delay: 4.2, duration: 1.2 }, // E5
  { freq: 783.99, delay: 4.7, duration: 1.2 }, // G5
  { freq: 523.25, delay: 5.2, duration: 1.3 }, // C5
  { freq: 587.33, delay: 5.8, duration: 1.2 }, // D5
  { freq: 659.25, delay: 6.3, duration: 2.4 }, // E5
  { freq: 392.0, delay: 6.3, duration: 2.6 }, // G4 harmonic pad

  { freq: 698.46, delay: 7.8, duration: 1.2 }, // F5
  { freq: 698.46, delay: 8.3, duration: 1.2 }, // F5
  { freq: 698.46, delay: 8.8, duration: 1.4 }, // F5
  { freq: 698.46, delay: 9.45, duration: 1.2 }, // F5
  { freq: 659.25, delay: 10.0, duration: 1.2 }, // E5
  { freq: 659.25, delay: 10.55, duration: 1.2 }, // E5
  { freq: 659.25, delay: 11.1, duration: 1.2 }, // E5
  { freq: 783.99, delay: 11.6, duration: 1.2 }, // G5
  { freq: 783.99, delay: 12.15, duration: 1.2 }, // G5
  { freq: 698.46, delay: 12.7, duration: 1.2 }, // F5
  { freq: 587.33, delay: 13.25, duration: 1.2 }, // D5
  { freq: 523.25, delay: 13.8, duration: 2.8 }, // C5
  { freq: 329.63, delay: 13.8, duration: 2.8 }, // E4 harmonic pad
];

const LOOP_MS = 17500;

class HolidayChimePlayer {
  private ctx: AudioContext | null = null;
  private timer: number | null = null;
  private active = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playBellNote(ctx: AudioContext, freq: number, startTime: number, duration: number) {
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();
    const overtoneGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(0.065, startTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    overtoneGain.gain.setValueAtTime(0.0001, startTime);
    overtoneGain.gain.exponentialRampToValueAtTime(0.015, startTime + 0.015);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.55);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(startTime + duration + 0.05);
    overtone.stop(startTime + duration + 0.05);
  }

  private schedulePhrase() {
    if (!this.active) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.08;
    for (const note of MELODY_NOTES) {
      this.playBellNote(ctx, note.freq, now + note.delay, note.duration);
    }
    this.timer = window.setTimeout(() => {
      this.schedulePhrase();
    }, LOOP_MS);
  }

  start() {
    if (this.active) return;
    this.active = true;
    this.schedulePhrase();
  }

  stop() {
    this.active = false;
    if (this.timer !== null) {
      window.clearTimeout(this.timer);
      this.timer = null;
    }
    if (this.ctx && this.ctx.state === 'running') {
      this.ctx.suspend().catch(() => {});
    }
  }

  isPlaying(): boolean {
    return this.active;
  }
}

export const holidayChime = new HolidayChimePlayer();
