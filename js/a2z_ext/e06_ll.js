// Striver's A2Z Sheet (non-LeetCode) · Step 6 : Learn LinkedList [Single LL, Double LL, Medium, Hard Problems] (15 problems: a45..a59)
import { addExt } from './reg.js';
import { list, vars, all } from '../trace.js';
import { listOf, Obj } from '../pyrun.js';
import { flat } from '../build-run.js';

const T = 'Step 6 : Learn LinkedList [Single LL, Double LL, Medium, Hard Problems]';

const listOut = (_, r) => (r ? flat(r) : r);
const ListNodeLib = { ListNode: (val = 0, next = null) => new Obj(null, { val, next }) };
const DllNodeLib = { Node: (val = 0, prev = null, next = null) => new Obj(null, { val, prev, next }) };
const BottomNodeLib = { Node: (val = 0, next = null, bottom = null) => new Obj(null, { val, next, bottom }) };

const dllOf = (vals) => {
  if (!vals.length) return null;
  const ns = vals.map((val) => new Obj(null, { val, prev: null, next: null }));
  ns.forEach((n, i) => {
    if (i > 0) n.a.prev = ns[i - 1];
    if (i + 1 < ns.length) n.a.next = ns[i + 1];
  });
  return ns[0];
};

const dllOut = (_, r) => {
  if (!r) return null;
  const fwd = [];
  const seen = new Set();
  let tail = r;
  for (let n = r; n && !seen.has(n); n = n.a.next) {
    seen.add(n);
    fwd.push(n.a.val);
    tail = n;
  }
  const bwd = [];
  const bseen = new Set();
  for (let n = tail; n && !bseen.has(n); n = n.a.prev) {
    bseen.add(n);
    bwd.push(n.a.val);
  }
  return [fwd, bwd];
};

const makeCycle = (vals, pos) => {
  const head = listOf(vals);
  if (pos < 0 || !head) return head;
  let tail = head;
  let entry = head;
  for (let i = 0; i < pos; i++) entry = entry.a.next;
  while (tail.a.next) tail = tail.a.next;
  tail.a.next = entry;
  return head;
};

const makeGridLL = (cols) => {
  let prevHead = null;
  for (let c = cols.length - 1; c >= 0; c--) {
    let bot = null;
    for (let r = cols[c].length - 1; r >= 0; r--) {
      bot = new Obj(null, { val: cols[c][r], next: null, bottom: bot });
    }
    if (bot) bot.a.next = prevHead;
    prevHead = bot;
  }
  return prevHead;
};

const flatBottom = (_, r) => {
  if (!r) return null;
  const out = [];
  const seen = new Set();
  for (let n = r; n && !seen.has(n); n = n.a.bottom) {
    seen.add(n);
    out.push(n.a.val);
  }
  return out;
};

// ---------- a45 ----------
addExt({
  n: 'a45', slug: 'intro-to-singly-linked-list',
  title: 'Introduction to LinkedList, learn about struct, and how is node represented',
  topic: T, diff: 'Easy',
  url: 'https://takeuforward.org/blogs/data-structure-and-algorithm/singly-linked-list',
  ask: 'Build a singly linked list from an array by wrapping each value in a node pointing to the next node, and return the head.',
  input: 'arr = [4, 2, 5, 1]',
  idea: 'Create the first node as head, keep a moving tail pointer cur, and attach each remaining value to cur.next before advancing cur.',
  time: 'O(n)', space: 'O(n)',
  code: `
def constructLL(arr):
    if not arr:
        return None
    head = ListNode(arr[0])
    cur = head
    for x in arr[1:]:
        cur.next = ListNode(x)
        cur = cur.next
    return head`,
  cpp: `
ListNode* constructLL(vector<int>& arr) { //@1
    if (arr.empty()) //@2
        return nullptr; //@3
    ListNode* head = new ListNode(arr[0]); //@4
    ListNode* cur = head; //@5
    for (size_t i = 1; i < arr.size(); i++) { //@6
        cur->next = new ListNode(arr[i]); //@7
        cur = cur->next; //@8
    }
    return head; //@9
}`,
  cppTraps: [
    'cur = new ListNode(arr[i]);',
    'head = cur->next;',
  ],
  java: `
public ListNode constructLL(int[] arr) { //@1
    if (arr.length == 0) //@2
        return null; //@3
    ListNode head = new ListNode(arr[0]); //@4
    ListNode cur = head; //@5
    for (int i = 1; i < arr.length; i++) { //@6
        cur.next = new ListNode(arr[i]); //@7
        cur = cur.next; //@8
    }
    return head; //@9
}`,
  easy: [
    [2, 'If the array has no values, there are no nodes to create.'],
    [4, 'Create the first node and remember it as head so we never lose the start of the list.'],
    [7, 'Attach each new value as a node after cur, then slide cur forward onto that new node.'],
  ],
  quiz: [
    { at: 1, q: 'Why do we keep both head and cur?', o: ['head stays at the start while cur walks to the tail', 'cur stores the length'], a: 0, why: 'If we only moved head forward, we would lose access to the earlier nodes when returning.' },
    { at: 3, q: 'What happens right after cur.next = ListNode(x)?', o: ['We advance cur to cur.next', 'We return immediately'], a: 0, why: 'Moving cur onto the new node ensures the next value attaches at the tail instead of overwriting cur.next.' },
  ],
  want: '[4, 2, 5, 1]',
  more: [
    [[[7]], '[7]'],
    [[[1, 3, 9]], '[1, 3, 9]'],
    [[[]], 'None'],
  ],
  build: {
    in: () => [[4, 2, 5, 1]],
    out: listOut,
    lib: ListNodeLib,
    lines: [
      [4, 'Start the chain by turning the first element into a node.', 'head anchors the very front of the linked list.'],
      [5, 'We need a second pointer that can walk forward without losing head.', 'cur starts right on head so we can grow the tail.'],
      [7, 'Link the next element onto the end of the current tail node.', 'A new node is wired straight to cur.next.'],
      [8, 'Slide the tail pointer forward onto the node we just attached.', 'cur is now ready for the next insertion.'],
      [9, 'Which pointer gives the caller access to the whole list?', 'head still points to the first node, so return head.'],
    ],
    traps: [
      [7, 'cur = new ListNode(arr[i]);', 'cur = ListNode(x)', 'Reassigning the local pointer cur leaves cur.next empty, so nothing ever links onto head.'],
      [8, 'head = cur.next;', 'head = cur.next', 'Moving head instead of cur loses the earlier nodes and returns only the final node.'],
    ],
  },
  run(t) {
    const src = [4, 2, 5, 1];
    const built = [src[0]];
    t('Create head node', 'Wrap `arr[0] = 4` in the first node. Both `head` and `cur` point to it.', 4, list('list', built, { ptr: { head: 0, cur: 0 }, hi: { 0: 'on' } }));
    for (let i = 1; i < src.length; i++) {
      built.push(src[i]);
      t('Link new node', `Attach node \`${src[i]}\` to \`cur.next\`.`, 7, list('list', built, { ptr: { head: 0, cur: i - 1 }, hi: { [i]: 'on' } }));
      t('Advance tail pointer', `Move \`cur\` onto node \`${src[i]}\` so the next value appends after it.`, 8, list('list', built, { ptr: { head: 0, cur: i }, hi: { [i]: 'ok' } }));
    }
    t('Return head', 'Every node is chained in order; return `head`.', 9, list('list', built, { ptr: { head: 0 }, hi: all(built.length, 'ok') }));
  },
});

// ---------- a46 ----------
addExt({
  n: 'a46', slug: 'insert-node-in-linked-list',
  title: 'Inserting a node in LinkedList',
  topic: T, diff: 'Basic',
  url: 'https://takeuforward.org/practice/dsa/insertion-at-the-head-of-ll',
  ask: 'Insert a new node with value val at the front (head) of a singly linked list and return the new head.',
  input: 'head = 2 → 3 → 4, val = 1',
  idea: 'Create the new node, point its next arrow at the current head, and return the new node as the updated head.',
  time: 'O(1)', space: 'O(1)',
  code: `
def insertAtHead(head, val):
    node = ListNode(val)
    node.next = head
    return node`,
  cpp: `
ListNode* insertAtHead(ListNode* head, int val) { //@1
    ListNode* node = new ListNode(val); //@2
    node->next = head; //@3
    return node; //@4
}`,
  cppTraps: [
    'head->next = node;',
    'return head;',
  ],
  java: `
public ListNode insertAtHead(ListNode head, int val) { //@1
    ListNode node = new ListNode(val); //@2
    node.next = head; //@3
    return node; //@4
}`,
  easy: [
    [2, 'Build a fresh node holding val.'],
    [3, 'Connect the new node in front of the old head.'],
    [4, 'Return the new node because it is now the first node.'],
  ],
  quiz: [
    { at: 2, q: 'Why does inserting at the head work in O(1) time?', o: ['We only rewire one pointer without walking the list', 'Because the list is sorted'], a: 0, why: 'No traversal is needed — just point the new node at head.' },
    { at: 3, q: 'If we returned head instead of node, what would happen?', o: ['The caller would never see the new front node', 'The list would reverse'], a: 0, why: 'head still points to 2, so node 1 would be unreachable.' },
  ],
  want: '[1, 2, 3, 4]',
  more: [
    [() => [listOf([5, 8]), 2], '[2, 5, 8]'],
    [() => [null, 9], '[9]'],
  ],
  build: {
    in: () => [listOf([2, 3, 4]), 1],
    out: listOut,
    lib: ListNodeLib,
    lines: [
      [2, 'First create a standalone node for the new value.', 'node holds 1 and is not connected yet.'],
      [3, 'Wire the new node so it stands right before the old head.', 'node.next points to head, joining both into one list.'],
      [4, 'Which node is now the front of the list?', 'Return node so the caller starts at 1.'],
    ],
    traps: [
      [3, 'head.next = node;', 'head.next = node', 'This inserts after the old head and drops the rest of the chain — and crashes if head is empty.'],
      [4, 'return head;', 'return head', 'Returning the old head throws away the new node we just placed in front.'],
    ],
  },
  run(t) {
    t('Existing list', 'We want to prepend value `1` in front of `head` (node `2`).', 1, list('list', [2, 3, 4], { ptr: { head: 0 } }), vars({ val: 1 }));
    t('Allocate new node', 'Create a detached node holding `1`.', 2, list('node', [1], { hi: { 0: 'on' } }), list('list', [2, 3, 4], { ptr: { head: 0 } }));
    t('Point node.next to head', 'Set `node.next = head` so `1` connects to `2 → 3 → 4`.', 3, list('list', [1, 2, 3, 4], { ptr: { node: 0, head: 1 }, hi: { 0: 'on' } }));
    t('Return new head', 'Return `node` as the updated head in O(1) time.', 4, list('list', [1, 2, 3, 4], { ptr: { head: 0 }, hi: all(4, 'ok') }));
  },
});

