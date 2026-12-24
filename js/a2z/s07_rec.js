import { addA2Z } from './reg.js';
import { arr, vars, map, grid, ntree, all, rng } from '../trace.js';

const S7 = 'Step 7 : Recursion [PatternWise]';

// ---------- 50. Pow(x, n) ----------
addA2Z({
  n: 50, slug: 'powx-n', title: 'Pow(x, n)', topic: S7, diff: 'Medium',
  ask: 'Compute x raised to the power n (both positive, zero, and negative exponents) without calling a built-in power function.',
  input: 'x = 2, n = 10',
  idea: 'Repeatedly squaring cuts the exponent in half each step. Compute half = x^(n//2); if n is even return half × half, otherwise multiply by one extra x. Negative n simply flips x to 1/x and negates n.',
  time: 'O(log n)', space: 'O(log n)',
  code: `
def myPow(x, n):
    if n < 0:
        x = 1 / x
        n = -n
    def power(a, k):
        if k == 0:
            return 1
        half = power(a, k // 2)
        if k % 2 == 0:
            return half * half
        return half * half * a
    return power(x, n)`,
  java: `
class Solution {
    public double myPow(double x, int n) { //@1
        long k = n; //@1
        if (k < 0) { //@2
            x = 1.0 / x; //@3
            k = -k; //@4
        }
        return power(x, k); //@12
    }
    double power(double a, long k) { //@5
        if (k == 0) //@6
            return 1.0; //@7
        double half = power(a, k / 2); //@8
        if (k % 2 == 0) //@9
            return half * half; //@10
        return half * half * a; //@11
    }
}`,
  easy: [
    [4, 'If the exponent is negative, flip the base to 1/x and make the exponent positive.'],
    [7, 'Base case: any number to the power 0 is 1.'],
    [11, 'Solve half the exponent once, square it, and multiply by one extra a when k is odd.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we store `half = power(a, k // 2)` instead of calling `power` twice?', o: ['To avoid floating-point errors', 'Calling it twice makes the algorithm O(n) instead of O(log n)', 'Recursion cannot call the same function twice in one line'], a: 1, why: 'Two identical recursive calls form a full binary tree of size O(n), losing the halving speedup.' },
    { at: 5, q: 'When k = 5 (odd), what does `power(2, 5)` return using `half = power(2, 2) = 4`?', o: ['8', '16', '32'], a: 2, why: 'Since 5 is odd, it returns half × half × 2 = 4 × 4 × 2 = 32.' },
  ],
  want: '1024',
  more: [[() => [2, -2], '0.25'], [() => [2, 0], '1'], [() => [3, 5], '243']],
  build: {
    in: () => [2, 10],
    lines: [
      [2, 'What if the exponent n is negative?', 'Negative exponents flip x to 1/x and negate n.'],
      [6, 'When does the recursion stop?', 'Zero exponent cleanly returns 1.'],
      [8, 'Halve the exponent and save the result once.', 'Computing half once keeps the work O(log n).'],
      [9, 'Check whether k is even or odd.', 'Even powers just return half × half.'],
      [11, 'Odd powers need one extra factor of a.', 'All exponents now combine into the final answer.'],
    ],
    traps: [
      [2, 'if (k > 0) {', 'if n > 0:', 'That flips positive exponents instead of negative ones, turning 2^10 into 2^-10.'],
      [8, 'double half = power(a, k - 1);', 'half = power(a, k - 1)', 'Subtracting 1 instead of halving squares the result every step, exploding to 2^(2^n).'],
    ],
  },
  run(t) {
    const x = 2, n = 10;
    const stack = [];
    const showStack = (hi = {}) => arr('call stack', stack, { wide: true, hi });
    t('Start myPow(2, 10)', 'n = 10 is positive, so we go straight to power(2, 10).', 12, vars({ x, n }), arr('call stack', []));
    const ks = [10, 5, 2, 1, 0];
    ks.forEach((k, idx) => {
      stack.push(`k=${k}`);
      if (k === 0) {
        t('Base case: k = 0', 'power(2, 0) returns 1. Now we unwind the stack, squaring at each frame.', 7, showStack({ [idx]: 'ok' }), vars({ k, returns: 1 }));
      } else {
        t(`Halve k = ${k} → ${Math.floor(k / 2)}`, `Save half = power(2, ${Math.floor(k / 2)}) before multiplying.`, 8, showStack({ [idx]: 'on' }), vars({ k, next: Math.floor(k / 2) }));
      }
    });
    const returns = [
      { k: 1, half: 1, odd: true, val: 2 },
      { k: 2, half: 2, odd: false, val: 4 },
      { k: 5, half: 4, odd: true, val: 32 },
      { k: 10, half: 32, odd: false, val: 1024 },
    ];
    for (const r of returns) {
      stack.pop();
      const idx = stack.length - 1;
      t(`Unwind k = ${r.k}: ${r.val}`, r.odd
        ? `k = ${r.k} is odd: ${r.half} × ${r.half} × 2 = ${r.val}.`
        : `k = ${r.k} is even: ${r.half} × ${r.half} = ${r.val}.`,
        r.odd ? 11 : 10, showStack({ [idx]: 'ok' }), vars({ k: r.k, half: r.half, parity: r.odd ? 'odd' : 'even', returns: r.val }));
    }
    t('Finished', '2^10 = 1024 computed in just 4 multiplications.', 12, arr('answer', [1024], { hi: { 0: 'ok' } }), vars({ x, n, result: 1024 }));
  },
});

// ---------- 1922. Count Good Numbers ----------
addA2Z({
  n: 1922, slug: 'count-good-numbers', title: 'Count Good numbers', topic: S7, diff: 'Medium',
  ask: 'A digit string of length n is good if digits at even indices are even (0,2,4,6,8) and digits at odd indices are prime (2,3,5,7). Count good strings modulo 10⁹ + 7.',
  input: 'n = 4',
  idea: 'Every even index has 5 choices and every odd index has 4 choices. There are (n + 1) // 2 even positions and n // 2 odd positions, so the answer is 5^even × 4^odd mod (10⁹ + 7) using fast exponentiation.',
  time: 'O(log n)', space: 'O(log n)',
  code: `
def countGoodNumbers(n):
    MOD = 1000000007
    def power(a, k):
        if k == 0:
            return 1
        half = power(a, k // 2)
        res = (half * half) % MOD
        if k % 2 == 1:
            res = (res * a) % MOD
        return res
    even = (n + 1) // 2
    odd = n // 2
    return (power(5, even) * power(4, odd)) % MOD`,
  java: `
class Solution {
    static final long MOD = 1_000_000_007L; //@2
    public int countGoodNumbers(long n) { //@1
        long even = (n + 1) / 2; //@11
        long odd = n / 2; //@12
        return (int) ((power(5, even) * power(4, odd)) % MOD); //@13
    }
    long power(long a, long k) { //@3
        if (k == 0) //@4
            return 1; //@5
        long half = power(a, k / 2); //@6
        long res = (half * half) % MOD; //@7
        if (k % 2 == 1) //@8
            res = (res * a) % MOD; //@9
        return res; //@10
    }
}`,
  easy: [
    [2, 'Fix the modulus MOD = 10⁹ + 7 so large counts never overflow.'],
    [10, 'Write recursive binary exponentiation modulo MOD.'],
    [13, 'Count even and odd positions, then multiply 5^even by 4^odd modulo MOD.'],
  ],
  quiz: [
    { at: 1, q: 'For n = 5, how many even-indexed positions (0, 2, 4) are there?', o: ['2', '3', '4'], a: 1, why: 'Indices 0, 2, and 4 are even — (5 + 1) // 2 = 3 even positions and 5 // 2 = 2 odd positions.' },
    { at: 3, q: 'Why are there 4 choices at each odd index?', o: ['Odd digits 1,3,5,7', 'Prime single digits 2,3,5,7', 'Digits less than 5'], a: 1, why: 'The definition requires prime digits at odd positions, and the single-digit primes are 2, 3, 5, and 7.' },
  ],
  want: '400',
  more: [[() => [1], '5'], [() => [5], '2000'], [() => [14], '279999993']],
  build: {
    in: () => [4],
    lines: [
      [6, 'Compute half = power(a, k // 2) recursively.', 'The exponent shrinks by half at every call.'],
      [8, 'Handle the odd exponent case.', 'When k is odd, multiply res by one extra factor of a.'],
      [11, 'How many even indices exist in 0 .. n-1?', 'Index 0 is even, so there are (n + 1) // 2 even slots.'],
      [13, 'Combine even and odd choices modulo MOD.', 'The product of both powers gives the final count.'],
    ],
    traps: [
      [11, 'long even = n / 2;', 'even = n // 2', 'For odd n (like n = 1 or n = 5), index 0 gives one more even slot than odd slot.'],
      [13, 'return (int) (power(5, even) * power(4, odd));', 'return power(5, even) * power(4, odd)', 'Without `% MOD`, larger inputs like n = 14 exceed 10⁹ + 7 and return the wrong value.'],
    ],
  },
  run(t) {
    const n = 4, slots = ['5', '4', '5', '4'];
    t('Choices per position', 'Indices 0 and 2 are even (5 choices: 0,2,4,6,8). Indices 1 and 3 are odd (4 choices: 2,3,5,7).', 11, arr('choices', slots, { hi: { 0: 'on', 2: 'on' } }), vars({ n, even: 2, odd: 2 }));
    t('Count even positions', 'Compute 5^2 via power(5, 2): power(5, 1) = 5, then 5 × 5 = 25.', 6, arr('choices', slots, { hi: { 0: 'ok', 2: 'ok' } }), vars({ even: 2, 'power(5,2)': 25 }));
    t('Count odd positions', 'Compute 4^2 via power(4, 2): power(4, 1) = 4, then 4 × 4 = 16.', 7, arr('choices', slots, { hi: { 1: 'ok', 3: 'ok' } }), vars({ odd: 2, 'power(4,2)': 16 }));
    t('Multiply modulo MOD', '(25 × 16) % (10⁹ + 7) = 400 good strings of length 4.', 13, arr('choices', slots, { hi: all(4, 'ok') }), vars({ answer: 400, MOD: 1000000007 }));
  },
});

