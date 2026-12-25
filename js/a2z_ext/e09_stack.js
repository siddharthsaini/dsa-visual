// Striver A2Z Step 9 (non-LeetCode): Stack and Queues (13 entries, a79..a91).
import { addExt } from './reg.js';
import { arr, vars, map, grid, list, all, rng } from '../trace.js';

const T = 'Step 9 : Stack and Queues [Learning, Pre-In-Post-fix, Monotonic Stack, Implementation]';
const C = String.raw;

// ---------- a79: Implement Stack using Arrays ----------
addExt({
  n: 'a79', slug: 'implement-stack-using-arrays', title: 'Implement Stack using Arrays', topic: T, diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/implement-stack-using-arrays',
  ask: 'Design a fixed-capacity LIFO stack (`push`, `pop`, `top`, `isEmpty`) backed by a plain array and a `idx` pointer.',
  input: 'cap = 3: push(10), push(20), top(), pop(), pop(), pop(), isEmpty()',
  idea: 'Store elements in `arr[0..idx]` with `idx = -1` when empty. Increment `idx` before writing on push, and read `arr[idx]` before decrementing on pop.',
  time: 'O(1) per operation', space: 'O(cap)',
  code: `
class ArrayStack:
    def __init__(self):
        self.arr = []
        self.idx = -1
    def setup(self, cap):
        self.arr = [0] * cap
        self.idx = -1
    def push(self, x):
        if self.idx == len(self.arr) - 1:
            return
        self.idx += 1
        self.arr[self.idx] = x
    def pop(self):
        if self.idx == -1:
            return -1
        val = self.arr[self.idx]
        self.idx -= 1
        return val
    def top(self):
        if self.idx == -1:
            return -1
        return self.arr[self.idx]
    def isEmpty(self):
        return self.idx == -1`,
  cpp: C`
class ArrayStack { //@1
    vector<int> arr; //@2,3
    int idx; //@4
public:
    ArrayStack() : idx(-1) {} //@2,4
    void setup(int cap) { //@5
        arr.assign(cap, 0); //@6
        idx = -1; //@7
    }
    void push(int x) { //@8
        if (idx == (int)arr.size() - 1) //@9
            return; //@10
        idx++; //@11
        arr[idx] = x; //@12
    }
    int pop() { //@13
        if (idx == -1) //@14
            return -1; //@15
        int val = arr[idx]; //@16
        idx--; //@17
        return val; //@18
    }
    int top() { //@19
        if (idx == -1) //@20
            return -1; //@21
        return arr[idx]; //@22
    }
    bool isEmpty() { //@23
        return idx == -1; //@24
    }
};`,
  cppTraps: [
    'if (idx == (int)arr.size())',
    'idx--;',
  ],
  java: `
class ArrayStack { //@1
    int[] arr = new int[0]; //@2,3
    int idx = -1; //@4
    void setup(int cap) { //@5
        arr = new int[cap]; //@6
        idx = -1; //@7
    }
    void push(int x) { //@8
        if (idx == arr.length - 1) //@9
            return; //@10
        idx++; //@11
        arr[idx] = x; //@12
    }
    int pop() { //@13
        if (idx == -1) //@14
            return -1; //@15
        int val = arr[idx]; //@16
        idx--; //@17
        return val; //@18
    }
    int top() { //@19
        if (idx == -1) //@20
            return -1; //@21
        return arr[idx]; //@22
    }
    boolean isEmpty() { //@23
        return idx == -1; //@24
    }
}`,
  easy: [
    [4, 'Start with `idx = -1`, meaning no slot in the array is occupied yet.'],
    [12, 'Before writing a new value, check the array is not full, bump `idx`, and write at `arr[idx]`.'],
    [18, 'On pop, guard against underflow (`idx == -1`), grab `arr[idx]`, step `idx` down, and return the value.'],
    [24, 'The stack is empty exactly when `idx` has returned to `-1`.'],
  ],
  quiz: [
    { at: 2, q: 'Array has capacity 3 (indices 0, 1, 2). When is the stack full?', o: ['idx == 2 (len - 1)', 'idx == 3 (len)', 'idx == 0'], a: 0, why: 'The last valid index in a length-3 array is 2, so pushing again would go out of bounds.' },
    { at: 5, q: 'After popping 20 from [10, 20], why do we not need to erase slot 1?', o: ['Because pop frees the array', 'Because idx moved to 0, so slot 1 is outside the active stack and will be overwritten on the next push'], a: 1, why: 'Only indices 0..idx belong to the stack.' },
  ],
  build: {
    calls: [['setup', 3], ['push', 10], ['push', 20], ['top'], ['pop'], ['pop'], ['pop'], ['isEmpty']],
    quiet: ['setup', 'push'],
    lines: [
      [9, 'When is the fixed array completely full?', 'Overflow is guarded; push still needs to move `idx` up.'],
      [11, 'Advance the top pointer before storing `x`.', '`idx` advances to the next free slot, but `x` is not written yet.'],
      [12, 'Write the new value at the top slot.', 'Push now saves `x` cleanly at `arr[idx]`.'],
      [16, 'Save the current top before shrinking the stack.', '`pop` reads the value, and now needs to step `idx` back.'],
      [17, 'Move `idx` down by one after reading.', 'The stack now shrinks correctly on every pop.'],
    ],
    traps: [
      [9, 'if (idx == arr.length)', 'if self.idx == len(self.arr):', 'When `idx == len - 1`, the array is already full; allowing one more push writes out of bounds.'],
      [17, 'idx++;', 'self.idx += 1', 'Stepping `idx` up on pop moves toward uninitialized or out-of-bounds slots instead of removing the top item.'],
    ],
  },
  want: '[20, 20, 10, -1, True]',
  more: [
    [[['setup', 2], ['push', 5], ['push', 8], ['push', 99], ['top'], ['pop'], ['isEmpty']], '[8, 8, False]'],
  ],
  run(t) {
    const a = ['_', '_', '_'];
    let idx = -1;
    t('Empty stack (cap = 3)', 'idx starts at -1 to show there is no element yet.', 7, arr('arr', a), vars({ idx, cap: 3 }));
    idx = 0; a[0] = 10;
    t('push(10)', 'Increment idx to 0 and write 10 into arr[0].', 12, arr('arr', a, { ptr: { idx }, hi: { 0: 'ok' } }), vars({ idx, op: 'push(10)' }));
    idx = 1; a[1] = 20;
    t('push(20)', 'Increment idx to 1 and write 20 into arr[1].', 12, arr('arr', a, { ptr: { idx }, hi: { 1: 'ok' } }), vars({ idx, op: 'push(20)' }));
    t('top() -> 20', 'Read arr[idx] without changing idx.', 22, arr('arr', a, { ptr: { idx }, hi: { 1: 'on' } }), vars({ idx, top: 20 }));
    idx = 0;
    t('pop() -> 20', 'Read arr[1] = 20, then decrement idx to 0. Slot 1 is now ignored.', 18, arr('arr', a, { ptr: { idx }, hi: { 0: 'ok', 1: 'dim' } }), vars({ idx, popped: 20 }));
    idx = -1;
    t('pop() -> 10', 'Read arr[0] = 10, then decrement idx to -1.', 18, arr('arr', a, { hi: { 0: 'dim', 1: 'dim' } }), vars({ idx, popped: 10 }));
    t('pop() -> -1 (underflow)', 'idx is -1, so pop safely returns -1.', 15, arr('arr', a, { hi: all(3, 'dim') }), vars({ idx, popped: -1 }));
    t('isEmpty() -> True', 'idx == -1 confirms the stack is empty.', 24, arr('arr', a, { hi: all(3, 'dim') }), vars({ idx, empty: 'True' }));
  },
});

