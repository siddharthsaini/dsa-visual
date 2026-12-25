import { addExt } from './reg.js';
import { arr, vars, grid, tree, graph, all } from '../trace.js';
import { treeOf } from '../pyrun.js';

const S7 = 'Step 7 : Recursion [PatternWise]';
const S14 = 'Step 14 : Binary Search Trees [Concept and Problems]';
const C = String.raw;

// =====================================================================
// Step 7 : Recursion [PatternWise] (a60..a67)
// =====================================================================

// ---------- a60 : Sort a stack using recursion ----------
addExt({
  n: 'a60', slug: 'sort-a-stack-recursion', title: 'Sort a stack using recursion', topic: S7, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/sort-a-stack',
  ask: 'Sort a stack in place so the largest element is at the top, using only recursion (no extra stack or sorting helper).',
  input: 'stack = [3, 1, 4, 2] (top on right)',
  idea: 'Pop the top element, recursively sort the remaining stack, then use a second recursive helper to insert the popped value into its sorted position.',
  time: 'O(n^2)', space: 'O(n)',
  code: `
def sortStack(stack):
    def insert(x):
        if not stack or stack[-1] <= x:
            stack.append(x)
            return
        top = stack.pop()
        insert(x)
        stack.append(top)
    if len(stack) <= 1:
        return stack
    val = stack.pop()
    sortStack(stack)
    insert(val)
    return stack`,
  cpp: C`
void insertSorted(vector<int>& st, int x) { //@2
    if (st.empty() || st.back() <= x) { //@3
        st.push_back(x); //@4
        return; //@5
    }
    int top = st.back(); st.pop_back(); //@6
    insertSorted(st, x); //@7
    st.push_back(top); //@8
}
vector<int> sortStack(vector<int>& st) { //@1
    if (st.size() <= 1) //@9
        return st; //@10
    int val = st.back(); st.pop_back(); //@11
    sortStack(st); //@12
    insertSorted(st, val); //@13
    return st; //@14
}`,
  cppTraps: [
    'if (st.empty() || st.back() >= x) {',
    '// omit st.push_back(top);',
  ],
  java: `
void insert(Deque<Integer> stack, int x) { //@2
    if (stack.isEmpty() || stack.peek() <= x) { //@3
        stack.push(x); //@4
        return; //@5
    }
    int top = stack.pop(); //@6
    insert(stack, x); //@7
    stack.push(top); //@8
}
Deque<Integer> sortStack(Deque<Integer> stack) { //@1
    if (stack.size() <= 1) //@9
        return stack; //@10
    int val = stack.pop(); //@11
    sortStack(stack); //@12
    insert(stack, val); //@13
    return stack; //@14
}`,
  easy: [
    [3, 'If the stack is empty or its top is already <= x, push x right here.'],
    [8, 'Otherwise hold the larger top aside, insert x deeper, then push top back.'],
    [12, 'Pop the top element, trust recursion to sort everything below it, then insert it back in order.'],
  ],
  quiz: [
    { at: 2, q: 'After popping 2, 4, 1, what stops sortStack from popping more?', o: ['stack is empty', 'len(stack) <= 1', 'stack[-1] == 3'], a: 1, why: 'A stack with 1 element is already sorted, so recursion bottoms out at [3].' },
    { at: 5, q: 'When inserting 2 into sorted stack [1, 3, 4], which elements must be temporarily popped?', o: ['Only 4', '4 and 3', 'All three elements'], a: 1, why: 'Both 4 and 3 are greater than 2; stopping at 1 lets us push 2, then restore 3 and 4.' },
  ],
  want: '[1, 2, 3, 4]',
  more: [[() => [[5, 2, 8]], '[2, 5, 8]'], [() => [[2, 1]], '[1, 2]']],
  build: {
    in: () => [[3, 1, 4, 2]],
    lines: [
      [3, 'When can insert(x) push x directly onto the stack?', 'Base condition for insert is checked, but bigger elements are never held aside.'],
      [6, 'Top is larger than x — pop it and save it in top.', 'We pop larger elements, but never restore them after recursing.'],
      [8, 'Put the saved top back after x is inserted.', 'insert works cleanly once values are passed to it.'],
      [11, 'Pop one value from the stack before recursing.', 'sortStack shrinks the stack, but never puts val back in place.'],
      [13, 'Insert val back into the now-sorted stack.', 'Every popped value returns in ascending order.'],
    ],
    traps: [
      [3, 'if (stack.isEmpty() || stack.peek() >= x) {', 'if not stack or stack[-1] >= x:', 'Using >= puts smaller elements on top, sorting the stack descending instead of ascending.'],
      [8, '// omit stack.push(top);', 'pass', 'Forgetting to push top back throws away every element that was temporarily popped.'],
    ],
  },
  run(t) {
    t('Start', 'Sort [3, 1, 4, 2] so the largest item sits on top (right side).', 1, arr('stack', [3, 1, 4, 2]), arr('held', []));
    t('Unwind phase 1: pop 2, 4, 1', 'sortStack pops values until only [3] remains — a 1-element stack is already sorted.', 11, arr('stack', [3], { hi: { 0: 'ok' } }), arr('held', [2, 4, 1], { hi: { 2: 'on' } }));
    t('Insert 1 into [3]', '3 > 1, so hold 3 aside, push 1 into the empty stack, then restore 3.', 6, arr('stack', [1], { hi: { 0: 'on' } }), arr('held', [2, 4, 3], { hi: { 2: 'on' } }));
    t('After inserting 1', 'Push 3 back on top. The sub-stack [1, 3] is sorted.', 8, arr('stack', [1, 3], { hi: all(2, 'ok') }), arr('held', [2, 4]));
    t('Insert 4 into [1, 3]', 'Top 3 <= 4, so push 4 immediately with no extra pops.', 3, arr('stack', [1, 3, 4], { hi: { 0: 'ok', 1: 'ok', 2: 'on' } }), arr('held', [2]));
    t('Insert 2 into [1, 3, 4]', 'Pop 4 and 3 because both are > 2, push 2 on top of 1.', 4, arr('stack', [1, 2], { hi: { 0: 'ok', 1: 'on' } }), arr('held', [4, 3]));
    t('Restore 3 and 4', 'Unwind insert(2) by pushing 3 and then 4 back on top.', 8, arr('stack', [1, 2, 3, 4], { hi: all(4, 'ok') }), arr('held', []));
    t('Sorted stack', 'Done! The stack is sorted from bottom to top: [1, 2, 3, 4].', 14, arr('stack', [1, 2, 3, 4], { hi: all(4, 'ok') }));
  },
});

// ---------- a61 : Reverse a stack using recursion ----------
addExt({
  n: 'a61', slug: 'reverse-a-stack-recursion', title: 'Reverse a stack using recursion', topic: S7, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/reverse-a-stack',
  ask: 'Reverse a stack in place using only recursion and stack operations (no extra array or stack).',
  input: 'stack = [1, 2, 3, 4] (top on right)',
  idea: 'Pop the top element, recursively reverse the rest, then insert the popped element at the very bottom of the stack using another recursive helper.',
  time: 'O(n^2)', space: 'O(n)',
  code: `
def reverseStack(stack):
    def insertBottom(x):
        if not stack:
            stack.append(x)
            return
        top = stack.pop()
        insertBottom(x)
        stack.append(top)
    if len(stack) <= 1:
        return stack
    val = stack.pop()
    reverseStack(stack)
    insertBottom(val)
    return stack`,
  cpp: C`
void insertBottom(vector<int>& st, int x) { //@2
    if (st.empty()) { //@3
        st.push_back(x); //@4
        return; //@5
    }
    int top = st.back(); st.pop_back(); //@6
    insertBottom(st, x); //@7
    st.push_back(top); //@8
}
vector<int> reverseStack(vector<int>& st) { //@1
    if (st.size() <= 1) //@9
        return st; //@10
    int val = st.back(); st.pop_back(); //@11
    reverseStack(st); //@12
    insertBottom(st, val); //@13
    return st; //@14
}`,
  cppTraps: [
    'if (st.size() == 1) {',
    'st.push_back(val);',
  ],
  java: `
void insertBottom(Deque<Integer> stack, int x) { //@2
    if (stack.isEmpty()) { //@3
        stack.push(x); //@4
        return; //@5
    }
    int top = stack.pop(); //@6
    insertBottom(stack, x); //@7
    stack.push(top); //@8
}
Deque<Integer> reverseStack(Deque<Integer> stack) { //@1
    if (stack.size() <= 1) //@9
        return stack; //@10
    int val = stack.pop(); //@11
    reverseStack(stack); //@12
    insertBottom(stack, val); //@13
    return stack; //@14
}`,
  easy: [
    [3, 'insertBottom(x) empties the stack recursively, pushes x when empty, then restores every top.'],
    [12, 'Pop val and reverse the remaining smaller stack first.'],
    [13, 'Slip val under the reversed stack by calling insertBottom(val).'],
  ],
  quiz: [
    { at: 2, q: 'Where must each popped value go when reverseStack unwinds?', o: ['Back on top', 'At the very bottom', 'In the middle'], a: 1, why: 'The original top element needs to end up at the bottom of the reversed stack.' },
    { at: 4, q: 'What is the stack right after insertBottom(3) finishes on [2]?', o: ['[2, 3]', '[3, 2]', '[3]'], a: 1, why: '2 is popped, 3 is placed in the empty stack, and 2 is pushed back on top.' },
  ],
  want: '[4, 3, 2, 1]',
  more: [[() => [[10, 20, 30]], '[30, 20, 10]'], [() => [[7, 9]], '[9, 7]']],
  build: {
    in: () => [[1, 2, 3, 4]],
    lines: [
      [3, 'When can insertBottom(x) finally place x?', 'When the stack is empty, x becomes the bottom element.'],
      [7, 'Recurse to reach the bottom after popping top.', 'We keep popping deeper, but forget to restore top on return.'],
      [8, 'Push top back on top as insertBottom unwinds.', 'insertBottom now works cleanly.'],
      [12, 'Reverse everything below val first.', 'The bottom part is reversed, but val is never put back.'],
      [13, 'Place val at the bottom of the reversed stack.', 'All elements return in reversed order.'],
    ],
    traps: [
      [3, 'if (stack.size() == 1) {', 'if len(stack) == 1:', 'insertBottom needs to empty the stack completely. Checking size == 1 skips the empty case and crashes on pop.'],
      [13, 'stack.push(val);', 'stack.append(val)', 'Pushing val back on top leaves the stack in its original order instead of reversing it.'],
    ],
  },
  run(t) {
    t('Start', 'Reverse [1, 2, 3, 4] so 1 moves to the top and 4 moves to the bottom.', 1, arr('stack', [1, 2, 3, 4]), arr('pending', []));
    t('Pop down to base case', 'reverseStack pops 4, 3, and 2 until only [1] remains.', 11, arr('stack', [1], { hi: { 0: 'ok' } }), arr('pending', [4, 3, 2], { hi: { 2: 'on' } }));
    t('insertBottom(2) on [1]', 'Pop 1, push 2 into the empty stack, then restore 1 on top.', 4, arr('stack', [2, 1], { hi: all(2, 'ok') }), arr('pending', [4, 3]));
    t('insertBottom(3) on [2, 1]', 'Pop 1 and 2, push 3 to the bottom, then restore 2 and 1.', 8, arr('stack', [3, 2, 1], { hi: all(3, 'ok') }), arr('pending', [4]));
    t('insertBottom(4) on [3, 2, 1]', 'Pop 1, 2, and 3, push 4 to the bottom, then restore 3, 2, 1.', 8, arr('stack', [4, 3, 2, 1], { hi: all(4, 'ok') }), arr('pending', []));
    t('Reversed stack', 'Done! The stack is fully reversed in place: [4, 3, 2, 1].', 14, arr('stack', [4, 3, 2, 1], { hi: all(4, 'ok') }));
  },
});

