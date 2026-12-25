// Non-LC Striver's A2Z DSA Sheet lessons — batch e02 (12 problems):
// Step 2 Sorting (a13..a19), Step 10 (a92), Step 17 Tries (a166..a168), Step 18 Strings (a169).
import { addExt } from './reg.js';
import { arr, grid, map, ntree, rng, vars, all } from '../trace.js';

const C = String.raw;

// ==================== Step 2 : Sorting ====================

addExt({
  n: 'a13', slug: 'selection-sort', title: 'Selection Sort', topic: 'Sorting', diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/selection-sort',
  ask: 'Sort an array of numbers in ascending order by repeatedly selecting the smallest remaining element and swapping it into place.',
  input: 'nums = [64, 25, 12, 22, 11]',
  idea: 'Split the array into a sorted front and an unsorted back. Each pass scans the unsorted part for its smallest value, then swaps it into the next slot of the sorted front.',
  time: 'O(n²)', space: 'O(1)',
  code: `
def selectionSort(nums):
    n = len(nums)
    for i in range(n):
        mn = i
        for j in range(i + 1, n):
            if nums[j] < nums[mn]:
                mn = j
        nums[i], nums[mn] = nums[mn], nums[i]
    return nums`,
  java: C`
class Solution {
    public int[] selectionSort(int[] nums) { //@1
        int n = nums.length; //@2
        for (int i = 0; i < n; i++) { //@3
            int mn = i; //@4
            for (int j = i + 1; j < n; j++) { //@5
                if (nums[j] < nums[mn]) { //@6
                    mn = j; //@7
                }
            }
            int tmp = nums[i]; nums[i] = nums[mn]; nums[mn] = tmp; //@8
        }
        return nums; //@9
    }
}`,
  cpp: C`
vector<int> selectionSort(vector<int>& nums) { //@1
    int n = nums.size(); //@2
    for (int i = 0; i < n; i++) { //@3
        int mn = i; //@4
        for (int j = i + 1; j < n; j++) { //@5
            if (nums[j] < nums[mn]) { //@6
                mn = j; //@7
            }
        }
        swap(nums[i], nums[mn]); //@8
    }
    return nums; //@9
}`,
  cppTraps: [
    'if (nums[j] > nums[mn]) {',
    'nums[i] = nums[mn];',
  ],
  easy: [
    [2, 'Count how many numbers are in the list.'],
    [4, 'For each slot i, guess that it already holds the smallest remaining number.'],
    [7, 'Scan the rest of the list. Whenever you spot a smaller number, remember its index.'],
    [8, 'Swap that smallest number into slot i. Repeat until the whole list is sorted.'],
  ],
  quiz: [
    { at: 2, q: 'At i = 0, we scan [64, 25, 12, 22, 11]. Which index holds the minimum?', o: ['2 (12)', '4 (11)', '1 (25)'], a: 1, why: '11 is the smallest value in the entire array, sitting at index 4.' },
    { at: 4, q: 'After swapping 11 into index 0, what do we do with index 0 in later passes?', o: ['Leave it locked forever', 'Compare it again next pass'], a: 0, why: 'The smallest value is already at index 0, so the next pass starts at i = 1.' },
  ],
  build: {
    in: () => [[64, 25, 12, 22, 11]],
    lines: [
      [4, 'Start each pass assuming slot i holds the minimum.', 'We never reset mn to the start of the unsorted region.'],
      [6, 'Check whether the scanned element beats the current minimum.', 'Without comparing, we never look for a smaller element.'],
      [7, 'Update the index of the smallest value found so far.', 'We spot smaller elements but forget where they are.'],
      [8, 'Put the minimum value into slot i by swapping.', 'We find the minimum every pass but never move it into place.'],
    ],
    traps: [
      [6, 'if (nums[j] > nums[mn]) {', 'if nums[j] > nums[mn]:', 'This picks the largest element instead of the smallest, sorting backwards.'],
      [8, 'nums[i] = nums[mn];', 'nums[i] = nums[mn]', 'Overwriting throws away the old nums[i] instead of swapping it to slot mn.'],
    ],
    view: { bars: ['nums'], ptr: { nums: ['i', 'j', 'mn'] } },
  },
  want: '[11, 12, 22, 25, 64]',
  more: [
    [() => [[5, 2, 4, 1, 3]], '[1, 2, 3, 4, 5]'],
    [() => [[9, 9, 1, 3]], '[1, 3, 9, 9]'],
  ],
  run(t) {
    const a = [64, 25, 12, 22, 11];
    t('Unsorted bars', 'We will grow a sorted prefix from left to right, picking the smallest remaining bar each pass.', 1,
      arr('nums', a, { bars: true }));
    for (let i = 0; i < a.length; i++) {
      let mn = i;
      for (let j = i + 1; j < a.length; j++) {
        if (a[j] < a[mn]) mn = j;
      }
      t(`Pass ${i}: min is ${a[mn]}`, `Scan indices ${i}..${a.length - 1}. The smallest remaining bar is ${a[mn]} at index ${mn}.`, 7,
        arr('nums', a, { bars: true, ptr: { i, mn }, hi: { ...rng(0, i - 1, 'ok'), [mn]: 'on', ...(mn !== i ? { [i]: 'bad' } : {}) } }),
        vars({ i, mn, minVal: a[mn] }));
      [a[i], a[mn]] = [a[mn], a[i]];
      t(`Swap index ${i} and ${mn}`, `Placed ${a[i]} into its final spot at index ${i}.`, 8,
        arr('nums', a, { bars: true, ptr: { i }, hi: rng(0, i, 'ok') }),
        vars({ i, placed: a[i] }));
    }
    t('Sorted', 'Every bar has been locked in ascending order.', 9,
      arr('nums', a, { bars: true, hi: all(a.length, 'ok') }));
  },
});

addExt({
  n: 'a14', slug: 'bubble-sort', title: 'Bubble Sort', topic: 'Sorting', diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/bubble-sort',
  ask: 'Sort an array of numbers in ascending order by repeatedly swapping adjacent out-of-order pairs.',
  input: 'nums = [5, 1, 4, 2, 8]',
  idea: 'Each pass walks adjacent pairs left to right and swaps any pair where the left value is bigger. After pass i, the i-th largest value has bubbled to the end.',
  time: 'O(n²)', space: 'O(1)',
  code: `
def bubbleSort(nums):
    n = len(nums)
    for i in range(n - 1):
        for j in range(n - 1 - i):
            if nums[j] > nums[j + 1]:
                nums[j], nums[j + 1] = nums[j + 1], nums[j]
    return nums`,
  java: C`
class Solution {
    public int[] bubbleSort(int[] nums) { //@1
        int n = nums.length; //@2
        for (int i = 0; i < n - 1; i++) { //@3
            for (int j = 0; j < n - 1 - i; j++) { //@4
                if (nums[j] > nums[j + 1]) { //@5
                    int tmp = nums[j]; nums[j] = nums[j + 1]; nums[j + 1] = tmp; //@6
                }
            }
        }
        return nums; //@7
    }
}`,
  cpp: C`
vector<int> bubbleSort(vector<int>& nums) { //@1
    int n = nums.size(); //@2
    for (int i = 0; i < n - 1; i++) { //@3
        for (int j = 0; j < n - 1 - i; j++) { //@4
            if (nums[j] > nums[j + 1]) { //@5
                swap(nums[j], nums[j + 1]); //@6
            }
        }
    }
    return nums; //@7
}`,
  cppTraps: [
    'if (nums[j] < nums[j + 1]) {',
    'nums[j] = nums[j + 1];',
  ],
  easy: [
    [3, 'Make n − 1 passes across the list.'],
    [4, 'On each pass, stop one step earlier because the biggest values are already locked at the end.'],
    [6, 'Compare neighbours. If the left one is bigger, swap them so bigger values bubble right.'],
  ],
  quiz: [
    { at: 2, q: 'After the very first pass on [5, 1, 4, 2, 8], which value is guaranteed to be at the last index?', o: ['1', '5', '8'], a: 2, why: 'The largest element always bubbles all the way to the rightmost spot in pass 0.' },
    { at: 5, q: 'Why does the inner loop stop at n − 1 − i?', o: ['The last i items are already sorted', 'To skip the smallest item'], a: 0, why: 'Each completed pass fixes one more largest element at the right end.' },
  ],
  build: {
    in: () => [[5, 1, 4, 2, 8]],
    lines: [
      [3, 'Run n − 1 passes to bubble every large value to the end.', 'Without the outer loop we never repeat passes.'],
      [4, 'Walk adjacent pairs in the unsorted prefix.', 'Without the inner loop we never compare neighbours.'],
      [5, 'Are two neighbours out of order?', 'Without the check we swap unconditionally or never swap.'],
      [6, 'Swap the out-of-order pair so the bigger one moves right.', 'Out-of-order pairs are noticed but never swapped.'],
    ],
    traps: [
      [5, 'if (nums[j] < nums[j + 1]) {', 'if nums[j] < nums[j + 1]:', 'Comparing with < pushes smaller values right, producing descending order.'],
      [6, 'nums[j] = nums[j + 1];', 'nums[j] = nums[j + 1]', 'Copying overwrites nums[j] and duplicates nums[j + 1] instead of swapping.'],
    ],
    view: { bars: ['nums'], ptr: { nums: ['j'] } },
  },
  want: '[1, 2, 4, 5, 8]',
  more: [
    [() => [[4, 3, 2, 1]], '[1, 2, 3, 4]'],
    [() => [[7, 2, 7, 1]], '[1, 2, 7, 7]'],
  ],
  run(t) {
    const a = [5, 1, 4, 2, 8];
    const n = a.length;
    t('Unsorted bars', 'Adjacent pairs are compared from left to right. The biggest bar bubbles to the end on every pass.', 1,
      arr('nums', a, { bars: true }));
    for (let i = 0; i < n - 1; i++) {
      let swaps = 0;
      for (let j = 0; j < n - 1 - i; j++) {
        if (a[j] > a[j + 1]) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
          swaps++;
          t(`Swap (${a[j + 1]}, ${a[j]})`, `Pass ${i}: ${a[j + 1]} > ${a[j]}, so swap them to push ${a[j + 1]} rightward.`, 6,
            arr('nums', a, { bars: true, ptr: { j }, hi: { ...rng(n - i, n - 1, 'ok'), [j]: 'on', [j + 1]: 'on' } }),
            vars({ pass: i, j, swaps }));
        }
      }
      t(`End of pass ${i}`, `Index ${n - 1 - i} now holds ${a[n - 1 - i]} in its final spot.`, 4,
        arr('nums', a, { bars: true, hi: rng(n - 1 - i, n - 1, 'ok') }),
        vars({ pass: i, locked: a[n - 1 - i] }));
    }
    t('Sorted', 'All bars are in ascending order.', 7,
      arr('nums', a, { bars: true, hi: all(n, 'ok') }));
  },
});