// ---------- a80: Implement Queue using Arrays ----------
addExt({
  n: 'a80', slug: 'implement-queue-using-arrays', title: 'Implement Queue using Arrays', topic: T, diff: 'Basic',
  url: 'https://takeuforward.org/practice/dsa/implement-queue-using-arrays',
  ask: 'Design a fixed-capacity FIFO circular queue (`push`, `pop`, `front`, `isEmpty`) backed by an array.',
  input: 'cap = 3: push(10), push(20), pop(), push(30), push(40), front(), pop(), pop()',
  idea: 'Use `start` and `end` pointers that wrap around with `% cap`, plus `count` to tell full (`count == cap`) from empty (`count == 0`).',
  time: 'O(1) per operation', space: 'O(cap)',
  code: `
class ArrayQueue:
    def __init__(self):
        self.arr = []
        self.start = 0
        self.end = 0
        self.count = 0
    def setup(self, cap):
        self.arr = [0] * cap
        self.start = 0
        self.end = 0
        self.count = 0
    def push(self, x):
        if self.count == len(self.arr):
            return
        self.arr[self.end] = x
        self.end = (self.end + 1) % len(self.arr)
        self.count += 1
    def pop(self):
        if self.count == 0:
            return -1
        val = self.arr[self.start]
        self.start = (self.start + 1) % len(self.arr)
        self.count -= 1
        return val
    def front(self):
        if self.count == 0:
            return -1
        return self.arr[self.start]
    def isEmpty(self):
        return self.count == 0`,
  cpp: C`
class ArrayQueue { //@1
    vector<int> arr; //@2,3
    int start, end, count; //@4,5,6
public:
    ArrayQueue() : start(0), end(0), count(0) {} //@2,4,5,6
    void setup(int cap) { //@7
        arr.assign(cap, 0); //@8
        start = 0; //@9
        end = 0; //@10
        count = 0; //@11
    }
    void push(int x) { //@12
        if (count == (int)arr.size()) //@13
            return; //@14
        arr[end] = x; //@15
        end = (end + 1) % arr.size(); //@16
        count++; //@17
    }
    int pop() { //@18
        if (count == 0) //@19
            return -1; //@20
        int val = arr[start]; //@21
        start = (start + 1) % arr.size(); //@22
        count--; //@23
        return val; //@24
    }
    int front() { //@25
        if (count == 0) //@26
            return -1; //@27
        return arr[start]; //@28
    }
    bool isEmpty() { //@29
        return count == 0; //@30
    }
};`,
  cppTraps: [
    'end = end + 1;',
    'if (count == (int)arr.size() - 1)',
  ],
  java: `
class ArrayQueue { //@1
    int[] arr = new int[0]; //@2,3
    int start = 0; //@4
    int end = 0; //@5
    int count = 0; //@6
    void setup(int cap) { //@7
        arr = new int[cap]; //@8
        start = 0; //@9
        end = 0; //@10
        count = 0; //@11
    }
    void push(int x) { //@12
        if (count == arr.length) //@13
            return; //@14
        arr[end] = x; //@15
        end = (end + 1) % arr.length; //@16
        count++; //@17
    }
    int pop() { //@18
        if (count == 0) //@19
            return -1; //@20
        int val = arr[start]; //@21
        start = (start + 1) % arr.length; //@22
        count--; //@23
        return val; //@24
    }
    int front() { //@25
        if (count == 0) //@26
            return -1; //@27
        return arr[start]; //@28
    }
    boolean isEmpty() { //@29
        return count == 0; //@30
    }
}`,
  easy: [
    [6, 'Track `start` (front), `end` (next write slot), and `count` (how many live items are in the queue).'],
    [16, 'Write at `end`, then wrap `end` around with `% len(arr)` so freed slots at the front get reused.'],
    [22, 'Pop reads `arr[start]`, wraps `start` forward with `% len(arr)`, and decrements `count`.'],
    [30, 'Keeping `count` avoids any confusion when `start == end`, which happens for both empty and full.'],
  ],
  quiz: [
    { at: 4, q: 'After popping 10 from [10, 20, _], why do we wrap end using % 3 when pushing 40?', o: ['To overwrite 20', 'To reuse the freed slot at index 0 in O(1)', 'To sort the queue'], a: 1, why: 'Without wrapping, end would walk past index 2 even though index 0 is empty.' },
    { at: 5, q: 'When start == end, how do we know if the circular queue is empty or full?', o: ['Check count (0 means empty, cap means full)', 'Check if arr[0] == 0', 'You cannot tell'], a: 0, why: 'Tracking count cleanly distinguishes empty from full in O(1).' },
  ],
  build: {
    calls: [['setup', 3], ['push', 10], ['push', 20], ['pop'], ['push', 30], ['push', 40], ['front'], ['pop'], ['pop']],
    quiet: ['setup', 'push'],
    lines: [
      [13, 'Check whether all slots in the circular array are occupied.', 'Overflow is guarded; push still needs to write `x`.'],
      [15, 'Store `x` at the current `end` slot before advancing.', 'Push writes `x` at `end`, and now needs to wrap `end`.'],
      [16, 'Advance `end` and wrap around when it reaches the array length.', 'Push now reuses freed slots at index 0.'],
      [21, 'Read the front item at `start` before advancing.', 'Pop reads the oldest item; now wrap `start` forward.'],
      [22, 'Advance `start` with wraparound after reading the front item.', 'Pop now moves cleanly around the circular buffer.'],
    ],
    traps: [
      [16, 'end = end + 1;', 'self.end = self.end + 1', 'Without `% len(self.arr)`, pushing 40 after a wraparound runs past the end of the array instead of reusing slot 0.'],
      [13, 'if (count == arr.length)', 'if self.count == len(self.arr) - 1:', 'Stopping at `cap - 1` wastes one slot and silently drops 40 even though the queue only holds 2 of 3 items.'],
    ],
  },
  want: '[10, 20, 20, 30]',
  more: [
    [[['setup', 2], ['push', 1], ['push', 2], ['push', 99], ['pop'], ['push', 3], ['pop'], ['pop'], ['isEmpty']], '[1, 2, 3, True]'],
  ],
  run(t) {
    const a = ['_', '_', '_'];
    let start = 0, end = 0, count = 0;
    t('Empty circular queue (cap = 3)', 'start and end both sit at 0; count = 0 tells us it is empty.', 11, arr('arr', a, { ptr: { start, end } }), vars({ start, end, count }));
    a[0] = 10; end = 1; count = 1;
    t('push(10)', 'Write 10 at end = 0, advance end to 1, count becomes 1.', 16, arr('arr', a, { ptr: { start, end }, hi: { 0: 'ok' } }), vars({ start, end, count }));
    a[1] = 20; end = 2; count = 2;
    t('push(20)', 'Write 20 at end = 1, advance end to 2, count becomes 2.', 16, arr('arr', a, { ptr: { start, end }, hi: { 0: 'ok', 1: 'ok' } }), vars({ start, end, count }));
    start = 1; count = 1;
    t('pop() -> 10', 'Read arr[0] = 10, move start to 1, count becomes 1. Slot 0 is now free to reuse.', 22, arr('arr', a, { ptr: { start, end }, hi: { 0: 'dim', 1: 'ok' } }), vars({ start, end, count, popped: 10 }));
    a[2] = 30; end = 0; count = 2;
    t('push(30) — wrap end', 'Write 30 at index 2. (2 + 1) % 3 wraps end back to 0!', 16, arr('arr', a, { ptr: { start, end }, hi: { 0: 'dim', 1: 'ok', 2: 'ok' } }), vars({ start, end, count }));
    a[0] = 40; end = 1; count = 3;
    t('push(40) — reuse slot 0', 'Write 40 at wrapped index 0. Now start == end == 1, and count == 3 means FULL.', 16, arr('arr', a, { ptr: { start, end }, hi: all(3, 'ok') }), vars({ start, end, count }));
    t('front() -> 20', 'arr[start] = arr[1] = 20 is the oldest item in the queue.', 28, arr('arr', a, { ptr: { start, end }, hi: { 1: 'on' } }), vars({ start, end, count, front: 20 }));
    start = 2; count = 2;
    t('pop() -> 20', 'Remove 20 and advance start to 2. Next up is 30, then wrapped 40.', 22, arr('arr', a, { ptr: { start, end }, hi: { 0: 'ok', 1: 'dim', 2: 'ok' } }), vars({ start, end, count, popped: 20 }));
  },
});

// ---------- a81: Implement Stack using Linked List ----------
addExt({
  n: 'a81', slug: 'implement-stack-using-linked-list', title: 'Implement stack using Linkedlist', topic: T, diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/implement-stack-using-linkedlist',
  ask: 'Build an unbounded LIFO stack (`push`, `pop`, `top`, `isEmpty`) using a singly linked list.',
  input: 'push(10), push(20), push(30), top(), pop(), pop(), isEmpty()',
  idea: 'Treat the linked list head as the stack top. Pushing inserts a new node before `head`; popping removes `head` and shifts to `head.next`.',
  time: 'O(1) per operation', space: 'O(n)',
  code: `
class LinkedStack:
    def __init__(self):
        self.head = None
        self.size = 0
    def push(self, x):
        node = Node()
        node.val = x
        node.next = self.head
        self.head = node
        self.size += 1
    def pop(self):
        if self.head is None:
            return -1
        val = self.head.val
        self.head = self.head.next
        self.size -= 1
        return val
    def top(self):
        if self.head is None:
            return -1
        return self.head.val
    def isEmpty(self):
        return self.size == 0

class Node:
    def __init__(self):
        self.val = 0
        self.next = None`,
  cpp: C`
class LinkedStack { //@1
    struct Node { //@25
        int val; //@27
        Node* next; //@28
        Node(int v, Node* n) : val(v), next(n) {} //@26,27,28
    };
    Node* head = nullptr; //@2,3
    int size = 0; //@4
public:
    void push(int x) { //@5
        Node* node = new Node(x, head); //@6,7,8
        head = node; //@9
        size++; //@10
    }
    int pop() { //@11
        if (!head) //@12
            return -1; //@13
        int val = head->val; //@14
        Node* tmp = head;
        head = head->next; //@15
        delete tmp;
        size--; //@16
        return val; //@17
    }
    int top() { //@18
        if (!head) //@19
            return -1; //@20
        return head->val; //@21
    }
    bool isEmpty() { //@22
        return size == 0; //@23
    }
};`,
  cppTraps: [
    'node->next = nullptr;',
    'return head->next->val;',
  ],
  java: `
class LinkedStack { //@1
    class Node { //@25
        int val; //@27
        Node next; //@28
        Node(int v, Node n) { val = v; next = n; } //@26,27,28
    }
    Node head = null; //@2,3
    int size = 0; //@4
    void push(int x) { //@5
        Node node = new Node(x, head); //@6,7,8
        head = node; //@9
        size++; //@10
    }
    int pop() { //@11
        if (head == null) //@12
            return -1; //@13
        int val = head.val; //@14
        head = head.next; //@15
        size--; //@16
        return val; //@17
    }
    int top() { //@18
        if (head == null) //@19
            return -1; //@20
        return head.val; //@21
    }
    boolean isEmpty() { //@22
        return size == 0; //@23
    }
}`,
  easy: [
    [3, 'Keep `head` pointing to the top element of the stack, starting at `None`.'],
    [9, 'To push, point the new node at the old `head`, then move `head` to the new node.'],
    [15, 'To pop, save `head.val`, advance `head` to `head.next`, and return the saved value.'],
    [23, 'No fixed capacity is needed — the stack grows and shrinks node by node in O(1).'],
  ],
  quiz: [
    { at: 2, q: 'Why do we push and pop at the head instead of the tail of a singly linked list?', o: ['Because popping at the tail needs O(n) to find the previous node', 'Because head holds smaller numbers'], a: 0, why: 'At the head, both push and pop run in O(1) without traversing the list.' },
    { at: 3, q: 'When pushing 30 onto head -> 20 -> 10, which pointer update must happen first?', o: ['head = node', 'node.next = head'], a: 1, why: 'If you overwrite head first, you lose the link to 20 -> 10 forever.' },
  ],
  build: {
    calls: [['push', 10], ['push', 20], ['push', 30], ['top'], ['pop'], ['pop'], ['isEmpty']],
    quiet: ['push'],
    lines: [
      [8, 'Link the new node to the current top before moving `head`.', 'The new node now points down to the rest of the stack.'],
      [9, 'Promote the new node to be the new `head`.', 'Every push now lands at the top in O(1).'],
      [15, 'Remove the top node by stepping `head` forward.', 'Pop now removes the head node and exposes the one beneath it.'],
      [21, 'Return the value sitting at `head`.', 'Top now reads the newest pushed value without removing it.'],
    ],
    traps: [
      [8, 'node.next = null;', 'node.next = self.head.next if self.head else None', 'Linking to `head.next` skips the previous top, destroying the element right below the new push.'],
      [21, 'return head.next.val;', 'return self.head.next.val', 'That returns the second item from the top and crashes when only one node is on the stack.'],
    ],
  },
  want: '[30, 30, 20, False]',
  more: [
    [[['push', 5], ['top'], ['pop'], ['pop'], ['isEmpty']], '[5, 5, -1, True]'],
  ],
  run(t) {
    t('Start with empty stack', 'head is None and size is 0.', 4, list('stack', []), vars({ size: 0 }));
    t('push(10)', 'Create node(10), link node.next to None, set head = node(10).', 9, list('stack', [10], { ptr: { head: 0 }, hi: { 0: 'ok' } }), vars({ size: 1 }));
    t('push(20)', 'Link node(20).next to 10, then move head to 20.', 9, list('stack', [20, 10], { ptr: { head: 0 }, hi: { 0: 'ok' } }), vars({ size: 2 }));
    t('push(30)', 'Link node(30).next to 20, then move head to 30.', 9, list('stack', [30, 20, 10], { ptr: { head: 0 }, hi: { 0: 'ok' } }), vars({ size: 3 }));
    t('top() -> 30', 'Read head.val without changing links.', 21, list('stack', [30, 20, 10], { ptr: { head: 0 }, hi: { 0: 'on' } }), vars({ size: 3, top: 30 }));
    t('pop() -> 30', 'Save 30, advance head to head.next (20), decrement size.', 15, list('stack', [20, 10], { ptr: { head: 0 }, hi: { 0: 'ok' } }), vars({ size: 2, popped: 30 }));
    t('pop() -> 20', 'Save 20, advance head to head.next (10), decrement size.', 15, list('stack', [10], { ptr: { head: 0 }, hi: { 0: 'ok' } }), vars({ size: 1, popped: 20 }));
    t('isEmpty() -> False', 'size is 1 (node 10 remains), so isEmpty returns False.', 23, list('stack', [10], { ptr: { head: 0 }, hi: { 0: 'ok' } }), vars({ size: 1, empty: 'False' }));
  },
});

