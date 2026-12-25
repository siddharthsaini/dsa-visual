import { addExt } from './reg.js';
import { arr, vars, all } from '../trace.js';

const J = String.raw;
const C = String.raw;
const S8 = 'Step 8 : Bit Manipulation [Concepts & Problems]';

const toBits = (n, w) => {
  const width = Math.max(w || 4, n > 0 ? Math.floor(Math.log2(n)) + 1 : 1);
  return Array.from({ length: width }, (_, k) => (n >> (width - 1 - k)) & 1);
};

// ---------- Step 8 : Bit Manipulation [Concepts & Problems] ----------

addExt({
  n: 'a68', slug: 'intro-to-bit-manipulation', title: 'Introduction to Bit Manipulation (Theory)', topic: S8, diff: 'Easy',
  url: 'https://www.youtube.com/watch?v=qQd-ViW7bfk',
  ask: 'Given a non-negative integer num and a 0-based bit position i, return [get, set, clear]: the value of bit i (0 or 1), num with bit i set to 1, and num with bit i cleared to 0.',
  input: 'num = 9, i = 2',
  idea: 'Build a single-bit mask with `1 << i`. Use AND to read bit i, OR to force bit i to 1, and `(num | mask) ^ mask` (equivalent to `num & ~mask`) to force bit i to 0.',
  time: 'O(1)', space: 'O(1)',
  code: `
def bitOps(num, i):
    mask = 1 << i
    get_bit = 1 if (num & mask) != 0 else 0
    set_bit = num | mask
    clear_bit = set_bit ^ mask
    return [get_bit, set_bit, clear_bit]`,
  cpp: C`
vector<int> bitOps(int num, int i) { //@1
    int mask = 1 << i; //@2
    int getBit = (num & mask) != 0 ? 1 : 0; //@3
    int setBit = num | mask; //@4
    int clearBit = setBit ^ mask; //@5
    return {getBit, setBit, clearBit}; //@6
}`,
  java: J`
public int[] bitOps(int num, int i) { //@1
    int mask = 1 << i; //@2
    int getBit = (num & mask) != 0 ? 1 : 0; //@3
    int setBit = num | mask; //@4
    int clearBit = setBit ^ mask; //@5
    return new int[]{getBit, setBit, clearBit}; //@6
}`,
  cppTraps: [
    'int setBit = num ^ mask;',
    'int clearBit = num ^ mask;',
  ],
  easy: [
    [2, 'Shift `1` left by `i` to build a mask with a `1` only at bit position `i`.'],
    [3, 'AND `num` with `mask` to read bit `i` without changing any other bit.'],
    [4, 'OR `num` with `mask` to force bit `i` to `1`.'],
    [5, 'Because `set_bit` has bit `i` turned on, XORing it with `mask` clears bit `i` to `0` (same result as `num & ~mask`).'],
  ],
  quiz: [
    { at: 2, hide: true, q: 'With `i = 2`, what binary pattern does `1 << i` produce?', o: ['0010 (2)', '0100 (4)', '1000 (8)'], a: 1, why: 'Shifting 1 left by 2 places moves it from bit 0 to bit 2, giving 2^2 = 4 (0100).' },
    { at: 4, q: 'Why does `num ^ mask` NOT reliably clear bit `i`?', o: ['It flips a 0-bit to 1 instead of leaving it 0', 'XOR always returns 0', 'It shifts bits right'], a: 0, why: 'XOR toggles the bit. Clearing must turn 1 into 0 and keep 0 as 0, which `(num | mask) ^ mask` guarantees.' },
  ],
  build: {
    in: () => [9, 2],
    lines: [
      [2, 'Build a mask with a single `1` at bit position `i`.', 'The mask is ready, but we have not applied it yet.'],
      [4, 'Force bit `i` to `1` using the mask.', 'Setting works, but clearing bit `i` is still missing.'],
      [5, 'Turn bit `i` off using `set_bit` and `mask`.', 'All three values are computed, but not returned yet.'],
      [6, 'Return `[get_bit, set_bit, clear_bit]`.', 'Done! Core get, set, and clear bit operations all work.'],
    ],
    traps: [
      [4, 'int setBit = num ^ mask;', 'set_bit = num ^ mask', 'XOR toggles bit `i` instead of forcing it to `1`, so a `1` bit turns into `0`.'],
      [5, 'int clearBit = num ^ mask;', 'clear_bit = num ^ mask', 'If bit `i` starts as `0`, XORing with `mask` turns it ON instead of keeping it `0`.'],
    ],
  },
  want: '[0, 13, 9]',
  more: [[[13, 2], '[1, 13, 9]'], [[10, 0], '[0, 11, 10]'], [[10, 1], '[1, 10, 8]'], [[0, 3], '[0, 8, 0]']],
  run(t) {
    const num = 9, i = 2, w = 4;
    const mask = 1 << i;
    const pos = w - 1 - i;
    const getBit = (num & mask) !== 0 ? 1 : 0;
    const setBit = num | mask;
    const clearBit = setBit ^ mask;
    t('Start with binary', `\`num = ${num}\` in 4-bit binary is \`1001\`. Bit positions count from \`0\` on the right, so target \`i = ${i}\` is at column \`${pos}\`.`, 1,
      arr('bits', toBits(num, w), { ptr: { i: pos } }), vars({ num, i }));
    t('Build mask', `\`mask = 1 << ${i} = ${mask}\` puts a single \`1\` at bit \`${i}\` and \`0\` everywhere else.`, 2,
      arr('bits', toBits(num, w), { ptr: { i: pos } }),
      arr('mask', toBits(mask, w), { hi: { [pos]: 'on' } }), vars({ num, i, mask }));
    t('Get bit i', `AND \`num & mask = ${num & mask}\`. Since that is zero, bit \`${i}\` is \`${getBit}\`.`, 3,
      arr('bits', toBits(num, w), { hi: { [pos]: 'on' }, ptr: { i: pos } }),
      arr('mask', toBits(mask, w), { hi: { [pos]: 'on' } }), vars({ num, mask, get_bit: getBit }));
    t('Set bit i', `OR \`num | mask = ${setBit}\` forces bit \`${i}\` to \`1\` while keeping all other bits intact.`, 4,
      arr('bits', toBits(setBit, w), { hi: { [pos]: 'ok' }, ptr: { i: pos } }),
      arr('mask', toBits(mask, w), { hi: { [pos]: 'on' } }), vars({ get_bit: getBit, set_bit: setBit }));
    t('Clear bit i', `XOR \`set_bit ^ mask = ${clearBit}\` turns bit \`${i}\` off cleanly — matching \`num & ~mask\`.`, 5,
      arr('bits', toBits(clearBit, w), { hi: { [pos]: 'dim' }, ptr: { i: pos } }),
      arr('mask', toBits(mask, w), { hi: { [pos]: 'on' } }), vars({ get_bit: getBit, set_bit: setBit, clear_bit: clearBit }));
    t('Return results', `Return \`[${getBit}, ${setBit}, ${clearBit}]\`.`, 6,
      arr('bits', toBits(num, w), { ptr: { i: pos } }),
      arr('result', [getBit, setBit, clearBit], { hi: all(3, 'ok') }), vars({ get_bit: getBit, set_bit: setBit, clear_bit: clearBit }));
  },
});

