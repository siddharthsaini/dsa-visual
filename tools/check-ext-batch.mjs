// Verifies one or more js/a2z_ext/e*.js batch files (Python, C++, Java, easy, quiz, build, traps).
//   node tools/check-ext-batch.mjs js/a2z_ext/e01_basics.js
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { EXT_PROBLEMS, EXT_JAVA, EXT_CPP, EXT_CPP_TRAPS, EXT_EASY, EXT_QUIZ, EXT_BUILD, EXT_WANT, EXT_MORE } from '../js/a2z_ext/reg.js';
import { tracer } from '../js/trace.js';
import { runBuild, show } from '../js/build-run.js';
import { measure } from '../js/iso.js';

const files = process.argv.slice(2);
if (!files.length) { console.error('Usage: node tools/check-ext-batch.mjs <file...>'); process.exit(1); }
for (const f of files) await import(pathToFileURL(path.resolve(f)).href);

const tagsOf = (src) => src.replace(/^\n/, '').split('\n').map((ln) => {
  const m = ln.match(/\s*\/\/@([\d,]+)\s*$/);
  return { text: m ? ln.slice(0, m.index) : ln, tags: m ? m[1].split(',').map(Number) : [] };
});
const pad = (s) => (s.match(/^ */) || [''])[0].length;
const answer = (p, b, code, extra) => {
  const o = { code };
  if (extra) { if (b.calls) o.calls = extra; else o.input = typeof extra === 'function' ? extra : () => structuredClone(extra); }
  const r = runBuild(p, b, b.lines.length, o);
  return r.state === 'ok' ? show(r.result) : r.state + (r.why ? `(${r.why})` : '');
};
const cases = (n) => [[null, EXT_WANT[n]], ...(EXT_MORE[n] || [])];
const right = (p, b, code) => cases(p.n).every(([i, want]) => answer(p, b, code, i) === want);

let bad = 0, traps = 0, lines = 0;
const fail = (p, ...a) => { bad++; console.log(`FAIL ${p.n} ${p.slug}:`, ...a); };

