// Striver's A2Z DSA Sheet: Step 10 (Sliding Window & Two Pointer, 9) + Step 12 (Greedy Algorithms, 7).
import { addA2Z } from './reg.js';
import { arr, vars, map, ivals, rng, all } from '../trace.js';

const SW = 'Step 10 : Sliding Window & Two Pointer Combined Problems';
const GR = 'Step 12 : Greedy Algorithms [Easy, Medium/Hard]';
const windowLR = (name) => [name, (v) => [v.l, v.r]];
const J = String.raw;

// ---------- Step 10 : Sliding Window & Two Pointer Combined Problems ----------

addA2Z({
  n: 3, slug: 'longest-substring-without-repeating-characters',
  title: 'Longest Substring Without Repeating Characters', topic: SW, diff: 'Medium',
  ask: 'Given a string s, find the length of the longest substring without repeating characters.',
  input: 's = "abcabcbb"',
  idea: 'Slide a window [l..r] and remember each letter’s last index. When s[r] repeats inside the current window, jump l just past the previous copy.',
  time: 'O(n)', space: 'O(min(n, charset))',
  code: `
def lengthOfLongestSubstring(s):
    seen = {}
    l = 0
    best = 0
    for r in range(len(s)):
        c = s[r]
        if c in seen and seen[c] >= l:
            l = seen[c] + 1
        seen[c] = r
        best = max(best, r - l + 1)
    return best`,
  java: J`
public int lengthOfLongestSubstring(String s) { //@1
    Map<Character, Integer> seen = new HashMap<>(); //@2
    int l = 0, best = 0; //@3,4
    for (int r = 0; r < s.length(); r++) { //@5
        char c = s.charAt(r); //@6
        if (seen.containsKey(c) && seen.get(c) >= l) { //@7
            l = seen.get(c) + 1; //@8
        }
        seen.put(c, r); //@9
        best = Math.max(best, r - l + 1); //@10
    }
    return best; //@11
}`,
  easy: [
    [4, 'Keep a window [l..r] and remember where each letter was last seen.'],
    [8, 'If the new letter is already inside our window, jump l past its old spot.'],
    [11, 'Update the letter’s latest index and record the widest window seen.'],
  ],
  quiz: [
    { at: 4, q: 'We meet "a" at index 3, and the last "a" was at index 0 inside our window. Where does l move?', o: ['0', '1', '3'], a: 1, why: 'To drop the duplicate "a" at index 0, l jumps to 0 + 1 = 1.' },
    { at: 6, q: 'Why do we check seen[c] >= l before jumping l?', o: ['To avoid moving l backwards for an old repeat outside the window', 'To skip vowels', 'To keep the map sorted'], a: 0, why: 'A repeat before l is already outside our window, so moving l backwards would break it.' },
  ],
  build: {
    in: () => ['abcabcbb'],
    lines: [
      [3, 'Where does the left edge of the window start?', 'The window starts at 0, though nothing checks repeats yet.'],
      [7, 'When does a repeated letter force the window to shrink?', 'We detect duplicates inside the window, but l does not move yet.'],
      [8, 'Where must the left edge jump to drop the old copy?', 'l jumps right past the duplicate.'],
      [9, 'Remember the latest position of the current letter.', 'Future repeats now know the newest spot of each letter.'],
    ],
    traps: [
      [7, 'if (seen.containsKey(c)) {', 'if c in seen:', 'An old copy before l is already gone. Without seen[c] >= l, l jumps backwards.'],
      [8, 'l = seen.get(c);', 'l = seen[c]', 'That leaves the old duplicate inside the window. We must move to seen[c] + 1.'],
    ],
    view: { win: windowLR('s'), ptr: { s: ['l', 'r'] } },
  },
  want: '3',
  more: [[['bbbbb'], '1'], [['pwwkew'], '3'], [['abba'], '2']],
  run(t) {
    const s = 'abcabcbb';
    const seen = {};
    let l = 0, best = 0;
    t('Start empty', 'Track the last seen index of each letter in a map.', 2, arr('s', s, { ptr: { l } }), map('seen', seen), vars({ l, best }));
    for (let r = 0; r < s.length; r++) {
      const c = s[r];
      const dup = c in seen && seen[c] >= l;
      if (dup) {
        const old = seen[c];
        l = old + 1;
        seen[c] = r;
        best = Math.max(best, r - l + 1);
        t('Jump past duplicate', `"${c}" was already at ${old} inside the window. Jump \`l\` to ${l}.`, 8, arr('s', s, { ptr: { l, r }, win: [l, r], hi: { ...rng(l, r, 'on'), [old]: 'bad' } }), map('seen', seen, { hi: { [c]: 'on' } }), vars({ c, l, r, best }));
      } else {
        seen[c] = r;
        best = Math.max(best, r - l + 1);
        t('Grow window', `"${c}" is unique in [${l}..${r}]. Length is ${r - l + 1}, best = ${best}.`, 10, arr('s', s, { ptr: { l, r }, win: [l, r], hi: { ...rng(l, r, 'on'), [r]: 'ok' } }), map('seen', seen, { hi: { [c]: 'ok' } }), vars({ c, l, r, best }));
      }
    }
    t('Done', `The longest repeat-free substring has length ${best}.`, 11, arr('s', s, { win: [0, 2], hi: rng(0, 2, 'ok') }), map('seen', seen), vars({ best }));
  },
});

addA2Z({
  n: 424, slug: 'longest-repeating-character-replacement',
  title: 'longest repeating character replacement', topic: SW, diff: 'Medium',
  ask: 'You may replace at most k characters in s. Find the length of the longest substring with all identical letters.',
  input: 's = "AABABBA", k = 1',
  idea: 'A window needs (window length − count of its most frequent letter) replacements. Grow r, track the highest frequency seen, and slide l whenever replacements exceed k.',
  time: 'O(n)', space: 'O(charset)',
  code: `
def characterReplacement(s, k):
    cnt = {}
    l = 0
    top = 0
    best = 0
    for r in range(len(s)):
        c = s[r]
        cnt[c] = cnt.get(c, 0) + 1
        top = max(top, cnt[c])
        while (r - l + 1) - top > k:
            cnt[s[l]] -= 1
            l += 1
        best = max(best, r - l + 1)
    return best`,
  java: J`
public int characterReplacement(String s, int k) { //@1
    Map<Character, Integer> cnt = new HashMap<>(); //@2
    int l = 0, top = 0, best = 0; //@3,4,5
    for (int r = 0; r < s.length(); r++) { //@6
        char c = s.charAt(r); //@7
        cnt.put(c, cnt.getOrDefault(c, 0) + 1); //@8
        top = Math.max(top, cnt.get(c)); //@9
        while ((r - l + 1) - top > k) { //@10
            cnt.put(s.charAt(l), cnt.get(s.charAt(l)) - 1); //@11
            l++; //@12
        }
        best = Math.max(best, r - l + 1); //@13
    }
    return best; //@14
}`,
  easy: [
    [5, 'Count letters inside the window and remember the top frequency seen.'],
    [9, 'Add s[r] and update the highest count.'],
    [12, 'If more than k other letters need replacing, shrink from the left.'],
    [14, 'Keep track of the longest valid window.'],
  ],
  quiz: [
    { at: 4, q: 'In "AABA" (length 4), "A" appears 3 times. How many replacements are needed?', o: ['1', '2', '3'], a: 0, why: '4 − 3 = 1 replacement turns "B" into "A".' },
    { at: 5, q: 'With k = 1, "AABAB" has length 5 and top = 3. Is it valid?', o: ['Yes', 'No, it needs 2 replacements'], a: 1, why: '5 − 3 = 2 > k, so we must slide l right.' },
  ],
  build: {
    in: () => ['AABABBA', 1],
    lines: [
      [8, 'Count the entering letter at r.', 'Counts grow, but top does not know the new maximum yet.'],
      [9, 'Update the highest frequency seen so far.', 'We know how many letters match the majority, but never shrink.'],
      [10, 'When does the window need too many replacements?', 'Oversized windows trigger shrinking, though counts are not updated yet.'],
      [11, 'Remove the leaving letter from the counts before advancing l.', 'Counts stay accurate as the window slides.'],
      [13, 'Record the best valid window length.', 'best now holds the longest achievable repeating substring.'],
    ],
    traps: [
      [9, 'top = cnt.get(c);', 'top = cnt[c]', 'Only the current letter’s count is kept. A more frequent letter in the window gets forgotten.'],
      [10, 'while ((r - l + 1) - top >= k) {', 'while (r - l + 1) - top >= k:', 'Using >= forbids spending all k allowed replacements.'],
    ],
    view: { win: windowLR('s'), ptr: { s: ['l', 'r'] } },
  },
  want: '4',
  more: [[['ABAB', 2], '4'], [['AABABBA', 2], '5'], [['AAAA', 0], '4'], [['ABCD', 1], '2'], [['BAAAB', 2], '5']],
  run(t) {
    const s = 'AABABBA', k = 1;
    const cnt = {};
    let l = 0, top = 0, best = 0;
    t('Setup', `We may change at most ${k} letter to match the majority letter.`, 5, arr('s', s, { ptr: { l } }), map('cnt', cnt), vars({ k, top, best }));
    for (let r = 0; r < s.length; r++) {
      const c = s[r];
      cnt[c] = (cnt[c] || 0) + 1;
      top = Math.max(top, cnt[c]);
      let shrunk = false;
      while ((r - l + 1) - top > k) {
        cnt[s[l]] -= 1;
        l += 1;
        shrunk = true;
      }
      best = Math.max(best, r - l + 1);
      t(shrunk ? 'Shrink window' : 'Valid window', shrunk ? `Needed > ${k} changes, so \`l\` slid to ${l}. Window [${l}..${r}] has length ${r - l + 1}.` : `Window [${l}..${r}] needs ${(r - l + 1) - top} change(s) ≤ ${k}. Best = ${best}.`, shrunk ? 12 : 13, arr('s', s, { ptr: { l, r }, win: [l, r], hi: rng(l, r, shrunk ? 'on' : 'ok') }), map('cnt', cnt), vars({ k, top, len: r - l + 1, best }));
    }
    t('Done', `Longest repeating substring after at most ${k} change: ${best}.`, 14, arr('s', s, { win: [3, 6], hi: rng(3, 6, 'ok') }), map('cnt', cnt), vars({ best }));
  },
});