// ---------- a62 : Generate all binary strings ----------
addExt({
  n: 'a62', slug: 'generate-all-binary-strings', title: 'Generate all binary strings', topic: S7, diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/generate-binary-strings-without-consecutive-1s',
  ask: 'Generate all binary strings of length n that do not contain consecutive 1s, in lexicographical order.',
  input: 'n = 3',
  idea: 'Build the string one character at a time. You can always append "0", and you can append "1" only when the string is empty or its last character is "0".',
  time: 'O(2^n)', space: 'O(n)',
  code: `
def generateBinaryStrings(n):
    res = []
    def dfs(path):
        if len(path) == n:
            res.append(path)
            return
        dfs(path + "0")
        if not path or path[-1] == "0":
            dfs(path + "1")
    dfs("")
    return res`,
  cpp: C`
void dfs(int n, string path, vector<string>& res) { //@3
    if ((int)path.size() == n) { //@4
        res.push_back(path); //@5
        return; //@6
    }
    dfs(n, path + "0", res); //@7
    if (path.empty() || path.back() == '0') //@8
        dfs(n, path + "1", res); //@9
}
vector<string> generateBinaryStrings(int n) { //@1
    vector<string> res; //@2
    dfs(n, "", res); //@10
    return res; //@11
}`,
  cppTraps: [
    'if ((int)path.size() == n - 1) {',
    'if (true)',
  ],
  java: `
void dfs(int n, String path, List<String> res) { //@3
    if (path.length() == n) { //@4
        res.add(path); //@5
        return; //@6
    }
    dfs(n, path + "0", res); //@7
    if (path.isEmpty() || path.charAt(path.length() - 1) == '0') //@8
        dfs(n, path + "1", res); //@9
}
List<String> generateBinaryStrings(int n) { //@1
    List<String> res = new ArrayList<>(); //@2
    dfs(n, "", res); //@10
    return res; //@11
}`,
  easy: [
    [4, 'When path reaches length n, save it and stop recursing.'],
    [7, 'Always try adding "0" first so the output stays in sorted order.'],
    [8, 'Only try adding "1" if the previous character is not already "1".'],
  ],
  quiz: [
    { at: 2, q: 'After choosing "1" as the first character, which choices are allowed next?', o: ['Both "0" and "1"', 'Only "0"', 'Only "1"'], a: 1, why: 'Appending another "1" would create "11", violating the no-consecutive-1s rule.' },
    { at: 5, q: 'How many valid binary strings of length 3 exist?', o: ['4', '5', '8'], a: 1, why: 'Of the 8 total strings, "011", "110", and "111" are excluded, leaving 5.' },
  ],
  want: '["000", "001", "010", "100", "101"]',
  more: [[() => [2], '["00", "01", "10"]'], [() => [1], '["0", "1"]']],
  build: {
    in: () => [3],
    lines: [
      [4, 'When is the current string complete?', 'Complete strings are saved, but no characters are ever appended.'],
      [7, 'Which branch is always valid and comes first alphabetically?', 'All-zero strings are generated; now allow "1" safely.'],
      [8, 'When is it legal to append "1"?', 'The helper knows both rules, so we just need to kick it off.'],
      [10, 'Start the recursion with an empty string.', 'All valid strings appear in sorted order.'],
    ],
    traps: [
      [4, 'if (path.length() == n - 1) {', 'if len(path) == n - 1:', 'Stopping at length n - 1 produces strings that are one character too short.'],
      [8, 'if (true)', 'if True:', 'Skipping the previous-character check allows forbidden strings like "011", "110", and "111".'],
    ],
  },
  run(t) {
    const out = [];
    const show = (path, hi = {}) => [arr('result', out.length ? out : ['(empty)'], { wide: true, hi: out.length ? hi : { 0: 'dim' } }), vars({ path: `"${path}"`, n: 3 })];
    t('Start dfs("")', 'Build strings of length 3. Try "0" before "1" to stay sorted.', 10, ...show(''));
    t('Branch "0" → "00" → "000"', 'All three steps pick "0". Length hits 3, so save "000".', 5, arr('result', (out.push('000'), [...out]), { wide: true, hi: { 0: 'ok' } }), vars({ path: '"000"', n: 3 }));
    t('Backtrack to "00", add "1"', 'Last char is "0", so "1" is allowed. Save "001".', 9, arr('result', (out.push('001'), [...out]), { wide: true, hi: { 1: 'ok' } }), vars({ path: '"001"', n: 3 }));
    t('Backtrack to "0", add "1"', 'From "01", adding "1" is blocked. Only "0" works → save "010".', 8, arr('result', (out.push('010'), [...out]), { wide: true, hi: { 2: 'ok' } }), vars({ path: '"010"', n: 3 }));
    t('Start with "1" → "10"', 'From "1", adding "1" is blocked. Next char must be "0".', 8, arr('result', [...out], { wide: true }), vars({ path: '"10"', n: 3 }));
    t('From "10": add "0" and "1"', 'Both "100" and "101" are valid and saved in order.', 5, arr('result', (out.push('100', '101'), [...out]), { wide: true, hi: { 3: 'ok', 4: 'ok' } }), vars({ path: '"101"', n: 3 }));
    t('Done', 'Generated all 5 valid binary strings of length 3.', 11, arr('result', [...out], { wide: true, hi: all(5, 'ok') }));
  },
});

