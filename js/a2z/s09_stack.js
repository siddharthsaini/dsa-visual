// Striver A2Z Step 9: Stack and Queues [Learning, Pre-In-Post-fix, Monotonic Stack, Implementation]
// 15 problems (735 and 901 already live in LeetCode 75).
import { addA2Z } from './reg.js';
import { arr, vars, map, grid, all, rng } from '../trace.js';

const T = 'Step 9 : Stack and Queues [Learning, Pre-In-Post-fix, Monotonic Stack, Implementation]';

// ---------- 1. 225 Implement Stack using Queue ----------
addA2Z({
  n: 225, slug: 'implement-stack-using-queues', title: 'Implement Stack using Queue', topic: T, diff: 'Easy',
  ask: 'Build a LIFO stack (push, pop, top, empty) using only a FIFO queue.',
  input: 'push(1), push(2), top(), pop(), empty()',
  idea: 'On every push, append the new item to the back and rotate all older items behind it. The newest item always sits at the front.',
  time: 'O(n) push, O(1) pop/top', space: 'O(n)',
  code: `
class MyStack:
    def __init__(self):
        self.q = deque()
    def push(self, x):
        self.q.append(x)
        for _ in range(len(self.q) - 1):
            self.q.append(self.q.popleft())
    def pop(self):
        return self.q.popleft()
    def top(self):
        return self.q[0]
    def empty(self):
        return len(self.q) == 0`,
  java: `
class MyStack { //@1
    Queue<Integer> q = new LinkedList<>(); //@2,3
    void push(int x) { //@4
        q.add(x); //@5
        for (int i = 0; i < q.size() - 1; i++) //@6
            q.add(q.poll()); //@7
    }
    int pop() { return q.poll(); } //@8,9
    int top() { return q.peek(); } //@10,11
    boolean empty() { return q.isEmpty(); } //@12,13
}`,
  easy: [
    [3, 'Keep a single queue. Its front acts as the top of our stack.'],
    [7, 'When pushing x, put it at the back, then rotate every older item behind it.'],
    [13, 'Now pop takes from the front, top reads the front, and empty checks if size is 0.'],
  ],
  quiz: [
    { at: 2, q: 'Queue is [1, 2]. How many older items do we rotate to the back?', o: ['1 item (1)', '2 items (1 and 2)', '0 items'], a: 0, why: 'Rotate len(q) - 1 = 1 item so the newly pushed 2 lands at the front.' },
    { at: 5, q: 'After pushing 3 and rotating [2, 1] behind it, which value is returned by top()?', o: ['1', '2', '3'], a: 2, why: '3 sits at q[0], the front of the queue, which represents the stack top.' },
  ],
  build: {
    calls: [['push', 1], ['push', 2], ['top'], ['pop'], ['empty']],
    quiet: ['push'],
    lines: [
      [5, 'Where does the incoming value enter the queue?', 'x sits at the back, so older values are still in front of it.'],
      [6, 'How many older values must move behind x?', 'The loop plans to rotate older items, but does nothing yet.'],
      [7, 'Move the front item to the back.', 'Every push puts x right at the front of the queue.'],
      [9, 'Which end of the queue is the stack top?', 'pop removes and returns the newest item at index 0.'],
    ],
    traps: [
      [6, 'for (int i = 0; i < q.size(); i++)', 'for _ in range(len(self.q)):', 'Rotating all items puts x right back at the rear instead of the front.'],
      [9, 'return q.removeLast();', 'return self.q.pop()', 'A queue only removes from the front, and the newest item was rotated to index 0.'],
    ],
  },
  want: '[2, 2, False]',
  more: [
    [[['push', 10], ['push', 20], ['push', 30], ['pop'], ['top'], ['pop'], ['pop'], ['empty']], '[30, 20, 20, 10, True]'],
  ],
  run(t) {
    const q = [];
    t('Start with an empty queue', 'Index 0 (the front of the queue) will always hold the top of the stack.', 3, arr('q', q), vars({ op: 'init' }));
    q.push(1);
    t('push(1)', 'Append 1 to the back. With length 1, 0 rotations are needed.', 5, arr('q', q, { hi: { 0: 'ok' } }), vars({ op: 'push(1)' }));
    q.push(2);
    t('push(2): append', '2 enters at the back behind 1. Now we must rotate 1 item behind it.', 5, arr('q', q, { hi: { 1: 'on' } }), vars({ op: 'push(2)' }));
    q.push(q.shift());
    t('Rotate 1 to the back', 'popleft() pulls 1 and append() places it behind 2. Now 2 is at the front.', 7, arr('q', q, { hi: { 0: 'ok', 1: 'dim' } }), vars({ op: 'rotate' }));
    q.push(3);
    t('push(3): append', '3 enters at the back. Rotate len(q) - 1 = 2 items behind it.', 5, arr('q', q, { hi: { 2: 'on' } }), vars({ op: 'push(3)' }));
    q.push(q.shift());
    q.push(q.shift());
    t('Rotate 2 and 1 behind 3', '3 is now at index 0, followed by 2, then 1 — exact LIFO order.', 7, arr('q', q, { hi: { 0: 'ok' } }), vars({ op: 'top -> 3' }));
    const popped = q.shift();
    t(`pop() -> ${popped}`, 'Removing from the front returns 3 in O(1) time. Next top is 2.', 9, arr('q', q, { hi: { 0: 'on' } }), vars({ popped }));
    t('empty() -> False', 'q still holds [2, 1], so empty() returns False.', 13, arr('q', q, { hi: all(q.length, 'ok') }), vars({ empty: 'False' }));
  },
});

// ---------- 2. 232 Implement Queue using Stack ----------
addA2Z({
  n: 232, slug: 'implement-queue-using-stacks', title: 'Implement Queue using Stack', topic: T, diff: 'Easy',
  ask: 'Build a FIFO queue (push, pop, peek, empty) using only two LIFO stacks.',
  input: 'push(1), push(2), peek(), pop(), empty()',
  idea: 'Push always onto the input stack s1. Whenever the output stack s2 is empty and we need the front, pour all of s1 into s2 to reverse its order.',
  time: 'Amortized O(1)', space: 'O(n)',
  code: `
class MyQueue:
    def __init__(self):
        self.s1 = []
        self.s2 = []
    def push(self, x):
        self.s1.append(x)
    def peek(self):
        if not self.s2:
            while self.s1:
                self.s2.append(self.s1.pop())
        return self.s2[-1]
    def pop(self):
        self.peek()
        return self.s2.pop()
    def empty(self):
        return not self.s1 and not self.s2`,
  java: `
class MyQueue { //@1
    Deque<Integer> s1 = new ArrayDeque<>(); //@2,3
    Deque<Integer> s2 = new ArrayDeque<>(); //@4
    void push(int x) { s1.push(x); } //@5,6
    int peek() { //@7
        if (s2.isEmpty()) //@8
            while (!s1.isEmpty()) //@9
                s2.push(s1.pop()); //@10
        return s2.peek(); //@11
    }
    int pop() { //@12
        peek(); //@13
        return s2.pop(); //@14
    }
    boolean empty() { return s1.isEmpty() && s2.isEmpty(); } //@15,16
}`,
  easy: [
    [6, 'Keep two stacks: s1 collects incoming items, s2 serves outgoing items.'],
    [11, 'Only when s2 is empty, pour s1 into s2. Reversing a LIFO stack gives FIFO order.'],
    [16, 'Pop reuses peek to ensure s2 is ready, and empty checks both stacks.'],
  ],
  quiz: [
    { at: 4, q: 's2 already has [2] and s1 has [3]. What should peek() do?', o: ['Pour s1 into s2 immediately', 'Leave s1 alone and return s2[-1]'], a: 1, why: 'Pouring while s2 is non-empty would bury the older item 2 underneath the newer item 3.' },
    { at: 5, q: 'Every item is pushed to s1 once, moved to s2 once, and popped once. What is the amortized cost per operation?', o: ['O(n)', 'O(log n)', 'O(1)'], a: 2, why: 'Each element moves between stacks at most once across its entire lifetime.' },
  ],
  build: {
    calls: [['push', 1], ['push', 2], ['peek'], ['pop'], ['empty']],
    quiet: ['push'],
    lines: [
      [8, 'When is it safe to pour s1 into s2?', 'The guard is there, but nothing moves from s1 yet.'],
      [10, 'Reverse the top item of s1 onto s2.', 'When s2 runs dry, all of s1 flips onto s2 in FIFO order.'],
      [13, 'Make sure s2 has the front item before popping.', 'pop now triggers the lazy transfer whenever needed.'],
      [16, 'When is the whole queue truly empty?', 'Both stacks must be empty for the queue to be empty.'],
    ],
    traps: [
      [8, 'if (true)', 'if True:', 'Pouring while s2 still has items buries older items beneath newer ones.'],
      [16, 'return s1.isEmpty() || s2.isEmpty();', 'return not self.s1 or not self.s2', 'Right after pushing, s2 is empty while s1 has items, so the queue is not empty.'],
    ],
  },
  want: '[1, 1, False]',
  more: [
    [[['push', 1], ['push', 2], ['pop'], ['push', 3], ['peek'], ['pop'], ['pop'], ['empty']], '[1, 2, 2, 3, True]'],
  ],
  run(t) {
    const s1 = [], s2 = [];
    t('Two empty stacks', 's1 takes pushes; s2 holds reversed items ready to leave first.', 4, arr('s1 (in)', s1), arr('s2 (out)', s2));
    s1.push(1); s1.push(2);
    t('push(1), push(2)', 'Both land in s1 with 2 on top. We have not touched s2 yet.', 6, arr('s1 (in)', s1, { hi: { 1: 'on' } }), arr('s2 (out)', s2));
    while (s1.length) s2.push(s1.pop());
    t('peek(): pour s1 into s2', 's2 is empty, so pop from s1 and push to s2. Now 1 sits on top of s2!', 10, arr('s1 (in)', s1), arr('s2 (out)', s2, { hi: { 1: 'ok' } }), vars({ peek: 1 }));
    s1.push(3);
    t('push(3)', '3 goes into s1. s2 still holds [2, 1], so peek() returns 1 without touching s1.', 6, arr('s1 (in)', s1, { hi: { 0: 'on' } }), arr('s2 (out)', s2, { hi: { 1: 'ok' } }));
    const a = s2.pop();
    t(`pop() -> ${a}`, 'pop() calls peek() (s2 not empty) and pops 1 from s2. Next in line is 2.', 14, arr('s1 (in)', s1), arr('s2 (out)', s2, { hi: { 0: 'ok' } }), vars({ popped: a }));
    const b = s2.pop();
    t(`pop() -> ${b}`, '2 leaves s2. Now s2 is empty, while s1 still holds 3.', 14, arr('s1 (in)', s1, { hi: { 0: 'on' } }), arr('s2 (out)', s2), vars({ popped: b }));
    t('empty() -> False', 's2 is empty, but s1 still has [3], so not s1 and not s2 is False.', 16, arr('s1 (in)', s1, { hi: { 0: 'ok' } }), arr('s2 (out)', s2), vars({ empty: 'False' }));
  },
});