// ---------- a47 ----------
addExt({
  n: 'a47', slug: 'length-of-linked-list',
  title: 'Find the length of the linkedlist (learn traversal)',
  topic: T, diff: 'Basic',
  url: 'https://takeuforward.org/practice/dsa/find-the-length-of-the-linked-list',
  ask: 'Count and return the total number of nodes in a singly linked list.',
  input: 'head = 1 → 2 → 3 → 4 → 5',
  idea: 'Start a counter at 0 and walk a pointer from head until it becomes None, incrementing the counter at each node.',
  time: 'O(n)', space: 'O(1)',
  code: `
def lengthOfLL(head):
    count = 0
    cur = head
    while cur:
        count += 1
        cur = cur.next
    return count`,
  cpp: `
int lengthOfLL(ListNode* head) { //@1
    int count = 0; //@2
    ListNode* cur = head; //@3
    while (cur != nullptr) { //@4
        count++; //@5
        cur = cur->next; //@6
    }
    return count; //@7
}`,
  cppTraps: [
    'while (cur->next != nullptr) {',
    'count += 2;',
  ],
  java: `
public int lengthOfLL(ListNode head) { //@1
    int count = 0; //@2
    ListNode cur = head; //@3
    while (cur != null) { //@4
        count++; //@5
        cur = cur.next; //@6
    }
    return count; //@7
}`,
  easy: [
    [2, 'Start count at 0 before visiting any nodes.'],
    [4, 'Walk node by node until cur runs past the tail (None).'],
    [5, 'Add 1 for every node visited, then move cur to cur.next.'],
  ],
  quiz: [
    { at: 1, q: 'Why do we check while cur instead of while cur.next?', o: ['while cur.next skips counting the last node and crashes on an empty list', 'while cur is faster'], a: 0, why: 'When cur is None we have truly walked past every node.' },
    { at: 4, q: 'After visiting node 5, what is cur?', o: ['None', 'Node 1'], a: 0, why: 'The tail node’s next pointer is None, ending the loop.' },
  ],
  want: '5',
  more: [
    [() => [null], '0'],
    [() => [listOf([7])], '1'],
  ],
  build: {
    in: () => [listOf([1, 2, 3, 4, 5])],
    lines: [
      [2, 'Initialize a running total before walking the list.', 'count starts at 0 for an empty traversal.'],
      [4, 'Keep looping while cur points to a real node.', 'Stops cleanly at None after the last node.'],
      [5, 'Count the node we are currently standing on.', 'Each loop visit adds 1 to count.'],
      [7, 'After walking past the tail, return the total.', 'count now equals the length of the list.'],
    ],
    traps: [
      [4, 'while (cur.next != null) {', 'while cur.next:', 'Stops one node too early and crashes when the list is empty.'],
      [5, 'count += 2;', 'count += 2', 'Counts each node twice, doubling the length.'],
    ],
  },
  run(t) {
    const v = [1, 2, 3, 4, 5];
    let count = 0;
    t('Start at head', 'Set `count = 0` and `cur = head` (node `1`).', 3, list('list', v, { ptr: { cur: 0 } }), vars({ count }));
    for (let i = 0; i < v.length; i++) {
      count++;
      t(`Visit node ${v[i]}`, `Increment \`count\` to ${count}, then step to \`cur.next\`.`, 5, list('list', v, { ptr: { cur: i }, hi: { [i]: 'on' } }), vars({ count }));
    }
    t('Reached None', `\`cur\` fell off the end. Return \`count = ${count}\`.`, 7, list('list', v, { hi: all(v.length, 'ok') }), vars({ count }));
  },
});

// ---------- a48 ----------
addExt({
  n: 'a48', slug: 'search-element-in-ll',
  title: 'Search an element in the LL',
  topic: T, diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/search-in-linked-list',
  ask: 'Return True if a singly linked list contains a node with value target, otherwise return False.',
  input: 'head = 10 → 20 → 30 → 40, target = 30',
  idea: 'Walk from head comparing each node’s value to target. Return True on the first match, or False if we reach None.',
  time: 'O(n)', space: 'O(1)',
  code: `
def searchKey(head, target):
    cur = head
    while cur:
        if cur.val == target:
            return True
        cur = cur.next
    return False`,
  cpp: `
bool searchKey(ListNode* head, int target) { //@1
    ListNode* cur = head; //@2
    while (cur != nullptr) { //@3
        if (cur->val == target) //@4
            return true; //@5
        cur = cur->next; //@6
    }
    return false; //@7
}`,
  cppTraps: [
    'while (cur->next != nullptr) {',
    'if (cur == target)',
  ],
  java: `
public boolean searchKey(ListNode head, int target) { //@1
    ListNode cur = head; //@2
    while (cur != null) { //@3
        if (cur.val == target) //@4
            return true; //@5
        cur = cur.next; //@6
    }
    return false; //@7
}`,
  easy: [
    [3, 'Keep walking while cur still points to a node.'],
    [4, 'Check cur.val against target, not the node object itself.'],
    [7, 'If the loop finishes without a match, target is not in the list.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we check cur.val == target instead of cur == target?', o: ['cur is a node object, while target is a number', 'cur.val is always smaller'], a: 0, why: 'Comparing a node reference to an integer will never match.' },
    { at: 4, q: 'What is the worst-case time complexity if target is missing?', o: ['O(n)', 'O(log n)'], a: 0, why: 'Linked lists have no random access, so we must check every node in order.' },
  ],
  want: 'True',
  more: [
    [() => [listOf([10, 20, 30]), 30], 'True'],
    [() => [listOf([10, 20, 30]), 10], 'True'],
    [() => [listOf([10, 20]), 99], 'False'],
  ],
  build: {
    in: () => [listOf([10, 20, 30, 40]), 30],
    lines: [
      [3, 'Walk every node including the tail.', 'Loop continues while cur is not None.'],
      [4, 'Compare the current node’s stored value with target.', 'If equal, we found the element right away.'],
      [5, 'Stop early and report success as soon as we see a match.', 'No need to scan the rest of the list.'],
      [6, 'Otherwise step forward to the next node.', 'Moves cur along the chain toward the tail.'],
      [7, 'We reached the end without finding target.', 'Return False.'],
    ],
    traps: [
      [3, 'while (cur.next != null) {', 'while cur.next:', 'Never inspects the last node, so searching for the tail value wrongly returns False.'],
      [4, 'if (cur == target)', 'if cur == target:', 'Compares the node object itself to the target integer, so it never matches.'],
    ],
  },
  run(t) {
    const v = [10, 20, 30, 40];
    const target = 30;
    t('Start search', `Look for \`target = ${target}\` starting at \`head\`.`, 2, list('list', v, { ptr: { cur: 0 } }), vars({ target }));
    for (let i = 0; i < v.length; i++) {
      const hit = v[i] === target;
      t(hit ? 'Found target!' : `Check ${v[i]}`, hit ? `\`cur.val == ${target}\`. Return True immediately.` : `${v[i]} ≠ ${target}, move to \`cur.next\`.`, hit ? 5 : 6, list('list', v, { ptr: { cur: i }, hi: { [i]: hit ? 'ok' : 'on' } }), vars({ target, cur_val: v[i], match: hit }));
      if (hit) break;
    }
  },
});