// ---------- a63 : Count all subsequences with sum K ----------
addExt({
  n: 'a63', slug: 'count-all-subsequences-with-sum-k', title: 'Count all subsequences with sum K', topic: S7, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/count-all-subsequences-with-sum-k',
  ask: 'Given an array of integers nums and a target k, return the number of subsequences whose elements sum to k.',
  input: 'nums = [1, 2, 1], k = 2',
  idea: 'At each index, split into two recursive choices: take nums[i] (adding it to total) or skip it. At the end of the array, return 1 if total equals k else 0, and add both counts.',
  time: 'O(2^n)', space: 'O(n)',
  code: `
def countSubseq(nums, k):
    def dfs(i, total):
        if i == len(nums):
            return 1 if total == k else 0
        take = dfs(i + 1, total + nums[i])
        skip = dfs(i + 1, total)
        return take + skip
    return dfs(0, 0)`,
  cpp: C`
int dfs(vector<int>& nums, int k, int i, int total) { //@2
    if (i == (int)nums.size()) //@3
        return total == k ? 1 : 0; //@4
    int take = dfs(nums, k, i + 1, total + nums[i]); //@5
    int skip = dfs(nums, k, i + 1, total); //@6
    return take + skip; //@7
}
int countSubseq(vector<int>& nums, int k) { //@1
    return dfs(nums, k, 0, 0); //@8
}`,
  cppTraps: [
    'if (i == (int)nums.size() - 1)',
    'return take;',
  ],
  java: `
int dfs(int[] nums, int k, int i, int total) { //@2
    if (i == nums.length) //@3
        return total == k ? 1 : 0; //@4
    int take = dfs(nums, k, i + 1, total + nums[i]); //@5
    int skip = dfs(nums, k, i + 1, total); //@6
    return take + skip; //@7
}
int countSubseq(int[] nums, int k) { //@1
    return dfs(nums, k, 0, 0); //@8
}`,
  easy: [
    [3, 'When we reach the end of nums, count 1 if our running sum equals k, otherwise 0.'],
    [5, 'Try including nums[i] and count how many valid subsequences follow.'],
    [6, 'Try skipping nums[i] and add both branch counts together.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we check `total == k` only at `i == len(nums)` instead of stopping early?', o: ['Because arrays might contain 0s or negative numbers', 'Stopping early is forbidden in Python', 'Subsequences must be contiguous'], a: 0, why: 'With 0s or negatives, adding later elements can still land back on k.' },
    { at: 4, q: 'For nums = [1, 2, 1] and k = 2, which subsequences hit sum 2?', o: ['Only [2]', '[1, 1] and [2]', '[1, 2] and [2, 1]'], a: 1, why: 'Picking the two 1s gives 2, and picking just the 2 also gives 2, for a count of 2.' },
  ],
  want: '2',
  more: [[() => [[1, 2, 3], 3], '2'], [() => [[2, 4, 6], 5], '0']],
  build: {
    in: () => [[1, 2, 1], 2],
    lines: [
      [3, 'When should we check whether total equals k?', 'Base case returns 1 or 0, but we never branch into elements.'],
      [5, 'Recurse after including nums[i] in total.', 'Take branch is computed, now combine it with skip.'],
      [7, 'Return the total count from both branches.', 'Helper returns the right count; now call it from the start.'],
      [8, 'Start dfs at index 0 with running sum 0.', 'Every subsequence is counted cleanly.'],
    ],
    traps: [
      [3, 'if (i == nums.length - 1)', 'if i == len(nums) - 1:', 'Stopping at the last index never decides whether to take or skip the final element.'],
      [7, 'return take;', 'return take;', 'Returning only take drops every subsequence that skips an element.'],
    ],
  },
  run(t) {
    const nums = [1, 2, 1];
    t('Start dfs(0, 0)', 'At each index, choose take or skip. Target sum is k = 2.', 8, arr('nums', nums, { ptr: { i: 0 } }), vars({ total: 0, k: 2, found: 0 }));
    t('Take 1 → take 2 → take 1', 'Sum is 4 != 2. Base case returns 0.', 4, arr('nums', nums, { hi: { 0: 'on', 1: 'on', 2: 'on' } }), vars({ total: 4, match: 'no (0)', found: 0 }));
    t('Take 1 → take 2 → skip 1', 'Sum is 3 != 2. Base case returns 0.', 4, arr('nums', nums, { hi: { 0: 'on', 1: 'on', 2: 'dim' } }), vars({ total: 3, match: 'no (0)', found: 0 }));
    t('Take 1 → skip 2 → take 1', 'Subsequence [1, 1] sums to 2! Count +1.', 4, arr('nums', nums, { hi: { 0: 'ok', 1: 'dim', 2: 'ok' } }), vars({ total: 2, match: 'YES (+1)', found: 1 }));
    t('Skip 1 → take 2 → skip 1', 'Subsequence [2] sums to 2! Count +1.', 4, arr('nums', nums, { hi: { 0: 'dim', 1: 'ok', 2: 'dim' } }), vars({ total: 2, match: 'YES (+1)', found: 2 }));
    t('Remaining branches miss k', 'The other four leaves sum to 1, 3, 1, and 0 — none equal 2.', 7, arr('nums', nums, { hi: all(3, 'dim') }), vars({ found: 2 }));
    t('Answer: 2', 'Two subsequences sum to 2: [1, 1] and [2].', 8, arr('nums', nums), vars({ answer: 2 }));
  },
});

// ---------- a64 : Check if there exists a subsequence with sum K ----------
addExt({
  n: 'a64', slug: 'exists-subsequence-with-sum-k', title: 'Check if there exists a subsequence with sum K', topic: S7, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/check-if-there-exists-a-subsequence-with-sum-k',
  ask: 'Given an array of non-negative integers nums and a target k, return True if any subsequence sums to k.',
  input: 'nums = [1, 2, 3], k = 5',
  idea: 'Use take/skip recursion, but return True the instant total hits k so we stop exploring immediately. Prune any branch where total exceeds k or we run out of elements.',
  time: 'O(2^n)', space: 'O(n)',
  code: `
def existsSubseq(nums, k):
    def dfs(i, total):
        if total == k:
            return True
        if i == len(nums) or total > k:
            return False
        if dfs(i + 1, total + nums[i]):
            return True
        return dfs(i + 1, total)
    return dfs(0, 0)`,
  cpp: C`
bool dfs(vector<int>& nums, int k, int i, int total) { //@2
    if (total == k) //@3
        return true; //@4
    if (i == (int)nums.size() || total > k) //@5
        return false; //@6
    if (dfs(nums, k, i + 1, total + nums[i])) //@7
        return true; //@8
    return dfs(nums, k, i + 1, total); //@9
}
bool existsSubseq(vector<int>& nums, int k) { //@1
    return dfs(nums, k, 0, 0); //@10
}`,
  cppTraps: [
    'if (i == (int)nums.size() - 1 || total > k)',
    'return false;',
  ],
  java: `
boolean dfs(int[] nums, int k, int i, int total) { //@2
    if (total == k) //@3
        return true; //@4
    if (i == nums.length || total > k) //@5
        return false; //@6
    if (dfs(nums, k, i + 1, total + nums[i])) //@7
        return true; //@8
    return dfs(nums, k, i + 1, total); //@9
}
boolean existsSubseq(int[] nums, int k) { //@1
    return dfs(nums, k, 0, 0); //@10
}`,
  easy: [
    [3, 'Check total == k first — if we hit k right after the last element, we still win.'],
    [5, 'Stop early if we ran out of items or overshot k (all values are non-negative).'],
    [7, 'If taking nums[i] succeeds, short-circuit and return True immediately.'],
  ],
  quiz: [
    { at: 2, q: 'Why must `if total == k:` come before `if i == len(nums):`?', o: ['It makes the loop faster', 'A subsequence using the last element reaches total == k at i == len(nums)', 'Otherwise total > k fails'], a: 1, why: 'When the final element completes the sum k, both total == k and i == len(nums) are true at once.' },
    { at: 4, q: 'When dfs(2, 3) returns True after taking 2 and 3, does the code explore skip branches?', o: ['Yes, to count all matches', 'No, it short-circuits and returns True upward', 'Only at index 0'], a: 1, why: 'We only need existence, so the first True stops all remaining work.' },
  ],
  want: 'True',
  more: [[() => [[1, 2, 3], 6], 'True'], [() => [[2, 4, 6], 5], 'False'], [() => [[3, 1, 2], 4], 'True']],
  build: {
    in: () => [[1, 2, 3], 5],
    lines: [
      [3, 'What if the running sum already equals k?', 'Success is caught immediately, even at the end of nums.'],
      [5, 'When should a branch fail and return False?', 'Dead branches prune early; now try taking nums[i].'],
      [7, 'Try taking nums[i] first and stop if it works.', 'Take works, now also allow skipping nums[i].'],
      [9, 'If taking fails, try skipping nums[i].', 'Short-circuit existence search is complete.'],
    ],
    traps: [
      [5, 'if (i == nums.length - 1 || total > k)', 'if i == len(nums) - 1 or total > k:', 'Stopping one index early misses any subsequence that needs the last element to reach k.'],
      [9, 'return false;', 'return False', 'Returning False instead of trying the skip branch misses valid subsequences like [2, 3] that skip 1.'],
    ],
  },
  run(t) {
    const nums = [1, 2, 3];
    t('Start dfs(0, 0)', 'Search for any subsequence of [1, 2, 3] summing to k = 5.', 10, arr('nums', nums, { ptr: { i: 0 } }), vars({ total: 0, k: 5 }));
    t('Take 1 → take 2 → take 3', 'Sum reaches 6 > 5, pruned immediately as False.', 5, arr('nums', nums, { hi: { 0: 'on', 1: 'on', 2: 'bad' } }), vars({ total: 6, result: 'False (overshot)' }));
    t('Backtrack: skip 3', 'At end with total = 3 != 5, return False.', 5, arr('nums', nums, { hi: { 0: 'on', 1: 'on', 2: 'dim' } }), vars({ total: 3, result: 'False' }));
    t('Take 1 → skip 2 → take 3', 'Total is 4 < 5 at end of array, return False.', 5, arr('nums', nums, { hi: { 0: 'on', 1: 'dim', 2: 'on' } }), vars({ total: 4, result: 'False' }));
    t('Skip 1 → take 2 → take 3', 'Total hits 5 == k! Return True immediately without checking any more branches.', 4, arr('nums', nums, { hi: { 0: 'dim', 1: 'ok', 2: 'ok' } }), vars({ total: 5, result: 'TRUE!' }));
    t('Short-circuit upward', 'Every caller sees True and returns True right away.', 8, arr('nums', nums, { hi: { 1: 'ok', 2: 'ok' } }), vars({ answer: 'True' }));
  },
});