addExt({
  n: 'a15', slug: 'insertion-sort', title: 'Insertion Sort', topic: 'Sorting', diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/recursive-insertion-sort',
  ask: 'Sort an array in ascending order by taking each element and inserting it into its proper position in the already-sorted prefix.',
  input: 'nums = [12, 11, 13, 5, 6]',
  idea: 'Like sorting playing cards in your hand: pick the next card as key, shift larger cards in the sorted left hand one step right, then drop key into the open gap.',
  time: 'O(n²)', space: 'O(1)',
  code: `
def insertionSort(nums):
    for i in range(1, len(nums)):
        key = nums[i]
        j = i - 1
        while j >= 0 and nums[j] > key:
            nums[j + 1] = nums[j]
            j -= 1
        nums[j + 1] = key
    return nums`,
  java: C`
class Solution {
    public int[] insertionSort(int[] nums) { //@1
        for (int i = 1; i < nums.length; i++) { //@2
            int key = nums[i]; //@3
            int j = i - 1; //@4
            while (j >= 0 && nums[j] > key) { //@5
                nums[j + 1] = nums[j]; //@6
                j--; //@7
            }
            nums[j + 1] = key; //@8
        }
        return nums; //@9
    }
}`,
  cpp: C`
vector<int> insertionSort(vector<int>& nums) { //@1
    for (int i = 1; i < (int)nums.size(); i++) { //@2
        int key = nums[i]; //@3
        int j = i - 1; //@4
        while (j >= 0 && nums[j] > key) { //@5
            nums[j + 1] = nums[j]; //@6
            j--; //@7
        }
        nums[j + 1] = key; //@8
    }
    return nums; //@9
}`,
  cppTraps: [
    'while (j >= 0 && nums[j] < key) {',
    'nums[j] = key;',
  ],
  easy: [
    [2, 'Treat index 0 as a sorted hand of one card, then pick each next card i.'],
    [4, 'Save that card as key and look just to its left.'],
    [7, 'While the left card is bigger than key, slide it one space right to make room.'],
    [8, 'Drop key into the empty spot left behind.'],
  ],
  quiz: [
    { at: 2, q: 'We pick key = 11 after [12]. Where should 11 land?', o: ['Index 0', 'Index 1'], a: 0, why: '12 is larger than 11, so 12 shifts right to index 1 and 11 drops into index 0.' },
    { at: 4, q: 'When inserting key = 5 into [11, 12, 13], how many elements shift right?', o: ['1', '2', '3'], a: 2, why: 'All three (13, 12, and 11) are larger than 5, so all three shift one slot right.' },
  ],
  build: {
    in: () => [[12, 11, 13, 5, 6]],
    lines: [
      [3, 'Remember the card we are about to insert.', 'Without saving key, shifting right overwrites the value we need.'],
      [5, 'Keep shifting while there is a larger element on the left.', 'We never look left to open a gap for key.'],
      [6, 'Slide the larger element one slot to the right.', 'The loop steps left without shifting anything.'],
      [7, 'Step left to check the next card in the sorted prefix.', 'j never moves left, so the loop shifts forever.'],
      [8, 'Place key into the gap that opened up.', 'We shift larger cards right, but never drop key into the slot.'],
    ],
    traps: [
      [5, 'while (j >= 0 && nums[j] < key) {', 'while j >= 0 and nums[j] < key:', 'Checking < shifts smaller cards right instead, sorting in descending order.'],
      [8, 'nums[j] = key;', 'nums[j] = key', 'The loop stopped one step left of the gap, so the open slot is j + 1, not j.'],
    ],
    view: { bars: ['nums'], ptr: { nums: ['i', 'j'] } },
  },
  want: '[5, 6, 11, 12, 13]',
  more: [
    [() => [[4, 3, 2, 1]], '[1, 2, 3, 4]'],
    [() => [[9, 2, 5, 2]], '[2, 2, 5, 9]'],
  ],
  run(t) {
    const a = [12, 11, 13, 5, 6];
    t('First card is sorted', 'Index 0 alone ([12]) is already sorted. Each next bar slides left into its proper spot.', 1,
      arr('nums', a, { bars: true, hi: { 0: 'ok' } }));
    for (let i = 1; i < a.length; i++) {
      const key = a[i];
      let j = i - 1;
      t(`Pick key = ${key}`, `Pull bar ${key} at index ${i} and compare backward through the sorted prefix.`, 3,
        arr('nums', a, { bars: true, ptr: { i, j }, hi: { ...rng(0, i - 1, 'ok'), [i]: 'on' } }),
        vars({ i, key }));
      while (j >= 0 && a[j] > key) {
        a[j + 1] = a[j];
        j--;
      }
      a[j + 1] = key;
      t(`Insert ${key} at index ${j + 1}`, `Shifted larger bars right and dropped ${key} into index ${j + 1}.`, 8,
        arr('nums', a, { bars: true, ptr: { ins: j + 1 }, hi: { ...rng(0, i, 'ok'), [j + 1]: 'on' } }),
        vars({ i, key, placedAt: j + 1 }));
    }
    t('Sorted', 'Every bar has been inserted into order.', 9,
      arr('nums', a, { bars: true, hi: all(a.length, 'ok') }));
  },
});

