// Striver's A2Z DSA Sheet (non-LeetCode) — Step 11 : Heaps (8) + Step 12 : Greedy Algorithms (7).
import { addExt } from './reg.js';
import { arr, ivals, tree, vars, all } from '../trace.js';

const HE = 'Step 11 : Heaps [Learning, Medium, Hard Problems]';
const GR = 'Step 12 : Greedy Algorithms [Easy, Medium/Hard]';

const hPush = (h, x, max = false) => {
  h.push(x);
  let i = h.length - 1;
  while (i > 0) {
    const p = (i - 1) >> 1;
    const swap = max ? h[i] > h[p] : h[i] < h[p];
    if (!swap) break;
    [h[i], h[p]] = [h[p], h[i]];
    i = p;
  }
};
const hPop = (h, max = false) => {
  const top = h[0];
  const last = h.pop();
  if (h.length) {
    h[0] = last;
    let i = 0;
    while (2 * i + 1 < h.length) {
      let best = 2 * i + 1;
      if (best + 1 < h.length && (max ? h[best + 1] > h[best] : h[best + 1] < h[best])) best++;
      if (max ? h[i] >= h[best] : h[i] <= h[best]) break;
      [h[i], h[best]] = [h[best], h[i]];
      i = best;
    }
  }
  return top;
};

// ---------- Step 11 : Heaps ----------

addExt({
  n: 'a93', slug: 'intro-to-priority-queues-heaps',
  title: 'Introduction to Priority Queues using Binary Heaps',
  topic: HE, diff: 'Easy',
  url: 'https://takeuforward.org/data-structure/introduction-to-priority-queues-using-binary-heaps',
  ask: 'Insert all elements of nums into a max-priority queue backed by a binary heap and return them extracted in descending priority order.',
  input: 'nums = [4, 2, 8, 1, 5]',
  idea: 'A binary max-heap keeps the highest-priority item at index 0. Negate values to turn Python\'s min-heap into a max-priority queue.',
  time: 'O(n log n)', space: 'O(n)',
  code: `
def pqOrder(nums):
    heap = []
    for x in nums:
        heappush(heap, -x)
    out = []
    while heap:
        top = -heappop(heap)
        out.append(top)
    return out`,
  cpp: `
vector<int> pqOrder(vector<int>& nums) { //@1
    priority_queue<int> heap; //@2
    for (int x : nums) { //@3
        heap.push(x); //@4
    }
    vector<int> out; //@5
    while (!heap.empty()) { //@6
        int top = heap.top(); heap.pop(); //@7
        out.push_back(top); //@8
    }
    return out; //@9
}`,
  cppTraps: [
    'priority_queue<int, vector<int>, greater<int>> heap;',
    'int top = -heap.top(); heap.pop();',
  ],
  java: `
List<Integer> pqOrder(int[] nums) { //@1
    PriorityQueue<Integer> heap = new PriorityQueue<>(Collections.reverseOrder()); //@2
    for (int x : nums) { //@3
        heap.add(x); //@4
    }
    List<Integer> out = new ArrayList<>(); //@5
    while (!heap.isEmpty()) { //@6
        int top = heap.poll(); //@7
        out.add(top); //@8
    }
    return out; //@9
}`,
  easy: [
    [4, 'Push each value negated so the largest original number sits at the top of the min-heap.'],
    [7, 'Pop the minimum negated value and negate it back to recover the highest-priority element.'],
    [8, 'Append each extracted element in descending order until the heap is empty.'],
  ],
  quiz: [
    { at: 2, q: 'After pushing 4, 2, 8 into a max-priority queue, which value sits at the root?', o: ['2', '4', '8'], a: 2, why: 'A max-heap always keeps the largest element at index 0.' },
    { at: 7, q: 'What is the time complexity of extracting the top element from a heap of size n?', o: ['O(1)', 'O(log n)', 'O(n)'], a: 1, why: 'The last leaf moves to the root and sifts down at most the tree height, log n.' },
  ],
  build: {
    in: () => [[4, 2, 8, 1, 5]],
    lines: [
      [4, 'Push each value into the heap negated so the largest comes out first.', 'Every element is stored in max-priority order.'],
      [7, 'Pop the top and flip the sign back to get the actual maximum.', 'top now holds the next highest-priority number.'],
      [8, 'Append top to the output list.', 'out grows from largest to smallest.'],
    ],
    traps: [
      [4, 'heap.add(x); // min-heap', 'heappush(heap, x)', 'Without negating, Python\'s heap extracts the smallest values first.'],
      [7, 'int top = -heap.poll();', 'top = heappop(heap)', 'Forgetting to negate back leaves every extracted value negative.'],
    ],
  },
  want: '[8, 5, 4, 2, 1]',
  more: [
    [() => [[3, 3, 1]], '[3, 3, 1]'],
    [() => [[-2, 7, 0]], '[7, 0, -2]'],
  ],
  run(t) {
    const nums = [4, 2, 8, 1, 5];
    const heap = [];
    const out = [];
    t('Start', 'Build a max-priority queue by pushing each number into the binary heap.', 2, arr('nums', nums), tree('heap', heap), arr('out', out));
    nums.forEach((x, i) => {
      hPush(heap, x, true);
      t(`Push ${x}`, `Insert ${x} and sift up so every parent is >= its children. Root is ${heap[0]}.`, 4, arr('nums', nums, { ptr: { i }, hi: { [i]: 'on' } }), tree('heap', heap, { hi: { 0: 'ok' } }), arr('out', out));
    });
    while (heap.length) {
      const top = hPop(heap, true);
      out.push(top);
      t(`Extract ${top}`, `Remove max ${top} from the root and sift the last leaf down.`, 7, tree('heap', heap, heap.length ? { hi: { 0: 'on' } } : {}), arr('out', out, { hi: { [out.length - 1]: 'ok' } }), vars({ top }));
    }
    t('Done', 'All elements extracted in descending priority order: [8, 5, 4, 2, 1].', 9, tree('heap', heap), arr('out', out, { hi: all(out.length, 'ok') }));
  },
});

addExt({
  n: 'a94', slug: 'min-max-heap-implementation',
  title: 'Min Heap and Max Heap Implementation',
  topic: HE, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/implement-min-heap',
  ask: 'Implement a binary MinHeap supporting push (sift-up) and pop (sift-down) using an array with parent (i - 1) // 2 and children 2*i + 1, 2*i + 2.',
  input: 'push(5), push(3), push(8), push(1), push(4), pop(), pop(), pop()',
  idea: 'Append at the end and bubble up while smaller than parent. On pop, move the last leaf to index 0 and sift down toward the smaller child.',
  time: 'O(log n)', space: 'O(n)',
  code: `
class MinHeap:
    def __init__(self):
        self.h = []
    def push(self, x):
        h = self.h
        h.append(x)
        i = len(h) - 1
        while i > 0 and h[i] < h[(i - 1) // 2]:
            p = (i - 1) // 2
            h[i], h[p] = h[p], h[i]
            i = p
    def pop(self):
        h = self.h
        top = h[0]
        last = h.pop()
        if h:
            h[0] = last
            i = 0
            n = len(h)
            while 2 * i + 1 < n:
                s = 2 * i + 1
                if s + 1 < n and h[s + 1] < h[s]:
                    s += 1
                if h[i] <= h[s]:
                    break
                h[i], h[s] = h[s], h[i]
                i = s
        return top`,
  cpp: `
class MinHeap { //@1
    vector<int> h; //@2,3
public:
    void push(int x) { //@4,5
        h.push_back(x); //@6
        int i = (int)h.size() - 1; //@7
        while (i > 0 && h[i] < h[(i - 1) / 2]) { //@8
            int p = (i - 1) / 2; //@9
            swap(h[i], h[p]); //@10
            i = p; //@11
        }
    }
    int pop() { //@12,13
        int top = h[0]; //@14
        int last = h.back(); h.pop_back(); //@15
        if (!h.empty()) { //@16
            h[0] = last; //@17
            int i = 0, n = h.size(); //@18,19
            while (2 * i + 1 < n) { //@20
                int s = 2 * i + 1; //@21
                if (s + 1 < n && h[s + 1] < h[s]) { //@22
                    s++; //@23
                }
                if (h[i] <= h[s]) { //@24
                    break; //@25
                }
                swap(h[i], h[s]); //@26
                i = s; //@27
            }
        }
        return top; //@28
    }
};`,
  cppTraps: [
    'if (s + 1 < n && h[s + 1] > h[s])',
    'if (h[i] >= h[s])',
  ],
  java: `
class MinHeap { //@1
    List<Integer> h = new ArrayList<>(); //@2,3
    void push(int x) { //@4,5
        h.add(x); //@6
        int i = h.size() - 1; //@7
        while (i > 0 && h.get(i) < h.get((i - 1) / 2)) { //@8
            int p = (i - 1) / 2; //@9
            Collections.swap(h, i, p); //@10
            i = p; //@11
        }
    }
    int pop() { //@12,13
        int top = h.get(0); //@14
        int last = h.remove(h.size() - 1); //@15
        if (!h.isEmpty()) { //@16
            h.set(0, last); //@17
            int i = 0, n = h.size(); //@18,19
            while (2 * i + 1 < n) { //@20
                int s = 2 * i + 1; //@21
                if (s + 1 < n && h.get(s + 1) < h.get(s)) { //@22
                    s++; //@23
                }
                if (h.get(i) <= h.get(s)) { //@24
                    break; //@25
                }
                Collections.swap(h, i, s); //@26
                i = s; //@27
            }
        }
        return top; //@28
    }
}`,
  easy: [
    [10, 'Sift up: swap the newly appended element with its parent while it is smaller.'],
    [17, 'Move the last element into the root slot so the tree stays complete after removing the minimum.'],
    [23, 'Pick the smaller of the two children before comparing with the current node.'],
    [26, 'Sift down: swap with the smaller child until the min-heap invariant holds again.'],
  ],
  quiz: [
    { at: 3, q: 'In a 0-indexed array heap, what are the children of node at index i?', o: ['i + 1 and i + 2', '2*i + 1 and 2*i + 2', '2*i and 2*i + 1'], a: 1, why: 'Each level doubles in size, placing the children of index i at 2*i + 1 and 2*i + 2.' },
    { at: 7, q: 'Why do we move the last leaf to index 0 on pop() instead of shifting the array?', o: ['To preserve completeness and achieve O(log n) pop', 'To avoid sorting duplicates', 'Because index 0 cannot be deleted'], a: 0, why: 'Replacing the root with the last leaf keeps the binary tree complete with zero array shifting.' },
  ],
  build: {
    calls: [['push', 5], ['push', 3], ['push', 8], ['push', 1], ['push', 4], ['pop'], ['pop'], ['pop']],
    quiet: ['push'],
    lines: [
      [10, 'Swap the node with its parent to bubble it up.', 'The smaller value moves closer to the root.'],
      [11, 'Follow the node to its parent index so sifting continues.', 'Next iteration checks the new parent.'],
      [17, 'Place the removed last leaf at the root index.', 'The root now holds a temporary value ready to sift down.'],
      [23, 'Switch to the right child when it is smaller than the left child.', 's always points at the smaller child.'],
      [26, 'Swap the parent down with its smaller child.', 'The smaller child rises above its parent.'],
    ],
    traps: [
      [23, 'if (s + 1 < n && h.get(s + 1) > h.get(s)) s++;', 's = s', 'Ignoring the right child can swap the root with a larger value, breaking the min-heap order.'],
      [26, 'h.set(i, h.get(s));', 'h[i] = h[s]', 'Overwriting instead of swapping loses the displaced parent value and duplicates the child.'],
    ],
  },
  want: '[1, 3, 4]',
  more: [
    [[['push', 9], ['push', 2], ['push', 7], ['push', 2], ['pop'], ['pop'], ['pop']], '[2, 2, 7]'],
    [[['push', 1], ['push', 5], ['push', 3], ['push', 6], ['push', 7], ['pop'], ['pop']], '[1, 3]'],
  ],
  run(t) {
    const h = [];
    const ops = [5, 3, 8, 1, 4];
    t('Empty MinHeap', 'A MinHeap stores a complete binary tree inside a flat array h.', 3, tree('heap', h), arr('h', h));
    for (const x of ops) {
      h.push(x);
      let i = h.length - 1;
      t(`Append ${x}`, `Append ${x} at index ${i}. Now sift it up if smaller than its parent.`, 6, tree('heap', h, { hi: { [i]: 'on' } }), arr('h', h, { hi: { [i]: 'on' } }));
      while (i > 0 && h[i] < h[(i - 1) >> 1]) {
        const p = (i - 1) >> 1;
        [h[i], h[p]] = [h[p], h[i]];
        t(`Sift up ${x}`, `${h[p]} < ${h[i]}: swap index ${i} with parent index ${p}.`, 10, tree('heap', h, { hi: { [p]: 'ok', [i]: 'on' } }), arr('h', h, { hi: { [p]: 'ok', [i]: 'on' } }));
        i = p;
      }
    }
    const popped = [];
    for (let k = 0; k < 3; k++) {
      const top = h[0];
      const last = h.pop();
      popped.push(top);
      h[0] = last;
      t(`Pop ${top}`, `Save min ${top}, move last leaf ${last} to root, and prepare to sift down.`, 17, tree('heap', h, { hi: { 0: 'on' } }), arr('h', h, { hi: { 0: 'on' } }), arr('popped', popped));
      let i = 0;
      while (2 * i + 1 < h.length) {
        let s = 2 * i + 1;
        if (s + 1 < h.length && h[s + 1] < h[s]) s++;
        if (h[i] <= h[s]) break;
        [h[i], h[s]] = [h[s], h[i]];
        t('Sift down', `Swap ${h[s]} down with smaller child ${h[i]} at index ${s}.`, 26, tree('heap', h, { hi: { [i]: 'ok', [s]: 'on' } }), arr('h', h, { hi: { [i]: 'ok', [s]: 'on' } }), arr('popped', popped));
        i = s;
      }
    }
    t('Done', 'Three pops returned [1, 3, 4] while the remaining elements stay a valid min-heap.', 28, tree('heap', h, { hi: all(h.length, 'ok') }), arr('popped', popped, { hi: all(popped.length, 'ok') }));
  },
});

