import { addA2Z } from './reg.js';
import { arr, vars, all, rng, map, grid } from '../trace.js';

const J = String.raw;
const S1 = 'Step 1 : Learn the basics';
const S8 = 'Step 8 : Bit Manipulation [Concepts & Problems]';

// ---------- Step 1 : Learn the basics ----------

addA2Z({
  n: 7, slug: 'reverse-integer', title: 'Reverse a Number', topic: S1, diff: 'Medium',
  ask: 'Flip the digits of a signed 32-bit integer. If the reversed value falls outside [-2³¹, 2³¹ − 1], return 0.',
  input: 'x = -123',
  idea: 'Save the sign, peel off the last digit with % 10, and push it onto the answer with × 10 + d — checking for overflow right before each push.',
  time: 'O(log n)', space: 'O(1)',
  code: `
def reverse(x):
    lim = 2 ** 31 - 1
    rev = 0
    sign = -1 if x < 0 else 1
    x = abs(x)
    while x > 0:
        d = x % 10
        x = x // 10
        if rev > (lim - d) // 10:
            return 0
        rev = rev * 10 + d
    return sign * rev`,
  java: J`
public int reverse(int x) { //@1
    int lim = Integer.MAX_VALUE; //@2
    int rev = 0; //@3
    int sign = x < 0 ? -1 : 1; //@4
    long cur = Math.abs((long) x); //@5
    while (cur > 0) { //@6
        int d = (int) (cur % 10); //@7
        cur /= 10; //@8
        if (rev > (lim - d) / 10) { //@9
            return 0; //@10
        }
        rev = rev * 10 + d; //@11
    }
    return sign * rev; //@12
}`,
  easy: [
    [5, 'Save the sign and work with the positive copy of the number.'],
    [8, 'Pull off the last digit with `% 10` and drop it from `x` with `// 10`.'],
    [11, 'If shifting `rev` left by one digit would overflow, return `0`; otherwise tack the digit onto the end.'],
    [12, 'Put the saved sign back on at the end.'],
  ],
  quiz: [
    { at: 2, hide: true, q: 'With x = 123, what does `x % 10` peel off first?', o: ['1', '3', '12'], a: 1, why: 'The remainder after dividing by 10 is always the rightmost digit: 123 % 10 = 3.' },
    { at: 5, hide: true, q: '`rev` is 3 and the next digit is 2. How do we append 2 to `rev`?', o: ['rev + 2 = 5', 'rev * 10 + 2 = 32', '2 * 10 + rev = 23'], a: 1, why: 'Multiplying by 10 shifts existing digits one place left so the new digit lands in the ones place.' },
    { at: 7, q: 'Why do we check `rev > (lim - d) // 10` before updating `rev`?', o: ['To catch overflow before a 32-bit int wraps around', 'To remove trailing zeros', 'To keep the sign negative'], a: 0, why: 'In fixed-width 32-bit integers, computing `rev * 10 + d` after it exceeds `lim` already overflows.' },
  ],
  build: {
    in: () => [-123],
    lines: [
      [4, 'Remember whether the original number was negative before taking its absolute value.', 'The sign is saved, but the loop does not peel or append digits yet.'],
      [7, 'Which digit comes off `x` first each round?', 'We read the last digit each time, but `rev` never grows.'],
      [11, 'Shift the reversed number one place left and attach the new digit.', 'The digits are reversed, but the answer is not returned yet.'],
      [12, 'Give back the reversed number with the original sign restored.', 'All digits are flipped and the saved sign is back.'],
    ],
    traps: [
      [4, 'int sign = 1;', 'sign = 1', 'This throws away the minus sign, so negative numbers come back positive.'],
      [11, 'rev = rev + d;', 'rev = rev + d', 'This adds the digits together instead of shifting `rev` left by a factor of 10.'],
    ],
  },
  want: '-321',
  more: [[[123], '321'], [[120], '21'], [[1534236469], '0'], [[0], '0']],
  run(t) {
    const start = -123, lim = 2147483647;
    const sign = start < 0 ? -1 : 1;
    let x = Math.abs(start), rev = 0;
    const digits = [];
    t('Save the sign', `We remember \`sign = ${sign}\` and work with the positive copy \`x = ${x}\`.`, 5,
      arr('digits of x', String(x).split('')), vars({ x, rev, sign, lim }));
    while (x > 0) {
      const d = x % 10;
      const oldLen = String(x).length;
      t(`Peel off ${d}`, `\`${x} % 10 = ${d}\` grabs the last digit.`, 7,
        arr('digits of x', String(x).split(''), { hi: { [oldLen - 1]: 'on' } }),
        arr('rev digits', digits), vars({ x, d, rev, sign }));
      x = Math.floor(x / 10);
      rev = rev * 10 + d;
      digits.push(String(d));
      t(`Push ${d} onto rev`, `Check \`rev <= (lim - ${d}) // 10\` passes, so \`rev\` becomes \`${rev}\` and \`x\` shrinks to \`${x}\`.`, 11,
        arr('digits of x', x > 0 ? String(x).split('') : []),
        arr('rev digits', digits, { hi: { [digits.length - 1]: 'ok' } }),
        vars({ x, d, rev, sign }));
    }
    t('Restore the sign', `No digits remain. Multiply by \`sign = ${sign}\` to get \`${sign * rev}\`.`, 12,
      arr('rev digits', digits, { hi: all(digits.length, 'ok') }),
      vars({ result: sign * rev }));
  },
});

