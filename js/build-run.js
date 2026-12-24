// Runs a "Build the code" solution with only the lines placed so far, and turns the run into scenes.
import { arr, grid, ivals, list, map, ntree, tree, vars } from './trace.js';
import { Coll, machine, Obj, parse, PyErr, same } from './pyrun.js';

const num = (x) => (x === Infinity ? '∞' : x === -Infinity ? '−∞' : String(Math.round(x * 1000) / 1000));
export function show(v, lang = 'python') {
  if (v == null) return lang === 'cpp' ? 'nullptr' : lang === 'java' ? 'null' : 'None';
  if (typeof v === 'boolean') return lang === 'python' ? (v ? 'True' : 'False') : String(v);
  if (typeof v === 'number') return num(v);
  if (typeof v === 'string') return `"${v}"`;
  if (v instanceof Obj) return `node ${v.a.val}`;
  return `[${[...(v instanceof Coll ? v.keys() : v)].map((x) => show(x, lang)).join(', ')}]`;
}
const cell = (v) => (typeof v === 'string' ? v : v instanceof Obj ? String(v.a.val) : Array.isArray(v) ? [...v].map((x) => (x === '' ? '""' : cell(x))).join(', ') : v === true ? 'T' : v === false ? 'F' : show(v));
const plain = (v) => v == null || typeof v !== 'object' && typeof v !== 'function';

export const flat = (head) => { const o = [], seen = new Set(); for (let n = head; n && !seen.has(n); n = n.a.next) { seen.add(n); o.push(n.a.val); } return o; }; // linked list to a plain list
export function heapOf(root) { // tree to the level-by-level list trace.js draws
  const items = [], at = new Map();
  (function put(n, i) { if (!n || i > 62) return; items[i] = n.a.val; at.set(n, i); put(n.a.left, 2 * i + 1); put(n.a.right, 2 * i + 2); }(root, 0));
  return { items: Array.from(items, (x) => x ?? null), at };
}

// Which variables are used as a position in which list: nums[r] means r points into nums.
function pointers(ast) {
  const out = {};
  (function walk(n) {
    if (!n || typeof n !== 'object') return;
    if (n.t === 'sub' && n.i.t === 'name') { const to = n.e.t === 'name' ? n.e.v : n.e.t === 'attr' ? n.e.v : ''; if (to) (out[to] ||= new Set()).add(n.i.v); }
    Object.values(n).forEach(walk);
  }(ast));
  return out;
}

const skipLines = (b, k) => new Set(b.lines.slice(k).flatMap((l) => [l[0]].flat()));

