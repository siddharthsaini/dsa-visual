// 3D scene engine. Turns a step's parts into objects on a tilted floor, keeps every object
// alive between steps, and animates the difference: blocks slide and swap, pointers glide,
// values fly from the cell they came from to the cell they land in.

import { HEAD, SIGNED, skinHeight, drawSkin, drawWater, drawPool, drawTrend, drawNumber, drawBurst, drawArrow, rockAt } from './skins.js';

const DEG = Math.PI / 180;
const THETA0 = 17 * DEG, PHI = 50 * DEG, SP = Math.sin(PHI), CP = Math.cos(PHI);
const GAP = 0.2, HUD_H = 58, MIN = 13.5; // MIN: smallest scale before a wide scene scrolls sideways instead
const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (t) => (t < 0 ? 0 : t > 1 ? 1 : t);
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const back = (t) => { const c = 1.5; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
const cellW = (len) => Math.max(1, 0.45 + len * 0.27);
const keyOf = (p) => p.type + '|' + p.label;
const BLOCKY = new Set(['tree', 'ntree', 'graph', 'grid', 'ivals']);

// ---------- Measuring: sizes are fixed per lesson so nothing jumps between steps ----------

const pinStack = (ptr = {}) => { const c = {}; let m = 0; for (const v of Object.values(ptr)) m = Math.max(m, (c[v] = (c[v] || 0) + 1)); return m; };
const treeDepth = (a) => { let last = 0; a.forEach((v, i) => { if (v != null) last = i; }); return Math.floor(Math.log2(last + 1)); };
const leaves = (n) => (n.kids && n.kids.length ? n.kids.reduce((s, k) => s + leaves(k), 0) : 1);
const ndepth = (n) => (n.kids && n.kids.length ? 1 + Math.max(...n.kids.map(ndepth)) : 0);

export function measure(steps) {
  const specs = {};
  for (const s of steps) for (const p of s.parts) {
    if (p.type === 'vars') continue;
    const q = specs[keyOf(p)] ||= { type: p.type, label: p.label || '', lo: 0, hi: 0, len: 1, pins: 0, depth: 0, leaves: 1, max: 1, tags: false, rows: 0, cols: 0, a: Infinity, b: -Infinity, bars: false, head: false };
    if (p.type === 'array' || p.type === 'list') {
      const pv = Object.values(p.ptr || {});
      q.hi = Math.max(q.hi, p.items.length - 1, ...pv.map((v) => Math.min(v, p.items.length)));
      q.lo = Math.min(q.lo, ...pv.map((v) => Math.max(v, -1)));
      q.len = Math.max(q.len, ...p.items.map((x) => x.length));
      q.pins = Math.max(q.pins, pinStack(p.ptr));
      if (p.skin) { q.skin = p.skin; const m = p.raw.map((x) => (SIGNED.has(p.skin) ? +x : Math.abs(+x))); q.top = Math.max(q.top ?? -Infinity, ...m); q.low = Math.min(q.low ?? Infinity, ...m); q.tall = Math.max(q.tall || 0, ...m.map((x, i) => skinHeight(p.skin, x, q, p, i) + (p.pool ? (2 * (p.pool[i] || 0)) / (q.top || 1) : 0))); }
      if (p.bars) { q.bars = true; const m = p.raw.map((x) => Math.abs(+x) || 0); q.max = Math.max(q.max, ...m); q.min = Math.min(q.min ?? Infinity, ...m); }
      if (p.type === 'list') { q.hi = Math.max(q.hi, p.items.length); if (p.rev) q.lo = -1; }
    } else if (p.type === 'map') {
      q.hi = Math.max(q.hi, p.entries.length - 1);
      q.len = Math.max(q.len, ...p.entries.map(([k, v]) => k.length + v.length + 3));
    } else if (p.type === 'grid') {
      q.rows = p.cells.length; q.cols = p.cells[0].length; q.head = !!(p.rows || p.cols);
      q.len = Math.max(q.len, ...p.cells.flat().map((x) => String(x).length));
    } else if (p.type === 'tree') {
      q.depth = Math.max(q.depth, treeDepth(p.items)); if (p.tag && Object.keys(p.tag).length) q.tags = true;
    } else if (p.type === 'ntree') { q.depth = Math.max(q.depth, ndepth(p.root)); q.leaves = Math.max(q.leaves, leaves(p.root)); }
    else if (p.type === 'graph') q.room = p.skin === 'room';
    else if (p.type === 'ivals') { q.rows = p.items.length; for (const [a, b] of p.items) { q.a = Math.min(q.a, a); q.b = Math.max(q.b, b); } }
  }
  for (const q of Object.values(specs)) {
    q.cw = cellW(q.len); q.lead = 0;
    if (q.bars) q.base = q.min > q.max / 2 ? q.min - (q.max - q.min) * 0.35 : 0; // close values: exaggerate the difference
    if (q.type === 'array' || q.type === 'map') {
      q.pitch = q.cw + GAP; q.w = (q.hi - q.lo + 1) * q.pitch - GAP; q.d = q.type === 'map' ? 1.15 : 1.5;
      q.rise = (q.skin ? q.tall + HEAD[q.skin] : q.bars ? 2 : 0.55) + (q.pins ? 0.2 + q.pins * 0.5 : 0);
    } else if (q.type === 'list') { q.pitch = 1.75; q.w = (q.hi - q.lo + 1) * 1.75; q.d = 1.2; q.rise = 0.6 + (q.pins ? 0.2 + q.pins * 0.5 : 0); }
    else if (q.type === 'grid') { q.pitch = q.cw + GAP; q.w = (q.cols + (q.head ? 1 : 0)) * q.pitch; q.d = (q.rows + (q.head ? 1 : 0)) * 1.2; q.rise = 1; }
    else if (q.type === 'tree') { q.w = Math.max(2.4, 2 ** q.depth * 1.22); q.pv = q.tags ? 2 : 1.5; q.d = q.depth * q.pv + 1 + (q.tags ? 0.6 : 0); q.rise = 0.9; }
    else if (q.type === 'ntree') { q.w = Math.max(2.4, q.leaves * 1.2); q.pv = 1.5; q.d = q.depth * 1.5 + 1; q.rise = 0.9; }
    else if (q.type === 'graph') { q.w = 7; q.d = q.room ? 5.6 : 4.9; q.rise = q.room ? 1.5 : 0.9; }
    else if (q.type === 'ivals') { q.sc = Math.min(1.6, 11 / (q.b - q.a)); q.w = (q.b - q.a) * q.sc + 0.6; q.d = q.rows * 1.15 + 0.6; q.rise = 1.2; }
    if (BLOCKY.has(q.type)) q.rise += 0.45;
    else q.lead = Math.min(3, 0.5 + Math.max(...wrapLabel(q.label).map((l) => l.length)) * 0.19);
  }
  return specs;
}

function wrapLabel(s) {
  if (s.length <= 12) return [s];
  const out = ['']; for (const w of s.split(' ')) { const c = out[out.length - 1]; if (c && (c + ' ' + w).length > 14) out.push(w); else out[out.length - 1] = c ? c + ' ' + w : w; }
  return out;
}

// ---------- Placing parts on the floor ----------

const T0 = { s: Math.sin(THETA0), c: Math.cos(THETA0) };
function stackRows(keys, specs, out, u, v0) {
  let v = v0, first = true;
  for (const k of keys) {
    const q = specs[k];
    if (!first) v += (q.rise * CP) / (T0.c * SP) * 0.82 + 0.25;
    out[k] = { u, v }; v += q.d; first = false;
  }
  return v - v0;
}
function place(keys, specs, mode) {
  const out = {}, big = keys.filter((k) => BLOCKY.has(specs[k].type)), rest = keys.filter((k) => !BLOCKY.has(specs[k].type));
  if (mode === 'stack' || !big.length) { stackRows(keys, specs, out, 0, 0); return out; }
  if (mode === 'side') {
    const dl = stackRows(big, specs, out, 0, 0);
    if (rest.length) {
      const wl = Math.max(...big.map((k) => specs[k].w)), wr = Math.max(...rest.map((k) => specs[k].w)), lead = Math.max(...rest.map((k) => specs[k].lead));
      const du = wl / 2 + lead + 0.5 + wr / 2, tmp = {}, dr = stackRows(rest, specs, tmp, 0, 0);
      const dv = -du * (T0.s / T0.c) + (dl - dr) / 2;
      for (const k of rest) out[k] = { u: tmp[k].u + du, v: tmp[k].v + dv };
    }
    return out;
  }
  const total = big.reduce((s, k) => s + specs[k].w, 0) + (big.length - 1) * 1.2; let x = -total / 2, d = 0;
  for (const k of big) { const c = x + specs[k].w / 2; out[k] = { u: c, v: -c * (T0.s / T0.c) }; x += specs[k].w + 1.2; d = Math.max(d, specs[k].d); }
  stackRows(rest, specs, out, 0, d + (rest.length ? (specs[rest[0]].rise * CP) / (T0.c * SP) + 0.3 : 0));
  return out;
}
const proj = (u, v, z, s = T0.s, c = T0.c) => [u * c - v * s, (u * s + v * c) * SP - z * CP];
function bounds(pos, specs) {
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const [k, o] of Object.entries(pos)) {
    const q = specs[k];
    for (const u of [o.u - q.w / 2 - q.lead, o.u + q.w / 2]) for (const v of [o.v, o.v + q.d]) for (const z of [0, q.rise]) {
      const [x, y] = proj(u, v, v === o.v ? z : 0); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
  }
  return { x0, x1, y0, y1 };
}

// ---------- Building objects ----------

let nextId = 1;
// Give each item of a sequence a lasting identity, so we can tell "moved" from "changed".
function identify(items, old) {
  const ids = Array(items.length).fill(null);
  if (!old) return items.map((x) => (x == null ? null : nextId++));
  const used = new Set(), free = (i) => old.items[i] != null && !used.has(i);
  items.forEach((x, i) => { if (x != null && old.items[i] === x) { ids[i] = old.ids[i]; used.add(i); } });
  items.forEach((x, i) => {
    if (x == null || ids[i]) return;
    let best = -1; old.items.forEach((y, j) => { if (y === x && free(j) && (best < 0 || Math.abs(j - i) < Math.abs(best - i))) best = j; });
    if (best >= 0) { ids[i] = old.ids[best]; used.add(best); }
  });
  if (old.items.length === items.length) items.forEach((x, i) => { if (x != null && !ids[i] && free(i)) { ids[i] = old.ids[i]; used.add(i); } });
  return ids.map((id, i) => id ?? (items[i] == null ? null : nextId++));
}

export function buildScene(step, specs, mode, prevSeq = {}) {
  const parts = step.parts.filter((p) => p.type !== 'vars'), objs = new Map(), seq = {};
  const keys = parts.map(keyOf), pos = place(keys, specs, mode);
  const add = (key, o) => objs.set(key, { a: 1, z: 0, state: '', ...o });
  const oldSeq = (p, k) => {
    if (prevSeq[k]) return prevSeq[k];
    const alt = Object.keys(prevSeq).find((x) => x.startsWith(p.type + '|') && !keys.includes(x)); // same thing, renamed label
    return alt && prevSeq[alt];
  };
  for (const p of parts) {
    const k = keyOf(p), q = specs[k], { u: U, v: Vv } = pos[k], hi = p.hi || {};
    const lift = (s) => (s === 'on' || s === 'ok' ? 0.16 : s === 'bad' ? 0.08 : 0);
    if (q.label) {
      if (BLOCKY.has(p.type)) add(k + '#l', { kind: 'label', u: U, v: Vv - 0.45, z: q.room ? 1.5 : p.type === 'grid' || p.type === 'ivals' ? 0.9 : 0.55, lines: [q.label], align: 'center' });
      else add(k + '#l', { kind: 'label', u: U - q.w / 2 - 0.35, v: Vv + 0.5, lines: wrapLabel(q.label), align: 'right' });
    }
    const pins = (ptr, at) => {
      const c = {};
      for (const [name, raw] of Object.entries(ptr || {})) {
        const i = Math.max(-1, Math.min(raw, p.items.length)), n = (c[i] = (c[i] || 0) + 1) - 1, t = at(i);
        add(k + '#p' + name, { kind: 'pin', u: t.u, v: t.v - 0.42, z: t.top + 0.2 + n * 0.52, text: name, tip: n === 0 ? 1 : 0 });
      }
    };
    if (p.type === 'array') {
      const at = (i) => U - q.w / 2 + q.cw / 2 + (i - q.lo) * q.pitch;
      const ids = identify(p.items, oldSeq(p, k)); seq[k] = { items: p.items, ids };
      const sk = p.skin, up = sk ? HEAD[sk] : 0, Z = (i) => (sk ? 0 : lift(hi[i]));
      const H = (i) => (sk ? skinHeight(sk, SIGNED.has(sk) ? +p.raw[i] : Math.abs(+p.raw[i]), q, p, i) : p.bars ? 0.3 + (1.6 * ((Math.abs(+p.raw[i]) || 0) - q.base)) / (q.max - q.base) : hi[i] === 'dim' ? 0.22 : 0.42);
      if (sk === 'water') { if (p.win) { const [l, r] = p.win; add(k + '#water', { kind: 'water', part: k, u: (at(l) + at(r)) / 2, v: Vv + 0.5, w: at(r) - at(l) - 0.34, d: 1, h: Math.min(H(l), H(r)) }); } }
      else if (p.win && p.win[1] >= p.win[0]) add(k + '#w', { kind: 'plate', u: (at(p.win[0]) + at(p.win[1])) / 2, v: Vv + 0.62, w: at(p.win[1]) - at(p.win[0]) + q.pitch, d: 1.75 });
      p.items.forEach((x, i) => {
        const poolH = p.pool && p.pool[i] > 0 ? (2 * p.pool[i]) / (q.top || 1) : 0;
        add(ids[i], { kind: 'box', part: k, u: at(i), v: Vv + 0.5, z: Z(i), w: sk === 'water' && !p.pool ? 0.34 : q.cw, d: 1, h: H(i), text: x, state: hi[i] || '',
          ...(sk && { skin: sk, bite: p.bite, extra: (p.extra || {})[i], poolH, fill: (+p.raw[i] - q.low) / (q.top - q.low || 1), bloom: x === '1' ? 1 : 0, size: 0.27 + (0.2 * Math.abs(+x)) / (q.top || 1) }) });
        add(k + '#i' + i, { kind: 'floor', u: at(i), v: Vv + 1.28, text: String(i), size: 0.3 });
      });
      if (p.trend) add(k + '#trend', { kind: 'trend', part: k });
      if (!p.items.length) add(k + '#e', { kind: 'ghost', u: at(0), v: Vv + 0.5, w: Math.max(1.5, q.cw), d: 1, text: 'empty' });
      const ptrVals = Object.values(p.ptr || {});
      if (p.items.length && ptrVals.some((v) => v >= p.items.length)) add(k + '#gr', { kind: 'ghost', u: at(p.items.length), v: Vv + 0.5, w: q.cw, d: 1, text: '' });
      if (ptrVals.some((v) => v < 0)) add(k + '#gl', { kind: 'ghost', u: at(-1), v: Vv + 0.5, w: q.cw, d: 1, text: '' });
      pins(p.ptr, (i) => ({ u: at(i), v: Vv + 0.5, top: p.items[i] === undefined ? 0 : H(i) + Z(i) + up }));
    } else if (p.type === 'map') {
      p.entries.forEach(([a, b], i) => add(k + '#m' + a, { kind: 'box', part: k, u: U - q.w / 2 + q.cw / 2 + i * q.pitch, v: Vv + 0.5, z: lift(hi[a]), w: q.cw, d: 1, h: 0.42, text: `${a} → ${b}`, state: hi[a] || '', soft: true }));
      if (!p.entries.length) add(k + '#e', { kind: 'ghost', u: U - q.w / 2 + q.cw / 2, v: Vv + 0.5, w: Math.max(1.5, q.cw), d: 1, text: 'empty' });
    } else if (p.type === 'grid') {
      const o = q.head ? 1 : 0, cu = (c) => U - q.w / 2 + (c + o + 0.5) * q.pitch, cv = (r) => Vv + (r + o) * 1.2 + 0.5;
      (p.cols || []).forEach((c, i) => add(k + '#c' + i, { kind: 'floor', u: cu(i), v: cv(-1), text: String(c), size: 0.4, strong: true }));
      (p.rows || []).forEach((c, i) => add(k + '#r' + i, { kind: 'floor', u: cu(-1), v: cv(i), text: String(c), size: 0.4, strong: true }));
      p.cells.forEach((row, r) => row.forEach((x, c) => {
        const s = hi[r + ',' + c] || '', wall = x === '▪';
        add(k + '#' + r + ',' + c, { kind: 'box', part: k, grid: true, u: cu(c), v: cv(r), z: wall ? 0 : lift(s), w: q.cw, d: 1, h: wall ? 0.75 : s === 'dim' ? 0.15 : x === '' ? 0.12 : 0.34, text: wall ? '' : String(x), state: wall ? 'wall' : s,
          ...(p.skin === 'orange' && { skin: 'orange', z: 0, h: 0.12, rot: x === 2 ? 1 : 0 }),
          ...(p.skin === 'hedge' && wall && { skin: 'hedge' }),
          ...(p.skin === 'queen' && { skin: 'queen', z: 0, h: 0.16, chess: r + c }) });
      }));
    } else if (p.type === 'tree') {
      const at = (i) => { const d = Math.floor(Math.log2(i + 1)); return { u: U + ((i + 1 - 2 ** d + 0.5) / 2 ** d - 0.5) * q.w, v: Vv + d * q.pv + 0.5 }; };
      const items = p.items.map((x) => (x == null ? null : String(x))), ids = identify(items, oldSeq(p, k)); seq[k] = { items, ids };
      items.forEach((x, i) => {
        if (x == null) return;
        const t = at(i), s = hi[i] || '', par = (i - 1) >> 1;
        add(ids[i], { kind: 'cyl', part: k, ...t, z: lift(s), r: 0.5, h: 0.32, text: x, state: s });
        if (i > 0 && items[par] != null) { const f = at(par); add(k + '#e' + i, { kind: 'edge', u1: f.u, v1: f.v, u2: t.u, v2: t.v, dir: 0, state: s && hi[par] ? s : '' }); }
        if (p.tag && p.tag[i] != null) add(k + '#t' + i, { kind: 'label', u: t.u, v: t.v + 0.85, lines: [String(p.tag[i])], align: 'center' });
      });
      if (items.every((x) => x == null)) add(k + '#e', { kind: 'ghost', u: U, v: Vv + 0.5, w: 1.6, d: 1, text: 'empty' });
    } else if (p.type === 'ntree') {
      let leaf = 0; const n = leaves(p.root), f = q.w / n;
      const walk = (nd, d, path, par) => {
        const mine = path + '/' + nd.label, t = { v: Vv + d * q.pv + 0.5 };
        const kids = (nd.kids || []).map((c) => walk(c, d + 1, mine, t));
        t.u = kids.length ? (kids[0].u + kids[kids.length - 1].u) / 2 : U - q.w / 2 + (leaf++ + 0.5) * f;
        const s = nd.state || '';
        add(k + mine, { kind: 'cyl', part: k, u: t.u, v: t.v, z: lift(s), r: 0.46, h: 0.32, text: nd.label, state: s, ring: !!nd.end });
        (nd.kids || []).forEach((c, i) => add(k + '#e' + mine + '/' + c.label, { kind: 'edge', u1: t.u, v1: t.v, u2: kids[i].u, v2: kids[i].v, dir: 0, state: c.state && s ? c.state : '' }));
        return t;
      };
      walk(p.root, 0, '', null);
    } else if (p.type === 'list') {
      const at = (i) => U - q.w / 2 + (i - q.lo + 0.5) * 1.75, v = Vv + 0.55, n = p.items.length, rev = p.rev || 0, cut = p.cut || [], gone = p.gone || [];
      const ids = identify(p.items, oldSeq(p, k)); seq[k] = { items: p.items, ids };
      p.items.forEach((x, i) => {
        const g = gone.includes(i), s = g ? 'dim' : hi[i] || '';
        add(ids[i], { kind: 'cyl', part: k, u: at(i), v: g ? v + 0.75 : v, z: lift(s), r: 0.52, h: 0.36, text: x, state: s });
        if (i < n - 1) add(k + '#a' + i, { kind: 'edge', u1: at(i), v1: v, u2: at(i + 1), v2: v, dir: cut.includes(i) ? 0 : i < rev ? -1 : 1, a: cut.includes(i) || g || gone.includes(i + 1) ? 0.15 : 1, state: i < rev && !cut.includes(i) ? 'ok' : '', arrow: true });
      });
      gone.forEach((i) => add(k + '#j' + i, { kind: 'edge', u1: at(i - 1), v1: v, u2: at(i + 1), v2: v, dir: 1, state: 'ok', arrow: true, arc: 0.9 }));
      const pv = Object.values(p.ptr || {});
      if (rev > 0 || pv.some((x) => x < 0)) { add(k + '#nl', { kind: 'ghost', round: true, u: at(-1), v, w: 0.9, d: 0.9, text: '∅' }); if (rev > 0) add(k + '#al', { kind: 'edge', u1: at(-1), v1: v, u2: at(0), v2: v, dir: -1, state: 'ok', arrow: true }); }
      if (rev < n) add(k + '#ar', { kind: 'edge', u1: at(n - 1), v1: v, u2: at(n), v2: v, dir: 1, arrow: true });
      if (rev < n || pv.some((x) => x >= n)) add(k + '#nr', { kind: 'ghost', round: true, u: at(n), v, w: 0.9, d: 0.9, text: '∅' });
      pins(p.ptr, (i) => ({ u: at(i), v, top: p.items[i] === undefined ? 0 : 0.36 + lift(hi[i]) }));
    } else if (p.type === 'graph') {
      const n = p.nodes.length, at = (i) => { const a = (i / n) * Math.PI * 2 - Math.PI / 2; return { u: U + Math.cos(a) * 2.8, v: Vv + 2.45 + Math.sin(a) * 1.9 }; };
      p.edges.forEach(([a, b, lab], i) => { const f = at(a), t = at(b); add(k + '#e' + i, { kind: 'edge', u1: f.u, v1: f.v, u2: t.u, v2: t.v, dir: p.directed ? 1 : 0, arrow: !!p.directed, text: lab, state: (p.ehi || {})[i] || '' }); });
      p.nodes.forEach((x, i) => { const s = hi[i] || ''; add(k + '#n' + i, { kind: 'cyl', part: k, ...at(i), z: lift(s), r: 0.52, h: 0.4, text: x, state: s, ...(p.skin && { skin: p.skin, z: 0, open: s === 'ok' ? 1 : 0 }) }); });
    } else if (p.type === 'ivals') {
      const at = (x) => U - q.w / 2 + 0.3 + (x - q.a) * q.sc, items = p.items.map(([a, b]) => a + '–' + b), ids = identify(items, oldSeq(p, k)); seq[k] = { items, ids };
      p.items.forEach(([a, b], i) => add(ids[i], { kind: 'box', part: k, u: (at(a) + at(b)) / 2, v: Vv + i * 1.15 + 0.4, z: lift(hi[i]), w: (b - a) * q.sc - 0.08, d: 0.78, h: 0.36, text: items[i], state: hi[i] || '', ...(p.skin && { skin: p.skin, z: 0, tint: a, popped: hi[i] === 'ok' ? 1 : 0 }) }));
      for (let x = q.a; x <= q.b; x++) add(k + '#t' + x, { kind: 'floor', u: at(x), v: Vv + q.rows * 1.15 + 0.25, text: String(x), size: 0.32 });
      (p.marks || []).forEach((m, i) => add(k + '#k' + i, { kind: 'laser', u: at(m), v: Vv - 0.2, d: q.rows * 1.15 + 0.2, h: 0.95, skin: p.skin }));
    }
  }
  const b = bounds(pos, specs);
  return { objs, seq, boom: parts.some((p) => p.boom), cam: { x: (b.x0 + b.x1) / 2, y: (b.y0 + b.y1) / 2 }, b };
}

const MODES = ['stack', 'side', 'row'];
export function chooseLayout(steps, specs, W, H) {
  let best = null;
  for (const mode of MODES) {
    let S = Infinity;
    for (const s of steps) {
      const keys = s.parts.filter((p) => p.type !== 'vars').map(keyOf); if (!keys.length) continue;
      const b = bounds(place(keys, specs, mode), specs); S = Math.min(S, W / (b.x1 - b.x0 + 0.6), H / (b.y1 - b.y0 + 0.5));
    }
    if (!best || S > best.S * 1.03) best = { mode, S };
  }
  // The camera moves closer when a step shows less, unless that would make it pump in and out all lesson long.
  const fit = steps.map((s) => {
    const keys = s.parts.filter((p) => p.type !== 'vars').map(keyOf); if (!keys.length) return best.S;
    const b = bounds(place(keys, specs, best.mode), specs); return Math.min(best.S * 2.2, W / (b.x1 - b.x0 + 0.6), H / (b.y1 - b.y0 + 0.5));
  });
  const turns = fit.filter((s, i) => i && Math.abs(s / fit[i - 1] - 1) > 0.04).length;
  best.fit = turns > 3 ? fit.map(() => best.S) : fit;
  return best;
}

// ---------- Drawing ----------

const hex = (s) => { s = s.trim(); if (s.length === 4) s = '#' + [...s.slice(1)].map((c) => c + c).join(''); return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); };
const rgb = (c, m = 1) => `rgb(${c.map((x) => Math.round(Math.min(255, x * m))).join(',')})`;
const NUM = ['u', 'v', 'z', 'w', 'd', 'h', 'r', 'a', 'u1', 'v1', 'u2', 'v2', 'dir', 'arc', 'bloom', 'rot', 'popped', 'open', 'poolH'];

