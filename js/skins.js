// Real-looking objects for lessons whose problem is a little story: water between walls, flowers, asteroids, oranges,
// bananas, houses, candies, thermometers, hills, balloons, hedges and locked rooms. A lesson asks for one with { skin: 'water' } on its array or grid; js/iso.js calls in here.

const SP = Math.sin(50 * Math.PI / 180), CP = Math.cos(50 * Math.PI / 180);
const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
const css = (c, m = 1, a = 1) => `rgba(${c.map((x) => Math.round(Math.min(255, x * m))).join(',')},${a})`;
const INK = '#1d2233';

// Space a skin needs above each block for what sits on top of it (number, flower, roof), and the block's height.
export const HEAD = { water: 0.5, banana: 0.5, flower: 0.95, house: 0.5, rock: 0.55, candy: 0.5, thermo: 0.5, hill: 0.75, coin: 0.5, gas: 0.7 };
export const SIGNED = new Set(['hill', 'thermo']); // drawn between the lowest and the highest value, which may be below zero
const BANANA = 0.17, HOUR = 0.12, CANDY = 0.27, COIN = 0.14; // one banana, gap between hours, one candy, one coin
export const skinHeight = (skin, x, { top: max, low }, { bite, extra = {} }, i) => ({
  water: Math.max(0.12, (2 * x) / (max || 1)),
  banana: x * BANANA + (bite ? (Math.ceil(x / bite) - 1) * HOUR : 0) + 0.06,
  house: 0.8 + (0.7 * x) / (max || 1),
  flower: 0.42, rock: 0.42, thermo: 1.7,
  candy: (x + (extra[i] || 0)) * CANDY + 0.08,
  hill: 0.45 + (1.5 * (x - low)) / (max - low || 1),
  coin: Math.max(0.18, Math.min(8, Math.max(0, x)) * COIN + 0.12),
  gas: 0.35 + (0.85 * Math.max(0, x)) / (max || 1),
}[skin]);

function block(S, u, v, w, d, z, t, col, line) {
  const P = (a, b, e) => S.P(u + a, v + b, e), sd = S.st >= 0 ? w : -w;
  S.poly([P(sd, -d, t), P(sd, d, t), P(sd, d, z), P(sd, -d, z)], css(col, 0.66), line);
  S.poly([P(-w, d, t), P(w, d, t), P(w, d, z), P(-w, d, z)], css(col, 0.8), line);
  S.poly([P(-w, -d, t), P(w, -d, t), P(w, d, t), P(-w, d, t)], css(col), line);
}
function front(S, text, u, v, z, size, color) { // text standing on a front wall
  const c = S.ctx, [x, y] = S.P(u, v, z);
  c.save(); c.translate(x, y); c.transform(S.ct, S.st * SP, 0, CP * 1.2, 0, 0);
  c.font = `700 ${size * S.S}px ${S.mono}`; c.fillStyle = color; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, 0, 0); c.restore();
}
function above(S, text, x, y, px, color, halo) {
  const c = S.ctx; c.font = `700 ${px}px ${S.mono}`; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.lineWidth = px * 0.3; c.strokeStyle = halo; c.strokeText(text, x, y); c.fillStyle = color; c.fillText(text, x, y);
}
const ink = (S, o) => css(o.state === 'dim' ? S.C.line : S.C.ink);
const num = (S, o) => { const [x, y] = S.P(o.u, o.v, o.z + o.h + 0.24); S.ctx.globalAlpha = o.a; above(S, o.text, x, y, Math.max(11, S.S * 0.34), css(S.C.ink), css(S.C.paper)); S.ctx.globalAlpha = 1; };

const wall = (S, o) => block(S, o.u, o.v, o.w / 2, o.d / 2, o.z, o.z + o.h, o.col, ink(S, o));