// ---------- a49 ----------
addExt({
  n: 'a49', slug: 'intro-to-doubly-linked-list',
  title: 'Introduction to DLL, learn about struct, and how is node represented',
  topic: T, diff: 'Easy',
  url: 'https://takeuforward.org/blogs/data-structure-and-algorithm/doubly-linked-list',
  ask: 'Convert an array into a doubly linked list where every node stores val, prev (back pointer), and next (forward pointer), and return head.',
  input: 'arr = [1, 2, 3, 4]',
  idea: 'Create head for arr[0]. For each remaining element, build a node whose prev points to cur, wire cur.next to that node, and advance cur.',
  time: 'O(n)', space: 'O(n)',
  code: `
def constructDLL(arr):
    if not arr:
        return None
    head = Node(arr[0])
    cur = head
    for x in arr[1:]:
        node = Node(x, cur, None)
        cur.next = node
        cur = node
    return head`,
  cpp: `
Node* constructDLL(vector<int>& arr) { //@1
    if (arr.empty()) //@2
        return nullptr; //@3
    Node* head = new Node(arr[0]); //@4
    Node* cur = head; //@5
    for (size_t i = 1; i < arr.size(); i++) { //@6
        Node* node = new Node(arr[i], cur, nullptr); //@7
        cur->next = node; //@8
        cur = node; //@9
    }
    return head; //@10
}`,
  cppTraps: [
    'Node* node = new Node(arr[i], nullptr, nullptr);',
    'node->next = cur;',
  ],
  java: `
public Node constructDLL(int[] arr) { //@1
    if (arr.length == 0) //@2
        return null; //@3
    Node head = new Node(arr[0]); //@4
    Node cur = head; //@5
    for (int i = 1; i < arr.length; i++) { //@6
        Node node = new Node(arr[i], cur, null); //@7
        cur.next = node; //@8
        cur = node; //@9
    }
    return head; //@10
}`,
  easy: [
    [4, 'Create head for the first value with empty prev and next.'],
    [7, 'Each new node remembers cur as its prev pointer right when created.'],
    [8, 'Then point cur.next forward to the new node and move cur ahead.'],
  ],
  quiz: [
    { at: 1, q: 'What extra pointer does a doubly linked list node store?', o: ['prev pointing to the previous node', 'mid pointing to the center'], a: 0, why: 'Having both prev and next lets you move backward as well as forward.' },
    { at: 3, q: 'What should head.prev always be in a standard DLL?', o: ['None / null', 'The tail node'], a: 0, why: 'There is no node before the head in a non-circular DLL.' },
  ],
  want: '[[1, 2, 3, 4], [4, 3, 2, 1]]',
  more: [
    [[[7]], '[[7], [7]]'],
    [[[5, 8, 9]], '[[5, 8, 9], [9, 8, 5]]'],
    [[[]], 'None'],
  ],
  build: {
    in: () => [[1, 2, 3, 4]],
    out: dllOut,
    lib: DllNodeLib,
    lines: [
      [4, 'Create the first node with no neighbours yet.', 'head anchors the front of the doubly linked list.'],
      [5, 'Keep a moving tail pointer cur so head stays put.', 'cur starts on head.'],
      [7, 'Build the new node and wire its backward prev link to cur.', 'Every node now knows who comes right before it.'],
      [8, 'Wire the forward next link from cur to the new node.', 'Both directions between cur and node are now connected.'],
      [9, 'Advance cur onto the new tail node.', 'Ready to attach the next value.'],
      [10, 'Return the front of the completed DLL.', 'Both forward and backward traversals match.'],
    ],
    traps: [
      [7, 'Node node = new Node(arr[i], null, null);', 'node = Node(x, None, None)', 'Forgetting prev breaks all backward links, so walking back from the tail stops immediately.'],
      [8, 'node.next = cur;', 'node.next = cur', 'Pointing node.next backward creates a 2-node loop and leaves cur.next empty.'],
    ],
  },
  run(t) {
    const src = [1, 2, 3, 4];
    const built = [src[0]];
    t('Create head node', 'Build node `1` with `prev = None` and `next = None`.', 4, list('dll', built, { ptr: { head: 0, cur: 0 }, hi: { 0: 'on' } }), vars({ head_prev: 'None' }));
    for (let i = 1; i < src.length; i++) {
      built.push(src[i]);
      t('Create node with prev', `Create \`${src[i]}\` with \`prev = ${src[i - 1]}\`.`, 7, list('dll', built, { ptr: { head: 0, cur: i - 1 }, hi: { [i]: 'on' } }), vars({ new_prev: src[i - 1] }));
      t('Link cur.next & advance', `Set \`${src[i - 1]}.next = ${src[i]}\` (two-way link) and move \`cur\` to \`${src[i]}\`.`, 9, list('dll', built, { ptr: { head: 0, cur: i }, hi: { [i - 1]: 'ok', [i]: 'ok' } }), vars({ link: `${src[i - 1]} <-> ${src[i]}` }));
    }
    t('Complete DLL', 'Forward reads `1 → 2 → 3 → 4`, backward via `prev` reads `4 → 3 → 2 → 1`.', 10, list('dll', built, { ptr: { head: 0 }, hi: all(built.length, 'ok') }));
  },
});

// ---------- a50 ----------
addExt({
  n: 'a50', slug: 'insert-node-in-dll',
  title: 'Insert a node in DLL',
  topic: T, diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/insert-node-before-head-in-dll',
  ask: 'Insert a new node with value val before the head of a doubly linked list, keeping both prev and next links valid.',
  input: 'head = 2 ⇄ 3 ⇄ 4, val = 1',
  idea: 'Build node(val, None, head). If head exists, point head.prev back to node, then return node as the new head.',
  time: 'O(1)', space: 'O(1)',
  code: `
def insertBeforeHead(head, val):
    node = Node(val, None, head)
    if head:
        head.prev = node
    return node`,
  cpp: `
Node* insertBeforeHead(Node* head, int val) { //@1
    Node* node = new Node(val, nullptr, head); //@2
    if (head != nullptr) //@3
        head->prev = node; //@4
    return node; //@5
}`,
  cppTraps: [
    'Node* node = new Node(val, head, nullptr);',
    'head->next = node;',
  ],
  java: `
public Node insertBeforeHead(Node head, int val) { //@1
    Node node = new Node(val, null, head); //@2
    if (head != null) //@3
        head.prev = node; //@4
    return node; //@5
}`,
  easy: [
    [2, 'Create the new node with prev = None and next pointing to the old head.'],
    [4, 'If the list was not empty, update the old head’s prev pointer back to the new node.'],
    [5, 'Return the new node as head.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we check if head before setting head.prev = node?', o: ['When inserting into an empty DLL, head is None', 'To avoid creating a cycle'], a: 0, why: 'Accessing head.prev on None would crash.' },
    { at: 3, q: 'After inserting 1 before 2 ⇄ 3 ⇄ 4, what is node(2).prev?', o: ['node(1)', 'None'], a: 0, why: 'Both forward (1.next = 2) and backward (2.prev = 1) links must match.' },
  ],
  want: '[[1, 2, 3, 4], [4, 3, 2, 1]]',
  more: [
    [() => [dllOf([5, 8]), 2], '[[2, 5, 8], [8, 5, 2]]'],
    [() => [null, 9], '[[9], [9]]'],
  ],
  build: {
    in: () => [dllOf([2, 3, 4]), 1],
    out: dllOut,
    lib: DllNodeLib,
    lines: [
      [2, 'Create the new node so it already points forward to head.', 'prev is None because this will be the first node.'],
      [3, 'Only touch head.prev when the old list is not empty.', 'Prevents crashing on an empty DLL.'],
      [4, 'Wire the old head backward to the new front node.', 'Completes the two-way link between node and head.'],
      [5, 'Return the new front node.', 'Caller now holds the updated DLL head.'],
    ],
    traps: [
      [2, 'Node node = new Node(val, head, null);', 'node = Node(val, head, None)', 'Puts head into prev instead of next, flipping the links and breaking traversal.'],
      [4, 'head.next = node;', 'head.next = node', 'Overwrites old head’s forward link instead of its backward link, creating a cycle and dropping 3 ⇄ 4.'],
    ],
  },
  run(t) {
    t('Existing DLL', 'We want to insert `1` before `head` (`2 ⇄ 3 ⇄ 4`).', 1, list('dll', [2, 3, 4], { ptr: { head: 0 } }), vars({ val: 1 }));
    t('Create node', 'Build `node(1)` with `prev = None` and `next = head (2)`.', 2, list('node', [1], { hi: { 0: 'on' } }), list('dll', [2, 3, 4], { ptr: { head: 0 } }));
    t('Wire head.prev = node', 'Set `2.prev = 1` so backward links stay intact.', 4, list('dll', [1, 2, 3, 4], { ptr: { node: 0, head: 1 }, hi: { 0: 'on', 1: 'on' } }), vars({ link: '1 <-> 2' }));
    t('Return new head', 'Return `node` (`1`). Forward and backward links both match.', 5, list('dll', [1, 2, 3, 4], { ptr: { head: 0 }, hi: all(4, 'ok') }));
  },
});

// ---------- a51 ----------
addExt({
  n: 'a51', slug: 'delete-node-in-dll',
  title: 'Delete a node in DLL',
  topic: T, diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/delete-head-of-dll',
  ask: 'Delete the head node of a doubly linked list and return the new head, keeping backward prev links clean.',
  input: 'head = 1 ⇄ 2 ⇄ 3 ⇄ 4',
  idea: 'If the list has 0 or 1 nodes return None. Otherwise move to newHead = head.next, clear newHead.prev and head.next, and return newHead.',
  time: 'O(1)', space: 'O(1)',
  code: `
def deleteHead(head):
    if not head or not head.next:
        return None
    newHead = head.next
    newHead.prev = None
    head.next = None
    return newHead`,
  cpp: `
Node* deleteHead(Node* head) { //@1
    if (head == nullptr || head->next == nullptr) //@2
        return nullptr; //@3
    Node* newHead = head->next; //@4
    newHead->prev = nullptr; //@5
    head->next = nullptr; //@6
    return newHead; //@7
}`,
  cppTraps: [
    'if (head == nullptr)',
    'head->prev = nullptr;',
  ],
  java: `
public Node deleteHead(Node head) { //@1
    if (head == null || head.next == null) //@2
        return null; //@3
    Node newHead = head.next; //@4
    newHead.prev = null; //@5
    head.next = null; //@6
    return newHead; //@7
}`,
  easy: [
    [2, 'An empty or single-node DLL becomes empty after removing its head.'],
    [4, 'Save head.next as the new front node.'],
    [5, 'Clear newHead.prev so walking backward does not jump back to the deleted node.'],
  ],
  quiz: [
    { at: 2, q: 'Why must we set newHead.prev = None?', o: ['Otherwise walking backward from the tail still reaches the deleted old head', 'To double the speed'], a: 0, why: 'A valid DLL head always has prev == None.' },
    { at: 3, q: 'What happens if the list only has one node [5]?', o: ['Line 2 catches it and returns None', 'newHead becomes 5'], a: 0, why: 'Without checking head.next, newHead.prev would crash on None.' },
  ],
  want: '[[2, 3, 4], [4, 3, 2]]',
  more: [
    [() => [dllOf([5])], 'None'],
    [() => [dllOf([10, 20])], '[[20], [20]]'],
    [() => [null], 'None'],
  ],
  build: {
    in: () => [dllOf([1, 2, 3, 4])],
    out: dllOut,
    lines: [
      [2, 'Handle empty and single-node lists before touching head.next.', 'Removing the only node leaves an empty list.'],
      [4, 'Remember the second node because it becomes the new head.', 'newHead points to node 2.'],
      [5, 'Break the backward pointer from newHead to the old head.', 'newHead.prev is now None.'],
      [7, 'Return the updated front node.', 'Both directions now read only [2, 3, 4].'],
    ],
    traps: [
      [2, 'if (head == null)', 'if not head:', 'On a 1-node list, newHead is None and setting newHead.prev crashes.'],
      [5, 'head.prev = null;', 'head.prev = None', 'Leaves newHead.prev pointing back to the deleted node 1!'],
    ],
  },
  run(t) {
    const v = [1, 2, 3, 4];
    t('Initial DLL', 'We want to remove `head` (node `1`) and make `2` the new head.', 1, list('dll', v, { ptr: { head: 0 }, hi: { 0: 'bad' } }));
    t('Save newHead', 'Let `newHead = head.next` (node `2`).', 4, list('dll', v, { ptr: { head: 0, newHead: 1 }, hi: { 0: 'bad', 1: 'on' } }));
    t('Detach both links', 'Set `newHead.prev = None` and `head.next = None` to completely unlink `1`.', 6, list('dll', v, { ptr: { head: 0, newHead: 1 }, cut: [0], gone: [0], hi: { 1: 'on' } }));
    t('Return newHead', 'The remaining DLL is `2 ⇄ 3 ⇄ 4` in both directions.', 7, list('dll', [2, 3, 4], { ptr: { head: 0 }, hi: all(3, 'ok') }));
  },
});