// ---------- a65 : Subset Sum-I ----------
addExt({
  n: 'a65', slug: 'subset-sum-i', title: 'Subset Sum-I', topic: S7, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/subsets-i',
  ask: 'Given an array nums, return the sums of all 2^n subsets sorted in ascending order.',
  input: 'nums = [3, 1, 2]',
  idea: 'At each index, recurse with nums[i] added (take) and without it (skip). Append the running sum at every leaf, then sort the collected sums.',
  time: 'O(2^n log 2^n)', space: 'O(2^n)',
  code: `
def subsetSums(nums):
    res = []
    def dfs(i, total):
        if i == len(nums):
            res.append(total)
            return
        dfs(i + 1, total + nums[i])
        dfs(i + 1, total)
    dfs(0, 0)
    res.sort()
    return res`,
  cpp: C`
void dfs(vector<int>& nums, int i, int total, vector<int>& res) { //@3
    if (i == (int)nums.size()) { //@4
        res.push_back(total); //@5
        return; //@6
    }
    dfs(nums, i + 1, total + nums[i], res); //@7
    dfs(nums, i + 1, total, res); //@8
}
vector<int> subsetSums(vector<int>& nums) { //@1
    vector<int> res; //@2
    dfs(nums, 0, 0, res); //@9
    sort(res.begin(), res.end()); //@10
    return res; //@11
}`,
  cppTraps: [
    'dfs(nums, i + 1, total, res);',
    'reverse(res.begin(), res.end());',
  ],
  java: `
void dfs(int[] nums, int i, int total, List<Integer> res) { //@3
    if (i == nums.length) { //@4
        res.add(total); //@5
        return; //@6
    }
    dfs(nums, i + 1, total + nums[i], res); //@7
    dfs(nums, i + 1, total, res); //@8
}
List<Integer> subsetSums(int[] nums) { //@1
    List<Integer> res = new ArrayList<>(); //@2
    dfs(nums, 0, 0, res); //@9
    Collections.sort(res); //@10
    return res; //@11
}`,
  easy: [
    [4, 'At the end of nums, append the subset sum total to res.'],
    [7, 'Branch twice: once adding nums[i] and once skipping it.'],
    [10, 'Sort res at the end so all subset sums come out in ascending order.'],
  ],
  quiz: [
    { at: 2, q: 'How many subset sums will nums = [3, 1, 2] produce?', o: ['3', '6', '8'], a: 2, why: 'Every element has 2 choices (take or skip), giving 2^3 = 8 subsets.' },
    { at: 4, q: 'Why do we sort res after dfs finishes?', o: ['DFS generates sums in take/skip order, not ascending order', 'To remove duplicates', 'Sorting is required before returning a list'], a: 0, why: 'Notice 3 appears twice (from {3} and {1,2}) and must be kept; sorting orders all 8 sums.' },
  ],
  want: '[0, 1, 2, 3, 3, 4, 5, 6]',
  more: [[() => [[1, 2]], '[0, 1, 2, 3]'], [() => [[5]], '[0, 5]']],
  build: {
    in: () => [[3, 1, 2]],
    lines: [
      [4, 'When is a subset complete and ready to record?', 'Sums are appended at leaves, now branch by taking nums[i].'],
      [7, 'Recurse including nums[i] in total.', 'Both take and skip explore all subsets; now start dfs.'],
      [9, 'Launch the recursion from index 0 with sum 0.', 'All 8 sums are collected, though not sorted yet.'],
      [10, 'Sort the collected sums in ascending order.', 'All subset sums are now returned sorted.'],
    ],
    traps: [
      [7, 'dfs(nums, i + 1, total, res);', 'dfs(i + 1, total)', 'Leaving out + nums[i] never adds any element, so every recorded subset sum is 0.'],
      [10, 'Collections.reverse(res);', 'res.reverse()', 'Reversing only flips the DFS order instead of sorting — [0, 2, 1, 3, ...] is not ascending.'],
    ],
  },
  run(t) {
    const nums = [3, 1, 2];
    const leaves = [
      { pick: [0, 1, 2], sum: 6 },
      { pick: [0, 1], sum: 4 },
      { pick: [0, 2], sum: 5 },
      { pick: [0], sum: 3 },
      { pick: [1, 2], sum: 3 },
      { pick: [1], sum: 1 },
      { pick: [2], sum: 2 },
      { pick: [], sum: 0 },
    ];
    const res = [];
    t('Start subsetSums([3, 1, 2])', 'Each of the 3 elements can be taken or skipped, giving 2^3 = 8 subset sums.', 9, arr('nums', nums), arr('sums', []));
    leaves.forEach(({ pick, sum }, idx) => {
      res.push(sum);
      const hi = all(3, 'dim');
      pick.forEach((p) => { hi[p] = 'on'; });
      t(`Leaf ${idx + 1}: sum = ${sum}`, pick.length ? `Picked {${pick.map((p) => nums[p]).join(', ')}} → append ${sum}.` : 'Picked nothing (empty subset) → append 0.', 5, arr('nums', nums, { hi }), arr('sums', [...res], { hi: { [res.length - 1]: 'ok' } }));
    });
    const sorted = [...res].sort((a, b) => a - b);
    t('Sort all 8 sums', 'Sort res ascending to produce the final answer.', 10, arr('nums', nums), arr('sums', sorted, { hi: all(8, 'ok') }));
  },
});