function flower(S, o, now) {
  const c = S.ctx, soil = o.state === 'dim' ? [168, 140, 112] : [146, 98, 60], t = o.z + o.h, b = o.bloom || 0;
  block(S, o.u, o.v, o.w / 2, o.d / 2, o.z, t, soil, css(S.C.ink));
  if (o.state === 'ok') { const w = o.w / 2, d = o.d / 2; S.poly([S.P(o.u - w, o.v - d, t), S.P(o.u + w, o.v - d, t), S.P(o.u + w, o.v + d, t), S.P(o.u - w, o.v + d, t)], '#6cc04a', css(S.C.ink)); }
  front(S, o.text, o.u, o.v + o.d / 2, o.z + o.h * 0.5, 0.4, '#fff');
  if (b < 0.02) return;
  const R = S.S, sway = S.still ? 0 : Math.sin(now / 700 + o.u) * 0.05 * R, [x, y0] = S.P(o.u, o.v, t), hx = x + sway, hy = y0 - b * 0.62 * R;
  c.lineWidth = Math.max(2, R * 0.07); c.strokeStyle = '#3a8f3a'; c.beginPath(); c.moveTo(x, y0); c.quadraticCurveTo(x, (y0 + hy) / 2, hx, hy); c.stroke();
  c.fillStyle = '#4caf50';
  for (const s of [-1, 1]) { c.beginPath(); c.ellipse(x + s * R * 0.13 * b, y0 - R * 0.2 * b, R * 0.14 * b, R * 0.06 * b, -s * 0.6, 0, 7); c.fill(); }
  c.fillStyle = o.state === 'ok' ? '#ff6fa5' : '#ef4b52'; c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 1;
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; c.beginPath(); c.arc(hx + Math.cos(a) * R * 0.15 * b, hy + Math.sin(a) * R * 0.13 * b, R * 0.115 * b, 0, 7); c.fill(); c.stroke(); }
  c.fillStyle = '#ffd34d'; c.beginPath(); c.arc(hx, hy, R * 0.1 * b, 0, 7); c.fill(); c.stroke();
}

export function rockAt(S, x, y, r, text, edge, now, seed = 1) {
  const c = S.ctx, dir = +text < 0 ? -1 : 1, fl = S.still ? 1 : 0.85 + Math.sin(now / 90 + seed) * 0.15;
  const g = c.createLinearGradient(x, y, x - dir * r * 2.1 * fl, y); g.addColorStop(0, 'rgba(255,150,40,.95)'); g.addColorStop(1, 'rgba(255,80,20,0)');
  c.fillStyle = g; c.beginPath(); c.moveTo(x, y - r * 0.8); c.lineTo(x - dir * r * 2.1 * fl, y); c.lineTo(x, y + r * 0.8); c.closePath(); c.fill(); // the flame trails behind, so it shows the direction
  c.beginPath(); for (let i = 0; i < 11; i++) { const a = (i / 11) * Math.PI * 2, q = r * (0.9 + 0.13 * Math.sin(i * 2.7 + seed)); c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath();
  const s = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r * 1.1); s.addColorStop(0, '#b9a896'); s.addColorStop(1, '#5e5148'); c.fillStyle = s; c.fill(); c.lineWidth = edge ? 3.4 : 1.6; c.strokeStyle = edge || INK; c.stroke();
  c.fillStyle = 'rgba(40,30,25,.28)'; for (const [a, b, k] of [[-0.5, 0.42, 0.17], [0.48, -0.42, 0.14], [0.42, 0.5, 0.1]]) { c.beginPath(); c.arc(x + a * r, y + b * r, k * r, 0, 7); c.fill(); }
  above(S, text, x, y, Math.max(11, S.S * 0.32), '#fff', INK);
}
function rock(S, o, now) {
  const bob = S.still ? 0 : Math.sin(now / 520 + o.u * 1.7) * 0.05, [x, y] = S.P(o.u, o.v, o.z + 0.42 + bob), C = S.C;
  rockAt(S, x, y, o.size * S.S, o.text, { on: css(C.on), ok: css(C.ok), bad: css(C.bad) }[o.state], now, o.u);
}

function orange(S, o, now) {
  const c = S.ctx, t = o.z + o.h, w = o.w / 2, d = o.d / 2;
  block(S, o.u, o.v, w, d, o.z, t, o.state === 'on' ? S.C.on : S.C.dim, css(S.C.ink));
  S.flat(o.text, o.u + w * 0.72, o.v + d * 0.72, t, 0.26, o.state === 'on' ? INK : css(S.C.mute));
  if (o.text === '0') return;
  const rot = o.rot || 0, r = S.S * (0.36 - rot * 0.03), [x, y1] = S.P(o.u, o.v, t), y = y1 - r * 0.72, col = mix([255, 150, 30], [104, 84, 48], rot);
  c.fillStyle = 'rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(x + r * 0.2, y1 + r * 0.1, r * 0.85, r * 0.4, 0, 0, 7); c.fill();
  const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r * 1.05); g.addColorStop(0, css(col, 1.35)); g.addColorStop(1, css(col, 0.82));
  c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = g; c.fill(); c.lineWidth = 1.6; c.strokeStyle = INK; c.stroke();
  c.fillStyle = css(mix([76, 175, 80], [90, 80, 50], rot)); c.beginPath(); c.ellipse(x + r * 0.2, y - r * 0.98, r * 0.3, r * 0.13, -0.5, 0, 7); c.fill(); c.lineWidth = 1; c.stroke();
  if (rot < 0.05) return;
  c.globalAlpha = o.a * rot; c.fillStyle = '#3c4a22';
  for (const [a, b, k] of [[-0.35, 0.1, 0.2], [0.35, 0.35, 0.15], [0.2, -0.4, 0.13], [-0.15, 0.58, 0.1]]) { c.beginPath(); c.arc(x + a * r, y + b * r, k * r, 0, 7); c.fill(); }
  c.fillStyle = css(S.C.ink); for (let i = 0; i < 2; i++) { const a = (S.still ? 0 : now / 380) + i * 3 + o.u; c.beginPath(); c.arc(x + Math.cos(a) * r * 1.15, y - r * 0.75 + Math.sin(a * 1.7) * r * 0.35, Math.max(1.3, r * 0.07), 0, 7); c.fill(); } // flies
}

