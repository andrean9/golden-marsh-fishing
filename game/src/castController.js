// Casting: hold to charge power, release to send the lure over the marsh.
export function createCast() {
  return { power: 0, charging: false, lureX: 760, lureY: 452, flying: 0 };
}
export function chargeCast(cast, dt) {
  cast.power = Math.min(1, cast.power + dt * 0.85);
  return cast.power;
}
export function releaseCast(cast, rodLevel) {
  const reach = 0.45 + cast.power * 0.55 + rodLevel * 0.03;
  cast.lureX = 380 + reach * 640;
  cast.lureY = 440 + cast.power * 46;
  cast.flying = 0.55;
  cast.power = 0;
  cast.charging = false;
  return reach;
}
export function updateCastFlight(cast, dt) {
  if (cast.flying > 0) cast.flying = Math.max(0, cast.flying - dt);
  return cast.flying <= 0;
}
export function biteDelay(random, baitLevel, hour) {
  const dawn = hour < 8 ? 0.65 : 1;
  return (1.6 + random() * 3.4) * dawn * (1 - baitLevel * 0.12);
}