addA2Z({
  n: 930, slug: 'binary-subarrays-with-sum',
  title: 'Binary subarray with sum', topic: SW, diff: 'Medium',
  ask: 'Given a binary array nums and an integer goal, count how many non-empty subarrays have sum equal to goal.',
  input: 'nums = [1, 0, 1, 0, 1], goal = 2',
  idea: 'Because values are non-negative, counting subarrays with sum ≤ g is a simple sliding window. Exactly goal equals atMost(goal) − atMost(goal − 1).',
  time: 'O(n)', space: 'O(1)',
  code: `
def numSubarraysWithSum(nums, goal):
    def atMost(g):
        if g < 0:
            return 0
        l = 0
        s = 0
        ans = 0
        for r in range(len(nums)):
            s += nums[r]
            while s > g:
                s -= nums[l]
                l += 1
            ans += r - l + 1
        return ans
    return atMost(goal) - atMost(goal - 1)`,
  java: J`
public int numSubarraysWithSum(int[] nums, int goal) { //@1
    return atMost(nums, goal) - atMost(nums, goal - 1); //@15
}
private int atMost(int[] nums, int g) { //@2
    if (g < 0) return 0; //@3,4
    int l = 0, s = 0, ans = 0; //@5,6,7
    for (int r = 0; r < nums.length; r++) { //@8
        s += nums[r]; //@9
        while (s > g) { //@10
            s -= nums[l++]; //@11,12
        }
        ans += r - l + 1; //@13
    }
    return ans; //@14
}`,
  easy: [
    [4, 'Helper atMost(g) counts subarrays whose sum is at most g (0 if g < 0).'],
    [13, 'Slide [l..r]: while sum exceeds g, shrink l; add r − l + 1 valid endings.'],
    [15, 'Subtract atMost(goal − 1) from atMost(goal) to get exactly goal.'],
  ],
  quiz: [
    { at: 2, q: 'Why does atMost(2) − atMost(1) equal the count with sum exactly 2?', o: ['Everything with sum ≤ 1 cancels out', 'It only counts even lengths', 'It doubles the sum'], a: 0, why: 'Subarrays with sum ≤ 2 are split into sum ≤ 1 and sum = 2.' },
    { at: 4, q: 'Once window [l..r] has sum ≤ g, how many subarrays ending at r also have sum ≤ g?', o: ['1', 'r − l + 1', 'r'], a: 1, why: 'All numbers are ≥ 0, so every shorter suffix starting at l, l+1, …, r works.' },
  ],
  build: {
    in: () => [[1, 0, 1, 0, 1], 2],
    lines: [
      [3, 'What if goal is 0 so goal − 1 is negative?', 'Negative targets return 0 safely.'],
      [9, 'Add the entering number to the window sum.', 'The sum grows as r moves right.'],
      [10, 'When must we shrink from the left?', 'Sums over g are now trimmed.'],
      [13, 'How many valid subarrays end at r?', 'Every suffix inside [l..r] is counted.'],
      [15, 'Combine the two atMost calls for an exact sum.', 'Subtracting sum ≤ goal − 1 leaves only sum == goal.'],
    ],
    traps: [
      [10, 'while (s >= g) {', 'while s >= g:', 'Shrinking when s == g discards valid windows whose sum is exactly g.'],
      [13, 'ans += 1;', 'ans += 1', 'This misses shorter valid subarrays ending at r. We must add r − l + 1.'],
    ],
    view: { win: windowLR('nums'), ptr: { nums: ['l', 'r'] } },
  },
  want: '4',
  more: [[[[0, 0, 0, 0, 0], 0], '15'], [[[1, 0, 1, 0, 1], 1], '8'], [[[1, 1, 1], 2], '2']],
  run(t) {
    const nums = [1, 0, 1, 0, 1], goal = 2;
    t('Exact via difference', `Compute atMost(${goal}) − atMost(${goal - 1}).`, 15, arr('nums', nums), vars({ goal }));
    const pass = (g, label) => {
      let l = 0, s = 0, ans = 0;
      for (let r = 0; r < nums.length; r++) {
        s += nums[r];
        while (s > g) { s -= nums[l]; l++; }
        ans += r - l + 1;
        t(`${label}: r = ${r}`, `Window [${l}..${r}] has sum ${s} ≤ ${g}. Add ${r - l + 1} → ans = ${ans}.`, 13, arr('nums', nums, { ptr: { l, r }, win: [l, r], hi: rng(l, r, 'on') }), vars({ g, s, add: r - l + 1, ans }));
      }
      return ans;
    };
    const hi = pass(goal, 'atMost(2)');
    const lo = pass(goal - 1, 'atMost(1)');
    t('Subtract', `atMost(2) − atMost(1) = ${hi} − ${lo} = ${hi - lo}.`, 15, arr('nums', nums, { hi: all(nums.length, 'ok') }), vars({ atMost2: hi, atMost1: lo, answer: hi - lo }));
  },
});

addA2Z({
  n: 1248, slug: 'count-number-of-nice-subarrays',
  title: 'Count number of nice subarrays', topic: SW, diff: 'Medium',
  ask: 'A subarray is nice if it contains exactly k odd numbers. Count all nice subarrays of nums.',
  input: 'nums = [1, 1, 2, 1, 1], k = 3',
  idea: 'Treat each element as nums[i] % 2 (1 for odd, 0 for even). Then it is identical to Binary Subarrays With Sum: atMost(k) − atMost(k − 1).',
  time: 'O(n)', space: 'O(1)',
  code: `
def numberOfSubarrays(nums, k):
    def atMost(g):
        if g < 0:
            return 0
        l = 0
        odd = 0
        ans = 0
        for r in range(len(nums)):
            odd += nums[r] % 2
            while odd > g:
                odd -= nums[l] % 2
                l += 1
            ans += r - l + 1
        return ans
    return atMost(k) - atMost(k - 1)`,
  java: J`
public int numberOfSubarrays(int[] nums, int k) { //@1
    return atMost(nums, k) - atMost(nums, k - 1); //@15
}
private int atMost(int[] nums, int g) { //@2
    if (g < 0) return 0; //@3,4
    int l = 0, odd = 0, ans = 0; //@5,6,7
    for (int r = 0; r < nums.length; r++) { //@8
        odd += nums[r] % 2; //@9
        while (odd > g) { //@10
            odd -= nums[l] % 2; //@11
            l++; //@12
        }
        ans += r - l + 1; //@13
    }
    return ans; //@14
}`,
  easy: [
    [4, 'Reduce every number to odd (1) or even (0) using % 2.'],
    [13, 'Slide [l..r] keeping at most g odd numbers, adding r − l + 1 each step.'],
    [15, 'atMost(k) − atMost(k − 1) leaves subarrays with exactly k odds.'],
  ],
  quiz: [
    { at: 1, q: 'How can we turn [1, 1, 2, 1, 1] into a binary array for counting odds?', o: ['Take x % 2 for each element', 'Sort the array', 'Replace odds with −1'], a: 0, why: 'Odds become 1 and evens become 0, so the subarray sum equals its odd count.' },
    { at: 6, q: 'If we only returned atMost(3), what extra subarrays would be included?', o: ['Subarrays with 0, 1, or 2 odd numbers', 'Subarrays with 4 odd numbers', 'None'], a: 0, why: 'Subtracting atMost(2) removes everything with fewer than 3 odds.' },
  ],
  build: {
    in: () => [[1, 1, 2, 1, 1], 3],
    lines: [
      [9, 'Add 1 if the entering number is odd, 0 if even.', 'We track how many odds are inside [l..r].'],
      [10, 'When are there too many odd numbers in the window?', 'Excess odds trigger shrinking from the left.'],
      [11, 'Remove the leaving element’s parity from odd.', 'The odd count stays accurate as l advances.'],
      [13, 'Add all valid subarrays ending at r.', 'Every start from l to r forms a valid subarray.'],
      [15, 'Subtract subarrays with fewer than k odds.', 'Only subarrays with exactly k odds remain.'],
    ],
    traps: [
      [9, 'odd += nums[r];', 'odd += nums[r]', 'We want the count of odd numbers, not the sum of their values.'],
      [15, 'return atMost(nums, k);', 'return atMost(k)', 'That counts subarrays with at most k odds instead of exactly k.'],
    ],
    view: { win: windowLR('nums'), ptr: { nums: ['l', 'r'] } },
  },
  want: '2',
  more: [[[[2, 4, 6], 1], '0'], [[[2, 2, 2, 1, 2, 2, 1, 2, 2, 2], 2], '16'], [[[2, 4], 0], '3']],
  run(t) {
    const nums = [1, 1, 2, 1, 1], k = 3;
    t('View parity', `Count odds via atMost(${k}) − atMost(${k - 1}).`, 15, arr('nums', nums), arr('odd?', nums.map((x) => x % 2)), vars({ k }));
    const pass = (g, label) => {
      let l = 0, odd = 0, ans = 0;
      for (let r = 0; r < nums.length; r++) {
        odd += nums[r] % 2;
        while (odd > g) { odd -= nums[l] % 2; l++; }
        ans += r - l + 1;
        t(`${label}: r = ${r}`, `Window [${l}..${r}] has ${odd} odd(s) ≤ ${g}. Add ${r - l + 1} → ${ans}.`, 13, arr('nums', nums, { ptr: { l, r }, win: [l, r], hi: rng(l, r, 'on') }), vars({ g, odd, ans }));
      }
      return ans;
    };
    const hi = pass(k, 'atMost(3)');
    const lo = pass(k - 1, 'atMost(2)');
    t('Done', `${hi} − ${lo} = ${hi - lo} nice subarrays.`, 15, arr('nums', nums, { hi: all(nums.length, 'ok') }), vars({ atMost3: hi, atMost2: lo, answer: hi - lo }));
  },
});