function banana(S, o) {
  const c = S.ctx, n = +o.text, bite = o.bite || Infinity, W = S.S * 0.43, T = S.S * 0.17;
  block(S, o.u, o.v, o.w / 2, o.d / 2, o.z, o.z + 0.05, S.C.dim, css(S.C.line));
  for (let j = 0; j < n; j++) { // one hour of eating is one shade, with a gap before the next hour
    const hour = bite === Infinity ? 0 : Math.floor(j / bite), [x, y] = S.P(o.u, o.v, o.z + 0.12 + j * BANANA + hour * HOUR), f = j % 2 ? 1 : -1;
    c.beginPath(); c.moveTo(x - f * W, y - T * 0.55); c.quadraticCurveTo(x, y + T * 1.15, x + f * W, y - T * 0.75); c.quadraticCurveTo(x + f * W * 0.2, y - T * 0.15, x - f * W, y - T * 0.55); c.closePath();
    c.fillStyle = hour % 2 ? '#ff9f2e' : '#ffd93b'; c.fill(); c.lineWidth = 1.4; c.lineJoin = 'round'; c.strokeStyle = INK; c.stroke();
    c.fillStyle = '#6b4a1c'; c.beginPath(); c.arc(x + f * W, y - T * 0.75, Math.max(1.4, T * 0.17), 0, 7); c.fill();
  }
}

function house(S, o) {
  const w = o.w / 2 - 0.04, d = o.d / 2 - 0.08, t = o.z + o.h, P = (a, b, e) => S.P(o.u + a, o.v + b, e), line = css(S.C.ink), top = t + 0.42, e = 0.1, off = o.state === 'dim';
  block(S, o.u, o.v, w, d, o.z, t, o.state ? o.col : [250, 236, 208], line);
  const roof = off ? [150, 142, 140] : [196, 84, 62], side = (s) => S.poly([P(s * (w + e), -d - e, t - 0.05), P(s * (w + e), d + e, t - 0.05), P(0, d + e, top), P(0, -d - e, top)], css(roof, s > 0 ? 0.82 : 1), line);
  if (S.st >= 0) { side(-1); side(1); } else { side(1); side(-1); }
  S.poly([P(-w, d, t), P(w, d, t), P(0, d, top - 0.06)], css(o.state ? o.col : [250, 236, 208], 0.86), line);
  const door = [P(-0.12, d, o.z), P(0.12, d, o.z), P(0.12, d, o.z + 0.34), P(-0.12, d, o.z + 0.34)]; S.poly(door, o.state === 'ok' ? INK : '#8a5a35', line, 1.2); // robbed: the door stands open
  for (const s of [-1, 1]) { const x = s * w * 0.62; S.poly([P(x - 0.09, d, o.z + 0.16), P(x + 0.09, d, o.z + 0.16), P(x + 0.09, d, o.z + 0.34), P(x - 0.09, d, o.z + 0.34)], off ? '#555b70' : '#ffe27a', line, 1.2); }
  front(S, '$' + o.text, o.u, o.v + d, o.z + 0.34 + (o.h - 0.34) * 0.52, 0.4, o.state === 'ok' ? '#fff' : off ? css(S.C.mute) : INK);
}

const SWEETS = [[239, 83, 80], [66, 165, 245], [102, 187, 106], [255, 167, 38], [171, 71, 188]];
function candy(S, o) { // the spare candies a kid would get are the see-through ones on top
  const c = S.ctx, own = +o.text, n = own + (o.extra || 0), r = S.S * 0.165;
  block(S, o.u, o.v, o.w / 2, o.d / 2, o.z, o.z + 0.05, o.state ? o.col : S.C.dim, css(S.C.ink));
  for (let j = 0; j < n; j++) {
    const [x, y] = S.P(o.u, o.v, o.z + 0.2 + j * CANDY), col = SWEETS[(j + Math.round(o.u * 3) + 50) % 5];
    c.globalAlpha = o.a * (j < own ? 1 : 0.5); c.lineWidth = 1.4; c.strokeStyle = j < own ? INK : css(S.C.ink); c.fillStyle = css(col, 1.2); c.lineJoin = 'round';
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(x + s * r * 0.8, y); c.lineTo(x + s * r * 2.1, y - r * 0.75); c.lineTo(x + s * r * 1.8, y); c.lineTo(x + s * r * 2.1, y + r * 0.75); c.closePath(); c.fill(); c.stroke(); }
    c.fillStyle = css(col); c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = Math.max(1, r * 0.22); c.beginPath(); c.arc(x, y, r * 0.55, 3.4, 5); c.stroke();
  }
  c.globalAlpha = o.a;
}

