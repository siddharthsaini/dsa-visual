import { addA2Z } from './reg.js';
import { arr, vars, all, rng, map } from '../trace.js';

const T = 'Step 3 : Solve Problems on Arrays [Easy -> Medium -> Hard]';

// ---------- 1752 : Check if Array Is Sorted and Rotated ----------
addA2Z({
  n: 1752, slug: 'check-if-array-is-sorted-and-rotated', title: 'Check if the array is sorted', topic: T, diff: 'Easy',
  ask: 'Return true if the array was originally sorted in non-decreasing order and then rotated some number of positions (including zero).',
  input: 'nums = [3, 4, 5, 1, 2]',
  idea: 'Think of the array as a ring: compare each element with the next (wrapping the last back to the first). A sorted, rotated array can drop at most once.',
  time: 'O(n)', space: 'O(1)',
  code: `
def check(nums):
    drops = 0
    n = len(nums)
    for i in range(n):
        if nums[i] > nums[(i + 1) % n]:
            drops += 1
    return drops <= 1`,
  java: `
public boolean check(int[] nums) { //@1
    int drops = 0; //@2
    int n = nums.length; //@3
    for (int i = 0; i < n; i++) { //@4
        if (nums[i] > nums[(i + 1) % n]) { //@5
            drops++; //@6
        }
    }
    return drops <= 1; //@7
}`,
  easy: [
    [3, 'Start with zero drops and think of the list as a circle.'],
    [6, 'Compare every number with the one right after it (the last wraps around to the first). Count each step that goes down.'],
    [7, 'At most one drop means it is a sorted array that was rotated.'],
  ],
  quiz: [
    { at: 4, q: 'We compare nums[2] = 5 with nums[3] = 1. What happens to drops?', o: ['Stays 0', 'Becomes 1', 'Returns false immediately'], a: 1, why: 'One drop is allowed: that is the seam where the rotated tail meets the head.' },
    { at: 6, q: 'At the last index i = 4, which element do we compare nums[4] = 2 against?', o: ['Nothing — stop early', 'nums[0] = 3 via (i + 1) % n'], a: 1, why: 'The wrap-around edge catches cases like [2, 1, 3, 4] that look fine inside but break across the seam.' },
  ],
  want: 'True',
  more: [[[[1, 1, 1]], 'True'], [[[1, 2, 3]], 'True'], [[[2, 1, 3, 4]], 'False']],
  build: {
    in: () => [[3, 4, 5, 1, 2]],
    lines: [
      [2, 'We need a counter for how many times the sequence goes down.', 'The counter starts at zero, ready to track drops.'],
      [5, 'Compare each element with the next one in the circle (wrapping around with %).', 'We detect where the sequence drops, but do not record it yet.'],
      [6, 'When a step goes strictly down, count it.', 'Every drop around the ring is now counted.'],
      [7, 'How many drops are allowed for a sorted, rotated array?', 'Zero drops (already sorted) or one drop (rotated once) returns true.'],
    ],
    traps: [
      [5, 'if (nums[i] >= nums[(i + 1) % n]) {', 'if nums[i] >= nums[(i + 1) % n]:', 'Equal neighbours are not drops! Counting ties breaks arrays like [1, 1, 1].'],
      [7, 'return drops == 1;', 'return drops == 1', 'An already sorted array like [1, 2, 3] has 0 drops and is still valid.'],
    ],
  },
  run(t) {
    const a = [3, 4, 5, 1, 2], n = a.length;
    let drops = 0;
    t('View as a circle', 'A sorted array rotated any number of times has at most one downward step around the ring.', 2, arr('nums', a), vars({ drops, n }));
    for (let i = 0; i < n; i++) {
      const nxt = (i + 1) % n;
      const down = a[i] > a[nxt];
      if (down) {
        drops++;
        t(`Drop at ${i} → ${nxt}`, `${a[i]} > ${a[nxt]}: that is drop #${drops}. One drop is allowed — it is the rotation seam.`, 6, arr('nums', a, { ptr: { i, next: nxt }, hi: { [i]: 'bad', [nxt]: 'on' } }), vars({ i, next: nxt, drops }));
      } else {
        const wrap = i === n - 1 ? ' (wrapping back to index 0)' : '';
        t(`Step ${i} → ${nxt}`, `${a[i]} ≤ ${a[nxt]}${wrap}, so order holds here.`, 5, arr('nums', a, { ptr: { i, next: nxt }, hi: { [i]: 'ok', [nxt]: 'ok' } }), vars({ i, next: nxt, drops }));
      }
    }
    t('Valid rotation', `Total drops = ${drops} ≤ 1, so the array is sorted and rotated. Return True.`, 7, arr('nums', a, { hi: all(n, 'ok') }), vars({ drops, answer: 'True' }));
  },
});

// ---------- 26 : Remove Duplicates from Sorted Array ----------
addA2Z({
  n: 26, slug: 'remove-duplicates-from-sorted-array', title: 'Remove duplicates from Sorted array', topic: T, diff: 'Easy',
  ask: 'Remove duplicates from a sorted array in place so each unique value appears once at the front, and return the unique prefix.',
  input: 'nums = [0, 0, 1, 1, 1, 2, 2, 3]',
  idea: 'Because the array is sorted, duplicates always sit side by side. A read pointer scans every element; whenever a new value appears, copy it to the write pointer and advance.',
  time: 'O(n)', space: 'O(1)',
  code: `
def removeDuplicates(nums):
    w = 1
    for r in range(1, len(nums)):
        if nums[r] != nums[r - 1]:
            nums[w] = nums[r]
            w += 1
    return nums[:w]`,
  java: `
public int[] removeDuplicates(int[] nums) { //@1
    int w = 1; //@2
    for (int r = 1; r < nums.length; r++) { //@3
        if (nums[r] != nums[r - 1]) { //@4
            nums[w] = nums[r]; //@5
            w++; //@6
        }
    }
    return Arrays.copyOf(nums, w); //@7
}`,
  easy: [
    [2, 'Index 0 is always kept, so the next free write slot is w = 1.'],
    [6, 'Walk r from left to right. Whenever nums[r] differs from the previous value, write it at w and move w forward.'],
    [7, 'Everything before index w is unique and sorted.'],
  ],
  quiz: [
    { at: 2, q: 'nums[1] is 0, equal to nums[0]. What should happen?', o: ['Write it to w and advance w', 'Skip it and leave w at 1'], a: 1, why: 'We already have 0 at index 0, so we wait for a brand-new value.' },
    { at: 5, q: 'r sees 2 for the first time while w = 2. What goes into nums[2]?', o: ['2, and w becomes 3', '1, and w stays 2'], a: 0, why: 'Copy the new unique value into the next open slot at w, then advance w.' },
  ],
  want: '[0, 1, 2, 3]',
  more: [[[[1, 1, 2]], '[1, 2]'], [[[1, 2, 3]], '[1, 2, 3]']],
  build: {
    in: () => [[0, 0, 1, 1, 1, 2, 2, 3]],
    lines: [
      [2, 'The first element is always unique. Where should the next unique element be written?', 'The write pointer starts right after index 0.'],
      [4, 'How do we spot a brand-new value in a sorted array?', 'We detect new values, though we do not save them yet.'],
      [5, 'Copy the new unique value into the write slot.', 'New values land at w, though w does not move forward yet.'],
      [6, 'Move the write pointer forward for the next unique value.', 'All unique values pack tightly at the front.'],
    ],
    traps: [
      [4, 'if (nums[r] == nums[r - 1]) {', 'if nums[r] == nums[r - 1]:', 'That copies duplicates instead of skipping them!'],
      [2, 'int w = 0;', 'w = 0', 'Starting at 0 overwrites the first unique value, losing it from the front.'],
    ],
  },
  run(t) {
    const a = [0, 0, 1, 1, 1, 2, 2, 3];
    let w = 1;
    t('Keep the first item', 'Index 0 is automatically part of the unique prefix, so `w` starts at 1.', 2, arr('nums', a, { ptr: { w }, hi: { 0: 'ok' } }), vars({ w }));
    for (let r = 1; r < a.length; r++) {
      if (a[r] !== a[r - 1]) {
        const val = a[r];
        a[w] = val;
        t(`New value ${val} at r=${r}`, `${val} ≠ ${a[r - 1]}: copy ${val} to slot ${w} and advance \`w\`.`, 5, arr('nums', a, { ptr: { w, r }, hi: { ...rng(0, w - 1, 'ok'), [w]: 'on', [r]: 'on' } }), vars({ w: w + 1, r }));
        w++;
      } else {
        t(`Skip duplicate ${a[r]}`, `${a[r]} equals the element before it, so leave \`w\` where it is.`, 4, arr('nums', a, { ptr: { w, r }, hi: { ...rng(0, w - 1, 'ok'), [r]: 'dim' } }), vars({ w, r }));
      }
    }
    t('Unique prefix ready', `The first ${w} elements are unique: [${a.slice(0, w).join(', ')}].`, 7, arr('nums', a, { hi: { ...rng(0, w - 1, 'ok'), ...rng(w, a.length - 1, 'dim') }, win: [0, w - 1] }), vars({ w }));
  },
});

