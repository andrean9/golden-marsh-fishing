// Big, sparse HUD: catch count and day value readable in a thumbnail.
import { GEAR, dayTotals, gearCost } from './catchLog.js';
import { drawFish } from './fishRenderer.js';
import { speciesById } from './speciesCatalog.js';
export function pill(ctx, x, y, w, h) {
  ctx.fillStyle = 'rgba(18,38,34,0.82)';
  ctx.strokeStyle = 'rgba(255,200,87,0.9)';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.fill(); ctx.stroke();
}
export function drawTopHud(ctx, state) {
  const totals = dayTotals(state.log);
  pill(ctx, 26, 24, 430, 66);
  ctx.fillStyle = '#ffe6a3';
  ctx.font = '800 34px system-ui, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText(`🐟 ${totals.count} caught`, 48, 58);
  ctx.fillStyle = '#ffc857';
  ctx.fillText(`◆ ${totals.value}`, 300, 58);
  pill(ctx, 880, 24, 374, 66);
  ctx.fillStyle = '#fff6dd';
  ctx.font = '700 30px system-ui, sans-serif';
  const clock = `${String(Math.floor(state.hour)).padStart(2, '0')}:${state.hour % 1 < 0.5 ? '00' : '30'}`;
  ctx.fillText(`${clock}  ${state.spot.name}`, 906, 58);
}
export function drawPrompt(ctx, text, sub) {
  pill(ctx, 340, 628, 600, sub ? 76 : 58);
  ctx.fillStyle = '#fff6dd';
  ctx.font = '800 32px system-ui, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, 640, sub ? 656 : 658);
  if (sub) {
    ctx.fillStyle = '#ffd97a';
    ctx.font = '600 23px system-ui, sans-serif';
    ctx.fillText(sub, 640, 688);
  }
  ctx.textAlign = 'left';
}
export function drawTensionMeter(ctx, value) {
  const x = 390, y = 548, w = 500, h = 30;
  pill(ctx, x - 18, y - 44, w + 36, 92);
  ctx.fillStyle = '#ffe6a3';
  ctx.font = '800 24px system-ui, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('LINE TENSION', x, y - 22);
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill();
  ctx.fillStyle = '#7fc46a'; ctx.fillRect(x, y, w * 0.55, h);
  ctx.fillStyle = '#ffc857'; ctx.fillRect(x + w * 0.55, y, w * 0.27, h);
  ctx.fillStyle = '#e5482e'; ctx.fillRect(x + w * 0.82, y, w * 0.18, h);
  const needleX = x + Math.min(1, value) * w;
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#183f3a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(needleX - 7, y - 8, 14, h + 16, 6); ctx.fill(); ctx.stroke();
}
export function drawCatchCard(ctx, entry, totals) {
  pill(ctx, 722, 150, 500, 250);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffc857';
  ctx.font = '800 30px system-ui, sans-serif';
  ctx.fillText('★ TROPHY CATCH ★', 977, 196);
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 44px system-ui, sans-serif';
  ctx.fillText(entry.name.toUpperCase(), 977, 248);
  ctx.fillStyle = '#ffe6a3';
  ctx.font = '800 40px system-ui, sans-serif';
  ctx.fillText(`${entry.kg.toFixed(1)} kg   +${entry.value} ◆`, 977, 304);
  ctx.fillStyle = '#d8ecd8';
  ctx.font = '700 27px system-ui, sans-serif';
  ctx.fillText(`Today: ${totals.count} caught · ${totals.value} ◆`, 977, 356);
  ctx.textAlign = 'left';
}
export function drawLogAndShop(ctx, state) {
  const totals = dayTotals(state.log);
  pill(ctx, 470, 116, 760, 520);
  ctx.fillStyle = '#ffc857';
  ctx.font = '900 36px system-ui, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('CATCH LOG', 512, 162);
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 27px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`Today ${totals.count} fish · ${totals.kg.toFixed(1)} kg · ${totals.value} ◆`, 1190, 162);
  ctx.textAlign = 'left';
  const rows = state.log.entries.slice(-5);
  rows.forEach((entry, i) => {
    const y = 226 + i * 58;
    drawFish(ctx, speciesById(entry.speciesId), 578, y, 104, 0, false);
    ctx.fillStyle = '#fff6dd';
    ctx.font = '700 30px system-ui, sans-serif';
    ctx.fillText(entry.name, 690, y);
    ctx.fillStyle = '#ffe6a3';
    ctx.textAlign = 'right';
    ctx.fillText(`${entry.kg.toFixed(1)} kg   +${entry.value} ◆`, 1190, y);
    ctx.textAlign = 'left';
  });
  ctx.strokeStyle = 'rgba(255,200,87,0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(512, 522); ctx.lineTo(1190, 522); ctx.stroke();
  ctx.fillStyle = '#ffc857';
  ctx.font = '900 34px system-ui, sans-serif';
  ctx.fillText('TACKLE SHOP', 512, 556);
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 30px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`Purse ${state.log.coins} ◆`, 1190, 556);
  ctx.textAlign = 'left';
  GEAR.forEach((gear, i) => {
    const x = 512 + i * 232;
    ctx.fillStyle = 'rgba(255,200,87,0.16)';
    ctx.beginPath(); ctx.roundRect(x, 580, 212, 42, 12); ctx.fill();
    ctx.fillStyle = '#fff6dd';
    ctx.font = '700 22px system-ui, sans-serif';
    ctx.fillText(`${gear.name} ${state.log.gear[gear.id]}`, x + 12, 602);
    ctx.fillStyle = '#ffc857';
    ctx.textAlign = 'right';
    ctx.fillText(`${gearCost(state.log, gear.id)}◆`, x + 200, 602);
    ctx.textAlign = 'left';
  });
}
