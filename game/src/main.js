// Golden Marsh: Dawn Catch — cast at first light, read the tension,
// land the leap. Hold to cast, click the bite, reel against the red.
import { createSeededRandom } from './seededRandom.js';
import { SPOTS, speciesById, rollSpecies, rollWeight } from './speciesCatalog.js';
import { createCast, chargeCast, releaseCast, updateCastFlight, biteDelay } from './castController.js';
import { createLineTension, updateLineTension, lineSagForTension } from './lineTension.js';
import { createHookedFish, updateFishBehavior, fishEscaped, fishLanded } from './fishBehavior.js';
import { createCatchLog, recordCatch, dayTotals, buyGear, seedDemoLog, GEAR } from './catchLog.js';
import { PHASE, createFightState, setPhase, tickFightState, phasePrompt } from './fightState.js';
import { drawGoldenSky, drawMarshWater, drawRippleRings, drawGoldenSplash, drawDockAndAngler, HORIZON } from './waterRenderer.js';
import { drawFish, drawFishingLine } from './fishRenderer.js';
import { drawTopHud, drawPrompt, drawTensionMeter, drawCatchCard, drawLogAndShop } from './hudRenderer.js';
import { playSplash, playBite, playReelClick, playLanding, playSnap } from './audioSynth.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') || 7);
const shot = params.get('shot') || '';
const random = createSeededRandom(seed);

const state = {
  hour: 6.5, spot: SPOTS[0], log: seedDemoLog(createCatchLog()),
  cast: createCast(), tension: createLineTension(), fight: createFightState(),
  fish: null, lastCatch: null, reeling: false, pointerDown: false,
  biteAt: 0, time: 0, clickTimer: 0,
};
state.log.coins = 1240;

function hookFish(speciesId, kg, distance, leaping) {
  const species = speciesById(speciesId);
  state.fish = createHookedFish(species, kg, random);
  state.fish.distance = distance;
  state.fish.leaping = leaping;
  state.fish.x = 430 + distance * 560;
  state.fish.y = leaping > 0 ? 300 : 478;
  state.fish.angle = leaping > 0 ? -0.52 : 0.08;
  return state.fish;
}
// Screenshot poses are real game states, frozen for the camera.
function applyShotPose() {
  if (shot === 'cover') {
    hookFish('bass', 3.4, 0.72, 0.55);
    state.tension.value = 0.78;
    setPhase(state.fight, PHASE.FIGHTING);
    state.time = 2.2;
  } else if (shot === 'fight') {
    hookFish('pike', 4.1, 0.82, 0);
    state.fish.surging = true;
    state.tension.value = 0.88;
    setPhase(state.fight, PHASE.FIGHTING);
    state.time = 4.6;
  } else if (shot === 'landing') {
    const species = speciesById('catfish');
    hookFish('catfish', 4.8, 0.06, 0.3);
    state.fish.x = 520; state.fish.y = 330; state.fish.angle = -0.35;
    state.lastCatch = recordCatch(state.log, species, 4.8, state.spot.name, state.hour);
    state.tension.value = 0.4;
    setPhase(state.fight, PHASE.LANDED);
    state.time = 6.1;
  } else if (shot === 'log') {
    setPhase(state.fight, PHASE.LOG);
    state.time = 1.4;
  }
}
applyShotPose();

function startCharge() {
  if (state.fight.phase === PHASE.IDLE || state.fight.phase === PHASE.LANDED) {
    state.cast.charging = true;
    setPhase(state.fight, PHASE.CHARGING);
  } else if (state.fight.phase === PHASE.BITE) {
    const species = rollSpecies(random, state.spot, state.hour);
    hookFish(species.id, rollWeight(random, species), 0.8, 0);
    state.tension = createLineTension();
    setPhase(state.fight, PHASE.FIGHTING, 'Hooked!');
    playSplash();
  } else if (state.fight.phase === PHASE.FIGHTING) {
    state.reeling = true;
  }
}
function endPress() {
  if (state.fight.phase === PHASE.CHARGING) {
    releaseCast(state.cast, state.log.gear.rod);
    setPhase(state.fight, PHASE.FLYING);
  }
  state.reeling = false;
}
canvas.addEventListener('pointerdown', (event) => {
  state.pointerDown = true;
  if (state.fight.phase === PHASE.LOG) {
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width * 1280;
    const y = (event.clientY - rect.top) / rect.height * 720;
    GEAR.forEach((gear, i) => {
      if (x > 512 + i * 232 && x < 724 + i * 232 && y > 580 && y < 622) buyGear(state.log, gear.id);
    });
    return;
  }
  startCharge();
});
window.addEventListener('pointerup', () => { state.pointerDown = false; endPress(); });
window.addEventListener('keydown', (event) => {
  if (event.key === '1') state.spot = SPOTS[0];
  if (event.key === '2') state.spot = SPOTS[1];
  if (event.key === '3') state.spot = SPOTS[2];
  if (event.key.toLowerCase() === 'l') {
    setPhase(state.fight, state.fight.phase === PHASE.LOG ? PHASE.IDLE : PHASE.LOG);
  }
  if (event.key === ' ' && !event.repeat) { event.preventDefault(); startCharge(); }
});
window.addEventListener('keyup', (event) => { if (event.key === ' ') endPress(); });