addExt({
  n: 'a95', slug: 'check-array-is-min-heap',
  title: 'Check if an array represents a min-heap or not',
  topic: HE, diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/check-if-an-array-represents-a-min-heap-',
  ask: 'Return True if array nums represents a valid binary min-heap (every parent is less than or equal to its children), otherwise False.',
  input: 'nums = [10, 20, 15, 25, 30, 12]',
  idea: 'Only internal nodes (indices 0 .. n // 2 - 1) have children. Verify left and right child bounds and check parent <= child for each one.',
  time: 'O(n)', space: 'O(1)',
  code: `
def isMinHeap(nums):
    n = len(nums)
    for i in range(n // 2):
        left = 2 * i + 1
        right = 2 * i + 2
        if left < n and nums[i] > nums[left]:
            return False
        if right < n and nums[i] > nums[right]:
            return False
    return True`,
  cpp: `
bool isMinHeap(vector<int>& nums) { //@1
    int n = nums.size(); //@2
    for (int i = 0; i < n / 2; i++) { //@3
        int left = 2 * i + 1; //@4
        int right = 2 * i + 2; //@5
        if (left < n && nums[i] > nums[left]) { //@6
            return false; //@7
        }
        if (right < n && nums[i] > nums[right]) { //@8
            return false; //@9
        }
    }
    return true; //@10
}`,
  cppTraps: [
    'if (left < n && nums[i] < nums[left])',
    'for (int i = 0; i < n / 2 - 1; i++)',
  ],
  java: `
boolean isMinHeap(int[] nums) { //@1
    int n = nums.length; //@2
    for (int i = 0; i < n / 2; i++) { //@3
        int left = 2 * i + 1; //@4
        int right = 2 * i + 2; //@5
        if (left < n && nums[i] > nums[left]) { //@6
            return false; //@7
        }
        if (right < n && nums[i] > nums[right]) { //@8
            return false; //@9
        }
    }
    return true; //@10
}`,
  easy: [
    [3, 'Only indices 0 through n // 2 - 1 have at least one child; leaves automatically satisfy the heap rule.'],
    [6, 'If the left child is smaller than the parent, the array violates the min-heap property.'],
    [8, 'Do the same check for the right child when it exists inside the array.'],
  ],
  quiz: [
    { at: 2, q: 'Why does the loop stop at i < n // 2?', o: ['Nodes at i >= n // 2 are leaves with no children', 'The root is checked twice', 'Even indices cannot have children'], a: 0, why: 'For any i >= n // 2, the left child index 2*i + 1 is at least n, outside the array.' },
    { at: 3, q: 'Which node violates the min-heap rule in [10, 20, 15, 25, 30, 12]?', o: ['10 > 20', '20 > 25', '15 > 12'], a: 2, why: 'Node 15 at index 2 has left child 12 at index 5, and 15 > 12.' },
  ],
  build: {
    in: () => [[10, 20, 15, 25, 30, 12]],
    lines: [
      [3, 'Check every internal node from 0 up to n // 2 - 1.', 'Every node that has a child will be inspected.'],
      [5, 'Compute the right child index 2 * i + 2.', 'right points at the second child slot of i.'],
      [8, 'Fail immediately if the parent exceeds its right child.', 'Violations on the right branch return False.'],
    ],
    traps: [
      [3, 'for (int i = 0; i < n / 2 - 1; i++)', 'for i in range(n // 2 - 1):', 'Stopping one early skips the last internal node and misses violations there.'],
      [8, 'if (right < n && nums[i] < nums[right])', 'if right < n and nums[i] < nums[right]:', 'Flipping > to < checks the max-heap condition on the right child instead of min-heap.'],
    ],
  },
  want: 'False',
  more: [
    [() => [[10, 20, 30, 21, 23]], 'True'],
    [() => [[1, 2, 5, 4, 3, 6, 4]], 'False'],
    [() => [[7]], 'True'],
  ],
  run(t) {
    const nums = [10, 20, 15, 25, 30, 12];
    const n = nums.length;
    t('Start', 'Inspect every internal node (0 .. n // 2 - 1) and compare it with its children.', 2, tree('heap', nums), arr('nums', nums));
    for (let i = 0; i < Math.floor(n / 2); i++) {
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      const hi = { [i]: 'on' };
      if (l < n) hi[l] = nums[i] > nums[l] ? 'bad' : 'ok';
      if (r < n) hi[r] = nums[i] > nums[r] ? 'bad' : 'ok';
      if (l < n && nums[i] > nums[l]) {
        hi[i] = 'bad';
        t(`Violation at i = ${i}`, `Parent ${nums[i]} > left child ${nums[l]} at index ${l}. Return False!`, 7, tree('heap', nums, { hi }), arr('nums', nums, { hi, ptr: { i, left: l } }));
        return;
      }
      if (r < n && nums[i] > nums[r]) {
        hi[i] = 'bad';
        t(`Violation at i = ${i}`, `Parent ${nums[i]} > right child ${nums[r]} at index ${r}. Return False!`, 9, tree('heap', nums, { hi }), arr('nums', nums, { hi, ptr: { i, right: r } }));
        return;
      }
      t(`Check i = ${i}`, `Parent ${nums[i]} <= left ${nums[l]}${r < n ? ` and right ${nums[r]}` : ''}. Valid so far.`, 3, tree('heap', nums, { hi }), arr('nums', nums, { hi, ptr: { i } }));
    }
  },
});

