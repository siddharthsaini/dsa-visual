// Step 1: Learn the basics (12 non-LeetCode Striver A2Z entries, a1..a12).
import { addExt } from './reg.js';
import { A2Z_EXT_META } from './meta.js';
import { arr, vars, map, all, rng } from '../trace.js';

const M = Object.fromEntries(A2Z_EXT_META.map((x) => [x.n, x]));
const C = String.raw;
const J = String.raw;

// ---------- a1: Count Digits ----------
addExt({
  n: 'a1', slug: M.a1.slug, title: M.a1.title, topic: M.a1.step, diff: M.a1.diff, url: M.a1.url,
  ask: 'Given a non-negative integer, count how many base-10 digits it has.',
  input: 'n = 4567',
  idea: 'Zero has one digit by definition. Otherwise repeatedly divide by 10 to peel off the last digit and bump the counter.',
  time: 'O(log₁₀ n)', space: 'O(1)',
  code: `
def countDigits(n):
    if n == 0:
        return 1
    count = 0
    while n > 0:
        n //= 10
        count += 1
    return count`,
  cpp: C`
int countDigits(int n) { //@1
    if (n == 0) { //@2
        return 1; //@3
    }
    int count = 0; //@4
    while (n > 0) { //@5
        n /= 10; //@6
        count++; //@7
    }
    return count; //@8
}`,
  cppTraps: [
    'while (n >= 0) {',
    'n /= 100;',
  ],
  java: J`
public int countDigits(int n) { //@1
    if (n == 0) { //@2
        return 1; //@3
    }
    int count = 0; //@4
    while (n > 0) { //@5
        n /= 10; //@6
        count++; //@7
    }
    return count; //@8
}`,
  easy: [
    [3, 'If the number is 0, stop right away and answer 1.'],
    [5, 'Otherwise keep going while the number is still above 0.'],
    [7, 'Each round chops off the last digit by dividing by 10 and adds 1 to the count.'],
    [8, 'When nothing is left, the count is how many digits we had.'],
  ],
  quiz: [
    { at: 1, q: 'Why do we handle n == 0 before the loop?', o: ['0 has 1 digit, but the loop would skip it', 'Dividing 0 by 10 crashes'], a: 0, why: 'The loop only runs while n > 0, so without the check, 0 would return 0 digits instead of 1.' },
    { at: 3, q: 'After dividing 456 by 10 with integer division, what is n?', o: ['45', '46', '4'], a: 0, why: 'Integer division drops the remainder (6), leaving 45.' },
  ],
  build: {
    in: () => [4567],
    lines: [
      [2, 'Zero has one digit, not zero. Check for it before the loop.', 'Zero is handled; any positive number enters the count.'],
      [5, 'Keep stripping digits as long as something is left.', 'The loop checks n > 0, but n never shrinks yet.'],
      [6, 'Drop the rightmost digit using integer division by 10.', 'Digits are stripped and counted one by one.'],
    ],
    traps: [
      [5, 'while (n >= 0) {', 'while n >= 0:', 'Once n reaches 0, 0 // 10 stays 0, so the loop runs forever.'],
      [6, 'n /= 100;', 'n //= 100', 'Dividing by 100 drops two digits per round and undercounts the number.'],
    ],
  },
  want: '4',
  more: [[() => [0], '1'], [() => [9], '1'], [() => [10000], '5']],
  run(t) {
    let n = 4567, count = 0;
    const orig = String(n);
    t('Start with n = 4567', 'We peel off one digit at a time by dividing by 10 until `n` hits 0.', 2, arr('digits', orig), vars({ n, count }));
    while (n > 0) {
      const d = n % 10;
      const next = Math.floor(n / 10);
      const remLen = next > 0 ? String(next).length : 0;
      const hi = {};
      if (remLen > 0) Object.assign(hi, rng(0, remLen - 1, 'on'));
      hi[remLen] = 'bad';
      for (let k = remLen + 1; k < orig.length; k++) hi[k] = 'ok';
      count++;
      t(`Drop digit ${d}`, `${n} // 10 = ${next}. We peeled off ${d}, so \`count\` becomes ${count}.`, 6, arr('digits', orig, { hi }), vars({ n: next, dropped: d, count }));
      n = next;
    }
    t('All digits counted', '`n` is now 0, so the loop stops. The answer is 4.', 8, arr('digits', orig, { hi: all(orig.length, 'ok') }), vars({ n, count }));
  },
});

// ---------- a2: GCD Or HCF ----------
addExt({
  n: 'a2', slug: M.a2.slug, title: M.a2.title, topic: M.a2.step, diff: M.a2.diff, url: M.a2.url,
  ask: 'Find the greatest common divisor (highest common factor) of two non-negative integers.',
  input: 'a = 48, b = 18',
  idea: 'Euclidean algorithm: replacing (a, b) with (b, a % b) preserves their gcd while shrinking the pair rapidly until b reaches 0.',
  time: 'O(log min(a, b))', space: 'O(1)',
  code: `
def findGcd(a, b):
    while b > 0:
        rem = a % b
        a = b
        b = rem
    return a`,
  cpp: C`
int findGcd(int a, int b) { //@1
    while (b > 0) { //@2
        int rem = a % b; //@3
        a = b; //@4
        b = rem; //@5
    }
    return a; //@6
}`,
  cppTraps: [
    'while (a > 0) {',
    'int rem = b % a;',
  ],
  java: J`
public int findGcd(int a, int b) { //@1
    while (b > 0) { //@2
        int rem = a % b; //@3
        a = b; //@4
        b = rem; //@5
    }
    return a; //@6
}`,
  easy: [
    [2, 'Keep looping while the second number is not 0.'],
    [5, 'Take the remainder of a divided by b, then shift (b, remainder) into (a, b).'],
    [6, 'When b hits 0, a is the greatest common divisor.'],
  ],
  quiz: [
    { at: 2, q: 'After computing 48 % 18 = 12, what is the next pair (a, b)?', o: ['(18, 12)', '(48, 12)', '(12, 18)'], a: 0, why: 'The old b becomes the new a, and the remainder becomes the new b.' },
    { at: 6, q: 'We now have a = 12 and b = 6. What is 12 % 6?', o: ['0', '2', '6'], a: 0, why: '6 divides 12 evenly, so the remainder is 0 and the next step stops with gcd = 6.' },
  ],
  build: {
    in: () => [48, 18],
    lines: [
      [2, 'Stop only when b becomes 0, so a % b never divides by zero.', 'The loop runs while b > 0, but the pair never updates yet.'],
      [3, 'Compute the remainder when a is divided by b.', 'The remainder is ready, but a and b still hold their old values.'],
      [4, 'Move b into a before overwriting b.', 'a shifts to b, now b needs the remainder.'],
      [5, 'Store the remainder into b to shrink the pair.', 'The pair shrinks until b reaches 0, returning the gcd.'],
    ],
    traps: [
      [2, 'while (a > 0) {', 'while a > 0:', 'When b reaches 0, a % b divides by zero. Stop as soon as b is 0.'],
      [3, 'int rem = b % a;', 'rem = b % a', 'The remainder must be a % b. Swapping them breaks the shrinking step when a > b.'],
    ],
  },
  want: '6',
  more: [[() => [12, 15], '3'], [() => [7, 13], '1'], [() => [20, 0], '20']],
  run(t) {
    let a = 48, b = 18;
    const hist = [];
    t('Start with (48, 18)', 'Any common divisor of `a` and `b` also divides `a % b`. So we replace `(a, b)` with `(b, a % b)`.', 2, arr('pairs', [`(${a}, ${b})`], { wide: true }), vars({ a, b }));
    hist.push(`(${a}, ${b})`);
    while (b > 0) {
      const rem = a % b;
      t(`${a} % ${b} = ${rem}`, `Remainder is ${rem}. Next pair will be (${b}, ${rem}).`, 3, arr('pairs', hist, { wide: true }), vars({ a, b, rem }));
      a = b; b = rem;
      hist.push(`(${a}, ${b})`);
      t(`Shift to (${a}, ${b})`, `\`a\` takes old \`b\`, and \`b\` takes the remainder.`, 5, arr('pairs', hist, { wide: true, hi: { [hist.length - 1]: b === 0 ? 'ok' : 'on' } }), vars({ a, b }));
    }
    t('GCD found', `\`b\` is 0, so the loop ends. The GCD is \`a = ${a}\`.`, 6, arr('pairs', hist, { wide: true, hi: { [hist.length - 1]: 'ok' } }), vars({ a, b }));
  },
});