// ---------- 22. Generate Parentheses ----------
addA2Z({
  n: 22, slug: 'generate-parentheses', title: 'Generate Paranthesis', topic: S7, diff: 'Medium',
  ask: 'Given n pairs of parentheses, generate every combination of well-formed (balanced) parentheses.',
  input: 'n = 2',
  idea: 'Build the string one bracket at a time. You may add "(" if fewer than n have been opened, and you may add ")" only if more "(" than ")" are currently placed.',
  time: 'O(4ⁿ / √n)', space: 'O(n)',
  code: `
def generateParenthesis(n):
    ans = []
    def bt(open_c, close_c, path):
        if len(path) == 2 * n:
            ans.append(path)
            return
        if open_c < n:
            bt(open_c + 1, close_c, path + "(")
        if close_c < open_c:
            bt(open_c, close_c + 1, path + ")")
    bt(0, 0, "")
    return ans`,
  java: `
class Solution {
    public List<String> generateParenthesis(int n) { //@1
        List<String> ans = new ArrayList<>(); //@2
        bt(0, 0, "", n, ans); //@11
        return ans; //@12
    }
    void bt(int openC, int closeC, String path, int n, List<String> ans) { //@3
        if (path.length() == 2 * n) { //@4
            ans.add(path); //@5
            return; //@6
        }
        if (openC < n) //@7
            bt(openC + 1, closeC, path + "(", n, ans); //@8
        if (closeC < openC) //@9
            bt(openC, closeC + 1, path + ")", n, ans); //@10
    }
}`,
  easy: [
    [6, 'Once the string holds all 2n brackets, save it and backtrack.'],
    [8, 'Add an opening bracket whenever we have placed fewer than n of them.'],
    [10, 'Add a closing bracket only when there is an unmatched opening bracket waiting.'],
  ],
  quiz: [
    { at: 2, q: 'At the start when open_c = 0 and close_c = 0, which branch can run?', o: ['Only "("', 'Only ")"', 'Both "(" and ")"'], a: 0, why: 'Since close_c < open_c (0 < 0) is false, we can never start with ")".' },
    { at: 4, q: 'When path = "((" (open_c = 2, close_c = 0), why is "(" skipped?', o: ['open_c is already equal to n = 2', 'Two opens are never allowed', 'close_c must be nonzero first'], a: 0, why: 'We only have n = 2 opening brackets to spend, so only ")" is allowed next.' },
  ],
  want: '["(())", "()()"]',
  more: [[() => [1], '["()"]'], [() => [3], '["((()))", "(()())", "(())()", "()(())", "()()()"]']],
  build: {
    in: () => [2],
    lines: [
      [5, 'When a string is complete, save it to the answer list.', 'Every length-2n string reached here is balanced.'],
      [7, 'When may we append an opening "("?', 'We can open up to n brackets.'],
      [9, 'When may we append a closing ")"?', 'Closing only happens when an open bracket is unmatched.'],
      [11, 'Start the recursion with an empty string.', 'Starting at (0, 0, "") explores every balanced string.'],
    ],
    traps: [
      [9, 'if (closeC < n)', 'if close_c < n:', 'Allowing ")" before a matching "(" creates invalid strings like ")(".'],
      [7, 'if (openC <= n)', 'if open_c <= n:', 'Allowing one extra "(" produces strings with too many opening brackets and never balances.'],
    ],
  },
  run(t) {
    const n = 2, ans = [], root = { label: '·', state: 'on', kids: [] };
    t('Start empty', 'We need 2 pairs (length 4). At each node try "(" if open < 2, then ")" if close < open.', 3, ntree('choices', root), arr('ans', ans, { wide: true }), vars({ open_c: 0, close_c: 0 }));
    const bt = (openC, closeC, path, node) => {
      if (path.length === 2 * n) {
        ans.push(path); node.state = 'ok';
        t(`Found "${path}"`, 'Length reached 2n = 4. Record this valid combination and backtrack.', 5, ntree('choices', root), arr('ans', ans, { wide: true, hi: { [ans.length - 1]: 'ok' } }), vars({ open_c: openC, close_c: closeC }));
        node.state = 'dim'; return;
      }
      if (openC < n) {
        const kid = { label: path + '(', state: 'on', kids: [] }; node.kids.push(kid);
        t(`Add "(" → "${path}("`, `open_c = ${openC} < ${n}, so opening another bracket is allowed.`, 8, ntree('choices', root), arr('ans', ans, { wide: true }), vars({ open_c: openC + 1, close_c: closeC }));
        bt(openC + 1, closeC, path + '(', kid);
        kid.state = 'dim';
      }
      if (closeC < openC) {
        const kid = { label: path + ')', state: 'on', kids: [] }; node.kids.push(kid);
        t(`Add ")" → "${path})"`, `close_c = ${closeC} < open_c = ${openC}, so we can close one.`, 10, ntree('choices', root), arr('ans', ans, { wide: true }), vars({ open_c: openC, close_c: closeC + 1 }));
        bt(openC, closeC + 1, path + ')', kid);
        kid.state = 'dim';
      }
    };
    bt(0, 0, '', root);
    t('All balanced strings found', 'Every leaf produced a valid combination: "(())" and "()()".', 12, ntree('choices', root), arr('ans', ans, { wide: true, hi: all(ans.length, 'ok') }));
  },
});

// ---------- 78. Subsets (Power Set) ----------
addA2Z({
  n: 78, slug: 'subsets', title: 'Print all subsequences/Power Set', topic: S7, diff: 'Medium',
  ask: 'Given an array of unique integers, return all possible subsets (the power set).',
  input: 'nums = [1, 2, 3]',
  idea: 'At each index i, make a binary decision: include nums[i] in path and recurse, then pop it and recurse without nums[i]. At index len(nums), copy path into ans.',
  time: 'O(n · 2ⁿ)', space: 'O(n)',
  code: `
def subsets(nums):
    ans = []
    path = []
    def bt(i):
        if i == len(nums):
            ans.append(path[:])
            return
        path.append(nums[i])
        bt(i + 1)
        path.pop()
        bt(i + 1)
    bt(0)
    return ans`,
  java: `
class Solution {
    public List<List<Integer>> subsets(int[] nums) { //@1
        List<List<Integer>> ans = new ArrayList<>(); //@2
        List<Integer> path = new ArrayList<>(); //@3
        bt(0, nums, path, ans); //@12
        return ans; //@13
    }
    void bt(int i, int[] nums, List<Integer> path, List<List<Integer>> ans) { //@4
        if (i == nums.length) { //@5
            ans.add(new ArrayList<>(path)); //@6
            return; //@7
        }
        path.add(nums[i]); //@8
        bt(i + 1, nums, path, ans); //@9
        path.remove(path.size() - 1); //@10
        bt(i + 1, nums, path, ans); //@11
    }
}`,
  easy: [
    [7, 'When every element has been decided, save a copy of path.'],
    [9, 'First branch: pick nums[i] into path and move to i + 1.'],
    [11, 'Second branch: undo the pick with pop() and explore skipping nums[i].'],
  ],
  quiz: [
    { at: 2, q: 'Why do we append `path[:]` instead of `path`?', o: ['Lists cannot be stored inside lists', 'path is mutated later by pop(), so without a copy every saved entry becomes []', 'It sorts the subset automatically'], a: 1, why: 'All entries would point to the same list object, which ends up empty after backtracking.' },
    { at: 5, q: 'How many total subsets does an array of 3 unique numbers have?', o: ['6', '8', '9'], a: 1, why: 'Each element has 2 choices (take or skip), giving 2³ = 8 subsets.' },
  ],
  want: '[[1, 2, 3], [1, 2], [1, 3], [1], [2, 3], [2], [3], []]',
  more: [[() => [[1, 2]], '[[1, 2], [1], [2], []]']],
  build: {
    in: () => [[1, 2, 3]],
    lines: [
      [5, 'When is a subset finished?', 'Once i reaches len(nums), every element has been decided.'],
      [6, 'Record the current subset safely.', 'Saving path[:] copies the list before backtracking mutates it.'],
      [8, 'First branch: include nums[i].', 'The element joins path for the "take" subtree.'],
      [10, 'Undo the choice before trying the second branch.', 'Popping restores path so the "skip" branch starts clean.'],
      [11, 'Second branch: skip nums[i].', 'Every take/skip combination is now explored.'],
    ],
    traps: [
      [6, 'ans.add(path);', 'ans.append(path)', 'Appending path directly stores 8 references to the same list, so all of them end up [].'],
      [10, ';', 'pass', 'Forgetting to pop leaves picked elements stuck in path, so the skip branch never truly skips them.'],
    ],
  },
  run(t) {
    const nums = [1, 2, 3], ans = [], path = [], root = { label: '[]', state: 'on', kids: [] };
    t('Binary decision tree', 'At each index, branch left to take nums[i] and right to skip it.', 4, arr('nums', nums), ntree('tree', root), arr('path', path), arr('ans', ans, { wide: true }));
    const bt = (i, node) => {
      if (i === nums.length) {
        ans.push('[' + path.join(',') + ']'); node.state = 'ok';
        t(`Save [${path.join(', ')}]`, 'Reached the end of nums. Append a copy of path.', 6, arr('nums', nums), ntree('tree', root), arr('path', path, { hi: all(path.length, 'ok') }), arr('ans', ans, { wide: true, hi: { [ans.length - 1]: 'ok' } }));
        node.state = 'dim'; return;
      }
      path.push(nums[i]);
      const take = { label: '+' + nums[i], state: 'on', kids: [] }; node.kids.push(take);
      t(`Take ${nums[i]}`, `Append ${nums[i]} and recurse to index ${i + 1}.`, 8, arr('nums', nums, { ptr: { i }, hi: { [i]: 'on' } }), ntree('tree', root), arr('path', path, { hi: { [path.length - 1]: 'on' } }), arr('ans', ans, { wide: true }));
      bt(i + 1, take);
      take.state = 'dim';
      path.pop();
      const skip = { label: '−' + nums[i], state: 'on', kids: [] }; node.kids.push(skip);
      bt(i + 1, skip);
      skip.state = 'dim';
    };
    bt(0, root);
    t('Power set complete', '2³ = 8 subsets generated.', 13, ntree('tree', root), arr('ans', ans, { wide: true, hi: all(ans.length, 'ok') }));
  },
});