// ---------- 189 : Rotate Array ----------
addA2Z({
  n: 189, slug: 'rotate-array', title: 'Left Rotate an array by one place', topic: T, diff: 'Medium',
  ask: 'Rotate the array to the right by k steps in place (also works for left rotation by reversing in the opposite order).',
  input: 'nums = [1, 2, 3, 4, 5, 6, 7], k = 3',
  idea: 'Reverse the whole array, then reverse the first k elements, then reverse the remaining n − k elements. Three in-place flips do the entire rotation in O(1) extra space.',
  time: 'O(n)', space: 'O(1)',
  code: `
def rotate(nums, k):
    n = len(nums)
    k = k % n
    def rev(l, r):
        while l < r:
            nums[l], nums[r] = nums[r], nums[l]
            l += 1
            r -= 1
    rev(0, n - 1)
    rev(0, k - 1)
    rev(k, n - 1)
    return nums`,
  java: `
public int[] rotate(int[] nums, int k) { //@1
    int n = nums.length; //@2
    k = k % n; //@3
    rev(nums, 0, n - 1); //@9
    rev(nums, 0, k - 1); //@10
    rev(nums, k, n - 1); //@11
    return nums; //@12
}
private void rev(int[] nums, int l, int r) { //@4
    while (l < r) { //@5
        int tmp = nums[l]; nums[l] = nums[r]; nums[r] = tmp; //@6
        l++; //@7
        r--; //@8
    }
}`,
  easy: [
    [3, 'Wrap k around the array length with k % n so huge rotations shrink.'],
    [8, 'Write a tiny helper that reverses any slice by swapping from both ends inward.'],
    [12, 'Reverse the whole array, then reverse the first k items, then reverse the rest.'],
  ],
  quiz: [
    { at: 2, q: 'After reversing the whole array [1,2,3,4,5,6,7], which values are sitting in indices 0..2?', o: ['[1, 2, 3]', '[7, 6, 5]'], a: 1, why: 'The last k elements moved to the front, just backwards!' },
    { at: 4, q: 'Now [7, 6, 5] is at the front and [4, 3, 2, 1] is behind. What does reversing [0..2] do?', o: ['Restores [5, 6, 7] in the front', 'Undoes the whole rotation'], a: 0, why: 'Each chunk only needs its own internal order flipped back.' },
  ],
  want: '[5, 6, 7, 1, 2, 3, 4]',
  more: [[[[1, 2, 3], 4], '[3, 1, 2]']],
  build: {
    in: () => [[1, 2, 3, 4, 5, 6, 7], 3],
    lines: [
      [3, 'What if k is larger than the array length n?', 'k is now wrapped neatly into 0..n−1.'],
      [6, 'Inside the reverse loop, swap the two elements at l and r.', 'Our reverse helper now truly swaps pairs in place.'],
      [9, 'First flip: reverse the entire array so the tail moves to the front.', 'The last k items sit at the front, in reverse order.'],
      [10, 'Second flip: fix the order of the first k items.', 'The front k items are now in their final spots.'],
    ],
    traps: [
      [3, 'k = k;', 'k = k', 'If k > n (like k = 4 on length 3), reversing up to k − 1 goes out of bounds!'],
      [10, 'rev(nums, 0, k);', 'rev(0, k)', 'Off by one: index k belongs to the second half, not the first k items.'],
    ],
  },
  run(t) {
    const a = [1, 2, 3, 4, 5, 6, 7], n = a.length, k = 3;
    const rev = (l, r, label, line) => {
      const i0 = l, j0 = r;
      while (l < r) { [a[l], a[r]] = [a[r], a[l]]; l++; r--; }
      t(label, `Reversed slice [${i0}..${j0}] in place.`, line, arr('nums', a, { win: [i0, j0], hi: rng(i0, j0, 'on') }), vars({ k, l: i0, r: j0 }));
    };
    t('Start', `Rotate right by k = ${k}. Three reverses do it with no extra array.`, 3, arr('nums', a, { hi: rng(n - k, n - 1, 'on') }), vars({ n, k }));
    rev(0, n - 1, 'Flip 1: whole array', 9);
    t('Two reversed halves', 'The last 3 elements are now at the front — just backwards — and the rest follow backwards.', 9, arr('nums', a, { hi: { ...rng(0, k - 1, 'on'), ...rng(k, n - 1, 'dim') } }), vars({ k }));
    rev(0, k - 1, 'Flip 2: first k items', 10);
    rev(k, n - 1, 'Flip 3: remaining items', 11);
    t('Rotated!', `Result: [${a.join(', ')}].`, 12, arr('nums', a, { hi: all(n, 'ok') }), vars({ k }));
  },
});

