// Checks every "Build the code" puzzle: node tools/check-build.mjs
// 1. The finished code gives the right answer (WANT and MORE are worked out by hand, not copied from the site).
// 2. Every trap really gives a wrong answer on at least one of those inputs.
// 3. No two mixed-up lines could trade places, so a correct order is never called wrong.
// 4. Every line has its text in both languages, a hint and a note.
import { EVERY, ALL_BUILD, A2Z_WANT, A2Z_MORE, cppLines, cppTrapOf, javaLines } from '../js/catalog.js';
import { runBuild, show } from '../js/build-run.js';
import { listOf, treeOf } from '../js/pyrun.js';

const WANT = {
  1768: '"apbqcrs"', 1071: '"AB"', 1431: '[True, True, True, False, True]', 605: 'True', 345: '"leotcede"', 151: '"blue is sky the"', 238: '[24, 12, 8, 6]', 334: 'True', 443: '6',
  283: '[1, 3, 12, 0, 0]', 392: 'True', 11: '49', 1679: '1', 643: '12.75', 1456: '3', 1004: '6', 1493: '5', 1732: '1', 724: '3', 2215: '[[1, 3], [4, 6]]', 1207: 'True', 1657: 'True', 2352: '1',
  2390: '"lecoe"', 735: '[-12, 3]', 394: '"accaccacc"', 933: '[1, 2, 3, 3]', 649: '"Radiant"',
  2095: '[1, 3, 4, 1, 2, 6]', 328: '[1, 3, 5, 2, 4]', 206: '[5, 4, 3, 2, 1]', 2130: '8', 104: '3', 872: 'True', 1448: '4', 437: '3', 1372: '3', 236: 'node 5', 199: '[1, 3, 5, 7]', 1161: '2', 700: 'node 6',
  450: '[5, 4, 6, 2, None, None, 7]', 841: 'True', 547: '2', 1466: '3', 399: '[6, 0.167, -1]', 1926: '4', 994: '4', 215: '5', 2336: '[1, 2, 1, 3]', 2542: '12', 2462: '11', 374: '6', 2300: '[4, 0, 3]', 162: '5', 875: '4',
  17: '["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"]', 216: '[[1, 2, 4]]', 1137: '24', 746: '6', 198: '12', 790: '24', 62: '15', 1143: '3', 714: '8', 72: '3', 338: '[0, 1, 1, 2, 1, 2, 2]', 136: '4', 1318: '3',
  208: '[True, False, True]', 1268: '[["mobile", "moneypot", "monitor"], ["mobile", "moneypot", "monitor"], ["mouse", "mousepad"], ["mouse", "mousepad"], ["mouse", "mousepad"]]', 435: '1', 452: '2', 739: '[1, 1, 4, 2, 1, 1, 0, 0]', 901: '[1, 1, 1, 2, 1, 4, 6]',
};
const T = treeOf;
const MORE = { // more inputs: [arguments or calls, answer]
  605: [[[[0, 1], 1], 'False'], [[[1, 0, 0, 0, 1], 2], 'False']],
  334: [[[[1, 1, 2]], 'False'], [[[5, 4, 3]], 'False']],
  443: [[[['a']], '1'], [[['a', 'b', 'b']], '3']],
  392: [[['axc', 'ahbgdc'], 'False']],
  1207: [[[[1, 2]], 'False']],
  394: [[['12[a]'], '"aaaaaaaaaaaa"']],
  933: [[[['ping', 1], ['ping', 2], ['ping', 3], ['ping', 5000]], '[1, 2, 3, 1]']],
  649: [[['RDD'], '"Dire"'], [['RD'], '"Radiant"']],
  151: [[['a good  example'], '"example good a"']],
  724: [[[[2, 1, -1]], '0'], [[[1, 2, 3]], '-1']],
  1679: [[[[1, 2, 3, 4], 5], '2']],
  328: [[() => [listOf([1, 2])], '[1, 2]']],
  2130: [[() => [listOf([9, 1, 1, 9])], '18']],
  872: [[() => [T([1, 2]), T([2])], 'True'], [() => [T([1, 2, 3]), T([1, 3, 2])], 'False']],
  437: [[() => [T([1]), 0], '0']],
  1161: [[() => [T([1, 1, 0])], '1'], [() => [T([9, 1, 1])], '1']],
  399: [[[[['a', 'b']], [2], [['x', 'x'], ['b', 'a']]], '[-1, 0.5]']],
  2336: [[[['addBack', 5], ['popSmallest'], ['popSmallest']], '[1, 2]']],
  374: [[[6], '6'], [[7], '6']],
  198: [[[[2, 1, 1, 2]], '4']],
  1318: [[[4, 2, 7], '1']],
  435: [[[[[1, 10], [2, 3], [3, 4]]], '1']],
  2462: [[[[1, 2, 4, 1], 3, 3], '4'], [[[5, 1, 9, 9], 1, 2], '1']],
  1431: [[[[4, 2], 1], '[True, False]']],
  1071: [[['LEET', 'CODE'], '""'], [['ABC', 'ABC'], '"ABC"']],
  62: [[[3, 2], '3']],
  450: [[() => [T([2, 1, 4, null, null, 3, 5]), 2], '[3, 1, 4, None, None, None, 5]']],
  1143: [[['aa', 'a'], '1']],
  1268: [[[['bob', 'bat', 'bags'], 'ba'], '[["bags", "bat", "bob"], ["bags", "bat"]]']],
  643: [[[[0, 0, 5], 1], '5']],
  1456: [[['bca', 1], '1']],
  1732: [[[[1, 2]], '3']],
  1657: [[['aab', 'ccd'], 'False']],
};