// ---------- a66 : Rat in a Maze ----------
addExt({
  n: 'a66', slug: 'rat-in-a-maze', title: 'Rat in a Maze', topic: S7, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/rat-in-a-maze',
  ask: 'Given an n × n grid where 1 is open and 0 is a wall, find all paths from (0, 0) to (n - 1, n - 1) moving D, L, R, U without revisiting a cell.',
  input: '4 × 4 maze (1 = open, 0 = wall)',
  idea: 'Backtrack with DFS in D, L, R, U order (lexicographical). Mark the current cell as 0 while exploring its neighbors, then restore it to 1 when returning so other paths can reuse it.',
  time: 'O(4^(n^2))', space: 'O(n^2)',
  code: `
def ratInMaze(maze):
    n = len(maze)
    res = []
    if maze[0][0] == 0:
        return res
    def dfs(r, c, path):
        if r == n - 1 and c == n - 1:
            res.append(path)
            return
        maze[r][c] = 0
        for dr, dc, ch in ((1, 0, "D"), (0, -1, "L"), (0, 1, "R"), (-1, 0, "U")):
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and maze[nr][nc] == 1:
                dfs(nr, nc, path + ch)
        maze[r][c] = 1
    dfs(0, 0, "")
    return res`,
  cpp: C`
void dfs(vector<vector<int>>& maze, int r, int c, string path, vector<string>& res) { //@6
    int n = maze.size(); //@2
    if (r == n - 1 && c == n - 1) { //@7
        res.push_back(path); //@8
        return; //@9
    }
    maze[r][c] = 0; //@10
    int dr[4] = {1, 0, 0, -1}, dc[4] = {0, -1, 1, 0}; //@11
    string dir = "DLRU"; //@11
    for (int k = 0; k < 4; k++) { //@11
        int nr = r + dr[k], nc = c + dc[k]; //@12
        if (nr >= 0 && nr < n && nc >= 0 && nc < n && maze[nr][nc] == 1) //@13
            dfs(maze, nr, nc, path + dir[k], res); //@14
    }
    maze[r][c] = 1; //@15
}
vector<string> ratInMaze(vector<vector<int>>& maze) { //@1
    vector<string> res; //@3
    if (maze[0][0] == 0) //@4
        return res; //@5
    dfs(maze, 0, 0, "", res); //@16
    return res; //@17
}`,
  cppTraps: [
    'if (nr >= 0 && nr < n && nc >= 0 && nc < n)',
    '// omit maze[r][c] = 1;',
  ],
  java: `
void dfs(int[][] maze, int r, int c, String path, List<String> res) { //@6
    int n = maze.length; //@2
    if (r == n - 1 && c == n - 1) { //@7
        res.add(path); //@8
        return; //@9
    }
    maze[r][c] = 0; //@10
    int[] dr = {1, 0, 0, -1}, dc = {0, -1, 1, 0}; //@11
    char[] dir = {'D', 'L', 'R', 'U'}; //@11
    for (int k = 0; k < 4; k++) { //@11
        int nr = r + dr[k], nc = c + dc[k]; //@12
        if (nr >= 0 && nr < n && nc >= 0 && nc < n && maze[nr][nc] == 1) //@13
            dfs(maze, nr, nc, path + dir[k], res); //@14
    }
    maze[r][c] = 1; //@15
}
List<String> ratInMaze(int[][] maze) { //@1
    List<String> res = new ArrayList<>(); //@3
    if (maze[0][0] == 0) //@4
        return res; //@5
    dfs(maze, 0, 0, "", res); //@16
    return res; //@17
}`,
  easy: [
    [7, 'When the rat reaches (n - 1, n - 1), save the direction string and return.'],
    [10, 'Mark the current cell as 0 so this path cannot loop back onto itself.'],
    [15, 'Restore the cell to 1 on return so other paths can still walk through it.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we mark maze[r][c] = 0 before exploring neighbors?', o: ['To turn open cells into permanent walls', 'To stop the current path from revisiting the same cell in a cycle', 'To sort paths alphabetically'], a: 1, why: 'Without marking visited cells, the rat could bounce back and forth forever between two adjacent cells.' },
    { at: 5, q: 'What happens if we forget `maze[r][c] = 1` when backtracking?', o: ['The rat walks through walls', 'The second valid path "DRDDRR" is blocked from reusing shared cells', 'Paths are no longer sorted'], a: 1, why: 'Cells left at 0 stay blocked for every later branch, hiding valid paths.' },
  ],
  want: '["DDRDRR", "DRDDRR"]',
  more: [[() => [[[1, 0], [1, 1]]], '["DR"]'], [() => [[[0, 1], [1, 1]]], '[]']],
  build: {
    in: () => [[[1, 0, 0, 0], [1, 1, 0, 1], [1, 1, 0, 0], [0, 1, 1, 1]]],
    lines: [
      [7, 'How do you know the rat reached the exit?', 'Exit paths are saved; now prevent cycles inside a path.'],
      [10, 'Block the current cell while exploring from it.', 'Current cell is marked, now guard neighbor steps.'],
      [13, 'Which neighbor cells are legal to step into?', 'Valid moves recurse, but cells stay blocked forever after return.'],
      [15, 'Unmark the cell when backtracking so other paths can use it.', 'Both paths from start to exit are now found.'],
    ],
    traps: [
      [13, 'if (nr >= 0 && nr < n && nc >= 0 && nc < n)', 'if 0 <= nr < n and 0 <= nc < n:', 'Checking only bounds lets the rat walk straight through hedge walls (0s).'],
      [15, '// omit maze[r][c] = 1;', 'pass', 'Leaving visited cells at 0 blocks later branches, so only "DDRDRR" is found and "DRDDRR" is lost.'],
    ],
    view: { grid: ['maze'], hide: ['n', 'dr', 'dc', 'ch', 'nr', 'nc'] },
  },
  run(t) {
    const raw = [[1, 0, 0, 0], [1, 1, 0, 1], [1, 1, 0, 0], [0, 1, 1, 1]];
    const draw = (trail = [], hiExtra = {}, state = 'on') => {
      const cells = raw.map((r) => r.map((v) => (v === 0 ? '▪' : '')));
      const hi = {};
      raw.forEach((r, i) => r.forEach((v, j) => { if (v === 0) hi[i + ',' + j] = 'dim'; }));
      cells[0][0] = 'S';
      cells[3][3] = 'E';
      trail.forEach(([r, c], idx) => {
        hi[r + ',' + c] = state;
        if (idx > 0 && !(r === 3 && c === 3)) cells[r][c] = '•';
      });
      Object.assign(hi, hiExtra);
      return grid('maze', cells, { skin: 'hedge', hi });
    };
    t('The hedge maze', 'Find every path from S (0, 0) to E (3, 3) trying D, L, R, U order.', 16, draw([[0, 0]]), arr('paths', []));
    t('Walk down first', 'Try D → (1, 0) → D → (2, 0). Down is a wall and left is out of bounds.', 13, draw([[0, 0], [1, 0], [2, 0]]), vars({ path: '"DD"' }));
    t('Reach exit: DDRDRR', 'From (2, 0) go R → (2, 1) → D → (3, 1) → R → (3, 2) → R → (3, 3). Save "DDRDRR"!', 8, draw([[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [3, 2], [3, 3]], {}, 'ok'), arr('paths', ['DDRDRR'], { wide: true, hi: { 0: 'ok' } }));
    t('Backtrack to (1, 0)', 'Restore cells to 1 as we unwind back to (1, 0). Now try its R branch.', 15, draw([[0, 0], [1, 0]]), arr('paths', ['DDRDRR'], { wide: true }));
    t('Take R → (1, 1)', 'Step right to (1, 1). Its D neighbor (2, 1) is open again because we restored it!', 14, draw([[0, 0], [1, 0], [1, 1]]), arr('paths', ['DDRDRR'], { wide: true }), vars({ path: '"DR"' }));
    t('Reach exit: DRDDRR', 'From (1, 1) go D → (2, 1) → D → (3, 1) → R → (3, 2) → R → (3, 3). Save "DRDDRR"!', 8, draw([[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [3, 2], [3, 3]], {}, 'ok'), arr('paths', ['DDRDRR', 'DRDDRR'], { wide: true, hi: { 1: 'ok' } }));
    t('All paths found', 'Done! Found both sorted paths: ["DDRDRR", "DRDDRR"].', 17, draw([], { '0,0': 'ok', '3,3': 'ok' }), arr('paths', ['DDRDRR', 'DRDDRR'], { wide: true, hi: all(2, 'ok') }));
  },
});

// ---------- a67 : M Coloring Problem ----------
addExt({
  n: 'a67', slug: 'm-coloring-problem', title: 'M Coloring Problem', topic: S7, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/m-coloring-problem',
  ask: 'Given an undirected graph with n nodes, an edge list, and m colors, decide whether you can color every node so no two adjacent nodes share a color.',
  input: 'n = 4, edges = [[0,1],[1,2],[2,3],[3,0],[0,2]], m = 3',
  idea: 'Assign colors node by node from 0 to n - 1. Try each color 1..m; if no neighbor already uses it, color the node and recurse. If the subtree fails, reset the node back to 0 and try the next color.',
  time: 'O(m^n)', space: 'O(n)',
  code: `
def graphColoring(n, edges, m):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    color = [0] * n
    def safe(u, c):
        for v in adj[u]:
            if color[v] == c:
                return False
        return True
    def solve(u):
        if u == n:
            return True
        for c in range(1, m + 1):
            if safe(u, c):
                color[u] = c
                if solve(u + 1):
                    return True
                color[u] = 0
        return False
    return solve(0)`,
  cpp: C`
bool safe(int u, int c, vector<vector<int>>& adj, vector<int>& color) { //@7
    for (int v : adj[u]) //@8
        if (color[v] == c) //@9
            return false; //@10
    return true; //@11
}
bool solve(int u, int n, int m, vector<vector<int>>& adj, vector<int>& color) { //@12
    if (u == n) //@13
        return true; //@14
    for (int c = 1; c <= m; c++) { //@15
        if (safe(u, c, adj, color)) { //@16
            color[u] = c; //@17
            if (solve(u + 1, n, m, adj, color)) //@18
                return true; //@19
            color[u] = 0; //@20
        }
    }
    return false; //@21
}
bool graphColoring(int n, vector<vector<int>>& edges, int m) { //@1
    vector<vector<int>> adj(n); //@2
    for (auto& e : edges) { //@3
        adj[e[0]].push_back(e[1]); //@4
        adj[e[1]].push_back(e[0]); //@5
    }
    vector<int> color(n, 0); //@6
    return solve(0, n, m, adj, color); //@22
}`,
  cppTraps: [
    'if (color[v] != c)',
    'color[u] = 1;',
  ],
  java: `
boolean safe(int u, int c, List<List<Integer>> adj, int[] color) { //@7
    for (int v : adj.get(u)) //@8
        if (color[v] == c) //@9
            return false; //@10
    return true; //@11
}
boolean solve(int u, int n, int m, List<List<Integer>> adj, int[] color) { //@12
    if (u == n) //@13
        return true; //@14
    for (int c = 1; c <= m; c++) { //@15
        if (safe(u, c, adj, color)) { //@16
            color[u] = c; //@17
            if (solve(u + 1, n, m, adj, color)) //@18
                return true; //@19
            color[u] = 0; //@20
        }
    }
    return false; //@21
}
boolean graphColoring(int n, int[][] edges, int m) { //@1
    List<List<Integer>> adj = new ArrayList<>(); //@2
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>()); //@2
    for (int[] e : edges) { //@3
        adj.get(e[0]).add(e[1]); //@4
        adj.get(e[1]).add(e[0]); //@5
    }
    int[] color = new int[n]; //@6
    return solve(0, n, m, adj, color); //@22
}`,
  easy: [
    [9, 'safe(u, c) checks every neighbor — if any already has color c, reject it.'],
    [13, 'When u reaches n, every node has a valid color, so return True.'],
    [20, 'If later nodes cannot be colored, reset color[u] = 0 before trying the next color.'],
  ],
  quiz: [
    { at: 2, q: 'Why can this 4-node graph NOT be colored with m = 2 colors?', o: ['It has 4 nodes', 'Nodes 0, 1, and 2 form a triangle', 'Edges must be directed'], a: 1, why: 'A triangle needs 3 distinct colors because every pair of its nodes shares an edge.' },
    { at: 5, q: 'Why can node 3 reuse color 2?', o: ['Node 3 is only connected to nodes 0 (color 1) and 2 (color 3)', 'Color 2 can always be used twice', 'Node 3 is the last node'], a: 0, why: 'Neither neighbor of node 3 uses color 2, so safe(3, 2) returns True.' },
  ],
  want: 'True',
  more: [
    [() => [4, [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2]], 2], 'False'],
    [() => [4, [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], 3], 'False'],
    [() => [4, [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], 4], 'True'],
  ],
  build: {
    in: () => [4, [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2]], 3],
    lines: [
      [9, 'When does a neighbor block color c?', 'Conflicts are caught; now add the base case for coloring.'],
      [13, 'When are all nodes successfully colored?', 'Recursion stops at n; now assign the chosen color.'],
      [17, 'Record color c on node u before recursing.', 'Color is assigned; now recurse to color the next node.'],
      [18, 'Recurse to color node u + 1 and stop if it succeeds.', 'Full M-coloring backtracking is complete.'],
    ],
    traps: [
      [9, 'if (color[v] != c)', 'if color[v] != c:', 'Using != rejects safe colors instead of conflicting ones, returning False even for m = 3.'],
      [17, 'color[u] = 1;', 'color[u] = 1', 'Hardcoding color 1 forces every node to share color 1, so adjacent nodes always clash.'],
    ],
    view: { hide: ['adj', 'edges', 'v'] },
  },
  run(t) {
    const E = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2]];
    const draw = (colors, hi = {}, ehi = {}) => {
      const labels = [0, 1, 2, 3].map((i) => (colors[i] ? `${i}:c${colors[i]}` : `${i}`));
      return [graph('graph', labels, E, { hi, ehi }), arr('color', colors)];
    };
    t('4-node diamond, m = 3', 'Triangle (0, 1, 2) plus node 3 attached to 0 and 2. Try colors 1, 2, 3.', 22, ...draw([0, 0, 0, 0]));
    t('Color node 0 = 1', 'No neighbor is colored yet, so color 1 is safe.', 17, ...draw([1, 0, 0, 0], { 0: 'ok' }));
    t('Node 1 clashes on 1, gets 2', 'Edge (0, 1) blocks color 1. Try color 2 — safe!', 9, ...draw([1, 2, 0, 0], { 0: 'ok', 1: 'on' }, { 0: 'bad' }));
    t('Node 2 clashes on 1 and 2, gets 3', 'Neighbors 0 (c1) and 1 (c2) block 1 and 2. Color 3 works.', 17, ...draw([1, 2, 3, 0], { 0: 'ok', 1: 'ok', 2: 'on' }, { 1: 'bad', 4: 'bad' }));
    t('Node 3 reuses color 2', 'Neighbors are 0 (c1) and 2 (c3). Color 2 is safe!', 17, ...draw([1, 2, 3, 2], { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'on' }));
    t('Valid 3-coloring found', 'u == 4: every node is colored with no adjacent conflicts. Return True!', 14, ...draw([1, 2, 3, 2], all(4, 'ok')));
  },
});

