// Pixel coordinates share a fixed horizon across phone and desktop widths.
// Only water highlights, smoke, wildlife and lights change between frames.
const colors = [
  '698cb3 e9afab ffeac5 fff3ca d88b89 9482a1 566e8a 324f63 1d3445 77a5ba 476587 f8c89b 779274 4c776c 253f47',
  '418fd0 84cfec fff0c6 fffae1 b7d3cf 739fb5 447e96 256077 173e52 51afc1 297094 efcc79 9dbf59 448659 164942',
  '60588d e9887b ffd678 fff6b0 df7871 ab5966 704567 463152 28233d da7871 684068 f29943 b54e34 692f3c 312333',
  '101838 283e78 977db1 fff0bb 716099 44487a 273461 172650 101935 384f8c 162c55 9781af 535187 283562 101835',
].map((row) => row.split(' ').map((s) => '#' + s));

const { floor, sin, cos, abs, max, min, round } = Math;
const height = 154,
  horizon = 94;
function painter(ctx) {
  return (x, y, w, h, color) => {
    if (w <= 0 || h <= 0) return;
    ctx.fillStyle = color;
    ctx.fillRect(floor(x), floor(y), Math.ceil(w), Math.ceil(h));
  };
}
function seedRandom(seed) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}
export function lake(canvas, phase) {
  const width = canvas.width;
  const buffer = document.createElement('canvas');
  buffer.width = width;
  buffer.height = height;
  const ctx = buffer.getContext('2d');
  const fill = painter(ctx),
    random = seedRandom(923);
  const [
    sky,
    haze,
    edge,
    sun,
    cloud,
    far,
    ridge,
    forest,
    ink,
    surface,
    deep,
    gold,
    leaf,
    shade,
    ground,
  ] = colors[phase];
  const night = phase === 3;
  const xSun = round(width * 0.673),
    ySun = [61, 32, 70, 32][phase];
  const home = round(width * 0.252),
    dock = home + 35,
    deck = 118;
  const xEnd = min(dock + 70, round(width * 0.584));
  const grad = (start, end, ...stops) => {
    const g = ctx.createLinearGradient(0, start, 0, end);
    stops.forEach((color, i) => g.addColorStop(i / (stops.length - 1), color));
    return g;
  };
  function ellipse(x, y, rx, ry, color) {
    for (let j = -ry; j <= ry; j++) {
      const w = round(rx * Math.sqrt(1 - (j / ry) ** 2));
      fill(x - w, y + j, 2 * w + 1, 1, color);
    }
  }
  // A banded sky, atmospheric glow, cumulus clouds and distant peaks.
  fill(0, 0, width, horizon, grad(0, 90, sky, haze, edge));
  for (let i = 0; i < 80; i++) {
    const y = random() * 70;
    fill(random() * width, y, 8 + random() * 45, 1, random() > 0.5 ? '#fff9cc08' : '#22186807');
  }
  const radius = night ? 11 : phase === 1 ? 12 : 17;
  for (let k = 70; k >= radius; k -= 4) ellipse(xSun, ySun, k, k, sun + (night ? '04' : '09'));
  if (night)
    for (let i = 0; i < 165; i++) {
      const x = random() * width,
        y = random() * 67;
      fill(x, y, 1, 1, i % 4 === 0 ? '#fff9e7d9' : '#cde4ff70');
      if (i % 22 === 0) {
        fill(x - 1, y, 3, 1, '#fffad090');
        fill(x, y - 1, 1, 3, '#fffad090');
      }
    }
  function clouds(x, y, size) {
    const cap = night ? '#a9acdc35' : sun + 'b0';
    for (let i = 0; i < 12; i++) {
      const cx = x + random() * size,
        h = round((1 - abs((cx - x) / size - 0.5)) * random() * size * 0.14) + 1;
      const w = round(3 + random() * size * 0.22);
      ellipse(cx, y - h / 2, w, round(h / 2), night ? ridge + 'bd' : cloud + '75');
      fill(cx - w * 0.6, y - h, w, 1, cap);
    }
    fill(x - 5, y, size + 10, 1, cap);
    for (let i = 0; i < 6; i++)
      fill(x + random() * size, y + 2 + random() * 4, 2 + (random() * size) / 3, 1, cap);
  }
  clouds(-8, 26, round(width * 0.29));
  clouds(width * 0.32, 40, round(width * 0.15));
  clouds(width * 0.81, 21, round(width * 0.24));
  clouds(width * 0.5, 13, round(width * 0.09));
  if (night) {
    // Use the local sky colour for the unlit side of the moon.
    for (let j = -radius; j <= radius; j++) {
      const half = round(Math.sqrt(radius * radius - j * j));
      const inner =
        abs(j + 4) > radius
          ? half
          : Math.min(half, 6 - round(Math.sqrt(radius * radius - (j + 4) ** 2)));
      fill(xSun - half, ySun + j, half + inner, 1, sun);
    }
  } else ellipse(xSun, ySun, radius, radius, sun);
  if (phase !== 1 && !night) {
    fill(xSun - 29, ySun + 5, 27, 1, '#ffe3a9');
    fill(xSun + 10, ySun - 7, 23, 1, '#ffedbfc9');
  }
  // Custom silhouettes: high snow peaks on the left and a valley on the right.
  const ranges = [
    [
      [0, 65],
      [0.15, 42],
      [0.24, 57],
      [0.31, 43],
      [0.394, 62],
      [0.49, 32],
      [0.516, 40],
      [0.54, 37],
      [0.608, 62],
      [0.673, 82],
      [0.765, 56],
      [0.79, 60],
      [0.928, 28],
      [1, 50],
    ],
    [
      [0, 60],
      [0.1, 45],
      [0.23, 70],
      [0.34, 60],
      [0.38, 68],
      [0.443, 57],
      [0.6, 87],
      [0.68, 83],
      [0.77, 72],
      [0.89, 52],
      [1, 48],
    ],
    [
      [0, 50],
      [0.16, 74],
      [0.32, 69],
      [0.5, 84],
      [0.62, 92],
      [0.733, 94],
      [0.82, 83],
      [0.89, 82],
      [1, 56],
    ],
    [
      [0, 57],
      [0.22, 73],
      [0.4, 88],
      [0.51, 93],
      [0.6, 96],
      [0.77, 97],
      [0.94, 85],
      [1, 77],
    ],
  ];
  ranges.forEach((pts, i) => {
    let n = 1;
    for (let x = 0; x < width; x++) {
      const u = x / width;
      while (u > pts[n][0]) n++;
      const [start, a] = pts[n - 1],
        [end, b] = pts[n];
      const delta = (u - start) / (end - start);
      let y = floor(
        a + delta * (b - a) + sin(x * 0.22 + i) * 1.5 + sin(x * 0.55) * 0.65 + random() * 1.7,
      );
      const rock = [cloud, far, ridge, forest][i];
      fill(x, y, 1, horizon - y, rock);
      if (i === 0) {
        const h = max(0, 53 - y + sin(x * 0.31) * 3 + random() * 3);
        const lit = b > a === x < xSun;
        fill(x, y, 1, h * (lit ? 0.7 : 0.3), night ? '#8886bc' : lit ? sun + 'd1' : edge + '8e');
        if (!lit) fill(x, y + h * 0.3, 1, 5 + 9 * delta + sin(x * 0.4) * 5, far + '7f');
      }
      if (i >= 2 && y < 92) {
        const h = floor(random() * ((i === 2 ? 1 : 3) + abs(u - 0.65) * 7));
        fill(x, y - h, 1, h, rock);
      }
    }
    if (i < 3)
      fill(
        0,
        67 + i * 6,
        width,
        27 - i * 6,
        grad(67 + i * 6, 94, edge + '00', edge + (night ? '19' : '56')),
      );
  });
  // Lake and vertically compressed reflection of the painted skyline.
  fill(0, horizon, width, 60, grad(horizon, 154, surface, deep));
  ctx.globalAlpha = 0.48;
  for (let j = 0; j < 46; j++) {
    const drift = floor((random() - 0.5) * (2 + j * 0.27));
    ctx.drawImage(buffer, 0, 93 - floor(j * 1.65), width, 1, drift, 94 + j, width, 1);
  }
  ctx.globalAlpha = 1;
  fill(0, 94, width, 1, edge + '9a');
  for (let i = 0; i < 320; i++) {
    const x = random() * width,
      y = horizon + random() * 59;
    fill(x, y, 1 + random() * 10, 1, i % 2 ? sun + '30' : ink + '39');
  }
  for (let i = 0; i < 54; i++) {
    const y = random() * 54,
      x = xSun + (random() - 0.5) * (19 + y * 0.6);
    fill(x - 4, 94 + y, random() * 9, 1, sun + '63');
  }
  function pine(x, y, h, color, rim) {
    fill(x - 1, y - h, 2, h, color);
    for (let j = 0; j < h * 0.88; j++) {
      const layer = j % Math.max(4, round(h / 9));
      const w = floor((1.3 + j * 0.22) * (0.55 + layer / max(8, h / 7) + random() * 0.27));
      fill(x - w, y - h + j, w * 2 + 1, 2, color);
      if (rim && random() > 0.42)
        fill(x + (x < xSun ? w - 1 : -w), y - h + j, 1 + random() * 2, 1, rim);
    }
  }
  for (let i = 0; i < 23; i++) {
    const x = width * (0.84 + random() * 0.16);
    pine(x, 96, 6 + random() * 20, forest, ridge);
  }
  fill(width * 0.817, 95, width * 0.2, 2, ink);
  for (let i = 0; i < 43; i++)
    fill(width * (0.83 + random() * 0.17), 97 + random() * 6, 2 + random() * 10, 1, forest + 'b8');
  for (let i = 0; i < 33; i++) pine(random() * (home + 43), 104, 20 + random() * 46, forest, ridge);
  pine(home + 40, 108, 49, ink, forest);
  pine(home - 34, 108, 68, ink, forest);
  // Terraced rocks and grass.
  function bank(x, y, w) {
    for (let i = 0; i < w; i += 3) {
      const t = y + floor(sin(i / 10) * 1.6 + random() * 2);
      fill(x + i, t, 4, height - t, ground);
      fill(x + i, t, 4, 3, shade);
      fill(x + i, t, 3, 1, gold);
      if (random() > 0.4) fill(x + i, t - 2, 1, 3, leaf);
      if (random() > 0.55) fill(x + i, t + 4, 2 + random() * 6, 2, forest);
    }
  }
  bank(0, 108, home + 39);
  bank(home + 8, 115, 39);
  bank(home + 29, 123, 26);
  bank(home + 45, 134, 16);
  bank(home + 51, 147, 13);
  // Cabin with a tiled roof, porch, lit window panes and a dormer.
  function cabin(x, y) {
    ctx.save();
    ctx.translate(x, y);
    const tile = night ? '#7b4251' : '#c0522c',
      lit = night ? '#c67456' : '#ff9552';
    const wood = night ? '#552f39' : '#915037',
      shadow = '#482f32';
    const lamp = night || phase === 2 ? '#ffbd51' : '#ffdf96';
    fill(-30, -33, 59, 34, ink);
    fill(-28, -30, 55, 29, wood);
    for (let j = -26; j < -1; j += 4) fill(-28, j, 54, 1, shadow);
    for (let j of [-29, -8, 7, 25]) fill(j, -29, 2, 30, shadow);
    fill(-18, -55, 7, 19, ink);
    fill(-17, -54, 5, 18, wood);
    fill(-19, -56, 9, 3, shadow);
    fill(-19, -56, 9, 1, lit);
    for (let j = 0; j <= 22; j++) {
      let l = -21 - floor(j * 0.62),
        r = 17 + floor(j * 0.86);
      fill(l - 1, j - 49, r - l + 2, 2, ink);
      fill(l + 1, j - 49, r - l - 2, 1, j % 4 === 3 ? wood : tile);
      if (j % 4 === 0) for (let k = l + 2; k < r - 4; k += 5) fill(k, j - 49, 3 + random(), 1, lit);
      fill(r - 2, j - 49, 2, 1, lit);
    }
    fill(-22, -50, 41, 2, lit);
    fill(-35, -27, 71, 3, ink);
    fill(-34, -27, 68, 1, lit);
    fill(-28, -24, 55, 3, shadow);
    function windowAt(x, y, w, h) {
      fill(x - 2, y - 2, w + 4, h + 4, ink);
      fill(x, y, w, h, lamp);
      fill(x, y + 2, w, h - 4, '#fff1a0');
      fill(x + floor(w / 2), y, 1, h, shadow);
      fill(x, y + floor(h / 2), w, 1, wood);
      fill(x - 2, y + h + 1, w + 4, 1, lit);
    }
    windowAt(-23, -18, 11, 10);
    windowAt(11, -18, 10, 10);
    fill(-6, -20, 12, 21, ink);
    fill(-4, -18, 8, 17, wood);
    fill(-3, -16, 6, 7, lamp);
    fill(2, -7, 1, 2, sun);
    for (let j = 0; j <= 14; j++) {
      fill(-j, -49 + j, 2 * j + 1, 2, ink);
      fill(-j + 3, -48 + j, 2 * j - 5, 2, wood);
      fill(j, -49 + j, 2, 2, lit);
    }
    windowAt(-4, -39, 8, 6);
    fill(-32, -1, 62, 3, shadow);
    fill(-32, -1, 62, 1, gold);
    for (let j = 0; j < 3; j++) fill(-6 - j * 2, j * 2 + 1, 13 + j * 4, 1, lit);
    ctx.restore();
  }
  cabin(home, 108);
  // Pier, pilings, their reflections and a single warm lantern.
  const end = xEnd + 10;
  for (let x = dock + 5; x <= end; x += 16) {
    fill(x, deck, 3, 9, ink);
    fill(x - 1, deck + 8, 6, 1, deep);
    fill(x + 1, deck + 10, 2, 5, ink + '85');
  }
  fill(dock, deck, end - dock, 4, ink);
  for (let x = dock; x < end; x += 6) {
    fill(x, deck, 5, 2, night ? '#885257' : '#be7851');
    fill(x, deck, 5, 1, night ? '#e79d69' : '#ffbd74');
  }
  fill(end - 3, deck - 11, 3, 14, ink);
  fill(end - 4, deck - 15, 5, 6, ink);
  fill(end - 3, deck - 14, 3, 4, '#ffdf73');
  fill(end - 5, deck - 16, 7, 1, ink);
  for (let i = 0; i < 6; i++) ellipse(end - 2, deck - 12, 9 - i, 9 - i, '#ffa14c0c');
  // Layered deciduous canopy on the left, pines on the right.
  function cluster(x, y, w, h, a, b) {
    ellipse(x, y, w, h, b);
    for (let i = 0; i < w * 2; i++) {
      const dx = (random() * 2 - 1) * w,
        dy = (random() * 2 - 1) * h * Math.sqrt(1 - (dx / w) ** 2);
      ellipse(x + dx, y + dy, 2 + floor(random() * 5), 2 + floor(random() * 3), dy < 0 ? a : b);
      if (dy < 0) fill(x + dx + 1, y + dy - 3, 2 + random() * 5, 1, gold);
    }
  }
  const trunk = max(9, home - 78);
  fill(trunk, 35, 7, 83, ground);
  for (let i = 0; i < 25; i++) fill(trunk + i, 69 - i, 4, 6, ground);
  cluster(trunk + 13, 58, 21, 14, leaf, shade);
  cluster(trunk - 2, 41, 27, 20, leaf, shade);
  cluster(trunk - 23, 64, 27, 24, shade, ground);
  pine(width - 18, 126, 104, forest, ridge);
  pine(width - 3, 128, 78, ground, forest);
  pine(width - 34, 131, 57, ink, forest);
  for (let i = 0; i < 18; i++) {
    const x = random() * (home + 35);
    cluster(x, 132 + random() * 11, 9, 6, shade, ground);
  }
  for (let i = 0; i < 10; i++)
    cluster(width - random() * 42, 133 + random() * 12, 11, 7, shade, ground);
  for (let x = 0; x < width; x++) {
    const margin = min(x, width - x);
    if (margin > width * 0.4) continue;
    const y = floor(132 + (margin / (width * 0.4)) * 25 + sin(x / 14) * 4 + random() * 5);
    fill(x, y, 1, height - y, ink);
    if (random() > 0.5) fill(x, y - 4, 1, 5, shade);
    if (random() > 0.82) fill(x, y - 5, 2, 2, random() > 0.4 ? gold : sun);
  }
  // Keep a cached background for the animation loop.
  const out = canvas.getContext('2d'),
    pixel = painter(out);
  const sparks = Array.from({ length: 38 }, () => [random(), random()]);
  // Keep the blue coat visible against both sunlit water and the night sky.
  const outline = '#28334c';
  const coat = night ? '#859bc2' : '#6e85aa';
  const shadeBlue = night ? '#53658c' : '#485d80';
  const highlight = night ? '#c5d8f8' : '#aabbcf';
  const white = night ? '#edf3ff' : '#fffdf3';
  const pink = '#ed9697';
  const eye = '#1b1b32';
  function shorthair(t, sit, snack) {
    // The paws sit on the top edge of the jetty.
    pixel(-7, -1, 15, 2, '#1b18365c');
    if (sit) {
      pixel(-7, -8, 12, 8, outline);
      pixel(-6, -8, 10, 7, coat);
      pixel(-6, -5, 3, 4, shadeBlue);
      pixel(-2, -8, 6, 5, white);
      pixel(-2, -4, 2, 4, white);
      pixel(2, -4, 2, 4, white);
      pixel(-3, -2, 3, 2, white);
      pixel(2, -2, 3, 2, white);
      // Curled tail, darker along the underside.
      pixel(-11, -4, 3, 3, outline);
      pixel(-10, -3, 6, 3, outline);
      pixel(-10, -4, 2, 2, highlight);
      pixel(-9, -3, 5, 2, coat);
      pixel(-8, -2, 4, 1, shadeBlue);
    } else {
      const stride = floor(t / 3) % 2;
      const tail = round(sin(t / 4));
      pixel(-8, -9, 15, 7, outline);
      pixel(-7, -8, 13, 5, coat);
      pixel(-6, -9, 10, 1, highlight);
      pixel(-5, -4, 10, 2, white);
      pixel(-11 + tail, -13, 3, 6, outline);
      pixel(-10, -9, 4, 3, outline);
      pixel(-10 + tail, -13, 2, 5, coat);
      pixel(-10 + tail, -13, 2, 1, highlight);
      pixel(-9, -9, 3, 2, coat);
      for (const leg of [-7 + stride * 2, 4 - stride * 2]) {
        pixel(leg, -4, 3, 3, shadeBlue);
        pixel(leg, -2, 3, 2, white);
      }
    }
    // Broad cheeks, small round ears, a white blaze and copper eyes.
    out.save();
    out.translate(sit ? 1 : 4, sit ? -18 : -15);
    pixel(-6, 0, 3, 4, outline);
    pixel(4, 0, 3, 4, outline);
    pixel(-5, 1, 11, 10, outline);
    pixel(-6, 3, 13, 7, outline);
    pixel(-7, 5, 15, 4, outline);
    pixel(-4, 10, 9, 2, outline);
    pixel(-5, 1, 2, 3, coat);
    pixel(4, 1, 2, 3, coat);
    pixel(-5, 2, 1, 2, pink);
    pixel(5, 2, 1, 2, pink);
    pixel(-4, 2, 9, 8, coat);
    pixel(-5, 4, 11, 5, coat);
    pixel(-6, 5, 13, 3, coat);
    pixel(-3, 2, 7, 1, highlight);
    pixel(-6, 7, 13, 2, shadeBlue);
    pixel(0, 3, 1, 6, white);
    pixel(-1, 6, 3, 4, white);
    pixel(-2, 8, 5, 3, white);
    pixel(-5, 9, 11, 1, white);
    pixel(-4, 10, 9, 1, white);
    pixel(-2, 11, 5, 1, white);
    for (const x of [-4, 3]) {
      if (snack || (t + 3) % 47 === 0) pixel(x, 6, 2, 1, eye);
      else {
        pixel(x, 5, 2, 3, eye);
        pixel(x, 7, 2, 1, '#ffbe59');
      }
    }
    pixel(-1, 8, 3, 1, pink);
    pixel(0, 9, 1, 1, '#764254');
    out.restore();
    if (snack) {
      pixel(6, -3, 8, 3, '#913750');
      pixel(7, -5, 6, 3, '#ffad35');
      pixel(8, -5, 4, 1, white);
      pixel(-1, -26, 2, 1, '#ff6574');
      pixel(2, -26, 2, 1, '#ff6574');
      pixel(-1, -25, 5, 1, '#ff6574');
      pixel(0, -24, 3, 1, '#ff6574');
      pixel(1, -23, 1, 1, '#ff6574');
    }
  }
  function paint(t, snack) {
    out.drawImage(buffer, 0, 0);
    sparks.forEach(([u, v], i) => {
      if (sin(t * 0.16 + i) > 0.05) {
        pixel(xSun + (u - 0.5) * (23 + v * 23), 96 + v * 51, 2 + u * 5, 1, sun + 'd6');
        pixel(xEnd + 7 + (u - 0.5) * 8, 128 + v * 12, 2, 1, '#ffc26c8b');
      }
      if (night && sin(t * 0.08 + i) > 0.55) pixel(u * width, v * 53, 1, 1, sun);
      if (i < 12 && (night || phase === 2)) {
        const x = u * home + sin(t * 0.06 + i) * 4,
          y = 113 + v * 29 + sin(t * 0.05 + i) * 4;
        pixel(x - 1, y - 1, 4, 4, '#ffdf5c44');
        pixel(x, y, 1, 1, '#fff6a3');
      }
    });
    for (let k = 0; k < 7; k++) {
      const age = (t * 0.32 + k * 6) % 42;
      const dx = home - 16 + sin(age * 0.24) * 2 - age * 0.37;
      pixel(dx, 49 - age, 3 + floor(age * 0.18), 4, 'rgba(255,243,229,' + (0.5 - age * 0.011) + ')');
    }
    if (!night)
      for (let i = 0; i < 3; i++) {
        const x = ((width * 0.42 + t * 0.32 + 12 * i) % (width + 64)) - 32;
        const y = 25 + [5, 0, 8][i] + sin(t / 23 + i) * 2;
        const flap = round(sin(t * 0.48 + i));
        pixel(x, y, 1, 1, ink);
        pixel(x - 2, y - 1, 2, 1, ink);
        pixel(x + 1, y - 1, 2, 1, ink);
        pixel(x - 3, y - 1 - flap, 1, 1, ink);
        pixel(x + 3, y - 1 - flap, 1, 1, ink);
      }
    const cycle = (t + 84) % 310;
    const progress = min(1, cycle / 84, max(0, (239 - cycle) / 84));
    const x = round(dock + 9 + progress * (xEnd - dock - 16));
    const sit = progress === 1 || progress === 0 || snack;
    out.save();
    out.translate(x, deck);
    out.scale(cycle >= 155 ? -1 : 1, 1);
    shorthair(t, sit, snack);
    out.restore();
    return x;
  }
  return { paint, deck };
}