export class Stage {
  constructor(canvas, { interactive = true, max = 84, hud = true } = {}) {
    this.cv = canvas; this.ctx = canvas.getContext('2d'); this.max = max; this.hud = hud;
    this.theta = THETA0; this.live = new Map(); this.packets = []; this.bursts = []; this.seq = {}; this.speed = 1; this.cam = null; this.dead = false;
    this.still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.colors();
    this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(canvas.parentElement);
    if (interactive) this.drag();
    this.tick = this.tick.bind(this); this.raf = requestAnimationFrame(this.tick);
  }
  destroy() { this.dead = true; cancelAnimationFrame(this.raf); this.ro.disconnect(); }
  colors() {
    const cs = getComputedStyle(document.documentElement), g = (n) => hex(cs.getPropertyValue(n));
    this.C = { ink: g('--ink'), card: g('--card'), mute: g('--mute'), line: g('--line'), accent: g('--accent'), paper: g('--paper'), bg: g('--bg'), dim: g('--dim'), on: g('--on'), ok: g('--ok'), bad: g('--bad') };
    this.mono = cs.getPropertyValue('--mono');
    for (const o of this.live.values()) if (o.to && o.to.col) { o.to.col = this.fill(o); o.from.col = o.to.col; }
  }
  fill(o) { const C = this.C; return { on: C.on, ok: C.ok, bad: C.bad, dim: C.dim, wall: C.mute }[o.state] || C.card; }
  drag() {
    let x0 = null, t0 = 0;
    this.cv.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; x0 = e.clientX; t0 = this.theta; this.cv.setPointerCapture(e.pointerId); });
    this.cv.addEventListener('pointermove', (e) => { if (x0 == null) return; this.theta = Math.max(-42 * DEG, Math.min(48 * DEG, t0 - (e.clientX - x0) * 0.004)); });
    const up = () => { x0 = null; };
    this.cv.addEventListener('pointerup', up); this.cv.addEventListener('pointercancel', up);
    this.cv.addEventListener('dblclick', () => { this.theta = THETA0; });
  }
  setLesson(steps) {
    this.steps = steps; this.specs = measure(steps); this.live.clear(); this.packets = []; this.seq = {}; this.cam = null; this.idx = -1;
    this.hasHud = this.hud && steps.some((s) => s.parts.some((p) => p.type === 'vars')); this.resize();
  }
  resize() {
    const box = this.cv.parentElement, W = box.clientWidth, H = box.clientHeight; if (!W || !H || !this.steps) return;
    const top = this.hasHud ? HUD_H : 8, best = chooseLayout(this.steps, this.specs, W - 24, H - top - 14);
    const CW = best.S < MIN ? Math.ceil((W * MIN) / best.S) : W;
    const relayout = this.mode && this.mode !== best.mode; this.mode = best.mode; this.zoom = best.fit.map((s) => Math.min(this.max, Math.max(s, MIN))); this.S = this.zoom[Math.max(0, this.idx)]; this.zoomFrom = null; this.top = top; this.W = CW; this.H = H;
    const dpr = Math.min(3, window.devicePixelRatio || 1); this.dpr = dpr;
    this.cv.width = Math.round(CW * dpr); this.cv.height = Math.round(H * dpr); this.cv.style.width = CW + 'px'; this.cv.style.height = H + 'px';
    if (relayout && this.idx >= 0) this.show(this.idx, { quiet: true });
    this.draw(performance.now());
  }
  replay() { const i = this.idx; if (i < 0) return; if (i > 0) { this.show(i - 1, { instant: true }); this.show(i); } else { this.live.clear(); this.seq = {}; this.show(0); } }

  show(i, { instant = false, quiet = false } = {}) {
    if (!this.mode) this.resize();
    const now = performance.now(), prevIdx = this.idx, first = !this.live.size, fwd = i === prevIdx + 1 && !quiet && !instant;
    const sc = buildScene(this.steps[i], this.specs, this.mode || 'stack', this.seq);
    this.seq = sc.seq; this.idx = i;
    this.sample(now);
    const dur = (instant || this.still ? 0 : 680) / this.speed; this.t0 = now; this.dur = dur; this.packets = [];
    this.camFrom = this.cam || sc.cam; this.camTo = sc.cam; if (!this.cam) { this.cam = { ...sc.cam }; this.S = this.zoom[i]; } this.zoomFrom = this.S;
    const fresh = [], changed = []; this.bursts = [];
    let n = 0;
    for (const [key, t] of sc.objs) {
      if (t.kind === 'box' || t.kind === 'cyl') t.col = this.fill(t);
      let o = this.live.get(key);
      if (!o || o.kind !== t.kind) {
        o = { ...t, from: { ...t }, to: t, delay: 0, isNew: true }; this.live.set(key, o);
        o.from.a = 0;
        if (first) { o.delay = Math.min(420, n++ * 14); if (t.kind === 'box' || t.kind === 'cyl' || t.kind === 'pin') o.from.z = t.z + 1.6; }
        else if (t.kind === 'box' || t.kind === 'cyl') { o.from.z = t.z + 1.5; fresh.push(o); }
        else if (t.kind === 'pin') o.from.z = t.z + 0.8;
        if (t.kind === 'water') o.from.h = 0.02; // pours in
        if (t.kind === 'laser' && t.skin) { o.from.v = t.v + t.d; o.from.d = 0.02; } // the arrow flies up
      } else {
        o.from = this.snap(o); o.isNew = false; o.delay = 0; o.gone = false;
        if (o.text !== t.text && (t.kind === 'box' || t.kind === 'cyl')) { o.oldText = o.text; o.swapAt = now + dur * 0.62; changed.push(o); }
        if (t.state && t.state !== o.state && t.state !== 'dim') o.popAt = now + dur * 0.35;
        if (t.popped && !o.to.popped && fwd && dur) this.bursts.push({ u: t.u, v: t.v, t0: now + dur * 0.5, tint: t.tint });
        Object.assign(o, t, { u: o.u, v: o.v, z: o.z, w: o.w, d: o.d, h: o.h, r: o.r, a: o.a, u1: o.u1, v1: o.v1, u2: o.u2, v2: o.v2, dir: o.dir, arc: o.arc, col: o.col });
        o.to = t;
      }
      o.key = key;
    }
    for (const [key, o] of this.live) if (!sc.objs.has(key) && !o.gone) {
      o.from = this.snap(o); o.gone = true; o.delay = 0; const solid = o.kind === 'box' || o.kind === 'cyl';
      o.to = { ...o.from, a: 0, z: (o.z || 0) + (solid ? 1.5 : 0) };
      if (sc.boom && o.skin === 'rock' && fwd && dur) { // hit by the incoming asteroid
        o.to.z = o.z; o.delay = dur * 0.55; this.bursts.push({ u: o.u, v: o.v, t0: now + dur * 0.6 });
        const s = [...this.live.values()].find((x) => x.skin === 'rock' && x.part !== o.part && (x.state === 'on' || x.state === 'bad'));
        if (s) this.packets.push({ s, t: o, text: s.text, rock: s.size, t0: now, dur: dur * 0.65 });
      }
    }
    if (!first && fwd && dur) this.launch([...fresh, ...changed], now, dur);
    if (!dur) this.sample(now + 1);
  }
  // Work out where a new value came from and send it flying from there.
  launch(targets, now, dur) {
    if (targets.length > 6) return;
    const solids = [...this.live.values()].filter((o) => !o.gone && (o.kind === 'box' || o.kind === 'cyl'));
    for (const t of targets) {
      let src = solids.filter((s) => s !== t && s.part !== t.part && s.text === t.text && (s.state === 'on' || s.state === 'ok') && !targets.includes(s)).slice(0, 1), carry = true;
      if (!src.length) { src = solids.filter((s) => s !== t && s.part === t.part && s.state === 'on' && !targets.includes(s) && s.kind === 'box').slice(0, 3); carry = false; }
      if (!src.length) continue;
      for (const s of src) this.packets.push({ s, t, text: carry ? t.text : s.text, t0: now + dur * 0.08, dur: dur * 0.6 });
      if (t.isNew) { t.from.z = t.to.z; t.from.h = 0.05; t.delay = dur * 0.5; }
      t.popAt = now + dur * 0.68;
    }
  }
  snap(o) { const s = {}; for (const k of NUM) if (o[k] !== undefined) s[k] = o[k]; if (o.col) s.col = [...o.col]; return s; }
  sample(now) {
    const dur = this.dur || 0;
    for (const [key, o] of this.live) {
      const raw = dur ? clamp01((now - this.t0 - o.delay) / dur) : 1, p = ease(raw), land = o.isNew ? back(raw) : p;
      for (const k of NUM) if (o.to[k] !== undefined) o[k] = lerp(o.from[k] ?? o.to[k], o.to[k], k === 'z' || k === 'h' ? land : p);
      if (o.isNew) o.a = clamp01(raw * 2.5) * (o.to.a ?? 1);
      if (o.to.col) o.col = o.to.col.map((x, i) => lerp((o.from.col || o.to.col)[i], x, p));
      if (raw < 1 && !o.gone && o.from.u !== undefined && (o.kind === 'box' || o.kind === 'cyl' || o.kind === 'pin')) {
        const du = o.to.u - o.from.u, dist = Math.abs(du);
        if (dist > 0.2) {
          const arc = Math.sin(Math.PI * p);
          if (o.kind === 'pin') o.z += arc * 0.25; // glide
          else if (o.part && dist > 0.9) { if (du > 0) o.z += arc * Math.min(1.8, 0.95 + dist * 0.16); else o.v += arc * 1.2; } // hop over / step around
        }
      }
      if (o.gone && raw >= 1) this.live.delete(key);
    }
    if (this.camTo) { const p = dur ? ease(clamp01((now - this.t0) / dur)) : 1; this.cam = { x: lerp(this.camFrom.x, this.camTo.x, p), y: lerp(this.camFrom.y, this.camTo.y, p) }; if (this.zoomFrom) this.S = lerp(this.zoomFrom, this.zoom[this.idx], p); }
  }
  tick(now) {
    if (this.dead) return;
    if (this.steps && this.live.size) { this.sample(now); this.draw(now); }
    this.raf = requestAnimationFrame(this.tick);
  }

  P(u, v, z = 0) {
    const [x, y] = proj(u, v, z, this.st, this.ct);
    return [this.W / 2 + (x - this.cx) * this.S, this.top + (this.H - this.top - 10) / 2 + (y - this.cy) * this.S];
  }
  poly(pts, fill, stroke, lw = 1.6) {
    const c = this.ctx; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
  }
  flat(text, u, v, z, size, color, maxW) { // text lying on a horizontal surface
    const c = this.ctx, [x, y] = this.P(u, v, z); let px = size * this.S;
    c.save(); c.translate(x, y); c.transform(this.ct, this.st * SP, -this.st, this.ct * SP * 1.12, 0, 0);
    c.font = `700 ${px}px ${this.mono}`; const w = c.measureText(text).width; if (maxW && w > maxW * this.S) c.font = `700 ${px * (maxW * this.S) / w}px ${this.mono}`;
    c.fillStyle = color; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, 0, px * 0.04); c.restore();
  }
  pill(x, y, text, bg, fg, px, border) {
    const c = this.ctx; c.font = `700 ${px}px ${this.mono}`; const w = Math.max(px * 1.7, c.measureText(text).width + px * 0.95), h = px * 1.6;
    c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, h * 0.36); c.fillStyle = bg; c.fill(); if (border) { c.strokeStyle = border; c.lineWidth = 1.6; c.stroke(); }
    c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, x, y + px * 0.06); return h;
  }
  ink(o) { return o.state === 'on' ? '#1d2233' : o.state === 'ok' || o.state === 'bad' ? '#fff' : o.state === 'dim' ? rgb(this.C.mute) : rgb(this.C.ink); }

  draw(now) {
    if (!this.cam || !this.W) return;
    const c = this.ctx, C = this.C, calm = this.still;
    this.st = Math.sin(this.theta); this.ct = Math.cos(this.theta);
    // keep the scene centred while it is being turned
    const s0 = T0.s, c0 = T0.c, fy = this.cam.y / SP, U = this.cam.x * c0 + fy * s0, V = -this.cam.x * s0 + fy * c0;
    this.cx = U * this.ct - V * this.st; this.cy = (U * this.st + V * this.ct) * SP;
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); c.clearRect(0, 0, this.W, this.H); c.lineJoin = 'round'; c.lineCap = 'round';
    // floor grid
    c.strokeStyle = rgb(C.line); c.lineWidth = 1; c.globalAlpha = 0.55; c.beginPath();
    const g = 1.2, R = Math.ceil((this.W + this.H) / this.S / g / 1.6), gu = Math.round(U / g) * g, gv = Math.round(V / g) * g;
    for (let i = -R; i <= R; i++) { let p = this.P(gu + i * g, gv - R * g), q = this.P(gu + i * g, gv + R * g); c.moveTo(...p); c.lineTo(...q); p = this.P(gu - R * g, gv + i * g); q = this.P(gu + R * g, gv + i * g); c.moveTo(...p); c.lineTo(...q); }
    c.stroke(); c.globalAlpha = 1;

    const objs = [...this.live.values()], solid = [];
    for (const o of objs) if (o.kind === 'plate') this.dPlate(o);
    for (const o of objs) if (o.kind === 'ghost') this.dGhost(o);
    for (const o of objs) {
      if (o.kind === 'floor') { c.globalAlpha = o.a; this.flat(o.text, o.u, o.v, 0, o.size, rgb(o.strong ? C.ink : C.mute)); }
      else if (o.kind === 'box' || o.kind === 'cyl') { this.dShadow(o); solid.push(o); }
    }
    for (const o of objs) if (o.kind === 'edge' && !o.arc) this.dEdge(o, now, calm);
    solid.push(...objs.filter((o) => o.kind === 'laser'));
    const depth = (o) => (o.kind === 'laser' ? o.u * this.st + (o.v + o.d) * this.ct : o.u * this.st + o.v * this.ct + (o.z > 0.4 ? 0.6 : 0));
    solid.sort((a, b) => depth(a) - depth(b));
    for (const o of solid) (o.kind === 'box' ? this.dBox(o, now) : o.kind === 'cyl' ? this.dCyl(o, now) : this.dLaser(o));
    for (const o of objs) if (o.kind === 'edge' && o.arc) this.dEdge(o, now, calm);
    for (const o of objs) if (o.kind === 'water') drawWater(this, o, calm ? 0 : now, solid.filter((x) => x.part === o.part));
    for (const o of solid) if (o.poolH > 0.01) drawPool(this, { ...o, ph: o.poolH }, calm ? 0 : now);
    for (const o of objs) if (o.kind === 'trend') drawTrend(this, o, solid.filter((x) => x.part === o.part));
    for (const o of solid) if (o.skin) drawNumber(this, o);
    c.globalAlpha = 1;
    for (const o of objs) if (o.kind === 'label') this.dLabel(o);
    for (const o of objs) if (o.kind === 'pin') this.dPin(o, now, calm);
    this.packets = this.packets.filter((k) => now < k.t0 + k.dur);
    for (const k of this.packets) this.dPacket(k, now);
    for (const k of this.bursts) drawBurst(this, k, now);
    c.globalAlpha = 1;
  }
  pop(o, now) { if (!o.popAt || this.still) return 0; const q = (now - o.popAt) / 340; return q > 0 && q < 1 ? Math.sin(Math.PI * q) * 0.24 : 0; }
  textOf(o, now) { return o.oldText !== undefined && now < o.swapAt ? o.oldText : o.text; }
  dShadow(o) {
    if (o.skin === 'balloon') return;
    const c = this.ctx, k = 0.1 + Math.min(0.2, o.z * 0.12); c.globalAlpha = 0.16 * o.a;
    const r = o.skin === 'rock' ? o.size * 0.95 : o.skin === 'thermo' ? 0.32 : o.r;
    if (r) { const [x, y] = this.P(o.u + k, o.v + k); c.beginPath(); c.ellipse(x, y, r * this.S, r * SP * this.S, 0, 0, 7); c.fillStyle = '#000'; c.fill(); }
    else { const w = o.w / 2, d = o.d / 2; this.poly([this.P(o.u - w + k, o.v - d + k), this.P(o.u + w + k, o.v - d + k), this.P(o.u + w + k, o.v + d + k), this.P(o.u - w + k, o.v + d + k)], '#000'); }
    c.globalAlpha = 1;
  }
  dBox(o, now) {
    if (o.skin) { drawSkin(this, o, now); return; }
    const c = this.ctx, z = o.z + this.pop(o, now), w = o.w / 2, d = o.d / 2, t = z + Math.max(0.03, o.h), P = (a, b, e) => this.P(o.u + a, o.v + b, e), line = rgb(o.state === 'dim' ? this.C.line : this.C.ink), dark = o.state ? 1 : 0.97;
    c.globalAlpha = o.a; const sd = this.st >= 0 ? w : -w;
    this.poly([P(sd, -d, t), P(sd, d, t), P(sd, d, z), P(sd, -d, z)], rgb(o.col, 0.66 * dark), line);
    this.poly([P(-w, d, t), P(w, d, t), P(w, d, z), P(-w, d, z)], rgb(o.col, 0.8 * dark), line);
    this.poly([P(-w, -d, t), P(w, -d, t), P(w, d, t), P(-w, d, t)], rgb(o.col), line);
    const tx = this.textOf(o, now); if (tx !== '' && tx != null) this.flat(tx, o.u, o.v, t, o.soft || o.w > 1.3 ? 0.42 : 0.5, this.ink(o), o.w * 0.86);
    c.globalAlpha = 1;
  }
  dCyl(o, now) {
    if (o.skin) { drawSkin(this, o, now); return; }
    const c = this.ctx, z = o.z + this.pop(o, now), [x, yb] = this.P(o.u, o.v, z), [, yt] = this.P(o.u, o.v, z + o.h), rx = o.r * this.S, ry = rx * SP, line = rgb(o.state === 'dim' ? this.C.line : this.C.ink);
    c.globalAlpha = o.a; c.lineWidth = 1.6; c.strokeStyle = line;
    c.beginPath(); c.ellipse(x, yb, rx, ry, 0, 0, Math.PI); c.lineTo(x - rx, yt); c.ellipse(x, yt, rx, ry, 0, Math.PI, 0, true); c.closePath(); c.fillStyle = rgb(o.col, 0.76); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(x, yt, rx, ry, 0, 0, 7); c.fillStyle = rgb(o.col); c.fill(); c.stroke();
    if (o.ring) { c.beginPath(); c.ellipse(x, yt, rx * 0.78, ry * 0.78, 0, 0, 7); c.lineWidth = 1.4; c.strokeStyle = this.ink(o); c.stroke(); }
    this.flat(this.textOf(o, now), o.u, o.v, z + o.h, 0.46, this.ink(o), o.r * 1.6); c.globalAlpha = 1;
  }
  dPlate(o) {
    const c = this.ctx, w = o.w / 2, d = o.d / 2, q = [this.P(o.u - w, o.v - d), this.P(o.u + w, o.v - d), this.P(o.u + w, o.v + d), this.P(o.u - w, o.v + d)];
    c.globalAlpha = 0.2 * o.a; this.poly(q, rgb(this.C.accent)); c.globalAlpha = o.a; this.poly(q, null, rgb(this.C.accent), 2.6); c.globalAlpha = 1;
  }
  dGhost(o) {
    const c = this.ctx; c.globalAlpha = o.a * 0.9; c.setLineDash([5, 5]); c.strokeStyle = rgb(this.C.mute); c.lineWidth = 1.5;
    if (o.round) { const [x, y] = this.P(o.u, o.v); c.beginPath(); c.ellipse(x, y, 0.46 * this.S, 0.46 * SP * this.S, 0, 0, 7); c.stroke(); }
    else { const w = o.w / 2, d = o.d / 2; this.poly([this.P(o.u - w, o.v - d), this.P(o.u + w, o.v - d), this.P(o.u + w, o.v + d), this.P(o.u - w, o.v + d)], null, rgb(this.C.mute), 1.5); }
    c.setLineDash([]); if (o.text) this.flat(o.text, o.u, o.v, 0, o.round ? 0.42 : 0.34, rgb(this.C.mute), o.w * 0.9); c.globalAlpha = 1;
  }
  dEdge(o, now, calm) {
    const c = this.ctx, C = this.C, col = o.state === 'on' ? C.on : o.state === 'ok' ? C.ok : o.state === 'bad' ? C.bad : C.ink, act = o.state && o.state !== 'dim', arc = o.arc || 0;
    const L = Math.hypot(o.u2 - o.u1, o.v2 - o.v1) || 1, k0 = Math.min(0.45, 0.6 / L), at = (t) => this.P(lerp(o.u1, o.u2, t), lerp(o.v1, o.v2, t), 0.12 + arc * 4 * t * (1 - t));
    const a = o.arrow ? k0 : 0, b = 1 - a; c.globalAlpha = o.a * (act ? 1 : o.state === 'dim' ? 0.18 : 0.42); c.strokeStyle = rgb(col, o.state === 'on' ? 0.88 : 1); c.lineWidth = act ? 3.4 : 2.2;
    c.beginPath(); const N = arc ? 16 : 1; for (let i = 0; i <= N; i++) { const q = at(lerp(a, b, i / N)); if (i) c.lineTo(...q); else c.moveTo(...q); } c.stroke();
    if (o.arrow && Math.abs(o.dir) > 0.05) { // the head travels along the line when a link is turned around
      const h = lerp(a, b, (o.dir + 1) / 2), e = 0.02, sg = Math.sign(o.dir), [x, y] = at(h), [x2, y2] = at(h - e * sg), an = Math.atan2(y - y2, x - x2), z = this.S * 0.24 * Math.min(1, Math.abs(o.dir) * 2);
      c.beginPath(); c.moveTo(x, y); c.lineTo(x - z * Math.cos(an - 0.48), y - z * Math.sin(an - 0.48)); c.lineTo(x - z * Math.cos(an + 0.48), y - z * Math.sin(an + 0.48)); c.closePath(); c.fillStyle = rgb(col, o.state === 'on' ? 0.88 : 1); c.fill();
    }
    if (act && !calm) { // data flowing along active links
      const n = L > 2.5 ? 3 : 2; for (let i = 0; i < n; i++) { let t = (now / 1500 + i / n) % 1; if (o.dir < 0) t = 1 - t; const [x, y] = at(lerp(a, b, t)); c.globalAlpha = o.a * Math.sin(Math.PI * t); c.beginPath(); c.arc(x, y, this.S * 0.085, 0, 7); c.fillStyle = rgb(C.card); c.fill(); c.lineWidth = 1.6; c.strokeStyle = rgb(col, 0.8); c.stroke(); }
    }
    c.globalAlpha = o.a; if (o.text) { const [x, y] = at(0.5); this.pill(x, y - this.S * 0.28, o.text, rgb(C.card), rgb(C.accent), Math.max(10, this.S * 0.24), rgb(C.ink)); } c.globalAlpha = 1;
  }
  dLaser(o) {
    if (o.skin) { drawArrow(this, o); return; }
    const c = this.ctx, z = o.h, q = [this.P(o.u, o.v, 0), this.P(o.u, o.v + o.d, 0), this.P(o.u, o.v + o.d, z), this.P(o.u, o.v, z)];
    c.globalAlpha = 0.22 * o.a; this.poly(q, rgb(this.C.bad)); c.globalAlpha = o.a; c.strokeStyle = rgb(this.C.bad); c.lineWidth = 2.6; c.beginPath(); c.moveTo(...q[3]); c.lineTo(...q[2]); c.lineTo(...q[1]); c.stroke(); c.globalAlpha = 1;
  }
  dLabel(o) {
    const c = this.ctx, [x, y] = this.P(o.u, o.v, o.z || 0), px = Math.max(10.5, Math.min(14, this.S * 0.25)); c.globalAlpha = o.a;
    c.font = `700 ${px}px ${this.mono}`; c.textAlign = o.align; c.textBaseline = 'middle'; c.lineWidth = 5; c.strokeStyle = rgb(this.C.paper); c.fillStyle = rgb(this.C.mute);
    o.lines.forEach((l, i) => { const yy = y + (i - (o.lines.length - 1) / 2) * px * 1.25; c.strokeText(l, x, yy); c.fillText(l, x, yy); }); c.globalAlpha = 1;
  }
  dPin(o, now, calm) {
    const c = this.ctx, bob = calm ? 0 : Math.sin(now / 420) * 0.035, [x, y] = this.P(o.u, o.v, o.z + bob), px = Math.max(11, this.S * 0.27), t = px * 0.5; c.globalAlpha = o.a;
    if (o.tip) { c.beginPath(); c.moveTo(x - t, y - t); c.lineTo(x + t, y - t); c.lineTo(x, y + t * 0.35); c.closePath(); c.fillStyle = rgb(this.C.accent); c.fill(); }
    this.pill(x, y - t - px * 0.75, o.text, rgb(this.C.accent), rgb(this.C.card), px); c.globalAlpha = 1;
  }
  dPacket(k, now) {
    const t = clamp01((now - k.t0) / k.dur); if (now < k.t0) return; const p = ease(t), a = k.s, b = k.t, dist = Math.hypot(b.to.u - a.u, b.to.v - a.v);
    const [x, y] = this.P(lerp(a.u, b.to.u, p), lerp(a.v, b.to.v, p), lerp(a.z + a.h, b.to.z + b.to.h, p) + Math.sin(Math.PI * p) * Math.min(1.5, 0.5 + dist * 0.2));
    this.ctx.globalAlpha = Math.min(1, t * 6, (1 - t) * 6); if (k.rock) rockAt(this, x, y, k.rock * this.S, k.text, null, now); else this.pill(x, y, String(k.text), rgb(this.C.card), rgb(this.C.ink), Math.max(12, this.S * 0.32), rgb(this.C.accent)); this.ctx.globalAlpha = 1;
  }
}
