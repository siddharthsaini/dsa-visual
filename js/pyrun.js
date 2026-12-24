// A tiny Python runner, just big enough for the solutions on this site.
// It can run a program with some lines missing, so "Build the code" can show what unfinished code really does.

export class PyErr extends Error { constructor(kind, msg) { super(msg); this.kind = kind; } } // kind: name | none | index | empty | forever | type
export class Tuple extends Array {}
export class Deque extends Array {}
export class Obj { constructor(cls, a = {}) { this.cls = cls; this.a = a; this.id = ++Obj.n; } } // class instances, list nodes and tree nodes
Obj.n = 0;
export class Coll { // set and dict (Counter and defaultdict have a "make" for missing keys)
  constructor(kind, make) { this.kind = kind; this.make = make; this.m = new Map(); }
  get size() { return this.m.size; }
  has(k) { return this.m.has(key(k)); }
  set(k, v) { this.m.set(key(k), [k, v]); return this; }
  del(k) { this.m.delete(key(k)); }
  get(k) {
    const e = this.m.get(key(k));
    if (e) return e[1];
    if (!this.make) throw new PyErr('index', 'that key');
    const v = this.make(); if (this.kind !== 'counter') this.set(k, v);
    return v;
  }
  keys() { return [...this.m.values()].map((e) => e[0]); }
}
const key = (k) => (k instanceof Obj ? 'o' + k.id : Array.isArray(k) ? `(${[...k].map(key).join()})` : typeof k === 'string' ? 's' + k : k == null ? 'none' : 'n' + Number(k));
const tup = (a) => Tuple.from(a);
export const setOf = (a) => a.reduce((s, x) => s.set(x, true), new Coll('set'));
const counter = (a = []) => { const c = new Coll('counter', () => 0); if (a instanceof Coll) a.keys().forEach((k) => c.set(k, a.get(k))); else iter(a).forEach((x) => c.set(x, c.get(x) + 1)); return c; };

export const listOf = (a) => a.reduceRight((next, val) => new Obj(null, { val, next }), null);
export const treeOf = (a) => { const at = (i) => (a[i] == null ? null : new Obj(null, { val: a[i], left: at(2 * i + 1), right: at(2 * i + 2) })); return at(0); };

