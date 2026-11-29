const COLORS = [
  '#1b6b4a',
  '#2e8b6a',
  '#e8a838',
  '#c96f4a',
  '#7a9cc6',
  '#8e6bbf',
  '#94a3b8'
];

export function donut(canvas, parts) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.parentElement.clientWidth || 300;
  const height = 260;

  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = width + 'px';
  canvas.style.height = height + 'px';
  ctx.scale(dpr, dpr);

  ctx.clearRect(0, 0, width, height);

  const total = parts.reduce((sum, p) => sum + p.amount, 0);
  if (total === 0) {
    ctx.fillStyle = '#6b7c73';
    ctx.font = '14px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('Tidak ada data', width / 2, height / 2);
    return;
  }

  const cx = width / 2 - 60;
  const cy = height / 2;
  const radius = Math.min(cx, cy) - 30;
  const innerRadius = radius * 0.6;

  let startAngle = -Math.PI / 2;

  parts.forEach((p, idx) => {
    if (p.amount <= 0) return;
    const sliceAngle = (p.amount / total) * (2 * Math.PI);
    const endAngle = startAngle + sliceAngle;

    ctx.beginPath();
    ctx.arc(cx, cy, radius, startAngle, endAngle);
    ctx.arc(cx, cy, innerRadius, endAngle, startAngle, true);
    ctx.closePath();
    ctx.fillStyle = COLORS[idx % COLORS.length];
    ctx.fill();

    startAngle = endAngle;
  });

  // Center text
  ctx.fillStyle = '#2c3e35';
  ctx.font = 'bold 13px system-ui';
  ctx.textAlign = 'center';
  ctx.fillText('Total Pengeluaran', cx, cy - 8);
  ctx.font = '11px system-ui';
  ctx.fillStyle = '#6b7c73';
  ctx.fillText(Number(total).toLocaleString('id-ID'), cx, cy + 12);

  // Legend on the right
  let lx = cx + radius + 20;
  let ly = cy - (parts.length * 18) / 2;
  if (lx + 100 > width) lx = cx + radius + 10;

  parts.forEach((p, idx) => {
    if (p.amount <= 0) return;
    ctx.fillStyle = COLORS[idx % COLORS.length];
    ctx.fillRect(lx, ly, 10, 10);

    ctx.fillStyle = '#2c3e35';
    ctx.font = '11px system-ui';
    ctx.textAlign = 'left';
    const labelText = p.label.length > 14 ? p.label.substring(0, 12) + '...' : p.label;
    ctx.fillText(labelText, lx + 16, ly + 9);
    ly += 18;
  });
}

export function bars(canvas, monthly) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.parentElement.clientWidth || 400;
  const height = 260;

  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = width + 'px';
  canvas.style.height = height + 'px';
  ctx.scale(dpr, dpr);

  ctx.clearRect(0, 0, width, height);

  const maxVal = Math.max(...monthly.map(m => m.spent), 10000000);
  const paddingLeft = 40;
  const paddingRight = 20;
  const paddingTop = 30;
  const paddingBottom = 40;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const barWidth = chartWidth / monthly.length - 12;

  monthly.forEach((item, idx) => {
    const x = paddingLeft + idx * (chartWidth / monthly.length) + 6;
    const barH = (item.spent / maxVal) * chartHeight;
    const y = height - paddingBottom - barH;

    // Draw bar
    ctx.fillStyle = item.m === 'Nov' ? '#1b6b4a' : '#7a9cc6';
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(x, y, barWidth, barH, [4, 4, 0, 0]) : ctx.rect(x, y, barWidth, barH);
    ctx.fill();

    // Value label
    ctx.fillStyle = '#2c3e35';
    ctx.font = '10px system-ui';
    ctx.textAlign = 'center';
    const shortVal = (item.spent / 1000000).toFixed(1) + 'jt';
    ctx.fillText(shortVal, x + barWidth / 2, y - 6);

    // X axis label
    ctx.fillText(item.m, x + barWidth / 2, height - paddingBottom + 16);
  });

  // Axis line
  ctx.strokeStyle = '#e2ded4';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(paddingLeft, height - paddingBottom);
  ctx.lineTo(width - paddingRight, height - paddingBottom);
  ctx.stroke();
}