// ---------- 3. 20 Valid Parentheses ----------
addA2Z({
  n: 20, slug: 'valid-parentheses', title: 'Check for balanced paranthesis', topic: T, diff: 'Easy',
  ask: 'Decide if a string of (), {}, and [] opens and closes every bracket in the right order.',
  input: 's = "({[]})"',
  idea: 'Push every opening bracket onto a stack. Each closing bracket must match the most recent unclosed opener on top of the stack.',
  time: 'O(n)', space: 'O(n)',
  code: `
def isValid(s):
    pair = {")": "(", "]": "[", "}": "{"}
    st = []
    for ch in s:
        if ch in pair:
            if not st or st.pop() != pair[ch]:
                return False
        else:
            st.append(ch)
    return not st`,
  java: `
boolean isValid(String s) { //@1
    Map<Character, Character> pair = Map.of(')', '(', ']', '[', '}', '{'); //@2
    Deque<Character> st = new ArrayDeque<>(); //@3
    for (char ch : s.toCharArray()) { //@4
        if (pair.containsKey(ch)) { //@5
            if (st.isEmpty() || st.pop() != pair.get(ch)) //@6
                return false; //@7
        } else { //@8
            st.push(ch); //@9
        }
    }
    return st.isEmpty(); //@10
}`,
  easy: [
    [3, 'Keep a stack of opening brackets waiting for their closing partner.'],
    [7, 'On a closing bracket, the stack must not be empty and its top must be the matching opener.'],
    [10, 'After reading all characters, the stack must be empty so no opener is left unclosed.'],
  ],
  quiz: [
    { at: 4, q: 'Stack is ["(", "{", "["] and we read "]". What happens?', o: ['Push "]"', 'Pop "[" — it matches', 'Return False'], a: 1, why: 'pair["]"] is "[", which equals the top of the stack.' },
    { at: 7, q: 'After reading "((", the loop ends with stack ["(", "("]. What do we return?', o: ['True', 'False'], a: 1, why: 'Unclosed brackets remain on the stack, so return not st gives False.' },
  ],
  build: {
    in: () => ['({[]})'],
    lines: [
      [5, 'How do we tell a closing bracket from an opening one?', 'Closing brackets are detected, but not checked yet.'],
      [6, 'When does a closing bracket break the balance?', 'Mismatches and empty pops are caught, leaving openers ignored.'],
      [9, 'What do we do with every opening bracket?', 'Openers wait on the stack until matched by a closer.'],
      [10, 'What must be true after the loop finishes?', 'A balanced string leaves zero unclosed openers.'],
    ],
    traps: [
      [6, 'if (st.isEmpty() || st.pop() == pair.get(ch))', 'if not st or st.pop() == pair[ch]:', 'This rejects matching pairs instead of mismatched ones.'],
      [10, 'return true;', 'return True', 'Strings with leftover openers like "((" never trigger the mismatch check and would pass.'],
    ],
    view: { hide: ['pair'] },
  },
  want: 'True',
  more: [
    [['(]'], 'False'],
    [['(('], 'False'],
    [[']'], 'False'],
    [['()[]{}'], 'True'],
  ],
  run(t) {
    const s = '({[]})', pair = { ')': '(', ']': '[', '}': '{' }, st = [];
    t('Start', 'Scan left to right. Openers wait on the stack; closers must match the top.', 3, arr('s', [...s]), arr('stack', st));
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (pair[ch]) {
        const top = st.pop();
        t(`Match "${top}" with "${ch}"`, `Top of stack is "${top}", which matches pair["${ch}"]. Pop it.`, 6, arr('s', [...s], { ptr: { i }, hi: { [i]: 'ok' } }), arr('stack', st, { hi: st.length ? { [st.length - 1]: 'on' } : {} }));
      } else {
        st.push(ch);
        t(`Push opener "${ch}"`, `"${ch}" is an opening bracket. Push it onto the stack.`, 9, arr('s', [...s], { ptr: { i }, hi: { [i]: 'on' } }), arr('stack', st, { hi: { [st.length - 1]: 'on' } }));
      }
    }
    t('Stack is empty -> True', 'Every opener was matched in exact reverse order.', 10, arr('s', [...s], { hi: all(s.length, 'ok') }), arr('stack', st), vars({ result: 'True' }));
  },
});

// ---------- 4. 155 Min Stack ----------
addA2Z({
  n: 155, slug: 'min-stack', title: 'Implement Min Stack', topic: T, diff: 'Medium',
  ask: 'Design a stack that supports push, pop, top, and retrieving the minimum element in O(1) time.',
  input: 'push(-2), push(0), push(-3), getMin(), pop(), top(), getMin()',
  idea: 'Keep a twin stack mn where mn[i] stores the minimum value seen from the bottom up to index i. Both stacks grow and shrink together.',
  time: 'O(1) per operation', space: 'O(n)',
  code: `
class MinStack:
    def __init__(self):
        self.st = []
        self.mn = []
    def push(self, val):
        self.st.append(val)
        cur = min(val, self.mn[-1]) if self.mn else val
        self.mn.append(cur)
    def pop(self):
        self.st.pop()
        self.mn.pop()
    def top(self):
        return self.st[-1]
    def getMin(self):
        return self.mn[-1]`,
  java: `
class MinStack { //@1
    Deque<Integer> st = new ArrayDeque<>(); //@2,3
    Deque<Integer> mn = new ArrayDeque<>(); //@4
    void push(int val) { //@5
        st.push(val); //@6
        int cur = mn.isEmpty() ? val : Math.min(val, mn.peek()); //@7
        mn.push(cur); //@8
    }
    void pop() { //@9
        st.pop(); //@10
        mn.pop(); //@11
    }
    int top() { return st.peek(); } //@12,13
    int getMin() { return mn.peek(); } //@14,15
}`,
  easy: [
    [4, 'Pair the value stack st with a second stack mn of the same height.'],
    [8, 'On push, record the running minimum so far on top of mn.'],
    [15, 'On pop, pop both stacks together so getMin() is always mn[-1] in O(1).'],
  ],
  quiz: [
    { at: 3, q: 'st is [-2, 0] and mn is [-2, -2]. We push -3. What goes onto mn?', o: ['0', '-2', '-3'], a: 2, why: 'min(-3, -2) = -3, so the new running minimum is -3.' },
    { at: 5, q: 'We pop -3 from st. Why must we also pop from mn?', o: ['To save memory only', 'So mn[-1] reverts to the previous minimum (-2)'], a: 1, why: 'Keeping st and mn synchronized restores the exact minimum before -3 arrived.' },
  ],
  build: {
    calls: [['push', -2], ['push', 0], ['push', -3], ['getMin'], ['pop'], ['top'], ['getMin']],
    quiet: ['push', 'pop'],
    lines: [
      [7, 'What is the new minimum after pushing val?', 'cur holds the running min, waiting to be pushed onto mn.'],
      [8, 'Save that running minimum in the twin stack.', 'mn now mirrors st with the min at every depth.'],
      [11, 'What else must shrink when we pop from st?', 'Both stacks shrink in lockstep.'],
      [15, 'Which stack answers getMin() in O(1)?', 'The top of mn is always the current minimum.'],
    ],
    traps: [
      [7, 'int cur = mn.isEmpty() ? val : Math.max(val, mn.peek());', 'cur = max(val, self.mn[-1]) if self.mn else val', 'Taking the max tracks the largest element instead of the smallest.'],
      [11, 'mn.peek();', 'self.mn[-1]', 'Reading mn without popping leaves the deleted minimum stranded on top after pop().'],
    ],
  },
  want: '[-3, 0, -2]',
  more: [
    [[['push', 1], ['push', 1], ['pop'], ['getMin']], '[1]'],
    [[['push', 5], ['push', 2], ['push', 8], ['getMin'], ['pop'], ['pop'], ['getMin']], '[2, 5]'],
  ],
  run(t) {
    const st = [], mn = [];
    const push = (v) => {
      st.push(v);
      const cur = mn.length ? Math.min(v, mn.at(-1)) : v;
      mn.push(cur);
      t(`push(${v})`, `Push ${v} to st. min(${v}, prev) = ${cur} goes on top of mn.`, 8, arr('st', st, { hi: { [st.length - 1]: 'on' } }), arr('mn', mn, { hi: { [mn.length - 1]: 'ok' } }));
    };
    t('Empty MinStack', 'st stores values; mn stores the minimum up to each height.', 4, arr('st', st), arr('mn', mn));
    push(-2); push(0); push(-3);
    t('getMin() -> -3', 'Top of mn gives -3 immediately without scanning st.', 15, arr('st', st), arr('mn', mn, { hi: { [mn.length - 1]: 'ok' } }), vars({ getMin: -3 }));
    st.pop(); mn.pop();
    t('pop()', 'Pop both st and mn. -3 is gone, and mn[-1] is automatically back to -2.', 11, arr('st', st, { hi: { [st.length - 1]: 'on' } }), arr('mn', mn, { hi: { [mn.length - 1]: 'ok' } }));
    t('top() -> 0, getMin() -> -2', 'st[-1] is 0 and mn[-1] is -2, both in O(1) time.', 15, arr('st', st, { hi: { [st.length - 1]: 'on' } }), arr('mn', mn, { hi: { [mn.length - 1]: 'ok' } }), vars({ top: 0, getMin: -2 }));
  },
});