// ---------- a3: Print all Divisors ----------
addExt({
  n: 'a3', slug: M.a3.slug, title: M.a3.title, topic: M.a3.step, diff: M.a3.diff, url: M.a3.url,
  ask: 'Return all positive divisors of an integer n in ascending order.',
  input: 'n = 36',
  idea: 'Divisors come in pairs (i, n // i). Walking i only up to √n finds every pair; collecting the large halves separately and reversing gives sorted order with no sort step.',
  time: 'O(√n)', space: 'O(√n)',
  code: `
def printDivisors(n):
    small = []
    large = []
    i = 1
    while i * i <= n:
        if n % i == 0:
            small.append(i)
            if i != n // i:
                large.append(n // i)
        i += 1
    return small + large[::-1]`,
  cpp: C`
vector<int> printDivisors(int n) { //@1
    vector<int> small; //@2
    vector<int> large; //@3
    int i = 1; //@4
    while (i * i <= n) { //@5
        if (n % i == 0) { //@6
            small.push_back(i); //@7
            if (i != n / i) { //@8
                large.push_back(n / i); //@9
            }
        }
        i++; //@10
    }
    reverse(large.begin(), large.end()); //@11
    small.insert(small.end(), large.begin(), large.end()); //@11
    return small; //@11
}`,
  cppTraps: [
    'while (i * i < n) {',
    'if (i == n / i) {',
  ],
  java: J`
public List<Integer> printDivisors(int n) { //@1
    List<Integer> small = new ArrayList<>(); //@2
    List<Integer> large = new ArrayList<>(); //@3
    int i = 1; //@4
    while (i * i <= n) { //@5
        if (n % i == 0) { //@6
            small.add(i); //@7
            if (i != n / i) { //@8
                large.add(n / i); //@9
            }
        }
        i++; //@10
    }
    Collections.reverse(large); //@11
    small.addAll(large); //@11
    return small; //@11
}`,
  easy: [
    [5, 'Only test numbers i whose square is at most n.'],
    [9, 'Whenever i divides n, record i in small and its partner n // i in large (unless they match).'],
    [11, 'Reverse large so it runs smallest-to-biggest, then attach it after small.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we stop when i * i > n?', o: ['Any larger divisor was already paired with a smaller i', 'Numbers above √n cannot divide n'], a: 0, why: 'In every pair (i, n // i), at least one factor is ≤ √n, so we have already seen both.' },
    { at: 7, q: 'When i = 6 for n = 36, why do we skip adding n // i to large?', o: ['6 and 36 // 6 are the same number', '6 is too large'], a: 0, why: 'For a perfect square, i == n // i, so adding both would list 6 twice.' },
  ],
  build: {
    in: () => [36],
    lines: [
      [5, 'Stop only after checking up to and including √n.', 'We walk i up to √n, but do not check divisibility yet.'],
      [6, 'Check whether i divides n evenly.', 'Divisors are spotted, now add their larger partners too.'],
      [8, 'Avoid duplicating the middle divisor when n is a perfect square.', 'Pairs are collected cleanly without duplicates.'],
      [11, 'Glue the small divisors and reversed large divisors together.', 'All divisors come back in sorted ascending order.'],
    ],
    traps: [
      [5, 'while (i * i < n) {', 'while i * i < n:', 'For a perfect square like 36, the square root 6 is skipped when using < instead of <=.'],
      [8, 'if (i == n / i) {', 'if i == n // i:', 'This only adds the partner divisor when it equals i, dropping all larger paired divisors.'],
    ],
  },
  want: '[1, 2, 3, 4, 6, 9, 12, 18, 36]',
  more: [[() => [12], '[1, 2, 3, 4, 6, 12]'], [() => [7], '[1, 7]'], [() => [1], '[1]']],
  run(t) {
    const n = 36, small = [], large = [];
    t('Two buckets', 'We check `i` from 1 up to √36 = 6. Each hit gives a pair `(i, n // i)`.', 4, arr('small', small), arr('large', large), vars({ n, i: 1 }));
    for (let i = 1; i * i <= n; i++) {
      if (n % i === 0) {
        small.push(i);
        const partner = n / i;
        if (i !== partner) {
          large.push(partner);
          t(`Pair (${i}, ${partner})`, `36 % ${i} == 0, so add ${i} to \`small\` and ${partner} to \`large\`.`, 9, arr('small', small, { hi: { [small.length - 1]: 'ok' } }), arr('large', large, { hi: { [large.length - 1]: 'ok' } }), vars({ n, i, partner }));
        } else {
          t(`Square root ${i}`, `36 % ${i} == 0, and \`i == n // i\`, so add ${i} only once.`, 7, arr('small', small, { hi: { [small.length - 1]: 'on' } }), arr('large', large), vars({ n, i, partner }));
        }
      } else {
        t(`Skip ${i}`, `36 % ${i} = ${n % i}, not 0.`, 6, arr('small', small), arr('large', large), vars({ n, i }));
      }
    }
    const ans = [...small, ...[...large].reverse()];
    t('Combine in order', '`large` is descending, so reverse it and join after `small`.', 11, arr('divisors', ans, { hi: all(ans.length, 'ok') }));
  },
});