addA2Z({
  n: 1358, slug: 'number-of-substrings-containing-all-three-characters',
  title: 'Number of substring containing all three characters', topic: SW, diff: 'Medium',
  ask: 'Given a string s containing only "a", "b", and "c", count substrings containing at least one of each.',
  input: 's = "abcabc"',
  idea: 'Once window [l..r] contains all three letters, extending it to ANY ending index from r to n − 1 also works. So add len(s) − r and shrink l.',
  time: 'O(n)', space: 'O(1)',
  code: `
def numberOfSubstrings(s):
    cnt = {"a": 0, "b": 0, "c": 0}
    l = 0
    ans = 0
    for r in range(len(s)):
        cnt[s[r]] += 1
        while cnt["a"] > 0 and cnt["b"] > 0 and cnt["c"] > 0:
            ans += len(s) - r
            cnt[s[l]] -= 1
            l += 1
    return ans`,
  java: J`
public int numberOfSubstrings(String s) { //@1
    int[] cnt = new int[3]; //@2
    int l = 0, ans = 0; //@3,4
    for (int r = 0; r < s.length(); r++) { //@5
        cnt[s.charAt(r) - 'a']++; //@6
        while (cnt[0] > 0 && cnt[1] > 0 && cnt[2] > 0) { //@7
            ans += s.length() - r; //@8
            cnt[s.charAt(l) - 'a']--; //@9
            l++; //@10
        }
    }
    return ans; //@11
}`,
  easy: [
    [4, 'Track counts of "a", "b", and "c" inside window [l..r].'],
    [8, 'As soon as all three are present, every extension to the end of s works: add len(s) − r.'],
    [11, 'Shrink l until one letter drops to 0, then continue moving r.'],
  ],
  quiz: [
    { at: 3, q: 'Window [0..2] = "abc" in "abcabc" (length 6) has all three letters. How many substrings start at 0 and end at or after 2?', o: ['1', '3', '4'], a: 2, why: 'End indices 2, 3, 4, 5 all work: 6 − 2 = 4 substrings.' },
    { at: 4, q: 'After shrinking l from 0 to 1, window [1..3] = "bca" has all three again. How many new substrings does it contribute?', o: ['3', '1', '6'], a: 0, why: '6 − 3 = 3 substrings: "bca", "bcab", and "bcabc".' },
  ],
  build: {
    in: () => ['abcabc'],
    lines: [
      [6, 'Count the letter entering at r.', 'Window counts update on each step.'],
      [7, 'When does the window hold all three letters?', 'We detect valid windows, but do not add them yet.'],
      [8, 'Count this window and every extension to the end of s.', 'Each valid start contributes len(s) − r substrings.'],
      [10, 'Advance l so the next iteration tests a smaller window.', 'The while loop keeps trimming until a letter is missing.'],
    ],
    traps: [
      [7, 'while (cnt[0] > 0 || cnt[1] > 0 || cnt[2] > 0) {', 'while cnt["a"] > 0 or cnt["b"] > 0 or cnt["c"] > 0:', 'A substring must contain all three letters, not just any one of them.'],
      [8, 'ans += 1;', 'ans += 1', 'Only counting [l..r] misses every valid extension ending at r+1, …, n−1.'],
    ],
    view: { win: windowLR('s'), ptr: { s: ['l', 'r'] } },
  },
  want: '10',
  more: [[['aaacb'], '3'], [['abc'], '1'], [['ab'], '0']],
  run(t) {
    const s = 'abcabc';
    const cnt = { a: 0, b: 0, c: 0 };
    let l = 0, ans = 0;
    t('Start', 'Count substrings containing "a", "b", and "c".', 4, arr('s', s, { ptr: { l } }), map('cnt', cnt), vars({ ans }));
    for (let r = 0; r < s.length; r++) {
      cnt[s[r]] += 1;
      if (!(cnt.a > 0 && cnt.b > 0 && cnt.c > 0)) {
        t('Need all three', `Window [${l}..${r}] is missing a letter.`, 6, arr('s', s, { ptr: { l, r }, win: [l, r], hi: rng(l, r, 'on') }), map('cnt', cnt), vars({ ans }));
      }
      while (cnt.a > 0 && cnt.b > 0 && cnt.c > 0) {
        const add = s.length - r;
        ans += add;
        t('Count extensions', `[${l}..${r}] has all three! Add ${s.length} − ${r} = ${add} → ans = ${ans}, then shrink \`l\`.`, 8, arr('s', s, { ptr: { l, r }, win: [l, r], hi: { ...rng(l, r, 'ok'), ...rng(r + 1, s.length - 1, 'on') } }), map('cnt', cnt), vars({ add, ans }));
        cnt[s[l]] -= 1;
        l += 1;
      }
    }
    t('Done', `Total valid substrings: ${ans}.`, 11, arr('s', s, { hi: all(s.length, 'ok') }), map('cnt', cnt), vars({ ans }));
  },
});

addA2Z({
  n: 1423, slug: 'maximum-points-you-can-obtain-from-cards',
  title: 'Maximum point you can obtain from cards', topic: SW, diff: 'Medium',
  ask: 'Take exactly k cards from the start or end of the row to maximize your total score.',
  input: 'cardPoints = [1, 2, 3, 4, 5, 6, 1], k = 3',
  idea: 'Start by taking all k cards from the left. Then trade the innermost left card for the next right card, one by one, keeping the best sum.',
  time: 'O(k)', space: 'O(1)',
  code: `
def maxScore(cards, k):
    left = sum(cards[:k])
    right = 0
    best = left
    n = len(cards)
    for i in range(k):
        left -= cards[k - 1 - i]
        right += cards[n - 1 - i]
        best = max(best, left + right)
    return best`,
  java: J`
public int maxScore(int[] cards, int k) { //@1
    int left = 0, right = 0, n = cards.length; //@3,5
    for (int i = 0; i < k; i++) left += cards[i]; //@2
    int best = left; //@4
    for (int i = 0; i < k; i++) { //@6
        left -= cards[k - 1 - i]; //@7
        right += cards[n - 1 - i]; //@8
        best = Math.max(best, left + right); //@9
    }
    return best; //@10
}`,
  easy: [
    [4, 'Take the first k cards as our starting score.'],
    [8, 'Each turn, drop one card from the inside of the left pick and take one from the right end.'],
    [10, 'Remember the highest combined score across all k + 1 splits.'],
  ],
  quiz: [
    { at: 2, q: 'We start with [1, 2, 3] (score 6). When we drop one left card, which card must leave?', o: ['1 (outer end)', '3 (inner end)'], a: 1, why: 'You can only keep a contiguous prefix from the left end, so the innermost card (3) leaves first.' },
    { at: 3, q: 'After trading 3 for the right card 1, score is 4. What is the next trade?', o: ['Drop 2, take 6', 'Drop 1, take 6'], a: 0, why: 'Now 2 is the innermost left card, and 6 is the next card from the right end.' },
  ],
  build: {
    in: () => [[1, 2, 3, 4, 5, 6, 1], 3],
    lines: [
      [2, 'Start by summing the first k cards from the left.', 'left holds the all-left split.'],
      [4, 'Initialize best with that starting split.', 'Even taking all k from the left is considered.'],
      [7, 'Drop the innermost card from the left selection.', 'Each step trades one left card for one right card.'],
      [9, 'Keep the best total across every split.', 'best tracks the maximum achievable score.'],
    ],
    traps: [
      [7, 'left -= cards[i];', 'left -= cards[i]', 'Dropping from index 0 leaves a hole instead of a valid prefix from the left end.'],
      [9, 'best = left + right;', 'best = left + right', 'Overwriting best loses better splits seen earlier and always returns the all-right score.'],
    ],
    view: { ptr: { cards: ['i'] } },
  },
  want: '12',
  more: [[[[2, 2, 2], 2], '4'], [[[9, 7, 7, 9, 7, 7, 9], 7], '55'], [[[1, 1000, 1], 1], '1'], [[[100, 40, 17, 9, 73, 75], 3], '248']],
  run(t) {
    const cards = [1, 2, 3, 4, 5, 6, 1], k = 3, n = cards.length;
    let left = cards.slice(0, k).reduce((a, b) => a + b, 0), right = 0, best = left;
    const paint = (lc, rc) => {
      const hi = all(n, 'dim');
      for (let x = 0; x < lc; x++) hi[x] = 'ok';
      for (let x = n - rc; x < n; x++) hi[x] = 'ok';
      return hi;
    };
    t('All from left', `Take ${k} cards from left: ${left}.`, 4, arr('cards', cards, { hi: paint(k, 0) }), vars({ left, right, total: left, best }));
    for (let i = 0; i < k; i++) {
      const drop = cards[k - 1 - i], take = cards[n - 1 - i];
      left -= drop;
      right += take;
      const total = left + right;
      best = Math.max(best, total);
      const hi = paint(k - 1 - i, i + 1);
      hi[k - 1 - i] = 'bad';
      hi[n - 1 - i] = 'on';
      t(`Trade ${drop} → ${take}`, `Drop left card ${drop}, take right card ${take}. Total = ${total}, best = ${best}.`, 9, arr('cards', cards, { hi }), vars({ left, right, total, best }));
    }
    t('Done', `Best score from ${k} cards is ${best}.`, 10, arr('cards', cards, { hi: paint(0, 3) }), vars({ best }));
  },
});