// ---------- a52 ----------
addExt({
  n: 'a52', slug: 'reverse-a-dll',
  title: 'Reverse a DLL',
  topic: T, diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/reverse-a-doubly-linked-list',
  ask: 'Reverse a doubly linked list in-place by swapping every node’s prev and next pointers, and return the new head.',
  input: 'head = 1 ⇄ 2 ⇄ 3 ⇄ 4',
  idea: 'At each node, save prev = cur.prev, swap cur.prev and cur.next, then step to the original next node (which now sits in cur.prev).',
  time: 'O(n)', space: 'O(1)',
  code: `
def reverseDLL(head):
    if not head or not head.next:
        return head
    prev = None
    cur = head
    while cur:
        prev = cur.prev
        cur.prev = cur.next
        cur.next = prev
        cur = cur.prev
    return prev.prev`,
  cpp: `
Node* reverseDLL(Node* head) { //@1
    if (head == nullptr || head->next == nullptr) //@2
        return head; //@3
    Node* prev = nullptr; //@4
    Node* cur = head; //@5
    while (cur != nullptr) { //@6
        prev = cur->prev; //@7
        cur->prev = cur->next; //@8
        cur->next = prev; //@9
        cur = cur->prev; //@10
    }
    return prev->prev; //@11
}`,
  cppTraps: [
    'cur->prev = prev;',
    'return prev;',
  ],
  java: `
public Node reverseDLL(Node head) { //@1
    if (head == null || head.next == null) //@2
        return head; //@3
    Node prev = null; //@4
    Node cur = head; //@5
    while (cur != null) { //@6
        prev = cur.prev; //@7
        cur.prev = cur.next; //@8
        cur.next = prev; //@9
        cur = cur.prev; //@10
    }
    return prev.prev; //@11
}`,
  easy: [
    [2, 'A list with 0 or 1 nodes is already reversed.'],
    [7, 'Temporarily save cur.prev before overwriting cur.prev with cur.next.'],
    [10, 'Because we swapped prev and next, moving to cur.prev walks forward to the next original node.'],
    [11, 'When the loop ends, prev is the old second-to-last node, so prev.prev is the new head.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we advance with cur = cur.prev instead of cur = cur.next?', o: ['Because we just swapped cur.prev and cur.next', 'To stop at the middle'], a: 0, why: 'The old next node is now stored in cur.prev.' },
    { at: 5, q: 'When the loop finishes on 1 ⇄ 2 ⇄ 3 ⇄ 4, which node is prev?', o: ['Node 3, so prev.prev is node 4', 'Node 4'], a: 0, why: 'On node 4, prev saved old 4.prev (node 3), and after flipping 3, 3.prev points to 4.' },
  ],
  want: '[[4, 3, 2, 1], [1, 2, 3, 4]]',
  more: [
    [() => [dllOf([10, 20])], '[[20, 10], [10, 20]]'],
    [() => [dllOf([7])], '[[7], [7]]'],
    [() => [null], 'None'],
  ],
  build: {
    in: () => [dllOf([1, 2, 3, 4])],
    out: dllOut,
    lines: [
      [2, 'Skip work when the list has fewer than 2 nodes.', 'Prevents prev.prev from crashing on empty or single-node lists.'],
      [7, 'Back up cur.prev before swapping the node’s two pointers.', 'Keeps the old backward link safe.'],
      [8, 'Put the old next node into cur.prev.', 'First half of the pointer swap.'],
      [9, 'Put the saved old prev node into cur.next.', 'Second half of the pointer swap.'],
      [11, 'Return the new front node after the last flip.', 'prev sits one behind the old tail, so prev.prev is the new head.'],
    ],
    traps: [
      [8, 'cur.prev = prev;', 'cur.prev = prev', 'Never copies cur.next into cur.prev, losing the link to the rest of the list.'],
      [11, 'return prev;', 'return prev', 'Returns the second node instead of the new head (one step too early).'],
    ],
  },
  run(t) {
    const v = [1, 2, 3, 4];
    t('Start at head', 'Walk from `1` to `4` and swap `prev` and `next` on every node.', 5, list('dll', v, { ptr: { cur: 0 } }), vars({ prev: 'None' }));
    for (let i = 0; i < v.length; i++) {
      const pName = i === 0 ? 'None' : String(v[i - 1]);
      t(`Flip node ${v[i]}`, `Swap \`prev\` and \`next\` at \`${v[i]}\`. Save \`prev = ${pName}\`, then step via \`cur = cur.prev\`.`, 9, list('dll', v, { ptr: { cur: i, ...(i > 0 ? { prev: i - 1 } : {}) }, rev: i + 1, hi: { [i]: 'on' } }), vars({ prev: pName }));
    }
    t('Reversed!', '`prev` is node `3`, so `prev.prev` is node `4` — the new head.', 11, list('dll', [4, 3, 2, 1], { ptr: { head: 0 }, hi: all(4, 'ok') }));
  },
});