// ---------- a82: Implement Queue using Linked List ----------
addExt({
  n: 'a82', slug: 'implement-queue-using-linked-list', title: 'Implement queue using Linkedlist', topic: T, diff: 'Basic',
  url: 'https://takeuforward.org/practice/dsa/implement-queue-using-linkedlist',
  ask: 'Build an unbounded FIFO queue (`push`, `pop`, `front`, `isEmpty`) using a singly linked list with `head` and `tail` pointers.',
  input: 'push(10), push(20), pop(), pop(), push(30), front(), pop(), isEmpty()',
  idea: 'Insert new nodes at `tail` and remove from `head`. When removing the last node leaves `head == None`, reset `tail = None` too.',
  time: 'O(1) per operation', space: 'O(n)',
  code: `
class LinkedQueue:
    def __init__(self):
        self.head = None
        self.tail = None
        self.size = 0
    def push(self, x):
        node = Node()
        node.val = x
        if self.tail is None:
            self.head = node
            self.tail = node
        else:
            self.tail.next = node
            self.tail = node
        self.size += 1
    def pop(self):
        if self.head is None:
            return -1
        val = self.head.val
        self.head = self.head.next
        if self.head is None:
            self.tail = None
        self.size -= 1
        return val
    def front(self):
        if self.head is None:
            return -1
        return self.head.val
    def isEmpty(self):
        return self.size == 0

class Node:
    def __init__(self):
        self.val = 0
        self.next = None`,
  cpp: C`
class LinkedQueue { //@1
    struct Node { //@32
        int val; //@34
        Node* next; //@35
        Node(int v) : val(v), next(nullptr) {} //@33,34,35
    };
    Node* head = nullptr; //@2,3
    Node* tail = nullptr; //@4
    int size = 0; //@5
public:
    void push(int x) { //@6
        Node* node = new Node(x); //@7,8
        if (!tail) { //@9
            head = node; //@10
            tail = node; //@11
        } else { //@12
            tail->next = node; //@13
            tail = node; //@14
        }
        size++; //@15
    }
    int pop() { //@16
        if (!head) //@17
            return -1; //@18
        int val = head->val; //@19
        Node* tmp = head;
        head = head->next; //@20
        delete tmp;
        if (!head) //@21
            tail = nullptr; //@22
        size--; //@23
        return val; //@24
    }
    int front() { //@25
        if (!head) //@26
            return -1; //@27
        return head->val; //@28
    }
    bool isEmpty() { //@29
        return size == 0; //@30
    }
};`,
  cppTraps: [
    'tail = head;',
    'if (tail) tail = nullptr;',
  ],
  java: `
class LinkedQueue { //@1
    class Node { //@32
        int val; //@34
        Node next; //@35
        Node(int v) { val = v; } //@33,34,35
    }
    Node head = null; //@2,3
    Node tail = null; //@4
    int size = 0; //@5
    void push(int x) { //@6
        Node node = new Node(x); //@7,8
        if (tail == null) { //@9
            head = node; //@10
            tail = node; //@11
        } else { //@12
            tail.next = node; //@13
            tail = node; //@14
        }
        size++; //@15
    }
    int pop() { //@16
        if (head == null) //@17
            return -1; //@18
        int val = head.val; //@19
        head = head.next; //@20
        if (head == null) //@21
            tail = null; //@22
        size--; //@23
        return val; //@24
    }
    int front() { //@25
        if (head == null) //@26
            return -1; //@27
        return head.val; //@28
    }
    boolean isEmpty() { //@29
        return size == 0; //@30
    }
}`,
  easy: [
    [5, 'Keep both `head` (oldest node) and `tail` (newest node) so pushes and pops are both O(1).'],
    [14, 'When empty, set both `head` and `tail` to the new node. Otherwise chain `tail.next = node` and move `tail`.'],
    [22, 'When popping the last node makes `head` become `None`, also reset `tail = None` so the next push starts cleanly.'],
    [30, 'Because we keep `size`, `isEmpty` is a single comparison.'],
  ],
  quiz: [
    { at: 4, q: 'Why must pop() reset tail = None when head becomes None?', o: ['To save memory only', 'So the next push sets head = node instead of attaching to a deleted node'], a: 1, why: 'Leaving tail dangling breaks the empty-queue check in push().' },
    { at: 2, q: 'Without a tail pointer, what would the time complexity of push() be?', o: ['O(1)', 'O(n)', 'O(log n)'], a: 1, why: 'You would have to traverse from head to the end of the list on every push.' },
  ],
  build: {
    calls: [['push', 10], ['push', 20], ['pop'], ['pop'], ['push', 30], ['front'], ['pop'], ['isEmpty']],
    quiet: ['push'],
    lines: [
      [13, 'Attach the new node after the current `tail`.', 'The chain grows at the back; now `tail` must move to the new node.'],
      [14, 'Advance `tail` to the newly appended node.', 'Push now appends correctly in O(1).'],
      [20, 'Remove the front node by advancing `head`.', 'Pop removes from the front, but watch what happens when the queue empties.'],
      [22, 'Reset `tail` when the queue becomes empty.', 'Emptying and refilling the queue now works without leaving a stale `tail`.'],
    ],
    traps: [
      [13, 'head.next = node;', 'self.head.next = node', 'Connecting to `head.next` overwrites the second node and loses the middle of the queue whenever size >= 2.'],
      [22, 'tail = head;', 'self.tail = self.head.next', 'When `head` becomes `None`, touching `head.next` crashes instead of resetting `tail = None`.'],
    ],
  },
  want: '[10, 20, 30, 30, True]',
  more: [
    [[['push', 1], ['push', 2], ['push', 3], ['pop'], ['front'], ['pop'], ['pop'], ['pop']], '[1, 2, 2, 3, -1]'],
  ],
  run(t) {
    t('Empty queue', 'head = None, tail = None, size = 0.', 5, list('queue', []), vars({ size: 0 }));
    t('push(10)', 'Queue was empty, so both head and tail point to node(10).', 11, list('queue', [10], { ptr: { head: 0, tail: 0 }, hi: { 0: 'ok' } }), vars({ size: 1 }));
    t('push(20)', 'Link tail.next -> 20 and advance tail to 20.', 14, list('queue', [10, 20], { ptr: { head: 0, tail: 1 }, hi: { 1: 'ok' } }), vars({ size: 2 }));
    t('pop() -> 10', 'Read head (10) and advance head to 20. Now head and tail both point to 20.', 20, list('queue', [20], { ptr: { head: 0, tail: 0 }, hi: { 0: 'ok' } }), vars({ size: 1, popped: 10 }));
    t('pop() -> 20 (reset tail)', 'head becomes None, so we also set tail = None to avoid a dangling tail.', 22, list('queue', []), vars({ size: 0, popped: 20 }));
    t('push(30)', 'Because tail was reset to None, push sets both head and tail to 30.', 11, list('queue', [30], { ptr: { head: 0, tail: 0 }, hi: { 0: 'ok' } }), vars({ size: 1 }));
    t('front() -> 30', 'Return head.val = 30 without changing pointers.', 28, list('queue', [30], { ptr: { head: 0, tail: 0 }, hi: { 0: 'on' } }), vars({ size: 1, front: 30 }));
    t('pop() -> 30, isEmpty() -> True', 'Both pointers return to None and size reaches 0.', 30, list('queue', []), vars({ size: 0, popped: 30, empty: 'True' }));
  },
});