// ---------- a4: Check for Prime ----------
addExt({
  n: 'a4', slug: M.a4.slug, title: M.a4.title, topic: M.a4.step, diff: M.a4.diff, url: M.a4.url,
  ask: 'Return True if an integer n is prime (only divisible by 1 and itself), else False.',
  input: 'n = 29',
  idea: 'Numbers ≤ 1 are not prime. For larger n, test potential divisors from 2 up to √n — if none divide n, n is prime.',
  time: 'O(√n)', space: 'O(1)',
  code: `
def isPrime(n):
    if n <= 1:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True`,
  cpp: C`
bool isPrime(int n) { //@1
    if (n <= 1) { //@2
        return false; //@3
    }
    int i = 2; //@4
    while (i * i <= n) { //@5
        if (n % i == 0) { //@6
            return false; //@7
        }
        i++; //@8
    }
    return true; //@9
}`,
  cppTraps: [
    'while (i * i < n) {',
    'if (n % i != 0) {',
  ],
  java: J`
public boolean isPrime(int n) { //@1
    if (n <= 1) { //@2
        return false; //@3
    }
    int i = 2; //@4
    while (i * i <= n) { //@5
        if (n % i == 0) { //@6
            return false; //@7
        }
        i++; //@8
    }
    return true; //@9
}`,
  easy: [
    [3, 'Numbers 1 and below are not prime.'],
    [8, 'Try dividing by every number from 2 up to √n. Any clean split means not prime.'],
    [9, 'If nothing divided n, it is prime.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we test i * i <= 29 instead of i < 29?', o: ['Any factor above √29 pairs with one below √29', 'Factors above 5 are impossible'], a: 0, why: 'If 29 had a factor larger than 5, its partner would be smaller than 5 and we would have found it first.' },
    { at: 5, q: 'We tried 2, 3, 4, and 5 and none divided 29. What happens at i = 6?', o: ['Stop: 6 × 6 = 36 > 29', 'Check 29 % 6 first'], a: 0, why: 'Since 36 > 29, the loop terminates and we return True.' },
  ],
  build: {
    in: () => [29],
    lines: [
      [5, 'Keep testing divisors while i * i does not exceed n.', 'We walk up to √n, now check if each i divides n.'],
      [6, 'If i divides n evenly, n is not prime.', 'Divisors reject n immediately.'],
      [9, 'No divisor was found up to √n, so n is prime.', 'Surviving the whole loop returns True.'],
    ],
    traps: [
      [5, 'while (i * i < n) {', 'while i * i < n:', 'For a square of a prime like 9 (3 × 3), strict < skips checking 3 and wrongly returns True.'],
      [6, 'if (n % i != 0) {', 'if n % i != 0:', 'Any non-divisor would immediately reject a prime number like 29.'],
    ],
  },
  want: 'True',
  more: [[() => [1], 'False'], [() => [9], 'False'], [() => [2], 'True'], [() => [15], 'False']],
  run(t) {
    const n = 29, tried = [];
    t('Check if 29 is prime', '29 > 1, so we test candidate divisors `i` starting at 2 while `i * i <= 29`.', 4, arr('tried', [2, 3, 4, 5]), vars({ n, i: 2, 'i*i': 4 }));
    for (let i = 2; i * i <= n; i++) {
      tried.push(i);
      const hi = {};
      for (let k = 0; k < tried.length; k++) hi[k] = 'ok';
      t(`Test i = ${i}`, `29 % ${i} = ${n % i} (not 0), so ${i} does not divide 29. Keep going.`, 6, arr('tried', [2, 3, 4, 5], { ptr: { i: i - 2 }, hi }), vars({ n, i, 'i*i': i * i, rem: n % i }));
    }
    t('No divisor found', 'Next is `i = 6`, and `6 * 6 = 36 > 29`. Nothing divided 29, so it is prime!', 9, arr('tried', [2, 3, 4, 5], { hi: all(4, 'ok') }), vars({ n, result: 'True' }));
  },
});

