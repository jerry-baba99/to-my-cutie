// Safe, lightweight Web Audio API chime generator for a romantic, interactive experience.
// No external dependencies required.

let audioCtx: AudioContext | null = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// Pentatonic scale frequencies for harmonious, beautiful chords (C major pentatonic)
const CHIME_PITCHES = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99, 880.00];

export function playChime(index = 0) {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    // Create nodes
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    // Warm tone: Triangle or Sine wave
    osc.type = 'sine';
    
    // Map index to scale safely
    const pitchIndex = Math.abs(index) % CHIME_PITCHES.length;
    osc.frequency.setValueAtTime(CHIME_PITCHES[pitchIndex], now);
    
    // Add subtle vibrato
    osc.frequency.linearRampToValueAtTime(CHIME_PITCHES[pitchIndex] * 1.005, now + 0.1);
    osc.frequency.linearRampToValueAtTime(CHIME_PITCHES[pitchIndex], now + 0.3);
    
    // Envelope: Quick attack, slow romantic decay
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.25, now + 0.05); // low volume, gentle
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
    
    osc.start(now);
    osc.stop(now + 1.3);
  } catch (e) {
    // Fail-safe if Web Audio API is blocked or unsupported
    console.log('Audio playback ignored due to browser interaction limits.');
  }
}

// A beautiful, cascading chord sequence for screens transitions
export function playChimeCascade() {
  const notes = [0, 2, 4, 6, 8];
  notes.forEach((note, i) => {
    setTimeout(() => {
      playChime(note);
    }, i * 150);
  });
}