// ---------- a83: Infix to Postfix Conversion using Stack ----------
addExt({
  n: 'a83', slug: 'infix-to-postfix', title: 'Infix to Postfix Conversion using Stack', topic: T, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/infix-to-postfix-conversion',
  ask: 'Convert an infix expression `s` (operands, `+`, `-`, `*`, `/`, `^`, and parentheses) into postfix (Reverse Polish) notation.',
  input: 's = "a+b*(c^d-e)"',
  idea: 'Send operands straight to output. Use a stack for operators: on `)`, pop until `(`. On an operator, pop higher-precedence operators (and equal-precedence left-associative ones; keep `^` right-associative).',
  time: 'O(n)', space: 'O(n)',
  code: `
def infixToPostfix(s):
    prec = {"^": 3, "*": 2, "/": 2, "+": 1, "-": 1}
    st = []
    out = []
    for c in s:
        if c.isalnum():
            out.append(c)
        elif c == "(":
            st.append(c)
        elif c == ")":
            while st and st[-1] != "(":
                out.append(st.pop())
            st.pop()
        else:
            while st and st[-1] != "(" and (prec.get(st[-1], 0) > prec.get(c, 0) or (prec.get(st[-1], 0) == prec.get(c, 0) and c != "^")):
                out.append(st.pop())
            st.append(c)
    while st:
        out.append(st.pop())
    return "".join(out)`,
  cpp: C`
string infixToPostfix(string s) { //@1
    auto prec = [](char c) { //@2
        if (c == '^') return 3;
        if (c == '*' || c == '/') return 2;
        if (c == '+' || c == '-') return 1;
        return 0;
    };
    stack<char> st; //@3
    string out; //@4
    for (char c : s) { //@5
        if (isalnum(c)) { //@6
            out.push_back(c); //@7
        } else if (c == '(') { //@8
            st.push(c); //@9
        } else if (c == ')') { //@10
            while (!st.empty() && st.top() != '(') { //@11
                out.push_back(st.top()); st.pop(); //@12
            }
            st.pop(); //@13
        } else { //@14
            while (!st.empty() && st.top() != '(' && (prec(st.top()) > prec(c) || (prec(st.top()) == prec(c) && c != '^'))) { //@15
                out.push_back(st.top()); st.pop(); //@16
            }
            st.push(c); //@17
        }
    }
    while (!st.empty()) { //@18
        out.push_back(st.top()); st.pop(); //@19
    }
    return out; //@20
}`,
  cppTraps: [
    'while (!st.empty() && st.top() != \'(\' && prec(st.top()) >= prec(c))',
    'while (!st.empty()) { out.push_back(st.top()); st.pop(); }',
  ],
  java: `
String infixToPostfix(String s) { //@1
    Map<Character, Integer> prec = Map.of('^', 3, '*', 2, '/', 2, '+', 1, '-', 1); //@2
    Deque<Character> st = new ArrayDeque<>(); //@3
    StringBuilder out = new StringBuilder(); //@4
    for (char c : s.toCharArray()) { //@5
        if (Character.isLetterOrDigit(c)) { //@6
            out.append(c); //@7
        } else if (c == '(') { //@8
            st.push(c); //@9
        } else if (c == ')') { //@10
            while (!st.isEmpty() && st.peek() != '(') //@11
                out.append(st.pop()); //@12
            st.pop(); //@13
        } else { //@14
            while (!st.isEmpty() && st.peek() != '(' && (prec.getOrDefault(st.peek(), 0) > prec.getOrDefault(c, 0) || (prec.getOrDefault(st.peek(), 0) == prec.getOrDefault(c, 0) && c != '^'))) //@15
                out.append(st.pop()); //@16
            st.push(c); //@17
        }
    }
    while (!st.isEmpty()) //@18
        out.append(st.pop()); //@19
    return out.toString(); //@20
}`,
  easy: [
    [7, 'Operands keep their exact relative order, so append them directly to `out`.'],
    [13, 'Parentheses open a temporary wall on the stack; `)` flushes operators back to `(` and discards the `(`.'],
    [17, 'Before pushing an operator, pop any stacked operator that binds tighter (or ties if the new op is left-associative).'],
    [19, 'At the end of the string, flush whatever operators remain on the stack.'],
  ],
  quiz: [
    { at: 7, q: 'Why do we NOT pop `^` when another `^` arrives?', o: ['Because `^` has the lowest precedence', 'Because `^` is right-associative (a^b^c = a^(b^c))'], a: 1, why: 'Right-associative operators wait on the stack so the rightmost one outputs first.' },
    { at: 10, q: 'When `)` is scanned with stack `[+, *, (, ^, -]`, what gets popped?', o: ['Only `-`', '`-` and `^` to output, then `(` is discarded', 'Everything down to `+`'], a: 1, why: 'The loop stops at `(`, outputs `-` and `^`, and then discards `(`.' },
  ],
  build: {
    in: () => ['a+b*(c^d-e)'],
    lines: [
      [7, 'What happens when the current token is an operand?', 'Operands flow straight to output; now handle closing brackets.'],
      [13, 'Discard the matching `(` after popping everything inside it.', 'Parentheses are cleaned up; now enforce operator precedence.'],
      [15, 'Pop higher-precedence ops (and equal left-associative ops), stopping at `(`.', 'The precedence guard is ready; push the incoming operator after popping.'],
      [17, 'Push the incoming operator onto the stack.', 'Operators now wait properly in order of precedence.'],
      [19, 'Drain remaining operators after the loop ends.', 'All remaining operators flush into the final postfix string.'],
    ],
    traps: [
      [15, 'while (!st.isEmpty() && st.peek() != \'(\' && prec.getOrDefault(st.peek(), 0) >= prec.getOrDefault(c, 0))', 'while st and st[-1] != "(" and prec.get(st[-1], 0) >= prec.get(c, 0):', 'Using `>=` even for `^` makes `a^b^c` evaluate left-to-right (`ab^c^`) instead of right-to-left (`abc^^`).'],
      [13, '/* leave ( on stack */', 'pass', 'Leaving `(` on the stack dumps stray `(` characters into the final postfix output.'],
    ],
  },
  want: '"abcd^e-*+"',
  more: [
    [['a^b^c'], '"abc^^"'],
    [['a-b-c'], '"ab-c-"'],
  ],
  run(t) {
    const s = 'a+b*(c^d-e)', toks = [...s];
    const prec = { '^': 3, '*': 2, '/': 2, '+': 1, '-': 1 };
    const st = [], out = [];
    t('Start: infix tokens', 'Scan left to right. Operands go to out; operators wait on st.', 4, arr('infix', toks), arr('stack', st), vars({ out: '""' }));
    for (let i = 0; i < toks.length; i++) {
      const c = toks[i];
      if (/[a-zA-Z0-9]/.test(c)) {
        out.push(c);
        t(`Read '${c}' (operand)`, `Append '${c}' straight to out.`, 7, arr('infix', toks, { ptr: { i }, hi: { [i]: 'ok' } }), arr('stack', st), vars({ out: `"${out.join('')}"` }));
      } else if (c === '(') {
        st.push(c);
        t(`Read '('`, 'Push "(" as a precedence boundary on the stack.', 9, arr('infix', toks, { ptr: { i }, hi: { [i]: 'on' } }), arr('stack', st, { hi: { [st.length - 1]: 'on' } }), vars({ out: `"${out.join('')}"` }));
      } else if (c === ')') {
        const popped = [];
        while (st.length && st.at(-1) !== '(') { const p = st.pop(); popped.push(p); out.push(p); }
        st.pop();
        t(`Read ')'`, `Pop [${popped.join(', ')}] to out, then discard '('.`, 13, arr('infix', toks, { ptr: { i }, hi: { [i]: 'on' } }), arr('stack', st), vars({ out: `"${out.join('')}"` }));
      } else {
        const popped = [];
        while (st.length && st.at(-1) !== '(' && (prec[st.at(-1)] > prec[c] || (prec[st.at(-1)] === prec[c] && c !== '^'))) {
          const p = st.pop(); popped.push(p); out.push(p);
        }
        st.push(c);
        const msg = popped.length ? `Pop [${popped.join(', ')}] (higher/equal precedence), then push '${c}'.` : `Push '${c}' onto the operator stack.`;
        t(`Read '${c}' (operator)`, msg, 17, arr('infix', toks, { ptr: { i }, hi: { [i]: 'on' } }), arr('stack', st, { hi: { [st.length - 1]: 'on' } }), vars({ out: `"${out.join('')}"` }));
      }
    }
    const rem = [];
    while (st.length) { const p = st.pop(); rem.push(p); out.push(p); }
    t('Flush remaining stack', `Pop [${rem.join(', ')}] to finish: "${out.join('')}".`, 19, arr('infix', toks, { hi: all(toks.length, 'ok') }), arr('stack', st), vars({ out: `"${out.join('')}"` }));
  },
});

// ---------- a84: Prefix to Infix Conversion ----------
addExt({
  n: 'a84', slug: 'prefix-to-infix', title: 'Prefix to Infix Conversion', topic: T, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/prefix-to-infix-conversion',
  ask: 'Convert a prefix expression `s` into a fully parenthesized infix expression.',
  input: 's = "*+AB-CD"',
  idea: 'Scan from right to left. Push operands onto a stack. On an operator, pop `a` (first) and `b` (second), then push `"(" + a + c + b + ")"`.',
  time: 'O(n)', space: 'O(n)',
  code: `
def prefixToInfix(s):
    st = []
    for i in range(len(s) - 1, -1, -1):
        c = s[i]
        if c.isalnum():
            st.append(c)
        else:
            a = st.pop()
            b = st.pop()
            st.append("(" + a + c + b + ")")
    return st[-1]`,
  cpp: C`
string prefixToInfix(string s) { //@1
    stack<string> st; //@2
    for (int i = (int)s.size() - 1; i >= 0; i--) { //@3
        char c = s[i]; //@4
        if (isalnum(c)) { //@5
            st.push(string(1, c)); //@6
        } else { //@7
            string a = st.top(); st.pop(); //@8
            string b = st.top(); st.pop(); //@9
            st.push("(" + a + c + b + ")"); //@10
        }
    }
    return st.top(); //@11
}`,
  cppTraps: [
    'st.push("(" + b + c + a + ")");',
    'for (int i = 0; i < (int)s.size(); i++)',
  ],
  java: `
String prefixToInfix(String s) { //@1
    Deque<String> st = new ArrayDeque<>(); //@2
    for (int i = s.length() - 1; i >= 0; i--) { //@3
        char c = s.charAt(i); //@4
        if (Character.isLetterOrDigit(c)) { //@5
            st.push(String.valueOf(c)); //@6
        } else { //@7
            String a = st.pop(); //@8
            String b = st.pop(); //@9
            st.push("(" + a + c + b + ")"); //@10
        }
    }
    return st.peek(); //@11
}`,
  easy: [
    [3, 'Walk backwards from the last character to index 0 because prefix puts operators before their operands.'],
    [6, 'Operands are pushed directly as strings onto the operand stack.'],
    [10, 'When you hit an operator, the FIRST pop is the left operand `a` and the SECOND pop is the right operand `b`. Wrap them as `(a op b)`.'],
  ],
  quiz: [
    { at: 4, q: 'Scanning "*+AB-CD" right-to-left, when we reach "-", stack is ["D", "C"]. Which is popped first?', o: ['"C" (left operand)', '"D" (right operand)'], a: 0, why: 'Because we scanned D then C, C sits on top and becomes the left operand in (C-D).' },
    { at: 7, q: 'After processing all tokens, how many strings remain on the stack for a valid expression?', o: ['0', '1 (the final infix string)', '2'], a: 1, why: 'Each binary operator reduces two expressions into one combined parenthesized string.' },
  ],
  build: {
    in: () => ['*+AB-CD'],
    lines: [
      [3, 'Which direction must we scan a prefix expression?', 'Scanning backwards ensures operands appear before their operator.'],
      [6, 'Store each operand token on the stack.', 'Operands wait on the stack until an operator combines them.'],
      [8, 'Pop the left operand first.', 'The first pop is `a`, the left side of the operator.'],
      [10, 'Combine the two operands in `(a op b)` order and push back.', 'The combined infix sub-expression returns to the stack.'],
    ],
    traps: [
      [10, 'st.push("(" + b + c + a + ")");', 'st.append("(" + b + c + a + ")")', 'Swapping `a` and `b` flips non-commutative operators like `-` into `(D-C)` instead of `(C-D)`.'],
      [3, 'for (int i = 0; i < s.length(); i++)', 'for i in range(len(s)):', 'Scanning left-to-right hits `*` immediately when the stack is still empty.'],
    ],
  },
  want: '"((A+B)*(C-D))"',
  more: [
    [['-A/BC'], '"(A-(B/C))"'],
  ],
  run(t) {
    const s = '*+AB-CD', toks = [...s], st = [];
    t('Start: scan right to left', 'Prefix places operators before operands, so walk from the end back to 0.', 3, arr('prefix', toks, { ptr: { i: toks.length - 1 } }), arr('stack', st, { wide: true }));
    for (let i = toks.length - 1; i >= 0; i--) {
      const c = toks[i];
      if (/[a-zA-Z0-9]/.test(c)) {
        st.push(c);
        t(`Read '${c}' (operand)`, `Push "${c}" onto the operand stack.`, 6, arr('prefix', toks, { ptr: { i }, hi: { [i]: 'ok' } }), arr('stack', st, { wide: true, hi: { [st.length - 1]: 'ok' } }));
      } else {
        const a = st.pop(), b = st.pop(), expr = `(${a}${c}${b})`;
        st.push(expr);
        t(`Read '${c}' (operator)`, `Pop a="${a}", b="${b}" and push "${expr}".`, 10, arr('prefix', toks, { ptr: { i }, hi: { [i]: 'on' } }), arr('stack', st, { wide: true, hi: { [st.length - 1]: 'on' } }));
      }
    }
    t('Done!', `Final infix expression: "${st[0]}".`, 11, arr('prefix', toks, { hi: all(toks.length, 'ok') }), arr('stack', st, { wide: true, hi: { 0: 'ok' } }), vars({ out: `"${st[0]}"` }));
  },
});

