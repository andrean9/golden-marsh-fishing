// The day's catch log, coin purse and tackle shop.
import { catchValue } from './speciesCatalog.js';
export const GEAR = [
  { id: 'rod', name: 'Long Rod', note: 'casts farther', baseCost: 220 },
  { id: 'line', name: 'Strong Line', note: 'tames tension', baseCost: 180 },
  { id: 'bait', name: 'Dawn Bait', note: 'faster bites', baseCost: 150 },
];
export function createCatchLog() {
  return { entries: [], coins: 1240, gear: { rod: 1, line: 1, bait: 1 } };
}
export function recordCatch(log, species, kg, spotName, hour) {
  const value = catchValue(species, kg);
  const entry = { speciesId: species.id, name: species.name, kg, value, spotName, hour };
  log.entries.push(entry);
  log.coins += value;
  return entry;
}
export function dayTotals(log) {
  let kg = 0, value = 0;
  for (const e of log.entries) { kg += e.kg; value += e.value; }
  return { count: log.entries.length, kg, value };
}
export function gearCost(log, gearId) {
  const gear = GEAR.find((g) => g.id === gearId);
  return gear.baseCost * log.gear[gearId];
}
export function buyGear(log, gearId) {
  const cost = gearCost(log, gearId);
  if (log.coins < cost || log.gear[gearId] >= 5) return false;
  log.coins -= cost;
  log.gear[gearId] += 1;
  return true;
}
export function seedDemoLog(log) {
  const demo = [
    ['bass', 'Golden Bass', 2.4, 204], ['trout', 'Dawn Trout', 1.1, 154],
    ['pike', 'Marsh Pike', 3.8, 361], ['bass', 'Golden Bass', 1.7, 145],
    ['catfish', 'River Catfish', 4.8, 336], ['trout', 'Dawn Trout', 0.9, 126],
    ['pike', 'Marsh Pike', 2.6, 247],
  ];
  for (const [speciesId, name, kg, value] of demo) {
    log.entries.push({ speciesId, name, kg, value, spotName: 'Reed Bay', hour: 6 });
  }
  return log;
}
