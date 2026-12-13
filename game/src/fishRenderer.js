// Fish drawn as bold silhouettes: bass deep, pike long, catfish broad
// with whiskers, trout sleek with a dawn stripe. Readable at thumbnail size.
export function drawFish(ctx, species, x, y, length, angle, flip) {
  const L = length;
  const depthRatio = { deep: 0.34, long: 0.18, broad: 0.29, sleek: 0.24 }[species.shape];
  const D = L * depthRatio;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  if (flip) ctx.scale(-1, 1);
  // tail fin, forked and large
  ctx.fillStyle = species.fin;
  ctx.beginPath();
  ctx.moveTo(-L * 0.42, 0);
  ctx.lineTo(-L * 0.6, -D * 0.58);
  ctx.lineTo(-L * 0.54, 0);
  ctx.lineTo(-L * 0.6, D * 0.58);
  ctx.closePath(); ctx.fill();
  // body
  const grad = ctx.createLinearGradient(0, -D / 2, 0, D / 2);
  grad.addColorStop(0, species.body);
  grad.addColorStop(0.62, species.body);
  grad.addColorStop(1, species.belly);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(L * 0.5, 0);
  ctx.bezierCurveTo(L * 0.34, -D * 0.62, -L * 0.1, -D * 0.58, -L * 0.44, -D * 0.14);
  ctx.lineTo(-L * 0.44, D * 0.14);
  ctx.bezierCurveTo(-L * 0.1, D * 0.58, L * 0.34, D * 0.6, L * 0.5, 0);
  ctx.closePath(); ctx.fill();
  // golden rim light along the back
  ctx.strokeStyle = 'rgba(255,214,120,0.95)';
  ctx.lineWidth = Math.max(3, L * 0.014);
  ctx.beginPath();
  ctx.moveTo(L * 0.46, -D * 0.1);
  ctx.bezierCurveTo(L * 0.3, -D * 0.6, -L * 0.1, -D * 0.56, -L * 0.42, -D * 0.16);
  ctx.stroke();
  // dorsal fin
  ctx.fillStyle = species.fin;
  ctx.beginPath();
  ctx.moveTo(L * 0.1, -D * 0.44);
  ctx.lineTo(-L * 0.06, -D * 0.72);
  ctx.lineTo(-L * 0.28, -D * 0.4);
  ctx.closePath(); ctx.fill();
  // pectoral fin
  ctx.beginPath();
  ctx.moveTo(L * 0.18, D * 0.18);
  ctx.lineTo(L * 0.04, D * 0.56);
  ctx.lineTo(-L * 0.06, D * 0.3);
  ctx.closePath(); ctx.fill();
  drawSpeciesMarks(ctx, species, L, D);
  // gill curve, eye, open mouth where the hook sits
  ctx.strokeStyle = 'rgba(20,30,24,0.55)';
  ctx.lineWidth = Math.max(2.5, L * 0.01);
  ctx.beginPath();
  ctx.arc(L * 0.24, 0, D * 0.34, -1.05, 1.05);
  ctx.stroke();
  ctx.fillStyle = '#10160f';
  ctx.beginPath(); ctx.arc(L * 0.38, -D * 0.14, Math.max(4, L * 0.022), 0, 6.29); ctx.fill();
  ctx.fillStyle = '#fff8e0';
  ctx.beginPath(); ctx.arc(L * 0.39, -D * 0.17, Math.max(1.6, L * 0.008), 0, 6.29); ctx.fill();
  ctx.strokeStyle = '#1c2418';
  ctx.lineWidth = Math.max(3, L * 0.013);
  ctx.beginPath();
  ctx.moveTo(L * 0.5, 0);
  ctx.quadraticCurveTo(L * 0.42, D * 0.16, L * 0.34, D * 0.14);
  ctx.stroke();
  ctx.restore();
  return mouthPoint(x, y, L, angle, flip);
}
function drawSpeciesMarks(ctx, species, L, D) {
  if (species.id === 'bass') {
    ctx.fillStyle = species.stripe;
    ctx.beginPath();
    ctx.ellipse(-L * 0.02, 0, L * 0.34, D * 0.13, 0, 0, 6.29);
    ctx.fill();
  } else if (species.id === 'pike') {
    ctx.fillStyle = species.stripe;
    for (let i = 0; i < 14; i++) {
      const px = L * 0.32 - i * L * 0.05;
      const py = ((i * 37) % 10 - 5) * D * 0.07;
      ctx.beginPath(); ctx.ellipse(px, py, L * 0.02, D * 0.07, 0.4, 0, 6.29); ctx.fill();
    }
    // long duckbill snout
    ctx.fillStyle = species.body;
    ctx.beginPath();
    ctx.moveTo(L * 0.44, -D * 0.2); ctx.lineTo(L * 0.66, -D * 0.05);
    ctx.lineTo(L * 0.66, D * 0.1); ctx.lineTo(L * 0.44, D * 0.24);
    ctx.closePath(); ctx.fill();
  } else if (species.id === 'catfish') {
    ctx.strokeStyle = '#e8e2d2';
    ctx.lineWidth = Math.max(3, L * 0.012);
    ctx.lineCap = 'round';
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(L * 0.48, s * D * 0.08);
      ctx.quadraticCurveTo(L * 0.72, s * D * 0.3, L * 0.86, s * D * 0.62);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(L * 0.46, s * D * 0.2);
      ctx.quadraticCurveTo(L * 0.66, s * D * 0.52, L * 0.74, s * D * 0.86);
      ctx.stroke();
    }
  } else if (species.id === 'trout') {
    ctx.fillStyle = species.stripe;
    ctx.beginPath();
    ctx.ellipse(0, D * 0.02, L * 0.4, D * 0.15, 0, 0, 6.29);
    ctx.fill();
    ctx.fillStyle = 'rgba(40,44,30,0.8)';
    for (let i = 0; i < 18; i++) {
      const px = L * 0.36 - i * L * 0.045;
      const py = ((i * 29) % 10 - 5) * D * 0.08;
      ctx.beginPath(); ctx.arc(px, py, Math.max(2.4, L * 0.011), 0, 6.29); ctx.fill();
    }
  }
}
export function mouthPoint(x, y, length, angle, flip) {
  const dir = flip ? -1 : 1;
  const localX = length * 0.5 * dir;
  return {
    x: x + localX * Math.cos(angle),
    y: y + localX * Math.sin(angle) * dir,
  };
}
export function drawFishingLine(ctx, tip, mouth, sag, danger) {
  ctx.strokeStyle = danger ? '#ffdf8a' : '#fff6dd';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 3;
  ctx.beginPath();
  ctx.moveTo(tip.tipX, tip.tipY);
  ctx.quadraticCurveTo(
    (tip.tipX + mouth.x) / 2,
    Math.max(tip.tipY, mouth.y) + sag,
    mouth.x, mouth.y,
  );
  ctx.stroke();
  ctx.shadowBlur = 0;
  // hook glint at the mouth
  ctx.fillStyle = '#ffe6a3';
  ctx.beginPath(); ctx.arc(mouth.x, mouth.y, 6, 0, 6.29); ctx.fill();
}
