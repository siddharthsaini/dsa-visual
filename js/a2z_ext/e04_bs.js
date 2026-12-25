import { addExt } from './reg.js';
import { arr, grid, rng, vars } from '../trace.js';

const BS = 'Step 4 : Binary Search [1D, 2D Arrays, Search Space]';

addExt({
  n: 'a32', slug: 'implement-lower-bound', title: 'Implement Lower Bound', topic: BS, diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/lower-bound-',
  ask: 'Given a sorted array of integers and a target x, return the smallest index i where nums[i] >= x, or len(nums) if every element is smaller than x.',
  input: 'nums = [1, 2, 2, 3, 5, 7], x = 2',
  idea: 'Search candidate indices from 0 through len(nums). Whenever nums[mid] >= x, mid could be the answer so keep it by setting hi = mid; otherwise discard up to mid.',
  time: 'O(log n)', space: 'O(1)',
  code: `
def lowerBound(nums, x):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] >= x:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
  cpp: `
int lowerBound(vector<int>& nums, int x) { //@1
    int lo = 0, hi = (int)nums.size(); //@2
    while (lo < hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        if (nums[mid] >= x) //@5
            hi = mid; //@6
        else //@7
            lo = mid + 1; //@8
    }
    return lo; //@9
}`,
  cppTraps: [
    'int lo = 0, hi = (int)nums.size() - 1;',
    'hi = mid - 1;',
  ],
  java: `
int lowerBound(int[] nums, int x) { //@1
    int lo = 0, hi = nums.length; //@2
    while (lo < hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        if (nums[mid] >= x) //@5
            hi = mid; //@6
        else //@7
            lo = mid + 1; //@8
    }
    return lo; //@9
}`,
  easy: [
    [2, 'Set `lo = 0` and `hi = len(nums)` so "past the end" is a valid answer when every item is too small.'],
    [5, 'When `nums[mid] >= x`, `mid` is a valid answer, or an earlier index might be.'],
    [6, 'Keep `mid` inside the window by pulling `hi` down to `mid`.'],
    [8, 'When `nums[mid] < x`, neither `mid` nor anything left of it can work, so jump `lo` to `mid + 1`.'],
  ],
  quiz: [
    { at: 1, q: 'Why does `hi` start at `len(nums)` instead of `len(nums) - 1`?', o: ['So the answer can be `len(nums)` when `x` exceeds every element', 'To prevent integer overflow', 'Because arrays are 1-indexed'], a: 0, why: 'When all elements are smaller than `x`, lower bound returns the array length.' },
    { at: 2, q: 'At `mid = 3` (`nums[3] = 3 >= 2`), why set `hi = 3` instead of `hi = 2`?', o: ['Index 3 might be the first value >= 2', 'Setting `hi = 2` causes an infinite loop', 'To skip duplicate values'], a: 0, why: 'If earlier items were all < 2, discarding `mid` would lose the true lower bound.' },
  ],
  want: '1',
  more: [
    [[[1, 2, 2, 3, 5, 7], 4], '4'],
    [[[1, 2, 2, 3, 5, 7], 9], '6'],
  ],
  build: {
    in: () => [[1, 2, 2, 3, 5, 7], 2],
    lines: [
      [2, 'Search every index including `len(nums)` in case no element is >= `x`.', 'Bounds are ready; now narrow them in a loop.'],
      [3, 'Stop once `lo` and `hi` meet at a single index.', 'The loop runs, yet `mid` is not computed.'],
      [4, 'Pick the midpoint of the half-open window `[lo, hi)`.', 'Now compare `nums[mid]` with `x`.'],
      [6, 'When `nums[mid] >= x`, keep `mid` as a candidate by moving `hi` to it.', 'Right side shrinks safely; now handle too-small values.'],
      [8, 'When `nums[mid] < x`, drop `mid` and everything left of it.', 'Both halves converge to the first index >= `x`.'],
    ],
    traps: [
      [2, 'int lo = 0, hi = nums.length - 1;', 'lo, hi = 0, len(nums) - 1', 'Cannot return `len(nums)` when `x` is larger than every element.'],
      [6, 'hi = mid - 1;', 'hi = mid - 1', 'Discards `mid` even when it is the very first index with value >= `x`.'],
    ],
    view: { ptr: { nums: ['lo', 'mid', 'hi'] }, win: ['nums', (v) => [v.lo, Math.min(v.hi, 5)]] },
  },
  run(t) {
    const a = [1, 2, 2, 3, 5, 7], x = 2;
    let lo = 0, hi = a.length;
    t('Full search range', `Find the first index where nums[i] >= ${x}. Setting hi = ${hi} covers "past the end".`, 2, arr('nums', a, { ptr: { lo, hi } }), vars({ x, lo, hi }));
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (a[mid] >= x) {
        t(`nums[${mid}] = ${a[mid]} >= ${x}`, `Valid candidate. Keep mid by setting hi = ${mid}.`, 6, arr('nums', a, { ptr: { lo, mid, hi }, hi: { [mid]: 'on', ...(hi - 1 >= mid + 1 ? rng(mid + 1, Math.min(hi, a.length - 1), 'dim') : {}) } }), vars({ x, lo, mid, hi }));
        hi = mid;
      } else {
        t(`nums[${mid}] = ${a[mid]} < ${x}`, `Too small. Drop indices ${lo}..${mid} and move lo = ${mid + 1}.`, 8, arr('nums', a, { ptr: { lo, mid, hi }, hi: { ...rng(lo, mid, 'dim'), [mid]: 'bad' } }), vars({ x, lo, mid, hi }));
        lo = mid + 1;
      }
    }
    t(`Lower bound is ${lo}`, `lo == hi == ${lo}, the earliest index with value ${a[lo]} >= ${x}.`, 9, arr('nums', a, { ptr: { lo }, hi: { [lo]: 'ok' } }), vars({ x, ans: lo }));
  },
});

addExt({
  n: 'a33', slug: 'implement-upper-bound', title: 'Implement Upper Bound', topic: BS, diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/upper-bound',
  ask: 'Given a sorted array of integers and a target x, return the smallest index i where nums[i] > x, or len(nums) if no such element exists.',
  input: 'nums = [1, 2, 2, 3, 5, 7], x = 2',
  idea: 'Identical to lower bound except the condition is strict (`nums[mid] > x`), so equal values are skipped to the right.',
  time: 'O(log n)', space: 'O(1)',
  code: `
def upperBound(nums, x):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > x:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
  cpp: `
int upperBound(vector<int>& nums, int x) { //@1
    int lo = 0, hi = (int)nums.size(); //@2
    while (lo < hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        if (nums[mid] > x) //@5
            hi = mid; //@6
        else //@7
            lo = mid + 1; //@8
    }
    return lo; //@9
}`,
  cppTraps: [
    'if (nums[mid] >= x)',
    'int lo = 0, hi = (int)nums.size() - 1;',
  ],
  java: `
int upperBound(int[] nums, int x) { //@1
    int lo = 0, hi = nums.length; //@2
    while (lo < hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        if (nums[mid] > x) //@5
            hi = mid; //@6
        else //@7
            lo = mid + 1; //@8
    }
    return lo; //@9
}`,
  easy: [
    [2, 'Initialize `lo = 0` and `hi = len(nums)` so targets >= the max return `len(nums)`.'],
    [5, 'Use strict `>` so elements equal to `x` are treated as too small and skipped.'],
    [6, 'Keep `mid` when `nums[mid] > x` because it might be the first strictly larger value.'],
    [9, 'When `lo == hi`, return `lo` as the upper bound index.'],
  ],
  quiz: [
    { at: 2, q: 'How does upper bound differ from lower bound?', o: ['It checks `nums[mid] > x` instead of `nums[mid] >= x`', 'It searches from right to left', 'It returns -1 when not found'], a: 0, why: 'Strict `>` skips past all copies of `x` to land on the first larger element.' },
    { at: 3, q: 'For `nums = [1, 2, 2, 3, 5, 7]` and `x = 2`, what index should upper bound return?', o: ['1', '2', '3'], a: 2, why: 'Index 3 holds `3`, the first value strictly greater than `2`.' },
  ],
  want: '3',
  more: [
    [[[1, 2, 2, 3, 5, 7], 3], '4'],
    [[[1, 2, 2, 3, 5, 7], 7], '6'],
  ],
  build: {
    in: () => [[1, 2, 2, 3, 5, 7], 2],
    lines: [
      [2, 'Include `len(nums)` in the search range in case no value exceeds `x`.', 'Bounds are set; now run the loop.'],
      [3, 'Keep narrowing until `lo` equals `hi`.', 'Pick the midpoint next.'],
      [4, 'Compute the middle index of `[lo, hi)`.', 'Now test whether `nums[mid]` is strictly greater than `x`.'],
      [5, 'Check strict inequality so equal elements get skipped.', 'Check matched; now keep `mid` on the right side.'],
      [6, 'Keep `mid` in the window when it is strictly larger than `x`.', 'Both bounds meet at the first value > `x`.'],
    ],
    traps: [
      [5, 'if (nums[mid] >= x)', 'if nums[mid] >= x:', 'Computes lower bound instead of upper bound, stopping at the first copy of `x`.'],
      [2, 'int lo = 0, hi = nums.length - 1;', 'lo, hi = 0, len(nums) - 1', 'Cannot return `len(nums)` when no element is strictly greater than `x`.'],
    ],
    view: { ptr: { nums: ['lo', 'mid', 'hi'] }, win: ['nums', (v) => [v.lo, Math.min(v.hi, 5)]] },
  },
  run(t) {
    const a = [1, 2, 2, 3, 5, 7], x = 2;
    let lo = 0, hi = a.length;
    t('Search [0, 6)', `Find the first index where nums[i] > ${x}. Equal values must be skipped.`, 2, arr('nums', a, { ptr: { lo, hi } }), vars({ x, lo, hi }));
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (a[mid] > x) {
        t(`nums[${mid}] = ${a[mid]} > ${x}`, `Strictly larger! Keep mid by setting hi = ${mid}.`, 6, arr('nums', a, { ptr: { lo, mid, hi }, hi: { [mid]: 'on', ...(hi - 1 >= mid + 1 ? rng(mid + 1, Math.min(hi, a.length - 1), 'dim') : {}) } }), vars({ x, lo, mid, hi }));
        hi = mid;
      } else {
        t(`nums[${mid}] = ${a[mid]} <= ${x}`, `Not strictly larger. Skip 0..${mid} by setting lo = ${mid + 1}.`, 8, arr('nums', a, { ptr: { lo, mid, hi }, hi: { ...rng(lo, mid, 'dim'), [mid]: 'bad' } }), vars({ x, lo, mid, hi }));
        lo = mid + 1;
      }
    }
    t(`Upper bound is ${lo}`, `First element strictly greater than ${x} sits at index ${lo} (value ${a[lo]}).`, 9, arr('nums', a, { ptr: { lo }, hi: { [lo]: 'ok' } }), vars({ x, ans: lo }));
  },
});