// Runs the first k lines. tools/check-build.mjs passes its own code and input.
export function runBuild(p, b, k, { code = p.code, input = b.in, calls = b.calls } = {}) {
  const missing = skipLines(b, k), v = b.view || {}, steps = [], done = new Map(), said = [];
  let args = [], trees = [], nodes = [], uses = null, last = '', result = null, state = 'ok', why = '', entry = '';

  const scene = (env, touched) => {
    const names = new Map(), iters = {}, own = new Set();
    for (let e = env, first = true; e && e.up; e = e.up) {
      if (!e.quiet) Object.assign(iters, { ...e.iters, ...iters });
      for (const [n, x] of Object.entries(e.v)) {
        if (n === 'self') { if (!x.a.kids) for (const [m, y] of Object.entries(x.a)) names.set(m, y); names.set('self', x); } else if (!names.has(n)) { names.set(n, x); if (first) own.add(n); }
      }
      first = false;
    }
    const hide = new Set([...(v.hide || []), '_']), parts = [], scalars = {}, asPin = new Set(), val = Object.fromEntries(names);
    trees.forEach((root, t) => {
      const { items, at } = heapOf(root), hi = {}, tag = {};
      done.forEach((text, n) => { if (at.has(n)) { hi[at.get(n)] = 'ok'; if (text) tag[at.get(n)] = text; } });
      names.forEach((x, n) => { if (x instanceof Obj && at.has(x) && own.has(n) && !hide.has(n)) { const i = at.get(x); hi[i] = 'on'; if (!/^(node|root|r1|r2)$/.test(n)) tag[i] = [tag[i], n].filter(Boolean).join(' '); } });
      parts.push(tree(trees.length > 1 ? `tree ${t + 1}` : 'tree', items, { hi, tag }));
    });
    if (nodes.length) {
      const next = new Set(nodes.map((n) => n.a.next).filter(Boolean)), shown = new Set(), held = new Set([...names.values()].filter((x) => x instanceof Obj));
      const heads = nodes.filter((n) => !next.has(n)); if (!heads.length) heads.push(nodes[0]);
      const chains = heads.map((h) => { const c = [], seen = new Set(); for (let n = h; n && !seen.has(n); n = n.a.next) { seen.add(n); c.push(n); } return c; }).filter((c) => c.some((n) => held.has(n)));
      chains.forEach((c, i) => {
        const ptr = {}; names.forEach((x, n) => { if (x instanceof Obj && c.includes(x) && !shown.has(n) && !hide.has(n)) { ptr[n] = c.indexOf(x); shown.add(n); } });
        parts.push(list(i ? `list ${i + 1}` : 'list', c.map((n) => n.a.val), { ptr }));
      });
    }
    names.forEach((x, n) => {
      if (hide.has(n) || typeof x === 'function') return;
      if (n === 'self') { if (x.a.kids) { const at = val.node; const go = (o, label) => ({ label, end: !!o.a.end, state: o === at ? 'on' : '', kids: (o.a.kids ? o.a.kids.keys() : []).map((c) => go(o.a.kids.get(c), c)) }); parts.push(ntree('trie', go(x, '·'))); } return; }
      if (x instanceof Obj) return;
      const isArg = args.includes(x);
      if (x instanceof Coll) { parts.push(x.kind === 'set' ? arr(n, x.keys().map(cell)) : map(n, x.keys().map((c) => [cell(c), x.get(c) instanceof Coll ? x.get(c).keys().map(cell).join(' ') : cell(x.get(c))]))); return; }
      if (!Array.isArray(x) && !(typeof x === 'string' && isArg)) return;
      if (v.grid?.includes(n)) {
        const hi = {}; touched.forEach((c) => { const r = x.indexOf(c.o); if (r >= 0) hi[`${r},${c.i}`] = c.w ? 'ok' : 'on'; });
        const skin = v.skin?.[n], word = (w) => (w ? ['∅', ...w] : undefined);
        parts.push(grid(n, x.map((r) => [...r].map((c) => (skin === 'hedge' && c === '+' ? '▪' : cell(c)))), { hi, ...(skin && skin !== 'hedge' ? { skin } : {}), ...(v.words ? { rows: word(val[v.words[0]]), cols: word(val[v.words[1]]) } : {}) }));
        return;
      }
      const hi = {}, ptr = {}, items = [...x];
      touched.forEach((c) => { if ((c.o === x && typeof x !== 'string') || (typeof x === 'string' && c.name === n)) hi[c.i] = c.w ? 'ok' : 'on'; });
      [...(uses[n] || []), ...(v.ptr?.[n] || [])].forEach((q) => { const j = val[q]; if (Number.isInteger(j) && j >= 0 && j < items.length) { ptr[q] = j; asPin.add(q); } });
      Object.values(iters).forEach((it) => { if (it.o === x && (typeof x !== 'string' || it.e.v === n)) { ptr[it.name] = it.i; asPin.add(it.name); hi[it.i] ||= 'on'; } });
      if (v.ivals?.includes(n)) { parts.push(ivals(n, items.map((c) => [...c]), { hi, ...(v.skin?.[n] ? { skin: v.skin[n] } : {}), ...(v.marks && Number.isFinite(val[v.marks]) ? { marks: [val[v.marks]] } : {}) })); return; }
      const w = v.win?.[0] === n && v.win[1](val), scalarsOnly = items.every((c) => typeof c === 'number');
      parts.push(arr(n, items.map((c) => (typeof c === 'number' && !(v.skin?.[n] || v.bars?.includes(n)) ? num(c) : plain(c) && c !== null ? (c === true ? 'T' : c === false ? 'F' : c) : cell(c))), {
        ptr, hi, ...(w && w[0] <= w[1] && w[0] >= 0 && w[1] < items.length ? { win: w } : {}), ...(v.skin?.[n] ? { skin: v.skin[n] } : {}), ...(v.bars?.includes(n) && scalarsOnly ? { bars: true } : {}),
        ...(items.some((c) => cell(c).length > 3) ? { wide: true } : {}),
      }));
    });
    if (v.more) parts.push(...v.more(val, asPin));
    names.forEach((x, n) => { if (!hide.has(n) && !asPin.has(n) && plain(x) && x !== null && !(typeof x === 'string' && args.includes(x))) scalars[n] = typeof x === 'string' ? `"${x}"` : show(x); });
    if (said.length) parts.push(arr('answers', said.map((x) => cell(x))));
    if (Object.keys(scalars).length) parts.push(vars(scalars));
    return parts;
  };

  const nameOf = (t) => (t.t === 'name' ? t.v : t.t === 'attr' ? t.v : '');
  const title = (e) => {
    if (e.t === 'test') return e.yes ? 'Yes' : 'No';
    if (e.t === 'loop') return e.yes ? 'Go round again' : 'The loop is over';
    if (e.t === 'call') { const a = e.args[0]; return a instanceof Obj && a.a.val !== undefined ? `Go to ${a.a.val}` : `${e.name}(${e.args.filter((x) => plain(x)).map((x) => show(x)).join(', ')})`; }
    if (e.t === 'back') return e.v == null ? 'Go back' : `Gives ${show(e.v)}`;
    const names = (e.to || []).flatMap((t) => (t.t === 'tuple' ? t.a : [t])).map(nameOf).filter(Boolean);
    const look = (n) => { for (let x = e.env; x; x = x.up) { if (Object.hasOwn(x.v, n)) return x.v[n]; if (x.v.self && Object.hasOwn(x.v.self.a, n)) return x.v.self.a[n]; } return null; };
    const said1 = names.filter((n) => n !== '_').map((n) => [n, look(n)]).filter(([, x]) => plain(x) && x !== null || x instanceof Obj && x.a.val !== undefined).slice(0, 3).map(([n, x]) => `${n} = ${x instanceof Obj ? x.a.val : show(x)}`).join(', ');
    if (said1) return said1;
    const w = e.touched.filter((c) => c.w); if (w.length) return w.map((c) => `Write ${cell(c.o[c.i] ?? '')}`).slice(0, 2).join(', ');
    return e.t === 'for' ? 'Next one' : 'Done';
  };
  const on = (e) => {
    if (e.t === 'call') {
      if (e.name === '__init__') return;
      if (!entry) { entry = e.name; trees = []; for (const a of args) if (a instanceof Obj && 'left' in a.a && !trees.some((t) => heapOf(t).at.has(a))) trees.push(a); const seen = new Set(); for (const a of args) if (a instanceof Obj && 'next' in a.a) for (let n = a; n && !seen.has(n); n = n.a.next) { seen.add(n); nodes.push(n); } }
      if (e.args[0] === null) return;
    }
    if (e.t === 'back') {
      if (e.name === '__init__' || e.args[0] === null) return;
      const n = e.args[0]; if (n instanceof Obj && trees.length) done.set(n, e.v == null ? '' : e.v instanceof Obj ? `→ ${e.v.a.val}` : plain(e.v) ? cell(e.v) : '');
      if (e.depth === 0 && !(n instanceof Obj && trees.length)) return;
    }
    if (steps.length > 400) return;
    const parts = scene(e.env, e.touched), sig = JSON.stringify(parts);
    if (!parts.length || sig === last && e.t !== 'test') return;
    last = sig; steps.push({ title: title(e), text: '', line: e.line, parts, minor: e.t === 'test' || e.t === 'loop' });
  };

  try {
    args = calls ? [] : input();
    uses = pointers(parse(code));
    const { env } = machine(code, { has: (l) => !missing.has(l), on, lib: b.lib }), main = Object.values(env)[0];
    if (calls) {
      const o = main(); result = [];
      for (const [name, ...a] of calls) { args = a; const r = o.cls.def[name](o, ...a); if (!b.quiet?.includes(name)) { result.push(r); said.push(r); } }
    } else {
      const r = main(...args); result = b.out ? b.out(args, r) : r;
    }
  } catch (e) {
    if (!(e instanceof PyErr) && !(e instanceof RangeError)) throw e;
    state = !(e instanceof PyErr) || e.kind === 'forever' ? 'forever' : 'error'; result = null;
    why = state === 'error' ? breaks(e) : '';
  }
  if (!k) return { result, state, why, steps: tidy(steps.slice(0, 1), 'ok').slice(-1).map((s) => ({ ...s, title: 'The start' })) }; // nothing placed yet: only show the input
  return { result, state, why, steps: tidy(steps, state) };
}

