import { addA2Z } from './reg.js';
import { all, arr, tree, vars } from '../trace.js';
import { heapOf } from '../build-run.js';
import { Obj, treeOf } from '../pyrun.js';

const TOPIC = 'Step 14 : Binary Search Trees [Concept and Problems]';
const treeNodeLib = { TreeNode: (val, left = null, right = null) => new Obj(null, { val, left, right }) };
const treeOut = (_, r) => heapOf(r).items;

// ---------- 701 : Insert a given Node in Binary Search Tree ----------
addA2Z({
  n: 701, slug: 'insert-into-a-binary-search-tree', title: 'Insert a given Node in Binary Search Tree', topic: TOPIC, diff: 'Medium',
  ask: 'Insert a new value into a binary search tree and return its root.',
  input: 'root = [4, 2, 7, 1, 3], val = 5',
  idea: 'Walk down the BST just like searching: go left for smaller values and right for larger ones. When you hit an empty child slot, place the new node there.',
  time: 'O(height)', space: 'O(height)',
  code: `
def insertIntoBST(root, val):
    if not root: return TreeNode(val)
    if val < root.val:
        root.left = insertIntoBST(root.left, val)
    else:
        root.right = insertIntoBST(root.right, val)
    return root`,
  java: `
public TreeNode insertIntoBST(TreeNode root, int val) { //@1
    if (root == null) return new TreeNode(val); //@2
    if (val < root.val) { //@3
        root.left = insertIntoBST(root.left, val); //@4
    } else { //@5
        root.right = insertIntoBST(root.right, val); //@6
    }
    return root; //@7
}`,
  easy: [
    [2, 'Hit an empty spot? Create the new node right there and return it.'],
    [4, 'Value smaller than this node? Go left and reattach the updated left side.'],
    [6, 'Value larger? Go right and reattach the updated right side.'],
    [7, 'Return this node so every parent link above stays connected.'],
  ],
  quiz: [
    { at: 2, q: 'We are at 4 and inserting 5. Which side do we go?', o: ['Left', 'Right'], a: 1, why: '5 is greater than 4, so it belongs in the right subtree.' },
    { at: 3, q: 'Now we are at 7 and still inserting 5. Where does 5 go?', o: ['Left child of 7', 'Right child of 7'], a: 0, why: '5 is smaller than 7, and 7 has no left child, so 5 goes right there.' },
    { at: 4, q: 'Why do we assign root.left = insertIntoBST(root.left, val)?', o: ['To attach the newly created leaf to its parent', 'To delete the old left subtree'], a: 0, why: 'The base case returns the new node; assigning it wires it into the tree.' },
  ],
  build: {
    in: () => [treeOf([4, 2, 7, 1, 3]), 5],
    out: treeOut,
    lib: treeNodeLib,
    lines: [
      [2, 'You walked off the bottom into an empty spot. What should you return?', 'Empty spots now create the new node, but we never walk down to find one.'],
      [3, 'Which comparison decides whether to walk left?', 'We check if val belongs on the left, but do not recurse there yet.'],
      [4, 'If val is smaller, recurse left and reconnect the child.', 'Left insertions work; right insertions are still missing.'],
      [6, 'Otherwise, recurse right and reconnect the child.', 'Every new value lands in its exact leaf spot.'],
    ],
    traps: [
      [2, 'if (root == null) return null;', 'if not root: return None', 'Returning null never creates the new node, so the tree stays unchanged.'],
      [3, 'if (val > root.val) {', 'if val > root.val:', 'Larger values belong on the right, not the left. This breaks the BST order.'],
    ],
  },
  want: '[4, 2, 7, 1, 3, 5]',
  more: [
    [() => [treeOf([8, 4, 12]), 6], '[8, 4, 12, None, 6]'],
    [() => [null, 5], '[5]'],
  ],
  run(t) {
    const a = [4, 2, 7, 1, 3], val = 5;
    t('Start at root', `Insert ${val} into the BST. Begin at node 4.`, 1, tree('BST', a, { hi: { 0: 'on' }, tag: { 0: 'root' } }), vars({ val }));
    t('At 4: go right', `${val} > 4, so move into the right subtree (node 7). The left subtree is untouched.`, 6, tree('BST', a, { hi: { 0: 'on', 1: 'dim', 3: 'dim', 4: 'dim', 2: 'on' }, tag: { 2: 'cur' } }), vars({ val, cur: 7 }));
    t('At 7: go left', `${val} < 7, so move to 7's left child. That spot is empty.`, 4, tree('BST', a, { hi: { 0: 'dim', 1: 'dim', 3: 'dim', 4: 'dim', 2: 'on' }, tag: { 2: 'left?' } }), vars({ val, cur: 'None' }));
    const b = [4, 2, 7, 1, 3, 5];
    t('Create node 5', 'Empty spot reached! Return a new TreeNode(5) and attach it as 7.left.', 2, tree('BST', b, { hi: { 2: 'on', 5: 'ok' }, tag: { 5: 'new' } }), vars({ val }));
    t('Done', 'Unwind and return root 4. Every node still obeys the BST rule.', 7, tree('BST', b, { hi: all(6, 'ok') }), vars({ val }));
  },
});

