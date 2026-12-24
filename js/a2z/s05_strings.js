import { addA2Z } from './reg.js';
import { arr, map, vars, all, rng } from '../trace.js';

const S5 = 'Step 5 : Strings [Basic and Medium]';
const S18 = 'Step 18 : Strings';

const lpsArr = (str) => {
  const lps = Array(str.length).fill(0);
  let j = 0;
  for (let i = 1; i < str.length; i++) {
    while (j > 0 && str[i] !== str[j]) j = lps[j - 1];
    if (str[i] === str[j]) j++;
    lps[i] = j;
  }
  return lps;
};

// ============================================================
// Step 5 : Strings [Basic and Medium] (13 problems)
// ============================================================

addA2Z({
  n: 1021, slug: 'remove-outermost-parentheses', title: 'Remove outermost Paranthesis', topic: S5, diff: 'Easy',
  ask: 'Split a valid parentheses string into its smallest balanced pieces, peel the outer `(` and `)` off each piece, and join what remains.',
  input: 's = "(()())(())"', idea: 'Track nesting depth. Skip a `(` when depth is 0 before entering, and skip a `)` when depth drops back to 0.',
  time: 'O(n)', space: 'O(n)',
  code: `
def removeOuterParentheses(s):
    res = []
    depth = 0
    for c in s:
        if c == "(":
            if depth > 0: res.append(c)
            depth += 1
        else:
            depth -= 1
            if depth > 0: res.append(c)
    return "".join(res)`,
  java: `
public String removeOuterParentheses(String s) { //@1
    StringBuilder res = new StringBuilder(); //@2
    int depth = 0; //@3
    for (char c : s.toCharArray()) { //@4
        if (c == '(') { //@5
            if (depth > 0) res.append(c); //@6
            depth++; //@7
        } else { //@8
            depth--; //@9
            if (depth > 0) res.append(c); //@10
        }
    }
    return res.toString(); //@11
}`,
  easy: [
    [3, 'Start with an empty result and nesting depth 0.'],
    [7, 'On "(", keep it only if you are already inside a group (depth > 0), then step deeper.'],
    [10, 'On ")", step outward first, then keep it only if you are still inside a group.'],
    [11, 'Join all kept brackets to get the answer.'],
  ],
  quiz: [
    { at: 2, q: 'At index 0 we see "(". Depth is 0 right now. Do we keep it?', o: ['Yes', 'No'], a: 1, why: 'Depth 0 means it opens a brand-new outer group, so it must be peeled off.' },
    { at: 3, q: 'Next is "(" while depth is 1. What happens?', o: ['Skip it', 'Keep it, then raise depth to 2'], a: 1, why: 'Depth is above 0, so this "(" is inside an outer pair and stays.' },
    { at: 7, q: 'At index 5 we see ")" and depth drops from 1 to 0. Do we keep it?', o: ['Yes', 'No'], a: 1, why: 'Returning to depth 0 closes the outer shell, so this ")" is dropped.' },
  ],
  build: {
    in: () => ['(()())(())'],
    lines: [
      [6, 'An opening bracket belongs in the answer only if we are already inside a pair.', 'Inner "(" brackets are kept, but depth never changes yet.'],
      [7, 'After checking an opening bracket, step one level deeper.', 'Opening brackets track depth properly, while closing brackets do nothing.'],
      [9, 'When closing a bracket, step out one level before deciding to keep it.', 'Depth drops on ")", but inner ")" brackets are not saved yet.'],
      [10, 'Keep the closing bracket only if we are still inside an outer pair.', 'Both inner "(" and ")" brackets are kept, and all outer shells are peeled away.'],
    ],
    traps: [
      [6, 'if (depth >= 0) res.append(c);', 'if depth >= 0: res.append(c)', 'This keeps every opening bracket, including the outermost "(" at depth 0.'],
      [10, 'if (depth >= 0) res.append(c);', 'if depth >= 0: res.append(c)', 'After decrementing, depth 0 marks the outermost ")". Using >= 0 keeps it.'],
    ],
  },
  want: '"()()()"',
  more: [[['(()(()))'], '"()(())"']],
  run(t) {
    const s = '(()())(())', res = [];
    let depth = 0;
    t('The bracket string', 'We peel off every outer shell: `depth` tells us how many open pairs surround the current spot.', 3, arr('s', s), arr('res', res), vars({ depth }));
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (c === '(') {
        const keep = depth > 0;
        if (keep) res.push(c);
        depth++;
        t(keep ? `Keep "(" at ${i}` : `Drop outer "(" at ${i}`, keep ? `Before stepping in, depth was ${depth - 1} (> 0), so this "(" is inner and kept. Depth becomes ${depth}.` : 'Depth was 0, so this "(" starts an outer shell. Drop it and raise depth to 1.', keep ? 6 : 7, arr('s', s, { ptr: { i }, hi: { [i]: keep ? 'ok' : 'dim' } }), arr('res', res, keep ? { hi: { [res.length - 1]: 'ok' } } : {}), vars({ depth }));
      } else {
        depth--;
        const keep = depth > 0;
        if (keep) res.push(c);
        t(keep ? `Keep ")" at ${i}` : `Drop outer ")" at ${i}`, keep ? `Depth drops to ${depth} (> 0), so we are still inside a shell. Keep this ")".` : 'Depth drops back to 0, closing the outer shell. Drop this ")".', keep ? 10 : 9, arr('s', s, { ptr: { i }, hi: { [i]: keep ? 'ok' : 'dim' } }), arr('res', res, keep ? { hi: { [res.length - 1]: 'ok' } } : {}), vars({ depth }));
      }
    }
    t('Peeling complete', `Joined result: "${res.join('')}".`, 11, arr('res', res, { hi: all(res.length, 'ok') }));
  },
});

addA2Z({
  n: 1903, slug: 'largest-odd-number-in-string', title: 'Largest odd number in a string', topic: S5, diff: 'Easy',
  ask: 'Given a big integer as a string, return the largest odd-valued non-empty substring (or `""` if none exists).',
  input: 'num = "35428"', idea: 'A number is odd iff its last digit is odd. Scan from the right; the first odd digit ends the longest (and largest) odd prefix.',
  time: 'O(n)', space: 'O(1)',
  code: `
def largestOddNumber(num):
    for i in range(len(num) - 1, -1, -1):
        if int(num[i]) % 2 == 1:
            return num[:i + 1]
    return ""`,
  java: `
public String largestOddNumber(String num) { //@1
    for (int i = num.length() - 1; i >= 0; i--) { //@2
        if ((num.charAt(i) - '0') % 2 == 1) { //@3
            return num.substring(0, i + 1); //@4
        }
    }
    return ""; //@5
}`,
  easy: [
    [2, 'Walk backward from the last digit toward the front.'],
    [4, 'The very first odd digit you hit gives the longest odd prefix. Return up to and including it.'],
    [5, 'If every digit is even, no odd substring exists.'],
  ],
  quiz: [
    { at: 1, q: 'Why do we start scanning from the right end instead of the left?', o: ['Left digits are always even', 'The rightmost odd digit lets us keep the most digits'], a: 1, why: 'Any prefix ending at the rightmost odd digit is longer, and therefore numerically larger, than every shorter odd substring.' },
    { at: 3, q: 'We skipped 8 and 2. Next is digit 4. Stop here?', o: ['Yes', 'No, keep going left'], a: 1, why: '4 is even, so a number ending in 4 is still even.' },
  ],
  build: {
    in: () => ['35428'],
    lines: [
      [2, 'Start at the rightmost digit and step left toward index 0.', 'We walk backward across every digit, but do not test parity yet.'],
      [3, 'Check whether the current digit is odd.', 'We spot odd digits, but do not return the prefix yet.'],
      [4, 'Return everything from index 0 through this odd digit.', 'The longest odd prefix is returned as soon as the rightmost odd digit is found.'],
    ],
    traps: [
      [3, 'if ((num.charAt(i) - \'0\') % 2 == 0) {', 'if int(num[i]) % 2 == 0:', 'Checking remainder 0 selects an even digit instead of an odd one.'],
      [4, 'return num.substring(0, i);', 'return num[:i]', 'This drops the odd digit itself, returning the prefix before it.'],
    ],
  },
  want: '"35"',
  more: [[['4206'], '""'], [['52'], '"5"']],
  run(t) {
    const s = '35428';
    t('Digits as a string', 'An odd number must end in an odd digit. Keeping all digits from index 0 to the rightmost odd digit maximizes the value.', 2, arr('num', s));
    for (let i = s.length - 1; i >= 0; i--) {
      const d = Number(s[i]);
      if (d % 2 === 1) {
        t(`Odd digit ${d} at ${i}`, `${d} is odd! Return the prefix from 0 through ${i}: "${s.slice(0, i + 1)}".`, 4, arr('num', s, { ptr: { i }, hi: { ...rng(0, i, 'ok'), ...rng(i + 1, s.length - 1, 'dim') } }));
        return;
      }
      t(`Even digit ${d} at ${i}`, `${d} is even, so no number ending here can be odd. Move left.`, 3, arr('num', s, { ptr: { i }, hi: { [i]: 'dim', ...rng(i + 1, s.length - 1, 'dim') } }));
    }
    t('No odd digits', 'Return "".', 5, arr('num', s, { hi: all(s.length, 'bad') }));
  },
});