// ---------- a85: Prefix to Postfix Conversion ----------
addExt({
  n: 'a85', slug: 'prefix-to-postfix', title: 'Prefix to Postfix Conversion', topic: T, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/prefix-to-postfix-conversion',
  ask: 'Convert a prefix expression `s` directly into postfix notation without going through infix.',
  input: 's = "*+AB-CD"',
  idea: 'Scan right to left. Push operands onto a stack. On an operator, pop `a` then `b`, and push `a + b + c` (left, right, operator).',
  time: 'O(n)', space: 'O(n)',
  code: `
def prefixToPostfix(s):
    st = []
    for i in range(len(s) - 1, -1, -1):
        c = s[i]
        if c.isalnum():
            st.append(c)
        else:
            a = st.pop()
            b = st.pop()
            st.append(a + b + c)
    return st[-1]`,
  cpp: C`
string prefixToPostfix(string s) { //@1
    stack<string> st; //@2
    for (int i = (int)s.size() - 1; i >= 0; i--) { //@3
        char c = s[i]; //@4
        if (isalnum(c)) { //@5
            st.push(string(1, c)); //@6
        } else { //@7
            string a = st.top(); st.pop(); //@8
            string b = st.top(); st.pop(); //@9
            st.push(a + b + c); //@10
        }
    }
    return st.top(); //@11
}`,
  cppTraps: [
    'st.push(b + a + c);',
    'st.push(c + a + b);',
  ],
  java: `
String prefixToPostfix(String s) { //@1
    Deque<String> st = new ArrayDeque<>(); //@2
    for (int i = s.length() - 1; i >= 0; i--) { //@3
        char c = s.charAt(i); //@4
        if (Character.isLetterOrDigit(c)) { //@5
            st.push(String.valueOf(c)); //@6
        } else { //@7
            String a = st.pop(); //@8
            String b = st.pop(); //@9
            st.push(a + b + c); //@10
        }
    }
    return st.peek(); //@11
}`,
  easy: [
    [3, 'Scan right to left so every operator finds both of its operands already waiting on the stack.'],
    [9, 'First pop is the left operand `a`, second pop is the right operand `b`.'],
    [10, 'Postfix puts the operator last, so push `a + b + c`.'],
  ],
  quiz: [
    { at: 4, q: 'With stack ["D", "C"] and operator "-", what string is pushed?', o: ['"CD-"', '"DC-"', '"-CD"'], a: 0, why: 'First pop is C (left), second pop is D (right), and postfix ends with the operator: CD-.' },
    { at: 8, q: 'What is the only code difference between Prefix-to-Infix and Prefix-to-Postfix?', o: ['The scan direction', 'Only the format string: "(a+c+b)" vs "a+b+c"'], a: 1, why: 'Both scan right to left and pop left then right; only the combined token layout changes.' },
  ],
  build: {
    in: () => ['*+AB-CD'],
    lines: [
      [3, 'Walk from the end of the prefix string back to index 0.', 'Scanning backwards places operands before their operators.'],
      [8, 'Pop the left operand `a` first.', 'First pop gives `a`.'],
      [10, 'Push `left + right + operator` back onto the stack.', 'Each operator now produces a valid postfix sub-expression.'],
    ],
    traps: [
      [10, 'st.push(b + a + c);', 'st.append(b + a + c)', 'Swapping `a` and `b` turns `C - D` into `DC-` (`D - C`).'],
      [10, 'st.push(c + a + b);', 'st.append(c + a + b)', 'Putting the operator in front keeps it in prefix order instead of postfix.'],
    ],
  },
  want: '"AB+CD-*"',
  more: [
    [['-A/BC'], '"ABC/-"'],
  ],
  run(t) {
    const s = '*+AB-CD', toks = [...s], st = [];
    t('Start: scan right to left', 'Prefix-to-postfix walks right to left and builds "ab op" chunks on st.', 3, arr('prefix', toks, { ptr: { i: toks.length - 1 } }), arr('stack', st, { wide: true }));
    for (let i = toks.length - 1; i >= 0; i--) {
      const c = toks[i];
      if (/[a-zA-Z0-9]/.test(c)) {
        st.push(c);
        t(`Read '${c}' (operand)`, `Push "${c}" onto the stack.`, 6, arr('prefix', toks, { ptr: { i }, hi: { [i]: 'ok' } }), arr('stack', st, { wide: true, hi: { [st.length - 1]: 'ok' } }));
      } else {
        const a = st.pop(), b = st.pop(), expr = `${a}${b}${c}`;
        st.push(expr);
        t(`Read '${c}' (operator)`, `Pop a="${a}", b="${b}" and push "${expr}".`, 10, arr('prefix', toks, { ptr: { i }, hi: { [i]: 'on' } }), arr('stack', st, { wide: true, hi: { [st.length - 1]: 'on' } }));
      }
    }
    t('Done!', `Final postfix expression: "${st[0]}".`, 11, arr('prefix', toks, { hi: all(toks.length, 'ok') }), arr('stack', st, { wide: true, hi: { 0: 'ok' } }), vars({ out: `"${st[0]}"` }));
  },
});

// ---------- a86: Postfix to Prefix Conversion ----------
addExt({
  n: 'a86', slug: 'postfix-to-prefix', title: 'Postfix to Prefix Conversion', topic: T, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/postfix-to-prefix-conversion',
  ask: 'Convert a postfix expression `s` directly into prefix notation.',
  input: 's = "AB+CD-*"',
  idea: 'Scan left to right. Push operands onto a stack. On an operator, pop `b` (right) then `a` (left), and push `c + a + b`.',
  time: 'O(n)', space: 'O(n)',
  code: `
def postfixToPrefix(s):
    st = []
    for c in s:
        if c.isalnum():
            st.append(c)
        else:
            b = st.pop()
            a = st.pop()
            st.append(c + a + b)
    return st[-1]`,
  cpp: C`
string postfixToPrefix(string s) { //@1
    stack<string> st; //@2
    for (char c : s) { //@3
        if (isalnum(c)) { //@4
            st.push(string(1, c)); //@5
        } else { //@6
            string b = st.top(); st.pop(); //@7
            string a = st.top(); st.pop(); //@8
            st.push(c + a + b); //@9
        }
    }
    return st.top(); //@10
}`,
  cppTraps: [
    'st.push(c + b + a);',
    'st.push(a + b + c);',
  ],
  java: `
String postfixToPrefix(String s) { //@1
    Deque<String> st = new ArrayDeque<>(); //@2
    for (char c : s.toCharArray()) { //@3
        if (Character.isLetterOrDigit(c)) { //@4
            st.push(String.valueOf(c)); //@5
        } else { //@6
            String b = st.pop(); //@7
            String a = st.pop(); //@8
            st.push(c + a + b); //@9
        }
    }
    return st.peek(); //@10
}`,
  easy: [
    [3, 'Scan left to right because postfix places every operator after both of its operands.'],
    [8, 'First pop is the RIGHT operand `b`; second pop is the LEFT operand `a`.'],
    [9, 'Prefix puts the operator first, so push `c + a + b`.'],
  ],
  quiz: [
    { at: 4, q: 'After pushing "A" then "B", we read "+". Which variable gets "B"?', o: ['a (left)', 'b (right)'], a: 1, why: 'Because we pushed left then right, the top of the stack holds the right operand b.' },
    { at: 7, q: 'For "AB+CD-*", when "*" is scanned, stack is ["+AB", "-CD"]. What is pushed?', o: ['"*+AB-CD"', '"*-CD+AB"', '"+AB-CD*"'], a: 0, why: 'b = "-CD", a = "+AB", so c + a + b = "*+AB-CD".' },
  ],
  build: {
    in: () => ['AB+CD-*'],
    lines: [
      [5, 'Push operand characters directly onto the stack.', 'Operands wait on the stack for their operator.'],
      [7, 'Pop the right operand `b` first.', 'First pop gives the right operand `b`.'],
      [9, 'Combine as `operator + left + right` and push back.', 'Each operator now emits a valid prefix sub-expression.'],
    ],
    traps: [
      [9, 'st.push(c + b + a);', 'st.append(c + b + a)', 'Swapping `a` and `b` reverses operand order (`-DC` instead of `-CD`).'],
      [9, 'st.push(a + b + c);', 'st.append(a + b + c)', 'Putting the operator at the end leaves the expression in postfix instead of prefix.'],
    ],
  },
  want: '"*+AB-CD"',
  more: [
    [['ABC/-'], '"-A/BC"'],
  ],
  run(t) {
    const s = 'AB+CD-*', toks = [...s], st = [];
    t('Start: scan left to right', 'Postfix puts operators after operands, so walk forward from index 0.', 3, arr('postfix', toks, { ptr: { i: 0 } }), arr('stack', st, { wide: true }));
    for (let i = 0; i < toks.length; i++) {
      const c = toks[i];
      if (/[a-zA-Z0-9]/.test(c)) {
        st.push(c);
        t(`Read '${c}' (operand)`, `Push "${c}" onto the stack.`, 5, arr('postfix', toks, { ptr: { i }, hi: { [i]: 'ok' } }), arr('stack', st, { wide: true, hi: { [st.length - 1]: 'ok' } }));
      } else {
        const b = st.pop(), a = st.pop(), expr = `${c}${a}${b}`;
        st.push(expr);
        t(`Read '${c}' (operator)`, `Pop b="${b}", a="${a}" and push "${expr}".`, 9, arr('postfix', toks, { ptr: { i }, hi: { [i]: 'on' } }), arr('stack', st, { wide: true, hi: { [st.length - 1]: 'on' } }));
      }
    }
    t('Done!', `Final prefix expression: "${st[0]}".`, 10, arr('postfix', toks, { hi: all(toks.length, 'ok') }), arr('stack', st, { wide: true, hi: { 0: 'ok' } }), vars({ out: `"${st[0]}"` }));
  },
});

