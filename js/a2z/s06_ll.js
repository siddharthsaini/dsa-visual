// Striver's A2Z Sheet · Step 6 : Learn LinkedList [Single LL, Double LL, Medium, Hard Problems] (12 new problems)
import { addA2Z } from './reg.js';
import { arr, list, map, vars, all, rng } from '../trace.js';
import { listOf, Obj } from '../pyrun.js';
import { flat } from '../build-run.js';

const T = 'Step 6 : Learn LinkedList [Single LL, Double LL, Medium, Hard Problems]';
const listOut = (_, r) => (r ? flat(r) : r);
const ListNodeLib = { ListNode: (val = 0, next = null) => new Obj(null, { val, next }) };
const NodeLib = { Node: (val = 0, next = null, random = null) => new Obj(null, { val, next, random }) };

const makeCycle = (vals, pos) => {
  const head = listOf(vals);
  if (pos < 0) return head;
  let tail = head;
  let entry = head;
  for (let i = 0; i < pos; i++) entry = entry.a.next;
  while (tail.a.next) tail = tail.a.next;
  tail.a.next = entry;
  return head;
};

const makeIntersect = (valsA, valsB, shared) => {
  const tail = listOf(shared);
  const attach = (h) => {
    if (!h) return tail;
    let c = h;
    while (c.a.next) c = c.a.next;
    c.a.next = tail;
    return h;
  };
  return [attach(listOf(valsA)), attach(listOf(valsB))];
};

const makeRandom = (pairs) => {
  if (!pairs.length) return null;
  const ns = pairs.map(([val]) => new Obj(null, { val, next: null, random: null }));
  ns.forEach((n, i) => {
    if (i + 1 < ns.length) n.a.next = ns[i + 1];
    const r = pairs[i][1];
    if (r !== null) n.a.random = ns[r];
  });
  return ns[0];
};

const cloneOut = ([head], r) => {
  if (!r) return null;
  const orig = new Set();
  const idx = new Map();
  const res = [];
  for (let n = head; n; n = n.a.next) orig.add(n);
  for (let n = r, i = 0; n && !idx.has(n); n = n.a.next, i++) idx.set(n, i);
  for (const [n] of idx) {
    res.push([n.a.val, n.a.random ? (idx.has(n.a.random) ? idx.get(n.a.random) : -1) : -1, orig.has(n) ? 0 : 1]);
  }
  return res;
};

// ---------- 237 ----------
addA2Z({
  n: 237, slug: 'delete-node-in-a-linked-list', title: 'Deleting a node in LinkedList', topic: T, diff: 'Medium',
  ask: 'Remove a given non-tail node from a singly linked list when you are not given the node before it.',
  input: 'head = 4 → 5 → 1 → 9, node = 5',
  idea: 'You cannot rewire the previous arrow, so disguise this node as the next node and bypass the next node instead.',
  time: 'O(1)', space: 'O(1)',
  code: `
def deleteNode(head, node):
    node.val = node.next.val
    node.next = node.next.next`,
  java: `
public void deleteNode(ListNode head, ListNode node) { //@1
    node.val = node.next.val; //@2
    node.next = node.next.next; //@3
}`,
  easy: [
    [2, 'Copy the value from the next node into the node you want to remove.'],
    [3, 'Skip over the next node by pointing past it.'],
  ],
  quiz: [
    { at: 1, q: 'Why can we not just set the previous node’s next pointer?', o: ['We only have a pointer to the target node', 'The list is sorted'], a: 0, why: 'In a singly linked list, arrows only point forward, so we cannot step back to the previous node.' },
    { at: 2, q: 'Right after copying node.next.val into node.val, what does the list look like?', o: ['4 → 1 → 9', '4 → 1 → 1 → 9', '4 → 5 → 9'], a: 1, why: 'Both nodes now hold 1 until we skip the duplicate node.' },
  ],
  want: '[4, 1, 9]',
  more: [
    [() => { const h = listOf([4, 5, 1, 9]); return [h, h.a.next.a.next]; }, '[4, 5, 9]'],
    [() => { const h = listOf([1, 2, 3]); return [h, h]; }, '[2, 3]'],
  ],
  build: {
    in: () => { const h = listOf([4, 5, 1, 9]); return [h, h.a.next]; },
    out: ([head]) => flat(head),
    lines: [
      [2, 'We cannot step backward. How can this node take the identity of its neighbour?', 'This node now looks like the next node, so there is a temporary duplicate.'],
      [3, 'The duplicate next node is no longer needed. Skip past it.', 'The target value is gone and the chain stays connected.'],
    ],
    traps: [
      [2, 'node = node.next;', 'node = node.next', 'Moving the local pointer does not change any node or arrow in the list.'],
      [3, 'node.next = null;', 'node.next = None', 'Setting next to empty cuts off the rest of the list instead of skipping just one node.'],
    ],
  },
  run(t) {
    const v = [4, 5, 1, 9];
    t('Target node', 'We want to remove node 5, but we have no pointer to node 4 before it.', 1, list('list', v, { ptr: { node: 1 }, hi: { 1: 'bad' } }));
    const v2 = [4, 1, 1, 9];
    t('Copy next value', 'Overwrite node 5 with its neighbour’s value (1). Now index 2 is a duplicate.', 2, list('list', v2, { ptr: { node: 1 }, hi: { 1: 'on', 2: 'on' } }));
    t('Skip the duplicate', 'Point `node.next` past index 2 directly to node 9.', 3, list('list', v2, { ptr: { node: 1 }, gone: [2], hi: { 1: 'ok', 3: 'ok' } }));
    t('Deleted in O(1)', 'The chain now reads 4 → 1 → 9 with no traversal.', 3, list('list', [4, 1, 9], { hi: all(3, 'ok') }));
  },
});

// ---------- 876 ----------
addA2Z({
  n: 876, slug: 'middle-of-the-linked-list', title: 'Middle of a LinkedList [TortoiseHare Method]', topic: T, diff: 'Easy',
  ask: 'Return the middle node of a singly linked list. For even lengths, return the second middle node.',
  input: 'head = 1 → 2 → 3 → 4 → 5',
  idea: 'Move slow one step and fast two steps at a time. When fast reaches the end, slow stands right on the middle.',
  time: 'O(n)', space: 'O(1)',
  code: `
def middleNode(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow`,
  java: `
public ListNode middleNode(ListNode head) { //@1
    ListNode slow = head, fast = head; //@2
    while (fast != null && fast.next != null) { //@3
        slow = slow.next; //@4
        fast = fast.next.next; //@5
    }
    return slow; //@6
}`,
  easy: [
    [2, 'Place both slow and fast pointers at the head.'],
    [5, 'Keep moving slow by one node and fast by two nodes while fast can jump.'],
    [6, 'When fast reaches the end, slow is at the middle node.'],
  ],
  quiz: [
    { at: 1, q: 'Why do we check both fast and fast.next in the loop condition?', o: ['To avoid jumping past None with fast.next.next', 'To make slow move faster'], a: 0, why: 'If fast is on the last node, fast.next is None and fast.next.next would crash.' },
    { at: 3, q: 'When fast reaches node 5 (the end), where is slow?', o: ['Node 2', 'Node 3', 'Node 4'], a: 1, why: 'fast took 2 double-steps (4 nodes), so slow took 2 single-steps (2 nodes) to node 3.' },
  ],
  want: '[3, 4, 5]',
  more: [
    [() => [listOf([1, 2, 3, 4, 5, 6])], '[4, 5, 6]'],
    [() => [listOf([1])], '[1]'],
  ],
  build: {
    in: () => [listOf([1, 2, 3, 4, 5])],
    out: listOut,
    lines: [
      [2, 'Start both the tortoise and the hare at the head.', 'Both pointers start together, but do not move yet.'],
      [3, 'Keep looping only while fast can safely take two steps.', 'The loop guard checks both fast and the node after it.'],
      [5, 'The tortoise moves one step; how many steps does the hare take?', 'fast moves at twice slow’s speed so slow lands at the midpoint.'],
      [6, 'When the loop finishes, which pointer holds the answer?', 'slow is returned, standing right on the middle node.'],
    ],
    traps: [
      [3, 'while (fast != null) {', 'while fast:', 'On odd-length lists fast lands on the last node, so fast.next is None and fast.next.next crashes.'],
      [5, 'fast = fast.next;', 'fast = fast.next', 'If both pointers move one step at a time, slow reaches the end instead of the middle.'],
    ],
  },
  run(t) {
    const v = [1, 2, 3, 4, 5];
    let slow = 0;
    let fast = 0;
    t('Start at the head', '`slow` and `fast` both begin at node 1.', 2, list('list', v, { ptr: { slow, fast } }));
    while (fast < v.length && fast + 1 < v.length) {
      slow++;
      fast += 2;
      t('Tortoise +1, Hare +2', `\`slow\` steps to ${v[slow]}, \`fast\` jumps to ${v[fast]}.`, 5, list('list', v, { ptr: { slow, fast }, hi: { [slow]: 'on', [fast]: 'on' } }));
    }
    t('Middle found', `\`fast\` cannot jump two steps anymore. \`slow\` rests on node ${v[slow]}.`, 6, list('list', v, { ptr: { slow, fast }, hi: { [slow]: 'ok' } }));
  },
});

