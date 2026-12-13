// How a hooked fish behaves: surges, rests, and the golden leap.
export function createHookedFish(species, kg, random) {
  return {
    species, kg, distance: 0.78, stamina: 1,
    surgeTimer: 0.6 + random() * 0.8, surging: false,
    leapTimer: 1.4 + random() * 1.6, leaping: 0, angle: 0,
    x: 880, y: 470, phase: random() * 6.28,
  };
}
export function updateFishBehavior(fish, input, dt, random) {
  fish.phase += dt * 6;
  fish.surgeTimer -= dt;
  if (fish.surgeTimer <= 0) {
    fish.surging = !fish.surging;
    fish.surgeTimer = fish.surging
      ? 0.7 + random() * 0.9 * fish.species.strength
      : 0.9 + random() * 1.1;
  }
  fish.leapTimer -= dt;
  if (fish.leapTimer <= 0 && fish.leaping <= 0 && random() < fish.species.leapChance) {
    fish.leaping = 0.85;
    fish.leapTimer = 2.2 + random() * 2;
  }
  if (fish.leaping > 0) fish.leaping = Math.max(0, fish.leaping - dt);
  const reelGain = input.reeling && !fish.surging ? 0.16 : 0;
  const surgeLoss = fish.surging ? 0.1 * fish.species.strength : 0;
  const slackLoss = input.tension < 0.16 ? 0.05 : 0;
  fish.distance += (surgeLoss + slackLoss - reelGain * (1.6 - fish.stamina)) * dt;
  fish.distance = Math.max(0, Math.min(1.05, fish.distance));
  if (input.reeling && fish.surging) fish.stamina -= dt * 0.05;
  if (input.reeling && !fish.surging) fish.stamina -= dt * 0.11;
  fish.stamina = Math.max(0.08, fish.stamina);
  const leapLift = fish.leaping > 0 ? Math.sin((0.85 - fish.leaping) / 0.85 * Math.PI) : 0;
  fish.x = 430 + fish.distance * 560;
  fish.y = 478 - leapLift * 190 + Math.sin(fish.phase) * 7;
  fish.angle = fish.leaping > 0 ? -0.55 + (0.85 - fish.leaping) * 0.9 : Math.sin(fish.phase) * 0.12;
  return fish;
}
export function fishEscaped(fish) { return fish.distance >= 1.05; }
export function fishLanded(fish) { return fish.distance <= 0.02; }