// ---------- a87: Postfix to Infix ----------
addExt({
  n: 'a87', slug: 'postfix-to-infix', title: 'Postfix to Infix', topic: T, diff: 'Easy',
  url: 'https://www.hackerrank.com/contests/ds-day-10/challenges/ques-14-d10/problem',
  ask: 'Convert a postfix expression `s` into a fully parenthesized infix expression.',
  input: 's = "AB+CD-*"',
  idea: 'Scan left to right. Push operands onto a stack. On an operator, pop `b` (right) then `a` (left), and push `"(" + a + c + b + ")"`.',
  time: 'O(n)', space: 'O(n)',
  code: `
def postfixToInfix(s):
    st = []
    for c in s:
        if c.isalnum():
            st.append(c)
        else:
            b = st.pop()
            a = st.pop()
            st.append("(" + a + c + b + ")")
    return st[-1]`,
  cpp: C`
string postfixToInfix(string s) { //@1
    stack<string> st; //@2
    for (char c : s) { //@3
        if (isalnum(c)) { //@4
            st.push(string(1, c)); //@5
        } else { //@6
            string b = st.top(); st.pop(); //@7
            string a = st.top(); st.pop(); //@8
            st.push("(" + a + c + b + ")"); //@9
        }
    }
    return st.top(); //@10
}`,
  cppTraps: [
    'st.push("(" + b + c + a + ")");',
    'st.push(a + c + b);',
  ],
  java: `
String postfixToInfix(String s) { //@1
    Deque<String> st = new ArrayDeque<>(); //@2
    for (char c : s.toCharArray()) { //@3
        if (Character.isLetterOrDigit(c)) { //@4
            st.push(String.valueOf(c)); //@5
        } else { //@6
            String b = st.pop(); //@7
            String a = st.pop(); //@8
            st.push("(" + a + c + b + ")"); //@9
        }
    }
    return st.peek(); //@10
}`,
  easy: [
    [3, 'Walk left to right — every postfix operator appears right after its two operands.'],
    [8, 'Pop the right operand `b` first, then the left operand `a`.'],
    [9, 'Wrap the combined expression in parentheses so operator precedence is never lost.'],
  ],
  quiz: [
    { at: 4, q: 'Why do we wrap every sub-expression in parentheses?', o: ['To preserve exact evaluation order without tracking precedence', 'Just for style'], a: 0, why: 'Without parentheses, A+B followed by *C would turn into A+B*C, changing its meaning.' },
    { at: 7, q: 'For "AB+CD-*", when "-" arrives with stack ["(A+B)", "C", "D"], what is pushed?', o: ['"(D-C)"', '"(C-D)"'], a: 1, why: 'b = "D", a = "C", so "(" + a + c + b + ")" = "(C-D)".' },
  ],
  build: {
    in: () => ['AB+CD-*'],
    lines: [
      [5, 'Push operand characters directly onto the stack.', 'Operands wait on the stack for their operator.'],
      [7, 'Pop the right operand `b` first.', 'First pop gives `b` (the right side).'],
      [9, 'Wrap `(a op b)` in parentheses and push it back.', 'Every operator now builds a correctly parenthesized infix chunk.'],
    ],
    traps: [
      [9, 'st.push("(" + b + c + a + ")");', 'st.append("(" + b + c + a + ")")', 'Swapping `a` and `b` flips `C - D` into `(D-C)`.'],
      [9, 'st.push(a + c + b);', 'st.append(a + c + b)', 'Dropping parentheses loses evaluation order: `A+B*C-D` means something completely different.'],
    ],
  },
  want: '"((A+B)*(C-D))"',
  more: [
    [['ABC/-'], '"(A-(B/C))"'],
  ],
  run(t) {
    const s = 'AB+CD-*', toks = [...s], st = [];
    t('Start: scan left to right', 'Operands go onto the stack; operators pop two items and wrap them in parentheses.', 3, arr('postfix', toks, { ptr: { i: 0 } }), arr('stack', st, { wide: true }));
    for (let i = 0; i < toks.length; i++) {
      const c = toks[i];
      if (/[a-zA-Z0-9]/.test(c)) {
        st.push(c);
        t(`Read '${c}' (operand)`, `Push "${c}" onto the stack.`, 5, arr('postfix', toks, { ptr: { i }, hi: { [i]: 'ok' } }), arr('stack', st, { wide: true, hi: { [st.length - 1]: 'ok' } }));
      } else {
        const b = st.pop(), a = st.pop(), expr = `(${a}${c}${b})`;
        st.push(expr);
        t(`Read '${c}' (operator)`, `Pop b="${b}", a="${a}" and push "${expr}".`, 9, arr('postfix', toks, { ptr: { i }, hi: { [i]: 'on' } }), arr('stack', st, { wide: true, hi: { [st.length - 1]: 'on' } }));
      }
    }
    t('Done!', `Final infix expression: "${st[0]}".`, 10, arr('postfix', toks, { hi: all(toks.length, 'ok') }), arr('stack', st, { wide: true, hi: { 0: 'ok' } }), vars({ out: `"${st[0]}"` }));
  },
});

// ---------- a88: Convert Infix To Prefix Notation ----------
addExt({
  n: 'a88', slug: 'infix-to-prefix', title: 'Convert Infix To Prefix Notation', topic: T, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/infix-to-postfix-conversion',
  ask: 'Convert an infix expression `s` into prefix (Polish) notation.',
  input: 's = "a+b*(c-d)"',
  idea: 'Reverse `s` and swap `(` with `)`. Run infix-to-postfix with the associativity rule flipped (pop strictly higher precedence for left-associative ops; pop `>=` for `^`). Reverse the result.',
  time: 'O(n)', space: 'O(n)',
  code: `
def infixToPrefix(s):
    prec = {"^": 3, "*": 2, "/": 2, "+": 1, "-": 1}
    rev = []
    for c in reversed(s):
        if c == "(":
            rev.append(")")
        elif c == ")":
            rev.append("(")
        else:
            rev.append(c)
    st = []
    out = []
    for c in rev:
        if c.isalnum():
            out.append(c)
        elif c == "(":
            st.append(c)
        elif c == ")":
            while st and st[-1] != "(":
                out.append(st.pop())
            st.pop()
        else:
            while st and st[-1] != "(" and (prec.get(st[-1], 0) > prec.get(c, 0) or (prec.get(st[-1], 0) == prec.get(c, 0) and c == "^")):
                out.append(st.pop())
            st.append(c)
    while st:
        out.append(st.pop())
    out.reverse()
    return "".join(out)`,
  cpp: C`
string infixToPrefix(string s) { //@1
    auto prec = [](char c) { //@2
        if (c == '^') return 3;
        if (c == '*' || c == '/') return 2;
        if (c == '+' || c == '-') return 1;
        return 0;
    };
    string rev; //@3
    for (int i = (int)s.size() - 1; i >= 0; i--) { //@4
        if (s[i] == '(') rev.push_back(')'); //@5,6
        else if (s[i] == ')') rev.push_back('('); //@7,8
        else rev.push_back(s[i]); //@9,10
    }
    stack<char> st; //@11
    string out; //@12
    for (char c : rev) { //@13
        if (isalnum(c)) { //@14
            out.push_back(c); //@15
        } else if (c == '(') { //@16
            st.push(c); //@17
        } else if (c == ')') { //@18
            while (!st.empty() && st.top() != '(') { //@19
                out.push_back(st.top()); st.pop(); //@20
            }
            st.pop(); //@21
        } else { //@22
            while (!st.empty() && st.top() != '(' && (prec(st.top()) > prec(c) || (prec(st.top()) == prec(c) && c == '^'))) { //@23
                out.push_back(st.top()); st.pop(); //@24
            }
            st.push(c); //@25
        }
    }
    while (!st.empty()) { //@26
        out.push_back(st.top()); st.pop(); //@27
    }
    reverse(out.begin(), out.end()); //@28
    return out; //@29
}`,
  cppTraps: [
    'while (!st.empty() && st.top() != \'(\' && prec(st.top()) >= prec(c))',
    'return out;',
  ],
  java: `
String infixToPrefix(String s) { //@1
    Map<Character, Integer> prec = Map.of('^', 3, '*', 2, '/', 2, '+', 1, '-', 1); //@2
    StringBuilder rev = new StringBuilder(); //@3
    for (int i = s.length() - 1; i >= 0; i--) { //@4
        char c = s.charAt(i);
        if (c == '(') rev.append(')'); //@5,6
        else if (c == ')') rev.append('('); //@7,8
        else rev.append(c); //@9,10
    }
    Deque<Character> st = new ArrayDeque<>(); //@11
    StringBuilder out = new StringBuilder(); //@12
    for (char c : rev.toString().toCharArray()) { //@13
        if (Character.isLetterOrDigit(c)) { //@14
            out.append(c); //@15
        } else if (c == '(') { //@16
            st.push(c); //@17
        } else if (c == ')') { //@18
            while (!st.isEmpty() && st.peek() != '(') //@19
                out.append(st.pop()); //@20
            st.pop(); //@21
        } else { //@22
            while (!st.isEmpty() && st.peek() != '(' && (prec.getOrDefault(st.peek(), 0) > prec.getOrDefault(c, 0) || (prec.getOrDefault(st.peek(), 0) == prec.getOrDefault(c, 0) && c == '^'))) //@23
                out.append(st.pop()); //@24
            st.push(c); //@25
        }
    }
    while (!st.isEmpty()) //@26
        out.append(st.pop()); //@27
    return out.reverse().toString(); //@28,29
}`,
  easy: [
    [10, 'Reverse the infix string and flip `(` into `)` and `)` into `(` so bracket nesting stays valid.'],
    [23, 'Run postfix conversion, flipping the tie-break: pop ties only for `^`, and use strictly higher `>` for `+`, `-`, `*`, `/`.'],
    [28, 'Reverse the produced postfix output to get the exact prefix notation.'],
  ],
  quiz: [
    { at: 2, q: 'Why must we swap `(` and `)` after reversing the expression?', o: ['Because reversing puts the old `)` before the old `(`', 'Just to avoid two stacks'], a: 0, why: 'After reversal, closing brackets come first, so swapping turns them back into opening brackets.' },
    { at: 7, q: 'In reversed `a-b-c` (`c-b-a`), why do we use `>` instead of `>=` for `-`?', o: ['So the original left-to-right grouping `(a-b)-c` becomes `--abc`', 'To evaluate right-to-left'], a: 0, why: 'Popping equal `-` on reversed input produces `a-(b-c)` instead of `(a-b)-c`.' },
  ],
  build: {
    in: () => ['a+b*(c-d)'],
    lines: [
      [6, 'Turn old `(` into `)` while building the reversed string.', 'Reversed brackets now mirror each other properly.'],
      [21, 'Discard the matching `(` after flushing the bracketed section.', 'Bracketed sub-expressions stay clean without stray `(`.'],
      [23, 'Pop strictly higher precedence, or equal precedence only when the operator is `^`.', 'Associativity is flipped properly for the reversed scan.'],
      [28, 'Reverse the output at the end to turn postfix into prefix.', 'The final string is now in prefix order.'],
    ],
    traps: [
      [23, 'while (!st.isEmpty() && st.peek() != \'(\' && prec.getOrDefault(st.peek(), 0) >= prec.getOrDefault(c, 0))', 'while st and st[-1] != "(" and prec.get(st[-1], 0) >= prec.get(c, 0):', 'Using `>=` for `-` turns `a-b-c` into `-a-bc` (`a-(b-c)`) instead of `--abc` (`(a-b)-c`).'],
      [28, '/* forget reverse */', 'pass', 'Skipping the final reverse returns reversed-postfix instead of prefix notation.'],
    ],
  },
  want: '"+a*b-cd"',
  more: [
    [['a-b-c'], '"--abc"'],
    [['a^b^c'], '"^a^bc"'],
  ],
  run(t) {
    const s = 'a+b*(c-d)';
    const rev = [...s].reverse().map((c) => (c === '(' ? ')' : c === ')' ? '(' : c));
    const prec = { '^': 3, '*': 2, '/': 2, '+': 1, '-': 1 };
    const st = [], out = [];
    t('Step 1: reverse & swap brackets', `"${s}" becomes "${rev.join('')}".`, 10, arr('infix', [...s]), arr('reversed', rev, { hi: all(rev.length, 'on') }));
    for (let i = 0; i < rev.length; i++) {
      const c = rev[i];
      if (/[a-zA-Z0-9]/.test(c)) {
        out.push(c);
        t(`Read '${c}' (operand)`, `Append '${c}' to out.`, 15, arr('reversed', rev, { ptr: { i }, hi: { [i]: 'ok' } }), arr('stack', st), vars({ out: `"${out.join('')}"` }));
      } else if (c === '(') {
        st.push(c);
        t(`Read '('`, 'Push "(" boundary onto st.', 17, arr('reversed', rev, { ptr: { i }, hi: { [i]: 'on' } }), arr('stack', st, { hi: { [st.length - 1]: 'on' } }), vars({ out: `"${out.join('')}"` }));
      } else if (c === ')') {
        const popped = [];
        while (st.length && st.at(-1) !== '(') { const p = st.pop(); popped.push(p); out.push(p); }
        st.pop();
        t(`Read ')'`, `Pop [${popped.join(', ')}] to out and discard '('.`, 21, arr('reversed', rev, { ptr: { i }, hi: { [i]: 'on' } }), arr('stack', st), vars({ out: `"${out.join('')}"` }));
      } else {
        const popped = [];
        while (st.length && st.at(-1) !== '(' && (prec[st.at(-1)] > prec[c] || (prec[st.at(-1)] === prec[c] && c === '^'))) {
          const p = st.pop(); popped.push(p); out.push(p);
        }
        st.push(c);
        const msg = popped.length ? `Pop [${popped.join(', ')}], then push '${c}'.` : `Push '${c}' onto st.`;
        t(`Read '${c}' (operator)`, msg, 25, arr('reversed', rev, { ptr: { i }, hi: { [i]: 'on' } }), arr('stack', st, { hi: { [st.length - 1]: 'on' } }), vars({ out: `"${out.join('')}"` }));
      }
    }
    while (st.length) out.push(st.pop());
    const pre = [...out].reverse().join('');
    t('Step 2: flush stack', `Intermediate output before reverse is "${out.join('')}".`, 27, arr('reversed', rev, { hi: all(rev.length, 'ok') }), arr('stack', st), vars({ out: `"${out.join('')}"` }));
    t('Step 3: reverse output', `Reversing "${out.join('')}" gives prefix "${pre}".`, 28, arr('prefix', [...pre], { hi: all(pre.length, 'ok') }), vars({ out: `"${pre}"` }));
  },
});