// ---------- 268 : Missing Number ----------
addA2Z({
  n: 268, slug: 'missing-number', title: 'Find missing number in an array', topic: T, diff: 'Easy',
  ask: 'Given n distinct numbers taken from 0, 1, 2, ..., n, find the one number that is missing.',
  input: 'nums = [4, 0, 2, 1, 5]',
  idea: 'Gauss’s formula gives the exact sum of 0..n in one line. Subtract the sum of the numbers actually present and only the missing number remains.',
  time: 'O(n)', space: 'O(1)',
  code: `
def missingNumber(nums):
    n = len(nums)
    want = n * (n + 1) // 2
    got = 0
    for x in nums:
        got += x
    return want - got`,
  java: `
public int missingNumber(int[] nums) { //@1
    int n = nums.length; //@2
    int want = n * (n + 1) / 2; //@3
    int got = 0; //@4
    for (int x : nums) { //@5
        got += x; //@6
    }
    return want - got; //@7
}`,
  easy: [
    [3, 'Compute the total that 0..n should add up to: n × (n + 1) / 2.'],
    [6, 'Add up all the numbers we actually have in the array.'],
    [7, 'The difference between expected and actual is the missing number.'],
  ],
  quiz: [
    { at: 1, q: 'There are 5 elements in [4, 0, 2, 1, 5], covering 0..5. What should the full sum be?', o: ['10', '15', '20'], a: 1, why: '5 × 6 / 2 = 15.' },
    { at: 6, q: 'We added everything and got 12 while expecting 15. Which number is missing?', o: ['3', '2', '4'], a: 0, why: '15 − 12 = 3.' },
  ],
  want: '3',
  more: [[[[0, 1]], '2'], [[[3, 0, 1]], '2']],
  build: {
    in: () => [[4, 0, 2, 1, 5]],
    lines: [
      [3, 'Use Gauss’s formula for the sum of 0 through n.', 'Now we know what the complete set sums to.'],
      [6, 'Add each number in the array to our running total.', 'got now holds the actual sum of the array.'],
      [7, 'Compare the expected sum and the actual sum to reveal the missing value.', 'Subtracting got from want leaves exactly the missing number.'],
    ],
    traps: [
      [3, 'int want = n * (n - 1) / 2;', 'want = n * (n - 1) // 2', 'That sums 0..n−1 and leaves out n!'],
      [7, 'return got - want;', 'return got - want', 'Backwards subtraction gives the negative of the missing number.'],
    ],
  },
  run(t) {
    const a = [4, 0, 2, 1, 5], n = a.length, expected = (n * (n + 1)) / 2;
    let got = 0;
    t('Compute expected sum', `For n = ${n}, the full range 0..${n} adds up to ${n} × ${n + 1} / 2 = ${expected}.`, 3, arr('nums', a), vars({ n, want: expected, got }));
    for (let i = 0; i < n; i++) {
      got += a[i];
      t(`Add nums[${i}] = ${a[i]}`, `Running total \`got\` becomes ${got}. Still missing ${expected - got} to reach ${expected}.`, 6, arr('nums', a, { ptr: { i }, hi: { ...rng(0, i - 1, 'ok'), [i]: 'on' } }), vars({ want: expected, got, diff: expected - got }));
    }
    t('Missing number found', `${expected} − ${got} = ${expected - got}. That is the missing number.`, 7, arr('nums', a, { hi: all(n, 'ok') }), vars({ want: expected, got, missing: expected - got }));
  },
});

// ---------- 485 : Max Consecutive Ones ----------
addA2Z({
  n: 485, slug: 'max-consecutive-ones', title: 'Maximum Consecutive Ones', topic: T, diff: 'Easy',
  ask: 'Given a binary array of 0s and 1s, return the length of the longest run of consecutive 1s.',
  input: 'nums = [1, 1, 0, 1, 1, 1, 0, 1]',
  idea: 'Keep a streak counter `cur`. Each 1 grows the streak and updates `best`; each 0 resets the streak back to 0.',
  time: 'O(n)', space: 'O(1)',
  code: `
def findMaxConsecutiveOnes(nums):
    cur = 0
    best = 0
    for x in nums:
        if x == 1:
            cur += 1
            best = max(best, cur)
        else:
            cur = 0
    return best`,
  java: `
public int findMaxConsecutiveOnes(int[] nums) { //@1
    int cur = 0; //@2
    int best = 0; //@3
    for (int x : nums) { //@4
        if (x == 1) { //@5
            cur++; //@6
            best = Math.max(best, cur); //@7
        } else { //@8
            cur = 0; //@9
        }
    }
    return best; //@10
}`,
  easy: [
    [3, 'Start both the current streak and the best streak at 0.'],
    [7, 'When you see a 1, extend the streak and save it if it beats best.'],
    [9, 'When you see a 0, the streak breaks — reset cur to 0.'],
  ],
  quiz: [
    { at: 3, q: 'Index 2 is a 0 right after a streak of 2 ones. What happens to cur and best?', o: ['cur = 0, best = 2', 'cur = 0, best = 0'], a: 0, why: 'best remembers our record even after a 0 resets cur.' },
    { at: 7, q: 'After the streak of 3 ones breaks at index 6, index 7 is a 1. Will best change?', o: ['Yes, becomes 1', 'No, stays 3'], a: 1, why: 'max(3, 1) keeps the longer streak of 3.' },
  ],
  want: '3',
  more: [[[[1, 1, 0, 1, 1, 1]], '3'], [[[1, 0, 1, 1, 0, 1]], '2']],
  build: {
    in: () => [[1, 1, 0, 1, 1, 1, 0, 1]],
    lines: [
      [5, 'Check whether the current value extends a run of 1s.', 'Now we distinguish 1s from 0s.'],
      [6, 'Extend the current streak by 1.', 'The streak grows, though we do not record the best yet.'],
      [7, 'Save the streak if it is the longest we have seen.', 'best always holds the record run of 1s.'],
      [9, 'A 0 breaks the streak. What must happen to cur?', 'Every 0 cleanly resets cur back to 0.'],
    ],
    traps: [
      [9, 'cur--;', 'cur -= 1', 'A 0 breaks the run completely! Subtracting 1 keeps part of the old streak alive.'],
      [7, 'best = cur;', 'best = cur', 'Without max(), a shorter streak later overwrites the longer record.'],
    ],
  },
  run(t) {
    const a = [1, 1, 0, 1, 1, 1, 0, 1];
    let cur = 0, best = 0, start = 0;
    t('Track streak and best', '`cur` counts the live run of 1s; `best` remembers the record.', 3, arr('nums', a), vars({ cur, best }));
    for (let i = 0; i < a.length; i++) {
      if (a[i] === 1) {
        if (cur === 0) start = i;
        cur++;
        best = Math.max(best, cur);
        t(`Extend streak to ${cur}`, `nums[${i}] is 1, so the streak grows to ${cur}. Best so far: ${best}.`, 7, arr('nums', a, { ptr: { i }, win: [start, i], hi: rng(start, i, 'ok') }), vars({ cur, best }));
      } else {
        cur = 0;
        t(`Reset at index ${i}`, `nums[${i}] is 0 — streak broken. \`cur\` resets to 0 while \`best\` stays ${best}.`, 9, arr('nums', a, { ptr: { i }, hi: { [i]: 'bad' } }), vars({ cur, best }));
      }
    }
    t('Longest run is 3', `The longest streak of consecutive 1s is ${best} (indices 3..5).`, 10, arr('nums', a, { win: [3, 5], hi: rng(3, 5, 'ok') }), vars({ best }));
  },
});