addA2Z({
  n: 9, slug: 'palindrome-number', title: 'Check Palindrome', topic: S1, diff: 'Easy',
  ask: 'Decide whether an integer reads the same forwards and backwards, without turning it into a string.',
  input: 'x = 12321',
  idea: 'Reverse only the second half of the number until it catches up to the first half. Then compare the two halves (ignoring the middle digit for odd lengths).',
  time: 'O(log n)', space: 'O(1)',
  code: `
def isPalindrome(x):
    if x < 0 or (x % 10 == 0 and x != 0):
        return False
    half = 0
    while x > half:
        half = half * 10 + x % 10
        x = x // 10
    return x == half or x == half // 10`,
  java: J`
public boolean isPalindrome(int x) { //@1
    if (x < 0 || (x % 10 == 0 && x != 0)) { //@2
        return false; //@3
    }
    int half = 0; //@4
    while (x > half) { //@5
        half = half * 10 + x % 10; //@6
        x /= 10; //@7
    }
    return x == half || x == half / 10; //@8
}`,
  easy: [
    [3, 'Negative numbers and non-zero numbers ending in 0 can never be palindromes.'],
    [7, 'Peel digits off the back of `x` into `half` until `half` is at least as big as `x`.'],
    [8, 'Even length matches `x == half`; odd length drops the middle digit with `x == half // 10`.'],
  ],
  quiz: [
    { at: 1, q: 'Why must a non-zero number ending in 0 (like 10 or 120) be rejected right away?', o: ['Numbers cannot have a leading 0', '0 is not a digit', 'It causes division by zero'], a: 0, why: 'Reversing 10 would have to start with 0, which only 0 itself does.' },
    { at: 4, hide: true, q: 'We now have `x = 12` and `half = 123`. Should the loop keep going?', o: ['Yes, reverse the whole number', 'No, half has reached the middle'], a: 1, why: 'Since `x <= half`, we have already flipped the back half (plus the middle digit for odd length).' },
    { at: 5, hide: true, q: 'With `x = 12` and `half = 123`, which check returns True?', o: ['x == half', 'x == half // 10', 'Neither'], a: 1, why: 'The middle digit 3 does not need a partner. `123 // 10 = 12`, which equals `x`.' },
  ],
  build: {
    in: () => [12321],
    lines: [
      [2, 'Rule out numbers that can never mirror: negatives and non-zero multiples of 10.', 'Bad endings are ruled out early, but the second half is never built.'],
      [6, 'Move the last digit of `x` onto the end of `half`.', 'The digit is added to `half`, but `x` never shrinks so the loop runs forever.'],
      [7, 'Drop the digit you just copied from `x`.', 'Both halves meet in the middle, but nothing compares them yet.'],
      [8, 'Match both even-length and odd-length palindromes.', 'Done! Works for even, odd, zero, negative, and trailing-zero inputs.'],
    ],
    traps: [
      [2, 'if (x < 0) {', 'if x < 0:', 'This lets non-zero numbers ending in 0 (like 10) slip through and look like palindromes.'],
      [8, 'return x == half;', 'return x == half', 'For odd-length palindromes like 12321, the middle digit stays in `half`, so this returns False.'],
    ],
  },
  want: 'True',
  more: [[[1221], 'True'], [[10], 'False'], [[-121], 'False'], [[0], 'True'], [[123], 'False']],
  run(t) {
    let x = 12321, half = 0;
    t('Quick guard check', `\`${x}\` is positive and does not end in 0, so it could be a palindrome.`, 2,
      arr('x', String(x).split('')), arr('half', []), vars({ x, half }));
    while (x > half) {
      const d = x % 10;
      const xStr = String(x).split('');
      half = half * 10 + d;
      x = Math.floor(x / 10);
      const hStr = String(half).split('');
      t(`Move ${d} to half`, `Peel \`${d}\` from \`x\` and push it onto \`half\`. Now \`x = ${x}\`, \`half = ${half}\`.`, 6,
        arr('x', xStr, { hi: { [xStr.length - 1]: 'on' } }),
        arr('half', hStr, { hi: { [hStr.length - 1]: 'ok' } }),
        vars({ x, half, 'x > half': x > half }));
    }
    t('Reached the middle', `\`x = ${x}\` is no longer greater than \`half = ${half}\`, so stop reversing.`, 5,
      arr('x', String(x).split('')), arr('half', String(half).split(''), { hi: { [String(half).length - 1]: 'on' } }),
      vars({ x, half, 'half // 10': Math.floor(half / 10) }));
    t('Compare halves', `Odd length: drop the middle digit \`3\`. \`${x} == ${Math.floor(half / 10)}\` is True!`, 8,
      arr('x', String(x).split(''), { hi: all(String(x).length, 'ok') }),
      arr('half // 10', String(Math.floor(half / 10)).split(''), { hi: all(String(Math.floor(half / 10)).length, 'ok') }),
      vars({ answer: 'True' }));
  },
});

addA2Z({
  n: 1134, slug: 'armstrong-number', title: 'Armstrong Numbers', topic: S1, diff: 'Easy',
  ask: 'Check if a number equals the sum of each of its digits raised to the power of how many digits it has.',
  input: 'n = 153',
  idea: 'Count the digits `k` once. Walk through the digits of a copy of `n`, adding `d ** k` each time, then compare the sum with the original `n`.',
  time: 'O(log n)', space: 'O(1)',
  code: `
def isArmstrong(n):
    k = len(str(n))
    cur = n
    total = 0
    while cur > 0:
        d = cur % 10
        total += d ** k
        cur = cur // 10
    return total == n`,
  java: J`
public boolean isArmstrong(int n) { //@1
    int k = String.valueOf(n).length(); //@2
    int cur = n; //@3
    int total = 0; //@4
    while (cur > 0) { //@5
        int d = cur % 10; //@6
        total += (int) Math.pow(d, k); //@7
        cur /= 10; //@8
    }
    return total == n; //@9
}`,
  easy: [
    [4, 'Count the digits `k` and keep a copy `cur` so the original `n` stays intact.'],
    [8, 'Pull off each digit, raise it to the `k`-th power, and add it to `total`.'],
    [9, 'If `total` equals the original `n`, it is an Armstrong number.'],
  ],
  quiz: [
    { at: 1, q: 'For n = 1634, what exponent `k` do we raise every digit to?', o: ['3', '4', '10'], a: 1, why: '1634 has 4 digits, so each digit is raised to the 4th power.' },
    { at: 3, hide: true, q: 'With `d = 5` and `k = 3`, how much gets added to `total`?', o: ['15', '25', '125'], a: 2, why: '5³ = 5 × 5 × 5 = 125.' },
    { at: 5, q: 'Why do we compare `total == n` instead of `total == cur`?', o: ['Because cur was reduced to 0 by the loop', 'Because n is always larger', 'Because cur is a string'], a: 0, why: 'Dividing `cur` by 10 wears it down to 0, so only `n` remembers the original value.' },
  ],
  build: {
    in: () => [153],
    lines: [
      [2, 'How many digits does `n` have? That is the exponent for every digit.', 'We know `k`, but no digit is peeled off yet.'],
      [6, 'Grab the last digit of `cur`.', 'Each digit is pulled off, but never added to `total`.'],
      [7, 'Raise that digit to the `k`-th power and add it to `total`.', 'The powered sum is computed, but nothing returns the comparison.'],
      [9, 'Check whether the sum matches the original `n`.', 'Done! Compares `total` against the untouched `n`.'],
    ],
    traps: [
      [7, 'total += (int) Math.pow(d, 3);', 'total += d ** 3', 'This hardcodes cubes, so 4-digit Armstrong numbers like 1634 (and 1-digit numbers like 9) fail.'],
      [9, 'return total == cur;', 'return total == cur', '`cur` has been divided down to 0 by the loop, so you must compare against `n`.'],
    ],
  },
  want: 'True',
  more: [[[1634], 'True'], [[123], 'False'], [[9], 'True'], [[0], 'True']],
  run(t) {
    const n = 153, k = String(n).length;
    let cur = n, total = 0;
    const powers = [];
    t('Count the digits', `\`${n}\` has \`k = ${k}\` digits, so every digit will be raised to the ${k}rd power.`, 2,
      arr('digits', String(n).split('')), vars({ n, k, cur, total }));
    while (cur > 0) {
      const d = cur % 10;
      const p = d ** k;
      total += p;
      powers.push(p);
      const s = String(cur).split('');
      t(`Add ${d}³ = ${p}`, `Peel digit \`${d}\`. \`${d}^${k} = ${p}\`, so \`total\` becomes \`${total}\`.`, 7,
        arr('remaining', s, { hi: { [s.length - 1]: 'on' } }),
        arr('powers', powers, { bars: true, hi: { [powers.length - 1]: 'ok' } }),
        vars({ n, k, d, total }));
      cur = Math.floor(cur / 10);
    }
    t('Compare with n', `All digits processed. \`total = ${total}\` equals \`n = ${n}\`, so it is an Armstrong number!`, 9,
      arr('powers', powers, { bars: true, hi: all(powers.length, 'ok') }),
      vars({ total, n, answer: 'True' }));
  },
});