addA2Z({
  n: 340, slug: 'longest-substring-with-at-most-k-distinct-characters',
  title: 'Longest Substring with At Most K Distinct Characters', topic: SW, diff: 'Medium',
  ask: 'Find the length of the longest substring of s that contains at most k distinct characters.',
  input: 's = "eceba", k = 2',
  idea: 'Expand r and count characters in a map. Whenever len(cnt) > k, decrement s[l], delete it if its count hits 0, and slide l right.',
  time: 'O(n)', space: 'O(k)',
  code: `
def lengthOfLongestSubstringKDistinct(s, k):
    cnt = {}
    l = 0
    best = 0
    for r in range(len(s)):
        c = s[r]
        cnt[c] = cnt.get(c, 0) + 1
        while len(cnt) > k:
            cnt[s[l]] -= 1
            if cnt[s[l]] == 0:
                cnt.pop(s[l])
            l += 1
        best = max(best, r - l + 1)
    return best`,
  java: J`
public int lengthOfLongestSubstringKDistinct(String s, int k) { //@1
    Map<Character, Integer> cnt = new HashMap<>(); //@2
    int l = 0, best = 0; //@3,4
    for (int r = 0; r < s.length(); r++) { //@5
        char c = s.charAt(r); //@6
        cnt.put(c, cnt.getOrDefault(c, 0) + 1); //@7
        while (cnt.size() > k) { //@8
            char d = s.charAt(l);
            cnt.put(d, cnt.get(d) - 1); //@9
            if (cnt.get(d) == 0) cnt.remove(d); //@10,11
            l++; //@12
        }
        best = Math.max(best, r - l + 1); //@13
    }
    return best; //@14
}`,
  easy: [
    [4, 'Keep a frequency map for the current window [l..r].'],
    [12, 'While there are more than k distinct letters, shrink l and remove zero-count keys.'],
    [14, 'Update best with the valid window length.'],
  ],
  quiz: [
    { at: 4, q: 'Window "eceb" has 3 distinct letters and k = 2. Why must we delete "e" only when its count hits 0?', o: ['There is another "e" inside the window', 'Maps cannot hold 0', 'We always delete both'], a: 0, why: 'After sliding past index 0, "e" at index 2 is still in the window with count 1.' },
    { at: 5, q: 'If we left zero-count keys inside cnt, what would go wrong?', o: ['len(cnt) would stay too large and keep shrinking', 'It would run faster', 'Nothing'], a: 0, why: 'The map size is our distinct-letter count, so leaving 0s makes it think those letters are still present.' },
  ],
  build: {
    in: () => ['eceba', 2],
    lines: [
      [8, 'When does the window hold too many distinct letters?', 'Oversized windows trigger shrinking.'],
      [10, 'When should a letter be removed from the map?', 'Only letters that completely left the window are deleted.'],
      [11, 'Delete that zero-count letter from cnt.', 'len(cnt) now reflects the true distinct count.'],
      [12, 'Move the left pointer right.', 'The window shrinks until distinct ≤ k.'],
      [13, 'Record the best valid window length.', 'best holds the longest substring with at most k distinct letters.'],
    ],
    traps: [
      [8, 'while (cnt.size() >= k) {', 'while len(cnt) >= k:', 'Using >= throws away valid windows that have exactly k distinct characters.'],
      [11, 'cnt.put(d, 0);', 'cnt[s[l]] = 0', 'Setting the count to 0 keeps the key in the map, so len(cnt) never drops.'],
    ],
    view: { win: windowLR('s'), ptr: { s: ['l', 'r'] } },
  },
  want: '3',
  more: [[['aa', 1], '2'], [['aabbcc', 2], '4'], [['abc', 0], '0'], [['abaccc', 2], '4']],
  run(t) {
    const s = 'eceba', k = 2;
    const cnt = {};
    let l = 0, best = 0;
    t('Start', `Find the longest substring with at most ${k} distinct letters.`, 4, arr('s', s, { ptr: { l } }), map('cnt', cnt), vars({ k, best }));
    for (let r = 0; r < s.length; r++) {
      const c = s[r];
      cnt[c] = (cnt[c] || 0) + 1;
      let shrunk = false;
      while (Object.keys(cnt).length > k) {
        const d = s[l];
        cnt[d] -= 1;
        if (cnt[d] === 0) delete cnt[d];
        l += 1;
        shrunk = true;
      }
      best = Math.max(best, r - l + 1);
      t(shrunk ? 'Shrink to k distinct' : 'Expand window', shrunk ? `Exceeded ${k} distinct letters, slid \`l\` to ${l}. Now [${l}..${r}], best = ${best}.` : `Window [${l}..${r}] has ${Object.keys(cnt).length} distinct ≤ ${k}. Best = ${best}.`, shrunk ? 12 : 13, arr('s', s, { ptr: { l, r }, win: [l, r], hi: rng(l, r, shrunk ? 'on' : 'ok') }), map('cnt', cnt), vars({ k, distinct: Object.keys(cnt).length, best }));
    }
    t('Done', `Longest substring with at most ${k} distinct letters: ${best}.`, 14, arr('s', s, { win: [0, 2], hi: rng(0, 2, 'ok') }), map('cnt', cnt), vars({ best }));
  },
});

addA2Z({
  n: 76, slug: 'minimum-window-substring',
  title: 'Minimum Window Substring', topic: SW, diff: 'Hard',
  ask: 'Find the shortest substring of s that contains every character of t (including duplicates). Return "" if none exists.',
  input: 's = "ADOBECODEBANC", t = "ABC"',
  idea: 'Count required letters in need. Expand r until every distinct letter meets its target (formed == goal), then greedily shrink l to tighten the window.',
  time: 'O(|s| + |t|)', space: 'O(|s| + |t|)',
  code: `
def minWindow(s, t):
    if not t:
        return ""
    need = Counter(t)
    have = {}
    formed = 0
    goal = len(need)
    l = 0
    best = [inf, 0, 0]
    for r in range(len(s)):
        c = s[r]
        have[c] = have.get(c, 0) + 1
        if c in need and have[c] == need[c]:
            formed += 1
        while formed == goal:
            if r - l + 1 < best[0]:
                best = [r - l + 1, l, r]
            d = s[l]
            have[d] -= 1
            if d in need and have[d] < need[d]:
                formed -= 1
            l += 1
    if best[0] == inf:
        return ""
    return s[best[1]:best[2] + 1]`,
  java: J`
public String minWindow(String s, String t) { //@1
    if (t.isEmpty()) return ""; //@2,3
    Map<Character, Integer> need = new HashMap<>(), have = new HashMap<>(); //@4,5
    for (char c : t.toCharArray()) need.put(c, need.getOrDefault(c, 0) + 1); //@4
    int formed = 0, goal = need.size(), l = 0; //@6,7,8
    int[] best = {Integer.MAX_VALUE, 0, 0}; //@9
    for (int r = 0; r < s.length(); r++) { //@10
        char c = s.charAt(r); //@11
        have.put(c, have.getOrDefault(c, 0) + 1); //@12
        if (need.containsKey(c) && have.get(c).equals(need.get(c))) formed++; //@13,14
        while (formed == goal) { //@15
            if (r - l + 1 < best[0]) best = new int[]{r - l + 1, l, r}; //@16,17
            char d = s.charAt(l); //@18
            have.put(d, have.get(d) - 1); //@19
            if (need.containsKey(d) && have.get(d) < need.get(d)) formed--; //@20,21
            l++; //@22
        }
    }
    return best[0] == Integer.MAX_VALUE ? "" : s.substring(best[1], best[2] + 1); //@23,24,25
}`,
  easy: [
    [9, 'Build a need map from t and track how many unique letters are satisfied (formed).'],
    [14, 'Grow r. When a needed letter reaches its exact required count, increment formed.'],
    [22, 'While formed == goal, record a shorter window and shrink l until a letter falls short.'],
    [25, 'Return the shortest saved window, or "" if none was found.'],
  ],
  quiz: [
    { at: 2, q: 'We need "A":1, "B":1, "C":1. Why check have[c] == need[c] instead of >=?', o: ['So extra copies of "A" do not inflate formed', 'To ignore "A"', 'Maps only compare with =='], a: 0, why: 'formed counts how many distinct characters have met their requirement, so each character should trigger it once.' },
    { at: 4, q: 'When shrinking l, why can we keep going if we drop an extra copy of "A" (count 2 → 1)?', o: ['We still have enough "A"s for t', '"A" is not needed', 'l stops automatically'], a: 0, why: 'formed only drops when have[d] falls strictly below need[d].' },
  ],
  build: {
    in: () => ['ADOBECODEBANC', 'ABC'],
    lines: [
      [13, 'When does a newly added character satisfy one required letter?', 'Exact match increments formed once per distinct letter.'],
      [15, 'When can we try shrinking the window from the left?', 'Valid windows are now tightened greedily.'],
      [19, 'Decrement the count of the leaving letter d.', 'have reflects the shrunken window.'],
      [20, 'When does removing d break the window?', 'formed drops only when a required letter falls below need[d].'],
      [25, 'Slice out the shortest window we recorded.', 'The answer string is returned.'],
    ],
    traps: [
      [13, 'if (need.containsKey(c) && have.get(c) >= need.get(c))', 'if c in need and have[c] >= need[c]:', 'Duplicate copies of a letter increment formed multiple times, causing false matches.'],
      [20, 'if (need.containsKey(d) && have.get(d) <= need.get(d))', 'if d in need and have[d] <= need[d]:', 'Extra copies still satisfy t; using <= drops formed too early.'],
    ],
    view: { win: windowLR('s'), ptr: { s: ['l', 'r'] } },
  },
  want: '"BANC"',
  more: [[['a', 'a'], '"a"'], [['a', 'aa'], '""'], [['AAABBC', 'ABC'], '"ABBC"'], [['bbaa', 'aba'], '"baa"']],
  run(t) {
    const s = 'ADOBECODEBANC', target = 'ABC';
    const need = { A: 1, B: 1, C: 1 }, have = {};
    let formed = 0, goal = 3, l = 0, bestLen = Infinity, bl = 0, br = 0;
    t('Need map', `Want window containing all of "${target}".`, 9, arr('s', s, { ptr: { l } }), map('need', need), vars({ formed, goal }));
    for (let r = 0; r < s.length; r++) {
      const c = s[r];
      have[c] = (have[c] || 0) + 1;
      if (c in need && have[c] === need[c]) formed++;
      if (formed < goal) {
        t(`Add "${c}"`, `Window [${l}..${r}] has ${formed}/${goal} required letters.`, 14, arr('s', s, { ptr: { l, r }, win: [l, r], hi: rng(l, r, 'on') }), map('have', have), vars({ formed, goal }));
      }
      while (formed === goal) {
        const len = r - l + 1;
        if (len < bestLen) { bestLen = len; bl = l; br = r; }
        t('Valid — shrink', `[${l}..${r}] = "${s.slice(l, r + 1)}" (len ${len}). Best = "${s.slice(bl, br + 1)}". Drop "${s[l]}".`, 17, arr('s', s, { ptr: { l, r }, win: [l, r], hi: { ...rng(l, r, 'ok'), [l]: 'bad' } }), map('have', have), vars({ formed, goal, best: s.slice(bl, br + 1) }));
        const d = s[l];
        have[d] -= 1;
        if (d in need && have[d] < need[d]) formed--;
        l++;
      }
    }
    t('Done', `Minimum window substring is "${s.slice(bl, br + 1)}".`, 25, arr('s', s, { win: [bl, br], hi: rng(bl, br, 'ok') }), vars({ answer: s.slice(bl, br + 1) }));
  },
});