// ---------- 940. Distinct Subsequences II ----------
addA2Z({
  n: 940, slug: 'distinct-subsequences-ii', title: 'Learn All Patterns of Subsequences (Theory)', topic: S7, diff: 'Hard',
  ask: 'Count the number of distinct non-empty subsequences of string s modulo 10⁹ + 7.',
  input: 's = "aba"',
  idea: 'In theory, each character doubles the subsequence count (+1 for the character itself). To avoid duplicates when ch appeared before, subtract the contribution `last[ch]` added the previous time we saw ch.',
  time: 'O(n)', space: 'O(Σ)',
  code: `
def distinctSubseqII(s):
    MOD = 1000000007
    dp = 0
    last = {}
    for ch in s:
        prev = last.get(ch, 0)
        last[ch] = (dp + 1) % MOD
        dp = (dp + last[ch] - prev) % MOD
    return dp`,
  java: `
class Solution {
    public int distinctSubseqII(String s) { //@1
        long MOD = 1_000_000_007L; //@2
        long dp = 0; //@3
        Map<Character, Long> last = new HashMap<>(); //@4
        for (char ch : s.toCharArray()) { //@5
            long prev = last.getOrDefault(ch, 0L); //@6
            last.put(ch, (dp + 1) % MOD); //@7
            dp = (dp + last.get(ch) - prev + MOD) % MOD; //@8
        }
        return (int) dp; //@9
    }
}`,
  easy: [
    [4, 'Track dp (distinct subsequences so far) and last[ch] (how many new ones ch created last time).'],
    [7, 'Appending ch to every existing subsequence (plus ch alone) creates dp + 1 candidates.'],
    [8, 'Subtract prev so subsequences already ending in ch are never counted twice.'],
  ],
  quiz: [
    { at: 3, q: 'Why does the second "a" in "aba" subtract prev = 1?', o: ['Because "a" alone was already counted when we saw the first "a"', 'Because "ab" is deleted', 'To remove the empty subsequence'], a: 0, why: 'The first "a" contributed 1 subsequence ("a"). Adding "a" to the empty string again would duplicate "a".' },
    { at: 4, q: 'For "abc" (all distinct letters), what is the final count?', o: ['6', '7', '8'], a: 1, why: 'With no repeats, dp grows 1 → 3 → 7 = 2³ − 1 non-empty subsequences.' },
  ],
  want: '6',
  more: [[() => ['abc'], '7'], [() => ['aaa'], '3'], [() => ['abcb'], '13']],
  build: {
    in: () => ['aba'],
    lines: [
      [5, 'Walk through every character of s from left to right.', 'Each character updates the count in O(1).'],
      [6, 'Remember what this character added last time.', 'If ch is new, prev is 0 so nothing is subtracted.'],
      [7, 'How many subsequences end with ch now?', 'dp existing ones plus ch alone give dp + 1.'],
      [8, 'Add the new count and subtract the duplicate overlap.', 'Taking % MOD keeps the running total non-negative and exact.'],
    ],
    traps: [
      [8, 'dp = (dp + last.get(ch)) % MOD;', 'dp = (dp + last[ch]) % MOD', 'Without subtracting prev, repeated characters double-count earlier subsequences ("aba" gives 7 instead of 6).'],
      [7, 'last.put(ch, dp);', 'last[ch] = dp', 'Forgetting the +1 misses the single-character subsequence ch itself, keeping dp stuck at 0.'],
    ],
  },
  run(t) {
    const s = 'aba';
    const seen = new Set();
    let dp = 0;
    const last = {};
    t('Start with empty dp', 'We want all distinct non-empty subsequences of "aba".', 3, arr('s', s), map('last', last), vars({ dp }));
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      const prev = last[ch] || 0;
      const added = dp + 1;
      const cur = [...seen];
      seen.add(ch);
      for (const w of cur) seen.add(w + ch);
      last[ch] = added;
      dp = dp + added - prev;
      t(`Process '${ch}' (i=${i})`, prev
        ? `dp + 1 = ${added} candidates, subtract prev = ${prev} duplicate(s) → dp = ${dp}.`
        : `'${ch}' is new (prev = 0). Add dp + 1 = ${added} → dp = ${dp}.`,
        8, arr('s', s, { ptr: { i }, hi: { [i]: 'on' } }), map('last', last, { hi: { [ch]: 'ok' } }), arr('distinct', [...seen], { wide: true }), vars({ ch, prev, added, dp }));
    }
    t('Done', '6 distinct non-empty subsequences: a, b, ab, aa, ba, aba.', 9, arr('s', s, { hi: all(s.length, 'ok') }), arr('distinct', [...seen], { wide: true, hi: all(seen.size, 'ok') }), vars({ answer: dp }));
  },
});

// ---------- 39. Combination Sum ----------
addA2Z({
  n: 39, slug: 'combination-sum', title: 'Combination Sum', topic: S7, diff: 'Medium',
  ask: 'Given distinct positive integers and a target, return all unique combinations that sum to target. Each number may be reused unlimited times.',
  input: 'candidates = [2, 3, 6, 7], target = 7',
  idea: 'Loop from index start to the end. Because numbers may be reused, recurse with i (not i + 1). Passing start ensures combinations stay in non-decreasing index order so no duplicates appear.',
  time: 'O(N^(T/M))', space: 'O(T/M)',
  code: `
def combinationSum(candidates, target):
    ans = []
    path = []
    def bt(start, remain):
        if remain == 0:
            ans.append(path[:])
            return
        if remain < 0:
            return
        for i in range(start, len(candidates)):
            path.append(candidates[i])
            bt(i, remain - candidates[i])
            path.pop()
    bt(0, target)
    return ans`,
  java: `
class Solution {
    public List<List<Integer>> combinationSum(int[] candidates, int target) { //@1
        List<List<Integer>> ans = new ArrayList<>(); //@2
        List<Integer> path = new ArrayList<>(); //@3
        bt(0, target, candidates, path, ans); //@14
        return ans; //@15
    }
    void bt(int start, int remain, int[] c, List<Integer> path, List<List<Integer>> ans) { //@4
        if (remain == 0) { //@5
            ans.add(new ArrayList<>(path)); //@6
            return; //@7
        }
        if (remain < 0) //@8
            return; //@9
        for (int i = start; i < c.length; i++) { //@10
            path.add(c[i]); //@11
            bt(i, remain - c[i], c, path, ans); //@12
            path.pop(); //@13
        }
    }
}`,
  easy: [
    [7, 'If remaining sum hits 0, save a copy of path as a valid combination.'],
    [9, 'If remaining sum drops below 0, stop exploring this branch.'],
    [13, 'Try every candidate from start onward; pass i so the same number can be reused.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we call `bt(i, remain - candidates[i])` instead of `bt(i + 1, ...)`?', o: ['To allow reusing the same candidate', 'To skip negative numbers', 'To avoid sorting'], a: 0, why: 'Keeping start = i lets 2 be picked again (2 + 2 + 3 = 7) while still preventing going back to earlier indices.' },
    { at: 4, q: 'Why does the loop start at `start` instead of `0`?', o: ['To run faster only', 'To avoid duplicate permutations like [2, 3, 2] and [3, 2, 2]', 'Index 0 is already skipped'], a: 1, why: 'Starting at start forces indices to never decrease, guaranteeing each multiset appears once.' },
  ],
  want: '[[2, 2, 3], [7]]',
  more: [[() => [[2, 3, 5], 8], '[[2, 2, 2, 2], [2, 3, 3], [3, 5]]'], [() => [[2], 1], '[]']],
  build: {
    in: () => [[2, 3, 6, 7], 7],
    lines: [
      [5, 'When is the current combination valid?', 'remain == 0 means the chosen numbers hit the target exactly.'],
      [10, 'Start the loop at `start` to avoid duplicate permutations.', 'Each combination is built in non-decreasing index order.'],
      [12, 'Recurse allowing the current candidate to be picked again.', 'Passing i lets a number repeat as many times as needed.'],
      [13, 'Backtrack by removing the last picked candidate.', 'Popping restores path for the next loop choice.'],
    ],
    traps: [
      [12, 'bt(i + 1, remain - c[i], c, path, ans);', 'bt(i + 1, remain - candidates[i])', 'Advancing to i + 1 forbids reusing candidates, missing [2, 2, 3].'],
      [10, 'for (int i = 0; i < c.length; i++) {', 'for i in range(0, len(candidates)):', 'Restarting at 0 emits duplicate permutations like [2, 3, 2] and [3, 2, 2].'],
    ],
  },
  run(t) {
    const cands = [2, 3, 6, 7], target = 7, ans = [], path = [];
    t('Goal: sum to 7', 'Pick from [2, 3, 6, 7] with reuse allowed.', 4, arr('candidates', cands), arr('path', path), arr('ans', ans, { wide: true }), vars({ remain: target }));
    const bt = (start, remain) => {
      if (remain === 0) {
        ans.push('[' + path.join(',') + ']');
        t(`Hit target: [${path.join(', ')}]`, 'remain = 0. Save this combination and backtrack.', 6, arr('candidates', cands), arr('path', path, { hi: all(path.length, 'ok') }), arr('ans', ans, { wide: true, hi: { [ans.length - 1]: 'ok' } }), vars({ remain }));
        return;
      }
      if (remain < 0) {
        t(`Overshoot (${remain})`, `[${path.join(', ')}] exceeds 7. Backtrack.`, 9, arr('candidates', cands), arr('path', path, { hi: { [path.length - 1]: 'bad' } }), arr('ans', ans, { wide: true }), vars({ remain }));
        return;
      }
      for (let i = start; i < cands.length; i++) {
        path.push(cands[i]);
        t(`Try ${cands[i]}`, `Add ${cands[i]} → remain = ${remain - cands[i]}.`, 12, arr('candidates', cands, { ptr: { i }, hi: { [i]: 'on' } }), arr('path', path, { hi: { [path.length - 1]: 'on' } }), arr('ans', ans, { wide: true }), vars({ remain: remain - cands[i] }));
        bt(i, remain - cands[i]);
        path.pop();
      }
    };
    bt(0, target);
    t('Search finished', 'Found both unique combinations: [2, 2, 3] and [7].', 15, arr('ans', ans, { wide: true, hi: all(ans.length, 'ok') }));
  },
});