// ---------- a89: Next Smaller Element (Nearest Smaller Element to the Left) ----------
addExt({
  n: 'a89', slug: 'next-smaller-element', title: 'Next Smaller Element', topic: T, diff: 'Easy',
  url: 'https://www.interviewbit.com/problems/nearest-smaller-element',
  ask: 'For each element `nums[i]`, find the nearest strictly smaller element to its left (`-1` if none exists).',
  input: 'nums = [4, 5, 2, 10, 8]',
  idea: 'Keep a strictly increasing monotonic stack of earlier values. For each `x`, pop every stacked value `>= x`; the new top is the nearest smaller element on the left.',
  time: 'O(n)', space: 'O(n)',
  code: `
def nearestSmaller(nums):
    st = []
    ans = []
    for x in nums:
        while st and st[-1] >= x:
            st.pop()
        if st:
            ans.append(st[-1])
        else:
            ans.append(-1)
        st.append(x)
    return ans`,
  cpp: C`
vector<int> nearestSmaller(vector<int>& nums) { //@1
    stack<int> st; //@2
    vector<int> ans; //@3
    for (int x : nums) { //@4
        while (!st.empty() && st.top() >= x) //@5
            st.pop(); //@6
        if (!st.empty()) //@7
            ans.push_back(st.top()); //@8
        else //@9
            ans.push_back(-1); //@10
        st.push(x); //@11
    }
    return ans; //@12
}`,
  cppTraps: [
    'while (!st.empty() && st.top() > x)',
    'while (!st.empty() && st.top() <= x)',
  ],
  java: `
int[] nearestSmaller(int[] nums) { //@1
    Deque<Integer> st = new ArrayDeque<>(); //@2
    int[] ans = new int[nums.length]; //@3
    for (int i = 0; i < nums.length; i++) { //@4
        int x = nums[i];
        while (!st.isEmpty() && st.peek() >= x) //@5
            st.pop(); //@6
        if (!st.isEmpty()) //@7
            ans[i] = st.peek(); //@8
        else //@9
            ans[i] = -1; //@10
        st.push(x); //@11
    }
    return ans; //@12
}`,
  easy: [
    [2, 'Maintain a stack of candidate values in strictly increasing order from bottom to top.'],
    [6, 'Any earlier value `>= x` can never be the nearest strictly smaller value for `x` or anything after it, so pop it.'],
    [10, 'Whatever stays on top is the answer (or `-1` if the stack emptied out).'],
    [11, 'Push `x` because it might be the nearest smaller element for later items.'],
  ],
  quiz: [
    { at: 4, q: 'Why do we pop values EQUAL to `x` (using `>=` instead of `>`)?', o: ['Equal values are not strictly smaller', 'To keep the stack shorter only'], a: 0, why: 'If 4 is followed by 4, the answer must be strictly smaller than 4, so equal candidates must be popped.' },
    { at: 3, q: 'Each element is pushed once and popped at most once. What is the total time complexity?', o: ['O(n^2)', 'O(n)', 'O(n log n)'], a: 1, why: 'Amortized work per element is O(1) across the entire scan.' },
  ],
  build: {
    in: () => [[4, 5, 2, 10, 8]],
    lines: [
      [5, 'Pop any earlier candidate that is not strictly smaller than `x`.', 'The monotonic condition is set; now pop those candidates.'],
      [6, 'Discard the dominated element from the stack.', 'Top of stack is now guaranteed strictly smaller than `x`.'],
      [8, 'When the stack is non-empty, its top is the nearest smaller element.', 'Valid answers are recorded; now push `x` as a future candidate.'],
      [11, 'Push `x` onto the stack for upcoming elements.', 'The stack stays strictly increasing as we sweep right.'],
    ],
    traps: [
      [5, 'while (!st.isEmpty() && st.peek() > x)', 'while st and st[-1] > x:', 'Using `>` leaves equal values on the stack, returning `x` itself instead of a strictly smaller value.'],
      [5, 'while (!st.isEmpty() && st.peek() <= x)', 'while st and st[-1] <= x:', 'Popping smaller values turns the stack decreasing and computes nearest GREATER instead of smaller.'],
    ],
  },
  want: '[-1, 4, -1, 2, 2]',
  more: [
    [[[3, 3, 2, 2]], '[-1, -1, -1, -1]'],
    [[[1, 6, 4, 10, 2, 5]], '[-1, 1, 1, 4, 1, 2]'],
  ],
  run(t) {
    const nums = [4, 5, 2, 10, 8], st = [], ans = [];
    t('Start: empty stack', 'st will hold a strictly increasing sequence of candidate smaller values.', 3, arr('nums', nums, { bars: true }), arr('stack', st), arr('ans', ans));
    for (let i = 0; i < nums.length; i++) {
      const x = nums[i], popped = [];
      while (st.length && st.at(-1) >= x) popped.push(st.pop());
      const a = st.length ? st.at(-1) : -1;
      ans.push(a);
      st.push(x);
      const msg = popped.length
        ? `Pop [${popped.join(', ')}] (>= ${x}). Answer is ${a}, then push ${x}.`
        : `Nothing >= ${x} to pop. Answer is ${a}, then push ${x}.`;
      t(`i=${i}, x=${x} -> ${a}`, msg, 11, arr('nums', nums, { bars: true, ptr: { i }, hi: { [i]: 'on' } }), arr('stack', st, { hi: { [st.length - 1]: 'ok' } }), arr('ans', ans, { hi: { [i]: 'ok' } }));
    }
    t('Done!', `Nearest smaller elements to the left: [${ans.join(', ')}].`, 12, arr('nums', nums, { bars: true, hi: all(nums.length, 'ok') }), arr('stack', st), arr('ans', ans, { hi: all(ans.length, 'ok') }));
  },
});