addA2Z({
  n: 14, slug: 'longest-common-prefix', title: 'Longest Common Prefix', topic: S5, diff: 'Easy',
  ask: 'Find the longest starting substring shared by every string in an array, or `""` if they share no common prefix.',
  input: 'strs = ["flower", "flow", "flight"]', idea: 'Start with the first word as the candidate prefix. For each next word, trim the prefix from the right until that word starts with it.',
  time: 'O(total chars)', space: 'O(1)',
  code: `
def longestCommonPrefix(strs):
    pref = strs[0]
    for s in strs[1:]:
        while not s.startswith(pref):
            pref = pref[:-1]
            if not pref:
                return ""
    return pref`,
  java: `
public String longestCommonPrefix(String[] strs) { //@1
    String pref = strs[0]; //@2
    for (int i = 1; i < strs.length; i++) { //@3
        while (!strs[i].startsWith(pref)) { //@4
            pref = pref.substring(0, pref.length() - 1); //@5
            if (pref.isEmpty()) { //@6
                return ""; //@7
            }
        }
    }
    return pref; //@8
}`,
  easy: [
    [2, 'Guess that the whole first word is the common prefix.'],
    [5, 'Check each next word. While it does not start with your prefix, chop one letter off the end.'],
    [8, 'If the prefix runs empty, return "". Whatever survives all words is the answer.'],
  ],
  quiz: [
    { at: 2, q: 'Does "flow" start with "flower"?', o: ['Yes', 'No, trim "flower"'], a: 1, why: '"flow" is shorter than "flower", so we must chop characters off the end of pref.' },
    { at: 5, q: 'Now pref is "flow" and the next word is "flight". What will pref shrink to?', o: ['"fli"', '"fl"', '""'], a: 1, why: '"flo" fails, then "fl" matches the start of "flight".' },
  ],
  build: {
    in: () => [['flower', 'flow', 'flight']],
    lines: [
      [2, 'Start by assuming the entire first word is the prefix.', 'We have a candidate prefix, but it is never compared against the other words.'],
      [4, 'Keep shrinking while the current word does not begin with our prefix.', 'The loop checks for mismatches, but pref never changes so it runs forever.'],
      [5, 'Remove the last character from the prefix.', 'Each mismatch trims pref until every word shares the same start.'],
    ],
    traps: [
      [4, 'while (strs[i].startsWith(pref)) {', 'while s.startswith(pref):', 'This trims the prefix whenever it already matches, destroying the valid prefix.'],
      [5, 'pref = pref.substring(1);', 'pref = pref[1:]', 'A prefix must stay anchored at index 0. Chopping from the front loses the prefix property.'],
    ],
  },
  want: '"fl"',
  more: [[[['dog', 'racecar', 'car']], '""'], [[['interspecies', 'interstellar', 'interstate']], '"inters"']],
  run(t) {
    const strs = ['flower', 'flow', 'flight'];
    let pref = strs[0];
    t('Start with the first word', `Candidate prefix \`pref\` = "${pref}".`, 2, arr('strs', strs, { wide: true, hi: { 0: 'on' } }), vars({ pref }));
    for (let i = 1; i < strs.length; i++) {
      const s = strs[i];
      while (!s.startsWith(pref)) {
        t(`Mismatch with "${s}"`, `"${s}" does not start with "${pref}". Trim the last letter.`, 4, arr('strs', strs, { wide: true, ptr: { i }, hi: { [i]: 'bad' } }), arr('pref', pref, { hi: { [pref.length - 1]: 'bad' } }), vars({ pref }));
        pref = pref.slice(0, -1);
        t('Shrunk prefix', `\`pref\` is now "${pref}".`, 5, arr('strs', strs, { wide: true, ptr: { i }, hi: { [i]: 'on' } }), arr('pref', pref), vars({ pref }));
      }
      t(`"${s}" matches`, `"${s}" starts with "${pref}". Move to the next word.`, 3, arr('strs', strs, { wide: true, ptr: { i }, hi: { [i]: 'ok' } }), arr('pref', pref, { hi: all(pref.length, 'ok') }), vars({ pref }));
    }
    t('Common prefix found', `Every word starts with "${pref}".`, 8, arr('strs', strs, { wide: true, hi: all(strs.length, 'ok') }), arr('pref', pref, { hi: all(pref.length, 'ok') }));
  },
});

addA2Z({
  n: 205, slug: 'isomorphic-strings', title: 'Isomorphic String', topic: S5, diff: 'Easy',
  ask: 'Return true if characters of `s` can be replaced one-to-one to form `t`, preserving order (no two different characters may map to the same character).',
  input: 's = "paper", t = "title"', idea: 'Keep two lookup maps: one from `s` to `t` and one from `t` to `s`. Both directions must stay consistent at every index.',
  time: 'O(n)', space: 'O(1)',
  code: `
def isIsomorphic(s, t):
    st = {}
    ts = {}
    for a, b in zip(s, t):
        if (a in st and st[a] != b) or (b in ts and ts[b] != a):
            return False
        st[a] = b
        ts[b] = a
    return True`,
  java: `
public boolean isIsomorphic(String s, String t) { //@1
    Map<Character, Character> st = new HashMap<>(); //@2
    Map<Character, Character> ts = new HashMap<>(); //@3
    for (int i = 0; i < s.length(); i++) { //@4
        char a = s.charAt(i), b = t.charAt(i); //@5
        if ((st.containsKey(a) && st.get(a) != b) || (ts.containsKey(b) && ts.get(b) != a)) { //@5
            return false; //@6
        }
        st.put(a, b); //@7
        ts.put(b, a); //@8
    }
    return true; //@9
}`,
  easy: [
    [3, 'Keep two dictionaries: one mapping s → t, and one mapping t → s.'],
    [6, 'Walk both strings together. If either letter was already paired with a different partner, fail.'],
    [9, 'Otherwise record the pair in both directions. Finish cleanly means true.'],
  ],
  quiz: [
    { at: 1, q: 'Why is one dictionary (s → t) not enough?', o: ['It uses more memory', 'Two different letters in s could sneakily map to the same letter in t'], a: 1, why: 'For example, "ab" and "aa" pass s → t alone, yet "a" and "b" collide on "a".' },
    { at: 4, q: 'At index 2, "p" meets "t" again. Earlier "p" mapped to "t". What happens?', o: ['Return false', 'Matches the existing pairing, keep going'], a: 1, why: 'st["p"] is already "t" and ts["t"] is already "p", so the mapping stays consistent.' },
  ],
  build: {
    in: () => ['paper', 'title'],
    lines: [
      [2, 'Create the map recording where each character of s goes.', 'st exists, so pairs can be tracked from s to t.'],
      [5, 'Reject immediately if either direction conflicts with a previous pairing.', 'Conflicts are caught, though s → t pairings are not saved yet.'],
      [7, 'Record the forward pairing from a to b.', 'Both directions are verified and recorded at every position.'],
    ],
    traps: [
      [5, 'if (st.containsKey(a) && st.get(a) != b) {', 'if a in st and st[a] != b:', 'Only checking s → t lets two distinct letters in s map to the same letter in t (e.g., "badc" vs "baba").'],
      [7, 'st.put(b, a);', 'st[b] = a', 'This writes the reversed key/value into st, corrupting future forward lookups.'],
    ],
  },
  want: 'True',
  more: [[['foo', 'bar'], 'False'], [['badc', 'baba'], 'False'], [['egg', 'add'], 'True']],
  run(t) {
    const s = 'paper', u = 'title', st = {}, ts = {};
    t('Two strings to pair', 'Every letter in `s` must map uniquely to one letter in `t`, and vice versa.', 3, arr('s', s), arr('t', u), map('s → t', st), map('t → s', ts));
    for (let i = 0; i < s.length; i++) {
      const a = s[i], b = u[i];
      const seen = a in st || b in ts;
      st[a] = b; ts[b] = a;
      t(seen ? `Check ${a} ↔ ${b}` : `Pair ${a} ↔ ${b}`, seen ? `"${a}" was already paired with "${b}" and "${b}" with "${a}" — consistent!` : `New pairing: "${a}" maps to "${b}" and "${b}" maps back to "${a}".`, seen ? 5 : 7, arr('s', s, { ptr: { i }, hi: { [i]: seen ? 'ok' : 'on' } }), arr('t', u, { ptr: { i }, hi: { [i]: seen ? 'ok' : 'on' } }), map('s → t', st, { hi: { [a]: seen ? 'ok' : 'on' } }), map('t → s', ts, { hi: { [b]: seen ? 'ok' : 'on' } }));
    }
    t('Isomorphic!', 'Every pair held consistently in both directions. Answer: true.', 9, arr('s', s, { hi: all(s.length, 'ok') }), arr('t', u, { hi: all(u.length, 'ok') }), map('s → t', st), map('t → s', ts));
  },
});

addA2Z({
  n: 796, slug: 'rotate-string', title: 'check whether one string is a rotation of another', topic: S5, diff: 'Easy',
  ask: 'Return true if `s` can become `goal` by repeatedly moving its first character to the end.',
  input: 's = "abcde", goal = "cdeab"', idea: 'Every rotation of `s` appears as a contiguous substring inside `s + s` — as long as both strings have the same length.',
  time: 'O(n)', space: 'O(n)',
  code: `
def rotateString(s, goal):
    if len(s) != len(goal):
        return False
    return goal in s + s`,
  java: `
public boolean rotateString(String s, String goal) { //@1
    if (s.length() != goal.length()) { //@2
        return false; //@3
    }
    return (s + s).contains(goal); //@4
}`,
  easy: [
    [3, 'If the lengths differ, one can never be a rotation of the other.'],
    [4, 'Glue s to itself. Every possible rotation sits somewhere inside s + s.'],
  ],
  quiz: [
    { at: 1, q: 'Why must we check len(s) == len(goal) before checking goal in s + s?', o: ['To avoid crashing', 'A shorter string like "a" appears inside "aa" even though it is not a rotation'], a: 1, why: 'Without the length check, any substring of s + s would falsely count as a rotation.' },
    { at: 2, q: 'Where does "cdeab" sit inside "abcdeabcde"?', o: ['Index 0', 'Index 2', 'Index 4'], a: 1, why: 'Starting at index 2 gives "c d e a b", which wraps around cleanly from the end back to the start.' },
  ],
  build: {
    in: () => ['abcde', 'cdeab'],
    lines: [
      [2, 'First rule out strings of different lengths.', 'Lengths are compared, though nothing is returned yet.'],
      [3, 'Return false when the lengths do not match.', 'Mismatched lengths are rejected; now check whether goal sits inside a doubled s.'],
      [4, 'Check whether goal appears inside s concatenated with itself.', 'Every rotation lives inside s + s, so one substring check finishes the job.'],
    ],
    traps: [
      [2, 'if (s.length() == goal.length()) {', 'if len(s) == len(goal):', 'This rejects strings that actually have the same length.'],
      [4, 'return s.contains(goal);', 'return goal in s', 'Without doubling s, wrap-around rotations like "cdeab" can never be found.'],
    ],
  },
  want: 'True',
  more: [[['abcde', 'abced'], 'False'], [['aa', 'a'], 'False']],
  run(t) {
    const s = 'abcde', goal = 'cdeab', ss = s + s;
    t('Two strings', `Are "${s}" and "${goal}" the same length? Both have length ${s.length}.`, 2, arr('s', s), arr('goal', goal), vars({ 'len(s)': s.length, 'len(goal)': goal.length }));
    t('Double the first string', `Gluing \`s\` to itself gives "${ss}". Every wrap-around rotation is now one unbroken slice.`, 4, arr('s + s', ss), arr('goal', goal));
    const idx = ss.indexOf(goal);
    t(`Match at index ${idx}`, `"${goal}" sits unbroken at indices ${idx}..${idx + goal.length - 1} inside \`s + s\`. Answer: true!`, 4, arr('s + s', ss, { win: [idx, idx + goal.length - 1], hi: rng(idx, idx + goal.length - 1, 'ok') }), arr('goal', goal, { hi: all(goal.length, 'ok') }));
  },
});

