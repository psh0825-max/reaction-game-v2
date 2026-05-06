'use client';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
  }
  return audioCtx;
}

function playTone(frequency: number, duration: number, type: OscillatorType = 'sine', volume = 0.3) {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Audio not supported
  }
}

export function playClickSound() {
  playTone(800, 0.1, 'sine', 0.2);
}

export function playSuccessSound() {
  playTone(523, 0.1, 'sine', 0.3);
  setTimeout(() => playTone(659, 0.1, 'sine', 0.3), 100);
  setTimeout(() => playTone(784, 0.15, 'sine', 0.3), 200);
}

export function playErrorSound() {
  playTone(200, 0.3, 'square', 0.2);
}

export function playWhackSound() {
  playTone(400, 0.08, 'square', 0.25);
  setTimeout(() => playTone(600, 0.05, 'sine', 0.2), 50);
}

export function playCountdownSound() {
  playTone(440, 0.15, 'sine', 0.2);
}

export function playGameOverSound() {
  playTone(440, 0.2, 'sine', 0.3);
  setTimeout(() => playTone(349, 0.2, 'sine', 0.3), 200);
  setTimeout(() => playTone(294, 0.4, 'sine', 0.3), 400);
}

export function playLegendSound() {
  const notes = [523, 659, 784, 1047];
  notes.forEach((note, i) => {
    setTimeout(() => playTone(note, 0.2, 'sine', 0.3), i * 150);
  });
}

export function vibrate(duration: number = 50) {
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    navigator.vibrate(duration);
  }
}
