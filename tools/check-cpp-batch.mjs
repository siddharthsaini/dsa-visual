// Verifies one or more js/cpp/c*.js batch files against the catalog's Python lines & build puzzles.
//   node tools/check-cpp-batch.mjs js/cpp/c01_l75a.js 1768,1071,...
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { EVERY, ALL_BUILD } from '../js/catalog.js';
import { CPP, CPP_TRAPS } from '../js/cpp/reg.js';

const file = process.argv[2];
const expectedArg = process.argv[3];
if (!file) { console.error('Usage: node tools/check-cpp-batch.mjs <file> [n1,n2,...]'); process.exit(1); }

await import(pathToFileURL(path.resolve(file)).href);

const byN = new Map(EVERY.map((p) => [p.n, p]));
const nums = expectedArg ? expectedArg.split(',').map(Number) : Object.keys(CPP).map(Number);

const cppTags = (src) => src.replace(/^\n/, '').split('\n').map((ln) => {
  const m = ln.match(/\s*\/\/@([\d,]+)\s*$/);
  return { text: m ? ln.slice(0, m.index) : ln, tags: m ? m[1].split(',').map(Number) : [] };
});

let bad = 0;
const fail = (n, ...a) => { bad++; console.log(`FAIL ${n} ${byN.get(n)?.slug || ''}:`, ...a); };

for (const n of nums) {
  const p = byN.get(n);
  if (!p) { fail(n, 'not in catalog'); continue; }
  const src = CPP[n];
  if (!src) { fail(n, 'missing CPP solution'); continue; }
  const cl = cppTags(src);
  const pyLen = p.code.split('\n').length;
  for (const ln of cl) {
    for (const t of ln.tags) {
      if (t < 1 || t > pyLen) fail(n, `tag //@${t} out of Python range 1..${pyLen}`);
    }
  }
  const b = ALL_BUILD[n];
  if (!b) { fail(n, 'missing build'); continue; }
  const of = (l) => [l[0]].flat();
  for (const l of b.lines) {
    for (const pyLine of of(l)) {
      if (!cl.some((c) => c.tags.includes(pyLine))) {
        fail(n, `build line ${pyLine} has NO //@${pyLine} tag in C++`);
      }
    }
  }
  const tr = CPP_TRAPS[n];
  if (!Array.isArray(tr) || tr.length !== b.traps.length || tr.some((s) => !s || !s.trim())) {
    fail(n, `CPP_TRAPS[${n}] needs ${b.traps.length} non-empty trap strings`);
  }
}

console.log(`${nums.length} problems checked, ${bad} errors`);
process.exit(bad ? 1 : 0);