// ---------- 141 ----------
addA2Z({
  n: 141, slug: 'linked-list-cycle', title: 'Detect a loop in LL', topic: T, diff: 'Easy',
  ask: 'Return True if a singly linked list contains a cycle (a node whose next pointer leads back to an earlier node).',
  input: 'head = 3 → 2 → 0 → -4 (tail points back to node 2)',
  idea: 'Run a slow pointer and a fast pointer. In a loop, fast closes the gap by one node every turn, so they must meet.',
  time: 'O(n)', space: 'O(1)',
  code: `
def hasCycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False`,
  java: `
public boolean hasCycle(ListNode head) { //@1
    ListNode slow = head, fast = head; //@2
    while (fast != null && fast.next != null) { //@3
        slow = slow.next; //@4
        fast = fast.next.next; //@5
        if (slow == fast) //@6
            return true; //@7
    }
    return false; //@8
}`,
  easy: [
    [2, 'Start slow and fast pointers at the head.'],
    [5, 'Move slow by one step and fast by two steps each round.'],
    [7, 'If both pointers ever land on the same node object, there is a cycle.'],
    [8, 'If fast reaches the end, there is no cycle.'],
  ],
  quiz: [
    { at: 1, q: 'Why must fast and slow eventually meet if there is a cycle?', o: ['fast gains 1 node per step inside the loop', 'They move at the same speed'], a: 0, why: 'Because fast moves 2 steps and slow moves 1, their distance inside the cycle shrinks by 1 each step.' },
    { at: 4, q: 'Why do we compare node identity (slow is fast) instead of values?', o: ['Different nodes can share the same value', 'Values cannot be compared'], a: 0, why: 'An acyclic list could have duplicate values like 1 → 2 → 1 → 2.' },
  ],
  want: 'True',
  more: [
    [() => [makeCycle([1, 2, 3, 2, 3], -1)], 'False'],
    [() => [makeCycle([1, 2], 0)], 'True'],
  ],
  build: {
    in: () => [makeCycle([3, 2, 0, -4], 1)],
    lines: [
      [2, 'Put both runners at the head of the list.', 'Both pointers start on node 3.'],
      [3, 'Keep running as long as fast has two steps ahead.', 'Stops cleanly if there is no cycle.'],
      [6, 'How do we recognize that the fast runner lapped the slow runner?', 'Compare the actual node objects, not just their numbers.'],
      [7, 'They landed on the exact same node. What does that mean?', 'Cycle confirmed — return True immediately.'],
      [8, 'The loop ended because fast hit the end.', 'No cycle exists — return False.'],
    ],
    traps: [
      [3, 'while (slow != null && fast != null) {', 'while slow and fast:', 'On a list with no cycle, fast can sit on the last node where fast.next is None, causing a crash.'],
      [6, 'if (slow.val == fast.val)', 'if slow.val == fast.val:', 'Two different nodes can hold the same value in a straight list with no loop.'],
    ],
  },
  run(t) {
    const v = [3, 2, 0, -4];
    const next = [1, 2, 3, 1];
    let slow = 0;
    let fast = 0;
    t('Cycle enters at node 2', 'The tail `-4` loops back to node `2`. Both pointers start at `3`.', 2, list('list', v, { ptr: { slow, fast }, hi: { 1: 'on' } }), vars({ tail_next: 'node 2' }));
    for (let step = 1; step <= 3; step++) {
      slow = next[slow];
      fast = next[next[fast]];
      const hit = slow === fast;
      t(hit ? 'Pointers collide!' : `Step ${step}`, hit ? `Both landed on node \`${v[slow]}\`. Cycle detected!` : `\`slow\` → ${v[slow]}, \`fast\` → ${v[fast]}.`, hit ? 7 : 5, list('list', v, { ptr: { slow, fast }, hi: { [slow]: hit ? 'ok' : 'on', [fast]: hit ? 'ok' : 'on' } }), vars({ step, tail_next: 'node 2', same_node: hit }));
      if (hit) break;
    }
    t('Return True', 'Constant space, no hash set required.', 7, list('list', v, { ptr: { slow, fast }, hi: { [slow]: 'ok' } }), vars({ answer: 'True' }));
  },
});

