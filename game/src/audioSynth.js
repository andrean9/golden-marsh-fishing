// Tiny synthesized sounds: splash, bite plip, reel clicks, landing thump.
let audioContext = null;
function ensureContext() {
  try {
    if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
    if (audioContext.state === 'suspended') audioContext.resume();
    return audioContext;
  } catch { return null; }
}
function tone(freq, dur, type, gainValue, slideTo) {
  const ac = ensureContext();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ac.currentTime);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ac.currentTime + dur);
  gain.gain.setValueAtTime(gainValue, ac.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(); osc.stop(ac.currentTime + dur);
}
export function playSplash() { tone(320, 0.28, 'sine', 0.16, 90); }
export function playBite() { tone(880, 0.14, 'sine', 0.2, 1320); }
export function playReelClick() { tone(1500, 0.04, 'square', 0.05); }
export function playLanding() { tone(180, 0.4, 'triangle', 0.28, 70); tone(660, 0.3, 'sine', 0.14, 990); }
export function playSnap() { tone(1200, 0.2, 'sawtooth', 0.18, 200); }