addExt({
  n: 'a96', slug: 'convert-min-heap-to-max-heap',
  title: 'Convert min Heap to max Heap',
  topic: HE, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/convert-min-heap-to-max-heap',
  ask: 'Given an array representing a min-heap, convert it in-place into a valid max-heap and return the array.',
  input: 'nums = [1, 2, 3, 4, 5, 6, 7]',
  idea: 'Ignore the min-heap order and run bottom-up heapify (Floyd\'s algorithm): sift down every internal node from n // 2 - 1 down to 0.',
  time: 'O(n)', space: 'O(1)',
  code: `
def minToMaxHeap(nums):
    a = list(nums)
    n = len(a)
    for start in range(n // 2 - 1, -1, -1):
        i = start
        while 2 * i + 1 < n:
            big = 2 * i + 1
            if big + 1 < n and a[big + 1] > a[big]:
                big += 1
            if a[i] >= a[big]:
                break
            a[i], a[big] = a[big], a[i]
            i = big
    return a`,
  cpp: `
vector<int> minToMaxHeap(vector<int>& nums) { //@1
    vector<int> a = nums; //@2
    int n = a.size(); //@3
    for (int start = n / 2 - 1; start >= 0; start--) { //@4
        int i = start; //@5
        while (2 * i + 1 < n) { //@6
            int big = 2 * i + 1; //@7
            if (big + 1 < n && a[big + 1] > a[big]) { //@8
                big++; //@9
            }
            if (a[i] >= a[big]) { //@10
                break; //@11
            }
            swap(a[i], a[big]); //@12
            i = big; //@13
        }
    }
    return a; //@14
}`,
  cppTraps: [
    'for (int start = 0; start < n / 2; start++)',
    'if (big + 1 < n && a[big + 1] < a[big])',
  ],
  java: `
int[] minToMaxHeap(int[] nums) { //@1
    int[] a = nums.clone(); //@2
    int n = a.length; //@3
    for (int start = n / 2 - 1; start >= 0; start--) { //@4
        int i = start; //@5
        while (2 * i + 1 < n) { //@6
            int big = 2 * i + 1; //@7
            if (big + 1 < n && a[big + 1] > a[big]) { //@8
                big++; //@9
            }
            if (a[i] >= a[big]) { //@10
                break; //@11
            }
            int tmp = a[i]; a[i] = a[big]; a[big] = tmp; //@12
            i = big; //@13
        }
    }
    return a; //@14
}`,
  easy: [
    [4, 'Walk internal nodes bottom-up from n // 2 - 1 down to 0 so both subtrees are already max-heaps before fixing a node.'],
    [8, 'Compare the left and right child and pick the larger one to promote.'],
    [12, 'Swap the node down with its larger child until it is >= both children.'],
  ],
  quiz: [
    { at: 2, q: 'Why must bottom-up heapify iterate from n // 2 - 1 down to 0?', o: ['So each node\'s subtrees are already valid max-heaps', 'To keep the array sorted', 'Because leaves must be swapped first'], a: 0, why: 'Sift-down assumes the left and right subtrees already obey the max-heap invariant.' },
    { at: 5, q: 'What is the overall time complexity of converting an array into a max-heap bottom-up?', o: ['O(n)', 'O(n log n)', 'O(n^2)'], a: 0, why: 'Most nodes live near the bottom and sift down only 0–1 levels, summing to O(n).' },
  ],
  build: {
    in: () => [[1, 2, 3, 4, 5, 6, 7]],
    lines: [
      [4, 'Visit internal nodes bottom-up from n // 2 - 1 down to 0.', 'Children are fixed before their parents.'],
      [8, 'Pick the right child if it is larger than the left child.', 'big points to the larger child.'],
      [12, 'Swap the parent down with its larger child.', 'The max-heap rule is restored at index i.'],
      [13, 'Continue sifting down from the child index.', 'The displaced value settles into its proper depth.'],
    ],
    traps: [
      [4, 'for (int start = 0; start < n / 2; start++)', 'for start in range(n // 2):', 'Going top-down leaves deeper maxima trapped below smaller ancestors.'],
      [8, 'if (big + 1 < n && a[big + 1] < a[big])', 'if big + 1 < n and a[big + 1] < a[big]:', 'Choosing the smaller child fails to promote the maximum value upward.'],
    ],
  },
  want: '[7, 5, 6, 4, 2, 1, 3]',
  more: [
    [() => [[2, 4, 6, 8, 10]], '[10, 8, 6, 2, 4]'],
    [() => [[1, 3, 2, 5]], '[5, 3, 2, 1]'],
  ],
  run(t) {
    const a = [1, 2, 3, 4, 5, 6, 7];
    const n = a.length;
    t('Start', 'Input is a min-heap. Heapify bottom-up starting at the last internal node (n // 2 - 1 = 2).', 4, tree('heap', a), arr('a', a));
    for (let start = Math.floor(n / 2) - 1; start >= 0; start--) {
      let i = start;
      t(`Heapify i = ${start}`, `Sift down node ${a[start]} at index ${start} to satisfy the max-heap invariant.`, 5, tree('heap', a, { hi: { [start]: 'on' } }), arr('a', a, { hi: { [start]: 'on' } }));
      while (2 * i + 1 < n) {
        let big = 2 * i + 1;
        if (big + 1 < n && a[big + 1] > a[big]) big++;
        if (a[i] >= a[big]) break;
        [a[i], a[big]] = [a[big], a[i]];
        t(`Swap ${a[big]} ↔ ${a[i]}`, `Promote larger child ${a[i]} to index ${i} and push ${a[big]} down to index ${big}.`, 12, tree('heap', a, { hi: { [i]: 'ok', [big]: 'on' } }), arr('a', a, { hi: { [i]: 'ok', [big]: 'on' } }));
        i = big;
      }
    }
    t('Done', 'Every parent is now >= its children: valid max-heap [7, 5, 6, 4, 2, 1, 3].', 14, tree('heap', a, { hi: all(n, 'ok') }), arr('a', a, { hi: all(n, 'ok') }));
  },
});

addExt({
  n: 'a97', slug: 'kth-smallest-element-in-array',
  title: 'Kth smallest element in an array (use priority queue)',
  topic: HE, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/k-th-largest-element-in-an-array',
  ask: 'Return the k-th smallest element in an unsorted array nums using a priority queue (heap) of size at most k.',
  input: 'nums = [7, 10, 4, 3, 20, 15], k = 3',
  idea: 'Maintain a max-heap of size k holding the k smallest elements seen so far. Whenever size exceeds k, pop the largest.',
  time: 'O(n log k)', space: 'O(k)',
  code: `
def kthSmallest(nums, k):
    heap = []
    for x in nums:
        heappush(heap, -x)
        if len(heap) > k:
            heappop(heap)
    return -heap[0]`,
  cpp: `
int kthSmallest(vector<int>& nums, int k) { //@1
    priority_queue<int> heap; //@2
    for (int x : nums) { //@3
        heap.push(x); //@4
        if ((int)heap.size() > k) { //@5
            heap.pop(); //@6
        }
    }
    return heap.top(); //@7
}`,
  cppTraps: [
    'priority_queue<int, vector<int>, greater<int>> heap;',
    'if ((int)heap.size() >= k)',
  ],
  java: `
int kthSmallest(int[] nums, int k) { //@1
    PriorityQueue<Integer> heap = new PriorityQueue<>(Collections.reverseOrder()); //@2
    for (int x : nums) { //@3
        heap.add(x); //@4
        if (heap.size() > k) { //@5
            heap.poll(); //@6
        }
    }
    return heap.peek(); //@7
}`,
  easy: [
    [4, 'Push each element negated so the largest of our candidates always sits on top.'],
    [5, 'Whenever the heap grows past k items, evict the largest candidate so only the k smallest remain.'],
    [7, 'After the scan, the largest of those k smallest values is the exact k-th smallest element.'],
  ],
  quiz: [
    { at: 4, q: 'Why use a MAX-heap instead of a min-heap for k-th SMALLEST?', o: ['To evict the largest candidate when size exceeds k', 'Because min-heaps cannot store duplicates', 'To keep the entire array sorted'], a: 0, why: 'Capping the heap at k items requires quickly discarding whichever candidate is too large.' },
    { at: 6, q: 'When the loop finishes on [7, 10, 4, 3, 20, 15] with k = 3, which 3 values are inside the heap?', o: ['10, 15, 20', '3, 4, 7', '4, 7, 10'], a: 1, why: 'The three smallest values remain, with the largest of them (7) at the root.' },
  ],
  build: {
    in: () => [[7, 10, 4, 3, 20, 15], 3],
    lines: [
      [4, 'Push -x so Python\'s min-heap acts as a max-heap.', 'The largest seen candidate rises to index 0.'],
      [5, 'Evict whenever the heap holds more than k elements.', 'Heap size stays capped at k.'],
      [7, 'Return the negated root as the k-th smallest element.', 'We extract the largest of the k smallest items.'],
    ],
    traps: [
      [4, 'heap.add(x); // min-heap', 'heappush(heap, x)', 'Using a min-heap evicts the smallest elements instead, returning the k-th largest.'],
      [5, 'if (heap.size() >= k)', 'if len(heap) >= k:', 'Evicting at size k leaves only k - 1 elements, returning the (k - 1)-th smallest.'],
    ],
  },
  want: '7',
  more: [
    [() => [[7, 10, 4, 3, 20, 15], 4], '10'],
    [() => [[5, 2, 2, 8, 1], 2], '2'],
  ],
  run(t) {
    const nums = [7, 10, 4, 3, 20, 15];
    const k = 3;
    const heap = [];
    t('Start', `Keep a max-heap of size at most k = ${k} to track the ${k} smallest elements seen.`, 2, arr('nums', nums), tree('heap', heap), vars({ k }));
    nums.forEach((x, i) => {
      hPush(heap, x, true);
      let msg = `Push ${x} into max-heap (size ${heap.length}).`;
      let evicted = '';
      if (heap.length > k) {
        const drop = hPop(heap, true);
        evicted = ` Evict max ${drop} so size stays ${k}.`;
      }
      t(`See ${x}`, msg + evicted, heap.length === k && i >= k ? 6 : 4, arr('nums', nums, { ptr: { i }, hi: { [i]: 'on' } }), tree('heap', heap, { hi: { 0: 'ok' } }), vars({ k, root: heap[0] }));
    });
    t('Answer', `Root of the max-heap holding [3, 4, 7] is ${heap[0]} — the 3rd smallest element.`, 7, tree('heap', heap, { hi: { 0: 'ok' } }), vars({ k, answer: heap[0] }));
  },
});

addExt({
  n: 'a98', slug: 'replace-elements-by-rank',
  title: 'Replace each array element by its corresponding rank',
  topic: HE, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/replace-elements-by-their-rank',
  ask: 'Replace each element in nums with its 1-based rank among the distinct values (equal elements share the same rank).',
  input: 'nums = [20, 15, 26, 2, 98, 6]',
  idea: 'Push (value, index) pairs into a min-heap. Pop in ascending order, bumping rank only when the value increases.',
  time: 'O(n log n)', space: 'O(n)',
  code: `
def replaceByRank(nums):
    heap = []
    for i, x in enumerate(nums):
        heappush(heap, (x, i))
    res = [0] * len(nums)
    rank = 0
    prev = None
    while heap:
        val, idx = heappop(heap)
        if val != prev:
            rank += 1
            prev = val
        res[idx] = rank
    return res`,
  cpp: `
vector<int> replaceByRank(vector<int>& nums) { //@1
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> heap; //@2
    for (int i = 0; i < (int)nums.size(); i++) { //@3
        heap.push({nums[i], i}); //@4
    }
    vector<int> res(nums.size(), 0); //@5
    int rank = 0; //@6
    bool hasPrev = false; int prev = 0; //@7
    while (!heap.empty()) { //@8
        auto [val, idx] = heap.top(); heap.pop(); //@9
        if (!hasPrev || val != prev) { //@10
            rank++; //@11
            prev = val; hasPrev = true; //@12
        }
        res[idx] = rank; //@13
    }
    return res; //@14
}`,
  cppTraps: [
    'heap.push({i, nums[i]});',
    'rank++; // unconditionally every pop',
  ],
  java: `
int[] replaceByRank(int[] nums) { //@1
    PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0])); //@2
    for (int i = 0; i < nums.length; i++) { //@3
        heap.add(new int[]{nums[i], i}); //@4
    }
    int[] res = new int[nums.length]; //@5
    int rank = 0; //@6
    Integer prev = null; //@7
    while (!heap.isEmpty()) { //@8
        int[] top = heap.poll(); //@9
        int val = top[0], idx = top[1]; //@9
        if (prev == null || val != prev) { //@10
            rank++; //@11
            prev = val; //@12
        }
        res[idx] = rank; //@13
    }
    return res; //@14
}`,
  easy: [
    [4, 'Store (value, index) in the min-heap so values come out sorted while preserving where each belongs.'],
    [10, 'Only increment rank when a strictly larger value is popped; duplicates keep the same rank.'],
    [13, 'Write the assigned rank back to the original index in res.'],
  ],
  quiz: [
    { at: 3, q: 'Why do we push (x, i) instead of just x into the min-heap?', o: ['To remember the original index where the rank must be written', 'To break ties randomly', 'To sort in descending order'], a: 0, why: 'After popping in sorted order, idx tells us which slot in res gets the new rank.' },
    { at: 5, q: 'For [2, 20, 10, 2, 10], what rank do both 10s receive?', o: ['1', '2', '3'], a: 1, why: 'Both 2s get rank 1, so the next distinct value (10) gets rank 2.' },
  ],
  build: {
    in: () => [[20, 15, 26, 2, 98, 6]],
    lines: [
      [4, 'Push (x, i) into the min-heap so elements pop in ascending value order.', 'The smallest value sits on top along with its original index.'],
      [10, 'Only advance rank when val differs from the previous value.', 'Equal values share the same rank.'],
      [13, 'Assign rank to res[idx].', 'The original array position receives its rank.'],
    ],
    traps: [
      [4, 'heap.add(new int[]{i, nums[i]});', 'heappush(heap, (i, x))', 'Putting index first pops in array order instead of value order.'],
      [10, 'if (true)', 'if True:', 'Always bumping rank assigns different ranks to duplicate values.'],
    ],
  },
  want: '[4, 3, 5, 1, 6, 2]',
  more: [
    [() => [[2, 20, 10, 2, 10]], '[1, 3, 2, 1, 2]'],
    [() => [[5, 5, 5]], '[1, 1, 1]'],
  ],
  run(t) {
    const nums = [20, 15, 26, 2, 98, 6];
    const heap = [];
    const res = Array(nums.length).fill(0);
    const vals = () => heap.map(([v]) => v);
    t('Seed min-heap', 'Push each (value, index) into the min-heap.', 4, arr('nums', nums), tree('heap', vals()), arr('res', res));
    nums.forEach((x, i) => {
      heap.push([x, i]);
      let j = heap.length - 1;
      while (j > 0 && heap[j][0] < heap[(j - 1) >> 1][0]) {
        const p = (j - 1) >> 1;
        [heap[j], heap[p]] = [heap[p], heap[j]];
        j = p;
      }
    });
    t('Heap ready', `All ${nums.length} values sit in the min-heap. Root is smallest: ${heap[0][0]}.`, 8, arr('nums', nums), tree('heap', vals(), { hi: { 0: 'on' } }), arr('res', res));
    let rank = 0;
    let prev = null;
    while (heap.length) {
      const [val, idx] = heap[0];
      const last = heap.pop();
      if (heap.length) {
        heap[0] = last;
        let i = 0;
        while (2 * i + 1 < heap.length) {
          let s = 2 * i + 1;
          if (s + 1 < heap.length && heap[s + 1][0] < heap[s][0]) s++;
          if (heap[i][0] <= heap[s][0]) break;
          [heap[i], heap[s]] = [heap[s], heap[i]];
          i = s;
        }
      }
      if (val !== prev) { rank++; prev = val; }
      res[idx] = rank;
      t(`Rank ${val} → ${rank}`, `Pop smallest value ${val} (from index ${idx}) and write rank ${rank} to res[${idx}].`, 13, tree('heap', vals()), arr('res', res, { hi: { [idx]: 'ok' }, ptr: { idx } }), vars({ val, rank }));
    }
    t('Done', 'Every element has been replaced by its 1-based rank: [4, 3, 5, 1, 6, 2].', 14, arr('nums', nums), arr('res', res, { hi: all(res.length, 'ok') }));
  },
});