addA2Z({
  n: 727, slug: 'minimum-window-subsequence',
  title: 'Minimum Window Subsequence', topic: SW, diff: 'Hard',
  ask: 'Find the shortest substring of s1 that contains s2 as a subsequence (same order, not necessarily contiguous).',
  input: 's1 = "abcdebdde", s2 = "bde"',
  idea: 'Match s2 greedily forward to find an ending index end. Then walk backward from end to pull the start as far right as possible, record the window, and restart at start + 1.',
  time: 'O(n · m)', space: 'O(1)',
  code: `
def minWindowSubseq(s1, s2):
    n = len(s1)
    m = len(s2)
    i = 0
    best = ""
    while i < n:
        j = 0
        while i < n:
            if s1[i] == s2[j]:
                j += 1
                if j == m:
                    break
            i += 1
        if j < m:
            break
        end = i
        j = m - 1
        while j >= 0:
            if s1[i] == s2[j]:
                j -= 1
            i -= 1
        i += 1
        if best == "" or end - i + 1 < len(best):
            best = s1[i:end + 1]
        i += 1
    return best`,
  java: J`
public String minWindowSubseq(String s1, String s2) { //@1
    int n = s1.length(), m = s2.length(), i = 0; //@2,3,4
    String best = ""; //@5
    while (i < n) { //@6
        int j = 0; //@7
        while (i < n) { //@8
            if (s1.charAt(i) == s2.charAt(j)) { //@9
                j++; //@10
                if (j == m) break; //@11,12
            }
            i++; //@13
        }
        if (j < m) break; //@14,15
        int end = i; //@16
        j = m - 1; //@17
        while (j >= 0) { //@18
            if (s1.charAt(i) == s2.charAt(j)) j--; //@19,20
            i--; //@21
        }
        i++; //@22
        if (best.isEmpty() || end - i + 1 < best.length()) { //@23
            best = s1.substring(i, end + 1); //@24
        }
        i++; //@25
    }
    return best; //@26
}`,
  easy: [
    [13, 'Scan forward to match all letters of s2 in order, ending at index end.'],
    [22, 'Walk backward from end matching s2 in reverse to get the latest possible start.'],
    [26, 'Save the window if it is shorter, then restart at start + 1 to catch overlaps.'],
  ],
  quiz: [
    { at: 2, q: 'After matching "bde" forward ending at index 4 ("e"), why do we walk backward?', o: ['To tighten the start as close to index 4 as possible', 'To reverse the string', 'To sort letters'], a: 0, why: 'Walking backward skips any earlier extra matches and finds the shortest window ending at end.' },
    { at: 4, q: 'Why restart the next search at start + 1 instead of end + 1?', o: ['A shorter valid window could start inside the old one', 'It prevents infinite loops', 'It saves memory'], a: 0, why: 'An overlapping subsequence might begin after start and end just past end.' },
  ],
  build: {
    in: () => ['abcdebdde', 'bde'],
    lines: [
      [16, 'Save the ending index where the forward pass finished.', 'end marks the right edge of this candidate window.'],
      [18, 'Walk backward until every character of s2 is matched in reverse.', 'Backward shrinking pulls the start index as far right as possible.'],
      [22, 'The last step moved i one spot before the match. Fix it.', 'i now sits on the exact start of the candidate window.'],
      [23, 'Update best if none was saved yet or this window is shorter.', 'Only strictly shorter windows replace best.'],
      [25, 'Advance past start so the next search can catch overlapping windows.', 'The loop continues safely without missing shorter matches.'],
    ],
    traps: [
      [23, 'if (end - i + 1 < best.length()) {', 'if end - i + 1 < len(best):', 'best starts empty with length 0, so no window can ever be shorter than 0.'],
      [25, 'i = end + 1;', 'i = end + 1', 'Jumping past end skips shorter overlapping windows that start between start + 1 and end.'],
    ],
    view: { ptr: { s1: ['i'], s2: ['j'] } },
  },
  want: '"bcde"',
  more: [[['axbacbc', 'abc'], '"acbc"'], [['aabb', 'ab'], '"ab"'], [['abcde', 'z'], '""'], [['jmeqksfrsdc', 'k'], '"k"']],
  run(t) {
    const s1 = 'abcdebdde', s2 = 'bde';
    const n = s1.length, m = s2.length;
    let i = 0, best = '', bl = -1, br = -1;
    t('Start', `Find the shortest substring containing "${s2}" in order.`, 5, arr('s1', s1, { ptr: { i } }), arr('s2', s2, { ptr: { j: 0 } }), vars({ best: '""' }));
    while (i < n) {
      let j = 0;
      while (i < n) {
        if (s1[i] === s2[j]) { j++; if (j === m) break; }
        i++;
      }
      if (j < m) {
        t('No more matches', 'Reached the end of s1 without matching all of s2.', 15, arr('s1', s1, { win: bl >= 0 ? [bl, br] : undefined, hi: bl >= 0 ? rng(bl, br, 'ok') : {} }), arr('s2', s2), vars({ best: `"${best}"` }));
        break;
      }
      const end = i;
      t('Forward match', `Matched "${s2}" ending at index ${end}. Now shrink backward.`, 16, arr('s1', s1, { ptr: { end }, hi: { [end]: 'on' } }), arr('s2', s2, { ptr: { j: m - 1 } }), vars({ end, best: `"${best}"` }));
      j = m - 1;
      while (j >= 0) {
        if (s1[i] === s2[j]) j--;
        i--;
      }
      i++;
      const win = s1.slice(i, end + 1);
      if (best === '' || win.length < best.length) { best = win; bl = i; br = end; }
      t('Backward shrink', `Tightened to [${i}..${end}] = "${win}" (len ${win.length}). Best = "${best}". Restart at ${i + 1}.`, 24, arr('s1', s1, { ptr: { i, end }, win: [i, end], hi: rng(i, end, win === best ? 'ok' : 'on') }), arr('s2', s2), vars({ win: `"${win}"`, best: `"${best}"` }));
      i++;
    }
    t('Done', `Minimum window subsequence is "${best}".`, 26, arr('s1', s1, { win: [bl, br], hi: rng(bl, br, 'ok') }), arr('s2', s2), vars({ answer: `"${best}"` }));
  },
});

// ---------- Step 12 : Greedy Algorithms [Easy, Medium/Hard] ----------

addA2Z({
  n: 455, slug: 'assign-cookies',
  title: 'Assign Cookies', topic: GR, diff: 'Easy',
  ask: 'Each child i needs a cookie of size at least g[i]. Each cookie s[j] goes to at most one child. Maximize content children.',
  input: 'g = [1, 2, 3], s = [1, 1, 2]',
  idea: 'Sort both lists. Give the smallest cookie that satisfies the least greedy child, so bigger cookies stay saved for greedier children.',
  time: 'O(n log n + m log m)', space: 'O(1)',
  code: `
def findContentChildren(g, s):
    g.sort()
    s.sort()
    i = 0
    j = 0
    while i < len(g) and j < len(s):
        if s[j] >= g[i]:
            i += 1
        j += 1
    return i`,
  java: J`
public int findContentChildren(int[] g, int[] s) { //@1
    Arrays.sort(g); //@2
    Arrays.sort(s); //@3
    int i = 0, j = 0; //@4,5
    while (i < g.length && j < s.length) { //@6
        if (s[j] >= g[i]) i++; //@7,8
        j++; //@9
    }
    return i; //@10
}`,
  easy: [
    [3, 'Sort both greed factors and cookie sizes from smallest to largest.'],
    [9, 'If the current cookie satisfies the current child, assign it and move both pointers. Otherwise skip the too-small cookie.'],
    [10, 'The child pointer i counts how many children got a cookie.'],
  ],
  quiz: [
    { at: 3, q: 'Child 1 needs size 2, and cookie 1 has size 1. What should we do?', o: ['Give it anyway', 'Skip cookie 1 and try the next bigger cookie'], a: 1, why: 'Cookie 1 cannot satisfy child 1 or any greedier child, so discarding it loses nothing.' },
    { at: 4, q: 'Why not give the biggest cookie to the least greedy child?', o: ['It wastes a big cookie that a greedier child might need', 'Big cookies are forbidden', 'It takes longer'], a: 0, why: 'Matching smallest with smallest saves larger cookies for harder-to-satisfy children.' },
  ],
  build: {
    in: () => [[1, 2, 3], [1, 1, 2]],
    lines: [
      [2, 'Order the children from least greedy to most greedy.', 'Sorting lets us match smallest to smallest.'],
      [6, 'Keep going while both lists still have items left.', 'The loop stops as soon as either children or cookies run out.'],
      [7, 'When can cookie j satisfy child i?', 'Only big-enough cookies advance the child pointer.'],
      [9, 'Move to the next cookie either way.', 'Each cookie is tested once and never reused.'],
    ],
    traps: [
      [6, 'while (i < g.length || j < s.length) {', 'while i < len(g) or j < len(s):', 'Using or keeps running after one array ends and indexes out of bounds.'],
      [7, 'if (s[j] > g[i])', 'if s[j] > g[i]:', 'A cookie whose size equals greed is enough. Using > rejects exact matches.'],
    ],
    view: { skin: { s: 'candy' }, ptr: { g: ['i'], s: ['j'] } },
  },
  want: '2',
  more: [[[[1, 2], [1, 2, 3]], '2'], [[[1, 2, 3], [1, 1]], '1'], [[[10, 9, 8, 7], [5, 6, 7, 8]], '2']],
  run(t) {
    const g = [1, 2, 3], s = [1, 1, 2];
    let i = 0, j = 0;
    const ghi = {}, shi = {};
    t('Sorted', 'Match the smallest cookie that satisfies the least greedy child.', 5, arr('g', g, { ptr: { i } }), arr('s', s, { skin: 'candy', ptr: { j } }), vars({ satisfied: i }));
    while (i < g.length && j < s.length) {
      if (s[j] >= g[i]) {
        ghi[i] = 'ok'; shi[j] = 'ok';
        t('Match!', `Cookie ${s[j]} ≥ greed ${g[i]}. Child ${i} is happy!`, 8, arr('g', g, { ptr: { i }, hi: { ...ghi } }), arr('s', s, { skin: 'candy', ptr: { j }, hi: { ...shi } }), vars({ satisfied: i + 1 }));
        i++;
      } else {
        shi[j] = 'dim';
        t('Too small', `Cookie ${s[j]} < greed ${g[i]}. Skip this cookie.`, 9, arr('g', g, { ptr: { i }, hi: { ...ghi, [i]: 'on' } }), arr('s', s, { skin: 'candy', ptr: { j }, hi: { ...shi, [j]: 'bad' } }), vars({ satisfied: i }));
      }
      j++;
    }
    t('Done', `${i} children satisfied.`, 10, arr('g', g, { hi: ghi }), arr('s', s, { skin: 'candy', hi: shi }), vars({ answer: i }));
  },
});

