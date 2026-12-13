// Line tension: the heart of the fight. Reel hard and it climbs into the
// red where the line can snap; ease off and the fish takes line back.
export function createLineTension() {
  return { value: 0.25, dangerTime: 0, snapped: false };
}
export function updateLineTension(tension, input, dt) {
  const reelPull = input.reeling ? 0.55 : -0.38;
  const fishPull = input.fishSurging ? 0.42 : 0.05;
  const gearRelief = (input.lineLevel || 0) * 0.06;
  tension.value += (reelPull + fishPull - gearRelief) * dt;
  tension.value = Math.max(0.04, Math.min(1.08, tension.value));
  if (tension.value > 0.86) {
    tension.dangerTime += dt;
    if (tension.dangerTime > 0.85) tension.snapped = true;
  } else {
    tension.dangerTime = Math.max(0, tension.dangerTime - dt * 2);
  }
  return tension;
}
export function tensionZone(value) {
  if (value > 0.86) return 'danger';
  if (value > 0.62) return 'hot';
  if (value > 0.3) return 'working';
  return 'slack';
}
export function lineSagForTension(value) {
  // A slack line bows deeply; a loaded line pulls almost straight.
  return 90 * (1 - Math.min(1, value)) + 8;
}