// =====================================================================
// Step 14 : Binary Search Trees [Concept and Problems] (a119..a123)
// =====================================================================

// ---------- a119 : Introduction to Binary Search Tree ----------
addExt({
  n: 'a119', slug: 'intro-to-bst', title: 'Introduction to Binary Search Tree', topic: S14, diff: 'Easy',
  url: 'https://takeuforward.org/blogs/data-structure-and-algorithm/binary-search-tree',
  ask: 'In a BST, every left descendant is strictly smaller and every right descendant is strictly larger. Given an inorder traversal array nums, return True if it can represent a valid BST.',
  input: 'nums = [8, 14, 45, 64, 100]',
  idea: 'Because a BST orders left < node < right, its inorder traversal is always strictly increasing. Simply verify nums[i] > nums[i - 1] for every adjacent pair.',
  time: 'O(n)', space: 'O(1)',
  code: `
def isBSTTraversal(nums):
    for i in range(1, len(nums)):
        if nums[i] <= nums[i - 1]:
            return False
    return True`,
  cpp: C`
bool isBSTTraversal(vector<int>& nums) { //@1
    for (int i = 1; i < (int)nums.size(); i++) { //@2
        if (nums[i] <= nums[i - 1]) //@3
            return false; //@4
    }
    return true; //@5
}`,
  cppTraps: [
    'if (nums[i] < nums[i - 1])',
    'return false;',
  ],
  java: `
boolean isBSTTraversal(int[] nums) { //@1
    for (int i = 1; i < nums.length; i++) { //@2
        if (nums[i] <= nums[i - 1]) //@3
            return false; //@4
    }
    return true; //@5
}`,
  easy: [
    [2, 'Compare each element with the one right before it starting at index 1.'],
    [3, 'A valid BST inorder traversal has no drops and no duplicates (<= fails).'],
    [5, 'If every pair strictly increases, the traversal matches a valid BST.'],
  ],
  quiz: [
    { at: 2, q: 'Why does the inorder traversal of any BST come out sorted?', o: ['Because we visit left (smaller), node, then right (larger)', 'Because BSTs store an array inside', 'Because leaves are always smallest'], a: 0, why: 'Recursively visiting all smaller keys before the node and all larger keys after produces ascending order.' },
    { at: 4, q: 'Is [1, 2, 2, 3] a valid strictly ordered BST inorder traversal?', o: ['Yes', 'No, duplicates fail <='], a: 1, why: 'Strict BST ordering forbids duplicate keys, so 2 <= 2 returns False.' },
  ],
  want: 'True',
  more: [[() => [[1, 2, 2, 3]], 'False'], [() => [[10, 5, 15]], 'False'], [() => [[5]], 'True']],
  build: {
    in: () => [[8, 14, 45, 64, 100]],
    lines: [
      [2, 'Walk every adjacent pair starting from index 1.', 'Loop runs, but never checks whether the order breaks.'],
      [3, 'When does the strictly increasing BST rule break?', 'Bad orders return False; now return True if all pairs pass.'],
      [5, 'What should we return if the whole loop passes?', 'Strictly increasing arrays now return True.'],
    ],
    traps: [
      [3, 'if (nums[i] < nums[i - 1])', 'if nums[i] < nums[i - 1]:', 'Using < allows equal neighbors, falsely accepting [1, 2, 2, 3] as a strict BST traversal.'],
      [5, 'return false;', 'return False', 'Returning False at the end rejects every valid strictly increasing BST traversal.'],
    ],
  },
  run(t) {
    const a = [45, 14, 64, 8, null, null, 100];
    const order = [8, 14, 45, 64, 100];
    const idxOf = { 8: 3, 14: 1, 45: 0, 64: 2, 100: 6 };
    t('BST property', 'Every node satisfies left < node < right, so inorder visits keys in sorted order.', 1, tree('BST', a), arr('inorder', order));
    for (let i = 1; i < order.length; i++) {
      const prev = order[i - 1], cur = order[i];
      const thi = { [idxOf[prev]]: 'ok', [idxOf[cur]]: 'on' };
      const ahi = { [i - 1]: 'ok', [i]: 'on' };
      t(`Check ${prev} < ${cur}`, `${cur} > ${prev}, so the strictly increasing invariant holds.`, 3, tree('BST', a, { hi: thi }), arr('inorder', order, { ptr: { i }, hi: ahi }));
    }
    t('Valid BST traversal', 'All adjacent pairs strictly increase. Return True!', 5, tree('BST', a, { hi: { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'ok', 6: 'ok' } }), arr('inorder', order, { hi: all(5, 'ok') }));
  },
});

// ---------- a120 : Find Min/Max in BST ----------
addExt({
  n: 'a120', slug: 'find-min-max-in-bst', title: 'Find Min/Max in BST', topic: S14, diff: 'Basic',
  url: 'https://www.hackerrank.com/contests/17cs1102/challenges/9a-implement-binary-search-tree',
  ask: 'Return [minVal, maxVal] for a binary search tree (or [] if the tree is empty).',
  input: 'root = [8, 4, 12, 2, 6, 10, 14]',
  idea: 'In a BST, smaller values always lie to the left and larger values always lie to the right. Follow left pointers to the end for the minimum, and right pointers to the end for the maximum.',
  time: 'O(height)', space: 'O(1)',
  code: `
def minMaxBST(root):
    if not root:
        return []
    cur = root
    while cur.left:
        cur = cur.left
    lo = cur.val
    cur = root
    while cur.right:
        cur = cur.right
    return [lo, cur.val]`,
  cpp: C`
vector<int> minMaxBST(TreeNode* root) { //@1
    if (!root) //@2
        return {}; //@3
    TreeNode* cur = root; //@4
    while (cur->left) //@5
        cur = cur->left; //@6
    int lo = cur->val; //@7
    cur = root; //@8
    while (cur->right) //@9
        cur = cur->right; //@10
    return {lo, cur->val}; //@11
}`,
  cppTraps: [
    'while (cur->right)',
    'if (cur->right)',
  ],
  java: `
int[] minMaxBST(TreeNode root) { //@1
    if (root == null) //@2
        return new int[0]; //@3
    TreeNode cur = root; //@4
    while (cur.left != null) //@5
        cur = cur.left; //@6
    int lo = cur.val; //@7
    cur = root; //@8
    while (cur.right != null) //@9
        cur = cur.right; //@10
    return new int[] {lo, cur.val}; //@11
}`,
  easy: [
    [5, 'Keep walking left until cur.left is empty — that node holds the minimum.'],
    [7, 'Save the minimum in lo and reset cur back to root.'],
    [9, 'Keep walking right until cur.right is empty — that node holds the maximum.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we never need to inspect right children while searching for the minimum?', o: ['Every value in a right subtree is larger than its parent', 'Minimums are always at depth 1', 'Right subtrees are empty'], a: 0, why: 'As long as cur.left exists, strictly smaller values live on the left.' },
    { at: 5, q: 'On this tree, what is the maximum node?', o: ['12', '10', '14'], a: 2, why: 'Walking right from 8 → 12 → 14 stops at 14, which has no right child.' },
  ],
  want: '[2, 14]',
  more: [
    [() => [treeOf([10, 5, 15, 1])], '[1, 15]'],
    [() => [treeOf([7])], '[7, 7]'],
    [() => [null], '[]'],
  ],
  build: {
    in: () => [treeOf([8, 4, 12, 2, 6, 10, 14])],
    lines: [
      [5, 'Walk all the way left from root to reach the smallest node.', 'We reach the leftmost node, now save its value.'],
      [7, 'Save the minimum value in lo.', 'Minimum is saved; now walk right for the maximum.'],
      [9, 'Walk all the way right from root to reach the largest node.', 'Both extremes are located; now return them together.'],
      [11, 'Return [lo, cur.val].', 'Both minimum and maximum are returned cleanly.'],
    ],
    traps: [
      [5, 'while (cur.right != null)', 'while cur.right:', 'Walking right in the first loop stores the maximum in lo instead of the minimum.'],
      [9, 'if (cur.right != null)', 'if cur.right:', 'Using if instead of while moves only one step right, stopping before the true maximum leaf.'],
    ],
  },
  run(t) {
    const a = [8, 4, 12, 2, 6, 10, 14];
    t('Start at root 8', 'Find the minimum on the far left and the maximum on the far right.', 4, tree('BST', a, { hi: { 0: 'on' }, tag: { 0: 'cur' } }));
    t('Go left to 4', '8 has a left child, so move left to 4.', 6, tree('BST', a, { hi: { 0: 'dim', 1: 'on', 2: 'dim', 5: 'dim', 6: 'dim' }, tag: { 1: 'cur' } }));
    t('Minimum found: 2', '4.left is 2, and 2.left is empty. Save lo = 2.', 7, tree('BST', a, { hi: { 0: 'dim', 1: 'dim', 3: 'ok' }, tag: { 3: 'lo=2' } }), vars({ lo: 2 }));
    t('Reset to root 8', 'Start again from root to search rightward for the maximum.', 8, tree('BST', a, { hi: { 0: 'on', 3: 'ok' }, tag: { 0: 'cur', 3: 'lo=2' } }), vars({ lo: 2 }));
    t('Go right to 12 → 14', 'Follow right links: 8 → 12 → 14. 14.right is empty.', 10, tree('BST', a, { hi: { 0: 'dim', 2: 'on', 3: 'ok', 6: 'ok' }, tag: { 3: 'lo=2', 6: 'hi=14' } }), vars({ lo: 2, hi: 14 }));
    t('Return [2, 14]', 'Done! Minimum is 2 and maximum is 14.', 11, tree('BST', a, { hi: { 3: 'ok', 6: 'ok' }, tag: { 3: 'min', 6: 'max' } }), vars({ answer: '[2, 14]' }));
  },
});

