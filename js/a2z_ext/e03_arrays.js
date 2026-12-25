// Step 3 : Solve Problems on Arrays [Easy -> Medium -> Hard] — 12 non-LeetCode entries (a20–a31).
import { addExt } from './reg.js';
import { arr, vars, all, rng, map } from '../trace.js';

const T = 'Step 3 : Solve Problems on Arrays [Easy -> Medium -> Hard]';

// ---------- a20 : Largest Element in an Array ----------
addExt({
  n: 'a20',
  slug: 'largest-element-in-an-array',
  title: 'Largest Element in an Array',
  topic: T,
  diff: 'Basic',
  url: 'https://takeuforward.org/practice/dsa/largest-element',
  ask: 'Given an array of integers, find and return the largest element in it.',
  input: 'nums = [2, 5, 1, 3, 0]',
  idea: 'Start by trusting the first element as the champion. Walk through every remaining element and replace the champion whenever you see a larger number.',
  time: 'O(n)',
  space: 'O(1)',
  code: `
def largestElement(nums):
    best = nums[0]
    for x in nums[1:]:
        if x > best:
            best = x
    return best`,
  cpp: `
int largestElement(vector<int>& nums) { //@1
    int best = nums[0]; //@2
    for (int i = 1; i < (int)nums.size(); i++) { //@3
        if (nums[i] > best) { //@4
            best = nums[i]; //@5
        }
    }
    return best; //@6
}`,
  cppTraps: [
    'int best = 0;',
    'if (nums[i] < best) {',
  ],
  java: `
public int largestElement(int[] nums) { //@1
    int best = nums[0]; //@2
    for (int i = 1; i < nums.length; i++) { //@3
        if (nums[i] > best) { //@4
            best = nums[i]; //@5
        }
    }
    return best; //@6
}`,
  easy: [
    [2, 'Begin by picking the first bar as the tallest seen so far.'],
    [5, 'Check every remaining bar from left to right. If it is taller than the current best, it becomes the new best.'],
    [6, 'After one pass, best holds the tallest bar in the entire array.'],
  ],
  quiz: [
    { at: 1, q: 'Why do we initialize best = nums[0] instead of best = 0?', o: ['It saves one addition', 'An all-negative array has a maximum below 0', 'Java requires it'], a: 1, why: 'For [-5, -2, -9], starting at 0 would falsely return 0 instead of -2.' },
    { at: 3, q: 'We are at index 2 (value 1) while best = 5. What happens?', o: ['best becomes 1', 'best stays 5'], a: 1, why: '1 is not greater than 5, so our current champion stays unchanged.' },
  ],
  want: '5',
  more: [[[[-5, -2, -9]], '-2'], [[[7]], '7']],
  build: {
    in: () => [[2, 5, 1, 3, 0]],
    view: { bars: ['nums'] },
    lines: [
      [2, 'What should our starting champion be so all-negative arrays still work?', 'best starts at nums[0], the first bar in the array.'],
      [4, 'Compare each bar x against the current champion.', 'We spot larger elements, though we do not save them yet.'],
      [5, 'Replace the champion when x beats it.', 'best now updates whenever a taller bar appears.'],
      [6, 'Return the final champion after the loop.', 'The function now gives the true maximum element.'],
    ],
    traps: [
      [2, 'int best = 0;', 'best = 0', 'Starting at 0 breaks all-negative arrays like [-5, -2, -9] — it returns 0 instead of -2.'],
      [4, 'if (nums[i] < best) {', 'if x < best:', 'Using < finds the smallest element instead of the largest.'],
    ],
  },
  run(t) {
    const a = [2, 5, 1, 3, 0];
    let best = a[0], bestIdx = 0;
    t('Seed with the first bar', `Initialize best = nums[0] = ${best}. Initializing with the array avoids failing on all-negative inputs.`, 2, arr('nums', a, { bars: true, ptr: { best: 0 }, hi: { 0: 'on' } }), vars({ best }));
    for (let i = 1; i < a.length; i++) {
      const x = a[i];
      if (x > best) {
        best = x;
        bestIdx = i;
        t(`New max: ${x}`, `${x} beats the previous champion, so update best = ${best}.`, 5, arr('nums', a, { bars: true, ptr: { i, best: bestIdx }, hi: { [i]: 'ok' } }), vars({ i, x, best }));
      } else {
        t(`Skip ${x}`, `${x} ≤ ${best}, so best remains ${best}.`, 4, arr('nums', a, { bars: true, ptr: { i, best: bestIdx }, hi: { [bestIdx]: 'on', [i]: 'dim' } }), vars({ i, x, best }));
      }
    }
    t('Largest found', `One linear scan finishes with best = ${best}.`, 6, arr('nums', a, { bars: true, hi: { [bestIdx]: 'ok' } }), vars({ answer: best }));
  },
});

// ---------- a21 : Second Largest Element in an Array without sorting ----------
addExt({
  n: 'a21',
  slug: 'second-largest-element-in-an-array',
  title: 'Second Largest Element in an Array without sorting',
  topic: T,
  diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/second-largest-element',
  ask: 'Return the second largest distinct element in the array without sorting. Return -1 if no distinct second largest element exists.',
  input: 'nums = [1, 2, 4, 7, 7, 5]',
  idea: 'Track both the winner (first) and the runner-up (second) in a single pass. When a new winner arrives, demote the old winner to runner-up. Ties with the winner must be ignored.',
  time: 'O(n)',
  space: 'O(1)',
  code: `
def secondLargest(nums):
    first = second = -inf
    for x in nums:
        if x > first:
            second = first
            first = x
        elif x < first and x > second:
            second = x
    return -1 if second == -inf else second`,
  cpp: `
long long secondLargest(vector<int>& nums) { //@1
    long long first = LLONG_MIN, second = LLONG_MIN; //@2
    for (int x : nums) { //@3
        if (x > first) { //@4
            second = first; //@5
            first = x; //@6
        } else if (x < first && x > second) { //@7
            second = x; //@8
        }
    }
    return second == LLONG_MIN ? -1 : second; //@9
}`,
  cppTraps: [
    'second = x;',
    '} else if (x > second) {',
  ],
  java: `
public long secondLargest(int[] nums) { //@1
    long first = Long.MIN_VALUE, second = Long.MIN_VALUE; //@2
    for (int x : nums) { //@3
        if (x > first) { //@4
            second = first; //@5
            first = x; //@6
        } else if (x < first && x > second) { //@7
            second = x; //@8
        }
    }
    return second == Long.MIN_VALUE ? -1 : second; //@9
}`,
  easy: [
    [2, 'Start both first (winner) and second (runner-up) at negative infinity.'],
    [6, 'When x beats first, the old first steps down into second, and x becomes the new first.'],
    [8, 'If x sits strictly between second and first, update second — ignoring duplicates of first.'],
  ],
  quiz: [
    { at: 5, q: 'We already saw 7 (first = 7, second = 4). Now we see another 7. What happens?', o: ['second becomes 7', 'Both stay unchanged (first = 7, second = 4)'], a: 1, why: 'Because x < first is required for the runner-up branch, duplicates of the maximum are ignored.' },
    { at: 6, q: 'Next we see 5 while first = 7 and second = 4. Which branch runs?', o: ['if x > first', 'elif x < first and x > second'], a: 1, why: '5 is smaller than 7 and larger than 4, so 5 becomes the new runner-up.' },
  ],
  want: '5',
  more: [[[[10, 10, 10]], '-1'], [[[-5, -2, -9]], '-5'], [[[3, 8, 5]], '5']],
  build: {
    in: () => [[1, 2, 4, 7, 7, 5]],
    view: { bars: ['nums'] },
    lines: [
      [2, 'Initialize both first and second below any possible input value.', 'Both podium spots start empty at negative infinity.'],
      [5, 'Before crowning a new winner, where does the old winner go?', 'The old first is demoted to second before first changes.'],
      [6, 'Now crown x as the new largest element.', 'Both first and second update correctly whenever a new max arrives.'],
      [7, 'What condition catches a new runner-up while rejecting duplicates of first?', 'We spot strict runner-up candidates without updating yet.'],
      [8, 'Record the new runner-up.', 'Both podium spots are now tracked accurately in one pass.'],
    ],
    traps: [
      [5, 'second = x;', 'second = x', 'Setting second = x drops the old winner and leaves both first and second equal to x.'],
      [7, '} else if (x > second) {', 'elif x > second:', 'Without x < first, duplicate copies of the largest value (like the second 7) overwrite second.'],
    ],
  },
  run(t) {
    const a = [1, 2, 4, 7, 7, 5];
    let first = -Infinity, second = -Infinity, fIdx = -1, sIdx = -1;
    const fmtInf = (v) => (v === -Infinity ? '−∞' : String(v));
    t('Empty podium', 'Start both first and second at −∞ so negative numbers and all-equal arrays work cleanly.', 2, arr('nums', a, { bars: true }), vars({ first: '−∞', second: '−∞' }));
    for (let i = 0; i < a.length; i++) {
      const x = a[i];
      if (x > first) {
        second = first; sIdx = fIdx;
        first = x; fIdx = i;
        const hi = { [fIdx]: 'ok', ...(sIdx >= 0 ? { [sIdx]: 'on' } : {}) };
        t(`New first: ${x}`, `${x} beats the old winner. Demote old winner to second (${fmtInf(second)}) and set first = ${first}.`, 6, arr('nums', a, { bars: true, ptr: { i }, hi }), vars({ i, x, first: fmtInf(first), second: fmtInf(second) }));
      } else if (x < first && x > second) {
        second = x; sIdx = i;
        t(`New second: ${x}`, `${x} is strictly less than first (${first}) and greater than old second, so second = ${second}.`, 8, arr('nums', a, { bars: true, ptr: { i }, hi: { [fIdx]: 'ok', [sIdx]: 'on' } }), vars({ i, x, first: fmtInf(first), second: fmtInf(second) }));
      } else {
        t(`Ignore ${x}`, `${x} ties first (${first}) or is not bigger than second (${fmtInf(second)}). Podium unchanged.`, 7, arr('nums', a, { bars: true, ptr: { i }, hi: { [fIdx]: 'ok', ...(sIdx >= 0 ? { [sIdx]: 'on' } : {}), [i]: 'dim' } }), vars({ i, x, first: fmtInf(first), second: fmtInf(second) }));
      }
    }
    t('Second largest found', `The runner-up is ${second}.`, 9, arr('nums', a, { bars: true, hi: { [fIdx]: 'on', [sIdx]: 'ok' } }), vars({ first, answer: second }));
  },
});