addExt({
  n: 'a69', slug: 'check-ith-bit-set', title: 'Check if the i-th bit is set or not', topic: S8, diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/check-if-the-i-th-bit-is-set-or-not',
  ask: 'Given a non-negative integer n and a 0-based bit position i, return True if bit i of n is 1, otherwise False.',
  input: 'n = 13, i = 2',
  idea: 'Left-shift `1` by `i` to isolate bit `i`, then check whether `(n & mask) != 0`.',
  time: 'O(1)', space: 'O(1)',
  code: `
def checkIthBit(n, i):
    mask = 1 << i
    return (n & mask) != 0`,
  cpp: C`
bool checkIthBit(int n, int i) { //@1
    int mask = 1 << i; //@2
    return (n & mask) != 0; //@3
}`,
  java: J`
public boolean checkIthBit(int n, int i) { //@1
    int mask = 1 << i; //@2
    return (n & mask) != 0; //@3
}`,
  cppTraps: [
    'int mask = i;',
    'return (n | mask) != 0;',
  ],
  easy: [
    [2, 'Create a mask that has a `1` only at position `i` using `1 << i`.'],
    [3, 'If `n & mask` is non-zero, bit `i` of `n` must be `1`.'],
  ],
  quiz: [
    { at: 2, hide: true, q: 'For `n = 13` (`1101`) and `i = 2`, what is `mask = 1 << 2`?', o: ['0010 (2)', '0100 (4)', '1000 (8)'], a: 1, why: 'Bit 2 has place value 2^2 = 4, which is `0100` in binary.' },
    { at: 3, q: 'What does `n & mask` return when bit `i` is 1?', o: ['Always 1', 'Either 0 or 2^i', 'Always n'], a: 1, why: 'Bitwise AND preserves the bit at its own position, so it evaluates to `2^i`, not `1`. Test `!= 0`.' },
  ],
  build: {
    in: () => [13, 2],
    lines: [
      [2, 'Shift `1` left by `i` to highlight only bit `i`.', 'The mask is built, but we have not tested it against `n`.'],
      [3, 'Return whether `n` shares that `1`-bit with `mask`.', 'Done! Bit `i` is tested in O(1) time.'],
    ],
    traps: [
      [2, 'int mask = i;', 'mask = i', 'Using `i` directly tests the binary pattern of `i` instead of the single bit `1 << i`.'],
      [3, 'return (n | mask) != 0;', 'return (n | mask) != 0', 'OR always turns bit `i` on, so the result is always non-zero when `mask != 0`.'],
    ],
  },
  want: 'True',
  more: [[[13, 1], 'False'], [[4, 2], 'True'], [[4, 0], 'False'], [[0, 3], 'False'], [[10, 3], 'True']],
  run(t) {
    const n = 13, i = 2, w = 4;
    const mask = 1 << i;
    const pos = w - 1 - i;
    t('Inspect n in binary', `\`n = ${n}\` is \`1101\`. We want to check bit \`i = ${i}\` (counting from 0 on the right).`, 1,
      arr('bits', toBits(n, w), { ptr: { i: pos } }), vars({ n, i }));
    t('Build mask', `Shift \`1\` left by \`${i}\`: \`mask = ${mask}\` (\`0100\`).`, 2,
      arr('bits', toBits(n, w), { ptr: { i: pos } }),
      arr('mask', toBits(mask, w), { hi: { [pos]: 'on' } }), vars({ n, i, mask }));
    t('AND and compare to 0', `\`${n} & ${mask} = ${n & mask}\`, which is non-zero, so bit \`${i}\` is set -> \`True\`.`, 3,
      arr('bits', toBits(n, w), { hi: { [pos]: 'ok' }, ptr: { i: pos } }),
      arr('mask', toBits(mask, w), { hi: { [pos]: 'ok' } }), vars({ and: n & mask, result: 'True' }));
  },
});

addExt({
  n: 'a70', slug: 'check-if-number-is-odd', title: 'Check if a number is odd or not', topic: S8, diff: 'Basic',
  url: 'https://takeuforward.org/practice/dsa/check-if-a-number-is-odd-or-not',
  ask: 'Given a non-negative integer n, return True if n is odd and False if n is even, using a bitwise operation.',
  input: 'n = 13',
  idea: 'Every power of 2 except 2^0 = 1 is even, so only the least significant bit (LSB) decides parity. Check `(n & 1) == 1`.',
  time: 'O(1)', space: 'O(1)',
  code: `
def isOdd(n):
    lsb = n & 1
    return lsb == 1`,
  cpp: C`
bool isOdd(int n) { //@1
    int lsb = n & 1; //@2
    return lsb == 1; //@3
}`,
  java: J`
public boolean isOdd(int n) { //@1
    int lsb = n & 1; //@2
    return lsb == 1; //@3
}`,
  cppTraps: [
    'int lsb = n | 1;',
    'return lsb == 0;',
  ],
  easy: [
    [2, 'Mask out everything except the rightmost bit (the 1s place) with `n & 1`.'],
    [3, 'If that bit is `1`, the number is odd.'],
  ],
  quiz: [
    { at: 2, hide: true, q: 'Which single bit determines whether any integer is odd or even?', o: ['Most significant bit (leftmost)', 'Least significant bit (rightmost)', 'Middle bit'], a: 1, why: 'All higher bit positions represent multiples of 2 (2, 4, 8, ...), so only bit 0 (value 1) affects parity.' },
    { at: 3, q: 'What does `14 & 1` evaluate to?', o: ['0 (even)', '1 (odd)', '14'], a: 0, why: '14 in binary is `1110`; its rightmost bit is 0, so `14 & 1 == 0`.' },
  ],
  build: {
    in: () => [13],
    lines: [
      [2, 'Isolate the rightmost bit (LSB) of `n`.', 'We extracted the LSB, but have not checked whether it equals `1`.'],
      [3, 'Return True when the LSB is `1`.', 'Done! Odd/even parity is checked in one bitwise AND.'],
    ],
    traps: [
      [2, 'int lsb = n | 1;', 'lsb = n | 1', 'OR with `1` sets the last bit on every number, making even numbers look odd.'],
      [3, 'return lsb == 0;', 'return lsb == 0', 'Checking `== 0` tests for even numbers instead of odd numbers.'],
    ],
  },
  want: 'True',
  more: [[[14], 'False'], [[0], 'False'], [[1], 'True'], [[27], 'True'], [[8], 'False']],
  run(t) {
    const n = 13, w = 4;
    const lsb = n & 1;
    t('Inspect LSB of n', `\`n = ${n}\` in binary is \`1101\`. Higher bits are multiples of 2; only bit 0 (rightmost) decides odd vs even.`, 1,
      arr('bits', toBits(n, w), { ptr: { lsb: w - 1 } }), vars({ n }));
    t('Mask with 1', `AND with \`0001\` zeroes every higher bit and leaves \`lsb = ${lsb}\`.`, 2,
      arr('bits', toBits(n, w), { hi: { [w - 1]: 'on' }, ptr: { lsb: w - 1 } }),
      arr('mask', toBits(1, w), { hi: { [w - 1]: 'on' } }), vars({ n, lsb }));
    t('Check parity', `Since \`lsb == 1\`, \`${n}\` is odd -> return \`True\`.`, 3,
      arr('bits', toBits(n, w), { hi: { [w - 1]: 'ok' }, ptr: { lsb: w - 1 } }), vars({ lsb, result: 'True' }));
  },
});