// ---------- 40. Combination Sum II ----------
addA2Z({
  n: 40, slug: 'combination-sum-ii', title: 'Combination Sum-II', topic: S7, diff: 'Medium',
  ask: 'Given candidates (possibly containing duplicates) and a target, find all unique combinations summing to target where each element is used at most once.',
  input: 'candidates = [2, 1, 5, 1, 6], target = 7',
  idea: 'Sort first so duplicates sit next to each other. At the same recursion depth (i > start), skip duplicate values to prevent identical combinations. Break early when candidates[i] > remain.',
  time: 'O(2ⁿ)', space: 'O(n)',
  code: `
def combinationSum2(candidates, target):
    candidates.sort()
    ans = []
    path = []
    def bt(start, remain):
        if remain == 0:
            ans.append(path[:])
            return
        for i in range(start, len(candidates)):
            if i > start and candidates[i] == candidates[i - 1]:
                continue
            if candidates[i] > remain:
                break
            path.append(candidates[i])
            bt(i + 1, remain - candidates[i])
            path.pop()
    bt(0, target)
    return ans`,
  java: `
class Solution {
    public List<List<Integer>> combinationSum2(int[] candidates, int target) { //@1
        Arrays.sort(candidates); //@2
        List<List<Integer>> ans = new ArrayList<>(); //@3
        List<Integer> path = new ArrayList<>(); //@4
        bt(0, target, candidates, path, ans); //@17
        return ans; //@18
    }
    void bt(int start, int remain, int[] c, List<Integer> path, List<List<Integer>> ans) { //@5
        if (remain == 0) { //@6
            ans.add(new ArrayList<>(path)); //@7
            return; //@8
        }
        for (int i = start; i < c.length; i++) { //@9
            if (i > start && c[i] == c[i - 1]) //@10
                continue; //@11
            if (c[i] > remain) //@12
                break; //@13
            path.add(c[i]); //@14
            bt(i + 1, remain - c[i], c, path, ans); //@15
            path.remove(path.size() - 1); //@16
        }
    }
}`,
  easy: [
    [2, 'Sort candidates so equal numbers sit side by side.'],
    [13, 'Skip duplicate choices at the same level (i > start), and break once values exceed remain.'],
    [16, 'Pick candidates[i], recurse from i + 1 (no reuse), then pop to backtrack.'],
  ],
  quiz: [
    { at: 3, q: 'Why does the duplicate skip say `i > start` instead of `i > 0`?', o: ['So index 0 is ignored', 'So we can still pick a duplicate in a deeper recursive call like [1, 1, 5]', 'They behave identically'], a: 1, why: 'i == start is the first time we see that value at the current level, which is allowed even if it equals an earlier picked number.' },
    { at: 5, q: 'Why is `break` safe when `candidates[i] > remain`?', o: ['The array is sorted, so every later value is also > remain', 'Only one element can match remain', 'Negative numbers follow later'], a: 0, why: 'Sorting guarantees monotonicity: if c[i] exceeds remain, c[i+1], c[i+2], ... do too.' },
  ],
  want: '[[1, 1, 5], [1, 6], [2, 5]]',
  more: [[() => [[1, 2, 1, 2, 5], 5], '[[1, 2, 2], [5]]'], [() => [[2, 2, 2], 4], '[[2, 2]]']],
  build: {
    in: () => [[2, 1, 5, 1, 6], 7],
    lines: [
      [2, 'Put equal numbers next to each other first.', 'Sorting groups duplicates and enables early break pruning.'],
      [6, 'Save the path when remain hits zero.', 'Each valid combination is copied into ans.'],
      [10, 'Skip duplicate values at the same recursion level.', 'Checking i > start keeps [1, 1, 5] while avoiding duplicate [1, 6].'],
      [15, 'Move to i + 1 so each element is used at most once.', 'No index may be reused inside the same combination.'],
      [16, 'Undo the pick when backtracking.', 'Popping restores path for the next candidate.'],
    ],
    traps: [
      [10, 'if (i > 0 && c[i] == c[i - 1])', 'if i > 0 and candidates[i] == candidates[i - 1]:', 'Using i > 0 forbids picking the second 1 in a deeper call, losing [1, 1, 5].'],
      [15, 'bt(i, remain - c[i], c, path, ans);', 'bt(i, remain - candidates[i])', 'Passing i instead of i + 1 reuses the same element multiple times.'],
    ],
  },
  run(t) {
    const raw = [2, 1, 5, 1, 6], cands = [...raw].sort((a, b) => a - b), target = 7, ans = [], path = [];
    t('Unsorted input', 'We need unique subsets summing to 7 using each element at most once.', 1, arr('candidates', raw), vars({ target }));
    t('Sort candidates', 'Now equal numbers sit together: [1, 1, 2, 5, 6].', 2, arr('candidates', cands, { hi: { 0: 'on', 1: 'on' } }), vars({ target }));
    const bt = (start, remain) => {
      if (remain === 0) {
        ans.push('[' + path.join(',') + ']');
        t(`Found [${path.join(', ')}]`, 'remain = 0. Record this unique combination.', 7, arr('candidates', cands), arr('path', path, { hi: all(path.length, 'ok') }), arr('ans', ans, { wide: true, hi: { [ans.length - 1]: 'ok' } }), vars({ remain }));
        return;
      }
      for (let i = start; i < cands.length; i++) {
        if (i > start && cands[i] === cands[i - 1]) {
          t(`Skip duplicate ${cands[i]}`, `i = ${i} > start = ${start} and c[${i}] == c[${i - 1}]. Skipping avoids a duplicate combination.`, 11, arr('candidates', cands, { ptr: { i }, hi: { [i - 1]: 'ok', [i]: 'bad' } }), arr('path', path), arr('ans', ans, { wide: true }), vars({ start, remain }));
          continue;
        }
        if (cands[i] > remain) {
          t(`Prune from ${cands[i]}`, `${cands[i]} > remain (${remain}). Break out of this level.`, 13, arr('candidates', cands, { hi: rng(i, cands.length - 1, 'bad') }), arr('path', path), arr('ans', ans, { wide: true }), vars({ remain }));
          break;
        }
        path.push(cands[i]);
        t(`Pick ${cands[i]}`, `Recurse from index ${i + 1} with remain = ${remain - cands[i]}.`, 15, arr('candidates', cands, { ptr: { i }, hi: { [i]: 'on' } }), arr('path', path, { hi: { [path.length - 1]: 'on' } }), arr('ans', ans, { wide: true }), vars({ start, remain: remain - cands[i] }));
        bt(i + 1, remain - cands[i]);
        path.pop();
      }
    };
    bt(0, target);
    t('Done', '3 unique combinations found: [1, 1, 5], [1, 6], [2, 5].', 18, arr('ans', ans, { wide: true, hi: all(ans.length, 'ok') }));
  },
});

// ---------- 90. Subsets II ----------
addA2Z({
  n: 90, slug: 'subsets-ii', title: 'Subset Sum-II', topic: S7, diff: 'Medium',
  ask: 'Given an integer array that may contain duplicates, return all possible unique subsets.',
  input: 'nums = [1, 2, 2]',
  idea: 'Sort nums so duplicates are adjacent. Record path at every node of the recursion tree, and skip any element equal to the previous one at the same loop level (i > start).',
  time: 'O(n · 2ⁿ)', space: 'O(n)',
  code: `
def subsetsWithDup(nums):
    nums.sort()
    ans = []
    path = []
    def bt(start):
        ans.append(path[:])
        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue
            path.append(nums[i])
            bt(i + 1)
            path.pop()
    bt(0)
    return ans`,
  java: `
class Solution {
    public List<List<Integer>> subsetsWithDup(int[] nums) { //@1
        Arrays.sort(nums); //@2
        List<List<Integer>> ans = new ArrayList<>(); //@3
        List<Integer> path = new ArrayList<>(); //@4
        bt(0, nums, path, ans); //@13
        return ans; //@14
    }
    void bt(int start, int[] nums, List<Integer> path, List<List<Integer>> ans) { //@5
        ans.add(new ArrayList<>(path)); //@6
        for (int i = start; i < nums.length; i++) { //@7
            if (i > start && nums[i] == nums[i - 1]) //@8
                continue; //@9
            path.add(nums[i]); //@10
            bt(i + 1, nums, path, ans); //@11
            path.remove(path.size() - 1); //@12
        }
    }
}`,
  easy: [
    [2, 'Sort nums so equal values sit next to each other.'],
    [6, 'Every recursive call represents a valid subset, so save a copy immediately.'],
    [12, 'Loop forward, skipping equal siblings at the same depth (i > start).'],
  ],
  quiz: [
    { at: 2, q: 'Why do we save `path[:]` at the start of `bt` instead of waiting for `start == len(nums)`?', o: ['Because subsets can have any length from 0 to n', 'Because pop() clears everything otherwise', 'Wait — leaves are never subsets'], a: 0, why: 'Every prefix path in this loop-based recursion is a distinct subset, not just the leaves.' },
    { at: 4, q: 'When start = 1 and path = [1], i = 2 sees the second 2. Why is it skipped?', o: ['Because 2 is already in path', 'Because i = 1 already started a sibling branch with 2 at this depth', 'Because nums has only 3 elements'], a: 1, why: 'Picking the second 2 as a sibling of the first 2 would repeat the exact subtree [1, 2] already explored.' },
  ],
  want: '[[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]',
  more: [[() => [[2, 1, 2]], '[[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]'], [() => [[0]], '[[], [0]]']],
  build: {
    in: () => [[1, 2, 2]],
    lines: [
      [2, 'Group identical elements together first.', 'Sorting puts duplicate values side by side.'],
      [6, 'Record the current subset on entry.', 'Every node in the tree is a valid subset.'],
      [8, 'Avoid starting a duplicate sibling subtree.', 'Skipping when i > start deduplicates same-depth choices.'],
      [11, 'Recurse starting after index i.', 'Only later indices may extend this subset.'],
      [12, 'Restore path after returning.', 'Popping prepares path for the next sibling element.'],
    ],
    traps: [
      [2, 'for (int i = 0; i < nums.length / 2; i++) { int t = nums[i]; nums[i] = nums[nums.length-1-i]; nums[nums.length-1-i] = t; }', 'nums.reverse()', 'Reversing does not group duplicates in unsorted arrays like [2, 1, 2] and breaks the output order.'],
      [8, 'if (i > 0 && nums[i] == nums[i - 1])', 'if i > 0 and nums[i] == nums[i - 1]:', 'Checking i > 0 blocks the second 2 even in deeper calls, losing [1, 2, 2] and [2, 2].'],
    ],
  },
  run(t) {
    const nums = [1, 2, 2], ans = [], path = [], root = { label: '[]', state: 'on', kids: [] };
    t('Sorted input [1, 2, 2]', 'Duplicates sit adjacent. Every tree node is a unique subset.', 2, arr('nums', nums), ntree('tree', root), arr('ans', ans, { wide: true }));
    const bt = (start, node) => {
      ans.push('[' + path.join(',') + ']'); node.state = 'ok';
      t(`Save [${path.join(', ')}]`, 'Record this subset on entry to bt.', 6, arr('nums', nums), ntree('tree', root), arr('path', path, { hi: all(path.length, 'ok') }), arr('ans', ans, { wide: true, hi: { [ans.length - 1]: 'ok' } }));
      for (let i = start; i < nums.length; i++) {
        if (i > start && nums[i] === nums[i - 1]) {
          t(`Skip duplicate ${nums[i]}`, `i = ${i} > start = ${start} and nums[${i}] == nums[${i - 1}]. Already explored.`, 9, arr('nums', nums, { ptr: { i }, hi: { [i]: 'bad' } }), ntree('tree', root), arr('path', path), arr('ans', ans, { wide: true }));
          continue;
        }
        path.push(nums[i]);
        const kid = { label: String(nums[i]), state: 'on', kids: [] }; node.kids.push(kid);
        bt(i + 1, kid);
        path.pop();
        kid.state = 'dim';
      }
      node.state = 'dim';
    };
    bt(0, root);
    t('Unique subsets ready', '6 unique subsets instead of 8 (duplicates pruned cleanly).', 14, ntree('tree', root), arr('ans', ans, { wide: true, hi: all(ans.length, 'ok') }));
  },
});