// ---------- 230 : Find K-th smallest/largest element in BST ----------
addA2Z({
  n: 230, slug: 'kth-smallest-element-in-a-bst', title: 'Find K-th smallest/largest element in BST', topic: TOPIC, diff: 'Medium',
  ask: 'Return the k-th smallest value (1-indexed) in a binary search tree.',
  input: 'root = [5, 3, 6, 2, 4, null, null, 1], k = 3',
  idea: 'Inorder traversal visits a BST in sorted order. Walk left onto a stack, pop nodes one by one while counting down k, and stop the moment k hits 0.',
  time: 'O(height + k)', space: 'O(height)',
  code: `
def kthSmallest(root, k):
    stack = []
    cur = root
    while cur or stack:
        while cur:
            stack.append(cur)
            cur = cur.left
        cur = stack.pop()
        k -= 1
        if k == 0: return cur.val
        cur = cur.right
    return -1`,
  java: `
public int kthSmallest(TreeNode root, int k) { //@1
    Deque<TreeNode> stack = new ArrayDeque<>(); //@2
    TreeNode cur = root; //@3
    while (cur != null || !stack.isEmpty()) { //@4
        while (cur != null) { //@5
            stack.push(cur); //@6
            cur = cur.left; //@7
        }
        cur = stack.pop(); //@8
        k--; //@9
        if (k == 0) return cur.val; //@10
        cur = cur.right; //@11
    }
    return -1; //@12
}`,
  easy: [
    [3, 'Keep a stack of nodes to revisit, and start at the root.'],
    [7, 'Slide all the way left, pushing every node onto the stack.'],
    [10, 'Pop the next smallest node, decrease k, and return if k reaches 0.'],
    [11, 'Otherwise step into its right subtree and repeat.'],
  ],
  quiz: [
    { at: 2, q: 'After pushing 5 → 3 → 2 → 1, which value pops first?', o: ['5', '1'], a: 1, why: 'The stack pops the leftmost node first, which is always the smallest.' },
    { at: 4, q: 'We popped 1 (k=2) and 2 (k=1). After popping 2, why do we step to cur.right?', o: ['Any node in 2’s right subtree is bigger than 2 but smaller than 3', 'To jump straight to the root'], a: 0, why: 'Inorder visits left, node, then right before climbing back to its parent.' },
    { at: 5, q: 'When we pop 3, k drops from 1 to 0. What do we do?', o: ['Return 3 immediately', 'Keep visiting the rest of the tree'], a: 0, why: 'Stopping early avoids visiting the larger half of the tree.' },
  ],
  build: {
    in: () => [treeOf([5, 3, 6, 2, 4, null, null, 1]), 3],
    lines: [
      [6, 'Before stepping left, remember this node so you can come back to it.', 'We push each left ancestor, pop them in order, but never count them down.'],
      [9, 'One more smallest node has been visited. Update k.', 'k counts down after each pop, but we never stop when it hits 0.'],
      [10, 'Did we just pop the k-th smallest node?', 'We stop at the k-th smallest, but we never explore right subtrees yet.'],
      [11, 'After visiting a node, which subtree comes next in sorted order?', 'Full inorder walk stops right at the k-th smallest value.'],
    ],
    traps: [
      [9, 'k++;', 'k += 1', 'Counting up moves k away from 0 instead of toward it, so we never return a node.'],
      [11, 'cur = cur.left;', 'cur = cur.left', 'After popping a node, we need its right subtree, not its already-visited left side.'],
    ],
  },
  want: '3',
  more: [
    [() => [treeOf([3, 1, 4, null, 2]), 1], '1'],
    [() => [treeOf([3, 1, 4, null, 2]), 4], '4'],
  ],
  run(t) {
    const a = [5, 3, 6, 2, 4, null, null, 1];
    t('Start', 'Find the 3rd smallest value. Start at root 5 with an empty stack.', 3, tree('BST', a, { hi: { 0: 'on' }, tag: { 0: 'cur' } }), arr('stack', []), vars({ k: 3 }));
    t('Slide all the way left', 'Push 5, 3, 2, and 1 onto the stack until cur becomes None.', 7, tree('BST', a, { hi: { 0: 'on', 1: 'on', 3: 'on', 7: 'on' } }), arr('stack', [5, 3, 2, 1]), vars({ k: 3, cur: 'None' }));
    t('Pop 1 (1st smallest)', 'Pop 1 and decrement k to 2. Right child is None, so pop again next.', 9, tree('BST', a, { hi: { 0: 'on', 1: 'on', 3: 'on', 7: 'ok' }, tag: { 7: '#1' } }), arr('stack', [5, 3, 2]), vars({ k: 2, cur: 1 }));
    t('Pop 2 (2nd smallest)', 'Pop 2 and decrement k to 1. Step to cur.right (None).', 11, tree('BST', a, { hi: { 0: 'on', 1: 'on', 3: 'ok', 7: 'dim' }, tag: { 7: '#1', 3: '#2' } }), arr('stack', [5, 3]), vars({ k: 1, cur: 2 }));
    t('Pop 3 (3rd smallest!)', 'Pop 3 and decrement k to 0. k == 0, so return 3 immediately!', 10, tree('BST', a, { hi: { 0: 'dim', 1: 'ok', 3: 'dim', 7: 'dim' }, tag: { 7: '#1', 3: '#2', 1: '#3' } }), arr('stack', [5]), vars({ k: 0, ans: 3 }));
  },
});