addExt({
  n: 'a71', slug: 'count-set-bits', title: 'Count the number of set bits', topic: S8, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/count-the-number-of-set-bits',
  ask: 'Given a non-negative integer n, count how many 1-bits appear in its binary representation.',
  input: 'n = 13',
  idea: 'Brian Kernighan trick: `n & (n - 1)` always clears the rightmost `1`-bit. Repeat until `n == 0` and count iterations — one step per set bit.',
  time: 'O(popcount)', space: 'O(1)',
  code: `
def countSetBits(n):
    count = 0
    while n > 0:
        n = n & (n - 1)
        count += 1
    return count`,
  cpp: C`
int countSetBits(int n) { //@1
    int count = 0; //@2
    while (n > 0) { //@3
        n = n & (n - 1); //@4
        count++; //@5
    }
    return count; //@6
}`,
  java: J`
public int countSetBits(int n) { //@1
    int count = 0; //@2
    while (n > 0) { //@3
        n = n & (n - 1); //@4
        count++; //@5
    }
    return count; //@6
}`,
  cppTraps: [
    'while (n > 1) {',
    'n = n - 1;',
  ],
  easy: [
    [3, 'Keep looping as long as at least one `1`-bit remains (`n > 0`).'],
    [4, 'Subtracting 1 flips the rightmost `1` to `0` and trailing `0`s to `1`; ANDing with `n` clears that rightmost `1`-bit.'],
    [5, 'Each loop round removes exactly one set bit, so increment `count`.'],
  ],
  quiz: [
    { at: 2, hide: true, q: 'For `n = 12` (`1100`), what does `n & (n - 1)` produce?', o: ['1000 (8)', '1101 (13)', '0000 (0)'], a: 0, why: '`n - 1 = 11` (`1011`). `1100 & 1011 = 1000`, clearing only the rightmost set bit.' },
    { at: 4, q: 'How many times does the loop run for `n = 16` (`10000`)?', o: ['16 times', '5 times', '1 time'], a: 2, why: 'Brian Kernighan runs once per set bit. `16` has only a single `1`-bit, so the loop runs exactly 1 time.' },
  ],
  build: {
    in: () => [13],
    lines: [
      [2, 'Start the set-bit counter at `0`.', 'The counter starts at zero, but we have not looped over bits yet.'],
      [3, 'Loop while `n` still has at least one set bit.', 'The loop checks `n > 0`, but `n` never shrinks.'],
      [4, 'Clear the rightmost set bit of `n`.', 'Set bits are cleared one by one, but the count is not returned.'],
      [6, 'Return the final count.', 'Done! Counts set bits in O(number of 1-bits) steps.'],
    ],
    traps: [
      [3, 'while (n > 1) {', 'while n > 1:', 'Stops too early when `n == 1`, missing the final set bit for `1`, powers of 2, and odd cases.'],
      [4, 'n = n - 1;', 'n = n - 1', 'Subtracts 1 every round instead of clearing a set bit, so it returns `n` instead of the popcount.'],
    ],
  },
  want: '3',
  more: [[[0], '0'], [[1], '1'], [[15], '4'], [[16], '1'], [[29], '4']],
  run(t) {
    let n = 13, count = 0;
    const w = 4;
    t('Start', `\`n = ${n}\` (\`1101\`). Each round removes the rightmost \`1\`-bit until \`n\` reaches \`0\`.`, 2,
      arr('bits', toBits(n, w)), vars({ n, count }));
    while (n > 0) {
      const prev = n - 1;
      const next = n & prev;
      const bitsN = toBits(n, w);
      const lowIdx = bitsN.lastIndexOf(1);
      t('Clear rightmost 1-bit', `\`n - 1 = ${prev}\`. ANDing \`${n} & ${prev}\` clears bit at index \`${lowIdx}\`, leaving \`${next}\`.`, 4,
        arr('bits', bitsN, { hi: { [lowIdx]: 'on' }, ptr: { drop: lowIdx } }),
        arr('n - 1', toBits(prev, w), { hi: { [lowIdx]: 'dim' } }),
        vars({ n, 'n-1': prev, next, count }));
      n = next;
      count += 1;
      t(`count = ${count}`, `One set bit removed. Now \`n = ${n}\` and \`count = ${count}\`.`, 5,
        arr('bits', toBits(n, w), { hi: { [lowIdx]: 'dim' } }),
        vars({ n, count }));
    }
    t('Done', `No set bits remain. Total set bits = \`${count}\`.`, 6,
      arr('bits', toBits(0, w), { hi: all(w, 'ok') }), vars({ count }));
  },
});

addExt({
  n: 'a72', slug: 'set-rightmost-unset-bit', title: 'Set/Unset the rightmost unset bit', topic: S8, diff: 'Easy',
  url: 'https://www.hackerrank.com/challenges/maximizing-xor',
  ask: 'Given a non-negative integer n, set its rightmost 0-bit to 1 using a bitwise operation and return the new integer.',
  input: 'n = 6',
  idea: 'Adding 1 flips all trailing `1`s to `0` and turns the rightmost `0`-bit into `1`. ORing with `n` keeps all earlier bits and restores the trailing `1`s, setting only that rightmost `0`.',
  time: 'O(1)', space: 'O(1)',
  code: `
def setRightmostUnsetBit(n):
    bumped = n + 1
    return n | bumped`,
  cpp: C`
int setRightmostUnsetBit(int n) { //@1
    int bumped = n + 1; //@2
    return n | bumped; //@3
}`,
  java: J`
public int setRightmostUnsetBit(int n) { //@1
    int bumped = n + 1; //@2
    return n | bumped; //@3
}`,
  cppTraps: [
    'int bumped = n - 1;',
    'return n & bumped;',
  ],
  easy: [
    [2, 'Add `1` so the carry stops right at the rightmost `0`-bit and flips it to `1`.'],
    [3, 'OR `n` with `n + 1` to keep the original `1`s while gaining that newly flipped `1`.'],
  ],
  quiz: [
    { at: 2, hide: true, q: 'For `n = 11` (`1011`), where does the carry of `n + 1` (`1100`) stop?', o: ['At bit 0', 'At bit 2 (the rightmost 0)', 'At bit 3'], a: 1, why: 'Adding 1 turns trailing 1s into 0 until it reaches the first 0 (bit 2) and flips it to 1.' },
    { at: 3, q: 'Why do we use `|` instead of `&` with `n + 1`?', o: ['OR keeps both the old 1s and the newly set 1', 'AND sets all bits to 1', 'They give the same answer'], a: 0, why: 'AND clears trailing 1s (that is `n & (n + 1)`); OR keeps them and turns the rightmost 0 into 1.' },
  ],
  build: {
    in: () => [6],
    lines: [
      [2, 'Compute `n + 1` so the carry flips the rightmost `0`-bit to `1`.', 'We have `n + 1`, but have not combined it with `n` yet.'],
      [3, 'Combine `n` and `n + 1` with bitwise OR.', 'Done! Sets the rightmost unset bit in O(1) time.'],
    ],
    traps: [
      [2, 'int bumped = n - 1;', 'bumped = n - 1', 'Subtracting 1 borrows from the rightmost `1` instead of carrying into the rightmost `0` (fails on `0` and `7`).'],
      [3, 'return n & bumped;', 'return n & bumped', 'Bitwise AND clears trailing `1`s instead of setting the rightmost `0`.'],
    ],
  },
  want: '7',
  more: [[[10], '11'], [[0], '1'], [[9], '11'], [[7], '15'], [[15], '31']],
  run(t) {
    const n = 6, bumped = n + 1, ans = n | bumped, w = 4;
    const bN = toBits(n, w);
    const zIdx = bN.lastIndexOf(0);
    t('Locate rightmost 0-bit', `\`n = ${n}\` is \`0110\`. The rightmost \`0\`-bit is at bit 0 (column \`${zIdx}\`).`, 1,
      arr('bits', bN, { hi: { [zIdx]: 'on' }, ptr: { zero: zIdx } }), vars({ n }));
    t('Add 1 to carry into it', `\`n + 1 = ${bumped}\` (\`0111\`). The carry turns that rightmost \`0\` into \`1\`.`, 2,
      arr('bits', bN, { ptr: { zero: zIdx } }),
      arr('n + 1', toBits(bumped, w), { hi: { [zIdx]: 'on' } }), vars({ n, bumped }));
    t('OR them together', `\`${n} | ${bumped} = ${ans}\` (\`0111\`) keeps all original \`1\`s and sets the rightmost \`0\`-bit.`, 3,
      arr('bits', toBits(ans, w), { hi: { [zIdx]: 'ok' }, ptr: { set: zIdx } }), vars({ n, bumped, result: ans }));
  },
});