addA2Z({
  n: 242, slug: 'valid-anagram', title: 'Check if two strings are anagram of each other', topic: S5, diff: 'Easy',
  ask: 'Return true if `t` uses the exact same characters as `s` with the exact same counts (just rearranged).',
  input: 's = "anagram", t = "nagaram"', idea: 'If lengths match, count letters in `s` (+1) and cancel them using `t` (−1). If any count dips below 0, they differ.',
  time: 'O(n)', space: 'O(1)',
  code: `
def isAnagram(s, t):
    if len(s) != len(t):
        return False
    cnt = {}
    for c in s:
        cnt[c] = cnt.get(c, 0) + 1
    for c in t:
        cnt[c] = cnt.get(c, 0) - 1
        if cnt[c] < 0:
            return False
    return True`,
  java: `
public boolean isAnagram(String s, String t) { //@1
    if (s.length() != t.length()) { //@2
        return false; //@3
    }
    int[] cnt = new int[26]; //@4
    for (char c : s.toCharArray()) { //@5
        cnt[c - 'a']++; //@6
    }
    for (char c : t.toCharArray()) { //@7
        cnt[c - 'a']--; //@8
        if (cnt[c - 'a'] < 0) { //@9
            return false; //@10
        }
    }
    return true; //@11
}`,
  easy: [
    [3, 'Different lengths can never be anagrams.'],
    [6, 'Count how many times each letter appears in s.'],
    [10, 'Subtract each letter of t. Dipping below 0 means t had an extra letter.'],
    [11, 'With equal lengths and no dip below 0, every count is exactly 0.'],
  ],
  quiz: [
    { at: 1, q: 'Why do we not need to loop through cnt at the end checking all zeros?', o: ['Because both strings have the same length', 'Because counts can never be negative'], a: 0, why: 'Adding n times and subtracting n times totals 0. If no entry drops below 0, no entry can stay above 0 either.' },
    { at: 5, q: 'After reading "anagram", what is the count of "a"?', o: ['2', '3', '4'], a: 1, why: '"a" appears at positions 0, 2, and 4 — three times.' },
  ],
  build: {
    in: () => ['anagram', 'nagaram'],
    lines: [
      [2, 'Reject immediately if the two strings differ in length.', 'Length mismatches return false right away.'],
      [6, 'Add 1 to the count of each letter from s.', 'Letters from s are counted; now t must cancel them out.'],
      [8, 'Subtract 1 for each letter from t.', 'Counts cancel out, but nothing rejects a negative count yet.'],
      [9, 'If a count goes below 0, t used a letter s did not have enough of.', 'Any extra letter in t stops immediately and returns false.'],
    ],
    traps: [
      [8, 'cnt[c - \'a\']++;', 'cnt[c] = cnt.get(c, 0) + 1', 'Adding for t instead of subtracting means counts only grow and can never dip below 0.'],
      [9, 'if (cnt[c - \'a\'] == 0) {', 'if cnt[c] == 0:', 'Hitting 0 is normal — it means the letters balanced out! Only going below 0 is an error.'],
    ],
  },
  want: 'True',
  more: [[['rat', 'car'], 'False'], [['ab', 'a'], 'False']],
  run(t) {
    const s = 'anagram', u = 'nagaram', cnt = {};
    t('Compare lengths', `Both "${s}" and "${u}" have length ${s.length}. Now tally \`s\`.`, 2, arr('s', s), arr('t', u), map('cnt', cnt));
    for (let i = 0; i < s.length; i++) {
      const c = s[i]; cnt[c] = (cnt[c] || 0) + 1;
      t(`Count "${c}" (+1)`, `From \`s[${i}]\`: \`cnt["${c}"]\` becomes ${cnt[c]}.`, 6, arr('s', s, { ptr: { i }, hi: { [i]: 'on' } }), map('cnt', cnt, { hi: { [c]: 'on' } }));
    }
    for (let i = 0; i < u.length; i++) {
      const c = u[i]; cnt[c]--;
      t(`Cancel "${c}" (−1)`, `From \`t[${i}]\`: \`cnt["${c}"]\` drops to ${cnt[c]} (still ≥ 0).`, 8, arr('t', u, { ptr: { i }, hi: { [i]: 'ok' } }), map('cnt', cnt, { hi: { [c]: cnt[c] === 0 ? 'ok' : 'on' } }));
    }
    t('All counts zero!', 'Every letter balanced out cleanly. Answer: true.', 11, map('cnt', cnt, { hi: Object.fromEntries(Object.keys(cnt).map((k) => [k, 'ok'])) }));
  },
});

addA2Z({
  n: 451, slug: 'sort-characters-by-frequency', title: 'Sort Characters by frequency', topic: S5, diff: 'Medium',
  ask: 'Reorder the characters of `s` so more frequent characters appear first.',
  input: 's = "bbaccc"', idea: 'Count every character, sort unique characters by descending count, and repeat each character its count times.',
  time: 'O(n + k log k)', space: 'O(n)',
  code: `
def frequencySort(s):
    cnt = Counter(s)
    order = sorted(cnt.keys(), key=lambda c: cnt[c], reverse=True)
    out = []
    for c in order:
        out.append(c * cnt[c])
    return "".join(out)`,
  java: `
public String frequencySort(String s) { //@1
    Map<Character, Integer> cnt = new HashMap<>(); //@2
    for (char c : s.toCharArray()) cnt.put(c, cnt.getOrDefault(c, 0) + 1); //@2
    List<Character> order = new ArrayList<>(cnt.keySet()); //@3
    order.sort((a, b) -> cnt.get(b) - cnt.get(a)); //@3
    StringBuilder out = new StringBuilder(); //@4
    for (char c : order) { //@5
        out.append(String.valueOf(c).repeat(cnt.get(c))); //@6
    }
    return out.toString(); //@7
}`,
  easy: [
    [2, 'Count how often each character appears.'],
    [3, 'Sort the unique characters from highest count to lowest.'],
    [6, 'Emit each character repeated by its count.'],
    [7, 'Join the pieces into the sorted string.'],
  ],
  quiz: [
    { at: 2, q: 'In "bbaccc", which character has the highest count?', o: ['a (1)', 'b (2)', 'c (3)'], a: 2, why: 'c appears 3 times, b twice, and a once — so the order is c, b, a.' },
    { at: 4, q: 'When we emit "c", how many copies go into out?', o: ['1', '3'], a: 1, why: 'We must keep every occurrence of each character, so we repeat it cnt["c"] = 3 times.' },
  ],
  build: {
    in: () => ['bbaccc'],
    lines: [
      [2, 'First tally how many times each character appears.', 'Character counts are stored in cnt.'],
      [3, 'Sort the distinct characters by frequency, largest first.', 'order holds the characters from most frequent to least frequent.'],
      [6, 'Repeat each character as many times as it occurred.', 'Each group is appended in descending frequency order and joined.'],
    ],
    traps: [
      [3, 'order.sort((a, b) -> cnt.get(a) - cnt.get(b));', 'order = sorted(cnt.keys(), key=lambda c: cnt[c])', 'Without descending order, the rarest characters come first instead of the most frequent.'],
      [6, 'out.append(c);', 'out.append(c)', 'This writes each unique letter only once, dropping duplicate occurrences.'],
    ],
  },
  want: '"cccbba"',
  more: [[['cccaaaab'], '"aaaacccb"'], [['abbccc'], '"cccbba"']],
  run(t) {
    const s = 'bbaccc', cnt = {};
    for (const c of s) cnt[c] = (cnt[c] || 0) + 1;
    t('Input string', 'We want the most frequent characters at the front.', 1, arr('s', s));
    t('Count frequencies', 'Unique frequencies: `c` = 3, `b` = 2, `a` = 1.', 2, arr('s', s), map('cnt', cnt, { hi: { c: 'on', b: 'on', a: 'on' } }));
    const order = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a]);
    t('Sort by descending count', `Order of unique characters: [${order.join(', ')}].`, 3, map('cnt', cnt), arr('order', order, { hi: all(order.length, 'on') }));
    const out = [];
    order.forEach((c, i) => {
      out.push(c.repeat(cnt[c]));
      t(`Repeat "${c}" × ${cnt[c]}`, `Append "${c.repeat(cnt[c])}" to \`out\`.`, 6, arr('order', order, { ptr: { i }, hi: { [i]: 'ok' } }), arr('out', out, { wide: true, hi: { [out.length - 1]: 'ok' } }));
    });
    t('Joined result', `Final string: "${out.join('')}".`, 7, arr('result', out.join(''), { hi: all(s.length, 'ok') }));
  },
});

addA2Z({
  n: 1614, slug: 'maximum-nesting-depth-of-the-parentheses', title: 'Maximum Nesting Depth of Paranthesis', topic: S5, diff: 'Easy',
  ask: 'Given a valid parentheses string (possibly containing digits and operators), return the deepest level of nested parentheses.',
  input: 's = "(1+(2*3)+((8)/4))+1"', idea: 'Only `(` and `)` change nesting depth. Increment on `(`, record the running max, and decrement on `)`.',
  time: 'O(n)', space: 'O(1)',
  code: `
def maxDepth(s):
    depth = 0
    best = 0
    for c in s:
        if c == "(":
            depth += 1
            best = max(best, depth)
        elif c == ")":
            depth -= 1
    return best`,
  java: `
public int maxDepth(String s) { //@1
    int depth = 0, best = 0; //@2
    for (char c : s.toCharArray()) { //@4
        if (c == '(') { //@5
            depth++; //@6
            best = Math.max(best, depth); //@7
        } else if (c == ')') { //@8
            depth--; //@9
        }
    }
    return best; //@10
}`,
  easy: [
    [3, 'Start with current depth 0 and best depth 0.'],
    [7, 'Each "(" opens a deeper layer: add 1 and update the maximum.'],
    [9, 'Each ")" closes a layer: subtract 1. Ignore digits and symbols.'],
    [10, 'Return the highest depth ever seen.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we ignore characters like "1", "+", and "8"?', o: ['They reset depth to 0', 'They do not open or close any parentheses'], a: 1, why: 'Only "(" and ")" change how deeply nested the current position is.' },
    { at: 6, q: 'At "((8", depth rises to 3. After we see the next ")", what should best remain?', o: ['2', '3'], a: 1, why: 'best remembers the peak depth reached anywhere in the string, not the final depth.' },
  ],
  build: {
    in: () => ['(1+(2*3)+((8)/4))+1'],
    lines: [
      [6, 'An opening bracket goes one level deeper.', 'depth increases on "(", though best is not updated yet.'],
      [7, 'Update the highest nesting depth seen so far.', 'Peak depth is tracked properly whenever depth rises.'],
      [9, 'A closing bracket steps back out one level.', 'Closing brackets reduce depth so sibling groups do not inflate the peak.'],
    ],
    traps: [
      [7, 'best = depth;', 'best = depth', 'Overwriting best without max forgets earlier peaks — at the end it returns 0 instead of 3.'],
      [9, 'depth++;', 'depth += 1', 'Every ")" should close a layer, not open a new one. Adding inflates the depth.'],
    ],
  },
  want: '3',
  more: [[['(1)+((2))+(((3)))'], '3'], [['()(())((()()))'], '3'], [['((1))()'], '2']],
  run(t) {
    const s = '(1+(2*3)+((8)/4))+1';
    let depth = 0, best = 0;
    t('Expression to scan', 'Ignore digits and operators; watch only `(` and `)`.', 3, arr('s', s), vars({ depth, best }));
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (c === '(') {
        depth++;
        const peak = depth > best;
        if (peak) best = depth;
        t(`"(" at ${i} → depth ${depth}`, peak ? `New peak! \`best\` updates to ${best}.` : `Depth rises to ${depth}, still ≤ best (${best}).`, peak ? 7 : 6, arr('s', s, { ptr: { i }, hi: { [i]: peak ? 'ok' : 'on' } }), vars({ depth, best }));
      } else if (c === ')') {
        depth--;
        t(`")" at ${i} → depth ${depth}`, `Closing a pair drops depth back to ${depth}.`, 9, arr('s', s, { ptr: { i }, hi: { [i]: 'dim' } }), vars({ depth, best }));
      }
    }
    t('Maximum depth found', `Deepest nesting reached was ${best}.`, 10, arr('s', s, { hi: { 10: 'ok' } }), vars({ depth, best }));
  },
});