function thermo(S, o) { // the mercury stands as high as the temperature, and goes from blue to red
  const c = S.ctx, R = S.S, [x, yb] = S.P(o.u, o.v, o.z + 0.2), [, yt] = S.P(o.u, o.v, o.z + o.h), b = R * 0.27, w = R * 0.15, f = o.fill, off = o.state === 'dim';
  const col = off ? [150, 154, 165] : f < 0.33 ? mix([47, 128, 237], [32, 178, 170], f * 3) : f < 0.66 ? mix([140, 190, 70], [245, 166, 35], f * 3 - 1) : mix([245, 150, 35], [229, 57, 53], f * 3 - 2), edge = { on: S.C.on, ok: S.C.ok, bad: S.C.bad }[o.state];
  const shape = (g) => { c.beginPath(); c.arc(x, yb, b + g, -Math.PI / 2 + 0.6, -Math.PI / 2 - 0.6 + Math.PI * 2); c.lineTo(x - w - g, yt + w); c.arc(x, yt + w, w + g, Math.PI, 0); c.closePath(); };
  if (edge) { shape(R * 0.09); c.fillStyle = css(edge); c.fill(); }
  shape(0); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 1.8; c.strokeStyle = INK; c.stroke();
  c.fillStyle = css(col); c.beginPath(); c.arc(x, yb, b * 0.72, 0, 7); c.fill();
  const top = yb - b - (yb - b - yt - w * 1.2) * (0.12 + 0.84 * f); c.beginPath(); c.roundRect(x - w * 0.5, top, w, yb - top, w * 0.5); c.fill();
  c.strokeStyle = 'rgba(29,34,51,.55)'; c.lineWidth = 1.2; for (let i = 0; i < 5; i++) { const y = yb - b - ((yb - b - yt - w) * i) / 4.4; c.beginPath(); c.moveTo(x + w * 0.35, y); c.lineTo(x + w, y); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.arc(x - b * 0.25, yb - b * 0.25, b * 0.16, 0, 7); c.fill();
}

function hill(S, o, now) { // the biker stands on the point the lesson is at
  const c = S.ctx, w = o.w / 2 + 0.1, d = o.d / 2, t = o.z + o.h, P = (a, b, e) => S.P(o.u + a, o.v + b, e), g = Math.min(0.22, o.h * 0.4), grass = [118, 190, 84];
  block(S, o.u, o.v, w, d, o.z, t - g, [166, 124, 82], css(S.C.ink)); block(S, o.u, o.v, w, d, t - g, t, grass, css(S.C.ink));
  if (o.fill > 0.95) S.poly([P(-w, -d, t), P(w, -d, t), P(w, d, t), P(-w, d, t)], '#fff', css(S.C.ink)); // snow on the top
  front(S, o.text, o.u, o.v + d, o.z + Math.max(0.16, (o.h - g) / 2), 0.4, '#fff');
  if (o.state !== 'on' && o.state !== 'ok') return;
  const [x, y0] = S.P(o.u, o.v, t), r = S.S * 0.13, y = y0 - r, turn = S.still ? 0 : now / 260;
  c.lineCap = 'round'; c.strokeStyle = INK; c.fillStyle = '#fff'; c.lineWidth = Math.max(1.6, r * 0.24);
  for (const s of [-1, 1]) { c.beginPath(); c.arc(x + s * r * 1.35, y, r, 0, 7); c.fill(); c.stroke(); c.save(); c.lineWidth = 1; c.beginPath(); for (let i = 0; i < 3; i++) { const a = turn + (i * Math.PI) / 3; c.moveTo(x + s * r * 1.35 - Math.cos(a) * r, y - Math.sin(a) * r); c.lineTo(x + s * r * 1.35 + Math.cos(a) * r, y + Math.sin(a) * r); } c.stroke(); c.restore(); }
  const line = (col, ...p) => { c.strokeStyle = col; c.beginPath(); p.forEach(([a, b], i) => c[i ? 'lineTo' : 'moveTo'](x + a * r, y + b * r)); c.stroke(); };
  line('#e5483a', [-1.35, 0], [-0.6, -1.3], [0.9, -1.2], [0, 0], [-1.35, 0]); line('#e5483a', [1.35, 0], [0.85, -1.7]);
  c.lineWidth = Math.max(2.4, r * 0.42); line('#3451d1', [-0.6, -1.7], [0.15, -3]); line('#3451d1', [0.1, -2.7], [0.9, -1.8]); line(INK, [-0.6, -1.6], [0.35, -1], [0, 0]);
  c.fillStyle = '#f0b48a'; c.beginPath(); c.arc(x + r * 0.35, y - r * 3.7, r * 0.55, 0, 7); c.fill(); c.lineWidth = 1.2; c.strokeStyle = INK; c.stroke(); c.fillStyle = '#f5b82e'; c.beginPath(); c.arc(x + r * 0.35, y - r * 3.8, r * 0.62, Math.PI, 0); c.fill(); c.stroke();
}

function hedge(S, o) {
  const c = S.ctx, w = o.w / 2 + 0.05, d = o.d / 2 + 0.05, t = o.z + o.h; block(S, o.u, o.v, w, d, o.z, t, [74, 146, 78], '#1f4a2a');
  for (let i = 0; i < 9; i++) { const a = ((i * 0.618 + o.u * 0.31 + 9) % 1) * 1.7 - 0.85, b = ((i * 0.37 + o.v * 0.23 + 9) % 1) * 1.7 - 0.85, [x, y] = S.P(o.u + a * w, o.v + b * d, t); c.fillStyle = i % 3 ? 'rgba(150,214,120,.75)' : 'rgba(30,84,44,.55)'; c.beginPath(); c.ellipse(x, y, S.S * 0.07, S.S * 0.045, i, 0, 7); c.fill(); }
}

function room(S, o, now) { // locked until its key is found, then the door opens
  const c = S.ctx, w = 0.52, d = 0.42, t = o.z + 0.85, line = css(S.C.ink), P = (a, e) => S.P(o.u + a, o.v + d, o.z + e), k = o.open || 0;
  block(S, o.u, o.v, w, d, o.z, t, o.state ? o.col : [236, 226, 206], line);
  S.flat(o.text, o.u, o.v, t, 0.44, o.state === 'ok' ? '#fff' : o.state === 'on' ? INK : '#1d2233');
  S.poly([P(-0.2, 0), P(0.2, 0), P(0.2, 0.64), P(-0.2, 0.64)], '#ffe9a8', line, 1.3); // light behind the door
  const x = -0.2 + 0.4 * (1 - 0.8 * k); S.poly([P(-0.2, 0), P(x, 0), P(x, 0.64), P(-0.2, 0.64)], '#8a5a35', line, 1.3);
  const R = S.S;
  if (!o.state) { const [a, b] = P(0.02, 0.26), z = R * 0.1; c.lineWidth = z * 0.42; c.strokeStyle = '#d9dbe3'; c.beginPath(); c.arc(a, b - z * 0.7, z * 0.62, Math.PI, 0); c.stroke(); c.fillStyle = '#f5b82e'; c.strokeStyle = INK; c.lineWidth = 1.2; c.beginPath(); c.roundRect(a - z, b - z * 0.6, z * 2, z * 1.6, z * 0.3); c.fill(); c.stroke(); }
  if (o.state === 'on' && k < 0.05) { // its key
    const [a, b0] = S.P(o.u, o.v, t), b = b0 - R * (0.5 + (S.still ? 0 : Math.sin(now / 400) * 0.05)), z = R * 0.12;
    const path = () => { c.beginPath(); c.arc(a - z * 1.3, b, z, 0, 7); c.moveTo(a - z * 0.3, b); c.lineTo(a + z * 2.3, b); c.moveTo(a + z * 1.5, b); c.lineTo(a + z * 1.5, b + z * 0.9); c.moveTo(a + z * 2.2, b); c.lineTo(a + z * 2.2, b + z * 0.9); };
    c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = z * 1.25; path(); c.stroke(); c.strokeStyle = '#ffc93c'; c.lineWidth = z * 0.62; path(); c.stroke();
  }
}

const AIR = [[239, 83, 80], [66, 165, 245], [255, 167, 38], [171, 71, 188], [38, 166, 154]];
function balloon(S, o, now) {
  const c = S.ctx, p = o.popped || 0, sway = S.still || p ? 0 : Math.sin(now / 600 + o.u) * 0.03, [x, y] = S.P(o.u, o.v, 0.5 + sway), rx = (o.w / 2) * S.S * Math.hypot(S.ct, S.st * SP), ry = S.S * 0.41, tilt = Math.atan2(S.st * SP, S.ct), col = AIR[o.tint % 5];
  c.save(); c.translate(x, y); c.rotate(tilt);
  if (p > 0.6) { c.setLineDash([5, 5]); c.lineWidth = 1.8; c.strokeStyle = css(S.C.ok); c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, 7); c.stroke(); c.setLineDash([]); } // popped: only the outline of where it was
  else {
    c.strokeStyle = css(S.C.mute); c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, ry); c.quadraticCurveTo(S.S * 0.12, ry * 1.5, 0, ry * 1.9); c.stroke();
    const g = c.createRadialGradient(-rx * 0.3, -ry * 0.5, ry * 0.1, 0, 0, rx); g.addColorStop(0, css(col, 1.45)); g.addColorStop(0.5, css(col)); g.addColorStop(1, css(col, 0.78));
    c.fillStyle = g; c.strokeStyle = INK; c.lineWidth = 1.7; c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(0, ry * 0.95); c.lineTo(-ry * 0.2, ry * 1.25); c.lineTo(ry * 0.2, ry * 1.25); c.closePath(); c.fillStyle = css(col, 0.8); c.fill(); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(-rx * 0.45, -ry * 0.42, rx * 0.2, ry * 0.15, -0.2, 0, 7); c.fill();
  }
  c.restore();
  const px = Math.max(11, S.S * 0.34); if (p > 0.6) above(S, o.text, x, y, px, css(S.C.ok), css(S.C.paper)); else above(S, o.text, x, y, px, '#fff', INK);
}
export function drawArrow(S, o) { // an arrow shot up the wall at x
  const c = S.ctx, [x0, y0] = S.P(o.u, o.v + o.d, 0.5), [x1, y1] = S.P(o.u, o.v - 0.25, 0.5), a = Math.atan2(y1 - y0, x1 - x0), z = S.S * 0.3;
  if (Math.hypot(x1 - x0, y1 - y0) < 2) return;
  const at = (x, y, t, s) => [x + Math.cos(a) * t + Math.cos(a + 1.57) * s, y + Math.sin(a) * t + Math.sin(a + 1.57) * s];
  c.globalAlpha = o.a; c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.strokeStyle = '#c98b4b'; c.lineWidth = 3.2; c.stroke();
  S.poly([[...at(x1, y1, z * 0.7, 0)], [...at(x1, y1, -z * 0.35, z * 0.45)], [...at(x1, y1, -z * 0.35, -z * 0.45)]], css(S.C.bad), INK);
  for (const s of [-1, 1]) S.poly([at(x0, y0, 0, 0), at(x0, y0, -z * 0.5, s * z * 0.4), at(x0, y0, z * 0.5, s * z * 0.4), at(x0, y0, z, 0)], '#fff', INK, 1.3);
  c.globalAlpha = 1;
}