addExt({
  n: 'a73', slug: 'swap-two-numbers-xor', title: 'Swap two numbers', topic: S8, diff: 'Basic',
  url: 'https://takeuforward.org/practice/dsa/swap-two-numbers',
  ask: 'Given two integers a and b, swap their values using only bitwise XOR (without a temporary variable) and return [a, b].',
  input: 'a = 5, b = 9',
  idea: 'Because `x ^ x == 0` and `x ^ 0 == x`, store the combined difference in `a = a ^ b`, recover original `a` into `b = a ^ b`, then recover original `b` into `a = a ^ b`.',
  time: 'O(1)', space: 'O(1)',
  code: `
def swapNumbers(a, b):
    a = a ^ b
    b = a ^ b
    a = a ^ b
    return [a, b]`,
  cpp: C`
vector<int> swapNumbers(int a, int b) { //@1
    a = a ^ b; //@2
    b = a ^ b; //@3
    a = a ^ b; //@4
    return {a, b}; //@5
}`,
  java: J`
public int[] swapNumbers(int a, int b) { //@1
    a = a ^ b; //@2
    b = a ^ b; //@3
    a = a ^ b; //@4
    return new int[]{a, b}; //@5
}`,
  cppTraps: [
    'a = a & b;',
    'b = b & a;',
  ],
  easy: [
    [2, 'Mix both values into `a` with `a = a ^ b` (now `a` holds the bit positions where they differ).'],
    [3, 'XORing that mix with `b` cancels `b`, leaving original `a` inside `b`.'],
    [4, 'XORing the mix with the new `b` (original `a`) cancels `a`, leaving original `b` inside `a`.'],
  ],
  quiz: [
    { at: 2, hide: true, q: 'After `a = a ^ b` and `b = a ^ b`, what value does `b` hold?', o: ['Original a', 'Original b', '0'], a: 0, why: '`(a ^ b) ^ b = a ^ (b ^ b) = a ^ 0 = a`.' },
    { at: 4, q: 'Which XOR identity makes swapping work without a temp variable?', o: ['x ^ x = 0 and x ^ 0 = x', 'x ^ x = x', 'x ^ 1 = x'], a: 0, why: 'A value XORed with itself cancels to 0, and XORing with 0 leaves the other value unchanged.' },
  ],
  build: {
    in: () => [5, 9],
    lines: [
      [2, 'Store `a ^ b` in `a` so neither number is lost.', 'The combined XOR is in `a`, but `b` still has its old value.'],
      [3, 'Cancel `b` out of `a ^ b` to place original `a` into `b`.', '`b` is now original `a`, but `a` still holds the mix — not returned yet.'],
      [5, 'Return `[a, b]` after the third XOR restores `a`.', 'Done! Both numbers are swapped without extra memory.'],
    ],
    traps: [
      [2, 'a = a & b;', 'a = a & b', 'AND discards the bits where `a` and `b` differ, so the original values cannot be recovered.'],
      [3, 'b = b & a;', 'b = b & a', 'AND cannot cancel `b` out of `a ^ b`; only XOR cancels matching bits.'],
    ],
  },
  want: '[9, 5]',
  more: [[[1, 2], '[2, 1]'], [[0, 7], '[7, 0]'], [[6, 6], '[6, 6]'], [[12, 5], '[5, 12]']],
  run(t) {
    let a = 5, b = 9;
    const w = 4;
    t('Initial values', `\`a = ${a}\` (\`0101\`), \`b = ${b}\` (\`1001\`). Watch the bits swap using only XOR.`, 1,
      arr('bits', toBits(a, w)), arr('bits b', toBits(b, w)), vars({ a, b }));
    a = a ^ b;
    t('Step 1: a = a ^ b', `\`a\` now stores the difference mask \`${a}\` (\`1100\`). Both originals are still recoverable.`, 2,
      arr('bits', toBits(a, w), { hi: all(w, 'on') }), arr('bits b', toBits(b, w)), vars({ a, b }));
    b = a ^ b;
    t('Step 2: b = a ^ b', `\`(5 ^ 9) ^ 9 = 5\`. \`b\` now holds original \`a = ${b}\`!`, 3,
      arr('bits', toBits(a, w)), arr('bits b', toBits(b, w), { hi: all(w, 'ok') }), vars({ a, b }));
    a = a ^ b;
    t('Step 3: a = a ^ b', `\`(5 ^ 9) ^ 5 = 9\`. \`a\` now holds original \`b = ${a}\`!`, 4,
      arr('bits', toBits(a, w), { hi: all(w, 'ok') }), arr('bits b', toBits(b, w), { hi: all(w, 'ok') }), vars({ a, b }));
    t('Swapped!', `Return \`[${a}, ${b}]\`. No temporary variable was needed.`, 5,
      arr('bits', toBits(a, w), { hi: all(w, 'ok') }), arr('bits b', toBits(b, w), { hi: all(w, 'ok') }), vars({ result: `[${a}, ${b}]` }));
  },
});