// ---------- a53 ----------
addExt({
  n: 'a53', slug: 'length-of-loop-in-ll',
  title: 'Length of Loop in LL',
  topic: T, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/length-of-loop-in-ll',
  ask: 'Return the number of nodes inside the cycle of a singly linked list, or 0 if the list has no cycle.',
  input: 'head = 1 → 2 → 3 → 4 → 5 (tail loops back to 2)',
  idea: 'Use slow (+1) and fast (+2) pointers to detect a meeting node inside the loop. Then walk one full lap from slow back to slow while counting.',
  time: 'O(n)', space: 'O(1)',
  code: `
def countNodesInLoop(head):
    slow = head
    fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            count = 1
            cur = slow.next
            while cur is not slow:
                count += 1
                cur = cur.next
            return count
    return 0`,
  cpp: `
int countNodesInLoop(ListNode* head) { //@1
    ListNode* slow = head; //@2
    ListNode* fast = head; //@3
    while (fast != nullptr && fast->next != nullptr) { //@4
        slow = slow->next; //@5
        fast = fast->next->next; //@6
        if (slow == fast) { //@7
            int count = 1; //@8
            ListNode* cur = slow->next; //@9
            while (cur != slow) { //@10
                count++; //@11
                cur = cur->next; //@12
            }
            return count; //@13
        }
    }
    return 0; //@14
}`,
  cppTraps: [
    'while (slow != nullptr && fast != nullptr) {',
    'int count = 0;',
  ],
  java: `
public int countNodesInLoop(ListNode head) { //@1
    ListNode slow = head; //@2
    ListNode fast = head; //@3
    while (fast != null && fast.next != null) { //@4
        slow = slow.next; //@5
        fast = fast.next.next; //@6
        if (slow == fast) { //@7
            int count = 1; //@8
            ListNode cur = slow.next; //@9
            while (cur != slow) { //@10
                count++; //@11
                cur = cur.next; //@12
            }
            return count; //@13
        }
    }
    return 0; //@14
}`,
  easy: [
    [4, 'Run slow by 1 step and fast by 2 steps until they meet or fast hits None.'],
    [8, 'Once they collide, start count at 1 for the meeting node itself.'],
    [10, 'Walk cur around the cycle until it returns to slow, counting each step.'],
  ],
  quiz: [
    { at: 2, q: 'Why does count start at 1 when cur starts at slow.next?', o: ['Because slow itself is one of the nodes in the loop', 'Because the tail is counted twice'], a: 0, why: 'The while loop stops as soon as cur returns to slow, so slow would be missed if count started at 0.' },
    { at: 5, q: 'What is returned if there is no loop?', o: ['0', '-1'], a: 0, why: 'fast reaches the end of the list and line 14 returns 0.' },
  ],
  want: '4',
  more: [
    [() => [makeCycle([1, 2, 3, 4, 5], -1)], '0'],
    [() => [makeCycle([1, 2, 3], 0)], '3'],
    [() => [makeCycle([1], 0)], '1'],
  ],
  build: {
    in: () => [makeCycle([1, 2, 3, 4, 5], 1)],
    lines: [
      [4, 'Keep running only while fast can safely jump two steps.', 'Guards against crashing on lists without a loop.'],
      [7, 'Check whether the two runners landed on the same node.', 'If so, we are guaranteed to be inside the cycle.'],
      [8, 'Start counting the loop including the meeting node.', 'count starts at 1 before stepping to slow.next.'],
      [10, 'Keep walking around the ring until cur returns to slow.', 'One full lap gives the exact loop length.'],
      [13, 'Return the measured cycle size.', 'No hash set needed — O(1) extra space.'],
      [14, 'If fast reached the end, there is no loop.', 'Return 0.'],
    ],
    traps: [
      [4, 'while (slow != null && fast != null) {', 'while slow and fast:', 'On a list with no cycle, fast lands on the tail where fast.next is None and crashes.'],
      [8, 'int count = 0;', 'count = 0', 'Forgets to include the meeting node slow itself, returning one less than the true loop length.'],
    ],
  },
  run(t) {
    const v = [1, 2, 3, 4, 5];
    const next = [1, 2, 3, 4, 1];
    let slow = 0;
    let fast = 0;
    t('Detect the loop', 'Tail `5` points back to node `2`. Start `slow` and `fast` at `1`.', 3, list('list', v, { ptr: { slow, fast }, hi: { 1: 'on' } }), vars({ tail_next: 2 }));
    for (let s = 1; s <= 5; s++) {
      slow = next[slow];
      fast = next[next[fast]];
      const hit = slow === fast;
      t(hit ? 'Collision inside loop!' : `Tortoise +1, Hare +2`, hit ? `Both met at node \`${v[slow]}\`. Now measure one full lap.` : `\`slow\` → ${v[slow]}, \`fast\` → ${v[fast]}.`, hit ? 7 : 6, list('list', v, { ptr: { slow, fast }, hi: { [slow]: hit ? 'ok' : 'on', [fast]: hit ? 'ok' : 'on' } }), vars({ tail_next: 2 }));
      if (hit) break;
    }
    let cur = next[slow];
    let count = 1;
    t('Start counting', `Fix \`slow\` at \`${v[slow]}\`, start \`cur = ${v[cur]}\` with \`count = 1\`.`, 9, list('list', v, { ptr: { slow, cur }, hi: { [slow]: 'ok' } }), vars({ count }));
    while (cur !== slow) {
      count++;
      t(`Lap step ${count}`, `Node \`${v[cur]}\` is in the loop → \`count = ${count}\`.`, 11, list('list', v, { ptr: { slow, cur }, hi: { [slow]: 'ok', [cur]: 'on' } }), vars({ count }));
      cur = next[cur];
    }
    t('Loop length found', `\`cur\` returned to \`slow\`. Total nodes in cycle: \`${count}\`.`, 13, list('list', v, { hi: { 1: 'ok', 2: 'ok', 3: 'ok', 4: 'ok' } }), vars({ answer: count }));
  },
});

// ---------- a54 ----------
addExt({
  n: 'a54', slug: 'sort-ll-0-1-2',
  title: "Sort a LL of 0's 1's and 2's by changing links",
  topic: T, diff: 'Medium',
  url: "https://takeuforward.org/practice/dsa/sort-a-ll-of-0's-1's-and-2's",
  ask: 'Sort a linked list containing only 0, 1, and 2 by changing links (without overwriting node values).',
  input: 'head = 1 → 2 → 0 → 1 → 2 → 0',
  idea: 'Use three dummy heads for 0s, 1s, and 2s. Append each node to its matching bucket, then stitch 0s → 1s → 2s → None.',
  time: 'O(n)', space: 'O(1)',
  code: `
def sortZeroOneTwo(head):
    if not head or not head.next:
        return head
    z0 = ListNode(-1)
    z1 = ListNode(-1)
    z2 = ListNode(-1)
    zero = z0
    one = z1
    two = z2
    cur = head
    while cur:
        if cur.val == 0:
            zero.next = cur
            zero = zero.next
        elif cur.val == 1:
            one.next = cur
            one = one.next
        else:
            two.next = cur
            two = two.next
        cur = cur.next
    zero.next = z1.next if z1.next else z2.next
    one.next = z2.next
    two.next = None
    return z0.next`,
  cpp: `
ListNode* sortZeroOneTwo(ListNode* head) { //@1
    if (head == nullptr || head->next == nullptr) //@2
        return head; //@3
    ListNode* z0 = new ListNode(-1); //@4
    ListNode* z1 = new ListNode(-1); //@5
    ListNode* z2 = new ListNode(-1); //@6
    ListNode* zero = z0; //@7
    ListNode* one = z1; //@8
    ListNode* two = z2; //@9
    ListNode* cur = head; //@10
    while (cur != nullptr) { //@11
        if (cur->val == 0) { //@12
            zero->next = cur; //@13
            zero = zero->next; //@14
        } else if (cur->val == 1) { //@15
            one->next = cur; //@16
            one = one->next; //@17
        } else { //@18
            two->next = cur; //@19
            two = two->next; //@20
        }
        cur = cur->next; //@21
    }
    zero->next = z1->next != nullptr ? z1->next : z2->next; //@22
    one->next = z2->next; //@23
    two->next = nullptr; //@24
    return z0->next; //@25
}`,
  cppTraps: [
    'zero = cur;',
    'zero->next = z1->next;',
  ],
  java: `
public ListNode sortZeroOneTwo(ListNode head) { //@1
    if (head == null || head.next == null) //@2
        return head; //@3
    ListNode z0 = new ListNode(-1); //@4
    ListNode z1 = new ListNode(-1); //@5
    ListNode z2 = new ListNode(-1); //@6
    ListNode zero = z0; //@7
    ListNode one = z1; //@8
    ListNode two = z2; //@9
    ListNode cur = head; //@10
    while (cur != null) { //@11
        if (cur.val == 0) { //@12
            zero.next = cur; //@13
            zero = zero.next; //@14
        } else if (cur.val == 1) { //@15
            one.next = cur; //@16
            one = one.next; //@17
        } else { //@18
            two.next = cur; //@19
            two = two.next; //@20
        }
        cur = cur.next; //@21
    }
    zero.next = z1.next != null ? z1.next : z2.next; //@22
    one.next = z2.next; //@23
    two.next = null; //@24
    return z0.next; //@25
}`,
  easy: [
    [4, 'Create three dummy starter nodes so each bucket (0, 1, 2) always has a valid tail.'],
    [13, 'Walk the list once and wire each node onto the tail of its matching bucket.'],
    [22, 'Connect 0s to 1s (or straight to 2s if there are no 1s), then 1s to 2s, and end 2s with None.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we check if z1.next exists when connecting zero.next?', o: ['If there are no 1s, 0s must link directly to 2s', 'To sort 2s before 1s'], a: 0, why: 'Without that check, zero.next = z1.next would be None and drop the entire 2s chain.' },
    { at: 4, q: 'Why must we set two.next = None at the end?', o: ['The last 2 node might still point to an old 0 or 1 node, creating a cycle', 'Because 2 is the largest digit'], a: 0, why: 'Original links are preserved on moved nodes until explicitly overwritten.' },
  ],
  want: '[0, 0, 1, 1, 2, 2]',
  more: [
    [() => [listOf([2, 0, 2, 0])], '[0, 0, 2, 2]'],
    [() => [listOf([2, 1, 0])], '[0, 1, 2]'],
    [() => [listOf([1, 1])], '[1, 1]'],
  ],
  build: {
    in: () => [listOf([1, 2, 0, 1, 2, 0])],
    out: listOut,
    lib: ListNodeLib,
    lines: [
      [4, 'Start a dummy head for the 0s chain.', 'z0 lets us append 0s without special-casing an empty bucket.'],
      [11, 'Walk the original list node by node.', 'Every node gets routed into one of the three chains.'],
      [13, 'Attach a 0-node onto the tail of the 0s bucket.', 'Reuses the actual node instead of overwriting values.'],
      [22, 'Bridge from 0s to 1s — or directly to 2s if there are no 1s.', 'Handles lists that are missing the 1s bucket.'],
      [25, 'Return the real head after the 0s dummy node.', 'The whole list is now sorted in O(n) time and O(1) space.'],
    ],
    traps: [
      [13, 'zero = cur;', 'zero = cur', 'Moves the tail pointer without linking zero.next, dropping earlier 0 nodes from the list.'],
      [22, 'zero.next = z1.next;', 'zero.next = z1.next', 'When there are no 1s in the list, z1.next is empty and all 2s get cut off!'],
    ],
  },
  run(t) {
    const v = [1, 2, 0, 1, 2, 0];
    const b0 = [];
    const b1 = [];
    const b2 = [];
    t('Create 3 dummy heads', 'Set up empty chains for `0s`, `1s`, and `2s`.', 9, list('input', v, { ptr: { cur: 0 } }), list('zeros', [-1]), list('ones', [-1]), list('twos', [-1]));
    for (let i = 0; i < v.length; i++) {
      if (v[i] === 0) b0.push(0);
      else if (v[i] === 1) b1.push(1);
      else b2.push(2);
      t(`Route ${v[i]}`, `Link node \`${v[i]}\` onto the \`${v[i]}s\` chain.`, v[i] === 0 ? 13 : v[i] === 1 ? 16 : 19, list('input', v, { ptr: { cur: i }, hi: { [i]: 'on' } }), list('zeros', [-1, ...b0]), list('ones', [-1, ...b1]), list('twos', [-1, ...b2]));
    }
    t('Stitch chains together', 'Connect `zeros → ones → twos → None` and skip the dummy nodes.', 24, list('sorted', [...b0, ...b1, ...b2], { hi: all(v.length, 'ok') }));
  },
});