// ---------- a5: Understand recursion by print something N times ----------
addExt({
  n: 'a5', slug: M.a5.slug, title: M.a5.title, topic: M.a5.step, diff: M.a5.diff, url: M.a5.url,
  ask: 'Use recursion (no loops) to emit "Hi" exactly n times. We collect the outputs into a list so it can be checked.',
  input: 'n = 4',
  idea: 'Every recursive function needs a base case that stops the calls and a step that moves a counter closer to that base case.',
  time: 'O(n)', space: 'O(n)',
  code: `
def printNTimes(n):
    out = []
    def go(cnt):
        if cnt == n:
            return
        out.append("Hi")
        go(cnt + 1)
    go(0)
    return out`,
  cpp: C`
void go(int cnt, int n, vector<string>& out) { //@3
    if (cnt == n) { //@4
        return; //@5
    }
    out.push_back("Hi"); //@6
    go(cnt + 1, n, out); //@7
}
vector<string> printNTimes(int n) { //@1
    vector<string> out; //@2
    go(0, n, out); //@8
    return out; //@9
}`,
  cppTraps: [
    'if (cnt > n) {',
    'go(cnt, n, out);',
  ],
  java: J`
private void go(int cnt, int n, List<String> out) { //@3
    if (cnt == n) { //@4
        return; //@5
    }
    out.add("Hi"); //@6
    go(cnt + 1, n, out); //@7
}
public List<String> printNTimes(int n) { //@1
    List<String> out = new ArrayList<>(); //@2
    go(0, n, out); //@8
    return out; //@9
}`,
  easy: [
    [5, 'If the counter has reached n, stop recursing.'],
    [7, 'Add one "Hi" and call the function again with cnt + 1.'],
    [9, 'Start from 0 and return everything collected.'],
  ],
  quiz: [
    { at: 1, q: 'What happens if we forget the base case if cnt == n: return?', o: ['Recursion runs forever until stack overflow', 'It stops automatically at n'], a: 0, why: 'Without a stopping condition, go(cnt + 1) keeps calling itself endlessly.' },
    { at: 5, q: 'When cnt reaches 4 for n = 4, how many "Hi" values are already in out?', o: ['4', '3', '5'], a: 0, why: 'Counts 0, 1, 2, and 3 each appended one "Hi", so 4 are already recorded.' },
  ],
  build: {
    in: () => [4],
    lines: [
      [4, 'Stop once cnt reaches n so recursion terminates.', 'The base case is ready, now advance the counter.'],
      [7, 'Call go with cnt + 1 so each call moves closer to n.', 'The recursive call progresses toward n.'],
      [8, 'Kick off the recursion starting at cnt = 0.', 'go(0) runs, now return the collected outputs.'],
      [9, 'Return the list of emitted values.', 'All n copies of "Hi" are returned.'],
    ],
    traps: [
      [4, 'if (cnt > n) {', 'if cnt > n:', 'Stopping at cnt > n instead of cnt == n runs one extra call and prints N + 1 times.'],
      [7, 'go(cnt, n, out);', 'go(cnt)', 'Passing the same cnt never moves toward the base case and loops forever.'],
    ],
  },
  want: '["Hi", "Hi", "Hi", "Hi"]',
  more: [[() => [0], '[]'], [() => [2], '["Hi", "Hi"]'], [() => [1], '["Hi"]']],
  run(t) {
    const n = 4, out = [], stack = [];
    t('Start at go(0)', 'We call `go(0)` with an empty output list and empty call stack.', 8, arr('stack', stack), arr('out', out), vars({ n, cnt: 0 }));
    for (let cnt = 0; cnt < n; cnt++) {
      stack.push(`go(${cnt})`);
      out.push('Hi');
      t(`Frame go(${cnt})`, `cnt (${cnt}) != ${n}, so append "Hi" and prepare to call \`go(${cnt + 1})\`.`, 6, arr('stack', stack, { wide: true, hi: { [stack.length - 1]: 'on' } }), arr('out', out, { hi: { [out.length - 1]: 'ok' } }), vars({ n, cnt }));
    }
    stack.push(`go(${n})`);
    t(`Base case go(${n})`, `cnt == ${n}! Stop recursing and start unwinding the call stack.`, 4, arr('stack', stack, { wide: true, hi: { [stack.length - 1]: 'bad' } }), arr('out', out, { hi: all(out.length, 'ok') }), vars({ n, cnt: n }));
    t('Done', 'Every frame returns cleanly. We collected "Hi" 4 times.', 9, arr('out', out, { hi: all(out.length, 'ok') }));
  },
});

// ---------- a6: Print name N times using recursion ----------
addExt({
  n: 'a6', slug: M.a6.slug, title: M.a6.title, topic: M.a6.step, diff: M.a6.diff, url: M.a6.url,
  ask: 'Print a given name exactly n times using recursion. We return the list of printed strings.',
  input: 'name = "Striver", n = 3',
  idea: 'Start a counter i at 1. While i <= n, append the name and recurse with i + 1; stop as soon as i > n.',
  time: 'O(n)', space: 'O(n)',
  code: `
def printName(name, n):
    out = []
    def go(i):
        if i > n:
            return
        out.append(name)
        go(i + 1)
    go(1)
    return out`,
  cpp: C`
void go(int i, int n, const string& name, vector<string>& out) { //@3
    if (i > n) { //@4
        return; //@5
    }
    out.push_back(name); //@6
    go(i + 1, n, name, out); //@7
}
vector<string> printName(string name, int n) { //@1
    vector<string> out; //@2
    go(1, n, name, out); //@8
    return out; //@9
}`,
  cppTraps: [
    'if (i >= n) {',
    'go(i - 1, n, name, out);',
  ],
  java: J`
private void go(int i, int n, String name, List<String> out) { //@3
    if (i > n) { //@4
        return; //@5
    }
    out.add(name); //@6
    go(i + 1, n, name, out); //@7
}
public List<String> printName(String name, int n) { //@1
    List<String> out = new ArrayList<>(); //@2
    go(1, n, name, out); //@8
    return out; //@9
}`,
  easy: [
    [5, 'If the counter passed n, return and stop.'],
    [7, 'Record the name and call again with the next number.'],
    [9, 'Start from 1 so we record exactly n copies.'],
  ],
  quiz: [
    { at: 2, q: 'Since we start at i = 1, should the base case be i > n or i >= n?', o: ['i > n', 'i >= n'], a: 0, why: 'When i == n we still need the n-th copy, so we only stop once i passes n.' },
    { at: 4, q: 'After go(3) adds "Striver", what call happens next?', o: ['go(4), which stops', 'Nothing, it stops before calling'], a: 0, why: 'go(3) calls go(4), which hits i > n and immediately returns.' },
  ],
  build: {
    in: () => ['Striver', 3],
    lines: [
      [4, 'Since i starts at 1, stop only once i passes n.', 'Base case stops after n copies.'],
      [7, 'Step i forward by 1 on each recursive call.', 'Counter advances cleanly toward the base case.'],
      [8, 'Start the recursion at i = 1.', 'Recursion runs from 1 to n.'],
      [9, 'Return the list containing the repeated name.', 'All n names are returned.'],
    ],
    traps: [
      [4, 'if (i >= n) {', 'if i >= n:', 'Stopping when i == n skips the last print, returning only N - 1 copies.'],
      [7, 'go(i - 1, n, name, out);', 'go(i - 1)', 'Subtracting moves away from the base case i > n and recurses forever.'],
    ],
  },
  want: '["Striver", "Striver", "Striver"]',
  more: [[() => ['Asha', 1], '["Asha"]'], [() => ['Ada', 0], '[]'], [() => ['Neo', 4], '["Neo", "Neo", "Neo", "Neo"]']],
  run(t) {
    const name = 'Striver', n = 3, out = [], stack = [];
    t('Start go(1)', 'Counter `i` starts at 1 and stops when `i > 3`.', 8, arr('stack', stack, { wide: true }), arr('out', out, { wide: true }), vars({ name: `"${name}"`, n, i: 1 }));
    for (let i = 1; i <= n; i++) {
      stack.push(`go(${i})`);
      out.push(name);
      t(`Print #${i}`, `\`i = ${i} <= 3\`, so add "${name}" and call \`go(${i + 1})\`.`, 6, arr('stack', stack, { wide: true, hi: { [stack.length - 1]: 'on' } }), arr('out', out, { wide: true, hi: { [out.length - 1]: 'ok' } }), vars({ name: `"${name}"`, n, i }));
    }
    stack.push(`go(${n + 1})`);
    t('Base case go(4)', '`4 > 3`, so stop recursing and unwind.', 4, arr('stack', stack, { wide: true, hi: { [stack.length - 1]: 'bad' } }), arr('out', out, { wide: true, hi: all(out.length, 'ok') }), vars({ n, i: 4 }));
    t('Finished', 'All 3 copies of "Striver" are returned.', 9, arr('out', out, { wide: true, hi: all(out.length, 'ok') }));
  },
});