addExt({
  n: 'a99', slug: 'connect-n-ropes-min-cost',
  title: 'Connect n ropes with minimal cost',
  topic: HE, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/minimum-cost-to-connect-sticks',
  ask: 'Given rope lengths, repeatedly join two ropes at a cost equal to their sum. Return the minimum total cost to connect all ropes into one.',
  input: 'ropes = [4, 3, 2, 6]',
  idea: 'Always merge the two shortest ropes first using a min-heap so long ropes are summed as few times as possible.',
  time: 'O(n log n)', space: 'O(n)',
  code: `
def minCostRopes(ropes):
    heap = []
    for r in ropes:
        heappush(heap, r)
    cost = 0
    while len(heap) > 1:
        a = heappop(heap)
        b = heappop(heap)
        merged = a + b
        cost += merged
        heappush(heap, merged)
    return cost`,
  cpp: `
int minCostRopes(vector<int>& ropes) { //@1
    priority_queue<int, vector<int>, greater<int>> heap; //@2
    for (int r : ropes) { //@3
        heap.push(r); //@4
    }
    int cost = 0; //@5
    while (heap.size() > 1) { //@6
        int a = heap.top(); heap.pop(); //@7
        int b = heap.top(); heap.pop(); //@8
        int merged = a + b; //@9
        cost += merged; //@10
        heap.push(merged); //@11
    }
    return cost; //@12
}`,
  cppTraps: [
    'int a = heap.top(); // peek without popping',
    'cost = merged;',
  ],
  java: `
int minCostRopes(int[] ropes) { //@1
    PriorityQueue<Integer> heap = new PriorityQueue<>(); //@2
    for (int r : ropes) { //@3
        heap.add(r); //@4
    }
    int cost = 0; //@5
    while (heap.size() > 1) { //@6
        int a = heap.poll(); //@7
        int b = heap.poll(); //@8
        int merged = a + b; //@9
        cost += merged; //@10
        heap.add(merged); //@11
    }
    return cost; //@12
}`,
  easy: [
    [7, 'Pop the two shortest ropes currently available from the min-heap.'],
    [10, 'Add their combined length to the running total cost.'],
    [11, 'Push the newly formed rope back into the heap because it must be merged again later.'],
  ],
  quiz: [
    { at: 2, q: 'Why should we always join the two shortest ropes first?', o: ['Earlier ropes get counted in more future merges', 'Short ropes are harder to find later', 'It avoids needing a heap'], a: 0, why: 'A rope merged early contributes its length to every subsequent merge, so keeping early merges small minimizes total cost.' },
    { at: 4, q: 'After merging 2 + 3 = 5 on [4, 3, 2, 6], which two ropes merge next?', o: ['4 and 6', '4 and 5', '5 and 6'], a: 1, why: 'The heap holds [4, 5, 6], so the two shortest are 4 and 5 (cost 9).' },
  ],
  build: {
    in: () => [[4, 3, 2, 6]],
    lines: [
      [7, 'Pop the shortest rope from the min-heap.', 'a holds the smallest available rope.'],
      [9, 'Combine the two popped ropes into length a + b.', 'merged is the cost of this single join.'],
      [10, 'Accumulate merged into the total cost.', 'cost tracks the sum of all merges so far.'],
    ],
    traps: [
      [7, 'int a = heap.peek();', 'a = heap[0]', 'Peeking without popping leaves the shortest rope in the heap and loops forever.'],
      [10, 'cost = merged;', 'cost = merged', 'Replacing cost instead of adding discards all previous merge costs.'],
    ],
  },
  want: '29',
  more: [
    [() => [[1, 2, 3, 4, 5]], '33'],
    [() => [[8]], '0'],
  ],
  run(t) {
    const ropes = [4, 3, 2, 6];
    const heap = [];
    ropes.forEach((r) => hPush(heap, r, false));
    let cost = 0;
    t('Start', 'Put all rope lengths into a min-heap so the two shortest are always cheapest to pull.', 4, tree('heap', heap), vars({ cost }));
    while (heap.length > 1) {
      const a = hPop(heap, false);
      const b = hPop(heap, false);
      const merged = a + b;
      cost += merged;
      hPush(heap, merged, false);
      t(`Merge ${a} + ${b} = ${merged}`, `Pop shortest ropes ${a} and ${b}, pay cost ${merged} (total ${cost}), push ${merged} back.`, 11, tree('heap', heap, { hi: { [heap.indexOf(merged)]: 'on' } }), vars({ a, b, merged, cost }));
    }
    t('Done', `One rope of length ${heap[0]} remains. Minimum total cost = ${cost}.`, 12, tree('heap', heap, { hi: { 0: 'ok' } }), vars({ cost }));
  },
});