// ---------- a22 : Linear Search ----------
addExt({
  n: 'a22',
  slug: 'linear-search',
  title: 'Linear Search',
  topic: T,
  diff: 'Basic',
  url: 'https://takeuforward.org/practice/dsa/linear-search',
  ask: 'Given an array and a target integer, return the index of the first occurrence of target, or -1 if it is not present.',
  input: 'nums = [6, 7, 8, 4, 1], target = 4',
  idea: 'Scan elements one by one from left to right. Stop and return the index the instant a match is found; if the loop finishes without a match, return -1.',
  time: 'O(n)',
  space: 'O(1)',
  code: `
def linearSearch(nums, target):
    for i in range(len(nums)):
        if nums[i] == target:
            return i
    return -1`,
  cpp: `
int linearSearch(vector<int>& nums, int target) { //@1
    for (int i = 0; i < (int)nums.size(); i++) { //@2
        if (nums[i] == target) { //@3
            return i; //@4
        }
    }
    return -1; //@5
}`,
  cppTraps: [
    'if (nums[i] != target) {',
    'return 0;',
  ],
  java: `
public int linearSearch(int[] nums, int target) { //@1
    for (int i = 0; i < nums.length; i++) { //@2
        if (nums[i] == target) { //@3
            return i; //@4
        }
    }
    return -1; //@5
}`,
  easy: [
    [2, 'Visit each index i from 0 up to the last slot.'],
    [4, 'The moment nums[i] equals target, return i immediately.'],
    [5, 'If the loop ends without finding target, return -1.'],
  ],
  quiz: [
    { at: 2, q: 'Why return immediately inside the loop instead of storing the index and finishing?', o: ['Returning early guarantees the first occurrence and saves work', 'You cannot return after a loop'], a: 0, why: 'Stopping on the first match avoids scanning the rest and returns the smallest matching index.' },
    { at: 4, q: 'If target were 9 (not in the array), what would this function return?', o: ['0', '5', '-1'], a: 2, why: 'After checking every index with no match, execution falls through to return -1.' },
  ],
  want: '3',
  more: [[[[6, 7, 8, 4, 1], 9], '-1'], [[[5, 3, 5], 5], '0']],
  build: {
    in: () => [[6, 7, 8, 4, 1], 4],
    lines: [
      [2, 'Walk every valid index from 0 to len(nums) - 1.', 'The index i visits each slot left to right.'],
      [3, 'Check whether the current slot matches target.', 'We compare each element with target without returning yet.'],
      [4, 'Return the matching index right away.', 'The first match ends the search and returns its index.'],
      [5, 'What should we return if the entire loop finishes with no match?', 'Missing targets now return the sentinel -1.'],
    ],
    traps: [
      [3, 'if (nums[i] != target) {', 'if nums[i] != target:', 'Comparing with != returns the first element that does NOT match target.'],
      [5, 'return 0;', 'return 0', 'Returning 0 confuses a missing target with finding target at index 0.'],
    ],
  },
  run(t) {
    const a = [6, 7, 8, 4, 1], target = 4;
    t('Start scanning', `Search for target = ${target} starting from index 0.`, 2, arr('nums', a, { ptr: { i: 0 } }), vars({ target }));
    for (let i = 0; i < a.length; i++) {
      if (a[i] === target) {
        t(`Found at index ${i}`, `nums[${i}] = ${a[i]} equals target ${target}. Return ${i} immediately.`, 4, arr('nums', a, { ptr: { i }, hi: { [i]: 'ok' } }), vars({ i, target, answer: i }));
        return;
      }
      t(`Check index ${i}`, `nums[${i}] = ${a[i]} ≠ ${target}. Keep scanning.`, 3, arr('nums', a, { ptr: { i }, hi: { [i]: 'dim' } }), vars({ i, target }));
    }
    t('Not found', `Reached the end without finding ${target}. Return -1.`, 5, arr('nums', a, { hi: all(a.length, 'dim') }), vars({ target, answer: -1 }));
  },
});

// ---------- a23 : Find the Union ----------
addExt({
  n: 'a23',
  slug: 'find-the-union',
  title: 'Find the Union',
  topic: T,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/union-of-two-sorted-arrays',
  ask: 'Given two sorted arrays a and b, return a single sorted array containing all distinct elements that appear in either array.',
  input: 'a = [1, 2, 3, 4, 5], b = [2, 3, 4, 4, 5, 6]',
  idea: 'Use two pointers i and j like the merge step of merge sort. Always take the smaller front value, advance its pointer, and append only if it differs from the last value added.',
  time: 'O(n + m)',
  space: 'O(n + m)',
  code: `
def findUnion(a, b):
    res = []
    i = j = 0
    while i < len(a) or j < len(b):
        if j == len(b) or (i < len(a) and a[i] <= b[j]):
            val = a[i]
            i += 1
        else:
            val = b[j]
            j += 1
        if not res or res[-1] != val:
            res.append(val)
    return res`,
  cpp: `
vector<int> findUnion(vector<int>& a, vector<int>& b) { //@1
    vector<int> res; //@2
    int i = 0, j = 0, n = a.size(), m = b.size(); //@3
    while (i < n || j < m) { //@4
        int val;
        if (j == m || (i < n && a[i] <= b[j])) { //@5
            val = a[i]; //@6
            i++; //@7
        } else {
            val = b[j]; //@9
            j++; //@10
        }
        if (res.empty() || res.back() != val) { //@11
            res.push_back(val); //@12
        }
    }
    return res; //@13
}`,
  cppTraps: [
    'while (i < n && j < m) {',
    'if (res.empty() || res.front() != val) {',
  ],
  java: `
public List<Integer> findUnion(int[] a, int[] b) { //@1
    List<Integer> res = new ArrayList<>(); //@2
    int i = 0, j = 0, n = a.length, m = b.length; //@3
    while (i < n || j < m) { //@4
        int val;
        if (j == m || (i < n && a[i] <= b[j])) { //@5
            val = a[i]; //@6
            i++; //@7
        } else {
            val = b[j]; //@9
            j++; //@10
        }
        if (res.isEmpty() || res.get(res.size() - 1) != val) { //@11
            res.add(val); //@12
        }
    }
    return res; //@13
}`,
  easy: [
    [4, 'Keep looping while either array still has elements left.'],
    [6, 'Pick the smaller of a[i] and b[j] (or whichever array is not finished) and move its pointer forward.'],
    [12, 'Because values arrive in sorted order, comparing against res[-1] is enough to skip all duplicates.'],
  ],
  quiz: [
    { at: 2, q: 'Why does the loop condition use or instead of and?', o: ['To run faster', 'So leftover elements in the longer array still get added'], a: 1, why: 'With and, the loop stops as soon as a finishes, dropping trailing values like 6 in b.' },
    { at: 4, q: 'a[i] = 2 and b[j] = 2. After picking 2 from a, what happens when we pick 2 from b?', o: ['2 is added twice', 'res[-1] == 2 skips the duplicate'], a: 1, why: 'Checking res[-1] != val guarantees each unique value appears only once in sorted order.' },
  ],
  want: '[1, 2, 3, 4, 5, 6]',
  more: [[[[1, 2], [2, 3, 4]], '[1, 2, 3, 4]'], [[[1, 1, 1], [1, 1]], '[1]']],
  build: {
    in: () => [[1, 2, 3, 4, 5], [2, 3, 4, 4, 5, 6]],
    lines: [
      [2, 'Create the output list that collects distinct values in sorted order.', 'res starts empty.'],
      [4, 'Continue while at least one array still has unread elements.', 'Both arrays are drained completely, including leftovers.'],
      [11, 'Only append val if res is empty or val differs from the last added element.', 'Duplicates are filtered without overwriting or checking the wrong end.'],
      [12, 'Append the new unique value to res.', 'The merged union builds cleanly in sorted order.'],
    ],
    traps: [
      [4, 'while (i < n && j < m) {', 'while i < len(a) and j < len(b):', 'Using and stops early when one array ends, dropping trailing elements like 6 from b.'],
      [11, 'if (res.empty() || res.front() != val) {', 'if not res or res[0] != val:', 'Comparing against the first element instead of the last lets consecutive duplicates slip in.'],
    ],
  },
  run(t) {
    const a = [1, 2, 3, 4, 5], b = [2, 3, 4, 4, 5, 6], res = [];
    let i = 0, j = 0;
    t('Two pointers at start', 'Both arrays are sorted. Advance whichever pointer holds the smaller value and deduplicate against res[-1].', 3, arr('a', a, { ptr: { i: 0 } }), arr('b', b, { ptr: { j: 0 } }), arr('res', res));
    while (i < a.length || j < b.length) {
      let val, from;
      if (j === b.length || (i < a.length && a[i] <= b[j])) {
        val = a[i]; from = 'a'; i++;
      } else {
        val = b[j]; from = 'b'; j++;
      }
      const pA = i < a.length ? { ptr: { i } } : {};
      const pB = j < b.length ? { ptr: { j } } : {};
      if (!res.length || res[res.length - 1] !== val) {
        res.push(val);
        t(`Take ${val} from ${from}`, `${val} is new (differs from previous tail), so append it to res.`, 12, arr('a', a, pA), arr('b', b, pB), arr('res', res, { hi: { [res.length - 1]: 'ok' } }));
      } else {
        t(`Skip duplicate ${val}`, `${val} from ${from} equals res[-1] = ${res[res.length - 1]}, so skip it.`, 11, arr('a', a, pA), arr('b', b, pB), arr('res', res, { hi: { [res.length - 1]: 'dim' } }));
      }
    }
    t('Union complete', `All distinct elements in sorted order: [${res.join(', ')}].`, 13, arr('a', a, { hi: all(a.length, 'dim') }), arr('b', b, { hi: all(b.length, 'dim') }), arr('res', res, { hi: all(res.length, 'ok') }));
  },
});