addExt({
  n: 'a16', slug: 'merge-sort', title: 'Merge Sort', topic: 'Sorting', diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/merge-sorting',
  ask: 'Sort an array in ascending order using divide and conquer by splitting in half, sorting each half, and merging them.',
  input: 'nums = [38, 27, 43, 3, 9, 82]',
  idea: 'Halve the range until each piece has one element (already sorted). Then merge two sorted halves with two pointers into a temporary list and copy it back.',
  time: 'O(n log n)', space: 'O(n)',
  code: `
def mergeSort(nums):
    def merge(l, m, r):
        out = []
        i, j = l, m + 1
        while i <= m and j <= r:
            if nums[i] <= nums[j]:
                out.append(nums[i])
                i += 1
            else:
                out.append(nums[j])
                j += 1
        out.extend(nums[i:m + 1])
        out.extend(nums[j:r + 1])
        for k in range(len(out)):
            nums[l + k] = out[k]
    def sort(l, r):
        if l >= r:
            return
        m = (l + r) // 2
        sort(l, m)
        sort(m + 1, r)
        merge(l, m, r)
    sort(0, len(nums) - 1)
    return nums`,
  java: C`
class Solution {
    public int[] mergeSort(int[] nums) { //@1
        sort(nums, 0, nums.length - 1); //@23
        return nums; //@24
    }
    void merge(int[] nums, int l, int m, int r) { //@2
        int[] out = new int[r - l + 1]; //@3
        int i = l, j = m + 1, k = 0; //@4
        while (i <= m && j <= r) { //@5
            if (nums[i] <= nums[j]) out[k++] = nums[i++]; //@6,7,8
            else out[k++] = nums[j++]; //@9,10,11
        }
        while (i <= m) out[k++] = nums[i++]; //@12
        while (j <= r) out[k++] = nums[j++]; //@13
        for (int t = 0; t < out.length; t++) { //@14
            nums[l + t] = out[t]; //@15
        }
    }
    void sort(int[] nums, int l, int r) { //@16
        if (l >= r) return; //@17,18
        int m = (l + r) / 2; //@19
        sort(nums, l, m); //@20
        sort(nums, m + 1, r); //@21
        merge(nums, l, m, r); //@22
    }
}`,
  cpp: C`
vector<int> mergeSort(vector<int>& nums) { //@1
    auto merge = [&](int l, int m, int r) { //@2
        vector<int> out; //@3
        int i = l, j = m + 1; //@4
        while (i <= m && j <= r) { //@5
            if (nums[i] <= nums[j]) out.push_back(nums[i++]); //@6,7,8
            else out.push_back(nums[j++]); //@9,10,11
        }
        while (i <= m) out.push_back(nums[i++]); //@12
        while (j <= r) out.push_back(nums[j++]); //@13
        for (int k = 0; k < (int)out.size(); k++) { //@14
            nums[l + k] = out[k]; //@15
        }
    };
    function<void(int, int)> sort = [&](int l, int r) { //@16
        if (l >= r) return; //@17,18
        int m = (l + r) / 2; //@19
        sort(l, m); //@20
        sort(m + 1, r); //@21
        merge(l, m, r); //@22
    };
    sort(0, (int)nums.size() - 1); //@23
    return nums; //@24
}`,
  cppTraps: [
    'if (nums[i] >= nums[j]) out.push_back(nums[i++]);',
    'nums[k] = out[k];',
  ],
  easy: [
    [18, 'A range of 0 or 1 item is already sorted — stop splitting.'],
    [21, 'Cut the range in half and recursively sort the left half and the right half.'],
    [11, 'Zip the two sorted halves together by always picking the smaller front element.'],
    [15, 'Append any leftovers and write the merged list back into nums[l..r].'],
  ],
  quiz: [
    { at: 2, q: 'When we merge [27, 38] and [43], which element goes into `out` first?', o: ['27', '38', '43'], a: 0, why: '27 is smaller than 43, so it is copied into `out` first.' },
    { at: 5, q: 'At the final merge of [27, 38, 43] and [3, 9, 82], how does two-pointer merging compare them?', o: ['Only compares the current fronts', 'Re-sorts the whole array'], a: 0, why: 'Both halves are already sorted, so the smallest remaining item is always at i or j.' },
  ],
  build: {
    in: () => [[38, 27, 43, 3, 9, 82]],
    lines: [
      [6, 'Compare the front of each sorted half.', 'Without the comparison, the merge loop never advances i or j.'],
      [15, 'Copy each merged element back into nums starting at l.', 'We build out cleanly, then throw it away without updating nums.'],
      [19, 'Find the midpoint so we can split the range in half.', 'Without m, we do not know where the left half ends.'],
      [22, 'Merge the two sorted halves back together.', 'We sort halves separately, never combining them into one sorted range.'],
    ],
    traps: [
      [6, 'if (nums[i] >= nums[j]) out.push_back(nums[i++]);', 'if nums[i] >= nums[j]:', 'Picking the larger front merges each pair in descending order instead of ascending.'],
      [15, 'nums[k] = out[k];', 'nums[k] = out[k]', 'Writing at k instead of l + k overwrites the front of the array instead of slice [l..r].'],
    ],
    view: { bars: ['nums'], win: ['nums', (v) => [v.l, v.r]], ptr: { nums: ['l', 'm', 'r'] } },
  },
  want: '[3, 9, 27, 38, 43, 82]',
  more: [
    [() => [[5, 1, 4, 2]], '[1, 2, 4, 5]'],
    [() => [[7, 3, 7, 1, 2]], '[1, 2, 3, 7, 7]'],
  ],
  run(t) {
    const a = [38, 27, 43, 3, 9, 82];
    t('Divide and conquer', 'Split the range in half recursively, then merge sorted halves back together.', 1,
      arr('nums', a, { bars: true }));
    const merge = (l, m, r) => {
      const out = [];
      let i = l, j = m + 1;
      while (i <= m && j <= r) {
        if (a[i] <= a[j]) out.push(a[i++]);
        else out.push(a[j++]);
      }
      while (i <= m) out.push(a[i++]);
      while (j <= r) out.push(a[j++]);
      for (let k = 0; k < out.length; k++) a[l + k] = out[k];
      t(`Merge [${l}..${m}] & [${m + 1}..${r}]`, `Combined two sorted halves into [${out.join(', ')}] and wrote it back to indices ${l}..${r}.`, 15,
        arr('nums', a, { bars: true, win: [l, r], ptr: { l, m, r }, hi: rng(l, r, 'ok') }),
        vars({ l, m, r }));
    };
    const sort = (l, r) => {
      if (l >= r) return;
      const m = Math.floor((l + r) / 2);
      sort(l, m);
      sort(m + 1, r);
      merge(l, m, r);
    };
    sort(0, a.length - 1);
    t('Sorted', 'Every merge preserved order, so the full array is now sorted.', 24,
      arr('nums', a, { bars: true, hi: all(a.length, 'ok') }));
  },
});

addExt({
  n: 'a17', slug: 'recursive-bubble-sort', title: 'Recursive Bubble Sort', topic: 'Sorting', diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/recursive-bubble-sort',
  ask: 'Sort an array in ascending order using bubble sort implemented with recursion instead of an outer loop.',
  input: 'nums = [5, 1, 4, 2, 8]',
  idea: 'Do one bubble pass over the first n elements so the largest lands at index n − 1. Then recursively solve the smaller problem of size n − 1.',
  time: 'O(n²)', space: 'O(n) call stack',
  code: `
def recBubbleSort(nums):
    def passUp(n):
        if n <= 1:
            return
        for j in range(n - 1):
            if nums[j] > nums[j + 1]:
                nums[j], nums[j + 1] = nums[j + 1], nums[j]
        passUp(n - 1)
    passUp(len(nums))
    return nums`,
  java: C`
class Solution {
    public int[] recBubbleSort(int[] nums) { //@1
        passUp(nums, nums.length); //@9
        return nums; //@10
    }
    void passUp(int[] nums, int n) { //@2
        if (n <= 1) return; //@3,4
        for (int j = 0; j < n - 1; j++) { //@5
            if (nums[j] > nums[j + 1]) { //@6
                int tmp = nums[j]; nums[j] = nums[j + 1]; nums[j + 1] = tmp; //@7
            }
        }
        passUp(nums, n - 1); //@8
    }
}`,
  cpp: C`
vector<int> recBubbleSort(vector<int>& nums) { //@1
    function<void(int)> passUp = [&](int n) { //@2
        if (n <= 1) return; //@3,4
        for (int j = 0; j < n - 1; j++) { //@5
            if (nums[j] > nums[j + 1]) { //@6
                swap(nums[j], nums[j + 1]); //@7
            }
        }
        passUp(n - 1); //@8
    };
    passUp(nums.size()); //@9
    return nums; //@10
}`,
  cppTraps: [
    'if (n <= 2) return;',
    'if (nums[j] < nums[j + 1]) {',
  ],
  easy: [
    [4, 'When only 1 item is left, nothing needs to move — stop.'],
    [7, 'Walk the first n items and swap neighbours whenever the left one is bigger.'],
    [8, 'The biggest item is now at the end, so call yourself on the first n − 1 items.'],
  ],
  quiz: [
    { at: 2, q: 'When passUp(5) finishes its loop, what size subproblem does it call next?', o: ['passUp(4)', 'passUp(3)', 'passUp(5)'], a: 0, why: 'Only the last 1 slot is fixed, so the next call handles the remaining n − 1 = 4 slots.' },
    { at: 5, q: 'What stops the recursion from running forever?', o: ['j reaching n − 1', 'The base case n <= 1'], a: 1, why: 'Without n <= 1, passUp would keep calling itself with 0, −1, −2, forever.' },
  ],
  build: {
    in: () => [[5, 1, 4, 2, 8]],
    lines: [
      [3, 'Stop when only one element remains.', 'Without the base case, recursion shrinks past 1 forever.'],
      [6, 'Compare each adjacent pair.', 'Without checking order, we never know which pairs need swapping.'],
      [7, 'Swap out-of-order neighbours.', 'Pairs are checked but never swapped.'],
      [8, 'Recurse on the remaining n − 1 elements.', 'We only bubble once, so only the single largest value moves to the end.'],
    ],
    traps: [
      [3, 'if (n <= 2) return;', 'if n <= 2:', 'Stopping at n = 2 skips the final pass over the first two items, leaving them unsorted.'],
      [6, 'if (nums[j] < nums[j + 1]) {', 'if nums[j] < nums[j + 1]:', 'Using < pushes smaller elements to the right, sorting in descending order.'],
    ],
    view: { bars: ['nums'], ptr: { nums: ['j'] } },
  },
  want: '[1, 2, 4, 5, 8]',
  more: [
    [() => [[4, 3, 2, 1]], '[1, 2, 3, 4]'],
    [() => [[2, 1]], '[1, 2]'],
  ],
  run(t) {
    const a = [5, 1, 4, 2, 8];
    const total = a.length;
    t('Start with n = 5', 'Each recursive call bubbles the largest element of nums[0..n-1] to index n − 1.', 9,
      arr('nums', a, { bars: true }), vars({ n: total }));
    const passUp = (n) => {
      if (n <= 1) {
        t('Base case n = 1', 'One bar left at index 0 is already sorted. Unwind the call stack.', 3,
          arr('nums', a, { bars: true, hi: all(total, 'ok') }), vars({ n }));
        return;
      }
      for (let j = 0; j < n - 1; j++) {
        if (a[j] > a[j + 1]) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
        }
      }
      t(`passUp(${n}) done`, `Bubbled ${a[n - 1]} to index ${n - 1}. Now recurse on the first ${n - 1} bars.`, 8,
        arr('nums', a, { bars: true, win: [0, n - 2], hi: rng(n - 1, total - 1, 'ok') }),
        vars({ n, locked: a[n - 1] }));
      passUp(n - 1);
    };
    passUp(total);
  },
});