// ---------- 98 : Check if a tree is a BST or BT ----------
addA2Z({
  n: 98, slug: 'validate-binary-search-tree', title: 'Check if a tree is a BST or BT', topic: TOPIC, diff: 'Medium',
  ask: 'Decide whether a binary tree is a valid BST (strictly smaller on left, strictly larger on right for the whole subtree).',
  input: 'root = [5, 1, 7, null, null, 4, 8]',
  idea: 'Checking only parent-child pairs fails when a deeper node violates an ancestor. Pass down a strict (lo, hi) range and tighten it at every step.',
  time: 'O(n)', space: 'O(height)',
  code: `
def isValidBST(root):
    def check(node, lo, hi):
        if not node: return True
        if node.val <= lo or node.val >= hi: return False
        return check(node.left, lo, node.val) and check(node.right, node.val, hi)
    return check(root, -inf, inf)`,
  java: `
public boolean isValidBST(TreeNode root) { //@1
    return check(root, Long.MIN_VALUE, Long.MAX_VALUE); //@6
}
private boolean check(TreeNode node, long lo, long hi) { //@2
    if (node == null) return true; //@3
    if (node.val <= lo || node.val >= hi) return false; //@4
    return check(node.left, lo, node.val) && check(node.right, node.val, hi); //@5
}`,
  easy: [
    [2, 'Track the allowed open range (lo, hi) for each node.'],
    [3, 'An empty spot is always valid.'],
    [4, 'Node outside (lo, hi), or equal to a bound? Not a BST.'],
    [5, 'Left narrows the upper bound; right narrows the lower bound.'],
  ],
  quiz: [
    { at: 2, q: 'When we step from root 5 to its right child 7, what is the allowed range for 7?', o: ['(−∞, 5)', '(5, ∞)'], a: 1, why: 'Everything in the right subtree of 5 must be strictly greater than 5.' },
    { at: 3, q: 'From 7 we go left to 4. What range must 4 satisfy?', o: ['(−∞, 7)', '(5, 7)'], a: 1, why: '4 inherits lower bound 5 from root 5 AND gets upper bound 7 from parent 7.' },
    { at: 4, q: 'Why is 4 < 7 not enough to call this tree valid?', o: ['4 is in 5’s right subtree, so it must also be > 5', 'Left children cannot be even numbers'], a: 0, why: 'The BST rule applies to entire subtrees, not just direct parent-child edges.' },
  ],
  build: {
    in: () => [treeOf([5, 1, 7, null, null, 4, 8])],
    lines: [
      [3, 'An empty child breaks nothing. What does it return?', 'Empty spots return True, but we never check a node against its bounds yet.'],
      [4, 'When does a node violate the strict range (lo, hi)?', 'We catch out-of-range nodes, but never recurse into the children.'],
      [5, 'Recurse into both children with tightened bounds.', 'Left keeps lo and caps at node.val; right raises lo to node.val and keeps hi.'],
    ],
    traps: [
      [4, 'if (node.val < lo || node.val > hi) return false;', 'if node.val < lo or node.val > hi: return False', 'A BST requires strictly less/greater. Allowing equal bounds accepts duplicates like [2, 2, 2].'],
      [5, 'return check(node.left, Long.MIN_VALUE, node.val) && check(node.right, node.val, Long.MAX_VALUE);', 'return check(node.left, -inf, node.val) and check(node.right, node.val, inf)', 'Dropping the inherited outer bound lets 4 hide under 7 even though 4 <= 5.'],
    ],
  },
  want: 'False',
  more: [
    [() => [treeOf([5, 1, 7, null, null, 6, 8])], 'True'],
    [() => [treeOf([2, 2, 2])], 'False'],
  ],
  run(t) {
    const a = [5, 1, 7, null, null, 4, 8];
    t('Start at root 5', 'Start with the widest open range (−∞, ∞). 5 is inside it.', 6, tree('BST', a, { hi: { 0: 'on' }, tag: { 0: '(−∞,∞)' } }), vars({ node: 5, lo: '−∞', hi: '∞' }));
    t('Check left child 1', '1 must be in (−∞, 5). It passes! Its children are empty (True).', 5, tree('BST', a, { hi: { 0: 'ok', 1: 'ok' }, tag: { 1: '(−∞,5)' } }), vars({ node: 1, lo: '−∞', hi: 5 }));
    t('Check right child 7', '7 must be in (5, ∞). It passes! Now check its left child.', 5, tree('BST', a, { hi: { 0: 'ok', 1: 'ok', 2: 'on' }, tag: { 2: '(5,∞)' } }), vars({ node: 7, lo: 5, hi: '∞' }));
    t('Check node 4 — violation!', '4 inherits lower bound 5 from root 5 and upper bound 7 from parent 7. Range is (5, 7), but 4 <= 5!', 4, tree('BST', a, { hi: { 0: 'ok', 1: 'ok', 2: 'on', 5: 'bad' }, tag: { 5: '(5,7) ✗' } }), vars({ node: 4, lo: 5, hi: 7 }));
    t('Return False', 'Not a valid BST because 4 sits in the right subtree of 5.', 4, tree('BST', a, { hi: { 0: 'dim', 1: 'dim', 2: 'dim', 5: 'bad', 6: 'dim' }, tag: { 5: 'bad' } }), vars({ ans: 'False' }));
  },
});

// ---------- 235 : LCA in Binary Search Tree ----------
addA2Z({
  n: 235, slug: 'lowest-common-ancestor-of-a-binary-search-tree', title: 'LCA in Binary Search Tree', topic: TOPIC, diff: 'Medium',
  ask: 'Find the lowest common ancestor of two nodes p and q in a binary search tree.',
  input: 'root = [6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], p = 0, q = 5',
  idea: 'Start at the root. If both targets are smaller, go left; if both are larger, go right. The first node where they split (or match one) is the LCA.',
  time: 'O(height)', space: 'O(1)',
  code: `
def lowestCommonAncestor(root, p, q):
    cur = root
    while cur:
        if p.val < cur.val and q.val < cur.val:
            cur = cur.left
        elif p.val > cur.val and q.val > cur.val:
            cur = cur.right
        else:
            return cur
    return None`,
  java: `
public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) { //@1
    TreeNode cur = root; //@2
    while (cur != null) { //@3
        if (p.val < cur.val && q.val < cur.val) { //@4
            cur = cur.left; //@5
        } else if (p.val > cur.val && q.val > cur.val) { //@6
            cur = cur.right; //@7
        } else { //@8
            return cur; //@9
        }
    }
    return null; //@10
}`,
  easy: [
    [3, 'Start at the root and walk down while cur exists.'],
    [5, 'Both p and q smaller than cur? Both live on the left, so go left.'],
    [7, 'Both larger? Both live on the right, so go right.'],
    [9, 'Otherwise they split here (or one equals cur): cur is the LCA.'],
  ],
  quiz: [
    { at: 1, q: 'At node 6, targets are p = 0 and q = 5. Where are they?', o: ['Both on the left', 'Both on the right', 'One on each side'], a: 0, why: 'Both 0 and 5 are strictly less than 6, so their LCA must be in the left subtree.' },
    { at: 2, q: 'At node 2, p = 0 and q = 5. Why do we stop here?', o: ['0 < 2 and 5 > 2, so the paths split at 2', '2 is a leaf'], a: 0, why: 'Any step left would leave 5 behind; any step right would leave 0 behind.' },
  ],
  build: {
    in: () => { const r = treeOf([6, 2, 8, 0, 4, 7, 9, null, null, 3, 5]); return [r, r.a.left.a.left, r.a.left.a.right.a.right]; },
    lines: [
      [4, 'When do both targets definitely sit in the left subtree?', 'We test whether both belong left, without moving yet.'],
      [5, 'Move into the left subtree when both are smaller.', 'Left moves work; right moves and stopping are still missing.'],
      [7, 'Move into the right subtree when both are larger.', 'We walk to the split point, but never return it yet.'],
      [9, 'You hit the split point (or matched p or q). Return it.', 'The first node that separates p and q is returned immediately.'],
    ],
    traps: [
      [4, 'if (p.val < cur.val || q.val < cur.val) {', 'if p.val < cur.val or q.val < cur.val:', 'Only ONE target being smaller means they split here. Using OR walks past the LCA.'],
      [5, 'cur = cur.right;', 'cur = cur.right', 'Both targets are smaller than cur, so stepping right walks away from both of them.'],
    ],
  },
  want: 'node 2',
  more: [
    [() => { const r = treeOf([6, 2, 8, 0, 4, 7, 9, null, null, 3, 5]); return [r, r.a.left, r.a.right]; }, 'node 6'],
    [() => { const r = treeOf([6, 2, 8, 0, 4, 7, 9, null, null, 3, 5]); return [r, r.a.left, r.a.left.a.right]; }, 'node 2'],
  ],
  run(t) {
    const a = [6, 2, 8, 0, 4, 7, 9, null, null, 3, 5];
    t('Start at root 6', 'Find the LCA of p = 0 and q = 5.', 2, tree('BST', a, { hi: { 0: 'on', 3: 'ok', 10: 'ok' }, tag: { 0: 'cur', 3: 'p', 10: 'q' } }), vars({ p: 0, q: 5, cur: 6 }));
    t('Both < 6: go left', '0 < 6 and 5 < 6, so the entire right subtree (8, 7, 9) is ruled out.', 5, tree('BST', a, { hi: { 0: 'dim', 2: 'dim', 5: 'dim', 6: 'dim', 1: 'on', 3: 'ok', 10: 'ok' }, tag: { 1: 'cur', 3: 'p', 10: 'q' } }), vars({ p: 0, q: 5, cur: 2 }));
    t('Split point at 2', '0 < 2 while 5 > 2. They diverge here, so node 2 is the lowest common ancestor.', 9, tree('BST', a, { hi: { 0: 'dim', 2: 'dim', 5: 'dim', 6: 'dim', 1: 'ok', 3: 'ok', 10: 'ok' }, tag: { 1: 'LCA', 3: 'p', 10: 'q' } }), vars({ p: 0, q: 5, ans: 'node 2' }));
    t('Done', 'Return node 2 in O(height) time and O(1) extra space.', 9, tree('BST', a, { hi: { 1: 'ok', 3: 'on', 10: 'on' }, tag: { 1: 'LCA', 3: 'p', 10: 'q' } }), vars({ ans: 'node 2' }));
  },
});