// ---------- a55 ----------
addExt({
  n: 'a55', slug: 'add-1-to-number-in-ll',
  title: 'Add 1 to a number represented by LL',
  topic: T, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/add-one-to-a-number-represented-by-ll',
  ask: 'A non-negative integer is stored as a singly linked list of digits (most significant first). Add 1 to the number and return the new head.',
  input: 'head = 1 → 9 → 9',
  idea: 'Reverse the list so the ones digit is first, add carry = 1 moving forward, reverse back, and prepend a 1 if a carry remains.',
  time: 'O(n)', space: 'O(1)',
  code: `
def addOne(head):
    def rev(node):
        prev = None
        cur = node
        while cur:
            nxt = cur.next
            cur.next = prev
            prev = cur
            cur = nxt
        return prev
    head = rev(head)
    cur = head
    carry = 1
    while cur and carry:
        total = cur.val + carry
        cur.val = total % 10
        carry = total // 10
        cur = cur.next
    head = rev(head)
    if carry:
        return ListNode(1, head)
    return head`,
  cpp: `
ListNode* rev(ListNode* node) {
    ListNode* prev = nullptr;
    ListNode* cur = node;
    while (cur != nullptr) {
        ListNode* nxt = cur->next;
        cur->next = prev;
        prev = cur;
        cur = nxt;
    }
    return prev;
}
ListNode* addOne(ListNode* head) { //@1
    head = rev(head); //@11
    ListNode* cur = head; //@12
    int carry = 1; //@13
    while (cur != nullptr && carry > 0) { //@14
        int total = cur->val + carry; //@15
        cur->val = total % 10; //@16
        carry = total / 10; //@17
        cur = cur->next; //@18
    }
    head = rev(head); //@19
    if (carry > 0) //@20
        return new ListNode(1, head); //@21
    return head; //@22
}`,
  cppTraps: [
    'carry = 0;',
    'head = cur;',
  ],
  java: `
private ListNode rev(ListNode node) {
    ListNode prev = null, cur = node;
    while (cur != null) {
        ListNode nxt = cur.next;
        cur.next = prev;
        prev = cur;
        cur = nxt;
    }
    return prev;
}
public ListNode addOne(ListNode head) { //@1
    head = rev(head); //@11
    ListNode cur = head; //@12
    int carry = 1; //@13
    while (cur != null && carry > 0) { //@14
        int total = cur.val + carry; //@15
        cur.val = total % 10; //@16
        carry = total / 10; //@17
        cur = cur.next; //@18
    }
    head = rev(head); //@19
    if (carry > 0) //@20
        return new ListNode(1, head); //@21
    return head; //@22
}`,
  easy: [
    [11, 'Reverse the list so we can start adding at the ones place.'],
    [14, 'Propagate carry = 1 forward while there are still digits and carry left.'],
    [19, 'Reverse the list back to its normal order and prepend 1 if every digit rolled over (like 99 → 100).'],
  ],
  quiz: [
    { at: 1, q: 'Why do we reverse the list first?', o: ['Carry flows from the last digit backward, which a singly LL cannot traverse', 'To sort the digits'], a: 0, why: 'After reversing, carry flows forward along next pointers.' },
    { at: 4, q: 'When is carry still 1 after the loop finishes?', o: ['When every digit in the number was 9', 'Whenever the last digit was 0'], a: 0, why: '99 + 1 leaves 00 and a leftover carry of 1 to prepend.' },
  ],
  want: '[2, 0, 0]',
  more: [
    [() => [listOf([9, 9])], '[1, 0, 0]'],
    [() => [listOf([1, 2, 3])], '[1, 2, 4]'],
    [() => [listOf([4, 5, 9])], '[4, 6, 0]'],
  ],
  build: {
    in: () => [listOf([1, 9, 9])],
    out: listOut,
    lib: ListNodeLib,
    lines: [
      [11, 'Flip the list so the ones digit moves to the front.', 'Now carry flows naturally along next pointers.'],
      [14, 'Keep adding while we have a node and a carry to apply.', 'Stops immediately once carry becomes 0.'],
      [17, 'Compute the new carry to pass to the next digit.', 'total // 10 is 1 when total hits 10, otherwise 0.'],
      [19, 'Flip the digits back into normal most-significant-first order.', 'Restores the original reading direction of the number.'],
    ],
    traps: [
      [17, 'carry = 0;', 'carry = 0', 'Drops the carry after turning 9 into 0, so 199 becomes 190 instead of 200.'],
      [19, 'head = cur;', 'head = cur', 'Loses the reversed list instead of flipping it back into order.'],
    ],
  },
  run(t) {
    t('Original number', 'We want to add `1` to `1 → 9 → 9`.', 1, list('list', [1, 9, 9]));
    t('Reverse list', 'Flip the list so the ones place (`9`) is at `head`.', 11, list('list', [9, 9, 1], { ptr: { cur: 0 } }), vars({ carry: 1 }));
    t('Add carry at ones', '`9 + 1 = 10` → write `0`, keep `carry = 1`.', 17, list('list', [0, 9, 1], { ptr: { cur: 0 }, hi: { 0: 'on' } }), vars({ carry: 1 }));
    t('Add carry at tens', '`9 + 1 = 10` → write `0`, keep `carry = 1`.', 17, list('list', [0, 0, 1], { ptr: { cur: 1 }, hi: { 1: 'on' } }), vars({ carry: 1 }));
    t('Add carry at hundreds', '`1 + 1 = 2` → write `2`, now `carry = 0` so stop!', 17, list('list', [0, 0, 2], { ptr: { cur: 2 }, hi: { 2: 'ok' } }), vars({ carry: 0 }));
    t('Reverse back', 'Flip again to get `2 → 0 → 0`. No leftover carry.', 19, list('list', [2, 0, 0], { hi: all(3, 'ok') }), vars({ carry: 0 }));
  },
});

// ---------- a56 ----------
addExt({
  n: 'a56', slug: 'delete-all-occurrences-of-key-in-dll',
  title: 'Delete all occurrences of a key in DLL',
  topic: T, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/delete-all-occurrences-of-a-key-in-dll',
  ask: 'Remove every node whose value equals key from a doubly linked list and return the new head.',
  input: 'head = 2 ⇄ 2 ⇄ 10 ⇄ 4 ⇄ 2, key = 2',
  idea: 'Save nxt = cur.next before unlinking. Whenever cur.val == key, stitch cur.prev and nxt directly together and shift head if cur was head.',
  time: 'O(n)', space: 'O(1)',
  code: `
def deleteAllOccurrences(head, key):
    cur = head
    while cur:
        nxt = cur.next
        if cur.val == key:
            if cur is head:
                head = nxt
            if cur.prev:
                cur.prev.next = nxt
            if nxt:
                nxt.prev = cur.prev
        cur = nxt
    return head`,
  cpp: `
Node* deleteAllOccurrences(Node* head, int key) { //@1
    Node* cur = head; //@2
    while (cur != nullptr) { //@3
        Node* nxt = cur->next; //@4
        if (cur->val == key) { //@5
            if (cur == head) //@6
                head = nxt; //@7
            if (cur->prev != nullptr) //@8
                cur->prev->next = nxt; //@9
            if (nxt != nullptr) //@10
                nxt->prev = cur->prev; //@11
        }
        cur = nxt; //@12
    }
    return head; //@13
}`,
  cppTraps: [
    'if (cur == key) {',
    'cur = cur->prev;',
  ],
  java: `
public Node deleteAllOccurrences(Node head, int key) { //@1
    Node cur = head; //@2
    while (cur != null) { //@3
        Node nxt = cur.next; //@4
        if (cur.val == key) { //@5
            if (cur == head) //@6
                head = nxt; //@7
            if (cur.prev != null) //@8
                cur.prev.next = nxt; //@9
            if (nxt != null) //@10
                nxt.prev = cur.prev; //@11
        }
        cur = nxt; //@12
    }
    return head; //@13
}`,
  easy: [
    [4, 'Remember nxt = cur.next before rewiring or removing cur.'],
    [6, 'If we remove the current head, slide head forward to nxt.'],
    [9, 'Stitch cur.prev and nxt to each other so both directions skip over cur.'],
  ],
  quiz: [
    { at: 1, q: 'Why do we check if cur is head inside the loop?', o: ['Because multiple matching nodes at the front can repeatedly move head', 'Only the last node can match'], a: 0, why: 'For 2 ⇄ 2 ⇄ 10 with key = 2, head shifts twice before landing on 10.' },
    { at: 3, q: 'What happens if every node in the DLL matches key?', o: ['head becomes None and we return None', 'It crashes on cur.prev'], a: 0, why: 'Both cur.prev and nxt are guarded before rewiring.' },
  ],
  want: '[[10, 4], [4, 10]]',
  more: [
    [() => [dllOf([1, 2, 3, 2]), 2], '[[1, 3], [3, 1]]'],
    [() => [dllOf([5, 5]), 5], 'None'],
    [() => [dllOf([1, 2, 3]), 9], '[[1, 2, 3], [3, 2, 1]]'],
  ],
  build: {
    in: () => [dllOf([2, 2, 10, 4, 2]), 2],
    out: dllOut,
    lines: [
      [2, 'Start scanning from the front of the list.', 'cur walks every node in a single pass.'],
      [3, 'Keep going while cur points to a node.', 'Handles empty lists and stops cleanly at the end.'],
      [4, 'Save the next node before unlinking cur.', 'Ensures we can always advance safely.'],
      [5, 'Check whether this node matches the value to delete.', 'Only matching nodes are unlinked.'],
      [12, 'Advance cur to the saved next node.', 'Moves to the next node even after removing cur.'],
      [13, 'Return the possibly updated head pointer.', 'Head may have shifted if leading nodes were deleted.'],
    ],
    traps: [
      [5, 'if (cur == key) {', 'if cur == key:', 'Compares a node object to an integer key, so nothing is ever deleted.'],
      [12, 'cur = cur.prev;', 'cur = cur.prev', 'Walks backward instead of forward, missing the rest of the list or looping forever.'],
    ],
  },
  run(t) {
    const v = [2, 2, 10, 4, 2];
    const gone = [];
    let head = 0;
    t('Start scanning', 'Remove every node equal to `key = 2`.', 2, list('dll', v, { ptr: { head, cur: 0 } }), vars({ key: 2 }));
    for (let i = 0; i < v.length; i++) {
      if (v[i] === 2) {
        if (i === head) head = i + 1;
        gone.push(i);
        t(`Delete node 2`, `Unlink index ${i}${head === i + 1 ? ' and shift `head` forward' : ' by stitching neighbours'}.`, 9, list('dll', v, { ptr: { ...(head < v.length ? { head } : {}), cur: i }, gone: [...gone], hi: { [i]: 'bad' } }), vars({ key: 2 }));
      } else {
        t(`Keep node ${v[i]}`, `${v[i]} ≠ 2, leave it linked and advance.`, 12, list('dll', v, { ptr: { head, cur: i }, gone: [...gone], hi: { [i]: 'ok' } }), vars({ key: 2 }));
      }
    }
    t('All 2s removed', 'Remaining DLL reads `10 ⇄ 4` in both directions.', 13, list('dll', [10, 4], { ptr: { head: 0 }, hi: all(2, 'ok') }));
  },
});