// ---------- 5. 496 Next Greater Element I ----------
addA2Z({
  n: 496, slug: 'next-greater-element-i', title: 'Next Greater Element', topic: T, diff: 'Easy',
  ask: 'For each value in nums1 (a subset of nums2), find the first greater value to its right in nums2, or -1 if none exists.',
  input: 'nums1 = [4, 1, 2], nums2 = [1, 3, 4, 2]',
  idea: 'Sweep nums2 with a monotonic decreasing stack. Whenever x is bigger than the stack top, x is the next greater element for that popped value.',
  time: 'O(n + m)', space: 'O(n)',
  code: `
def nextGreaterElement(nums1, nums2):
    nxt = {}
    st = []
    for x in nums2:
        while st and st[-1] < x:
            nxt[st.pop()] = x
        st.append(x)
    return [nxt.get(x, -1) for x in nums1]`,
  java: `
int[] nextGreaterElement(int[] nums1, int[] nums2) { //@1
    Map<Integer, Integer> nxt = new HashMap<>(); //@2
    Deque<Integer> st = new ArrayDeque<>(); //@3
    for (int x : nums2) { //@4
        while (!st.isEmpty() && st.peek() < x) //@5
            nxt.put(st.pop(), x); //@6
        st.push(x); //@7
    }
    int[] ans = new int[nums1.length]; //@8
    for (int i = 0; i < nums1.length; i++)
        ans[i] = nxt.getOrDefault(nums1[i], -1);
    return ans;
}`,
  easy: [
    [3, 'Keep a decreasing stack of nums2 values still waiting for a bigger neighbor.'],
    [7, 'When x beats the stack top, pop the top and record x as its answer. Then push x.'],
    [8, 'Look up each value of nums1 in the map, defaulting to -1 if it never got popped.'],
  ],
  quiz: [
    { at: 2, q: 'Stack is [1] and x = 3 arrives. What happens?', o: ['Push 3 without popping', 'Pop 1 and record nxt[1] = 3, then push 3'], a: 1, why: '3 is the first value to the right of 1 that is strictly greater.' },
    { at: 5, q: '4 and 2 stay on the stack when nums2 ends. What is their next greater element?', o: ['0', '-1', '4'], a: 1, why: 'Nothing to their right beat them, so nxt.get(x, -1) returns -1.' },
  ],
  build: {
    in: () => [[4, 1, 2], [1, 3, 4, 2]],
    lines: [
      [5, 'Which waiting values on the stack has x just beaten?', 'Smaller tops are detected, but not popped yet.'],
      [6, 'Pop the smaller value and record x as its next greater.', 'nxt fills in every time a bigger element arrives.'],
      [7, 'Now x itself waits for something bigger to its right.', 'The stack stays strictly decreasing from bottom to top.'],
      [8, 'Answer every query in nums1 from nxt.', 'Missing keys become -1.'],
    ],
    traps: [
      [5, 'while (!st.isEmpty() && st.peek() > x)', 'while st and st[-1] > x:', 'This pops larger elements instead of smaller ones, finding next smaller.'],
      [8, 'ans[i] = nxt.getOrDefault(nums1[i], 0);', 'return [nxt.get(x, 0) for x in nums1]', 'Values with no greater neighbor must map to -1, not 0.'],
    ],
  },
  want: '[-1, 3, -1]',
  more: [
    [[[2, 4], [1, 2, 3, 4]], '[3, -1]'],
    [[[3, 1], [3, 2, 1]], '[-1, -1]'],
  ],
  run(t) {
    const nums1 = [4, 1, 2], nums2 = [1, 3, 4, 2], st = [], nxt = {};
    t('Start', 'Build nxt over nums2 with a decreasing stack, then answer nums1.', 3, arr('nums2', nums2), arr('stack', st), map('nxt', nxt));
    for (let i = 0; i < nums2.length; i++) {
      const x = nums2[i];
      while (st.length && st.at(-1) < x) {
        const p = st.pop();
        nxt[p] = x;
        t(`${x} beats ${p}`, `Pop ${p} and record nxt[${p}] = ${x}.`, 6, arr('nums2', nums2, { ptr: { i }, hi: { [i]: 'ok' } }), arr('stack', st), map('nxt', nxt, { hi: { [p]: 'ok' } }));
      }
      st.push(x);
      t(`Push ${x}`, `${x} waits on the stack for a larger number to its right.`, 7, arr('nums2', nums2, { ptr: { i }, hi: { [i]: 'on' } }), arr('stack', st, { hi: { [st.length - 1]: 'on' } }), map('nxt', nxt));
    }
    const ans = nums1.map((x) => (x in nxt ? nxt[x] : -1));
    t('Query nums1', 'Look up each item of nums1 in nxt (default -1). Result: [-1, 3, -1].', 8, arr('nums1', nums1), map('nxt', nxt), arr('ans', ans, { hi: all(ans.length, 'ok') }));
  },
});

// ---------- 6. 503 Next Greater Element II ----------
addA2Z({
  n: 503, slug: 'next-greater-element-ii', title: 'Next Greater Element 2', topic: T, diff: 'Medium',
  ask: 'For each position in a circular array, find the next greater value going around clockwise, or -1 if none exists.',
  input: 'nums = [1, 2, 1]',
  idea: 'Walk two full laps using index i % n so wrapped neighbors can resolve items waiting on the stack. Only push indices during the first lap.',
  time: 'O(n)', space: 'O(n)',
  code: `
def nextGreaterElements(nums):
    n = len(nums)
    res = [-1] * n
    st = []
    for i in range(2 * n):
        x = nums[i % n]
        while st and nums[st[-1]] < x:
            res[st.pop()] = x
        if i < n:
            st.append(i)
    return res`,
  java: `
int[] nextGreaterElements(int[] nums) { //@1
    int n = nums.length; //@2
    int[] res = new int[n]; //@3
    Arrays.fill(res, -1);
    Deque<Integer> st = new ArrayDeque<>(); //@4
    for (int i = 0; i < 2 * n; i++) { //@5
        int x = nums[i % n]; //@6
        while (!st.isEmpty() && nums[st.peek()] < x) //@7
            res[st.pop()] = x; //@8
        if (i < n) //@9
            st.push(i); //@10
    }
    return res; //@11
}`,
  easy: [
    [4, 'Fill res with -1 and keep a stack of indices still waiting for a bigger number.'],
    [8, 'Loop 2n steps wrapping with i % n. Pop any index whose value is smaller than x and set res.'],
    [11, 'Only push indices during the first lap (i < n) so each position is answered at most once.'],
  ],
  quiz: [
    { at: 4, q: 'Why do we loop up to 2 * n instead of n?', o: ['To find the second greater value', 'So elements near the end can wrap around to see earlier values'], a: 1, why: 'Walking twice with i % n simulates gluing a second copy of the array onto the end.' },
    { at: 5, q: 'In the second lap (i = 3, x = 1), should we push index 0 again?', o: ['Yes, push every time', 'No, only push when i < n'], a: 1, why: 'Every index was already pushed in lap 1; lap 2 only exists to resolve remaining stack items.' },
  ],
  build: {
    in: () => [[1, 2, 1]],
    lines: [
      [5, 'How far must we walk to cover wrap-around neighbors?', 'The loop runs two laps, but reads nothing yet.'],
      [6, 'Wrap i back inside the array bounds.', 'x walks through nums twice in a row.'],
      [8, 'Record x for every smaller value waiting on top of the stack.', 'Waiting indices get resolved in both laps.'],
      [9, 'Avoid pushing indices a second time on lap 2.', 'Only first-lap indices join the stack.'],
    ],
    traps: [
      [5, 'for (int i = 0; i < n; i++)', 'for i in range(n):', 'A single pass cannot wrap around, leaving index 2 stuck at -1 instead of 2.'],
      [6, 'int x = nums[i];', 'x = nums[i]', 'Without % n, the second lap reads past the end of the array.'],
    ],
  },
  want: '[2, -1, 2]',
  more: [
    [[[1, 2, 3, 4, 3]], '[2, 3, 4, -1, 4]'],
    [[[5, 4, 3]], '[-1, 5, 5]'],
  ],
  run(t) {
    const nums = [1, 2, 1], n = nums.length, res = [-1, -1, -1], st = [];
    t('Start', 'Two laps via i % n handle wrap-around. res starts at all -1.', 4, arr('nums', nums, { bars: true }), arr('res', res), arr('stack (idx)', st));
    for (let i = 0; i < 2 * n; i++) {
      const idx = i % n, x = nums[idx];
      while (st.length && nums[st.at(-1)] < x) {
        const j = st.pop();
        res[j] = x;
        t(`Lap ${i < n ? 1 : 2}: ${x} beats idx ${j}`, `nums[${j}]=${nums[j]} < ${x}, so res[${j}] = ${x}.`, 8, arr('nums', nums, { bars: true, ptr: { i: idx }, hi: { [idx]: 'ok', [j]: 'on' } }), arr('res', res, { hi: { [j]: 'ok' } }), arr('stack (idx)', st));
      }
      if (i < n) {
        st.push(i);
        t(`Push index ${i} (${x})`, 'First lap: push index onto the stack.', 10, arr('nums', nums, { bars: true, ptr: { i: idx }, hi: { [idx]: 'on' } }), arr('res', res), arr('stack (idx)', st, { hi: { [st.length - 1]: 'on' } }));
      } else if (st.length) {
        t(`Lap 2: visit idx ${idx} (${x})`, 'Do not push on lap 2 — only resolve waiting indices.', 6, arr('nums', nums, { bars: true, ptr: { i: idx } }), arr('res', res), arr('stack (idx)', st));
      }
    }
    t('Done -> [2, -1, 2]', 'Index 1 holds the max (2), so it stays -1; index 2 wrapped around to find 2.', 11, arr('nums', nums, { bars: true }), arr('res', res, { hi: all(n, 'ok') }));
  },
});

