// The ordered list of lessons and the text helpers shared by the site and tools/build-pages.mjs.
// Supports both the original LeetCode 75 sheet (ALL, 75) and Striver's A2Z DSA Sheet (A2Z_ALL, 420 = 251 LC + 169 non-LC).
import { PROBLEMS, tracer } from './trace.js';
import { JAVA } from './java.js';
import { CPP as BASE_CPP, CPP_TRAPS as BASE_CPP_TRAPS } from './cpp/index.js';
import { EASY } from './easy.js';
import { QUIZ } from './quiz.js';
import { BUILD } from './build.js';
import './problems/p1.js';
import './problems/p2.js';
import './problems/p3.js';
import './problems/p4.js';
import './problems/p5.js';
import {
  A2Z_STEPS, A2Z_META, A2Z_META_BY_SLUG,
  A2Z_PROBLEMS, A2Z_JAVA, A2Z_EASY, A2Z_QUIZ, A2Z_BUILD, A2Z_WANT as LC_WANT, A2Z_MORE as LC_MORE,
} from './a2z/index.js';
import { A2Z_ORDER } from './a2z/order.js';
import {
  A2Z_EXT_META,
  EXT_PROBLEMS, EXT_JAVA, EXT_CPP, EXT_CPP_TRAPS, EXT_EASY, EXT_QUIZ, EXT_BUILD, EXT_WANT, EXT_MORE,
} from './a2z_ext/index.js';

export const TOPICS = ['Array / String', 'Two Pointers', 'Sliding Window', 'Prefix Sum', 'Hash Map / Set', 'Stack', 'Queue', 'Linked List',
  'Binary Tree · DFS', 'Binary Tree · BFS', 'Binary Search Tree', 'Graphs · DFS', 'Graphs · BFS', 'Heap / Priority Queue', 'Binary Search',
  'Backtracking', 'DP · 1D', 'DP · Multidimensional', 'Bit Manipulation', 'Trie', 'Intervals', 'Monotonic Stack'];

export { A2Z_STEPS, A2Z_META, A2Z_META_BY_SLUG, A2Z_EXT_META };
export const A2Z_WANT = { ...LC_WANT, ...EXT_WANT };
export const A2Z_MORE = { ...LC_MORE, ...EXT_MORE };

export const ALL = [...PROBLEMS].sort((a, b) => TOPICS.indexOf(a.topic) - TOPICS.indexOf(b.topic));
ALL.forEach((p, i) => { p.pos = i + 1; });

export const EVERY = [...ALL, ...A2Z_PROBLEMS, ...EXT_PROBLEMS];
const everyBySlug = new Map(EVERY.map((p) => [p.slug, p]));

// Ordered 420-item view of Striver's A2Z sheet in the exact combined Codolio order (Steps 1–18),
// reusing the 28 overlapping LeetCode 75 lessons while preserving exact Codolio titles/difficulties.
const orderIndex = new Map(A2Z_ORDER.map((s, i) => [s, i]));
export const A2Z_ALL = [...A2Z_META, ...A2Z_EXT_META]
  .sort((a, b) => (orderIndex.get(a.slug) ?? 9999) - (orderIndex.get(b.slug) ?? 9999))
  .map((m, i) => ({
    ...m,
    pos: i + 1,
    p: everyBySlug.get(m.slug),
    shared: !m.nonLc && !A2Z_JAVA[m.n],
  }));
export const A2Z_BY_SLUG = new Map(A2Z_ALL.map((e) => [e.slug, e]));

export const ALL_JAVA = { ...JAVA, ...A2Z_JAVA, ...EXT_JAVA };
export const CPP = { ...BASE_CPP, ...EXT_CPP };
export const CPP_TRAPS = { ...BASE_CPP_TRAPS, ...EXT_CPP_TRAPS };
export const cppTrapOf = (n, i) => CPP_TRAPS[n]?.[i];
export const ALL_EASY = { ...EASY, ...A2Z_EASY, ...EXT_EASY };
export const ALL_QUIZ = { ...QUIZ, ...A2Z_QUIZ, ...EXT_QUIZ };
export const ALL_BUILD = { ...BUILD, ...A2Z_BUILD, ...EXT_BUILD };

export const easyOf = (n) => ALL_EASY[n];
export const quizOf = (n) => ALL_QUIZ[n];
export const buildOf = (n) => ALL_BUILD[n];

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const fmt = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');

const cache = new Map();
export function stepsOf(p) {
  if (!cache.has(p.slug)) { const t = tracer(); p.run(t); cache.set(p.slug, t.steps); }
  return cache.get(p.slug);
}

// Java lines, each with the Python lines it belongs to (the hidden "//@n" comments).
const javaCache = new Map();
export function javaLines(p) {
  if (!javaCache.has(p.n)) {
    javaCache.set(p.n, ALL_JAVA[p.n].replace(/^\n/, '').split('\n').map((ln) => {
      const m = ln.match(/\s*\/\/@([\d,]+)\s*$/);
      return { text: m ? ln.slice(0, m.index) : ln, tags: m ? m[1].split(',').map(Number) : [] };
    }));
  }
  return javaCache.get(p.n);
}

// C++ lines, each with the Python lines it belongs to (the hidden "//@n" comments).
const cppCache = new Map();
export function cppLines(p) {
  if (!cppCache.has(p.n)) {
    cppCache.set(p.n, CPP[p.n].replace(/^\n/, '').split('\n').map((ln) => {
      const m = ln.match(/\s*\/\/@([\d,]+)\s*$/);
      return { text: m ? ln.slice(0, m.index) : ln, tags: m ? m[1].split(',').map(Number) : [] };
    }));
  }
  return cppCache.get(p.n);
}

export const HOME_TITLE = 'DSA Visual: Animated LeetCode 75 & Striver A2Z Solutions in C++, Java and Python';
export const SPOT_TITLE = 'Spot the Pattern: Which Algorithm Solves It? | DSA Visual';
export const pageTitle = (p) => `${p.title}${p.nonLc ? '' : ` (LeetCode ${p.n})`} Explained Step by Step | DSA Visual`;

// Base path auto-detected from this module's URL: "/dsa-visual" on GitHub Pages, "" on a root domain.
export const BASE = typeof location === 'undefined' ? '/dsa-visual' : new URL('..', import.meta.url).pathname.replace(/\/$/, '');
export const href = (path = '/') => (path === '/' ? `${BASE}/` : `${BASE}${path}`);