addExt({
  n: 'a100', slug: 'maximum-sum-combination',
  title: 'Maximum Sum Combination',
  topic: HE, diff: 'Medium',
  url: 'https://www.interviewbit.com/problems/maximum-sum-combinations',
  ask: 'Given two integer arrays a and b of equal length and an integer k, return the k largest pair sums a[i] + b[j] in descending order.',
  input: 'a = [1, 4, 2, 3], b = [2, 5, 1, 6], k = 4',
  idea: 'Sort both arrays descending. Use a max-heap starting at (0, 0) and a visited set so each popped pair (i, j) expands only to (i + 1, j) and (i, j + 1).',
  time: 'O(n log n + k log k)', space: 'O(k)',
  code: `
def maxSumCombos(a, b, k):
    sa = sorted(a, reverse=True)
    sb = sorted(b, reverse=True)
    n = len(sa)
    heap = []
    heappush(heap, (-(sa[0] + sb[0]), 0, 0))
    seen = set()
    seen.add((0, 0))
    out = []
    for _ in range(k):
        neg, i, j = heappop(heap)
        out.append(-neg)
        if i + 1 < n and (i + 1, j) not in seen:
            seen.add((i + 1, j))
            heappush(heap, (-(sa[i + 1] + sb[j]), i + 1, j))
        if j + 1 < n and (i, j + 1) not in seen:
            seen.add((i, j + 1))
            heappush(heap, (-(sa[i] + sb[j + 1]), i, j + 1))
    return out`,
  cpp: `
vector<int> maxSumCombos(vector<int>& a, vector<int>& b, int k) { //@1
    vector<int> sa = a, sb = b; //@2,3
    sort(sa.rbegin(), sa.rend()); //@2
    sort(sb.rbegin(), sb.rend()); //@3
    int n = sa.size(); //@4
    priority_queue<tuple<int, int, int>> heap; //@5
    heap.push({sa[0] + sb[0], 0, 0}); //@6
    set<pair<int, int>> seen; //@7
    seen.insert({0, 0}); //@8
    vector<int> out; //@9
    for (int t = 0; t < k; t++) { //@10
        auto [sum, i, j] = heap.top(); heap.pop(); //@11
        out.push_back(sum); //@12
        if (i + 1 < n && !seen.count({i + 1, j})) { //@13
            seen.insert({i + 1, j}); //@14
            heap.push({sa[i + 1] + sb[j], i + 1, j}); //@15
        }
        if (j + 1 < n && !seen.count({i, j + 1})) { //@16
            seen.insert({i, j + 1}); //@17
            heap.push({sa[i] + sb[j + 1], i, j + 1}); //@18
        }
    }
    return out; //@19
}`,
  cppTraps: [
    'sort(sa.begin(), sa.end());',
    'if (i + 1 < n) // skips seen check',
  ],
  java: `
List<Integer> maxSumCombos(int[] a, int[] b, int k) { //@1
    Integer[] sa = Arrays.stream(a).boxed().sorted(Collections.reverseOrder()).toArray(Integer[]::new); //@2
    Integer[] sb = Arrays.stream(b).boxed().sorted(Collections.reverseOrder()).toArray(Integer[]::new); //@3
    int n = sa.length; //@4
    PriorityQueue<int[]> heap = new PriorityQueue<>((x, y) -> y[0] - x[0]); //@5
    heap.add(new int[]{sa[0] + sb[0], 0, 0}); //@6
    Set<String> seen = new HashSet<>(); //@7
    seen.add("0,0"); //@8
    List<Integer> out = new ArrayList<>(); //@9
    for (int t = 0; t < k; t++) { //@10
        int[] top = heap.poll(); //@11
        int sum = top[0], i = top[1], j = top[2]; //@11
        out.add(sum); //@12
        if (i + 1 < n && seen.add((i + 1) + "," + j)) { //@13,14
            heap.add(new int[]{sa[i + 1] + sb[j], i + 1, j}); //@15
        }
        if (j + 1 < n && seen.add(i + "," + (j + 1))) { //@16,17
            heap.add(new int[]{sa[i] + sb[j + 1], i, j + 1}); //@18
        }
    }
    return out; //@19
}`,
  easy: [
    [2, 'Sort both arrays descending so the guaranteed largest sum is sa[0] + sb[0].'],
    [13, 'After popping (i, j), only its two immediate neighbors (i + 1, j) and (i, j + 1) can be next largest.'],
    [14, 'Track visited index pairs in a set so (1, 1) is never pushed twice from both (1, 0) and (0, 1).'],
  ],
  quiz: [
    { at: 2, q: 'Why do we need a seen set when expanding neighbors?', o: ['Pair (i+1, j+1) can be reached from both (i+1, j) and (i, j+1)', 'To keep arrays sorted', 'Heaps forbid negative values'], a: 0, why: 'Without seen, the same index pair gets pushed twice and consumes two spots in out.' },
    { at: 3, q: 'After popping (0, 0) = 4 + 6 = 10 from sorted [4,3,2,1] and [6,5,2,1], which pairs enter the heap?', o: ['(1, 1) only', '(1, 0) = 9 and (0, 1) = 9', 'All 16 pairs'], a: 1, why: 'Only stepping one index right in sa or sb produces the next candidate sums.' },
  ],
  build: {
    in: () => [[1, 4, 2, 3], [2, 5, 1, 6], 4],
    lines: [
      [2, 'Sort a descending so the biggest values start at index 0.', 'sa[0] is the maximum of a.'],
      [6, 'Seed the max-heap with the single largest pair (0, 0).', 'The heap starts with sa[0] + sb[0].'],
      [13, 'Guard against pushing duplicate or out-of-bounds pair (i + 1, j).', 'Each pair enters the heap at most once.'],
      [15, 'Push neighbor (i + 1, j) into the heap.', 'The next smaller element from sa stays in the race.'],
    ],
    traps: [
      [2, 'Arrays.sort(sa); // ascending', 'sa = sorted(a)', 'Sorting ascending puts the smallest values first, producing tiny sums instead of maximums.'],
      [13, 'if (i + 1 < n)', 'if i + 1 < n:', 'Skipping the seen check allows duplicate pairs like (1, 1) to appear twice in the answer.'],
    ],
  },
  want: '[10, 9, 9, 8]',
  more: [
    [() => [[3, 2], [1, 4], 2], '[7, 6]'],
    [() => [[4, 2, 5], [8, 0, 3], 3], '[13, 12, 10]'],
    [() => [[10, 9, 1], [10, 5, 1], 5], '[20, 19, 15, 14, 11]'],
  ],
  run(t) {
    const sa = [4, 3, 2, 1];
    const sb = [6, 5, 2, 1];
    const k = 4;
    const heap = [[sa[0] + sb[0], 0, 0]];
    const seen = new Set(['0,0']);
    const out = [];
    const hSums = () => heap.map((x) => x[0]);
    t('Seed (0, 0)', 'Sort both arrays descending. Push the top pair (0, 0) with sum 4 + 6 = 10.', 6, arr('sa', sa, { ptr: { i: 0 } }), arr('sb', sb, { ptr: { j: 0 } }), tree('heap', hSums(), { hi: { 0: 'on' } }), arr('out', out));
    for (let step = 0; step < k; step++) {
      heap.sort((x, y) => y[0] - x[0]);
      const [sum, i, j] = heap.shift();
      out.push(sum);
      const added = [];
      for (const [ni, nj] of [[i + 1, j], [i, j + 1]]) {
        const key = `${ni},${nj}`;
        if (ni < sa.length && nj < sb.length && !seen.has(key)) {
          seen.add(key);
          heap.push([sa[ni] + sb[nj], ni, nj]);
          added.push(`(${ni},${nj})=${sa[ni] + sb[nj]}`);
        }
      }
      heap.sort((x, y) => y[0] - x[0]);
      t(`Pop ${sum} from (${i},${j})`, `Append ${sa[i]} + ${sb[j]} = ${sum}.${added.length ? ` Push ${added.join(', ')}.` : ''}`, 12, arr('sa', sa, { ptr: { i }, hi: { [i]: 'ok' } }), arr('sb', sb, { ptr: { j }, hi: { [j]: 'ok' } }), tree('heap', hSums(), heap.length ? { hi: { 0: 'on' } } : {}), arr('out', out, { hi: { [out.length - 1]: 'ok' } }));
    }
    t('Done', `Collected the top ${k} pair sums in descending order: [10, 9, 9, 8].`, 19, arr('out', out, { hi: all(out.length, 'ok') }));
  },
});

// ---------- Step 12 : Greedy Algorithms ----------

addExt({
  n: 'a101', slug: 'fractional-knapsack',
  title: 'Fractional Knapsack Problem',
  topic: GR, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/fractional-knapsack',
  ask: 'Given item values, weights, and knapsack capacity cap, return the maximum total value when fractions of items may be taken.',
  input: 'values = [60, 100, 120], weights = [10, 20, 30], cap = 50',
  idea: 'Sort items by value-to-weight ratio descending. Take whole items while they fit, then take a fraction of the next item to fill remaining capacity.',
  time: 'O(n log n)', space: 'O(n)',
  code: `
def fractionalKnapsack(values, weights, cap):
    items = []
    for i in range(len(values)):
        items.append((values[i] / weights[i], values[i], weights[i]))
    items.sort(key=lambda x: x[0], reverse=True)
    total = 0
    for ratio, val, wt in items:
        if wt <= cap:
            total += val
            cap -= wt
        else:
            total += ratio * cap
            break
    return round(total, 2)`,
  cpp: `
double fractionalKnapsack(vector<int>& values, vector<int>& weights, int cap) { //@1
    vector<tuple<double, int, int>> items; //@2
    for (int i = 0; i < (int)values.size(); i++) { //@3
        items.push_back({(double)values[i] / weights[i], values[i], weights[i]}); //@4
    }
    sort(items.begin(), items.end(), [](auto& a, auto& b) { return get<0>(a) > get<0>(b); }); //@5
    double total = 0; //@6
    for (auto [ratio, val, wt] : items) { //@7
        if (wt <= cap) { //@8
            total += val; //@9
            cap -= wt; //@10
        } else { //@11
            total += ratio * cap; //@12
            break; //@13
        }
    }
    return round(total * 100.0) / 100.0; //@14
}`,
  cppTraps: [
    'sort(items.begin(), items.end()); // ascending ratio',
    'total += val; // takes full value instead of fraction',
  ],
  java: `
double fractionalKnapsack(int[] values, int[] weights, int cap) { //@1
    double[][] items = new double[values.length][3]; //@2
    for (int i = 0; i < values.length; i++) { //@3
        items[i] = new double[]{(double) values[i] / weights[i], values[i], weights[i]}; //@4
    }
    Arrays.sort(items, (a, b) -> Double.compare(b[0], a[0])); //@5
    double total = 0; //@6
    for (double[] it : items) { //@7
        double ratio = it[0], val = it[1], wt = it[2]; //@7
        if (wt <= cap) { //@8
            total += val; //@9
            cap -= wt; //@10
        } else { //@11
            total += ratio * cap; //@12
            break; //@13
        }
    }
    return Math.round(total * 100.0) / 100.0; //@14
}`,
  easy: [
    [5, 'Sort items by value per unit weight (ratio) highest first so every kilogram earns as much value as possible.'],
    [8, 'If the full item fits in the remaining capacity, take all of it.'],
    [12, 'Otherwise slice just enough of this item to fill the remaining capacity and stop.'],
  ],
  quiz: [
    { at: 2, q: 'Which greedy criterion is optimal for Fractional Knapsack?', o: ['Highest total value', 'Lowest weight', 'Highest value / weight ratio'], a: 2, why: 'Because items are divisible, maximizing value earned per unit weight is always optimal.' },
    { at: 4, q: 'With cap = 20 remaining and an item (val=120, wt=30, ratio=4), how much value do we add?', o: ['120', '80', '60'], a: 1, why: 'We take 20/30 of the item: 4 * 20 = 80.' },
  ],
  build: {
    in: () => [[60, 100, 120], [10, 20, 30], 50],
    lines: [
      [5, 'Sort items by descending value-to-weight ratio.', 'The most valuable item per kg comes first.'],
      [8, 'Check whether the entire item fits inside remaining capacity.', 'Whole items go in before slicing any fraction.'],
      [12, 'Add only the proportional value ratio * cap for the partial item.', 'The leftover capacity is completely filled.'],
      [13, 'Stop immediately once the knapsack is full.', 'No remaining items can fit.'],
    ],
    traps: [
      [5, 'Arrays.sort(items, (a, b) -> Double.compare(a[0], b[0]));', 'items.sort(key=lambda x: x[0])', 'Sorting ascending picks the worst value-per-kg items first.'],
      [12, 'total += val;', 'total += val', 'Adding the whole value instead of ratio * cap overcounts a partial item.'],
    ],
  },
  want: '240',
  more: [
    [() => [[100, 60], [20, 30], 35], '130'],
    [() => [[40, 50, 100], [40, 20, 50], 10], '25'],
  ],
  run(t) {
    const items = [[6, 60, 10], [5, 100, 20], [4, 120, 30]];
    const ratios = items.map((x) => x[0]);
    const vals = items.map((x) => x[1]);
    const wts = items.map((x) => x[2]);
    let cap = 50;
    let total = 0;
    t('Sort by ratio', 'Sort items by value/weight descending: 6, 5, 4.', 5, arr('ratio', ratios, { bars: true }), arr('value', vals), arr('weight', wts), vars({ cap, total }));
    items.forEach(([r, v, w], i) => {
      if (w <= cap) {
        total += v;
        cap -= w;
        t(`Take full item ${i}`, `Weight ${w} <= cap: take all of item ${i} (+${v}). Remaining cap = ${cap}.`, 9, arr('ratio', ratios, { bars: true, hi: { [i]: 'ok' } }), arr('value', vals, { hi: { [i]: 'ok' } }), arr('weight', wts, { hi: { [i]: 'ok' } }), vars({ cap, total }));
      } else {
        const gain = r * cap;
        total += gain;
        t(`Take ${cap}/${w} of item ${i}`, `Only ${cap} capacity left. Take ratio ${r} * ${cap} = ${gain} and stop.`, 12, arr('ratio', ratios, { bars: true, hi: { [i]: 'on' } }), arr('value', vals, { hi: { [i]: 'on' } }), arr('weight', wts, { hi: { [i]: 'on' } }), vars({ take: `${cap}/${w}`, gain, total }));
        cap = 0;
      }
    });
    t('Done', `Knapsack full. Maximum total value = ${total}.`, 14, arr('ratio', ratios, { bars: true, hi: all(3, 'ok') }), vars({ cap: 0, total }));
  },
});