function coin(S, o) { // stack of gold coins representing value
  const c = S.ctx, R = S.S, val = +o.text || 0, n = Math.max(1, Math.min(8, Math.round(val / (val > 8 ? 5 : 1)) || 1));
  const rx = R * 0.36, ry = rx * SP, edge = { on: S.C.on, ok: S.C.ok, bad: S.C.bad }[o.state];
  block(S, o.u, o.v, o.w / 2, o.d / 2, o.z, o.z + 0.06, o.state ? o.col : S.C.dim, css(S.C.ink));
  for (let j = 0; j < n; j++) {
    const [x, y] = S.P(o.u, o.v, o.z + 0.12 + j * COIN), t = R * 0.1;
    c.lineWidth = 1.4; c.strokeStyle = edge ? css(edge) : '#8c5f00';
    c.beginPath(); c.ellipse(x, y + t, rx, ry, 0, 0, Math.PI); c.lineTo(x - rx, y); c.ellipse(x, y, rx, ry, 0, Math.PI, 0, true); c.closePath();
    c.fillStyle = o.state === 'dim' ? '#9e9784' : '#c98e0b'; c.fill(); c.stroke();
    c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7);
    c.fillStyle = o.state === 'dim' ? '#c2bba8' : j === n - 1 ? '#ffd84d' : '#f5be2e'; c.fill(); c.stroke();
    if (j === n - 1) { c.strokeStyle = 'rgba(140,95,0,.45)'; c.lineWidth = 1.1; c.beginPath(); c.ellipse(x, y, rx * 0.72, ry * 0.72, 0, 0, 7); c.stroke(); }
  }
}