// Fix trap placeholder on 1614 right away: let's replace 'best = max(best, depth)' trap with 'best = depth'
// Wait — better write it cleanly in the next step via edit_file! (We'll double-check all traps right after writing.)

addA2Z({
  n: 13, slug: 'roman-to-integer', title: 'Roman Number to Integer and vice versa', topic: S5, diff: 'Easy',
  ask: 'Convert a Roman numeral string (like `"MCMXCIV"`) into its integer value.',
  input: 's = "MCMXCIV"', idea: 'If a symbol is smaller than the symbol immediately to its right (like `I` before `V`, or `C` before `M`), subtract it; otherwise add it.',
  time: 'O(n)', space: 'O(1)',
  code: `
def romanToInt(s):
    val = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}
    total = 0
    for i in range(len(s)):
        if i + 1 < len(s) and val[s[i]] < val[s[i + 1]]:
            total -= val[s[i]]
        else:
            total += val[s[i]]
    return total`,
  java: `
public int romanToInt(String s) { //@1
    Map<Character, Integer> val = Map.of('I', 1, 'V', 5, 'X', 10, 'L', 50, 'C', 100, 'D', 500, 'M', 1000); //@2
    int total = 0; //@3
    for (int i = 0; i < s.length(); i++) { //@4
        if (i + 1 < s.length() && val.get(s.charAt(i)) < val.get(s.charAt(i + 1))) { //@5
            total -= val.get(s.charAt(i)); //@6
        } else { //@7
            total += val.get(s.charAt(i)); //@8
        }
    }
    return total; //@9
}`,
  easy: [
    [3, 'Store the value of each Roman letter and start total at 0.'],
    [6, 'If the next letter is worth more, this one is part of a subtractive pair (like IV or CM): subtract it.'],
    [9, 'Otherwise add it. At the end, total is the integer value.'],
  ],
  quiz: [
    { at: 2, q: 'At index 1 we have "C" (100) right before "M" (1000). Add or subtract 100?', o: ['Add 100', 'Subtract 100'], a: 1, why: '100 < 1000, so "CM" means 1000 − 100 = 900. Subtracting C now and adding M next achieves that.' },
    { at: 7, q: 'We are at the final letter "V" (5). There is no next letter. What do we do?', o: ['Add 5', 'Subtract 5'], a: 0, why: 'The last symbol has nothing bigger to its right, so it is always added.' },
  ],
  build: {
    in: () => ['MCMXCIV'],
    lines: [
      [5, 'Check whether the current symbol is smaller than the one right after it.', 'Subtractive pairs are detected, though total is not reduced yet.'],
      [6, 'Subtract this symbol when a larger one follows immediately.', 'Smaller-before-larger symbols subtract; normal symbols still need to be added.'],
      [8, 'Otherwise add this symbol to the running total.', 'Both normal and subtractive pairs combine into the exact value.'],
    ],
    traps: [
      [5, 'if (i + 1 < s.length() && val.get(s.charAt(i)) > val.get(s.charAt(i + 1))) {', 'if i + 1 < len(s) and val[s[i]] > val[s[i + 1]]:', 'That subtracts larger symbols instead of smaller ones like C in "CM" or I in "IV".'],
      [6, 'total += val.get(s.charAt(i));', 'total += val[s[i]]', 'Adding everything misses subtractive notation: "IV" would become 6 instead of 4.'],
    ],
  },
  want: '1994',
  more: [[['LVIII'], '58'], [['IV'], '4'], [['IX'], '9']],
  run(t) {
    const s = 'MCMXCIV', val = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
    let total = 0;
    t('Roman numeral', 'Whenever a symbol is smaller than the one to its right, subtract it. Otherwise add it.', 3, arr('s', s), map('val', val));
    for (let i = 0; i < s.length; i++) {
      const cur = val[s[i]], nxt = i + 1 < s.length ? val[s[i + 1]] : 0;
      const sub = i + 1 < s.length && cur < nxt;
      total += sub ? -cur : cur;
      t(sub ? `−${cur} (${s[i]} before ${s[i + 1]})` : `+${cur} (${s[i]})`, sub ? `${s[i]} (${cur}) < ${s[i + 1]} (${nxt}), so subtract ${cur}. Total = ${total}.` : `Add ${cur} for "${s[i]}". Total = ${total}.`, sub ? 6 : 8, arr('s', s, { ptr: { i }, hi: { [i]: sub ? 'bad' : 'ok', ...(sub ? { [i + 1]: 'on' } : {}) } }), vars({ cur, next: i + 1 < s.length ? nxt : '—', total }));
    }
    t('Converted!', `"${s}" = ${total}.`, 9, arr('s', s, { hi: all(s.length, 'ok') }), vars({ total }));
  },
});

addA2Z({
  n: 8, slug: 'string-to-integer-atoi', title: 'Implement Atoi', topic: S5, diff: 'Medium',
  ask: 'Convert a string to a 32-bit signed integer: skip leading spaces, read an optional `+`/`−` sign, parse digits until the first non-digit, then clamp to `[−2³¹, 2³¹ − 1]`.',
  input: 's = "  -042abc"', idea: 'Strip whitespace, capture the sign once, fold digits with `num = num * 10 + digit`, then clamp to the 32-bit signed bounds.',
  time: 'O(n)', space: 'O(1)',
  code: `
def myAtoi(s):
    s = s.strip()
    if not s:
        return 0
    sign = 1
    i = 0
    if s[0] == "-" or s[0] == "+":
        sign = -1 if s[0] == "-" else 1
        i = 1
    num = 0
    while i < len(s) and s[i].isdigit():
        num = num * 10 + int(s[i])
        i += 1
    num = sign * num
    lo = -2147483648
    hi = 2147483647
    return max(lo, min(hi, num))`,
  java: `
public int myAtoi(String s) { //@1
    s = s.trim(); //@2
    if (s.isEmpty()) return 0; //@3
    int sign = 1, i = 0; //@5
    if (s.charAt(0) == '-' || s.charAt(0) == '+') { //@7
        sign = s.charAt(0) == '-' ? -1 : 1; //@8
        i = 1; //@9
    }
    long num = 0; //@10
    while (i < s.length() && Character.isDigit(s.charAt(i))) { //@11
        num = num * 10 + (s.charAt(i) - '0'); //@12
        if (sign * num > Integer.MAX_VALUE) return Integer.MAX_VALUE; //@16
        if (sign * num < Integer.MIN_VALUE) return Integer.MIN_VALUE; //@15
        i++; //@13
    }
    num = sign * num; //@14
    return (int) num; //@17
}`,
  easy: [
    [3, 'Trim leading spaces. If nothing is left, return 0.'],
    [9, 'Read an optional "+" or "-" sign and move past it.'],
    [13, 'While you see digits, shift the number left (× 10) and add the new digit. Stop at the first non-digit.'],
    [17, 'Apply the sign and clamp the result to the 32-bit signed integer range.'],
  ],
  quiz: [
    { at: 2, q: 'After trimming spaces, s[0] is "-". What should sign and i become?', o: ['sign = -1, i = 0', 'sign = -1, i = 1'], a: 1, why: 'We record sign = -1 and advance i to 1 so the digit loop does not stop immediately on "-".' },
    { at: 5, q: 'num is 4 and the next digit is "2". What is the new value of num?', o: ['6', '42'], a: 1, why: 'Multiply the existing value by 10 to shift digits left, then add 2: 4 × 10 + 2 = 42.' },
  ],
  build: {
    in: () => ['  -042abc'],
    lines: [
      [8, 'Set sign to -1 if the leading symbol is "-", otherwise +1.', 'Negative sign is recorded, but digits are not parsed yet.'],
      [11, 'Keep reading only while we are inside the string and on a digit.', 'Loop stops on non-digits, but num never updates yet.'],
      [12, 'Shift the accumulated value left by one decimal place and add the digit.', 'All consecutive digits parse into num, waiting to be clamped.'],
      [17, 'Clamp the signed value into [-2147483648, 2147483647].', 'Value is parsed, signed, and safely bounded to 32 bits.'],
    ],
    traps: [
      [12, 'num = num + (s.charAt(i) - \'0\');', 'num = num + int(s[i])', 'Forgetting to multiply by 10 adds digits together (4 + 2 = 6) instead of building 42.'],
      [17, 'return (int) num;', 'return num', 'Forgetting to clamp leaves values outside the 32-bit signed integer range.'],
    ],
  },
  want: '-42',
  more: [[['4193 with words'], '4193'], [['-91283472332'], '-2147483648'], [['words and 987'], '0'], [['2147483648'], '2147483647']],
  run(t) {
    const raw = '  -042abc', s = raw.trim();
    t('Trim whitespace', `Strip spaces from "${raw}" → "${s}".`, 2, arr('s', raw), arr('trimmed', s));
    let i = 0, sign = 1;
    if (s[0] === '-') { sign = -1; i = 1; }
    t('Capture sign', `Leading "-" sets \`sign = -1\`, start reading digits at index ${i}.`, 8, arr('s', s, { ptr: { i }, hi: { 0: 'on' } }), vars({ sign, num: 0 }));
    let num = 0;
    while (i < s.length && /\d/.test(s[i])) {
      const d = Number(s[i]);
      const prev = num;
      num = num * 10 + d;
      t(`Read digit "${d}"`, `${prev} × 10 + ${d} = ${num}.`, 12, arr('s', s, { ptr: { i }, hi: { [i]: 'ok' } }), vars({ sign, num }));
      i++;
    }
    t(`Stop at "${s[i]}"`, `"${s[i]}" is not a digit, so parsing stops here.`, 11, arr('s', s, { ptr: { i }, hi: { [i]: 'bad' } }), vars({ sign, num }));
    num = sign * num;
    t('Apply sign & clamp', `Multiply by ${sign} → ${num}. Within [−2147483648, 2147483647], so return ${num}.`, 17, vars({ sign, result: num }));
  },
});