// ---------- 7. 42 Trapping Rain Water ----------
addA2Z({
  n: 42, slug: 'trapping-rain-water', title: 'Trapping Rainwater', topic: T, diff: 'Hard',
  ask: 'Given wall heights of width 1, compute how many total units of rainwater stay trapped between the walls.',
  input: 'height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]',
  idea: 'Move two pointers inward from both ends while tracking lmax and rmax. Always advance the shorter side because its own max wall strictly caps its trapped water.',
  time: 'O(n)', space: 'O(1)',
  code: `
def trap(height):
    l, r = 0, len(height) - 1
    lmax = rmax = water = 0
    while l < r:
        if height[l] < height[r]:
            if height[l] >= lmax:
                lmax = height[l]
            else:
                water += lmax - height[l]
            l += 1
        else:
            if height[r] >= rmax:
                rmax = height[r]
            else:
                water += rmax - height[r]
            r -= 1
    return water`,
  java: `
int trap(int[] height) { //@1
    int l = 0, r = height.length - 1; //@2
    int lmax = 0, rmax = 0, water = 0; //@3
    while (l < r) { //@4
        if (height[l] < height[r]) { //@5
            if (height[l] >= lmax) //@6
                lmax = height[l]; //@7
            else //@8
                water += lmax - height[l]; //@9
            l++; //@10
        } else { //@11
            if (height[r] >= rmax) //@12
                rmax = height[r]; //@13
            else //@14
                water += rmax - height[r]; //@15
            r--; //@16
        }
    }
    return water; //@17
}`,
  easy: [
    [3, 'Place pointers l and r at the ends and track the tallest wall seen from each side.'],
    [10, 'When the left wall is shorter, lmax safely caps cell l: raise lmax or trap lmax − height[l].'],
    [17, 'Mirror that rule on the right side whenever height[r] is shorter or equal.'],
  ],
  quiz: [
    { at: 3, q: 'l=2 has height 0, lmax=1, and height[r]=1. Why do we know cell 2 traps at least 1 unit?', o: ['Because height[r] >= lmax guarantees a wall on the right', 'Because cell 3 is taller than cell 2'], a: 0, why: 'Since we always step the shorter side, the opposite side has a wall at least as tall as lmax.' },
    { at: 9, q: 'Why do we move the shorter pointer instead of the taller one?', o: ['The taller side is already done', 'Only the shorter side has its water level fixed right now'], a: 1, why: 'On the taller side, an unknown taller wall might still sit in the middle.' },
  ],
  build: {
    in: () => [[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]],
    lines: [
      [5, 'Which pointer has its water ceiling guaranteed right now?', 'We step into the shorter side without measuring water yet.'],
      [7, 'What if height[l] is a new tallest wall from the left?', 'lmax rises, so future cells know their left barrier.'],
      [9, 'Otherwise height[l] sits below lmax. Add the trapped water.', 'Water on the left side accumulates accurately.'],
      [15, 'Mirror the trapped-water formula for the right side.', 'Both pointers fill pockets as they meet.'],
    ],
    traps: [
      [5, 'if (height[l] > height[r])', 'if height[l] > height[r]:', 'Stepping the taller side breaks the guarantee that the opposite wall holds back water.'],
      [9, 'water += height[l] - lmax;', 'water += height[l] - lmax', 'In the else branch height[l] < lmax, so this subtracts negative water instead of adding it.'],
    ],
    view: { skin: { height: 'water' } },
  },
  want: '6',
  more: [
    [[[4, 2, 0, 3, 2, 5]], '9'],
    [[[3, 0, 2, 0, 4]], '7'],
  ],
  run(t) {
    const h = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1], pool = Array(h.length).fill(0);
    let l = 0, r = h.length - 1, lmax = 0, rmax = 0, water = 0;
    t('Two pointers at the edges', 'Track lmax from the left and rmax from the right. Move the shorter wall inward.', 3, arr('height', h, { skin: 'water', pool, ptr: { l, r } }), vars({ lmax, rmax, water }));
    while (l < r) {
      if (h[l] < h[r]) {
        if (h[l] >= lmax) {
          lmax = h[l];
          t(`Raise lmax to ${lmax}`, `Left wall h[${l}]=${h[l]} sets a new left peak.`, 7, arr('height', h, { skin: 'water', pool, ptr: { l, r }, hi: { [l]: 'on' } }), vars({ lmax, rmax, water }));
        } else {
          const add = lmax - h[l]; pool[l] = add; water += add;
          t(`Trap +${add} at index ${l}`, `lmax (${lmax}) − h[${l}] (${h[l]}) = ${add}. Total water = ${water}.`, 9, arr('height', h, { skin: 'water', pool, ptr: { l, r }, hi: { [l]: 'ok' } }), vars({ lmax, rmax, water }));
        }
        l++;
      } else {
        if (h[r] >= rmax) {
          rmax = h[r];
          t(`Raise rmax to ${rmax}`, `Right wall h[${r}]=${h[r]} sets a new right peak.`, 13, arr('height', h, { skin: 'water', pool, ptr: { l, r }, hi: { [r]: 'on' } }), vars({ lmax, rmax, water }));
        } else {
          const add = rmax - h[r]; pool[r] = add; water += add;
          t(`Trap +${add} at index ${r}`, `rmax (${rmax}) − h[${r}] (${h[r]}) = ${add}. Total water = ${water}.`, 15, arr('height', h, { skin: 'water', pool, ptr: { l, r }, hi: { [r]: 'ok' } }), vars({ lmax, rmax, water }));
        }
        r--;
      }
    }
    t('Total trapped water: 6', 'Pointers met at the tallest wall (3). All water columns are locked in.', 17, arr('height', h, { skin: 'water', pool, hi: all(h.length, 'ok') }), vars({ water }));
  },
});

// ---------- 8. 907 Sum of Subarray Minimums ----------
addA2Z({
  n: 907, slug: 'sum-of-subarray-minimums', title: 'Sum of subarray minimum', topic: T, diff: 'Medium',
  ask: 'Return the sum of min(b) over every contiguous subarray b of nums, modulo 10⁹ + 7.',
  input: 'nums = [3, 1, 2, 4]',
  idea: 'Instead of checking all O(n²) subarrays, use a monotonic increasing stack to count for each nums[mid] how many subarrays have it as their minimum: left × right.',
  time: 'O(n)', space: 'O(n)',
  code: `
def sumSubarrayMins(nums):
    MOD = 1000000007
    st = []
    ans = 0
    n = len(nums)
    for i in range(n + 1):
        cur = nums[i] if i < n else -1
        while st and nums[st[-1]] >= cur:
            mid = st.pop()
            left = mid - (st[-1] if st else -1)
            right = i - mid
            ans = (ans + nums[mid] * left * right) % MOD
        st.append(i)
    return ans`,
  java: `
int sumSubarrayMins(int[] nums) { //@1
    int MOD = 1000000007; //@2
    Deque<Integer> st = new ArrayDeque<>(); //@3
    long ans = 0; //@4
    int n = nums.length; //@5
    for (int i = 0; i <= n; i++) { //@6
        int cur = i < n ? nums[i] : -1; //@7
        while (!st.isEmpty() && nums[st.peek()] >= cur) { //@8
            int mid = st.pop(); //@9
            long left = mid - (st.isEmpty() ? -1 : st.peek()); //@10
            long right = i - mid; //@11
            ans = (ans + nums[mid] * left * right) % MOD; //@12
        }
        st.push(i); //@13
    }
    return (int) ans; //@14
}`,
  easy: [
    [5, 'Keep an increasing stack of indices so each value sees its previous smaller on its left.'],
    [9, 'Add a sentinel -1 at i = n. When cur <= stack top, pop mid — i is its next smaller-or-equal index.'],
    [14, 'mid is the min for left × right subarrays. Sum nums[mid] × left × right mod 10⁹ + 7.'],
  ],
  quiz: [
    { at: 2, q: 'At i = 1 (cur = 1), we pop mid = 0 (val = 3). How many subarrays have 3 as minimum?', o: ['1', '2', '3'], a: 0, why: 'left = 0 - (-1) = 1, right = 1 - 0 = 1, so 1 × 1 = 1 subarray ([3]).' },
    { at: 6, q: 'When popping mid = 1 (val = 1) at sentinel i = 4, what are left and right?', o: ['left = 2, right = 3', 'left = 1, right = 2', 'left = 2, right = 2'], a: 0, why: 'Stack is empty so left = 1 - (-1) = 2; right = 4 - 1 = 3. So 1 contributes 6 subarrays.' },
  ],
  build: {
    in: () => [[3, 1, 2, 4]],
    lines: [
      [8, 'When does a stacked element finally find its right boundary?', 'The loop spots popped candidates but does not count them yet.'],
      [9, 'Pop the index whose minimum range just ended.', 'mid is the element whose subarrays we are counting.'],
      [10, 'How far left can mid expand without hitting a smaller value?', 'left is measured against the new stack top (or -1).'],
      [12, 'Add the full contribution of nums[mid].', 'Every subarray minimum is summed exactly once.'],
    ],
    traps: [
      [8, 'while (!st.isEmpty() && nums[st.peek()] <= cur)', 'while st and nums[st[-1]] <= cur:', 'Popping smaller elements tracks subarray maximums instead of minimums.'],
      [12, 'ans = (ans + nums[mid] * (left + right)) % MOD;', 'ans = (ans + nums[mid] * (left + right)) % MOD', 'Start choices and end choices combine multiplicatively (left × right), not by adding.'],
    ],
    view: { hide: ['MOD', 'n'] },
  },
  want: '17',
  more: [
    [[[11, 81, 94, 43, 3]], '444'],
    [[[2, 2]], '6'],
  ],
  run(t) {
    const nums = [3, 1, 2, 4], n = nums.length, st = [];
    let ans = 0;
    t('Start', 'Each element contributes val × left × right when popped by a smaller value (or sentinel -1).', 5, arr('nums', nums, { bars: true }), arr('stack (idx)', st), vars({ ans }));
    for (let i = 0; i <= n; i++) {
      const cur = i < n ? nums[i] : -1;
      while (st.length && nums[st.at(-1)] >= cur) {
        const mid = st.pop();
        const prev = st.length ? st.at(-1) : -1;
        const left = mid - prev, right = i - mid;
        const add = nums[mid] * left * right;
        ans += add;
        t(`Pop mid=${mid} (${nums[mid]})`, `left=${left}, right=${right} -> +${nums[mid]}×${left}×${right} = +${add}. Total=${ans}.`, 12, arr('nums', nums, { bars: true, ptr: i < n ? { i } : {}, win: [prev + 1, i - 1], hi: { [mid]: 'ok' } }), arr('stack (idx)', st), vars({ mid, left, right, ans }));
      }
      st.push(i);
      if (i < n) t(`Push idx ${i} (${nums[i]})`, 'Stack stays increasing: indices waiting for a smaller value.', 13, arr('nums', nums, { bars: true, ptr: { i }, hi: { [i]: 'on' } }), arr('stack (idx)', st, { hi: { [st.length - 1]: 'on' } }), vars({ ans }));
    }
    t('Total sum: 17', 'Every one of the 10 subarrays contributed its minimum once.', 14, arr('nums', nums, { bars: true, hi: all(n, 'ok') }), vars({ ans }));
  },
});