// ---------- 142 ----------
addA2Z({
  n: 142, slug: 'linked-list-cycle-ii', title: 'Find the starting point in LL', topic: T, diff: 'Medium',
  ask: 'If a linked list has a cycle, return the node where the cycle begins; otherwise return None.',
  input: 'head = 3 → 2 → 0 → -4 (tail points back to node 2)',
  idea: 'Find the meeting point with slow/fast. Then reset one pointer to head and advance both one step at a time — they meet at the cycle start.',
  time: 'O(n)', space: 'O(1)',
  code: `
def detectCycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            slow = head
            while slow is not fast:
                slow = slow.next
                fast = fast.next
            return slow
    return None`,
  java: `
public ListNode detectCycle(ListNode head) { //@1
    ListNode slow = head, fast = head; //@2
    while (fast != null && fast.next != null) { //@3
        slow = slow.next; //@4
        fast = fast.next.next; //@5
        if (slow == fast) { //@6
            slow = head; //@7
            while (slow != fast) { //@8
                slow = slow.next; //@9
                fast = fast.next; //@10
            }
            return slow; //@11
        }
    }
    return null; //@12
}`,
  easy: [
    [6, 'Run slow (+1) and fast (+2) until they meet inside the cycle.'],
    [7, 'Move slow back to the head while keeping fast at the meeting point.'],
    [11, 'Step both forward by one node; the node where they meet again is the cycle start.'],
  ],
  quiz: [
    { at: 4, q: 'After slow and fast meet at -4, where do we reset slow?', o: ['To the tail', 'Back to head (node 3)', 'Leave it at -4'], a: 1, why: 'The distance from head to the cycle entry equals the distance from the meeting point to the entry (mod cycle length).' },
    { at: 5, q: 'Now both pointers move at what speed?', o: ['Both +1', 'slow +1, fast +2'], a: 0, why: 'Moving both by one step guarantees they arrive at the cycle entry together.' },
  ],
  want: 'node 2',
  more: [
    [() => [makeCycle([1, 2, 3, 4], -1)], 'None'],
    [() => [makeCycle([1, 2], 0)], 'node 1'],
    [() => [makeCycle([1, 2, 3, 4, 5], 2)], 'node 3'],
  ],
  build: {
    in: () => [makeCycle([3, 2, 0, -4], 1)],
    lines: [
      [3, 'Keep advancing slow and fast while fast can jump two nodes.', 'Phase 1 loop runs until they meet or hit the end.'],
      [6, 'Check whether the two runners met inside a loop.', 'Only enters phase 2 when a cycle is proven.'],
      [7, 'Reset slow back to the start of the list.', 'Now head-to-entry and meeting-to-entry match up.'],
      [8, 'Walk both pointers one step at a time until they meet again.', 'They meet precisely on the cycle entry node.'],
      [11, 'Return the node where the second meeting happened.', 'Gives the exact starting node of the cycle.'],
    ],
    traps: [
      [7, 'slow = slow.next;', 'slow = slow.next', 'Without resetting slow to head, the two pointers chase from the wrong spot and miss the cycle start.'],
      [11, 'return head;', 'return head', 'Returning head gives node 3 instead of node 2, where the cycle actually begins.'],
    ],
  },
  run(t) {
    const v = [3, 2, 0, -4];
    const next = [1, 2, 3, 1];
    let slow = 0;
    let fast = 0;
    t('Phase 1: Find meeting point', 'Tail `-4` loops to node `2`. Start both runners at `3`.', 2, list('list', v, { ptr: { slow, fast } }), vars({ tail_next: 'node 2', phase: 1 }));
    while (true) {
      slow = next[slow];
      fast = next[next[fast]];
      const hit = slow === fast;
      t(hit ? 'Met inside the cycle' : 'Advance runners', hit ? `Collision at node \`${v[slow]}\`.` : `\`slow\` → ${v[slow]}, \`fast\` → ${v[fast]}.`, hit ? 6 : 5, list('list', v, { ptr: { slow, fast }, hi: { [slow]: hit ? 'ok' : 'on', [fast]: hit ? 'ok' : 'on' } }), vars({ tail_next: 'node 2', phase: 1 }));
      if (hit) break;
    }
    slow = 0;
    t('Phase 2: Reset slow to head', '`slow` jumps back to `3`; `fast` stays at `-4`. Both will move +1.', 7, list('list', v, { ptr: { slow, fast }, hi: { [slow]: 'on', [fast]: 'on' } }), vars({ tail_next: 'node 2', phase: 2 }));
    while (slow !== fast) {
      slow = next[slow];
      fast = next[fast];
      t('Step both +1', slow === fast ? `They meet at node \`${v[slow]}\` — the cycle entry!` : `\`slow\` → ${v[slow]}, \`fast\` → ${v[fast]}.`, slow === fast ? 11 : 9, list('list', v, { ptr: { slow, fast }, hi: { [slow]: slow === fast ? 'ok' : 'on' } }), vars({ tail_next: 'node 2', phase: 2 }));
    }
    t('Cycle starts at node 2', 'Two short passes, O(1) extra space.', 11, list('list', v, { ptr: { entry: slow }, hi: { [slow]: 'ok' } }), vars({ answer: 'node 2' }));
  },
});

// ---------- 234 ----------
addA2Z({
  n: 234, slug: 'palindrome-linked-list', title: 'Check if LL is palindrome or not', topic: T, diff: 'Easy',
  ask: 'Determine whether a singly linked list reads the same forward and backward in O(1) extra space.',
  input: 'head = 1 → 2 → 3 → 2 → 1',
  idea: 'Find the middle with slow/fast, reverse the second half in place, then compare both halves node by node.',
  time: 'O(n)', space: 'O(1)',
  code: `
def isPalindrome(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    prev = None
    while slow:
        nxt = slow.next
        slow.next = prev
        prev = slow
        slow = nxt
    left = head
    while prev:
        if left.val != prev.val:
            return False
        left = left.next
        prev = prev.next
    return True`,
  java: `
public boolean isPalindrome(ListNode head) { //@1
    ListNode slow = head, fast = head; //@2
    while (fast != null && fast.next != null) { //@3
        slow = slow.next; //@4
        fast = fast.next.next; //@5
    }
    ListNode prev = null; //@6
    while (slow != null) { //@7
        ListNode nxt = slow.next; //@8
        slow.next = prev; //@9
        prev = slow; //@10
        slow = nxt; //@11
    }
    ListNode left = head; //@12
    while (prev != null) { //@13
        if (left.val != prev.val) //@14
            return false; //@15
        left = left.next; //@16
        prev = prev.next; //@17
    }
    return true; //@18
}`,
  easy: [
    [5, 'Find the middle of the list with slow and fast pointers.'],
    [11, 'Reverse the second half starting from slow so it reads inward from the end.'],
    [17, 'Walk left from the front and prev from the reversed back, comparing values.'],
    [18, 'If every pair matches, return True.'],
  ],
  quiz: [
    { at: 3, q: 'After reversing the second half, which pointer stands at the original tail?', o: ['slow', 'prev'], a: 1, why: 'slow walks past the end to None; prev stays on the last node turned around.' },
    { at: 4, q: 'Why do we loop while prev is not None instead of while left is not None?', o: ['The reversed half is the shorter or equal half', 'left is always None'], a: 0, why: 'The second half ends at None after reversal, while the first half’s last node still links inward.' },
  ],
  want: 'True',
  more: [
    [() => [listOf([1, 2, 2, 1])], 'True'],
    [() => [listOf([1, 2, 3, 1])], 'False'],
    [() => [listOf([1, 2])], 'False'],
  ],
  build: {
    in: () => [listOf([1, 2, 3, 2, 1])],
    lines: [
      [3, 'Keep moving slow and fast until fast reaches the end.', 'Locates the start of the second half.'],
      [7, 'Keep reversing nodes while slow has not reached the end.', 'Walks through the entire second half to reverse it.'],
      [9, 'Turn the current node’s arrow backward.', 'Links of the second half flip around.'],
      [13, 'Loop through every node of the reversed second half.', 'Compares mirror pairs from both ends inward.'],
      [15, 'A pair of values did not match. What should we return?', 'Exits early with False on the first mismatch.'],
    ],
    traps: [
      [9, 'slow.next = nxt;', 'slow.next = nxt', 'Pointing back to nxt leaves the second half unchanged, so only the very last node is compared against the first.'],
      [15, 'return true;', 'return True', 'Returning True on a mismatch accepts non-palindromes like 1 → 2 → 3 → 1.'],
    ],
  },
  run(t) {
    const v = [1, 2, 3, 2, 1];
    let slow = 0;
    let fast = 0;
    t('Find the middle', 'Start `slow` and `fast` at node 1.', 2, list('list', v, { ptr: { slow, fast } }));
    while (fast < v.length && fast + 1 < v.length) {
      slow++;
      fast += 2;
      t('Move slow +1, fast +2', `\`slow\` → ${v[slow]}, \`fast\` → ${v[fast]}.`, 4, list('list', v, { ptr: { slow, fast }, hi: { [slow]: 'on', [fast]: 'on' } }));
    }
    const first = v.slice(0, slow);
    const second = v.slice(slow).reverse();
    t('Reverse second half', 'The back half (`3 → 2 → 1`) is flipped into `1 → 2 → 3` starting at `prev`.', 11, arr('first half', first), arr('reversed second', second, { hi: all(second.length, 'on') }));
    for (let i = 0; i < first.length; i++) {
      t(`Compare ${first[i]} vs ${second[i]}`, `${first[i]} == ${second[i]} — mirror pair matches!`, 14, arr('first half', first, { ptr: { left: i }, hi: { [i]: 'ok' } }), arr('reversed second', second, { ptr: { prev: i }, hi: { [i]: 'ok' } }));
    }
    t('Palindrome confirmed', 'Every mirror pair matched with O(1) extra space.', 18, list('list', v, { hi: all(v.length, 'ok') }), vars({ answer: 'True' }));
  },
});