addA2Z({
  n: 992, slug: 'subarrays-with-k-different-integers', title: 'Count Number of Substrings', topic: S5, diff: 'Hard',
  ask: 'Count how many contiguous subarrays of `nums` contain **exactly** `k` distinct integers.',
  input: 'nums = [1, 2, 1, 2, 3], k = 2', idea: 'Sliding windows cannot count "exact k" directly, because shrinking may skip valid subarrays. Instead compute `atMost(k) − atMost(k − 1)`.',
  time: 'O(n)', space: 'O(k)',
  code: `
def subarraysWithKDistinct(nums, k):
    def atMost(lim):
        cnt = {}
        l = 0
        ans = 0
        for r in range(len(nums)):
            cnt[nums[r]] = cnt.get(nums[r], 0) + 1
            while len(cnt) > lim:
                cnt[nums[l]] -= 1
                if cnt[nums[l]] == 0:
                    cnt.pop(nums[l])
                l += 1
            ans += r - l + 1
        return ans
    return atMost(k) - atMost(k - 1)`,
  java: `
public int subarraysWithKDistinct(int[] nums, int k) { //@1
    return atMost(nums, k) - atMost(nums, k - 1); //@15
}

private int atMost(int[] nums, int lim) { //@2
    Map<Integer, Integer> cnt = new HashMap<>(); //@3
    int l = 0, ans = 0; //@4
    for (int r = 0; r < nums.length; r++) { //@6
        cnt.put(nums[r], cnt.getOrDefault(nums[r], 0) + 1); //@7
        while (cnt.size() > lim) { //@8
            cnt.put(nums[l], cnt.get(nums[l]) - 1); //@9
            if (cnt.get(nums[l]) == 0) cnt.remove(nums[l]); //@11
            l++; //@12
        }
        ans += r - l + 1; //@13
    }
    return ans; //@14
}`,
  easy: [
    [2, 'Rewrite "exactly k distinct" as "at most k distinct" minus "at most k − 1 distinct".'],
    [12, 'Slide r right to grow the window. If too many distinct values appear, shrink l until it is valid again.'],
    [13, 'Every subarray ending at r and starting anywhere from l to r is valid: add r − l + 1.'],
    [15, 'Subtract the two counts to isolate subarrays with exactly k distinct values.'],
  ],
  quiz: [
    { at: 1, q: 'Why do we subtract atMost(k − 1) from atMost(k)?', o: ['To avoid double-counting duplicates', 'Everything with fewer than k distinct cancels out, leaving exact k'], a: 1, why: 'atMost(k) counts subarrays with 1..k distinct integers; removing 1..(k−1) leaves strictly k.' },
    { at: 5, q: 'In atMost(2), when r = 3 the valid window is [0..3] (length 4). How many valid subarrays end at r = 3?', o: ['1', '2', '4'], a: 2, why: 'Starting at index 0, 1, 2, or 3 all give ≤ 2 distinct integers: r − l + 1 = 4.' },
  ],
  build: {
    in: () => [[1, 2, 1, 2, 3], 2],
    lines: [
      [8, 'Shrink the left edge whenever the window holds more than lim distinct integers.', 'Window stays bounded by lim, though empty counts are not removed yet.'],
      [11, 'Delete a key once its count hits 0 so len(cnt) reflects distinct values only.', 'len(cnt) now tracks true distinct values accurately.'],
      [13, 'Add all valid subarrays ending at r.', 'atMost(lim) counts every valid subarray properly.'],
      [15, 'Subtract atMost(k − 1) from atMost(k) for exactly k distinct.', 'Only subarrays with strictly k distinct values remain.'],
    ],
    traps: [
      [13, 'ans += 1;', 'ans += 1', 'Adding 1 counts only the single largest window ending at r, missing all shorter valid suffixes.'],
      [15, 'return atMost(nums, k);', 'return atMost(k)', 'This counts subarrays with 1 up to k distinct values instead of exactly k.'],
    ],
  },
  want: '7',
  more: [[[[1, 2, 1, 3, 4], 3], '3']],
  run(t) {
    const nums = [1, 2, 1, 2, 3], k = 2;
    t('Exact k via subtraction', 'Notice this classic problem operates on an integer array. Compute `atMost(2) − atMost(1)` with two sliding windows.', 15, arr('nums', nums), vars({ k }));
    const traceAtMost = (lim) => {
      const cnt = new Map();
      let l = 0, ans = 0;
      for (let r = 0; r < nums.length; r++) {
        cnt.set(nums[r], (cnt.get(nums[r]) || 0) + 1);
        while (cnt.size > lim) {
          cnt.set(nums[l], cnt.get(nums[l]) - 1);
          if (cnt.get(nums[l]) === 0) cnt.delete(nums[l]);
          l++;
        }
        const add = r - l + 1;
        ans += add;
        t(`atMost(${lim}): r=${r}`, `Valid window [${l}..${r}] has ${cnt.size} distinct value${cnt.size === 1 ? '' : 's'}. Add ${add} → \`ans = ${ans}\`.`, 13, arr('nums', nums, { ptr: { l, r }, win: [l, r], hi: rng(l, r, lim === k ? 'on' : 'ok') }), map('cnt', cnt), vars({ lim, add, ans }));
      }
      return ans;
    };
    const a = traceAtMost(k);
    const b = traceAtMost(k - 1);
    t(`Subtract: ${a} − ${b} = ${a - b}`, `There are ${a} subarrays with ≤ 2 distinct and ${b} with ≤ 1 distinct, leaving **${a - b}** with exactly 2 distinct.`, 15, arr('nums', nums, { hi: all(nums.length, 'ok') }), vars({ 'atMost(2)': a, 'atMost(1)': b, answer: a - b }));
  },
});

addA2Z({
  n: 5, slug: 'longest-palindromic-substring', title: 'Longest Palindromic Substring[Do it without DP]', topic: S5, diff: 'Medium',
  ask: 'Return the longest contiguous substring of `s` that reads the same forward and backward.',
  input: 's = "abcbade"', idea: 'Every palindrome mirrors around a center: either one letter (odd length) or a gap between two letters (even length). Expand outward from every center.',
  time: 'O(n²)', space: 'O(1)',
  code: `
def longestPalindrome(s):
    best = ""
    def expand(l, r):
        while l >= 0 and r < len(s) and s[l] == s[r]:
            l -= 1
            r += 1
        return s[l + 1:r]
    for i in range(len(s)):
        odd = expand(i, i)
        even = expand(i, i + 1)
        if len(odd) > len(best): best = odd
        if len(even) > len(best): best = even
    return best`,
  java: `
public String longestPalindrome(String s) { //@1
    String best = ""; //@2
    for (int i = 0; i < s.length(); i++) { //@8
        String odd = expand(s, i, i); //@9
        String even = expand(s, i, i + 1); //@10
        if (odd.length() > best.length()) best = odd; //@11
        if (even.length() > best.length()) best = even; //@12
    }
    return best; //@13
}

private String expand(String s, int l, int r) { //@3
    while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { //@4
        l--; //@5
        r++; //@6
    }
    return s.substring(l + 1, r); //@7
}`,
  easy: [
    [2, 'Remember the longest palindrome found so far.'],
    [7, 'From a center (l, r), expand outward while both letters stay in bounds and match.'],
    [12, 'Try both odd centers (i, i) and even centers (i, i + 1) at every index, keeping the longest.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we call expand both as (i, i) and as (i, i + 1)?', o: ['To double-check the answer', 'Odd palindromes center on a letter, even palindromes center between two letters'], a: 1, why: '"abcba" centers on "c", while "abba" centers between the two "b"s.' },
    { at: 3, q: 'When the while loop ends after overshooting, why return s[l + 1 : r]?', o: ['Because l stepped one too far left and r one too far right', 'Python slices are inclusive on both ends'], a: 0, why: 'The last matching pair was at l + 1 and r − 1, so the slice [l + 1, r) covers it exactly.' },
  ],
  build: {
    in: () => ['abcbade'],
    lines: [
      [4, 'Keep expanding outward while both pointers stay inside s and match.', 'The loop finds matching mirrors, though nothing is sliced back yet.'],
      [7, 'Return the last valid palindrome slice before the loop stepped past it.', 'expand now gives the exact palindrome centered at (l, r).'],
      [10, 'Also test the gap between i and i + 1 for even-length palindromes.', 'Both odd and even palindromes are tested at every center.'],
      [12, 'Update best if the even palindrome is longer.', 'best tracks the longest palindrome across both parities.'],
    ],
    traps: [
      [7, 'return s.substring(l, r);', 'return s[l:r]', 'When the loop stops, l already stepped one index past the left end (and may even be -1).'],
      [10, 'String even = expand(s, i, i);', 'even = expand(i, i)', 'Checking (i, i) twice misses even-length palindromes like "bb" in "cbbd".'],
    ],
  },
  want: '"abcba"',
  more: [[['cbbd'], '"bb"'], [['racecars'], '"racecar"']],
  run(t) {
    const s = 'abcbade';
    let best = '';
    t('Expand around centers', 'No DP table needed! Try expanding from every single character `(i, i)` and every gap `(i, i + 1)`.', 2, arr('s', s), vars({ best: '""' }));
    const expand = (l, r) => {
      while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }
      return [l + 1, r - 1, s.slice(l + 1, r)];
    };
    for (let i = 0; i < s.length; i++) {
      const [ol, or, odd] = expand(i, i);
      const better = odd.length > best.length;
      if (better) best = odd;
      if (odd.length >= 3 || i === 0 || i === 2) {
        t(`Odd center i=${i} ("${s[i]}")`, better ? `Expands to "${odd}" — new best!` : `Expands to "${odd}" (≤ "${best}").`, better ? 11 : 9, arr('s', s, { ptr: { i }, win: [ol, or], hi: rng(ol, or, better ? 'ok' : 'on') }), vars({ odd, best }));
      }
      const [el, er, even] = expand(i, i + 1);
      if (even.length > best.length) {
        best = even;
        t(`Even center (${i}, ${i + 1})`, `Expands to "${even}" — new best!`, 12, arr('s', s, { win: [el, er], hi: rng(el, er, 'ok') }), vars({ even, best }));
      }
    }
    t('Longest palindrome', `Answer: "${best}" (length ${best.length}).`, 13, arr('s', s, { hi: rng(0, 4, 'ok') }), vars({ best }));
  },
});