// ---------- 1008 : Construct a BST from a preorder traversal ----------
addA2Z({
  n: 1008, slug: 'construct-binary-search-tree-from-preorder-traversal', title: 'Construct a BST from a preorder traversal', topic: TOPIC, diff: 'Medium',
  ask: 'Rebuild the unique binary search tree that produces the given preorder traversal.',
  input: 'preorder = [8, 5, 1, 7, 10, 12]',
  idea: 'Preorder visits root, then left, then right. Keep one index i and an upper bound: left children stay under root.val, right children stay under the parent’s bound.',
  time: 'O(n)', space: 'O(height)',
  code: `
def bstFromPreorder(preorder):
    i = 0
    def build(bound):
        nonlocal i
        if i == len(preorder) or preorder[i] > bound:
            return None
        root = TreeNode(preorder[i])
        i += 1
        root.left = build(root.val)
        root.right = build(bound)
        return root
    return build(inf)`,
  java: `
private int i = 0; //@2
public TreeNode bstFromPreorder(int[] preorder) { //@1
    return build(preorder, Integer.MAX_VALUE); //@12
}
private TreeNode build(int[] preorder, int bound) { //@3
    if (i == preorder.length || preorder[i] > bound) { //@5
        return null; //@6
    }
    TreeNode root = new TreeNode(preorder[i]); //@7
    i++; //@8
    root.left = build(preorder, root.val); //@9
    root.right = build(preorder, bound); //@10
    return root; //@11
}`,
  easy: [
    [2, 'Keep one shared pointer i moving forward through preorder.'],
    [6, 'Out of numbers, or the next value exceeds our upper bound? Return None.'],
    [8, 'Otherwise consume preorder[i] as the new node.'],
    [11, 'Build its left subtree with bound = node.val, then its right with the same bound.'],
  ],
  quiz: [
    { at: 2, q: 'After creating 8 and 5, why does 1 belong as 5’s left child?', o: ['1 < 5, which is the bound for 5’s left subtree', '1 is the smallest number overall'], a: 0, why: 'The call build(5) accepts every value up to 5.' },
    { at: 3, q: 'After 1, preorder[i] is 7. Why does 7 NOT become 1’s child?', o: ['7 > 1, so build(1) returns None', '1 is not allowed to have children'], a: 0, why: 'The bound check cleanly stops the left subtree and bounces 7 up to 5’s right subtree (bound 8).' },
    { at: 4, q: 'When building 5’s right subtree, what bound do we pass?', o: ['5', '8'], a: 1, why: '5’s right subtree must be > 5, but still < 8 (the bound inherited from 8).' },
  ],
  build: {
    in: () => [[8, 5, 1, 7, 10, 12]],
    out: treeOut,
    lib: treeNodeLib,
    lines: [
      [5, 'When should this subtree stop and return None?', 'We check the end and upper bound, but i never advances yet.'],
      [8, 'Consume the current preorder value before building children.', 'Nodes are created and consumed, but no children are attached.'],
      [9, 'Build the left subtree first. What upper bound caps it?', 'Left subtrees are built; right subtrees are still missing.'],
      [10, 'Now build the right subtree with the inherited bound.', 'One linear pass builds the exact BST.'],
    ],
    traps: [
      [5, 'if (i == preorder.length || preorder[i] < bound) return null;', 'if i == len(preorder) or preorder[i] < bound:', 'Values must stay UNDER the bound. Stopping when smaller rejects the very root (8 < inf).'],
      [10, 'root.right = build(preorder, root.val);', 'root.right = build(root.val)', 'The right subtree holds values larger than root.val, up to the parent’s bound.'],
    ],
  },
  want: '[8, 5, 10, 1, 7, None, 12]',
  more: [
    [[[4, 2]], '[4, 2]'],
    [[[5, 3, 1, 4, 8]], '[5, 3, 8, 1, 4]'],
  ],
  run(t) {
    const pre = [8, 5, 1, 7, 10, 12];
    t('Start with root 8', 'build(∞): 8 <= ∞, so create root 8 and advance i to 1.', 7, arr('preorder', pre, { ptr: { i: 0 }, hi: { 0: 'on' } }), tree('BST', [8], { hi: { 0: 'ok' }, tag: { 0: '≤∞' } }), vars({ i: 0, bound: '∞' }));
    t('Left child 5', 'build(8): 5 <= 8, create 5 as 8.left. Next recurse left with bound 5.', 9, arr('preorder', pre, { ptr: { i: 1 }, hi: { 1: 'on' } }), tree('BST', [8, 5], { hi: { 1: 'ok' }, tag: { 1: '≤8' } }), vars({ i: 1, bound: 8 }));
    t('Left child 1', 'build(5): 1 <= 5, create 1 as 5.left. Next value 7 > 1 and 7 > 5, so 1 gets no children.', 9, arr('preorder', pre, { ptr: { i: 2 }, hi: { 2: 'on' } }), tree('BST', [8, 5, null, 1], { hi: { 3: 'ok' }, tag: { 3: '≤5' } }), vars({ i: 2, bound: 5 }));
    t('Right child 7', 'Back at 5, build(8): 7 <= 8, so 7 attaches as 5.right! Next value 10 > 8 bounces to root 8.', 10, arr('preorder', pre, { ptr: { i: 3 }, hi: { 3: 'on' } }), tree('BST', [8, 5, null, 1, 7], { hi: { 4: 'ok' }, tag: { 4: '≤8' } }), vars({ i: 3, bound: 8 }));
    t('Right subtree 10, 12', 'Back at 8, build(∞): attach 10 as 8.right, then 12 as 10.right.', 10, arr('preorder', pre, { ptr: { i: 5 }, hi: { 4: 'ok', 5: 'ok' } }), tree('BST', [8, 5, 10, 1, 7, null, 12], { hi: { 2: 'ok', 6: 'ok' }, tag: { 2: '≤∞', 6: '≤∞' } }), vars({ i: 6, bound: '∞' }));
    t('Done', 'i == len(preorder). The whole BST is built in one O(n) pass.', 12, arr('preorder', pre, { hi: all(6, 'ok') }), tree('BST', [8, 5, 10, 1, 7, null, 12], { hi: all(7, 'ok') }));
  },
});