addA2Z({
  n: 860, slug: 'lemonade-change',
  title: 'Lemonade Change', topic: GR, diff: 'Easy',
  ask: 'Each lemonade costs $5. Customers pay with $5, $10, or $20 bills in order. Can you give correct change to everyone?',
  input: 'bills = [5, 5, 5, 10, 20]',
  idea: 'Track your $5 and $10 bills. For a $20 bill, greedily hand back $10 + $5 before using three $5s, because $5 bills are more flexible.',
  time: 'O(n)', space: 'O(1)',
  code: `
def lemonadeChange(bills):
    five = 0
    ten = 0
    for b in bills:
        if b == 5:
            five += 1
        elif b == 10:
            if five == 0:
                return False
            five -= 1
            ten += 1
        else:
            if ten > 0 and five > 0:
                ten -= 1
                five -= 1
            elif five >= 3:
                five -= 3
            else:
                return False
    return True`,
  java: J`
public boolean lemonadeChange(int[] bills) { //@1
    int five = 0, ten = 0; //@2,3
    for (int b : bills) { //@4
        if (b == 5) five++; //@5,6
        else if (b == 10) { //@7
            if (five == 0) return false; //@8,9
            five--; //@10
            ten++; //@11
        } else { //@12
            if (ten > 0 && five > 0) { //@13
                ten--; //@14
                five--; //@15
            } else if (five >= 3) { //@16
                five -= 3; //@17
            } else { //@18
                return false; //@19
            }
        }
    }
    return true; //@20
}`,
  easy: [
    [3, 'Keep counts of $5 and $10 bills in the register ($20s are never given back as change).'],
    [11, 'A $5 just adds a five. A $10 requires one $5 back.'],
    [19, 'A $20 prefers giving $10 + $5 first, saving $5s; otherwise give three $5s or fail.'],
  ],
  quiz: [
    { at: 5, q: 'You hold one $5 and one $10 when a $20 arrives. What change do you give?', o: ['$10 + $5', 'Three $5s', 'Fail'], a: 0, why: '10 + 5 = 15 change, and spending the $10 first saves your flexible $5 bills.' },
    { at: 2, q: 'Why do we not need to count $20 bills?', o: ['$20 bills can never be used as change for a $5 lemonade', 'They are rare', 'We burn them'], a: 0, why: 'The largest change ever owed is $15, so a $20 bill is useless for making change.' },
  ],
  build: {
    in: () => [[5, 5, 5, 10, 20]],
    lines: [
      [8, 'When can we not make change for a $10 bill?', 'Missing a $5 stops us immediately with False.'],
      [10, 'Hand one $5 back as change for the $10.', 'five drops by 1 and ten grows by 1.'],
      [13, 'Which change should we prefer for a $20 bill?', 'Giving $10 + $5 preserves flexible $5 bills.'],
      [16, 'If we cannot give $10 + $5, what is the backup for $20?', 'Three $5 bills also make $15 change.'],
    ],
    traps: [
      [13, 'if (ten > 0 || five > 0) {', 'if ten > 0 or five > 0:', 'Both a $10 and a $5 are needed to give $10 + $5 change; using or lets counts go negative.'],
      [16, '} else if (five >= 2) {', 'elif five >= 2:', 'Two $5 bills only give $10 change, short of the $15 owed for a $20 bill.'],
    ],
    view: { skin: { bills: 'coin' } },
  },
  want: 'True',
  more: [[[[5, 5, 10, 10, 20]], 'False'], [[[5, 5, 5, 5, 10, 20, 10]], 'True'], [[[10, 10]], 'False'], [[[5, 5, 20]], 'False']],
  run(t) {
    const bills = [5, 5, 5, 10, 20];
    let five = 0, ten = 0;
    const hi = {};
    t('Empty register', 'Start with no $5 or $10 bills.', 3, arr('bills', bills, { skin: 'coin' }), vars({ five, ten }));
    for (let i = 0; i < bills.length; i++) {
      const b = bills[i];
      hi[i] = 'ok';
      if (b === 5) {
        five++;
        t('$5 bill', 'No change needed. Add a $5.', 6, arr('bills', bills, { skin: 'coin', ptr: { i }, hi: { ...hi } }), vars({ five, ten }));
      } else if (b === 10) {
        five--; ten++;
        t('$10 bill', 'Give one $5 back, keep the $10.', 11, arr('bills', bills, { skin: 'coin', ptr: { i }, hi: { ...hi } }), vars({ five, ten }));
      } else {
        if (ten > 0 && five > 0) { ten--; five--; t('$20 bill', 'Give $10 + $5 back (saves $5 bills).', 15, arr('bills', bills, { skin: 'coin', ptr: { i }, hi: { ...hi } }), vars({ five, ten })); }
        else { five -= 3; t('$20 bill', 'No $10 available, give three $5s back.', 17, arr('bills', bills, { skin: 'coin', ptr: { i }, hi: { ...hi } }), vars({ five, ten })); }
      }
    }
    t('All served', 'Every customer got exact change. Answer: True.', 20, arr('bills', bills, { skin: 'coin', hi }), vars({ five, ten, answer: 'True' }));
  },
});

addA2Z({
  n: 678, slug: 'valid-parenthesis-string',
  title: 'Valid Paranthesis Checker', topic: GR, diff: 'Medium',
  ask: 'Each "*" may act as "(", ")", or empty "". Return True if the string can be balanced.',
  input: 's = "(*))"',
  idea: 'Track the range [lo, hi] of possible open "(" counts. lo is the smallest count (clamped at 0), hi is the largest. If hi < 0, fail early; at the end, 0 must be in range (lo == 0).',
  time: 'O(n)', space: 'O(1)',
  code: `
def checkValidString(s):
    lo = 0
    hi = 0
    for c in s:
        if c == "(":
            lo += 1
            hi += 1
        elif c == ")":
            lo -= 1
            hi -= 1
        else:
            lo -= 1
            hi += 1
        if hi < 0:
            return False
        if lo < 0:
            lo = 0
    return lo == 0`,
  java: J`
public boolean checkValidString(String s) { //@1
    int lo = 0, hi = 0; //@2,3
    for (char c : s.toCharArray()) { //@4
        if (c == '(') { //@5
            lo++; //@6
            hi++; //@7
        } else if (c == ')') { //@8
            lo--; //@9
            hi--; //@10
        } else { //@11
            lo--; //@12
            hi++; //@13
        }
        if (hi < 0) return false; //@14,15
        if (lo < 0) lo = 0; //@16,17
    }
    return lo == 0; //@18
}`,
  easy: [
    [3, 'Track the range [lo..hi] of how many open "(" could be unmatched right now.'],
    [13, '"(" shifts both up, ")" shifts both down, and "*" widens the range by 1 on both sides.'],
    [17, 'If even the max count hi drops below 0, fail. Clamp lo at 0 since we cannot have negative opens.'],
    [18, 'Valid if 0 is reachable at the end (lo == 0).'],
  ],
  quiz: [
    { at: 3, q: 'At "(*", lo = 0 and hi = 2. Why is the range [0, 2]?', o: ['"*" can act as ")", "", or "("', 'There are two stars', 'The string is invalid'], a: 0, why: 'With 1 open "(", the "*" can leave 0, 1, or 2 opens.' },
    { at: 4, q: 'After reading "(*)", why do we clamp lo from −1 back to 0?', o: ['An unmatched prefix cannot have negative opens; we just choose "*" as "" instead', 'To reset the loop', 'To count stars'], a: 0, why: 'If a choice would go below 0, we discard that invalid branch and keep the valid counts starting at 0.' },
  ],
  build: {
    in: () => ['(*))'],
    lines: [
      [6, 'An opening "(" raises the minimum open count.', 'lo moves up whenever "(" is forced open.'],
      [12, 'A "*" can act as ")", lowering the minimum open count.', 'lo stretches downward to cover using "*" as ")".'],
      [14, 'When is the string definitely impossible already?', 'Even treating every "*" as "(" failed to stay non-negative.'],
      [18, 'What must be true after reading the whole string?', 'Zero open parentheses must be achievable.'],
    ],
    traps: [
      [14, 'if (lo < 0) return false;', 'if lo < 0:', 'lo dipping below 0 just means one choice of "*" failed; hi tells us whether any valid choice survives.'],
      [18, 'return hi == 0;', 'return hi == 0', 'Checking hi == 0 forces every "*" to become "(", rejecting valid strings like "(*)".'],
    ],
  },
  want: 'True',
  more: [[['()'], 'True'], [['(*)'], 'True'], [['(*)))'], 'False'], [['((*)'], 'True'], [['(((*'], 'False'], [[')('], 'False']],
  run(t) {
    const s = '(*))';
    let lo = 0, hi = 0;
    t('Start', 'Track possible open "(" count range [lo..hi].', 3, arr('s', s), vars({ lo, hi }));
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (c === '(') { lo++; hi++; }
      else if (c === ')') { lo--; hi--; }
      else { lo--; hi++; }
      const clamped = lo < 0;
      if (clamped) lo = 0;
      const line = c === '(' ? 6 : c === ')' ? 9 : 13;
      t(`Read "${c}"`, clamped ? `Range dipped below 0, clamped lo → 0. Range is now [${lo}..${hi}].` : `Range of open "(" is now [${lo}..${hi}].`, clamped ? 17 : line, arr('s', s, { ptr: { i }, hi: { ...rng(0, i - 1, 'ok'), [i]: 'on' } }), vars({ c, lo, hi }));
    }
    t('Done', `lo = ${lo}, so 0 open parentheses is reachable. Answer: True.`, 18, arr('s', s, { hi: all(s.length, 'ok') }), vars({ lo, hi, answer: 'True' }));
  },
});

