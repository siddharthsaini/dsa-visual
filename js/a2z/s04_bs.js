import { addA2Z } from './reg.js';
import { arr, grid, rng, vars } from '../trace.js';

const BS = 'Step 4 : Binary Search [1D, 2D Arrays, Search Space]';

addA2Z({
  n: 704, slug: 'binary-search', title: 'Binary Search to find X in sorted array', topic: BS, diff: 'Easy',
  ask: 'Given a sorted array of distinct integers and a target, return the index of target, or -1 if it is not present.',
  input: 'nums = [-1, 0, 3, 5, 9, 12], target = 9',
  idea: 'Because the array is sorted, checking the middle value eliminates half of the remaining range on every step.',
  time: 'O(log n)', space: 'O(1)',
  code: `
def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
  java: `
int search(int[] nums, int target) { //@1
    int lo = 0, hi = nums.length - 1; //@2
    while (lo <= hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        if (nums[mid] == target) //@5
            return mid; //@6
        else if (nums[mid] < target) //@7
            lo = mid + 1; //@8
        else //@9
            hi = mid - 1; //@10
    }
    return -1; //@11
}`,
  easy: [
    [2, 'Mark the full sorted array with `lo` at the start and `hi` at the end.'],
    [6, 'Check the middle item `mid`. If it matches `target`, return `mid` right away.'],
    [10, 'Otherwise discard the half that cannot hold `target`: move `lo` right when too small, or `hi` left when too large.'],
    [11, 'If the window empties (`lo > hi`), `target` is absent, so return -1.'],
  ],
  quiz: [
    { at: 2, q: 'Why does the loop condition use `<=` instead of `<`?', o: ['When `lo == hi`, that last element still needs to be checked', 'To avoid dividing by 2', 'So `mid` never equals `lo`'], a: 0, why: 'A single-element window `[lo, lo]` can hold `target`.' },
    { at: 3, q: 'After seeing `nums[2] = 3 < 9`, what happens to indices 0, 1, and 2?', o: ['Only index 2 is skipped', 'Indices 0..2 are all discarded by setting `lo = mid + 1`', 'They are swapped with the right half'], a: 1, why: 'Because `nums` is sorted, everything at or left of `mid` is strictly less than 9.' },
  ],
  want: '4',
  more: [
    [[[-1, 0, 3, 5, 9, 12], 2], '-1'],
    [[[1, 3, 5], 1], '0'],
  ],
  build: {
    in: () => [[-1, 0, 3, 5, 9, 12], 9],
    lines: [
      [3, 'Keep searching while the window still has at least one index.', 'The loop runs, yet nothing shrinks.'],
      [4, 'Pick the midpoint between `lo` and `hi`.', 'We know `mid`, but do not compare it.'],
      [5, 'What if the midpoint already equals `target`?', 'We spot a match, yet never discard a half.'],
      [8, 'If `nums[mid] < target`, discard the left half including `mid`.', 'Too small moves `lo` right; too large still needs `hi`.'],
      [10, 'If `nums[mid] > target`, discard the right half including `mid`.', 'Half the array vanishes every step until we hit `target`.'],
    ],
    traps: [
      [3, 'while (lo < hi) {', 'while lo < hi:', 'Misses the match when the range shrinks down to a single index (`lo == hi`).'],
      [8, 'lo = mid;', 'lo = mid', 'Keeping `mid` can loop forever when `nums[mid] < target` and `lo + 1 == hi`.'],
    ],
    view: { ptr: { nums: ['lo', 'mid', 'hi'] }, win: ['nums', (v) => [v.lo, v.hi]] },
  },
  run(t) {
    const a = [-1, 0, 3, 5, 9, 12], target = 9;
    let lo = 0, hi = a.length - 1;
    t('Full sorted range', `Search for ${target} between index ${lo} and ${hi}.`, 2, arr('nums', a, { ptr: { lo, hi }, win: [lo, hi] }), vars({ target }));
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (a[mid] === target) {
        t(`Found at index ${mid}`, `nums[${mid}] = ${a[mid]} equals ${target}. Return ${mid}.`, 6, arr('nums', a, { ptr: { lo, mid, hi }, hi: { [mid]: 'ok' } }), vars({ target, mid }));
        return;
      }
      if (a[mid] < target) {
        t(`Too small at ${mid}`, `nums[${mid}] = ${a[mid]} < ${target}. Drop indices ${lo}..${mid} and set lo = ${mid + 1}.`, 8, arr('nums', a, { ptr: { lo, mid, hi }, win: [lo, hi], hi: { ...rng(lo, mid, 'dim'), [mid]: 'bad' } }), vars({ target, mid }));
        lo = mid + 1;
      } else {
        t(`Too large at ${mid}`, `nums[${mid}] = ${a[mid]} > ${target}. Drop indices ${mid}..${hi} and set hi = ${mid - 1}.`, 10, arr('nums', a, { ptr: { lo, mid, hi }, win: [lo, hi], hi: { ...rng(mid, hi, 'dim'), [mid]: 'bad' } }), vars({ target, mid }));
        hi = mid - 1;
      }
    }
    t('Not found', 'The window emptied, so return -1.', 11, arr('nums', a), vars({ target, ans: -1 }));
  },
});

addA2Z({
  n: 35, slug: 'search-insert-position', title: 'Search Insert Position', topic: BS, diff: 'Easy',
  ask: 'Given a sorted array of distinct integers and a target, return its index if found, or the index where it would be inserted in order.',
  input: 'nums = [1, 3, 5, 6], target = 2',
  idea: 'Find the first index whose value is greater than or equal to target (lower bound). Setting `hi = len(nums)` lets the answer be at the very end too.',
  time: 'O(log n)', space: 'O(1)',
  code: `
def searchInsert(nums, target):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo`,
  java: `
int searchInsert(int[] nums, int target) { //@1
    int lo = 0, hi = nums.length; //@2
    while (lo < hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        if (nums[mid] < target) //@5
            lo = mid + 1; //@6
        else //@7
            hi = mid; //@8
    }
    return lo; //@9
}`,
  easy: [
    [2, 'Search candidate insert positions from `0` up to `len(nums)` (just past the end).'],
    [6, 'If `nums[mid] < target`, the insert spot must lie strictly right of `mid`.'],
    [8, 'Otherwise `mid` could still be the insert spot, so pull `hi` down to `mid`.'],
    [9, 'When `lo == hi`, that single index is the first value >= `target`.'],
  ],
  quiz: [
    { at: 1, q: 'Why does `hi` start at `len(nums)` instead of `len(nums) - 1`?', o: ['To handle a `target` larger than every element in `nums`', 'Because arrays are 1-indexed', 'To avoid integer overflow'], a: 0, why: 'A target greater than all items belongs at index `len(nums)`.' },
    { at: 2, q: 'When `nums[mid] >= target`, why set `hi = mid` instead of `hi = mid - 1`?', o: ['`mid` itself might be the exact match or insertion slot', 'To make the loop run longer', '`mid - 1` would always be negative'], a: 0, why: 'Discarding `mid` would throw away the first element >= `target`.' },
  ],
  want: '1',
  more: [
    [[[1, 3, 5, 6], 5], '2'],
    [[[1, 3, 5, 6], 7], '4'],
  ],
  build: {
    in: () => [[1, 3, 5, 6], 2],
    lines: [
      [2, 'The answer can be any index including `len(nums)`.', 'Search bounds are set; now loop.'],
      [3, 'Keep narrowing until only one position remains.', 'The loop runs, yet `mid` is missing.'],
      [4, 'Split `[lo, hi)` in half.', 'We have `mid`, now compare with `target`.'],
      [6, 'When `nums[mid] < target`, everything up to `mid` is too small.', 'Left side is dropped; now handle `>=`.'],
      [8, 'Keep `mid` in the window when `nums[mid] >= target`.', 'Both bounds squeeze onto the insert index.'],
    ],
    traps: [
      [2, 'int lo = 0, hi = nums.length - 1;', 'lo, hi = 0, len(nums) - 1', 'Cannot return `len(nums)` when `target` is larger than every element.'],
      [8, 'hi = mid - 1;', 'hi = mid - 1', 'Throws away `mid` even when it is the exact insert position or match.'],
    ],
    view: { ptr: { nums: ['lo', 'mid', 'hi'] }, win: ['nums', (v) => [v.lo, Math.min(v.hi, 3)]] },
  },
  run(t) {
    const a = [1, 3, 5, 6], target = 2;
    let lo = 0, hi = a.length;
    t('Candidate slots 0..4', `Insert ${target} at the first index where nums[i] >= ${target}. Notice hi = ${hi} allows appending at the end.`, 2, arr('nums', a, { ptr: { lo } }), vars({ target, lo, hi }));
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (a[mid] < target) {
        t(`nums[${mid}] = ${a[mid]} < ${target}`, `Too small. Discard 0..${mid} and move lo to ${mid + 1}.`, 6, arr('nums', a, { ptr: { lo, mid }, hi: { ...rng(lo, mid, 'dim'), [mid]: 'bad' } }), vars({ target, lo, mid, hi }));
        lo = mid + 1;
      } else {
        t(`nums[${mid}] = ${a[mid]} >= ${target}`, `Valid spot, or maybe earlier. Keep mid by setting hi = ${mid}.`, 8, arr('nums', a, { ptr: { lo, mid, ...(hi < a.length ? { hi } : {}) }, hi: { [mid]: 'on', ...(hi < a.length ? rng(mid + 1, Math.min(hi, a.length - 1), 'dim') : {}) } }), vars({ target, lo, mid, hi }));
        hi = mid;
      }
    }
    t(`Insert at index ${lo}`, `lo == hi == ${lo}. Placing ${target} before ${a[lo]} keeps the array sorted.`, 9, arr('nums', a, { ptr: { lo }, hi: { [lo]: 'ok' } }), vars({ target, ans: lo }));
  },
});

addA2Z({
  n: 34, slug: 'find-first-and-last-position-of-element-in-sorted-array', title: 'Find the first or last occurrence of a given number in a sorted array', topic: BS, diff: 'Medium',
  ask: 'Given a sorted array that may contain duplicates, return the [first, last] index of target, or [-1, -1] if missing.',
  input: 'nums = [5, 7, 7, 8, 8, 10], target = 8',
  idea: 'Run lower-bound binary search twice: first for `target` to get the start index, then for `target + 1` and subtract 1 to get the end index.',
  time: 'O(log n)', space: 'O(1)',
  code: `
def searchRange(nums, target):
    def bound(x):
        lo, hi = 0, len(nums)
        while lo < hi:
            mid = (lo + hi) // 2
            if nums[mid] < x:
                lo = mid + 1
            else:
                hi = mid
        return lo
    first = bound(target)
    if first == len(nums) or nums[first] != target:
        return [-1, -1]
    return [first, bound(target + 1) - 1]`,
  java: `
int[] searchRange(int[] nums, int target) { //@1
    int first = bound(nums, target); //@11
    if (first == nums.length || nums[first] != target) //@12
        return new int[]{-1, -1}; //@13
    return new int[]{first, bound(nums, target + 1) - 1}; //@14
}
int bound(int[] nums, int x) { //@2
    int lo = 0, hi = nums.length; //@3
    while (lo < hi) { //@4
        int mid = lo + (hi - lo) / 2; //@5
        if (nums[mid] < x) //@6
            lo = mid + 1; //@7
        else //@8
            hi = mid; //@9
    }
    return lo; //@10
}`,
  easy: [
    [10, 'Write a tiny helper `bound(x)` that finds the first index where `nums[i] >= x`.'],
    [11, 'Call `bound(target)` to locate where the block of `target` begins.'],
    [13, 'If `first` is past the end or holds a different value, `target` does not exist—return `[-1, -1]`.'],
    [14, 'Otherwise the block ends just before `bound(target + 1)`.'],
  ],
  quiz: [
    { at: 3, q: 'After finding `first = 3`, what does `bound(target + 1)` return for `[5, 7, 7, 8, 8, 10]`?', o: ['4', '5 (the index of 10)', '6'], a: 1, why: 'The first value >= 9 is 10 at index 5, so the last 8 is at `5 - 1 = 4`.' },
    { at: 5, q: 'Why check `first == len(nums) or nums[first] != target` before calling `bound(target + 1)`?', o: ['To catch missing targets and return `[-1, -1]`', 'Because `bound` only works once', 'To sort the array'], a: 0, why: 'If `target` is absent, `bound(target)` returns the insert spot of the next larger value (or the end).' },
  ],
  want: '[3, 4]',
  more: [
    [[[5, 7, 7, 8, 8, 10], 6], '[-1, -1]'],
    [[[8, 8, 8], 8], '[0, 2]'],
  ],
  build: {
    in: () => [[5, 7, 7, 8, 8, 10], 8],
    lines: [
      [7, 'Inside `bound(x)`, move `lo` right when `nums[mid] < x`.', '`bound` pushes right of values below `x`.'],
      [9, 'When `nums[mid] >= x`, keep `mid` as a possible first spot.', 'Now `bound(x)` finds the true lower bound.'],
      [11, 'Find where `target` first appears.', '`first` is computed; next check if it exists.'],
      [12, 'Guard against a missing `target`.', 'Missing targets now return `[-1, -1]`.'],
      [14, 'Find the last index using `bound(target + 1) - 1`.', 'Both ends of the duplicate block are found in O(log n).'],
    ],
    traps: [
      [12, 'if (first == nums.length)', 'if first == len(nums):', 'For a missing target smaller than the maximum (like 6), `nums[first]` is 7, not `target`.'],
      [14, 'return new int[]{first, bound(nums, target + 1)};', 'return [first, bound(target + 1)]', 'Forgets to subtract 1, pointing one slot past the last occurrence.'],
    ],
    view: { ptr: { nums: ['lo', 'mid', 'hi'] } },
  },
  run(t) {
    const a = [5, 7, 7, 8, 8, 10], target = 8;
    const go = (x, label) => {
      let lo = 0, hi = a.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        const right = a[mid] < x;
        t(`${label}: mid = ${mid}`, `nums[${mid}] = ${a[mid]} is ${right ? '<' : '>='} ${x}. Set ${right ? `lo = ${mid + 1}` : `hi = ${mid}`}.`, right ? 7 : 9, arr('nums', a, { ptr: { lo, mid, ...(hi < a.length ? { hi } : {}) }, hi: { [mid]: right ? 'bad' : 'on' } }), vars({ x, lo, hi }));
        if (right) lo = mid + 1; else hi = mid;
      }
      return lo;
    };
    t('Two lower bounds', `Find where ${target} starts using bound(${target}), and where it ends using bound(${target + 1}) − 1.`, 2, arr('nums', a), vars({ target }));
    const first = go(target, 'Start');
    t('First occurrence', `bound(${target}) landed on index ${first}, where nums[${first}] = ${a[first]}.`, 11, arr('nums', a, { ptr: { first }, hi: { [first]: 'ok' } }), vars({ target, first }));
    const after = go(target + 1, 'After');
    const last = after - 1;
    t('Range found', `bound(${target + 1}) is ${after}, so the last ${target} is at ${after} − 1 = ${last}.`, 14, arr('nums', a, { hi: rng(first, last, 'ok'), ptr: { first, last } }), vars({ target, ans: `[${first}, ${last}]` }));
  },
});

addA2Z({
  n: 33, slug: 'search-in-rotated-sorted-array', title: 'Search in Rotated Sorted Array I', topic: BS, diff: 'Medium',
  ask: 'A sorted array of distinct integers was rotated at an unknown pivot. Return the index of target, or -1 if absent.',
  input: 'nums = [4, 5, 6, 7, 0, 1, 2], target = 0',
  idea: 'At every midpoint, at least one half (`lo..mid` or `mid..hi`) is strictly sorted. Check whether `target` sits inside that sorted half to decide which side to keep.',
  time: 'O(log n)', space: 'O(1)',
  code: `
def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1`,
  java: `
int search(int[] nums, int target) { //@1
    int lo = 0, hi = nums.length - 1; //@2
    while (lo <= hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        if (nums[mid] == target) //@5
            return mid; //@6
        if (nums[lo] <= nums[mid]) { //@7
            if (nums[lo] <= target && target < nums[mid]) //@8
                hi = mid - 1; //@9
            else //@10
                lo = mid + 1; //@11
        } else { //@12
            if (nums[mid] < target && target <= nums[hi]) //@13
                lo = mid + 1; //@14
            else //@15
                hi = mid - 1; //@16
        }
    }
    return -1; //@17
}`,
  easy: [
    [6, 'Check `mid` first; if it equals `target`, return `mid`.'],
    [11, 'If `nums[lo] <= nums[mid]`, the left half is cleanly sorted. Go left only if `target` lies inside `[nums[lo], nums[mid])`.'],
    [16, 'Otherwise the right half is cleanly sorted. Go right only if `target` lies inside `(nums[mid], nums[hi]]`.'],
    [17, 'If the search space empties, `target` is not in the array.'],
  ],
  quiz: [
    { at: 2, q: 'With `lo = 0, mid = 3, hi = 6` on `[4, 5, 6, 7, 0, 1, 2]`, which half is sorted?', o: ['Left half `4, 5, 6, 7`', 'Right half `7, 0, 1, 2`', 'Neither half'], a: 0, why: '`nums[0] = 4 <= nums[3] = 7`, so there is no rotation drop inside `0..3`.' },
    { at: 3, q: 'Why does the check use `nums[lo] <= target < nums[mid]` instead of just `target < nums[mid]`?', o: ['A target smaller than `nums[lo]` could be wrapped into the right half', 'To skip index 0', 'To prefer the left half'], a: 0, why: 'Here `target = 0 < 7`, yet 0 sits in the rotated right half because `0 < nums[0] = 4`.' },
  ],
  want: '4',
  more: [
    [[[4, 5, 6, 7, 0, 1, 2], 3], '-1'],
    [[[4, 5, 6, 7, 0, 1, 2], 6], '2'],
    [[[3, 1], 1], '1'],
  ],
  build: {
    in: () => [[4, 5, 6, 7, 0, 1, 2], 0],
    lines: [
      [3, 'Keep searching while `[lo, hi]` is non-empty.', 'Loop starts with `lo` and `hi`.'],
      [7, 'Test whether the left half `lo..mid` is sorted.', 'Left half sortedness is detected.'],
      [8, 'Inside the sorted left half, is `target` in `[nums[lo], nums[mid])`?', 'Now choose left or right when left is sorted.'],
      [13, 'In the `else` branch the right half is sorted. Is `target` inside it?', 'Right half checked as well.'],
      [14, 'Move `lo` right when `target` is inside the sorted right half.', 'Every rotation case eliminates half the bars.'],
    ],
    traps: [
      [7, 'if (nums[lo] < nums[mid]) {', 'if nums[lo] < nums[mid]:', 'Fails when `lo == mid` (a 2-element range like `[3, 1]`), treating the single-element left half as unsorted.'],
      [8, 'if (target < nums[mid])', 'if target < nums[mid]:', 'Forgets the lower bound `nums[lo] <= target`, wrongly going left for `target = 0`.'],
    ],
    view: { bars: ['nums'], ptr: { nums: ['lo', 'mid', 'hi'] }, win: ['nums', (v) => [v.lo, v.hi]] },
  },
  run(t) {
    const a = [4, 5, 6, 7, 0, 1, 2], target = 0;
    let lo = 0, hi = a.length - 1;
    t('The rotation drop', 'The bars climb 4 → 7, drop sharply to 0, then climb 0 → 2. Searching for 0.', 2, arr('nums', a, { bars: true, ptr: { lo, hi }, win: [lo, hi] }), vars({ target }));
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (a[mid] === target) {
        t(`Found at index ${mid}`, `nums[${mid}] = ${a[mid]} matches ${target}!`, 6, arr('nums', a, { bars: true, ptr: { lo, mid, hi }, hi: { [mid]: 'ok' } }), vars({ target, mid }));
        return;
      }
      if (a[lo] <= a[mid]) {
        const goLeft = a[lo] <= target && target < a[mid];
        t(`Left half sorted (${a[lo]}..${a[mid]})`, `${target} is ${goLeft ? 'inside' : 'outside'} [${a[lo]}, ${a[mid]}). Go ${goLeft ? 'left' : 'right'}.`, goLeft ? 9 : 11, arr('nums', a, { bars: true, ptr: { lo, mid, hi }, win: [lo, hi], hi: { ...rng(lo, mid, 'on'), ...(goLeft ? rng(mid, hi, 'dim') : rng(lo, mid, 'dim')) } }), vars({ target, mid }));
        if (goLeft) hi = mid - 1; else lo = mid + 1;
      } else {
        const goRight = a[mid] < target && target <= a[hi];
        t(`Right half sorted (${a[mid]}..${a[hi]})`, `${target} is ${goRight ? 'inside' : 'outside'} (${a[mid]}, ${a[hi]}]. Go ${goRight ? 'right' : 'left'}.`, goRight ? 14 : 16, arr('nums', a, { bars: true, ptr: { lo, mid, hi }, win: [lo, hi], hi: { ...rng(mid, hi, 'on'), ...(goRight ? rng(lo, mid, 'dim') : rng(mid, hi, 'dim')) } }), vars({ target, mid }));
        if (goRight) lo = mid + 1; else hi = mid - 1;
      }
    }
    t('Not found', 'Return -1.', 17, arr('nums', a, { bars: true }), vars({ target, ans: -1 }));
  },
});

addA2Z({
  n: 81, slug: 'search-in-rotated-sorted-array-ii', title: 'Search in Rotated Sorted Array II', topic: BS, diff: 'Medium',
  ask: 'Same as rotated search, except duplicates are allowed. Return True if target exists, else False.',
  input: 'nums = [1, 0, 1, 1, 1], target = 0',
  idea: 'When `nums[lo] == nums[mid] == nums[hi]`, duplicates hide which half contains the drop. Shrink both ends by 1; otherwise one half is guaranteed sorted just like before.',
  time: 'O(log n) avg, O(n) worst', space: 'O(1)',
  code: `
def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return True
        if nums[lo] == nums[mid] and nums[mid] == nums[hi]:
            lo += 1
            hi -= 1
            continue
        if nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return False`,
  java: `
boolean search(int[] nums, int target) { //@1
    int lo = 0, hi = nums.length - 1; //@2
    while (lo <= hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        if (nums[mid] == target) //@5
            return true; //@6
        if (nums[lo] == nums[mid] && nums[mid] == nums[hi]) { //@7
            lo++; //@8
            hi--; //@9
            continue; //@10
        }
        if (nums[lo] <= nums[mid]) { //@11
            if (nums[lo] <= target && target < nums[mid]) //@12
                hi = mid - 1; //@13
            else //@14
                lo = mid + 1; //@15
        } else { //@16
            if (nums[mid] < target && target <= nums[hi]) //@17
                lo = mid + 1; //@18
            else //@19
                hi = mid - 1; //@20
        }
    }
    return false; //@21
}`,
  easy: [
    [6, 'If `nums[mid]` matches `target`, return True immediately.'],
    [10, 'When `lo`, `mid`, and `hi` all show the same height, we cannot tell which side is sorted—peel off both ends.'],
    [15, 'Otherwise, if the left half is sorted, check whether `target` sits in `[nums[lo], nums[mid])`.'],
    [20, 'Else the right half is sorted; check whether `target` sits in `(nums[mid], nums[hi]]`.'],
  ],
  quiz: [
    { at: 2, q: 'Why can `nums[lo] == nums[mid] == nums[hi]` hide the rotation drop?', o: ['Duplicate values look identical on both sides, so either half could hold the drop', 'It means the array has no target', 'The array must be reversed'], a: 0, why: 'For example `[1, 0, 1, 1, 1]` and `[1, 1, 1, 0, 1]` both have `lo=mid=hi=1`.' },
    { at: 3, q: 'After `lo += 1; hi -= 1`, why is it safe to discard `nums[lo]` and `nums[hi]`?', o: ['We already checked `nums[mid] != target`, and both ends equal `nums[mid]`', 'Duplicates can never be the target', 'Because the array length is odd'], a: 0, why: 'If `target` equaled either end, it would have equaled `nums[mid]` and already returned True.' },
  ],
  want: 'True',
  more: [
    [[[2, 5, 6, 0, 0, 1, 2], 3], 'False'],
    [[[2, 5, 6, 0, 0, 1, 2], 0], 'True'],
    [[[3, 1], 1], 'True'],
    [[[1, 1, 1, 1], 2], 'False'],
  ],
  build: {
    in: () => [[1, 0, 1, 1, 1], 0],
    lines: [
      [3, 'Keep searching while the window still holds items.', 'Loop runs on `[lo, hi]`.'],
      [7, 'Detect the ambiguous duplicate case where all three values match.', 'We spot ambiguity; now shrink.'],
      [8, 'Discard the left duplicate.', 'Left shrunk; now choose the sorted half.'],
      [11, 'Check whether the left half is sorted.', 'Left or right half drops cleanly.'],
      [12, 'Inside the sorted left half, test whether `target` sits in `[nums[lo], nums[mid])`.', 'Every case narrows safely.'],
    ],
    traps: [
      [7, 'if (nums[lo] == nums[mid]) {', 'if nums[lo] == nums[mid]:', 'Shrinking both ends when only `lo` and `mid` match discards `nums[hi]` even if it holds `target` (like `[3, 1], target = 1`).'],
      [11, 'if (nums[lo] < nums[mid]) {', 'if nums[lo] < nums[mid]:', 'Breaks when `lo == mid` on a 2-element slice like `[3, 1]`, treating the single-element left half as unsorted.'],
    ],
    view: { bars: ['nums'], ptr: { nums: ['lo', 'mid', 'hi'] }, win: ['nums', (v) => [v.lo, v.hi]] },
  },
  run(t) {
    const a = [1, 0, 1, 1, 1], target = 0;
    let lo = 0, hi = a.length - 1;
    t('Duplicates at both ends', 'Look at lo, mid, and hi: all three are 1, hiding which side has the 0.', 2, arr('nums', a, { bars: true, ptr: { lo, hi }, win: [lo, hi] }), vars({ target }));
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (a[mid] === target) {
        t(`Found at index ${mid}`, `nums[${mid}] = ${a[mid]} equals ${target}. Return True.`, 6, arr('nums', a, { bars: true, ptr: { lo, mid, hi }, hi: { [mid]: 'ok' } }), vars({ target, ans: 'True' }));
        return;
      }
      if (a[lo] === a[mid] && a[mid] === a[hi]) {
        t('Ambiguous ends', `lo, mid, hi all hold ${a[mid]}. Shrink both ends by 1.`, 8, arr('nums', a, { bars: true, ptr: { lo, mid, hi }, win: [lo, hi], hi: { [lo]: 'bad', [mid]: 'on', [hi]: 'bad' } }), vars({ target, lo, hi }));
        lo++; hi--;
        continue;
      }
      if (a[lo] <= a[mid]) {
        const goLeft = a[lo] <= target && target < a[mid];
        t(`Left half sorted (${a[lo]}..${a[mid]})`, `${target} is ${goLeft ? 'inside' : 'outside'} [${a[lo]}, ${a[mid]}). Go ${goLeft ? 'left' : 'right'}.`, goLeft ? 13 : 15, arr('nums', a, { bars: true, ptr: { lo, mid, hi }, win: [lo, hi], hi: goLeft ? rng(mid, hi, 'dim') : rng(lo, mid, 'dim') }), vars({ target, mid }));
        if (goLeft) hi = mid - 1; else lo = mid + 1;
      } else {
        const goRight = a[mid] < target && target <= a[hi];
        t(`Right half sorted (${a[mid]}..${a[hi]})`, `${target} is ${goRight ? 'inside' : 'outside'} (${a[mid]}, ${a[hi]}]. Go ${goRight ? 'right' : 'left'}.`, goRight ? 18 : 20, arr('nums', a, { bars: true, ptr: { lo, mid, hi }, win: [lo, hi], hi: goRight ? rng(lo, mid, 'dim') : rng(mid, hi, 'dim') }), vars({ target, mid }));
        if (goRight) lo = mid + 1; else hi = mid - 1;
      }
    }
    t('Not found', 'Return False.', 21, arr('nums', a, { bars: true }), vars({ target, ans: 'False' }));
  },
});

addA2Z({
  n: 153, slug: 'find-minimum-in-rotated-sorted-array', title: 'Find minimum in Rotated Sorted Array', topic: BS, diff: 'Medium',
  ask: 'A sorted array of distinct integers was rotated at some pivot. Return the minimum element.',
  input: 'nums = [4, 5, 6, 7, 0, 1, 2]',
  idea: 'Compare `nums[mid]` with `nums[hi]`. If `nums[mid] > nums[hi]`, the rotation drop lies strictly to the right; otherwise the minimum is at `mid` or to the left.',
  time: 'O(log n)', space: 'O(1)',
  code: `
def findMin(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1
        else:
            hi = mid
    return nums[lo]`,
  java: `
int findMin(int[] nums) { //@1
    int lo = 0, hi = nums.length - 1; //@2
    while (lo < hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        if (nums[mid] > nums[hi]) //@5
            lo = mid + 1; //@6
        else //@7
            hi = mid; //@8
    }
    return nums[lo]; //@9
}`,
  easy: [
    [2, 'Start with `lo` at 0 and `hi` at the last index.'],
    [6, 'If the middle bar is taller than the right end, the drop must be strictly to the right of `mid`.'],
    [8, 'Otherwise the right half is rising cleanly, so the minimum is at `mid` or further left.'],
    [9, 'When `lo == hi`, return `nums[lo]`.'],
  ],
  quiz: [
    { at: 2, q: 'With `nums[mid] = 7` and `nums[hi] = 2`, why can `mid` safely be discarded?', o: ['Because `7 > 2`, so 7 cannot be the minimum', 'Because `mid` is odd', 'Because the array is strictly decreasing'], a: 0, why: 'A smaller value already sits to the right at `hi`.' },
    { at: 3, q: 'When `nums[mid] <= nums[hi]`, why set `hi = mid` instead of `hi = mid - 1`?', o: ['`mid` itself could be the minimum right at the bottom of the drop', 'To keep the window even', 'Otherwise `lo` becomes negative'], a: 0, why: 'Throwing away `mid` loses the answer whenever `mid` lands on the pivot.' },
  ],
  want: '0',
  more: [
    [[[3, 4, 5, 1, 2]], '1'],
    [[[3, 1, 2]], '1'],
    [[[11, 13, 15, 17]], '11'],
  ],
  build: {
    in: () => [[4, 5, 6, 7, 0, 1, 2]],
    lines: [
      [2, 'Cover the entire array from `0` to `len(nums) - 1`.', 'Bounds ready.'],
      [3, 'Loop while more than one bar remains.', 'Loop waits for the narrowing logic.'],
      [4, 'Pick the middle bar.', 'Now compare it with `nums[hi]`.'],
      [6, 'If `nums[mid] > nums[hi]`, the drop is strictly to the right.', 'Higher than right moves `lo` past `mid`.'],
      [8, 'Otherwise `mid` itself may be the lowest bar.', 'Range squeezes right onto the rotation drop.'],
    ],
    traps: [
      [6, 'if (nums[mid] < nums[hi]) lo = mid + 1;', 'if nums[mid] < nums[hi]: lo = mid + 1', 'Walks into the sorted upper slope instead of toward the drop.'],
      [8, 'hi = mid - 1;', 'hi = mid - 1', 'Discards `mid`, losing the answer whenever `mid` lands on the minimum (like index 4).'],
    ],
    view: { bars: ['nums'], ptr: { nums: ['lo', 'mid', 'hi'] }, win: ['nums', (v) => [v.lo, v.hi]] },
  },
  run(t) {
    const a = [4, 5, 6, 7, 0, 1, 2];
    let lo = 0, hi = a.length - 1;
    t('Spot the cliff', 'The bars climb 4..7, drop to 0, and climb 0..2. We want the bottom of the drop.', 2, arr('nums', a, { bars: true, ptr: { lo, hi }, win: [lo, hi] }));
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      const dropRight = a[mid] > a[hi];
      t(`Compare mid (${a[mid]}) vs hi (${a[hi]})`, dropRight ? `${a[mid]} > ${a[hi]}: the drop lies strictly right of ${mid}. Set lo = ${mid + 1}.` : `${a[mid]} <= ${a[hi]}: right side rises cleanly. Minimum is at ${mid} or left; set hi = ${mid}.`, dropRight ? 6 : 8, arr('nums', a, { bars: true, ptr: { lo, mid, hi }, win: [lo, hi], hi: { [mid]: 'on', [hi]: dropRight ? 'ok' : 'dim', ...(dropRight ? rng(lo, mid, 'dim') : rng(mid + 1, hi, 'dim')) } }));
      if (dropRight) lo = mid + 1; else hi = mid;
    }
    t(`Minimum is ${a[lo]}`, `lo == hi == ${lo}. The lowest bar is ${a[lo]}.`, 9, arr('nums', a, { bars: true, ptr: { lo }, hi: { [lo]: 'ok' } }), vars({ ans: a[lo] }));
  },
});

addA2Z({
  n: 540, slug: 'single-element-in-a-sorted-array', title: 'Single element in a Sorted Array', topic: BS, diff: 'Medium',
  ask: 'Every element in a sorted array appears exactly twice, except one that appears once. Find that single element in O(log n).',
  input: 'nums = [1, 1, 2, 3, 3, 4, 4, 8, 8]',
  idea: 'Before the single element, every pair starts at an even index (`nums[2k] == nums[2k + 1]`). After it, pairs shift to odd starts. Snap `mid` to even and check its right neighbour.',
  time: 'O(log n)', space: 'O(1)',
  code: `
def singleNonDuplicate(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if mid % 2 == 1:
            mid -= 1
        if nums[mid] == nums[mid + 1]:
            lo = mid + 2
        else:
            hi = mid
    return nums[lo]`,
  java: `
int singleNonDuplicate(int[] nums) { //@1
    int lo = 0, hi = nums.length - 1; //@2
    while (lo < hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        if (mid % 2 == 1) //@5
            mid--; //@6
        if (nums[mid] == nums[mid + 1]) //@7
            lo = mid + 2; //@8
        else //@9
            hi = mid; //@10
    }
    return nums[lo]; //@11
}`,
  easy: [
    [6, 'Always align `mid` to an even index so it sits at the start of a normal pair.'],
    [8, 'If `nums[mid] == nums[mid + 1]`, pairing is still intact up through `mid + 1`—jump to `mid + 2`.'],
    [10, 'Otherwise the parity already broke at or before `mid`, so set `hi = mid`.'],
    [11, 'When `lo == hi`, `nums[lo]` is the loner.'],
  ],
  quiz: [
    { at: 2, q: 'Before the single element, pairs start at which indexes?', o: ['Even indexes (0, 2, 4, ...)', 'Odd indexes (1, 3, 5, ...)', 'Prime indexes'], a: 0, why: 'Each pair takes 2 slots, keeping starts even until the single element shifts everything by 1.' },
    { at: 3, q: 'When `nums[mid] == nums[mid + 1]` (with `mid` even), why jump to `mid + 2`?', o: ['Both `mid` and `mid + 1` belong to the same complete pair', 'To keep `lo` odd', 'To skip the single element'], a: 0, why: 'Neither element of a complete pair can be the unique value.' },
  ],
  want: '2',
  more: [
    [[[3, 3, 7, 7, 10, 11, 11]], '10'],
    [[[1, 2, 2]], '1'],
  ],
  build: {
    in: () => [[1, 1, 2, 3, 3, 4, 4, 8, 8]],
    lines: [
      [3, 'Keep searching until `lo` and `hi` meet on the single item.', 'Loop waits for pair alignment.'],
      [5, 'Snap `mid` to an even index if it landed on an odd one.', 'Alignment ready.'],
      [6, 'Step `mid` back by 1 to make it even.', '`mid` now always points at a pair start.'],
      [8, 'When the pair matches, skip both slots (`mid + 2`).', 'Intact pairs move `lo` past both items.'],
      [10, 'When the pair breaks, the loner is at `mid` or left.', 'Binary search lands straight on the single element.'],
    ],
    traps: [
      [6, 'mid++;', 'mid += 1', 'Rounding up to an even index can push `mid` to `hi` and inspect out of bounds or miss the left side.'],
      [8, 'lo = mid + 1;', 'lo = mid + 1', 'Moves `lo` onto the second half of the pair (`mid + 1`), breaking the even-index invariant.'],
    ],
    view: { ptr: { nums: ['lo', 'mid', 'hi'] }, win: ['nums', (v) => [v.lo, v.hi]] },
  },
  run(t) {
    const a = [1, 1, 2, 3, 3, 4, 4, 8, 8];
    let lo = 0, hi = a.length - 1;
    t('Broken pair parity', 'Normal pairs start at even indices (0, 2, 4...). The single element shifts every later pair to odd starts.', 2, arr('nums', a, { ptr: { lo, hi }, win: [lo, hi] }));
    while (lo < hi) {
      let mid = (lo + hi) >> 1;
      if (mid % 2 === 1) mid--;
      const match = a[mid] === a[mid + 1];
      t(`Even mid = ${mid}`, match ? `Pair (${a[mid]}, ${a[mid + 1]}) matches! Shift is further right: set lo = ${mid + 2}.` : `nums[${mid}] = ${a[mid]} != nums[${mid + 1}] = ${a[mid + 1]}. Parity already broke! Set hi = ${mid}.`, match ? 8 : 10, arr('nums', a, { ptr: { lo, mid, hi }, win: [lo, hi], hi: { [mid]: match ? 'ok' : 'bad', [mid + 1]: match ? 'ok' : 'bad' } }));
      if (match) lo = mid + 2; else hi = mid;
    }
    t(`Single element: ${a[lo]}`, `lo == hi == ${lo}. Only ${a[lo]} has no partner.`, 11, arr('nums', a, { ptr: { lo }, hi: { [lo]: 'ok' } }), vars({ ans: a[lo] }));
  },
});

addA2Z({
  n: 1482, slug: 'minimum-number-of-days-to-make-m-bouquets', title: 'Minimum days to make M bouquets', topic: BS, diff: 'Medium',
  ask: 'Each flower i blooms on `bloomDay[i]`. Return the earliest day when you can pick `m` bouquets of `k` adjacent bloomed flowers, or -1 if impossible.',
  input: 'bloomDay = [1, 10, 2, 9, 3, 8, 4], m = 2, k = 2',
  idea: 'More days only cause more flowers to bloom, never fewer. Binary search the day between `min(bloomDay)` and `max(bloomDay)` and greedily count adjacent bouquets.',
  time: 'O(n log max)', space: 'O(1)',
  code: `
def minDays(bloomDay, m, k):
    if m * k > len(bloomDay):
        return -1
    lo, hi = min(bloomDay), max(bloomDay)
    while lo < hi:
        mid = (lo + hi) // 2
        bouquets = 0
        run = 0
        for d in bloomDay:
            if d <= mid:
                run += 1
                if run == k:
                    bouquets += 1
                    run = 0
            else:
                run = 0
        if bouquets >= m:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
  java: `
int minDays(int[] bloomDay, int m, int k) { //@1
    if ((long) m * k > bloomDay.length) //@2
        return -1; //@3
    int lo = bloomDay[0], hi = bloomDay[0]; //@4
    for (int d : bloomDay) { //@4
        lo = Math.min(lo, d); //@4
        hi = Math.max(hi, d); //@4
    }
    while (lo < hi) { //@5
        int mid = lo + (hi - lo) / 2; //@6
        int bouquets = 0, run = 0; //@7,8
        for (int d : bloomDay) { //@9
            if (d <= mid) { //@10
                run++; //@11
                if (run == k) { //@12
                    bouquets++; //@13
                    run = 0; //@14
                }
            } else { //@15
                run = 0; //@16
            }
        }
        if (bouquets >= m) //@17
            hi = mid; //@18
        else //@19
            lo = mid + 1; //@20
    }
    return lo; //@21
}`,
  easy: [
    [3, 'If we need more flowers (`m * k`) than exist in the garden, return -1 immediately.'],
    [6, 'Binary search the candidate day `mid` between the earliest and latest bloom.'],
    [16, 'Walk the row counting consecutive bloomed flowers; every `k` in a row completes one bouquet and resets `run`.'],
    [20, 'If we made at least `m` bouquets, try an earlier day (`hi = mid`); otherwise wait longer (`lo = mid + 1`).'],
  ],
  quiz: [
    { at: 2, q: 'Why does binary search work on the day number?', o: ['Feasibility is monotonic: once day D works, every day > D also works', 'Because `bloomDay` is sorted', 'To minimize `k`'], a: 0, why: 'Bloomed flowers stay bloomed forever, so days split cleanly into "too early" and "enough".' },
    { at: 4, q: 'Why reset `run = 0` when `d > mid`?', o: ['Bouquets require adjacent bloomed flowers; an unbloomed plot breaks the streak', 'To avoid overflow', 'Because `m` decreases'], a: 0, why: 'You cannot skip across a bare soil plot when picking `k` in a row.' },
  ],
  want: '9',
  more: [
    [[[1, 10, 3, 10, 2], 3, 1], '3'],
    [[[1, 10, 3, 10, 2], 3, 2], '-1'],
  ],
  build: {
    in: () => [[1, 10, 2, 9, 3, 8, 4], 2, 2],
    lines: [
      [2, 'Return -1 early when there are not enough flowers in total.', 'Impossible gardens rejected.'],
      [11, 'Count each bloomed flower into the current adjacent streak.', 'Streak grows on bloomed plots.'],
      [13, 'When the streak hits `k`, add a bouquet (and reset `run`).', 'Bouquets are counted correctly.'],
      [16, 'Reset the streak on any unbloomed flower.', 'Adjacency rule enforced.'],
      [18, 'When `bouquets >= m`, keep `mid` and search for an earlier day.', 'Monotonic search finds the earliest working day.'],
    ],
    traps: [
      [16, 'run = run;', 'run = run', 'Without resetting `run` on unbloomed flowers, non-adjacent flowers merge into fake bouquets.'],
      [18, 'lo = mid + 1;', 'lo = mid + 1', 'When `mid` already yields enough bouquets, we must search earlier days, not later ones.'],
    ],
    view: { hide: ['d'] },
  },
  run(t) {
    const days = [1, 10, 2, 9, 3, 8, 4], m = 2, k = 2;
    let lo = Math.min(...days), hi = Math.max(...days);
    t('The garden', `Need m = ${m} bouquets of k = ${k} adjacent flowers. Search day between ${lo} and ${hi}.`, 4, arr('garden', days.map(() => 0), { skin: 'flower' }), arr('bloomDay', days), vars({ m, k, lo, hi }));
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      const bloomed = days.map((d) => (d <= mid ? 1 : 0));
      let bouquets = 0, run = 0;
      const picked = {};
      days.forEach((d, i) => {
        if (d <= mid) {
          run++;
          if (run === k) {
            bouquets++;
            for (let j = i - k + 1; j <= i; j++) picked[j] = 'ok';
            run = 0;
          }
        } else {
          run = 0;
        }
      });
      const ok = bouquets >= m;
      t(`Day ${mid}: ${bouquets} bouquet${bouquets === 1 ? '' : 's'}`, ok ? `Enough (${bouquets} >= ${m})! Try earlier by setting hi = ${mid}.` : `Only ${bouquets} < ${m}. Too early! Wait longer: set lo = ${mid + 1}.`, ok ? 18 : 20, arr('garden', bloomed, { skin: 'flower', hi: picked }), arr('bloomDay', days, { hi: picked }), vars({ mid, bouquets, m, lo, hi }));
      if (ok) hi = mid; else lo = mid + 1;
    }
    const finalB = days.map((d) => (d <= lo ? 1 : 0));
    const finalHi = {};
    let r = 0;
    days.forEach((d, i) => {
      if (d <= lo) {
        r++;
        if (r === k) {
          for (let j = i - k + 1; j <= i; j++) finalHi[j] = 'ok';
          r = 0;
        }
      } else r = 0;
    });
    t(`Earliest day: ${lo}`, `On day ${lo}, the garden blooms into ${m} adjacent bouquets of size ${k}.`, 21, arr('garden', finalB, { skin: 'flower', hi: finalHi }), arr('bloomDay', days, { hi: finalHi }), vars({ ans: lo }));
  },
});

addA2Z({
  n: 1283, slug: 'find-the-smallest-divisor-given-a-threshold', title: 'Find the smallest Divisor', topic: BS, diff: 'Medium',
  ask: 'Choose a positive integer divisor d so that the sum of ceil(num / d) over all elements is <= threshold. Return the smallest such d.',
  input: 'nums = [1, 2, 5, 9], threshold = 6',
  idea: 'A larger divisor never increases the rounded-up sum. Binary search `d` in `[1, max(nums)]` and keep the smallest divisor whose sum fits inside `threshold`.',
  time: 'O(n log max)', space: 'O(1)',
  code: `
def smallestDivisor(nums, threshold):
    lo, hi = 1, max(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        total = sum(ceil(x / mid) for x in nums)
        if total <= threshold:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
  java: `
int smallestDivisor(int[] nums, int threshold) { //@1
    int lo = 1, hi = 0; //@2
    for (int x : nums) hi = Math.max(hi, x); //@2
    while (lo < hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        int total = 0; //@5
        for (int x : nums) total += (x + mid - 1) / mid; //@5
        if (total <= threshold) //@6
            hi = mid; //@7
        else //@8
            lo = mid + 1; //@9
    }
    return lo; //@10
}`,
  easy: [
    [2, 'The divisor lies between `1` and the largest number in `nums`.'],
    [5, 'For a candidate divisor `mid`, sum `ceil(x / mid)` across every element.'],
    [7, 'If the sum is within `threshold`, `mid` works—maybe an even smaller divisor does too.'],
    [9, 'If the sum exceeds `threshold`, `mid` is too small—move `lo` up to `mid + 1`.'],
  ],
  quiz: [
    { at: 2, q: 'Why does `ceil(x / mid)` differ from `x // mid`?', o: ['Any remainder rounds UP to the next whole integer', 'They are identical', '`x // mid` rounds up'], a: 0, why: 'For example `ceil(5 / 2) = 3`, whereas `5 // 2 = 2`.' },
    { at: 3, q: 'When `total <= threshold`, why set `hi = mid` instead of `lo = mid + 1`?', o: ['We want the SMALLEST valid divisor, so we search left', 'Because `total` must equal 0', 'To make `lo` exceed `hi`'], a: 0, why: 'Larger divisors always work; binary search squeezes down to the minimum.' },
  ],
  want: '5',
  more: [
    [[[44, 22, 33, 11, 1], 5], '44'],
    [[[2, 3, 5, 7, 11], 11], '3'],
  ],
  build: {
    in: () => [[1, 2, 5, 9], 6],
    lines: [
      [2, 'Smallest possible divisor is 1; largest useful is `max(nums)`.', 'Divisor search space ready.'],
      [4, 'Try the midpoint divisor `mid`.', 'Candidate divisor picked.'],
      [5, 'Sum `ceil(x / mid)` for every number.', 'Total computed; now compare to `threshold`.'],
      [7, 'If `total <= threshold`, keep `mid` and try smaller divisors.', 'Valid divisors shrink `hi`.'],
      [9, 'Otherwise `mid` is too small, so push `lo` past `mid`.', 'Binary search converges on the smallest divisor.'],
    ],
    traps: [
      [5, 'for (int x : nums) total += x / mid;', 'total = sum(x // mid for x in nums)', 'Floor division forgets to round up remainders, undercounting the sum.'],
      [7, 'lo = mid + 1;', 'lo = mid + 1', 'Searches for a larger divisor instead of the smallest one that fits.'],
    ],
    view: { hide: ['x'] },
  },
  run(t) {
    const a = [1, 2, 5, 9], threshold = 6;
    let lo = 1, hi = Math.max(...a);
    t('Search space 1..9', `Find the smallest divisor d with sum(ceil(x / d)) <= ${threshold}.`, 2, arr('nums', a), vars({ threshold, lo, hi }));
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      const parts = a.map((x) => Math.ceil(x / mid));
      const total = parts.reduce((s, v) => s + v, 0);
      const ok = total <= threshold;
      t(`Try divisor d = ${mid}`, `${parts.join(' + ')} = ${total}. ${ok ? `<= ${threshold}, so ${mid} works! Try smaller: hi = ${mid}.` : `> ${threshold}, too big! Need larger d: lo = ${mid + 1}.`}`, ok ? 7 : 9, arr('nums', a), arr('ceil(x/d)', parts, { hi: ok ? rng(0, a.length - 1, 'ok') : rng(0, a.length - 1, 'bad') }), vars({ mid, total, threshold, lo, hi }));
      if (ok) hi = mid; else lo = mid + 1;
    }
    const finalP = a.map((x) => Math.ceil(x / lo));
    t(`Smallest divisor: ${lo}`, `${finalP.join(' + ')} = ${finalP.reduce((s, v) => s + v, 0)} <= ${threshold}.`, 10, arr('nums', a), arr('ceil(x/d)', finalP, { hi: rng(0, a.length - 1, 'ok') }), vars({ ans: lo }));
  },
});