// ---------- 131. Palindrome Partitioning ----------
addA2Z({
  n: 131, slug: 'palindrome-partitioning', title: 'Palindrome Partitioning', topic: S7, diff: 'Medium',
  ask: 'Split string s into substrings so that every piece is a palindrome. Return all possible palindrome partitionings.',
  input: 's = "aab"',
  idea: 'From index start, try every ending index end. If s[start:end] is a palindrome, push it onto path and recursively partition from end onward.',
  time: 'O(n · 2ⁿ)', space: 'O(n)',
  code: `
def partition(s):
    ans = []
    path = []
    def bt(start):
        if start == len(s):
            ans.append(path[:])
            return
        for end in range(start + 1, len(s) + 1):
            part = s[start:end]
            if part == part[::-1]:
                path.append(part)
                bt(end)
                path.pop()
    bt(0)
    return ans`,
  java: `
class Solution {
    public List<List<String>> partition(String s) { //@1
        List<List<String>> ans = new ArrayList<>(); //@2
        List<String> path = new ArrayList<>(); //@3
        bt(0, s, path, ans); //@14
        return ans; //@15
    }
    void bt(int start, String s, List<String> path, List<List<String>> ans) { //@4
        if (start == s.length()) { //@5
            ans.add(new ArrayList<>(path)); //@6
            return; //@7
        }
        for (int end = start + 1; end <= s.length(); end++) { //@8
            String part = s.substring(start, end); //@9
            if (isPal(part)) { //@10
                path.add(part); //@11
                bt(end, s, path, ans); //@12
                path.remove(path.size() - 1); //@13
            }
        }
    }
    boolean isPal(String t) { //@10
        int l = 0, r = t.length() - 1; //@10
        while (l < r) if (t.charAt(l++) != t.charAt(r--)) return false; //@10
        return true; //@10
    }
}`,
  easy: [
    [7, 'If start reaches the end of s, every piece was a palindrome — save path.'],
    [10, 'Try every slice starting at start and check whether it reads the same backwards.'],
    [13, 'Accept the palindrome slice, recurse from end, then pop to try longer cuts.'],
  ],
  quiz: [
    { at: 2, q: 'Why does the loop start at `end = start + 1` instead of `end = start`?', o: ['To skip the first letter', 'To ensure every piece is non-empty so start always advances', 'Slices cannot start at 0'], a: 1, why: 'An empty slice would recurse with the same start forever.' },
    { at: 4, q: 'When start = 0 and end = 3 on "aab", why is "aab" skipped?', o: ['It is too long', 'Reverse "baa" != "aab", so it is not a palindrome', 'We already saved two partitions'], a: 1, why: 'Only palindromic slices are allowed to branch deeper.' },
  ],
  want: '[["a", "a", "b"], ["aa", "b"]]',
  more: [[() => ['a'], '[["a"]]'], [() => ['aba'], '[["a", "b", "a"], ["aba"]]']],
  build: {
    in: () => ['aab'],
    lines: [
      [6, 'Save the current partition once start reaches the end.', 'Every piece in path is a palindrome covering s.'],
      [8, 'Try every non-empty end position.', 'Starting at start + 1 ensures progress on every call.'],
      [10, 'Only keep pieces that are palindromes.', 'Checking part == part[::-1] prunes invalid cuts right away.'],
      [12, 'Partition the rest of the string after this cut.', 'Passing end avoids overlapping pieces.'],
      [13, 'Backtrack by popping the last substring.', 'Restoring path lets the loop test a longer slice.'],
    ],
    traps: [
      [8, 'for (int end = start; end <= s.length(); end++) {', 'for end in range(start, len(s) + 1):', 'Allowing end == start creates an empty palindrome "" and recurses infinitely.'],
      [10, 'if (part.length() == 1) {', 'if len(part) == 1:', 'Only accepting length-1 pieces misses multi-character palindromes like "aa" and "aba".'],
    ],
  },
  run(t) {
    const s = 'aab', ans = [], path = [];
    t('Partition "aab"', 'Try every prefix slice from start; continue only if it is a palindrome.', 4, arr('s', s), arr('path', path, { wide: true }), arr('ans', ans, { wide: true }));
    const bt = (start) => {
      if (start === s.length) {
        ans.push(path.join(' | '));
        t(`Saved "${path.join(' | ')}"`, 'Reached end of string. Append this partition.', 6, arr('s', s, { hi: all(s.length, 'ok') }), arr('path', path, { wide: true, hi: all(path.length, 'ok') }), arr('ans', ans, { wide: true, hi: { [ans.length - 1]: 'ok' } }));
        return;
      }
      for (let end = start + 1; end <= s.length; end++) {
        const part = s.slice(start, end);
        const pal = part === [...part].reverse().join('');
        if (!pal) {
          t(`Reject "${part}"`, `"${part}" is not a palindrome. Skip this cut.`, 10, arr('s', s, { win: [start, end - 1], hi: rng(start, end - 1, 'bad') }), arr('path', path, { wide: true }), arr('ans', ans, { wide: true }));
          continue;
        }
        path.push(part);
        t(`Keep "${part}"`, `"${part}" is a palindrome. Recurse from index ${end}.`, 12, arr('s', s, { win: [start, end - 1], hi: rng(start, end - 1, 'on') }), arr('path', path, { wide: true, hi: { [path.length - 1]: 'on' } }), arr('ans', ans, { wide: true }));
        bt(end);
        path.pop();
      }
    };
    bt(0);
    t('All partitions found', 'Two valid palindrome partitions: ["a","a","b"] and ["aa","b"].', 15, arr('ans', ans, { wide: true, hi: all(ans.length, 'ok') }));
  },
});

// ---------- 79. Word Search ----------
addA2Z({
  n: 79, slug: 'word-search', title: 'Word Search', topic: S7, diff: 'Medium',
  ask: 'Given an m × n grid of letters and a target word, return true if the word exists via horizontally or vertically adjacent cells without reusing any cell.',
  input: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"',
  idea: 'Start a DFS from every cell. Match word[i], temporarily mark the cell "#" so it cannot be reused along the current path, explore all 4 directions, and restore the original letter when backtracking.',
  time: 'O(m · n · 3ᴸ)', space: 'O(L)',
  code: `
def exist(board, word):
    rows, cols = len(board), len(board[0])
    def dfs(r, c, i):
        if i == len(word):
            return True
        if r < 0 or r >= rows or c < 0 or c >= cols:
            return False
        if board[r][c] != word[i]:
            return False
        ch = board[r][c]
        board[r][c] = "#"
        found = dfs(r + 1, c, i + 1) or dfs(r - 1, c, i + 1) or dfs(r, c + 1, i + 1) or dfs(r, c - 1, i + 1)
        board[r][c] = ch
        return found
    for r in range(rows):
        for c in range(cols):
            if dfs(r, c, 0):
                return True
    return False`,
  java: `
class Solution {
    public boolean exist(char[][] board, String word) { //@1
        int rows = board.length, cols = board[0].length; //@2
        for (int r = 0; r < rows; r++) //@15
            for (int c = 0; c < cols; c++) //@16
                if (dfs(board, word, r, c, 0, rows, cols)) //@17
                    return true; //@18
        return false; //@19
    }
    boolean dfs(char[][] board, String word, int r, int c, int i, int rows, int cols) { //@3
        if (i == word.length()) //@4
            return true; //@5
        if (r < 0 || r >= rows || c < 0 || c >= cols) //@6
            return false; //@7
        if (board[r][c] != word.charAt(i)) //@8
            return false; //@9
        char ch = board[r][c]; //@10
        board[r][c] = '#'; //@11
        boolean found = dfs(board, word, r + 1, c, i + 1, rows, cols) || dfs(board, word, r - 1, c, i + 1, rows, cols) || dfs(board, word, r, c + 1, i + 1, rows, cols) || dfs(board, word, r, c - 1, i + 1, rows, cols); //@12
        board[r][c] = ch; //@13
        return found; //@14
    }
}`,
  easy: [
    [5, 'If i reaches len(word), every character has been matched — return True.'],
    [9, 'Reject out-of-bounds cells or letters that do not match word[i].'],
    [14, 'Mark the cell "#" during the 4-way search, then restore its letter on backtrack.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we overwrite `board[r][c] = "#"` before recursing?', o: ['To delete the word from the grid', 'To stop the path from reusing the same cell twice', 'To mark the start cell forever'], a: 1, why: 'A valid path may visit each cell at most once; "#" fails future character matches.' },
    { at: 5, q: 'Why must we restore `board[r][c] = ch` after the 4 recursive calls?', o: ['Other paths or starting cells may still need to pass through (r, c)', 'To save memory', 'Otherwise the function cannot return True'], a: 0, why: 'Leaving "#" behind permanently damages the board for later backtracking branches.' },
  ],
  want: 'True',
  more: [
    [() => [[['A', 'B', 'C', 'E'], ['S', 'F', 'C', 'S'], ['A', 'D', 'E', 'E']], 'ABCB'], 'False'],
    [() => [[['C', 'A', 'A'], ['A', 'A', 'A'], ['B', 'C', 'D']], 'AAB'], 'True'],
  ],
  build: {
    in: () => [[['A', 'B', 'C', 'E'], ['S', 'F', 'C', 'S'], ['A', 'D', 'E', 'E']], 'ABCCED'],
    view: { grid: ['board'], hide: ['rows', 'cols'] },
    lines: [
      [4, 'When have we matched the entire word?', 'i == len(word) means every letter succeeded.'],
      [8, 'Stop if this cell has the wrong letter.', 'Also rejects cells temporarily marked "#".'],
      [11, 'Mark the cell visited along the current path.', 'Temporarily setting "#" forbids revisiting it.'],
      [12, 'Explore all 4 adjacent neighbors.', 'Short-circuit `or` stops as soon as any direction finds the word.'],
      [13, 'Restore the original letter on backtrack.', 'Undoing the mark lets other paths reuse this cell.'],
    ],
    traps: [
      [11, 'board[r][c] = ch;', 'board[r][c] = ch', 'Without marking the cell visited, "ABCB" bounces back onto "B" and falsely returns True.'],
      [13, ';', 'pass', 'Leaving "#" on the board breaks later branches, causing "AAB" to fail.'],
    ],
  },
  run(t) {
    const b = [['A', 'B', 'C', 'E'], ['S', 'F', 'C', 'S'], ['A', 'D', 'E', 'E']];
    const word = 'ABCCED';
    const path = [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2], [2, 1]];
    const hi = {};
    t('Search for "ABCCED"', 'Try starting at every cell. First cell (0, 0) already matches "A".', 17, grid('board', b, { hi: { '0,0': 'on' } }), arr('word', word), vars({ i: 0 }));
    path.forEach(([r, c], i) => {
      hi[`${r},${c}`] = 'ok';
      const curHi = { ...hi, [`${r},${c}`]: i === path.length - 1 ? 'ok' : 'on' };
      t(`Match '${word[i]}' at (${r}, ${c})`, i === path.length - 1
        ? 'Last letter matched! i reaches 6 → return True.'
        : `Mark (${r}, ${c}) as visited and search neighbors for '${word[i + 1]}'.`,
        i === path.length - 1 ? 5 : 11,
        grid('board', b, { hi: curHi }),
        arr('word', word, { ptr: { i }, hi: { ...rng(0, i - 1, 'ok'), [i]: 'on' } }),
        vars({ r, c, i }));
    });
    t('Word found!', 'The path A → B → C → C → E → D matches without reusing any cell.', 18, grid('board', b, { hi }), arr('word', word, { hi: all(word.length, 'ok') }), vars({ result: 'True' }));
  },
});