addExt({
  n: 'a102', slug: 'greedy-minimum-coins',
  title: 'Greedy algorithm to find minimum number of coins',
  topic: GR, diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/minimum-coins',
  ask: 'Given canonical coin denominations and a target amount, return the minimum number of coins needed to make amount using the greedy strategy.',
  input: 'coins = [1, 2, 5, 10, 20], amount = 49',
  idea: 'Sort denominations from largest to smallest and repeatedly take the largest coin that does not exceed the remaining amount.',
  time: 'O(n log n + amount)', space: 'O(n)',
  code: `
def minCoins(coins, amount):
    arr = sorted(coins, reverse=True)
    count = 0
    for c in arr:
        while amount >= c:
            amount -= c
            count += 1
    return count`,
  cpp: `
int minCoins(vector<int>& coins, int amount) { //@1
    vector<int> arr = coins; //@2
    sort(arr.rbegin(), arr.rend()); //@2
    int count = 0; //@3
    for (int c : arr) { //@4
        while (amount >= c) { //@5
            amount -= c; //@6
            count++; //@7
        }
    }
    return count; //@8
}`,
  cppTraps: [
    'sort(arr.begin(), arr.end());',
    'while (amount > c)',
  ],
  java: `
int minCoins(int[] coins, int amount) { //@1
    Integer[] arr = Arrays.stream(coins).boxed().sorted(Collections.reverseOrder()).toArray(Integer[]::new); //@2
    int count = 0; //@3
    for (int c : arr) { //@4
        while (amount >= c) { //@5
            amount -= c; //@6
            count++; //@7
        }
    }
    return count; //@8
}`,
  easy: [
    [2, 'Try the largest denominations first so each coin shrinks amount as fast as possible.'],
    [5, 'Keep taking coin c while it fits into the remaining amount (including an exact match >=).'],
    [6, 'Subtract the chosen coin from amount and increment count.'],
  ],
  quiz: [
    { at: 2, q: 'After picking two 20-coins for amount = 49, what remains?', o: ['9', '19', '29'], a: 0, why: '49 - 20 - 20 = 9 remains, so the next coin tried is 10 (too big) then 5.' },
    { at: 5, q: 'Does the greedy strategy give the fewest coins for EVERY arbitrary coin set?', o: ['Yes, always', 'No, e.g. coins [1, 3, 4] for amount 6', 'Only when coins are odd'], a: 1, why: 'Greedy picks 4+1+1 (3 coins) instead of 3+3 (2 coins). Canonical currency systems satisfy the greedy property.' },
  ],
  build: {
    in: () => [[1, 2, 5, 10, 20], 49],
    view: { skin: { coins: 'coin', arr: 'coin' } },
    lines: [
      [2, 'Sort denominations from largest to smallest.', 'Big coins are tried before small coins.'],
      [5, 'Use coin c repeatedly while it fits inside amount.', 'Exact matches (amount == c) are handled properly.'],
      [6, 'Reduce amount by the value of the coin just taken.', 'amount approaches 0.'],
    ],
    traps: [
      [2, 'Arrays.sort(arr); // ascending', 'arr = sorted(coins)', 'Starting from 1 wastes the entire amount on 1-unit coins.'],
      [5, 'while (amount > c)', 'while amount > c:', 'Using > instead of >= skips a coin when it matches the remaining amount exactly.'],
    ],
  },
  want: '5',
  more: [
    [() => [[1, 2, 5, 10, 20], 35], '3'],
    [() => [[1, 2, 5, 10, 20], 20], '1'],
  ],
  run(t) {
    const coins = [20, 10, 5, 2, 1];
    let amount = 49;
    const picked = [];
    t('Start', `Make amount = ${amount} with the fewest coins. Try largest denominations first.`, 2, arr('coins', coins, { skin: 'coin' }), arr('picked', picked, { skin: 'coin' }), vars({ amount, count: 0 }));
    coins.forEach((c, i) => {
      let used = 0;
      while (amount >= c) {
        amount -= c;
        picked.push(c);
        used++;
        t(`Take ${c}`, `Coin ${c} fits! Subtract ${c} → remaining amount = ${amount}.`, 6, arr('coins', coins, { skin: 'coin', ptr: { c: i }, hi: { [i]: 'on' } }), arr('picked', picked, { skin: 'coin', hi: { [picked.length - 1]: 'ok' } }), vars({ amount, count: picked.length }));
      }
      if (!used) {
        t(`Skip ${c}`, `Coin ${c} > remaining amount ${amount}, skip it.`, 5, arr('coins', coins, { skin: 'coin', ptr: { c: i }, hi: { [i]: 'dim' } }), arr('picked', picked, { skin: 'coin' }), vars({ amount, count: picked.length }));
      }
    });
    t('Done', `Amount reached 0 using ${picked.length} coins: [20, 20, 5, 2, 2].`, 8, arr('picked', picked, { skin: 'coin', hi: all(picked.length, 'ok') }), vars({ amount: 0, count: picked.length }));
  },
});

addExt({
  n: 'a103', slug: 'n-meetings-in-one-room',
  title: 'N meetings in one room',
  topic: GR, diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/n-meetings-in-one-room',
  ask: 'Given meeting intervals [start, end], return the maximum number of non-overlapping meetings that can fit in one room (a meeting may start only strictly after the previous one ends).',
  input: 'meetings = [[1, 2], [3, 4], [0, 6], [5, 7], [8, 9], [5, 9]]',
  idea: 'Sort meetings by finish time ascending. Greedily pick every meeting whose start time is strictly greater than the last picked finish time.',
  time: 'O(n log n)', space: 'O(n)',
  code: `
def maxMeetings(meetings):
    order = sorted(meetings, key=lambda x: (x[1], x[0]))
    count = 0
    last = -1
    for s, e in order:
        if s > last:
            count += 1
            last = e
    return count`,
  cpp: `
int maxMeetings(vector<vector<int>>& meetings) { //@1
    vector<vector<int>> order = meetings; //@2
    sort(order.begin(), order.end(), [](auto& a, auto& b) { return a[1] != b[1] ? a[1] < b[1] : a[0] < b[0]; }); //@2
    int count = 0; //@3
    int last = -1; //@4
    for (auto& m : order) { //@5
        int s = m[0], e = m[1]; //@5
        if (s > last) { //@6
            count++; //@7
            last = e; //@8
        }
    }
    return count; //@9
}`,
  cppTraps: [
    'sort(order.begin(), order.end(), [](auto& a, auto& b) { return a[0] < b[0]; });',
    'if (s >= last)',
  ],
  java: `
int maxMeetings(int[][] meetings) { //@1
    int[][] order = meetings.clone(); //@2
    Arrays.sort(order, (a, b) -> a[1] != b[1] ? a[1] - b[1] : a[0] - b[0]); //@2
    int count = 0; //@3
    int last = -1; //@4
    for (int[] m : order) { //@5
        int s = m[0], e = m[1]; //@5
        if (s > last) { //@6
            count++; //@7
            last = e; //@8
        }
    }
    return count; //@9
}`,
  easy: [
    [2, 'Sort by earliest end time so the room frees up as soon as possible for remaining meetings.'],
    [6, 'A meeting can be scheduled only if it starts strictly after the previous meeting finished.'],
    [8, 'Update last to the newly scheduled meeting\'s end time.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we sort by end time instead of start time?', o: ['Finishing earlier leaves maximum time for future meetings', 'End times are always unique', 'Short meetings must go last'], a: 0, why: 'An early-starting meeting like [0, 6] can block multiple shorter meetings inside its span.' },
    { at: 4, q: 'Meeting [0, 6] starts before [3, 4]. Why is [0, 6] skipped?', o: ['It is longer than 5 hours', 'Its start 0 is not > last end 2', 'It ends at 6'], a: 1, why: 'The room is occupied until time 2, so [0, 6] overlaps with [1, 2].' },
  ],
  build: {
    in: () => [[[1, 2], [3, 4], [0, 6], [5, 7], [8, 9], [5, 9]]],
    view: { ivals: ['meetings', 'order'], marks: 'last' },
    lines: [
      [2, 'Sort meetings by finish time ascending (tie-break by start time).', 'Earliest-finishing meetings come first.'],
      [6, 'Accept the meeting only if its start is strictly after last.', 'Overlapping and touching meetings are skipped.'],
      [8, 'Advance last to the finish time of the accepted meeting.', 'Future meetings must start after this mark.'],
    ],
    traps: [
      [2, 'Arrays.sort(order, (a, b) -> a[0] - b[0]);', 'order = sorted(meetings, key=lambda x: (x[0], x[1]))', 'Sorting by start time picks [0, 6] first and blocks [1, 2], [3, 4], and [5, 7].'],
      [6, 'if (s >= last)', 'if s >= last:', 'Allowing s == last accepts touching meetings when strictly disjoint starts are required.'],
    ],
  },
  want: '4',
  more: [
    [() => [[[1, 3], [3, 5], [6, 8]]], '2'],
    [() => [[[2, 5], [1, 3], [4, 6]]], '2'],
  ],
  run(t) {
    const order = [[1, 2], [3, 4], [0, 6], [5, 7], [8, 9], [5, 9]];
    let last = -1;
    let count = 0;
    const hi = {};
    t('Sort by end time', 'Meetings ordered by end time: [1,2], [3,4], [0,6], [5,7], [8,9], [5,9].', 2, ivals('meetings', order), vars({ last, count }));
    order.forEach(([s, e], i) => {
      if (s > last) {
        count++;
        last = e;
        hi[i] = 'ok';
        t(`Schedule [${s}, ${e}]`, `Start ${s} > last end. Pick it! Room free after ${last} (count = ${count}).`, 8, ivals('meetings', order, { hi: { ...hi }, marks: [last] }), vars({ last, count }));
      } else {
        hi[i] = 'dim';
        t(`Skip [${s}, ${e}]`, `Start ${s} <= last end ${last}, so it overlaps. Skip.`, 6, ivals('meetings', order, { hi: { ...hi, [i]: 'bad' }, marks: [last] }), vars({ last, count }));
      }
    });
    t('Done', `Maximum meetings scheduled in one room = ${count}.`, 9, ivals('meetings', order, { hi, marks: [last] }), vars({ count }));
  },
});