addA2Z({
  n: 1011, slug: 'capacity-to-ship-packages-within-d-days', title: 'Capacity to Ship Packages within D Days', topic: BS, diff: 'Medium',
  ask: 'Packages must be shipped in order within `days` days. Return the minimum ship weight capacity needed.',
  input: 'weights = [3, 2, 2, 4, 1, 4], days = 3',
  idea: 'Capacity must be at least `max(weights)` (to carry the heaviest box) and at most `sum(weights)` (all in one day). Binary search capacity and greedily pack each day.',
  time: 'O(n log sum)', space: 'O(1)',
  code: `
def shipWithinDays(weights, days):
    lo, hi = max(weights), sum(weights)
    while lo < hi:
        mid = (lo + hi) // 2
        need = 1
        load = 0
        for w in weights:
            if load + w > mid:
                need += 1
                load = 0
            load += w
        if need <= days:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
  java: `
int shipWithinDays(int[] weights, int days) { //@1
    int lo = 0, hi = 0; //@2
    for (int w : weights) { //@2
        lo = Math.max(lo, w); //@2
        hi += w; //@2
    }
    while (lo < hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        int need = 1, load = 0; //@5,6
        for (int w : weights) { //@7
            if (load + w > mid) { //@8
                need++; //@9
                load = 0; //@10
            }
            load += w; //@11
        }
        if (need <= days) //@12
            hi = mid; //@13
        else //@14
            lo = mid + 1; //@15
    }
    return lo; //@16
}`,
  easy: [
    [2, 'A ship must fit the heaviest single package (`lo`) and never needs more than total weight (`hi`).'],
    [11, 'Simulate packing boxes in order: start a new day whenever adding the next box would exceed `mid`.'],
    [13, 'If the trip finishes in `<= days`, `mid` works—search for a smaller capacity.'],
    [15, 'Otherwise we ran out of days, so raise `lo` to `mid + 1`.'],
  ],
  quiz: [
    { at: 2, q: 'Why does `need` start at 1 instead of 0?', o: ['Because the very first package already ships on day 1', 'To leave a spare day', 'Because arrays start at 1'], a: 0, why: 'Each overflow increments `need` for the next day, so day 1 must be counted up front.' },
    { at: 3, q: 'Why must `lo` start at `max(weights)` instead of 1?', o: ['Packages cannot be split, so no ship smaller than the heaviest box can carry it', 'To save one iteration only', 'Because `sum` could be negative'], a: 0, why: 'If `mid < w`, resetting `load = 0` still leaves `load + w > mid`.' },
  ],
  want: '6',
  more: [
    [[[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5], '15'],
    [[[1, 2, 3, 1, 1], 4], '3'],
  ],
  build: {
    in: () => [[3, 2, 2, 4, 1, 4], 3],
    lines: [
      [2, 'Bound capacity between `max(weights)` and `sum(weights)`.', 'Capacity range established.'],
      [8, 'Start a new day when adding `w` would overload the ship.', 'Overflow check in place.'],
      [11, 'Load the current package onto today’s ship.', 'Daily greedy packing complete.'],
      [13, 'If `need <= days`, try a smaller capacity (`hi = mid`).', 'Feasible capacities shrink `hi`.'],
      [15, 'If too many days were needed, raise `lo` to `mid + 1`.', 'Search lands on the tightest valid capacity.'],
    ],
    traps: [
      [2, 'int lo = 1, hi = sum;', 'lo, hi = 1, sum(weights)', 'A capacity below `max(weights)` cannot even hold the heaviest box on an empty ship.'],
      [13, 'hi = mid - 1;', 'hi = mid - 1', 'Discards `mid` even when it is the exact minimum working capacity.'],
    ],
    view: { hide: ['w'] },
  },
  run(t) {
    const wt = [3, 2, 2, 4, 1, 4], days = 3;
    let lo = Math.max(...wt), hi = wt.reduce((s, v) => s + v, 0);
    t('Capacity bounds', `Heaviest box is ${lo}, total weight is ${hi}. Pack in order within ${days} days.`, 2, arr('weights', wt), vars({ days, lo, hi }));
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      let need = 1, load = 0;
      const dayOf = [];
      wt.forEach((w) => {
        if (load + w > mid) { need++; load = 0; }
        load += w;
        dayOf.push(`D${need}`);
      });
      const ok = need <= days;
      t(`Try capacity ${mid}: ${need} days`, ok ? `Fits in ${days} days! Try smaller: hi = ${mid}.` : `Takes ${need} > ${days} days. Need bigger ship: lo = ${mid + 1}.`, ok ? 13 : 15, arr('weights', wt, { hi: ok ? rng(0, wt.length - 1, 'ok') : rng(0, wt.length - 1, 'bad') }), arr('day', dayOf), vars({ mid, need, days, lo, hi }));
      if (ok) hi = mid; else lo = mid + 1;
    }
    let d = 1, l = 0;
    const finalDay = wt.map((w) => { if (l + w > lo) { d++; l = 0; } l += w; return `D${d}`; });
    t(`Minimum capacity: ${lo}`, `With capacity ${lo}, all packages ship in exactly ${d} days.`, 16, arr('weights', wt, { hi: rng(0, wt.length - 1, 'ok') }), arr('day', finalDay), vars({ ans: lo }));
  },
});

addA2Z({
  n: 1539, slug: 'kth-missing-positive-number', title: 'Kth Missing Positive Number', topic: BS, diff: 'Easy',
  ask: 'Given a strictly increasing array of positive integers and k, return the kth missing positive integer.',
  input: 'nums = [2, 3, 4, 7, 11], k = 5',
  idea: 'If nothing were missing, index `mid` would hold `mid + 1`. So `nums[mid] - (mid + 1)` counts exactly how many positive numbers are missing before `nums[mid]`.',
  time: 'O(log n)', space: 'O(1)',
  code: `
def findKthPositive(nums, k):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] - (mid + 1) < k:
            lo = mid + 1
        else:
            hi = mid
    return lo + k`,
  java: `
int findKthPositive(int[] nums, int k) { //@1
    int lo = 0, hi = nums.length; //@2
    while (lo < hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        if (nums[mid] - (mid + 1) < k) //@5
            lo = mid + 1; //@6
        else //@7
            hi = mid; //@8
    }
    return lo + k; //@9
}`,
  easy: [
    [2, 'Search the first index where at least `k` positive numbers are missing.'],
    [6, 'Before `nums[mid]`, exactly `nums[mid] - (mid + 1)` integers are missing. If fewer than `k`, look right.'],
    [8, 'Otherwise at least `k` are already missing by `mid`, so pull `hi` left to `mid`.'],
    [9, 'After `lo` present numbers plus `k` missing ones, the answer is simply `lo + k`.'],
  ],
  quiz: [
    { at: 2, q: 'How many positive numbers are missing before `nums[3] = 7` in `[2, 3, 4, 7, 11]`?', o: ['3 (the numbers 1, 5, 6)', '4', '7'], a: 0, why: '`7 - (3 + 1) = 3`.' },
    { at: 3, q: 'Why does `return lo + k` work even if the kth missing number lies before `nums[0]`?', o: ['Then `lo = 0`, so `0 + k = k`', 'It does not', 'Because `k` is negative'], a: 0, why: 'When `nums = [5, 6, 7]` and `k = 2`, `lo` stops at `0`, returning `2`.' },
  ],
  want: '9',
  more: [
    [[[1, 2, 3, 4], 2], '6'],
    [[[2, 3, 4, 7, 11], 4], '8'],
    [[[5, 6, 7], 2], '2'],
  ],
  build: {
    in: () => [[2, 3, 4, 7, 11], 5],
    lines: [
      [2, 'Allow `lo` to reach `len(nums)` when the answer lies past the end.', 'Search bounds ready.'],
      [3, 'Narrow down to the first index with >= `k` missing.', 'Loop runs over candidate indices.'],
      [5, 'Count missing positives before `mid`: `nums[mid] - (mid + 1)`.', 'Now move `lo` or `hi`.'],
      [6, 'If fewer than `k` are missing, move `lo` right past `mid`.', 'Right side checked when too few are missing.'],
      [8, 'Otherwise keep `mid` inside `[lo, hi]`.', 'Final answer is `lo + k`.'],
    ],
    traps: [
      [5, 'if (nums[mid] - mid < k)', 'if nums[mid] - mid < k:', 'Off by one: forgets the +1 because positives start at 1, not 0.'],
      [2, 'int lo = 0, hi = nums.length - 1;', 'lo, hi = 0, len(nums) - 1', 'Cannot place the kth missing integer after the last element (e.g. `[1,2,3,4], k=2`).'],
    ],
    view: { ptr: { nums: ['lo', 'mid', 'hi'] }, win: ['nums', (v) => [v.lo, Math.min(v.hi, 4)]] },
  },
  run(t) {
    const a = [2, 3, 4, 7, 11], k = 5;
    const miss = a.map((x, i) => x - (i + 1));
    let lo = 0, hi = a.length;
    t('Missing counts', 'Each index tells us how many positives are missing before it: nums[i] − (i + 1).', 2, arr('nums', a), arr('missing', miss), vars({ k, lo, hi }));
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      const fewer = miss[mid] < k;
      t(`Index ${mid}: ${miss[mid]} missing`, fewer ? `${miss[mid]} < ${k}. Not enough missing yet! Set lo = ${mid + 1}.` : `${miss[mid]} >= ${k}. Answer is before nums[${mid}]! Set hi = ${mid}.`, fewer ? 6 : 8, arr('nums', a, { ptr: { lo, mid } }), arr('missing', miss, { hi: { [mid]: fewer ? 'bad' : 'ok' } }), vars({ k, lo, hi }));
      if (fewer) lo = mid + 1; else hi = mid;
    }
    t(`Answer = ${lo} + ${k} = ${lo + k}`, `${lo} array numbers sit before the ${k}th missing positive, so it is ${lo + k}.`, 9, arr('nums', a, { hi: lo > 0 ? rng(0, lo - 1, 'ok') : {} }), arr('missing', miss), vars({ lo, k, ans: lo + k }));
  },
});

addA2Z({
  n: 410, slug: 'split-array-largest-sum', title: 'Split array - Largest Sum', topic: BS, diff: 'Hard',
  ask: 'Split `nums` into `k` non-empty contiguous subarrays so that the largest subarray sum is minimized. Return that sum.',
  input: 'nums = [7, 2, 5, 10, 8], k = 2',
  idea: 'Same binary-search-on-answer pattern as Ship Packages: search the maximum allowed subarray sum between `max(nums)` and `sum(nums)`, greedily starting a new group on overflow.',
  time: 'O(n log sum)', space: 'O(1)',
  code: `
def splitArray(nums, k):
    lo, hi = max(nums), sum(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        groups = 1
        cur = 0
        for x in nums:
            if cur + x > mid:
                groups += 1
                cur = 0
            cur += x
        if groups <= k:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
  java: `
int splitArray(int[] nums, int k) { //@1
    int lo = 0, hi = 0; //@2
    for (int x : nums) { //@2
        lo = Math.max(lo, x); //@2
        hi += x; //@2
    }
    while (lo < hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        int groups = 1, cur = 0; //@5,6
        for (int x : nums) { //@7
            if (cur + x > mid) { //@8
                groups++; //@9
                cur = 0; //@10
            }
            cur += x; //@11
        }
        if (groups <= k) //@12
            hi = mid; //@13
        else //@14
            lo = mid + 1; //@15
    }
    return lo; //@16
}`,
  easy: [
    [2, 'Any cap must be at least `max(nums)` and at most `sum(nums)`.'],
    [11, 'Pack elements left-to-right; whenever adding `x` exceeds `mid`, cut a new subarray.'],
    [13, 'If we needed `<= k` subarrays, `mid` works—try a tighter cap (`hi = mid`).'],
    [15, 'If too many subarrays were needed, raise the cap (`lo = mid + 1`).'],
  ],
  quiz: [
    { at: 2, q: 'Why does using fewer than `k` subarrays still count as feasible?', o: ['Any larger group can always be split further without raising the max sum', 'It does not count', 'Because `k` is a lower bound'], a: 0, why: 'Splitting an existing subarray can only reduce or preserve the maximum sum.' },
    { at: 3, q: 'What problem in this chapter has the exact same algorithm?', o: ['Capacity to Ship Packages within D Days', 'Single Element in a Sorted Array', 'Search Insert Position'], a: 0, why: 'Subarrays correspond to days, and cap `mid` corresponds to ship capacity.' },
  ],
  want: '18',
  more: [
    [[[1, 2, 3, 4, 5], 2], '9'],
    [[[1, 4, 4], 3], '4'],
  ],
  build: {
    in: () => [[7, 2, 5, 10, 8], 2],
    lines: [
      [2, 'Cap lies between the largest element and total sum.', 'Bounds ready.'],
      [8, 'Start a new subarray when adding `x` would exceed `mid`.', 'Cut decision ready.'],
      [11, 'Add `x` to the current subarray sum.', 'Greedy grouping complete.'],
      [13, 'If `groups <= k`, this cap works—try smaller.', 'Feasible caps pull `hi` down.'],
      [15, 'Otherwise the cap is too tight; push `lo` past `mid`.', 'Converges on the smallest possible largest sum.'],
    ],
    traps: [
      [8, 'if (cur + x >= mid) {', 'if cur + x >= mid:', 'Cuts early when a subarray hits the exact allowed cap `mid`, creating extra groups.'],
      [13, 'hi = mid - 1;', 'hi = mid - 1', 'Discards `mid` even when it is the exact smallest feasible maximum sum.'],
    ],
    view: { hide: ['x'] },
  },
  run(t) {
    const a = [7, 2, 5, 10, 8], k = 2;
    let lo = Math.max(...a), hi = a.reduce((s, v) => s + v, 0);
    t('Cap bounds', `Split into k = ${k} contiguous groups. Cap lies in [${lo}, ${hi}].`, 2, arr('nums', a), vars({ k, lo, hi }));
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      let groups = 1, cur = 0;
      const gTag = a.map((x) => {
        if (cur + x > mid) { groups++; cur = 0; }
        cur += x;
        return `G${groups}`;
      });
      const ok = groups <= k;
      t(`Cap ${mid}: ${groups} groups`, ok ? `<= ${k} groups! Try a tighter cap: hi = ${mid}.` : `Need ${groups} > ${k} groups. Too tight! Set lo = ${mid + 1}.`, ok ? 13 : 15, arr('nums', a, { hi: ok ? rng(0, a.length - 1, 'ok') : rng(0, a.length - 1, 'bad') }), arr('group', gTag), vars({ mid, groups, k, lo, hi }));
      if (ok) hi = mid; else lo = mid + 1;
    }
    let g = 1, c = 0;
    const fTag = a.map((x) => { if (c + x > lo) { g++; c = 0; } c += x; return `G${g}`; });
    t(`Minimized max sum: ${lo}`, 'Split into [7, 2, 5] (sum 14) and [10, 8] (sum 18).', 16, arr('nums', a, { hi: rng(0, a.length - 1, 'ok') }), arr('group', fTag), vars({ ans: lo }));
  },
});