addExt({
  n: 'a34', slug: 'floor-ceil-in-sorted-array', title: 'Floor/Ceil in Sorted Array', topic: BS, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/floor-and-ceil-in-sorted-array',
  ask: 'Given a sorted array and a target x, return [floor, ceil], where floor is the largest element <= x and ceil is the smallest element >= x (use -1 if one does not exist).',
  input: 'nums = [3, 4, 4, 7, 8, 10], x = 5',
  idea: 'Run one binary search: whenever nums[mid] < x update floor and search right; whenever nums[mid] > x update ceil and search left; an exact match is both.',
  time: 'O(log n)', space: 'O(1)',
  code: `
def floorAndCeil(nums, x):
    lo, hi = 0, len(nums) - 1
    fl, cl = -1, -1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == x:
            return [nums[mid], nums[mid]]
        elif nums[mid] < x:
            fl = nums[mid]
            lo = mid + 1
        else:
            cl = nums[mid]
            hi = mid - 1
    return [fl, cl]`,
  cpp: `
vector<int> floorAndCeil(vector<int>& nums, int x) { //@1
    int lo = 0, hi = (int)nums.size() - 1; //@2
    int fl = -1, cl = -1; //@3
    while (lo <= hi) { //@4
        int mid = lo + (hi - lo) / 2; //@5
        if (nums[mid] == x) //@6
            return {nums[mid], nums[mid]}; //@7
        else if (nums[mid] < x) { //@8
            fl = nums[mid]; //@9
            lo = mid + 1; //@10
        } else { //@11
            cl = nums[mid]; //@12
            hi = mid - 1; //@13
        }
    }
    return {fl, cl}; //@14
}`,
  cppTraps: [
    'while (lo < hi) {',
    'fl = nums[hi];',
  ],
  java: `
int[] floorAndCeil(int[] nums, int x) { //@1
    int lo = 0, hi = nums.length - 1; //@2
    int fl = -1, cl = -1; //@3
    while (lo <= hi) { //@4
        int mid = lo + (hi - lo) / 2; //@5
        if (nums[mid] == x) //@6
            return new int[]{nums[mid], nums[mid]}; //@7
        else if (nums[mid] < x) { //@8
            fl = nums[mid]; //@9
            lo = mid + 1; //@10
        } else { //@11
            cl = nums[mid]; //@12
            hi = mid - 1; //@13
        }
    }
    return new int[]{fl, cl}; //@14
}`,
  easy: [
    [3, 'Start both `fl` and `cl` at `-1` in case no element lies below or above `x`.'],
    [7, 'If `nums[mid] == x`, that exact value is both the floor and the ceil.'],
    [9, 'When `nums[mid] < x`, record it as the best floor seen so far and search right for a closer one.'],
    [12, 'When `nums[mid] > x`, record it as the best ceil seen so far and search left for a closer one.'],
  ],
  quiz: [
    { at: 2, q: 'When `nums[mid] = 4 < 5`, why is it safe to overwrite `fl` with `4`?', o: ['Any previous `fl` came from an earlier window with smaller values', '`fl` is only ever updated once', 'The array is unsorted'], a: 0, why: 'Moving right only visits elements >= previous floor candidates.' },
    { at: 4, q: 'Why does the loop condition need `lo <= hi` instead of `lo < hi`?', o: ['The last single element can tighten `fl`, `cl`, or match `x`', 'To avoid dividing by zero', 'So `hi` stays positive'], a: 0, why: 'On `[3, 4, 4, 7, 8, 10]` with `x = 5`, the last cell `7` tightens `cl` from `8` down to `7`.' },
  ],
  want: '[4, 7]',
  more: [
    [[[3, 4, 4, 7, 8, 10], 8], '[8, 8]'],
    [[[3, 4, 4, 7, 8, 10], 2], '[-1, 3]'],
  ],
  build: {
    in: () => [[3, 4, 4, 7, 8, 10], 5],
    lines: [
      [4, 'Continue checking while the inclusive range `[lo, hi]` is non-empty.', 'Loop is active; compute `mid`.'],
      [5, 'Split the search window in half.', 'Now handle exact match, floor update, and ceil update.'],
      [7, 'An exact match is immediately both floor and ceil.', 'Exact matches handled; now record floor and ceil.'],
      [9, 'When `nums[mid] < x`, remember it as the best floor so far.', 'Floor updates right; now remember ceil when moving left.'],
      [12, 'When `nums[mid] > x`, remember it as the best ceil so far.', 'Every step tightens `[fl, cl]` around `x`.'],
    ],
    traps: [
      [4, 'while (lo < hi) {', 'while lo < hi:', 'Stops before checking the final cell, leaving `cl` at `8` instead of `7` for `x = 5`.'],
      [9, 'fl = nums[hi];', 'fl = nums[hi]', 'Records the upper boundary instead of the verified value `nums[mid] < x`.'],
    ],
    view: { ptr: { nums: ['lo', 'mid', 'hi'] }, win: ['nums', (v) => [v.lo, v.hi]] },
  },
  run(t) {
    const a = [3, 4, 4, 7, 8, 10], x = 5;
    let lo = 0, hi = a.length - 1, fl = -1, cl = -1;
    t('Initialize bounds', `Find floor (<= ${x}) and ceil (>= ${x}) in one binary search.`, 3, arr('nums', a, { ptr: { lo, hi }, win: [lo, hi] }), vars({ x, fl, cl }));
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (a[mid] === x) {
        t(`Exact match at ${mid}`, `nums[${mid}] = ${x} is both floor and ceil.`, 7, arr('nums', a, { ptr: { lo, mid, hi }, hi: { [mid]: 'ok' } }), vars({ x, fl: x, cl: x }));
        return;
      } else if (a[mid] < x) {
        fl = a[mid];
        t(`Update floor = ${fl}`, `nums[${mid}] = ${a[mid]} < ${x}. Save fl = ${fl} and search right.`, 9, arr('nums', a, { ptr: { lo, mid, hi }, win: [lo, hi], hi: { ...rng(lo, mid - 1, 'dim'), [mid]: 'ok' } }), vars({ x, fl, cl }));
        lo = mid + 1;
      } else {
        cl = a[mid];
        t(`Update ceil = ${cl}`, `nums[${mid}] = ${a[mid]} > ${x}. Save cl = ${cl} and search left.`, 12, arr('nums', a, { ptr: { lo, mid, hi }, win: [lo, hi], hi: { [mid]: 'on', ...rng(mid + 1, hi, 'dim') } }), vars({ x, fl, cl }));
        hi = mid - 1;
      }
    }
    t(`Done: [${fl}, ${cl}]`, `The window emptied with floor = ${fl} and ceil = ${cl}.`, 14, arr('nums', a), vars({ x, fl, cl }));
  },
});