addExt({
  n: 'a74', slug: 'xor-from-l-to-r', title: 'Find xor of numbers from L to R', topic: S8, diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/xor-of-numbers-in-a-given-range',
  ask: 'Given two non-negative integers l and r (l <= r), return the XOR of all integers from l to r inclusive in O(1) time.',
  input: 'l = 3, r = 9',
  idea: 'Prefix XOR `pref(n) = 0 ^ 1 ^ ... ^ n` repeats every 4 numbers (`n`, `1`, `n + 1`, `0`). Cancel the prefix before `l` using `pref(r) ^ pref(l - 1)`.',
  time: 'O(1)', space: 'O(1)',
  code: `
def xorRange(l, r):
    def pref(n):
        if n < 0:
            return 0
        rem = n % 4
        if rem == 0:
            return n
        if rem == 1:
            return 1
        if rem == 2:
            return n + 1
        return 0
    left_xor = pref(l - 1)
    return pref(r) ^ left_xor`,
  cpp: C`
int pref(int n) {
    if (n < 0) {
        return 0;
    }
    int rem = n % 4; //@5
    if (rem == 0) return n;
    if (rem == 1) return 1;
    if (rem == 2) return n + 1;
    return 0;
}
int xorRange(int l, int r) { //@1
    int leftXor = pref(l - 1); //@13
    return pref(r) ^ leftXor; //@14
}`,
  java: J`
private int pref(int n) {
    if (n < 0) {
        return 0;
    }
    int rem = n % 4; //@5
    if (rem == 0) return n;
    if (rem == 1) return 1;
    if (rem == 2) return n + 1;
    return 0;
}
public int xorRange(int l, int r) { //@1
    int leftXor = pref(l - 1); //@13
    return pref(r) ^ leftXor; //@14
}`,
  cppTraps: [
    'int leftXor = pref(l);',
    'return pref(r) | leftXor;',
  ],
  easy: [
    [5, 'The XOR from `0` to `n` depends only on `n % 4`: `[n, 1, n + 1, 0]`.'],
    [13, 'Compute the prefix XOR up to `l - 1` so we can cancel numbers smaller than `l`.'],
    [14, 'Because `x ^ x == 0`, `pref(r) ^ pref(l - 1)` leaves exactly `l ^ (l + 1) ^ ... ^ r`.'],
  ],
  quiz: [
    { at: 2, hide: true, q: 'Why does `pref(r) ^ pref(l - 1)` equal the XOR of `[l, r]`?', o: ['Numbers below l appear twice and cancel to 0', 'XOR adds ranges', 'It skips odd numbers'], a: 0, why: 'Every integer in `[0, l - 1]` is in both `pref(r)` and `pref(l - 1)`, so `x ^ x = 0` wipes them out.' },
    { at: 4, q: 'What is `pref(9)` using the mod-4 cycle?', o: ['9', '1', '10', '0'], a: 1, why: '`9 % 4 == 1`, and every `4k + 1` prefix XOR equals `1`.' },
  ],
  build: {
    in: () => [3, 9],
    lines: [
      [5, 'Take `n % 4` to select which rule of the 4-step prefix cycle applies.', 'We know `rem`, but the range subtraction still needs `left_xor`.'],
      [13, 'Compute the prefix XOR right before `l` (`l - 1`).', 'We have `left_xor`, now combine it with `pref(r)`.'],
      [14, 'Cancel the prefix `[0, l - 1]` from `[0, r]` with XOR.', 'Done! Computes any range XOR in O(1) time.'],
    ],
    traps: [
      [13, 'int leftXor = pref(l);', 'left_xor = pref(l)', 'Cancelling up to `l` instead of `l - 1` accidentally erases `l` itself from the range.'],
      [14, 'return pref(r) | leftXor;', 'return pref(r) | left_xor', 'OR merges bits instead of cancelling duplicates; only XOR removes the shared prefix.'],
    ],
  },
  want: '2',
  more: [[[0, 5], '1'], [[4, 4], '4'], [[1, 4], '4'], [[5, 8], '12'], [[2, 7], '1']],
  run(t) {
    const l = 3, r = 9, w = 4;
    const pref = (n) => (n < 0 ? 0 : [n, 1, n + 1, 0][n % 4]);
    const pr = pref(r), pl = pref(l - 1), ans = pr ^ pl;
    t('Target range', `Compute \`3 ^ 4 ^ 5 ^ 6 ^ 7 ^ 8 ^ 9\` without looping across the range.`, 1,
      arr('range', [3, 4, 5, 6, 7, 8, 9], { hi: all(7, 'on') }), vars({ l, r }));
    t('Prefix XOR cycle', `\`pref(n)\` follows \`n % 4\`: \`0->n, 1->1, 2->n+1, 3->0\`.`, 5,
      arr('mod4', ['n', '1', 'n+1', '0'], { hi: { [r % 4]: 'on' } }), vars({ r, 'r%4': r % 4, 'pref(r)': pr }));
    t('Compute pref(l - 1)', `For \`l - 1 = ${l - 1}\`, \`${l - 1} % 4 = ${(l - 1) % 4}\` so \`left_xor = ${pl}\` (\`0011\`).`, 13,
      arr('bits', toBits(pl, w), { hi: all(w, 'dim') }), vars({ 'l-1': l - 1, left_xor: pl }));
    t('Compute pref(r)', `For \`r = ${r}\`, \`${r} % 4 = ${r % 4}\` so \`pref(r) = ${pr}\` (\`0001\`).`, 14,
      arr('bits', toBits(pr, w), { hi: all(w, 'on') }),
      arr('left_xor', toBits(pl, w), { hi: all(w, 'dim') }), vars({ 'pref(r)': pr, left_xor: pl }));
    t('XOR to cancel prefix', `\`${pr} ^ ${pl} = ${ans}\` (\`0010\`). Every number below \`3\` cancelled itself out.`, 14,
      arr('bits', toBits(ans, w), { hi: all(w, 'ok') }), vars({ 'pref(r)': pr, left_xor: pl, result: ans }));
  },
});