const pad = (s) => s.match(/^ */)[0].length;
const answer = (p, b, code, extra) => {
  const o = { code };
  if (extra) { if (b.calls) o.calls = extra; else o.input = typeof extra === 'function' ? extra : () => structuredClone(extra); }
  const r = runBuild(p, b, b.lines.length, o);
  return r.state === 'ok' ? show(r.result) : r.state;
};
const ALL_WANT = { ...WANT, ...A2Z_WANT };
const ALL_MORE = { ...MORE, ...A2Z_MORE };
const cases = (n) => [[null, ALL_WANT[n]], ...(ALL_MORE[n] || [])];
const right = (p, b, code) => cases(p.n).every(([i, want]) => answer(p, b, code, i) === want);

let bad = 0, traps = 0, lines = 0;
const fail = (p, ...a) => { bad++; console.log(`${p.n} ${p.slug}:`, ...a); };
for (const p of EVERY) {
  const b = ALL_BUILD[p.n]; if (!b) { if (process.argv[2] === 'all') fail(p, 'no puzzle'); continue; }
  const code = p.code.split('\n');
  for (const [i, want] of cases(p.n)) { const got = answer(p, b, p.code, i); if (got !== want) fail(p, 'finished code gives', got, 'but the right answer is', want); }
  const of = (l) => [l[0]].flat();
  if (b.lines.length < 2 || b.lines.length > 6) fail(p, b.lines.length, 'lines');
  if (b.traps.length !== 2) fail(p, 'needs two traps');
  const jl = javaLines(p), cl = cppLines(p), order = b.lines.flatMap(of); if (order.some((x, i) => i && x <= order[i - 1])) fail(p, 'lines are not in order');
  b.lines.forEach((l) => { lines++; if (l.length !== 3 || !l[1] || !l[2]) fail(p, 'line', l[0], 'needs a hint and a note'); if (!of(l).every((n) => code[n - 1]?.trim() && jl.some((j) => j.tags.includes(n)) && cl.some((c) => c.tags.includes(n)))) fail(p, 'line', l[0], 'is missing in one language'); });
  b.traps.forEach((_, idx) => { if (!cppTrapOf(p.n, idx)) fail(p, 'trap', idx, 'is missing C++ version'); });
  for (let k = 0; k <= b.lines.length; k++) { const r = runBuild(p, b, k); if (k && !r.steps.length && k > 1) fail(p, 'nothing to show after', k, 'lines'); if (JSON.stringify(r.steps).match(/undefined|NaN|\[object/)) fail(p, 'odd text in the scene after', k, 'lines'); }
  for (const [at, java, python, why] of b.traps) {
    traps++; const a = [at].flat(), k = b.lines.findIndex((l) => String(l[0]) === String(at));
    if (!java || !python || !why) fail(p, 'trap', at, 'is not complete');
    if (k < 0) { fail(p, 'trap', at, 'replaces a line that is not mixed up'); continue; }
    const c = [...code], w = ' '.repeat(pad(code[a[0] - 1])); c.splice(a[0] - 1, a.length, ...python.split('\n').map((x) => w + x));
    if (right(p, b, c.join('\n'))) fail(p, 'this trap works:', python);
  }
  // could a later line go first?
  const span = (l) => { const s = of(l)[0] - 1; let e = of(l).at(-1); while (e < code.length && pad(code[e]) > pad(code[s])) e++; return [s, e]; };
  for (let k = 0; k < b.lines.length; k++) for (let j = k + 1; j < b.lines.length; j++) {
    const [s1, e1] = span(b.lines[k]), [s2, e2] = span(b.lines[j]);
    if (s2 < e1 || pad(code[s1]) !== pad(code[s2]) || code.slice(s1, s2).some((x) => pad(x) < pad(code[s1])) || /^\s*(elif|else)/.test(code[s2]) || /^\s*(elif|else)/.test(code[s1])) continue;
    const c = [...code.slice(0, s1), ...code.slice(s2, e2), ...code.slice(s1, s2), ...code.slice(e2)].join('\n');
    let same = false; try { same = right(p, b, c); } catch { /* not a program */ }
    if (same) fail(p, `line ${b.lines[j][0]} could also come before line ${b.lines[k][0]}`);
  }
}
console.log(`${Object.keys(ALL_BUILD).length} puzzles, ${lines} lines, ${traps} traps, ${bad} problems`);
process.exit(bad ? 1 : 0);