addExt({
  n: 'a18', slug: 'recursive-insertion-sort', title: 'Recursive Insertion Sort', topic: 'Sorting', diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/recursive-insertion-sort',
  ask: 'Sort an array in ascending order using insertion sort where recursion advances the sorted prefix one element at a time.',
  input: 'nums = [12, 11, 13, 5, 6]',
  idea: 'Insert nums[i] into the already-sorted prefix nums[0..i-1] by shifting larger items right, then recursively call ins(i + 1) until i reaches the end.',
  time: 'O(n²)', space: 'O(n) call stack',
  code: `
def recInsertionSort(nums):
    def ins(i):
        if i >= len(nums):
            return
        key = nums[i]
        j = i - 1
        while j >= 0 and nums[j] > key:
            nums[j + 1] = nums[j]
            j -= 1
        nums[j + 1] = key
        ins(i + 1)
    ins(1)
    return nums`,
  java: C`
class Solution {
    public int[] recInsertionSort(int[] nums) { //@1
        ins(nums, 1); //@12
        return nums; //@13
    }
    void ins(int[] nums, int i) { //@2
        if (i >= nums.length) return; //@3,4
        int key = nums[i]; //@5
        int j = i - 1; //@6
        while (j >= 0 && nums[j] > key) { //@7
            nums[j + 1] = nums[j]; //@8
            j--; //@9
        }
        nums[j + 1] = key; //@10
        ins(nums, i + 1); //@11
    }
}`,
  cpp: C`
vector<int> recInsertionSort(vector<int>& nums) { //@1
    function<void(int)> ins = [&](int i) { //@2
        if (i >= (int)nums.size()) return; //@3,4
        int key = nums[i]; //@5
        int j = i - 1; //@6
        while (j >= 0 && nums[j] > key) { //@7
            nums[j + 1] = nums[j]; //@8
            j--; //@9
        }
        nums[j + 1] = key; //@10
        ins(i + 1); //@11
    };
    ins(1); //@12
    return nums; //@13
}`,
  cppTraps: [
    'while (j >= 0 && nums[j] < key) {',
    'nums[j] = key;',
  ],
  easy: [
    [4, 'Stop once index i steps past the end of the list.'],
    [6, 'Save item i as key and look at index i − 1.'],
    [9, 'Shift every bigger item on the left one space right.'],
    [11, 'Drop key into the open gap, then recurse on i + 1.'],
  ],
  quiz: [
    { at: 2, q: 'Why does ins start at index 1 instead of 0?', o: ['Index 0 alone is already sorted', 'Index 0 is skipped forever'], a: 0, why: 'A single-element prefix [nums[0]] needs no shifting, so insertion starts at the second element.' },
    { at: 4, q: 'After ins(3) inserts 5 into [11, 12, 13], what call happens next?', o: ['ins(2)', 'ins(4)'], a: 1, why: 'The prefix grows forward from left to right: index 3 is done, so ins(4) runs next.' },
  ],
  build: {
    in: () => [[12, 11, 13, 5, 6]],
    lines: [
      [3, 'Stop when i reaches the end of the array.', 'Without the base case, ins walks past the last index and crashes.'],
      [5, 'Save the current value before shifting anything right.', 'Without key, shifting overwrites the element being inserted.'],
      [7, 'Keep moving left while elements exceed key.', 'No larger items shift, so nothing moves into order.'],
      [10, 'Drop key into its sorted gap.', 'Larger elements shift right, but key is never placed back.'],
      [11, 'Recurse to insert the next element i + 1.', 'Only index 1 gets inserted; the rest of the array stays untouched.'],
    ],
    traps: [
      [7, 'while (j >= 0 && nums[j] < key) {', 'while j >= 0 and nums[j] < key:', 'Comparing with < inserts each item in descending order instead of ascending.'],
      [10, 'nums[j] = key;', 'nums[j] = key', 'The gap opened at j + 1, not j, so writing to j places key one slot too far left.'],
    ],
    view: { bars: ['nums'], ptr: { nums: ['i', 'j'] } },
  },
  want: '[5, 6, 11, 12, 13]',
  more: [
    [() => [[4, 3, 2, 1]], '[1, 2, 3, 4]'],
    [() => [[9, 2, 5, 2]], '[2, 2, 5, 9]'],
  ],
  run(t) {
    const a = [12, 11, 13, 5, 6];
    t('Start with ins(1)', 'Prefix [12] is sorted. Recursion inserts index 1, then 2, 3, 4.', 12,
      arr('nums', a, { bars: true, hi: { 0: 'ok' } }), vars({ i: 1 }));
    const ins = (i) => {
      if (i >= a.length) {
        t('Base case reached', 'i reached len(nums), so every element has been inserted.', 3,
          arr('nums', a, { bars: true, hi: all(a.length, 'ok') }), vars({ i }));
        return;
      }
      const key = a[i];
      let j = i - 1;
      while (j >= 0 && a[j] > key) {
        a[j + 1] = a[j];
        j--;
      }
      a[j + 1] = key;
      t(`ins(${i}): placed ${key}`, `Inserted ${key} at index ${j + 1}. Now recurse with ins(${i + 1}).`, 10,
        arr('nums', a, { bars: true, ptr: { i, ins: j + 1 }, hi: { ...rng(0, i, 'ok'), [j + 1]: 'on' } }),
        vars({ i, key, placedAt: j + 1 }));
      ins(i + 1);
    };
    ins(1);
  },
});

addExt({
  n: 'a19', slug: 'quick-sort', title: 'Quick Sort', topic: 'Sorting', diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/quick-sorting',
  ask: 'Sort an array in ascending order in place by partitioning around a pivot and sorting each side recursively.',
  input: 'nums = [10, 7, 8, 9, 1, 5]',
  idea: 'Pick the last element as pivot. Move everything ≤ pivot to the left using pointer i, drop the pivot at i (its final index!), then sort [lo..p−1] and [p+1..hi].',
  time: 'O(n log n) avg, O(n²) worst', space: 'O(log n) stack',
  code: `
def quickSort(nums):
    def partition(lo, hi):
        pivot = nums[hi]
        i = lo
        for j in range(lo, hi):
            if nums[j] <= pivot:
                nums[i], nums[j] = nums[j], nums[i]
                i += 1
        nums[i], nums[hi] = nums[hi], nums[i]
        return i
    def sort(lo, hi):
        if lo >= hi:
            return
        p = partition(lo, hi)
        sort(lo, p - 1)
        sort(p + 1, hi)
    sort(0, len(nums) - 1)
    return nums`,
  java: C`
class Solution {
    public int[] quickSort(int[] nums) { //@1
        sort(nums, 0, nums.length - 1); //@17
        return nums; //@18
    }
    int partition(int[] nums, int lo, int hi) { //@2
        int pivot = nums[hi]; //@3
        int i = lo; //@4
        for (int j = lo; j < hi; j++) { //@5
            if (nums[j] <= pivot) { //@6
                int tmp = nums[i]; nums[i] = nums[j]; nums[j] = tmp; //@7
                i++; //@8
            }
        }
        int tmp = nums[i]; nums[i] = nums[hi]; nums[hi] = tmp; //@9
        return i; //@10
    }
    void sort(int[] nums, int lo, int hi) { //@11
        if (lo >= hi) return; //@12,13
        int p = partition(nums, lo, hi); //@14
        sort(nums, lo, p - 1); //@15
        sort(nums, p + 1, hi); //@16
    }
}`,
  cpp: C`
vector<int> quickSort(vector<int>& nums) { //@1
    auto partition = [&](int lo, int hi) { //@2
        int pivot = nums[hi]; //@3
        int i = lo; //@4
        for (int j = lo; j < hi; j++) { //@5
            if (nums[j] <= pivot) { //@6
                swap(nums[i], nums[j]); //@7
                i++; //@8
            }
        }
        swap(nums[i], nums[hi]); //@9
        return i; //@10
    };
    function<void(int, int)> sort = [&](int lo, int hi) { //@11
        if (lo >= hi) return; //@12,13
        int p = partition(lo, hi); //@14
        sort(lo, p - 1); //@15
        sort(p + 1, hi); //@16
    };
    sort(0, (int)nums.size() - 1); //@17
    return nums; //@18
}`,
  cppTraps: [
    'if (nums[j] >= pivot) {',
    'nums[i] = nums[hi];',
  ],
  easy: [
    [4, 'Pick the rightmost value as pivot, and mark slot i = lo for smaller values.'],
    [8, 'Walk j from lo to hi − 1. Every value ≤ pivot swaps into slot i, and i moves right.'],
    [10, 'Swap the pivot into slot i — it is now in its final sorted home.'],
    [16, 'Recursively sort the left side [lo..p−1] and right side [p+1..hi].'],
  ],
  quiz: [
    { at: 2, q: 'First pivot is 5 in [10, 7, 8, 9, 1, 5]. After partition, which index holds 5?', o: ['Index 0', 'Index 1', 'Index 4'], a: 1, why: 'Only 1 is ≤ 5, so 1 goes to index 0 and pivot 5 swaps into index 1.' },
    { at: 3, q: 'Why do recursive calls skip index p (using p − 1 and p + 1)?', o: ['The pivot is already in its final spot', 'Index p is ignored'], a: 0, why: 'Everything left of p is ≤ pivot and everything right is > pivot, so p never needs to move again.' },
  ],
  build: {
    in: () => [[10, 7, 8, 9, 1, 5]],
    lines: [
      [3, 'Choose the last element as the pivot.', 'Without pivot, nothing can be compared during partitioning.'],
      [6, 'Keep elements smaller than or equal to the pivot on the left.', 'Without this check, values never move to the left side of the pivot.'],
      [9, 'Swap the pivot into its final slot i.', 'The pivot stays stuck at hi instead of separating the two halves.'],
      [14, 'Partition the current range and remember the pivot index p.', 'Without partitioning, neither half knows where to split.'],
      [15, 'Recursively sort the left side before the pivot.', 'Values smaller than the pivot are left unsorted.'],
    ],
    traps: [
      [6, 'if (nums[j] >= pivot) {', 'if nums[j] >= pivot:', 'Using >= puts larger values on the left, sorting descending instead of ascending.'],
      [9, 'nums[i] = nums[hi];', 'nums[i] = nums[hi]', 'Overwriting nums[i] loses the element that belonged on the right side of the pivot.'],
    ],
    view: { bars: ['nums'], win: ['nums', (v) => [v.lo, v.hi]], ptr: { nums: ['i', 'j'] } },
  },
  want: '[1, 5, 7, 8, 9, 10]',
  more: [
    [() => [[4, 3, 2, 1]], '[1, 2, 3, 4]'],
    [() => [[6, 2, 6, 1, 3]], '[1, 2, 3, 6, 6]'],
  ],
  run(t) {
    const a = [10, 7, 8, 9, 1, 5];
    const locked = new Set();
    const hiObj = (extra = {}) => {
      const h = {};
      locked.forEach((idx) => { h[idx] = 'ok'; });
      return { ...h, ...extra };
    };
    t('Unsorted bars', 'Pick the last bar as pivot, move all smaller bars left of it, then recurse on both sides.', 1,
      arr('nums', a, { bars: true }));
    const partition = (lo, hi) => {
      const pivot = a[hi];
      let i = lo;
      for (let j = lo; j < hi; j++) {
        if (a[j] <= pivot) {
          [a[i], a[j]] = [a[j], a[i]];
          i++;
        }
      }
      [a[i], a[hi]] = [a[hi], a[i]];
      locked.add(i);
      t(`Pivot ${pivot} → index ${i}`, `Partitioned [${lo}..${hi}] around pivot ${pivot}. Everything left of ${i} is ≤ ${pivot}.`, 9,
        arr('nums', a, { bars: true, win: [lo, hi], ptr: { lo, p: i, hi }, hi: hiObj({ [i]: 'on' }) }),
        vars({ lo, hi, pivot, p: i }));
      return i;
    };
    const sort = (lo, hi) => {
      if (lo >= hi) {
        if (lo === hi) locked.add(lo);
        return;
      }
      const p = partition(lo, hi);
      sort(lo, p - 1);
      sort(p + 1, hi);
    };
    sort(0, a.length - 1);
    t('Sorted', 'Every pivot landed in its final sorted slot.', 18,
      arr('nums', a, { bars: true, hi: all(a.length, 'ok') }));
  },
});