addExt({
  n: 'a35', slug: 'count-occurrences-in-sorted-array', title: 'Count occurrences of a number in a sorted array with duplicates', topic: BS, diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/count-occurrences-in-a-sorted-array',
  ask: 'Given a sorted array that may contain duplicates and a target x, count how many times x appears in O(log n) time.',
  input: 'nums = [1, 1, 2, 2, 2, 2, 3], x = 2',
  idea: 'Find the lower bound (first index >= x) and the upper bound (first index > x). Their difference is the exact count of x.',
  time: 'O(log n)', space: 'O(1)',
  code: `
def countOccurrences(nums, x):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] >= x:
            hi = mid
        else:
            lo = mid + 1
    first = lo
    lo, hi = first, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > x:
            hi = mid
        else:
            lo = mid + 1
    return lo - first`,
  cpp: `
int countOccurrences(vector<int>& nums, int x) { //@1
    int lo = 0, hi = (int)nums.size(); //@2
    while (lo < hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        if (nums[mid] >= x) //@5
            hi = mid; //@6
        else //@7
            lo = mid + 1; //@8
    }
    int first = lo; //@9
    lo = first; hi = (int)nums.size(); //@10
    while (lo < hi) { //@11
        int mid = lo + (hi - lo) / 2; //@12
        if (nums[mid] > x) //@13
            hi = mid; //@14
        else //@15
            lo = mid + 1; //@16
    }
    return lo - first; //@17
}`,
  cppTraps: [
    'if (nums[mid] > x)',
    'if (nums[mid] >= x)',
  ],
  java: `
int countOccurrences(int[] nums, int x) { //@1
    int lo = 0, hi = nums.length; //@2
    while (lo < hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        if (nums[mid] >= x) //@5
            hi = mid; //@6
        else //@7
            lo = mid + 1; //@8
    }
    int first = lo; //@9
    lo = first; hi = nums.length; //@10
    while (lo < hi) { //@11
        int mid = lo + (hi - lo) / 2; //@12
        if (nums[mid] > x) //@13
            hi = mid; //@14
        else //@15
            lo = mid + 1; //@16
    }
    return lo - first; //@17
}`,
  easy: [
    [5, 'First search uses `>= x` to land on `first`, the start of the `x` block.'],
    [10, 'The second search starts at `first` since no copy of `x` can lie before it.'],
    [13, 'Second search uses strict `> x` to land one slot past the last copy of `x`.'],
    [17, 'Subtracting `first` from the upper bound gives the exact number of occurrences (0 if absent).'],
  ],
  quiz: [
    { at: 2, q: 'Why do we subtract `lo - first` without adding `+ 1`?', o: ['`lo` is the first index strictly greater than `x` (exclusive end)', 'To skip the first duplicate', 'Because arrays start at index 1'], a: 0, why: 'The half-open interval `[first, lo)` contains exactly `lo - first` copies.' },
    { at: 4, q: 'What happens if `x` is not in the array at all?', o: ['Both searches land at the same index, so `lo - first == 0`', 'The function throws an error', 'It returns -1'], a: 0, why: 'When absent, the first index `>= x` equals the first index `> x`.' },
  ],
  want: '4',
  more: [
    [[[1, 1, 2, 2, 2, 2, 3], 4], '0'],
    [[[2, 2, 2], 2], '3'],
  ],
  build: {
    in: () => [[1, 1, 2, 2, 2, 2, 3], 2],
    lines: [
      [2, 'Start the first binary search across `[0, len(nums))`.', 'Bounds ready for lower bound.'],
      [5, 'Use `>= x` in the first loop to locate the start of the block.', 'First boundary logic is in place; now save it.'],
      [9, 'Save the lower bound index as `first`.', 'Start of the block is saved; now find the exclusive end.'],
      [13, 'Use strict `> x` in the second loop to skip past all copies of `x`.', 'Now compute the count from the two bounds.'],
      [17, 'Return the length of the half-open block `[first, lo)`.', 'Both bounds yield the exact count in O(log n).'],
    ],
    traps: [
      [5, 'if (nums[mid] > x)', 'if nums[mid] > x:', 'Turns the first search into upper bound too, making `lo - first` always 0.'],
      [13, 'if (nums[mid] >= x)', 'if nums[mid] >= x:', 'Finds the lower bound twice, so the subtraction always returns 0.'],
    ],
    view: { ptr: { nums: ['lo', 'mid', 'hi', 'first'] }, win: ['nums', (v) => [v.lo, Math.min(v.hi, 6)]] },
  },
  run(t) {
    const a = [1, 1, 2, 2, 2, 2, 3], x = 2;
    let lo = 0, hi = a.length;
    t('Pass 1: lower bound', `Locate the first index where nums[i] >= ${x}.`, 2, arr('nums', a, { ptr: { lo, hi } }), vars({ x, pass: 1, lo, hi }));
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (a[mid] >= x) {
        t(`nums[${mid}] = ${a[mid]} >= ${x}`, `Move hi down to ${mid}.`, 6, arr('nums', a, { ptr: { lo, mid, hi }, hi: { [mid]: 'on', ...(hi - 1 >= mid + 1 ? rng(mid + 1, Math.min(hi, a.length - 1), 'dim') : {}) } }), vars({ x, pass: 1, lo, mid, hi }));
        hi = mid;
      } else {
        t(`nums[${mid}] = ${a[mid]} < ${x}`, `Move lo up to ${mid + 1}.`, 8, arr('nums', a, { ptr: { lo, mid, hi }, hi: { ...rng(lo, mid, 'dim'), [mid]: 'bad' } }), vars({ x, pass: 1, lo, mid, hi }));
        lo = mid + 1;
      }
    }
    const first = lo;
    t(`first = ${first}`, `Now find the first index strictly greater than ${x}, starting from index ${first}.`, 9, arr('nums', a, { ptr: { first }, hi: { [first]: 'ok' } }), vars({ x, pass: 2, first }));
    lo = first; hi = a.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (a[mid] > x) {
        t(`nums[${mid}] = ${a[mid]} > ${x}`, `Strictly larger! Pull hi down to ${mid}.`, 14, arr('nums', a, { ptr: { first, lo, mid, hi }, hi: { [first]: 'ok', [mid]: 'on' } }), vars({ x, pass: 2, first, lo, mid, hi }));
        hi = mid;
      } else {
        t(`nums[${mid}] = ${a[mid]} <= ${x}`, `Still <= ${x}. Push lo to ${mid + 1}.`, 16, arr('nums', a, { ptr: { first, lo, mid, hi }, hi: { [first]: 'ok', ...rng(lo, mid, 'on') } }), vars({ x, pass: 2, first, lo, mid, hi }));
        lo = mid + 1;
      }
    }
    t(`Count = ${lo} - ${first} = ${lo - first}`, `The block [${first}, ${lo}) holds ${lo - first} copies of ${x}.`, 17, arr('nums', a, { ptr: { first, end: lo }, hi: rng(first, lo - 1, 'ok') }), vars({ x, first, end: lo, count: lo - first }));
  },
});

addExt({
  n: 'a36', slug: 'find-array-rotation-count', title: 'Find out how many times has an array been rotated', topic: BS, diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/find-out-how-many-times-the-array-is-rotated',
  ask: 'A sorted array of distinct integers was rotated right k times. Return k, which equals the index of the minimum element.',
  input: 'nums = [4, 5, 6, 7, 1, 2, 3]',
  idea: 'Compare nums[mid] against nums[hi]. If nums[mid] > nums[hi], the drop (minimum) lies strictly right of mid; otherwise mid itself could be the minimum.',
  time: 'O(log n)', space: 'O(1)',
  code: `
def rotationCount(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1
        else:
            hi = mid
    return lo`,
  cpp: `
int rotationCount(vector<int>& nums) { //@1
    int lo = 0, hi = (int)nums.size() - 1; //@2
    while (lo < hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        if (nums[mid] > nums[hi]) //@5
            lo = mid + 1; //@6
        else //@7
            hi = mid; //@8
    }
    return lo; //@9
}`,
  cppTraps: [
    'if (nums[mid] > nums[lo])',
    'hi = mid - 1;',
  ],
  java: `
int rotationCount(int[] nums) { //@1
    int lo = 0, hi = nums.length - 1; //@2
    while (lo < hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        if (nums[mid] > nums[hi]) //@5
            lo = mid + 1; //@6
        else //@7
            hi = mid; //@8
    }
    return lo; //@9
}`,
  easy: [
    [2, 'Search indices `0` through `len(nums) - 1` for the smallest bar (the rotation pivot).'],
    [5, 'Comparing with `nums[hi]` works even when the array was rotated 0 times (already sorted).'],
    [6, 'If `nums[mid] > nums[hi]`, the cliff must lie strictly after `mid`, so set `lo = mid + 1`.'],
    [8, 'Otherwise `mid` is in the sorted right tail and could be the minimum, so set `hi = mid`.'],
  ],
  quiz: [
    { at: 1, q: 'Why compare `nums[mid]` with `nums[hi]` instead of `nums[lo]`?', o: ['When the array is unrotated, `nums[mid] > nums[hi]` stays false and walks left to index 0', 'Because `nums[lo]` is always 0', 'To save one comparison'], a: 0, why: 'Using `nums[hi]` cleanly handles both rotated and unrotated arrays without extra checks.' },
    { at: 2, q: 'When `nums[mid] <= nums[hi]`, why not set `hi = mid - 1`?', o: ['`mid` itself could be the minimum element', '`mid - 1` is always out of bounds', 'It would skip negative values'], a: 0, why: 'On `[4, 5, 6, 7, 1, 2, 3]`, dropping `mid` when it lands on `1` loses the rotation point.' },
  ],
  want: '4',
  more: [
    [[[3, 4, 5, 1, 2]], '3'],
    [[[5, 6, 1, 2, 3, 4]], '2'],
    [[[1, 2, 3, 4]], '0'],
  ],
  build: {
    in: () => [[4, 5, 6, 7, 1, 2, 3]],
    lines: [
      [2, 'Set inclusive bounds across the full rotated array.', 'Bounds ready; narrow them until one index remains.'],
      [3, 'Stop when `lo` meets `hi` at the minimum element.', 'Compute the midpoint inside the loop.'],
      [4, 'Pick the midpoint between `lo` and `hi`.', 'Now compare with the right endpoint.'],
      [5, 'Check whether `mid` sits on the raised left slope above `nums[hi]`.', 'Move `lo` past `mid` when the drop is right, else keep `mid`.'],
      [8, 'When `nums[mid] <= nums[hi]`, keep `mid` because it may be the minimum.', 'Both bounds pinch onto the rotation count.'],
    ],
    traps: [
      [5, 'if (nums[mid] > nums[lo])', 'if nums[mid] > nums[lo]:', 'Breaks on an unrotated sorted array like `[1, 2, 3, 4]`, walking right instead of left to index `0`.'],
      [8, 'hi = mid - 1;', 'hi = mid - 1', 'Steps right past the minimum when `mid` lands on it.'],
    ],
    view: { bars: ['nums'], ptr: { nums: ['lo', 'mid', 'hi'] }, win: ['nums', (v) => [v.lo, v.hi]] },
  },
  run(t) {
    const a = [4, 5, 6, 7, 1, 2, 3];
    let lo = 0, hi = a.length - 1;
    t('Rotated bars', 'The minimum bar started at index 0. Its current index is the rotation count.', 2, arr('nums', a, { bars: true, ptr: { lo, hi }, win: [lo, hi] }), vars({ lo, hi }));
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (a[mid] > a[hi]) {
        t(`Drop is right of ${mid}`, `nums[${mid}] = ${a[mid]} > nums[${hi}] = ${a[hi]}. Discard ${lo}..${mid} and set lo = ${mid + 1}.`, 6, arr('nums', a, { bars: true, ptr: { lo, mid, hi }, win: [lo, hi], hi: { ...rng(lo, mid, 'dim'), [mid]: 'bad' } }), vars({ lo, mid, hi }));
        lo = mid + 1;
      } else {
        t(`Keep mid = ${mid}`, `nums[${mid}] = ${a[mid]} <= nums[${hi}] = ${a[hi]}. Minimum is in ${lo}..${mid}, so set hi = ${mid}.`, 8, arr('nums', a, { bars: true, ptr: { lo, mid, hi }, win: [lo, hi], hi: { [mid]: 'on', ...rng(mid + 1, hi, 'dim') } }), vars({ lo, mid, hi }));
        hi = mid;
      }
    }
    t(`Rotated ${lo} times`, `Minimum value ${a[lo]} sits at index ${lo}, so the array was rotated ${lo} times.`, 9, arr('nums', a, { bars: true, ptr: { lo }, hi: { [lo]: 'ok' } }), vars({ rotations: lo }));
  },
});