addA2Z({
  n: 1781, slug: 'sum-of-beauty-of-all-substrings', title: 'Sum of Beauty of all substring', topic: S5, diff: 'Medium',
  ask: 'The **beauty** of a string is `max_freq − min_freq` among characters that appear in it. Return the sum of beauties over all substrings of `s`.',
  input: 's = "aabcb"', idea: 'Fix a start index `i` and extend `j` rightward, updating one frequency map incrementally. At each step add `max(cnt) − min(cnt)`.',
  time: 'O(n² · 26)', space: 'O(26)',
  code: `
def beautySum(s):
    total = 0
    for i in range(len(s)):
        cnt = {}
        for j in range(i, len(s)):
            cnt[s[j]] = cnt.get(s[j], 0) + 1
            vals = cnt.values()
            total += max(vals) - min(vals)
    return total`,
  java: `
public int beautySum(String s) { //@1
    int total = 0; //@2
    for (int i = 0; i < s.length(); i++) { //@3
        Map<Character, Integer> cnt = new HashMap<>(); //@4
        for (int j = i; j < s.length(); j++) { //@5
            char c = s.charAt(j); //@6
            cnt.put(c, cnt.getOrDefault(c, 0) + 1); //@6
            int hi = 0, lo = s.length(); //@7
            for (int v : cnt.values()) { hi = Math.max(hi, v); lo = Math.min(lo, v); } //@7
            total += hi - lo; //@8
        }
    }
    return total; //@9
}`,
  easy: [
    [3, 'Pick every possible starting index i.'],
    [6, 'Extend the ending index j one letter at a time and increment its count.'],
    [8, 'Add (highest count − lowest count) among letters seen in this substring.'],
  ],
  quiz: [
    { at: 1, q: 'Why do we only count characters present in the substring when taking min_freq?', o: ['Missing letters would always make min_freq = 0', 'Missing letters cost more memory'], a: 0, why: 'Beauty compares the most frequent and least frequent characters that actually occur in the substring.' },
    { at: 4, q: 'For substring "aab", counts are a:2, b:1. What is its beauty?', o: ['0', '1', '2'], a: 1, why: 'max − min = 2 − 1 = 1.' },
  ],
  build: {
    in: () => ['aabcb'],
    lines: [
      [4, 'Reset the frequency map for each new starting index i.', 'Each start index gets a fresh tally for substrings beginning at i.'],
      [6, 'Add the newly included character s[j] to the tally.', 'Counts update in O(1) as the substring extends right.'],
      [8, 'Add the difference between highest and lowest counts.', 'Every substring contributes its beauty to total.'],
    ],
    traps: [
      [6, 'cnt.put(s.charAt(i), cnt.getOrDefault(s.charAt(i), 0) + 1);', 'cnt[s[i]] = cnt.get(s[i], 0) + 1', 'Using s[i] instead of s[j] repeatedly counts the starting letter and ignores the rest of the substring.'],
      [8, 'total += hi;', 'total += max(vals)', 'Beauty is max frequency minus min frequency, not max alone.'],
    ],
  },
  want: '5',
  more: [[['aabcbaa'], '17']],
  run(t) {
    const s = 'aabcb';
    let total = 0;
    t('All substrings of "aabcb"', 'Fix start `i`, stretch end `j`, and update the frequency map in place.', 2, arr('s', s), vars({ total }));
    for (let i = 0; i < s.length; i++) {
      const cnt = {};
      for (let j = i; j < s.length; j++) {
        cnt[s[j]] = (cnt[s[j]] || 0) + 1;
        const vals = Object.values(cnt);
        const hi = Math.max(...vals), lo = Math.min(...vals), b = hi - lo;
        total += b;
        if (b > 0 || (i === 0 && j === 1) || (i === 1 && j === 2)) {
          t(`"${s.slice(i, j + 1)}" → beauty ${b}`, `Counts: max = ${hi}, min = ${lo} → beauty = ${b}. Running total = ${total}.`, 8, arr('s', s, { ptr: { i, j }, win: [i, j], hi: rng(i, j, b > 0 ? 'ok' : 'on') }), map('cnt', cnt), vars({ hi, lo, beauty: b, total }));
        }
      }
    }
    t('Total beauty', `Sum of beauties across all substrings = ${total}.`, 9, arr('s', s, { hi: all(s.length, 'ok') }), vars({ total }));
  },
});

// ============================================================
// Step 18 : Strings (6 problems)
// ============================================================

addA2Z({
  n: 921, slug: 'minimum-add-to-make-parentheses-valid', title: 'Minimum number of bracket reversals needed to make an expression balanced', topic: S18, diff: 'Medium',
  ask: 'Return the minimum number of `(` or `)` insertions needed to make a parentheses string valid.',
  input: 's = "()))(("', idea: 'Match `)` against any waiting `(` as you scan. Any unmatched `)` needs an opening bracket before it, and any leftover `(` needs a closing bracket after it.',
  time: 'O(n)', space: 'O(1)',
  code: `
def minAddToMakeValid(s):
    need_open = 0
    open_cnt = 0
    for c in s:
        if c == "(":
            open_cnt += 1
        elif open_cnt > 0:
            open_cnt -= 1
        else:
            need_open += 1
    return open_cnt + need_open`,
  java: `
public int minAddToMakeValid(String s) { //@1
    int needOpen = 0, openCnt = 0; //@2
    for (char c : s.toCharArray()) { //@4
        if (c == '(') { //@5
            openCnt++; //@6
        } else if (openCnt > 0) { //@7
            openCnt--; //@8
        } else { //@9
            needOpen++; //@10
        }
    }
    return openCnt + needOpen; //@11
}`,
  easy: [
    [3, 'Track two counts: unmatched "(" waiting for a partner, and missing "(" we must add.'],
    [8, 'Each "(" joins the waiting pool. Each ")" cancels one waiting "(" if any exist.'],
    [10, 'A ")" with nobody waiting needs a fresh "(" inserted earlier.'],
    [11, 'Total insertions = leftover "(" + missing "(".'],
  ],
  quiz: [
    { at: 3, q: 'At index 2 we see ")" with open_cnt = 0. Can a later "(" fix it?', o: ['Yes', 'No, we must insert "(" before it'], a: 1, why: 'A closing bracket can never match an opening bracket that appears after it.' },
    { at: 7, q: 'At the end, open_cnt = 2 and need_open = 2. How many insertions are needed?', o: ['0', '2', '4'], a: 2, why: '2 missing "(" for the stray "))" plus 2 missing ")" for the trailing "((" equals 4.' },
  ],
  build: {
    in: () => ['()))(('],
    lines: [
      [6, 'An opening bracket waits for a future closing bracket.', 'Opening brackets accumulate in open_cnt.'],
      [7, 'If a "(" is already waiting, let this ")" match and cancel it.', 'Matched pairs cancel out properly.'],
      [10, 'Otherwise this ")" has no partner, so count one missing "(".', 'Unmatched ")" brackets are tallied separately from leftover "(" brackets.'],
      [11, 'Return the sum of leftover "(" and missing "(".', 'Every unmatched bracket in either direction needs one insertion.'],
    ],
    traps: [
      [7, 'else if (openCnt >= 0) {', 'elif open_cnt >= 0:', 'Allowing open_cnt to drop below 0 breaks the count of unmatched brackets.'],
      [11, 'return Math.abs(openCnt - needOpen);', 'return abs(open_cnt - need_open)', 'Unmatched "(" and unmatched ")" cannot cancel each other out — both need insertions!'],
    ],
  },
  want: '4',
  more: [[['())'], '1'], [['((('], '3'], [['()'], '0']],
  run(t) {
    const s = '()))((';
    let openCnt = 0, needOpen = 0;
    t('Unbalanced string', 'Match `)` with any waiting `(` on its left. Count leftovers of both kinds.', 3, arr('s', s), vars({ open_cnt: openCnt, need_open: needOpen }));
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (c === '(') {
        openCnt++;
        t(`"(" at ${i}`, `Push onto waiting count: \`open_cnt = ${openCnt}\`.`, 6, arr('s', s, { ptr: { i }, hi: { [i]: 'on' } }), vars({ open_cnt: openCnt, need_open: needOpen }));
      } else if (openCnt > 0) {
        openCnt--;
        t(`")" at ${i} matches`, `Cancels one waiting "(". \`open_cnt\` drops to ${openCnt}.`, 8, arr('s', s, { ptr: { i }, hi: { [i]: 'ok' } }), vars({ open_cnt: openCnt, need_open: needOpen }));
      } else {
        needOpen++;
        t(`Stray ")" at ${i}`, `No waiting "(" left! Insert one before it: \`need_open = ${needOpen}\`.`, 10, arr('s', s, { ptr: { i }, hi: { [i]: 'bad' } }), vars({ open_cnt: openCnt, need_open: needOpen }));
      }
    }
    t('Minimum additions', `${openCnt} leftover "(" + ${needOpen} missing "(" = **${openCnt + needOpen}** insertions.`, 11, arr('s', s, { hi: all(s.length, 'ok') }), vars({ open_cnt: openCnt, need_open: needOpen, answer: openCnt + needOpen }));
  },
});

addA2Z({
  n: 38, slug: 'count-and-say', title: 'Count and say', topic: S18, diff: 'Medium',
  ask: 'Term 1 is `"1"`. Each next term describes the previous term by run-length encoding (read aloud: `"11"` → `"21"`, `"21"` → `"1211"`). Return term `n`.',
  input: 'n = 4', idea: 'Repeat `n − 1` times: group consecutive equal digits with a pointer `j`, emit `count` then `digit`, and jump `i` straight to `j`.',
  time: 'O(total output)', space: 'O(output)',
  code: `
def countAndSay(n):
    s = "1"
    for _ in range(n - 1):
        out = []
        i = 0
        while i < len(s):
            j = i
            while j < len(s) and s[j] == s[i]:
                j += 1
            out.append(str(j - i))
            out.append(s[i])
            i = j
        s = "".join(out)
    return s`,
  java: `
public String countAndSay(int n) { //@1
    String s = "1"; //@2
    for (int step = 0; step < n - 1; step++) { //@3
        StringBuilder out = new StringBuilder(); //@4
        int i = 0; //@5
        while (i < s.length()) { //@6
            int j = i; //@7
            while (j < s.length() && s.charAt(j) == s.charAt(i)) { //@8
                j++; //@9
            }
            out.append(j - i); //@10
            out.append(s.charAt(i)); //@11
            i = j; //@12
        }
        s = out.toString(); //@13
    }
    return s; //@14
}`,
  easy: [
    [2, 'Begin at term 1: "1".'],
    [9, 'For each group of matching digits, push j right until the digit changes.'],
    [12, 'Write the run length (j − i), then the digit, and jump i to j.'],
    [14, 'Replace s with the new string and repeat n − 1 times.'],
  ],
  quiz: [
    { at: 2, q: 'Term 1 is "1". How do we read it aloud for term 2?', o: ['"12"', '"11"'], a: 1, why: 'One copy of "1" reads as "11".' },
    { at: 4, q: 'Term 3 is "21". What is term 4?', o: ['"1211"', '"2111"'], a: 0, why: 'One "2" followed by one "1" gives "1211".' },
  ],
  build: {
    in: () => [4],
    lines: [
      [8, 'Advance j while it sees the same digit as i.', 'j walks to the end of the current run.'],
      [10, 'Append how many times the digit repeated (j − i).', 'The run count is written before the digit itself.'],
      [12, 'Jump i directly to the start of the next run.', 'Each run is encoded exactly once without re-reading digits.'],
      [13, 'Replace s with the newly built term for the next round.', 'The sequence evolves term by term up to n.'],
    ],
    traps: [
      [10, 'out.append(j);', 'out.append(str(j))', 'j is an index in the string, not the run length! Subtract i to get the count.'],
      [12, 'i++;', 'i += 1', 'Stepping by 1 instead of jumping to j re-encodes the middle of a run over and over.'],
    ],
  },
  want: '"1211"',
  more: [[[1], '"1"'], [[5], '"111221"']],
  run(t) {
    const n = 4;
    let s = '1';
    t('Term 1', 'Start with `"1"`. We transform it `n − 1 = 3` times.', 2, arr('term 1', s, { hi: { 0: 'ok' } }), vars({ step: 1, s }));
    for (let step = 2; step <= n; step++) {
      const out = [];
      let i = 0;
      while (i < s.length) {
        let j = i;
        while (j < s.length && s[j] === s[i]) j++;
        out.push(`${j - i}${s[i]}`);
        t(`Say "${s.slice(i, j)}"`, `${j - i} × "${s[i]}" → append "${j - i}${s[i]}".`, 10, arr(`term ${step - 1}`, s, { ptr: { i }, win: [i, j - 1], hi: rng(i, j - 1, 'on') }), arr('building', out, { wide: true, hi: { [out.length - 1]: 'ok' } }), vars({ step, run: j - i }));
        i = j;
      }
      s = out.join('');
      t(`Term ${step} ready`, `Term ${step} = "${s}".`, 13, arr(`term ${step}`, s, { hi: all(s.length, 'ok') }), vars({ step, s }));
    }
    t('Done!', `The 4th term is "${s}".`, 14, arr('answer', s, { hi: all(s.length, 'ok') }));
  },
});