addExt({
  n: 'a75', slug: 'two-numbers-odd-times', title: 'Find the two numbers appearing odd number of times', topic: S8, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/single-number---iii',
  ask: 'Given an array where every integer appears an even number of times except exactly two distinct integers that appear an odd number of times, return those two integers in ascending order.',
  input: 'nums = [4, 2, 4, 5, 2, 3, 3, 1]',
  idea: 'XOR everything to get `a ^ b`. Since `a != b`, isolate any set bit with `diff = xor_all & (-xor_all)` where `a` and `b` disagree. Split `nums` by that bit and XOR each bucket independently.',
  time: 'O(n)', space: 'O(1)',
  code: `
def twoOddNumbers(nums):
    xor_all = 0
    for x in nums:
        xor_all ^= x
    diff = xor_all & (-xor_all)
    a = 0
    b = 0
    for x in nums:
        if x & diff:
            a ^= x
        else:
            b ^= x
    return [a, b] if a < b else [b, a]`,
  cpp: C`
vector<int> twoOddNumbers(vector<int>& nums) { //@1
    long long xorAll = 0; //@2
    for (int x : nums) { //@3
        xorAll ^= x; //@4
    }
    long long diff = xorAll & -xorAll; //@5
    int a = 0; //@6
    int b = 0; //@7
    for (int x : nums) { //@8
        if (x & diff) { //@9
            a ^= x; //@10
        } else {
            b ^= x; //@12
        }
    }
    return a < b ? vector<int>{a, b} : vector<int>{b, a}; //@13
}`,
  java: J`
public int[] twoOddNumbers(int[] nums) { //@1
    int xorAll = 0; //@2
    for (int x : nums) { //@3
        xorAll ^= x; //@4
    }
    int diff = xorAll & -xorAll; //@5
    int a = 0; //@6
    int b = 0; //@7
    for (int x : nums) { //@8
        if ((x & diff) != 0) { //@9
            a ^= x; //@10
        } else {
            b ^= x; //@12
        }
    }
    return a < b ? new int[]{a, b} : new int[]{b, a}; //@13
}`,
  cppTraps: [
    'long long diff = xorAll & (xorAll - 1);',
    'if (x | diff) {',
  ],
  easy: [
    [4, 'XOR every element together: all even-frequency pairs cancel out, leaving `xor_all = a ^ b`.'],
    [5, 'Find the rightmost `1`-bit in `xor_all` — `a` and `b` must differ at this exact bit.'],
    [9, 'Put each number into bucket `a` or bucket `b` depending on that bit. Duplicates always land in the same bucket and cancel out.'],
    [13, 'Return the two survivors in ascending order.'],
  ],
  quiz: [
    { at: 2, hide: true, q: 'After XORing `[4, 2, 4, 5, 2, 3, 3, 1]`, what is `xor_all`?', o: ['0', '4 (5 ^ 1)', '6 (5 + 1)'], a: 1, why: '4, 2, and 3 each appear twice and cancel to 0, leaving `5 ^ 1 = 4` (`0100`).' },
    { at: 3, q: 'Why do identical duplicates always cancel inside the bucket split?', o: ['Equal numbers have identical bits, so they enter the same bucket', 'We sort the array first', 'XOR ignores duplicates globally'], a: 0, why: 'Testing `x & diff` sends every copy of the same value to the exact same group.' },
  ],
  build: {
    in: () => [[4, 2, 4, 5, 2, 3, 3, 1]],
    lines: [
      [4, 'XOR every element into `xor_all` so paired values cancel.', 'We found `a ^ b`, but have not isolated a differing bit yet.'],
      [5, 'Isolate the rightmost set bit of `xor_all`.', 'The split mask is ready, but the elements are not split into two buckets.'],
      [9, 'Route numbers by whether they have the `diff` bit set.', 'Both groups are XORed, now return the two values sorted.'],
      [13, 'Return `[a, b]` in ascending order.', 'Done! Finds both odd-occurring numbers in O(n) time and O(1) space.'],
    ],
    traps: [
      [5, 'long long diff = xorAll & (xorAll - 1);', 'diff = xor_all & (xor_all - 1)', 'That clears the lowest set bit instead of isolating it; when `xor_all` is a power of 2, `diff` becomes `0` and both answers land in one bucket.'],
      [9, 'if (x | diff) {', 'if x | diff:', 'OR is always non-zero when `diff != 0`, so every element falls into bucket `a` and they never separate.'],
    ],
  },
  want: '[1, 5]',
  more: [
    [[[1, 2, 1, 3, 2, 5]], '[3, 5]'],
    [[[2, 4, 6, 8, 14, 14, 4, 2]], '[6, 8]'],
    [[[7, 9]], '[7, 9]'],
    [[[10, 10, 12, 13, 12, 12, 12, 15]], '[13, 15]'],
  ],
  run(t) {
    const nums = [4, 2, 4, 5, 2, 3, 3, 1];
    let xorAll = 0;
    for (const x of nums) xorAll ^= x;
    const diff = xorAll & -xorAll;
    const w = 4;
    const bDiff = toBits(diff, w);
    const bitIdx = bDiff.indexOf(1);
    t('Start with array', 'Every number appears twice except `5` and `1`.', 2,
      arr('nums', nums), vars({ xor_all: 0 }));
    t('XOR all numbers', `All pairs cancel! \`xor_all = 5 ^ 1 = ${xorAll}\` (\`0100\`).`, 4,
      arr('nums', nums, { hi: all(nums.length, 'dim') }),
      arr('bits', toBits(xorAll, w), { hi: { [bitIdx]: 'on' } }), vars({ xor_all: xorAll }));
    t('Isolate rightmost set bit', `\`diff = xor_all & (-xor_all) = ${diff}\` (\`0100\`). \`5\` has this bit \`1\`, \`1\` has it \`0\`.`, 5,
      arr('bits', bDiff, { hi: { [bitIdx]: 'on' }, ptr: { split: bitIdx } }), vars({ xor_all: xorAll, diff }));
    let a = 0, b = 0;
    const grpA = [], grpB = [], hi = {};
    nums.forEach((x, idx) => {
      if (x & diff) { a ^= x; grpA.push(x); hi[idx] = 'on'; }
      else { b ^= x; grpB.push(x); hi[idx] = 'dim'; }
    });
    t('Split into two buckets', `Bit set -> bucket \`a\` (\`[${grpA.join(', ')}]\`). Bit clear -> bucket \`b\` (\`[${grpB.join(', ')}]\`).`, 9,
      arr('nums', nums, { hi }),
      arr('bucket a', grpA, { hi: all(grpA.length, 'on') }),
      arr('bucket b', grpB), vars({ diff, a, b }));
    const res = a < b ? [a, b] : [b, a];
    t('Return sorted pair', `Pairs cancel inside each bucket: \`a = ${a}\`, \`b = ${b}\`. Sorted answer: \`[${res[0]}, ${res[1]}]\`.`, 13,
      arr('result', res, { hi: all(2, 'ok') }),
      arr('bits', toBits(diff, w), { hi: { [bitIdx]: 'ok' } }), vars({ a, b }));
  },
});

addExt({
  n: 'a76', slug: 'print-prime-factors', title: 'Print Prime Factors of a Number', topic: S8, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/prime-factorisation-of-a-number',
  ask: 'Given an integer n >= 2, return all its unique prime factors in ascending order.',
  input: 'n = 60',
  idea: 'Test divisors `d` from `2` up to `sqrt(n)`. Whenever `d` divides `n`, record `d` once and divide out all powers of `d`. If `n > 1` remains after the loop, that leftover value is prime.',
  time: 'O(√n)', space: 'O(1)',
  code: `
def primeFactors(n):
    res = []
    d = 2
    while d * d <= n:
        if n % d == 0:
            res.append(d)
            while n % d == 0:
                n = n // d
        d += 1
    if n > 1:
        res.append(n)
    return res`,
  cpp: C`
vector<int> primeFactors(int n) { //@1
    vector<int> res; //@2
    int d = 2; //@3
    while (d * d <= n) { //@4
        if (n % d == 0) { //@5
            res.push_back(d); //@6
            while (n % d == 0) { //@7
                n /= d; //@8
            }
        }
        d++; //@9
    }
    if (n > 1) { //@10
        res.push_back(n); //@11
    }
    return res; //@12
}`,
  java: J`
public List<Integer> primeFactors(int n) { //@1
    List<Integer> res = new ArrayList<>(); //@2
    int d = 2; //@3
    while (d * d <= n) { //@4
        if (n % d == 0) { //@5
            res.add(d); //@6
            while (n % d == 0) { //@7
                n /= d; //@8
            }
        }
        d++; //@9
    }
    if (n > 1) { //@10
        res.add(n); //@11
    }
    return res; //@12
}`,
  cppTraps: [
    'while (d * d < n) {',
    'if (n > 2) {',
  ],
  easy: [
    [4, 'Only check divisors up to `sqrt(n)` (`d * d <= n`).'],
    [6, 'Record `d` once as soon as it divides `n`.'],
    [8, 'Divide out every copy of `d` so no composite multiple of `d` is ever added later.'],
    [10, 'Any leftover `n > 1` has no small divisors, so it must be the largest prime factor.'],
  ],
  quiz: [
    { at: 2, hide: true, q: 'Why must we run `while n % d == 0: n //= d` after recording `d`?', o: ['To strip all powers of d so later composites like 4 or 6 never match', 'To sort the output', 'To check if n is odd'], a: 0, why: 'Removing all factors of 2 guarantees 4 can never divide the reduced `n`, so every recorded divisor is prime.' },
    { at: 4, q: 'After dividing out 2 and 3 from `n = 78`, `n = 13` and `d = 4`. Why is `13` still added?', o: ['The loop stops because 4*4 > 13, and `if n > 1` catches it', 'It is added inside the loop', '13 is skipped'], a: 0, why: 'A number can have at most one prime factor greater than its square root, which `if n > 1` captures.' },
  ],
  build: {
    in: () => [60],
    lines: [
      [4, 'Stop trial division once `d * d > n`.', 'Loop runs up to `sqrt(n)`, but nothing is recorded yet.'],
      [6, 'Record the prime factor `d` when it divides `n`.', 'Factors are added, but powers of `d` are not stripped yet.'],
      [8, 'Divide `d` completely out of `n`.', 'Inner stripping works, but leftover primes > `sqrt(n)` are missed.'],
      [10, 'Check if a prime factor larger than `sqrt(n)` remains.', 'Leftover prime is caught, but `res` is not returned yet.'],
      [12, 'Return the unique prime factors list.', 'Done! Finds all unique prime factors in O(sqrt(n)) time.'],
    ],
    traps: [
      [4, 'while (d * d < n) {', 'while d * d < n:', 'Strict `<` skips prime squares like `49 = 7 * 7`, leaving `49` unfactored.'],
      [10, 'if (n > 2) {', 'if n > 2:', 'Misses the prime factor `2` when `n` starts as `2`.'],
    ],
  },
  want: '[2, 3, 5]',
  more: [[[13], '[13]'], [[36], '[2, 3]'], [[49], '[7]'], [[2], '[2]'], [[78], '[2, 3, 13]']],
  run(t) {
    let n = 60, d = 2;
    const res = [];
    t('Start', `Factor \`n = ${n}\` by testing divisors from \`d = 2\` while \`d * d <= n\`.`, 3,
      arr('factors', res), vars({ n, d }));
    while (d * d <= n) {
      if (n % d === 0) {
        res.push(d);
        t(`Found prime ${d}`, `\`${n} % ${d} == 0\`. Record \`${d}\` in \`factors\`.`, 6,
          arr('factors', res, { hi: { [res.length - 1]: 'ok' } }), vars({ n, d }));
        while (n % d === 0) n = Math.floor(n / d);
        t(`Strip all ${d}s`, `Dividing out every factor of \`${d}\` shrinks \`n\` to \`${n}\`.`, 8,
          arr('factors', res), vars({ n, d }));
      } else {
        t(`Skip ${d}`, `\`${n} % ${d} != 0\`. Advance to next candidate.`, 9,
          arr('factors', res), vars({ n, d }));
      }
      d += 1;
    }
    if (n > 1) {
      res.push(n);
      t(`Leftover prime ${n}`, `Loop stopped because \`${d} * ${d} > ${n}\`. Since \`n > 1\`, \`${n}\` is prime!`, 11,
        arr('factors', res, { hi: { [res.length - 1]: 'ok' } }), vars({ n, d }));
    }
    t('Done', `Unique prime factors of \`60\`: \`[${res.join(', ')}]\`.`, 12,
      arr('factors', res, { hi: all(res.length, 'ok') }), vars({ n }));
  },
});