addA2Z({
  n: 55, slug: 'jump-game',
  title: 'Jump Game', topic: GR, diff: 'Medium',
  ask: 'Each nums[i] is your max jump length from index i. Return True if you can reach the last index.',
  input: 'nums = [2, 3, 1, 1, 4]',
  idea: 'Keep one number: far, the farthest index reachable so far. If i ever passes far, you are stuck. Otherwise update far = max(far, i + nums[i]).',
  time: 'O(n)', space: 'O(1)',
  code: `
def canJump(nums):
    far = 0
    for i in range(len(nums)):
        if i > far:
            return False
        far = max(far, i + nums[i])
    return True`,
  java: J`
public boolean canJump(int[] nums) { //@1
    int far = 0; //@2
    for (int i = 0; i < nums.length; i++) { //@3
        if (i > far) return false; //@4,5
        far = Math.max(far, i + nums[i]); //@6
    }
    return true; //@7
}`,
  easy: [
    [2, 'Track far: the furthest index you can reach right now.'],
    [6, 'If the current index i is beyond far, return False. Otherwise stretch far to max(far, i + nums[i]).'],
    [7, 'If the loop finishes without getting stuck, you can reach the end.'],
  ],
  quiz: [
    { at: 2, q: 'At index 0 with value 2, what is the farthest index we can reach?', o: ['2', '3', '1'], a: 0, why: '0 + 2 = 2, so indices 0, 1, and 2 are reachable.' },
    { at: 3, q: 'At index 1 with value 3, what does far become?', o: ['3', '4', '2'], a: 1, why: '1 + 3 = 4, which already reaches the last index.' },
  ],
  build: {
    in: () => [[2, 3, 1, 1, 4]],
    lines: [
      [2, 'Before standing anywhere, what is the farthest reachable index?', 'We start at index 0, so far starts at 0.'],
      [4, 'When have we reached an unreachable spot?', 'If i passes far, we return False right away.'],
      [6, 'Stretch far using the jump allowed from index i.', 'far always tracks our furthest reachable index.'],
      [7, 'We walked all the way to the end without getting stuck.', 'Return True.'],
    ],
    traps: [
      [4, 'if (i >= far) return false;', 'if i >= far:', 'At i = 0, far is 0 too, so >= immediately fails before taking the first jump.'],
      [6, 'far = Math.max(far, nums[i]);', 'far = max(far, nums[i])', 'A jump of length nums[i] from index i lands at i + nums[i], not nums[i].'],
    ],
    view: { skin: { nums: 'hill' } },
  },
  want: 'True',
  more: [[[[3, 2, 1, 0, 4]], 'False'], [[[0]], 'True'], [[[2, 0, 0]], 'True'], [[[1, 0, 1]], 'False']],
  run(t) {
    const nums = [2, 3, 1, 1, 4];
    let far = 0;
    t('Start', 'Stand at index 0. Track the farthest reachable index `far`.', 2, arr('nums', nums, { skin: 'hill', ptr: { i: 0 }, win: [0, 0], hi: { 0: 'on' } }), vars({ far }));
    for (let i = 0; i < nums.length; i++) {
      const reach = i + nums[i];
      const nextFar = Math.max(far, reach);
      const hi = rng(0, Math.min(nextFar, nums.length - 1), 'ok');
      hi[i] = 'on';
      far = nextFar;
      t(`Index ${i}`, `From ${i}, jump up to ${nums[i]} → reach ${reach}. far = ${far}.`, 6, arr('nums', nums, { skin: 'hill', ptr: { i }, win: [0, Math.min(far, nums.length - 1)], hi }), vars({ i, jump: nums[i], far }));
    }
    t('Reached end', `far = ${far} ≥ ${nums.length - 1}. Answer: True.`, 7, arr('nums', nums, { skin: 'hill', hi: all(nums.length, 'ok') }), vars({ far, answer: 'True' }));
  },
});

addA2Z({
  n: 45, slug: 'jump-game-ii',
  title: 'Jump Game 2', topic: GR, diff: 'Medium',
  ask: 'Return the minimum number of jumps needed to reach the last index.',
  input: 'nums = [2, 3, 1, 1, 4]',
  idea: 'Think of each jump as a BFS layer [..end]. While scanning the current layer, compute far (the end of the next layer). When i reaches end, commit a jump and set end = far.',
  time: 'O(n)', space: 'O(1)',
  code: `
def jump(nums):
    jumps = 0
    end = 0
    far = 0
    for i in range(len(nums) - 1):
        far = max(far, i + nums[i])
        if i == end:
            jumps += 1
            end = far
    return jumps`,
  java: J`
public int jump(int[] nums) { //@1
    int jumps = 0, end = 0, far = 0; //@2,3,4
    for (int i = 0; i < nums.length - 1; i++) { //@5
        far = Math.max(far, i + nums[i]); //@6
        if (i == end) { //@7
            jumps++; //@8
            end = far; //@9
        }
    }
    return jumps; //@10
}`,
  easy: [
    [4, 'Track jumps taken, end of the current jump’s reach, and far for the next jump.'],
    [9, 'Scan up to the second-to-last index. Stretch far; whenever you hit end, take one jump and move end to far.'],
    [10, 'Return the total jumps taken.'],
  ],
  quiz: [
    { at: 2, q: 'Why does the loop stop at len(nums) − 1 instead of len(nums)?', o: ['Once you reach the last index, you do not need another jump', 'The last index is always 0', 'To save one step'], a: 0, why: 'If end lands on the last index, continuing to i == end would wrongly add one extra jump.' },
    { at: 4, q: 'At i = 2 (end of jump 1’s range), far is 4. What happens?', o: ['Take jump 2 and set end = 4', 'Return 1', 'Reset far to 0'], a: 0, why: 'Every index reachable in 1 jump has been scanned, so jump 2 reaches up to index 4.' },
  ],
  build: {
    in: () => [[2, 3, 1, 1, 4]],
    lines: [
      [5, 'Stop the loop before the last index.', 'We never take a jump starting from the goal itself.'],
      [6, 'Track the farthest spot reachable from anywhere in this layer.', 'far records the best boundary for the next jump.'],
      [7, 'When must we commit to taking another jump?', 'Reaching the edge of the current layer triggers the next jump.'],
      [9, 'Advance the current layer boundary to far.', 'The next jump covers everything up to far.'],
    ],
    traps: [
      [5, 'for (int i = 0; i < nums.length; i++) {', 'for i in range(len(nums)):', 'Looping onto the last index triggers an extra jump when end lands right on the finish.'],
      [6, 'far = i + nums[i];', 'far = i + nums[i]', 'Overwriting far ignores longer jumps available from earlier indices in the same layer.'],
    ],
    view: { skin: { nums: 'hill' } },
  },
  want: '2',
  more: [[[[2, 3, 0, 1, 4]], '2'], [[[1, 1, 1, 1]], '3'], [[[0]], '0'], [[[1, 2, 3]], '2']],
  run(t) {
    const nums = [2, 3, 1, 1, 4];
    let jumps = 0, end = 0, far = 0;
    t('Start', 'Current jump ends at index 0.', 4, arr('nums', nums, { skin: 'hill', ptr: { i: 0 }, win: [0, 0], hi: { 0: 'on' } }), vars({ jumps, end, far }));
    for (let i = 0; i < nums.length - 1; i++) {
      far = Math.max(far, i + nums[i]);
      const jumped = i === end;
      if (jumped) { jumps++; end = far; }
      const hi = rng(0, Math.min(end, nums.length - 1), 'ok');
      hi[i] = 'on';
      t(jumped ? `Jump #${jumps}` : 'Scan layer', jumped ? `Hit boundary! Commit jump #${jumps}, new end = ${end}.` : `Stretch far to ${far} within current layer [..${end}].`, jumped ? 9 : 6, arr('nums', nums, { skin: 'hill', ptr: { i }, win: [0, Math.min(end, nums.length - 1)], hi }), vars({ jumps, end, far }));
    }
    t('Done', `Minimum jumps to reach index ${nums.length - 1}: ${jumps}.`, 10, arr('nums', nums, { skin: 'hill', hi: all(nums.length, 'ok') }), vars({ jumps }));
  },
});