addA2Z({
  n: 774, slug: 'minimize-max-distance-to-gas-station', title: 'Minimize Max Distance to Gas Station', topic: BS, diff: 'Hard',
  ask: 'Existing gas stations sit at sorted positions on a highway. Add `k` new stations anywhere to minimize the largest gap between adjacent stations.',
  input: 'stations = [1, 2, 3, 4, 5], k = 4',
  idea: 'Binary search the maximum gap `mid` over real numbers. A gap of length `d` needs `int(d / mid)` new stations inside it to break it into pieces at most `mid` wide.',
  time: 'O(n log(range / eps))', space: 'O(1)',
  code: `
def minmaxGasDist(stations, k):
    lo, hi = 0.0, float(stations[-1] - stations[0])
    for _ in range(25):
        mid = (lo + hi) / 2
        need = 0
        for i in range(1, len(stations)):
            need += int((stations[i] - stations[i - 1]) / mid)
        if need <= k:
            hi = mid
        else:
            lo = mid
    return round(hi, 2)`,
  java: `
double minmaxGasDist(int[] stations, int k) { //@1
    double lo = 0.0, hi = stations[stations.length - 1] - stations[0]; //@2
    for (int step = 0; step < 25; step++) { //@3
        double mid = (lo + hi) / 2.0; //@4
        int need = 0; //@5
        for (int i = 1; i < stations.length; i++) //@6
            need += (int) ((stations[i] - stations[i - 1]) / mid); //@7
        if (need <= k) //@8
            hi = mid; //@9
        else //@10
            lo = mid; //@11
    }
    return Math.round(hi * 100.0) / 100.0; //@12
}`,
  easy: [
    [2, 'Search the maximum allowed gap between `0` and the full highway length.'],
    [7, 'For each existing gap, divide by `mid` and truncate to count how many new pumps must go inside it.'],
    [9, 'If total new pumps needed is `<= k`, `mid` works—shrink `hi` to try an even tighter max gap.'],
    [11, 'Otherwise `mid` is too tight—raise `lo` up to `mid`.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we use a fixed number of iterations (or a tolerance) instead of `lo < hi`?', o: ['Because `lo` and `hi` are real numbers that halve forever without becoming equal integers', 'To avoid using `mid`', 'Because `k` is real'], a: 0, why: 'Continuous binary search stops when the interval is narrower than the required precision.' },
    { at: 3, q: 'To split a gap of length 1.0 into pieces <= 0.4, how many new stations are needed?', o: ['2 stations (making 3 pieces of ~0.33)', '1 station', '3 stations'], a: 0, why: '`int(1.0 / 0.4) = 2` stations cut the gap into 3 equal thirds.' },
  ],
  want: '0.5',
  more: [
    [[[1, 4, 7], 2], '1.5'],
    [[[0, 10], 1], '5'],
    [[[0, 10], 3], '2.5'],
  ],
  build: {
    in: () => [[1, 2, 3, 4, 5], 4],
    lines: [
      [3, 'Repeat enough halvings to pin down the real-valued answer.', 'Precision loop ready.'],
      [4, 'Test the midpoint distance `mid`.', 'Candidate max gap chosen.'],
      [7, 'Count how many new pumps each gap needs to stay <= `mid`.', 'Total pumps counted.'],
      [9, 'When `need <= k`, shrink `hi` to `mid`.', 'Feasible gaps pull `hi` down.'],
      [11, 'When `need > k`, raise `lo` to `mid`.', 'Interval halves onto the exact optimal gap.'],
    ],
    traps: [
      [7, 'need += (int) (stations[i] - stations[i - 1]);', 'need += int(stations[i] - stations[i - 1])', 'Forgets to divide by `mid`, ignoring the candidate gap completely.'],
      [9, 'lo = mid;', 'lo = mid', 'Moves the wrong bound when `mid` is already feasible, pushing the gap up instead of down.'],
    ],
    view: { skin: { stations: 'gas' }, hide: ['i', '_'] },
  },
  run(t) {
    const st = [1, 2, 3, 4, 5], k = 4;
    const gaps = [1, 1, 1, 1];
    let lo = 0, hi = st[st.length - 1] - st[0];
    t('Highway gaps', `Stations at [${st.join(', ')}] leave gaps of [${gaps.join(', ')}]. Place k = ${k} new pumps to shrink the largest gap.`, 2, arr('stations', st, { skin: 'gas' }), arr('gaps', gaps, { skin: 'gas' }), vars({ k, lo, hi }));
    for (let step = 0; step < 5; step++) {
      const mid = (lo + hi) / 2;
      const adds = gaps.map((g) => Math.floor(g / mid));
      const need = adds.reduce((s, v) => s + v, 0);
      const ok = need <= k;
      t(`Try max gap = ${mid.toFixed(2)}`, `Need ${adds.join(' + ')} = ${need} new pumps. ${ok ? `<= ${k}: works! Set hi = ${mid.toFixed(2)}.` : `> ${k}: too tight! Set lo = ${mid.toFixed(2)}.`}`, ok ? 9 : 11, arr('gaps', gaps, { skin: 'gas', hi: ok ? rng(0, 3, 'ok') : rng(0, 3, 'bad') }), arr('pumps added', adds), vars({ mid: mid.toFixed(2), need, k, lo: lo.toFixed(2), hi: hi.toFixed(2) }));
      if (ok) hi = mid; else lo = mid;
    }
    t('Converges to 0.50', 'Adding 1 pump in the middle of each gap splits every 1.0 gap into two 0.50 halves.', 12, arr('after adding', [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5], { skin: 'gas', hi: rng(0, 7, 'ok') }), vars({ ans: 0.5 }));
  },
});