addExt({
  n: 'a77', slug: 'all-divisors-of-a-number', title: 'All Divisors of a Number', topic: S8, diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/divisors-of-a-number',
  ask: 'Given a positive integer n, return all positive divisors of n in ascending order.',
  input: 'n = 36',
  idea: 'Divisors come in pairs `(d, n // d)` mirrored around `sqrt(n)`. Collect small ones in `small`, large ones in `large`, avoid duplicating `sqrt(n)`, reverse `large`, and concatenate.',
  time: 'O(√n)', space: 'O(√n)',
  code: `
def allDivisors(n):
    small = []
    large = []
    d = 1
    while d * d <= n:
        if n % d == 0:
            small.append(d)
            if d != n // d:
                large.append(n // d)
        d += 1
    large.reverse()
    return small + large`,
  cpp: C`
vector<int> allDivisors(int n) { //@1
    vector<int> small; //@2
    vector<int> large; //@3
    int d = 1; //@4
    while (d * d <= n) { //@5
        if (n % d == 0) { //@6
            small.push_back(d); //@7
            if (d != n / d) { //@8
                large.push_back(n / d); //@9
            }
        }
        d++; //@10
    }
    reverse(large.begin(), large.end()); //@11
    small.insert(small.end(), large.begin(), large.end()); //@12
    return small; //@12
}`,
  java: J`
public List<Integer> allDivisors(int n) { //@1
    List<Integer> small = new ArrayList<>(); //@2
    List<Integer> large = new ArrayList<>(); //@3
    int d = 1; //@4
    while (d * d <= n) { //@5
        if (n % d == 0) { //@6
            small.add(d); //@7
            if (d != n / d) { //@8
                large.add(n / d); //@9
            }
        }
        d++; //@10
    }
    Collections.reverse(large); //@11
    small.addAll(large); //@12
    return small; //@12
}`,
  cppTraps: [
    'if (d > 0) {',
    'reverse(small.begin(), small.end());',
  ],
  easy: [
    [5, 'Only loop `d` from `1` to `sqrt(n)`. Every divisor pair has one side `<= sqrt(n)`.'],
    [8, 'If `n` is a perfect square (`d == n // d`), skip adding the duplicate partner.'],
    [11, '`large` was collected from biggest down to smallest, so reverse it before appending.'],
  ],
  quiz: [
    { at: 4, hide: true, q: 'When `d = 6` for `n = 36`, why do we skip adding `n // d` to `large`?', o: ['Because 6 == 36 // 6, so 6 would appear twice', '6 is not a divisor', 'large is full'], a: 0, why: 'For perfect squares, the middle pair consists of the same number twice.' },
    { at: 6, q: 'In what order are elements pushed into `large` during the loop?', o: ['Ascending', 'Descending', 'Random'], a: 1, why: 'As `d` grows from `1` to `sqrt(n)`, its partner `n // d` shrinks from `n` down to `sqrt(n)`.' },
  ],
  build: {
    in: () => [36],
    lines: [
      [5, 'Scan `d` only up to `sqrt(n)`.', 'Loop stops at `sqrt(n)`, but `d == n // d` guard is missing.'],
      [8, 'Guard against adding the square root twice.', 'Duplicates prevented, but `large` is still in descending order.'],
      [11, 'Reverse `large` so all divisors are ascending.', 'Both halves are sorted, but not returned yet.'],
      [12, 'Concatenate `small + large` and return.', 'Done! Returns all divisors in ascending order in O(sqrt(n)) time.'],
    ],
    traps: [
      [8, 'if (d > 0) {', 'if d > 0:', 'Always true, so perfect squares like `36` and `16` duplicate their square root.'],
      [11, 'reverse(small.begin(), small.end());', 'small.reverse()', 'Reverses the already-ascending `small` list instead of the descending `large` list.'],
    ],
  },
  want: '[1, 2, 3, 4, 6, 9, 12, 18, 36]',
  more: [[[1], '[1]'], [[12], '[1, 2, 3, 4, 6, 12]'], [[17], '[1, 17]'], [[16], '[1, 2, 4, 8, 16]'], [[20], '[1, 2, 4, 5, 10, 20]']],
  run(t) {
    const n = 36, small = [], large = [];
    t('Start', `Find all divisors of \`n = ${n}\` by checking pairs \`(d, n // d)\` up to \`sqrt(${n}) = 6\`.`, 4,
      arr('small', small), arr('large', large), vars({ n, d: 1 }));
    for (let d = 1; d * d <= n; d++) {
      if (n % d === 0) {
        const q = n / d;
        small.push(d);
        if (d !== q) {
          large.push(q);
          t(`Pair (${d}, ${q})`, `\`${d}\` divides \`${n}\`. Push \`${d}\` to \`small\` and \`${q}\` to \`large\`.`, 9,
            arr('small', small, { hi: { [small.length - 1]: 'ok' } }),
            arr('large', large, { hi: { [large.length - 1]: 'on' } }), vars({ n, d, pair: q }));
        } else {
          t(`Square root ${d}`, `\`${d} == ${n} // ${d}\`. Add \`${d}\` only once to avoid a duplicate.`, 8,
            arr('small', small, { hi: { [small.length - 1]: 'ok' } }),
            arr('large', large), vars({ n, d, pair: q }));
        }
      }
    }
    large.reverse();
    t('Reverse large', `Flip \`large\` from descending to ascending: \`[${large.join(', ')}]\`.`, 11,
      arr('small', small), arr('large', large, { hi: all(large.length, 'on') }), vars({ n }));
    const res = [...small, ...large];
    t('Join both halves', `All divisors of \`${n}\`: \`[${res.join(', ')}]\`.`, 12,
      arr('divisors', res, { hi: all(res.length, 'ok') }), vars({ count: res.length }));
  },
});

