/**
 * Audio Synthesizer for Sorting Visualizer
 * Plays subtle frequency tones corresponding to array values on comparisons/swaps.
 */

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function playNote(val: number, maxVal: number, durationMs = 40, isSwap = false, isMuted = false) {
  if (isMuted) return;

  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    // Map array value to frequency range (150Hz to 1200Hz)
    const minFreq = 180;
    const maxFreq = 950;
    const norm = Math.max(0, Math.min(1, val / Math.max(1, maxVal)));
    const freq = minFreq + norm * (maxFreq - minFreq);

    osc.type = isSwap ? 'sawtooth' : 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    // Subtle gain envelope
    const maxGain = isSwap ? 0.08 : 0.04;
    gain.gain.setValueAtTime(maxGain, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationMs / 1000);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + durationMs / 1000);
  } catch {
    // Ignore audio context errors if browser blocks autoplay
  }
}