// ---------- 1 : Two Sum ----------
addA2Z({
  n: 1, slug: 'two-sum', title: '2Sum Problem', topic: T, diff: 'Easy',
  ask: 'Return the indices of the two distinct numbers that add up to target.',
  input: 'nums = [2, 11, 7, 15], target = 9',
  idea: 'Remember every value we have passed in a hash map (value → index). For each new value x, look up its missing partner `target − x` in O(1).',
  time: 'O(n)', space: 'O(n)',
  code: `
def twoSum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        need = target - x
        if need in seen:
            return [seen[need], i]
        seen[x] = i
    return []`,
  java: `
public int[] twoSum(int[] nums, int target) { //@1
    Map<Integer, Integer> seen = new HashMap<>(); //@2
    for (int i = 0; i < nums.length; i++) { //@3
        int x = nums[i]; //@3
        int need = target - x; //@4
        if (seen.containsKey(need)) { //@5
            return new int[]{seen.get(need), i}; //@6
        }
        seen.put(x, i); //@7
    }
    return new int[]{}; //@8
}`,
  easy: [
    [2, 'Create an empty map that remembers each number and its index.'],
    [6, 'For each number x, check if target − x is already in the map. If so, return both indices.'],
    [7, 'Otherwise store x and its index, then keep scanning.'],
  ],
  quiz: [
    { at: 2, q: 'We are at index 0 with x = 2 and target = 9. What partner are we hoping to find?', o: ['11', '7', '2'], a: 1, why: '9 − 2 = 7.' },
    { at: 4, q: 'Now at index 2, x = 7, so need = 2. Why did we check the map BEFORE inserting 7?', o: ['To avoid pairing an element with itself', 'Hash maps cannot insert before reading'], a: 0, why: 'On target = 6 and x = 3, checking first guarantees we only match with an earlier index.' },
  ],
  want: '[0, 2]',
  more: [[[[3, 2, 4], 6], '[1, 2]'], [[[3, 3], 6], '[0, 1]']],
  build: {
    in: () => [[2, 11, 7, 15], 9],
    lines: [
      [4, 'If the current value is x, what missing value completes target?', 'Now we know the exact partner to look for.'],
      [5, 'Have we already seen that partner earlier in the array?', 'We check the map, ready to return once we find a match.'],
      [6, 'Return the earlier index first, then the current index.', 'Matching partners immediately return [seen[need], i].'],
      [7, 'No match yet: save the current number and its index for later.', 'Each visited element gets stored in seen for future lookups.'],
    ],
    traps: [
      [4, 'int need = target + x;', 'need = target + x', 'We want need + x == target, so subtract x instead of adding it.'],
      [6, 'return new int[]{i, seen.get(need)};', 'return [i, seen[need]]', 'Returns the pair backwards: current index first instead of the earlier index first.'],
    ],
  },
  run(t) {
    const a = [2, 11, 7, 15], target = 9, seen = new Map();
    t('Start with empty map', `Target is ${target}. We store value → index as we walk left to right.`, 2, arr('nums', a), map('seen', seen), vars({ target }));
    for (let i = 0; i < a.length; i++) {
      const x = a[i], need = target - x;
      if (seen.has(need)) {
        const j = seen.get(need);
        t(`Found partner ${need}!`, `At i = ${i}, x = ${x} needs ${need}, which is in \`seen\` at index ${j}. Return [${j}, ${i}].`, 6, arr('nums', a, { ptr: { j, i }, hi: { [j]: 'ok', [i]: 'ok' } }), map('seen', seen, { hi: { [need]: 'ok' } }), vars({ target, need }));
        return;
      }
      seen.set(x, i);
      t(`Store ${x} → ${i}`, `Need ${need} — not in \`seen\` yet. Save ${x} at index ${i} and move on.`, 7, arr('nums', a, { ptr: { i }, hi: { [i]: 'on' } }), map('seen', seen, { hi: { [x]: 'on' } }), vars({ target, need }));
    }
  },
});

// ---------- 75 : Sort Colors (Dutch National Flag) ----------
addA2Z({
  n: 75, slug: 'sort-colors', title: "Sort an array of 0's 1's and 2's", topic: T, diff: 'Medium',
  ask: 'Sort an array containing only 0, 1, and 2 in place in a single pass.',
  input: 'nums = [2, 0, 2, 1, 1, 0]',
  idea: 'Dutch National Flag: keep three pointers `l`, `m`, `r`. Everything before `l` is 0, between `l` and `m` is 1, and after `r` is 2. Inspect `nums[m]` until `m` crosses `r`.',
  time: 'O(n)', space: 'O(1)',
  code: `
def sortColors(nums):
    l = 0
    m = 0
    r = len(nums) - 1
    while m <= r:
        if nums[m] == 0:
            nums[l], nums[m] = nums[m], nums[l]
            l += 1
            m += 1
        elif nums[m] == 1:
            m += 1
        else:
            nums[m], nums[r] = nums[r], nums[m]
            r -= 1
    return nums`,
  java: `
public int[] sortColors(int[] nums) { //@1
    int l = 0; //@2
    int m = 0; //@3
    int r = nums.length - 1; //@4
    while (m <= r) { //@5
        if (nums[m] == 0) { //@6
            int tmp = nums[l]; nums[l] = nums[m]; nums[m] = tmp; //@7
            l++; //@8
            m++; //@9
        } else if (nums[m] == 1) { //@10
            m++; //@11
        } else { //@12
            int tmp = nums[m]; nums[m] = nums[r]; nums[r] = tmp; //@13
            r--; //@14
        }
    }
    return nums; //@15
}`,
  easy: [
    [4, 'Split the array into three zones using l (end of 0s), m (current), and r (start of 2s).'],
    [9, 'See a 0? Swap it left into the 0 zone and advance both l and m.'],
    [14, 'See a 1? Leave it and advance m. See a 2? Swap it right with r and shrink r — keep m here to inspect what came back!'],
  ],
  quiz: [
    { at: 2, q: 'nums[m] is 2 and we swap it with nums[r] = 0. Why do we NOT advance m?', o: ['Because the incoming value from r has not been inspected yet', 'Because m only moves for 2s'], a: 0, why: 'The value arriving from r could be 0, 1, or 2 — m must check it on the next round.' },
    { at: 4, q: 'Why does the loop condition use m <= r instead of m < r?', o: ['When m == r, that last element still has not been checked', 'Just to avoid an off-by-one crash'], a: 0, why: 'On [2, 0, 1], skipping m == r leaves the final element unsorted.' },
  ],
  want: '[0, 0, 1, 1, 2, 2]',
  more: [[[[2, 0, 1]], '[0, 1, 2]'], [[[1, 2, 0]], '[0, 1, 2]']],
  build: {
    in: () => [[2, 0, 2, 1, 1, 0]],
    lines: [
      [5, 'Keep sorting while there are still unchecked elements between m and r.', 'The loop processes every element including m == r.'],
      [7, 'When nums[m] is 0, swap it into the left 0 zone.', '0s now move to the front at index l.'],
      [11, 'When nums[m] is 1, it is already in the middle zone.', '1s stay in place and m moves on.'],
      [13, 'When nums[m] is 2, swap it to the right 2 zone.', '2s jump to index r at the back.'],
      [14, 'Shrink the right boundary after placing a 2 — keep m where it is.', 'The swapped-in element will be inspected next turn.'],
    ],
    traps: [
      [5, 'while (m < r) {', 'while m < r:', 'Stops before inspecting the element when m == r, failing inputs like [2, 0, 1].'],
      [14, 'm++; r--;', 'm += 1\nr -= 1', 'Advancing m after swapping with r skips inspecting the unknown element that just arrived!'],
    ],
  },
  run(t) {
    const a = [2, 0, 2, 1, 1, 0];
    let l = 0, m = 0, r = a.length - 1;
    const paint = (extra = {}) => {
      const hi = {};
      for (let i = 0; i < l; i++) hi[i] = 'ok';
      for (let i = r + 1; i < a.length; i++) hi[i] = 'bad';
      return { ...hi, ...extra };
    };
    t('Three pointers', '`0`s go left of `l`, `1`s sit in the middle, `2`s go right of `r`. Green = 0, red = 2.', 4, arr('nums', a, { ptr: { l, m, r } }), vars({ l, m, r }));
    while (m <= r) {
      if (a[m] === 0) {
        [a[l], a[m]] = [a[m], a[l]];
        t('Found 0 → swap left', `Swap nums[${m}] with nums[${l}], then advance both \`l\` and \`m\`.`, 7, arr('nums', a, { ptr: { l, m, r }, hi: paint({ [l]: 'ok', [m]: 'on' }) }), vars({ l: l + 1, m: m + 1, r }));
        l++; m++;
      } else if (a[m] === 1) {
        t('Found 1 → leave it', `1 already belongs in the middle zone. Just advance \`m\`.`, 11, arr('nums', a, { ptr: { l, m, r }, hi: paint({ [m]: 'on' }) }), vars({ l, m: m + 1, r }));
        m++;
      } else {
        [a[m], a[r]] = [a[r], a[m]];
        t('Found 2 → swap right', `Swap nums[${m}] with nums[${r}] and shrink \`r\`. Keep \`m\` here to inspect the new value!`, 13, arr('nums', a, { ptr: { l, m, r }, hi: paint({ [r]: 'bad', [m]: 'on' }) }), vars({ l, m, r: r - 1 }));
        r--;
      }
    }
    t('Sorted in one pass', 'All 0s, 1s, and 2s are grouped in order.', 15, arr('nums', a, { hi: paint(rng(l, r, 'on')) }), vars({ l, m, r }));
  },
});