// ---------- a7: Print 1 to N using recursion ----------
addExt({
  n: 'a7', slug: M.a7.slug, title: M.a7.title, topic: M.a7.step, diff: M.a7.diff, url: M.a7.url,
  ask: 'Return the numbers 1 through n in ascending order using recursion (backtracking order).',
  input: 'n = 4',
  idea: 'Recurse down from n to 0 first, then append i on the way back up. That prints 1, 2, …, n without an extra counter.',
  time: 'O(n)', space: 'O(n)',
  code: `
def print1ToN(n):
    out = []
    def go(i):
        if i < 1:
            return
        go(i - 1)
        out.append(i)
    go(n)
    return out`,
  cpp: C`
void go(int i, vector<int>& out) { //@3
    if (i < 1) { //@4
        return; //@5
    }
    go(i - 1, out); //@6
    out.push_back(i); //@7
}
vector<int> print1ToN(int n) { //@1
    vector<int> out; //@2
    go(n, out); //@8
    return out; //@9
}`,
  cppTraps: [
    'if (i <= 1) {',
    'go(i + 1, out);',
  ],
  java: J`
private void go(int i, List<Integer> out) { //@3
    if (i < 1) { //@4
        return; //@5
    }
    go(i - 1, out); //@6
    out.add(i); //@7
}
public List<Integer> print1ToN(int n) { //@1
    List<Integer> out = new ArrayList<>(); //@2
    go(n, out); //@8
    return out; //@9
}`,
  easy: [
    [5, 'Stop once i drops below 1.'],
    [7, 'First recurse down to i - 1, then append i as the call returns.'],
    [9, 'Start from n so the unwinding prints 1 up to n.'],
  ],
  quiz: [
    { at: 6, q: 'We called go(4), go(3), go(2), go(1). Which number gets appended FIRST?', o: ['1', '4'], a: 0, why: 'Because go(i - 1) runs before out.append(i), nothing is appended until the stack unwinds from go(1).' },
    { at: 7, q: 'What would happen if we moved out.append(i) before go(i - 1)?', o: ['It prints N down to 1', 'It skips 1'], a: 0, why: 'Appending before recursing records values on the way down instead of on the way back up.' },
  ],
  build: {
    in: () => [4],
    lines: [
      [4, 'Stop only when i falls below 1 so 1 is still included.', 'Base case stops at 0.'],
      [6, 'Recurse down FIRST so smaller numbers are added before i.', 'Calls unwind from 1 back up to n.'],
      [7, 'Append i after the smaller call finishes.', 'Numbers appear in ascending order 1..n.'],
      [8, 'Start the recursion at n.', 'All numbers 1..n are produced.'],
    ],
    traps: [
      [4, 'if (i <= 1) {', 'if i <= 1:', 'Stopping at 1 leaves out the number 1 from the output.'],
      [6, 'go(i + 1, out);', 'go(i + 1)', 'Counting upward moves away from 1 and never hits the base case.'],
    ],
  },
  want: '[1, 2, 3, 4]',
  more: [[() => [1], '[1]'], [() => [0], '[]'], [() => [5], '[1, 2, 3, 4, 5]']],
  run(t) {
    const n = 4, stack = [], out = [];
    t('Dive down from 4', 'Call `go(4)` first. Nothing is appended until we hit the base case.', 8, arr('stack', stack), arr('out', out), vars({ n }));
    for (let i = n; i >= 1; i--) {
      stack.push(`go(${i})`);
      t(`Call go(${i})`, `Wait to append ${i}; first call \`go(${i - 1})\`.`, 6, arr('stack', stack, { wide: true, hi: { [stack.length - 1]: 'on' } }), arr('out', out), vars({ i }));
    }
    stack.push('go(0)');
    t('Base case go(0)', '`0 < 1`, so stop diving and unwind the stack!', 4, arr('stack', stack, { wide: true, hi: { [stack.length - 1]: 'bad' } }), arr('out', out), vars({ i: 0 }));
    stack.pop();
    for (let i = 1; i <= n; i++) {
      out.push(i);
      t(`Unwind go(${i})`, `Now append ${i} on the way back up.`, 7, arr('stack', stack, { wide: true, hi: { [stack.length - 1]: 'ok' } }), arr('out', out, { hi: { [out.length - 1]: 'ok' } }), vars({ i }));
      stack.pop();
    }
    t('Ascending output', 'Stack is empty and `out` holds `[1, 2, 3, 4]`.', 9, arr('out', out, { hi: all(out.length, 'ok') }));
  },
});