for (const p of EXT_PROBLEMS) {
  for (const k of ['n', 'slug', 'title', 'topic', 'diff', 'url', 'ask', 'input', 'idea', 'time', 'space', 'code', 'run']) {
    if (!p[k]) fail(p, 'missing field', k);
  }
  let steps = [];
  try {
    const t = tracer(); p.run(t); steps = t.steps;
    if (steps.length < 3) fail(p, 'too few steps:', steps.length);
    if (JSON.stringify(steps).match(/undefined|NaN|\[object/)) fail(p, 'odd text in run(t) steps');
    measure(steps);
  } catch (e) { fail(p, 'run(t)/measure threw:', e.message); }

  const jsrc = EXT_JAVA[p.n], csrc = EXT_CPP[p.n], ctr = EXT_CPP_TRAPS[p.n];
  if (!jsrc) { fail(p, 'missing java'); continue; }
  if (!csrc) { fail(p, 'missing cpp'); continue; }
  if (!Array.isArray(ctr) || ctr.length !== 2 || ctr.some((s) => !s || !s.trim())) fail(p, 'cppTraps needs 2 non-empty strings');
  const jl = tagsOf(jsrc), cl = tagsOf(csrc);

  const easy = EXT_EASY[p.n];
  if (!Array.isArray(easy) || easy.length < 2) fail(p, 'easy needs >=2 entries');
  else easy.forEach(([ln, tx]) => { if (!Number.isInteger(ln) || ln < 1 || !tx) fail(p, 'bad easy entry', ln); });

  const quiz = EXT_QUIZ[p.n];
  if (!Array.isArray(quiz) || quiz.length < 2) fail(p, 'quiz needs >=2 entries');
  else quiz.forEach((z, idx) => {
    if (!z.at || z.at < 1 || z.at > steps.length) fail(p, `quiz[${idx}] at=${z.at} out of range 1..${steps.length}`);
    if (!z.q || !z.why || !Array.isArray(z.o) || z.o.length < 2 || z.a < 0 || z.a >= z.o.length) fail(p, `quiz[${idx}] malformed`);
  });

  const b = EXT_BUILD[p.n];
  if (!b) { fail(p, 'missing build'); continue; }
  if (EXT_WANT[p.n] === undefined) { fail(p, 'missing want'); continue; }
  const code = p.code.split('\n');
  for (const [i, want] of cases(p.n)) {
    let got;
    try { got = answer(p, b, p.code, i); } catch (e) { got = 'THREW:' + e.message; }
    if (got !== want) fail(p, 'finished code gives', got, 'expected', want);
  }
  const of = (l) => [l[0]].flat();
  if (b.lines.length < 2 || b.lines.length > 6) fail(p, 'build.lines length:', b.lines.length);
  if (b.traps.length !== 2) fail(p, 'needs exactly 2 traps');
  const order = b.lines.flatMap(of);
  if (order.some((x, i) => i && x <= order[i - 1])) fail(p, 'build.lines not strictly ascending:', order);
  b.lines.forEach((l) => {
    lines++;
    if (l.length !== 3 || !l[1] || !l[2]) fail(p, 'line', l[0], 'needs [line, hint, note]');
    if (!of(l).every((n) => code[n - 1]?.trim() && jl.some((j) => j.tags.includes(n)) && cl.some((c) => c.tags.includes(n)))) {
      fail(p, 'line', l[0], 'missing in Python, Java //@tag, or C++ //@tag');
    }
  });
  for (let k = 0; k <= b.lines.length; k++) {
    try {
      const r = runBuild(p, b, k);
      if (k > 1 && !r.steps.length) fail(p, 'nothing to show after', k, 'lines');
      if (JSON.stringify(r.steps).match(/undefined|NaN|\[object/)) fail(p, 'odd text in build scene after', k, 'lines');
    } catch (e) { fail(p, 'build run threw at k=' + k + ':', e.message); }
  }
  for (const [at, java, python, why] of b.traps) {
    traps++;
    const a = [at].flat(), k = b.lines.findIndex((l) => String(l[0]) === String(at));
    if (!java || !python || !why) fail(p, 'trap', at, 'incomplete');
    if (k < 0) { fail(p, 'trap', at, 'does not match a line in build.lines'); continue; }
    const c = [...code], w = ' '.repeat(pad(code[a[0] - 1]));
    c.splice(a[0] - 1, a.length, ...python.split('\n').map((x) => w + x));
    let works = false;
    try { works = right(p, b, c.join('\n')); } catch { works = false; }
    if (works) fail(p, 'trap ACTUALLY WORKS:', python);
  }
  const span = (l) => { const s = of(l)[0] - 1; let e = of(l).at(-1); while (e < code.length && pad(code[e]) > pad(code[s])) e++; return [s, e]; };
  for (let k = 0; k < b.lines.length; k++) for (let j = k + 1; j < b.lines.length; j++) {
    const [s1, e1] = span(b.lines[k]), [s2, e2] = span(b.lines[j]);
    if (s2 < e1 || pad(code[s1]) !== pad(code[s2]) || code.slice(s1, s2).some((x) => pad(x) < pad(code[s1])) || /^\s*(elif|else)/.test(code[s2]) || /^\s*(elif|else)/.test(code[s1])) continue;
    const c = [...code.slice(0, s1), ...code.slice(s2, e2), ...code.slice(s1, s2), ...code.slice(e2)].join('\n');
    let same = false;
    try { same = right(p, b, c); } catch { same = false; }
    if (same) fail(p, `line ${b.lines[j][0]} could also come before line ${b.lines[k][0]}`);
  }
}

console.log(`${EXT_PROBLEMS.length} ext problems, ${lines} lines, ${traps} traps, ${bad} errors`);
process.exit(bad ? 1 : 0);