function gas(S, o) { // road segment with a tiny red fuel pump on top
  const c = S.ctx, R = S.S, t = o.z + o.h, line = css(S.C.ink);
  block(S, o.u, o.v, o.w / 2, o.d / 2, o.z, t, o.state ? o.col : [224, 226, 232], line);
  const [x, y] = S.P(o.u, o.v, t), pw = R * 0.28, ph = R * 0.36;
  c.fillStyle = o.state === 'bad' ? css(S.C.bad) : '#e5484d'; c.strokeStyle = INK; c.lineWidth = 1.4;
  c.beginPath(); c.roundRect(x - pw / 2, y - ph, pw, ph, R * 0.05); c.fill(); c.stroke();
  c.fillStyle = '#fff5cc'; c.fillRect(x - pw * 0.32, y - ph * 0.82, pw * 0.64, ph * 0.3);
  c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x + pw / 2, y - ph * 0.65); c.quadraticCurveTo(x + pw * 0.95, y - ph * 0.4, x + pw * 0.65, y - ph * 0.1); c.stroke();
  front(S, o.text, o.u, o.v + o.d / 2, o.z + o.h * 0.5, 0.34, o.state === 'ok' ? '#fff' : INK);
}

function queen(S, o) { // chessboard square with a golden queen crown when occupied
  const c = S.ctx, R = S.S, t = o.z + o.h, dark = (o.chess || 0) % 2 === 1;
  const base = o.state === 'ok' ? S.C.ok : o.state === 'bad' ? S.C.bad : o.state === 'on' ? S.C.on : dark ? [168, 134, 98] : [242, 228, 204];
  block(S, o.u, o.v, o.w / 2, o.d / 2, o.z, t, base, css(S.C.ink));
  if (o.text !== 'Q') { if (o.text && o.text !== '.') S.flat(o.text, o.u, o.v, t, 0.38, o.state === 'ok' ? '#fff' : INK); return; }
  const [x, y] = S.P(o.u, o.v, t), s = R * 0.3;
  c.fillStyle = '#ffd34d'; c.strokeStyle = INK; c.lineWidth = 1.6; c.lineJoin = 'round';
  c.beginPath();
  c.moveTo(x - s * 0.85, y - s * 0.05);
  c.lineTo(x - s * 1.05, y - s * 1.15);
  c.lineTo(x - s * 0.42, y - s * 0.55);
  c.lineTo(x, y - s * 1.4);
  c.lineTo(x + s * 0.42, y - s * 0.55);
  c.lineTo(x + s * 1.05, y - s * 1.15);
  c.lineTo(x + s * 0.85, y - s * 0.05);
  c.closePath(); c.fill(); c.stroke();
  for (const [dx, dy] of [[-1.05, -1.2], [0, -1.45], [1.05, -1.2]]) { c.beginPath(); c.arc(x + dx * s, y + dy * s, s * 0.14, 0, 7); c.fill(); c.stroke(); }
}