// ---------- 19 ----------
addA2Z({
  n: 19, slug: 'remove-nth-node-from-end-of-list', title: 'Remove Nth node from the back of the LL', topic: T, diff: 'Medium',
  ask: 'Remove the n-th node from the end of a singly linked list in one pass and return the head.',
  input: 'head = 1 → 2 → 3 → 4 → 5, n = 2',
  idea: 'Give fast a gap of n nodes ahead of slow starting from a dummy node. When fast hits the last node, slow sits right before the target.',
  time: 'O(n)', space: 'O(1)',
  code: `
def removeNthFromEnd(head, n):
    dummy = ListNode(0, head)
    slow = fast = dummy
    for _ in range(n):
        fast = fast.next
    while fast.next:
        slow = slow.next
        fast = fast.next
    slow.next = slow.next.next
    return dummy.next`,
  java: `
public ListNode removeNthFromEnd(ListNode head, int n) { //@1
    ListNode dummy = new ListNode(0, head); //@2
    ListNode slow = dummy, fast = dummy; //@3
    for (int i = 0; i < n; i++) //@4
        fast = fast.next; //@5
    while (fast.next != null) { //@6
        slow = slow.next; //@7
        fast = fast.next; //@8
    }
    slow.next = slow.next.next; //@9
    return dummy.next; //@10
}`,
  easy: [
    [2, 'Add a dummy node before head so removing the very first node works seamlessly.'],
    [5, 'Move fast n steps ahead to open a fixed gap between slow and fast.'],
    [8, 'Slide both pointers together until fast reaches the last node.'],
    [10, 'Bypass slow.next and return dummy.next.'],
  ],
  quiz: [
    { at: 1, q: 'Why do we put a dummy node before head?', o: ['To handle removing the head node cleanly', 'To sort the list'], a: 0, why: 'Even when n equals the list length, slow stays on dummy right before head.' },
    { at: 5, q: 'When fast reaches the last node (5), which node is slow.next?', o: ['Node 3', 'Node 4', 'Node 5'], a: 1, why: 'The gap is n = 2 nodes, so slow stops at 3, right before the 2nd-from-end node 4.' },
  ],
  want: '[1, 2, 3, 5]',
  more: [
    [() => [listOf([1, 2]), 2], '[2]'],
    [() => [listOf([1]), 1], 'None'],
    [() => [listOf([1, 2]), 1], '[1]'],
  ],
  build: {
    in: () => [listOf([1, 2, 3, 4, 5]), 2],
    out: listOut,
    lib: ListNodeLib,
    lines: [
      [2, 'Create a sentinel node sitting right before head.', 'Protects the head-removal edge case.'],
      [4, 'Advance fast n times before slow starts moving.', 'Creates a gap of n nodes between the pointers.'],
      [6, 'Keep sliding both pointers until fast lands on the last node.', 'slow will stop right before the node to delete.'],
      [9, 'Cut out the target node by jumping over it.', 'The n-th node from the end is unlinked.'],
      [10, 'Return the real head after the dummy node.', 'Works even when the original head was removed.'],
    ],
    traps: [
      [6, 'while (fast != null) {', 'while fast:', 'fast runs past the last node to None, so slow stops on the target instead of before it.'],
      [10, 'return head;', 'return head', 'If the first node itself is removed, head still points at the deleted node.'],
    ],
  },
  run(t) {
    const v = ['D', 1, 2, 3, 4, 5];
    let slow = 0;
    let fast = 0;
    const n = 2;
    t('Add dummy node', 'Start `slow` and `fast` on dummy `D` before node 1.', 3, list('list', v, { ptr: { slow, fast } }), vars({ n }));
    for (let i = 1; i <= n; i++) {
      fast++;
      t('Open the gap', `Advance \`fast\` (${i}/${n}).`, 5, list('list', v, { ptr: { slow, fast }, hi: { [fast]: 'on' } }), vars({ gap: fast - slow }));
    }
    while (fast < v.length - 1) {
      slow++;
      fast++;
      t('Slide window together', `Both step forward: \`slow\` → ${v[slow]}, \`fast\` → ${v[fast]}.`, 8, list('list', v, { ptr: { slow, fast }, hi: { [slow]: 'on', [fast]: 'on' } }), vars({ gap: fast - slow }));
    }
    t('Fast hit the tail', `\`slow\` sits on node 3, right before target node 4.`, 6, list('list', v, { ptr: { slow, fast }, hi: { [slow]: 'on', [slow + 1]: 'bad' } }));
    t('Bypass node 4', 'Point `slow.next` over node 4 directly to node 5.', 9, list('list', v, { ptr: { slow }, gone: [slow + 1], hi: { [slow]: 'ok', [slow + 2]: 'ok' } }));
    t('Return dummy.next', 'Result is `1 → 2 → 3 → 5`.', 10, list('result', [1, 2, 3, 5], { hi: all(4, 'ok') }));
  },
});