// ---------- a24 : Longest subarray with given sum K (positives) ----------
addExt({
  n: 'a24',
  slug: 'longest-subarray-with-sum-k-positives',
  title: 'Longest subarray with given sum K(positives)',
  topic: T,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/longest-subarray-with-sum-k',
  ask: 'Given an array of non-negative integers and a target sum k, return the length of the longest contiguous subarray whose sum equals k.',
  input: 'nums = [1, 2, 3, 1, 1, 1, 1], k = 3',
  idea: 'Expand a sliding window on the right to grow the sum. Because elements are non-negative, shrinking from the left always lowers the sum — shrink while total > k, and record length whenever total == k.',
  time: 'O(n)',
  space: 'O(1)',
  code: `
def longestSubarrayPos(nums, k):
    left = 0
    total = 0
    best = 0
    for right in range(len(nums)):
        total += nums[right]
        while left <= right and total > k:
            total -= nums[left]
            left += 1
        if total == k:
            best = max(best, right - left + 1)
    return best`,
  cpp: `
int longestSubarrayPos(vector<int>& nums, int k) { //@1
    int left = 0, total = 0, best = 0; //@2,3,4
    for (int right = 0; right < (int)nums.size(); right++) { //@5
        total += nums[right]; //@6
        while (left <= right && total > k) { //@7
            total -= nums[left]; //@8
            left++; //@9
        }
        if (total == k) { //@10
            best = max(best, right - left + 1); //@11
        }
    }
    return best; //@12
}`,
  cppTraps: [
    'if (left <= right && total > k) {',
    'best = max(best, right - left);',
  ],
  java: `
public int longestSubarrayPos(int[] nums, int k) { //@1
    int left = 0, total = 0, best = 0; //@2,3,4
    for (int right = 0; right < nums.length; right++) { //@5
        total += nums[right]; //@6
        while (left <= right && total > k) { //@7
            total -= nums[left]; //@8
            left++; //@9
        }
        if (total == k) { //@10
            best = Math.max(best, right - left + 1); //@11
        }
    }
    return best; //@12
}`,
  easy: [
    [6, 'Expand the window by adding the new number on the right to total.'],
    [9, 'If total overshoots k, keep dropping numbers from the left until total is back at or below k.'],
    [11, 'Whenever total hits k exactly, update best with the window length right - left + 1.'],
  ],
  quiz: [
    { at: 5, q: 'After adding nums[2] = 3, the window [1, 2, 3] has sum 6 > 3. Why must we use while instead of if?', o: ['One drop might still leave total > k', 'if cannot change left'], a: 0, why: 'A single pop removes 1, leaving total = 5 > 3 — we need to pop 2 as well.' },
    { at: 13, q: 'Window [1, 1, 1] spans indices 3..5. What is its length?', o: ['2', '3', '4'], a: 1, why: 'Inclusive length is right - left + 1 = 5 - 3 + 1 = 3.' },
  ],
  want: '3',
  more: [[[[4, 1, 2], 3], '2'], [[[1, 1, 1, 5, 2, 2], 4], '2'], [[[10, 5, 2, 7, 1, 9], 15], '4']],
  build: {
    in: () => [[1, 2, 3, 1, 1, 1, 1], 3],
    view: { win: ['nums', (v) => (v.left >= 0 && v.right >= 0 ? [v.left, v.right] : null)] },
    lines: [
      [4, 'Track the longest valid window length found so far.', 'best starts at 0 before scanning.'],
      [7, 'Keep shrinking from the left while total exceeds k.', 'Overshooting windows shrink back down to at most k.'],
      [11, 'Record the inclusive window length if it is longer than best.', 'best now holds the longest valid subarray seen.'],
    ],
    traps: [
      [7, 'if (left <= right && total > k) {', 'if left <= right and total > k:', 'Using if shrinks only once per step, missing valid windows after a large element like 5 in [1, 1, 1, 5, 2, 2].'],
      [11, 'best = max(best, right - left);', 'best = max(best, right - left)', 'Forgetting + 1 undercounts every inclusive subarray length by 1.'],
    ],
  },
  run(t) {
    const a = [1, 2, 3, 1, 1, 1, 1], k = 3;
    let left = 0, total = 0, best = 0;
    t('Empty sliding window', `Target sum k = ${k}. All values are positive, so expanding increases total and shrinking decreases it.`, 4, arr('nums', a, { ptr: { left: 0, right: 0 } }), vars({ k, total, best }));
    for (let right = 0; right < a.length; right++) {
      total += a[right];
      t(`Add nums[${right}] = ${a[right]}`, `Expand window right to ${right}. Window sum becomes ${total}.`, 6, arr('nums', a, { ptr: { left, right }, win: [left, right] }), vars({ k, total, best }));
      while (left <= right && total > k) {
        total -= a[left];
        left++;
        t(`Shrink from left`, `total exceeded ${k}, so drop nums[${left - 1}] = ${a[left - 1]}. Window is now [${left}..${right}], total = ${total}.`, 9, arr('nums', a, { ptr: { left: Math.min(left, a.length - 1), right }, ...(left <= right ? { win: [left, right] } : {}) }), vars({ k, total, best }));
      }
      if (total === k) {
        const len = right - left + 1;
        best = Math.max(best, len);
        t(`Hit sum ${k} (len ${len})`, `Window [${left}..${right}] sums to ${k}. Update best = ${best}.`, 11, arr('nums', a, { ptr: { left, right }, win: [left, right], hi: rng(left, right, 'ok') }), vars({ k, total, len, best }));
      }
    }
    t('Longest length found', `Finished scanning. Longest subarray with sum ${k} has length ${best}.`, 12, arr('nums', a, { hi: rng(3, 5, 'ok') }), vars({ k, answer: best }));
  },
});