const DRAW = { water: wall, flower, rock, orange, banana, house, candy, thermo, hill, hedge, room, balloon, coin, gas, queen };
export function drawSkin(S, o, now) { S.ctx.globalAlpha = o.a; DRAW[o.skin](S, o, now); S.ctx.globalAlpha = 1; }

// Water between two walls: as high as the shorter one. Drawn over the walls, then whatever stands in front of it or
// sticks out of it is drawn again.
export function drawWater(S, o, now, bars) {
  const c = S.ctx, x0 = o.u - o.w / 2, v0 = o.v - o.d / 2, v1 = o.v + o.d / 2, slosh = S.still ? 0 : 0.022 + 0.09 * Math.exp(-Math.max(0, now - S.t0) / 650), N = Math.max(8, Math.round(o.w * 5));
  const lev = (i, k) => Math.max(0.02, o.h + slosh * (Math.sin(i * 0.9 + now / 330 + k) + 0.5 * Math.sin(i * 0.43 - now / 510)) * Math.min(1, o.h * 3) - slosh);
  const edge = (v, k) => Array.from({ length: N + 1 }, (_, i) => S.P(x0 + (o.w * i) / N, v, lev(i, k))), f = edge(v1, 0), b = edge(v0, 1.4);
  c.globalAlpha = o.a;
  const yT = Math.min(...f.map((p) => p[1])), yB = Math.max(S.P(x0, v1)[1], S.P(x0 + o.w, v1)[1]), g = c.createLinearGradient(0, yT, 0, yB); g.addColorStop(0, 'rgba(64,170,245,.62)'); g.addColorStop(1, 'rgba(18,92,190,.78)');
  S.poly([...b, ...[...f].reverse()], 'rgba(128,208,255,.66)');
  S.poly([...f, S.P(x0 + o.w, v1), S.P(x0, v1)], g);
  c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 2; c.beginPath(); f.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); c.stroke();
  if (!S.still) for (let i = 0; i < Math.min(9, 2 + o.w); i++) { // bubbles
    const t = (now / 2600 + i * 0.37) % 1, [x, y] = S.P(x0 + o.w * ((i * 0.618 + 0.13) % 1), v1, o.h * 0.9 * t); c.globalAlpha = o.a * 0.7 * Math.sin(Math.PI * t); c.beginPath(); c.arc(x, y, S.S * (0.035 + 0.02 * (i % 3)), 0, 7); c.strokeStyle = '#fff'; c.lineWidth = 1.2; c.stroke();
  }
  c.globalAlpha = 1;
  const near = o.u + (S.st >= 0 ? 1 : -1) * o.w / 2;
  for (const q of bars) {
    if (Math.abs(q.u - near) < q.w) wall(S, q);
    else if (q.u > x0 && q.u < x0 + o.w && q.h > o.h + 0.03) block(S, q.u, q.v, q.w / 2, q.d / 2, o.h, q.h, q.col, ink(S, q));
  }
}
export const drawNumber = (S, o) => {
  if (o.skin === 'candy' && o.extra) num(S, { ...o, text: `${o.text}+${o.extra}` });
  else if (['water', 'banana', 'candy', 'thermo', 'coin'].includes(o.skin)) num(S, o);
};