// ---------- 148 ----------
addA2Z({
  n: 148, slug: 'sort-list', title: 'Sort LL', topic: T, diff: 'Medium',
  ask: 'Sort a singly linked list in ascending order in O(n log n) time.',
  input: 'head = 4 → 2 → 1 → 3',
  idea: 'Merge sort fits linked lists naturally: split at the middle with slow/fast, recursively sort each half, then merge the two sorted chains.',
  time: 'O(n log n)', space: 'O(log n)',
  code: `
def sortList(head):
    if not head or not head.next:
        return head
    slow, fast = head, head.next
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    mid = slow.next
    slow.next = None
    left = sortList(head)
    right = sortList(mid)
    dummy = ListNode(0)
    tail = dummy
    while left and right:
        if left.val <= right.val:
            tail.next = left
            left = left.next
        else:
            tail.next = right
            right = right.next
        tail = tail.next
    tail.next = left or right
    return dummy.next`,
  java: `
public ListNode sortList(ListNode head) { //@1
    if (head == null || head.next == null) //@2
        return head; //@3
    ListNode slow = head, fast = head.next; //@4
    while (fast != null && fast.next != null) { //@5
        slow = slow.next; //@6
        fast = fast.next.next; //@7
    }
    ListNode mid = slow.next; //@8
    slow.next = null; //@9
    ListNode left = sortList(head); //@10
    ListNode right = sortList(mid); //@11
    ListNode dummy = new ListNode(0), tail = dummy; //@12,13
    while (left != null && right != null) { //@14
        if (left.val <= right.val) { //@15
            tail.next = left; //@16
            left = left.next; //@17
        } else { //@18
            tail.next = right; //@19
            right = right.next; //@20
        }
        tail = tail.next; //@21
    }
    tail.next = left != null ? left : right; //@22
    return dummy.next; //@23
}`,
  easy: [
    [3, 'Lists of length 0 or 1 are already sorted.'],
    [9, 'Start fast one step ahead so slow stops at the end of the first half, then cut the list into two halves.'],
    [11, 'Sort both halves recursively.'],
    [23, 'Merge the two sorted halves by always attaching the smaller head node.'],
  ],
  quiz: [
    { at: 2, q: 'Why does fast start at head.next instead of head?', o: ['So a 2-node list splits into 1 and 1 instead of 2 and 0', 'To skip the first node'], a: 0, why: 'If a 2-node list did not shrink, sortList would call itself forever on the same list.' },
    { at: 6, q: 'After merging [2, 4] and [1, 3] stops when one half empties, what remains?', o: ['Nothing', 'The leftover sorted tail of the other half'], a: 1, why: 'Attach left or right directly to tail.next to keep all remaining nodes.' },
  ],
  want: '[1, 2, 3, 4]',
  more: [
    [() => [listOf([-1, 5, 3, 4, 0])], '[-1, 0, 3, 4, 5]'],
    [() => [listOf([2, 1])], '[1, 2]'],
  ],
  build: {
    in: () => [listOf([4, 2, 1, 3])],
    out: listOut,
    lib: ListNodeLib,
    lines: [
      [4, 'Give fast a 1-node head start so even 2-node lists split evenly.', 'slow will stop right before the second half.'],
      [8, 'Save the start of the second half before cutting the link.', 'Remembers where the right half begins.'],
      [9, 'Cut the chain between the two halves.', 'Prevents the left recursive call from running past the midpoint.'],
      [15, 'Which node goes next in the merged list?', 'Always attaches the smaller of left and right.'],
      [22, 'One half is empty. What about any remaining nodes in the other half?', 'Appends whichever half still has nodes left.'],
    ],
    traps: [
      [4, 'ListNode slow = head, fast = head;', 'slow, fast = head, head', 'On a 2-node list, slow lands on the second node and mid becomes None, causing infinite recursion.'],
      [22, 'tail.next = left;', 'tail.next = left', 'If left finishes first, all remaining nodes in right are dropped.'],
    ],
  },
  run(t) {
    t('Unsorted list', 'Split the list recursively, then merge sorted halves.', 1, list('list', [4, 2, 1, 3]));
    t('Find split point', 'With `fast` starting at `head.next`, `slow` stops at `2` (end of left half).', 4, list('list', [4, 2, 1, 3], { ptr: { slow: 1, fast: 2 }, hi: { 1: 'on', 2: 'on' } }));
    t('Cut into two halves', 'Set `mid = 1` and break the link after `2`.', 9, list('list', [4, 2, 1, 3], { cut: [1], hi: { ...rng(0, 1, 'on'), ...rng(2, 3, 'ok') } }));
    t('Sort each half', '`[4, 2]` splits and merges into `[2, 4]`. `[1, 3]` becomes `[1, 3]`.', 11, list('left sorted', [2, 4], { hi: all(2, 'on') }), list('right sorted', [1, 3], { hi: all(2, 'ok') }));
    t('Pick smaller: 1', '`1 < 2`, attach `1`.', 19, list('left', [2, 4], { ptr: { left: 0 } }), list('right', [1, 3], { ptr: { right: 0 }, hi: { 0: 'ok' } }), arr('merged', [1]));
    t('Pick smaller: 2', '`2 <= 3`, attach `2`.', 16, list('left', [2, 4], { ptr: { left: 0 }, hi: { 0: 'on' } }), list('right', [1, 3], { ptr: { right: 1 } }), arr('merged', [1, 2]));
    t('Pick smaller: 3', '`3 < 4`, attach `3`.', 19, list('left', [2, 4], { ptr: { left: 1 } }), list('right', [1, 3], { ptr: { right: 1 }, hi: { 1: 'ok' } }), arr('merged', [1, 2, 3]));
    t('Attach leftover tail', '`right` is empty. Append remaining `left` (`4`).', 22, list('result', [1, 2, 3, 4], { hi: all(4, 'ok') }));
  },
});

// ---------- 160 ----------
addA2Z({
  n: 160, slug: 'intersection-of-two-linked-lists', title: 'Find the intersection point of Y LL', topic: T, diff: 'Easy',
  ask: 'Return the node where two singly linked lists merge into a shared tail, or None if they never intersect.',
  input: 'A = 4 → 1 → [8 → 4 → 5], B = 5 → 6 → 1 → [8 → 4 → 5]',
  idea: 'Send pointer a through A then B, and pointer b through B then A. Both travel len(A) + len(B) steps, so they meet at the merge point (or both hit None).',
  time: 'O(m + n)', space: 'O(1)',
  code: `
def getIntersectionNode(headA, headB):
    a, b = headA, headB
    while a is not b:
        a = a.next if a else headB
        b = b.next if b else headA
    return a`,
  java: `
public ListNode getIntersectionNode(ListNode headA, ListNode headB) { //@1
    ListNode a = headA, b = headB; //@2
    while (a != b) { //@3
        a = (a != null) ? a.next : headB; //@4
        b = (b != null) ? b.next : headA; //@5
    }
    return a; //@6
}`,
  easy: [
    [2, 'Start pointer a at headA and pointer b at headB.'],
    [5, 'Walk forward; when a pointer reaches the end, jump to the other list’s head.'],
    [6, 'Both travel the same total distance and meet at the intersection (or both at None).'],
  ],
  quiz: [
    { at: 1, q: 'Why does switching tracks cancel out the different list lengths?', o: ['Both pointers walk len(A) + len(B) nodes', 'The shorter list gets reversed'], a: 0, why: 'Walking A then B covers the exact same total distance as walking B then A.' },
    { at: 5, q: 'What happens if the two lists do NOT intersect?', o: ['It loops forever', 'Both hit None together and return None'], a: 1, why: 'After len(A) + len(B) steps both pointers become None at the exact same moment, ending the loop.' },
  ],
  want: 'node 8',
  more: [
    [() => makeIntersect([2, 6, 4], [1, 5], []), 'None'],
    [() => makeIntersect([1, 9, 1], [3], [2, 4]), 'node 2'],
  ],
  build: {
    in: () => makeIntersect([4, 1], [5, 6, 1], [8, 4, 5]),
    lines: [
      [2, 'Start one pointer at the head of each list.', 'Both walkers begin simultaneously.'],
      [3, 'Keep walking until the two pointers refer to the same node (or both None).', 'Stops right at the intersection or when both finish.'],
      [4, 'When a finishes list A, where should it continue?', 'Jumping to headB equalizes the total path lengths.'],
      [6, 'The loop ended because a and b match.', 'Returns the shared node, or None if there is no intersection.'],
    ],
    traps: [
      [4, 'a = (a != null) ? a.next : headA;', 'a = a.next if a else headA', 'Restarting on its own list never compensates for the length difference between A and B.'],
      [3, 'while (a != b && a != null && b != null) {', 'while a is not b and a and b:', 'Stops as soon as the shorter list ends, before either pointer switches tracks.'],
    ],
  },
  run(t) {
    const A = [4, 1, 8, 4, 5];
    const B = [5, 6, 1, 8, 4, 5];
    const nextA = (i) => (i < A.length ? ['A', i + 1] : ['B', 0]);
    const pathA = [['A', 0], ['A', 1], ['A', 2], ['A', 3], ['A', 4], ['A', 5], ['B', 0], ['B', 1], ['B', 2], ['B', 3]];
    const pathB = [['B', 0], ['B', 1], ['B', 2], ['B', 3], ['B', 4], ['B', 5], ['B', 6], ['A', 0], ['A', 1], ['A', 2]];
    void nextA;
    const draw = (k, title, text, line, done = false) => {
      const [la, ia] = pathA[k];
      const [lb, ib] = pathB[k];
      const ptrA = {};
      const ptrB = {};
      if (la === 'A') ptrA.a = ia;
      else ptrB.a = ia;
      if (lb === 'B') ptrB.b = ib;
      else ptrA.b = ib;
      const hiA = done ? { 2: 'ok' } : (ia >= 2 && la === 'A' ? { [ia]: 'on' } : {});
      const hiB = done ? { 3: 'ok' } : (ib >= 3 && lb === 'B' ? { [ib]: 'on' } : {});
      t(title, text, line, list('List A', A, { ptr: ptrA, hi: hiA }), list('List B', B, { ptr: ptrB, hi: hiB }), vars({ steps: k, track_a: la, track_b: lb }));
    };
    draw(0, 'Start on separate tracks', '`a` starts on A (len 5), `b` starts on B (len 6).', 2);
    draw(2, 'Walk past the split', 'Both reach shared node 8 at different times (`a` is 1 step earlier).', 4);
    draw(5, 'a reaches end of A', '`a` hits `None` and switches to `headB` next.', 4);
    draw(6, 'b reaches end of B', '`a` is on `B[0]`, `b` hits `None` and switches to `headA`.', 5);
    draw(7, 'Aligned on second pass', 'Now both pointers are exactly 2 steps away from shared node `8`!', 4);
    draw(9, 'Meet at node 8', 'Both point to the exact same node `8` after 9 steps.', 6, true);
  },
});