// ---------- 169 : Majority Element ----------
addA2Z({
  n: 169, slug: 'majority-element', title: 'Majority Element (>n/2 times)', topic: T, diff: 'Easy',
  ask: 'Find the element that appears more than n/2 times (guaranteed to exist).',
  input: 'nums = [2, 2, 1, 1, 1, 2, 2]',
  idea: 'Boyer–Moore voting: pair every copy of the majority element against a different element. They cancel out one for one, and because the majority owns more than half, it is always the last survivor.',
  time: 'O(n)', space: 'O(1)',
  code: `
def majorityElement(nums):
    cand = 0
    count = 0
    for x in nums:
        if count == 0:
            cand = x
        if x == cand:
            count += 1
        else:
            count -= 1
    return cand`,
  java: `
public int majorityElement(int[] nums) { //@1
    int cand = 0; //@2
    int count = 0; //@3
    for (int x : nums) { //@4
        if (count == 0) { //@5
            cand = x; //@6
        }
        if (x == cand) { //@7
            count++; //@8
        } else { //@9
            count--; //@10
        }
    }
    return cand; //@11
}`,
  easy: [
    [3, 'Start with no candidate and a vote balance of 0.'],
    [6, 'Whenever the balance drops to 0, adopt the current number as the new candidate.'],
    [10, 'Add 1 when you see the candidate; subtract 1 when you see anything else. The survivor wins.'],
  ],
  quiz: [
    { at: 4, q: 'After [2, 2, 1, 1], count is back to 0. What happens when we read the next 1?', o: ['1 becomes the new candidate', '2 stays candidate with count −1'], a: 0, why: 'The earlier pairs cancelled evenly, so we start fresh with the next element.' },
    { at: 7, q: 'Now cand = 1 with count = 1, and we see 2. What happens?', o: ['cand stays 1, count becomes 0', 'cand becomes 2 immediately'], a: 0, why: 'We decrement first; the candidate only switches when count is 0 on the next element.' },
  ],
  want: '2',
  more: [[[[3, 2, 3]], '3'], [[[6, 5, 5]], '5']],
  build: {
    in: () => [[2, 2, 1, 1, 1, 2, 2]],
    lines: [
      [5, 'When should we pick a brand-new candidate?', 'We only replace the candidate when the vote balance hits zero.'],
      [6, 'Adopt the current element as the new candidate.', 'cand updates whenever the old candidate is fully cancelled.'],
      [8, 'Seeing the candidate strengthens its lead.', 'Matching elements add +1 vote.'],
      [10, 'Seeing any other element cancels one vote.', 'Different elements subtract 1 vote.'],
    ],
    traps: [
      [5, 'if (count < 0) {', 'if count < 0:', 'count never drops below 0, so cand stays stuck at its initial value 0!'],
      [10, 'count++;', 'count += 1', 'Different elements must cancel votes, not add to the lead.'],
    ],
  },
  run(t) {
    const a = [2, 2, 1, 1, 1, 2, 2];
    let cand = 0, count = 0;
    t('Start voting', 'Matching votes add 1; different votes cancel 1. When count hits 0, we pick a new candidate.', 3, arr('nums', a), vars({ cand: '—', count }));
    for (let i = 0; i < a.length; i++) {
      const x = a[i];
      const fresh = count === 0;
      if (fresh) cand = x;
      if (x === cand) {
        count++;
        t(fresh ? `New candidate ${cand}` : `Support ${cand}`, fresh ? `Count was 0, so adopt ${cand} and give it 1 vote.` : `${x} matches ${cand}: vote count rises to ${count}.`, fresh ? 6 : 8, arr('nums', a, { ptr: { i }, hi: { [i]: 'ok' } }), vars({ cand, count }));
      } else {
        count--;
        t(`Cancel against ${x}`, `${x} ≠ ${cand}: one vote cancels out, so count drops to ${count}.`, 10, arr('nums', a, { ptr: { i }, hi: { [i]: 'bad' } }), vars({ cand, count }));
      }
    }
    t(`Majority is ${cand}`, `After all cancellations, ${cand} is left standing.`, 11, arr('nums', a, { hi: Object.fromEntries(a.map((v, i) => [i, v === cand ? 'ok' : 'dim'])) }), vars({ cand, count }));
  },
});

// ---------- 53 : Maximum Subarray (Kadane's Algorithm) ----------
addA2Z({
  n: 53, slug: 'maximum-subarray', title: "Kadane's Algorithm, maximum subarray sum", topic: T, diff: 'Medium',
  ask: 'Find the contiguous subarray with the largest sum and return that sum.',
  input: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]',
  idea: 'At each number x, either extend the running subarray (`cur + x`) or ditch the negative drag and start fresh at `x`. Keep the best sum ever seen.',
  time: 'O(n)', space: 'O(1)',
  code: `
def maxSubArray(nums):
    cur = nums[0]
    best = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best`,
  java: `
public int maxSubArray(int[] nums) { //@1
    int cur = nums[0]; //@2
    int best = nums[0]; //@3
    for (int i = 1; i < nums.length; i++) { //@4
        int x = nums[i]; //@4
        cur = Math.max(x, cur + x); //@5
        best = Math.max(best, cur); //@6
    }
    return best; //@7
}`,
  easy: [
    [3, 'Seed both the running sum and the best sum with the first element.'],
    [5, 'For each next number, decide: add it to the old streak, or start a brand-new streak here?'],
    [6, 'Update best whenever the running streak hits a new high.'],
  ],
  quiz: [
    { at: 2, q: 'Before index 1 (value 1), cur is −2. Should we extend −2 + 1 = −1 or restart at 1?', o: ['Extend (−1)', 'Restart at 1'], a: 1, why: 'A negative prefix only drags the sum down, so starting fresh wins.' },
    { at: 4, q: 'At index 4 (value −1), cur was 4. Should we extend to 3 or restart at −1?', o: ['Extend to 3', 'Restart at −1'], a: 0, why: 'Even though −1 is negative, the prefix sum 4 is still positive and worth carrying into +2 and +1.' },
  ],
  want: '6',
  more: [[[[-3, -2, -5]], '-2'], [[[5, 4, -1, 7, 8]], '23']],
  build: {
    in: () => [[-2, 1, -3, 4, -1, 2, 1, -5, 4]],
    lines: [
      [2, 'Initialize the running subarray sum with the first element.', 'cur starts at nums[0] so even all-negative arrays work.'],
      [5, 'At each element, either start fresh at x or extend cur + x.', 'Negative prefixes are now dropped immediately.'],
      [6, 'Record cur whenever it beats the best sum seen so far.', 'best tracks the peak subarray across the whole pass.'],
      [7, 'Return the highest subarray sum we found.', 'The finished algorithm returns 6.'],
    ],
    traps: [
      [5, 'cur = cur + x;', 'cur = cur + x', 'Never restarts! Dragging negative prefixes along drags down every later subarray.'],
      [6, 'best = cur;', 'best = cur', 'Forgets the earlier peak of 6 and returns the final running sum 5 instead.'],
    ],
    view: { skin: { nums: 'thermo' } },
  },
  run(t) {
    const a = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
    let cur = a[0], best = a[0], s = 0, bs = 0, be = 0;
    t('Seed with nums[0]', 'Blue = cold (negative), red = hot (positive). Start both `cur` and `best` at −2.', 3, arr('nums', a, { skin: 'thermo', win: [0, 0], hi: { 0: 'on' } }), vars({ cur, best }));
    for (let i = 1; i < a.length; i++) {
      const x = a[i];
      const restart = x > cur + x;
      cur = restart ? x : cur + x;
      if (restart) s = i;
      const newBest = cur > best;
      if (newBest) { best = cur; bs = s; be = i; }
      t(restart ? `Restart at ${x}` : `Extend with ${x}`, restart ? `Old sum was negative drag — start fresh at index ${i} (` + cur + `).` : `Extending gives ${cur}${newBest ? ' — new best!' : '.'}`, newBest ? 6 : 5, arr('nums', a, { skin: 'thermo', ptr: { i }, win: [s, i], hi: { ...rng(s, i, newBest ? 'ok' : 'on') } }), vars({ cur, best }));
    }
    t('Best subarray sums to 6', `The hottest slice is [${bs}..${be}] = [4, −1, 2, 1], summing to ${best}.`, 7, arr('nums', a, { skin: 'thermo', win: [bs, be], hi: rng(bs, be, 'ok') }), vars({ best }));
  },
});