// Trapped water column sitting directly on top of a single wall bar (for Trapping Rain Water).
export function drawPool(S, o, now) {
  if (o.ph <= 0.01) return;
  const c = S.ctx, w = o.w / 2, d = o.d / 2, z0 = o.z + o.h, z1 = z0 + o.ph, slosh = S.still ? 0 : Math.sin(now / 360 + o.u * 1.4) * 0.025;
  const P = (a, b, e) => S.P(o.u + a, o.v + b, e);
  c.globalAlpha = o.a;
  S.poly([P(-w, -d, z1 + slosh), P(w, -d, z1 - slosh), P(w, d, z1 - slosh), P(-w, d, z1 + slosh)], 'rgba(116,204,255,.78)', 'rgba(255,255,255,.7)', 1.2);
  S.poly([P(-w, d, z1 + slosh), P(w, d, z1 - slosh), P(w, d, z0), P(-w, d, z0)], 'rgba(34,130,224,.72)');
  const sd = S.st >= 0 ? w : -w;
  S.poly([P(sd, -d, z1 + (sd > 0 ? -slosh : slosh)), P(sd, d, z1 + (sd > 0 ? -slosh : slosh)), P(sd, d, z0), P(sd, -d, z0)], 'rgba(20,96,192,.72)');
  c.globalAlpha = 1;
}

export function drawTrend(S, o, bars) { // a price chart along the front edge of the bars
  if (bars.length < 2) return;
  const c = S.ctx, p = [...bars].sort((a, b) => a.u - b.u).map((b) => S.P(b.u, b.v + b.d / 2, b.z + b.h));
  c.globalAlpha = o.a; c.lineJoin = 'round'; for (const [col, w] of [[css(S.C.paper), 6], [css(S.C.accent), 3]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((q, i) => c[i ? 'lineTo' : 'moveTo'](...q)); c.stroke(); }
  for (const [x, y] of p) { c.beginPath(); c.arc(x, y, Math.max(3, S.S * 0.075), 0, 7); c.fillStyle = css(S.C.card); c.fill(); c.strokeStyle = css(S.C.accent); c.lineWidth = 2.4; c.stroke(); }
  c.globalAlpha = 1;
}

export function drawBurst(S, k, now) { // an asteroid blowing up, or a balloon popping
  const t = (now - k.t0) / 700; if (t < 0 || t > 1) return;
  if (k.tint !== undefined) {
    const c = S.ctx, [x, y] = S.P(k.u, k.v, 0.5); c.fillStyle = css(AIR[k.tint % 5]); c.strokeStyle = INK; c.lineWidth = 1; c.globalAlpha = 1 - t * t;
    for (let i = 0; i < 14; i++) { const a = i * 2.4, q = S.S * (0.3 + (0.9 + (i % 4) * 0.35) * t); c.save(); c.translate(x + Math.cos(a) * q * 1.3, y + Math.sin(a) * q * 0.7 + t * t * S.S * 0.9); c.rotate(a + t * 6); c.beginPath(); c.ellipse(0, 0, S.S * 0.12, S.S * 0.06, 0, 0, 7); c.fill(); c.stroke(); c.restore(); }
    c.globalAlpha = 1; return;
  }
  const c = S.ctx, [x, y] = S.P(k.u, k.v, 0.42), R = S.S;
  c.globalAlpha = (1 - t) * 0.85; const g = c.createRadialGradient(x, y, 0, x, y, R * (0.3 + t)); g.addColorStop(0, '#fff6c2'); g.addColorStop(0.45, '#ffa726'); g.addColorStop(1, 'rgba(229,72,40,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, R * (0.3 + t), 0, 7); c.fill();
  c.globalAlpha = 1 - t; for (let i = 0; i < 12; i++) { const a = i * 2.4, q = R * (0.25 + (0.7 + (i % 4) * 0.22) * t); c.fillStyle = i % 3 ? '#7a6a5d' : '#ff8a30'; c.beginPath(); c.arc(x + Math.cos(a) * q, y + Math.sin(a) * q * 0.8 + t * t * R * 0.4, R * 0.075 * (1 - t * 0.5), 0, 7); c.fill(); }
  c.globalAlpha = 1;
}