// ---------- a25 : Longest subarray with sum K (Positives + Negatives) ----------
addExt({
  n: 'a25',
  slug: 'longest-subarray-with-sum-k-pos-neg',
  title: 'Longest subarray with sum K (Positives + Negatives)',
  topic: T,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/longest-subarray-with-sum-k',
  ask: 'Given an array that may contain positives, zeros, and negatives, return the length of the longest subarray with sum equal to k.',
  input: 'nums = [1, -1, 5, -2, 3], k = 3',
  idea: 'Negatives break sliding window because shrinking can increase the sum. Instead, store each prefix sum with its earliest index in a hash map; if prefix - k appeared at j, subarray (j..i] sums to k.',
  time: 'O(n)',
  space: 'O(n)',
  code: `
def longestSubarraySumK(nums, k):
    seen = {0: -1}
    prefix = 0
    best = 0
    for i in range(len(nums)):
        prefix += nums[i]
        if prefix - k in seen:
            best = max(best, i - seen[prefix - k])
        if prefix not in seen:
            seen[prefix] = i
    return best`,
  cpp: `
int longestSubarraySumK(vector<int>& nums, int k) { //@1
    unordered_map<long long, int> seen; //@2
    seen[0] = -1; //@2
    long long prefix = 0; //@3
    int best = 0; //@4
    for (int i = 0; i < (int)nums.size(); i++) { //@5
        prefix += nums[i]; //@6
        if (seen.count(prefix - k)) { //@7
            best = max(best, i - seen[prefix - k]); //@8
        }
        if (!seen.count(prefix)) { //@9
            seen[prefix] = i; //@10
        }
    }
    return best; //@11
}`,
  cppTraps: [
    'unordered_map<long long, int> seen;',
    'if (seen.count(prefix + k)) {',
  ],
  java: `
public int longestSubarraySumK(int[] nums, int k) { //@1
    Map<Long, Integer> seen = new HashMap<>(); //@2
    seen.put(0L, -1); //@2
    long prefix = 0; //@3
    int best = 0; //@4
    for (int i = 0; i < nums.length; i++) { //@5
        prefix += nums[i]; //@6
        if (seen.containsKey(prefix - k)) { //@7
            best = Math.max(best, i - seen.get(prefix - k)); //@8
        }
        seen.putIfAbsent(prefix, i); //@9,10
    }
    return best; //@11
}`,
  easy: [
    [2, 'Seed the map with {0: -1} so a subarray starting right at index 0 is measured cleanly.'],
    [8, 'If prefix - k was seen earlier at index j, then elements (j+1..i] sum to k and have length i - j.'],
    [10, 'Only store a prefix sum the first time it appears so future matches stay as long as possible.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we store only the FIRST index where each prefix sum appears?', o: ['To save memory', 'An earlier index gives a longer subarray i - j'], a: 1, why: 'Overwriting with a later index would shrink every future subarray that ends after it.' },
    { at: 6, q: 'At i = 3, prefix = 3 and k = 3, so prefix - k = 0. Why does seen contain 0: -1?', o: ['To catch the subarray [0..3] of length 4', 'To avoid empty maps'], a: 0, why: 'i - (-1) = 3 - (-1) = 4, correctly measuring the prefix subarray [1, -1, 5, -2].' },
  ],
  want: '4',
  more: [[[[2, 0, 0, 3], 3], '3'], [[[1, -1, 5, -2], 3], '4'], [[[2, -1, 2], 3], '3']],
  build: {
    in: () => [[1, -1, 5, -2, 3], 3],
    lines: [
      [2, 'Seed the prefix-sum map so subarrays starting at index 0 are found.', 'seen starts with {0: -1}.'],
      [6, 'Add the current value to the running prefix sum.', 'prefix now equals the sum of nums[0..i].'],
      [7, 'Which earlier prefix sum would leave a subarray summing to k?', 'We check for prefix - k in the map.'],
      [8, 'Update best using the distance back to that earliest index.', 'best now records the longest valid match so far.'],
      [10, 'Save the earliest index for this prefix sum.', 'Future elements can now pair with this prefix.'],
    ],
    traps: [
      [2, 'unordered_map<long long, int> seen;', 'seen = {}', 'Without {0: -1}, valid subarrays starting at index 0 (like [1, -1, 5, -2]) are missed.'],
      [7, 'if (seen.count(prefix + k)) {', 'if prefix + k in seen:', 'We need earlier = prefix - k so that prefix - earlier = k, not prefix + k.'],
    ],
  },
  run(t) {
    const a = [1, -1, 5, -2, 3], k = 3;
    const seen = new Map([[0, -1]]);
    let prefix = 0, best = 0;
    t('Seed prefix map', `Target k = ${k}. Store {0: -1} to handle subarrays starting at index 0.`, 2, arr('nums', a), map('seen', seen, { hi: { 0: 'on' } }), vars({ k, prefix, best }));
    for (let i = 0; i < a.length; i++) {
      prefix += a[i];
      const need = prefix - k;
      if (seen.has(need)) {
        const j = seen.get(need);
        const len = i - j;
        best = Math.max(best, len);
        t(`Match at i = ${i}`, `prefix = ${prefix}, need = ${need} (at ${j}). Subarray [${j + 1}..${i}] sums to ${k}, length ${len}.`, 8, arr('nums', a, { ptr: { i }, win: [j + 1, i], hi: rng(j + 1, i, 'ok') }), map('seen', seen, { hi: { [need]: 'ok' } }), vars({ prefix, need, len, best }));
      } else {
        t(`Check i = ${i}`, `prefix = ${prefix}, need = ${need} is not in seen yet.`, 7, arr('nums', a, { ptr: { i }, hi: { [i]: 'on' } }), map('seen', seen), vars({ prefix, need, best }));
      }
      if (!seen.has(prefix)) {
        seen.set(prefix, i);
        t(`Store ${prefix} → ${i}`, `First time seeing prefix sum ${prefix}, so store its earliest index ${i}.`, 10, arr('nums', a, { ptr: { i } }), map('seen', seen, { hi: { [prefix]: 'on' } }), vars({ prefix, best }));
      }
    }
    t('Longest length found', `Longest subarray with sum ${k} has length ${best}.`, 11, arr('nums', a, { hi: rng(0, 3, 'ok') }), map('seen', seen), vars({ k, answer: best }));
  },
});