// ==================== Step 10 : Sliding Window ====================

addExt({
  n: 'a92', slug: 'fruit-into-baskets', title: 'Fruit Into Baskets', topic: 'Sliding Window', diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/fruit-into-baskets',
  ask: 'You have two baskets, each holding only one type of fruit. Pick a contiguous row of trees to maximize the total fruits collected.',
  input: 'fruits = [1, 2, 3, 2, 2]',
  idea: 'Find the longest contiguous window with at most 2 distinct values. Expand r and count each fruit; whenever more than 2 types sit inside, shrink l until only 2 remain.',
  time: 'O(n)', space: 'O(1)',
  code: `
def totalFruit(fruits):
    cnt = {}
    l = 0
    best = 0
    for r, f in enumerate(fruits):
        cnt[f] = cnt.get(f, 0) + 1
        while len(cnt) > 2:
            left = fruits[l]
            cnt[left] -= 1
            if cnt[left] == 0:
                cnt.pop(left)
            l += 1
        best = max(best, r - l + 1)
    return best`,
  java: C`
class Solution {
    public int totalFruit(int[] fruits) { //@1
        Map<Integer, Integer> cnt = new HashMap<>(); //@2
        int l = 0, best = 0; //@3,4
        for (int r = 0; r < fruits.length; r++) { //@5
            int f = fruits[r]; //@5
            cnt.put(f, cnt.getOrDefault(f, 0) + 1); //@6
            while (cnt.size() > 2) { //@7
                int left = fruits[l]; //@8
                cnt.put(left, cnt.get(left) - 1); //@9
                if (cnt.get(left) == 0) { //@10
                    cnt.remove(left); //@11
                }
                l++; //@12
            }
            best = Math.max(best, r - l + 1); //@13
        }
        return best; //@14
    }
}`,
  cpp: C`
int totalFruit(vector<int>& fruits) { //@1
    unordered_map<int, int> cnt; //@2
    int l = 0, best = 0; //@3,4
    for (int r = 0; r < (int)fruits.size(); r++) { //@5
        int f = fruits[r]; //@5
        cnt[f]++; //@6
        while (cnt.size() > 2) { //@7
            int left = fruits[l]; //@8
            cnt[left]--; //@9
            if (cnt[left] == 0) { //@10
                cnt.erase(left); //@11
            }
            l++; //@12
        }
        best = max(best, r - l + 1); //@13
    }
    return best; //@14
}`,
  cppTraps: [
    'while (cnt.size() >= 2) {',
    'best = max(best, r - l);',
  ],
  easy: [
    [4, 'Keep a count map for your two baskets and a window from l to r.'],
    [6, 'Move r forward and drop the new fruit into the count map.'],
    [12, 'If you now hold 3 types, remove fruits from the left until only 2 types remain.'],
    [13, 'Record the largest valid window length seen so far.'],
  ],
  quiz: [
    { at: 4, q: 'When fruit 3 enters at r = 2, the baskets hold {1: 1, 2: 1, 3: 1}. Which fruit leaves first?', o: ['1 (at l = 0)', '2 (at l = 1)', '3 (at r = 2)'], a: 0, why: 'We always shrink from the left edge l = 0, dropping fruit 1 until only 2 types remain.' },
    { at: 5, q: 'After dropping 1, the window is [2, 3]. Can we keep collecting 2s at r = 3 and r = 4?', o: ['Yes, both are already in the baskets', 'No, baskets are full'], a: 0, why: 'Types 2 and 3 are the two active basket types, so extra 2s extend the window to length 4.' },
  ],
  build: {
    in: () => [[1, 2, 3, 2, 2]],
    lines: [
      [6, 'Add the fruit at r into our basket counts.', 'Without counting incoming fruits, we never know when 3 types appear.'],
      [7, 'Check if the window holds more than 2 fruit types.', 'We collect every fruit type without shrinking the window.'],
      [11, 'Remove a fruit type completely when its count hits 0.', 'Zero-count keys linger in the map, so len(cnt) stays above 2 forever.'],
      [12, 'Move the left edge l rightward as we drop fruits.', 'l stays stuck, so the window keeps shrinking index 0 forever.'],
      [13, 'Update the longest valid window length.', 'We maintain valid windows but never record the best length.'],
    ],
    traps: [
      [7, 'while (cnt.size() >= 2) {', 'while len(cnt) >= 2:', 'Shrinking at 2 types only lets one fruit type stay in the baskets instead of two.'],
      [13, 'best = max(best, r - l);', 'best = max(best, r - l)', 'The inclusive window [l..r] has r − l + 1 trees, not r − l.'],
    ],
    view: { ptr: { fruits: ['l', 'r'] }, win: ['fruits', (v) => [v.l, v.r]] },
  },
  want: '4',
  more: [
    [() => [[1, 2, 1]], '3'],
    [() => [[0, 1, 2, 2]], '3'],
    [() => [[1, 2, 3, 4]], '2'],
  ],
  run(t) {
    const F = [1, 2, 3, 2, 2];
    const cnt = new Map();
    let l = 0, best = 0, bl = 0, br = 0;
    t('Empty baskets', 'Stretch a window [l..r] with at most 2 distinct fruit types.', 4,
      arr('fruits', F, { ptr: { l: 0, r: 0 } }), map('baskets', cnt), vars({ best }));
    for (let r = 0; r < F.length; r++) {
      const f = F[r];
      cnt.set(f, (cnt.get(f) || 0) + 1);
      const shrunk = cnt.size > 2;
      if (shrunk) {
        t(`Too many types at r = ${r}`, `Fruit ${f} brings us to ${cnt.size} types (${[...cnt.keys()].join(', ')}). Must shrink from l.`, 7,
          arr('fruits', F, { ptr: { l, r }, win: [l, r], hi: { ...rng(l, r - 1, 'on'), [r]: 'bad' } }),
          map('baskets', cnt), vars({ best, types: cnt.size }));
        while (cnt.size > 2) {
          const left = F[l];
          cnt.set(left, cnt.get(left) - 1);
          if (cnt.get(left) === 0) cnt.delete(left);
          l++;
        }
      }
      const len = r - l + 1;
      if (len > best) { best = len; bl = l; br = r; }
      t(`Window [${l}..${r}] (len ${len})`, `Valid baskets with ${cnt.size} type${cnt.size > 1 ? 's' : ''}. Best length so far is ${best}.`, 13,
        arr('fruits', F, { ptr: { l, r }, win: [l, r], hi: rng(l, r, 'on') }),
        map('baskets', cnt), vars({ len, best }));
    }
    t('Most fruits collected', `The longest valid stretch is [${bl}..${br}] = [${F.slice(bl, br + 1).join(', ')}] with ${best} fruits.`, 14,
      arr('fruits', F, { win: [bl, br], hi: rng(bl, br, 'ok') }), vars({ best }));
  },
});

// ==================== Step 17 : Tries ====================