// ---------- 285 : Inorder Successor/Predecessor in BST ----------
addA2Z({
  n: 285, slug: 'inorder-successor-in-bst', title: 'Inorder Successor/Predecessor in BST', topic: TOPIC, diff: 'Medium',
  ask: 'Find the node with the smallest value strictly greater than p.val in a BST (or None if none exists).',
  input: 'root = [8, 4, 12, 2, 6, 10, 14], p = 6',
  idea: 'Walk down from the root. Whenever root.val > p.val, root is a valid candidate — save it as succ and go left to look for a tighter one. Otherwise go right.',
  time: 'O(height)', space: 'O(1)',
  code: `
def inorderSuccessor(root, p):
    succ = None
    while root:
        if p.val < root.val:
            succ = root
            root = root.left
        else:
            root = root.right
    return succ`,
  java: `
public TreeNode inorderSuccessor(TreeNode root, TreeNode p) { //@1
    TreeNode succ = null; //@2
    while (root != null) { //@3
        if (p.val < root.val) { //@4
            succ = root; //@5
            root = root.left; //@6
        } else { //@7
            root = root.right; //@8
        }
    }
    return succ; //@9
}`,
  easy: [
    [2, 'Start with no candidate yet (succ = None).'],
    [6, 'Current node bigger than p? Save it as best candidate and go left for a closer one.'],
    [8, 'Current node less than or equal to p? Too small — go right.'],
    [9, 'When you fall off the tree, succ holds the tightest bigger node.'],
  ],
  quiz: [
    { at: 2, q: 'At root 8 with p = 6, we save succ = 8. Why do we still go left?', o: ['There might be a value between 6 and 8 on the left', '8 is smaller than 6'], a: 0, why: 'Any tighter successor has to be smaller than 8, so it can only live on the left.' },
    { at: 3, q: 'At node 4 with p = 6, should we update succ?', o: ['Yes, set succ = 4', 'No, 4 is too small — go right'], a: 1, why: 'A successor must be strictly greater than p, so discard 4 and go right.' },
    { at: 4, q: 'We land on node 6 itself (p.val == root.val). Which way do we go?', o: ['Right, to look for something strictly bigger', 'Stop and return 6'], a: 0, why: 'Equal is not a successor; if 6 had a right child, the successor would be in there.' },
  ],
  build: {
    in: () => { const r = treeOf([8, 4, 12, 2, 6, 10, 14]); return [r, r.a.left.a.right]; },
    lines: [
      [4, 'When is the current node a candidate successor for p?', 'We test p.val < root.val, but neither update succ nor move left.'],
      [5, 'Save this node before stepping away from it.', 'We remember candidates, but still need to walk left for tighter ones.'],
      [6, 'After saving a bigger node, which way might an even closer one hide?', 'Tighter candidates are found; now handle nodes <= p.'],
      [8, 'When root.val <= p.val, discard it and look for larger nodes.', 'Walks right to the exact inorder successor.'],
    ],
    traps: [
      [4, 'if (p.val <= root.val) {', 'if p.val <= root.val:', 'Using <= treats p itself as its own successor instead of finding the next strictly bigger node.'],
      [6, 'root = root.right;', 'root = root.right', 'After saving a bigger node, going right only finds even larger nodes, missing tighter ones.'],
    ],
  },
  want: 'node 8',
  more: [
    [() => { const r = treeOf([8, 4, 12, 2, 6, 10, 14]); return [r, r.a.left]; }, 'node 6'],
    [() => { const r = treeOf([8, 4, 12, 2, 6, 10, 14]); return [r, r.a.right.a.right]; }, 'None'],
  ],
  run(t) {
    const a = [8, 4, 12, 2, 6, 10, 14];
    t('Start at root 8', 'Find the inorder successor of p = 6. succ starts as None.', 2, tree('BST', a, { hi: { 0: 'on', 4: 'on' }, tag: { 0: 'root', 4: 'p' } }), vars({ p: 6, succ: 'None' }));
    t('8 > 6: save succ = 8', '8 is bigger than 6, so save it as our candidate and go left to look for a smaller one.', 6, tree('BST', a, { hi: { 0: 'ok', 2: 'dim', 5: 'dim', 6: 'dim', 1: 'on', 4: 'on' }, tag: { 0: 'succ', 1: 'cur', 4: 'p' } }), vars({ p: 6, succ: 8 }));
    t('4 <= 6: go right', '4 is too small. Keep succ = 8 and move right to node 6.', 8, tree('BST', a, { hi: { 0: 'ok', 1: 'dim', 3: 'dim', 2: 'dim', 5: 'dim', 6: 'dim', 4: 'on' }, tag: { 0: 'succ', 4: 'cur,p' } }), vars({ p: 6, succ: 8 }));
    t('6 <= 6: go right', 'Equal is not strictly greater. Move right — it is None, so the loop ends.', 8, tree('BST', a, { hi: { 0: 'ok', 4: 'dim' }, tag: { 0: 'succ' } }), vars({ p: 6, root: 'None', succ: 8 }));
    t('Return node 8', 'The tightest node strictly bigger than 6 is 8.', 9, tree('BST', a, { hi: { 0: 'ok', 4: 'on' }, tag: { 0: 'ans', 4: 'p' } }), vars({ ans: 'node 8' }));
  },
});