// ---------- a26 : Print subarray with maximum subarray sum ----------
addExt({
  n: 'a26',
  slug: 'print-max-subarray-sum',
  title: 'Print subarray with maximum subarray sum (extended version of above problem)',
  topic: T,
  diff: 'Medium',
  url: "https://takeuforward.org/practice/dsa/kadane's-algorithm",
  ask: 'Using Kadane\'s algorithm, find and return the actual contiguous subarray whose elements have the largest possible sum.',
  input: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]',
  idea: 'At each element, either start fresh if the running sum hurts it (nums[i] > cur + nums[i]) or extend the streak. Whenever the running sum beats best, snapshot [start..i] as the winning window.',
  time: 'O(n)',
  space: 'O(1)',
  code: `
def maxSubarray(nums):
    cur = nums[0]
    best = nums[0]
    start = 0
    best_l = 0
    best_r = 0
    for i in range(1, len(nums)):
        if nums[i] > cur + nums[i]:
            cur = nums[i]
            start = i
        else:
            cur += nums[i]
        if cur > best:
            best = cur
            best_l = start
            best_r = i
    return nums[best_l:best_r + 1]`,
  cpp: `
vector<int> maxSubarray(vector<int>& nums) { //@1
    int cur = nums[0]; //@2
    int best = nums[0]; //@3
    int start = 0, best_l = 0, best_r = 0; //@4,5,6
    for (int i = 1; i < (int)nums.size(); i++) { //@7
        if (nums[i] > cur + nums[i]) { //@8
            cur = nums[i]; //@9
            start = i; //@10
        } else {
            cur += nums[i]; //@12
        }
        if (cur > best) { //@13
            best = cur; //@14
            best_l = start; //@15
            best_r = i; //@16
        }
    }
    return vector<int>(nums.begin() + best_l, nums.begin() + best_r + 1); //@17
}`,
  cppTraps: [
    'int best = 0;',
    'if (cur + nums[i] < 0) {',
  ],
  java: `
public int[] maxSubarray(int[] nums) { //@1
    int cur = nums[0]; //@2
    int best = nums[0]; //@3
    int start = 0, best_l = 0, best_r = 0; //@4,5,6
    for (int i = 1; i < nums.length; i++) { //@7
        if (nums[i] > cur + nums[i]) { //@8
            cur = nums[i]; //@9
            start = i; //@10
        } else {
            cur += nums[i]; //@12
        }
        if (cur > best) { //@13
            best = cur; //@14
            best_l = start; //@15
            best_r = i; //@16
        }
    }
    return Arrays.copyOfRange(nums, best_l, best_r + 1); //@17
}`,
  easy: [
    [3, 'Start both cur and best at nums[0] so all-negative arrays still pick their least negative element.'],
    [10, 'When starting fresh at nums[i] beats extending, remember start = i as the new streak beginning.'],
    [16, 'Whenever cur beats best, lock in both endpoints [best_l..best_r] = [start..i].'],
  ],
  quiz: [
    { at: 4, q: 'Before i = 3 (value 4), cur = -2. Should we extend or start fresh?', o: ['Extend to cur = 2', 'Start fresh at 4 with start = 3'], a: 1, why: '4 > -2 + 4, so dropping the negative prefix gives a strictly hotter streak.' },
    { at: 10, q: 'At i = 6, cur = 6 beats best = 5. Which window gets locked in?', o: ['[3..6] = [4, -1, 2, 1]', '[0..6]'], a: 0, why: 'start was set to 3 when we restarted at 4, so [start..i] captures [4, -1, 2, 1].' },
  ],
  want: '[4, -1, 2, 1]',
  more: [[[[-1, 5]], '[5]'], [[[-5, -2, -9]], '[-2]'], [[[1, 2, 3]], '[1, 2, 3]']],
  build: {
    in: () => [[-2, 1, -3, 4, -1, 2, 1, -5, 4]],
    view: { skin: { nums: 'thermo' }, win: ['nums', (v) => (v.best_l >= 0 && v.best_r >= 0 ? [v.best_l, v.best_r] : null)] },
    lines: [
      [3, 'Seed best with the first element so all-negative arrays work.', 'best starts at nums[0].'],
      [8, 'When is starting a fresh streak better than extending cur?', 'We detect where a negative prefix hurts the sum.'],
      [10, 'Save the new streak start index when restarting.', 'start tracks where the current streak begins.'],
      [13, 'Check whether the running sum just beat the record.', 'We spot every new global best.'],
      [14, 'Update best so future comparisons use the new high score.', 'The winning sum and window [best_l..best_r] now stay in sync.'],
    ],
    traps: [
      [3, 'int best = 0;', 'best = 0', 'Starting best at 0 breaks all-negative arrays like [-5, -2, -9], returning [-5] instead of [-2].'],
      [8, 'if (cur + nums[i] < 0) {', 'if cur + nums[i] < 0:', 'Checking < 0 instead of nums[i] > cur + nums[i] drags along negative prefixes whenever cur + nums[i] stays non-negative.'],
    ],
  },
  run(t) {
    const a = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
    let cur = a[0], best = a[0], start = 0, bestL = 0, bestR = 0;
    t('Seed with index 0', `Start cur = best = ${best}, winning window [${bestL}..${bestR}].`, 3, arr('nums', a, { skin: 'thermo', win: [bestL, bestR], ptr: { i: 0 }, hi: { 0: 'on' } }), vars({ cur, best, start, bestL, bestR }));
    for (let i = 1; i < a.length; i++) {
      if (a[i] > cur + a[i]) {
        cur = a[i];
        start = i;
        t(`Restart at i = ${i}`, `${a[i]} > old cur + ${a[i]}: drop the cold prefix and start fresh at index ${i}.`, 10, arr('nums', a, { skin: 'thermo', win: [start, i], ptr: { i }, hi: { [i]: 'on' } }), vars({ i, cur, best, start }));
      } else {
        cur += a[i];
        t(`Extend to i = ${i}`, `Keeping the streak gives cur = ${cur} over [${start}..${i}].`, 12, arr('nums', a, { skin: 'thermo', win: [start, i], ptr: { i }, hi: rng(start, i, 'on') }), vars({ i, cur, best, start }));
      }
      if (cur > best) {
        best = cur;
        bestL = start;
        bestR = i;
        t(`New record: ${best}`, `Lock in winning subarray [${bestL}..${bestR}] with sum ${best}.`, 16, arr('nums', a, { skin: 'thermo', win: [bestL, bestR], ptr: { i }, hi: rng(bestL, bestR, 'ok') }), vars({ cur, best, bestL, bestR }));
      }
    }
    t('Max subarray found', `Slice [${bestL}..${bestR}] = [${a.slice(bestL, bestR + 1).join(', ')}] gives sum ${best}.`, 17, arr('nums', a, { skin: 'thermo', win: [bestL, bestR], hi: rng(bestL, bestR, 'ok') }), vars({ best, answer: `[${a.slice(bestL, bestR + 1).join(', ')}]` }));
  },
});

// ---------- a27 : Leaders in an Array problem ----------
addExt({
  n: 'a27',
  slug: 'leaders-in-an-array',
  title: 'Leaders in an Array problem',
  topic: T,
  diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/leaders-in-an-array',
  ask: 'Return all leaders in the array in their original left-to-right order. An element is a leader if it is greater than or equal to every element to its right.',
  input: 'nums = [10, 22, 12, 3, 0, 6]',
  idea: 'Scan from right to left while tracking the tallest bar seen on the right (max_right). Every bar that meets or beats max_right is a leader; reverse at the end to restore left-to-right order.',
  time: 'O(n)',
  space: 'O(n)',
  code: `
def leaders(nums):
    res = []
    max_right = -inf
    for i in range(len(nums) - 1, -1, -1):
        if nums[i] >= max_right:
            res.append(nums[i])
            max_right = nums[i]
    res.reverse()
    return res`,
  cpp: `
vector<int> leaders(vector<int>& nums) { //@1
    vector<int> res; //@2
    long long max_right = LLONG_MIN; //@3
    for (int i = (int)nums.size() - 1; i >= 0; i--) { //@4
        if (nums[i] >= max_right) { //@5
            res.push_back(nums[i]); //@6
            max_right = nums[i]; //@7
        }
    }
    reverse(res.begin(), res.end()); //@8
    return res; //@9
}`,
  cppTraps: [
    'long long max_right = 0;',
    'if (nums[i] > max_right) {',
  ],
  java: `
public List<Integer> leaders(int[] nums) { //@1
    List<Integer> res = new ArrayList<>(); //@2
    long maxRight = Long.MIN_VALUE; //@3
    for (int i = nums.length - 1; i >= 0; i--) { //@4
        if (nums[i] >= maxRight) { //@5
            res.add(nums[i]); //@6
            maxRight = nums[i]; //@7
        }
    }
    Collections.reverse(res); //@8
    return res; //@9
}`,
  easy: [
    [3, 'Walk backwards from the rightmost bar, starting max_right at negative infinity.'],
    [7, 'Whenever a bar is at least as tall as max_right, it is a leader — record it and raise max_right.'],
    [8, 'Reverse the collected list so leaders appear from left to right.'],
  ],
  quiz: [
    { at: 2, q: 'Why is the rightmost element (6) always a leader?', o: ['Because it is even', 'Nothing sits to its right to beat it'], a: 1, why: 'With max_right = −∞, the last element always passes nums[i] >= max_right.' },
    { at: 6, q: 'After the backward scan we collected [6, 12, 22]. What final step fixes the order?', o: ['Sort ascending', 'Reverse the list to [22, 12, 6]'], a: 1, why: 'Reversing restores the original left-to-right order in O(n) time.' },
  ],
  want: '[22, 12, 6]',
  more: [[[[4, 7, 1, 7, 0]], '[7, 7, 0]'], [[[-5, -2, -9]], '[-2, -9]']],
  build: {
    in: () => [[10, 22, 12, 3, 0, 6]],
    view: { bars: ['nums'] },
    lines: [
      [3, 'Initialize the tallest bar seen to the right below every possible value.', 'max_right starts at negative infinity.'],
      [5, 'When does nums[i] qualify as a leader (ties count)?', 'Leaders are detected as we scan right to left.'],
      [7, 'Raise max_right so shorter bars to the left are blocked.', 'Only true running maxima from the right pass.'],
      [8, 'Restore original left-to-right order before returning.', 'Leaders now come out left to right.'],
    ],
    traps: [
      [3, 'long long max_right = 0;', 'max_right = 0', 'Starting at 0 fails all-negative arrays like [-5, -2, -9], returning an empty list.'],
      [5, 'if (nums[i] > max_right) {', 'if nums[i] > max_right:', 'Strict > drops equal leaders like the first 7 in [4, 7, 1, 7, 0].'],
    ],
  },
  run(t) {
    const a = [10, 22, 12, 3, 0, 6], res = [];
    let maxRight = -Infinity;
    const isL = {};
    t('Scan from right to left', 'Start max_right = −∞. Every bar that is ≥ max_right can see past everything to its right.', 3, arr('nums', a, { bars: true }), arr('res', res), vars({ max_right: '−∞' }));
    for (let i = a.length - 1; i >= 0; i--) {
      if (a[i] >= maxRight) {
        maxRight = a[i];
        res.push(a[i]);
        isL[i] = 'ok';
        t(`Leader: ${a[i]}`, `nums[${i}] = ${a[i]} ≥ previous max_right. Collect it and raise max_right = ${maxRight}.`, 7, arr('nums', a, { bars: true, ptr: { i }, hi: { ...isL } }), arr('res', res, { hi: { [res.length - 1]: 'ok' } }), vars({ i, max_right: maxRight }));
      } else {
        t(`Blocked: ${a[i]}`, `nums[${i}] = ${a[i]} < max_right (${maxRight}), so a taller bar stands to its right.`, 5, arr('nums', a, { bars: true, ptr: { i }, hi: { ...isL, [i]: 'dim' } }), arr('res', res), vars({ i, max_right: maxRight }));
      }
    }
    res.reverse();
    t('Reverse to original order', `Leaders left to right: [${res.join(', ')}].`, 8, arr('nums', a, { bars: true, hi: { ...isL } }), arr('res', res, { hi: all(res.length, 'ok') }));
  },
});