// ---------- 9. 2104 Sum of Subarray Ranges ----------
addA2Z({
  n: 2104, slug: 'sum-of-subarray-ranges', title: 'Sum of subarray ranges', topic: T, diff: 'Medium',
  ask: 'The range of a subarray is max − min. Return the sum of ranges over all subarrays of nums.',
  input: 'nums = [1, 2, 3]',
  idea: 'Split Σ(max − min) into (Σ max) − (Σ min). Run the monotonic stack contribution trick once for maximums and once for minimums.',
  time: 'O(n)', space: 'O(n)',
  code: `
def subArrayRanges(nums):
    def total(isMax):
        st = []
        res = 0
        n = len(nums)
        for i in range(n + 1):
            while st and (i == n or (nums[st[-1]] < nums[i] if isMax else nums[st[-1]] > nums[i])):
                mid = st.pop()
                left = mid - (st[-1] if st else -1)
                right = i - mid
                res += nums[mid] * left * right
            st.append(i)
        return res
    return total(True) - total(False)`,
  java: `
long subArrayRanges(int[] nums) { //@1
    return total(nums, true) - total(nums, false); //@14
}
long total(int[] nums, boolean isMax) { //@2
    Deque<Integer> st = new ArrayDeque<>(); //@3
    long res = 0; //@4
    int n = nums.length; //@5
    for (int i = 0; i <= n; i++) { //@6
        while (!st.isEmpty() && (i == n || (isMax ? nums[st.peek()] < nums[i] : nums[st.peek()] > nums[i]))) { //@7
            int mid = st.pop(); //@8
            long left = mid - (st.isEmpty() ? -1 : st.peek()); //@9
            long right = i - mid; //@10
            res += nums[mid] * left * right; //@11
        }
        st.push(i); //@12
    }
    return res; //@13
}`,
  easy: [
    [2, 'Sum of (max − min) equals (sum of all subarray maxes) minus (sum of all subarray mins).'],
    [11, 'A monotonic stack computes how many subarrays (left × right) each element dominates.'],
    [14, 'Run total(True) for maxes, total(False) for mins, and subtract.'],
  ],
  quiz: [
    { at: 2, q: 'Which two totals can we compute separately instead of enumerating all subarrays?', o: ['Sum of first − sum of last', 'Sum of maxes − sum of mins'], a: 1, why: 'By linearity of summation, Σ(max − min) = Σmax − Σmin.' },
    { at: 5, q: 'For [1, 2, 3], Σmax = 14 and Σmin = 10. What is the sum of all ranges?', o: ['4', '14', '24'], a: 0, why: '14 − 10 = 4 (ranges: 0+0+0+1+1+2 = 4).' },
  ],
  build: {
    in: () => [[1, 2, 3]],
    lines: [
      [7, 'When must we pop mid as a finished maximum or minimum?', 'The loop detects elements whose range just ended.'],
      [8, 'Pop the index whose range just ended.', 'mid is ready to contribute its subarrays.'],
      [11, 'Accumulate this element’s total contribution.', 'Each pass sums either all maxes or all mins.'],
      [14, 'Combine the two passes into the final answer.', 'Subtracting Σmin from Σmax gives Σ(max − min).'],
    ],
    traps: [
      [11, 'res += nums[mid] + left * right;', 'res += nums[mid] + left * right', 'Each of the left × right subarrays contributes nums[mid], so multiply rather than add.'],
      [14, 'return total(nums, true) + total(nums, false);', 'return total(True) + total(False)', 'Range is max minus min, not max plus min.'],
    ],
    view: { hide: ['n'] },
  },
  want: '4',
  more: [
    [[[1, 3, 3]], '4'],
    [[[4, -2, -3, 4, 1]], '59'],
  ],
  run(t) {
    const nums = [1, 2, 3], n = nums.length;
    const calc = (isMax) => {
      const st = []; let res = 0;
      const lbl = isMax ? 'maxSum' : 'minSum';
      for (let i = 0; i <= n; i++) {
        while (st.length && (i === n || (isMax ? nums[st.at(-1)] < nums[i] : nums[st.at(-1)] > nums[i]))) {
          const mid = st.pop();
          const prev = st.length ? st.at(-1) : -1;
          const left = mid - prev, right = i - mid;
          res += nums[mid] * left * right;
          t(`${isMax ? 'Max' : 'Min'} pass: pop ${nums[mid]}`, `Subarrays [${prev + 1}..${i - 1}] via idx ${mid}: +${nums[mid]}×${left}×${right}. ${lbl}=${res}.`, 11, arr('nums', nums, { bars: true, win: [prev + 1, i - 1], hi: { [mid]: isMax ? 'ok' : 'on' } }), arr('stack (idx)', st), vars({ pass: isMax ? 'max' : 'min', [lbl]: res }));
        }
        st.push(i);
      }
      return res;
    };
    t('Split Σ(max − min)', 'Compute total(True) for subarray maximums, then total(False) for minimums.', 2, arr('nums', nums, { bars: true }));
    const hi = calc(true);
    const lo = calc(false);
    t(`Result: ${hi} − ${lo} = ${hi - lo}`, 'Subtract the sum of minimums from the sum of maximums.', 14, arr('nums', nums, { bars: true, hi: all(n, 'ok') }), vars({ maxSum: hi, minSum: lo, rangeSum: hi - lo }));
  },
});

// ---------- 10. 402 Remove K Digits ----------
addA2Z({
  n: 402, slug: 'remove-k-digits', title: 'Remove k Digits', topic: T, diff: 'Medium',
  ask: 'Remove k digits from the number string num so the remaining digits form the smallest possible integer.',
  input: 'num = "1432219", k = 3',
  idea: 'Keep a monotonic increasing stack of digits. Whenever a smaller digit arrives and we still have removals left, drop the larger digit on top.',
  time: 'O(n)', space: 'O(n)',
  code: `
def removeKdigits(num, k):
    st = []
    for d in num:
        while k > 0 and st and st[-1] > d:
            st.pop()
            k -= 1
        st.append(d)
    while k > 0:
        st.pop()
        k -= 1
    i = 0
    while i < len(st) and st[i] == "0":
        i += 1
    res = "".join(st[i:])
    return res if res else "0"`,
  java: `
String removeKdigits(String num, int k) { //@1
    Deque<Character> st = new ArrayDeque<>(); //@2
    for (char d : num.toCharArray()) { //@3
        while (k > 0 && !st.isEmpty() && st.peek() > d) { //@4
            st.pop(); //@5
            k--; //@6
        }
        st.push(d); //@7
    }
    while (k > 0) { //@8
        st.pop(); //@9
        k--; //@10
    }
    int i = 0; //@11
    while (i < list.size() && list.get(i) == '0') i++; //@12,13
    String res = String.join("", list.subList(i, list.size())); //@14
    return res.isEmpty() ? "0" : res; //@15
}`,
  easy: [
    [3, 'Build the answer left to right on a stack, preferring smaller digits early.'],
    [7, 'If a new digit is smaller than the top and k > 0, pop the bigger top digit and spend 1 removal.'],
    [10, 'If removals remain after scanning (digits were already rising), trim them from the right end.'],
    [15, 'Skip any leading zeros, and return "0" if nothing is left.'],
  ],
  quiz: [
    { at: 3, q: 'Stack is ["1", "4"] and "3" arrives with k = 3. Why drop "4" before "1"?', o: ['"4" is larger and hurts place value right away', '"1" must always be kept'], a: 0, why: 'Dropping a peak digit ("4" before "3") lowers the most significant position possible.' },
    { at: 8, q: 'If num = "112" and k = 1, the while loop inside never pops. What removes the extra digit?', o: ['Return "0"', 'The cleanup loop popping from the end'], a: 1, why: 'When digits are already non-decreasing, the largest digits sit at the right end of the stack.' },
  ],
  build: {
    in: () => ['1432219', 3],
    lines: [
      [4, 'When should we drop the previous digit on the stack?', 'Peak digits are detected, waiting to be popped.'],
      [5, 'Drop the larger digit from the stack.', 'Stack shrinks to keep digits ascending.'],
      [10, 'Remember to charge leftover trims when popping from the back.', 'Non-decreasing strings like "112" now drop exactly k digits.'],
      [15, 'What if every digit was removed or only zeros remained?', 'An empty result becomes "0".'],
    ],
    traps: [
      [4, 'while (k > 0 && !st.isEmpty() && st.peek() < d)', 'while k > 0 and st and st[-1] < d:', 'Dropping smaller digits builds the LARGEST number instead of the smallest.'],
      [15, 'return res;', 'return res', 'When all digits are removed (e.g. "10", k=2), an empty string is returned instead of "0".'],
    ],
  },
  want: '"1219"',
  more: [
    [['10200', 1], '"200"'],
    [['10', 2], '"0"'],
    [['112', 1], '"11"'],
  ],
  run(t) {
    const num = '1432219';
    let k = 3;
    const st = [];
    t('Start', 'Keep earlier digits as small as possible. Budget k = 3 removals.', 2, arr('num', [...num]), arr('stack', st), vars({ k }));
    for (let i = 0; i < num.length; i++) {
      const d = num[i];
      while (k > 0 && st.length && st.at(-1) > d) {
        const p = st.pop(); k--;
        t(`Drop "${p}" before "${d}"`, `"${p}" > "${d}", so removing "${p}" lowers the number. k = ${k}.`, 5, arr('num', [...num], { ptr: { i }, hi: { [i]: 'on' } }), arr('stack', st), vars({ k, dropped: p }));
      }
      st.push(d);
      t(`Keep "${d}"`, `Push "${d}". Stack stays non-decreasing while k > 0.`, 7, arr('num', [...num], { ptr: { i }, hi: { [i]: 'ok' } }), arr('stack', st, { hi: { [st.length - 1]: 'on' } }), vars({ k }));
    }
    t('Done -> "1219"', 'k is 0 and there are no leading zeros. Smallest possible number is "1219".', 15, arr('num', [...num]), arr('stack', st, { hi: all(st.length, 'ok') }), vars({ res: '"1219"' }));
  },
});

