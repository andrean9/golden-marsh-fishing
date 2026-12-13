// Fight state machine: idle, charging, waiting, bite, fighting, landed.
export const PHASE = {
  IDLE: 'idle', CHARGING: 'charging', FLYING: 'flying', WAITING: 'waiting',
  BITE: 'bite', FIGHTING: 'fighting', LANDED: 'landed', LOG: 'log',
};
export function createFightState() {
  return { phase: PHASE.IDLE, timer: 0, message: '', messageTimer: 0 };
}
export function setPhase(fight, phase, message) {
  fight.phase = phase;
  fight.timer = 0;
  if (message) { fight.message = message; fight.messageTimer = 2.4; }
  return fight;
}
export function tickFightState(fight, dt) {
  fight.timer += dt;
  if (fight.messageTimer > 0) fight.messageTimer -= dt;
  return fight;
}
export function phasePrompt(phase) {
  switch (phase) {
    case PHASE.IDLE: return ['Hold to cast', '1 Reed Bay · 2 Deep Channel · 3 Willow Shade · L log & shop'];
    case PHASE.CHARGING: return ['Release to cast!', 'farther casts reach deeper fish'];
    case PHASE.WAITING: return ['Watch the bobber…', 'dawn fish bite fast'];
    case PHASE.BITE: return ['BITE! Click to hook!', ''];
    case PHASE.FIGHTING: return ['Hold to reel — ease off in the red', 'a leaping fish shakes the hook'];
    case PHASE.LANDED: return ['Click to cast again', 'L opens the log & shop'];
    case PHASE.LOG: return ['Click gear to buy · L to return', ''];
    default: return ['', ''];
  }
}