addExt({
  n: 'a78', slug: 'prime-factorisation-sieve', title: 'Find Prime Factorisation of a Number using Sieve', topic: S8, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/prime-factorisation-of-a-number',
  ask: 'Given an integer n >= 2, build a smallest-prime-factor (SPF) sieve up to n and return the full prime factorisation of n with multiplicity in ascending order.',
  input: 'n = 12',
  idea: 'Initialize `spf[i] = i`. For each prime `p <= sqrt(n)`, mark every multiple `m >= p^2` that still has `spf[m] == m` with `p`. Then repeatedly append `spf[n]` and divide `n //= spf[n]`.',
  time: 'O(n log log n)', space: 'O(n)',
  code: `
def primeFactorSieve(n):
    spf = [i for i in range(n + 1)]
    p = 2
    while p * p <= n:
        if spf[p] == p:
            for m in range(p * p, n + 1, p):
                if spf[m] == m:
                    spf[m] = p
        p += 1
    ans = []
    while n > 1:
        ans.append(spf[n])
        n = n // spf[n]
    return ans`,
  cpp: C`
vector<int> primeFactorSieve(int n) { //@1
    vector<int> spf(n + 1); //@2
    for (int i = 0; i <= n; i++) spf[i] = i; //@2
    int p = 2; //@3
    while (p * p <= n) { //@4
        if (spf[p] == p) { //@5
            for (int m = p * p; m <= n; m += p) { //@6
                if (spf[m] == m) { //@7
                    spf[m] = p; //@8
                }
            }
        }
        p++; //@9
    }
    vector<int> ans; //@10
    while (n > 1) { //@11
        ans.push_back(spf[n]); //@12
        n /= spf[n]; //@13
    }
    return ans; //@14
}`,
  java: J`
public List<Integer> primeFactorSieve(int n) { //@1
    int[] spf = new int[n + 1]; //@2
    for (int i = 0; i <= n; i++) spf[i] = i; //@2
    int p = 2; //@3
    while (p * p <= n) { //@4
        if (spf[p] == p) { //@5
            for (int m = p * p; m <= n; m += p) { //@6
                if (spf[m] == m) { //@7
                    spf[m] = p; //@8
                }
            }
        }
        p++; //@9
    }
    List<Integer> ans = new ArrayList<>(); //@10
    while (n > 1) { //@11
        ans.add(spf[n]); //@12
        n /= spf[n]; //@13
    }
    return ans; //@14
}`,
  cppTraps: [
    'if (spf[m] != m) {',
    'n = n - spf[n];',
  ],
  easy: [
    [2, 'Initially assume every number is its own smallest prime factor (`spf[i] = i`).'],
    [7, 'Only overwrite `spf[m]` if it has not been marked yet, so the smallest prime wins.'],
    [12, 'Read `spf[n]` and append it, then divide `n` by `spf[n]` until `n` drops to `1`.'],
  ],
  quiz: [
    { at: 2, hide: true, q: 'Why do we check `if spf[m] == m` before setting `spf[m] = p`?', o: ['To avoid overwriting an even smaller prime factor already stored there', 'To skip even numbers', 'To avoid dividing by zero'], a: 0, why: 'For example, `12` gets `spf[12] = 2` from `p = 2`; without the guard, `p = 3` would overwrite it with `3`.' },
    { at: 4, q: 'After the SPF table is built, how fast is factorizing any query `n`?', o: ['O(n)', 'O(log n)', 'O(sqrt(n))'], a: 1, why: 'Every step divides `n` by a prime `>= 2`, so at most `log2(n)` lookups are needed.' },
  ],
  build: {
    in: () => [12],
    lines: [
      [2, 'Initialize `spf[i] = i` for every index from `0` to `n`.', 'Table initialized, but multiples are never marked yet.'],
      [7, 'Only write `p` into `spf[m]` if `m` has not been marked by a smaller prime.', 'SPF sieve built, but we have not extracted factors yet.'],
      [12, 'Append `spf[n]` to the factor list.', 'Factor added, but `n` never shrinks so the loop runs forever.'],
      [13, 'Divide `n` by its smallest prime factor.', 'Factors extracted, but the list is not returned yet.'],
      [14, 'Return the prime factorisation.', 'Done! SPF sieve factorizes `n` in O(log n) steps after preprocessing.'],
    ],
    traps: [
      [7, 'if (spf[m] != m) {', 'if spf[m] != m:', 'Inverted condition never marks unmarked composites, leaving `spf[12] = 12` instead of `2`.'],
      [13, 'n = n - spf[n];', 'n = n - spf[n]', 'Subtracts the prime factor instead of dividing it out, producing wrong factors.'],
    ],
  },
  want: '[2, 2, 3]',
  more: [[[18], '[2, 3, 3]'], [[60], '[2, 2, 3, 5]'], [[7], '[7]'], [[16], '[2, 2, 2, 2]'], [[24], '[2, 2, 2, 3]']],
  run(t) {
    let n = 12;
    const orig = n;
    const spf = Array.from({ length: n + 1 }, (_, i) => i);
    t('Initialize SPF table', `Set \`spf[i] = i\` for \`0..${n}\`. Each slot starts claiming itself as its smallest prime factor.`, 2,
      arr('spf', spf), vars({ n }));
    for (let p = 2; p * p <= n; p++) {
      if (spf[p] === p) {
        const hi = { [p]: 'on' };
        for (let m = p * p; m <= n; m += p) {
          if (spf[m] === m) { spf[m] = p; hi[m] = 'ok'; }
        }
        t(`Mark multiples of ${p}`, `\`${p}\` is prime. Unmarked multiples starting at \`${p * p}\` record \`spf[m] = ${p}\`.`, 8,
          arr('spf', spf, { hi, ptr: { p } }), vars({ p, start: p * p }));
      }
    }
    const ans = [];
    while (n > 1) {
      const f = spf[n];
      ans.push(f);
      t(`Extract spf[${n}] = ${f}`, `Append \`${f}\` and divide \`${n} // ${f} = ${n / f}\`.`, 12,
        arr('spf', spf, { hi: { [n]: 'on' }, ptr: { n } }),
        arr('ans', ans, { hi: { [ans.length - 1]: 'ok' } }), vars({ n, f, next: n / f }));
      n = n / f;
    }
    t('Done', `Prime factorisation of \`${orig}\`: \`[${ans.join(', ')}]\`.`, 14,
      arr('ans', ans, { hi: all(ans.length, 'ok') }),
      arr('spf', spf), vars({ orig }));
  },
});