addA2Z({
  n: 344, slug: 'reverse-string', title: 'Reverse an array', topic: S1, diff: 'Easy',
  ask: 'Reverse an array of characters in place, using only O(1) extra space.',
  input: 's = ["h", "e", "l", "l", "o"]',
  idea: 'Place one pointer at each end, swap their letters, and step both inward until they meet.',
  time: 'O(n)', space: 'O(1)',
  code: `
def reverseString(s):
    l = 0
    r = len(s) - 1
    while l < r:
        s[l], s[r] = s[r], s[l]
        l += 1
        r -= 1`,
  java: J`
public void reverseString(char[] s) { //@1
    int l = 0; //@2
    int r = s.length - 1; //@3
    while (l < r) { //@4
        char tmp = s[l]; //@5
        s[l] = s[r]; //@5
        s[r] = tmp; //@5
        l++; //@6
        r--; //@7
    }
}`,
  easy: [
    [3, 'Put `l` at the first slot and `r` at the last slot.'],
    [7, 'Swap `s[l]` and `s[r]`, then pull both pointers one step toward the middle.'],
  ],
  quiz: [
    { at: 1, q: 'Why does `r` start at `len(s) - 1` instead of `len(s)`?', o: ['Indices start at 0, so the last slot is len(s) - 1', 'To skip the last letter', 'To avoid swapping the middle'], a: 0, why: 'Opening `s[len(s)]` would step past the end of the array.' },
    { at: 2, q: 'After swapping index 0 and index 4, where should `l` and `r` move next?', o: ['l = 1, r = 3', 'l = 2, r = 2', 'l = 1, r = 4'], a: 0, why: 'Move both pointers one step inward so every pair gets swapped.' },
    { at: 6, hide: true, q: 'Now `l = 2` and `r = 2` both sit on the middle letter. Do we need to swap it?', o: ['Yes', 'No, it is already in place'], a: 1, why: 'The loop condition `l < r` stops here because swapping a letter with itself changes nothing.' },
  ],
  build: {
    in: () => [['h', 'e', 'l', 'l', 'o']],
    out: ([a]) => a,
    lines: [
      [3, 'Where does the right pointer start?', 'Both ends are marked, but nothing loops or swaps yet.'],
      [4, 'Keep going as long as the two pointers have not met.', 'The loop checks `l < r`, but the body is empty so it runs forever.'],
      [5, 'Swap the two letters the pointers sit on.', 'Now it swaps `s[0]` and `s[4]` forever because `l` never advances.'],
      [6, 'Step the left pointer one place to the right.', 'Each outer pair trades places cleanly as the pointers close in.'],
    ],
    traps: [
      [3, 'int r = s.length;', 'r = len(s)', 'Arrays are 0-indexed, so `s[len(s)]` crashes past the end of the array.'],
      [6, 'l += 2;', 'l += 2', 'Stepping `l` by 2 skips letters in the middle instead of swapping every pair.'],
    ],
  },
  want: '["o", "l", "l", "e", "h"]',
  more: [[[['a', 'b', 'c', 'd']], '["d", "c", "b", "a"]'], [[['x']], '["x"]']],
  run(t) {
    const s = ['h', 'e', 'l', 'l', 'o'];
    let l = 0, r = s.length - 1;
    t('Two pointers at the ends', 'Set `l = 0` at the front and `r = 4` at the back.', 3,
      arr('s', s, { ptr: { l, r } }), vars({ l, r }));
    while (l < r) {
      t(`Swap s[${l}] and s[${r}]`, `Trade "${s[l]}" and "${s[r]}" in place.`, 5,
        arr('s', s, { ptr: { l, r }, hi: { [l]: 'on', [r]: 'on' } }), vars({ l, r }));
      [s[l], s[r]] = [s[r], s[l]];
      t('Swapped', `"${s[l]}" and "${s[r]}" are now in their final spots.`, 5,
        arr('s', s, { ptr: { l, r }, hi: { [l]: 'ok', [r]: 'ok' } }), vars({ l, r }));
      l++; r--;
    }
    t('Pointers meet', `\`l = ${l}\` and \`r = ${r}\` meet at the middle letter "${s[l]}", which stays put. Reversed!`, 4,
      arr('s', s, { ptr: { l, r }, hi: all(s.length, 'ok') }));
  },
});