// ---------- 11. 84 Largest Rectangle in Histogram ----------
addA2Z({
  n: 84, slug: 'largest-rectangle-in-histogram', title: 'Largest rectangle in a histogram', topic: T, diff: 'Hard',
  ask: 'Given bar heights of width 1, find the area of the largest rectangle inside the histogram.',
  input: 'heights = [2, 1, 5, 6, 2, 3]',
  idea: 'Keep a monotonic increasing stack of bar indices. When a shorter bar arrives, the popped bar’s rectangle stretches between its previous smaller index on the stack and the current index i.',
  time: 'O(n)', space: 'O(n)',
  code: `
def largestRectangleArea(heights):
    st = []
    best = 0
    n = len(heights)
    for i in range(n + 1):
        cur = heights[i] if i < n else 0
        while st and heights[st[-1]] > cur:
            h = heights[st.pop()]
            w = i if not st else i - st[-1] - 1
            best = max(best, h * w)
        st.append(i)
    return best`,
  java: `
int largestRectangleArea(int[] heights) { //@1
    Deque<Integer> st = new ArrayDeque<>(); //@2
    int best = 0; //@3
    int n = heights.length; //@4
    for (int i = 0; i <= n; i++) { //@5
        int cur = i < n ? heights[i] : 0; //@6
        while (!st.isEmpty() && heights[st.peek()] > cur) { //@7
            int h = heights[st.pop()]; //@8
            int w = st.isEmpty() ? i : i - st.peek() - 1; //@9
            best = Math.max(best, h * w); //@10
        }
        st.push(i); //@11
    }
    return best; //@12
}`,
  easy: [
    [4, 'Keep an increasing stack of bar indices still waiting for a shorter bar to their right.'],
    [7, 'Append a sentinel height 0 at i = n so every remaining bar gets closed and measured.'],
    [10, 'When popping height h, its width stretches from just after the new top to just before i.'],
  ],
  quiz: [
    { at: 5, q: 'Bar 3 (height 6) pops when i = 4 (height 2). Stack top is now 2. What is the width?', o: ['1', '2', '4'], a: 0, why: 'w = i - st[-1] - 1 = 4 - 2 - 1 = 1, so area is 6 × 1 = 6.' },
    { at: 6, q: 'Next, bar 2 (height 5) pops at i = 4. Stack top is now 1. What area does it form?', o: ['5', '10', '15'], a: 1, why: 'w = 4 - 1 - 1 = 2, and h × w = 5 × 2 = 10 — the winning rectangle.' },
  ],
  build: {
    in: () => [[2, 1, 5, 6, 2, 3]],
    lines: [
      [7, 'When must we close and measure the tallest bar on the stack?', 'Bars taller than cur are detected before popping.'],
      [9, 'How wide is the rectangle anchored at the popped bar?', 'Empty stack spans all the way from 0 to i.'],
      [10, 'Update the best area found so far.', 'Every bar is measured at its maximum possible width.'],
      [11, 'Push the current bar index so it can expand forward.', 'Stack stays strictly increasing in height.'],
    ],
    traps: [
      [7, 'while (!st.isEmpty() && heights[st.peek()] < cur)', 'while st and heights[st[-1]] < cur:', 'A taller bar can still extend rightward. Only a shorter bar cuts a rectangle off.'],
      [9, 'int w = st.isEmpty() ? i : i - st.peek();', 'w = i if not st else i - st[-1]', 'Subtract 1 because the blocking bar at st[-1] is outside the rectangle.'],
    ],
    view: { bars: ['heights'], hide: ['n'] },
  },
  want: '10',
  more: [
    [[[2, 4]], '4'],
    [[[4, 2, 0, 3, 2, 5]], '6'],
  ],
  run(t) {
    const heights = [2, 1, 5, 6, 2, 3], n = heights.length, st = [];
    let best = 0;
    t('Start', 'Increasing stack of bar indices. Sentinel height 0 at i = 6 flushes the rest.', 4, arr('heights', heights, { bars: true }), arr('stack (idx)', st), vars({ best }));
    for (let i = 0; i <= n; i++) {
      const cur = i < n ? heights[i] : 0;
      while (st.length && heights[st.at(-1)] > cur) {
        const idx = st.pop(), h = heights[idx];
        const l = st.length ? st.at(-1) + 1 : 0;
        const w = st.length ? i - st.at(-1) - 1 : i;
        const area = h * w;
        if (area > best) best = area;
        t(`Pop bar ${idx} (h=${h})`, `Spans [${l}..${i - 1}] (w=${w}) -> area ${h}×${w} = ${area}. best = ${best}.`, 10, arr('heights', heights, { bars: true, ptr: i < n ? { i } : {}, win: [l, i - 1], hi: { [idx]: area === best ? 'ok' : 'on' } }), arr('stack (idx)', st), vars({ h, w, area, best }));
      }
      st.push(i);
      if (i < n) t(`Push idx ${i} (h=${heights[i]})`, 'This bar waits to see how far right it can stretch.', 11, arr('heights', heights, { bars: true, ptr: { i }, hi: { [i]: 'on' } }), arr('stack (idx)', st, { hi: { [st.length - 1]: 'on' } }), vars({ best }));
    }
    t('Largest rectangle: 10', 'Bars 2 and 3 give height 5 × width 2 = 10.', 12, arr('heights', heights, { bars: true, win: [2, 3], hi: rng(2, 3, 'ok') }), vars({ best }));
  },
});

// ---------- 12. 85 Maximal Rectangle ----------
addA2Z({
  n: 85, slug: 'maximal-rectangle', title: 'Maximal Rectangles', topic: T, diff: 'Hard',
  ask: 'In a binary matrix of "0" and "1", find the area of the largest rectangle containing only "1"s.',
  input: '4 × 5 matrix of "0" and "1"',
  idea: 'Compress each row into a histogram heights[c] counting consecutive "1"s stacked above it, then run the Largest Rectangle in Histogram stack pass on every row.',
  time: 'O(rows × cols)', space: 'O(cols)',
  code: `
def maximalRectangle(matrix):
    cols = len(matrix[0])
    heights = [0] * cols
    best = 0
    for row in matrix:
        for c in range(cols):
            heights[c] = heights[c] + 1 if row[c] == "1" else 0
        st = []
        for i in range(cols + 1):
            cur = heights[i] if i < cols else 0
            while st and heights[st[-1]] > cur:
                h = heights[st.pop()]
                w = i if not st else i - st[-1] - 1
                best = max(best, h * w)
            st.append(i)
    return best`,
  java: `
int maximalRectangle(char[][] matrix) { //@1
    int cols = matrix[0].length; //@2
    int[] heights = new int[cols]; //@3
    int best = 0; //@4
    for (char[] row : matrix) { //@5
        for (int c = 0; c < cols; c++) //@6
            heights[c] = row[c] == '1' ? heights[c] + 1 : 0; //@7
        Deque<Integer> st = new ArrayDeque<>(); //@8
        for (int i = 0; i <= cols; i++) { //@9
            int cur = i < cols ? heights[i] : 0; //@10
            while (!st.isEmpty() && heights[st.peek()] > cur) { //@11
                int h = heights[st.pop()]; //@12
                int w = st.isEmpty() ? i : i - st.peek() - 1; //@13
                best = Math.max(best, h * w); //@14
            }
            st.push(i); //@15
        }
    }
    return best; //@16
}`,
  easy: [
    [4, 'Treat each row as the floor of a histogram of consecutive "1"s standing above it.'],
    [7, 'A "1" adds 1 to that column’s bar height; a "0" resets the bar to 0.'],
    [16, 'Run the histogram monotonic stack on each row and keep the largest area seen.'],
  ],
  quiz: [
    { at: 3, q: 'Row 2 is ["1","1","1","1","1"] on top of heights [2,0,2,1,1]. What are the new heights?', o: ['[3, 1, 3, 2, 2]', '[1, 1, 1, 1, 1]', '[2, 1, 2, 1, 1]'], a: 0, why: 'Every "1" extends its column height by 1, turning [2,0,2,1,1] into [3,1,3,2,2].' },
    { at: 4, q: 'In histogram [3, 1, 3, 2, 2], what is the largest rectangle area?', o: ['4', '5', '6'], a: 2, why: 'Columns 2, 3, 4 all have height at least 2: 2 × 3 = 6.' },
  ],
  build: {
    in: () => [[['1', '0', '1', '0', '0'], ['1', '0', '1', '1', '1'], ['1', '1', '1', '1', '1'], ['1', '0', '0', '1', '0']]],
    lines: [
      [7, 'How does column c’s bar height update on the new row?', 'heights becomes the exact histogram for the current row.'],
      [11, 'When does a stacked bar get capped and measured?', 'Shorter bars close taller rectangles to their left.'],
      [13, 'Compute the width spanned by the popped bar.', 'Empty stack stretches from column 0 to i.'],
      [14, 'Keep the largest area across all rows.', 'best remembers the winning rectangle in the whole matrix.'],
    ],
    traps: [
      [7, 'heights[c] = row[c] == \'1\' ? heights[c] + 1 : heights[c];', 'heights[c] = heights[c] + 1 if row[c] == "1" else heights[c]', 'A "0" breaks the vertical streak, so its height must reset to 0 rather than persist.'],
      [13, 'int w = st.isEmpty() ? i : i - st.peek() + 1;', 'w = i if not st else i - st[-1] + 1', 'Exclusive endpoints give width i - st[-1] - 1, not + 1.'],
    ],
    view: { grid: ['matrix'], bars: ['heights'], hide: ['cols'] },
  },
  want: '6',
  more: [
    [[[['0']]], '0'],
    [[[['1', '1'], ['1', '1']]], '4'],
    [[[['1', '0'], ['0', '1']]], '1'],
  ],
  run(t) {
    const m = [
      ['1', '0', '1', '0', '0'],
      ['1', '0', '1', '1', '1'],
      ['1', '1', '1', '1', '1'],
      ['1', '0', '0', '1', '0'],
    ];
    const rows = m.length, cols = m[0].length, ht = Array(cols).fill(0);
    let best = 0;
    const rowHi = (r, s) => Object.fromEntries(Array.from({ length: cols }, (_, c) => [`${r},${c}`, m[r][c] === '1' ? s : 'dim']));
    t('Start with zero heights', 'Scan row by row, building a histogram of consecutive "1"s.', 4, grid('matrix', m), arr('heights', ht, { bars: true }), vars({ best }));
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) ht[c] = m[r][c] === '1' ? ht[c] + 1 : 0;
      const st = []; let rowBest = 0, bL = 0, bR = 0;
      for (let i = 0; i <= cols; i++) {
        const cur = i < cols ? ht[i] : 0;
        while (st.length && ht[st.at(-1)] > cur) {
          const h = ht[st.pop()], l = st.length ? st.at(-1) + 1 : 0, w = st.length ? i - st.at(-1) - 1 : i;
          if (h * w > rowBest) { rowBest = h * w; bL = l; bR = i - 1; }
        }
        st.push(i);
      }
      if (rowBest > best) best = rowBest;
      t(`Row ${r}: heights [${ht.join(',')}]`, `Histogram pass finds row best = ${rowBest} across cols [${bL}..${bR}]. Overall best = ${best}.`, 14, grid('matrix', m, { hi: rowHi(r, 'on') }), arr('heights', ht, { bars: true, win: rowBest ? [bL, bR] : undefined, hi: rowBest ? rng(bL, bR, 'ok') : {} }), vars({ row: r, rowBest, best }));
    }
    const winHi = {};
    for (let r = 1; r <= 2; r++) for (let c = 2; c <= 4; c++) winHi[`${r},${c}`] = 'ok';
    t('Maximal rectangle: 6', 'Rows 1–2, columns 2–4 form a 2 × 3 block of all "1"s.', 16, grid('matrix', m, { hi: winHi }), vars({ best }));
  },
});