// ---------- a90: Number of NGEs to the right ----------
addExt({
  n: 'a90', slug: 'number-of-nges-to-right', title: 'Number of NGEs to the right', topic: T, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/number-of-greater-elements-to-the-right',
  ask: 'Given `nums` and query `indices`, return for each query index how many elements strictly to its right are strictly greater than `nums[idx]`.',
  input: 'nums = [3, 4, 2, 7, 5, 8, 10, 6], indices = [0, 5]',
  idea: 'For each query index `idx`, scan `j` from `idx + 1` to `n - 1` and count every `nums[j] > nums[idx]`.',
  time: 'O(q * n)', space: 'O(1) extra',
  code: `
def countNGEs(nums, indices):
    ans = []
    for idx in indices:
        cnt = 0
        for j in range(idx + 1, len(nums)):
            if nums[j] > nums[idx]:
                cnt += 1
        ans.append(cnt)
    return ans`,
  cpp: C`
vector<int> countNGEs(vector<int>& nums, vector<int>& indices) { //@1
    vector<int> ans; //@2
    for (int idx : indices) { //@3
        int cnt = 0; //@4
        for (int j = idx + 1; j < (int)nums.size(); j++) { //@5
            if (nums[j] > nums[idx]) //@6
                cnt++; //@7
        }
        ans.push_back(cnt); //@8
    }
    return ans; //@9
}`,
  cppTraps: [
    'if (nums[j] >= nums[idx])',
    'for (int j = 0; j < (int)nums.size(); j++)',
  ],
  java: `
int[] countNGEs(int[] nums, int[] indices) { //@1
    int[] ans = new int[indices.length]; //@2
    for (int k = 0; k < indices.length; k++) { //@3
        int idx = indices[k];
        int cnt = 0; //@4
        for (int j = idx + 1; j < nums.length; j++) { //@5
            if (nums[j] > nums[idx]) //@6
                cnt++; //@7
        }
        ans[k] = cnt; //@8
    }
    return ans; //@9
}`,
  easy: [
    [3, 'Handle each queried index `idx` independently with a fresh counter `cnt = 0`.'],
    [5, 'Only elements strictly to the right count, so start `j` at `idx + 1`.'],
    [7, 'Whenever `nums[j]` is strictly greater than `nums[idx]`, increment `cnt`.'],
    [8, 'Record `cnt` in `ans` before moving to the next query.'],
  ],
  quiz: [
    { at: 2, q: 'Why does the inner loop start at `idx + 1` instead of `0`?', o: ['To avoid counting elements to the left or equal at idx itself', 'To skip negative numbers'], a: 0, why: 'The question asks strictly for greater elements to the RIGHT of idx.' },
    { at: 4, q: 'If nums = [5, 5, 5] and idx = 0, what should the count be?', o: ['2', '3', '0'], a: 2, why: 'Strict inequality `>` excludes equal values, so 0 elements are strictly greater.' },
  ],
  build: {
    in: () => [[3, 4, 2, 7, 5, 8, 10, 6], [0, 5]],
    lines: [
      [4, 'Reset the count for each new query index.', '`cnt` starts at 0 for each query.'],
      [5, 'Scan only positions strictly to the right of `idx`.', 'The inner loop checks every element after `idx`.'],
      [6, 'Count only elements strictly greater than `nums[idx]`.', 'The condition picks out strictly greater elements.'],
      [7, 'Increment the count when a greater element is found.', '`cnt` now tallies every qualifying element on the right.'],
    ],
    traps: [
      [6, 'if (nums[j] >= nums[idx])', 'if nums[j] >= nums[idx]:', 'Using `>=` counts equal elements as greater, inflating answers when duplicates appear.'],
      [5, 'for (int j = 0; j < nums.length; j++)', 'for j in range(len(nums)):', 'Starting at 0 counts greater elements to the LEFT of `idx` as well as the right.'],
    ],
  },
  want: '[6, 1]',
  more: [
    [[[5, 5, 5, 6], [0, 1, 3]], '[1, 1, 0]'],
    [[[9, 2, 5, 3], [1]], '[2]'],
  ],
  run(t) {
    const nums = [3, 4, 2, 7, 5, 8, 10, 6], indices = [0, 5], ans = [];
    t('Start: queries [0, 5]', 'Count how many values to the right of each query index are strictly larger.', 2, arr('nums', nums, { bars: true }), arr('indices', indices), arr('ans', ans));
    for (let k = 0; k < indices.length; k++) {
      const idx = indices[k];
      let cnt = 0;
      const hi = { [idx]: 'on' };
      t(`Query idx = ${idx} (value ${nums[idx]})`, `Scan right from j = ${idx + 1} to ${nums.length - 1}.`, 4, arr('nums', nums, { bars: true, ptr: { idx }, hi }), arr('indices', indices, { ptr: { k }, hi: { [k]: 'on' } }), vars({ cnt }));
      for (let j = idx + 1; j < nums.length; j++) {
        if (nums[j] > nums[idx]) {
          hi[j] = 'ok';
          cnt++;
        } else {
          hi[j] = 'dim';
        }
      }
      ans.push(cnt);
      t(`idx = ${idx} -> ${cnt} greater`, `Highlighted green bars are strictly greater than ${nums[idx]}.`, 8, arr('nums', nums, { bars: true, ptr: { idx }, hi }), arr('indices', indices, { ptr: { k }, hi: { [k]: 'ok' } }), arr('ans', ans, { hi: { [k]: 'ok' } }), vars({ cnt }));
    }
    t('Done!', `Counts for indices [0, 5] are [${ans.join(', ')}].`, 9, arr('nums', nums, { bars: true, hi: all(nums.length, 'ok') }), arr('ans', ans, { hi: all(ans.length, 'ok') }));
  },
});

// ---------- a91: The Celebrity Problem ----------
addExt({
  n: 'a91', slug: 'the-celebrity-problem', title: 'The Celebrity Problem', topic: T, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/word-break',
  ask: 'Given an `n x n` matrix `M` where `M[a][b] == 1` means person `a` knows person `b`, find the celebrity (known by everyone else, knows no one else), or return `-1`.',
  input: 'M = [[0, 1, 1, 0], [0, 0, 0, 0], [0, 1, 0, 0], [1, 1, 0, 0]]',
  idea: 'Start pointers `top = 0` and `down = n - 1`. If `top` knows `down`, `top` cannot be the celebrity (`top += 1`); otherwise `down` cannot be (`down -= 1`). Verify the sole survivor against the full row and column.',
  time: 'O(n)', space: 'O(1)',
  code: `
def celebrity(M):
    n = len(M)
    top = 0
    down = n - 1
    while top < down:
        if M[top][down] == 1:
            top += 1
        else:
            down -= 1
    cand = top
    for i in range(n):
        if i == cand:
            continue
        if M[cand][i] == 1 or M[i][cand] == 0:
            return -1
    return cand`,
  cpp: C`
int celebrity(vector<vector<int>>& M) { //@1
    int n = M.size(); //@2
    int top = 0; //@3
    int down = n - 1; //@4
    while (top < down) { //@5
        if (M[top][down] == 1) //@6
            top++; //@7
        else //@8
            down--; //@9
    }
    int cand = top; //@10
    for (int i = 0; i < n; i++) { //@11
        if (i == cand) //@12
            continue; //@13
        if (M[cand][i] == 1 || M[i][cand] == 0) //@14
            return -1; //@15
    }
    return cand; //@16
}`,
  cppTraps: [
    'if (M[cand][i] == 1 && M[i][cand] == 0)',
    'if (M[top][down] == 0)',
  ],
  java: `
int celebrity(int[][] M) { //@1
    int n = M.length; //@2
    int top = 0; //@3
    int down = n - 1; //@4
    while (top < down) { //@5
        if (M[top][down] == 1) //@6
            top++; //@7
        else //@8
            down--; //@9
    }
    int cand = top; //@10
    for (int i = 0; i < n; i++) { //@11
        if (i == cand) //@12
            continue; //@13
        if (M[cand][i] == 1 || M[i][cand] == 0) //@14
            return -1; //@15
    }
    return cand; //@16
}`,
  easy: [
    [5, 'Every comparison eliminates one person: if `top` knows `down`, drop `top`; otherwise `top` does not know `down`, so drop `down`.'],
    [10, 'When the two pointers meet, only `cand = top` can possibly be the celebrity.'],
    [15, 'Double-check `cand` in one pass: row `cand` must be all 0s and column `cand` must be all 1s (ignoring the diagonal).'],
  ],
  quiz: [
    { at: 2, q: 'If M[top][down] == 1 (top knows down), who is eliminated?', o: ['top (celebrities know nobody)', 'down (being known is good)'], a: 0, why: 'A celebrity knows no one else, so knowing down immediately disqualifies top.' },
    { at: 5, q: 'Why do we still need the verification loop after two pointers converge?', o: ['To find a second celebrity', 'Because elimination only rules out non-celebrities; there might be NO celebrity at all'], a: 1, why: 'The sole survivor could still fail either the row-all-0 or column-all-1 requirement.' },
  ],
  build: {
    in: () => [[[0, 1, 1, 0], [0, 0, 0, 0], [0, 1, 0, 0], [1, 1, 0, 0]]],
    view: { grid: ['M'] },
    lines: [
      [5, 'Keep eliminating until only one candidate remains.', 'The loop pairs `top` against `down` until they meet.'],
      [6, 'Test whether `top` knows `down`.', 'Each check decides which pointer gets eliminated.'],
      [9, 'When `top` does not know `down`, eliminate `down`.', 'Exactly one person survives when `top == down`.'],
      [14, 'Reject `cand` if they know anyone OR someone does not know them.', 'Verification catches inputs with no celebrity.'],
    ],
    traps: [
      [14, 'if (M[cand][i] == 1 && M[i][cand] == 0)', 'if M[cand][i] == 1 and M[i][cand] == 0:', 'Using `and` lets a fake celebrity pass when they only break one of the two rules (e.g., everyone avoids them or they know someone).'],
      [6, 'if (M[top][down] == 0)', 'if M[top][down] == 0:', 'Flipping the test drops `top` when `top` does NOT know `down`, potentially eliminating the real celebrity.'],
    ],
  },
  want: '1',
  more: [
    [[[[0, 1], [1, 0]]], '-1'],
    [[[[0, 0], [1, 0]]], '0'],
  ],
  run(t) {
    const M = [
      [0, 1, 1, 0],
      [0, 0, 0, 0],
      [0, 1, 0, 0],
      [1, 1, 0, 0],
    ];
    const n = M.length;
    const labels = ['P0', 'P1', 'P2', 'P3'];
    let top = 0, down = n - 1;
    t('Start: knows matrix M', 'M[r][c] = 1 means person r knows person c. Start top = 0, down = 3.', 4, grid('knows', M, { rows: labels, cols: labels, hi: { '0,3': 'on' } }), vars({ top, down }));
    while (top < down) {
      const k = M[top][down];
      if (k === 1) {
        t(`M[${top}][${down}] == 1`, `P${top} knows P${down}, so P${top} cannot be the celebrity. top -> ${top + 1}.`, 7, grid('knows', M, { rows: labels, cols: labels, hi: { [`${top},${down}`]: 'no' } }), vars({ top: top + 1, down, elim: `P${top}` }));
        top++;
      } else {
        t(`M[${top}][${down}] == 0`, `P${top} does not know P${down}, so P${down} cannot be the celebrity. down -> ${down - 1}.`, 9, grid('knows', M, { rows: labels, cols: labels, hi: { [`${top},${down}`]: 'ok' } }), vars({ top, down: down - 1, elim: `P${down}` }));
        down--;
      }
    }
    const cand = top;
    const hi = {};
    for (let i = 0; i < n; i++) {
      if (i === cand) continue;
      hi[`${cand},${i}`] = M[cand][i] === 0 ? 'ok' : 'no';
      hi[`${i},${cand}`] = M[i][cand] === 1 ? 'ok' : 'no';
    }
    t(`Verify candidate P${cand}`, `Check row ${cand} is all 0s (knows no one) and col ${cand} is all 1s (known by all).`, 14, grid('knows', M, { rows: labels, cols: labels, hi }), vars({ cand }));
    t(`Celebrity found: P${cand}`, `P${cand} passes both checks, so return ${cand}.`, 16, grid('knows', M, { rows: labels, cols: labels, hi }), vars({ result: cand }));
  },
});