addExt({
  n: 'a104', slug: 'minimum-railway-platforms',
  title: 'Minimum number of platforms required for a railway',
  topic: GR, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/minimum-number-of-platforms-required-for-a-railway',
  ask: 'Given train intervals [arrival, departure], return the minimum number of railway platforms needed so no train waits (if one arrives when another departs, they need separate platforms).',
  input: 'trains = [[1, 3], [2, 5], [2, 4], [4, 7], [6, 8]]',
  idea: 'Sort arrival times and departure times separately. Sweep with two pointers: increment platforms on arrival <= departure, else free one on departure.',
  time: 'O(n log n)', space: 'O(n)',
  code: `
def minPlatforms(trains):
    arrs = sorted([t[0] for t in trains])
    deps = sorted([t[1] for t in trains])
    i = 0
    j = 0
    cur = 0
    best = 0
    while i < len(arrs):
        if arrs[i] <= deps[j]:
            cur += 1
            if cur > best:
                best = cur
            i += 1
        else:
            cur -= 1
            j += 1
    return best`,
  cpp: `
int minPlatforms(vector<vector<int>>& trains) { //@1
    vector<int> arrs, deps; //@2,3
    for (auto& t : trains) { arrs.push_back(t[0]); deps.push_back(t[1]); } //@2,3
    sort(arrs.begin(), arrs.end()); //@2
    sort(deps.begin(), deps.end()); //@3
    int i = 0, j = 0, cur = 0, best = 0; //@4,5,6,7
    while (i < (int)arrs.size()) { //@8
        if (arrs[i] <= deps[j]) { //@9
            cur++; //@10
            if (cur > best) { //@11
                best = cur; //@12
            }
            i++; //@13
        } else { //@14
            cur--; //@15
            j++; //@16
        }
    }
    return best; //@17
}`,
  cppTraps: [
    'if (arrs[i] < deps[j])',
    'cur = 0; // clears all platforms',
  ],
  java: `
int minPlatforms(int[][] trains) { //@1
    int n = trains.length; //@2
    int[] arrs = new int[n], deps = new int[n]; //@2,3
    for (int k = 0; k < n; k++) { arrs[k] = trains[k][0]; deps[k] = trains[k][1]; } //@2,3
    Arrays.sort(arrs); //@2
    Arrays.sort(deps); //@3
    int i = 0, j = 0, cur = 0, best = 0; //@4,5,6,7
    while (i < n) { //@8
        if (arrs[i] <= deps[j]) { //@9
            cur++; //@10
            if (cur > best) { //@11
                best = cur; //@12
            }
            i++; //@13
        } else { //@14
            cur--; //@15
            j++; //@16
        }
    }
    return best; //@17
}`,
  easy: [
    [2, 'Only event order matters for counting simultaneous trains, so arrivals and departures can be sorted independently.'],
    [9, 'Use <= because a train arriving at the exact departure time still needs its own platform.'],
    [15, 'When the earliest departure happens before the next arrival, one platform becomes free.'],
  ],
  quiz: [
    { at: 3, q: 'At time 2, how many trains are simultaneously at the station in [[1,3],[2,5],[2,4],[4,7],[6,8]]?', o: ['1', '2', '3'], a: 2, why: 'Trains [1,3], [2,5], and [2,4] all overlap at time 2, requiring 3 platforms.' },
    { at: 5, q: 'If one train departs at time 3 and another arrives at time 3, how many platforms do they need?', o: ['1', '2', '0'], a: 1, why: 'Using <= treats arrival at departure time as needing a separate platform.' },
  ],
  build: {
    in: () => [[[1, 3], [2, 5], [2, 4], [4, 7], [6, 8]]],
    view: { ivals: ['trains'] },
    lines: [
      [2, 'Sort all arrival times chronologically.', 'arrs[i] is the next train to arrive.'],
      [9, 'Compare next arrival against earliest departure using <=.', 'Exact ties occupy an extra platform.'],
      [12, 'Update best whenever active platforms hits a new peak.', 'best remembers the maximum overlap.'],
      [15, 'Free one platform when a train departs before the next arrival.', 'cur decreases by 1.'],
    ],
    traps: [
      [9, 'if (arrs[i] < deps[j])', 'if arrs[i] < deps[j]:', 'Using < frees a platform at the exact arrival moment, undercounting tied events.'],
      [15, 'cur = 0;', 'cur = 0', 'Resetting cur drops every occupied platform instead of just the one departing train.'],
    ],
  },
  want: '3',
  more: [
    [() => [[[1, 3], [3, 5]]], '2'],
    [() => [[[1, 2], [3, 4], [5, 6]]], '1'],
    [() => [[[1, 3], [2, 6], [4, 7], [5, 8]]], '3'],
  ],
  run(t) {
    const trains = [[1, 3], [2, 5], [2, 4], [4, 7], [6, 8]];
    const arrs = [1, 2, 2, 4, 6];
    const deps = [3, 4, 5, 7, 8];
    let i = 0, j = 0, cur = 0, best = 0;
    t('Start', 'Track sorted arrival and departure sweeps over the train intervals.', 4, ivals('trains', trains), arr('arrivals', arrs), arr('departures', deps), vars({ cur, best }));
    while (i < arrs.length) {
      if (arrs[i] <= deps[j]) {
        cur++;
        if (cur > best) best = cur;
        const now = arrs[i];
        const hi = {};
        trains.forEach(([a, d], k) => { if (a <= now && now <= d) hi[k] = 'on'; });
        t(`Arrival at ${now}`, `arr ${arrs[i]} <= dep ${deps[j]}: occupy a platform → cur = ${cur}, best = ${best}.`, 10, ivals('trains', trains, { hi, marks: [now] }), arr('arrivals', arrs, { ptr: { i }, hi: { [i]: 'on' } }), arr('departures', deps, { ptr: { j } }), vars({ cur, best }));
        i++;
      } else {
        const now = deps[j];
        cur--;
        t(`Departure at ${now}`, `dep ${deps[j]} < next arr ${arrs[i]}: free one platform → cur = ${cur}, best = ${best}.`, 15, ivals('trains', trains, { marks: [now] }), arr('arrivals', arrs, { ptr: { i } }), arr('departures', deps, { ptr: { j }, hi: { [j]: 'ok' } }), vars({ cur, best }));
        j++;
      }
    }
    t('Done', `Peak simultaneous platforms required = ${best}.`, 17, ivals('trains', trains, { marks: [2] }), vars({ best }));
  },
});

addExt({
  n: 'a105', slug: 'job-sequencing-problem',
  title: 'Job sequencing Problem',
  topic: GR, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/job-sequencing-problem',
  ask: 'Each job [deadline, profit] takes 1 unit of time and must finish by its deadline. Return [jobsDone, maxProfit].',
  input: 'jobs = [[4, 20], [1, 10], [1, 40], [1, 30]]',
  idea: 'Sort jobs by profit descending. Place each job in the latest free slot on or before its deadline so earlier slots stay open for tighter jobs.',
  time: 'O(n log n + n * maxD)', space: 'O(maxD)',
  code: `
def jobSequencing(jobs):
    order = sorted(jobs, key=lambda x: x[1], reverse=True)
    maxD = max(j[0] for j in order)
    slots = [0] * (maxD + 1)
    count = 0
    profit = 0
    for d, p in order:
        for t in range(d, 0, -1):
            if slots[t] == 0:
                slots[t] = p
                count += 1
                profit += p
                break
    return [count, profit]`,
  cpp: `
vector<int> jobSequencing(vector<vector<int>>& jobs) { //@1
    vector<vector<int>> order = jobs; //@2
    sort(order.begin(), order.end(), [](auto& a, auto& b) { return a[1] > b[1]; }); //@2
    int maxD = 0; //@3
    for (auto& j : order) maxD = max(maxD, j[0]); //@3
    vector<int> slots(maxD + 1, 0); //@4
    int count = 0; //@5
    int profit = 0; //@6
    for (auto& j : order) { //@7
        int d = j[0], p = j[1]; //@7
        for (int t = d; t >= 1; t--) { //@8
            if (slots[t] == 0) { //@9
                slots[t] = p; //@10
                count++; //@11
                profit += p; //@12
                break; //@13
            }
        }
    }
    return {count, profit}; //@14
}`,
  cppTraps: [
    'sort(order.begin(), order.end(), [](auto& a, auto& b) { return a[1] < b[1]; });',
    'for (int t = d; t >= d; t--)',
  ],
  java: `
int[] jobSequencing(int[][] jobs) { //@1
    int[][] order = jobs.clone(); //@2
    Arrays.sort(order, (a, b) -> b[1] - a[1]); //@2
    int maxD = 0; //@3
    for (int[] j : order) maxD = Math.max(maxD, j[0]); //@3
    int[] slots = new int[maxD + 1]; //@4
    int count = 0; //@5
    int profit = 0; //@6
    for (int[] j : order) { //@7
        int d = j[0], p = j[1]; //@7
        for (int t = d; t >= 1; t--) { //@8
            if (slots[t] == 0) { //@9
                slots[t] = p; //@10
                count++; //@11
                profit += p; //@12
                break; //@13
            }
        }
    }
    return new int[]{count, profit}; //@14
}`,
  easy: [
    [2, 'Always try the highest-profit jobs first.'],
    [8, 'Scan backwards from deadline d down to slot 1 so we schedule as late as possible.'],
    [10, 'Claim the first free slot found, update count and profit, and break so the job is not placed twice.'],
  ],
  quiz: [
    { at: 2, q: 'Why place a job with deadline 4 in slot 4 instead of slot 1?', o: ['Slot 1 stays free for tighter-deadline jobs', 'Late slots pay more profit', 'Slot 1 cannot hold profit 20'], a: 0, why: 'Delaying flexible jobs preserves earlier slots for jobs with deadline 1.' },
    { at: 3, q: 'What happens if a job with deadline 1 arrives when slot 1 is already taken?', o: ['It pushes the old job right', 'It is skipped because no slot <= 1 is free', 'It takes slot 2'], a: 1, why: 'It cannot finish after its deadline, and slot 1 holds a higher-profit job already.' },
  ],
  build: {
    in: () => [[[4, 20], [1, 10], [1, 40], [1, 30]]],
    lines: [
      [2, 'Sort jobs by descending profit.', 'Most profitable jobs are placed first.'],
      [8, 'Scan backwards from d down to 1 to find the latest free slot.', 'Earlier slots remain open for urgent jobs.'],
      [10, 'Mark the slot occupied with the job profit.', 'No other job can claim this slot.'],
      [13, 'Break right after scheduling the job once.', 'Each job occupies only one slot.'],
    ],
    traps: [
      [2, 'Arrays.sort(order, (a, b) -> a[1] - b[1]);', 'order = sorted(jobs, key=lambda x: x[1])', 'Sorting ascending fills slots with the lowest-profit jobs first.'],
      [8, 'for (int t = d; t >= d; t--)', 'for t in range(d, d + 1):', 'Checking only slot d misses earlier free slots when slot d is already occupied.'],
    ],
  },
  want: '[2, 60]',
  more: [
    [() => [[[2, 100], [1, 19], [2, 27], [1, 25], [3, 15]]], '[3, 142]'],
    [() => [[[2, 50], [2, 60]]], '[2, 110]'],
  ],
  run(t) {
    const order = [[1, 40], [1, 30], [4, 20], [1, 10]];
    const labels = order.map(([d, p]) => `d${d}:$${p}`);
    const slots = [0, 0, 0, 0, 0];
    let count = 0, profit = 0;
    t('Sort by profit', 'Sort jobs descending by profit: $40, $30, $20, $10. Slots 1..4 are free.', 2, arr('jobs', labels, { wide: true }), arr('slots', slots), vars({ count, profit }));
    order.forEach(([d, p], i) => {
      let placed = -1;
      for (let s = d; s >= 1; s--) {
        if (slots[s] === 0) {
          slots[s] = p;
          count++;
          profit += p;
          placed = s;
          break;
        }
      }
      if (placed >= 0) {
        t(`Place ${labels[i]} at slot ${placed}`, `Latest free slot <= ${d} is ${placed}. Add profit ${p} (total ${profit}).`, 10, arr('jobs', labels, { wide: true, ptr: { i }, hi: { [i]: 'ok' } }), arr('slots', slots, { hi: { [placed]: 'ok' }, ptr: { t: placed } }), vars({ count, profit }));
      } else {
        t(`Skip ${labels[i]}`, `No free slot in 1..${d}. Skip this job.`, 9, arr('jobs', labels, { wide: true, ptr: { i }, hi: { [i]: 'bad' } }), arr('slots', slots), vars({ count, profit }));
      }
    });
    t('Done', `Scheduled ${count} jobs for maximum profit ${profit}.`, 14, arr('slots', slots, { hi: { 1: 'ok', 4: 'ok' } }), vars({ count, profit }));
  },
});