// ---------- a8: Print N to 1 using recursion ----------
addExt({
  n: 'a8', slug: M.a8.slug, title: M.a8.title, topic: M.a8.step, diff: M.a8.diff, url: M.a8.url,
  ask: 'Return the numbers n down to 1 in descending order using recursion.',
  input: 'n = 4',
  idea: 'Append i BEFORE recursing to i - 1 so values are recorded on the way down from n to 1.',
  time: 'O(n)', space: 'O(n)',
  code: `
def printNTo1(n):
    out = []
    def go(i):
        if i < 1:
            return
        out.append(i)
        go(i - 1)
    go(n)
    return out`,
  cpp: C`
void go(int i, vector<int>& out) { //@3
    if (i < 1) { //@4
        return; //@5
    }
    out.push_back(i); //@6
    go(i - 1, out); //@7
}
vector<int> printNTo1(int n) { //@1
    vector<int> out; //@2
    go(n, out); //@8
    return out; //@9
}`,
  cppTraps: [
    'if (i < 0) {',
    'go(i + 1, out);',
  ],
  java: J`
private void go(int i, List<Integer> out) { //@3
    if (i < 1) { //@4
        return; //@5
    }
    out.add(i); //@6
    go(i - 1, out); //@7
}
public List<Integer> printNTo1(int n) { //@1
    List<Integer> out = new ArrayList<>(); //@2
    go(n, out); //@8
    return out; //@9
}`,
  easy: [
    [5, 'Stop once i drops below 1.'],
    [7, 'Append i right away, then recurse down to i - 1.'],
    [9, 'Start from n so the countdown runs n..1.'],
  ],
  quiz: [
    { at: 2, q: 'Why does go(4) append 4 before calling go(3)?', o: ['So numbers appear from N down to 1', 'So 0 is skipped'], a: 0, why: 'Recording on the way down gives descending order.' },
    { at: 6, q: 'What happens when i reaches 0?', o: ['i < 1 is true, so recursion stops', 'It appends 0 and stops'], a: 0, why: 'The base case stops before appending anything less than 1.' },
  ],
  build: {
    in: () => [4],
    lines: [
      [4, 'Stop once i falls below 1 so 0 is not printed.', 'Base case stops before 0.'],
      [6, 'Append i FIRST so the largest value goes in first.', 'Descending order starts from n.'],
      [7, 'Recurse down with i - 1.', 'Each call steps one closer to 0.'],
      [8, 'Start the countdown at n.', 'All numbers n..1 are collected.'],
    ],
    traps: [
      [4, 'if (i < 0) {', 'if i < 0:', 'Allowing i == 0 includes an extra 0 at the end of the countdown.'],
      [7, 'go(i + 1, out);', 'go(i + 1)', 'Adding 1 instead of subtracting counts up forever and never reaches 0.'],
    ],
  },
  want: '[4, 3, 2, 1]',
  more: [[() => [1], '[1]'], [() => [0], '[]'], [() => [5], '[5, 4, 3, 2, 1]']],
  run(t) {
    const n = 4, stack = [], out = [];
    t('Start countdown', 'Call `go(4)`. We append on the way DOWN the call stack.', 8, arr('stack', stack), arr('out', out), vars({ n }));
    for (let i = n; i >= 1; i--) {
      stack.push(`go(${i})`);
      out.push(i);
      t(`Emit ${i}`, `Append ${i} immediately, then call \`go(${i - 1})\`.`, 6, arr('stack', stack, { wide: true, hi: { [stack.length - 1]: 'on' } }), arr('out', out, { hi: { [out.length - 1]: 'ok' } }), vars({ i }));
    }
    stack.push('go(0)');
    t('Base case go(0)', '`0 < 1`, so stop recursing and return.', 4, arr('stack', stack, { wide: true, hi: { [stack.length - 1]: 'bad' } }), arr('out', out, { hi: all(out.length, 'ok') }), vars({ i: 0 }));
    t('Descending output', 'All frames unwind cleanly. `out` is `[4, 3, 2, 1]`.', 9, arr('out', out, { hi: all(out.length, 'ok') }));
  },
});

// ---------- a9: Sum of first N numbers ----------
addExt({
  n: 'a9', slug: M.a9.slug, title: M.a9.title, topic: M.a9.step, diff: M.a9.diff, url: M.a9.url,
  ask: 'Compute 1 + 2 + … + n using recursion.',
  input: 'n = 5',
  idea: 'Break the problem down: sum(n) = n + sum(n - 1), stopping at sum(0) = 0.',
  time: 'O(n)', space: 'O(n)',
  code: `
def sumFirstN(n):
    if n <= 0:
        return 0
    return n + sumFirstN(n - 1)`,
  cpp: C`
int sumFirstN(int n) { //@1
    if (n <= 0) { //@2
        return 0; //@3
    }
    return n + sumFirstN(n - 1); //@4
}`,
  cppTraps: [
    'return 1;',
    'return n + sumFirstN(n - 2);',
  ],
  java: J`
public int sumFirstN(int n) { //@1
    if (n <= 0) { //@2
        return 0; //@3
    }
    return n + sumFirstN(n - 1); //@4
}`,
  easy: [
    [3, 'The sum of 0 (or fewer) numbers is 0.'],
    [4, 'Otherwise add n to the sum of the first n - 1 numbers.'],
  ],
  quiz: [
    { at: 2, q: 'To find sumFirstN(5), what smaller answer does it wait for?', o: ['sumFirstN(4)', 'sumFirstN(3)'], a: 0, why: 'sumFirstN(5) asks for 5 + sumFirstN(4).' },
    { at: 10, q: 'sumFirstN(3) returned 6. What does sumFirstN(4) return?', o: ['10', '9', '12'], a: 0, why: '4 + sumFirstN(3) = 4 + 6 = 10.' },
  ],
  build: {
    in: () => [5],
    lines: [
      [2, 'Stop at n <= 0 so the recursion hits a base case.', 'Base case condition is in place.'],
      [3, 'The identity element for addition is 0.', 'Base case returns 0.'],
      [4, 'Add n to the sum of all numbers before it.', 'Recursive calls build the total sum.'],
    ],
    traps: [
      [3, 'return 1;', 'return 1', 'Returning 1 instead of 0 shifts every sum up by 1.'],
      [4, 'return n + sumFirstN(n - 2);', 'return n + sumFirstN(n - 2)', 'Skipping by 2 misses half the numbers and fails to compute 1 + 2 + … + n.'],
    ],
  },
  want: '15',
  more: [[() => [1], '1'], [() => [0], '0'], [() => [6], '21']],
  run(t) {
    const n = 5, stack = [], vals = [];
    t('Ask for sum(5)', '`sum(n) = n + sum(n - 1)`. First unwind down to `sum(0)`.', 1, arr('stack', stack), arr('returned', vals), vars({ n }));
    for (let i = n; i >= 1; i--) {
      stack.push(`${i} + sum(${i - 1})`);
      t(`Call sum(${i})`, `Hold ${i} and wait for \`sum(${i - 1})\`.`, 4, arr('stack', stack, { wide: true, hi: { [stack.length - 1]: 'on' } }), arr('returned', vals), vars({ n: i }));
    }
    stack.push('sum(0) = 0');
    t('Base case sum(0)', '`n <= 0`, so return 0.', 3, arr('stack', stack, { wide: true, hi: { [stack.length - 1]: 'ok' } }), arr('returned', vals), vars({ n: 0, ret: 0 }));
    stack.pop();
    let acc = 0;
    for (let i = 1; i <= n; i++) {
      acc += i;
      vals.push(acc);
      t(`Return sum(${i})`, `${i} + ${acc - i} = ${acc}.`, 4, arr('stack', stack, { wide: true, hi: { [stack.length - 1]: 'ok' } }), arr('returned', vals, { hi: { [vals.length - 1]: 'ok' } }), vars({ i, ret: acc }));
      stack.pop();
    }
    t('Final sum', '`sumFirstN(5) = 15`.', 4, arr('returned', vals, { hi: { [vals.length - 1]: 'ok' } }), vars({ result: 15 }));
  },
});