addA2Z({
  n: 125, slug: 'valid-palindrome', title: 'Check if a string is palindrome or not', topic: S1, diff: 'Easy',
  ask: 'Check if a phrase reads the same forwards and backwards after ignoring case and non-alphanumeric characters.',
  input: 's = "A, b! b a"',
  idea: 'Walk two pointers inward from both ends, skipping punctuation and spaces, and compare each pair in lowercase.',
  time: 'O(n)', space: 'O(1)',
  code: `
def isPalindrome(s):
    l, r = 0, len(s) - 1
    while l < r:
        while l < r and not s[l].isalnum():
            l += 1
        while l < r and not s[r].isalnum():
            r -= 1
        if s[l].lower() != s[r].lower():
            return False
        l += 1
        r -= 1
    return True`,
  java: J`
public boolean isPalindrome(String s) { //@1
    int l = 0, r = s.length() - 1; //@2
    while (l < r) { //@3
        while (l < r && !Character.isLetterOrDigit(s.charAt(l))) { //@4
            l++; //@5
        }
        while (l < r && !Character.isLetterOrDigit(s.charAt(r))) { //@6
            r--; //@7
        }
        if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r))) { //@8
            return false; //@9
        }
        l++; //@10
        r--; //@11
    }
    return true; //@12
}`,
  easy: [
    [2, 'Put pointers `l` and `r` at the first and last characters.'],
    [7, 'Slide each pointer past spaces and punctuation until both sit on a letter or digit.'],
    [11, 'Compare them ignoring case. If they differ, return False; otherwise step both inward.'],
    [12, 'If the pointers cross with no mismatch, it is a palindrome.'],
  ],
  quiz: [
    { at: 2, q: '`s[0]` is "A" and `s[8]` is "a". Are they treated as a match?', o: ['Yes, we lowercase both', 'No, case differs'], a: 0, why: 'The comparison converts both characters with `.lower()` before checking.' },
    { at: 3, hide: true, q: '`l` sits on "," and `r` sits on " ". What happens before comparing?', o: ['Return False immediately', 'Both pointers skip over non-alphanumeric characters', 'Convert punctuation to letters'], a: 1, why: 'The inner `while` loops skip anything that is not a letter or digit.' },
    { at: 5, q: 'Why do the inner skip loops also check `l < r`?', o: ['So they stop if only punctuation remains', 'To compare faster', 'To skip the middle letter'], a: 0, why: 'Without `l < r`, a string like "   " would push `l` or `r` past the end of the string.' },
  ],
  build: {
    in: () => ['A man, a plan, a canal: Panama'],
    lines: [
      [4, 'Skip over punctuation and spaces on the left side.', 'The left pointer skips junk characters, and the right does too, but nothing compares them yet.'],
      [8, 'Compare the two letters without caring about upper or lower case.', 'Mismatches are spotted, but nothing stops yet.'],
      [9, 'Bail out right away when a pair disagrees.', 'Now mismatches return False, but `l` never moves forward after a match.'],
      [10, 'Move the left pointer inward after a matching pair.', 'Both pointers advance across every pair.'],
      [12, 'No mismatches found before the pointers met. What do we return?', 'Finished! Returns True when all valid pairs match.'],
    ],
    traps: [
      [4, 'while (l < r && Character.isLetterOrDigit(s.charAt(l))) {', 'while l < r and s[l].isalnum():', 'Missing `not` makes it skip the actual letters and compare punctuation instead!'],
      [8, 'if (s.charAt(l) != s.charAt(r)) {', 'if s[l] != s[r]:', 'This is case-sensitive, so "A" and "a" fail to match in "A man, a plan, a canal: Panama".'],
    ],
  },
  want: 'True',
  more: [[['race a car'], 'False'], [['ab'], 'False'], [[' '], 'True']],
  run(t) {
    const s = 'A, b! b a';
    const isAlnum = (c) => /^[a-zA-Z0-9]$/.test(c);
    let l = 0, r = s.length - 1;
    t('Start at both ends', 'We ignore spaces, punctuation, and letter case.', 2,
      arr('s', s, { ptr: { l, r } }), vars({ l, r }));
    while (l < r) {
      if (!isAlnum(s[l]) || !isAlnum(s[r])) {
        const skipped = [];
        while (l < r && !isAlnum(s[l])) { skipped.push(l); l++; }
        while (l < r && !isAlnum(s[r])) { skipped.push(r); r--; }
        const hi = Object.fromEntries(skipped.map((i) => [i, 'dim']));
        t('Skip non-alphanumeric', `Jump past punctuation/spaces to \`l = ${l}\` ("${s[l]}") and \`r = ${r}\` ("${s[r]}").`, 4,
          arr('s', s, { ptr: { l, r }, hi }), vars({ l, r }));
      }
      if (l >= r) break;
      const ok = s[l].toLowerCase() === s[r].toLowerCase();
      t(`Compare "${s[l]}" and "${s[r]}"`, `"${s[l].toLowerCase()}" == "${s[r].toLowerCase()}" — ${ok ? 'match!' : 'mismatch.'}`, 8,
        arr('s', s, { ptr: { l, r }, hi: { [l]: ok ? 'ok' : 'bad', [r]: ok ? 'ok' : 'bad' } }),
        vars({ 's[l].lower()': s[l].toLowerCase(), 's[r].lower()': s[r].toLowerCase() }));
      l++; r--;
    }
    t('Valid palindrome', 'The pointers met with every alphanumeric pair matching. Return True.', 12,
      arr('s', s, { hi: Object.fromEntries([...s].map((c, i) => [i, isAlnum(c) ? 'ok' : 'dim'])) }),
      vars({ answer: 'True' }));
  },
});

addA2Z({
  n: 509, slug: 'fibonacci-number', title: 'Fibonacci Number', topic: S1, diff: 'Easy',
  ask: 'Compute the n-th Fibonacci number where F(0) = 0, F(1) = 1, and each next number is the sum of the two before it.',
  input: 'n = 6',
  idea: 'Only the last two numbers matter to compute the next one, so slide a pair `(a, b)` forward `n - 1` times in O(1) space.',
  time: 'O(n)', space: 'O(1)',
  code: `
def fib(n):
    if n <= 1:
        return n
    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b`,
  java: J`
public int fib(int n) { //@1
    if (n <= 1) { //@2
        return n; //@3
    }
    int a = 0, b = 1; //@4
    for (int i = 2; i <= n; i++) { //@5
        int next = a + b; //@6
        a = b; //@6
        b = next; //@6
    }
    return b; //@7
}`,
  easy: [
    [3, 'Base cases: F(0) is 0 and F(1) is 1.'],
    [6, 'Keep the last two numbers `(a, b)`. Each step slides forward to `(b, a + b)`.'],
    [7, 'When the loop finishes at `n`, `b` holds F(n).'],
  ],
  quiz: [
    { at: 1, q: 'Why do we only keep two variables `a` and `b` instead of a full array?', o: ['Each Fibonacci number only needs the two right before it', 'Arrays cannot store 0', 'To sort the numbers'], a: 0, why: 'Once we compute `a + b`, older values are never used again — saving memory from O(n) to O(1).' },
    { at: 5, hide: true, q: 'Right now `a = 2` (F(3)) and `b = 3` (F(4)). What is the next pair `(a, b)`?', o: ['(2, 5)', '(3, 5)', '(3, 6)'], a: 1, why: 'The old `b` (3) becomes the new `a`, and `a + b` (2 + 3 = 5) becomes the new `b`.' },
    { at: 6, q: 'How many loop iterations run for `n = 6`?', o: ['4', '5', '6'], a: 1, why: '`range(2, 7)` runs for i = 2, 3, 4, 5, 6 — five steps to go from F(1) to F(6).' },
  ],
  build: {
    in: () => [6],
    lines: [
      [4, 'Seed the rolling pair with F(0) and F(1).', 'We start at `(0, 1)`, but never step forward.'],
      [5, 'Run once for each index from 2 up to `n` inclusive.', 'The loop counts up to `n`, but `a` and `b` stay frozen.'],
      [6, 'Slide the pair forward: old `b` becomes `a`, and `a + b` becomes `b`.', 'The pair climbs all the way to F(n), but nothing returns it yet.'],
      [7, 'Return the latest Fibonacci number.', 'Done! `b` equals F(n).'],
    ],
    traps: [
      [5, 'for (int i = 2; i < n; i++) {', 'for _ in range(2, n):', 'Stops one step early at `n - 1`, so `fib(6)` returns 5 instead of 8.'],
      [6, 'int next = b + 1; a = b; b = next;', 'a, b = b, b + 1', 'This just counts up by 1 instead of adding the previous two numbers.'],
    ],
    view: { hide: ['_'] },
  },
  want: '8',
  more: [[[0], '0'], [[1], '1'], [[2], '1'], [[7], '13']],
  run(t) {
    const n = 6, seq = [0, 1];
    let a = 0, b = 1;
    t('Seed F(0) and F(1)', 'Start the rolling pair at `a = 0`, `b = 1`. The bars show the sequence growing.', 4,
      arr('fib', seq, { bars: true, ptr: { a: 0, b: 1 } }), vars({ n, a, b }));
    for (let i = 2; i <= n; i++) {
      const next = a + b;
      seq.push(next);
      a = b; b = next;
      t(`Compute F(${i}) = ${b}`, `Add the last two bars: \`${seq[i - 2]} + ${seq[i - 1]} = ${b}\`. Slide \`(a, b)\` forward.`, 6,
        arr('fib', seq, { bars: true, ptr: { a: i - 1, b: i }, hi: { [i - 2]: 'on', [i - 1]: 'on', [i]: 'ok' } }),
        vars({ i, a, b }));
    }
    t('Done', `After reaching \`i = ${n}\`, \`b = ${b}\` is F(${n}).`, 7,
      arr('fib', seq, { bars: true, hi: { [n]: 'ok' } }), vars({ answer: b }));
  },
});