addExt({
  n: 'a106', slug: 'shortest-job-first-scheduling',
  title: 'Program for Shortest Job First (or SJF) CPU Scheduling',
  topic: GR, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/shortest-job-first',
  ask: 'All jobs arrive at time 0 with burst times bt. Under non-preemptive SJF scheduling, return the floor of the average waiting time.',
  input: 'bt = [4, 3, 7, 1, 2]',
  idea: 'Run shorter jobs first by sorting bt ascending. Each job waits for the sum of all burst times before it.',
  time: 'O(n log n)', space: 'O(n)',
  code: `
def sjfAvgWait(bt):
    order = sorted(bt)
    elapsed = 0
    total = 0
    for t in order:
        total += elapsed
        elapsed += t
    return total // len(order)`,
  cpp: `
int sjfAvgWait(vector<int>& bt) { //@1
    vector<int> order = bt; //@2
    sort(order.begin(), order.end()); //@2
    int elapsed = 0; //@3
    int total = 0; //@4
    for (int t : order) { //@5
        total += elapsed; //@6
        elapsed += t; //@7
    }
    return total / (int)order.size(); //@8
}`,
  cppTraps: [
    'sort(order.rbegin(), order.rend());',
    'total += t;',
  ],
  java: `
int sjfAvgWait(int[] bt) { //@1
    int[] order = bt.clone(); //@2
    Arrays.sort(order); //@2
    int elapsed = 0; //@3
    int total = 0; //@4
    for (int t : order) { //@5
        total += elapsed; //@6
        elapsed += t; //@7
    }
    return total / order.length; //@8
}`,
  easy: [
    [2, 'Sort burst times ascending so short jobs finish quickly and stop delaying longer jobs.'],
    [6, 'Add the time elapsed BEFORE the job starts — that is how long this job waited.'],
    [7, 'Advance elapsed by the current job\'s burst time.'],
  ],
  quiz: [
    { at: 2, q: 'Why does the first job have waiting time 0?', o: ['All jobs arrive at time 0 and it starts immediately', 'It has burst time 1', 'Its wait is ignored'], a: 0, why: 'At t = 0 the CPU is free, so elapsed = 0 is added for the first job.' },
    { at: 5, q: 'For sorted bursts [1, 2, 3, 4, 7], what is the waiting time of the job with burst 4?', o: ['4', '6', '10'], a: 1, why: 'It waits for 1 + 2 + 3 = 6 units before starting.' },
  ],
  build: {
    in: () => [[4, 3, 7, 1, 2]],
    view: { bars: ['bt', 'order'] },
    lines: [
      [2, 'Sort burst times shortest first.', 'Every job waits behind the smallest possible predecessors.'],
      [6, 'Add the elapsed time before running this job to total wait.', 'elapsed equals this job\'s waiting time.'],
      [7, 'Advance the CPU clock by the job\'s burst time.', 'Later jobs wait for this job too.'],
    ],
    traps: [
      [2, 'Arrays.sort(order); reverse(order);', 'order = sorted(bt, reverse=True)', 'Running longest jobs first maximizes waiting time instead of minimizing it.'],
      [6, 'total += t;', 'total += t', 'Adding burst time t sums turnaround-minus-wait work instead of actual wait times.'],
    ],
  },
  want: '4',
  more: [
    [() => [[1, 2, 3, 4]], '2'],
    [() => [[5, 1, 2]], '1'],
  ],
  run(t) {
    const order = [1, 2, 3, 4, 7];
    const waits = [];
    let elapsed = 0, total = 0;
    t('Sort bursts', 'Sort burst times ascending: [1, 2, 3, 4, 7].', 2, arr('order', order, { bars: true }), arr('wait', waits), vars({ elapsed, total }));
    order.forEach((b, i) => {
      waits.push(elapsed);
      total += elapsed;
      const w = elapsed;
      elapsed += b;
      t(`Run burst ${b}`, `Job waited ${w} (total wait ${total}). Runs for ${b}, clock → ${elapsed}.`, 6, arr('order', order, { bars: true, ptr: { i }, hi: { [i]: 'ok' } }), arr('wait', waits, { hi: { [i]: 'on' } }), vars({ wait: w, elapsed, total }));
    });
    t('Done', `Average wait = floor(${total} / ${order.length}) = ${Math.floor(total / order.length)}.`, 8, arr('order', order, { bars: true, hi: all(5, 'ok') }), arr('wait', waits, { hi: all(5, 'ok') }), vars({ avg: Math.floor(total / order.length) }));
  },
});

addExt({
  n: 'a107', slug: 'lru-page-replacement',
  title: 'Program for Least Recently Used (LRU) Page Replacement Algorithm',
  topic: GR, diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/lru-cache',
  ask: 'Given a sequence of page requests and frame capacity cap, simulate LRU page replacement and return the total number of page faults.',
  input: 'pages = [7, 0, 1, 2, 0, 3, 0, 4, 2, 3], cap = 3',
  idea: 'Keep cached pages ordered from least recently used (front) to most recently used (back). On a hit, move it to the back; on a miss, evict the front when full.',
  time: 'O(n * cap)', space: 'O(cap)',
  code: `
def lruFaults(pages, cap):
    cache = []
    faults = 0
    for p in pages:
        if p in cache:
            cache.remove(p)
            cache.append(p)
        else:
            faults += 1
            if len(cache) == cap:
                cache.pop(0)
            cache.append(p)
    return faults`,
  cpp: `
int lruFaults(vector<int>& pages, int cap) { //@1
    vector<int> cache; //@2
    int faults = 0; //@3
    for (int p : pages) { //@4
        auto it = find(cache.begin(), cache.end(), p); //@5
        if (it != cache.end()) { //@5
            cache.erase(it); //@6
            cache.push_back(p); //@7
        } else { //@8
            faults++; //@9
            if ((int)cache.size() == cap) { //@10
                cache.erase(cache.begin()); //@11
            }
            cache.push_back(p); //@12
        }
    }
    return faults; //@13
}`,
  cppTraps: [
    'cache.erase(cache.begin()); // evicts LRU on hit',
    'cache.pop_back(); // evicts MRU instead of LRU',
  ],
  java: `
int lruFaults(int[] pages, int cap) { //@1
    List<Integer> cache = new ArrayList<>(); //@2
    int faults = 0; //@3
    for (int p : pages) { //@4
        if (cache.contains(p)) { //@5
            cache.remove(Integer.valueOf(p)); //@6
            cache.add(p); //@7
        } else { //@8
            faults++; //@9
            if (cache.size() == cap) { //@10
                cache.remove(0); //@11
            }
            cache.add(p); //@12
        }
    }
    return faults; //@13
}`,
  easy: [
    [6, 'On a cache hit, remove the page from its old slot and push it to the back so it becomes most recently used.'],
    [10, 'On a miss when the cache is already full, evict index 0 (the least recently used page).'],
    [12, 'Insert the requested page at the back as the newest entry.'],
  ],
  quiz: [
    { at: 5, q: 'When page 0 hits in cache [0, 1, 2], what is the updated LRU → MRU order?', o: ['[0, 1, 2]', '[1, 2, 0]', '[2, 1, 0]'], a: 1, why: 'Touching page 0 refreshes it to the back (most recently used), leaving 1 at the front.' },
    { at: 7, q: 'After hit on 0 leaves [2, 0, 3] and page 4 arrives, which page is evicted?', o: ['2', '0', '3'], a: 0, why: 'Index 0 holds the least recently used page (2), so 2 is evicted.' },
  ],
  build: {
    in: () => [[7, 0, 1, 2, 0, 3, 0, 4, 2, 3], 3],
    lines: [
      [5, 'Check whether the requested page is already in the cache.', 'Hits refresh recency; misses trigger a page fault.'],
      [6, 'Remove the hit page from its old position so it can be refreshed.', 'The page will be moved to the MRU end.'],
      [10, 'Check if the frame cache is full before inserting a missed page.', 'We only evict when all cap slots are occupied.'],
      [11, 'Evict the front entry — the least recently used page.', 'A slot opens for the incoming page.'],
    ],
    traps: [
      [6, 'cache.remove(0);', 'cache.pop(0)', 'Removing the LRU page on a hit instead of refreshing p corrupts recency and drops active pages.'],
      [11, 'cache.remove(cache.size() - 1);', 'cache.pop()', 'Evicting from the back removes the MOST recently used page instead of the least recently used.'],
    ],
  },
  want: '8',
  more: [
    [() => [[1, 2, 3, 1, 4, 1], 3], '4'],
    [() => [[1, 2, 1, 2], 2], '2'],
    [() => [[1, 2, 3, 2, 1, 4, 2], 3], '4'],
  ],
  run(t) {
    const pages = [7, 0, 1, 2, 0, 3, 0, 4, 2, 3];
    const cap = 3;
    const cache = [];
    let faults = 0;
    t('Start', `Cache capacity = ${cap}. Leftmost slot is LRU (next to evict), rightmost is MRU.`, 2, arr('pages', pages), arr('cache (LRU→MRU)', cache), vars({ cap, faults }));
    pages.forEach((p, i) => {
      const idx = cache.indexOf(p);
      if (idx >= 0) {
        cache.splice(idx, 1);
        cache.push(p);
        t(`Hit ${p}`, `Page ${p} is already cached! Move it to the MRU end.`, 7, arr('pages', pages, { ptr: { i }, hi: { [i]: 'ok' } }), arr('cache (LRU→MRU)', cache, { hi: { [cache.length - 1]: 'ok' } }), vars({ hit: 'yes', faults }));
      } else {
        faults++;
        let msg = `Page ${p} misses (fault #${faults}).`;
        if (cache.length === cap) {
          const ev = cache.shift();
          msg += ` Evict LRU ${ev}, insert ${p}.`;
        } else {
          msg += ` Insert ${p}.`;
        }
        cache.push(p);
        t(`Miss ${p}`, msg, 11, arr('pages', pages, { ptr: { i }, hi: { [i]: 'bad' } }), arr('cache (LRU→MRU)', cache, { hi: { [cache.length - 1]: 'on' } }), vars({ hit: 'no', faults }));
      }
    });
    t('Done', `Processed all ${pages.length} requests with ${faults} total page faults.`, 13, arr('cache (LRU→MRU)', cache, { hi: all(cache.length, 'ok') }), vars({ faults }));
  },
});