// ---------- 121 : Best Time to Buy and Sell Stock ----------
addA2Z({
  n: 121, slug: 'best-time-to-buy-and-sell-stock', title: 'Stock Buy and Sell', topic: T, diff: 'Easy',
  ask: 'Pick one day to buy and a later day to sell to maximize profit. Return 0 if no profit is possible.',
  input: 'prices = [7, 1, 5, 3, 6, 4]',
  idea: 'As each day’s price arrives, remember the cheapest price seen so far. Selling today would earn `price − low`; keep the best profit.',
  time: 'O(n)', space: 'O(1)',
  code: `
def maxProfit(prices):
    low = prices[0]
    best = 0
    for p in prices[1:]:
        best = max(best, p - low)
        low = min(low, p)
    return best`,
  java: `
public int maxProfit(int[] prices) { //@1
    int low = prices[0]; //@2
    int best = 0; //@3
    for (int i = 1; i < prices.length; i++) { //@4
        int p = prices[i]; //@4
        best = Math.max(best, p - low); //@5
        low = Math.min(low, p); //@6
    }
    return best; //@7
}`,
  easy: [
    [3, 'Set low to day 0’s price and best profit to 0.'],
    [6, 'On each later day, check the profit if you sold today, then update low if today is cheaper.'],
    [7, 'Return the best profit found.'],
  ],
  quiz: [
    { at: 2, q: 'Day 1 drops from 7 to 1. What becomes our new buy price `low`?', o: ['Stays 7', 'Updates to 1'], a: 1, why: 'Buying cheaper can only help future sell days.' },
    { at: 5, q: 'Day 4 rises to 6 while low = 1. What is the profit?', o: ['5', '4', '6'], a: 0, why: '6 − 1 = 5, beating the earlier profit of 4.' },
  ],
  want: '5',
  more: [[[[7, 6, 4, 3, 1]], '0'], [[[2, 4, 1]], '2']],
  build: {
    in: () => [[7, 1, 5, 3, 6, 4]],
    lines: [
      [2, 'Seed the cheapest buying price seen so far with day 0.', 'low starts at the very first price.'],
      [4, 'Walk through every future day to consider selling on it.', 'The loop checks each possible sell day in order.'],
      [5, 'If we sold today at price p, update best when p − low is larger.', 'best always keeps the highest profit seen so far.'],
      [7, 'Return the maximum profit we achieved.', 'Returns 5 for [7, 1, 5, 3, 6, 4].'],
    ],
    traps: [
      [2, 'int low = 0;', 'low = 0', 'A buy price of 0 is fake! Selling on day 0 would claim a profit of 7.'],
      [5, 'best = Math.max(best, low - p);', 'best = max(best, low - p)', 'That buys high and sells low! Profit is sell − buy (p − low).'],
    ],
    view: { bars: ['prices'] },
  },
  run(t) {
    const a = [7, 1, 5, 3, 6, 4];
    let low = a[0], lowI = 0, best = 0, buyI = 0, sellI = 0;
    t('Price chart', 'We want the biggest climb from an earlier valley to a later peak.', 3, arr('prices', a, { bars: true, trend: true, hi: { 0: 'on' } }), vars({ low, best }));
    for (let i = 1; i < a.length; i++) {
      const p = a[i], gain = p - low;
      if (gain > best) {
        best = gain; buyI = lowI; sellI = i;
        t(`New best profit: ${best}`, `Buy at day ${buyI} (${low}), sell at day ${i} (${p}) for profit ${best}.`, 5, arr('prices', a, { bars: true, trend: true, ptr: { buy: lowI, i }, hi: { [lowI]: 'on', [i]: 'ok' } }), vars({ low, p, best }));
      } else if (p < low) {
        low = p; lowI = i;
        t(`New low: ${low}`, `Day ${i} is cheaper (${p}), so update \`low\` for future sell days.`, 6, arr('prices', a, { bars: true, trend: true, ptr: { buy: lowI }, hi: { [i]: 'on' } }), vars({ low, best }));
      } else {
        t(`Day ${i}: profit ${gain}`, `Selling at ${p} earns ${gain}, not beating best (${best}).`, 5, arr('prices', a, { bars: true, trend: true, ptr: { buy: lowI, i }, hi: { [lowI]: 'on', [i]: 'dim' } }), vars({ low, p, best }));
      }
    }
    t(`Max profit = ${best}`, `Buy on day ${buyI} (${a[buyI]}) and sell on day ${sellI} (${a[sellI]}) for ${best}.`, 7, arr('prices', a, { bars: true, trend: true, hi: { [buyI]: 'ok', [sellI]: 'ok' } }), vars({ best }));
  },
});