addA2Z({
  n: 1838, slug: 'frequency-of-the-most-frequent-element', title: 'Find the highest/lowest frequency element', topic: S1, diff: 'Medium',
  ask: 'With at most `k` single-unit increments (+1), find the largest number of elements you can make equal to the same value.',
  input: 'nums = [3, 1, 8, 4], k = 5',
  idea: 'Sort the array so equal targets sit beside the values closest to them. Slide a window `[l, r]`: raising all of them to `nums[r]` costs `nums[r] × size − windowSum`. Shrink `l` while the cost exceeds `k`.',
  time: 'O(n log n)', space: 'O(1)',
  code: `
def maxFrequency(nums, k):
    nums.sort()
    l = 0
    total = 0
    best = 1
    for r in range(len(nums)):
        total += nums[r]
        while nums[r] * (r - l + 1) - total > k:
            total -= nums[l]
            l += 1
        best = max(best, r - l + 1)
    return best`,
  java: J`
public int maxFrequency(int[] nums, int k) { //@1
    Arrays.sort(nums); //@2
    int l = 0, best = 1; //@3,5
    long total = 0; //@4
    for (int r = 0; r < nums.length; r++) { //@6
        total += nums[r]; //@7
        while ((long) nums[r] * (r - l + 1) - total > k) { //@8
            total -= nums[l]; //@9
            l++; //@10
        }
        best = Math.max(best, r - l + 1); //@11
    }
    return best; //@12
}`,
  easy: [
    [2, 'Sort first so values closest to any target sit right to its left.'],
    [7, 'Expand the right edge `r` and add `nums[r]` to the window sum `total`.'],
    [10, 'Raising the whole window to `nums[r]` costs `nums[r] * width - total`. While that exceeds `k`, drop `nums[l]` from the left.'],
    [12, 'Track the widest valid window seen.'],
  ],
  quiz: [
    { at: 1, q: 'Why do we sort `nums` before running the sliding window?', o: ['To raise values closest to the target for the least cost', 'Because duplicates are removed', 'To make k smaller'], a: 0, why: 'Raising every element to `nums[r]` is cheapest when you pick the largest elements `<= nums[r]`, which are adjacent after sorting.' },
    { at: 7, hide: true, q: 'For window `[1, 3, 4]` (sum = 8) raised to `4`, how many +1 operations are needed?', o: ['4', '5', '8'], a: 0, why: '`4 × 3 − 8 = 4` increments: +3 on the 1 and +1 on the 3.' },
    { at: 9, hide: true, q: 'Now `8` joins: window `[1, 3, 4, 8]` has sum 16. Cost to reach 8 is `8×4 − 16 = 16 > 5`. Which side shrinks?', o: ['Move `l` right to drop the cheapest-to-lose smallest value', 'Move `r` left', 'Stop the loop'], a: 0, why: 'Dropping `nums[l]` removes the element furthest below `8`, cutting the cost the most.' },
  ],
  build: {
    in: () => [[3, 1, 8, 4], 5],
    lines: [
      [2, 'Put the numbers in ascending order before sliding the window.', 'The array is sorted, but the window never tracks its sum.'],
      [7, 'Include the new right element in `total`.', '`total` stays up to date, but overpriced windows are never checked.'],
      [8, 'While raising the window to `nums[r]` costs more than `k`, we must shrink it.', 'Over-budget windows are detected, but `total` is not lowered when `l` moves.'],
      [9, 'Subtract the leaving element from `total` before advancing `l`.', 'The window sum stays accurate as `l` shrinks, but `best` is never updated.'],
      [11, 'Remember the longest valid window seen so far.', 'Done! Returns the maximum achievable frequency.'],
    ],
    traps: [
      [2, 'for (int i = 0, j = nums.length - 1; i < j; i++, j--) { int tmp = nums[i]; nums[i] = nums[j]; nums[j] = tmp; }', 'nums.reverse()', 'Reversing does not group the closest smaller values to the left of each target.'],
      [8, 'while ((long) nums[r] * (r - l + 1) + total > k) {', 'while nums[r] * (r - l + 1) + total > k:', 'Adding `total` instead of subtracting it blows up the cost and shrinks valid windows.'],
    ],
    view: { bars: ['nums'], win: ['nums', (v) => [v.l, v.r]] },
  },
  want: '3',
  more: [[[[1, 4, 8, 13], 5], '2'], [[[3, 9, 6], 3], '2'], [[[1, 2, 4], 5], '3']],
  run(t) {
    const raw = [3, 1, 8, 4], k = 5;
    t('Unsorted input', `We have \`k = ${k}\` increments to spend making as many bars equal as possible.`, 1,
      arr('nums', raw, { bars: true }), vars({ k }));
    const a = [...raw].sort((x, y) => x - y);
    t('Sort ascending', 'Sorting lines up the closest smaller bars right beside each target bar.', 2,
      arr('nums', a, { bars: true, hi: all(a.length, 'on') }), vars({ k }));
    let l = 0, total = 0, best = 1;
    for (let r = 0; r < a.length; r++) {
      total += a[r];
      let cost = a[r] * (r - l + 1) - total;
      t(`Extend to r = ${r}`, `Target is \`${a[r]}\`. Raising [${a.slice(l, r + 1).join(', ')}] costs \`${a[r]}×${r - l + 1} − ${total} = ${cost}\`.`, 7,
        arr('nums', a, { bars: true, win: [l, r], ptr: { l, r }, hi: rng(l, r, cost <= k ? 'ok' : 'bad') }),
        vars({ l, r, total, cost, k, best }));
      while (a[r] * (r - l + 1) - total > k) {
        total -= a[l];
        l++;
        cost = a[r] * (r - l + 1) - total;
        t('Shrink left edge', `Too expensive! Drop left bar. Window [${a.slice(l, r + 1).join(', ')}] now costs \`${cost}\`.`, 9,
          arr('nums', a, { bars: true, win: [l, r], ptr: { l, r }, hi: rng(l, r, cost <= k ? 'ok' : 'bad') }),
          vars({ l, r, total, cost, k, best }));
      }
      best = Math.max(best, r - l + 1);
      t(`Window valid (size ${r - l + 1})`, `Cost \`${cost} <= ${k}\`. Best frequency is now \`${best}\`.`, 11,
        arr('nums', a, { bars: true, win: [l, r], ptr: { l, r }, hi: rng(l, r, 'ok') }),
        vars({ l, r, total, cost, best }));
    }
    t('Answer found', `The maximum frequency we can reach with \`k = ${k}\` increments is \`${best}\` (turn [1, 3, 4] into [4, 4, 4]).`, 12,
      arr('nums', a, { bars: true, hi: rng(0, 2, 'ok') }), vars({ answer: best }));
  },
});