// ---------- 2 ----------
addA2Z({
  n: 2, slug: 'add-two-numbers', title: 'Add 2 numbers in LL', topic: T, diff: 'Medium',
  ask: 'Two non-negative integers are stored in reverse order, one digit per node. Add them and return the sum as a linked list.',
  input: 'l1 = 2 → 4 → 3 (342), l2 = 5 → 6 → 4 (465)',
  idea: 'Add corresponding digits from head to tail just like grade-school addition, tracking the carry and continuing while either list or carry remains.',
  time: 'O(max(m, n))', space: 'O(max(m, n))',
  code: `
def addTwoNumbers(l1, l2):
    dummy = ListNode(0)
    tail = dummy
    carry = 0
    while l1 or l2 or carry:
        total = carry
        if l1:
            total += l1.val
            l1 = l1.next
        if l2:
            total += l2.val
            l2 = l2.next
        carry = total // 10
        tail.next = ListNode(total % 10)
        tail = tail.next
    return dummy.next`,
  java: `
public ListNode addTwoNumbers(ListNode l1, ListNode l2) { //@1
    ListNode dummy = new ListNode(0); //@2
    ListNode tail = dummy; //@3
    int carry = 0; //@4
    while (l1 != null || l2 != null || carry != 0) { //@5
        int total = carry; //@6
        if (l1 != null) { //@7
            total += l1.val; //@8
            l1 = l1.next; //@9
        }
        if (l2 != null) { //@10
            total += l2.val; //@11
            l2 = l2.next; //@12
        }
        carry = total / 10; //@13
        tail.next = new ListNode(total % 10); //@14
        tail = tail.next; //@15
    }
    return dummy.next; //@16
}`,
  easy: [
    [4, 'Create a dummy node to build the answer and start carry at 0.'],
    [12, 'While either list has digits or carry is nonzero, add the available digits to carry.'],
    [15, 'Store total % 10 in a new node and keep total // 10 as the next carry.'],
    [16, 'Return dummy.next.'],
  ],
  quiz: [
    { at: 1, q: 'Why are the digits stored in reverse order?', o: ['So we can add from the ones place right at the heads', 'To save memory'], a: 0, why: 'Addition starts at the least significant digit and carries forward.' },
    { at: 3, q: 'When we add 4 + 6 = 10, what digit node do we create and what is the carry?', o: ['Digit 1, carry 0', 'Digit 0, carry 1'], a: 1, why: '10 % 10 = 0 goes into the node and 10 // 10 = 1 carries to the next place.' },
  ],
  want: '[7, 0, 8]',
  more: [
    [() => [listOf([9, 9]), listOf([1])], '[0, 0, 1]'],
    [() => [listOf([0]), listOf([0])], '[0]'],
  ],
  build: {
    in: () => [listOf([2, 4, 3]), listOf([5, 6, 4])],
    out: listOut,
    lib: ListNodeLib,
    lines: [
      [4, 'Before adding the ones place, what is the incoming carry?', 'Starts carry at 0.'],
      [5, 'Keep looping until both lists are exhausted AND no carry remains.', 'Ensures a final carry digit like 99 + 1 = 100 is not dropped.'],
      [13, 'Extract the tens part to carry into the next column.', 'Updates carry for the next iteration.'],
      [15, 'Advance tail to the newly created digit node.', 'Prepares tail to link the next digit.'],
      [16, 'Return the start of the result list (skipping the dummy head).', 'Produces the complete sum list.'],
    ],
    traps: [
      [5, 'while (l1 != null || l2 != null) {', 'while l1 or l2:', 'Stops too early when a leftover carry exists, turning 99 + 1 into [0, 0].'],
      [13, 'carry = total % 10;', 'carry = total % 10', 'That saves the ones digit as the carry instead of the tens digit.'],
    ],
  },
  run(t) {
    const a = [2, 4, 3];
    const b = [5, 6, 4];
    const res = [];
    let carry = 0;
    t('Digits are reversed', '342 is stored as `2 → 4 → 3`. 465 is stored as `5 → 6 → 4`.', 4, list('l1', a, { ptr: { l1: 0 } }), list('l2', b, { ptr: { l2: 0 } }), vars({ carry }));
    for (let i = 0; i < 3; i++) {
      const total = a[i] + b[i] + carry;
      const d = total % 10;
      const nc = Math.floor(total / 10);
      res.push(d);
      t(`Add place ${i}`, `${a[i]} + ${b[i]} + carry(${carry}) = ${total} → write \`${d}\`, carry \`${nc}\`.`, 14, list('l1', a, { ptr: { l1: i }, hi: { [i]: 'on' } }), list('l2', b, { ptr: { l2: i }, hi: { [i]: 'on' } }), list('sum', res, { hi: { [res.length - 1]: 'ok' } }), vars({ total, digit: d, carry: nc }));
      carry = nc;
    }
    t('Done: 807', 'Result list is `7 → 0 → 8` (which represents 807).', 16, list('sum', res, { hi: all(res.length, 'ok') }), vars({ answer: '807' }));
  },
});