// ---------- 2149 : Rearrange Array Elements by Sign ----------
addA2Z({
  n: 2149, slug: 'rearrange-array-elements-by-sign', title: 'Rearrange the array in alternating positive and negative items', topic: T, diff: 'Medium',
  ask: 'Rearrange the array so signs alternate starting with a positive number, keeping the relative order of positives and of negatives.',
  input: 'nums = [3, 1, -2, -5, 2, -4]',
  idea: 'Positives belong at even indices (0, 2, 4, …) and negatives belong at odd indices (1, 3, 5, …). Two write pointers each hop forward by 2.',
  time: 'O(n)', space: 'O(n)',
  code: `
def rearrangeArray(nums):
    out = [0] * len(nums)
    pos = 0
    neg = 1
    for x in nums:
        if x > 0:
            out[pos] = x
            pos += 2
        else:
            out[neg] = x
            neg += 2
    return out`,
  java: `
public int[] rearrangeArray(int[] nums) { //@1
    int[] out = new int[nums.length]; //@2
    int pos = 0; //@3
    int neg = 1; //@4
    for (int x : nums) { //@5
        if (x > 0) { //@6
            out[pos] = x; //@7
            pos += 2; //@8
        } else { //@9
            out[neg] = x; //@10
            neg += 2; //@11
        }
    }
    return out; //@12
}`,
  easy: [
    [4, 'Prepare an output list. Positives start at slot 0; negatives start at slot 1.'],
    [8, 'Drop each positive number at pos and jump pos ahead by 2.'],
    [11, 'Drop each negative number at neg and jump neg ahead by 2.'],
  ],
  quiz: [
    { at: 2, q: 'The second element is 1 (positive). Which slot in `out` does it go into?', o: ['Index 1', 'Index 2'], a: 1, why: 'Positives take the even slots (0, 2, 4), leaving index 1 reserved for the first negative.' },
    { at: 3, q: 'Why do both pos and neg increase by 2 instead of 1?', o: ['To skip over the opposite sign’s slots', 'To leave empty zeros between numbers'], a: 0, why: 'Even and odd slots alternate, keeping order within each sign.' },
  ],
  want: '[3, -2, 1, -5, 2, -4]',
  more: [[[[-1, 1]], '[1, -1]'], [[[1, 2, -3, -4]], '[1, -3, 2, -4]']],
  build: {
    in: () => [[3, 1, -2, -5, 2, -4]],
    lines: [
      [3, 'Positives start at the very first slot. What is pos?', 'pos starts at index 0 (even slots).'],
      [7, 'Place a positive number into its reserved even slot.', 'Positives write to out[pos].'],
      [8, 'Move pos to the next even slot.', 'pos hops by 2 so negatives keep the odd slots.'],
      [10, 'Place a negative number into its reserved odd slot.', 'Negatives write to out[neg].'],
      [11, 'Move neg to the next odd slot.', 'Every number lands in its exact alternating spot.'],
    ],
    traps: [
      [3, 'int pos = 1;', 'pos = 1', 'Both pos and neg start at index 1, so they overwrite the same odd slots!'],
      [8, 'pos += 1;', 'pos += 1', 'Stepping by 1 sends the next positive into a negative slot.'],
    ],
  },
  run(t) {
    const a = [3, 1, -2, -5, 2, -4], out = Array(a.length).fill(0);
    let pos = 0, neg = 1;
    const signHi = (arrVals, upTo = arrVals.length) => {
      const h = {};
      for (let i = 0; i < upTo; i++) if (arrVals[i] !== 0) h[i] = arrVals[i] > 0 ? 'ok' : 'bad';
      return h;
    };
    t('Two alternating lanes', 'Green = positive (even slots 0, 2, 4). Red = negative (odd slots 1, 3, 5).', 4, arr('nums', a, { hi: signHi(a) }), arr('out', out, { ptr: { pos, neg } }), vars({ pos, neg }));
    for (let i = 0; i < a.length; i++) {
      const x = a[i];
      if (x > 0) {
        out[pos] = x;
        t(`Place +${x} at out[${pos}]`, `Positive value goes to even slot ${pos}; \`pos\` hops to ${pos + 2}.`, 7, arr('nums', a, { ptr: { i }, hi: signHi(a) }), arr('out', out, { ptr: { pos, neg }, hi: signHi(out) }), vars({ x, pos: pos + 2, neg }));
        pos += 2;
      } else {
        out[neg] = x;
        t(`Place ${x} at out[${neg}]`, `Negative value goes to odd slot ${neg}; \`neg\` hops to ${neg + 2}.`, 10, arr('nums', a, { ptr: { i }, hi: signHi(a) }), arr('out', out, { ptr: { pos, neg }, hi: signHi(out) }), vars({ x, pos, neg: neg + 2 }));
        neg += 2;
      }
    }
    t('Alternating and ordered', `Result: [${out.join(', ')}]. Relative order inside both signs is preserved.`, 12, arr('out', out, { hi: signHi(out) }));
  },
});

// ---------- 31 : Next Permutation ----------
addA2Z({
  n: 31, slug: 'next-permutation', title: 'Next Permutation', topic: T, diff: 'Medium',
  ask: 'Rearrange the numbers into the lexicographically next greater permutation in place (or the smallest sorted order if already at the largest).',
  input: 'nums = [1, 3, 5, 4, 2]',
  idea: 'Scan right to left for the first dip `nums[i] < nums[i+1]`. Swap `nums[i]` with the smallest number to its right that beats it, then reverse the descending suffix after `i`.',
  time: 'O(n)', space: 'O(1)',
  code: `
def nextPermutation(nums):
    n = len(nums)
    i = n - 2
    while i >= 0 and nums[i] >= nums[i + 1]:
        i -= 1
    if i >= 0:
        j = n - 1
        while nums[j] <= nums[i]:
            j -= 1
        nums[i], nums[j] = nums[j], nums[i]
    l, r = i + 1, n - 1
    while l < r:
        nums[l], nums[r] = nums[r], nums[l]
        l += 1
        r -= 1
    return nums`,
  java: `
public int[] nextPermutation(int[] nums) { //@1
    int n = nums.length; //@2
    int i = n - 2; //@3
    while (i >= 0 && nums[i] >= nums[i + 1]) { //@4
        i--; //@5
    }
    if (i >= 0) { //@6
        int j = n - 1; //@7
        while (nums[j] <= nums[i]) { //@8
            j--; //@9
        }
        int tmp = nums[i]; nums[i] = nums[j]; nums[j] = tmp; //@10
    }
    int l = i + 1, r = n - 1; //@11
    while (l < r) { //@12
        int tmp = nums[l]; nums[l] = nums[r]; nums[r] = tmp; //@13
        l++; //@14
        r--; //@15
    }
    return nums; //@16
}`,
  easy: [
    [5, 'Walk left from the back to find the first position i where the slope drops (nums[i] < nums[i+1]).'],
    [10, 'Find the rightmost number j strictly bigger than nums[i] and swap them.'],
    [16, 'Reverse everything after i so the tail becomes as small as possible.'],
  ],
  quiz: [
    { at: 2, q: 'Scanning [1, 3, 5, 4, 2] from the right, which index is the first dip (pivot i)?', o: ['i = 2 (value 5)', 'i = 1 (value 3)'], a: 1, why: 'The tail [5, 4, 2] is already descending; 3 < 5 is the first spot we can increase.' },
    { at: 4, q: 'After swapping 3 with 4 to get [1, 4, 5, 3, 2], why reverse [5, 3, 2]?', o: ['To turn the biggest tail into the smallest tail [2, 3, 5]', 'To sort the entire array'], a: 0, why: 'We want the very next permutation, so the suffix after the increased pivot must be ascending.' },
  ],
  want: '[1, 4, 2, 3, 5]',
  more: [[[[3, 2, 1]], '[1, 2, 3]'], [[[5, 1, 1]], '[1, 1, 5]']],
  build: {
    in: () => [[1, 3, 5, 4, 2]],
    lines: [
      [4, 'Walk left while the suffix is still non-increasing.', 'i stops right at the pivot where nums[i] < nums[i + 1].'],
      [8, 'From the right, find the first number strictly larger than nums[i].', 'j stops at the smallest greater partner for the pivot.'],
      [10, 'Swap the pivot with its next-larger partner.', 'The prefix is now slightly bigger, while the suffix stays descending.'],
      [11, 'Set two pointers around the suffix right after i.', 'Ready to flip the descending suffix into ascending order.'],
      [13, 'Swap the outer elements of the suffix as l and r move inward.', 'The suffix reverses into the smallest possible order.'],
    ],
    traps: [
      [4, 'while (i >= 0 && nums[i] > nums[i + 1]) {', 'while i >= 0 and nums[i] > nums[i + 1]:', 'Stops on equal neighbours, breaking duplicate inputs like [5, 1, 1].'],
      [8, 'while (nums[j] >= nums[i]) {', 'while nums[j] >= nums[i]:', 'Skips past numbers bigger than the pivot instead of stopping at the first bigger one!'],
    ],
  },
  run(t) {
    const a = [1, 3, 5, 4, 2], n = a.length;
    t('Find the pivot', 'Walk right to left looking for the first place where `nums[i] < nums[i+1]`.', 3, arr('nums', a), vars({ i: n - 2 }));
    let i = n - 2;
    while (i >= 0 && a[i] >= a[i + 1]) i--;
    t(`Pivot at i = ${i} (${a[i]})`, `The tail [${a.slice(i + 1).join(', ')}] is descending, so ${a[i]} is the rightmost digit we can bump up.`, 4, arr('nums', a, { ptr: { i }, win: [i + 1, n - 1], hi: { [i]: 'on', ...rng(i + 1, n - 1, 'dim') } }), vars({ i }));
    let j = n - 1;
    while (a[j] <= a[i]) j--;
    t(`Swap partner j = ${j} (${a[j]})`, `Scanning from the right, ${a[j]} is the smallest value in the tail that beats ${a[i]}.`, 8, arr('nums', a, { ptr: { i, j }, hi: { [i]: 'on', [j]: 'ok' } }), vars({ i, j }));
    [a[i], a[j]] = [a[j], a[i]];
    t('After swap', 'The prefix bumped from 1,3 to 1,4, and the tail [5, 3, 2] is still descending.', 10, arr('nums', a, { ptr: { i, j }, win: [i + 1, n - 1], hi: { [i]: 'ok', ...rng(i + 1, n - 1, 'on') } }), vars({ i, j }));
    let l = i + 1, r = n - 1;
    while (l < r) { [a[l], a[r]] = [a[r], a[l]]; l++; r--; }
    t('Reverse the tail', `Reversing [${i + 1}..${n - 1}] turns the tail into [2, 3, 5]. Next permutation: [${a.join(', ')}].`, 16, arr('nums', a, { win: [i + 1, n - 1], hi: all(n, 'ok') }));
  },
});