// ---------- Step 8 : Bit Manipulation [Concepts & Problems] ----------

addA2Z({
  n: 231, slug: 'power-of-two', title: 'Check if a number is power of 2 or not', topic: S8, diff: 'Easy',
  ask: 'Check whether an integer `n` is a power of 2 (1, 2, 4, 8, …) without loops or recursion.',
  input: 'n = 8',
  idea: 'A power of 2 has exactly one 1-bit. Subtracting 1 flips that bit to 0 and all lower bits to 1, so `n & (n - 1)` equals 0.',
  time: 'O(1)', space: 'O(1)',
  code: `
def isPowerOfTwo(n):
    if n <= 0:
        return False
    return (n & (n - 1)) == 0`,
  java: J`
public boolean isPowerOfTwo(int n) { //@1
    if (n <= 0) { //@2
        return false; //@3
    }
    return (n & (n - 1)) == 0; //@4
}`,
  easy: [
    [3, 'Zero and negative numbers are never powers of 2.'],
    [4, 'A power of 2 has a single 1-bit, so clearing its lowest 1-bit with `n & (n - 1)` leaves 0.'],
  ],
  quiz: [
    { at: 1, q: 'Why must we reject `n = 0` before running `n & (n - 1) == 0`?', o: ['0 & -1 equals 0, which would falsely return True', '0 causes a crash', 'Negative numbers are powers of 2'], a: 0, why: 'Bitwise AND with 0 is always 0, even though 0 is not a power of 2.' },
    { at: 2, hide: true, q: 'What is `8 - 1` (7) in 4-bit binary?', o: ['0110', '0111', '1001'], a: 1, why: 'Borrowing past the three trailing zeros flips the 1-bit to 0 and the lower bits to 1s.' },
    { at: 3, hide: true, q: 'What is `1000 & 0111`?', o: ['0000', '1111', '1000'], a: 0, why: 'No column has a 1 in both numbers, so the result is 0000 — confirming 8 is a power of 2.' },
  ],
  build: {
    in: () => [16],
    lines: [
      [2, 'Rule out zero and negative numbers first.', 'Bad values return False; positive numbers fall through with no answer.'],
      [4, 'Clear the lowest 1-bit of `n`. If nothing is left, `n` was a power of 2.', 'Done! Works in O(1) with a single bitwise AND.'],
    ],
    traps: [
      [2, 'if (n < 0) {', 'if n < 0:', 'For `n = 0`, `0 & -1 == 0`, so leaving out `n == 0` falsely returns True.'],
      [4, 'return (n | (n - 1)) == 0;', 'return (n | (n - 1)) == 0', 'Bitwise OR keeps all 1-bits instead of cancelling them, so every positive number returns False.'],
    ],
  },
  want: 'True',
  more: [[[0], 'False'], [[-8], 'False'], [[1], 'True'], [[12], 'False'], [[8], 'True']],
  run(t) {
    const bits = (x, w = 4) => x.toString(2).padStart(w, '0').split('');
    const n = 8, m = n - 1, res = n & m;
    t('Check positive', `\`n = ${n} > 0\`, so pass the guard and look at its binary bits.`, 2,
      arr('n = 8', bits(n), { hi: { 0: 'on' } }), vars({ n, binary: bits(n).join('') }));
    t('Subtract 1', `\`n - 1 = ${m}\` flips the lowest 1-bit to 0 and every trailing 0 to 1.`, 4,
      arr('n = 8', bits(n), { hi: { 0: 'on' } }),
      arr('n-1 = 7', bits(m), { hi: rng(1, 3, 'on') }), vars({ n, 'n - 1': m }));
    t('Bitwise AND is zero', `No column has two 1s, so \`8 & 7 = 0000\`. Exactly one 1-bit means True!`, 4,
      arr('n = 8', bits(n)), arr('n-1 = 7', bits(m)),
      arr('n & (n-1)', bits(res), { hi: all(4, 'ok') }), vars({ 'n & (n-1)': res, answer: 'True' }));
    const n2 = 12, m2 = 11, r2 = n2 & m2;
    t('Compare: n = 12', `\`12 = 1100\` has two 1-bits. Clearing only the lowest leaves \`1000\` (8 != 0), so False!`, 4,
      arr('n = 12', bits(n2), { hi: { 0: 'on', 1: 'on' } }),
      arr('n-1 = 11', bits(m2)),
      arr('n & (n-1)', bits(r2), { hi: { 0: 'bad' } }), vars({ 'n & (n-1)': r2, answer: 'False' }));
  },
});