// ---------- 25 ----------
addA2Z({
  n: 25, slug: 'reverse-nodes-in-k-group', title: 'Reverse LL in group of given size K', topic: T, diff: 'Hard',
  ask: 'Reverse nodes of a linked list k at a time. Leave any leftover group smaller than k in its original order.',
  input: 'head = 1 → 2 → 3 → 4 → 5, k = 2',
  idea: 'Check if k nodes remain starting from group_prev. If yes, reverse those k nodes right onto group_next, reconnect group_prev, and slide group_prev to the group’s new tail.',
  time: 'O(n)', space: 'O(1)',
  code: `
def reverseKGroup(head, k):
    dummy = ListNode(0, head)
    group_prev = dummy
    while True:
        kth = group_prev
        for _ in range(k):
            kth = kth.next
            if not kth:
                return dummy.next
        group_next = kth.next
        prev = group_next
        cur = group_prev.next
        while cur is not group_next:
            nxt = cur.next
            cur.next = prev
            prev = cur
            cur = nxt
        tmp = group_prev.next
        group_prev.next = kth
        group_prev = tmp`,
  java: `
public ListNode reverseKGroup(ListNode head, int k) { //@1
    ListNode dummy = new ListNode(0, head); //@2
    ListNode groupPrev = dummy; //@3
    while (true) { //@4
        ListNode kth = groupPrev; //@5
        for (int i = 0; i < k; i++) { //@6
            kth = kth.next; //@7
            if (kth == null) //@8
                return dummy.next; //@9
        }
        ListNode groupNext = kth.next; //@10
        ListNode prev = groupNext; //@11
        ListNode cur = groupPrev.next; //@12
        while (cur != groupNext) { //@13
            ListNode nxt = cur.next; //@14
            cur.next = prev; //@15
            prev = cur; //@16
            cur = nxt; //@17
        }
        ListNode tmp = groupPrev.next; //@18
        groupPrev.next = kth; //@19
        groupPrev = tmp; //@20
    }
}`,
  easy: [
    [9, 'Walk k steps ahead from group_prev to find the k-th node; if fewer than k remain, we are done.'],
    [17, 'Reverse the group starting with prev = group_next so the reversed tail automatically connects to the rest of the list.'],
    [20, 'Reconnect group_prev to the new group head (kth) and move group_prev to the group’s new tail.'],
  ],
  quiz: [
    { at: 2, q: 'Why does prev start at group_next instead of None?', o: ['So the reversed group stays connected to the remaining list', 'To delete the remaining nodes'], a: 0, why: 'The first node of the group becomes its last node, so its arrow should point straight to group_next.' },
    { at: 4, q: 'After reversing [1, 2], which node becomes the new group_prev?', o: ['Node 2', 'Node 1'], a: 1, why: 'Node 1 moved to the back of the group, right before group 2 begins.' },
  ],
  want: '[2, 1, 4, 3, 5]',
  more: [
    [() => [listOf([1, 2, 3, 4, 5]), 3], '[3, 2, 1, 4, 5]'],
    [() => [listOf([1, 2, 3]), 1], '[1, 2, 3]'],
  ],
  build: {
    in: () => [listOf([1, 2, 3, 4, 5]), 2],
    out: listOut,
    lib: ListNodeLib,
    lines: [
      [8, 'Stop right away if there are fewer than k nodes left.', 'Leaves any short trailing group untouched.'],
      [10, 'Remember the node right after this k-group before reversing links.', 'Keeps a handle on the rest of the list.'],
      [11, 'What should the tail of this reversed group point to?', 'Connects the reversed group directly to group_next.'],
      [15, 'Reverse the current node’s arrow.', 'Turns each node inside the k-group backward.'],
      [19, 'Point group_prev at the new front of the reversed group.', 'Attaches the flipped group into the main list.'],
    ],
    traps: [
      [11, 'ListNode prev = null;', 'prev = None', 'The reversed group ends at None instead of group_next, losing the rest of the list.'],
      [15, 'cur.next = nxt;', 'cur.next = nxt', 'Pointing to nxt leaves every arrow pointing forward instead of reversing the group.'],
    ],
  },
  run(t) {
    t('Start with dummy', 'We reverse in groups of `k = 2`. `group_prev` starts at dummy `D`.', 3, list('list', ['D', 1, 2, 3, 4, 5], { ptr: { group_prev: 0 } }), vars({ k: 2 }));
    t('Find group 1: [1, 2]', '`kth` lands on `2`, `group_next` is `3`.', 10, list('list', ['D', 1, 2, 3, 4, 5], { ptr: { group_prev: 0, kth: 2, group_next: 3 }, hi: { 1: 'on', 2: 'on' } }));
    t('Reverse [1, 2] onto 3', '`1` points to `3`, `2` points to `1`.', 15, list('list', ['D', 2, 1, 3, 4, 5], { ptr: { group_prev: 0, prev: 1 }, rev: 2, hi: { 1: 'ok', 2: 'ok' } }));
    t('Attach & move group_prev', '`D → 2 → 1 → 3`. Move `group_prev` to `1`.', 20, list('list', ['D', 2, 1, 3, 4, 5], { ptr: { group_prev: 2 }, hi: { 1: 'ok', 2: 'ok' } }));
    t('Find group 2: [3, 4]', '`kth` lands on `4`, `group_next` is `5`.', 10, list('list', ['D', 2, 1, 3, 4, 5], { ptr: { group_prev: 2, kth: 4, group_next: 5 }, hi: { 3: 'on', 4: 'on' } }));
    t('Reverse [3, 4] onto 5', '`3` points to `5`, `4` points to `3`. Move `group_prev` to `3`.', 20, list('list', ['D', 2, 1, 4, 3, 5], { ptr: { group_prev: 4 }, hi: { 1: 'ok', 2: 'ok', 3: 'ok', 4: 'ok' } }));
    t('Leftover < k', 'Only node `5` remains (`< 2`). Return `dummy.next`.', 9, list('result', [2, 1, 4, 3, 5], { hi: { ...rng(0, 3, 'ok'), 4: 'on' } }));
  },
});

// ---------- 61 ----------
addA2Z({
  n: 61, slug: 'rotate-list', title: 'Rotate a LL', topic: T, diff: 'Medium',
  ask: 'Rotate a linked list to the right by k places.',
  input: 'head = 1 → 2 → 3 → 4 → 5, k = 2',
  idea: 'Find the length n and tail, reduce k mod n, connect tail back to head to form a ring, then break the ring after n − k nodes.',
  time: 'O(n)', space: 'O(1)',
  code: `
def rotateRight(head, k):
    if not head or not head.next or k == 0:
        return head
    n = 1
    tail = head
    while tail.next:
        tail = tail.next
        n += 1
    k = k % n
    if k == 0:
        return head
    tail.next = head
    steps = n - k
    new_tail = head
    for _ in range(steps - 1):
        new_tail = new_tail.next
    new_head = new_tail.next
    new_tail.next = None
    return new_head`,
  java: `
public ListNode rotateRight(ListNode head, int k) { //@1
    if (head == null || head.next == null || k == 0) //@2
        return head; //@3
    int n = 1; //@4
    ListNode tail = head; //@5
    while (tail.next != null) { //@6
        tail = tail.next; //@7
        n++; //@8
    }
    k = k % n; //@9
    if (k == 0) //@10
        return head; //@11
    tail.next = head; //@12
    int steps = n - k; //@13
    ListNode newTail = head; //@14
    for (int i = 0; i < steps - 1; i++) //@15
        newTail = newTail.next; //@16
    ListNode newHead = newTail.next; //@17
    newTail.next = null; //@18
    return newHead; //@19
}`,
  easy: [
    [8, 'Walk to the tail to find the length n.'],
    [11, 'Reduce k mod n; if it is 0, the list does not change.'],
    [16, 'Link tail to head to make a circle, then step to the new tail at position n − k.'],
    [19, 'Save new_head = new_tail.next, break the link after new_tail, and return new_head.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we compute k = k % n?', o: ['Rotating by a full multiple of n leaves the list unchanged', 'To avoid dividing by zero'], a: 0, why: 'When k = 7 and n = 5, rotating right by 7 gives the exact same order as rotating right by 2.' },
    { at: 4, q: 'For [1, 2, 3, 4, 5] rotated right by 2, which node is new_tail?', o: ['Node 2', 'Node 3', 'Node 4'], a: 1, why: 'n − k = 3, so node 3 becomes the last node and node 4 becomes the new head.' },
  ],
  want: '[4, 5, 1, 2, 3]',
  more: [
    [() => [listOf([0, 1, 2]), 4], '[2, 0, 1]'],
    [() => [listOf([1, 2]), 2], '[1, 2]'],
  ],
  build: {
    in: () => [listOf([1, 2, 3, 4, 5]), 2],
    out: listOut,
    lines: [
      [9, 'Reduce k so we never rotate full laps around the list.', 'Handles cases where k >= n.'],
      [13, 'How many nodes from the head belong in the back half after rotation?', 'Finds the cut point for a RIGHT rotation.'],
      [16, 'Advance new_tail through the first steps − 1 nodes.', 'Lands right on the node that will become the new end.'],
      [17, 'Remember the node right after new_tail before breaking the link.', 'Saves the new head of the rotated list.'],
      [18, 'Break the circle right after new_tail.', 'Turns the ring back into a clean null-terminated list.'],
    ],
    traps: [
      [13, 'int steps = k;', 'steps = k', 'Cutting after k nodes rotates LEFT instead of RIGHT, giving [3, 4, 5, 1, 2].'],
      [18, 'tail.next = null;', 'tail.next = None', 'Breaking at the old tail instead of new_tail cuts off the rotated front [1, 2, 3].'],
    ],
  },
  run(t) {
    const v = [1, 2, 3, 4, 5];
    t('Measure length', 'Walk to the tail: `n = 5`, `tail` is node `5`.', 8, list('list', v, { ptr: { head: 0, tail: 4 } }), vars({ n: 5, k: 2 }));
    t('Reduce k mod n', '`k = 2 % 5 = 2`. We need to break after `n − k = 3` nodes.', 9, list('list', v, { ptr: { head: 0, tail: 4 } }), vars({ n: 5, k: 2, steps: 3 }));
    t('Close into a ring', 'Set `tail.next = head` (`5 → 1`).', 12, list('ring', v, { ptr: { head: 0, tail: 4 }, hi: { 0: 'on', 4: 'on' } }), vars({ 'tail.next': 'node 1' }));
    t('Find new tail', 'Walk `steps - 1 = 2` steps from head: `new_tail` lands on node `3`.', 16, list('ring', v, { ptr: { new_tail: 2, new_head: 3 }, hi: { 2: 'on', 3: 'ok' } }));
    t('Break after node 3', 'Cut the arrow between `3` and `4`. `new_head` is `4`.', 18, list('list', v, { cut: [2], ptr: { new_tail: 2, new_head: 3 }, hi: { 2: 'on', 3: 'ok' } }));
    t('Rotated right by 2', 'Result is `4 → 5 → 1 → 2 → 3`.', 19, list('result', [4, 5, 1, 2, 3], { hi: all(5, 'ok') }));
  },
});