// ---------- a121 : Ceil in a Binary Search Tree ----------
addExt({
  n: 'a121', slug: 'ceil-in-bst', title: 'Ceil in a Binary Search Tree', topic: S14, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/floor-and-ceil-in-a-bst',
  ask: 'Given a BST and a target key, return the smallest value in the tree that is >= key (or -1 if no such value exists).',
  input: 'root = [8, 4, 12, 2, 6, 10, 14], key = 7',
  idea: 'Walk down the BST keeping the best candidate seen so far. Whenever cur.val > key, record it as a possible ceil and go left to look for a tighter (smaller) one; otherwise go right.',
  time: 'O(height)', space: 'O(1)',
  code: `
def findCeil(root, key):
    ceil = -1
    cur = root
    while cur:
        if cur.val == key:
            return cur.val
        if cur.val > key:
            ceil = cur.val
            cur = cur.left
        else:
            cur = cur.right
    return ceil`,
  cpp: C`
int findCeil(TreeNode* root, int key) { //@1
    int ceil = -1; //@2
    TreeNode* cur = root; //@3
    while (cur) { //@4
        if (cur->val == key) //@5
            return cur->val; //@6
        if (cur->val > key) { //@7
            ceil = cur->val; //@8
            cur = cur->left; //@9
        } else { //@10
            cur = cur->right; //@11
        }
    }
    return ceil; //@12
}`,
  cppTraps: [
    'if (cur->val < key) {',
    'cur = cur->right;',
  ],
  java: `
int findCeil(TreeNode root, int key) { //@1
    int ceil = -1; //@2
    TreeNode cur = root; //@3
    while (cur != null) { //@4
        if (cur.val == key) //@5
            return cur.val; //@6
        if (cur.val > key) { //@7
            ceil = cur.val; //@8
            cur = cur.left; //@9
        } else { //@10
            cur = cur.right; //@11
        }
    }
    return ceil; //@12
}`,
  easy: [
    [5, 'An exact match is always its own ceil, so return immediately.'],
    [8, 'If cur.val > key, save it as our best ceil so far and try going left for a smaller one.'],
    [11, 'If cur.val < key, it is too small to be a ceil, so move right.'],
  ],
  quiz: [
    { at: 2, q: 'At root 8 with key = 7, why do we save ceil = 8 before moving left?', o: ['In case no smaller value >= 7 exists in the left subtree', 'Because 8 is the final answer no matter what', 'To stop the loop'], a: 0, why: 'If everything on the left turns out to be < 7 (which happens here!), 8 remains our saved answer.' },
    { at: 4, q: 'We are at node 6 with key = 7. Which way do we go?', o: ['Left to 2', 'Right (empty)'], a: 1, why: '6 < 7, so 6 cannot be a ceil; any better value must be in 6.right.' },
  ],
  want: '8',
  more: [
    [() => [treeOf([8, 4, 12, 2, 6, 10, 14]), 10], '10'],
    [() => [treeOf([8, 4, 12, 2, 6, 10, 14]), 15], '-1'],
    [() => [treeOf([8, 4, 12, 2, 6, 10, 14]), 5], '6'],
  ],
  build: {
    in: () => [treeOf([8, 4, 12, 2, 6, 10, 14]), 7],
    lines: [
      [2, 'What should ceil start as if no node is >= key?', 'Default -1 is ready; now handle exact matches.'],
      [5, 'What if cur.val equals key exactly?', 'Exact matches return right away; now check cur.val > key.'],
      [7, 'Which condition means cur.val is a valid ceil candidate?', 'We spot candidates, now record them and go left.'],
      [8, 'Save cur.val as the best ceil seen so far.', 'Candidate is saved; now try looking left for a tighter one.'],
      [9, 'Move left to see if a smaller value is still >= key.', 'Ceil search now finds the tightest match.'],
    ],
    traps: [
      [7, 'if (cur.val < key) {', 'if cur.val < key:', 'Checking < saves values smaller than key (floor candidates) instead of >= key.'],
      [9, 'cur = cur.right;', 'cur = cur.right', 'Going right after finding a ceil looks at even bigger values instead of tighter smaller ones.'],
    ],
  },
  run(t) {
    const a = [8, 4, 12, 2, 6, 10, 14], key = 7;
    t('Start at root 8', `Find the smallest value >= ${key}. ceil starts at -1.`, 3, tree('BST', a, { hi: { 0: 'on' }, tag: { 0: 'cur' } }), vars({ key, ceil: -1 }));
    t('8 > 7: save ceil = 8, go left', '8 is >= 7, so remember it and search left for a tighter answer.', 8, tree('BST', a, { hi: { 0: 'ok', 1: 'on', 2: 'dim', 5: 'dim', 6: 'dim' }, tag: { 0: 'ceil', 1: 'cur' } }), vars({ key, ceil: 8 }));
    t('4 < 7: go right', '4 is too small. Discard the left side and move to 4.right (node 6).', 11, tree('BST', a, { hi: { 0: 'ok', 1: 'dim', 3: 'dim', 4: 'on' }, tag: { 0: 'ceil', 4: 'cur' } }), vars({ key, ceil: 8 }));
    t('6 < 7: go right (None)', '6 is still too small. 6.right is empty, so the loop ends.', 11, tree('BST', a, { hi: { 0: 'ok', 4: 'dim' }, tag: { 0: 'ceil', 4: 'right?' } }), vars({ key, ceil: 8, cur: 'None' }));
    t('Return ceil = 8', 'No smaller node >= 7 existed, so our saved candidate 8 is the exact ceil.', 12, tree('BST', a, { hi: { 0: 'ok' }, tag: { 0: 'ceil=8' } }), vars({ key, answer: 8 }));
  },
});