const breaks = (e) => {
  const [a, w] = e.message.split('|');
  return e.kind === 'name' ? `there is no \`${a}\` yet` : e.kind === 'none' ? (a === 'it' ? 'it opens something that is empty' : `\`${a}\` is empty, so it has no \`${w}\``) : e.kind === 'index' ? (a === 'it' ? 'it looks past the end' : `it looks past the end of \`${a}\``)
    : e.kind === 'empty' ? (a && a !== 'it' ? `\`${a}\` is empty, so there is nothing to take` : 'there is nothing left to take') : 'it tries to use something that is still empty';
};

// Keep the show short: at most MOST scenes, without losing the start or the end.
const MOST = 34;
function tidy(steps, state) {
  if (state === 'forever') steps = steps.slice(0, 14);
  if (steps.length > MOST) steps = steps.filter((s) => !s.minor);
  if (steps.length > MOST) steps = Array.from({ length: MOST }, (_, i) => steps[Math.round(i * (steps.length - 1) / (MOST - 1))]);
  if (!steps.length) steps = [{ title: 'Nothing happens yet', text: '', line: 0, parts: [map('values', {})] }];
  // Only single values, no list to look at: put the values themselves on the table.
  if (steps.every((s) => s.parts.every((q) => q.type === 'vars'))) steps.forEach((s) => { s.parts = s.parts.map((q) => map('values', q.items)); });
  const end = steps.at(-1), wide = new Set(steps.flatMap((s) => s.parts.filter((q) => q.wide).map((q) => q.label)));
  steps.forEach((s) => s.parts.forEach((q) => { if (q.type === 'array' && wide.has(q.label)) q.wide = true; }));
  if (end) steps.push({ ...end, title: state === 'forever' ? '…and so on, forever' : state === 'error' ? 'It breaks here' : 'Finished', line: state === 'ok' ? 0 : end.line });
  return steps;
}

const goals = new Map();
export const goalOf = (p, b) => { if (!goals.has(p.n)) goals.set(p.n, runBuild(p, b, b.lines.length).result); return goals.get(p.n); };
export const isGoal = (p, b, r) => r.state === 'ok' && same(norm(r.result), norm(goalOf(p, b)));
const norm = (v) => (v instanceof Obj ? v.a.val : Array.isArray(v) ? [...v].map(norm) : v);
