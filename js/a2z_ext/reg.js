// Registry for the 169 non-LeetCode Striver's A2Z DSA Sheet entries.
// Each entry bundles its own code (Python), cpp (C++17), cppTraps, java, easy, quiz, build, want, more, url, and run(t).

export const EXT_PROBLEMS = [];
export const EXT_JAVA = {};
export const EXT_CPP = {};
export const EXT_CPP_TRAPS = {};
export const EXT_EASY = {};
export const EXT_QUIZ = {};
export const EXT_BUILD = {};
export const EXT_WANT = {};
export const EXT_MORE = {};

export function addExt(p) {
  p.code = p.code.replace(/^\n/, '').replace(/\s+$/, '');
  if (p.java) { EXT_JAVA[p.n] = p.java.replace(/^\n/, '').replace(/\s+$/, ''); delete p.java; }
  if (p.cpp) { EXT_CPP[p.n] = p.cpp.replace(/^\n/, '').replace(/\s+$/, ''); delete p.cpp; }
  if (p.cppTraps) { EXT_CPP_TRAPS[p.n] = p.cppTraps; delete p.cppTraps; }
  if (p.easy) { EXT_EASY[p.n] = p.easy; delete p.easy; }
  if (p.quiz) { EXT_QUIZ[p.n] = p.quiz; delete p.quiz; }
  if (p.build) { EXT_BUILD[p.n] = p.build; delete p.build; }
  if (p.want !== undefined) { EXT_WANT[p.n] = p.want; delete p.want; }
  if (p.more) { EXT_MORE[p.n] = p.more; delete p.more; }
  p.sheet = 'a2z';
  p.nonLc = true;
  EXT_PROBLEMS.push(p);
}