// ---------- a28 : Largest Subarray with 0 Sum ----------
addExt({
  n: 'a28',
  slug: 'largest-subarray-with-0-sum',
  title: 'Largest Subarray with 0 Sum',
  topic: T,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/largest-subarray-with-sum-0',
  ask: 'Given an array of integers, find the length of the longest contiguous subarray whose elements sum to 0.',
  input: 'nums = [15, -2, 2, -8, 1, 7, 10, 23]',
  idea: 'If the same prefix sum appears at index j and again at index i, everything strictly between them cancels out to 0. Keep only the earliest index for each prefix sum to maximize i - j.',
  time: 'O(n)',
  space: 'O(n)',
  code: `
def maxZeroSum(nums):
    seen = {0: -1}
    prefix = 0
    best = 0
    for i in range(len(nums)):
        prefix += nums[i]
        if prefix in seen:
            best = max(best, i - seen[prefix])
        else:
            seen[prefix] = i
    return best`,
  cpp: `
int maxZeroSum(vector<int>& nums) { //@1
    unordered_map<long long, int> seen; //@2
    seen[0] = -1; //@2
    long long prefix = 0; //@3
    int best = 0; //@4
    for (int i = 0; i < (int)nums.size(); i++) { //@5
        prefix += nums[i]; //@6
        if (seen.count(prefix)) { //@7
            best = max(best, i - seen[prefix]); //@8
        } else {
            seen[prefix] = i; //@10
        }
    }
    return best; //@11
}`,
  cppTraps: [
    'unordered_map<long long, int> seen;',
    'best = max(best, i - seen[prefix] + 1);',
  ],
  java: `
public int maxZeroSum(int[] nums) { //@1
    Map<Long, Integer> seen = new HashMap<>(); //@2
    seen.put(0L, -1); //@2
    long prefix = 0; //@3
    int best = 0; //@4
    for (int i = 0; i < nums.length; i++) { //@5
        prefix += nums[i]; //@6
        if (seen.containsKey(prefix)) { //@7
            best = Math.max(best, i - seen.get(prefix)); //@8
        } else {
            seen.put(prefix, i); //@10
        }
    }
    return best; //@11
}`,
  easy: [
    [2, 'Start seen with {0: -1} so a prefix that returns to 0 measures from index 0.'],
    [8, 'Seeing the same prefix sum twice means the slice between them adds up to 0.'],
    [10, 'Use else so we never overwrite the earliest index of an existing prefix sum.'],
  ],
  quiz: [
    { at: 4, q: 'At i = 2, prefix returns to 15 (first seen at index 0). What is the zero-sum subarray?', o: ['[0..2] of length 3', '[1..2] = [-2, 2] of length 2'], a: 1, why: 'The slice starts just after index 0, so length = 2 - 0 = 2.' },
    { at: 7, q: 'Why does the update sit inside else instead of running every time?', o: ['To preserve the earliest index and maximize i - j', 'Hash maps cannot overwrite keys'], a: 0, why: 'Keeping index 0 instead of replacing it with index 2 lets [-2, 2, -8, 1, 7] stretch all the way back to index 1 (length 5).' },
  ],
  want: '5',
  more: [[[[1, -1]], '2'], [[[1, -1, 3, -3]], '4'], [[[1, 2, 3]], '0']],
  build: {
    in: () => [[15, -2, 2, -8, 1, 7, 10, 23]],
    lines: [
      [2, 'Seed the map with {0: -1} so zero-sum prefixes from index 0 are counted.', 'seen starts with {0: -1}.'],
      [6, 'Add nums[i] to the running prefix sum.', 'prefix now holds the sum of nums[0..i].'],
      [7, 'Check if this exact prefix sum appeared before.', 'Repeated prefix sums signal a zero-sum slice.'],
      [8, 'Compute the length of the zero-sum slice between the two occurrences.', 'best updates with i - seen[prefix].'],
      [10, 'Otherwise, store this prefix sum with its earliest index.', 'Future repeats can now measure back to index i.'],
    ],
    traps: [
      [2, 'unordered_map<long long, int> seen;', 'seen = {}', 'Without {0: -1}, arrays whose prefix hits 0 (like [1, -1]) return 0 instead of their full length.'],
      [8, 'best = max(best, i - seen[prefix] + 1);', 'best = max(best, i - seen[prefix] + 1)', 'The matching index itself is excluded, so the length is i - seen[prefix], not + 1.'],
    ],
  },
  run(t) {
    const a = [15, -2, 2, -8, 1, 7, 10, 23];
    const seen = new Map([[0, -1]]);
    let prefix = 0, best = 0;
    t('Seed prefix map', 'Store {0: -1}. Whenever a prefix sum repeats, the elements between the two spots cancel to 0.', 2, arr('nums', a), map('seen', seen, { hi: { 0: 'on' } }), vars({ prefix, best }));
    for (let i = 0; i < a.length; i++) {
      prefix += a[i];
      if (seen.has(prefix)) {
        const j = seen.get(prefix), len = i - j;
        best = Math.max(best, len);
        t(`Repeat prefix ${prefix}!`, `Prefix ${prefix} was first seen at ${j}. Slice [${j + 1}..${i}] sums to 0 (len ${len}).`, 8, arr('nums', a, { ptr: { i }, win: [j + 1, i], hi: rng(j + 1, i, 'ok') }), map('seen', seen, { hi: { [prefix]: 'ok' } }), vars({ prefix, len, best }));
      } else {
        seen.set(prefix, i);
        t(`Store ${prefix} → ${i}`, `New prefix sum ${prefix}. Record its first index ${i}.`, 10, arr('nums', a, { ptr: { i }, hi: { [i]: 'on' } }), map('seen', seen, { hi: { [prefix]: 'on' } }), vars({ prefix, best }));
      }
    }
    t('Largest zero-sum slice', `Best length is ${best} (subarray [-2, 2, -8, 1, 7]).`, 11, arr('nums', a, { hi: rng(1, 5, 'ok') }), map('seen', seen), vars({ answer: best }));
  },
});