// ---------- 51. N-Queens ----------
addA2Z({
  n: 51, slug: 'n-queens', title: 'N Queen', topic: S7, diff: 'Hard',
  ask: 'Place n queens on an n × n chessboard so no two queens share a row, column, or diagonal. Return all distinct solutions.',
  input: 'n = 4',
  idea: 'Place one queen per row. Track occupied columns (c), main diagonals (r − c), and anti-diagonals (r + c) in sets so safety checks take O(1). Undo the placement when backtracking.',
  time: 'O(n!)', space: 'O(n²)',
  code: `
def solveNQueens(n):
    board = [["."] * n for _ in range(n)]
    cols = set()
    diag1 = set()
    diag2 = set()
    ans = []
    def bt(r):
        if r == n:
            ans.append(["".join(row) for row in board])
            return
        for c in range(n):
            if c in cols or (r - c) in diag1 or (r + c) in diag2:
                continue
            board[r][c] = "Q"
            cols.add(c)
            diag1.add(r - c)
            diag2.add(r + c)
            bt(r + 1)
            board[r][c] = "."
            cols.remove(c)
            diag1.remove(r - c)
            diag2.remove(r + c)
    bt(0)
    return ans`,
  java: `
class Solution {
    public List<List<String>> solveNQueens(int n) { //@1
        char[][] board = new char[n][n]; //@2
        for (char[] row : board) Arrays.fill(row, '.'); //@2
        Set<Integer> cols = new HashSet<>(); //@3
        Set<Integer> diag1 = new HashSet<>(); //@4
        Set<Integer> diag2 = new HashSet<>(); //@5
        List<List<String>> ans = new ArrayList<>(); //@6
        bt(0, n, board, cols, diag1, diag2, ans); //@23
        return ans; //@24
    }
    void bt(int r, int n, char[][] board, Set<Integer> cols, Set<Integer> diag1, Set<Integer> diag2, List<List<String>> ans) { //@7
        if (r == n) { //@8
            List<String> copy = new ArrayList<>(); //@9
            for (char[] row : board) copy.add(new String(row)); //@9
            ans.add(copy); //@9
            return; //@10
        }
        for (int c = 0; c < n; c++) { //@11
            if (cols.contains(c) || diag1.contains(r - c) || diag2.contains(r + c)) //@12
                continue; //@13
            board[r][c] = 'Q'; //@14
            cols.add(c); //@15
            diag1.add(r - c); //@16
            diag2.add(r + c); //@17
            bt(r + 1, n, board, cols, diag1, diag2, ans); //@18
            board[r][c] = '.'; //@19
            cols.remove(c); //@20
            diag1.remove(r - c); //@21
            diag2.remove(r + c); //@22
        }
    }
}`,
  easy: [
    [6, 'Keep three sets for attacked columns, main diagonals (r − c), and anti-diagonals (r + c).'],
    [13, 'When r reaches n, snapshot the board. Otherwise skip any attacked column.'],
    [22, 'Place "Q", mark its three lines, recurse to r + 1, then undo everything on backtrack.'],
  ],
  quiz: [
    { at: 2, q: 'Why does `r − c` uniquely identify every top-left to bottom-right diagonal?', o: ['Moving down-right adds +1 to both r and c, so r − c stays constant', 'It measures distance from the center', 'It is always positive'], a: 0, why: '(r+1) − (c+1) = r − c. Similarly, r + c stays constant along every top-right to bottom-left diagonal.' },
    { at: 4, q: 'How many distinct solutions exist for n = 4?', o: ['1', '2', '4'], a: 1, why: 'The two solutions are mirror images of each other.' },
  ],
  want: '[[".Q..", "...Q", "Q...", "..Q."], ["..Q.", "Q...", "...Q", ".Q.."]]',
  more: [[() => [1], '[["Q"]]'], [() => [2], '[]'], [() => [3], '[]']],
  build: {
    in: () => [4],
    view: { grid: ['board'], skin: { board: 'queen' }, hide: ['cols', 'diag1', 'diag2'] },
    lines: [
      [8, 'When is a full placement complete?', 'Placing a queen in all n rows (r == n) finishes a solution.'],
      [12, 'Check column and both diagonal attacks in O(1).', 'Skipping attacked squares avoids scanning the board.'],
      [14, 'Place a queen on (r, c).', 'Now row r holds its queen.'],
      [18, 'Move down to place the next row.', 'Recursive calls place one queen per row.'],
      [19, 'Clear (r, c) when backtracking.', 'Removing the queen lets the loop test the next column.'],
    ],
    traps: [
      [12, 'if (cols.contains(c) || diag1.contains(r - c))', 'if c in cols or (r - c) in diag1:', 'Ignoring anti-diagonals (r + c) lets queens attack diagonally from top-right to bottom-left.'],
      [19, ';', 'pass', 'Leaving old queens on the board corrupts later rows and solutions.'],
    ],
  },
  run(t) {
    const n = 4;
    const b = Array.from({ length: n }, () => Array(n).fill('.'));
    const cols = new Set(), d1 = new Set(), d2 = new Set();
    let found = 0;
    const qHi = (extra = {}) => {
      const h = { ...extra };
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (b[r][c] === 'Q' && !h[`${r},${c}`]) h[`${r},${c}`] = 'ok';
      return h;
    };
    t('Empty 4×4 board', 'Place one queen per row with no shared column, r−c diagonal, or r+c diagonal.', 7, grid('board', b, { skin: 'queen' }), vars({ row: 0, solutions: 0 }));
    const bt = (r) => {
      if (r === n) {
        found++;
        t(`Solution #${found}!`, 'All 4 queens sit safely. Snapshot the board, then backtrack for more.', 9, grid('board', b, { skin: 'queen', hi: qHi() }), vars({ row: r, solutions: found }));
        return;
      }
      for (let c = 0; c < n; c++) {
        if (cols.has(c) || d1.has(r - c) || d2.has(r + c)) continue;
        b[r][c] = 'Q'; cols.add(c); d1.add(r - c); d2.add(r + c);
        if (found === 0 || (r === 0 && c === 2)) {
          t(`Place Q at (${r}, ${c})`, `Column ${c}, diag1 (${r - c}), and diag2 (${r + c}) are all free.`, 14, grid('board', b, { skin: 'queen', hi: qHi({ [`${r},${c}`]: 'on' }) }), vars({ row: r, col: c, d1: r - c, d2: r + c, solutions: found }));
        }
        bt(r + 1);
        b[r][c] = '.'; cols.delete(c); d1.delete(r - c); d2.delete(r + c);
      }
    };
    bt(0);
    t('All 2 solutions found', 'Both valid 4-Queen arrangements were discovered via backtracking.', 24, grid('board', b, { skin: 'queen' }), vars({ solutions: found }));
  },
});