// ---------- 13. 239 Sliding Window Maximum ----------
addA2Z({
  n: 239, slug: 'sliding-window-maximum', title: 'Sliding Window maximum', topic: T, diff: 'Hard',
  ask: 'Return the maximum value inside every contiguous window of size k as it slides across nums.',
  input: 'nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3',
  idea: 'Maintain a monotonic decreasing deque of indices. Drop smaller values from the back, drop expired indices from the front, and the front always holds the window maximum.',
  time: 'O(n)', space: 'O(k)',
  code: `
def maxSlidingWindow(nums, k):
    dq = deque()
    ans = []
    for r in range(len(nums)):
        while dq and nums[dq[-1]] <= nums[r]:
            dq.pop()
        dq.append(r)
        if dq[0] <= r - k:
            dq.popleft()
        if r >= k - 1:
            ans.append(nums[dq[0]])
    return ans`,
  java: `
int[] maxSlidingWindow(int[] nums, int k) { //@1
    Deque<Integer> dq = new ArrayDeque<>(); //@2
    int[] ans = new int[nums.length - k + 1]; //@3
    int w = 0;
    for (int r = 0; r < nums.length; r++) { //@4
        while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[r]) //@5
            dq.pollLast(); //@6
        dq.addLast(r); //@7
        if (dq.peekFirst() <= r - k) //@8
            dq.pollFirst(); //@9
        if (r >= k - 1) //@10
            ans[w++] = nums[dq.peekFirst()]; //@11
    }
    return ans; //@12
}`,
  easy: [
    [3, 'Keep a decreasing deque of indices — the largest value inside the window always sits at the front.'],
    [7, 'Before pushing r, pop smaller-or-equal values from the back; they can never be the max again.'],
    [12, 'Pop the front if it slid out of the window (<= r − k). Once r >= k − 1, record nums[dq[0]].'],
  ],
  quiz: [
    { at: 2, q: 'Window reaches index 1 (value 3) while deque holds [0] (value 1). Why drop index 0?', o: ['It is already outside the window', '3 is newer AND larger, so 1 can never win again'], a: 1, why: 'Any future window containing index 0 also contains index 1, which beats it.' },
    { at: 5, q: 'At r = 4 (value 5), 5 clears [1, 2, 3] from the deque. What is the window max?', o: ['3', '5', '-1'], a: 1, why: 'dq becomes [4], so nums[dq[0]] = 5 is the maximum for window [2..4].' },
  ],
  build: {
    in: () => [[1, 3, -1, -3, 5, 3, 6, 7], 3],
    lines: [
      [5, 'Which indices at the back can never beat nums[r]?', 'Smaller back elements are identified before removal.'],
      [6, 'Remove the beaten index from the back of dq.', 'dq stays strictly decreasing in value from front to back.'],
      [9, 'Drop the front index once it falls outside the window.', 'dq[0] is guaranteed to lie inside [r − k + 1 .. r].'],
      [11, 'Record the current window maximum.', 'Every full window writes its max into ans.'],
    ],
    traps: [
      [5, 'while (!dq.isEmpty() && nums[dq.peekLast()] >= nums[r])', 'while dq and nums[dq[-1]] >= nums[r]:', 'Popping larger elements tracks the window MINIMUM instead of the maximum.'],
      [9, 'dq.pollLast();', 'dq.pop()', 'The oldest expired index sits at the front (dq[0]), so popping the back drops the wrong element.'],
    ],
    view: { bars: ['nums'], win: ['nums', (v) => [v.r - v.k + 1, v.r]] },
  },
  want: '[3, 3, 5, 5, 6, 7]',
  more: [
    [[[1], 1], '[1]'],
    [[[9, 8, 7, 6], 2], '[9, 8, 7]'],
  ],
  run(t) {
    const a = [1, 3, -1, -3, 5, 3, 6, 7], k = 3, dq = [], ans = [];
    t('Start', 'Decreasing deque of indices. Front dq[0] is always the current window max.', 3, arr('nums', a, { bars: true }), arr('deque (idx)', dq), arr('ans', ans));
    for (let r = 0; r < a.length; r++) {
      while (dq.length && a[dq.at(-1)] <= a[r]) dq.pop();
      dq.push(r);
      let note = `Push idx ${r} (${a[r]}).`;
      if (dq[0] <= r - k) { const old = dq.shift(); note += ` Drop expired idx ${old}.`; }
      if (r >= k - 1) { ans.push(a[dq[0]]); note += ` Window max = ${a[dq[0]]}.`; }
      const l = Math.max(0, r - k + 1);
      t(`r = ${r}, nums[r] = ${a[r]}`, note, r >= k - 1 ? 11 : 7, arr('nums', a, { bars: true, win: [l, r], ptr: { r }, hi: { [dq[0]]: 'ok', [r]: r === dq[0] ? 'ok' : 'on' } }), arr('deque (idx)', dq, { hi: { 0: 'ok' } }), arr('ans', ans));
    }
    t('Done -> [3, 3, 5, 5, 6, 7]', 'Each index enters and leaves the deque at most once: O(n) total.', 12, arr('nums', a, { bars: true }), arr('ans', ans, { hi: all(ans.length, 'ok') }));
  },
});

// ---------- 14. 146 LRU Cache ----------
addA2Z({
  n: 146, slug: 'lru-cache', title: 'LRU cache (IMPORTANT)', topic: T, diff: 'Medium',
  ask: 'Design an LRU cache supporting get(key) and put(key, value) in O(1) time. Evict the least recently used key when full.',
  input: 'cap = 2: put(1,1), put(2,2), get(1), put(3,3), get(2), put(4,4), get(1), get(3), get(4)',
  idea: 'Use an insertion-ordered map (LinkedHashMap in Java, dict in Python). Touching a key removes and re-inserts it at the back; the oldest key always sits at the front.',
  time: 'O(1) per operation', space: 'O(cap)',
  code: `
class LRUCache:
    def __init__(self):
        self.cap = 0
        self.cache = {}
    def setup(self, capacity):
        self.cap = capacity
        self.cache = {}
    def get(self, key):
        if key not in self.cache:
            return -1
        val = self.cache.pop(key)
        self.cache[key] = val
        return val
    def put(self, key, value):
        if key in self.cache:
            self.cache.pop(key)
        elif len(self.cache) == self.cap:
            old = self.cache.keys()[0]
            self.cache.pop(old)
        self.cache[key] = value`,
  java: `
class LRUCache { //@1
    int cap; //@2,3
    LinkedHashMap<Integer, Integer> cache = new LinkedHashMap<>(); //@4
    void setup(int capacity) { //@5
        this.cap = capacity; //@6
        this.cache.clear(); //@7
    }
    int get(int key) { //@8
        if (!cache.containsKey(key)) //@9
            return -1; //@10
        int val = cache.remove(key); //@11
        cache.put(key, val); //@12
        return val; //@13
    }
    void put(int key, int value) { //@14
        if (cache.containsKey(key)) //@15
            cache.remove(key); //@16
        else if (cache.size() == cap) { //@17
            int old = cache.keySet().iterator().next(); //@18
            cache.remove(old); //@19
        }
        cache.put(key, value); //@20
    }
}`,
  easy: [
    [4, 'Store entries in an ordered map from oldest (front) to most recently used (back).'],
    [13, 'On get, pop and re-insert the key at the back so it becomes the newest entry.'],
    [20, 'On put, remove an existing key or evict the front key if full, then insert at the back.'],
  ],
  quiz: [
    { at: 4, q: 'Cache holds [1:1, 2:2] with cap=2. We call get(1). Which key is now oldest?', o: ['Key 1', 'Key 2'], a: 1, why: 'get(1) refreshes key 1 to the back ([2:2, 1:1]), leaving key 2 as the least recently used.' },
    { at: 5, q: 'Next put(3,3) runs on [2:2, 1:1]. Which key gets evicted?', o: ['Key 1', 'Key 2'], a: 1, why: 'Key 2 sits at the front (oldest), so it is evicted to make room for 3:3.' },
  ],
  build: {
    calls: [['setup', 2], ['put', 1, 1], ['put', 2, 2], ['get', 1], ['put', 3, 3], ['get', 2], ['put', 4, 4], ['get', 1], ['get', 3], ['get', 4]],
    quiet: ['setup', 'put'],
    lines: [
      [11, 'Refresh key on get: pull it out first.', 'val is pulled out so it can move to the most-recent end.'],
      [12, 'Re-insert key at the back as most recently used.', 'Reading a key now saves it from eviction.'],
      [18, 'When full, which key is least recently used?', 'old identifies the front (oldest) entry.'],
      [19, 'Evict that oldest key before inserting the new one.', 'Cache never exceeds capacity.'],
    ],
    traps: [
      [12, 'cache.put(key, -1);', 'self.cache[key] = -1', 'Putting -1 overwrites the saved value instead of refreshing val to the back.'],
      [18, 'int old = lastKey(cache);', 'old = self.cache.keys()[-1]', 'The last key is the MOST recently used; we must evict keys()[0], the oldest.'],
    ],
  },
  want: '[1, -1, -1, 3, 4]',
  more: [
    [[['setup', 2], ['put', 1, 1], ['put', 2, 2], ['put', 1, 10], ['put', 3, 3], ['get', 1], ['get', 2]], '[10, -1]'],
    [[['setup', 2], ['put', 1, 1], ['get', 1], ['get', 1]], '[1, 1]'],
    [[['setup', 1], ['put', 1, 1], ['put', 2, 2], ['get', 1], ['get', 2]], '[-1, 2]'],
  ],
  run(t) {
    const order = [], val = {}, show = (hi = {}) => map('LRU -> MRU', order.map((k) => [k, val[k]]), { hi });
    t('Empty cache (cap = 2)', 'Entries sit left-to-right from oldest (LRU) to newest (MRU).', 7, show(), vars({ cap: 2 }));
    order.push(1); val[1] = 1;
    t('put(1, 1)', 'Insert 1:1 at the back.', 20, show({ 1: 'ok' }), vars({ cap: 2 }));
    order.push(2); val[2] = 2;
    t('put(2, 2)', 'Insert 2:2 at the back. Cache is now full.', 20, show({ 2: 'ok' }), vars({ cap: 2 }));
    order.splice(order.indexOf(1), 1); order.push(1);
    t('get(1) -> 1', 'Key 1 is refreshed to the MRU back. Key 2 becomes the oldest!', 12, show({ 1: 'ok', 2: 'on' }), vars({ returned: 1 }));
    order.shift(); delete val[2]; order.push(3); val[3] = 3;
    t('put(3, 3): evict 2', 'Full! Evict front key 2 (LRU), then insert 3:3 at the back.', 19, show({ 3: 'ok' }), vars({ evicted: 2 }));
    t('get(2) -> -1', 'Key 2 was evicted, so get(2) misses and returns -1.', 10, show(), vars({ returned: -1 }));
    order.shift(); delete val[1]; order.push(4); val[4] = 4;
    t('put(4, 4): evict 1', 'Full! Evict front key 1 (LRU), then insert 4:4 at the back.', 19, show({ 4: 'ok' }), vars({ evicted: 1 }));
    t('get(1) -> -1, get(3) -> 3, get(4) -> 4', '1 misses; 3 and 4 hit. Final output: [1, -1, -1, 3, 4].', 13, show({ 3: 'ok', 4: 'ok' }), vars({ out: '[1, -1, -1, 3, 4]' }));
  },
});