// ---------- 173 : Merge 2 BST's (BST Iterator) ----------
addA2Z({
  n: 173, slug: 'binary-search-tree-iterator', title: "Merge 2 BST's", topic: TOPIC, diff: 'Medium',
  ask: 'Design an iterator over a BST that yields nodes in sorted inorder with next() and hasNext() — running two iterators side by side merges two BSTs in O(h1 + h2) space.',
  input: 'root = [7, 3, 15, null, null, 9, 20]',
  idea: 'Pause an iterative inorder traversal using a stack. Push the left spine up front; each next() pops the top node and pushes the left spine of its right child.',
  time: 'O(1) avg / call', space: 'O(height)',
  code: `
class BSTIterator:
    def __init__(self):
        self.stack = []
    def init(self, root):
        while root:
            self.stack.append(root)
            root = root.left
    def next(self):
        node = self.stack.pop()
        cur = node.right
        while cur:
            self.stack.append(cur)
            cur = cur.left
        return node.val
    def hasNext(self):
        return len(self.stack) > 0`,
  java: `
class BSTIterator { //@1
    private Deque<TreeNode> stack = new ArrayDeque<>(); //@2,3
    public BSTIterator(TreeNode root) { //@4
        while (root != null) { //@5
            stack.push(root); //@6
            root = root.left; //@7
        }
    }
    public int next() { //@8
        TreeNode node = stack.pop(); //@9
        TreeNode cur = node.right; //@10
        while (cur != null) { //@11
            stack.push(cur); //@12
            cur = cur.left; //@13
        }
        return node.val; //@14
    }
    public boolean hasNext() { //@15
        return !stack.isEmpty(); //@16
    }
}`,
  easy: [
    [7, 'At startup, push the leftmost chain onto a stack so the smallest node is on top.'],
    [14, 'next() pops the top node, then pushes the leftmost chain of its right subtree.'],
    [16, 'hasNext() simply checks whether anything is left on the stack.'],
  ],
  quiz: [
    { at: 1, q: 'After pushing the left spine of [7, 3, 15, null, null, 9, 20], what is on the stack?', o: ['[7, 3]', '[7, 15, 9]'], a: 0, why: 'We only follow left links from the root: 7, then 3.' },
    { at: 3, q: 'We pop 7 and step into 7’s right child (15). What gets pushed?', o: ['Only 15', '15, then 9'], a: 1, why: 'Push 15 and follow its left spine down to 9 so the next smallest node is on top.' },
    { at: 4, q: 'Why does space stay O(height) instead of O(n)?', o: ['Only the pending left spine lives on the stack', 'We delete nodes after popping'], a: 0, why: 'Each path from root to leaf has at most height nodes.' },
  ],
  build: {
    calls: [
      ['init', treeOf([7, 3, 15, null, null, 9, 20])],
      ['next'], ['next'], ['hasNext'], ['next'], ['hasNext'], ['next'], ['hasNext'], ['next'], ['hasNext'],
    ],
    quiet: ['init'],
    lines: [
      [6, 'As you walk the left spine during setup, remember each node.', 'The initial left spine is saved on the stack.'],
      [9, 'In next(), take the next smallest node from the top of the stack.', 'next() pops the top node, but ignores its right subtree.'],
      [10, 'Before returning node.val, which child might hold the next values?', 'We enter node.right, but forget to push its left spine.'],
      [12, 'Push every node along that right child’s left spine.', 'All next() calls yield sorted values; now finish hasNext().'],
      [16, 'When are there still nodes left to visit?', 'Both next() and hasNext() work in O(height) space.'],
    ],
    traps: [
      [10, 'TreeNode cur = node.left;', 'cur = node.left', 'node’s left subtree was already yielded. The next values sit in node.right.'],
      [16, 'return stack.isEmpty();', 'return len(self.stack) == 0', 'That flips the answer: true only when there are NO nodes left.'],
    ],
  },
  want: '[3, 7, True, 9, True, 15, True, 20, False]',
  more: [
    [
      [['init', treeOf([5, 2, 8])], ['hasNext'], ['next'], ['next'], ['next'], ['hasNext']],
      '[True, 2, 5, 8, False]',
    ],
  ],
  run(t) {
    const a = [7, 3, 15, null, null, 9, 20];
    t('init: push left spine', 'Follow left links from 7: push 7, then 3. Top of stack (3) is the smallest node.', 6, tree('BST', a, { hi: { 0: 'on', 1: 'on' }, tag: { 1: 'top' } }), arr('stack', [7, 3]), arr('out', []));
    t('next() -> 3', 'Pop 3. Its right child is None, so nothing is pushed. Return 3.', 9, tree('BST', a, { hi: { 0: 'on', 1: 'ok' }, tag: { 0: 'top' } }), arr('stack', [7]), arr('out', [3]));
    t('next() -> 7, push 15 & 9', 'Pop 7. Follow right to 15, then push 15’s left spine: 15 and 9.', 12, tree('BST', a, { hi: { 0: 'ok', 1: 'dim', 2: 'on', 5: 'on' }, tag: { 5: 'top' } }), arr('stack', [15, 9]), arr('out', [3, 7]));
    t('next() -> 9, then 15, push 20', 'Pop 9 (no right child), pop 15 and push its right child 20.', 12, tree('BST', a, { hi: { 0: 'dim', 1: 'dim', 2: 'ok', 5: 'dim', 6: 'on' }, tag: { 6: 'top' } }), arr('stack', [20]), arr('out', [3, 7, 9, 15]));
    t('next() -> 20, hasNext() = False', 'Pop 20. Stack is now empty, so hasNext() returns False.', 16, tree('BST', a, { hi: all(7, 'ok') }), arr('stack', []), arr('out', [3, 7, 9, 15, 20]), vars({ hasNext: 'False' }));
  },
});