addExt({
  n: 'a166', slug: 'implement-trie-2', title: 'Implement Trie - 2 (Prefix Tree)', topic: 'Trie', diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/trie-implementation-and-advanced-operations',
  ask: 'Implement a Trie supporting insert, countWordsEqualTo, countWordsStartingWith, and erase.',
  input: 'insert apple, apple, app; count apple; prefix app; erase apple; count apple; prefix app',
  idea: 'Instead of a boolean end flag, store two counters at every node: pre (how many inserted words pass through this node) and end (how many words finish exactly here).',
  time: 'O(word length) per call', space: 'O(total letters)',
  code: `
class Trie:
    def __init__(self):
        self.kids = {}
        self.end = 0
        self.pre = 0
    def insert(self, word):
        node = self
        for ch in word:
            node = node.kids.setdefault(ch, Trie())
            node.pre += 1
        node.end += 1
    def walk(self, s):
        node = self
        for ch in s:
            if ch not in node.kids:
                return None
            node = node.kids[ch]
        return node
    def countWordsEqualTo(self, word):
        node = self.walk(word)
        return node.end if node else 0
    def countWordsStartingWith(self, prefix):
        node = self.walk(prefix)
        return node.pre if node else 0
    def erase(self, word):
        if self.countWordsEqualTo(word) == 0:
            return
        node = self
        for ch in word:
            node = node.kids[ch]
            node.pre -= 1
        node.end -= 1`,
  java: C`
class Trie {
    Trie[] kids = new Trie[26]; //@3
    int end = 0; //@4
    int pre = 0; //@5
    public Trie() {} //@1,2
    public void insert(String word) { //@6
        Trie node = this; //@7
        for (char ch : word.toCharArray()) { //@8
            int k = ch - 'a';
            if (node.kids[k] == null) node.kids[k] = new Trie(); //@9
            node = node.kids[k]; //@9
            node.pre++; //@10
        }
        node.end++; //@11
    }
    Trie walk(String s) { //@12
        Trie node = this; //@13
        for (char ch : s.toCharArray()) { //@14
            int k = ch - 'a';
            if (node.kids[k] == null) return null; //@15,16
            node = node.kids[k]; //@17
        }
        return node; //@18
    }
    public int countWordsEqualTo(String word) { //@19
        Trie node = walk(word); //@20
        return node != null ? node.end : 0; //@21
    }
    public int countWordsStartingWith(String prefix) { //@22
        Trie node = walk(prefix); //@23
        return node != null ? node.pre : 0; //@24
    }
    public void erase(String word) { //@25
        if (countWordsEqualTo(word) == 0) return; //@26,27
        Trie node = this; //@28
        for (char ch : word.toCharArray()) { //@29
            node = node.kids[ch - 'a']; //@30
            node.pre--; //@31
        }
        node.end--; //@32
    }
}`,
  cpp: C`
class Trie { //@1
    unordered_map<char, Trie*> kids; //@3
    int end = 0; //@4
    int pre = 0; //@5
public:
    Trie() {} //@2
    void insert(string word) { //@6
        Trie* node = this; //@7
        for (char ch : word) { //@8
            if (!node->kids.count(ch)) node->kids[ch] = new Trie(); //@9
            node = node->kids[ch]; //@9
            node->pre++; //@10
        }
        node->end++; //@11
    }
    Trie* walk(string s) { //@12
        Trie* node = this; //@13
        for (char ch : s) { //@14
            if (!node->kids.count(ch)) return nullptr; //@15,16
            node = node->kids[ch]; //@17
        }
        return node; //@18
    }
    int countWordsEqualTo(string word) { //@19
        Trie* node = walk(word); //@20
        return node ? node->end : 0; //@21
    }
    int countWordsStartingWith(string prefix) { //@22
        Trie* node = walk(prefix); //@23
        return node ? node->pre : 0; //@24
    }
    void erase(string word) { //@25
        if (countWordsEqualTo(word) == 0) return; //@26,27
        Trie* node = this; //@28
        for (char ch : word) { //@29
            node = node->kids[ch]; //@30
            node->pre--; //@31
        }
        node->end--; //@32
    }
};`,
  cppTraps: [
    'node->end = 1;',
    'node->pre++;',
  ],
  easy: [
    [5, 'Every node tracks two counts: pre (words passing here) and end (words stopping here).'],
    [11, 'On insert, walk down creating missing letters, bump pre on every step, and bump end at the last node.'],
    [24, 'To count exact words or prefixes, walk to the last letter and read end or pre.'],
    [32, 'On erase, verify the word exists, then walk down subtracting 1 from pre and end.'],
  ],
  quiz: [
    { at: 3, q: 'After inserting "apple", "apple", and "app", what is `pre` on the second "p" node?', o: ['1', '2', '3'], a: 2, why: 'All three inserted words share the prefix "app", so pre is 3.' },
    { at: 6, q: 'We erase one copy of "apple". Should we delete its nodes from the trie?', o: ['No, another "apple" still uses them', 'Yes, remove all 5 letters'], a: 0, why: 'Decrementing pre and end leaves the path intact for the remaining copy of "apple" and "app".' },
  ],
  build: {
    calls: [
      ['insert', 'apple'], ['insert', 'apple'], ['insert', 'app'],
      ['countWordsEqualTo', 'apple'], ['countWordsStartingWith', 'app'],
      ['erase', 'apple'],
      ['countWordsEqualTo', 'apple'], ['countWordsStartingWith', 'app'],
    ],
    quiet: ['insert', 'erase'],
    lines: [
      [10, 'Increment the prefix counter on every node along the word.', 'Without pre++, prefix queries always return 0.'],
      [11, 'Increment the end counter at the final letter.', 'Without end++, exact-word counts always return 0.'],
      [16, 'Return None if a letter is missing during lookup.', 'Walking a missing letter crashes instead of returning 0.'],
      [31, 'Decrement the prefix counter when erasing a word.', 'Erasing leaves prefix counts inflated.'],
      [32, 'Decrement the end counter at the erased word’s last letter.', 'Erasing leaves exact word counts unchanged.'],
    ],
    traps: [
      [11, 'node->end = 1;', 'node.end = 1', 'Setting end to 1 instead of incrementing loses duplicate copies of the same word.'],
      [31, 'node->pre++;', 'node.pre += 1', 'Erasing must decrement pre; incrementing makes prefix counts grow instead of shrink.'],
    ],
    view: { hide: ['word', 's', 'prefix'] },
  },
  want: '[2, 3, 1, 2]',
  more: [
    [[['insert', 'cat'], ['insert', 'car'], ['insert', 'cat'], ['countWordsStartingWith', 'ca'], ['erase', 'cat'], ['countWordsEqualTo', 'cat'], ['erase', 'cat'], ['countWordsEqualTo', 'cat']], '[3, 1, 0]'],
    [[['insert', 'ab'], ['erase', 'abc'], ['countWordsEqualTo', 'ab'], ['countWordsStartingWith', 'a']], '[1, 1]'],
  ],
  run(t) {
    const mk = (ch) => ({ label: ch, end: 0, pre: 0, state: '', kids: [] });
    const root = mk('·');
    const clear = (n) => { n.state = ''; n.kids.forEach(clear); };
    const snap = (n) => ({
      label: n.label === '·' ? '·' : `${n.label} ${n.pre}`,
      end: n.end > 0,
      state: n.state,
      kids: n.kids.map(snap),
    });
    const doInsert = (w) => {
      clear(root); let cur = root; cur.state = 'on';
      for (const ch of w) {
        let k = cur.kids.find((x) => x.label === ch);
        if (!k) { k = mk(ch); cur.kids.push(k); k.state = 'ok'; } else k.state = 'on';
        k.pre++; cur = k;
      }
      cur.end++;
    };
    const walk = (s) => {
      clear(root); let cur = root; cur.state = 'on';
      for (const ch of s) {
        cur = cur.kids.find((x) => x.label === ch);
        if (!cur) return null;
        cur.state = 'on';
      }
      return cur;
    };
    t('Empty trie', 'Each node displays its letter and its prefix count (pre). A ring marks end > 0.', 3, ntree('trie', snap(root)));
    doInsert('apple');
    t('insert("apple")', 'Created 5 nodes, each with pre = 1. The final "e" has end = 1.', 11, ntree('trie', snap(root)));
    doInsert('apple');
    t('insert("apple") again', 'Reused the exact same nodes: every pre is now 2 and end at "e" is 2.', 11, ntree('trie', snap(root)));
    doInsert('app');
    t('insert("app")', 'Shared prefix "app" now has pre = 3, and the second "p" gets end = 1.', 11, ntree('trie', snap(root)));
    let nd = walk('apple'); nd.state = 'ok';
    t('countWordsEqualTo("apple")', `At "e", end = ${nd.end}. Returns ${nd.end}.`, 21, ntree('trie', snap(root)), vars({ result: nd.end }));
    nd = walk('app'); nd.state = 'ok';
    t('countWordsStartingWith("app")', `At second "p", pre = ${nd.pre}. Returns ${nd.pre}.`, 24, ntree('trie', snap(root)), vars({ result: nd.pre }));
    clear(root); let cur = root; cur.state = 'on';
    for (const ch of 'apple') { cur = cur.kids.find((x) => x.label === ch); cur.pre--; cur.state = 'bad'; }
    cur.end--;
    t('erase("apple")', 'Walked "apple", subtracting 1 from every pre and from end at "e". Nodes stay for the remaining words.', 32, ntree('trie', snap(root)));
    nd = walk('apple'); nd.state = 'ok';
    t('Counts after erase', `countWordsEqualTo("apple") = ${nd.end}, countWordsStartingWith("app") = ${walk('app').pre}.`, 21,
      ntree('trie', snap(root)), vars({ eqApple: nd.end, preApp: walk('app').pre }));
  },
});

