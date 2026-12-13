// Four marsh species, each with its own silhouette, temper and value.
export const SPECIES = [
  { id: 'bass', name: 'Golden Bass', body: '#4a6b2f', belly: '#e8d9a0', fin: '#2e4a1e', stripe: '#223d18',
    minKg: 0.8, maxKg: 4.6, coinsPerKg: 85, strength: 0.75, leapChance: 0.65, shape: 'deep' },
  { id: 'pike', name: 'Marsh Pike', body: '#3f6b4a', belly: '#d8e2b0', fin: '#274a32', stripe: '#cfe0a8',
    minKg: 1.2, maxKg: 6.8, coinsPerKg: 95, strength: 0.95, leapChance: 0.35, shape: 'long' },
  { id: 'catfish', name: 'River Catfish', body: '#4a5568', belly: '#c9c2b4', fin: '#333d4d', stripe: '#2c3542',
    minKg: 1.5, maxKg: 9.2, coinsPerKg: 70, strength: 1.1, leapChance: 0.12, shape: 'broad' },
  { id: 'trout', name: 'Dawn Trout', body: '#7a8a5a', belly: '#f0e0c0', fin: '#c46a3a', stripe: '#e08a5a',
    minKg: 0.4, maxKg: 2.4, coinsPerKg: 140, strength: 0.55, leapChance: 0.8, shape: 'sleek' },
];
export const SPOTS = [
  { id: 'reed', name: 'Reed Bay', depth: 'shallow reeds', weights: { bass: 5, trout: 3, pike: 2, catfish: 1 } },
  { id: 'channel', name: 'Deep Channel', depth: 'dark channel', weights: { pike: 5, catfish: 4, bass: 2, trout: 1 } },
  { id: 'willow', name: 'Willow Shade', depth: 'shaded roots', weights: { catfish: 4, bass: 4, trout: 2, pike: 2 } },
];
export function speciesById(id) {
  return SPECIES.find((s) => s.id === id) || SPECIES[0];
}
export function rollSpecies(random, spot, hour) {
  const dawnBonus = hour < 8 ? 1.6 : 1;
  const entries = SPECIES.map((s) => ({
    species: s,
    weight: (spot.weights[s.id] || 1) * (s.id === 'trout' ? dawnBonus : 1),
  }));
  let total = 0;
  for (const e of entries) total += e.weight;
  let roll = random() * total;
  for (const e of entries) { roll -= e.weight; if (roll <= 0) return e.species; }
  return SPECIES[0];
}
export function rollWeight(random, species) {
  const t = Math.pow(random(), 1.6);
  return species.minKg + t * (species.maxKg - species.minKg);
}
export function catchValue(species, kg) {
  return Math.round(kg * species.coinsPerKg);
}