// ---------- 15. 460 LFU Cache ----------
addA2Z({
  n: 460, slug: 'lfu-cache', title: 'LFU cache', topic: T, diff: 'Hard',
  ask: 'Design an LFU cache supporting get(key) and put(key, value) in O(1) time. Evict the least frequently used key, breaking ties by LRU.',
  input: 'cap = 2: put(1,1), put(2,2), get(1), put(3,3), get(2), get(3), put(4,4), get(1), get(3), get(4)',
  idea: 'Group keys by frequency in insertion-ordered maps so LRU ties break automatically. Track minf so eviction always finds the lowest non-empty group in O(1).',
  time: 'O(1) per operation', space: 'O(cap)',
  code: `
class LFUCache:
    def __init__(self):
        self.cap = 0
        self.minf = 0
        self.vals = {}
        self.freq = {}
        self.groups = {}
    def setup(self, capacity):
        self.cap = capacity
        self.minf = 0
        self.vals = {}
        self.freq = {}
        self.groups = {}
    def touch(self, key):
        f = self.freq[key]
        self.groups[f].pop(key)
        if not self.groups[f] and self.minf == f:
            self.minf += 1
        self.freq[key] = f + 1
        if f + 1 not in self.groups:
            self.groups[f + 1] = {}
        self.groups[f + 1][key] = True
    def get(self, key):
        if key not in self.vals:
            return -1
        self.touch(key)
        return self.vals[key]
    def put(self, key, value):
        if self.cap == 0:
            return
        if key in self.vals:
            self.vals[key] = value
            self.touch(key)
            return
        if len(self.vals) == self.cap:
            old = self.groups[self.minf].keys()[0]
            self.groups[self.minf].pop(old)
            self.vals.pop(old)
            self.freq.pop(old)
        self.vals[key] = value
        self.freq[key] = 1
        if 1 not in self.groups:
            self.groups[1] = {}
        self.groups[1][key] = True
        self.minf = 1`,
  java: `
class LFUCache { //@1
    int cap, minf; //@2,3,4
    Map<Integer, Integer> val = new HashMap<>(); //@5
    Map<Integer, Integer> freq = new HashMap<>(); //@6
    Map<Integer, LinkedHashSet<Integer>> groups = new HashMap<>(); //@7
    void setup(int capacity) { //@8
        cap = capacity; minf = 0; //@9,10
        val.clear(); freq.clear(); groups.clear(); //@11,12,13
    }
    void touch(int key) { //@14
        int f = freq.get(key); //@15
        groups.get(f).remove(key); //@16
        if (groups.get(f).isEmpty() && minf == f) //@17
            minf++; //@18
        freq.put(key, f + 1); //@19
        groups.computeIfAbsent(f + 1, k -> new LinkedHashSet<>()).add(key); //@20,21,22
    }
    int get(int key) { //@23
        if (!val.containsKey(key)) return -1; //@24,25
        touch(key); //@26
        return val.get(key); //@27
    }
    void put(int key, int value) { //@28
        if (cap == 0) return; //@29,30
        if (val.containsKey(key)) { //@31
            val.put(key, value); touch(key); return; //@32,33,34
        }
        if (val.size() == cap) { //@35
            int old = groups.get(minf).iterator().next(); //@36
            groups.get(minf).remove(old); //@37
            val.remove(old); //@38
            freq.remove(old); //@39
        }
        val.put(key, value); //@40
        freq.put(key, 1); //@41
        groups.computeIfAbsent(1, k -> new LinkedHashSet<>()).add(key); //@42,43,44
        minf = 1; //@45
    }
}`,
  easy: [
    [7, 'Track value, frequency, and an ordered bucket of keys for each frequency level.'],
    [22, 'touch(key) moves a key up from bucket f to bucket f + 1, bumping minf if bucket f emptied.'],
    [45, 'When full, evict the oldest key in bucket minf; every brand-new key starts in bucket 1 with minf = 1.'],
  ],
  quiz: [
    { at: 4, q: 'Bucket 1 has [2], Bucket 2 has [1], minf = 1. put(3, 3) runs. Who gets evicted?', o: ['Key 1 (freq 2)', 'Key 2 (freq 1)'], a: 1, why: 'Evict from bucket minf = 1, so key 2 leaves and 3 joins bucket 1.' },
    { at: 6, q: 'Now bucket 2 has [1, 3] (1 older than 3) and minf = 2. put(4, 4) runs. Who leaves?', o: ['Key 1 (LRU in freq 2)', 'Key 3 (MRU in freq 2)'], a: 0, why: 'Both share freq 2, so the ordered bucket breaks the tie by evicting the oldest key: 1.' },
  ],
  build: {
    calls: [['setup', 2], ['put', 1, 1], ['put', 2, 2], ['get', 1], ['put', 3, 3], ['get', 2], ['get', 3], ['put', 4, 4], ['get', 1], ['get', 3], ['get', 4]],
    quiet: ['setup', 'put'],
    lines: [
      [17, 'When must the minimum frequency minf advance?', 'Empty buckets only bump minf if they were the lowest bucket.'],
      [18, 'Advance minf to the next frequency level.', 'minf stays pointed at the lowest occupied bucket.'],
      [36, 'When full, pick the eviction victim from bucket minf.', 'old is the LRU key in the lowest-frequency bucket.'],
      [45, 'A brand-new key enters at frequency 1. Update minf.', 'minf resets to 1 whenever a new key is inserted.'],
    ],
    traps: [
      [17, 'if (groups.get(f).isEmpty())', 'if not self.groups[f]:', 'Emptying a HIGHER bucket must not bump minf, or eviction looks in the wrong bucket.'],
      [45, 'minf = 0;', 'self.minf = 0', 'A brand-new key enters bucket 1, so setting minf = 0 points eviction at an empty bucket.'],
    ],
    view: { hide: ['groups', 'vals'] },
  },
  want: '[1, -1, 3, -1, 3, 4]',
  more: [
    [[['setup', 2], ['put', 1, 1], ['put', 2, 2], ['get', 2], ['get', 2], ['get', 2], ['get', 1], ['put', 3, 3], ['get', 1], ['get', 2], ['get', 3]], '[2, 2, 2, 1, -1, 2, 3]'],
    [[['setup', 0], ['put', 0, 0], ['get', 0]], '[-1]'],
  ],
  run(t) {
    const groups = { 1: [], 2: [] }, freq = {}, val = {};
    let minf = 0;
    const view = () => [map('freq=1 (LRU→MRU)', groups[1].map((k) => [k, val[k]])), map('freq=2 (LRU→MRU)', groups[2].map((k) => [k, val[k]])), vars({ minf })];
    t('Empty LFU cache (cap = 2)', 'Each frequency bucket keeps keys in LRU-to-MRU order.', 13, ...view());
    val[1] = 1; freq[1] = 1; groups[1].push(1);
    val[2] = 2; freq[2] = 1; groups[1].push(2);
    minf = 1;
    t('put(1,1), put(2,2)', 'Both start in bucket freq=1. 1 is older than 2; minf = 1.', 45, ...view());
    groups[1].splice(groups[1].indexOf(1), 1); freq[1] = 2; groups[2].push(1);
    t('get(1) -> 1', 'Key 1 moves up to bucket freq=2. Bucket 1 still holds [2], so minf stays 1.', 22, ...view());
    groups[1].shift(); delete val[2]; delete freq[2];
    val[3] = 3; freq[3] = 1; groups[1].push(3); minf = 1;
    t('put(3,3): evict 2', 'Full! Evict oldest in bucket minf=1 (key 2). Insert 3 into freq=1.', 37, ...view());
    groups[1].splice(groups[1].indexOf(3), 1); freq[3] = 2; groups[2].push(3); minf = 2;
    t('get(2) -> -1, get(3) -> 3', '2 missed. 3 moves to freq=2; bucket 1 is empty so minf bumps to 2!', 18, ...view());
    groups[2].shift(); delete val[1]; delete freq[1];
    val[4] = 4; freq[4] = 1; groups[1].push(4); minf = 1;
    t('put(4,4): evict 1 (LRU tie-break)', 'Bucket minf=2 has [1, 3]. Key 1 is older, so evict 1 and insert 4 into freq=1.', 37, ...view());
    t('get(1)->-1, get(3)->3, get(4)->4', 'Final output: [1, -1, 3, -1, 3, 4]. All operations ran in O(1)!', 27, ...view());
  },
});