// ---------- a29 : Count number of subarrays with given xor K ----------
addExt({
  n: 'a29',
  slug: 'count-subarrays-with-xor-k',
  title: 'Count number of subarrays with given xor K',
  topic: T,
  diff: 'Medium',
  url: 'https://www.interviewbit.com/problems/subarray-with-given-xor',
  ask: 'Given an array of integers and a target integer k, count the total number of contiguous subarrays whose bitwise XOR equals k.',
  input: 'nums = [4, 2, 2, 6, 4], k = 6',
  idea: 'Because XOR is its own inverse, a subarray ending at i has XOR k exactly when its preceding prefix XOR equals px ^ k. Keep a frequency map of prefix XORs seen so far.',
  time: 'O(n)',
  space: 'O(n)',
  code: `
def countSubarraysXor(nums, k):
    freq = {0: 1}
    px = 0
    count = 0
    for x in nums:
        px ^= x
        need = px ^ k
        if need in freq:
            count += freq[need]
        freq[px] = freq.get(px, 0) + 1
    return count`,
  cpp: `
long long countSubarraysXor(vector<int>& nums, int k) { //@1
    unordered_map<int, long long> freq; //@2
    freq[0] = 1; //@2
    int px = 0; //@3
    long long count = 0; //@4
    for (int x : nums) { //@5
        px ^= x; //@6
        int need = px ^ k; //@7
        if (freq.count(need)) { //@8
            count += freq[need]; //@9
        }
        freq[px]++; //@10
    }
    return count; //@11
}`,
  cppTraps: [
    'unordered_map<int, long long> freq;',
    'count += 1;',
  ],
  java: `
public long countSubarraysXor(int[] nums, int k) { //@1
    Map<Integer, Long> freq = new HashMap<>(); //@2
    freq.put(0, 1L); //@2
    int px = 0; //@3
    long count = 0; //@4
    for (int x : nums) { //@5
        px ^= x; //@6
        int need = px ^ k; //@7
        if (freq.containsKey(need)) { //@8
            count += freq.get(need); //@9
        }
        freq.put(px, freq.getOrDefault(px, 0L) + 1L); //@10
    }
    return count; //@11
}`,
  easy: [
    [2, 'Seed freq with {0: 1} so a prefix whose own XOR equals k is counted immediately.'],
    [9, 'Add freq[px ^ k] (not just 1) because every earlier copy starts a distinct valid subarray.'],
    [10, 'Record the current prefix XOR only AFTER counting so a subarray never pairs with itself.'],
  ],
  quiz: [
    { at: 3, q: 'At index 1 (x = 2), px becomes 4 ^ 2 = 6 and need = 6 ^ 6 = 0. Why does {0: 1} matter?', o: ['It counts the prefix subarray [4, 2]', 'It prevents division by zero'], a: 0, why: 'The empty prefix has XOR 0, so matching need = 0 counts subarrays starting at index 0.' },
    { at: 7, q: 'At index 3 (x = 6), px = 2 and need = 4. freq[4] is 2. How much do we add to count?', o: ['1', '2'], a: 1, why: 'Two earlier prefixes had XOR 4, giving two valid subarrays ending here: [2, 2, 6] and [6].' },
  ],
  want: '4',
  more: [[[[5, 6, 7, 8, 9], 5], '2'], [[[0, 0], 0], '3']],
  build: {
    in: () => [[4, 2, 2, 6, 4], 6],
    lines: [
      [2, 'Seed the prefix-XOR frequency map for subarrays starting at index 0.', 'freq starts with {0: 1}.'],
      [6, 'Extend the running prefix XOR with the current element x.', 'px now holds the XOR of everything up to x.'],
      [8, 'Check if the matching earlier prefix XOR (px ^ k) has occurred.', 'We spot valid endings before recording px.'],
      [9, 'Add every earlier occurrence of need to count.', 'All distinct starting points ending here are counted.'],
      [10, 'Record the current prefix XOR after counting.', 'Future elements can now match against px without self-matching.'],
    ],
    traps: [
      [2, 'unordered_map<int, long long> freq;', 'freq = {}', 'Without {0: 1}, subarrays starting at index 0 (like [4, 2]) are never counted.'],
      [9, 'count += 1;', 'count += 1', 'Adding 1 instead of freq[need] misses duplicate prefix XORs like the two occurrences of 4.'],
    ],
  },
  run(t) {
    const a = [4, 2, 2, 6, 4], k = 6;
    const freq = new Map([[0, 1]]);
    let px = 0, count = 0;
    t('Seed XOR map', `Target XOR k = ${k}. Start freq = {0: 1} for the empty prefix.`, 2, arr('nums', a), map('freq', freq, { hi: { 0: 'on' } }), vars({ k, px, count }));
    for (let i = 0; i < a.length; i++) {
      const x = a[i];
      px ^= x;
      const need = px ^ k;
      const add = freq.get(need) || 0;
      if (add > 0) {
        count += add;
        t(`Add ${add} match${add > 1 ? 'es' : ''}`, `px = ${px}, need = ${px} ^ ${k} = ${need}. freq[${need}] = ${add}, so count = ${count}.`, 9, arr('nums', a, { ptr: { i }, hi: { [i]: 'ok' } }), map('freq', freq, { hi: { [need]: 'ok' } }), vars({ px, need, count }));
      } else {
        t(`No match at i = ${i}`, `px = ${px}, need = ${need} is not in freq yet.`, 8, arr('nums', a, { ptr: { i }, hi: { [i]: 'on' } }), map('freq', freq), vars({ px, need, count }));
      }
      freq.set(px, (freq.get(px) || 0) + 1);
      t(`Record freq[${px}]`, `Increment freq[${px}] to ${freq.get(px)}.`, 10, arr('nums', a, { ptr: { i } }), map('freq', freq, { hi: { [px]: 'on' } }), vars({ px, count }));
    }
    t('Total counted', `Found ${count} subarrays with XOR equal to ${k}.`, 11, arr('nums', a, { hi: all(a.length, 'ok') }), map('freq', freq), vars({ k, answer: count }));
  },
});

// ---------- a30 : Find the repeating and missing number ----------
addExt({
  n: 'a30',
  slug: 'find-repeating-and-missing-number',
  title: 'Find the repeating and missing number',
  topic: T,
  diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/find-the-repeating-and-missing-number',
  ask: 'Given an array of length n containing numbers from 1 to n where one number appears twice and another is missing, return [repeating, missing].',
  input: 'nums = [3, 1, 2, 5, 3]',
  idea: 'Compare the actual sum and sum of squares against the expected formulas for 1..n. That yields two equations: R - M = s - sn and R + M = (s2 - s2n) / (R - M). Solve for R and M in O(1) space.',
  time: 'O(n)',
  space: 'O(1)',
  code: `
def findMissingRepeating(nums):
    n = len(nums)
    sn = n * (n + 1) // 2
    s2n = n * (n + 1) * (2 * n + 1) // 6
    s = 0
    s2 = 0
    for x in nums:
        s += x
        s2 += x * x
    diff = s - sn
    sum_rm = (s2 - s2n) // diff
    rep = (diff + sum_rm) // 2
    miss = rep - diff
    return [rep, miss]`,
  cpp: `
vector<int> findMissingRepeating(vector<int>& nums) { //@1
    long long n = nums.size(); //@2
    long long sn = n * (n + 1) / 2; //@3
    long long s2n = n * (n + 1) * (2 * n + 1) / 6; //@4
    long long s = 0, s2 = 0; //@5,6
    for (int x : nums) { //@7
        s += x; //@8
        s2 += 1LL * x * x; //@9
    }
    long long diff = s - sn; //@10
    long long sum_rm = (s2 - s2n) / diff; //@11
    long long rep = (diff + sum_rm) / 2; //@12
    long long miss = rep - diff; //@13
    return {(int)rep, (int)miss}; //@14
}`,
  cppTraps: [
    'long long diff = sn - s;',
    'long long miss = rep + diff;',
  ],
  java: `
public int[] findMissingRepeating(int[] nums) { //@1
    long n = nums.length; //@2
    long sn = n * (n + 1) / 2; //@3
    long s2n = n * (n + 1) * (2 * n + 1) / 6; //@4
    long s = 0, s2 = 0; //@5,6
    for (int x : nums) { //@7
        s += x; //@8
        s2 += (long) x * x; //@9
    }
    long diff = s - sn; //@10
    long sumRm = (s2 - s2n) / diff; //@11
    long rep = (diff + sumRm) / 2; //@12
    long miss = rep - diff; //@13
    return new int[]{(int) rep, (int) miss}; //@14
}`,
  easy: [
    [4, 'Compute the exact expected sum (sn) and sum of squares (s2n) for 1..n.'],
    [11, 'Subtracting actual minus expected gives R - M and R² - M²; dividing yields R + M.'],
    [13, 'Add the two equations and halve to isolate R, then subtract diff to get M.'],
  ],
  quiz: [
    { at: 3, q: 'For [3, 1, 2, 5, 3], actual sum s = 14 and expected sn = 15. What does diff = -1 mean?', o: ['R - M = -1', 'M - R = -1'], a: 0, why: 'Actual minus expected keeps +R (extra copy) and -M (missing copy), so s - sn = R - M.' },
    { at: 4, q: 'We have R - M = -1 and R + M = 7. What is R (the repeating number)?', o: ['4', '3'], a: 1, why: 'Adding both equations gives 2R = 6, so R = 3 and M = 3 - (-1) = 4.' },
  ],
  want: '[3, 4]',
  more: [[[[4, 3, 6, 2, 1, 1]], '[1, 5]'], [[[1, 1]], '[1, 2]']],
  build: {
    in: () => [[3, 1, 2, 5, 3]],
    lines: [
      [10, 'Compute R - M from actual sum minus expected sum.', 'diff equals R - M.'],
      [11, 'Divide R² - M² by R - M to recover R + M.', 'sum_rm equals R + M.'],
      [12, 'Solve for the repeating value R from (R - M) + (R + M).', 'rep is now isolated.'],
      [13, 'Back-substitute to find the missing value M.', 'miss is now isolated.'],
      [14, 'Return [repeating, missing].', 'The function now gives both answers in O(1) extra space.'],
    ],
    traps: [
      [10, 'long long diff = sn - s;', 'diff = sn - s', 'Flipping to sn - s gives M - R instead of R - M, swapping the output to [4, 3].'],
      [13, 'long long miss = rep + diff;', 'miss = rep + diff', 'Since diff = R - M, M = R - diff. Adding diff gives the wrong missing number.'],
    ],
  },
  run(t) {
    const a = [3, 1, 2, 5, 3], n = a.length;
    const sn = (n * (n + 1)) / 2;
    const s2n = (n * (n + 1) * (2 * n + 1)) / 6;
    let s = 0, s2 = 0;
    t('Expected totals for 1..5', `sn = ${sn}, s2n = ${s2n}. Now accumulate actual sum and sum of squares.`, 4, arr('nums', a), vars({ n, sn, s2n }));
    for (let i = 0; i < n; i++) {
      s += a[i];
      s2 += a[i] * a[i];
    }
    t('Actual totals computed', `After one scan: s = ${s}, s2 = ${s2}.`, 9, arr('nums', a, { hi: all(n, 'on') }), vars({ s, sn, s2, s2n }));
    const diff = s - sn;
    t('Find R − M', `diff = s − sn = ${s} − ${sn} = ${diff}.`, 10, arr('nums', a), vars({ 'R−M': diff, 'R²−M²': s2 - s2n }));
    const sumRM = Math.trunc((s2 - s2n) / diff);
    const rep = (diff + sumRM) / 2;
    const miss = rep - diff;
    t('Find R + M', `sum_rm = (${s2 - s2n}) / (${diff}) = ${sumRM}.`, 11, arr('nums', a), vars({ 'R−M': diff, 'R+M': sumRM }));
    t('Solve for R and M', `R = (${diff} + ${sumRM}) / 2 = ${rep}, M = ${rep} − (${diff}) = ${miss}. Return [${rep}, ${miss}].`, 14, arr('nums', a, { hi: { 0: 'bad', 4: 'bad' } }), vars({ repeating: rep, missing: miss }));
  },
});