addA2Z({
  n: 29, slug: 'divide-two-integers', title: 'Divide two integers without using multiplication, division and mod operator', topic: S8, diff: 'Medium',
  ask: 'Compute integer division `dividend / divisor` truncated toward zero, without using `*`, `/`, or `%`. Clamp overflow to 2³¹ − 1.',
  input: 'dividend = 43, divisor = 5',
  idea: 'Repeatedly subtract the largest doubled copy of `divisor` that still fits inside `dividend`, adding the matching power of 2 to the quotient.',
  time: 'O(log² n)', space: 'O(1)',
  code: `
def divide(dividend, divisor):
    if dividend == -(2 ** 31) and divisor == -1:
        return 2 ** 31 - 1
    neg = (dividend < 0) != (divisor < 0)
    a, b = abs(dividend), abs(divisor)
    ans = 0
    while a >= b:
        temp, mult = b, 1
        while temp <= a - temp:
            temp += temp
            mult += mult
        a -= temp
        ans += mult
    return -ans if neg else ans`,
  java: J`
public int divide(int dividend, int divisor) { //@1
    if (dividend == Integer.MIN_VALUE && divisor == -1) { //@2
        return Integer.MAX_VALUE; //@3
    }
    boolean neg = (dividend < 0) != (divisor < 0); //@4
    long a = Math.abs((long) dividend); //@5
    long b = Math.abs((long) divisor); //@5
    int ans = 0; //@6
    while (a >= b) { //@7
        long temp = b, mult = 1; //@8
        while (temp <= a - temp) { //@9
            temp += temp; //@10
            mult += mult; //@11
        }
        a -= temp; //@12
        ans += mult; //@13
    }
    return neg ? -ans : ans; //@14
}`,
  easy: [
    [3, 'Catch the one 32-bit overflow case: `-2³¹ / -1` clamps to `2³¹ - 1`.'],
    [6, 'Record whether the signs disagree, then work with positive copies `a` and `b`.'],
    [13, 'Each round, keep doubling `b` (and `mult`) until the next double would pass `a`. Subtract it and add `mult`.'],
    [14, 'Apply the saved sign to the quotient.'],
  ],
  quiz: [
    { at: 1, q: 'Why do we double `temp` instead of subtracting `b` one time per loop?', o: ['To finish in logarithmic steps instead of up to 2 billion', 'Because subtraction is forbidden', 'To handle negative divisors'], a: 0, why: 'Doubling grabs huge powers of 2 at once: `5 -> 10 -> 20 -> 40` skips 8 single subtractions.' },
    { at: 6, hide: true, q: 'With `a = 43` and `temp = 40`, should we double `temp` again to 80?', o: ['Yes', 'No, 40 > 43 - 40 = 3'], a: 1, why: 'Checking `temp <= a - temp` safely tests if `2 * temp <= a` without overflowing.' },
    { at: 7, hide: true, q: 'After subtracting 40 (`mult = 8`), `a = 3 < b = 5`. What happens now?', o: ['Stop and return 8', 'Subtract 5 once more', 'Return 3'], a: 0, why: 'The remainder 3 is smaller than the divisor 5, so integer division truncates it and returns 8.' },
  ],
  build: {
    in: () => [43, 5],
    lines: [
      [5, 'Convert both inputs to positive magnitudes `a` and `b`.', 'Both magnitudes are positive, but nothing subtracts yet.'],
      [7, 'Keep going while `b` still fits inside the remaining `a`.', 'The loop starts, but `a` never shrinks so it runs forever.'],
      [10, 'Double `temp` in lockstep with `mult`.', '`temp` doubles, but `a` still never decreases so the outer loop runs forever.'],
      [12, 'Subtract the largest doubled chunk `temp` from `a`.', 'The quotient is computed accurately, but never returned.'],
      [14, 'Return the quotient with the saved sign applied.', 'Done! Exact integer division without `*`, `/`, or `%`.'],
    ],
    traps: [
      [10, 'temp += b;', 'temp += b', '`mult` doubles (1, 2, 4, 8) while `temp` only grows linearly (5, 10, 15, 20), so the quotient explodes!'],
      [14, 'return ans;', 'return ans', 'Forgets to reapply `neg`, so dividing numbers with opposite signs returns a positive answer.'],
    ],
  },
  want: '8',
  more: [[[-43, 5], '-8'], [[10, 3], '3'], [[7, -3], '-2'], [[-2147483648, -1], '2147483647'], [[1, 1], '1']],
  run(t) {
    const dividend = 43, divisor = 5;
    let a = dividend, b = divisor, ans = 0;
    const chunks = [];
    t('Start with positive copies', `Both signs match (\`neg = False\`). How many \`5\`s fit into \`43\`?`, 6,
      arr('remaining vs chunks', [a], { bars: true, hi: { 0: 'on' } }), vars({ a, b, ans }));
    while (a >= b) {
      let temp = b, mult = 1;
      t(`Try a chunk of ${temp}`, `Start a fresh doubling run from \`temp = ${b}\`, \`mult = 1\`.`, 8,
        vars({ a, temp, mult, ans }));
      while (temp <= a - temp) {
        temp += temp;
        mult += mult;
        t(`Double to ${temp}`, `Still fits in \`${a}\`! Double both: \`temp = ${temp}\`, \`mult = ${mult}\`.`, 10,
          vars({ a, temp, mult, ans }));
      }
      a -= temp;
      ans += mult;
      chunks.push(temp);
      t(`Subtract ${temp} (${mult}×5)`, `Next double would exceed \`${a + temp}\`. Subtract \`${temp}\`: \`a = ${a}\`, \`ans = ${ans}\`.`, 12,
        arr('chunks taken', chunks, { bars: true, hi: { [chunks.length - 1]: 'ok' } }),
        vars({ a, b, ans }));
    }
    t('Remainder too small', `\`a = ${a} < b = ${b}\`, so stop. The integer quotient is \`${ans}\`.`, 14,
      arr('chunks taken', chunks, { bars: true, hi: all(chunks.length, 'ok') }), vars({ remainder: a, answer: ans }));
  },
});

addA2Z({
  n: 2220, slug: 'minimum-bit-flips-to-convert-number', title: 'Count number of bits to be flipped to convert A to B', topic: S8, diff: 'Easy',
  ask: 'Count the fewest bit flips needed to turn integer `start` into integer `goal`.',
  input: 'start = 10, goal = 7',
  idea: 'XOR marks every position where the two numbers disagree with a 1. Count those 1-bits by repeatedly clearing the lowest set bit with `diff &= diff - 1`.',
  time: 'O(popcount)', space: 'O(1)',
  code: `
def minBitFlips(start, goal):
    diff = start ^ goal
    flips = 0
    while diff > 0:
        diff &= diff - 1
        flips += 1
    return flips`,
  java: J`
public int minBitFlips(int start, int goal) { //@1
    int diff = start ^ goal; //@2
    int flips = 0; //@3
    while (diff > 0) { //@4
        diff &= diff - 1; //@5
        flips++; //@6
    }
    return flips; //@7
}`,
  easy: [
    [2, 'XOR the two numbers: a 1 marks every bit that differs.'],
    [6, 'Clear the lowest 1-bit with `diff &= diff - 1` and count how many times it takes to hit 0.'],
    [7, 'That count is the exact number of bit flips needed.'],
  ],
  quiz: [
    { at: 1, q: 'Which bitwise operator outputs 1 only where two bits are DIFFERENT?', o: ['AND (&)', 'OR (|)', 'XOR (^)'], a: 2, why: 'XOR gives 1 for (1,0) and (0,1), and 0 when the bits already match.' },
    { at: 2, hide: true, q: '10 is `1010` and 7 is `0111`. What is `10 ^ 7`?', o: ['0010 (2)', '1101 (13)', '1111 (15)'], a: 1, why: 'Positions 3, 2, and 0 disagree, giving `1101` (13) — three bits to flip.' },
    { at: 3, hide: true, q: 'What does `diff &= diff - 1` do to `1101`?', o: ['Removes the rightmost 1-bit, giving 1100', 'Shifts every bit right', 'Flips all bits'], a: 0, why: 'Brian Kernighan’s trick always erases the single lowest 1-bit in one step.' },
  ],
  build: {
    in: () => [10, 7],
    lines: [
      [2, 'Find every bit position where `start` and `goal` disagree.', 'Now `diff` marks every mismatch, but nothing loops to count them yet.'],
      [4, 'Keep clearing bits as long as at least one 1-bit remains in `diff`.', 'The loop checks `diff > 0`, but never clears a bit so it runs forever.'],
      [5, 'Clear the lowest set 1-bit of `diff` in one step.', 'Every differing bit gets counted, but the answer is not returned yet.'],
      [7, 'Return the total number of flips counted.', 'Done! One iteration per differing bit.'],
    ],
    traps: [
      [2, 'int diff = start | goal;', 'diff = start | goal', 'OR marks every 1-bit in either number, even bits that already match in both.'],
      [5, 'diff -= 1;', 'diff -= 1', 'Subtracting 1 counts the numeric value of `diff` instead of the number of set 1-bits.'],
    ],
  },
  want: '3',
  more: [[[3, 4], '3'], [[7, 7], '0'], [[0, 15], '4'], [[1, 8], '2']],
  run(t) {
    const bits = (x) => x.toString(2).padStart(4, '0').split('');
    const start = 10, goal = 7;
    let diff = start ^ goal, flips = 0;
    t('Compare bits with start and goal', `\`10 = 1010\` and \`7 = 0111\`. We want to count every column where they differ.`, 1,
      arr('start = 10', bits(start)), arr('goal = 7', bits(goal)), vars({ start, goal }));
    t('XOR finds mismatches', `\`10 ^ 7 = 1101\` (${diff}). Each \`1\` marks a bit that must flip.`, 2,
      arr('start = 10', bits(start)), arr('goal = 7', bits(goal)),
      arr('diff', bits(diff), { hi: { 0: 'on', 1: 'on', 3: 'on' } }), vars({ diff, flips }));
    while (diff > 0) {
      const prev = bits(diff);
      const cleared = 3 - Math.log2(diff & -diff);
      diff &= diff - 1;
      flips++;
      t(`Clear lowest 1-bit (#${flips})`, `\`diff &= diff - 1\` erases the rightmost set bit. \`diff\` is now \`${bits(diff).join('')}\` (${diff}).`, 5,
        arr('before', prev, { hi: { [cleared]: 'bad' } }),
        arr('diff', bits(diff), { hi: { [cleared]: 'dim' } }),
        vars({ diff, flips }));
    }
    t('All mismatches cleared', `\`diff = 0\`. It took \`${flips}\` bit flips to turn 10 into 7.`, 7,
      arr('diff', bits(0), { hi: all(4, 'ok') }), vars({ answer: flips }));
  },
});

