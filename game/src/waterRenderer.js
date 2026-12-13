// Golden dawn marsh: amber sky, dark emerald water, gold light path.
export const HORIZON = 408; // 57% of 720: sky carries the mood, water the game
export function drawGoldenSky(ctx, w, hour) {
  const sky = ctx.createLinearGradient(0, 0, 0, HORIZON);
  sky.addColorStop(0, '#f2c078');
  sky.addColorStop(0.55, '#ffc857');
  sky.addColorStop(1, '#ffe6a3');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, HORIZON);
  // low sun with a warm halo, right of centre so the leap crosses it
  const sunX = 860, sunY = 330;
  const halo = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 260);
  halo.addColorStop(0, 'rgba(255,246,200,0.55)');
  halo.addColorStop(0.35, 'rgba(255,200,87,0.28)');
  halo.addColorStop(1, 'rgba(255,200,87,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(sunX - 280, sunY - 280, 560, 560);
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath(); ctx.arc(sunX, sunY, 52, 0, 6.29); ctx.fill();
  ctx.fillStyle = '#ffd97a';
  ctx.beginPath(); ctx.arc(sunX, sunY, 42, 0, 6.29); ctx.fill();
  drawTreeline(ctx, w);
  drawBirds(ctx);
}
function drawTreeline(ctx, w) {
  ctx.fillStyle = '#385b43';
  ctx.beginPath();
  ctx.moveTo(0, HORIZON);
  const bumps = [26, 44, 30, 58, 36, 50, 28, 62, 40, 34, 54, 30, 46, 38, 56, 32];
  for (let i = 0; i < bumps.length; i++) {
    const x = (i / (bumps.length - 1)) * w;
    ctx.lineTo(x, HORIZON - bumps[i]);
    ctx.lineTo(x + w / bumps.length / 2, HORIZON - bumps[i] * 0.45);
  }
  ctx.lineTo(w, HORIZON);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(24,63,58,0.85)';
  for (let i = 0; i < 26; i++) {
    const x = 30 + i * 50 + (i % 3) * 9;
    const h = 34 + (i * 37) % 40;
    ctx.beginPath();
    ctx.moveTo(x, HORIZON); ctx.lineTo(x + 9, HORIZON - h); ctx.lineTo(x + 18, HORIZON);
    ctx.closePath(); ctx.fill();
  }
}
function drawBirds(ctx) {
  ctx.strokeStyle = 'rgba(56,60,40,0.75)';
  ctx.lineWidth = 3; ctx.lineCap = 'round';
  const birds = [[300, 120], [368, 96], [1050, 140], [1120, 112]];
  for (const [x, y] of birds) {
    ctx.beginPath();
    ctx.moveTo(x - 16, y); ctx.quadraticCurveTo(x - 6, y - 9, x, y);
    ctx.quadraticCurveTo(x + 6, y - 9, x + 16, y);
    ctx.stroke();
  }
}
export function drawMarshWater(ctx, w, h, time) {
  const water = ctx.createLinearGradient(0, HORIZON, 0, h);
  water.addColorStop(0, '#2a5f52');
  water.addColorStop(0.35, '#1e4f47');
  water.addColorStop(1, '#183f3a');
  ctx.fillStyle = water;
  ctx.fillRect(0, HORIZON, w, h - HORIZON);
  // golden sun path glittering toward the viewer
  for (let i = 0; i < 90; i++) {
    const t = i / 90;
    const y = HORIZON + 8 + t * (h - HORIZON - 20);
    const spread = 26 + t * 190;
    const x = 860 + Math.sin(i * 12.9898) * spread + Math.sin(time * 1.4 + i) * 6;
    const len = 14 + t * 64 * (0.5 + Math.abs(Math.sin(i * 7.3)));
    ctx.fillStyle = i % 3 ? 'rgba(255,200,87,0.5)' : 'rgba(255,230,163,0.8)';
    ctx.fillRect(x - len / 2, y, len, 3 + t * 3);
  }
  // gentle dark ripples away from the light
  ctx.strokeStyle = 'rgba(255,230,163,0.16)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 22; i++) {
    const x = (i * 173) % w, y = HORIZON + 26 + (i * 53) % 250;
    ctx.beginPath(); ctx.ellipse(x, y, 34 + (i % 4) * 12, 5, 0, 0, 6.29); ctx.stroke();
  }
  drawReeds(ctx, 0, h, 1);
  drawReeds(ctx, w, h, -1);
}
function drawReeds(ctx, edgeX, h, dir) {
  for (let i = 0; i < 14; i++) {
    const x = edgeX + dir * (6 + i * 10 + (i % 4) * 5);
    const top = 360 + (i * 41) % 130;
    ctx.strokeStyle = i % 3 ? '#24473a' : '#385b43';
    ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, h);
    ctx.quadraticCurveTo(x + dir * 14, (top + h) / 2, x + dir * (20 + (i % 5) * 6), top);
    ctx.stroke();
    if (i % 3 === 0) { // cattail head with a gold rim
      ctx.fillStyle = '#5a3d22';
      ctx.beginPath(); ctx.ellipse(x + dir * 24, top + 26, 7, 26, dir * 0.2, 0, 6.29); ctx.fill();
      ctx.fillStyle = 'rgba(255,200,87,0.7)';
      ctx.fillRect(x + dir * 24 - 2, top + 4, 3, 42);
    }
  }
}
export function drawRippleRings(ctx, x, y, time, strength) {
  for (let i = 0; i < 4; i++) {
    const t = ((time * 0.7 + i / 4) % 1);
    ctx.strokeStyle = `rgba(255,230,163,${0.75 * (1 - t) * strength})`;
    ctx.lineWidth = 4 - t * 2;
    ctx.beginPath();
    ctx.ellipse(x, y, 18 + t * 110, 5 + t * 22, 0, 0, 6.29);
    ctx.stroke();
  }
}
export function drawGoldenSplash(ctx, x, y, time, count) {
  for (let i = 0; i < count; i++) {
    const a = -Math.PI * (0.12 + 0.76 * ((i * 37) % 100) / 100);
    const speed = 60 + (i * 53) % 150;
    const t = ((time * 1.6 + i * 0.13) % 1);
    const px = x + Math.cos(a) * speed * t;
    const py = y + Math.sin(a) * speed * t + 190 * t * t;
    ctx.fillStyle = i % 3 ? 'rgba(255,230,163,0.95)' : 'rgba(255,255,240,0.95)';
    ctx.beginPath(); ctx.arc(px, py, 5.2 - t * 2.2, 0, 6.29); ctx.fill();
  }
}
export function drawDockAndAngler(ctx, rodBend) {
  // wooden dock from the left bank
  ctx.fillStyle = '#4a3421';
  ctx.fillRect(0, 512, 330, 20);
  ctx.fillStyle = '#5f4429';
  for (let i = 0; i < 6; i++) ctx.fillRect(6 + i * 55, 512, 48, 8);
  ctx.fillStyle = '#3a2817';
  ctx.fillRect(40, 532, 18, 120); ctx.fillRect(268, 532, 18, 120);
  // angler silhouette, warm rim light on the sun side
  const ax = 238, ay = 512;
  ctx.fillStyle = '#1d2b26';
  ctx.beginPath(); ctx.arc(ax, ay - 148, 21, 0, 6.29); ctx.fill(); // head
  ctx.fillRect(ax - 30, ay - 166, 62, 9); // hat brim
  ctx.beginPath(); // torso and legs
  ctx.moveTo(ax - 20, ay - 128); ctx.lineTo(ax + 22, ay - 128);
  ctx.lineTo(ax + 16, ay - 58); ctx.lineTo(ax + 26, ay);
  ctx.lineTo(ax + 6, ay); ctx.lineTo(ax - 2, ay - 52);
  ctx.lineTo(ax - 16, ay); ctx.lineTo(ax - 34, ay);
  ctx.lineTo(ax - 24, ay - 60); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#1d2b26'; ctx.lineWidth = 15; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(ax + 14, ay - 112); ctx.lineTo(ax + 66, ay - 84); ctx.stroke(); // arm
  ctx.strokeStyle = 'rgba(255,200,87,0.85)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(ax + 20, ay - 126); ctx.lineTo(ax + 15, ay - 60); ctx.stroke();
  // rod, bending under load; returns the tip for the line
  const gripX = ax + 58, gripY = ay - 88;
  const tipX = 560, tipY = 168 + rodBend * 90;
  ctx.strokeStyle = '#2c2118'; ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(gripX, gripY);
  ctx.quadraticCurveTo(430, 250 + rodBend * 130, tipX, tipY);
  ctx.stroke();
  ctx.fillStyle = '#e99b32';
  ctx.beginPath(); ctx.arc(gripX + 6, gripY + 14, 11, 0, 6.29); ctx.fill(); // reel
  return { tipX, tipY };
}