addExt({
  n: 'a167', slug: 'longest-string-with-all-prefixes', title: 'Longest String with All Prefixes', topic: 'Trie', diff: 'Hard',
  url: 'https://takeuforward.org/practice/dsa/longest-word-with-all-prefixes',
  ask: 'Return the longest word in words such that every non-empty prefix of it is also present in words. Break ties alphabetically; return "" if none.',
  input: 'words = ["n", "ni", "nin", "ninj", "ninja", "ninga"]',
  idea: 'Insert every word into a trie marking word endings. Then walk each word down the trie — it is valid only if every single node along its path is marked as an end.',
  time: 'O(total characters)', space: 'O(total characters)',
  code: `
def completeString(words):
    root = {"kids": {}, "end": False}
    for w in words:
        node = root
        for ch in w:
            if ch not in node["kids"]:
                node["kids"][ch] = {"kids": {}, "end": False}
            node = node["kids"][ch]
        node["end"] = True
    best = ""
    for w in words:
        node = root
        ok = True
        for ch in w:
            node = node["kids"][ch]
            if not node["end"]:
                ok = False
                break
        if ok and (len(w) > len(best) or (len(w) == len(best) and w < best)):
            best = w
    return best`,
  java: C`
class Solution {
    static class Node {
        Node[] kids = new Node[26];
        boolean end = false;
    }
    public String completeString(String[] words) { //@1
        Node root = new Node(); //@2
        for (String w : words) { //@3
            Node node = root; //@4
            for (char ch : w.toCharArray()) { //@5
                int k = ch - 'a';
                if (node.kids[k] == null) node.kids[k] = new Node(); //@6,7
                node = node.kids[k]; //@8
            }
            node.end = true; //@9
        }
        String best = ""; //@10
        for (String w : words) { //@11
            Node node = root; //@12
            boolean ok = true; //@13
            for (char ch : w.toCharArray()) { //@14
                node = node.kids[ch - 'a']; //@15
                if (!node.end) { ok = false; break; } //@16,17,18
            }
            if (ok && (w.length() > best.length() || (w.length() == best.length() && w.compareTo(best) < 0))) { //@19
                best = w; //@20
            }
        }
        return best; //@21
    }
}`,
  cpp: C`
string completeString(vector<string>& words) { //@1
    struct Node { unordered_map<char, Node*> kids; bool end = false; };
    Node* root = new Node(); //@2
    for (auto& w : words) { //@3
        Node* node = root; //@4
        for (char ch : w) { //@5
            if (!node->kids.count(ch)) node->kids[ch] = new Node(); //@6,7
            node = node->kids[ch]; //@8
        }
        node->end = true; //@9
    }
    string best = ""; //@10
    for (auto& w : words) { //@11
        Node* node = root; //@12
        bool ok = true; //@13
        for (char ch : w) { //@14
            node = node->kids[ch]; //@15
            if (!node->end) { ok = false; break; } //@16,17,18
        }
        if (ok && (w.size() > best.size() || (w.size() == best.size() && w < best))) { //@19
            best = w; //@20
        }
    }
    return best; //@21
}`,
  cppTraps: [
    'if (node->end) { ok = false; break; }',
    'if (ok && w.size() > best.size()) {',
  ],
  easy: [
    [9, 'Insert every word into a trie and mark the end node of each word.'],
    [13, 'Now test every word one by one starting from the root.'],
    [18, 'If any letter along its path is NOT marked as a word end, disqualify it.'],
    [20, 'Keep the longest valid word, breaking ties by alphabetical order.'],
  ],
  quiz: [
    { at: 2, q: 'After building the trie, why is "ninga" disqualified?', o: ['"ning" is not marked as an end', '"n" is missing'], a: 0, why: 'The prefix "ning" exists as a path, but "ning" is not a complete word in the list.' },
    { at: 3, q: 'If both "ab" and "ba" have all prefixes present, which one should be returned?', o: ['"ab"', '"ba"'], a: 0, why: 'Both have length 2, and alphabetically "ab" comes before "ba".' },
  ],
  build: {
    in: () => [['n', 'ni', 'nin', 'ninj', 'ninja', 'ninga']],
    lines: [
      [9, 'Mark the final node of every inserted word.', 'No node is marked as a word ending, so every word fails the check.'],
      [16, 'Reject the word if any prefix node is not a word ending.', 'Words with missing prefixes pass as if they were complete.'],
      [19, 'Compare length first, then alphabetical order on ties.', 'Every valid word triggers the body or none does.'],
      [20, 'Save the new best complete string.', 'We check every word correctly but never update best.'],
    ],
    traps: [
      [16, 'if (node->end) { ok = false; break; }', 'if node["end"]:', 'Missing `not` rejects complete strings instead of incomplete ones.'],
      [19, 'if (ok && w.size() > best.size()) {', 'if ok and len(w) > len(best):', 'Ignoring ties can keep the alphabetically larger word when two share max length.'],
    ],
    view: { hide: ['ch'] },
  },
  want: '"ninja"',
  more: [
    [() => [['b', 'ba', 'a', 'ab']], '"ab"'],
    [() => [['ab', 'bc']], '""'],
  ],
  run(t) {
    const words = ['n', 'ni', 'nin', 'ninj', 'ninja', 'ninga'];
    const root = { label: '·', end: false, state: '', kids: [] };
    const clear = (n) => { n.state = ''; n.kids.forEach(clear); };
    t('Empty trie', 'We will insert every word into the trie, then check which paths have a ring on every single node.', 2,
      ntree('trie', root), arr('words', words, { wide: true }));
    for (const w of words) {
      let cur = root;
      for (const ch of w) {
        let k = cur.kids.find((x) => x.label === ch);
        if (!k) { k = { label: ch, end: false, state: '', kids: [] }; cur.kids.push(k); }
        cur = k;
      }
      cur.end = true;
    }
    t('Trie built', 'Notice "n → i → n → j → a" has a ring on every node, while "ninga" skips the ring on "g".', 9,
      ntree('trie', root), arr('words', words, { wide: true }));
    let best = '';
    for (let idx = 0; idx < words.length; idx++) {
      const w = words[idx];
      clear(root);
      let cur = root, ok = true;
      for (const ch of w) {
        cur = cur.kids.find((x) => x.label === ch);
        if (!cur.end) { cur.state = 'bad'; ok = false; break; }
        cur.state = 'ok';
      }
      if (ok && (w.length > best.length || (w.length === best.length && w < best))) best = w;
      if (w === 'ninja' || w === 'ninga') {
        t(`Check "${w}"`, ok ? `Every prefix of "${w}" is marked as an end. Update best = "${best}".` : `Stopped at "${cur.label}" — missing end ring! Disqualified.`, ok ? 20 : 16,
          ntree('trie', root), arr('words', words, { wide: true, hi: { [idx]: ok ? 'ok' : 'bad' } }), vars({ best: `"${best}"` }));
      }
    }
    clear(root);
    let cur = root;
    for (const ch of best) { cur = cur.kids.find((x) => x.label === ch); cur.state = 'ok'; }
    t('Answer: "ninja"', '"ninja" is the longest word with every single prefix present in words.', 21,
      ntree('trie', root), vars({ best: `"${best}"` }));
  },
});

addExt({
  n: 'a168', slug: 'number-of-distinct-substrings', title: 'Number of Distinct Substrings in a String', topic: 'Trie', diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/number-of-distinct-substrings-in-a-string',
  ask: 'Count the total number of distinct substrings of a string s (including the empty substring).',
  input: 's = "abab"',
  idea: 'Every substring is a prefix of some suffix. Insert every suffix s[i..] into a trie: each brand-new node corresponds to one distinct non-empty substring. Add 1 for the empty string.',
  time: 'O(n²)', space: 'O(n²)',
  code: `
def countDistinctSubstrings(s):
    root = {}
    count = 0
    for i in range(len(s)):
        node = root
        for j in range(i, len(s)):
            ch = s[j]
            if ch not in node:
                node[ch] = {}
                count += 1
            node = node[ch]
    return count + 1`,
  java: C`
class Solution {
    static class Node {
        Node[] kids = new Node[26];
    }
    public int countDistinctSubstrings(String s) { //@1
        Node root = new Node(); //@2
        int count = 0; //@3
        for (int i = 0; i < s.length(); i++) { //@4
            Node node = root; //@5
            for (int j = i; j < s.length(); j++) { //@6
                int k = s.charAt(j) - 'a'; //@7
                if (node.kids[k] == null) { //@8
                    node.kids[k] = new Node(); //@9
                    count++; //@10
                }
                node = node.kids[k]; //@11
            }
        }
        return count + 1; //@12
    }
}`,
  cpp: C`
int countDistinctSubstrings(string s) { //@1
    struct Node { unordered_map<char, Node*> kids; };
    Node* root = new Node(); //@2
    int count = 0; //@3
    for (int i = 0; i < (int)s.size(); i++) { //@4
        Node* node = root; //@5
        for (int j = i; j < (int)s.size(); j++) { //@6
            char ch = s[j]; //@7
            if (!node->kids.count(ch)) { //@8
                node->kids[ch] = new Node(); //@9
                count++; //@10
            }
            node = node->kids[ch]; //@11
        }
    }
    return count + 1; //@12
}`,
  cppTraps: [
    'if (node->kids.count(ch)) {',
    'node = root;',
  ],
  easy: [
    [3, 'Start with an empty trie root and count = 0.'],
    [5, 'For each starting index i, start walking from the root again.'],
    [10, 'Extend character by character. Every time you create a new node, add 1 to count.'],
    [12, 'Return count + 1 to include the empty substring.'],
  ],
  quiz: [
    { at: 2, q: 'We insert suffix "abab" starting from index 0. How many new nodes are created?', o: ['2', '4', '10'], a: 1, why: 'The trie was empty, so all 4 letters (a, b, a, b) create new nodes: "a", "ab", "aba", "abab".' },
    { at: 4, q: 'Suffix "ab" (from index 2) matches an existing path. How many new nodes does it add?', o: ['0', '1', '2'], a: 0, why: 'Both "a" and "ab" are already in the trie, so duplicates are automatically skipped!' },
  ],
  build: {
    in: () => ['abab'],
    lines: [
      [5, 'Reset to the root for every starting index i.', 'Each suffix continues from the previous suffix instead of starting at root.'],
      [8, 'Only create a node when this letter branch is missing.', 'Without checking, existing nodes get overwritten and double-counted.'],
      [10, 'Count each newly created trie node.', 'The trie is built, but we never count its nodes.'],
      [11, 'Move down into the child node for the next letter.', 'We stay at the same node instead of walking down the suffix.'],
    ],
    traps: [
      [8, 'if (node->kids.count(ch)) {', 'if ch in node:', 'Inverted check only enters when the character already exists, never growing new paths.'],
      [11, 'node = root;', 'node = root', 'Jumping back to root on every letter only counts single characters instead of substrings.'],
    ],
    view: { hide: ['ch'] },
  },
  want: '8',
  more: [
    [() => ['aaa'], '4'],
    [() => ['ab'], '4'],
  ],
  run(t) {
    const s = 'abab';
    const root = { label: '·', state: '', kids: [] };
    const clear = (n) => { n.state = ''; n.kids.forEach(clear); };
    let count = 0;
    t('Empty trie', 'Each new node we create counts one distinct substring. The root itself stands for "".', 2,
      ntree('trie', root), arr('s', s), vars({ count, total: 1 }));
    for (let i = 0; i < s.length; i++) {
      clear(root);
      let cur = root, added = 0;
      for (let j = i; j < s.length; j++) {
        const ch = s[j];
        let k = cur.kids.find((x) => x.label === ch);
        if (!k) { k = { label: ch, state: 'ok', kids: [] }; cur.kids.push(k); count++; added++; }
        else k.state = 'on';
        cur = k;
      }
      t(`Suffix "${s.slice(i)}"`, added ? `Added ${added} new node${added > 1 ? 's' : ''} (green). Reused duplicates stay blue.` : `All letters of "${s.slice(i)}" already existed in the trie — 0 new nodes!`, 10,
        ntree('trie', root), arr('s', s, { win: [i, s.length - 1], ptr: { i } }), vars({ count, added }));
    }
    clear(root);
    t('Distinct substrings = 8', `${count} non-empty nodes + 1 empty substring "" = ${count + 1}.`, 12,
      ntree('trie', root), vars({ nodes: count, answer: count + 1 }));
  },
});

