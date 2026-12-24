// Registration table for Striver's A2Z DSA Sheet lessons (the 223 new problems not already in LeetCode 75).
// Each batch file in js/a2z/ calls addA2Z({ n, slug, title, topic, diff, ask, input, idea, time, space, code, java, easy, quiz, build, want, more, run }).
// Keeping code, java, easy, quiz, and build together per problem keeps each batch self-contained and easy to verify.

export const A2Z_PROBLEMS = [];
export const A2Z_JAVA = {};
export const A2Z_EASY = {};
export const A2Z_QUIZ = {};
export const A2Z_BUILD = {};
export const A2Z_WANT = {};
export const A2Z_MORE = {};

export function addA2Z(p) {
  p.code = p.code.replace(/^\n/, '').replace(/\s+$/, '');
  if (p.java) {
    A2Z_JAVA[p.n] = p.java.replace(/^\n/, '').replace(/\s+$/, '');
    delete p.java;
  }
  if (p.easy) {
    A2Z_EASY[p.n] = p.easy;
    delete p.easy;
  }
  if (p.quiz) {
    A2Z_QUIZ[p.n] = p.quiz;
    delete p.quiz;
  }
  if (p.build) {
    A2Z_BUILD[p.n] = p.build;
    delete p.build;
  }
  if (p.want !== undefined) {
    A2Z_WANT[p.n] = p.want;
    delete p.want;
  }
  if (p.more) {
    A2Z_MORE[p.n] = p.more;
    delete p.more;
  }
  p.sheet = 'a2z';
  A2Z_PROBLEMS.push(p);
}