addA2Z({
  n: 204, slug: 'count-primes', title: 'Sieve of Eratosthenes', topic: S8, diff: 'Medium',
  ask: 'Count how many prime numbers are strictly less than `n`.',
  input: 'n = 20',
  idea: 'Start assuming every number from 2 to `n − 1` is prime. For each unmarked number `p` up to `√n`, cross out all of its multiples starting at `p²`.',
  time: 'O(n log log n)', space: 'O(n)',
  code: `
def countPrimes(n):
    if n < 2:
        return 0
    prime = [True] * n
    prime[0] = False
    prime[1] = False
    p = 2
    while p * p < n:
        if prime[p]:
            for m in range(p * p, n, p):
                prime[m] = False
        p += 1
    return sum(prime)`,
  java: J`
public int countPrimes(int n) { //@1
    if (n < 2) { //@2
        return 0; //@3
    }
    boolean[] prime = new boolean[n]; //@4
    Arrays.fill(prime, true); //@4
    prime[0] = false; //@5
    prime[1] = false; //@6
    int p = 2; //@7
    while (p * p < n) { //@8
        if (prime[p]) { //@9
            for (int m = p * p; m < n; m += p) { //@10
                prime[m] = false; //@11
            }
        }
        p++; //@12
    }
    int count = 0; //@13
    for (boolean isP : prime) if (isP) count++; //@13
    return count; //@13
}`,
  easy: [
    [6, 'Make a table of size `n` marked True, except 0 and 1 which are never prime.'],
    [12, 'Walk `p` up to `√n`. Whenever `p` is still marked prime, cross out its multiples starting at `p²`.'],
    [13, 'Count how many entries are still True.'],
  ],
  quiz: [
    { at: 2, q: 'When crossing out multiples of `p = 3`, why can we start at `9` (`3²`) instead of `6`?', o: ['Smaller multiples like 6 were already crossed out by smaller primes', '6 is prime', 'Only odd numbers are composite'], a: 0, why: 'Any multiple `k × p` with `k < p` already has a prime factor smaller than `p`, so it was marked earlier.' },
    { at: 4, hide: true, q: 'What is `prime[4]` after sieving multiples of 2?', o: ['True', 'False'], a: 1, why: '4 = 2 × 2 is the very first multiple crossed out when `p = 2`.' },
    { at: 5, hide: true, q: 'For `n = 20`, after crossing out multiples of 2 and 3, do we need to sieve multiples of `p = 5`?', o: ['Yes, 5 < 20', 'No, 5² = 25 is already >= 20'], a: 1, why: 'The smallest uncrossed multiple of 5 is 25, which is outside `0..19`.' },
  ],
  build: {
    in: () => [10],
    lines: [
      [4, 'Create a boolean table assuming every index `0..n-1` starts prime.', 'The table exists, with 0 and 1 set False, but no multiples are crossed out.'],
      [8, 'Stop once `p * p` reaches `n`, because no smaller new multiples remain.', 'The loop walks `p`, but nothing crosses out multiples yet.'],
      [10, 'Visit every multiple of `p` starting at `p * p`, jumping by `p`.', 'Each multiple is visited, but not marked False yet.'],
      [11, 'Cross out each multiple as composite.', 'All composites are crossed out, but the count is not returned yet.'],
      [13, 'Count how many entries remain True.', 'Done! Classic Sieve of Eratosthenes.'],
    ],
    traps: [
      [10, 'for (int m = p; m < n; m += p) {', 'for m in range(p, n, p):', 'Starting at `p` instead of `p * p` crosses out the prime number `p` itself!'],
      [13, 'return prime.length;', 'return len(prime)', 'Returns the size of the whole table instead of counting only the True (prime) entries.'],
    ],
  },
  want: '4',
  more: [[[0], '0'], [[1], '0'], [[2], '0'], [[20], '8'], [[30], '10']],
  run(t) {
    const n = 20;
    const prime = Array(n).fill(true);
    prime[0] = false; prime[1] = false;
    const labels = Array.from({ length: n }, (_, i) => String(i));
    const showHi = (extra = {}) => {
      const hi = {};
      for (let i = 0; i < n; i++) hi[i] = prime[i] ? 'dim' : 'bad';
      return { ...hi, ...extra };
    };
    t('Initialize sieve', 'Mark 0 and 1 not prime; assume 2..19 start unmarked.', 6,
      arr('0..19', labels, { hi: showHi() }), vars({ n, primes: n - 2 }));
    for (let p = 2; p * p < n; p++) {
      if (!prime[p]) {
        t(`Skip p = ${p}`, `\`${p}\` is already crossed out, so its multiples were already handled.`, 9,
          arr('0..19', labels, { ptr: { p }, hi: showHi({ [p]: 'bad' }) }), vars({ p }));
        continue;
      }
      const hit = {};
      for (let m = p * p; m < n; m += p) {
        if (prime[m]) hit[m] = 'on';
        prime[m] = false;
      }
      t(`Sieve multiples of ${p}`, `Start at \`${p}² = ${p * p}\` and cross out every \`${p}\`-th number.`, 11,
        arr('0..19', labels, { ptr: { p }, hi: showHi({ [p]: 'ok', ...hit }) }),
        vars({ p, 'p*p': p * p, left: prime.filter(Boolean).length }));
    }
    const count = prime.filter(Boolean).length;
    const finalHi = Object.fromEntries(prime.map((v, i) => [i, v ? 'ok' : 'dim']));
    t('Stop at √20', `Next \`p = 5\` has \`5² = 25 >= 20\`. All remaining ${count} numbers are prime!`, 13,
      arr('0..19', labels, { hi: finalHi }),
      vars({ answer: count }));
  },
});
