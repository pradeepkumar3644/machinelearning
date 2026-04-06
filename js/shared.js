// Shared utilities for ML Visual Learning Platform

const MLViz = {
  // Color palette
  colors: {
    blue: '#4f6ef7',
    purple: '#8b5cf6',
    pink: '#ec4899',
    orange: '#f59e0b',
    green: '#10b981',
    teal: '#14b8a6',
    red: '#ef4444',
    indigo: '#6366f1',
    gridLine: '#e8ecf4',
    axis: '#9ca3b8',
    text: '#5a6078',
    bg: '#ffffff',
    point1: '#4f6ef7',
    point2: '#ec4899',
    point3: '#10b981',
    line: '#4f6ef7',
    lineLight: 'rgba(79,110,247,0.15)',
  },

  // Initialize a canvas with proper DPI scaling
  initCanvas(canvasId, width = 700, height = 400) {
    const canvas = document.getElementById(canvasId);
    const container = canvas.parentElement;
    const dpr = window.devicePixelRatio || 1;

    const displayWidth = Math.min(width, container.clientWidth - 32);
    const displayHeight = height;

    canvas.width = displayWidth * dpr;
    canvas.height = displayHeight * dpr;
    canvas.style.width = displayWidth + 'px';
    canvas.style.height = displayHeight + 'px';

    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    return { canvas, ctx, width: displayWidth, height: displayHeight };
  },

  // Draw grid
  drawGrid(ctx, width, height, padding = 50) {
    const gridCount = 10;
    ctx.strokeStyle = this.colors.gridLine;
    ctx.lineWidth = 0.5;

    for (let i = 0; i <= gridCount; i++) {
      const x = padding + (i / gridCount) * (width - 2 * padding);
      const y = padding + (i / gridCount) * (height - 2 * padding);

      ctx.beginPath();
      ctx.moveTo(x, padding);
      ctx.lineTo(x, height - padding);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
      ctx.stroke();
    }
  },

  // Draw axes
  drawAxes(ctx, width, height, padding = 50, xLabel = 'X', yLabel = 'Y') {
    ctx.strokeStyle = this.colors.axis;
    ctx.lineWidth = 1.5;

    // X axis
    ctx.beginPath();
    ctx.moveTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    // Y axis
    ctx.beginPath();
    ctx.moveTo(padding, height - padding);
    ctx.lineTo(padding, padding);
    ctx.stroke();

    // Arrow heads
    ctx.fillStyle = this.colors.axis;
    // X arrow
    ctx.beginPath();
    ctx.moveTo(width - padding, height - padding);
    ctx.lineTo(width - padding - 8, height - padding - 4);
    ctx.lineTo(width - padding - 8, height - padding + 4);
    ctx.fill();
    // Y arrow
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding - 4, padding + 8);
    ctx.lineTo(padding + 4, padding + 8);
    ctx.fill();

    // Labels
    ctx.fillStyle = this.colors.text;
    ctx.font = '500 12px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(xLabel, width / 2, height - 12);

    ctx.save();
    ctx.translate(15, height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(yLabel, 0, 0);
    ctx.restore();
  },

  // Draw a data point
  drawPoint(ctx, x, y, radius = 6, color = '#4f6ef7', stroke = true) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.85;
    ctx.fill();
    ctx.globalAlpha = 1;
    if (stroke) {
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  },

  // Map data coordinates to canvas coordinates
  mapX(val, minVal, maxVal, width, padding = 50) {
    return padding + ((val - minVal) / (maxVal - minVal)) * (width - 2 * padding);
  },

  mapY(val, minVal, maxVal, height, padding = 50) {
    return height - padding - ((val - minVal) / (maxVal - minVal)) * (height - 2 * padding);
  },

  // Inverse mapping (canvas to data)
  unmapX(px, minVal, maxVal, width, padding = 50) {
    return minVal + ((px - padding) / (width - 2 * padding)) * (maxVal - minVal);
  },

  unmapY(py, minVal, maxVal, height, padding = 50) {
    return minVal + ((height - padding - py) / (height - 2 * padding)) * (maxVal - minVal);
  },

  // Generate random data points
  generatePoints(n, xRange, yRange, noise = 0) {
    const points = [];
    for (let i = 0; i < n; i++) {
      const x = xRange[0] + Math.random() * (xRange[1] - xRange[0]);
      const y = yRange[0] + Math.random() * (yRange[1] - yRange[0]) + (Math.random() - 0.5) * noise;
      points.push({ x, y });
    }
    return points;
  },

  // Generate linear data with noise
  generateLinearData(n, slope, intercept, xRange, noise = 1) {
    const points = [];
    for (let i = 0; i < n; i++) {
      const x = xRange[0] + Math.random() * (xRange[1] - xRange[0]);
      const y = slope * x + intercept + (Math.random() - 0.5) * 2 * noise;
      points.push({ x, y });
    }
    return points;
  },

  // Generate clustered data
  generateCluster(n, cx, cy, spread) {
    const points = [];
    for (let i = 0; i < n; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = Math.random() * spread;
      points.push({
        x: cx + r * Math.cos(angle),
        y: cy + r * Math.sin(angle)
      });
    }
    return points;
  },

  // Euclidean distance
  distance(p1, p2) {
    return Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
  },

  // Sigmoid function
  sigmoid(z) {
    return 1 / (1 + Math.exp(-z));
  },

  // Clear canvas
  clear(ctx, width, height) {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, width, height);
  },

  // Draw smooth line
  drawLine(ctx, x1, y1, x2, y2, color = '#4f6ef7', width = 2) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  },

  // Draw dashed line
  drawDashedLine(ctx, x1, y1, x2, y2, color = '#ccc', width = 1) {
    ctx.setLineDash([5, 5]);
    this.drawLine(ctx, x1, y1, x2, y2, color, width);
    ctx.setLineDash([]);
  },

  // Text label
  drawLabel(ctx, text, x, y, color = '#5a6078', size = 12, align = 'center') {
    ctx.fillStyle = color;
    ctx.font = `500 ${size}px Inter, sans-serif`;
    ctx.textAlign = align;
    ctx.fillText(text, x, y);
  },

  // Tooltip helper
  showTooltip(canvas, x, y, text) {
    let tooltip = document.getElementById('viz-tooltip');
    if (!tooltip) {
      tooltip = document.createElement('div');
      tooltip.id = 'viz-tooltip';
      tooltip.style.cssText = `
        position: fixed; background: #1a1d2e; color: #fff; padding: 6px 12px;
        border-radius: 8px; font-size: 12px; font-family: Inter, sans-serif;
        pointer-events: none; z-index: 1000; box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        transition: opacity 0.15s;
      `;
      document.body.appendChild(tooltip);
    }
    const rect = canvas.getBoundingClientRect();
    tooltip.textContent = text;
    tooltip.style.left = (rect.left + x + 15) + 'px';
    tooltip.style.top = (rect.top + y - 10) + 'px';
    tooltip.style.opacity = '1';
  },

  hideTooltip() {
    const tooltip = document.getElementById('viz-tooltip');
    if (tooltip) tooltip.style.opacity = '0';
  }
};