// ---------- a10: Factorial of N numbers ----------
addExt({
  n: 'a10', slug: M.a10.slug, title: M.a10.title, topic: M.a10.step, diff: M.a10.diff, url: M.a10.url,
  ask: 'Compute n! (the product 1 × 2 × … × n) using recursion, with 0! = 1.',
  input: 'n = 5',
  idea: 'Like the recursive sum, factorial(n) = n * factorial(n - 1), stopping at 1 for n <= 1.',
  time: 'O(n)', space: 'O(n)',
  code: `
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)`,
  cpp: C`
long long factorial(int n) { //@1
    if (n <= 1) { //@2
        return 1; //@3
    }
    return n * factorial(n - 1); //@4
}`,
  cppTraps: [
    'return 0;',
    'return n + factorial(n - 1);',
  ],
  java: J`
public long factorial(int n) { //@1
    if (n <= 1) { //@2
        return 1; //@3
    }
    return n * factorial(n - 1); //@4
}`,
  easy: [
    [3, 'For 0 or 1, the factorial is 1.'],
    [4, 'Otherwise multiply n by the factorial of n - 1.'],
  ],
  quiz: [
    { at: 6, q: 'Why must the base case return 1 and not 0?', o: ['Multiplying by 0 would make every factorial 0', '0! is undefined'], a: 0, why: '1 is the identity for multiplication; returning 0 wipes out the entire product.' },
    { at: 8, q: 'factorial(3) = 6. What does factorial(4) return?', o: ['24', '10', '18'], a: 0, why: '4 × 6 = 24.' },
  ],
  build: {
    in: () => [5],
    lines: [
      [2, 'Stop at n <= 1 so both 0! and 1! terminate cleanly.', 'Base case condition is ready.'],
      [3, 'Return the identity element for multiplication.', 'Base case returns 1.'],
      [4, 'Multiply n by factorial(n - 1).', 'Recursive calls multiply up to n!.'],
    ],
    traps: [
      [3, 'return 0;', 'return 0', 'Returning 0 at the base case multiplies the whole product by 0, giving 0 for every N.'],
      [4, 'return n + factorial(n - 1);', 'return n + factorial(n - 1)', 'Adding instead of multiplying computes a sum instead of a factorial.'],
    ],
  },
  want: '120',
  more: [[() => [0], '1'], [() => [1], '1'], [() => [4], '24']],
  run(t) {
    const n = 5, stack = [], vals = [];
    t('Ask for 5!', '`factorial(n) = n * factorial(n - 1)`. Dive down to `n <= 1`.', 1, arr('stack', stack), arr('returned', vals), vars({ n }));
    for (let i = n; i >= 2; i--) {
      stack.push(`${i} * fac(${i - 1})`);
      t(`Call fac(${i})`, `Hold ${i} and wait for \`factorial(${i - 1})\`.`, 4, arr('stack', stack, { wide: true, hi: { [stack.length - 1]: 'on' } }), arr('returned', vals), vars({ n: i }));
    }
    stack.push('fac(1) = 1');
    vals.push(1);
    t('Base case fac(1)', '`n <= 1`, so return 1.', 3, arr('stack', stack, { wide: true, hi: { [stack.length - 1]: 'ok' } }), arr('returned', vals, { hi: { 0: 'ok' } }), vars({ n: 1, ret: 1 }));
    stack.pop();
    let acc = 1;
    for (let i = 2; i <= n; i++) {
      acc *= i;
      vals.push(acc);
      t(`Return fac(${i})`, `${i} × ${acc / i} = ${acc}.`, 4, arr('stack', stack, { wide: true, hi: { [stack.length - 1]: 'ok' } }), arr('returned', vals, { hi: { [vals.length - 1]: 'ok' } }), vars({ i, ret: acc }));
      stack.pop();
    }
    t('Final answer', '`factorial(5) = 120`.', 4, arr('returned', vals, { hi: { [vals.length - 1]: 'ok' } }), vars({ result: 120 }));
  },
});

// ---------- a11: Hashing Theory ----------
addExt({
  n: 'a11', slug: M.a11.slug, title: M.a11.title, topic: M.a11.step, diff: M.a11.diff, url: M.a11.url,
  ask: 'Place each non-negative key into a hash table of fixed size using the division method (key % size) and chaining for collisions.',
  input: 'nums = [12, 22, 7, 15, 3, 18], size = 5',
  idea: 'A hash function maps any key into a valid bucket index 0..size-1. When two keys share an index (a collision), chaining appends both to that bucket’s list.',
  time: 'O(n)', space: 'O(n + size)',
  code: `
def hashBuckets(nums, size):
    buckets = [[] for _ in range(size)]
    for x in nums:
        idx = x % size
        buckets[idx].append(x)
    return buckets`,
  cpp: C`
vector<vector<int>> hashBuckets(vector<int>& nums, int size) { //@1
    vector<vector<int>> buckets(size); //@2
    for (int x : nums) { //@3
        int idx = x % size; //@4
        buckets[idx].push_back(x); //@5
    }
    return buckets; //@6
}`,
  cppTraps: [
    'int idx = x / size;',
    'buckets[idx] = {x};',
  ],
  java: J`
public List<List<Integer>> hashBuckets(int[] nums, int size) { //@1
    List<List<Integer>> buckets = new ArrayList<>(); //@2
    for (int i = 0; i < size; i++) buckets.add(new ArrayList<>()); //@2
    for (int x : nums) { //@3
        int idx = x % size; //@4
        buckets.get(idx).add(x); //@5
    }
    return buckets; //@6
}`,
  easy: [
    [2, 'Create size empty buckets (one list per slot).'],
    [5, 'For each key, compute x % size and append the key to that bucket.'],
    [6, 'Return all buckets, showing any chained collisions.'],
  ],
  quiz: [
    { at: 2, q: '12 goes into bucket 2. Where does 22 go when size = 5?', o: ['Bucket 2 (collision)', 'Bucket 4'], a: 0, why: '22 % 5 = 2, the same bucket as 12, so chaining keeps both in bucket 2.' },
    { at: 3, q: 'Why do we append to buckets[idx] instead of replacing it?', o: ['So colliding keys are not lost', 'To keep the keys sorted'], a: 0, why: 'Appending builds a chain at that index so every key can still be found.' },
  ],
  build: {
    in: () => [[12, 22, 7, 15, 3, 18], 5],
    lines: [
      [2, 'Create one empty bucket list for each slot 0..size-1.', 'Empty buckets are ready to store keys.'],
      [4, 'Map each key to a bucket index with modulo.', 'Each key now knows its bucket index.'],
      [5, 'Append to the bucket list so collisions chain together.', 'All keys land in their buckets without overwriting.'],
      [6, 'Return the table of buckets.', 'The final chained hash table is returned.'],
    ],
    traps: [
      [4, 'int idx = x / size;', 'idx = x // size', 'Dividing instead of taking the remainder can go out of bounds and does not wrap keys into 0..size-1.'],
      [5, 'buckets.set(idx, List.of(x));', 'buckets[idx] = [x]', 'Overwriting the bucket drops earlier keys on a collision instead of chaining them.'],
    ],
    view: { hide: ['_'] },
  },
  want: '[[15], [], [12, 22, 7], [3, 18], []]',
  more: [[() => [[10, 14, 20], 4], '[[20], [], [10, 14], []]'], [() => [[1, 2, 3], 3], '[[3], [1], [2]]']],
  run(t) {
    const nums = [12, 22, 7, 15, 3, 18], size = 5;
    const buckets = Array.from({ length: size }, () => []);
    const showB = (b) => Object.fromEntries(b.map((lst, i) => [String(i), lst.length ? lst.join(', ') : '∅']));
    t('Empty hash table', `Create ${size} empty buckets indexed 0..${size - 1}. Each key \`x\` hashes to \`x % ${size}\`.`, 2, arr('nums', nums), map('buckets', showB(buckets)), vars({ size }));
    nums.forEach((x, i) => {
      const idx = x % size;
      const collided = buckets[idx].length > 0;
      buckets[idx].push(x);
      t(collided ? `Collision at bucket ${idx}` : `Place ${x} in bucket ${idx}`, `${x} % ${size} = ${idx}.${collided ? ' Bucket already has items, so chain it!' : ' Append it to the bucket.'}`, 5, arr('nums', nums, { ptr: { i }, hi: { [i]: collided ? 'bad' : 'ok' } }), map('buckets', showB(buckets), { hi: { [String(idx)]: collided ? 'bad' : 'ok' } }), vars({ x, idx }));
    });
    t('Hash table built', 'Every key lives in `buckets[x % 5]`, with collisions chained inside buckets 2 and 3.', 6, arr('nums', nums, { hi: all(nums.length, 'ok') }), map('buckets', showB(buckets)));
  },
});