// ---------- a57 ----------
addExt({
  n: 'a57', slug: 'find-pairs-with-given-sum-in-dll',
  title: 'Find pairs with given sum in DLL',
  topic: T, diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/find-pairs-with-given-sum-in-doubly-linked-list',
  ask: 'Given a sorted doubly linked list with distinct values and a target sum, return all pairs [a, b] whose sum equals target.',
  input: 'head = 1 ⇄ 2 ⇄ 4 ⇄ 5 ⇄ 6 ⇄ 8 ⇄ 9, target = 7',
  idea: 'Place left at head and right at tail using next. Squeeze inward using left.next and right.prev just like sorted-array two pointers.',
  time: 'O(n)', space: 'O(1)',
  code: `
def findPairsWithGivenSum(head, target):
    res = []
    if not head:
        return res
    left = head
    right = head
    while right.next:
        right = right.next
    while left is not right and right.next is not left:
        total = left.val + right.val
        if total == target:
            res.append([left.val, right.val])
            left = left.next
            right = right.prev
        elif total < target:
            left = left.next
        else:
            right = right.prev
    return res`,
  cpp: `
vector<vector<int>> findPairsWithGivenSum(Node* head, int target) { //@1
    vector<vector<int>> res; //@2
    if (head == nullptr) //@3
        return res; //@4
    Node* left = head; //@5
    Node* right = head; //@6
    while (right->next != nullptr) //@7
        right = right->next; //@8
    while (left != right && right->next != left) { //@9
        int total = left->val + right->val; //@10
        if (total == target) { //@11
            res.push_back({left->val, right->val}); //@12
            left = left->next; //@13
            right = right->prev; //@14
        } else if (total < target) { //@15
            left = left->next; //@16
        } else { //@17
            right = right->prev; //@18
        }
    }
    return res; //@19
}`,
  cppTraps: [
    'while (right != nullptr)',
    'while (left != right) {',
  ],
  java: `
public List<List<Integer>> findPairsWithGivenSum(Node head, int target) { //@1
    List<List<Integer>> res = new ArrayList<>(); //@2
    if (head == null) //@3
        return res; //@4
    Node left = head; //@5
    Node right = head; //@6
    while (right.next != null) //@7
        right = right.next; //@8
    while (left != right && right.next != left) { //@9
        int total = left.val + right.val; //@10
        if (total == target) { //@11
            res.add(Arrays.asList(left.val, right.val)); //@12
            left = left.next; //@13
            right = right.prev; //@14
        } else if (total < target) { //@15
            left = left.next; //@16
        } else { //@17
            right = right.prev; //@18
        }
    }
    return res; //@19
}`,
  easy: [
    [7, 'Walk right to the last node (tail) first so we have both ends of the sorted DLL.'],
    [9, 'Stop as soon as left and right meet or cross each other.'],
    [15, 'Sum too small → move left forward; sum too big → move right backward via prev.'],
  ],
  quiz: [
    { at: 1, q: 'Why does the loop check right.next is not left in addition to left is not right?', o: ['After a match, adjacent pointers cross past each other without landing on the same node', 'To include duplicate pairs'], a: 0, why: 'When left and right step past each other on a match, right.next becomes left.' },
    { at: 3, q: 'When left.val + right.val > target, which pointer moves?', o: ['right steps backward to right.prev', 'left steps forward'], a: 0, why: 'The list is sorted ascending, so decreasing right makes the sum smaller.' },
  ],
  want: '[[1, 6], [2, 5]]',
  more: [
    [() => [dllOf([1, 2, 5, 6]), 7], '[[1, 6], [2, 5]]'],
    [() => [dllOf([1, 5]), 6], '[[1, 5]]'],
    [() => [dllOf([1, 2, 3]), 9], '[]'],
  ],
  build: {
    in: () => [dllOf([1, 2, 4, 5, 6, 8, 9]), 7],
    lines: [
      [7, 'Walk right forward until it sits on the tail node.', 'Stops at the last real node rather than falling off to None.'],
      [9, 'Keep squeezing while left and right have neither met nor crossed.', 'Prevents revisiting pairs in reverse order.'],
      [11, 'Check if the two ends add up to target.', 'Record the pair and move both pointers inward.'],
      [15, 'If the sum is too small, move left toward larger values.', 'Uses the sorted order to shrink the search.'],
      [19, 'Return all matching pairs we collected.', 'Runs in O(n) time with O(1) extra space.'],
    ],
    traps: [
      [7, 'while (right != null)', 'while right:', 'Walks right straight past the tail to None, crashing when reading right.val.'],
      [9, 'while (left != right) {', 'while left is not right:', 'When left and right cross after a match, the loop keeps running and emits reversed duplicates!'],
    ],
  },
  run(t) {
    const v = [1, 2, 4, 5, 6, 8, 9];
    const target = 7;
    let l = 0;
    let r = v.length - 1;
    const found = [];
    t('Place left and right', `\`left\` at head (\`1\`), walk \`right\` to tail (\`9\`).`, 8, list('dll', v, { ptr: { left: l, right: r } }), vars({ target, pairs: '[]' }));
    while (l < r) {
      const s = v[l] + v[r];
      if (s === target) {
        found.push(`[${v[l]}, ${v[r]}]`);
        t(`Match ${v[l]} + ${v[r]} = ${target}`, `Save \`[${v[l]}, ${v[r]}]\` and move both pointers inward.`, 12, list('dll', v, { ptr: { left: l, right: r }, hi: { [l]: 'ok', [r]: 'ok' } }), vars({ sum: s, pairs: `[${found.join(', ')}]` }));
        l++;
        r--;
      } else if (s < target) {
        t(`${v[l]} + ${v[r]} = ${s} < ${target}`, 'Too small — advance `left`.', 16, list('dll', v, { ptr: { left: l, right: r }, hi: { [l]: 'on' } }), vars({ sum: s, pairs: `[${found.join(', ')}]` }));
        l++;
      } else {
        t(`${v[l]} + ${v[r]} = ${s} > ${target}`, 'Too big — move `right` back via `prev`.', 18, list('dll', v, { ptr: { left: l, right: r }, hi: { [r]: 'on' } }), vars({ sum: s, pairs: `[${found.join(', ')}]` }));
        r--;
      }
    }
    t('Pointers met', `Done! Found pairs: \`[${found.join(', ')}]\`.`, 19, list('dll', v, { hi: all(v.length, 'dim') }), vars({ pairs: `[${found.join(', ')}]` }));
  },
});