addExt({
  n: 'a37', slug: 'square-root-of-a-number', title: 'Find square root of a number in log n', topic: BS, diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/find-square-root-of-a-number',
  ask: 'Given a non-negative integer n, return floor(sqrt(n)) using binary search without calling a built-in square root.',
  input: 'n = 10',
  idea: 'Binary search the integer answer space [0, n]. Whenever mid * mid <= n, save mid as the best floor root and try a larger candidate.',
  time: 'O(log n)', space: 'O(1)',
  code: `
def floorSqrt(n):
    lo, hi, ans = 0, n, 0
    while lo <= hi:
        mid = (lo + hi) // 2
        if mid * mid <= n:
            ans = mid
            lo = mid + 1
        else:
            hi = mid - 1
    return ans`,
  cpp: `
int floorSqrt(int n) { //@1
    long long lo = 0, hi = n, ans = 0; //@2
    while (lo <= hi) { //@3
        long long mid = lo + (hi - lo) / 2; //@4
        if (mid * mid <= n) { //@5
            ans = mid; //@6
            lo = mid + 1; //@7
        } else { //@8
            hi = mid - 1; //@9
        }
    }
    return (int)ans; //@10
}`,
  cppTraps: [
    'while (lo < hi) {',
    'if (mid * mid < n) {',
  ],
  java: `
int floorSqrt(int n) { //@1
    long lo = 0, hi = n, ans = 0; //@2
    while (lo <= hi) { //@3
        long mid = lo + (hi - lo) / 2; //@4
        if (mid * mid <= n) { //@5
            ans = mid; //@6
            lo = mid + 1; //@7
        } else { //@8
            hi = mid - 1; //@9
        }
    }
    return (int)ans; //@10
}`,
  easy: [
    [2, 'Search candidate roots from `0` to `n` inclusive so `n = 0` and `n = 1` work naturally.'],
    [5, 'Use `<=` so perfect squares like `n = 36` accept `mid = 6`.'],
    [6, 'Record `ans = mid` every time `mid * mid <= n` before pushing `lo` higher.'],
    [9, 'If `mid * mid > n`, discard `mid` and everything above it.'],
  ],
  quiz: [
    { at: 2, q: 'Why keep a separate `ans` variable when `mid * mid <= n`?', o: ['Because `lo` moves one past `mid` and may fail on the next check', 'Because `mid` resets to 0 after the loop', 'To avoid multiplying twice'], a: 0, why: 'Whenever a valid candidate is found, saving it ensures we return the largest valid floor root.' },
    { at: 3, q: 'For `n = 36`, what would `if mid * mid < n` return?', o: ['6', '5', '7'], a: 1, why: 'Strict `<` rejects the exact square `6 * 6 == 36` and settles on `5`.' },
  ],
  want: '3',
  more: [
    [[28], '5'],
    [[36], '6'],
    [[1], '1'],
    [[0], '0'],
  ],
  build: {
    in: () => [10],
    lines: [
      [3, 'Keep testing candidates while `[lo, hi]` is non-empty.', 'Loop is set; compute `mid`.'],
      [4, 'Pick the midpoint candidate root.', 'Now square `mid` and compare against `n`.'],
      [5, 'Accept `mid` whenever `mid * mid` does not exceed `n`.', 'Test is ready; save valid roots and push `lo` up.'],
      [[6, 7], 'Save `mid` as the best floor root so far and search higher.', 'Now discard candidates whose square exceeds `n`.'],
      [9, 'If `mid * mid > n`, lower `hi` to `mid - 1`.', 'The search narrows to `floor(sqrt(n))`.'],
    ],
    traps: [
      [3, 'while (lo < hi) {', 'while lo < hi:', 'Never tests the single remaining candidate, returning `0` instead of `1` when `n = 1`.'],
      [5, 'if (mid * mid < n) {', 'if mid * mid < n:', 'Rejects exact squares such as `6 * 6 == 36`, returning one too low.'],
    ],
    view: { ptr: { candidates: ['lo', 'mid', 'hi'] } },
  },
  run(t) {
    const n = 10, cands = Array.from({ length: n + 1 }, (_, i) => i);
    let lo = 0, hi = n, ans = 0;
    t('Answer space 0..10', `Binary search for the largest integer mid with mid * mid <= ${n}.`, 2, arr('candidates', cands, { ptr: { lo, hi }, win: [lo, hi] }), vars({ n, ans }));
    while (lo <= hi) {
      const mid = (lo + hi) >> 1, sq = mid * mid;
      if (sq <= n) {
        ans = mid;
        t(`${mid}² = ${sq} <= ${n}`, `Valid! Save ans = ${ans} and search right for a larger root.`, 6, arr('candidates', cands, { ptr: { lo, mid, hi }, win: [lo, hi], hi: { ...rng(0, mid - 1, 'dim'), [mid]: 'ok' } }), vars({ n, mid, 'mid²': sq, ans }));
        lo = mid + 1;
      } else {
        t(`${mid}² = ${sq} > ${n}`, `Too big. Drop ${mid}..${hi} and set hi = ${mid - 1}.`, 9, arr('candidates', cands, { ptr: { lo, mid, hi }, win: [lo, hi], hi: { [mid]: 'bad', ...rng(mid + 1, hi, 'dim') } }), vars({ n, mid, 'mid²': sq, ans }));
        hi = mid - 1;
      }
    }
    t(`floor(sqrt(${n})) = ${ans}`, `Search finished: ${ans}² = ${ans * ans} <= ${n} < ${(ans + 1) * (ans + 1)}.`, 10, arr('candidates', cands, { ptr: { ans }, hi: { [ans]: 'ok' } }), vars({ n, ans }));
  },
});