// ---------- 139. Word Break ----------
addA2Z({
  n: 139, slug: 'word-break', title: 'Word Break', topic: S7, diff: 'Medium',
  ask: 'Given a string s and a dictionary of words, return true if s can be segmented into a space-separated sequence of one or more dictionary words.',
  input: 's = "leetcode", wordDict = ["leet", "code"]',
  idea: 'Recursively try every prefix s[i:j] that exists in wordDict and check whether the suffix starting at j also breaks cleanly. Memoize each index i so failed suffixes are never recomputed.',
  time: 'O(n² · k)', space: 'O(n)',
  code: `
def wordBreak(s, wordDict):
    words = set(wordDict)
    memo = {}
    def dfs(i):
        if i == len(s):
            return True
        if i in memo:
            return memo[i]
        for j in range(i + 1, len(s) + 1):
            if s[i:j] in words and dfs(j):
                memo[i] = True
                return True
        memo[i] = False
        return False
    return dfs(0)`,
  java: `
class Solution {
    public boolean wordBreak(String s, List<String> wordDict) { //@1
        Set<String> words = new HashSet<>(wordDict); //@2
        Map<Integer, Boolean> memo = new HashMap<>(); //@3
        return dfs(0, s, words, memo); //@15
    }
    boolean dfs(int i, String s, Set<String> words, Map<Integer, Boolean> memo) { //@4
        if (i == s.length()) //@5
            return true; //@6
        if (memo.containsKey(i)) //@7
            return memo.get(i); //@8
        for (int j = i + 1; j <= s.length(); j++) { //@9
            if (words.contains(s.substring(i, j)) && dfs(j, s, words, memo)) { //@10
                memo.put(i, true); //@11
                return true; //@12
            }
        }
        memo.put(i, false); //@13
        return false; //@14
    }
}`,
  easy: [
    [6, 'Reaching index len(s) means every prefix matched a dictionary word.'],
    [8, 'If we already solved starting index i, return its cached True/False result.'],
    [14, 'Try every end j: if s[i:j] is in words and the rest dfs(j) works, cache True; otherwise cache False.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we check `if i in memo:` before looping?', o: ['To avoid exponential re-work on overlapping suffixes', 'Because sets cannot be iterated twice', 'To keep slices shorter'], a: 0, why: 'Different splits can land on the same index i; caching ensures each index is solved at most once.' },
    { at: 3, q: 'For "catsandog" with ["cats", "dog", "sand", "and", "cat"], why does "cat" + "sand" fail?', o: ['"sand" is not in the dict', 'The remaining suffix "og" cannot be formed', 'Words cannot overlap'], a: 1, why: 'Both "cat" + "sand" and "cats" + "and" leave "og", which is memoized as False.' },
  ],
  want: 'True',
  more: [
    [() => ['applepenapple', ['apple', 'pen']], 'True'],
    [() => ['catsandog', ['cats', 'dog', 'sand', 'and', 'cat']], 'False'],
    [() => ['cars', ['car', 'ca', 'rs']], 'True'],
  ],
  build: {
    in: () => ['leetcode', ['leet', 'code']],
    view: { hide: ['words'] },
    lines: [
      [6, 'Return True once index i reaches the end of s.', 'Every prefix along the call chain matched a word.'],
      [9, 'Try every prefix end j up to and including len(s).', 'Remember slices exclude the end index j.'],
      [10, 'Both the prefix word AND the remaining suffix must succeed.', 'Checking s[i:j] in words and dfs(j) validates the whole chain.'],
      [11, 'Cache a successful index before returning True.', 'Saving True avoids re-checking known-good suffixes.'],
    ],
    traps: [
      [9, 'for (int j = i + 1; j < s.length(); j++) {', 'for j in range(i + 1, len(s)):', 'Stopping before len(s) never slices up to the last character, so "leetcode" fails to match "code".'],
      [10, 'if (words.contains(s.substring(i, j))) {', 'if s[i:j] in words:', 'Matching only a prefix without checking dfs(j) wrongly returns True for "catsandog".'],
    ],
  },
  run(t) {
    const s = 'leetcode', dict = ['leet', 'code'], memo = {};
    t('Goal: split "leetcode"', 'Check if "leetcode" breaks into words from ["leet", "code"].', 4, arr('s', s), arr('wordDict', dict, { wide: true }), map('memo', memo));
    t('Try prefixes from i = 0', '"l", "le", "lee" are not in wordDict.', 9, arr('s', s, { win: [0, 2], hi: rng(0, 2, 'bad') }), arr('wordDict', dict, { wide: true }), map('memo', memo), vars({ i: 0, slice: '"lee"' }));
    t('Match "leet" (0..4)', '"leet" is in wordDict! Recurse to dfs(4).', 10, arr('s', s, { win: [0, 3], hi: rng(0, 3, 'ok') }), arr('wordDict', dict, { wide: true, hi: { 0: 'ok' } }), map('memo', memo), vars({ i: 0, j: 4, slice: '"leet"' }));
    t('Match "code" (4..8)', '"code" is in wordDict! Recurse to dfs(8).', 10, arr('s', s, { win: [4, 7], hi: { ...rng(0, 3, 'dim'), ...rng(4, 7, 'ok') } }), arr('wordDict', dict, { wide: true, hi: { 1: 'ok' } }), map('memo', memo), vars({ i: 4, j: 8, slice: '"code"' }));
    memo[4] = 'T'; memo[0] = 'T';
    t('Reached i = 8 → True', 'dfs(8) hits the base case and returns True. Cache memo[4] = memo[0] = True.', 6, arr('s', s, { hi: all(s.length, 'ok') }), arr('wordDict', dict, { wide: true, hi: all(2, 'ok') }), map('memo', memo, { hi: { 0: 'ok', 4: 'ok' } }), vars({ result: 'True' }));
  },
});

// ---------- 37. Sudoku Solver ----------
const SUDOKU_IN = [
  ['5', '3', '4', '6', '7', '8', '9', '.', '2'],
  ['6', '7', '2', '1', '9', '5', '3', '4', '8'],
  ['1', '9', '8', '3', '4', '2', '5', '6', '7'],
  ['8', '5', '9', '7', '6', '1', '4', '2', '3'],
  ['4', '2', '6', '8', '5', '3', '7', '9', '1'],
  ['7', '1', '3', '9', '2', '4', '8', '5', '6'],
  ['.', '6', '1', '5', '.', '7', '2', '8', '4'],
  ['2', '8', '.', '4', '1', '9', '6', '3', '5'],
  ['.', '4', '5', '2', '8', '6', '1', '7', '9'],
];
const SUDOKU_SOLVED = [
  ['5', '3', '4', '6', '7', '8', '9', '1', '2'],
  ['6', '7', '2', '1', '9', '5', '3', '4', '8'],
  ['1', '9', '8', '3', '4', '2', '5', '6', '7'],
  ['8', '5', '9', '7', '6', '1', '4', '2', '3'],
  ['4', '2', '6', '8', '5', '3', '7', '9', '1'],
  ['7', '1', '3', '9', '2', '4', '8', '5', '6'],
  ['9', '6', '1', '5', '3', '7', '2', '8', '4'],
  ['2', '8', '7', '4', '1', '9', '6', '3', '5'],
  ['3', '4', '5', '2', '8', '6', '1', '7', '9'],
];
const sudokuWant = '[' + SUDOKU_SOLVED.map((r) => '[' + r.map((c) => `"${c}"`).join(', ') + ']').join(', ') + ']';
const SUDOKU_BACKTRACK = [
  ['5', '3', '4', '6', '7', '8', '9', '1', '2'],
  ['6', '7', '2', '1', '9', '5', '3', '4', '8'],
  ['1', '9', '8', '3', '4', '2', '5', '6', '7'],
  ['8', '5', '9', '7', '6', '1', '4', '2', '3'],
  ['4', '2', '6', '8', '5', '3', '7', '9', '1'],
  ['7', '1', '3', '9', '2', '4', '8', '5', '6'],
  ['9', '6', '1', '5', '3', '7', '2', '8', '4'],
  ['2', '8', '.', '4', '1', '9', '6', '3', '5'],
  ['3', '4', '.', '2', '8', '6', '1', '7', '9'],
];

addA2Z({
  n: 37, slug: 'sudoku-solver', title: 'Sudoko Solver', topic: S7, diff: 'Hard',
  ask: 'Fill every empty "." cell in a 9 × 9 Sudoku board so each row, column, and 3 × 3 box contains the digits 1–9 once.',
  input: '9×9 board with 5 empty cells (".")',
  idea: 'Collect the empty coordinates once and track used digits per row, column, and 3×3 box in sets. For each empty cell, try digits 1–9 that are free; recurse and undo if a later cell gets stuck.',
  time: 'O(9^E)', space: 'O(E)',
  code: `
def solveSudoku(board):
    rows = [set() for _ in range(9)]
    cols = [set() for _ in range(9)]
    boxes = [set() for _ in range(9)]
    empty = []
    for r in range(9):
        for c in range(9):
            if board[r][c] == ".":
                empty.append((r, c))
            else:
                ch = board[r][c]
                rows[r].add(ch)
                cols[c].add(ch)
                boxes[(r // 3) * 3 + c // 3].add(ch)
    def bt(idx):
        if idx == len(empty):
            return True
        r, c = empty[idx]
        b = (r // 3) * 3 + c // 3
        for d in "123456789":
            if d in rows[r] or d in cols[c] or d in boxes[b]:
                continue
            board[r][c] = d
            rows[r].add(d)
            cols[c].add(d)
            boxes[b].add(d)
            if bt(idx + 1):
                return True
            board[r][c] = "."
            rows[r].remove(d)
            cols[c].remove(d)
            boxes[b].remove(d)
        return False
    bt(0)
    return board`,
  java: `
class Solution {
    public char[][] solveSudoku(char[][] board) { //@1
        Set<Character>[] rows = new HashSet[9]; //@2
        Set<Character>[] cols = new HashSet[9]; //@3
        Set<Character>[] boxes = new HashSet[9]; //@4
        for (int i = 0; i < 9; i++) { rows[i] = new HashSet<>(); cols[i] = new HashSet<>(); boxes[i] = new HashSet<>(); } //@2,3,4
        List<int[]> empty = new ArrayList<>(); //@5
        for (int r = 0; r < 9; r++) { //@6
            for (int c = 0; c < 9; c++) { //@7
                if (board[r][c] == '.') empty.add(new int[]{r, c}); //@8,9
                else { //@10
                    char ch = board[r][c]; //@11
                    rows[r].add(ch); //@12
                    cols[c].add(ch); //@13
                    boxes[(r / 3) * 3 + c / 3].add(ch); //@14
                }
            }
        }
        bt(0, board, empty, rows, cols, boxes); //@34
        return board; //@35
    }
    boolean bt(int idx, char[][] board, List<int[]> empty, Set<Character>[] rows, Set<Character>[] cols, Set<Character>[] boxes) { //@15
        if (idx == empty.size()) //@16
            return true; //@17
        int r = empty.get(idx)[0], c = empty.get(idx)[1]; //@18
        int b = (r / 3) * 3 + c / 3; //@19
        for (char d = '1'; d <= '9'; d++) { //@20
            if (rows[r].contains(d) || cols[c].contains(d) || boxes[b].contains(d)) //@21
                continue; //@22
            board[r][c] = d; //@23
            rows[r].add(d); //@24
            cols[c].add(d); //@25
            boxes[b].add(d); //@26
            if (bt(idx + 1, board, empty, rows, cols, boxes)) //@27
                return true; //@28
            board[r][c] = '.'; //@29
            rows[r].remove(d); //@30
            cols[c].remove(d); //@31
            boxes[b].remove(d); //@32
        }
        return false; //@33
    }
}`,
  easy: [
    [14, 'Scan once to record empty cells and fill the used-digit sets for rows, columns, and 3×3 boxes.'],
    [22, 'At empty[idx], skip any digit 1–9 already present in its row, column, or box.'],
    [32, 'Place the digit, recurse; if that leads to a dead end, erase it and try the next digit.'],
  ],
  quiz: [
    { at: 1, q: 'Which formula maps cell (r, c) to its 3 × 3 box index (0..8)?', o: ['(r // 3) * 3 + c // 3', 'r + c', '(r % 3) * 3 + c % 3'], a: 0, why: 'Integer division selects the box row (0, 1, 2) and box column (0, 1, 2).' },
    { at: 4, q: 'What happens if you call `bt(idx + 1)` without returning True when it succeeds?', o: ['It runs faster', 'Backtracking keeps running and erases the solved board back to "."', 'It throws an error'], a: 1, why: 'After a solution is found, returning True immediately preserves the filled digits.' },
  ],
  want: sudokuWant,
  more: [[() => [SUDOKU_BACKTRACK.map((r) => [...r])], sudokuWant]],
  build: {
    in: () => [SUDOKU_IN.map((r) => [...r])],
    view: { grid: ['board'], hide: ['rows', 'cols', 'boxes', 'empty'] },
    lines: [
      [16, 'When is the Sudoku completely solved?', 'idx == len(empty) means every blank cell is filled validly.'],
      [21, 'Reject digits that violate row, column, or box rules.', 'Checking all three sets takes O(1).'],
      [24, 'Record digit d in its row set after placing it.', 'Now deeper calls know row r already contains d.'],
      [27, 'Stop searching the moment a full solution returns True.', 'Returning True preserves the filled digits.'],
    ],
    traps: [
      [21, 'if (rows[r].contains(d) && cols[c].contains(d) && boxes[b].contains(d))', 'if d in rows[r] and d in cols[c] and d in boxes[b]:', 'Using `and` instead of `or` accepts duplicate digits whenever any one of the three sets is missing d.'],
      [27, 'if (!bt(idx + 1, board, empty, rows, cols, boxes))', 'if not bt(idx + 1):', 'Negating the check keeps searching and erasing even after a valid solution is found, or stops on a dead end.'],
    ],
  },
  run(t) {
    const b = SUDOKU_IN.map((r) => [...r]);
    const hi = { '0,7': 'on', '6,0': 'on', '6,4': 'on', '7,2': 'on', '8,0': 'on' };
    t('5 empty cells to fill', 'Each "." needs a digit free in its row, column, and 3×3 box.', 5, grid('board', b, { hi }), vars({ remaining: 5 }));
    b[0][7] = '1'; hi['0,7'] = 'ok';
    t('Place 1 at (0, 7)', 'Only "1" fits row 0, col 7, and box 2.', 23, grid('board', b, { hi: { ...hi, '0,7': 'on' } }), vars({ r: 0, c: 7, digit: '1', remaining: 4 }));
    b[6][0] = '3'; b[6][4] = '9'; b[7][2] = '7';
    t('Dead-end guess at (6, 0)', 'Trying "3" at (6, 0), "9" at (6, 4), and "7" at (7, 2) leaves NO legal digit for (8, 0)!', 33, grid('board', b, { hi: { ...hi, '6,0': 'bad', '6,4': 'bad', '8,0': 'bad' } }), vars({ r: 8, c: 0, conflict: 'no digit' }));
    b[6][0] = '.'; b[6][4] = '.'; b[7][2] = '.';
    t('Backtrack and erase', 'Reset dead-end guesses back to "." and try the next candidate at (6, 0).', 29, grid('board', b, { hi: { ...hi, '6,0': 'on' } }), vars({ r: 6, c: 0, backtrack: 'true' }));
    b[6][0] = '9'; hi['6,0'] = 'ok';
    b[6][4] = '3'; hi['6,4'] = 'ok';
    b[7][2] = '7'; hi['7,2'] = 'ok';
    b[8][0] = '3'; hi['8,0'] = 'ok';
    t('Sudoku solved!', 'Trying "9" at (6, 0) fills (6, 4)=3, (7, 2)=7, (8, 0)=3 cleanly → return True.', 17, grid('board', b, { hi }), vars({ result: 'solved' }));
  },
});