// ---------- 653 : Two Sum In BST ----------
addA2Z({
  n: 653, slug: 'two-sum-iv-input-is-a-bst', title: 'Two Sum In BST / Check if there exists a pair with Sum K', topic: TOPIC, diff: 'Easy',
  ask: 'Check whether any two distinct nodes in a BST add up to k.',
  input: 'root = [5, 3, 6, 2, 4, null, 7], k = 9',
  idea: 'Walk the tree and remember every value in a set. At each node, check whether its partner (k - node.val) was already seen before adding node.val.',
  time: 'O(n)', space: 'O(n)',
  code: `
def findTarget(root, k):
    seen = set()
    def dfs(node):
        if not node: return False
        if k - node.val in seen: return True
        seen.add(node.val)
        return dfs(node.left) or dfs(node.right)
    return dfs(root)`,
  java: `
public boolean findTarget(TreeNode root, int k) { //@1
    Set<Integer> seen = new HashSet<>(); //@2
    return dfs(root, k, seen); //@8
}
private boolean dfs(TreeNode node, int k, Set<Integer> seen) { //@3
    if (node == null) return false; //@4
    if (seen.contains(k - node.val)) return true; //@5
    seen.add(node.val); //@6
    return dfs(node.left, k, seen) || dfs(node.right, k, seen); //@7
}`,
  easy: [
    [2, 'Keep a set of values we have already visited.'],
    [5, 'Empty node returns False. Otherwise check if partner (k - val) is already in seen.'],
    [6, 'Add this node’s value to seen AFTER checking, so it never pairs with itself.'],
    [7, 'Return True if either subtree finds a matching pair.'],
  ],
  quiz: [
    { at: 2, q: 'At node 5 with k = 9, what partner value do we look for in seen?', o: ['4', '5', '14'], a: 0, why: '9 − 5 = 4, so we check if 4 has already been visited.' },
    { at: 3, q: 'Why do we check seen BEFORE calling seen.add(node.val)?', o: ['To avoid pairing a node with itself when 2 * val == k', 'Sets cannot check the newest value'], a: 0, why: 'If node.val were already in seen, a single 3 would falsely match k = 6.' },
    { at: 4, q: 'We visit 4 after 5 was added. What is 9 − 4?', o: ['5, which IS in seen!', '3, not in seen'], a: 0, why: '5 + 4 = 9, so dfs immediately returns True.' },
  ],
  build: {
    in: () => [treeOf([5, 3, 6, 2, 4, null, 7]), 9],
    lines: [
      [4, 'What should dfs return on an empty node?', 'Empty nodes stop recursion, but we never check for the partner yet.'],
      [5, 'Before recording node.val, check if its partner is already in seen.', 'Checks for partners, but seen is never filled.'],
      [6, 'Now remember this node’s value for future nodes.', 'Values are stored, but we do not recurse into children yet.'],
      [7, 'Keep searching left or right for a valid pair.', 'Returns True as soon as any two distinct nodes sum to k.'],
    ],
    traps: [
      [5, 'if (seen.contains(k + node.val)) return true;', 'if k + node.val in seen: return True', 'The partner of x that sums to k is k − x, not k + x.'],
      [7, 'return dfs(node.left, k, seen) && dfs(node.right, k, seen);', 'return dfs(node.left) and dfs(node.right)', 'Only ONE matching pair is needed, not a pair in every single subtree.'],
    ],
  },
  want: 'True',
  more: [
    [() => [treeOf([5, 3, 6, 2, 4, null, 7]), 28], 'False'],
    [() => [treeOf([2, 1, 3]), 4], 'True'],
    [() => [treeOf([2, 1, 3]), 6], 'False'],
  ],
  run(t) {
    const a = [5, 3, 6, 2, 4, null, 7];
    t('Visit 5', 'Need 9 − 5 = 4. seen is empty, so add 5 and go left.', 6, tree('BST', a, { hi: { 0: 'on' }, tag: { 0: 'need 4' } }), arr('seen', [5]), vars({ k: 9, node: 5 }));
    t('Visit 3', 'Need 9 − 3 = 6. Not in seen, so add 3 and go left.', 6, tree('BST', a, { hi: { 0: 'dim', 1: 'on' }, tag: { 1: 'need 6' } }), arr('seen', [5, 3]), vars({ k: 9, node: 3 }));
    t('Visit 2', 'Need 9 − 2 = 7. Not in seen, so add 2. Both children are empty (False).', 6, tree('BST', a, { hi: { 0: 'dim', 1: 'dim', 3: 'on' }, tag: { 3: 'need 7' } }), arr('seen', [5, 3, 2]), vars({ k: 9, node: 2 }));
    t('Visit 4 — match!', 'Need 9 − 4 = 5. 5 IS in seen! Pair found: 5 + 4 = 9.', 5, tree('BST', a, { hi: { 0: 'ok', 4: 'ok' }, tag: { 0: '5', 4: 'need 5 ✓' } }), arr('seen', [5, 3, 2]), vars({ k: 9, ans: 'True' }));
    t('Return True', 'Short-circuit back up the call stack with True.', 7, tree('BST', a, { hi: { 0: 'ok', 4: 'ok' } }), arr('seen', [5, 3, 2]), vars({ ans: 'True' }));
  },
});