addA2Z({
  n: 135, slug: 'candy',
  title: 'Candy', topic: GR, diff: 'Hard',
  ask: 'Each child gets at least 1 candy. Higher-rated neighbors must get strictly more candies. Find the minimum total.',
  input: 'ratings = [1, 2, 4, 3, 2, 1]',
  idea: 'Start everyone with 1 candy. One left-to-right pass fixes rising slopes against left neighbors; one right-to-left pass fixes falling slopes using max so rising slopes never break.',
  time: 'O(n)', space: 'O(n)',
  code: `
def candy(ratings):
    n = len(ratings)
    candies = [1] * n
    for i in range(1, n):
        if ratings[i] > ratings[i - 1]:
            candies[i] = candies[i - 1] + 1
    for i in range(n - 2, -1, -1):
        if ratings[i] > ratings[i + 1]:
            candies[i] = max(candies[i], candies[i + 1] + 1)
    return sum(candies)`,
  java: J`
public int candy(int[] ratings) { //@1
    int n = ratings.length; //@2
    int[] candies = new int[n]; //@3
    Arrays.fill(candies, 1); //@3
    for (int i = 1; i < n; i++) { //@4
        if (ratings[i] > ratings[i - 1]) { //@5
            candies[i] = candies[i - 1] + 1; //@6
        }
    }
    for (int i = n - 2; i >= 0; i--) { //@7
        if (ratings[i] > ratings[i + 1]) { //@8
            candies[i] = Math.max(candies[i], candies[i + 1] + 1); //@9
        }
    }
    int total = 0; //@10
    for (int c : candies) total += c; //@10
    return total; //@10
}`,
  easy: [
    [3, 'Give every child 1 candy to start.'],
    [6, 'Walk left to right: if a child beats their left neighbor, give them one more candy.'],
    [9, 'Walk right to left: if a child beats their right neighbor, raise them to max(current, right + 1).'],
    [10, 'Sum all candies.'],
  ],
  quiz: [
    { at: 7, q: 'After the left-to-right pass, index 2 (rating 4) has 3 candies, while index 3 (rating 3) just got bumped to 3. What must index 2 get?', o: ['3', '4', '2'], a: 1, why: 'max(3, 3 + 1) = 4, so index 2 beats both its left and right neighbors.' },
    { at: 4, q: 'Two adjacent children have the same rating [2, 2]. Must they get the same candies?', o: ['Yes', 'No, only strictly higher ratings need more'], a: 1, why: 'So a tied neighbor resets cleanly back to 1 candy.' },
  ],
  build: {
    in: () => [[1, 2, 4, 3, 2, 1]],
    lines: [
      [3, 'Give every child the minimum allowed starting amount.', 'Everyone starts with 1 candy.'],
      [5, 'In the left-to-right pass, when does child i need more than its left neighbor?', 'Strictly higher ratings on the right trigger an increase.'],
      [6, 'How many candies does child i get in the left-to-right pass?', 'All rising slopes now satisfy their left neighbor.'],
      [8, 'In the right-to-left pass, compare child i with which neighbor?', 'Falling slopes are now checked from the right.'],
      [9, 'Update child i without breaking the left-to-right requirement.', 'max keeps whichever neighbor constraint is taller.'],
    ],
    traps: [
      [5, 'if (ratings[i] >= ratings[i - 1]) {', 'if ratings[i] >= ratings[i - 1]:', 'Equal neighbors do not need more candies. Using >= wastes candies on ties.'],
      [9, 'candies[i] = candies[i + 1] + 1;', 'candies[i] = candies[i + 1] + 1', 'Overwriting without max can shrink a peak that needed more candy for its left slope.'],
    ],
    view: { skin: { candies: 'candy' }, ptr: { ratings: ['i'] } },
  },
  want: '13',
  more: [[[[1, 0, 2]], '5'], [[[1, 2, 2]], '4'], [[[1, 3, 2, 2, 1]], '7'], [[[1, 2, 3, 4, 2]], '11']],
  run(t) {
    const ratings = [1, 2, 4, 3, 2, 1];
    const n = ratings.length;
    const candies = Array(n).fill(1);
    t('Everyone gets 1', 'Start with 1 candy per child.', 3, arr('ratings', ratings), arr('candies', candies, { skin: 'candy' }), vars({ total: n }));
    for (let i = 1; i < n; i++) {
      if (ratings[i] > ratings[i - 1]) {
        candies[i] = candies[i - 1] + 1;
        t('Left → right pass', `rating[${i}] = ${ratings[i]} > ${ratings[i - 1]}. Give ${candies[i]} candies.`, 6, arr('ratings', ratings, { ptr: { i }, hi: { [i]: 'on', [i - 1]: 'ok' } }), arr('candies', candies, { skin: 'candy', ptr: { i }, hi: { [i]: 'ok' } }), vars({ total: candies.reduce((a, b) => a + b, 0) }));
      }
    }
    t('After left pass', 'Rising slopes are fixed. Now fix falling slopes right to left.', 7, arr('ratings', ratings), arr('candies', candies, { skin: 'candy', hi: all(n, 'on') }), vars({ total: candies.reduce((a, b) => a + b, 0) }));
    for (let i = n - 2; i >= 0; i--) {
      if (ratings[i] > ratings[i + 1]) {
        const prev = candies[i];
        candies[i] = Math.max(candies[i], candies[i + 1] + 1);
        t('Right → left pass', `rating[${i}] = ${ratings[i]} > ${ratings[i + 1]}. max(${prev}, ${candies[i + 1] + 1}) = ${candies[i]}.`, 9, arr('ratings', ratings, { ptr: { i }, hi: { [i]: 'on', [i + 1]: 'ok' } }), arr('candies', candies, { skin: 'candy', ptr: { i }, hi: { [i]: candies[i] > prev ? 'ok' : 'on' } }), vars({ total: candies.reduce((a, b) => a + b, 0) }));
      }
    }
    const total = candies.reduce((a, b) => a + b, 0);
    t('Minimum total', `All neighbors satisfied. Sum = ${total}.`, 10, arr('ratings', ratings, { hi: all(n, 'ok') }), arr('candies', candies, { skin: 'candy', hi: all(n, 'ok') }), vars({ total }));
  },
});

addA2Z({
  n: 57, slug: 'insert-interval',
  title: 'Insert Interval', topic: GR, diff: 'Medium',
  ask: 'Insert newInterval into a sorted list of non-overlapping intervals, merging any overlaps.',
  input: 'intervals = [[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], new = [4, 8]',
  idea: 'Three clean phases: copy intervals that end before new starts, merge all overlapping intervals into new, then copy the remaining intervals.',
  time: 'O(n)', space: 'O(n)',
  code: `
def insert(intervals, new):
    res = []
    i = 0
    n = len(intervals)
    while i < n and intervals[i][1] < new[0]:
        res.append(intervals[i])
        i += 1
    while i < n and intervals[i][0] <= new[1]:
        new[0] = min(new[0], intervals[i][0])
        new[1] = max(new[1], intervals[i][1])
        i += 1
    res.append(new)
    while i < n:
        res.append(intervals[i])
        i += 1
    return res`,
  java: J`
public int[][] insert(int[][] intervals, int[] nw) { //@1
    List<int[]> res = new ArrayList<>(); //@2
    int i = 0, n = intervals.length; //@3,4
    while (i < n && intervals[i][1] < nw[0]) { //@5
        res.add(intervals[i]); //@6
        i++; //@7
    }
    while (i < n && intervals[i][0] <= nw[1]) { //@8
        nw[0] = Math.min(nw[0], intervals[i][0]); //@9
        nw[1] = Math.max(nw[1], intervals[i][1]); //@10
        i++; //@11
    }
    res.add(nw); //@12
    while (i < n) { //@13
        res.add(intervals[i]); //@14
        i++; //@15
    }
    return res.toArray(new int[0][]); //@16
}`,
  easy: [
    [7, 'Phase 1: copy every interval that finishes strictly before new starts.'],
    [12, 'Phase 2: merge every interval that overlaps new, then append the merged interval.'],
    [16, 'Phase 3: copy the remaining intervals after new.'],
  ],
  quiz: [
    { at: 2, q: 'Does [8, 10] overlap with new = [4, 8]?', o: ['Yes, touching at 8 counts as overlapping', 'No, they must share an interior'], a: 0, why: 'Intervals are closed, so [4, 8] and [8, 10] merge into [4, 10].' },
    { at: 3, q: 'In phase 2, after merging [3, 5] into [4, 8], what is new?', o: ['[3, 8]', '[4, 5]', '[4, 8]'], a: 0, why: 'min(4, 3) = 3 and max(8, 5) = 8.' },
  ],
  build: {
    in: () => [[[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]],
    lines: [
      [5, 'Phase 1: which intervals end strictly before new starts?', 'Left non-overlapping intervals are copied untouched.'],
      [8, 'Phase 2: which remaining intervals still overlap new?', 'Touching or overlapping intervals enter the merge loop.'],
      [9, 'Expand the start of new to include the overlapping interval.', 'new now covers the leftmost start seen.'],
      [13, 'Phase 3: copy any intervals left to the right.', 'The result list is now complete.'],
    ],
    traps: [
      [5, 'while (i < n && intervals[i][0] < nw[0]) {', 'while i < n and intervals[i][0] < new[0]:', 'We must compare the interval’s END to new’s start, otherwise an overlapping interval gets skipped.'],
      [8, 'while (i < n && intervals[i][0] < nw[1]) {', 'while i < n and intervals[i][0] < new[1]:', 'Using < instead of <= misses intervals that touch right at the endpoint (like [8, 10] and [4, 8]).'],
    ],
    view: { ivals: ['intervals', 'res'] },
  },
  want: '[[1, 2], [3, 10], [12, 16]]',
  more: [[[[[1, 3], [6, 9]], [2, 5]], '[[1, 5], [6, 9]]'], [[[], [5, 7]], '[[5, 7]]'], [[[[1, 5]], [2, 3]], '[[1, 5]]'], [[[[1, 5]], [6, 8]], '[[1, 5], [6, 8]]']],
  run(t) {
    const iv = [[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]];
    let nw = [4, 8];
    const res = [];
    let i = 0;
    t('Input', 'Insert [4, 8] into the sorted intervals.', 4, ivals('intervals', iv), ivals('new', [nw], { hi: { 0: 'on' } }));
    while (i < iv.length && iv[i][1] < nw[0]) {
      res.push([...iv[i]]);
      t('Before new', `[${iv[i][0]}, ${iv[i][1]}] ends before ${nw[0]}. Copy it.`, 6, ivals('intervals', iv, { hi: { [i]: 'ok' } }), ivals('res', res, { hi: { [res.length - 1]: 'ok' } }), ivals('new', [nw], { hi: { 0: 'on' } }));
      i++;
    }
    while (i < iv.length && iv[i][0] <= nw[1]) {
      const cur = iv[i];
      nw = [Math.min(nw[0], cur[0]), Math.max(nw[1], cur[1])];
      t('Merge overlap', `[${cur[0]}, ${cur[1]}] overlaps → new becomes [${nw[0]}, ${nw[1]}].`, 10, ivals('intervals', iv, { hi: { [i]: 'on' } }), ivals('res', res), ivals('new', [nw], { hi: { 0: 'on' } }));
      i++;
    }
    res.push([...nw]);
    t('Append merged', `Push merged [${nw[0]}, ${nw[1]}] into res.`, 12, ivals('intervals', iv), ivals('res', res, { hi: { [res.length - 1]: 'ok' } }));
    while (i < iv.length) {
      res.push([...iv[i]]);
      t('After new', `Copy remaining [${iv[i][0]}, ${iv[i][1]}].`, 14, ivals('intervals', iv, { hi: { [i]: 'ok' } }), ivals('res', res, { hi: { [res.length - 1]: 'ok' } }));
      i++;
    }
    t('Done', 'Merged intervals are sorted and non-overlapping.', 16, ivals('res', res, { hi: all(res.length, 'ok') }));
  },
});