// ---------- 282. Expression Add Operators ----------
addA2Z({
  n: 282, slug: 'expression-add-operators', title: 'Expression Add Operators', topic: S7, diff: 'Hard',
  ask: 'Insert +, −, or * between digits of num (without reordering them) so the expression evaluates to target. Return all valid expressions.',
  input: 'num = "123", target = 6',
  idea: 'At each step slice the next operand s = num[i:j] (stopping if s has a leading zero like "05"). Track both the running value `val` and the last signed term `prev` so multiplication undoes `prev` and applies precedence: `val − prev + prev × cur`.',
  time: 'O(4ⁿ · n)', space: 'O(n)',
  code: `
def addOperators(num, target):
    ans = []
    def bt(i, expr, val, prev):
        if i == len(num):
            if val == target:
                ans.append(expr)
            return
        for j in range(i + 1, len(num) + 1):
            s = num[i:j]
            if len(s) > 1 and s[0] == "0":
                break
            cur = int(s)
            if i == 0:
                bt(j, s, cur, cur)
            else:
                bt(j, expr + "+" + s, val + cur, cur)
                bt(j, expr + "-" + s, val - cur, -cur)
                bt(j, expr + "*" + s, val - prev + prev * cur, prev * cur)
    bt(0, "", 0, 0)
    return ans`,
  java: `
class Solution {
    public List<String> addOperators(String num, int target) { //@1
        List<String> ans = new ArrayList<>(); //@2
        bt(0, "", 0, 0, num, target, ans); //@19
        return ans; //@20
    }
    void bt(int i, String expr, long val, long prev, String num, int target, List<String> ans) { //@3
        if (i == num.length()) { //@4
            if (val == target) //@5
                ans.add(expr); //@6
            return; //@7
        }
        for (int j = i + 1; j <= num.length(); j++) { //@8
            String s = num.substring(i, j); //@9
            if (s.length() > 1 && s.charAt(0) == '0') //@10
                break; //@11
            long cur = Long.parseLong(s); //@12
            if (i == 0) //@13
                bt(j, s, cur, cur, num, target, ans); //@14
            else { //@15
                bt(j, expr + "+" + s, val + cur, cur, num, target, ans); //@16
                bt(j, expr + "-" + s, val - cur, -cur, num, target, ans); //@17
                bt(j, expr + "*" + s, val - prev + prev * cur, prev * cur, num, target, ans); //@18
            }
        }
    }
}`,
  easy: [
    [7, 'When all digits are used, save expr if its evaluated value equals target.'],
    [11, 'Disallow multi-digit numbers with a leading zero (like "05"), while still allowing single "0".'],
    [18, 'Try +, −, and *; for * undo prev first so multiplication binds tighter than + and −.'],
  ],
  quiz: [
    { at: 2, q: 'In "2+3*2", after "2+3" we have val = 5 and prev = 3. What does `* 2` compute?', o: ['5 × 2 = 10', '5 − 3 + 3 × 2 = 8', '2 + 3 + 2 = 7'], a: 1, why: 'We roll back the +3, multiply 3 × 2 = 6, and add it back to 2 to get 8.' },
    { at: 3, q: 'Why do we check `len(s) > 1 and s[0] == "0"` instead of just `s[0] == "0"`?', o: ['"0" itself is a valid single-digit operand', 'Leading zeros are allowed for *', 'To skip even numbers'], a: 0, why: 'In "105", "1*0+5" uses single digit "0" validly, while "05" is illegal.' },
  ],
  want: '["1+2+3", "1*2*3"]',
  more: [[() => ['232', 8], '["2+3*2", "2*3+2"]'], [() => ['105', 5], '["1*0+5", "10-5"]']],
  build: {
    in: () => ['123', 6],
    lines: [
      [5, 'When do we save an expression?', 'Only at the end of num when val == target.'],
      [10, 'Reject invalid leading-zero operands.', 'Numbers longer than 1 digit cannot start with "0".'],
      [13, 'The first number takes no operator before it.', 'When i == 0, start expr with s itself.'],
      [18, 'Apply multiplication with correct precedence.', 'Subtract prev before adding prev × cur.'],
    ],
    traps: [
      [10, 'if (s.charAt(0) == \'0\')', 'if s[0] == "0":', 'Rejecting single "0" as well drops valid expressions like "1*0+5" on input "105".'],
      [18, 'bt(j, expr + "*" + s, val * cur, cur, num, target, ans);', 'bt(j, expr + "*" + s, val * cur, cur)', 'Ignoring multiplication precedence evaluates "2+3*2" as (2+3)*2 = 10 instead of 8.'],
    ],
  },
  run(t) {
    const num = '123', target = 6, ans = [];
    t('Target: 6 from "123"', 'Try slicing operands and inserting +, −, or * while preserving multiplication precedence.', 3, arr('num', num), arr('ans', ans, { wide: true }), vars({ target }));
    t('Start with "1"', 'First operand takes no operator: val = 1, prev = 1.', 14, arr('num', num, { win: [0, 0], hi: { 0: 'on' } }), arr('ans', ans, { wide: true }), vars({ expr: '"1"', val: 1, prev: 1 }));
    t('Branch "1+2"', 'Add 2: val = 3, prev = 2.', 16, arr('num', num, { win: [0, 1], hi: { 0: 'ok', 1: 'on' } }), arr('ans', ans, { wide: true }), vars({ expr: '"1+2"', val: 3, prev: 2 }));
    ans.push('1+2+3');
    t('Match "1+2+3" = 6', 'Add 3: val = 6 == target! Record "1+2+3".', 6, arr('num', num, { hi: all(3, 'ok') }), arr('ans', ans, { wide: true, hi: { 0: 'ok' } }), vars({ expr: '"1+2+3"', val: 6, prev: 3 }));
    t('Try "1+2*3" = 7', 'Undo prev = 2, then 3 − 2 + 2×3 = 7 ≠ 6.', 18, arr('num', num, { hi: { 0: 'ok', 1: 'ok', 2: 'bad' } }), arr('ans', ans, { wide: true }), vars({ expr: '"1+2*3"', val: 7, prev: 6 }));
    ans.push('1*2*3');
    t('Match "1*2*3" = 6', 'From "1*2" (val = 2, prev = 2), × 3 gives 2 − 2 + 2×3 = 6! Record "1*2*3".', 6, arr('num', num, { hi: all(3, 'ok') }), arr('ans', ans, { wide: true, hi: { 1: 'ok' } }), vars({ expr: '"1*2*3"', val: 6, prev: 6 }));
    t('Finished', 'Two expressions reach 6: "1+2+3" and "1*2*3".', 20, arr('ans', ans, { wide: true, hi: all(2, 'ok') }));
  },
});