// ==================== Step 18 : Strings (DP) ====================

addExt({
  n: 'a169', slug: 'count-palindromic-subsequences', title: 'Count palindromic subsequence in given string', topic: 'DP · Multidimensional', diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/count-palindromic-subsequences',
  ask: 'Count the total number of non-empty palindromic subsequences in a string s (subsequences at different indices count separately).',
  input: 's = "aab"',
  idea: 'Let dp[i][j] be the count in substring s[i..j]. Single letters have 1 palindrome. If s[i] == s[j], add the two shorter subproblems plus 1 for the pair itself; otherwise subtract their overlap dp[i+1][j−1].',
  time: 'O(n²)', space: 'O(n²)',
  code: `
def countPalindromicSubseq(s):
    n = len(s)
    dp = [[0] * n for _ in range(n)]
    for i in range(n):
        dp[i][i] = 1
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            if s[i] == s[j]:
                dp[i][j] = dp[i + 1][j] + dp[i][j - 1] + 1
            else:
                dp[i][j] = dp[i + 1][j] + dp[i][j - 1] - dp[i + 1][j - 1]
    return dp[0][n - 1]`,
  java: C`
class Solution {
    public int countPalindromicSubseq(String s) { //@1
        int n = s.length(); //@2
        int[][] dp = new int[n][n]; //@3
        for (int i = 0; i < n; i++) { //@4
            dp[i][i] = 1; //@5
        }
        for (int len = 2; len <= n; len++) { //@6
            for (int i = 0; i + len <= n; i++) { //@7
                int j = i + len - 1; //@8
                if (s.charAt(i) == s.charAt(j)) { //@9
                    dp[i][j] = dp[i + 1][j] + dp[i][j - 1] + 1; //@10
                } else { //@11
                    dp[i][j] = dp[i + 1][j] + dp[i][j - 1] - dp[i + 1][j - 1]; //@12
                }
            }
        }
        return dp[0][n - 1]; //@13
    }
}`,
  cpp: C`
int countPalindromicSubseq(string s) { //@1
    int n = s.size(); //@2
    vector<vector<int>> dp(n, vector<int>(n, 0)); //@3
    for (int i = 0; i < n; i++) { //@4
        dp[i][i] = 1; //@5
    }
    for (int len = 2; len <= n; len++) { //@6
        for (int i = 0; i + len <= n; i++) { //@7
            int j = i + len - 1; //@8
            if (s[i] == s[j]) { //@9
                dp[i][j] = dp[i + 1][j] + dp[i][j - 1] + 1; //@10
            } else { //@11
                dp[i][j] = dp[i + 1][j] + dp[i][j - 1] - dp[i + 1][j - 1]; //@12
            }
        }
    }
    return dp[0][n - 1]; //@13
}`,
  cppTraps: [
    'dp[i][j] = dp[i + 1][j] + dp[i][j - 1];',
    'dp[i][j] = dp[i + 1][j] + dp[i][j - 1];',
  ],
  easy: [
    [5, 'Every single letter is a palindrome of count 1 along the diagonal.'],
    [8, 'Fill longer and longer substrings s[i..j] from length 2 up to n.'],
    [10, 'Matching ends? Add left, down, and +1 for the new pair (plus every inner palindrome wrapped by them).'],
    [12, 'Different ends? Add left and down, then subtract the diagonal overlap counted twice.'],
  ],
  quiz: [
    { at: 2, q: 'For s[0..1] = "aa", both ends match. What is dp[0][1]?', o: ['2', '3', '4'], a: 1, why: 'dp[1][1] + dp[0][0] + 1 = 1 + 1 + 1 = 3 ("a", "a", and "aa").' },
    { at: 4, q: 'When s[i] != s[j], why do we subtract dp[i+1][j−1]?', o: ['It was counted in both dp[i+1][j] and dp[i][j−1]', 'To remove single letters'], a: 0, why: 'Subsequences strictly inside s[i+1..j−1] belong to both sub-ranges, so inclusion-exclusion removes the duplicate count.' },
  ],
  build: {
    in: () => ['aab'],
    lines: [
      [5, 'Initialize every single-character range to 1.', 'Without the diagonal base case, every cell stays 0.'],
      [9, 'Check if the two ends of s[i..j] match.', 'Matching and mismatching ends use different formulas.'],
      [10, 'When ends match, add the two sub-ranges plus 1.', 'Matching ends contribute nothing to the table.'],
      [12, 'When ends differ, add the sub-ranges and subtract the overlap.', 'Mismatching ranges stay 0 instead of carrying counts forward.'],
    ],
    traps: [
      [10, 'dp[i][j] = dp[i + 1][j] + dp[i][j - 1];', 'dp[i][j] = dp[i + 1][j] + dp[i][j - 1]', 'Forgetting + 1 misses the palindrome formed by pairing s[i] and s[j] themselves.'],
      [12, 'dp[i][j] = dp[i + 1][j] + dp[i][j - 1];', 'dp[i][j] = dp[i + 1][j] + dp[i][j - 1]', 'Forgetting − dp[i + 1][j − 1] double-counts every palindrome strictly inside the middle.'],
    ],
    view: { grid: ['dp'], hide: ['length'] },
  },
  want: '4',
  more: [
    [() => ['bccb'], '9'],
    [() => ['abcd'], '4'],
  ],
  run(t) {
    const s = 'aab';
    const n = s.length;
    const labels = [...s];
    const dp = Array.from({ length: n }, () => Array(n).fill(0));
    for (let i = 0; i < n; i++) dp[i][i] = 1;
    t('Single-letter base cases', 'Every diagonal cell dp[i][i] = 1 because each single character is a palindrome.', 5,
      grid('dp', dp, { rows: labels, cols: labels, hi: { '0,0': 'ok', '1,1': 'ok', '2,2': 'ok' } }));
    for (let len = 2; len <= n; len++) {
      for (let i = 0; i + len <= n; i++) {
        const j = i + len - 1;
        if (s[i] === s[j]) {
          dp[i][j] = dp[i + 1][j] + dp[i][j - 1] + 1;
          t(`"${s.slice(i, j + 1)}" (match)`, `s[${i}] == s[${j}] == "${s[i]}": ${dp[i + 1][j]} + ${dp[i][j - 1]} + 1 = ${dp[i][j]}.`, 10,
            grid('dp', dp, { rows: labels, cols: labels, hi: { [`${i + 1},${j}`]: 'on', [`${i},${j - 1}`]: 'on', [`${i},${j}`]: 'ok' } }),
            vars({ i, j, sub: `"${s.slice(i, j + 1)}"`, val: dp[i][j] }));
        } else {
          dp[i][j] = dp[i + 1][j] + dp[i][j - 1] - dp[i + 1][j - 1];
          t(`"${s.slice(i, j + 1)}" (differ)`, `s[${i}] != s[${j}]: ${dp[i + 1][j]} + ${dp[i][j - 1]} − ${dp[i + 1][j - 1]} = ${dp[i][j]}.`, 12,
            grid('dp', dp, { rows: labels, cols: labels, hi: { [`${i + 1},${j}`]: 'on', [`${i},${j - 1}`]: 'on', [`${i + 1},${j - 1}`]: 'bad', [`${i},${j}`]: 'ok' } }),
            vars({ i, j, sub: `"${s.slice(i, j + 1)}"`, val: dp[i][j] }));
        }
      }
    }
    t('Answer in top-right cell', `dp[0][${n - 1}] = ${dp[0][n - 1]} ("a", "a", "b", "aa").`, 13,
      grid('dp', dp, { rows: labels, cols: labels, hi: { [`0,${n - 1}`]: 'ok' } }), vars({ answer: dp[0][n - 1] }));
  },
});