addExt({
  n: 'a38', slug: 'nth-root-of-a-number', title: 'Find the Nth root of a number using binary search', topic: BS, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/find-nth-root-of-a-number',
  ask: 'Given positive integers n and m, return the integer x such that x^n == m, or -1 if no exact integer root exists.',
  input: 'n = 3, m = 27',
  idea: 'Because x^n increases strictly for positive x, binary search x in [1, m] and compare mid^n with m.',
  time: 'O(n log m)', space: 'O(1)',
  code: `
def nthRoot(n, m):
    lo, hi = 1, m
    while lo <= hi:
        mid = (lo + hi) // 2
        val = mid ** n
        if val == m:
            return mid
        elif val < m:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
  cpp: `
int nthRoot(int n, int m) { //@1
    int lo = 1, hi = m; //@2
    while (lo <= hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        long long val = 1; //@5
        for (int i = 0; i < n; i++) {
            val *= mid;
            if (val > m) break;
        }
        if (val == m) //@6
            return mid; //@7
        else if (val < m) //@8
            lo = mid + 1; //@9
        else //@10
            hi = mid - 1; //@11
    }
    return -1; //@12
}`,
  cppTraps: [
    'while (lo < hi) {',
    'long long val = (long long)mid * n;',
  ],
  java: `
int nthRoot(int n, int m) { //@1
    int lo = 1, hi = m; //@2
    while (lo <= hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        long val = 1; //@5
        for (int i = 0; i < n; i++) {
            val *= mid;
            if (val > m) break;
        }
        if (val == m) //@6
            return mid; //@7
        else if (val < m) //@8
            lo = mid + 1; //@9
        else //@10
            hi = mid - 1; //@11
    }
    return -1; //@12
}`,
  easy: [
    [2, 'Search positive candidates from `1` to `m` inclusive.'],
    [5, 'Raise `mid` to the `n`-th power (in C++/Java, stop multiplying early if it passes `m` to avoid overflow).'],
    [7, 'Return `mid` immediately when `mid ** n == m`.'],
    [12, 'If the search ends without an exact hit, return `-1`.'],
  ],
  quiz: [
    { at: 2, q: 'Why can binary search find `mid` with `mid^n == m`?', o: ['`x^n` is strictly increasing for positive integers', '`m` is always a power of 2', 'Every integer has an exact nth root'], a: 0, why: 'Monotonicity lets us safely drop half the candidate range on every comparison.' },
    { at: 3, q: 'For `n = 4, m = 69`, why does this return `-1`?', o: ['2^4 = 16 < 69 and 3^4 = 81 > 69, leaving no integer root', 'Because `m` is odd', 'Because the loop stops early'], a: 0, why: 'No integer lies between 2 and 3, so `lo` crosses `hi` and returns `-1`.' },
  ],
  want: '3',
  more: [
    [[4, 69], '-1'],
    [[2, 16], '4'],
    [[3, 1], '1'],
  ],
  build: {
    in: () => [3, 27],
    lines: [
      [3, 'Keep searching while `[lo, hi]` still holds at least one candidate.', 'Loop runs; compute the midpoint.'],
      [4, 'Pick the middle integer candidate.', 'Raise `mid` to the `n`-th power next.'],
      [5, 'Compute `mid ** n` to compare with `m`.', 'Now branch on exact match, too small, or too big.'],
      [7, 'Return `mid` as soon as `val == m`.', 'Exact hits return; now shrink the wrong half.'],
      [9, 'When `val < m`, move `lo` past `mid`.', 'Too small moves right; too big moves left.'],
      [11, 'When `val > m`, move `hi` below `mid`.', 'Every step halves the candidate range.'],
    ],
    traps: [
      [3, 'while (lo < hi) {', 'while lo < hi:', 'Misses the single-element range `[1, 1]`, returning `-1` for `n = 3, m = 1`.'],
      [5, 'long long val = (long long)mid * n;', 'val = mid * n', 'Multiplies `mid` by `n` instead of exponentiating `mid ** n`.'],
    ],
    view: {},
  },
  run(t) {
    const n = 3, m = 27;
    let lo = 1, hi = m;
    const mids = [], vals = [];
    t('Search space [1, 27]', `Find x such that x^${n} == ${m}.`, 2, vars({ n, m, lo, hi }));
    while (lo <= hi) {
      const mid = (lo + hi) >> 1, val = mid ** n;
      mids.push(mid); vals.push(val);
      if (val === m) {
        t(`Found: ${mid}^${n} = ${val}`, `Exact match with m = ${m}. Return ${mid}.`, 7, arr('tested', mids, { hi: { [mids.length - 1]: 'ok' } }), arr('mid^3', vals, { hi: { [vals.length - 1]: 'ok' } }), vars({ n, m, lo, mid, hi }));
        return;
      } else if (val < m) {
        t(`${mid}^${n} = ${val} < ${m}`, `Too small. Search right: lo = ${mid + 1}.`, 9, arr('tested', mids, { hi: { [mids.length - 1]: 'bad' } }), arr('mid^3', vals, { hi: { [vals.length - 1]: 'bad' } }), vars({ n, m, lo, mid, hi }));
        lo = mid + 1;
      } else {
        t(`${mid}^${n} = ${val} > ${m}`, `Too big. Search left: hi = ${mid - 1}.`, 11, arr('tested', mids, { hi: { [mids.length - 1]: 'bad' } }), arr('mid^3', vals, { hi: { [vals.length - 1]: 'bad' } }), vars({ n, m, lo, mid, hi }));
        hi = mid - 1;
      }
    }
    t('No integer root', 'Search space emptied, return -1.', 12, arr('tested', mids), arr('mid^3', vals), vars({ n, m, ans: -1 }));
  },
});

addExt({
  n: 'a39', slug: 'aggressive-cows', title: 'Aggressive Cows', topic: BS, diff: 'Hard',
  url: 'https://www.spoj.com/problems/AGGRCOW/',
  ask: 'Given stall positions along a line and k cows, assign all k cows to stalls to maximize the minimum distance between any two cows.',
  input: 'stalls = [1, 2, 4, 8, 9], k = 3',
  idea: 'Sort the stalls, then binary search the minimum gap `mid` from 1 to `max - min`. Greedily place the first cow at stall 0 and each next cow at the first stall at least `mid` away.',
  time: 'O(n log(max - min))', space: 'O(1)',
  code: `
def aggressiveCows(stalls, k):
    stalls.sort()
    lo, hi, ans = 1, stalls[-1] - stalls[0], 0
    while lo <= hi:
        mid = (lo + hi) // 2
        cows, last = 1, stalls[0]
        for s in stalls[1:]:
            if s - last >= mid:
                cows += 1
                last = s
        if cows >= k:
            ans = mid
            lo = mid + 1
        else:
            hi = mid - 1
    return ans`,
  cpp: `
int aggressiveCows(vector<int>& stalls, int k) { //@1
    sort(stalls.begin(), stalls.end()); //@2
    int lo = 1, hi = stalls.back() - stalls.front(), ans = 0; //@3
    while (lo <= hi) { //@4
        int mid = lo + (hi - lo) / 2; //@5
        int cows = 1, last = stalls[0]; //@6
        for (int i = 1; i < (int)stalls.size(); i++) { //@7
            if (stalls[i] - last >= mid) { //@8
                cows++; //@9
                last = stalls[i]; //@10
            }
        }
        if (cows >= k) { //@11
            ans = mid; //@12
            lo = mid + 1; //@13
        } else { //@14
            hi = mid - 1; //@15
        }
    }
    return ans; //@16
}`,
  cppTraps: [
    'if (stalls[i] - last > mid) {',
    'if (cows > k) {',
  ],
  java: `
int aggressiveCows(int[] stalls, int k) { //@1
    Arrays.sort(stalls); //@2
    int lo = 1, hi = stalls[stalls.length - 1] - stalls[0], ans = 0; //@3
    while (lo <= hi) { //@4
        int mid = lo + (hi - lo) / 2; //@5
        int cows = 1, last = stalls[0]; //@6
        for (int i = 1; i < stalls.length; i++) { //@7
            if (stalls[i] - last >= mid) { //@8
                cows++; //@9
                last = stalls[i]; //@10
            }
        }
        if (cows >= k) { //@11
            ans = mid; //@12
            lo = mid + 1; //@13
        } else { //@14
            hi = mid - 1; //@15
        }
    }
    return ans; //@16
}`,
  easy: [
    [2, 'Sort the stall coordinates first so greedy left-to-right placement works.'],
    [3, 'Minimum possible gap is `1`; maximum possible gap is `stalls[-1] - stalls[0]`.'],
    [8, 'Place a cow greedily as soon as the gap from `last` is at least `mid`.'],
    [11, 'If all `k` cows fit, save `ans = mid` and push `lo` higher to maximize the gap.'],
  ],
  quiz: [
    { at: 1, q: 'Why does sorting `stalls` matter before binary searching?', o: ['Greedy distance checks require stalls in increasing coordinate order', 'Binary search only works on sorted inputs', 'To remove duplicate stalls'], a: 0, why: 'Placing each cow in the earliest stall >= `last + mid` maximizes how many cows fit.' },
    { at: 3, q: 'If we can place `k` cows with minimum gap `mid`, which half do we discard?', o: ['Discard gaps smaller than `mid` by setting `lo = mid + 1`', 'Discard gaps larger than `mid`', 'Stop immediately and return `mid`'], a: 0, why: 'Because we want the largest feasible gap, we try bigger values after saving `ans = mid`.' },
  ],
  want: '3',
  more: [
    [[[10, 1, 2, 7, 5], 3], '4'],
    [[[0, 3, 4, 7, 10, 9], 4], '3'],
  ],
  build: {
    in: () => [[1, 2, 4, 8, 9], 3],
    lines: [
      [2, 'Sort stall coordinates before computing span or placing cows.', 'Stalls are sorted; set the gap search bounds.'],
      [3, 'Search gaps between `1` and the farthest pair of stalls.', 'Now loop while the gap window is non-empty.'],
      [5, 'Pick the midpoint gap `mid` to test.', 'Test whether `k` cows fit at least `mid` apart.'],
      [8, 'Place the next cow whenever the stall is at least `mid` away from `last`.', 'Greedy check works; now decide which half of gaps to keep.'],
      [11, 'Accept `mid` if at least `k` cows were placed.', 'Valid gaps push right to maximize distance; failing gaps pull left.'],
      [15, 'Shrink `hi` when fewer than `k` cows fit at gap `mid`.', 'Binary search converges on the maximum minimum distance.'],
    ],
    traps: [
      [8, 'if (stalls[i] - last > mid) {', 'if s - last > mid:', 'Strict `>` rejects cows placed at exact distance `mid`, lowering the answer from `3` to `2`.'],
      [11, 'if (cows > k) {', 'if cows > k:', 'Rejects valid placements that fit exactly `k` cows.'],
    ],
    view: { bars: ['stalls'] },
  },
  run(t) {
    const stalls = [1, 2, 4, 8, 9], k = 3;
    let lo = 1, hi = stalls[stalls.length - 1] - stalls[0], ans = 0;
    t('Sorted stalls', `Place ${k} cows to maximize the minimum gap. Search gap in [${lo}, ${hi}].`, 3, arr('stalls', stalls, { bars: true }), vars({ k, lo, hi, ans }));
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      const picked = [0];
      let last = stalls[0];
      for (let i = 1; i < stalls.length; i++) {
        if (stalls[i] - last >= mid) { picked.push(i); last = stalls[i]; }
      }
      const cows = picked.length, hiMap = {};
      picked.forEach((i) => { hiMap[i] = cows >= k ? 'ok' : 'bad'; });
      if (cows >= k) {
        ans = mid;
        t(`Gap ${mid}: fits ${cows} cows`, `Feasible! Save ans = ${ans} and search larger gaps.`, 12, arr('stalls', stalls, { bars: true, hi: hiMap }), vars({ k, lo, mid, hi, cows, ans }));
        lo = mid + 1;
      } else {
        t(`Gap ${mid}: only ${cows} cows`, `Too far apart (< ${k}). Shrink hi = ${mid - 1}.`, 15, arr('stalls', stalls, { bars: true, hi: hiMap }), vars({ k, lo, mid, hi, cows, ans }));
        hi = mid - 1;
      }
    }
    const finalPick = [0];
    let last = stalls[0];
    for (let i = 1; i < stalls.length; i++) if (stalls[i] - last >= ans) { finalPick.push(i); last = stalls[i]; }
    const fHi = {}; finalPick.forEach((i) => { fHi[i] = 'ok'; });
    t(`Best min gap = ${ans}`, `Place cows at stalls ${finalPick.map((i) => stalls[i]).join(', ')} with min distance ${ans}.`, 16, arr('stalls', stalls, { bars: true, hi: fHi }), vars({ k, ans }));
  },
});

addExt({
  n: 'a40', slug: 'book-allocation-problem', title: 'Book Allocation Problem', topic: BS, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/book-allocation-problem',
  ask: 'Allocate contiguous books to m students so every student gets at least one book and the maximum pages assigned to any student is minimized. Return -1 if m > len(pages).',
  input: 'pages = [12, 34, 67, 90], m = 2',
  idea: 'Binary search the page cap `mid` from `max(pages)` to `sum(pages)`. Greedily pack books onto the current student until adding the next book would exceed `mid`.',
  time: 'O(n log(sum))', space: 'O(1)',
  code: `
def allocateBooks(pages, m):
    if m > len(pages):
        return -1
    lo, hi = max(pages), sum(pages)
    while lo < hi:
        mid = (lo + hi) // 2
        students, cur = 1, 0
        for p in pages:
            if cur + p > mid:
                students += 1
                cur = p
            else:
                cur += p
        if students <= m:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
  cpp: `
int allocateBooks(vector<int>& pages, int m) { //@1
    if (m > (int)pages.size()) //@2
        return -1; //@3
    int lo = *max_element(pages.begin(), pages.end()); //@4
    int hi = accumulate(pages.begin(), pages.end(), 0);
    while (lo < hi) { //@5
        int mid = lo + (hi - lo) / 2; //@6
        int students = 1, cur = 0; //@7
        for (int p : pages) { //@8
            if (cur + p > mid) { //@9
                students++; //@10
                cur = p; //@11
            } else { //@12
                cur += p; //@13
            }
        }
        if (students <= m) //@14
            hi = mid; //@15
        else //@16
            lo = mid + 1; //@17
    }
    return lo; //@18
}`,
  cppTraps: [
    'int lo = *min_element(pages.begin(), pages.end());',
    'if (students < m)',
  ],
  java: `
int allocateBooks(int[] pages, int m) { //@1
    if (m > pages.length) //@2
        return -1; //@3
    int lo = 0, hi = 0; //@4
    for (int p : pages) { lo = Math.max(lo, p); hi += p; }
    while (lo < hi) { //@5
        int mid = lo + (hi - lo) / 2; //@6
        int students = 1, cur = 0; //@7
        for (int p : pages) { //@8
            if (cur + p > mid) { //@9
                students++; //@10
                cur = p; //@11
            } else { //@12
                cur += p; //@13
            }
        }
        if (students <= m) //@14
            hi = mid; //@15
        else //@16
            lo = mid + 1; //@17
    }
    return lo; //@18
}`,
  easy: [
    [2, 'If there are more students than books, some student gets zero books, so return `-1`.'],
    [4, 'The cap must be at least `max(pages)` (one book cannot be split) and at most `sum(pages)`.'],
    [9, 'When the next book overflows `mid`, start a new student carrying that book.'],
    [14, 'Using `<= m` accepts caps that need fewer students too, since books can always be split further.'],
  ],
  quiz: [
    { at: 1, q: 'Why does `lo` start at `max(pages)` instead of `min(pages)`?', o: ['Every book must fit wholly on a single student, so no cap below `max(pages)` is legal', 'To cut runtime in half', 'Because `min(pages)` can be negative'], a: 0, why: 'A cap smaller than the largest book cannot hold that book alone.' },
    { at: 3, q: 'If `mid` only needs `1` student and `m = 2`, is `mid` feasible?', o: ['Yes — we can split a student load to give both students at least one book', 'No — it must equal `m` exactly', 'Only if all books are equal'], a: 0, why: 'With `len(pages) >= m`, fewer greedy groups can always be subdivided.' },
  ],
  want: '113',
  more: [
    [[[25, 46, 28, 49, 24], 4], '71'],
    [[[10, 20], 2], '20'],
    [[[10, 20], 3], '-1'],
  ],
  build: {
    in: () => [[12, 34, 67, 90], 2],
    lines: [
      [4, 'Bound the page cap between the largest single book and the total pages.', 'Bounds are set; loop while `lo < hi`.'],
      [5, 'Keep narrowing until one optimal cap remains.', 'Now count how many students cap `mid` requires.'],
      [9, 'Start a new student whenever adding `p` would push `cur` above `mid`.', 'Greedy count works; now shrink the cap window.'],
      [14, 'Accept `mid` whenever `students <= m`.', 'Too many students need a higher cap; feasible caps try lower.'],
      [17, 'When more than `m` students are needed, raise `lo` past `mid`.', 'Both bounds squeeze onto the smallest feasible max load.'],
    ],
    traps: [
      [4, 'int lo = 0, hi = 0; for (int p : pages) { if (lo == 0 || p < lo) lo = p; hi += p; }', 'lo, hi = min(pages), sum(pages)', 'Allows caps smaller than the biggest book, wrongly returning `15` for `[10, 20], m = 2`.'],
      [14, 'if (students < m)', 'if students < m:', 'Rejects the exact optimal cap whenever greedy uses all `m` students.'],
    ],
    view: {},
  },
  run(t) {
    const pages = [12, 34, 67, 90], m = 2;
    let lo = Math.max(...pages), hi = pages.reduce((s, x) => s + x, 0);
    t('Page cap range', `Assign contiguous books to ${m} students. Search cap in [${lo}, ${hi}].`, 4, arr('pages', pages, { bars: true }), vars({ m, lo, hi }));
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      let students = 1, cur = 0;
      const hiMap = {};
      pages.forEach((p, i) => {
        if (cur + p > mid) { students++; cur = p; } else cur += p;
        hiMap[i] = students <= m ? (students % 2 ? 'ok' : 'on') : 'bad';
      });
      if (students <= m) {
        t(`Cap ${mid}: ${students} students`, `Fits within ${m} students. Try smaller cap: hi = ${mid}.`, 15, arr('pages', pages, { bars: true, hi: hiMap }), vars({ m, lo, mid, hi, students }));
        hi = mid;
      } else {
        t(`Cap ${mid}: ${students} students`, `Needs more than ${m} students. Raise lo = ${mid + 1}.`, 17, arr('pages', pages, { bars: true, hi: hiMap }), vars({ m, lo, mid, hi, students }));
        lo = mid + 1;
      }
    }
    t(`Minimum max pages = ${lo}`, `Optimal split: [12, 34, 67] = 113 and [90] = 90.`, 18, arr('pages', pages, { bars: true, hi: { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'on' } }), vars({ m, ans: lo }));
  },
});