// ---------- a12: Counting frequencies of array elements ----------
addExt({
  n: 'a12', slug: M.a12.slug, title: M.a12.title, topic: M.a12.step, diff: M.a12.diff, url: M.a12.url,
  ask: 'Count how many times each distinct value appears in an array and return [value, count] pairs sorted by value.',
  input: 'nums = [10, 5, 10, 15, 10, 5]',
  idea: 'Use a hash map to tally each element in one pass, then emit [key, count] pairs in sorted key order.',
  time: 'O(n + k log k)', space: 'O(k)',
  code: `
def countFrequencies(nums):
    freq = {}
    for x in nums:
        freq[x] = freq.get(x, 0) + 1
    out = []
    for k in sorted(freq):
        out.append([k, freq[k]])
    return out`,
  cpp: C`
vector<vector<int>> countFrequencies(vector<int>& nums) { //@1
    unordered_map<int, int> freq; //@2
    for (int x : nums) { //@3
        freq[x] = freq[x] + 1; //@4
    }
    vector<int> keys; //@6
    for (auto& kv : freq) keys.push_back(kv.first); //@6
    sort(keys.begin(), keys.end()); //@6
    vector<vector<int>> out; //@5
    for (int k : keys) { //@6
        out.push_back({k, freq[k]}); //@7
    }
    return out; //@8
}`,
  cppTraps: [
    'freq[x] = 1;',
    'for (auto& kv : freq) out.push_back({kv.first, kv.second});',
  ],
  java: J`
public List<int[]> countFrequencies(int[] nums) { //@1
    Map<Integer, Integer> freq = new HashMap<>(); //@2
    for (int x : nums) { //@3
        freq.put(x, freq.getOrDefault(x, 0) + 1); //@4
    }
    List<Integer> keys = new ArrayList<>(freq.keySet()); //@6
    Collections.sort(keys); //@6
    List<int[]> out = new ArrayList<>(); //@5
    for (int k : keys) { //@6
        out.add(new int[]{k, freq.get(k)}); //@7
    }
    return out; //@8
}`,
  easy: [
    [4, 'Walk the array and add 1 to each value’s count in a hash map.'],
    [7, 'Visit the distinct keys in sorted order and collect [value, count] pairs.'],
    [8, 'Return the list of pairs.'],
  ],
  quiz: [
    { at: 4, q: 'We meet 10 again, and freq[10] is already 1. What does freq.get(10, 0) + 1 give?', o: ['2', '1', '0'], a: 0, why: 'get returns the existing count (1), and + 1 raises it to 2.' },
    { at: 8, q: 'Why sort the keys before building out?', o: ['So the pairs come out in ascending value order', 'Because hash maps cannot be looped over'], a: 0, why: 'Hash maps iterate in arbitrary/insertion order (10, 5, 15 here), not sorted order (5, 10, 15).' },
  ],
  build: {
    in: () => [[10, 5, 10, 15, 10, 5]],
    lines: [
      [2, 'Start with an empty map to hold value → count.', 'The map is ready to tally frequencies.'],
      [4, 'Bump this number’s count (starting from 0 if unseen).', 'Every element is counted accurately in freq.'],
      [6, 'Loop over the keys in sorted ascending order.', 'Keys are visited smallest to largest.'],
      [7, 'Store each [key, count] pair in the answer list.', 'Sorted frequency pairs are collected.'],
    ],
    traps: [
      [4, 'freq[x] = 1;', 'freq[x] = 1', 'Setting the count to 1 every time forgets previous occurrences of the same number.'],
      [6, 'for (int k : freq.keySet()) {', 'for k in freq:', 'Without sorting the keys, the output pairs appear in first-seen order instead of ascending value order.'],
    ],
  },
  want: '[[5, 2], [10, 3], [15, 1]]',
  more: [[() => [[2, 2, 3, 2]], '[[2, 3], [3, 1]]'], [() => [[7]], '[[7, 1]]']],
  run(t) {
    const nums = [10, 5, 10, 15, 10, 5];
    const freq = new Map();
    t('Empty frequency map', 'Scan `nums` once and count each value inside `freq`.', 2, arr('nums', nums), map('freq', freq));
    nums.forEach((x, i) => {
      const next = (freq.get(x) || 0) + 1;
      freq.set(x, next);
      t(`Count ${x}`, `\`freq[${x}]\` becomes ${next}.`, 4, arr('nums', nums, { ptr: { i }, hi: { [i]: 'on' } }), map('freq', freq, { hi: { [String(x)]: 'ok' } }), vars({ x, count: next }));
    });
    const sorted = [...freq.keys()].sort((a, b) => a - b);
    const out = sorted.map((k) => `[${k},${freq.get(k)}]`);
    t('Emit sorted pairs', 'Sort the distinct keys (`5, 10, 15`) and build `[value, count]` pairs.', 7, map('freq', freq), arr('out', out, { wide: true, hi: all(out.length, 'ok') }));
  },
});