// ---------- 99 : Recover Binary Search Tree ----------
addA2Z({
  n: 99, slug: 'recover-binary-search-tree', title: 'Recover BST / Correct BST with two nodes swapped', topic: TOPIC, diff: 'Medium',
  ask: 'Two nodes in a BST were swapped by mistake. Restore the tree by swapping their values back without changing its structure.',
  input: 'root = [3, 1, 4, null, null, 2]',
  idea: 'An inorder walk should always increase. Every drop (prev.val > node.val) exposes a mistake: save first = prev on the FIRST drop, and always update second = node.',
  time: 'O(n)', space: 'O(height)',
  code: `
def recoverTree(root):
    first = None
    second = None
    prev = None
    def dfs(node):
        nonlocal first
        nonlocal second
        nonlocal prev
        if not node: return
        dfs(node.left)
        if prev and prev.val > node.val:
            if not first: first = prev
            second = node
        prev = node
        dfs(node.right)
    dfs(root)
    first.val, second.val = second.val, first.val
    return root`,
  java: `
private TreeNode first = null, second = null, prev = null; //@2,3,4
public TreeNode recoverTree(TreeNode root) { //@1
    dfs(root); //@16
    int tmp = first.val; first.val = second.val; second.val = tmp; //@17
    return root; //@18
}
private void dfs(TreeNode node) { //@5
    if (node == null) return; //@9
    dfs(node.left); //@10
    if (prev != null && prev.val > node.val) { //@11
        if (first == null) first = prev; //@12
        second = node; //@13
    }
    prev = node; //@14
    dfs(node.right); //@15
}`,
  easy: [
    [4, 'Track the previous node in inorder (prev) and the two misplaced nodes (first, second).'],
    [10, 'Walk the left subtree first so nodes arrive in sorted order.'],
    [14, 'Drop found (prev > node)? Lock in first on the first drop, update second every time, then move prev.'],
    [17, 'After the walk, swap the values of first and second.'],
  ],
  quiz: [
    { at: 1, q: 'What is the inorder sequence of [3, 1, 4, null, null, 2]?', o: ['3, 1, 4, 2', '1, 3, 2, 4'], a: 1, why: 'Left of 3 is 1, then 3, then left of 4 is 2, then 4.' },
    { at: 3, q: 'In 1, 3, 2, 4, there is one drop: 3 > 2. Which two nodes do we mark?', o: ['first = 3, second = 2', 'first = 1, second = 4'], a: 0, why: 'On the drop prev > node, the bigger misplaced node is prev (3) and the smaller one is node (2).' },
    { at: 4, q: 'If two non-adjacent nodes were swapped, we would see two drops. Which one updates on the second drop?', o: ['Only second', 'Both first and second'], a: 0, why: 'first stays locked to the first drop’s prev; second moves to the second drop’s node.' },
  ],
  build: {
    in: () => [treeOf([3, 1, 4, null, null, 2])],
    out: treeOut,
    lines: [
      [10, 'To visit nodes in sorted order, which side must you visit before checking this node?', 'Left side runs first, but we never check for drops yet.'],
      [11, 'How do you spot a drop between the previous node and the current one?', 'Drops are detected, but first is never recorded.'],
      [12, 'On the very first drop, lock in the larger misplaced node.', 'Both swapped nodes are captured, but prev never advances.'],
      [14, 'Advance prev to the current node before visiting the right subtree.', 'Misplaced nodes are found; now fix the tree by swapping them.'],
      [17, 'After the traversal finishes, swap the two misplaced values.', 'One inorder pass finds and restores the BST.'],
    ],
    traps: [
      [11, 'if (prev != null && prev.val < node.val) {', 'if prev and prev.val < node.val:', 'Inorder should go UP. Checking < flags the valid pairs instead of the broken drops.'],
      [12, 'first = prev;', 'first = prev', 'Overwriting first on a second drop loses the earlier misplaced node (fails on [1, 3, null, null, 2]).'],
    ],
  },
  want: '[2, 1, 4, None, None, 3]',
  more: [
    [() => [treeOf([1, 3, null, null, 2])], '[3, 1, None, None, 2]'],
  ],
  run(t) {
    const a = [3, 1, 4, null, null, 2];
    t('Start inorder walk', 'Inorder should increase: here it produces 1, 3, 2, 4 — not sorted!', 5, tree('BST', a), arr('inorder', []), vars({ prev: 'None', first: 'None', second: 'None' }));
    t('Visit 1, then 3', '1 sets prev = 1. Next 3 > 1 is fine, so set prev = 3.', 14, tree('BST', a, { hi: { 0: 'on', 1: 'ok' }, tag: { 0: 'prev' } }), arr('inorder', [1, 3]), vars({ prev: 3, first: 'None', second: 'None' }));
    t('Drop at 2 (3 > 2)!', 'prev (3) > node (2)! Lock in first = 3 and set second = 2.', 13, tree('BST', a, { hi: { 0: 'bad', 5: 'bad' }, tag: { 0: 'first', 5: 'second' } }), arr('inorder', [1, 3, 2]), vars({ prev: 3, first: 3, second: 2 }));
    t('Visit 4', '4 > 2 is fine. Traversal finishes with first = 3 and second = 2.', 15, tree('BST', a, { hi: { 0: 'bad', 5: 'bad', 2: 'ok' }, tag: { 0: 'first', 5: 'second' } }), arr('inorder', [1, 3, 2, 4]), vars({ first: 3, second: 2 }));
    const b = [2, 1, 4, null, null, 3];
    t('Swap 3 and 2', 'Swap first.val and second.val. Inorder is now 1, 2, 3, 4 — valid BST!', 17, tree('BST', b, { hi: all(6, 'ok') }), arr('inorder', [1, 2, 3, 4]), vars({ swapped: '3 ↔ 2' }));
  },
});