addA2Z({
  n: 4, slug: 'median-of-two-sorted-arrays', title: 'Median of 2 sorted arrays', topic: BS, diff: 'Hard',
  ask: 'Given two sorted arrays `a` and `b`, return the median of the merged sorted array in O(log min(m, n)) time.',
  input: 'a = [1, 3, 8, 9, 15], b = [7, 11, 18, 19, 21, 25]',
  idea: 'Binary search where to cut the shorter array so the combined left half holds `(m + n + 1) // 2` elements. A cut is valid when `l1 <= r2` and `l2 <= r1`.',
  time: 'O(log min(m, n))', space: 'O(1)',
  code: `
def findMedianSortedArrays(a, b):
    if len(a) > len(b):
        a, b = b, a
    m, n = len(a), len(b)
    half = (m + n + 1) // 2
    lo, hi = 0, m
    while lo <= hi:
        i = (lo + hi) // 2
        j = half - i
        l1 = a[i - 1] if i > 0 else -inf
        r1 = a[i] if i < m else inf
        l2 = b[j - 1] if j > 0 else -inf
        r2 = b[j] if j < n else inf
        if l1 <= r2 and l2 <= r1:
            if (m + n) % 2 == 1:
                return max(l1, l2)
            return (max(l1, l2) + min(r1, r2)) / 2
        if l1 > r2:
            hi = i - 1
        else:
            lo = i + 1`,
  java: `
double findMedianSortedArrays(int[] a, int[] b) { //@1
    if (a.length > b.length) //@2
        return findMedianSortedArrays(b, a); //@3
    int m = a.length, n = b.length; //@4
    int half = (m + n + 1) / 2; //@5
    int lo = 0, hi = m; //@6
    while (lo <= hi) { //@7
        int i = (lo + hi) / 2; //@8
        int j = half - i; //@9
        int l1 = i > 0 ? a[i - 1] : Integer.MIN_VALUE; //@10
        int r1 = i < m ? a[i] : Integer.MAX_VALUE; //@11
        int l2 = j > 0 ? b[j - 1] : Integer.MIN_VALUE; //@12
        int r2 = j < n ? b[j] : Integer.MAX_VALUE; //@13
        if (l1 <= r2 && l2 <= r1) { //@14
            if ((m + n) % 2 == 1) //@15
                return Math.max(l1, l2); //@16
            return (Math.max(l1, l2) + Math.min(r1, r2)) / 2.0; //@17
        }
        if (l1 > r2) //@18
            hi = i - 1; //@19
        else //@20
            lo = i + 1; //@21
    }
    return 0.0;
}`,
  easy: [
    [5, 'Always search the shorter array `a`. Cutting `i` items from `a` forces `j = half - i` items from `b`.'],
    [13, 'Read the four border values (`l1, r1` and `l2, r2`), using `-∞` and `+∞` when a cut hits an edge.'],
    [17, 'When `l1 <= r2` and `l2 <= r1`, every left element is <= every right element—read the median right off the borders.'],
    [21, 'If `l1 > r2`, we took too many from `a` (`hi = i - 1`); otherwise take more (`lo = i + 1`).'],
  ],
  quiz: [
    { at: 2, q: 'Why do we swap so that `len(a) <= len(b)`?', o: ['To ensure `j = half - i` never goes negative or past `len(b)` (and minimize runtime)', 'Because the larger array has no median', 'To sort `a`'], a: 0, why: 'Searching the shorter array keeps both indices inside bounds and shrinks the log factor.' },
    { at: 3, q: 'When `l2 = 19 > r1 = 8`, which way should the cut `i` in `a` move?', o: ['Right (`lo = i + 1`) to take larger values from `a` and fewer from `b`', 'Left (`hi = i - 1`)', 'Stop and return 8'], a: 0, why: 'Taking more from `a` shrinks `j`, lowering `l2` and raising `r1` until they stop crossing.' },
  ],
  want: '11',
  more: [
    [[[1, 3], [2]], '2'],
    [[[1, 2], [3, 4]], '2.5'],
  ],
  build: {
    in: () => [[1, 3, 8, 9, 15], [7, 11, 18, 19, 21, 25]],
    lines: [
      [5, 'How many total elements belong in the left half?', '`half` computed; now binary search `i`.'],
      [9, 'If `a` contributes `i` items to the left half, how many must `b` contribute?', 'Both cuts `i` and `j` move together.'],
      [14, 'When is the partition valid across both arrays?', 'Valid cuts now check parity for the median.'],
      [16, 'For odd total length, the median is the largest item in the left half.', 'Odd case solved; now handle even lengths.'],
      [17, 'For even total length, average the two border items.', 'Both odd and even medians work.'],
    ],
    traps: [
      [14, 'if (l1 <= r1 && l2 <= r2) {', 'if l1 <= r1 and l2 <= r2:', 'Each array is already sorted! You must cross-compare `l1 <= r2` and `l2 <= r1`.'],
      [17, 'return (Math.max(l1, l2) + Math.min(r1, r2));', 'return max(l1, l2) + min(r1, r2)', 'Forgets to divide by 2 when averaging the two middle elements.'],
    ],
    view: { ptr: { a: ['i'], b: ['j'] } },
  },
  run(t) {
    const a = [1, 3, 8, 9, 15], b = [7, 11, 18, 19, 21, 25];
    const m = a.length, n = b.length, half = (m + n + 1) >> 1;
    let lo = 0, hi = m;
    t('Partition target', `Total ${m + n} items, so the left half holds ${half} items. Binary search the cut i in a.`, 5, arr('a', a), arr('b', b), vars({ half, lo, hi }));
    while (lo <= hi) {
      const i = (lo + hi) >> 1, j = half - i;
      const l1 = i > 0 ? a[i - 1] : -Infinity, r1 = i < m ? a[i] : Infinity;
      const l2 = j > 0 ? b[j - 1] : -Infinity, r2 = j < n ? b[j] : Infinity;
      const ok = l1 <= r2 && l2 <= r1;
      const hiA = {}, hiB = {};
      if (i > 0) hiA[i - 1] = ok ? 'ok' : l1 > r2 ? 'bad' : 'on';
      if (i < m) hiA[i] = ok ? 'ok' : l2 > r1 ? 'bad' : 'dim';
      if (j > 0) hiB[j - 1] = ok ? 'ok' : l2 > r1 ? 'bad' : 'on';
      if (j < n) hiB[j] = ok ? 'ok' : l1 > r2 ? 'bad' : 'dim';
      if (ok) {
        const med = Math.max(l1, l2);
        t(`Valid cut: i = ${i}, j = ${j}`, `l1=${l1} <= r2=${r2} and l2=${l2} <= r1=${r1}. Odd total, so median = max(${l1}, ${l2}) = ${med}.`, 16, arr('a', a, { hi: hiA, ptr: { i } }), arr('b', b, { hi: hiB, ptr: { j } }), vars({ l1, r1, l2, r2, ans: med }));
        return;
      }
      const tooRight = l1 > r2;
      t(`Cut i = ${i}, j = ${j} crosses`, tooRight ? `l1=${l1} > r2=${r2}. Move cut left: hi = ${i - 1}.` : `l2=${l2} > r1=${r1}. Move cut right: lo = ${i + 1}.`, tooRight ? 19 : 21, arr('a', a, { hi: hiA }), arr('b', b, { hi: hiB }), vars({ l1, r1, l2, r2, i, j }));
      if (tooRight) hi = i - 1; else lo = i + 1;
    }
  },
});