// ---------- 138 ----------
addA2Z({
  n: 138, slug: 'copy-list-with-random-pointer', title: 'Clone a Linked List with random and next pointer', topic: T, diff: 'Medium',
  ask: 'Make a deep copy of a linked list where each node has both a next pointer and a random pointer to any node (or None).',
  input: '[[7, null], [13, 0], [11, 4], [10, 2], [1, 0]]',
  idea: 'Use a hash map from each original node to its brand-new clone. First pass creates all clone nodes; second pass wires every next and random pointer using the map.',
  time: 'O(n)', space: 'O(n)',
  code: `
def copyRandomList(head):
    if not head:
        return None
    clones = {}
    cur = head
    while cur:
        clones[cur] = Node(cur.val)
        cur = cur.next
    cur = head
    while cur:
        if cur.next:
            clones[cur].next = clones[cur.next]
        if cur.random:
            clones[cur].random = clones[cur.random]
        cur = cur.next
    return clones[head]`,
  java: `
public Node copyRandomList(Node head) { //@1
    if (head == null) //@2
        return null; //@3
    Map<Node, Node> clones = new HashMap<>(); //@4
    Node cur = head; //@5
    while (cur != null) { //@6
        clones.put(cur, new Node(cur.val)); //@7
        cur = cur.next; //@8
    }
    cur = head; //@9
    while (cur != null) { //@10
        if (cur.next != null) //@11
            clones.get(cur).next = clones.get(cur.next); //@12
        if (cur.random != null) //@13
            clones.get(cur).random = clones.get(cur.random); //@14
        cur = cur.next; //@15
    }
    return clones.get(head); //@16
}`,
  easy: [
    [4, 'Create a map pairing each original node with its clone.'],
    [8, 'Pass 1: make a fresh clone node for every node in the original list.'],
    [15, 'Pass 2: connect each clone’s next and random pointers through the map.'],
    [16, 'Return the clone of the head node.'],
  ],
  quiz: [
    { at: 1, q: 'Why do we make two passes instead of wiring random pointers during pass 1?', o: ['A random pointer might point to a node not cloned yet', 'Hash maps cannot be written in pass 1'], a: 0, why: 'For example, node 11’s random pointer jumps forward to node 1, which does not have a clone yet when visiting 11.' },
    { at: 4, q: 'Why is clones[cur].random = cur.random wrong?', o: ['It points into the original list instead of the cloned list', 'It causes a syntax error'], a: 0, why: 'A deep copy must only link to brand-new cloned nodes.' },
  ],
  want: '[[7, -1, 1], [13, 0, 1], [11, 4, 1], [10, 2, 1], [1, 0, 1]]',
  more: [
    [() => [makeRandom([[1, 1], [2, 1]])], '[[1, 1, 1], [2, 1, 1]]'],
    [() => [makeRandom([[3, null], [3, 0], [3, null]])], '[[3, -1, 1], [3, 0, 1], [3, -1, 1]]'],
  ],
  build: {
    in: () => [makeRandom([[7, null], [13, 0], [11, 4], [10, 2], [1, 0]])],
    out: cloneOut,
    lib: NodeLib,
    lines: [
      [4, 'Where will you remember which clone belongs to each original node?', 'Creates the original → clone lookup map.'],
      [7, 'Pass 1: build a brand-new node for each original node.', 'Every node now has a corresponding fresh clone.'],
      [12, 'Pass 2: wire the clone’s next pointer to the clone of cur.next.', 'Links the cloned chain together.'],
      [14, 'Pass 2: wire the clone’s random pointer to the clone of cur.random.', 'Keeps random pointers inside the cloned list.'],
      [16, 'Return the head of the cloned list.', 'Returns clones[head].'],
    ],
    traps: [
      [7, 'clones.put(cur, cur);', 'clones[cur] = cur', 'This reuses the original node objects instead of making fresh deep copies.'],
      [14, 'clones.get(cur).random = cur.random;', 'clones[cur].random = cur.random', 'Points the clone’s random arrow into the original list instead of the cloned list.'],
    ],
  },
  run(t) {
    const vals = [7, 13, 11, 10, 1];
    const rand = ['∅', '7', '1', '11', '7'];
    const pairs = [];
    t('Original list', 'Each node has `next` and a `random` pointer (shown below).', 4, list('original', vals), map('random', vals.map((v, i) => [`[${i}] ${v}`, rand[i]])));
    for (let i = 0; i < vals.length; i++) {
      pairs.push([`[${i}] ${vals[i]}`, `clone ${vals[i]}`]);
      t('Pass 1: Create clone', `Allocate fresh \`Node(${vals[i]})\` and store in \`clones\`.`, 7, list('original', vals, { ptr: { cur: i }, hi: { [i]: 'on' } }), map('clones', pairs, { hi: { [`[${i}] ${vals[i]}`]: 'ok' } }));
    }
    const wired = [];
    for (let i = 0; i < vals.length; i++) {
      wired.push([`clone ${vals[i]}`, `next:${vals[i + 1] ?? '∅'} rand:${rand[i]}`]);
      t('Pass 2: Wire pointers', `Link \`clone(${vals[i]})\` to \`clone(${vals[i + 1] ?? '∅'})\` and random \`${rand[i] === '∅' ? '∅' : `clone(${rand[i]})`}\`.`, 14, list('original', vals, { ptr: { cur: i } }), list('cloned', vals, { hi: rng(0, i, 'ok') }), map('wired', wired));
    }
    t('Deep copy ready', 'Every `next` and `random` pointer stays completely inside the cloned list.', 16, list('cloned', vals, { hi: all(vals.length, 'ok') }));
  },
});