addExt({
  n: 'a41', slug: 'painters-partition', title: "Painter's partition", topic: BS, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/painters-partition',
  ask: 'Given board lengths and k painters who each paint contiguous boards at 1 unit per second, return the minimum time needed to paint all boards.',
  input: 'boards = [10, 20, 30, 40], k = 2',
  idea: 'Same search-on-answer pattern as Book Allocation: binary search the max workload `mid` in [max(boards), sum(boards)] and count painters greedily.',
  time: 'O(n log(sum))', space: 'O(1)',
  code: `
def paintersPartition(boards, k):
    lo, hi = max(boards), sum(boards)
    while lo < hi:
        mid = (lo + hi) // 2
        painters, cur = 1, 0
        for b in boards:
            if cur + b > mid:
                painters += 1
                cur = b
            else:
                cur += b
        if painters <= k:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
  cpp: `
int paintersPartition(vector<int>& boards, int k) { //@1
    int lo = *max_element(boards.begin(), boards.end()); //@2
    int hi = accumulate(boards.begin(), boards.end(), 0);
    while (lo < hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        int painters = 1, cur = 0; //@5
        for (int b : boards) { //@6
            if (cur + b > mid) { //@7
                painters++; //@8
                cur = b; //@9
            } else { //@10
                cur += b; //@11
            }
        }
        if (painters <= k) //@12
            hi = mid; //@13
        else //@14
            lo = mid + 1; //@15
    }
    return lo; //@16
}`,
  cppTraps: [
    'int lo = *min_element(boards.begin(), boards.end());',
    'if (painters < k)',
  ],
  java: `
int paintersPartition(int[] boards, int k) { //@1
    int lo = 0, hi = 0; //@2
    for (int b : boards) { lo = Math.max(lo, b); hi += b; }
    while (lo < hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        int painters = 1, cur = 0; //@5
        for (int b : boards) { //@6
            if (cur + b > mid) { //@7
                painters++; //@8
                cur = b; //@9
            } else { //@10
                cur += b; //@11
            }
        }
        if (painters <= k) //@12
            hi = mid; //@13
        else //@14
            lo = mid + 1; //@15
    }
    return lo; //@16
}`,
  easy: [
    [2, 'One painter must handle at least the longest board, so start `lo` at `max(boards)`.'],
    [7, 'Whenever adding board `b` exceeds time limit `mid`, hand it to the next painter.'],
    [12, 'If `k` or fewer painters suffice, keep `mid` by setting `hi = mid`.'],
    [16, 'When `lo == hi`, that is the shortest total time possible.'],
  ],
  quiz: [
    { at: 1, q: 'What is the maximum possible time needed even with only 1 painter?', o: ['`sum(boards)`', '`max(boards)`', '`len(boards)`'], a: 0, why: 'One painter must paint every board end to end, taking `sum(boards)` time.' },
    { at: 3, q: 'If `painters > k` for time cap `mid`, what does that tell us?', o: ['`mid` is too tight, so move `lo` to `mid + 1`', '`mid` is already the answer', 'Decrease `hi` to `mid - 1`'], a: 0, why: 'Any smaller time cap would need at least as many painters.' },
  ],
  want: '60',
  more: [
    [[[5, 5, 5, 5], 2], '10'],
    [[[1, 2, 3, 4], 4], '4'],
  ],
  build: {
    in: () => [[10, 20, 30, 40], 2],
    lines: [
      [2, 'Search time caps from the longest board up to the sum of all boards.', 'Bounds are ready; loop while `lo < hi`.'],
      [3, 'Narrow the range until `lo` and `hi` meet.', 'Inside the loop, count painters needed for cap `mid`.'],
      [7, 'Start a new painter when the current one cannot take board `b` within `mid`.', 'Greedy count works; now shrink the time range.'],
      [12, 'Check whether at most `k` painters finish within time `mid`.', 'Feasible caps pull `hi` left; infeasible caps push `lo` right.'],
      [15, 'Raise `lo` past `mid` when more than `k` painters are required.', 'Both bounds pinch onto the minimum total time.'],
    ],
    traps: [
      [2, 'int lo = 0, hi = 0; for (int b : boards) { if (lo == 0 || b < lo) lo = b; hi += b; }', 'lo, hi = min(boards), sum(boards)', 'Allows time caps smaller than the longest board, returning `1` instead of `4` on `[1, 2, 3, 4], k = 4`.'],
      [12, 'if (painters < k)', 'if painters < k:', 'Discards feasible limits that use exactly `k` painters.'],
    ],
    view: { bars: ['boards'] },
  },
  run(t) {
    const boards = [10, 20, 30, 40], k = 2;
    let lo = Math.max(...boards), hi = boards.reduce((s, x) => s + x, 0);
    t('Boards to paint', `Minimize max workload for ${k} painters. Search time in [${lo}, ${hi}].`, 2, arr('boards', boards, { bars: true }), vars({ k, lo, hi }));
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      let painters = 1, cur = 0;
      const hiMap = {};
      boards.forEach((b, i) => {
        if (cur + b > mid) { painters++; cur = b; } else cur += b;
        hiMap[i] = painters <= k ? (painters % 2 ? 'ok' : 'on') : 'bad';
      });
      if (painters <= k) {
        t(`Limit ${mid}: ${painters} painters`, `Enough painters! Try tighter limit: hi = ${mid}.`, 13, arr('boards', boards, { bars: true, hi: hiMap }), vars({ k, lo, mid, hi, painters }));
        hi = mid;
      } else {
        t(`Limit ${mid}: ${painters} painters`, `Exceeds ${k} painters. Raise lo = ${mid + 1}.`, 15, arr('boards', boards, { bars: true, hi: hiMap }), vars({ k, lo, mid, hi, painters }));
        lo = mid + 1;
      }
    }
    t(`Minimum time = ${lo}`, `Painter 1 takes [10, 20, 30] = 60, Painter 2 takes [40] = 40.`, 16, arr('boards', boards, { bars: true, hi: { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'on' } }), vars({ k, ans: lo }));
  },
});

addExt({
  n: 'a42', slug: 'kth-element-of-two-sorted-arrays', title: 'Kth element of 2 sorted arrays', topic: BS, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/kth-element-of-2-sorted-arrays',
  ask: 'Given two sorted arrays a and b and a 1-indexed integer k, return the k-th smallest element in their combined sorted order.',
  input: 'a = [1, 2, 3, 4], b = [5, 6, 7, 8, 9], k = 6',
  idea: 'Partition both arrays so the combined left side has exactly k items (`i + j == k`). Binary search `i` on the shorter array until `a[i-1] <= b[j]` and `b[j-1] <= a[i]`.',
  time: 'O(log min(n, m))', space: 'O(1)',
  code: `
def kthElement(a, b, k):
    if len(a) > len(b):
        a, b = b, a
    n, m = len(a), len(b)
    lo, hi = max(0, k - m), min(k, n)
    while lo <= hi:
        i = (lo + hi) // 2
        j = k - i
        al = a[i - 1] if i > 0 else -inf
        ar = a[i] if i < n else inf
        bl = b[j - 1] if j > 0 else -inf
        br = b[j] if j < m else inf
        if al <= br and bl <= ar:
            return max(al, bl)
        elif al > br:
            hi = i - 1
        else:
            lo = i + 1
    return -1`,
  cpp: `
int kthElement(vector<int>& a, vector<int>& b, int k) { //@1
    if (a.size() > b.size()) //@2
        return kthElement(b, a, k); //@3
    int n = (int)a.size(), m = (int)b.size(); //@4
    int lo = max(0, k - m), hi = min(k, n); //@5
    while (lo <= hi) { //@6
        int i = lo + (hi - lo) / 2; //@7
        int j = k - i; //@8
        int al = i > 0 ? a[i - 1] : INT_MIN; //@9
        int ar = i < n ? a[i] : INT_MAX; //@10
        int bl = j > 0 ? b[j - 1] : INT_MIN; //@11
        int br = j < m ? b[j] : INT_MAX; //@12
        if (al <= br && bl <= ar) //@13
            return max(al, bl); //@14
        else if (al > br) //@15
            hi = i - 1; //@16
        else //@17
            lo = i + 1; //@18
    }
    return -1; //@19
}`,
  cppTraps: [
    'int lo = 0, hi = n;',
    'if (al <= br || bl <= ar)',
  ],
  java: `
int kthElement(int[] a, int[] b, int k) { //@1
    if (a.length > b.length) //@2
        return kthElement(b, a, k); //@3
    int n = a.length, m = b.length; //@4
    int lo = Math.max(0, k - m), hi = Math.min(k, n); //@5
    while (lo <= hi) { //@6
        int i = lo + (hi - lo) / 2; //@7
        int j = k - i; //@8
        int al = i > 0 ? a[i - 1] : Integer.MIN_VALUE; //@9
        int ar = i < n ? a[i] : Integer.MAX_VALUE; //@10
        int bl = j > 0 ? b[j - 1] : Integer.MIN_VALUE; //@11
        int br = j < m ? b[j] : Integer.MAX_VALUE; //@12
        if (al <= br && bl <= ar) //@13
            return Math.max(al, bl); //@14
        else if (al > br) //@15
            hi = i - 1; //@16
        else //@17
            lo = i + 1; //@18
    }
    return -1; //@19
}`,
  easy: [
    [2, 'Always binary search on the shorter array so time is `O(log min(n, m))`.'],
    [5, 'Clamp `lo` to `max(0, k - m)` and `hi` to `min(k, n)` so `j = k - i` never leaves array `b`.'],
    [13, 'The partition is valid when both left-side maxima are <= both right-side minima.'],
    [14, 'Since the left side holds `k` elements total, the largest left value `max(al, bl)` is the k-th element.'],
  ],
  quiz: [
    { at: 1, q: 'Why clamp `lo = max(0, k - m)` instead of `0`?', o: ['If `i` is too small, `j = k - i` would exceed `len(b)`', 'To skip negative numbers', 'Because `k` is always larger than `m`'], a: 0, why: 'When `k > m`, array `a` must supply at least `k - m` elements to keep `j <= m`.' },
    { at: 2, q: 'Once the cut is valid (`al <= br` and `bl <= ar`), why return `max(al, bl)`?', o: ['It is the largest of the `k` smallest elements', 'It is always smaller than `min(al, bl)`', 'To break ties toward array `b`'], a: 0, why: 'All `k` items on the left are <= all items on the right, so the max on the left sits at rank `k`.' },
  ],
  want: '6',
  more: [
    [[[2, 3, 6, 7, 9], [1, 4, 8, 10], 5], '6'],
    [[[100, 112, 256, 349, 770], [72, 86, 113, 119, 265, 445, 892], 7], '256'],
    [[[1, 3], [2], 3], '3'],
  ],
  build: {
    in: () => [[1, 2, 3, 4], [5, 6, 7, 8, 9], 6],
    lines: [
      [5, 'Clamp the cut count `i` so `j = k - i` always stays inside `b`.', 'Safe range for `i` is ready.'],
      [7, 'Choose the midpoint cut `i` in the shorter array.', 'Now pair it with `j = k - i` in the other array.'],
      [8, 'Take the remaining `k - i` elements from the second array.', 'Border values are read; check the cross-boundary condition.'],
      [13, 'Valid cut: every left element is <= every right element.', 'Return `max(al, bl)` when valid, else shift the cut.'],
      [16, 'If `al > br`, we took too many items from `a`, so shrink `hi`.', 'One more branch moves `lo` up when `bl > ar`.'],
      [18, 'Otherwise take more items from `a` by moving `lo = i + 1`.', 'Binary search lands on the exact rank-k split.'],
    ],
    traps: [
      [5, 'int lo = 0, hi = n;', 'lo, hi = 0, n', 'Lets `j = k - i` go out of bounds when `k > m`, crashing on `a = [1, 3], b = [2], k = 3`.'],
      [13, 'if (al <= br || bl <= ar)', 'if al <= br or bl <= ar:', 'Using `or` accepts invalid cuts where one side still crosses, returning `8` instead of `6`.'],
    ],
    view: {},
  },
  run(t) {
    let a = [1, 2, 3, 4], b = [5, 6, 7, 8, 9], k = 6;
    if (a.length > b.length) [a, b] = [b, a];
    const n = a.length, m = b.length;
    let lo = Math.max(0, k - m), hi = Math.min(k, n);
    t('Shorter array on top', `Take k = ${k} elements total from the left halves. Cut i in [${lo}, ${hi}].`, 5, arr('a', a), arr('b', b), vars({ k, lo, hi }));
    while (lo <= hi) {
      const i = (lo + hi) >> 1, j = k - i;
      const al = i > 0 ? a[i - 1] : -Infinity, ar = i < n ? a[i] : Infinity;
      const bl = j > 0 ? b[j - 1] : -Infinity, br = j < m ? b[j] : Infinity;
      const aHi = { ...rng(0, i - 1, 'on'), ...rng(i, n - 1, 'dim') };
      const bHi = { ...rng(0, j - 1, 'on'), ...rng(j, m - 1, 'dim') };
      if (al <= br && bl <= ar) {
        const ans = Math.max(al, bl);
        t(`Valid cut (${i}, ${j}) -> ${ans}`, `${al} <= ${br} and ${bl} <= ${ar}. Max of left halves is ${ans}.`, 14, arr('a', a, { hi: { ...rng(0, i - 1, 'ok'), ...rng(i, n - 1, 'dim') } }), arr('b', b, { hi: { ...rng(0, j - 1, 'ok'), ...rng(j, m - 1, 'dim') } }), vars({ k, i, j, al, bl, ans }));
        return;
      } else if (al > br) {
        t(`al = ${al} > br = ${br}`, `Too many taken from a. Move hi = ${i - 1}.`, 16, arr('a', a, { hi: { ...aHi, [i - 1]: 'bad' } }), arr('b', b, { hi: { ...bHi, [j]: 'bad' } }), vars({ k, i, j, al, br }));
        hi = i - 1;
      } else {
        t(`bl = ${bl} > ar = ${ar}`, `Too few taken from a. Move lo = ${i + 1}.`, 18, arr('a', a, { hi: { ...aHi, [i]: 'bad' } }), arr('b', b, { hi: { ...bHi, [j - 1]: 'bad' } }), vars({ k, i, j, bl, ar }));
        lo = i + 1;
      }
    }
  },
});

addExt({
  n: 'a43', slug: 'row-with-max-1s', title: "Find the row with maximum number of 1's", topic: BS, diff: 'Medium',
  url: "https://takeuforward.org/practice/dsa/find-row-with-maximum-1's",
  ask: 'Given a binary matrix where each row is sorted (all 0s followed by all 1s), return the index of the row with the most 1s, breaking ties by smallest row index. Return -1 if no row has a 1.',
  input: 'mat = [[0, 0, 1, 1], [0, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 1]]',
  idea: 'For each sorted row, binary search the first 1 (lower bound of 1). The count of 1s is `m - firstOne`; track the best row index with strict `>`.',
  time: 'O(n log m)', space: 'O(1)',
  code: `
def rowWithMax1s(mat):
    n, m = len(mat), len(mat[0])
    best, idx = 0, -1
    for r in range(n):
        lo, hi = 0, m
        while lo < hi:
            mid = (lo + hi) // 2
            if mat[r][mid] == 1:
                hi = mid
            else:
                lo = mid + 1
        ones = m - lo
        if ones > best:
            best, idx = ones, r
    return idx`,
  cpp: `
int rowWithMax1s(vector<vector<int>>& mat) { //@1
    int n = (int)mat.size(), m = (int)mat[0].size(); //@2
    int best = 0, idx = -1; //@3
    for (int r = 0; r < n; r++) { //@4
        int lo = 0, hi = m; //@5
        while (lo < hi) { //@6
            int mid = lo + (hi - lo) / 2; //@7
            if (mat[r][mid] == 1) //@8
                hi = mid; //@9
            else //@10
                lo = mid + 1; //@11
        }
        int ones = m - lo; //@12
        if (ones > best) { //@13
            best = ones; //@14
            idx = r;
        }
    }
    return idx; //@15
}`,
  cppTraps: [
    'if (mat[r][mid] == 0)',
    'if (ones >= best) {',
  ],
  java: `
int rowWithMax1s(int[][] mat) { //@1
    int n = mat.length, m = mat[0].length; //@2
    int best = 0, idx = -1; //@3
    for (int r = 0; r < n; r++) { //@4
        int lo = 0, hi = m; //@5
        while (lo < hi) { //@6
            int mid = lo + (hi - lo) / 2; //@7
            if (mat[r][mid] == 1) //@8
                hi = mid; //@9
            else //@10
                lo = mid + 1; //@11
        }
        int ones = m - lo; //@12
        if (ones > best) { //@13
            best = ones; //@14
            idx = r;
        }
    }
    return idx; //@15
}`,
  easy: [
    [3, 'Start `best = 0` and `idx = -1` so an all-zero matrix correctly returns `-1`.'],
    [8, 'Binary search the earliest column holding a `1` in row `r`.'],
    [12, 'Because every cell from `lo` to `m - 1` is `1`, the row has `m - lo` ones.'],
    [13, 'Use strict `>` so ties keep the smallest row index and zero-one rows do not overwrite `idx = -1`.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we subtract `m - lo` to count 1s?', o: ['Each row is sorted, so every cell at or right of the first `1` is also `1`', 'Every row starts with a `1`', 'To ignore the last column'], a: 0, why: 'Finding the lower bound of `1` gives the exact count of trailing `1`s.' },
    { at: 4, q: 'What goes wrong if line 13 uses `ones >= best`?', o: ['An all-zero row overwrites `idx = -1` and breaks earliest-tie ordering', 'It skips the last row', 'The loop becomes infinite'], a: 0, why: 'On `[[0, 0], [0, 0]]`, `0 >= 0` incorrectly returns `1` instead of `-1`.' },
  ],
  want: '1',
  more: [
    [[[[0, 0], [0, 0]]], '-1'],
    [[[[0, 1, 1], [0, 1, 1], [1, 1, 1]]], '2'],
  ],
  build: {
    in: () => [[[0, 0, 1, 1], [0, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 1]]],
    lines: [
      [5, 'Reset bounds `[0, m)` at the start of every row.', 'Row bounds are ready; now locate the first `1`.'],
      [6, 'Keep halving until `lo` lands on the first `1` (or `m`).', 'Check the middle cell of row `r`.'],
      [8, 'When `mat[r][mid] == 1`, keep `mid` on the right side to find an earlier `1`.', 'Now compute the count of `1`s from `lo`.'],
      [12, 'Count trailing `1`s as `m - lo`.', 'Count is ready; update the best row if strictly better.'],
      [13, 'Keep strict `>` so ties preserve the earliest row and all-zero rows stay `-1`.', 'Best row updates accurately across every row.'],
    ],
    traps: [
      [8, 'if (mat[r][mid] == 0)', 'if mat[r][mid] == 0:', 'Searches for the first `0` instead of the first `1`.'],
      [13, 'if (ones >= best) {', 'if ones >= best:', 'Overwrites `idx = -1` on all-zero matrices and breaks earliest-index tie-breaking.'],
    ],
    view: { grid: ['mat'] },
  },
  run(t) {
    const mat = [[0, 0, 1, 1], [0, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 1]];
    const n = mat.length, m = mat[0].length;
    let best = 0, idx = -1;
    t('Sorted binary rows', 'Find the first 1 in each row using binary search, then count m - firstOne.', 3, grid('mat', mat, { rows: ['r0', 'r1', 'r2', 'r3'], cols: ['c0', 'c1', 'c2', 'c3'] }), vars({ best, idx }));
    for (let r = 0; r < n; r++) {
      let lo = 0, hi = m;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (mat[r][mid] === 1) hi = mid; else lo = mid + 1;
      }
      const ones = m - lo, hiMap = {};
      for (let c = 0; c < m; c++) hiMap[`${r},${c}`] = c >= lo ? 'ok' : 'on';
      const beat = ones > best;
      if (beat) { best = ones; idx = r; }
      t(`Row ${r}: ${ones} ones`, beat ? `First 1 at col ${lo}. New best: row ${r} with ${ones} ones.` : `First 1 at col ${lo}. Does not beat best = ${best}.`, beat ? 14 : 12, grid('mat', mat, { hi: hiMap, rows: ['r0', 'r1', 'r2', 'r3'], cols: ['c0', 'c1', 'c2', 'c3'] }), vars({ row: r, firstOne: lo, ones, best, idx }));
    }
    const fHi = {};
    for (let c = 0; c < m; c++) if (mat[idx][c] === 1) fHi[`${idx},${c}`] = 'ok';
    t(`Answer: row ${idx}`, `Row ${idx} holds the maximum (${best}) ones.`, 15, grid('mat', mat, { hi: fHi, rows: ['r0', 'r1', 'r2', 'r3'], cols: ['c0', 'c1', 'c2', 'c3'] }), vars({ best, idx }));
  },
});

addExt({
  n: 'a44', slug: 'matrix-median', title: 'Matrix Median', topic: BS, diff: 'Hard',
  url: 'https://takeuforward.org/practice/dsa/matrix-median',
  ask: 'Given an r x c matrix where both r and c are odd and every row is sorted in non-decreasing order, find the median of all r * c elements.',
  input: 'mat = [[1, 3, 5], [2, 6, 9], [3, 6, 9]]',
  idea: 'Binary search the value range [min first col, max last col]. For each candidate `mid`, count how many cells in the matrix are `<= mid` using upper bound on each row; the median is the smallest value with count >= `(r * c + 1) // 2`.',
  time: 'O(r log c * log(max - min))', space: 'O(1)',
  code: `
def matrixMedian(mat):
    r, c = len(mat), len(mat[0])
    lo = min(row[0] for row in mat)
    hi = max(row[-1] for row in mat)
    need = (r * c + 1) // 2
    while lo < hi:
        mid = (lo + hi) // 2
        cnt = 0
        for row in mat:
            a, b = 0, c
            while a < b:
                k = (a + b) // 2
                if row[k] <= mid:
                    a = k + 1
                else:
                    b = k
            cnt += a
        if cnt < need:
            lo = mid + 1
        else:
            hi = mid
    return lo`,
  cpp: `
int matrixMedian(vector<vector<int>>& mat) { //@1
    int r = (int)mat.size(), c = (int)mat[0].size(); //@2
    int lo = mat[0][0], hi = mat[0][c - 1]; //@3
    for (int i = 1; i < r; i++) { //@4
        lo = min(lo, mat[i][0]);
        hi = max(hi, mat[i][c - 1]);
    }
    int need = (r * c + 1) / 2; //@5
    while (lo < hi) { //@6
        int mid = lo + (hi - lo) / 2; //@7
        int cnt = 0; //@8
        for (int i = 0; i < r; i++) { //@9
            int a = 0, b = c; //@10
            while (a < b) { //@11
                int k = a + (b - a) / 2; //@12
                if (mat[i][k] <= mid) //@13
                    a = k + 1; //@14
                else //@15
                    b = k; //@16
            }
            cnt += a; //@17
        }
        if (cnt < need) //@18
            lo = mid + 1; //@19
        else //@20
            hi = mid; //@21
    }
    return lo; //@22
}`,
  cppTraps: [
    'if (mat[i][k] < mid)',
    'if (cnt <= need)',
  ],
  java: `
int matrixMedian(int[][] mat) { //@1
    int r = mat.length, c = mat[0].length; //@2
    int lo = mat[0][0], hi = mat[0][c - 1]; //@3
    for (int i = 1; i < r; i++) { //@4
        lo = Math.min(lo, mat[i][0]);
        hi = Math.max(hi, mat[i][c - 1]);
    }
    int need = (r * c + 1) / 2; //@5
    while (lo < hi) { //@6
        int mid = lo + (hi - lo) / 2; //@7
        int cnt = 0; //@8
        for (int i = 0; i < r; i++) { //@9
            int a = 0, b = c; //@10
            while (a < b) { //@11
                int k = a + (b - a) / 2; //@12
                if (mat[i][k] <= mid) //@13
                    a = k + 1; //@14
                else //@15
                    b = k; //@16
            }
            cnt += a; //@17
        }
        if (cnt < need) //@18
            lo = mid + 1; //@19
        else //@20
            hi = mid; //@21
    }
    return lo; //@22
}`,
  easy: [
    [3, 'Since every row is sorted, the global min is in column 0 and the global max is in column `c - 1`.'],
    [5, 'With `r * c` odd, the median is the smallest value having at least `(r * c + 1) // 2` elements `<=` it.'],
    [13, 'Each inner loop is upper bound: count how many values in `row` are `<= mid`.'],
    [18, 'If fewer than `need` cells are `<= mid`, the median must be strictly larger than `mid`.'],
  ],
  quiz: [
    { at: 1, q: 'Why do we only scan column 0 for `lo` and the last column for `hi`?', o: ['Each row is sorted, so its min is first and its max is last', 'Columns are guaranteed to be sorted too', 'Because `r == c`'], a: 0, why: 'Columns do not have to be sorted, only rows — still the global extrema lie on the left and right edges.' },
    { at: 3, q: 'Why must the inner count use `<= mid` rather than `< mid`?', o: ['Duplicate copies of the median itself must be counted to reach `need`', 'To avoid infinite loops', 'Strict `<` is slower'], a: 0, why: 'Otherwise duplicates equal to the median are missed and `lo` keeps climbing past the true answer.' },
  ],
  want: '5',
  more: [
    [[[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], '5'],
    [[[[1, 1, 2], [2, 3, 3], [3, 3, 4]]], '3'],
  ],
  build: {
    in: () => [[[1, 3, 5], [2, 6, 9], [3, 6, 9]]],
    lines: [
      [[3, 4], 'Bracket the answer between the smallest first element and largest last element.', 'Value range ready; now binary search for the median.'],
      [6, 'Keep narrowing `[lo, hi]` until a single value remains.', 'Pick the midpoint value next.'],
      [7, 'Pick the midpoint value `mid` to test.', 'Count elements `<= mid` across every row.'],
      [13, 'Use `<= mid` (upper bound) so every row contributes the count of values `<= mid`.', 'Inner count works; now decide which half holds the median.'],
      [18, 'If fewer than `need` elements are `<= mid`, discard `<= mid` by setting `lo = mid + 1`.', 'Search pinches onto the exact matrix median.'],
    ],
    traps: [
      [13, 'if (mat[i][k] < mid)', 'if row[k] < mid:', 'Excludes values equal to `mid`, pushing the result past the real median on duplicates.'],
      [18, 'if (cnt <= need)', 'if cnt <= need:', 'Pushes `lo` past the median whenever exactly `need` elements are `<= mid`.'],
    ],
    view: { grid: ['mat'] },
  },
  run(t) {
    const mat = [[1, 3, 5], [2, 6, 9], [3, 6, 9]];
    const r = mat.length, c = mat[0].length;
    let lo = Math.min(...mat.map((row) => row[0])), hi = Math.max(...mat.map((row) => row[c - 1]));
    const need = (r * c + 1) >> 1;
    t('Row-sorted matrix', `Total ${r * c} items, so need = ${need} elements <= median. Value range [${lo}, ${hi}].`, 5, grid('mat', mat, { rows: ['r0', 'r1', 'r2'], cols: ['c0', 'c1', 'c2'] }), vars({ lo, hi, need }));
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      let cnt = 0;
      const hiMap = {};
      for (let i = 0; i < r; i++) {
        for (let j = 0; j < c; j++) {
          if (mat[i][j] <= mid) { cnt++; hiMap[`${i},${j}`] = 'ok'; }
          else hiMap[`${i},${j}`] = 'dim';
        }
      }
      if (cnt < need) {
        t(`mid = ${mid}: ${cnt} <= ${mid}`, `${cnt} < ${need} (too few). Raise lo = ${mid + 1}.`, 19, grid('mat', mat, { hi: hiMap, rows: ['r0', 'r1', 'r2'], cols: ['c0', 'c1', 'c2'] }), vars({ lo, mid, hi, cnt, need }));
        lo = mid + 1;
      } else {
        t(`mid = ${mid}: ${cnt} <= ${mid}`, `${cnt} >= ${need} (enough). Keep mid: hi = ${mid}.`, 21, grid('mat', mat, { hi: hiMap, rows: ['r0', 'r1', 'r2'], cols: ['c0', 'c1', 'c2'] }), vars({ lo, mid, hi, cnt, need }));
        hi = mid;
      }
    }
    const fHi = {};
    for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) if (mat[i][j] === lo) fHi[`${i},${j}`] = 'ok';
    t(`Matrix median = ${lo}`, `Converged to ${lo}, the smallest value with at least ${need} cells <= it.`, 22, grid('mat', mat, { hi: fHi, rows: ['r0', 'r1', 'r2'], cols: ['c0', 'c1', 'c2'] }), vars({ median: lo, need }));
  },
});