function update(dt) {
  state.time += dt;
  tickFightState(state.fight, dt);
  const phase = state.fight.phase;
  if (phase === PHASE.CHARGING) chargeCast(state.cast, dt);
  if (phase === PHASE.FLYING && updateCastFlight(state.cast, dt)) {
    playSplash();
    state.biteAt = biteDelay(random, state.log.gear.bait, state.hour);
    setPhase(state.fight, PHASE.WAITING);
  }
  if (phase === PHASE.WAITING && state.fight.timer > state.biteAt) {
    setPhase(state.fight, PHASE.BITE);
    playBite();
  }
  if (phase === PHASE.BITE && state.fight.timer > 1.1) {
    setPhase(state.fight, PHASE.IDLE, 'It slipped away…');
  }
  if (phase === PHASE.FIGHTING && state.fish) {
    updateLineTension(state.tension, {
      reeling: state.reeling, fishSurging: state.fish.surging,
      lineLevel: state.log.gear.line,
    }, dt);
    updateFishBehavior(state.fish, {
      reeling: state.reeling, tension: state.tension.value,
    }, dt, random);
    state.clickTimer -= dt;
    if (state.reeling && state.clickTimer <= 0) { playReelClick(); state.clickTimer = 0.12; }
    if (state.tension.snapped) {
      playSnap();
      state.fish = null;
      setPhase(state.fight, PHASE.IDLE, 'The line snapped in the red!');
    } else if (fishEscaped(state.fish)) {
      state.fish = null;
      setPhase(state.fight, PHASE.IDLE, 'It ran to deep water…');
    } else if (fishLanded(state.fish)) {
      state.lastCatch = recordCatch(state.log, state.fish.species, state.fish.kg, state.spot.name, state.hour);
      state.hour = Math.min(11.5, state.hour + 0.5);
      playLanding();
      setPhase(state.fight, PHASE.LANDED);
    }
  }
}
function drawBobber(x, y) {
  drawRippleRings(ctx, x, y + 8, state.time, 0.8);
  ctx.fillStyle = '#e5482e';
  ctx.beginPath(); ctx.arc(x, y, 13, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#fff6dd';
  ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI); ctx.fill();
  ctx.fillStyle = '#183f3a';
  ctx.fillRect(x - 2, y - 26, 4, 16);
}
function render() {
  const w = 1280, h = 720;
  drawGoldenSky(ctx, w, state.hour);
  drawMarshWater(ctx, w, h, state.time);
  const bend = state.fight.phase === PHASE.FIGHTING ? state.tension.value : 0.12;
  const tip = drawDockAndAngler(ctx, bend);
  const phase = state.fight.phase;
  if (phase === PHASE.WAITING || phase === PHASE.BITE || phase === PHASE.FLYING) {
    const bobY = state.cast.lureY + Math.sin(state.time * 3) * 4 - (phase === PHASE.BITE ? 14 : 0);
    drawFishingLine(ctx, tip, { x: state.cast.lureX, y: bobY }, 60, false);
    drawBobber(state.cast.lureX, bobY);
    if (phase === PHASE.BITE) {
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 64px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('!', state.cast.lureX, bobY - 56);
      ctx.textAlign = 'left';
    }
  }
  if (state.fish && (phase === PHASE.FIGHTING || phase === PHASE.LANDED)) {
    const fish = state.fish;
    const length = phase === PHASE.LANDED ? 320 : 345;
    const inWater = fish.y > HORIZON + 30;
    if (inWater) drawRippleRings(ctx, fish.x, HORIZON + 72, state.time, 1);
    const mouth = drawFish(ctx, fish.species, fish.x, fish.y, length, fish.angle, false);
    drawFishingLine(ctx, tip, mouth, lineSagForTension(state.tension.value), state.tension.value > 0.86);
    if (fish.leaping > 0 || phase === PHASE.LANDED) {
      drawGoldenSplash(ctx, fish.x - 60, HORIZON + 70, state.time, 80);
    }
  }
  if (phase === PHASE.CHARGING) {
    ctx.fillStyle = 'rgba(18,38,34,0.85)';
    ctx.beginPath(); ctx.roundRect(490, 560, 300, 30, 14); ctx.fill();
    ctx.fillStyle = '#ffc857';
    ctx.beginPath(); ctx.roundRect(494, 564, 292 * state.cast.power, 22, 10); ctx.fill();
  }
  drawTopHud(ctx, state);
  if (phase === PHASE.FIGHTING) drawTensionMeter(ctx, state.tension.value);
  if (phase === PHASE.LANDED && state.lastCatch) drawCatchCard(ctx, state.lastCatch, dayTotals(state.log));
  if (phase === PHASE.LOG) drawLogAndShop(ctx, state);
  const [prompt, sub] = phasePrompt(phase);
  if (state.fight.messageTimer > 0 && state.fight.message) drawPrompt(ctx, state.fight.message, '');
  else if (prompt && phase !== PHASE.LOG) drawPrompt(ctx, prompt, sub);
}
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!shot) update(dt);
  render();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