// ---------- reading the program ----------
const TOK = /\s*(?:(\d+(?:\.\d+)?)|("[^"]*"|'[^']*')|([A-Za-z_]\w*)|(\*\*|\/\/=?|>>=?|<<=?|[<>=!+\-*/^&|%]=|[-+*/%&|^<>=()[\]{}:,.;]))/y;
function lex(src) {
  const out = [], ind = [0]; let deep = 0;
  src.split('\n').forEach((text, i) => {
    const line = i + 1; if (!text.trim()) return;
    if (!deep) {
      const w = text.match(/^ */)[0].length;
      if (w > ind.at(-1)) { ind.push(w); out.push({ k: 'in', line }); }
      while (w < ind.at(-1)) { ind.pop(); out.push({ k: 'out', line }); }
    }
    TOK.lastIndex = 0; let m;
    while (TOK.lastIndex < text.trimEnd().length) {
      const at = TOK.lastIndex; m = TOK.exec(text);
      if (!m) throw new Error(`cannot read line ${line}: ${text.slice(at)}`);
      if (m[1]) out.push({ k: 'num', v: +m[1], line }); else if (m[2]) out.push({ k: 'str', v: m[2].slice(1, -1), line });
      else if (m[3]) out.push({ k: 'id', v: m[3], line }); else { out.push({ k: 'op', v: m[4], line }); if ('([{'.includes(m[4])) deep++; if (')]}'.includes(m[4])) deep--; }
    }
    if (!deep) out.push({ k: 'nl', line });
  });
  while (ind.pop()) out.push({ k: 'out' });
  out.push({ k: 'end' });
  return out;
}

const WORDS = new Set(['if', 'else', 'elif', 'for', 'in', 'not', 'and', 'or', 'is', 'lambda', 'return', 'while', 'def', 'class', 'break', 'continue', 'nonlocal', 'pass']);
const BIN = [['|'], ['^'], ['&'], ['<<', '>>'], ['+', '-'], ['*', '/', '//', '%']];
export function parse(src) {
  const T = lex(src); let i = 0;
  const is = (v) => T[i].v === v && T[i].k !== 'str', kind = (k) => T[i].k === k;
  const eat = (v) => is(v) && (i++, true);
  const need = (v) => { if (!eat(v)) throw new Error(`line ${T[i].line}: expected ${v}, found ${T[i].v ?? T[i].k}`); };
  const id = () => { if (!kind('id')) throw new Error(`line ${T[i].line}: expected a name`); return T[i++].v; };
  const block = () => {
    need(':');
    if (!kind('nl')) return simple();
    i++; if (!kind('in')) throw new Error('expected a block'); i++;
    const out = []; while (!kind('out')) out.push(...stmt()); i++;
    return out;
  };
  const simple = () => { const out = []; do { if (kind('nl')) break; out.push(small()); } while (eat(';')); if (kind('nl')) i++; return out; };
  function small() {
    const line = T[i].line;
    if (eat('return')) return { t: 'return', line, e: kind('nl') || is(';') ? null : exprs() };
    if (eat('break')) return { t: 'break', line };
    if (eat('continue')) return { t: 'continue', line };
    if (eat('pass')) return { t: 'pass', line };
    if (eat('nonlocal')) return { t: 'nonlocal', line, name: id() };
    const e = exprs();
    if (is('=')) { const to = [e]; while (eat('=')) to.push(exprs()); return { t: 'assign', line, e: to.pop(), to }; }
    if (kind('op') && /^(\+|-|\*|\/|\/\/|%|>>|<<|\^|&|\|)=$/.test(T[i].v)) { const op = T[i++].v.slice(0, -1); return { t: 'aug', line, to: e, op, e: exprs() }; }
    return { t: 'expr', line, e };
  }
  function stmt() {
    const line = T[i].line;
    if (eat('if')) {
      const arms = [{ line, test: expr(), body: block() }];
      while (is('elif')) { const l = T[i++].line; arms.push({ line: l, test: expr(), body: block() }); }
      if (is('else')) { const l = T[i++].line; arms.push({ line: l, test: null, body: block() }); }
      return [{ t: 'if', line, arms }];
    }
    if (eat('while')) return [{ t: 'while', line, test: expr(), body: block() }];
    if (eat('for')) { const to = target(); need('in'); return [{ t: 'for', line, to, e: exprs(), body: block() }]; }
    if (eat('def')) { const name = id(), args = []; need('('); while (!eat(')')) { args.push(id()); eat(','); } return [{ t: 'def', line, name, args, body: block() }]; }
    if (eat('class')) return [{ t: 'class', line, name: id(), body: block() }];
    return simple();
  }
  const target = () => { const a = [atomTarget()]; while (eat(',')) a.push(atomTarget()); return a.length > 1 ? { t: 'tuple', a } : a[0]; };
  const atomTarget = () => { if (eat('(')) { const x = target(); need(')'); return x; } return { t: 'name', v: id() }; };
  function exprs() { // one value, or a tuple without brackets
    const a = [star()]; let many = false;
    while (is(',')) { i++; many = true; if (kind('nl') || is('=') || is(':') || is(')')) break; a.push(star()); }
    return many ? { t: 'tuple', a } : a[0];
  }
  const star = () => (eat('*') ? { t: 'star', e: expr() } : expr());
  function expr() {
    if (eat('lambda')) { const v = id(); need(':'); return { t: 'lambda', args: [v], e: expr() }; }
    const a = or();
    if (eat('if')) { const c = or(); need('else'); return { t: 'cond', c, a, b: expr() }; }
    return a;
  }
  const or = () => { let a = and(); while (eat('or')) a = { t: 'or', a, b: and() }; return a; };
  const and = () => { let a = not(); while (eat('and')) a = { t: 'and', a, b: not() }; return a; };
  const not = () => (eat('not') ? { t: 'not', e: not() } : compare());
  function compare() {
    const a = [bin(0)], ops = [];
    for (;;) {
      if (kind('op') && ['<', '>', '<=', '>=', '==', '!='].includes(T[i].v)) ops.push(T[i++].v);
      else if (is('in')) { i++; ops.push('in'); } else if (is('not') && T[i + 1].v === 'in') { i += 2; ops.push('not in'); } else if (eat('is')) ops.push(eat('not') ? 'is not' : 'is');
      else break;
      a.push(bin(0));
    }
    return ops.length ? { t: 'cmp', a, ops } : a[0];
  }
  function bin(n) {
    if (n === BIN.length) return unary();
    let a = bin(n + 1);
    while (kind('op') && BIN[n].includes(T[i].v)) { const op = T[i++].v; a = { t: 'bin', op, a, b: bin(n + 1) }; }
    return a;
  }
  const unary = () => (eat('-') ? { t: 'neg', e: unary() } : power());
  const power = () => { const a = post(); return eat('**') ? { t: 'bin', op: '**', a, b: unary() } : a; };
  function post() {
    let e = atom();
    for (;;) {
      if (eat('.')) e = { t: 'attr', e, v: id() };
      else if (eat('(')) {
        const args = [], kw = {};
        while (!eat(')')) { if (kind('id') && T[i + 1].v === '=' && T[i + 1].k === 'op') { const n = id(); i++; kw[n] = expr(); } else { const x = star(); args.push(is('for') ? comp(x, 'gen') : x); } eat(','); }
        e = { t: 'call', f: e, args, kw };
      } else if (eat('[')) {
        const part = () => (is(':') || is(']') ? null : exprs());
        const a = part();
        if (eat(':')) { const b = part(); const st = eat(':') ? part() : null; need(']'); e = { t: 'slice', e, a, b, st }; } else { need(']'); e = { t: 'sub', e, i: a }; }
      } else return e;
    }
  }
  function comp(e, as) {
    const loops = [];
    while (eat('for')) { const to = target(); need('in'); const src = or(), ifs = []; while (eat('if')) ifs.push(or()); loops.push({ to, src, ifs }); }
    return { t: 'comp', as, e, loops };
  }
  function atom() {
    const x = T[i];
    if (x.k === 'num' || x.k === 'str') { i++; return { t: 'lit', v: x.v }; }
    if (x.k === 'id' && !WORDS.has(x.v)) { i++; return x.v === 'None' ? { t: 'lit', v: null } : x.v === 'True' ? { t: 'lit', v: true } : x.v === 'False' ? { t: 'lit', v: false } : { t: 'name', v: x.v }; }
    if (eat('(')) { if (eat(')')) return { t: 'tuple', a: [] }; const e = exprs(); if (is('for')) { const c = comp(e, 'gen'); need(')'); return c; } need(')'); return e; }
    if (eat('[')) { const a = []; while (!eat(']')) { a.push(star()); if (is('for')) { const c = comp(a[0], 'list'); need(']'); return c; } eat(','); } return { t: 'list', a }; }
    if (eat('{')) { const a = []; let dict = is('}'); while (!eat('}')) { const k = expr(); if (eat(':')) { dict = true; a.push([k, expr()]); } else a.push(k); eat(','); } return { t: dict ? 'dict' : 'set', a }; }
    throw new Error(`line ${x.line}: cannot read ${x.v ?? x.k}`);
  }
  const out = []; while (!kind('end')) { if (kind('out')) { i++; continue; } out.push(...stmt()); }
  return out;
}

// ---------- running it ----------
export const truthy = (v) => (v == null || v === false || v === 0 || v === '' ? false : Array.isArray(v) ? v.length > 0 : v instanceof Coll ? v.size > 0 : true);
export const same = (a, b) => {
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && [...a].every((x, i) => same(x, b[i]));
  if (a instanceof Coll && b instanceof Coll) return a.size === b.size && a.keys().every((k) => b.has(k) && same(a.get(k), b.get(k)));
  if (typeof a === 'boolean' || typeof b === 'boolean') return typeof a !== 'string' && typeof b !== 'string' && a != null && b != null && Number(a) === Number(b);
  return a === b;
};
const cmp = (a, b) => {
  if (Array.isArray(a) && Array.isArray(b)) { for (let i = 0; i < Math.min(a.length, b.length); i++) { const c = cmp(a[i], b[i]); if (c) return c; } return a.length - b.length; }
  if (a == null || b == null || (typeof a === 'string') !== (typeof b === 'string') || a instanceof Obj || b instanceof Obj) throw new PyErr('type', 'compare');
  return a < b ? -1 : a > b ? 1 : 0;
};
const iter = (v) => {
  if (Array.isArray(v) || typeof v === 'string') return [...v];
  if (v instanceof Coll) return v.keys();
  throw new PyErr('type', 'walk');
};
const sorted = (a, kw = {}) => { const k = kw.key || ((x) => x), s = [...iter(a)].sort((x, y) => cmp(k(x), k(y))); return kw.reverse ? s.reverse() : s; };
const pick = (sign) => (...a) => { const l = a.length === 1 ? iter(a[0]) : a; if (!l.length) throw new PyErr('empty', ''); return l.reduce((x, y) => (cmp(y, x) * sign > 0 ? y : x)); };
const least = (h) => { if (!h.length) throw new PyErr('empty', ''); return h.reduce((m, x, i) => (cmp(x, h[m]) < 0 ? i : m), 0); };
const swap = (h, i, j) => { [h[i], h[j]] = [h[j], h[i]]; };
const heappush = (h, x) => { h.push(x); let i = h.length - 1; while (i && cmp(h[i], h[(i - 1) >> 1]) < 0) { swap(h, i, (i - 1) >> 1); i = (i - 1) >> 1; } return null; };
const heappop = (h) => {
  least(h); swap(h, 0, h.length - 1); const x = h.pop();
  for (let i = 0; ;) { let m = i; for (const c of [2 * i + 1, 2 * i + 2]) if (c < h.length && cmp(h[c], h[m]) < 0) m = c; if (m === i) return x; swap(h, i, m); i = m; }
};
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const LIB = {
  inf: Infinity, gcd, heappush, heappop, ceil: Math.ceil,
  len: (v) => { if (v == null || typeof v === 'number') throw new PyErr('type', 'measure'); return v instanceof Coll ? v.size : v.length; },
  range: (a, b, s = 1) => { if (b === undefined) [a, b] = [0, a]; const o = []; for (let i = a; s > 0 ? i < b : i > b; i += s) o.push(i); return o; },
  max: pick(1), min: pick(-1), sum: (a) => iter(a).reduce((x, y) => x + Number(y), 0),
  enumerate: (a) => iter(a).map((x, i) => tup([i, x])), zip: (...l) => { l = l.map(iter); return l.length ? Array.from({ length: Math.min(...l.map((x) => x.length)) }, (_, i) => tup(l.map((x) => x[i]))) : []; },
  sorted, list: (a = []) => iter(a), tuple: (a) => tup(iter(a)), set: (a = []) => setOf(iter(a)), deque: (a = []) => Deque.from(iter(a)),
  Counter: counter, defaultdict: (f) => new Coll('dict', f), dict: () => new Coll('dict'), str: (x) => String(x), int: (x = 0) => Math.trunc(Number(x)), float: Number, bool: truthy,
  abs: Math.abs, ord: (c) => c.charCodeAt(0), chr: (n) => String.fromCharCode(n), pow: (a, b, m) => (m === undefined ? a ** b : (() => { let r = 1; a %= m; while (b > 0) { if (b & 1) r = (r * a) % m; a = (a * a) % m; b >>= 1; } return r; })()),
  reversed: (a) => [...iter(a)].reverse(), any: (a) => iter(a).some(truthy), all: (a) => iter(a).every(truthy),
  divmod: (a, b) => tup([Math.floor(a / b), ((a % b) + b) % b]), bin: (n) => '0b' + (n >>> 0).toString(2), round: (x, d = 0) => Math.round(x * 10 ** d) / 10 ** d,
  bisect_left: (a, x) => { let l = 0, h = a.length; while (l < h) { const m = (l + h) >> 1; if (a[m] < x) l = m + 1; else h = m; } return l; },
  bisect_right: (a, x) => { let l = 0, h = a.length; while (l < h) { const m = (l + h) >> 1; if (a[m] <= x) l = m + 1; else h = m; } return l; },
};

const BREAK = {}, CONT = {}, LIMIT = 5000;
// has(line): is this line there? on(event): called after every statement. Events:
// { t: 'assign'|'expr'|'test'|'loop'|'call'|'return'|'end', line, env, ... }, touched = the list cells it used.
export function machine(src, { has = () => true, on = () => {}, lib = {} } = {}) {
  const ast = parse(src), root = { v: {}, up: null }, all = { ...LIB, ...lib };
  let ticks = 0, depth = 0, touched = [];
  const tell = (e) => { on({ ...e, touched }); touched = []; };
  const tick = () => { if (++ticks > LIMIT) throw new PyErr('forever', ''); };
  const find = (env, n) => { for (let e = env; e; e = e.up) if (Object.hasOwn(e.v, n)) return e; return null; };
  const get = (env, n) => { const e = find(env, n); if (e) return e.v[n]; if (Object.hasOwn(all, n)) return all[n]; throw new PyErr('name', n); };
  const text = (e) => (e.t === 'name' ? e.v : e.t === 'attr' ? (text(e.e) === 'self' ? e.v : text(e.e) + '.' + e.v) : e.t === 'sub' ? text(e.e) : 'it');
  const nonNull = (v, e, what) => { if (v == null) throw new PyErr('none', `${text(e)}|${what}`); return v; };
  const at = (a, i, e) => { const n = a.length, j = i < 0 ? i + n : i; if (!(j >= 0 && j < n)) throw new PyErr(n ? 'index' : 'empty', text(e)); return j; };

  function assign(env, to, v) {
    if (to.t === 'name') { let e = env; if (env.non?.has(to.v)) e = find(env.up, to.v) || env; e.v[to.v] = v; return; }
    if (to.t === 'tuple') { const vs = iter(v); to.a.forEach((x, i) => assign(env, x, vs[i])); return; }
    if (to.t === 'attr') { nonNull(ev(env, to.e), to.e, to.v).a[to.v] = v; return; }
    const o = nonNull(ev(env, to.e), to.e, 'cells'), i = ev(env, to.i);
    if (o instanceof Coll) { o.set(i, v); return; }
    const j = at(o, i, to.e); o[j] = v; touched.push({ o, i: j, w: true });
  }
  function math(op, a, b) {
    if (op === '+' && (typeof a === 'string') !== (typeof b === 'string')) throw new PyErr('type', 'add');
    if (a == null || b == null) throw new PyErr('type', 'count with');
    if (op === '+') return Array.isArray(a) ? [...a, ...b] : typeof a === 'string' ? a + b : Number(a) + Number(b);
    if (op === '-' && a instanceof Coll) return setOf(a.keys().filter((k) => !b.has(k)));
    if (op === '*' && typeof a === 'string') return a.repeat(b);
    if (op === '*' && Array.isArray(a)) return Array.from({ length: b }, () => a).flat();
    a = Number(a); b = Number(b);
    switch (op) {
      case '-': return a - b; case '*': return a * b; case '/': return a / b; case '//': return Math.floor(a / b); case '%': return ((a % b) + b) % b; case '**': return a ** b;
      case '&': return a & b; case '|': return a | b; case '^': return a ^ b; case '>>': return a >> b; case '<<': return a << b; default: throw new Error(op);
    }
  }
  const test = (op, a, b) => {
    switch (op) {
      case '==': return same(a, b); case '!=': return !same(a, b);
      case '<': return cmp(a, b) < 0; case '>': return cmp(a, b) > 0; case '<=': return cmp(a, b) <= 0; case '>=': return cmp(a, b) >= 0;
      case 'is': return a === b; case 'is not': return a !== b;
      case 'not in': return !test('in', a, b);
      default: if (b == null) throw new PyErr('type', 'search'); return b instanceof Coll ? b.has(a) : typeof b === 'string' ? b.includes(a) : [...b].some((x) => same(x, a));
    }
  };
  function method(o, name, e) { // calls such as nums.sort()
    if (typeof o === 'string') return {
      split: (by) => (by ? o.split(by) : o.trim() ? o.trim().split(/\s+/) : []),
      join: (l) => iter(l).join(o), isdigit: () => /^\d+$/.test(o), isalpha: () => /^[A-Za-z]+$/.test(o),
      isalnum: () => /^[A-Za-z0-9]+$/.test(o), isspace: () => /^\s+$/.test(o),
      lower: () => o.toLowerCase(), upper: () => o.toUpperCase(), strip: () => o.trim(),
      startswith: (p) => o.startsWith(p), endswith: (p) => o.endsWith(p),
      replace: (a, b) => o.split(a).join(b), find: (x) => o.indexOf(x),
    }[name];
    if (Array.isArray(o)) return {
      append: (x) => { o.push(x); touched.push({ o, i: o.length - 1, w: true }); return null; },
      extend: (x) => { for (const v of iter(x)) o.push(v); return null; },
      insert: (i, x) => { o.splice(i, 0, x); return null; },
      pop: (i) => { if (!o.length) throw new PyErr('empty', text(e)); return i === undefined ? o.pop() : o.splice(i, 1)[0]; },
      popleft: () => { if (!o.length) throw new PyErr('empty', text(e)); return o.shift(); },
      sort: (kw) => { o.splice(0, o.length, ...sorted(o, kw)); return null; }, reverse: () => { o.reverse(); return null; },
      count: (x) => o.filter((y) => same(x, y)).length,
      index: (x) => o.findIndex((y) => same(x, y)),
      remove: (x) => { const j = o.findIndex((y) => same(x, y)); if (j >= 0) o.splice(j, 1); return null; },
      copy: () => [...o], clear: () => { o.length = 0; return null; },
    }[name];
    if (o instanceof Coll) return {
      add: (x) => { o.set(x, true); return null; }, remove: (x) => { o.del(x); return null; },
      discard: (x) => { o.del(x); return null; },
      get: (k, d = null) => (o.has(k) ? o.get(k) : d),
      pop: (k, d = null) => { if (!o.has(k)) return d; const v = o.get(k); o.del(k); return v; },
      keys: () => o.keys(), values: () => o.keys().map((k) => o.get(k)), items: () => o.keys().map((k) => tup([k, o.get(k)])),
      setdefault: (k, v) => { if (!o.has(k)) o.set(k, v); return o.get(k); },
    }[name];
    const f = o.cls?.def[name];
    return f && ((...a) => f(o, ...a));
  }
  function each(env, loops, n, f) {
    if (n === loops.length) return f();
    const l = loops[n];
    for (const x of iter(ev(env, l.src))) { tick(); assign(env, l.to, x); if (l.ifs.every((c) => truthy(ev(env, c)))) each(env, loops, n + 1, f); }
  }
  const items = (env, a) => a.flatMap((x) => (x.t === 'star' ? iter(ev(env, x.e)) : [ev(env, x)]));
  function ev(env, e) {
    switch (e.t) {
      case 'lit': return e.v;
      case 'name': return get(env, e.v);
      case 'tuple': return tup(items(env, e.a));
      case 'list': return items(env, e.a);
      case 'set': return setOf(items(env, e.a));
      case 'dict': return e.a.reduce((d, [k, v]) => d.set(ev(env, k), ev(env, v)), new Coll('dict'));
      case 'or': { const a = ev(env, e.a); return truthy(a) ? a : ev(env, e.b); }
      case 'and': { const a = ev(env, e.a); return truthy(a) ? ev(env, e.b) : a; }
      case 'not': return !truthy(ev(env, e.e));
      case 'cond': return truthy(ev(env, e.c)) ? ev(env, e.a) : ev(env, e.b);
      case 'neg': return -ev(env, e.e);
      case 'bin': return math(e.op, ev(env, e.a), ev(env, e.b));
      case 'cmp': { let a = ev(env, e.a[0]); for (let i = 0; i < e.ops.length; i++) { const b = ev(env, e.a[i + 1]); if (!test(e.ops[i], a, b)) return false; a = b; } return true; }
      case 'lambda': return (x) => ev({ v: { [e.args[0]]: x }, up: env }, e.e);
      case 'comp': { const inner = { v: {}, up: env, quiet: true }, out = []; each(inner, e.loops, 0, () => out.push(ev(inner, e.e))); return out; }
      case 'attr': { const o = nonNull(ev(env, e.e), e.e, e.v); if (o instanceof Obj && Object.hasOwn(o.a, e.v)) return o.a[e.v]; const m = method(o, e.v, e.e); if (m) return m; throw new PyErr('name', e.v); }
      case 'sub': {
        const o = nonNull(ev(env, e.e), e.e, 'cells'), i = ev(env, e.i);
        if (o instanceof Coll) return o.get(i);
        if (typeof o === 'number') throw new PyErr('type', 'open');
        const j = at(o, i, e.e); touched.push({ o, i: j, name: e.e.t === 'name' ? e.e.v : '' }); return o[j];
      }
      case 'slice': {
        const o = ev(env, e.e), st = e.st ? ev(env, e.st) : 1;
        if (st === -1 && e.a == null && e.b == null) return typeof o === 'string' ? [...o].reverse().join('') : [...o].reverse();
        const s = o.slice(e.a ? ev(env, e.a) : 0, e.b ? ev(env, e.b) : undefined);
        return typeof o === 'string' ? (st < 0 ? [...s].reverse().join('') : s) : (st < 0 ? Array.from(s).reverse() : Array.from(s));
      }
      case 'call': {
        const f = ev(env, e.f), args = items(env, e.args), kw = Object.fromEntries(Object.entries(e.kw).map(([k, v]) => [k, ev(env, v)]));
        if (typeof f !== 'function') throw new PyErr('type', 'call');
        return Object.keys(kw).length ? f(...args, kw) : f(...args);
      }
      default: throw new Error('cannot run ' + e.t);
    }
  }
  const makeDef = (env, s) => {
    const f = (...args) => {
      if (++depth > 40) throw new PyErr('forever', '');
      const mine = { v: Object.fromEntries(s.args.map((a, i) => [a, args[i]])), up: env, fn: s.name, args, iters: {} };
      tell({ t: 'call', line: s.line, env: mine, name: s.name, args });
      const r = run(mine, s.body); depth--;
      const v = r && r !== BREAK ? r.v : null;
      tell({ t: 'back', line: r?.line ?? s.line, env: mine, name: s.name, args, v, depth, said: !!r });
      return v;
    };
    return f;
  };
  function run(env, body) {
    for (const s of body) {
      if (!has(s.line)) continue;
      tick();
      const r = step(env, s);
      if (r) return r;
    }
    return null;
  }
  function step(env, s) {
    const say = (e) => tell({ line: s.line, env, s, ...e });
    switch (s.t) {
      case 'assign': { const v = ev(env, s.e); s.to.forEach((t) => assign(env, t, v)); say({ t: 'assign', to: s.to }); return null; }
      case 'aug': { const v = math(s.op, ev(env, s.to), ev(env, s.e)); assign(env, s.to, v); say({ t: 'assign', to: [s.to] }); return null; }
      case 'expr': ev(env, s.e); say({ t: 'expr' }); return null;
      case 'return': return { v: s.e ? ev(env, s.e) : null, line: s.line };
      case 'break': return BREAK;
      case 'continue': return CONT;
      case 'pass': return null;
      case 'nonlocal': (env.non ||= new Set()).add(s.name); return null;
      case 'def': env.v[s.name] = makeDef(env, s); return null;
      case 'class': {
        const def = {}, box = { v: def, up: env }; s.body.forEach((d) => { def[d.name] = makeDef(env, d); });
        env.v[s.name] = () => { const o = new Obj(box); o.cls = { def, name: s.name }; if (def.__init__) def.__init__(o); return o; };
        return null;
      }
      case 'if':
        for (const arm of s.arms) {
          if (!has(arm.line)) return null; // the rest of the chain hangs on this line
          const yes = !arm.test || truthy(ev(env, arm.test));
          if (arm.test) tell({ t: 'test', line: arm.line, env, yes });
          if (yes) return run(env, arm.body);
        }
        return null;
      case 'while':
        for (;;) {
          const yes = truthy(ev(env, s.test)); say({ t: 'loop', yes }); tick();
          if (!yes) return null;
          const r = run(env, s.body); if (r === BREAK) return null; if (r === CONT) continue; if (r) return r;
        }
      case 'for': {
        const over = ev(env, s.e), l = iter(over), src = walked(s.e), it = src && { ...src, i: 0 };
        if (it) { it.o = ev(env, it.e); it.name = firstName(s.to); (env.iters ||= {})[it.name] = it; }
        try {
          for (let i = 0; i < l.length; i++) {
            tick(); assign(env, s.to, l[i]); if (it) it.i = i + it.off; say({ t: 'for', to: [s.to] });
            const r = run(env, s.body); if (r === BREAK) return null; if (r === CONT) continue; if (r) return r;
          }
        } finally { if (it) delete env.iters[it.name]; }
        return null;
      }
      default: throw new Error(s.t);
    }
  }
  const firstName = (t) => (t.t === 'name' ? t.v : firstName(t.a[0]));
  // "for x in nums", "enumerate(nums)", "prices[1:]": which list is being walked
  const walked = (e) => {
    if (e.t === 'name') return { e, off: 0 };
    if (e.t === 'call' && e.f.v === 'enumerate' && e.args[0].t === 'name') return { e: e.args[0], off: 0 };
    if (e.t === 'slice' && e.e.t === 'name' && !e.b && e.a?.t === 'lit') return { e: e.e, off: e.a.v };
    return null;
  };
  run(root, ast);
  return { env: root.v };
}