// ---------- a58 ----------
addExt({
  n: 'a58', slug: 'remove-duplicates-from-sorted-dll',
  title: 'Remove duplicates from sorted DLL',
  topic: T, diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/remove-duplicated-from-sorted-dll',
  ask: 'Given a sorted doubly linked list, remove duplicate nodes in-place so each value appears once, keeping both prev and next links valid.',
  input: 'head = 1 ⇄ 1 ⇄ 1 ⇄ 2 ⇄ 3 ⇄ 3',
  idea: 'Whenever cur.val matches cur.next.val, bypass cur.next and re-link nxt.prev back to cur without advancing cur (in case more duplicates follow).',
  time: 'O(n)', space: 'O(1)',
  code: `
def removeDuplicates(head):
    cur = head
    while cur and cur.next:
        if cur.val == cur.next.val:
            nxt = cur.next.next
            cur.next = nxt
            if nxt:
                nxt.prev = cur
        else:
            cur = cur.next
    return head`,
  cpp: `
Node* removeDuplicates(Node* head) { //@1
    Node* cur = head; //@2
    while (cur != nullptr && cur->next != nullptr) { //@3
        if (cur->val == cur->next->val) { //@4
            Node* nxt = cur->next->next; //@5
            cur->next = nxt; //@6
            if (nxt != nullptr) //@7
                nxt->prev = cur; //@8
        } else { //@9
            cur = cur->next; //@10
        }
    }
    return head; //@11
}`,
  cppTraps: [
    'while (cur != nullptr) {',
    'Node* nxt = cur->next;',
  ],
  java: `
public Node removeDuplicates(Node head) { //@1
    Node cur = head; //@2
    while (cur != null && cur.next != null) { //@3
        if (cur.val == cur.next.val) { //@4
            Node nxt = cur.next.next; //@5
            cur.next = nxt; //@6
            if (nxt != null) //@7
                nxt.prev = cur; //@8
        } else { //@9
            cur = cur.next; //@10
        }
    }
    return head; //@11
}`,
  easy: [
    [3, 'Check both cur and cur.next because we compare adjacent nodes.'],
    [5, 'When adjacent values match, skip cur.next by jumping straight to cur.next.next.'],
    [8, 'Fix nxt.prev back to cur so backward traversal skips the removed duplicate too.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we NOT advance cur after deleting a duplicate?', o: ['There might be another duplicate immediately after it (like 1 ⇄ 1 ⇄ 1)', 'To reverse the list'], a: 0, why: 'Staying on cur lets the next iteration compare cur against the new cur.next.' },
    { at: 4, q: 'What happens if nxt is None when deleting the last duplicate?', o: ['We skip setting nxt.prev so we do not crash', 'We set head to None'], a: 0, why: 'The guard if nxt handles trailing duplicates safely.' },
  ],
  want: '[[1, 2, 3], [3, 2, 1]]',
  more: [
    [() => [dllOf([1, 1, 1])], '[[1], [1]]'],
    [() => [dllOf([1, 2, 2, 3, 4, 4])], '[[1, 2, 3, 4], [4, 3, 2, 1]]'],
    [() => [null], 'None'],
  ],
  build: {
    in: () => [dllOf([1, 1, 1, 2, 3, 3])],
    out: dllOut,
    lines: [
      [3, 'Stop once there is no next node to compare against.', 'Prevents reading cur.next.val on the tail.'],
      [4, 'Check whether the next node is a duplicate of cur.', 'Equal values sit side by side because the DLL is sorted.'],
      [5, 'Jump past the duplicate node to find the node after it.', 'nxt is cur.next.next (or None at the end).'],
      [6, 'Skip over the duplicate by wiring cur.next directly to nxt.', 'Removes the duplicate from the forward chain.'],
      [11, 'Return the deduplicated head.', 'Every unique value remains in sorted order.'],
    ],
    traps: [
      [3, 'while (cur != null) {', 'while cur:', 'Crashes on the last node when trying to read cur.next.val.'],
      [5, 'Node nxt = cur.next;', 'nxt = cur.next', 'Points cur.next right back to the duplicate node, looping forever!'],
    ],
  },
  run(t) {
    const v = [1, 1, 1, 2, 3, 3];
    const gone = [];
    let cur = 0;
    t('Start at head', 'Walk sorted DLL and skip every duplicate next node.', 2, list('dll', v, { ptr: { cur } }));
    while (cur < v.length - 1) {
      let nxt = cur + 1;
      while (gone.includes(nxt) && nxt < v.length) nxt++;
      if (nxt >= v.length) break;
      if (v[cur] === v[nxt]) {
        gone.push(nxt);
        t(`Skip duplicate ${v[nxt]}`, `\`${v[cur]} == ${v[nxt]}\`: bypass index ${nxt} and rewire \`prev\`. Stay on \`cur\`.`, 6, list('dll', v, { ptr: { cur }, gone: [...gone], hi: { [cur]: 'on', [nxt]: 'bad' } }));
      } else {
        t(`Keep ${v[nxt]}`, `\`${v[cur]} ≠ ${v[nxt]}\`: advance \`cur\` to node \`${v[nxt]}\`.`, 10, list('dll', v, { ptr: { cur: nxt }, gone: [...gone], hi: { [cur]: 'ok', [nxt]: 'on' } }));
        cur = nxt;
      }
    }
    t('Duplicates removed', 'Resulting DLL is `1 ⇄ 2 ⇄ 3` in both directions.', 11, list('dll', [1, 2, 3], { ptr: { head: 0 }, hi: all(3, 'ok') }));
  },
});

// ---------- a59 ----------
addExt({
  n: 'a59', slug: 'flattening-of-ll',
  title: 'Flattening of LL',
  topic: T, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/flattening-of-ll',
  ask: 'Each top-level node has a next pointer to the next sorted sub-list and a bottom pointer down its own sorted chain. Flatten all nodes into one sorted bottom-linked list.',
  input: '5→(7,8,30) · 10→(20) · 19→(22,50) · 28→(35,40,45)',
  idea: 'Merge the sorted vertical sub-lists one column at a time from left to right using the classic two-list merge along bottom pointers.',
  time: 'O(N·M)', space: 'O(1)',
  code: `
def flatten(root):
    def mergeTwo(a, b):
        dummy = Node(-1)
        tail = dummy
        while a and b:
            if a.val < b.val:
                tail.bottom = a
                a = a.bottom
            else:
                tail.bottom = b
                b = b.bottom
            tail = tail.bottom
        tail.bottom = a if a else b
        return dummy.bottom
    if not root or not root.next:
        return root
    res = root
    cur = root.next
    while cur:
        res = mergeTwo(res, cur)
        cur = cur.next
    return res`,
  cpp: `
Node* mergeTwo(Node* a, Node* b) {
    Node* dummy = new Node(-1);
    Node* tail = dummy;
    while (a != nullptr && b != nullptr) {
        if (a->val < b->val) {
            tail->bottom = a;
            a = a->bottom;
        } else {
            tail->bottom = b;
            b = b->bottom;
        }
        tail = tail->bottom;
    }
    tail->bottom = a != nullptr ? a : b;
    return dummy->bottom;
}
Node* flatten(Node* root) { //@1
    if (root == nullptr || root->next == nullptr) //@15
        return root; //@16
    Node* res = root; //@17
    Node* cur = root->next; //@18
    while (cur != nullptr) { //@19
        res = mergeTwo(res, cur); //@20
        cur = cur->next; //@21
    }
    return res; //@22
}`,
  cppTraps: [
    'while (cur->next != nullptr) {',
    'cur = cur->bottom;',
  ],
  java: `
private Node mergeTwo(Node a, Node b) {
    Node dummy = new Node(-1);
    Node tail = dummy;
    while (a != null && b != null) {
        if (a.val < b.val) {
            tail.bottom = a;
            a = a.bottom;
        } else {
            tail.bottom = b;
            b = b.bottom;
        }
        tail = tail.bottom;
    }
    tail.bottom = a != null ? a : b;
    return dummy.bottom;
}
public Node flatten(Node root) { //@1
    if (root == null || root.next == null) //@15
        return root; //@16
    Node res = root; //@17
    Node cur = root.next; //@18
    while (cur != null) { //@19
        res = mergeTwo(res, cur); //@20
        cur = cur.next; //@21
    }
    return res; //@22
}`,
  easy: [
    [15, 'Zero or one vertical list is already flattened.'],
    [19, 'Walk across the top row of heads using next pointers.'],
    [20, 'Merge each column’s sorted bottom chain into the running result res.'],
  ],
  quiz: [
    { at: 1, q: 'Why does cur = cur.next still work after merging cur into res?', o: ['mergeTwo only modifies bottom pointers, leaving next pointers intact', 'Because mergeTwo copies every node'], a: 0, why: 'The horizontal next spine stays untouched while vertical bottom links are merged.' },
    { at: 3, q: 'Which pointer links the final sorted flattened list?', o: ['bottom', 'next'], a: 0, why: 'All nodes are chained in ascending order via their bottom pointers.' },
  ],
  want: '[5, 7, 8, 10, 19, 20, 22, 28, 30, 35, 40, 45, 50]',
  more: [
    [() => [makeGridLL([[3, 9], [1, 4, 8]])], '[1, 3, 4, 8, 9]'],
    [() => [makeGridLL([[5, 10, 15]])], '[5, 10, 15]'],
    [() => [null], 'None'],
  ],
  build: {
    in: () => [makeGridLL([[5, 7, 8, 30], [10, 20], [19, 22, 50], [28, 35, 40, 45]])],
    out: flatBottom,
    lib: BottomNodeLib,
    lines: [
      [15, 'Return right away if there is nothing or only one column to merge.', 'Avoids dereferencing root.next on an empty list.'],
      [18, 'Start cur on the second column head.', 'res already holds the first column.'],
      [19, 'Process every remaining column along the top row.', 'Stops once cur passes the last head.'],
      [20, 'Fold the current column into the sorted chain res.', 'mergeTwo combines two sorted bottom lists in-place.'],
      [21, 'Step horizontally to the next column head.', 'next pointers were never altered by mergeTwo.'],
      [22, 'Return the head of the single sorted bottom-linked list.', 'All columns are now merged into one chain.'],
    ],
    traps: [
      [19, 'while (cur.next != null) {', 'while cur.next:', 'Stops one column early and skips merging the last sorted list!'],
      [21, 'cur = cur.bottom;', 'cur = cur.bottom', 'Walks down a column instead of right across heads, missing all later columns.'],
    ],
  },
  run(t) {
    const cols = [[5, 7, 8, 30], [10, 20], [19, 22, 50], [28, 35, 40, 45]];
    let merged = [...cols[0]];
    t('Sorted columns', 'Each head has a `bottom`-sorted list; merge left to right.', 17, list('heads', cols.map((c) => c[0]), { ptr: { res: 0, cur: 1 } }), list('res', merged));
    for (let i = 1; i < cols.length; i++) {
      merged = [...merged, ...cols[i]].sort((a, b) => a - b);
      t(`Merge column ${i + 1}`, `Fold \`[${cols[i].join(', ')}]\` into \`res\` via \`bottom\` pointers.`, 20, list('heads', cols.map((c) => c[0]), { ptr: { cur: i }, hi: { [i]: 'on' } }), list('res', merged, { hi: all(merged.length, 'ok') }));
    }
    t('Flattened!', 'All 13 nodes are chained in sorted order along `bottom`.', 22, list('res', merged, { hi: all(merged.length, 'ok') }));
  },
});