addA2Z({
  n: 28, slug: 'find-the-index-of-the-first-occurrence-in-a-string', title: 'Hashing In Strings / Theory', topic: S18, diff: 'Easy',
  ask: 'Return the first index where `needle` appears inside `haystack`, or `−1` if it does not.',
  input: 'haystack = "ababcabc", needle = "abc"', idea: 'Give every length-`m` window a **polynomial rolling hash** `(base 31, mod 10⁹ + 7)`. Slide in O(1) by subtracting the outgoing char and shifting in the new char; verify on a hash hit.',
  time: 'O(n + m) avg', space: 'O(1)',
  code: `
def strStr(haystack, needle):
    n, m = len(haystack), len(needle)
    if m > n:
        return -1
    base, mod = 31, 1000000007
    top = pow(base, m - 1, mod)
    nh = 0
    wh = 0
    for i in range(m):
        nh = (nh * base + ord(needle[i])) % mod
        wh = (wh * base + ord(haystack[i])) % mod
    for i in range(n - m + 1):
        if wh == nh and haystack[i:i + m] == needle:
            return i
        if i + m < n:
            wh = ((wh - ord(haystack[i]) * top) * base + ord(haystack[i + m])) % mod
    return -1`,
  java: `
public int strStr(String haystack, String needle) { //@1
    int n = haystack.length(), m = needle.length(); //@2
    if (m > n) return -1; //@3
    long base = 31, mod = 1000000007L; //@5
    long top = 1; //@6
    for (int i = 0; i < m - 1; i++) top = (top * base) % mod; //@6
    long nh = 0, wh = 0; //@7
    for (int i = 0; i < m; i++) { //@9
        nh = (nh * base + needle.charAt(i)) % mod; //@10
        wh = (wh * base + haystack.charAt(i)) % mod; //@11
    }
    for (int i = 0; i <= n - m; i++) { //@12
        if (wh == nh && haystack.substring(i, i + m).equals(needle)) { //@13
            return i; //@14
        }
        if (i + m < n) { //@15
            long drop = (haystack.charAt(i) * top) % mod; //@16
            wh = ((wh - drop + mod) * base + haystack.charAt(i + m)) % mod; //@16
        }
    }
    return -1; //@17
}`,
  easy: [
    [6, 'Pick a base (31) and large prime mod (10⁹ + 7). Precompute base^(m−1) for the leftmost letter.'],
    [11, 'Hash the needle and the first window of haystack together.'],
    [16, 'Slide the window: compare hashes (and text on a hit), then drop the left char and shift in the right char.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we still compare haystack[i : i + m] == needle when wh == nh?', o: ['Because two different strings can share the same hash (collision)', 'To make the hash update faster'], a: 0, why: 'Hashing mod 10⁹ + 7 filters mismatches fast, and exact comparison rules out rare collisions.' },
    { at: 3, q: 'When sliding one step right, what weight does the outgoing character carry?', o: ['base^0 = 1', 'base^(m − 1)', 'base^m'], a: 1, why: 'The leftmost character was multiplied by base (m − 1) times while the window was built.' },
  ],
  build: {
    in: () => ['ababcabc', 'abc'],
    lines: [
      [6, 'Precompute the weight of the leftmost character in a length-m window.', 'top holds base^(m−1) mod mod for removing outgoing characters.'],
      [10, 'Build the target hash of needle.', 'Needle has its hash, ready to compare against rolling window hashes.'],
      [13, 'On a hash hit, verify the actual substring matches before returning.', 'Exact matches return right away; collisions are safely ignored.'],
      [16, 'Roll the window hash forward in O(1): drop left char, multiply by base, add right char.', 'Every window is hashed in constant time as the loop slides right.'],
    ],
    traps: [
      [6, 'for (int i = 0; i < m; i++) top = (top * base) % mod;', 'top = pow(base, m, mod)', 'The leftmost char in a length-m window has weight base^(m−1), not base^m.'],
      [16, 'wh = (wh * base + haystack.charAt(i + m)) % mod;', 'wh = (wh * base + ord(haystack[i + m])) % mod', 'Forgetting to subtract the outgoing leftmost character pollutes every window hash after index 0.'],
    ],
  },
  want: '2',
  more: [[['sadbutsad', 'sad'], '0'], [['leetcode', 'leeto'], '-1']],
  run(t) {
    const h = 'ababcabc', p = 'abc', n = h.length, m = p.length;
    const base = 31, mod = 1000000007;
    let top = 1;
    for (let k = 0; k < m - 1; k++) top = (top * base) % mod;
    let nh = 0, wh = 0;
    for (let i = 0; i < m; i++) {
      nh = (nh * base + p.charCodeAt(i)) % mod;
      wh = (wh * base + h.charCodeAt(i)) % mod;
    }
    t('Initial rolling hashes', `Needle "${p}" hashes to \`${nh}\`. First window "${h.slice(0, m)}" hashes to \`${wh}\`.`, 11, arr('haystack', h, { win: [0, m - 1], hi: rng(0, m - 1, 'on') }), arr('needle', p), vars({ nh, wh, top }));
    for (let i = 0; i <= n - m; i++) {
      const hit = wh === nh && h.slice(i, i + m) === p;
      t(hit ? `Hash hit at i=${i}!` : `Window [${i}..${i + m - 1}] misses`, hit ? `\`wh == nh\` (${wh}) and "${h.slice(i, i + m)}" == "${p}". Return **${i}**!` : `"${h.slice(i, i + m)}" hashes to \`${wh}\` ≠ \`${nh}\`. Roll right.`, hit ? 14 : 16, arr('haystack', h, { ptr: { i }, win: [i, i + m - 1], hi: rng(i, i + m - 1, hit ? 'ok' : 'bad') }), arr('needle', p, hit ? { hi: all(m, 'ok') } : {}), vars({ i, wh, nh }));
      if (hit) return;
      if (i + m < n) {
        const drop = (h.charCodeAt(i) * top) % mod;
        wh = ((wh - drop + mod) * base + h.charCodeAt(i + m)) % mod;
      }
    }
    t('Not found', 'Return -1.', 17, arr('haystack', h, { hi: all(n, 'dim') }));
  },
});

addA2Z({
  n: 686, slug: 'repeated-string-match', title: 'Rabin Karp', topic: S18, diff: 'Medium',
  ask: 'Return the minimum number of times `a` must be repeated so that `b` is a substring of it, or `−1` if impossible.',
  input: 'a = "abcd", b = "cdabcdab"', idea: 'We need at least `ceil(len(b) / len(a))` copies to cover `b`\'s length, and at most one extra copy (`reps + 1`) to handle wrap-around. Use Rabin-Karp to test both.',
  time: 'O(n + m)', space: 'O(n + m)',
  code: `
def repeatedStringMatch(a, b):
    def rabinKarp(text, pat):
        n, m = len(text), len(pat)
        base, mod = 31, 1000000007
        top = pow(base, m - 1, mod)
        ph = 0
        th = 0
        for i in range(m):
            ph = (ph * base + ord(pat[i])) % mod
            th = (th * base + ord(text[i])) % mod
        for i in range(n - m + 1):
            if th == ph and text[i:i + m] == pat:
                return True
            if i + m < n:
                th = ((th - ord(text[i]) * top) * base + ord(text[i + m])) % mod
        return False
    reps = ceil(len(b) / len(a))
    cur = a * reps
    if rabinKarp(cur, b):
        return reps
    if rabinKarp(cur + a, b):
        return reps + 1
    return -1`,
  java: `
public int repeatedStringMatch(String a, String b) { //@1
    int reps = (b.length() + a.length() - 1) / a.length(); //@17
    String cur = a.repeat(reps); //@18
    if (rabinKarp(cur, b)) { //@19
        return reps; //@20
    }
    if (rabinKarp(cur + a, b)) { //@21
        return reps + 1; //@22
    }
    return -1; //@23
}

private boolean rabinKarp(String text, String pat) { //@2
    int n = text.length(), m = pat.length(); //@3
    long base = 31, mod = 1000000007L; //@4
    long top = 1; //@5
    for (int i = 0; i < m - 1; i++) top = (top * base) % mod; //@5
    long ph = 0, th = 0; //@6
    for (int i = 0; i < m; i++) { //@8
        ph = (ph * base + pat.charAt(i)) % mod; //@9
        th = (th * base + text.charAt(i)) % mod; //@10
    }
    for (int i = 0; i <= n - m; i++) { //@11
        if (th == ph && text.substring(i, i + m).equals(pat)) return true; //@12
        if (i + m < n) { //@14
            long drop = (text.charAt(i) * top) % mod; //@15
            th = ((th - drop + mod) * base + text.charAt(i + m)) % mod; //@15
        }
    }
    return false; //@16
}`,
  easy: [
    [17, 'Repeat a just enough times to be at least as long as b: ceil(len(b) / len(a)).'],
    [20, 'Run Rabin-Karp on that repeated string. If b fits, you are done.'],
    [22, 'Otherwise append one more copy of a (for wrap-around) and check with Rabin-Karp again.'],
    [23, 'Still no match? Then b can never appear inside any number of repeats: return −1.'],
  ],
  quiz: [
    { at: 1, q: 'Why do we never need more than ceil(len(b) / len(a)) + 1 copies?', o: ['Because b cannot be longer than that', 'Any alignment of b inside repeated a starts inside the very first copy of a'], a: 1, why: 'Shifting b left by a full copy of a gives the exact same match, so only 0 or 1 extra copy is ever needed.' },
    { at: 2, q: 'a = "abcd" (len 4) and b = "cdabcdab" (len 8). Does 2 copies hold b?', o: ['Yes', 'No, b wraps past the end'], a: 1, why: '"abcdabcd" starts with "ab", so matching "cdabcdab" needs a 3rd copy: "abcdabcdabcd".' },
  ],
  build: {
    in: () => ['abcd', 'cdabcdab'],
    lines: [
      [17, 'Compute the fewest copies of a that reach at least len(b).', 'reps holds the lower bound on repetitions.'],
      [19, 'Test whether b is already inside reps copies using Rabin-Karp.', 'Exact-fit cases return reps without extra copying.'],
      [21, 'Try one extra copy in case b starts partway through the first copy.', 'Wrap-around alignments are tested cleanly with Rabin-Karp.'],
      [22, 'Return reps + 1 when the extra copy creates a match.', 'Both minimal cases return the exact repeat count.'],
    ],
    traps: [
      [17, 'int reps = b.length() / a.length();', 'reps = len(b) // len(a)', 'Floor division can leave cur shorter than b, so b can never fit inside it.'],
      [22, 'return reps;', 'return reps', 'When the match needed the extra copy cur + a, returning reps is off by one.'],
    ],
  },
  want: '3',
  more: [[['a', 'aa'], '2'], [['abc', 'wxyz'], '-1'], [['abcd', 'abcd'], '1']],
  run(t) {
    const a = 'abcd', b = 'cdabcdab';
    const reps = Math.ceil(b.length / a.length);
    const cur = a.repeat(reps), cur2 = cur + a;
    t('Minimum copies', `\`len(b) = ${b.length}\`, \`len(a) = ${a.length}\` → start with \`reps = ceil(8 / 4) = ${reps}\` copies.`, 17, arr('a', a), arr('b', b), vars({ reps }));
    t(`Try ${reps} copies: "${cur}"`, `Run Rabin-Karp for "${b}" inside "${cur}". No window matches!`, 19, arr('cur (2×a)', cur, { hi: all(cur.length, 'bad') }), arr('b', b), vars({ reps }));
    const idx = cur2.indexOf(b);
    t(`Try ${reps + 1} copies: "${cur2}"`, `Add one more copy of \`a\`. Rabin-Karp hits at index ${idx}! Return **${reps + 1}**.`, 22, arr('cur + a (3×a)', cur2, { win: [idx, idx + b.length - 1], hi: rng(idx, idx + b.length - 1, 'ok') }), arr('b', b, { hi: all(b.length, 'ok') }), vars({ reps, answer: reps + 1 }));
  },
});