// ---------- a31 : Count Inversions ----------
addExt({
  n: 'a31',
  slug: 'count-inversions',
  title: 'Count Inversions',
  topic: T,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/count-inversions',
  ask: 'Count the number of inversion pairs (i, j) such that i < j and nums[i] > nums[j].',
  input: 'nums = [5, 3, 2, 4, 1]',
  idea: 'Piggyback on merge sort. Whenever a right-half element nums[j] is smaller than left-half nums[i], because the left half is sorted, ALL remaining elements nums[i..mid] form inversions with nums[j].',
  time: 'O(n log n)',
  space: 'O(n)',
  code: `
def countInversions(nums):
    def sortCount(lo, hi):
        if lo >= hi:
            return 0
        mid = (lo + hi) // 2
        inv = sortCount(lo, mid) + sortCount(mid + 1, hi)
        tmp = []
        i = lo
        j = mid + 1
        while i <= mid and j <= hi:
            if nums[i] <= nums[j]:
                tmp.append(nums[i])
                i += 1
            else:
                tmp.append(nums[j])
                inv += mid - i + 1
                j += 1
        while i <= mid:
            tmp.append(nums[i])
            i += 1
        while j <= hi:
            tmp.append(nums[j])
            j += 1
        for k in range(len(tmp)):
            nums[lo + k] = tmp[k]
        return inv
    return sortCount(0, len(nums) - 1)`,
  cpp: `
long long sortCount(vector<int>& nums, int lo, int hi) { //@2
    if (lo >= hi) return 0; //@3,4
    int mid = lo + (hi - lo) / 2; //@5
    long long inv = sortCount(nums, lo, mid) + sortCount(nums, mid + 1, hi); //@6
    vector<int> tmp; //@7
    int i = lo, j = mid + 1; //@8,9
    while (i <= mid && j <= hi) { //@10
        if (nums[i] <= nums[j]) { //@11
            tmp.push_back(nums[i++]); //@12,13
        } else {
            tmp.push_back(nums[j++]); //@15,17
            inv += mid - i + 1; //@16
        }
    }
    while (i <= mid) tmp.push_back(nums[i++]); //@18,19,20
    while (j <= hi) tmp.push_back(nums[j++]); //@21,22,23
    for (int k = 0; k < (int)tmp.size(); k++) { //@24
        nums[lo + k] = tmp[k]; //@25
    }
    return inv; //@26
}
long long countInversions(vector<int>& nums) { //@1
    return sortCount(nums, 0, (int)nums.size() - 1); //@27
}`,
  cppTraps: [
    'inv += 1;',
    'nums[k] = tmp[k];',
  ],
  java: `
private long sortCount(int[] nums, int lo, int hi) { //@2
    if (lo >= hi) return 0; //@3,4
    int mid = lo + (hi - lo) / 2; //@5
    long inv = sortCount(nums, lo, mid) + sortCount(nums, mid + 1, hi); //@6
    int[] tmp = new int[hi - lo + 1]; //@7
    int i = lo, j = mid + 1, p = 0; //@8,9
    while (i <= mid && j <= hi) { //@10
        if (nums[i] <= nums[j]) { //@11
            tmp[p++] = nums[i++]; //@12,13
        } else {
            tmp[p++] = nums[j++]; //@15,17
            inv += mid - i + 1; //@16
        }
    }
    while (i <= mid) tmp[p++] = nums[i++]; //@18,19,20
    while (j <= hi) tmp[p++] = nums[j++]; //@21,22,23
    for (int k = 0; k < tmp.length; k++) { //@24
        nums[lo + k] = tmp[k]; //@25
    }
    return inv; //@26
}
public long countInversions(int[] nums) { //@1
    return sortCount(nums, 0, nums.length - 1); //@27
}`,
  easy: [
    [6, 'Split the array in half and recursively count inversions inside each sorted half.'],
    [16, 'When nums[j] jumps ahead of nums[i], it also jumps ahead of every element in nums[i..mid], adding mid - i + 1 inversions at once.'],
    [25, 'Copy the merged tmp slice back into nums[lo..hi] so parent merges receive sorted halves.'],
  ],
  quiz: [
    { at: 8, q: 'Merging [2, 3, 5] and [1, 4]: when 1 jumps ahead of 2, how many inversions do we add?', o: ['1', '3 (one for each of 2, 3, 5)'], a: 1, why: 'Because the left half is sorted, 1 is smaller than 2 and everything after 2: mid - i + 1 = 3.' },
    { at: 10, q: 'Why must we copy tmp back into nums[lo + k]?', o: ['So parent merges see sorted halves', 'Just to save space'], a: 0, why: 'The mid - i + 1 shortcut only holds when both halves are already sorted.' },
  ],
  want: '8',
  more: [[[[1, 2, 3, 4]], '0'], [[[4, 3, 2, 1]], '6'], [[[2, 4, 1, 3, 5]], '3']],
  build: {
    in: () => [[5, 3, 2, 4, 1]],
    view: { bars: ['nums'] },
    lines: [
      [5, 'Find the midpoint to split [lo..hi] into two halves.', 'mid divides the current range cleanly.'],
      [6, 'Count inversions inside the left and right halves recursively.', 'inv starts with both sub-counts combined.'],
      [16, 'When nums[j] < nums[i], how many left elements does it jump past?', 'Every remaining left element nums[i..mid] is counted at once.'],
      [25, 'Write the sorted merged slice back into the right offset of nums.', 'Parent merges now receive sorted halves.'],
    ],
    traps: [
      [16, 'inv += 1;', 'inv += 1', 'Adding only 1 misses all other remaining left elements nums[i+1..mid] that are also greater than nums[j].'],
      [25, 'nums[k] = tmp[k];', 'nums[k] = tmp[k]', 'Forgetting the lo + offset overwrites the front of nums instead of the active slice [lo..hi].'],
    ],
  },
  run(t) {
    const a = [5, 3, 2, 4, 1];
    let total = 0;
    t('Start unsorted bars', 'Brute force checks all pairs in O(n²). Merge sort counts cross-inversions in O(n log n).', 1, arr('nums', a, { bars: true }), vars({ inversions: 0 }));
    const mergeStep = (lo, hi) => {
      if (lo >= hi) return;
      const mid = Math.floor((lo + hi) / 2);
      mergeStep(lo, mid);
      mergeStep(mid + 1, hi);
      const tmp = [];
      let i = lo, j = mid + 1, cross = 0;
      while (i <= mid && j <= hi) {
        if (a[i] <= a[j]) {
          tmp.push(a[i++]);
        } else {
          const add = mid - i + 1;
          cross += add;
          total += add;
          t(`${a[j]} jumps past ${add}`, `Left [${a.slice(i, mid + 1).join(', ')}] are all > ${a[j]}. Add ${add} inversion${add > 1 ? 's' : ''}.`, 16, arr('nums', a, { bars: true, ptr: { i, j }, win: [lo, hi], hi: { ...rng(i, mid, 'bad'), [j]: 'on' } }), vars({ added: add, cross, total }));
          tmp.push(a[j++]);
        }
      }
      while (i <= mid) tmp.push(a[i++]);
      while (j <= hi) tmp.push(a[j++]);
      for (let k = 0; k < tmp.length; k++) a[lo + k] = tmp[k];
      t(`Merged [${lo}..${hi}]`, `Write back sorted slice [${tmp.join(', ')}]. Running total = ${total}.`, 25, arr('nums', a, { bars: true, win: [lo, hi], hi: rng(lo, hi, 'ok') }), vars({ total }));
    };
    mergeStep(0, a.length - 1);
    t('Inversions counted', `Sorted array with ${total} total inversions found.`, 27, arr('nums', a, { bars: true, hi: all(a.length, 'ok') }), vars({ answer: total }));
  },
});