// ---------- a122 : Floor in a Binary Search Tree ----------
addExt({
  n: 'a122', slug: 'floor-in-bst', title: 'Floor in a Binary Search Tree', topic: S14, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/floor-and-ceil-in-a-bst',
  ask: 'Given a BST and a target key, return the largest value in the tree that is <= key (or -1 if no such value exists).',
  input: 'root = [8, 4, 12, 2, 6, 10, 14], key = 7',
  idea: 'Mirror of ceil: walk down the BST saving any node with cur.val < key as our best floor candidate, then step right to look for a larger value still <= key.',
  time: 'O(height)', space: 'O(1)',
  code: `
def findFloor(root, key):
    floor = -1
    cur = root
    while cur:
        if cur.val == key:
            return cur.val
        if cur.val < key:
            floor = cur.val
            cur = cur.right
        else:
            cur = cur.left
    return floor`,
  cpp: C`
int findFloor(TreeNode* root, int key) { //@1
    int floor = -1; //@2
    TreeNode* cur = root; //@3
    while (cur) { //@4
        if (cur->val == key) //@5
            return cur->val; //@6
        if (cur->val < key) { //@7
            floor = cur->val; //@8
            cur = cur->right; //@9
        } else { //@10
            cur = cur->left; //@11
        }
    }
    return floor; //@12
}`,
  cppTraps: [
    'if (cur->val > key) {',
    'cur = cur->left;',
  ],
  java: `
int findFloor(TreeNode root, int key) { //@1
    int floor = -1; //@2
    TreeNode cur = root; //@3
    while (cur != null) { //@4
        if (cur.val == key) //@5
            return cur.val; //@6
        if (cur.val < key) { //@7
            floor = cur.val; //@8
            cur = cur.right; //@9
        } else { //@10
            cur = cur.left; //@11
        }
    }
    return floor; //@12
}`,
  easy: [
    [5, 'An exact match is always its own floor, so return immediately.'],
    [8, 'If cur.val < key, save it as our best floor so far and step right for a closer larger value.'],
    [11, 'If cur.val > key, it is too large, so step left.'],
  ],
  quiz: [
    { at: 2, q: 'At root 8 with key = 7, do we update floor?', o: ['Yes, floor = 8', 'No, 8 > 7 so go left'], a: 1, why: 'A floor must be <= key; 8 is too large, so we move left without updating floor.' },
    { at: 3, q: 'After updating floor = 4, why do we step right to 6?', o: ['6 might be closer to 7 while still <= 7', 'Because 4 is guaranteed wrong', 'To visit the minimum'], a: 0, why: 'Any larger candidate still <= 7 must live in the right subtree.' },
  ],
  want: '6',
  more: [
    [() => [treeOf([8, 4, 12, 2, 6, 10, 14]), 12], '12'],
    [() => [treeOf([8, 4, 12, 2, 6, 10, 14]), 1], '-1'],
    [() => [treeOf([8, 4, 12, 2, 6, 10, 14]), 11], '10'],
  ],
  build: {
    in: () => [treeOf([8, 4, 12, 2, 6, 10, 14]), 7],
    lines: [
      [2, 'What should floor start as if no node is <= key?', 'Default -1 is set; now handle exact matches.'],
      [5, 'What if cur.val equals key exactly?', 'Exact matches return right away; now check cur.val < key.'],
      [7, 'Which condition means cur.val is a valid floor candidate?', 'Candidates are spotted; now save them and move right.'],
      [8, 'Save cur.val as the best floor seen so far.', 'Candidate saved; now search right for a larger floor.'],
      [9, 'Step right to try finding a closer value still <= key.', 'Floor search now finds the closest match <= key.'],
    ],
    traps: [
      [7, 'if (cur.val > key) {', 'if cur.val > key:', 'Checking > records values larger than key (ceil candidates) instead of <= key.'],
      [9, 'cur = cur.left;', 'cur = cur.left', 'Going left moves away from key toward smaller values instead of closer larger ones.'],
    ],
  },
  run(t) {
    const a = [8, 4, 12, 2, 6, 10, 14], key = 7;
    t('Start at root 8', `Find the largest value <= ${key}. floor starts at -1.`, 3, tree('BST', a, { hi: { 0: 'on' }, tag: { 0: 'cur' } }), vars({ key, floor: -1 }));
    t('8 > 7: go left', '8 is too large for a floor. Discard the right subtree and go to 4.', 11, tree('BST', a, { hi: { 0: 'dim', 1: 'on', 2: 'dim', 5: 'dim', 6: 'dim' }, tag: { 1: 'cur' } }), vars({ key, floor: -1 }));
    t('4 < 7: save floor = 4, go right', '4 <= 7, so record floor = 4 and check 4.right (node 6) for a closer value.', 8, tree('BST', a, { hi: { 1: 'ok', 3: 'dim', 4: 'on' }, tag: { 1: 'floor', 4: 'cur' } }), vars({ key, floor: 4 }));
    t('6 < 7: save floor = 6, go right', '6 is even closer to 7! Update floor = 6. 6.right is empty.', 8, tree('BST', a, { hi: { 1: 'dim', 4: 'ok' }, tag: { 4: 'floor=6' } }), vars({ key, floor: 6, cur: 'None' }));
    t('Return floor = 6', 'Loop ends and returns 6 — the largest key <= 7.', 12, tree('BST', a, { hi: { 4: 'ok' }, tag: { 4: 'floor=6' } }), vars({ key, answer: 6 }));
  },
});

// ---------- a123 : Largest BST in Binary Tree ----------
addExt({
  n: 'a123', slug: 'largest-bst-in-binary-tree', title: 'Largest BST in Binary Tree', topic: S14, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/largest-bst-in-binary-tree',
  ask: 'Given a binary tree (not necessarily a BST), return the node count of the largest subtree that is a valid BST.',
  input: 'root = [10, 5, 15, 1, 8, null, 7]',
  idea: 'Run postorder DFS returning (size, minVal, maxVal) for each subtree. If lmax < node.val < rmin, the whole subtree is a valid BST of size ls + rs + 1; otherwise pass up (max(ls, rs), -inf, inf) so no ancestor can claim it as a BST.',
  time: 'O(n)', space: 'O(height)',
  code: `
def largestBST(root):
    def dfs(node):
        if not node:
            return (0, inf, -inf)
        ls, lmin, lmax = dfs(node.left)
        rs, rmin, rmax = dfs(node.right)
        if lmax < node.val < rmin:
            return (ls + rs + 1, min(lmin, node.val), max(rmax, node.val))
        return (max(ls, rs), -inf, inf)
    return dfs(root)[0]`,
  cpp: C`
tuple<int, int, int> dfs(TreeNode* node) { //@2
    if (!node) //@3
        return {0, INT_MAX, INT_MIN}; //@4
    auto [ls, lmin, lmax] = dfs(node->left); //@5
    auto [rs, rmin, rmax] = dfs(node->right); //@6
    if (lmax < node->val && node->val < rmin) //@7
        return {ls + rs + 1, min(lmin, node->val), max(rmax, node->val)}; //@8
    return {max(ls, rs), INT_MIN, INT_MAX}; //@9
}
int largestBST(TreeNode* root) { //@1
    return get<0>(dfs(root)); //@10
}`,
  cppTraps: [
    'if (lmin < node->val && node->val < rmax)',
    'return {0, INT_MIN, INT_MAX};',
  ],
  java: `
int[] dfs(TreeNode node) { //@2
    if (node == null) //@3
        return new int[] {0, Integer.MAX_VALUE, Integer.MIN_VALUE}; //@4
    int[] L = dfs(node.left); //@5
    int[] R = dfs(node.right); //@6
    if (L[2] < node.val && node.val < R[1]) //@7
        return new int[] {L[0] + R[0] + 1, Math.min(L[1], node.val), Math.max(R[2], node.val)}; //@8
    return new int[] {Math.max(L[0], R[0]), Integer.MIN_VALUE, Integer.MAX_VALUE}; //@9
}
int largestBST(TreeNode root) { //@1
    return dfs(root)[0]; //@10
}`,
  easy: [
    [4, 'An empty node returns (0, +inf, -inf) so every leaf automatically passes the BST check.'],
    [7, 'A node forms a valid BST iff every left value is smaller (lmax < val) and every right value is larger (val < rmin).'],
    [9, 'If invalid, keep the best child size max(ls, rs) and return poisoned bounds (-inf, +inf) to block ancestors.'],
  ],
  quiz: [
    { at: 2, q: 'Why does an empty node return min = +inf and max = -inf?', o: ['To avoid null checks so any leaf satisfies lmax < val < rmin', 'To mark the tree as invalid', 'Because trees are sorted descending'], a: 0, why: '-inf < val < +inf is always true for every real number.' },
    { at: 4, q: 'At node 15 with no left child and right child 7, is subtree 15 a BST?', o: ['Yes, size 2', 'No, because 15 is not < 7'], a: 1, why: 'Right child 7 is smaller than 15, breaking the BST rule. It returns (1, -inf, +inf).' },
  ],
  want: '3',
  more: [
    [() => [treeOf([20, 15, 40, 14, 18, 30, 60])], '7'],
    [() => [treeOf([5, 2, 4, 1, 3])], '3'],
    [() => [null], '0'],
  ],
  build: {
    in: () => [treeOf([10, 5, 15, 1, 8, null, 7])],
    lines: [
      [3, 'What happens when dfs hits an empty child?', 'Empty children return neutral bounds; now gather left results.'],
      [5, 'Recurse into node.left to get its size, min, and max.', 'Subtree bounds are fetched; now check the BST rule at node.'],
      [7, 'When does node join its left and right BSTs into one bigger BST?', 'Valid BSTs combine properly; now handle broken subtrees.'],
      [9, 'Return the best child size with poisoned bounds when invalid.', 'Largest BST size bubbles straight up to the root.'],
    ],
    traps: [
      [7, 'if (L[1] < node.val && node.val < R[2])', 'if lmin < node.val < rmax:', 'Comparing against lmin and rmax checks the wrong extremes — and on empty children, +inf < val < -inf fails every leaf.'],
      [9, 'return new int[] {0, Integer.MIN_VALUE, Integer.MAX_VALUE};', 'return (0, -inf, inf)', 'Returning size 0 throws away valid BST sizes already discovered deeper inside the tree.'],
    ],
  },
  run(t) {
    const a = [10, 5, 15, 1, 8, null, 7];
    t('Postorder start', 'Visit children before parents so each node knows (size, min, max) of both sides.', 10, tree('BST', a, { hi: { 0: 'on' } }));
    t('Leaves 1 and 8', 'Both are valid size-1 BSTs: (1, 1, 1) and (1, 8, 8).', 8, tree('BST', a, { hi: { 3: 'ok', 4: 'ok' }, tag: { 3: 'sz=1 [1,1]', 4: 'sz=1 [8,8]' } }));
    t('Node 5 is a valid BST!', 'lmax=1 < 5 < rmin=8 holds! Combine into (3, 1, 8).', 8, tree('BST', a, { hi: { 1: 'ok', 3: 'ok', 4: 'ok' }, tag: { 1: 'sz=3 [1,8]' } }));
    t('Leaf 7', 'Leaf 7 is a valid size-1 BST: (1, 7, 7).', 8, tree('BST', a, { hi: { 1: 'ok', 3: 'ok', 4: 'ok', 6: 'ok' }, tag: { 1: 'sz=3 [1,8]', 6: 'sz=1 [7,7]' } }));
    t('Node 15 breaks BST rule', '15 is NOT < rmin=7! Return poisoned bounds (1, -∞, +∞).', 9, tree('BST', a, { hi: { 1: 'ok', 3: 'ok', 4: 'ok', 2: 'bad', 6: 'dim' }, tag: { 1: 'sz=3 [1,8]', 2: 'sz=1 bad' } }));
    t('Root 10 propagates best = 3', 'Right side is poisoned, so 10 cannot be a BST. Return max(3, 1) = 3.', 9, tree('BST', a, { hi: { 0: 'bad', 1: 'ok', 3: 'ok', 4: 'ok', 2: 'dim', 6: 'dim' }, tag: { 0: 'ans=3', 1: 'largest' } }), vars({ answer: 3 }));
  },
});