addA2Z({
  n: 214, slug: 'shortest-palindrome', title: 'Shortest Palindrome', topic: S18, diff: 'Hard',
  ask: 'Add the fewest characters possible to the **front** of `s` to turn it into a palindrome.',
  input: 's = "aacecaaa"', idea: 'Build `t = s + "#" + reverse(s)` and compute KMP\'s LPS array. `lps[-1]` gives the longest prefix of `s` that matches a suffix of `reverse(s)` — i.e. the longest palindromic prefix!',
  time: 'O(n)', space: 'O(n)',
  code: `
def shortestPalindrome(s):
    if not s:
        return ""
    rev = s[::-1]
    t = s + "#" + rev
    lps = [0] * len(t)
    j = 0
    for i in range(1, len(t)):
        while j > 0 and t[i] != t[j]:
            j = lps[j - 1]
        if t[i] == t[j]:
            j += 1
        lps[i] = j
    cut = lps[-1]
    return rev[:len(s) - cut] + s`,
  java: `
public String shortestPalindrome(String s) { //@1
    if (s.isEmpty()) return ""; //@2
    String rev = new StringBuilder(s).reverse().toString(); //@4
    String t = s + "#" + rev; //@5
    int[] lps = new int[t.length()]; //@6
    int j = 0; //@7
    for (int i = 1; i < t.length(); i++) { //@8
        while (j > 0 && t.charAt(i) != t.charAt(j)) { //@9
            j = lps[j - 1]; //@10
        }
        if (t.charAt(i) == t.charAt(j)) { //@11
            j++; //@12
        }
        lps[i] = j; //@13
    }
    int cut = lps[t.length() - 1]; //@14
    return rev.substring(0, s.length() - cut) + s; //@15
}`,
  easy: [
    [5, 'Join s, a separator "#", and reversed s.'],
    [13, 'Run KMP\'s LPS table on the combined string.'],
    [15, 'The last LPS value is the longest palindrome already at the start of s. Prepend the reverse of what is left over.'],
  ],
  quiz: [
    { at: 2, q: 'Why put "#" between s and reverse(s)?', o: ['To mark the center of the answer', 'So a prefix match cannot spill across the boundary past len(s)'], a: 1, why: 'Without "#", "aa" + "aa" could match a prefix longer than s itself.' },
    { at: 4, q: 'In "aacecaaa", lps[-1] is 7 ("aacecaa"). What must we prepend?', o: ['"a"', '"aa"', '"aaa"'], a: 0, why: 'Only the last 8 − 7 = 1 character ("a") is outside the palindromic prefix, so prepend "a".' },
  ],
  build: {
    in: () => ['aacecaaa'],
    lines: [
      [5, 'Combine s and its reverse with a separator that cannot appear in s.', 'The separator guarantees LPS never crosses from s into rev.'],
      [10, 'On a mismatch, fall back along the previous LPS length instead of restarting at 0.', 'KMP builds the prefix-suffix table in linear time.'],
      [14, 'Read the length of the longest palindromic prefix from the end of lps.', 'cut tells us how many starting characters of s are already palindromic.'],
      [15, 'Prepend only the unmatched tail (reversed) in front of s.', 'Adding only what is missing yields the shortest palindrome.'],
    ],
    traps: [
      [5, 'String t = s + rev;', 't = s + rev', 'Without the "#" separator, the matched prefix can bleed past len(s) into rev.'],
      [15, 'return rev + s;', 'return rev + s', 'This prepends all of rev even when most of s is already a palindrome.'],
    ],
  },
  want: '"aaacecaaa"',
  more: [[['abcd'], '"dcbabcd"'], [['aba'], '"aba"'], [['aabba'], '"abbaabba"']],
  run(t) {
    const s = 'aacecaaa', rev = [...s].reverse().join('');
    const comb = `${s}#${rev}`;
    const lps = lpsArr(comb);
    t('Reverse and separate', `Build \`t = "${s}" + "#" + "${rev}"\`. The \`#\` keeps prefix matches inside \`s\`.`, 5, arr('s', s), arr('rev', rev));
    t('Compute KMP LPS table', `Every \`lps[i]\` stores the longest proper prefix of \`t[0..i]\` that also ends at \`i\`.`, 13, arr('t', comb), arr('lps', lps, { hi: { [comb.length - 1]: 'ok' } }));
    const cut = lps[comb.length - 1];
    const add = rev.slice(0, s.length - cut);
    t(`Longest palindromic prefix = ${cut}`, `\`lps[-1] = ${cut}\` means "${s.slice(0, cut)}" is already a palindrome!`, 14, arr('s', s, { hi: { ...rng(0, cut - 1, 'ok'), ...rng(cut, s.length - 1, 'on') } }), vars({ cut, missing: add }));
    t('Prepend missing reverse', `Stick "${add}" in front of "${s}" → **"${add + s}"**.`, 15, arr('answer', add + s, { hi: { ...rng(0, add.length - 1, 'on'), ...rng(add.length, add.length + s.length - 1, 'ok') } }));
  },
});

addA2Z({
  n: 1392, slug: 'longest-happy-prefix', title: 'Longest happy prefix', topic: S18, diff: 'Hard',
  ask: 'A **happy prefix** of `s` is a non-empty string that is both a proper prefix and a proper suffix of `s`. Return the longest one, or `""` if none exists.',
  input: 's = "ababab"', idea: 'This is literally the last entry of KMP\'s LPS (Longest Proper Prefix-Suffix) array! Build `lps` in O(n) and slice `s[:lps[-1]]`.',
  time: 'O(n)', space: 'O(n)',
  code: `
def longestPrefix(s):
    n = len(s)
    lps = [0] * n
    j = 0
    for i in range(1, n):
        while j > 0 and s[i] != s[j]:
            j = lps[j - 1]
        if s[i] == s[j]:
            j += 1
        lps[i] = j
    return s[:lps[-1]]`,
  java: `
public String longestPrefix(String s) { //@1
    int n = s.length(); //@2
    int[] lps = new int[n]; //@3
    int j = 0; //@4
    for (int i = 1; i < n; i++) { //@5
        while (j > 0 && s.charAt(i) != s.charAt(j)) { //@6
            j = lps[j - 1]; //@7
        }
        if (s.charAt(i) == s.charAt(j)) { //@8
            j++; //@9
        }
        lps[i] = j; //@10
    }
    return s.substring(0, lps[n - 1]); //@11
}`,
  easy: [
    [4, 'Track j, the length of the best prefix-suffix match ending at the previous index.'],
    [10, 'On mismatch, fall back to lps[j − 1] until chars match or j hits 0. On match, extend j and save lps[i].'],
    [11, 'lps[-1] is the answer length. Return the first lps[-1] characters of s.'],
  ],
  quiz: [
    { at: 2, q: 'Why does i start at 1 while lps[0] stays 0?', o: ['A length-1 prefix cannot be a proper prefix and suffix of itself', 'To skip index 0 permanently'], a: 0, why: 'A happy prefix must be strictly shorter than the string itself, so a 1-char string has length 0.' },
    { at: 4, q: 'On a mismatch with j > 0, why jump to lps[j − 1] instead of j = 0?', o: ['Shorter prefix-suffix overlaps inside s[0..j−1] might still match s[i]', 'To stay O(n²)'], a: 0, why: 'Jumping to 0 can throw away a valid shorter border (like "aab" inside "aabaaab").' },
  ],
  build: {
    in: () => ['ababab'],
    lines: [
      [6, 'While the prefix candidate mismatches s[i], shrink it back.', 'Loop detects mismatches and shrinks j inside the while block.'],
      [7, 'Fall back to the previous longest border length, lps[j − 1].', 'Falling back preserves shorter valid borders without re-scanning.'],
      [9, 'When the letters match, grow the current border length by 1.', 'lps fills accurately across every index.'],
      [11, 'Slice the first lps[-1] characters from s.', 'The longest proper prefix that is also a suffix is returned.'],
    ],
    traps: [
      [7, 'j = 0;', 'j = 0', 'Resetting to 0 skips valid shorter borders — for "aabaaab" it misses "aab" and returns "".'],
      [11, 'return s.substring(0, lps[n - 1] + 1);', 'return s[:lps[-1] + 1]', 'Off by one: includes one extra character beyond the matching border length.'],
    ],
  },
  want: '"abab"',
  more: [[['level'], '"l"'], [['a'], '""'], [['aabaaab'], '"aab"']],
  run(t) {
    const s = 'ababab', lps = Array(s.length).fill(0);
    let j = 0;
    t('KMP LPS table', '`lps[i]` = length of the longest proper prefix of `s[0..i]` that is also a suffix of `s[0..i]`.', 3, arr('s', s), arr('lps', lps), vars({ j }));
    for (let i = 1; i < s.length; i++) {
      while (j > 0 && s[i] !== s[j]) {
        const prev = j; j = lps[j - 1];
        t(`Fallback at i=${i}`, `"${s[i]}" ≠ "${s[prev]}": jump \`j\` from ${prev} back to \`lps[${prev - 1}] = ${j}\`.`, 7, arr('s', s, { ptr: { i, j }, hi: { [i]: 'bad' } }), arr('lps', lps), vars({ i, j }));
      }
      const match = s[i] === s[j];
      if (match) j++;
      lps[i] = j;
      t(match ? `Match at i=${i} → lps[${i}]=${j}` : `No border at i=${i}`, match ? `Prefix "${s.slice(0, j)}" matches suffix ending at ${i}.` : `No non-empty proper prefix ends at ${i}.`, 10, arr('s', s, { ptr: { i }, hi: match ? { ...rng(0, j - 1, 'on'), ...rng(i - j + 1, i, 'ok') } : { [i]: 'dim' } }), arr('lps', lps, { hi: { [i]: match ? 'ok' : 'dim' } }), vars({ i, j }));
    }
    const len = lps[s.length - 1];
    t('Happy prefix found!', `\`lps[-1] = ${len}\`, so the longest happy prefix is **"${s.slice(0, len)}"**.`, 11, arr('s', s, { hi: { ...rng(0, len - 1, 'ok'), ...rng(s.length - len, s.length - 1, 'ok') } }), arr('lps', lps, { hi: { [s.length - 1]: 'ok' } }));
  },
});