addA2Z({
  n: 74, slug: 'search-a-2d-matrix', title: 'Search in a 2 D matrix', topic: BS, diff: 'Medium',
  ask: 'Each row is sorted, and the first integer of each row is greater than the last of the previous row. Return True if target is in the matrix.',
  input: 'mat = [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], target = 16',
  idea: 'Treat the m × n matrix as one flattened sorted array of length m·n. Index `mid` maps back to row `mid // cols` and column `mid % cols`.',
  time: 'O(log(mn))', space: 'O(1)',
  code: `
def searchMatrix(mat, target):
    rows, cols = len(mat), len(mat[0])
    lo, hi = 0, rows * cols - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        val = mat[mid // cols][mid % cols]
        if val == target:
            return True
        elif val < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return False`,
  java: `
boolean searchMatrix(int[][] mat, int target) { //@1
    int rows = mat.length, cols = mat[0].length; //@2
    int lo = 0, hi = rows * cols - 1; //@3
    while (lo <= hi) { //@4
        int mid = lo + (hi - lo) / 2; //@5
        int val = mat[mid / cols][mid % cols]; //@6
        if (val == target) //@7
            return true; //@8
        else if (val < target) //@9
            lo = mid + 1; //@10
        else //@11
            hi = mid - 1; //@12
    }
    return false; //@13
}`,
  easy: [
    [3, 'Imagine all rows laid end-to-end as one sorted list from `0` to `rows * cols - 1`.'],
    [6, 'Turn flat index `mid` into `(row, col)` using integer division and remainder by `cols`.'],
    [12, 'Compare `val` to `target` and discard half the matrix just like ordinary binary search.'],
  ],
  quiz: [
    { at: 2, q: 'In a 3 × 4 matrix, which cell does flat index `mid = 5` map to?', o: ['Row 1, Col 1 (`5 // 4 = 1, 5 % 4 = 1`)', 'Row 1, Col 2', 'Row 2, Col 1'], a: 0, why: 'Always divide and mod by `cols` (number of columns), not `rows`.' },
    { at: 3, q: 'Why does standard 1D binary search work across the entire matrix?', o: ['Every row starts strictly above the previous row’s end, so the flattened order is fully sorted', 'Each column has equal sum', 'The matrix is square'], a: 0, why: 'Rows concatenate in ascending order with zero overlap.' },
  ],
  want: 'True',
  more: [
    [[[[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 13], 'False'],
    [[[[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 60], 'True'],
    [[[[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 20], 'True'],
  ],
  build: {
    in: () => [[[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 16],
    lines: [
      [3, 'Flattened index range from `0` to `rows * cols - 1`.', 'Search bounds cover every cell.'],
      [6, 'Convert `mid` to `(row, col)` and read `mat[row][col]`.', 'Middle cell decoded.'],
      [8, 'Return True when `val == target`.', 'Exact hits stop immediately.'],
      [10, 'When `val < target`, discard all smaller cells (`lo = mid + 1`).', 'Left half discarded.'],
      [12, 'When `val > target`, discard all larger cells (`hi = mid - 1`).', 'Full 2D binary search complete.'],
    ],
    traps: [
      [6, 'int val = mat[mid / rows][mid % rows];', 'val = mat[mid // rows][mid % rows]', 'Dividing by `rows` instead of `cols` reads the wrong cell whenever the matrix is not square.'],
      [3, 'int lo = 0, hi = rows + cols - 1;', 'lo, hi = 0, rows + cols - 1', 'Only covers the first few cells instead of all `rows * cols` cells.'],
    ],
    view: { grid: ['mat'] },
  },
  run(t) {
    const mat = [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], target = 16;
    const rows = mat.length, cols = mat[0].length;
    let lo = 0, hi = rows * cols - 1;
    t('Flattened 0..11', `Read the ${rows}×${cols} matrix as one sorted array of ${rows * cols} cells. Searching for ${target}.`, 3, grid('mat', mat), vars({ target, lo, hi }));
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      const r = Math.floor(mid / cols), c = mid % cols, val = mat[r][c];
      if (val === target) {
        t(`Found at (${r}, ${c})`, `mid = ${mid} → (${r}, ${c}) holds ${val} == ${target}. Return True.`, 8, grid('mat', mat, { hi: { [`${r},${c}`]: 'ok' } }), vars({ target, mid, r, c, ans: 'True' }));
        return;
      }
      const goRight = val < target;
      const hiMap = {};
      for (let idx = 0; idx < rows * cols; idx++) {
        const rr = Math.floor(idx / cols), cc = idx % cols;
        if (idx === mid) hiMap[`${rr},${cc}`] = 'bad';
        else if (goRight ? idx < mid : idx > mid) hiMap[`${rr},${cc}`] = 'dim';
      }
      t(`mid = ${mid} → (${r}, ${c}) = ${val}`, goRight ? `${val} < ${target}: drop indices <= ${mid}, set lo = ${mid + 1}.` : `${val} > ${target}: drop indices >= ${mid}, set hi = ${mid - 1}.`, goRight ? 10 : 12, grid('mat', mat, { hi: hiMap }), vars({ target, mid, r, c, lo, hi }));
      if (goRight) lo = mid + 1; else hi = mid - 1;
    }
    t('Not found', 'Return False.', 13, grid('mat', mat), vars({ target, ans: 'False' }));
  },
});

addA2Z({
  n: 240, slug: 'search-a-2d-matrix-ii', title: 'Search in a row and column wise sorted matrix', topic: BS, diff: 'Medium',
  ask: 'Each row rises left-to-right and each column rises top-to-bottom. Return True if `target` is in the matrix.',
  input: 'mat = [[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16], [10, 13, 14, 17]], target = 5',
  idea: 'Start at the top-right corner. Every comparison rules out an entire row (if too small, move down) or an entire column (if too large, move left).',
  time: 'O(m + n)', space: 'O(1)',
  code: `
def searchMatrix(mat, target):
    r, c = 0, len(mat[0]) - 1
    while r < len(mat) and c >= 0:
        if mat[r][c] == target:
            return True
        elif mat[r][c] > target:
            c -= 1
        else:
            r += 1
    return False`,
  java: `
boolean searchMatrix(int[][] mat, int target) { //@1
    int r = 0, c = mat[0].length - 1; //@2
    while (r < mat.length && c >= 0) { //@3
        if (mat[r][c] == target) //@4
            return true; //@5
        else if (mat[r][c] > target) //@6
            c--; //@7
        else //@8
            r++; //@9
    }
    return false; //@10
}`,
  easy: [
    [2, 'Stand at the top-right corner: everything below is larger, everything left is smaller.'],
    [7, 'If the cell is larger than `target`, step left (`c -= 1`) to discard that whole column.'],
    [9, 'If the cell is smaller than `target`, step down (`r += 1`) to discard that whole row.'],
    [10, 'Stepping off the bottom or left edge means `target` is not present.'],
  ],
  quiz: [
    { at: 1, q: 'Why NOT start at the top-left corner `(0, 0)`?', o: ['Both right and down are larger, so you cannot eliminate either direction', 'It is out of bounds', 'Values decrease to the right'], a: 0, why: 'Top-right (or bottom-left) puts smaller values on one axis and larger values on the other.' },
    { at: 2, q: 'At `(0, 3) = 11 > 5`, why is the entire column 3 eliminated?', o: ['Because every cell below 11 in column 3 is even larger than 11', 'Only 11 is eliminated', 'Columns are unsorted'], a: 0, why: 'Columns are sorted ascending from top to bottom.' },
  ],
  want: 'True',
  more: [
    [[[[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16], [10, 13, 14, 17]], 15], 'False'],
    [[[[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16], [10, 13, 14, 17]], 10], 'True'],
  ],
  build: {
    in: () => [[[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16], [10, 13, 14, 17]], 5],
    lines: [
      [2, 'Begin at the top-right corner `(0, cols - 1)`.', 'Starting corner ready.'],
      [3, 'Keep walking while inside the matrix bounds.', 'Loop guards both edges.'],
      [5, 'Return True when `mat[r][c] == target`.', 'Match exits immediately.'],
      [7, 'When too large, drop the column by moving left (`c -= 1`).', 'Too-large moves eliminate columns.'],
      [9, 'When too small, drop the row by moving down (`r += 1`).', 'Staircase search finishes in O(m + n).'],
    ],
    traps: [
      [2, 'int r = 0, c = 0;', 'r, c = 0, 0', 'Starting at top-left leaves no way to move left when the value is too large.'],
      [7, 'r++;', 'r += 1', 'Moves down into even larger numbers when the cell is already bigger than `target`.'],
    ],
    view: { grid: ['mat'] },
  },
  run(t) {
    const mat = [[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16], [10, 13, 14, 17]], target = 5;
    let r = 0, c = mat[0].length - 1;
    const dim = {};
    t('Start top-right', `From (0, ${c}) = ${mat[0][c]}, left is smaller and down is larger. Searching for ${target}.`, 2, grid('mat', mat, { hi: { [`${r},${c}`]: 'on' } }), vars({ target, r, c }));
    while (r < mat.length && c >= 0) {
      const val = mat[r][c];
      if (val === target) {
        t(`Found at (${r}, ${c})`, `mat[${r}][${c}] = ${val} equals ${target}! Return True.`, 5, grid('mat', mat, { hi: { ...dim, [`${r},${c}`]: 'ok' } }), vars({ target, r, c, ans: 'True' }));
        return;
      }
      if (val > target) {
        t(`${val} > ${target}: drop column ${c}`, `Everything below ${val} is larger too. Move left to column ${c - 1}.`, 7, grid('mat', mat, { hi: { ...dim, [`${r},${c}`]: 'bad' } }), vars({ target, r, c }));
        for (let i = r; i < mat.length; i++) dim[`${i},${c}`] = 'dim';
        c--;
      } else {
        t(`${val} < ${target}: drop row ${r}`, `Everything left of ${val} is smaller too. Move down to row ${r + 1}.`, 9, grid('mat', mat, { hi: { ...dim, [`${r},${c}`]: 'bad' } }), vars({ target, r, c }));
        for (let j = 0; j <= c; j++) dim[`${r},${j}`] = 'dim';
        r++;
      }
    }
    t('Not found', 'Walked off the matrix edge. Return False.', 10, grid('mat', mat, { hi: dim }), vars({ target, ans: 'False' }));
  },
});

addA2Z({
  n: 1901, slug: 'find-a-peak-element-ii', title: 'Find Peak Element (2D Matrix)', topic: BS, diff: 'Medium',
  ask: 'Return `[r, c]` of any cell strictly greater than its four orthogonal neighbours (outside counts as -1).',
  input: 'mat = [[1, 4, 3, 2], [2, 5, 8, 6], [3, 7, 9, 4]]',
  idea: 'Binary search over columns. In the middle column, find the tallest row `best`. If its left or right neighbour is taller, step toward that uphill column; otherwise `(best, mid)` is a 2D peak.',
  time: 'O(m log n)', space: 'O(1)',
  code: `
def findPeakGrid(mat):
    rows, cols = len(mat), len(mat[0])
    lo, hi = 0, cols - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        best = 0
        for r in range(rows):
            if mat[r][mid] > mat[best][mid]:
                best = r
        left = mat[best][mid - 1] if mid > 0 else -1
        right = mat[best][mid + 1] if mid < cols - 1 else -1
        if mat[best][mid] > left and mat[best][mid] > right:
            return [best, mid]
        elif right > mat[best][mid]:
            lo = mid + 1
        else:
            hi = mid - 1`,
  java: `
int[] findPeakGrid(int[][] mat) { //@1
    int rows = mat.length, cols = mat[0].length; //@2
    int lo = 0, hi = cols - 1; //@3
    while (lo <= hi) { //@4
        int mid = (lo + hi) / 2; //@5
        int best = 0; //@6
        for (int r = 0; r < rows; r++) //@7
            if (mat[r][mid] > mat[best][mid]) //@8
                best = r; //@9
        int left = mid > 0 ? mat[best][mid - 1] : -1; //@10
        int right = mid < cols - 1 ? mat[best][mid + 1] : -1; //@11
        if (mat[best][mid] > left && mat[best][mid] > right) //@12
            return new int[]{best, mid}; //@13
        else if (right > mat[best][mid]) //@14
            lo = mid + 1; //@15
        else //@16
            hi = mid - 1; //@17
    }
    return new int[]{-1, -1};
}`,
  easy: [
    [3, 'Binary search the columns from `0` to `cols - 1`.'],
    [9, 'Pick the middle column `mid` and scan down to find its largest cell `(best, mid)`.'],
    [13, 'Because it already beats its up and down neighbours, beating left and right makes it a 2D peak.'],
    [17, 'Otherwise walk into the side with the strictly larger neighbour.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we only compare `(best, mid)` against left and right, not up and down?', o: ['Because `best` is already the maximum of column `mid`', 'Up and down do not count', 'To save memory'], a: 0, why: 'No cell above or below in the same column can beat the column maximum.' },
    { at: 2, q: 'At `mid = 1`, column 1’s max is 7 at `(2, 1)`, while right is 9 at `(2, 2)`. Why can a peak surely be found in columns 2..3?', o: ['Walking uphill from 9 can never cross back down past 7 into the left side', 'Because 9 is in the bottom row', 'Because the matrix is sorted'], a: 0, why: 'Every column max to the right must eventually stop rising and form a peak.' },
  ],
  want: '[2, 2]',
  more: [
    [[[[10, 20, 15], [21, 30, 14], [7, 16, 32]]], '[1, 1]'],
    [[[[1, 4], [3, 2]]], '[1, 0]'],
  ],
  build: {
    in: () => [[[1, 4, 3, 2], [2, 5, 8, 6], [3, 7, 9, 4]]],
    lines: [
      [3, 'Binary search across the columns.', 'Column window ready.'],
      [8, 'Compare each row in column `mid` to find its maximum.', 'Scanning column `mid`.'],
      [9, 'Track the row index `best` of the column maximum.', '`best` holds the tallest cell in `mid`.'],
      [13, 'If it beats both `left` and `right`, return `[best, mid]`.', 'Peak returned when taller than all 4 neighbours.'],
      [15, 'If `right` is taller, step into the right half of columns.', 'Walks uphill to guarantee a peak.'],
    ],
    traps: [
      [8, 'if (mat[r][mid] < mat[best][mid])', 'if mat[r][mid] < mat[best][mid]:', 'Picks the column minimum instead of maximum, which cannot guarantee beating up/down neighbours.'],
      [15, 'hi = mid - 1;', 'hi = mid - 1', 'Walks away from the taller right neighbour instead of uphill toward a peak.'],
    ],
    view: { grid: ['mat'], hide: ['r'] },
  },
  run(t) {
    const mat = [[1, 4, 3, 2], [2, 5, 8, 6], [3, 7, 9, 4]];
    const rows = mat.length, cols = mat[0].length;
    let lo = 0, hi = cols - 1;
    t('Binary search columns', 'Instead of scanning every cell, halve the columns by following the uphill side of each column max.', 3, grid('mat', mat), vars({ lo, hi }));
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      let best = 0;
      for (let r = 0; r < rows; r++) if (mat[r][mid] > mat[best][mid]) best = r;
      const val = mat[best][mid];
      const left = mid > 0 ? mat[best][mid - 1] : -1;
      const right = mid < cols - 1 ? mat[best][mid + 1] : -1;
      const colHi = {};
      for (let r = 0; r < rows; r++) colHi[`${r},${mid}`] = 'on';
      colHi[`${best},${mid}`] = 'bad';
      if (val > left && val > right) {
        colHi[`${best},${mid}`] = 'ok';
        t(`2D Peak at (${best}, ${mid})`, `${val} beats up/down (column max), left (${left}), and right (${right})!`, 13, grid('mat', mat, { hi: colHi }), vars({ ans: `[${best}, ${mid}]` }));
        return;
      }
      const goRight = right > val;
      if (mid > 0) colHi[`${best},${mid - 1}`] = goRight ? 'dim' : 'ok';
      if (mid < cols - 1) colHi[`${best},${mid + 1}`] = goRight ? 'ok' : 'dim';
      t(`Col ${mid} max is ${val} at (${best}, ${mid})`, goRight ? `Right neighbour ${right} > ${val}. Walk uphill right: lo = ${mid + 1}.` : `Left neighbour ${left} > ${val}. Walk uphill left: hi = ${mid - 1}.`, goRight ? 15 : 17, grid('mat', mat, { hi: colHi }), vars({ mid, best, left, right }));
      if (goRight) lo = mid + 1; else hi = mid - 1;
    }
  },
});