// ---------- 128 : Longest Consecutive Sequence ----------
addA2Z({
  n: 128, slug: 'longest-consecutive-sequence', title: 'Longest Consecutive Sequence in an Array', topic: T, diff: 'Medium',
  ask: 'Return the length of the longest run of consecutive integers in an unsorted array in O(n) time.',
  input: 'nums = [100, 4, 200, 1, 3, 2]',
  idea: 'Put all numbers in a hash set. Only start counting upward from x when `x − 1` is NOT in the set — that guarantees every sequence is walked exactly once.',
  time: 'O(n)', space: 'O(n)',
  code: `
def longestConsecutive(nums):
    seen = set(nums)
    best = 0
    for x in seen:
        if x - 1 not in seen:
            cur = x
            run = 1
            while cur + 1 in seen:
                cur += 1
                run += 1
            best = max(best, run)
    return best`,
  java: `
public int longestConsecutive(int[] nums) { //@1
    Set<Integer> seen = new HashSet<>(); //@2
    for (int x : nums) seen.add(x); //@2
    int best = 0; //@3
    for (int x : seen) { //@4
        if (!seen.contains(x - 1)) { //@5
            int cur = x; //@6
            int run = 1; //@7
            while (seen.contains(cur + 1)) { //@8
                cur++; //@9
                run++; //@10
            }
            best = Math.max(best, run); //@11
        }
    }
    return best; //@12
}`,
  easy: [
    [3, 'Put every number in a set so lookups take O(1).'],
    [5, 'Only start a streak at x if x − 1 is missing (so x is the true start).'],
    [11, 'Count upward while cur + 1 is in the set, and save the longest streak.'],
  ],
  quiz: [
    { at: 2, q: 'We look at x = 4 while 3 is in the set. Should we count upward from 4?', o: ['Yes', 'No — skip it'], a: 1, why: 'Since 3 exists, 4 is in the middle of a streak that will be counted when we start at 1.' },
    { at: 4, q: 'At x = 1, 0 is NOT in the set. How many numbers will the while loop walk?', o: ['4 numbers (1, 2, 3, 4)', 'Only 1'], a: 0, why: '1 → 2 → 3 → 4 are all in the set, and 5 is not.' },
  ],
  want: '4',
  more: [[[[0, 3, 7, 2, 5, 8, 4, 6, 0, 1]], '9'], [[[]], '0']],
  build: {
    in: () => [[100, 4, 200, 1, 3, 2]],
    lines: [
      [2, 'Put all numbers in a set for instant O(1) membership checks.', 'Duplicates vanish and every lookup is instant.'],
      [5, 'How do we make sure we only start counting at the beginning of a streak?', 'We skip middle elements and only expand from true starts.'],
      [8, 'Keep stepping while the next consecutive integer exists in the set.', 'The loop walks straight through the whole streak.'],
      [9, 'Move cur to the next integer in the streak.', 'cur advances one number at a time.'],
      [11, 'Remember the longest streak we have measured.', 'best now holds the answer 4.'],
    ],
    traps: [
      [5, 'if (seen.contains(x - 1)) {', 'if x - 1 in seen:', 'Backward check skips every real streak start and misses the full length!'],
      [8, 'while (seen.contains(cur - 1)) {', 'while cur - 1 in seen:', 'We already know x − 1 is absent, so walking downward stops at length 1 every time.'],
    ],
  },
  run(t) {
    const a = [100, 4, 200, 1, 3, 2], s = new Set(a);
    let best = 0;
    t('Build a hash set', 'Putting everything in a set lets us ask "is x − 1 here?" in O(1).', 2, arr('seen', a), vars({ best }));
    for (let i = 0; i < a.length; i++) {
      const x = a[i];
      if (!s.has(x - 1)) {
        let cur = x, len = 1;
        const idx = [i];
        while (s.has(cur + 1)) {
          cur++; len++;
          idx.push(a.indexOf(cur));
        }
        best = Math.max(best, len);
        const hi = Object.fromEntries(idx.map((k) => [k, len >= best && len > 1 ? 'ok' : 'on']));
        t(`Start streak at ${x}`, `${x - 1} is absent, so ${x} starts a streak: ${Array.from({ length: len }, (_, k) => x + k).join(' → ')} (length ${len}).`, 11, arr('seen', a, { ptr: { x: i }, hi }), vars({ start: x, run: len, best }));
      } else {
        t(`Skip ${x}`, `${x - 1} is in the set, so ${x} is not the start of a streak.`, 5, arr('seen', a, { ptr: { x: i }, hi: { [i]: 'dim' } }), vars({ x, best }));
      }
    }
    t('Longest streak is 4', 'The longest consecutive sequence is 1 → 2 → 3 → 4, length 4.', 12, arr('seen', a, { hi: Object.fromEntries(a.map((v, i) => [i, v <= 4 ? 'ok' : 'dim'])) }), vars({ best }));
  },
});
