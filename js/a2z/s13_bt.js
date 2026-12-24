// Step 13 : Binary Trees [Traversals, Medium and Hard Problems] (19 lessons)
import { addA2Z } from './reg.js';
import { arr, all, has, L, R, map, tree, vars } from '../trace.js';
import { Obj, treeOf } from '../pyrun.js';
import { heapOf } from '../build-run.js';

const T = 'Step 13 : Binary Trees [Traversals, Medium and Hard Problems]';
const J = (s) => s[0].replace(/^\n/, '');
const nodeLib = { TreeNode: (val, left = null, right = null) => new Obj(null, { val, left, right }) };
const flatTree = (r) => {
  const o = [], seen = new Set();
  for (let n = r; n && !seen.has(n); n = n.a.right) {
    seen.add(n);
    if (n.a.left) o.push('L');
    o.push(n.a.val);
  }
  return o;
};

// ---------- 144 · Preorder Traversal of Binary Tree ----------
addA2Z({
  n: 144, slug: 'binary-tree-preorder-traversal', title: 'Preorder Traversal of Binary Tree', topic: T, diff: 'Easy',
  ask: 'Visit every node in preorder: root first, then left subtree, then right subtree.',
  input: 'root = [1, 2, 3, 4, 5, null, 6]',
  idea: 'Record the current node before recursing into its left child and then its right child.',
  time: 'O(n)', space: 'O(height)',
  code: `
def preorderTraversal(root):
    ans = []
    def dfs(node):
        if not node: return
        ans.append(node.val)
        dfs(node.left)
        dfs(node.right)
    dfs(root)
    return ans`,
  java: J`
public List<Integer> preorderTraversal(TreeNode root) { //@1
    List<Integer> ans = new ArrayList<>(); //@2
    dfs(root, ans); //@8
    return ans; //@9
}
private void dfs(TreeNode node, List<Integer> ans) { //@3
    if (node == null) return; //@4
    ans.add(node.val); //@5
    dfs(node.left, ans); //@6
    dfs(node.right, ans); //@7
}`,
  easy: [
    [4, 'If there is no node here, just go back.'],
    [5, 'Write down this node first, before looking at its children.'],
    [7, 'Then visit the left side completely, followed by the right side.'],
  ],
  quiz: [
    { at: 2, q: 'Which node is recorded first in preorder?', o: ['Leftmost leaf 4', 'Root 1', 'Rightmost leaf 6'], a: 1, why: 'Preorder always records the node itself before diving into either child.' },
    { at: 5, q: 'After recording 4, where does DFS go next?', o: ['Node 3', 'Node 5', 'Node 6'], a: 1, why: 'Node 4 has no children, so we return to 2 and visit its right child, 5.' },
  ],
  build: {
    in: () => [treeOf([1, 2, 3, 4, 5, null, 6])],
    lines: [
      [4, 'When does recursion stop?', 'Empty spots return right away, so nothing crashes.'],
      [5, 'In preorder, when do you record this node?', 'The node is recorded first, before visiting its children.'],
      [6, 'Which side comes right after the node?', 'The left branch runs, while the right side waits.'],
      [7, 'And which side finishes the visit?', 'Both subtrees run in order: root, left, right.'],
    ],
    traps: [
      [5, 'ans.add(node.left.val);', 'ans.append(node.left.val)', 'This tries to read the left child instead of the current node and crashes on leaves.'],
      [6, 'dfs(node.right, ans);', 'dfs(node.right)', 'Visiting the right side before the left reverses the subtree order.'],
    ],
  },
  want: '[1, 2, 4, 5, 3, 6]',
  more: [[() => [treeOf([1, null, 2, null, null, 3])], '[1, 2, 3]']],
  run(t) {
    const a = [1, 2, 3, 4, 5, null, 6], ans = [], hi = {};
    t('Root, left, right', 'Record each node as soon as you arrive, then go left, then right.', 2, tree('tree', a), arr('ans', ans));
    const go = (i) => {
      if (!has(a, i)) return;
      ans.push(a[i]); hi[i] = 'ok';
      t(`Visit ${a[i]}`, `Record ${a[i]} right away. Preorder now has [${ans.join(', ')}].`, 5, tree('tree', a, { hi: { ...hi } }), arr('ans', ans, { hi: { [ans.length - 1]: 'ok' } }));
      go(L(i));
      go(R(i));
    };
    go(0);
    t('Preorder complete', `Collected [${ans.join(', ')}].`, 9, tree('tree', a, { hi }), arr('ans', ans, { hi: all(ans.length, 'ok') }));
  },
});

// ---------- 94 · Inorder Traversal of Binary Tree ----------
addA2Z({
  n: 94, slug: 'binary-tree-inorder-traversal', title: 'Inorder Traversal of Binary Tree', topic: T, diff: 'Easy',
  ask: 'Visit every node in inorder: left subtree first, then root, then right subtree.',
  input: 'root = [1, 2, 3, 4, 5, null, 6]',
  idea: 'Finish the entire left subtree before recording the current node, then explore the right subtree.',
  time: 'O(n)', space: 'O(height)',
  code: `
def inorderTraversal(root):
    ans = []
    def dfs(node):
        if not node: return
        dfs(node.left)
        ans.append(node.val)
        dfs(node.right)
    dfs(root)
    return ans`,
  java: J`
public List<Integer> inorderTraversal(TreeNode root) { //@1
    List<Integer> ans = new ArrayList<>(); //@2
    dfs(root, ans); //@8
    return ans; //@9
}
private void dfs(TreeNode node, List<Integer> ans) { //@3
    if (node == null) return; //@4
    dfs(node.left, ans); //@5
    ans.add(node.val); //@6
    dfs(node.right, ans); //@7
}`,
  easy: [
    [4, 'Stop whenever you step onto an empty spot.'],
    [5, 'Walk all the way down the left side first.'],
    [6, 'Record this node on the way back up, between left and right.'],
    [7, 'Then walk the right side the same way.'],
  ],
  quiz: [
    { at: 4, q: 'Why has node 1 not been recorded yet?', o: ['It is a leaf', 'Its left subtree is not finished', 'Inorder skips the root'], a: 1, why: 'Inorder only records a node after its entire left side is done.' },
    { at: 7, q: 'Which node comes immediately after 5?', o: ['Node 1', 'Node 2', 'Node 3'], a: 0, why: 'Node 5 finishes the left subtree of 1, so 1 is recorded next.' },
  ],
  build: {
    in: () => [treeOf([1, 2, 3, 4, 5, null, 6])],
    lines: [
      [4, 'When does recursion stop?', 'Empty spots return safely.'],
      [5, 'In inorder, what must finish before recording this node?', 'The left side is visited first, without writing anything down yet.'],
      [6, 'Now record the current node.', 'Each node is recorded after its left subtree finishes.'],
      [7, 'And what comes after recording the node?', 'The right subtree finishes the left-root-right order.'],
    ],
    traps: [
      [5, 'dfs(node.right, ans);', 'dfs(node.right)', 'Going right first flips the traversal to right-root-left.'],
      [6, 'ans.add(node.left.val);', 'ans.append(node.left.val)', 'This reads the child instead of the current node and fails on leaves.'],
    ],
  },
  want: '[4, 2, 5, 1, 3, 6]',
  more: [[() => [treeOf([1, null, 2, null, null, 3])], '[1, 3, 2]']],
  run(t) {
    const a = [1, 2, 3, 4, 5, null, 6], ans = [], hi = {};
    t('Left, root, right', 'Go left first, record the node between its subtrees, then go right.', 2, tree('tree', a), arr('ans', ans));
    const go = (i) => {
      if (!has(a, i)) return;
      hi[i] = 'on';
      t(`Enter ${a[i]}`, `Wait to record ${a[i]} until its left subtree finishes.`, 5, tree('tree', a, { hi: { ...hi } }), arr('ans', ans));
      go(L(i));
      ans.push(a[i]); hi[i] = 'ok';
      t(`Record ${a[i]}`, `Left side done. Add ${a[i]} to the list.`, 6, tree('tree', a, { hi: { ...hi } }), arr('ans', ans, { hi: { [ans.length - 1]: 'ok' } }));
      go(R(i));
    };
    go(0);
    t('Inorder complete', `Collected [${ans.join(', ')}].`, 9, tree('tree', a, { hi }), arr('ans', ans, { hi: all(ans.length, 'ok') }));
  },
});

// ---------- 145 · Post-order Traversal of Binary Tree ----------
addA2Z({
  n: 145, slug: 'binary-tree-postorder-traversal', title: 'Post-order Traversal of Binary Tree', topic: T, diff: 'Easy',
  ask: 'Visit every node in postorder: left subtree, then right subtree, then root.',
  input: 'root = [1, 2, 3, 4, 5, null, 6]',
  idea: 'Finish both children before recording the current node, so the root always appears last.',
  time: 'O(n)', space: 'O(height)',
  code: `
def postorderTraversal(root):
    ans = []
    def dfs(node):
        if not node: return
        dfs(node.left)
        dfs(node.right)
        ans.append(node.val)
    dfs(root)
    return ans`,
  java: J`
public List<Integer> postorderTraversal(TreeNode root) { //@1
    List<Integer> ans = new ArrayList<>(); //@2
    dfs(root, ans); //@8
    return ans; //@9
}
private void dfs(TreeNode node, List<Integer> ans) { //@3
    if (node == null) return; //@4
    dfs(node.left, ans); //@5
    dfs(node.right, ans); //@6
    ans.add(node.val); //@7
}`,
  easy: [
    [4, 'Return immediately at an empty spot.'],
    [6, 'Explore the left subtree first, then the right subtree.'],
    [7, 'Only after both children are done, write down this node.'],
  ],
  quiz: [
    { at: 2, q: 'Which node is recorded last in postorder?', o: ['Leaf 4', 'Leaf 6', 'Root 1'], a: 2, why: 'Postorder visits both subtrees before their parent, so the root is always last.' },
    { at: 6, q: 'Why is 2 recorded right after 4 and 5?', o: ['Both children of 2 are done', '2 is smaller than 3', 'It is the root'], a: 0, why: 'Once left (4) and right (5) return, 2 can finally record itself.' },
  ],
  build: {
    in: () => [treeOf([1, 2, 3, 4, 5, null, 6])],
    lines: [
      [4, 'When does recursion stop?', 'Empty spots return safely.'],
      [5, 'Which subtree comes first?', 'We dive down the left subtree first.'],
      [6, 'Which subtree must also finish before recording this node?', 'Both children are explored before returning.'],
      [7, 'Now record the node itself.', 'Parents always follow both of their children.'],
    ],
    traps: [
      [5, 'dfs(node.right, ans);', 'dfs(node.right)', 'Visiting right before left puts children in reverse order.'],
      [7, 'if (node.left == null) ans.add(node.val);', 'if not node.left: ans.append(node.val)', 'This skips internal nodes that have a left child.'],
    ],
  },
  want: '[4, 5, 2, 6, 3, 1]',
  more: [[() => [treeOf([1, null, 2, null, null, 3])], '[3, 2, 1]']],
  run(t) {
    const a = [1, 2, 3, 4, 5, null, 6], ans = [], hi = {};
    t('Left, right, root', 'Finish both children before recording their parent.', 2, tree('tree', a), arr('ans', ans));
    const go = (i) => {
      if (!has(a, i)) return;
      hi[i] = 'on';
      t(`Enter ${a[i]}`, `Explore both sides of ${a[i]} before recording it.`, 5, tree('tree', a, { hi: { ...hi } }), arr('ans', ans));
      go(L(i));
      go(R(i));
      ans.push(a[i]); hi[i] = 'ok';
      t(`Record ${a[i]}`, `Both children done. Add ${a[i]}.`, 7, tree('tree', a, { hi: { ...hi } }), arr('ans', ans, { hi: { [ans.length - 1]: 'ok' } }));
    };
    go(0);
    t('Postorder complete', `Collected [${ans.join(', ')}].`, 9, tree('tree', a, { hi }), arr('ans', ans, { hi: all(ans.length, 'ok') }));
  },
});

// ---------- 102 · Binary Tree Level Order Traversal ----------
addA2Z({
  n: 102, slug: 'binary-tree-level-order-traversal', title: 'Level order Traversal / Level order traversal in spiral form', topic: T, diff: 'Medium',
  ask: 'Return the values of the tree grouped level by level, from top to bottom and left to right.',
  input: 'root = [3, 9, 20, null, null, 15, 7]',
  idea: 'Use a queue. Before draining each round, freeze its length so you collect exactly one full level at a time.',
  time: 'O(n)', space: 'O(width)',
  code: `
def levelOrder(root):
    if not root: return []
    ans, q = [], deque([root])
    while q:
        level = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        ans.append(level)
    return ans`,
  java: J`
public List<List<Integer>> levelOrder(TreeNode root) { //@1
    List<List<Integer>> ans = new ArrayList<>(); //@3
    if (root == null) return ans; //@2
    Queue<TreeNode> q = new ArrayDeque<>(); q.add(root); //@3
    while (!q.isEmpty()) { //@4
        List<Integer> level = new ArrayList<>(); //@5
        for (int i = q.size(); i > 0; i--) { //@6
            TreeNode node = q.poll(); //@7
            level.add(node.val); //@8
            if (node.left != null) q.add(node.left); //@9
            if (node.right != null) q.add(node.right); //@10
        }
        ans.add(level); //@11
    }
    return ans; //@12
}`,
  easy: [
    [3, 'Put the root in a waiting line (queue).'],
    [6, 'Count how many nodes are waiting right now: that is one whole level.'],
    [10, 'Take each node out, save its value, and line up its children for the next round.'],
    [11, 'Add the finished level to the answer and repeat until the line is empty.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we capture len(q) before the inner loop?', o: ['To know the tree height', 'To separate this level from children added to q', 'To sort the level'], a: 1, why: 'Children pushed during the loop belong to the next level, so freezing len(q) stops at the end of the current level.' },
    { at: 3, q: 'Which nodes enter the queue during level 1?', o: ['9 and 20', '15 and 7', 'None'], a: 1, why: 'Node 9 has no children, while 20 enqueues 15 and 7.' },
  ],
  build: {
    in: () => [treeOf([3, 9, 20, null, null, 15, 7])],
    lines: [
      [4, 'Keep going while nodes remain in the queue.', 'We loop over levels, starting from the root.'],
      [6, 'How many nodes belong to this level?', 'We freeze the current queue size before popping.'],
      [7, 'Pop the next node from the front of the queue.', 'Each node in this level is popped in order.'],
      [9, 'Enqueue the left child if it exists.', 'Left children queue up for the next level.'],
      [10, 'And enqueue the right child.', 'Both children feed the next level in order.'],
    ],
    traps: [
      [9, 'if (node.right != null) q.add(node.right);', 'if node.right: q.append(node.right)', 'Checking right before left reverses the order inside every level.'],
      [7, 'TreeNode node = q.removeLast();', 'node = q.pop()', 'Popping from the back turns the queue into a stack and mixes up levels.'],
    ],
    view: { hide: ['root'] },
  },
  want: '[[3], [9, 20], [15, 7]]',
  more: [[() => [treeOf([1, 2, 3, 4])], '[[1], [2, 3], [4]]']],
  run(t) {
    const a = [3, 9, 20, null, null, 15, 7], hi = {}, ans = [];
    const lvls = [[0], [1, 2], [5, 6]];
    t('Start queue', 'Begin with the root in the queue.', 3, tree('tree', a), arr('queue', [a[0]]), arr('levels', []));
    lvls.forEach((ids, d) => {
      const vals = ids.map((i) => a[i]);
      ids.forEach((i) => (hi[i] = 'on'));
      ans.push(`[${vals.join(',')}]`);
      t(`Level ${d}`, `Pop ${ids.length} node(s): [${vals.join(', ')}] and enqueue their children.`, 8, tree('tree', a, { hi: { ...hi } }), arr('queue', vals, { hi: all(vals.length, 'on') }), arr('ans', ans, { wide: true, hi: { [ans.length - 1]: 'ok' } }));
      ids.forEach((i) => (hi[i] = 'ok'));
    });
    t('All levels collected', `Grouped into ${ans.length} levels.`, 12, tree('tree', a, { hi }), arr('ans', ans, { wide: true, hi: all(ans.length, 'ok') }));
  },
});

// ---------- 110 · Balanced Binary Tree ----------
addA2Z({
  n: 110, slug: 'balanced-binary-tree', title: 'Check if the Binary tree is height-balanced or not', topic: T, diff: 'Easy',
  ask: 'Is the tree height-balanced (at every node, left and right heights differ by at most 1)?',
  input: 'root = [1, 2, 2, 3, 3, null, null, 4, 4]',
  idea: 'Compute height bottom-up, returning -1 the moment any subtree is unbalanced so we never recompute heights.',
  time: 'O(n)', space: 'O(height)',
  code: `
def isBalanced(root):
    def height(node):
        if not node: return 0
        l = height(node.left)
        r = height(node.right)
        if l == -1 or r == -1 or abs(l - r) > 1:
            return -1
        return 1 + max(l, r)
    return height(root) != -1`,
  java: J`
public boolean isBalanced(TreeNode root) { //@1
    return height(root) != -1; //@9
}
private int height(TreeNode node) { //@2
    if (node == null) return 0; //@3
    int l = height(node.left); //@4
    int r = height(node.right); //@5
    if (l == -1 || r == -1 || Math.abs(l - r) > 1) { //@6
        return -1; //@7
    }
    return 1 + Math.max(l, r); //@8
}`,
  easy: [
    [3, 'An empty spot has height 0.'],
    [5, 'Ask both children for their height.'],
    [7, 'If either side already failed, or their heights differ by more than 1, return -1.'],
    [9, 'Otherwise report 1 + the taller side. The tree is balanced if the root does not get -1.'],
  ],
  quiz: [
    { at: 3, q: 'Why return -1 instead of recomputing heights from scratch?', o: ['Negative heights are faster', 'It signals imbalance upward in one pass', 'Trees only store -1'], a: 1, why: 'Using -1 as a sentinel lets a single O(n) DFS compute heights and fail fast.' },
    { at: 6, q: 'At the root 1, what are the left and right heights?', o: ['3 and 1', '2 and 1', '3 and 2'], a: 0, why: 'The left subtree reaches down to 4 (height 3) while the right child 2 is a leaf (height 1).' },
  ],
  build: {
    in: () => [treeOf([1, 2, 2, 3, 3, null, null, 4, 4])],
    lines: [
      [3, 'What height does an empty node return?', 'Empty spots return 0 safely.'],
      [[4, 5], 'Ask both children for their heights.', 'Heights bubble up, though imbalance is not flagged yet.'],
      [[6, 7], 'When is a node unbalanced? Return -1.', 'Any gap over 1 sends -1 all the way up.'],
      [8, 'If balanced, what height does this node report?', 'Balanced nodes report 1 plus the taller child.'],
    ],
    traps: [
      [[6, 7], 'if (l == -1 || r == -1 || Math.abs(l - r) >= 1) {\n    return -1;\n}', 'if l == -1 or r == -1 or abs(l - r) >= 1:\n    return -1', 'A height difference of 1 is still allowed in a balanced tree.'],
      [8, 'return Math.max(l, r);', 'return max(l, r)', 'Forgetting +1 keeps every height at 0, so imbalances are never caught.'],
    ],
  },
  want: 'False',
  more: [[() => [treeOf([3, 9, 20, null, null, 15, 7])], 'True']],
  run(t) {
    const a = [1, 2, 2, 3, 3, null, null, 4, 4], hi = {}, tag = {};
    t('Bottom-up balance check', 'Return height when balanced, or -1 as soon as |l - r| > 1.', 2, tree('tree', a));
    const go = (i) => {
      if (!has(a, i)) return 0;
      hi[i] = 'on';
      t(`Check ${a[i]}`, 'Ask both subtrees for their heights.', 4, tree('tree', a, { hi: { ...hi }, tag: { ...tag } }));
      const l = go(L(i)), r = go(R(i));
      if (l === -1 || r === -1 || Math.abs(l - r) > 1) {
        hi[i] = 'bad'; tag[i] = '-1';
        t(`${a[i]} unbalanced`, `Left=${l}, right=${r}. |l - r| > 1 or child failed, so return -1.`, 7, tree('tree', a, { hi: { ...hi }, tag: { ...tag } }));
        return -1;
      }
      const h = 1 + Math.max(l, r);
      hi[i] = 'ok'; tag[i] = 'h=' + h;
      t(`${a[i]} balanced`, `Left=${l}, right=${r}. Return height ${h}.`, 8, tree('tree', a, { hi: { ...hi }, tag: { ...tag } }));
      return h;
    };
    const res = go(0);
    t('Result', `Root returned ${res}, so balanced = ${res !== -1}.`, 9, tree('tree', a, { hi, tag }), vars({ balanced: res !== -1 }));
  },
});

// ---------- 543 · Diameter of Binary Tree ----------
addA2Z({
  n: 543, slug: 'diameter-of-binary-tree', title: 'Diameter of Binary Tree', topic: T, diff: 'Easy',
  ask: 'What is the length (in edges) of the longest path between any two nodes in the tree?',
  input: 'root = [1, 2, 3, 4, 5]',
  idea: 'At each node, the longest path passing through it has length leftHeight + rightHeight. Track the maximum while returning height.',
  time: 'O(n)', space: 'O(height)',
  code: `
def diameterOfBinaryTree(root):
    best = 0
    def depth(node):
        nonlocal best
        if not node: return 0
        l = depth(node.left)
        r = depth(node.right)
        best = max(best, l + r)
        return 1 + max(l, r)
    depth(root)
    return best`,
  java: J`
int best = 0; //@2
public int diameterOfBinaryTree(TreeNode root) { //@1
    depth(root); //@10
    return best; //@11
}
private int depth(TreeNode node) { //@3
    if (node == null) return 0; //@5
    int l = depth(node.left); //@6
    int r = depth(node.right); //@7
    best = Math.max(best, l + r); //@8
    return 1 + Math.max(l, r); //@9
}`,
  easy: [
    [5, 'An empty spot has depth 0.'],
    [7, 'Find the depth of the left and right sides.'],
    [8, 'The path bending through this node has length left + right; remember the biggest.'],
    [9, 'Tell your parent your own height: 1 + the deeper side.'],
  ],
  quiz: [
    { at: 4, q: 'At node 2, left=1 and right=1. What path length passes through 2?', o: ['1', '2', '3'], a: 1, why: 'The edge count from 4 up to 2 and down to 5 is 1 + 1 = 2.' },
    { at: 6, q: 'Why does the root return 3 instead of 4?', o: ['Diameter counts edges, not nodes', 'Node 3 is ignored', 'Depth starts at -1'], a: 0, why: 'The longest path 4-2-1-3 has 4 nodes and 3 edges: left height (2) + right height (1).' },
  ],
  build: {
    in: () => [treeOf([1, 2, 3, 4, 5])],
    lines: [
      [5, 'What is the depth of an empty spot?', 'Empty spots return 0.'],
      [[6, 7], 'Compute the depth of both children.', 'Each node knows both subtree depths.'],
      [8, 'Update the best diameter using the path through this node.', 'Every bend updates the best edge count.'],
      [9, 'Return this node\'s height to its parent.', 'Heights keep flowing upward to check higher bends.'],
    ],
    traps: [
      [8, 'best = Math.max(best, l + r + 1);', 'best = max(best, l + r + 1)', 'Diameter counts edges, not nodes, so adding 1 makes it too big.'],
      [9, 'return 1 + Math.min(l, r);', 'return 1 + min(l, r)', 'Passing up the shorter side hides the longest path below.'],
    ],
  },
  want: '3',
  more: [[() => [treeOf([1, 2, null, 4, 5, null, null, 6, null, null, 7])], '4']],
  run(t) {
    const a = [1, 2, 3, 4, 5], hi = {}, tag = {};
    let best = 0;
    t('Depth + best bend', 'Return height upward, and update best = max(best, left + right) at every node.', 2, tree('tree', a), vars({ best }));
    const go = (i) => {
      if (!has(a, i)) return 0;
      const l = go(L(i)), r = go(R(i));
      const cand = l + r;
      if (cand > best) best = cand;
      const h = 1 + Math.max(l, r);
      hi[i] = cand === best && cand > 0 ? 'ok' : 'on'; tag[i] = `h=${h}`;
      t(`At ${a[i]}`, `l=${l}, r=${r}, bend=${cand}, best=${best}. Return h=${h}.`, 8, tree('tree', a, { hi: { ...hi }, tag: { ...tag } }), vars({ l, r, best }));
      return h;
    };
    go(0);
    t('Diameter found', `Longest path has ${best} edges.`, 11, tree('tree', a, { hi, tag }), vars({ diameter: best }));
  },
});

// ---------- 124 · Binary Tree Maximum Path Sum ----------
addA2Z({
  n: 124, slug: 'binary-tree-maximum-path-sum', title: 'Maximum path sum', topic: T, diff: 'Hard',
  ask: 'Find the maximum sum of any non-empty path between two nodes (values can be negative).',
  input: 'root = [-10, 9, 20, null, null, 15, 7]',
  idea: 'At each node, drop negative child gains (clamp to 0). Check the arch node.val + l + r against best, and return only one branch upward.',
  time: 'O(n)', space: 'O(height)',
  code: `
def maxPathSum(root):
    best = -inf
    def gain(node):
        nonlocal best
        if not node: return 0
        l = max(0, gain(node.left))
        r = max(0, gain(node.right))
        best = max(best, node.val + l + r)
        return node.val + max(l, r)
    gain(root)
    return best`,
  java: J`
int best = Integer.MIN_VALUE; //@2
public int maxPathSum(TreeNode root) { //@1
    gain(root); //@10
    return best; //@11
}
private int gain(TreeNode node) { //@3
    if (node == null) return 0; //@5
    int l = Math.max(0, gain(node.left)); //@6
    int r = Math.max(0, gain(node.right)); //@7
    best = Math.max(best, node.val + l + r); //@8
    return node.val + Math.max(l, r); //@9
}`,
  easy: [
    [2, 'Start best very low so even all-negative trees work.'],
    [7, 'Ignore any child whose best path is negative by clamping it to 0.'],
    [8, 'Test the arch that uses this node plus both children.'],
    [9, 'Pass only the better single side back to your parent.'],
  ],
  quiz: [
    { at: 2, q: 'Why clamp negative child gains to 0?', o: ['Paths cannot have negative nodes', 'Taking a negative branch only lowers the sum', 'Leaves must be 0'], a: 1, why: 'A path is allowed to stop at the current node, so skipping a negative subtree is always better.' },
    { at: 4, q: 'At node 20, why do we return 35 instead of 42 to root -10?', o: ['42 splits into two branches and cannot extend upward', '15 + 20 = 42', 'Root only accepts odd sums'], a: 0, why: 'A simple path cannot branch twice, so the parent can only extend through one child of 20 (20 + 15 = 35).' },
  ],
  build: {
    in: () => [treeOf([-10, 9, 20, null, null, 15, 7])],
    lines: [
      [2, 'What should best start at?', 'Negative infinity handles all-negative trees.'],
      [[6, 7], 'How do you discard harmful negative child paths?', 'Each child gain is clamped at 0.'],
      [8, 'Update best using the path arching through this node.', 'Every arch updates the global best.'],
      [9, 'What can this node return to its parent?', 'Only one branch can continue upward.'],
    ],
    traps: [
      [2, 'int best = 0;', 'best = 0', 'If every node is negative, starting at 0 wrongly returns 0 instead of the best single node.'],
      [9, 'return node.val + l + r;', 'return node.val + l + r', 'Returning both sides creates a fork, which is not a valid path.'],
    ],
  },
  want: '42',
  more: [
    [() => [treeOf([-3, -2, -1])], '-1'],
    [() => [treeOf([1, 2, 3, 4, 5])], '11'],
  ],
  run(t) {
    const a = [-10, 9, 20, null, null, 15, 7], hi = {}, tag = {};
    let best = -Infinity;
    t('Arch vs single branch', 'Check val + l + r for best, but return only val + max(l, r) upward.', 2, tree('tree', a), vars({ best: '-∞' }));
    const go = (i) => {
      if (!has(a, i)) return 0;
      const l = Math.max(0, go(L(i))), r = Math.max(0, go(R(i)));
      const arch = a[i] + l + r;
      if (arch > best) best = arch;
      const up = a[i] + Math.max(l, r);
      hi[i] = arch === best ? 'ok' : 'on'; tag[i] = `up=${up}`;
      t(`At ${a[i]}`, `l=${l}, r=${r}, arch=${arch}, best=${best}. Return ${up}.`, 8, tree('tree', a, { hi: { ...hi }, tag: { ...tag } }), vars({ l, r, arch, best }));
      return up;
    };
    go(0);
    t('Best path sum', `Maximum path sum is ${best} (15 → 20 → 7).`, 11, tree('tree', a, { hi, tag }), vars({ answer: best }));
  },
});

// ---------- 100 · Same Tree ----------
addA2Z({
  n: 100, slug: 'same-tree', title: 'Check if two trees are identical or not', topic: T, diff: 'Easy',
  ask: 'Return true if two binary trees have the exact same shape and matching node values.',
  input: 'p = [1, 2, 3], q = [1, 2, 3]',
  idea: 'Walk both trees together. Both empty matches, one empty or mismatched values fail, otherwise both left and right must match.',
  time: 'O(n)', space: 'O(height)',
  code: `
def isSameTree(p, q):
    if not p and not q: return True
    if not p or not q or p.val != q.val: return False
    return isSameTree(p.left, q.left) and isSameTree(p.right, q.right)`,
  java: J`
public boolean isSameTree(TreeNode p, TreeNode q) { //@1
    if (p == null && q == null) return true; //@2
    if (p == null || q == null || p.val != q.val) return false; //@3
    return isSameTree(p.left, q.left) && isSameTree(p.right, q.right); //@4
}`,
  easy: [
    [2, 'Two empty spots match.'],
    [3, 'If only one is empty, or their numbers differ, they are not identical.'],
    [4, 'Otherwise both left sides and both right sides must match.'],
  ],
  quiz: [
    { at: 2, q: 'If node p is None and node q is None, what should we return?', o: ['True', 'False'], a: 0, why: 'Two empty subtrees have the exact same shape.' },
    { at: 4, q: 'We verified p.val == q.val. What else must hold?', o: ['Both left and right subtrees match', 'Only heights match', 'Only leaf counts match'], a: 0, why: 'Both structure and values must agree in both child subtrees.' },
  ],
  build: {
    in: () => [treeOf([1, 2, 3]), treeOf([1, 2, 3])],
    lines: [
      [2, 'What if both pointers are empty?', 'Matching empty spots return True.'],
      [3, 'When do two nodes immediately fail?', 'Shape or value mismatches return False right away.'],
      [4, 'How do you check the rest of both trees?', 'Left compares to left and right compares to right.'],
    ],
    traps: [
      [3, 'if (p == null || q == null || p.val == q.val) return false;', 'if not p or not q or p.val == q.val: return False', 'This rejects equal values instead of unequal ones.'],
      [4, 'return isSameTree(p.left, q.left) || isSameTree(p.right, q.right);', 'return isSameTree(p.left, q.left) or isSameTree(p.right, q.right)', 'One matching side is not enough; both sides must match.'],
    ],
  },
  want: 'True',
  more: [
    [() => [treeOf([1, 2]), treeOf([1, null, 2])], 'False'],
    [() => [treeOf([1, 2, 1]), treeOf([1, 1, 2])], 'False'],
    [() => [treeOf([1, 2, 3]), treeOf([1, 2, 4])], 'False'],
  ],
  run(t) {
    const a = [1, 2, 3], b = [1, 2, 3], ha = {}, hb = {};
    t('Compare in lockstep', 'Walk p and q together, checking shape and value at each step.', 1, tree('p', a), tree('q', b));
    const go = (i) => {
      if (!has(a, i) && !has(b, i)) return true;
      if (!has(a, i) || !has(b, i) || a[i] !== b[i]) {
        ha[i] = 'bad'; hb[i] = 'bad';
        t('Mismatch', 'Different shape or value.', 3, tree('p', a, { hi: { ...ha } }), tree('q', b, { hi: { ...hb } }));
        return false;
      }
      ha[i] = 'on'; hb[i] = 'on';
      t(`Compare ${a[i]} and ${b[i]}`, 'Values match. Recurse into left and right pairs.', 4, tree('p', a, { hi: { ...ha } }), tree('q', b, { hi: { ...hb } }));
      const ok = go(L(i)) && go(R(i));
      ha[i] = ok ? 'ok' : 'bad'; hb[i] = ok ? 'ok' : 'bad';
      return ok;
    };
    const same = go(0);
    t('Identical', `Both trees match everywhere: ${same}.`, 4, tree('p', a, { hi: ha }), tree('q', b, { hi: hb }), vars({ same }));
  },
});

// ---------- 103 · Binary Tree Zigzag Level Order Traversal ----------
addA2Z({
  n: 103, slug: 'binary-tree-zigzag-level-order-traversal', title: 'Zig Zag Traversal of Binary Tree', topic: T, diff: 'Medium',
  ask: 'Return level order values, alternating direction: left-to-right on level 0, right-to-left on level 1, and so on.',
  input: 'root = [3, 9, 20, null, null, 15, 7]',
  idea: 'Run normal BFS level by level, and flip each odd level before adding it to the answer.',
  time: 'O(n)', space: 'O(width)',
  code: `
def zigzagLevelOrder(root):
    if not root: return []
    ans, q, rev = [], deque([root]), False
    while q:
        level = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        ans.append(level[::-1] if rev else level)
        rev = not rev
    return ans`,
  java: J`
public List<List<Integer>> zigzagLevelOrder(TreeNode root) { //@1
    List<List<Integer>> ans = new ArrayList<>(); //@3
    if (root == null) return ans; //@2
    Queue<TreeNode> q = new ArrayDeque<>(); q.add(root); //@3
    boolean rev = false; //@3
    while (!q.isEmpty()) { //@4
        List<Integer> level = new ArrayList<>(); //@5
        for (int i = q.size(); i > 0; i--) { //@6
            TreeNode node = q.poll(); //@7
            level.add(node.val); //@8
            if (node.left != null) q.add(node.left); //@9
            if (node.right != null) q.add(node.right); //@10
        }
        if (rev) Collections.reverse(level); //@11
        ans.add(level); //@11
        rev = !rev; //@12
    }
    return ans; //@13
}`,
  easy: [
    [3, 'Start a queue with the root and a switch rev = False.'],
    [10, 'Drain one whole level left to right, queueing children as usual.'],
    [11, 'If rev is on, reverse this level before saving it.'],
    [12, 'Flip the switch for the next level.'],
  ],
  quiz: [
    { at: 2, q: 'Level 0 is [3]. What order should level 1 (9, 20) be recorded in?', o: ['[9, 20]', '[20, 9]'], a: 1, why: 'rev flips to True after level 0, so level 1 reads right to left.' },
    { at: 3, q: 'Why do we still enqueue children left-then-right?', o: ['So BFS stays clean and we only reverse output', 'Right children cannot be queued first', 'The tree is symmetric'], a: 0, why: 'Keeping queue order fixed avoids tricky alternating push/pop rules.' },
  ],
  build: {
    in: () => [treeOf([3, 9, 20, null, null, 15, 7])],
    lines: [
      [3, 'Start with rev = False and root in the queue.', 'We track which direction each level reads.'],
      [6, 'Freeze the current level size.', 'Each round drains exactly one level.'],
      [8, 'Collect this node\'s value.', 'Children still enqueue normally in left-to-right order.'],
      [11, 'Reverse the level when rev is True.', 'Odd levels flip before joining the answer.'],
      [12, 'Flip the direction switch.', 'Directions alternate every single level.'],
    ],
    traps: [
      [11, 'if (!rev) Collections.reverse(level); ans.add(level);', 'ans.append(level if rev else level[::-1])', 'This flips the even levels instead of the odd ones.'],
      [12, 'rev = true;', 'rev = True', 'Locking rev to True reverses every level after level 0 instead of alternating.'],
    ],
    view: { hide: ['root'] },
  },
  want: '[[3], [20, 9], [15, 7]]',
  more: [[() => [treeOf([1, 2, 3, 4, 5, 6, 7])], '[[1], [3, 2], [4, 5, 6, 7]]']],
  run(t) {
    const a = [3, 9, 20, null, null, 15, 7], hi = {}, ans = [];
    const lvls = [[0], [1, 2], [5, 6]];
    let rev = false;
    t('Alternating BFS', 'Collect levels normally, reversing every other one.', 3, tree('tree', a), vars({ rev }));
    lvls.forEach((ids, d) => {
      const vals = ids.map((i) => a[i]);
      const out = rev ? [...vals].reverse() : vals;
      ids.forEach((i) => (hi[i] = 'on'));
      ans.push(`[${out.join(',')}]`);
      t(`Level ${d} (${rev ? 'R→L' : 'L→R'})`, `rev=${rev}, so save [${out.join(', ')}].`, 11, tree('tree', a, { hi: { ...hi } }), arr('ans', ans, { wide: true, hi: { [ans.length - 1]: 'ok' } }), vars({ rev }));
      ids.forEach((i) => (hi[i] = 'ok'));
      rev = !rev;
    });
    t('Zigzag complete', 'Finished alternating across all levels.', 13, tree('tree', a, { hi }), arr('ans', ans, { wide: true, hi: all(ans.length, 'ok') }));
  },
});

// ---------- 545 · Boundary of Binary Tree ----------
addA2Z({
  n: 545, slug: 'boundary-of-binary-tree', title: 'Boundary Traversal of Binary Tree', topic: T, diff: 'Medium',
  ask: 'Return the anti-clockwise boundary of the tree: root, left boundary, leaves (left to right), and right boundary (bottom to top).',
  input: 'root = [1, 2, 3, 4, 5, 6, null, null, null, 7, 8, 9, 10]',
  idea: 'Split into three non-overlapping parts after adding a non-leaf root: left edge down (no leaves), all leaves left-to-right, and right edge reversed (no leaves).',
  time: 'O(n)', space: 'O(height)',
  code: `
def boundaryOfBinaryTree(root):
    if not root: return []
    def isLeaf(n): return not n.left and not n.right
    ans = [] if isLeaf(root) else [root.val]
    cur = root.left
    while cur:
        if not isLeaf(cur): ans.append(cur.val)
        cur = cur.left if cur.left else cur.right
    def leaves(n):
        if not n: return
        if isLeaf(n): ans.append(n.val); return
        leaves(n.left)
        leaves(n.right)
    leaves(root)
    right, cur = [], root.right
    while cur:
        if not isLeaf(cur): right.append(cur.val)
        cur = cur.right if cur.right else cur.left
    ans.extend(right[::-1])
    return ans`,
  java: J`
public List<Integer> boundaryOfBinaryTree(TreeNode root) { //@1
    List<Integer> ans = new ArrayList<>(); //@4
    if (root == null) return ans; //@2
    if (!isLeaf(root)) ans.add(root.val); //@4
    TreeNode cur = root.left; //@5
    while (cur != null) { //@6
        if (!isLeaf(cur)) ans.add(cur.val); //@7
        cur = cur.left != null ? cur.left : cur.right; //@8
    }
    leaves(root, ans); //@14
    List<Integer> right = new ArrayList<>(); //@15
    cur = root.right; //@15
    while (cur != null) { //@16
        if (!isLeaf(cur)) right.add(cur.val); //@17
        cur = cur.right != null ? cur.right : cur.left; //@18
    }
    Collections.reverse(right); //@19
    ans.addAll(right); //@19
    return ans; //@20
}
private boolean isLeaf(TreeNode n) { return n.left == null && n.right == null; } //@3
private void leaves(TreeNode n, List<Integer> ans) { //@9
    if (n == null) return; //@10
    if (isLeaf(n)) { ans.add(n.val); return; } //@11
    leaves(n.left, ans); //@12
    leaves(n.right, ans); //@13
}`,
  easy: [
    [4, 'Add the root first (unless it is the only node, since leaves come later).'],
    [8, 'Walk down the left edge, skipping leaves.'],
    [14, 'Collect every leaf from left to right.'],
    [19, 'Walk down the right edge skipping leaves, then reverse it and attach.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we skip leaves during the left boundary walk?', o: ['Leaves are never on the boundary', 'Leaves are added once in the leaves pass', 'Only the root can be a leaf'], a: 1, why: 'Skipping leaves on the left and right edges prevents duplicates when collecting all leaves.' },
    { at: 4, q: 'Why reverse the right boundary list?', o: ['Anti-clockwise order climbs bottom to top', 'The right side is sorted descending', 'To remove duplicates'], a: 0, why: 'Walking from root.right gives top-to-bottom order, so reversing climbs back up to the root.' },
  ],
  build: {
    in: () => [treeOf([1, 2, 3, 4, 5, 6, null, null, null, 7, 8, 9, 10])],
    lines: [
      [4, 'Start ans with the root if it is not a leaf.', 'The root starts the anti-clockwise walk without doubling a single-node tree.'],
      [7, 'Add non-leaf nodes on the left boundary.', 'Left edge nodes are collected top-down.'],
      [11, 'Collect every leaf node.', 'Leaves bridge the bottom from left to right.'],
      [17, 'Collect non-leaf nodes on the right boundary.', 'Right edge nodes are stored separately so they can be flipped.'],
      [19, 'Append the right boundary in reverse order.', 'Climbing back up finishes the anti-clockwise loop.'],
    ],
    traps: [
      [7, 'ans.add(cur.val);', 'ans.append(cur.val)', 'Without checking !isLeaf, corner leaf 4 gets added twice.'],
      [19, 'ans.addAll(right);', 'ans.extend(right)', 'Forgetting to reverse walks the right edge top-down instead of bottom-up.'],
    ],
  },
  want: '[1, 2, 4, 7, 8, 9, 10, 6, 3]',
  more: [[() => [treeOf([1, 2, 3, 4, 5, null, 6, null, null, 7, 8, null, null, 9])], '[1, 2, 4, 7, 8, 9, 6, 3]']],
  run(t) {
    const a = [1, 2, 3, 4, 5, 6, null, null, null, 7, 8, 9, 10];
    const ans = [1], hi = { 0: 'ok' };
    t('Root first', 'Add root 1 (not a leaf). Then walk left edge, leaves, and reversed right edge.', 4, tree('tree', a, { hi: { ...hi } }), arr('ans', ans));
    hi[1] = 'ok'; ans.push(2);
    t('Left boundary', 'Walk root.left skipping leaves: add 2, stop before leaf 4.', 7, tree('tree', a, { hi: { ...hi } }), arr('ans', ans, { hi: { [ans.length - 1]: 'ok' } }));
    const leafIds = [3, 9, 10, 11, 12];
    leafIds.forEach((i) => { hi[i] = 'on'; ans.push(a[i]); });
    t('All leaves', 'Collect leaves left-to-right: 4, 7, 8, 9, 10.', 11, tree('tree', a, { hi: { ...hi } }), arr('ans', ans));
    leafIds.forEach((i) => (hi[i] = 'ok'));
    hi[2] = 'ok'; hi[5] = 'ok'; ans.push(6, 3);
    t('Right boundary (reversed)', 'Walk root.right skipping leaves (gives [3, 6]), reverse to [6, 3] and append.', 19, tree('tree', a, { hi: { ...hi } }), arr('ans', ans, { hi: { [ans.length - 2]: 'ok', [ans.length - 1]: 'ok' } }));
    t('Boundary complete', `Anti-clockwise boundary: [${ans.join(', ')}].`, 20, tree('tree', a, { hi }), arr('ans', ans, { hi: all(ans.length, 'ok') }));
  },
});

// ---------- 987 · Vertical Order Traversal of a Binary Tree ----------
addA2Z({
  n: 987, slug: 'vertical-order-traversal-of-a-binary-tree', title: 'Vertical Order Traversal of Binary Tree', topic: T, diff: 'Hard',
  ask: 'Group nodes by column from left to right. Within each column, order by row (top to bottom) and break ties by value.',
  input: 'root = [3, 9, 20, null, null, 15, 7]',
  idea: 'Tag every node with (col, row, val), sort the tuples naturally, and group consecutive entries with the same column.',
  time: 'O(n log n)', space: 'O(n)',
  code: `
def verticalTraversal(root):
    nodes = []
    def dfs(node, r, c):
        if not node: return
        nodes.append((c, r, node.val))
        dfs(node.left, r + 1, c - 1)
        dfs(node.right, r + 1, c + 1)
    dfs(root, 0, 0)
    nodes.sort()
    cols = defaultdict(list)
    for c, r, v in nodes:
        cols[c].append(v)
    return list(cols.values())`,
  java: J`
public List<List<Integer>> verticalTraversal(TreeNode root) { //@1
    List<int[]> nodes = new ArrayList<>(); //@2
    dfs(root, 0, 0, nodes); //@8
    nodes.sort((a, b) -> a[0] != b[0] ? a[0] - b[0] : a[1] != b[1] ? a[1] - b[1] : a[2] - b[2]); //@9
    Map<Integer, List<Integer>> cols = new TreeMap<>(); //@10
    for (int[] t : nodes) { //@11
        cols.computeIfAbsent(t[0], k -> new ArrayList<>()).add(t[2]); //@12
    }
    return new ArrayList<>(cols.values()); //@13
}
private void dfs(TreeNode node, int r, int c, List<int[]> nodes) { //@3
    if (node == null) return; //@4
    nodes.add(new int[]{c, r, node.val}); //@5
    dfs(node.left, r + 1, c - 1, nodes); //@6
    dfs(node.right, r + 1, c + 1, nodes); //@7
}`,
  easy: [
    [5, 'Walk the tree and stamp each node with (column, row, value).'],
    [7, 'Going left subtracts 1 from column; going right adds 1. Both add 1 to row.'],
    [9, 'Sort all stamps so columns, then rows, then equal-spot values are ordered.'],
    [13, 'Group values sharing the same column.'],
  ],
  quiz: [
    { at: 2, q: 'Which two nodes share column 0?', o: ['9 and 20', '3 and 15', '15 and 7'], a: 1, why: 'Root 3 is at (0, 0). Going right to 20 gives (1, 1), then left to 15 brings column back to (0, 2).' },
    { at: 3, q: 'If two nodes sit at the same (col, row), which comes first?', o: ['The smaller value', 'The left child always', 'The larger value'], a: 0, why: 'Sorting (c, r, val) breaks (col, row) ties by value.' },
  ],
  build: {
    in: () => [treeOf([3, 9, 20, null, null, 15, 7])],
    lines: [
      [4, 'Stop DFS at an empty spot.', 'Empty spots return safely.'],
      [[5, 6, 7], 'Record (col, row, val) and recurse left (c-1) and right (c+1).', 'Every node records its grid coordinates.'],
      [9, 'Sort the collected tuples before grouping.', 'Tuples sort by col, then row, then val.'],
      [12, 'Bucket each value by its column.', 'Grouped columns form the final answer.'],
    ],
    traps: [
      [[5, 6, 7], 'nodes.add(new int[]{c, r, node.val});\ndfs(node.left, r + 1, c + 1, nodes);\ndfs(node.right, r + 1, c - 1, nodes);', 'nodes.append((c, r, node.val))\ndfs(node.left, r + 1, c + 1)\ndfs(node.right, r + 1, c - 1)', 'Going left must decrease the column, not increase it.'],
      [9, 'nodes.sort((a, b) -> a[0] - b[0]);', 'nodes.sort(key=lambda x: x[0])', 'Sorting only by column fails to order ties at the same row and column by value.'],
    ],
  },
  want: '[[9], [3, 15], [20], [7]]',
  more: [[() => [treeOf([1, 2, 3, 4, 6, 5, 7])], '[[4], [2], [1, 5, 6], [3], [7]]']],
  run(t) {
    const a = [3, 9, 20, null, null, 15, 7];
    const tag = { 0: 'c=0,r=0', 1: 'c=-1,r=1', 2: 'c=1,r=1', 5: 'c=0,r=2', 6: 'c=2,r=2' };
    t('Assign (col, row)', 'Root is (0, 0). Left: c-1, r+1. Right: c+1, r+1.', 5, tree('tree', a, { tag }));
    t('Collect tuples', 'Gathered all (c, r, val) tuples.', 8, tree('tree', a, { hi: { 0: 'on', 1: 'on', 2: 'on', 5: 'on', 6: 'on' }, tag }), arr('tuples', ['(0,0,3)', '(-1,1,9)', '(1,1,20)', '(0,2,15)', '(2,2,7)'], { wide: true }));
    t('Sort tuples', 'Order by col, then row, then value.', 9, tree('tree', a, { tag }), arr('sorted', ['(-1,1,9)', '(0,0,3)', '(0,2,15)', '(1,1,20)', '(2,2,7)'], { wide: true, hi: all(5, 'ok') }));
    t('Group by column', 'Bucket values into vertical columns.', 12, tree('tree', a, { hi: { 0: 'ok', 1: 'ok', 2: 'ok', 5: 'ok', 6: 'ok' }, tag }), map('cols', { '-1': '[9]', '0': '[3,15]', '1': '[20]', '2': '[7]' }));
  },
});

// ---------- 101 · Symmetric Binary Tree ----------
addA2Z({
  n: 101, slug: 'symmetric-tree', title: 'Symmetric Binary Tree', topic: T, diff: 'Easy',
  ask: 'Check whether the binary tree is a mirror image of itself around its center.',
  input: 'root = [1, 2, 2, 3, 4, 4, 3]',
  idea: 'Compare left and right subtrees in mirror pairs: outer children (a.left, b.right) and inner children (a.right, b.left).',
  time: 'O(n)', space: 'O(height)',
  code: `
def isSymmetric(root):
    def mirror(a, b):
        if not a and not b: return True
        if not a or not b or a.val != b.val: return False
        return mirror(a.left, b.right) and mirror(a.right, b.left)
    return not root or mirror(root.left, root.right)`,
  java: J`
public boolean isSymmetric(TreeNode root) { //@1
    return root == null || mirror(root.left, root.right); //@6
}
private boolean mirror(TreeNode a, TreeNode b) { //@2
    if (a == null && b == null) return true; //@3
    if (a == null || b == null || a.val != b.val) return false; //@4
    return mirror(a.left, b.right) && mirror(a.right, b.left); //@5
}`,
  easy: [
    [3, 'Two empty spots mirror each other.'],
    [4, 'If only one is empty or values differ, symmetry breaks.'],
    [5, 'Pair outer with outer (a.left vs b.right) and inner with inner (a.right vs b.left).'],
  ],
  quiz: [
    { at: 2, q: 'Which node mirrors node 3 on the far left?', o: ['Leftmost 4', 'Rightmost 4', 'Far-right 3'], a: 2, why: 'A mirror flips left and right, so left.left pairs with right.right.' },
    { at: 3, q: 'Which pair matches the inner children?', o: ['4 and 4', '3 and 4', '2 and 4'], a: 0, why: 'left.right (4) pairs with right.left (4).' },
  ],
  build: {
    in: () => [treeOf([1, 2, 2, 3, 4, 4, 3])],
    lines: [
      [3, 'What if both mirrored spots are empty?', 'Empty pairs match cleanly.'],
      [4, 'When does mirror symmetry fail?', 'One missing node or unequal values return False.'],
      [5, 'Which pairs must be checked recursively?', 'Outer pairs and inner pairs must both be mirrors.'],
    ],
    traps: [
      [5, 'return mirror(a.left, b.left) && mirror(a.right, b.right);', 'return mirror(a.left, b.left) and mirror(a.right, b.right)', 'This checks for identical copies instead of a mirror reflection.'],
      [5, 'return mirror(a.left, b.right) || mirror(a.right, b.left);', 'return mirror(a.left, b.right) or mirror(a.right, b.left)', 'Both outer and inner pairs must match, not just one of them.'],
    ],
  },
  want: 'True',
  more: [
    [() => [treeOf([1, 2, 2, null, 3, null, 3])], 'False'],
    [() => [treeOf([1, 2, 2, 3, 4, 5, 3])], 'False'],
  ],
  run(t) {
    const a = [1, 2, 2, 3, 4, 4, 3], hi = {};
    t('Check mirror pairs', 'Compare root.left and root.right as reflections of each other.', 6, tree('tree', a, { hi: { 0: 'ok' } }));
    hi[1] = 'on'; hi[2] = 'on';
    t('Compare 2 & 2', 'Root children match (2 == 2). Now check outer and inner pairs.', 5, tree('tree', a, { hi: { ...hi } }));
    hi[1] = 'ok'; hi[2] = 'ok'; hi[3] = 'on'; hi[6] = 'on';
    t('Outer pair: 3 & 3', 'a.left (3) matches b.right (3).', 5, tree('tree', a, { hi: { ...hi } }));
    hi[3] = 'ok'; hi[6] = 'ok'; hi[4] = 'on'; hi[5] = 'on';
    t('Inner pair: 4 & 4', 'a.right (4) matches b.left (4).', 5, tree('tree', a, { hi: { ...hi } }));
    hi[4] = 'ok'; hi[5] = 'ok';
    t('Symmetric!', 'Every mirrored pair matches.', 6, tree('tree', a, { hi }), vars({ symmetric: true }));
  },
});

// ---------- 662 · Maximum Width of Binary Tree ----------
addA2Z({
  n: 662, slug: 'maximum-width-of-binary-tree', title: 'Maximum width of a Binary Tree', topic: T, diff: 'Medium',
  ask: 'Return the maximum width across all levels, counting null gaps between the leftmost and rightmost nodes.',
  input: 'root = [1, 3, 2, 5, 3, null, 9]',
  idea: 'Label each node with its heap index (2i, 2i+1). Subtract the first index of each level so numbers stay small, then width is last - first + 1.',
  time: 'O(n)', space: 'O(width)',
  code: `
def widthOfBinaryTree(root):
    if not root: return 0
    best, q = 0, deque([(root, 0)])
    while q:
        base = q[0][1]
        first = q[0][1] - base
        last = q[-1][1] - base
        best = max(best, last - first + 1)
        for _ in range(len(q)):
            node, idx = q.popleft()
            i = idx - base
            if node.left: q.append((node.left, 2 * i))
            if node.right: q.append((node.right, 2 * i + 1))
    return best`,
  java: J`
public int widthOfBinaryTree(TreeNode root) { //@1
    if (root == null) return 0; //@2
    int best = 0; //@3
    Queue<Object[]> q = new ArrayDeque<>(); q.add(new Object[]{root, 0}); //@3
    while (!q.isEmpty()) { //@4
        int base = (int) q.peek()[1], first = 0, last = 0, n = q.size(); //@5
        for (int k = 0; k < n; k++) { //@9
            Object[] p = q.poll(); //@10
            TreeNode node = (TreeNode) p[0]; //@10
            int i = (int) p[1] - base; //@11
            if (k == 0) first = i; //@6
            if (k == n - 1) last = i; //@7
            if (node.left != null) q.add(new Object[]{node.left, 2 * i}); //@12
            if (node.right != null) q.add(new Object[]{node.right, 2 * i + 1}); //@13
        }
        best = Math.max(best, last - first + 1); //@8
    }
    return best; //@14
}`,
  easy: [
    [3, 'Give the root position 0 in a queue.'],
    [8, 'On each level, width is (last position − first position + 1).'],
    [13, 'Shift indices down by base, then label children 2i and 2i + 1.'],
  ],
  quiz: [
    { at: 2, q: 'On level 1, node 3 is at 0 and node 2 is at 1. What position does node 9 get?', o: ['2', '3', '4'], a: 1, why: '9 is the right child of 2 (position 1), so 2 * 1 + 1 = 3.' },
    { at: 3, q: 'Why is the width of level 2 equal to 4 even though only 3 nodes exist?', o: ['It counts the null gap between 3 and 9', 'It doubles the root', 'Indices start at 1'], a: 0, why: 'Node 5 is at index 0 and node 9 is at index 3, so 3 − 0 + 1 = 4.' },
  ],
  build: {
    in: () => [treeOf([1, 3, 2, 5, 3, null, 9])],
    lines: [
      [5, 'Save the first index of the level to normalize positions.', 'Subtracting base prevents index overflow on deep trees.'],
      [8, 'Measure this level\'s width including null gaps.', 'Width is last − first + 1.'],
      [12, 'Push the left child with its heap position.', 'Left child gets index 2 * i.'],
      [13, 'Push the right child with its heap position.', 'Right child gets index 2 * i + 1.'],
    ],
    traps: [
      [8, 'best = Math.max(best, last - first);', 'best = max(best, last - first)', 'Off by one: width is inclusive of both endpoints.'],
      [13, 'if (node.right != null) q.add(new Object[]{node.right, 2 * i});', 'if node.right: q.append((node.right, 2 * i))', 'Left and right children must get different indices: 2*i and 2*i+1.'],
    ],
    view: { hide: ['root'] },
  },
  want: '4',
  more: [[() => [treeOf([1, 3, 2, 5, null, null, 9, 6, null, null, null, null, null, 7])], '7']],
  run(t) {
    const a = [1, 3, 2, 5, 3, null, 9], tag = { 0: '0', 1: '0', 2: '1', 3: '0', 4: '1', 6: '3' };
    t('Level 0', 'Root starts at index 0. Width = 0 − 0 + 1 = 1.', 8, tree('tree', a, { hi: { 0: 'ok' }, tag: { 0: '0' } }), vars({ width: 1, best: 1 }));
    t('Level 1', 'Children get 2i and 2i+1: 3 at 0, 2 at 1. Width = 2.', 8, tree('tree', a, { hi: { 1: 'ok', 2: 'ok' }, tag: { 0: '0', 1: '0', 2: '1' } }), vars({ width: 2, best: 2 }));
    t('Level 2', '5 is at 0, 3 at 1, (null at 2), 9 at 3. Width = 3 − 0 + 1 = 4.', 8, tree('tree', a, { hi: { 3: 'ok', 4: 'on', 6: 'ok' }, tag }), vars({ width: 4, best: 4 }));
    t('Maximum width', 'Widest level has span 4.', 14, tree('tree', a, { hi: { 3: 'ok', 6: 'ok' }, tag }), vars({ best: 4 }));
  },
});

// ---------- 863 · All Nodes Distance K in Binary Tree ----------
addA2Z({
  n: 863, slug: 'all-nodes-distance-k-in-a-binary-tree', title: 'Print all the Nodes at a distance of K in a Binary Tree', topic: T, diff: 'Medium',
  ask: 'Return all node values that are exactly k edges away from the target node (upward or downward).',
  input: 'root = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], target = 5, k = 2',
  idea: 'Record each node\'s parent so the tree acts like an undirected graph, then run BFS outward from target for exactly k steps.',
  time: 'O(n)', space: 'O(n)',
  code: `
def distanceK(root, target, k):
    parent = {}
    def mark(node, p):
        if not node: return
        parent[node] = p
        mark(node.left, node)
        mark(node.right, node)
    mark(root, None)
    q, seen = deque([target]), set([target])
    for _ in range(k):
        for _ in range(len(q)):
            cur = q.popleft()
            for nxt in (cur.left, cur.right, parent[cur]):
                if nxt and nxt not in seen:
                    seen.add(nxt)
                    q.append(nxt)
    return [n.val for n in q]`,
  java: J`
public List<Integer> distanceK(TreeNode root, TreeNode target, int k) { //@1
    Map<TreeNode, TreeNode> parent = new HashMap<>(); //@2
    mark(root, null, parent); //@8
    Queue<TreeNode> q = new ArrayDeque<>(); q.add(target); //@9
    Set<TreeNode> seen = new HashSet<>(); seen.add(target); //@9
    for (int d = 0; d < k; d++) { //@10
        for (int i = q.size(); i > 0; i--) { //@11
            TreeNode cur = q.poll(); //@12
            for (TreeNode nxt : new TreeNode[]{cur.left, cur.right, parent.get(cur)}) { //@13
                if (nxt != null && seen.add(nxt)) q.add(nxt); //@14,15,16
            }
        }
    }
    List<Integer> ans = new ArrayList<>(); //@17
    for (TreeNode n : q) ans.add(n.val); //@17
    return ans; //@17
}
private void mark(TreeNode node, TreeNode p, Map<TreeNode, TreeNode> parent) { //@3
    if (node == null) return; //@4
    parent.put(node, p); //@5
    mark(node.left, node, parent); //@6
    mark(node.right, node, parent); //@7
}`,
  easy: [
    [8, 'First walk the tree and record every node\'s parent.'],
    [9, 'Start a queue at target and mark it visited.'],
    [16, 'Expand k rings outward, stepping to left, right, and parent without revisiting nodes.'],
    [17, 'Everything left in the queue is exactly k steps away.'],
  ],
  quiz: [
    { at: 1, q: 'Why do we need a parent map?', o: ['To move upward from target as well as downward', 'To find the tree height', 'To sort the answer'], a: 0, why: 'Tree nodes only link to children, so parent pointers let BFS walk toward the root too.' },
    { at: 3, q: 'From node 5, which nodes are at distance 1?', o: ['6, 2, and 3', '7, 4, and 1', 'Only 6 and 2'], a: 0, why: '5 connects down to 6 and 2, and up to its parent 3.' },
  ],
  build: {
    in: () => { const r = treeOf([3, 5, 1, 6, 2, 0, 8, null, null, 7, 4]); return [r, r.a.left, 2]; },
    lines: [
      [5, 'Save each node\'s parent link.', 'Now every node can also walk upward.'],
      [9, 'Seed the BFS queue and visited set with target.', 'The wave starts at distance 0 from target.'],
      [10, 'Expand outward exactly k times.', 'Each loop iteration moves one edge farther away.'],
      [13, 'Which neighbors can you step to from cur?', 'Left, right, and parent turn the tree into a graph.'],
      [14, 'Skip empty links and already-visited nodes.', 'seen keeps the wave from bouncing backward.'],
    ],
    traps: [
      [13, 'for (TreeNode nxt : new TreeNode[]{cur.left, cur.right}) {', 'for nxt in (cur.left, cur.right):', 'Skipping parent[cur] misses nodes across the root like 1.'],
      [14, 'if (nxt != null) {', 'if nxt:', 'Without checking seen, BFS bounces back to target at distance 2.'],
    ],
    view: { hide: ['root'] },
  },
  want: '[7, 4, 1]',
  more: [[() => { const r = treeOf([3, 5, 1, 6, 2, 0, 8]); return [r, r.a.left, 2]; }, '[1]']],
  run(t) {
    const a = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4];
    t('Record parents', 'Save parent links so we can walk up from target 5 as well as down.', 5, tree('tree', a, { hi: { 1: 'on' }, tag: { 1: 'target' } }));
    t('Distance 0', 'Start BFS at target 5.', 9, tree('tree', a, { hi: { 1: 'on' }, tag: { 1: 'd=0' } }), arr('queue', [5]));
    t('Distance 1', 'Expand from 5 to left (6), right (2), and parent (3).', 16, tree('tree', a, { hi: { 1: 'dim', 3: 'on', 4: 'on', 0: 'on' }, tag: { 1: '0', 3: '1', 4: '1', 0: '1' } }), arr('queue', [6, 2, 3]));
    t('Distance 2', 'Expand again to reach 7, 4, and 1.', 17, tree('tree', a, { hi: { 1: 'dim', 3: 'dim', 4: 'dim', 0: 'dim', 9: 'ok', 10: 'ok', 2: 'ok' }, tag: { 9: '2', 10: '2', 2: '2' } }), arr('ans', [7, 4, 1], { hi: all(3, 'ok') }));
  },
});

// ---------- 222 · Count Complete Tree Nodes ----------
addA2Z({
  n: 222, slug: 'count-complete-tree-nodes', title: 'Count total Nodes in a COMPLETE Binary Tree', topic: T, diff: 'Medium',
  ask: 'Count all nodes in a complete binary tree faster than visiting every single node.',
  input: 'root = [1, 2, 3, 4, 5, 6]',
  idea: 'Measure the far-left height lh and far-right height rh. If equal, the subtree is perfect with (1 << lh) - 1 nodes; otherwise recurse on both sides.',
  time: 'O((log n)^2)', space: 'O(log n)',
  code: `
def countNodes(root):
    if not root: return 0
    lh = rh = 0
    l = r = root
    while l: lh += 1; l = l.left
    while r: rh += 1; r = r.right
    if lh == rh:
        return (1 << lh) - 1
    return 1 + countNodes(root.left) + countNodes(root.right)`,
  java: J`
public int countNodes(TreeNode root) { //@1
    if (root == null) return 0; //@2
    int lh = 0, rh = 0; //@3
    TreeNode l = root, r = root; //@4
    while (l != null) { lh++; l = l.left; } //@5
    while (r != null) { rh++; r = r.right; } //@6
    if (lh == rh) { //@7
        return (1 << lh) - 1; //@8
    }
    return 1 + countNodes(root.left) + countNodes(root.right); //@9
}`,
  easy: [
    [6, 'Walk straight down the left edge and the right edge to get lh and rh.'],
    [8, 'If both heights match, this subtree is completely full: it has 2^lh − 1 nodes.'],
    [9, 'Otherwise count this node plus its left and right subtrees.'],
  ],
  quiz: [
    { at: 2, q: 'At node 2 (children 4 and 5), lh = 2 and rh = 2. How many nodes are in its subtree?', o: ['2', '3', '4'], a: 1, why: 'A full tree of height 2 has (1 << 2) − 1 = 3 nodes.' },
    { at: 3, q: 'For root 1, why can we not use the shortcut directly?', o: ['lh = 3 while rh = 2', 'The root has no left child', 'Height is odd'], a: 0, why: 'The bottom level is missing node 7 on the far right, so lh != rh.' },
  ],
  build: {
    in: () => [treeOf([1, 2, 3, 4, 5, 6])],
    lines: [
      [4, 'Start both spine walkers at the root.', 'We measure the far-left and far-right edges from here.'],
      [[5, 6], 'Measure the left spine (lh) and right spine (rh).', 'Comparing spines detects a perfect subtree.'],
      [7, 'Check if both spine heights match.', 'When lh == rh, the subtree is completely full.'],
      [8, 'Compute the perfect-tree node count directly.', 'Full subtrees skip visiting their interior.'],
    ],
    traps: [
      [[5, 6], 'while (l != null) { lh++; l = l.left; }\nwhile (r != null) { rh++; r = r.left; }', 'while l: lh += 1; l = l.left\nwhile r: rh += 1; r = r.left', 'Walking left twice always makes lh == rh, wrongly treating incomplete trees as full.'],
      [8, 'return 1 << lh;', 'return 1 << lh', 'A full tree of height h has 2^h − 1 nodes, not 2^h.'],
    ],
  },
  want: '6',
  more: [
    [() => [treeOf([1, 2, 3, 4, 5, 6, 7])], '7'],
    [() => [treeOf([1])], '1'],
  ],
  run(t) {
    const a = [1, 2, 3, 4, 5, 6];
    t('Root 1: lh=3, rh=2', 'Spines differ (3 != 2), so recurse into children 2 and 3.', 7, tree('tree', a, { hi: { 0: 'on', 1: 'on', 3: 'on', 2: 'on' }, tag: { 0: '3≠2' } }));
    t('Subtree 2: full!', 'lh = 2 and rh = 2, so count = (1 << 2) − 1 = 3 directly.', 8, tree('tree', a, { hi: { 1: 'ok', 3: 'ok', 4: 'ok' }, tag: { 1: '3' } }));
    t('Subtree 3: split', 'lh = 2, rh = 1. Recurse: 1 + count(6) + count(None) = 2.', 9, tree('tree', a, { hi: { 1: 'ok', 3: 'ok', 4: 'ok', 2: 'on', 5: 'ok' }, tag: { 1: '3', 2: '2' } }));
    t('Total count', '1 (root) + 3 (left) + 2 (right) = 6.', 9, tree('tree', a, { hi: all(6, 'ok') }), vars({ total: 6 }));
  },
});

// ---------- 105 · Construct Binary Tree from Preorder and Inorder ----------
addA2Z({
  n: 105, slug: 'construct-binary-tree-from-preorder-and-inorder-traversal', title: 'Construct Binary Tree from inorder and preorder', topic: T, diff: 'Medium',
  ask: 'Rebuild the binary tree from its preorder and inorder traversal arrays (all values unique).',
  input: 'preorder = [3, 9, 20, 15, 7], inorder = [9, 3, 15, 20, 7]',
  idea: 'Preorder always hands you the next root. Look it up in inorder to split the remaining nodes into left and right ranges.',
  time: 'O(n)', space: 'O(n)',
  code: `
def buildTree(preorder, inorder):
    pos = {}
    for i, v in enumerate(inorder):
        pos[v] = i
    idx = 0
    def build(l, r):
        nonlocal idx
        if l > r: return None
        val = preorder[idx]
        idx += 1
        root = TreeNode(val)
        mid = pos[val]
        root.left = build(l, mid - 1)
        root.right = build(mid + 1, r)
        return root
    return build(0, len(inorder) - 1)`,
  java: J`
int idx = 0; //@5
Map<Integer, Integer> pos = new HashMap<>(); //@2
public TreeNode buildTree(int[] preorder, int[] inorder) { //@1
    for (int i = 0; i < inorder.length; i++) pos.put(inorder[i], i); //@3,4
    return build(0, inorder.length - 1, preorder); //@16
}
private TreeNode build(int l, int r, int[] preorder) { //@6
    if (l > r) return null; //@8
    int val = preorder[idx++]; //@9,10
    TreeNode root = new TreeNode(val); //@11
    int mid = pos.get(val); //@12
    root.left = build(l, mid - 1, preorder); //@13
    root.right = build(mid + 1, r, preorder); //@14
    return root; //@15
}`,
  easy: [
    [4, 'Map each value in inorder to its position for instant splitting.'],
    [12, 'Take the next value from preorder as the root and find its split index mid.'],
    [14, 'Build the left slice [l..mid−1] first, then the right slice [mid+1..r].'],
  ],
  quiz: [
    { at: 1, q: 'Which value is always the root of the whole tree?', o: ['preorder[0] = 3', 'inorder[0] = 9', 'inorder[-1] = 7'], a: 0, why: 'Preorder visits root before either child, so preorder[0] is always the root.' },
    { at: 3, q: 'In inorder, 3 sits at index 1. Which nodes belong to its right subtree?', o: ['[9]', '[15, 20, 7]', '[20, 7]'], a: 1, why: 'Everything strictly right of index 1 in inorder belongs to the right subtree.' },
  ],
  build: {
    in: () => [[3, 9, 20, 15, 7], [9, 3, 15, 20, 7]],
    lib: nodeLib,
    out: (_, r) => heapOf(r).items,
    lines: [
      [8, 'When is an inorder slice empty?', 'l > r stops recursion with None.'],
      [[9, 10], 'Read the next root from preorder and advance idx.', 'Each call consumes exactly one root in preorder order.'],
      [12, 'Look up the root\'s split index in inorder.', 'mid separates left subtree nodes from right subtree nodes.'],
      [13, 'Build the left subtree first.', 'Preorder lists left nodes before right nodes.'],
      [14, 'Then build the right subtree.', 'Right nodes consume the rest of preorder.'],
    ],
    traps: [
      [13, 'root.right = build(mid + 1, r, preorder);', 'root.right = build(mid + 1, r)', 'Building right before left reads preorder values into the wrong subtree.'],
      [13, 'root.left = build(l, mid, preorder);', 'root.left = build(l, mid)', 'Including mid sends the root into its own left subtree forever.'],
    ],
  },
  want: '[3, 9, 20, None, None, 15, 7]',
  more: [[() => [[1, 2, 3], [2, 1, 3]], '[1, 2, 3]']],
  run(t) {
    const pre = [3, 9, 20, 15, 7], ino = [9, 3, 15, 20, 7];
    t('Root is preorder[0]', '3 splits inorder into left [9] and right [15, 20, 7].', 12, arr('preorder', pre, { hi: { 0: 'ok' } }), arr('inorder', ino, { hi: { 1: 'ok' } }), tree('built', [3]));
    t('Build left [9]', 'Next preorder item is 9. Slice [0..0] has no children.', 13, arr('preorder', pre, { hi: { 0: 'dim', 1: 'ok' } }), arr('inorder', ino, { hi: { 0: 'ok', 1: 'dim' } }), tree('built', [3, 9]));
    t('Build right root 20', 'Next preorder item is 20, splitting [15, 20, 7] into [15] and [7].', 14, arr('preorder', pre, { hi: { 2: 'ok' } }), arr('inorder', ino, { hi: { 3: 'ok' }, win: [2, 4] }), tree('built', [3, 9, 20]));
    t('Tree rebuilt', 'Attach 15 (left of 20) and 7 (right of 20).', 16, tree('built', [3, 9, 20, null, null, 15, 7], { hi: { 0: 'ok', 1: 'ok', 2: 'ok', 5: 'ok', 6: 'ok' } }));
  },
});

// ---------- 106 · Construct Binary Tree from Inorder and Postorder ----------
addA2Z({
  n: 106, slug: 'construct-binary-tree-from-inorder-and-postorder-traversal', title: 'Construct the Binary Tree from Postorder and Inorder Traversal', topic: T, diff: 'Medium',
  ask: 'Rebuild the binary tree from its inorder and postorder traversal arrays (all values unique).',
  input: 'inorder = [9, 3, 15, 20, 7], postorder = [9, 15, 7, 20, 3]',
  idea: 'Read postorder backward to get roots. Because postorder ends with (right, root), build the RIGHT subtree before the LEFT subtree.',
  time: 'O(n)', space: 'O(n)',
  code: `
def buildTree(inorder, postorder):
    pos = {}
    for i, v in enumerate(inorder):
        pos[v] = i
    idx = len(postorder) - 1
    def build(l, r):
        nonlocal idx
        if l > r: return None
        val = postorder[idx]
        idx -= 1
        root = TreeNode(val)
        mid = pos[val]
        root.right = build(mid + 1, r)
        root.left = build(l, mid - 1)
        return root
    return build(0, len(inorder) - 1)`,
  java: J`
int idx; //@5
Map<Integer, Integer> pos = new HashMap<>(); //@2
public TreeNode buildTree(int[] inorder, int[] postorder) { //@1
    for (int i = 0; i < inorder.length; i++) pos.put(inorder[i], i); //@3,4
    idx = postorder.length - 1; //@5
    return build(0, inorder.length - 1, postorder); //@16
}
private TreeNode build(int l, int r, int[] postorder) { //@6
    if (l > r) return null; //@8
    int val = postorder[idx--]; //@9,10
    TreeNode root = new TreeNode(val); //@11
    int mid = pos.get(val); //@12
    root.right = build(mid + 1, r, postorder); //@13
    root.left = build(l, mid - 1, postorder); //@14
    return root; //@15
}`,
  easy: [
    [5, 'Start at the end of postorder, because postorder puts the root last.'],
    [12, 'Take that value as the root, step idx backward, and split inorder at mid.'],
    [14, 'Build the right subtree BEFORE the left subtree!'],
  ],
  quiz: [
    { at: 1, q: 'Where is the root in postorder?', o: ['First element', 'Last element', 'Middle element'], a: 1, why: 'Postorder visits left, right, then root, so the root is always at the end.' },
    { at: 2, q: 'After popping root 3 from the end of postorder, which subtree must we build first?', o: ['Left subtree', 'Right subtree'], a: 1, why: 'Reading postorder right-to-left gives root, then right, then left.' },
  ],
  build: {
    in: () => [[9, 3, 15, 20, 7], [9, 15, 7, 20, 3]],
    lib: nodeLib,
    out: (_, r) => heapOf(r).items,
    lines: [
      [5, 'Where does the root index start in postorder?', 'The last element is always the root.'],
      [[9, 10], 'Read the next root from postorder and step idx backward.', 'Each recursive call walks one step left in postorder.'],
      [12, 'Find the root\'s split index in inorder.', 'mid splits left and right subtrees.'],
      [13, 'Which child must be built first when reading postorder backward?', 'Right comes immediately before root in postorder.'],
      [14, 'Then build the left subtree.', 'Left finishes the remaining slice.'],
    ],
    traps: [
      [13, 'root.left = build(l, mid - 1, postorder);', 'root.left = build(l, mid - 1)', 'Building left first assigns right-subtree values into the left child.'],
      [5, 'idx = 0;', 'idx = 0', 'Starting at 0 grabs a leaf instead of the root and crashes going negative.'],
    ],
  },
  want: '[3, 9, 20, None, None, 15, 7]',
  more: [[() => [[2, 1, 3], [2, 3, 1]], '[1, 2, 3]']],
  run(t) {
    const ino = [9, 3, 15, 20, 7], post = [9, 15, 7, 20, 3];
    t('Root is postorder[-1]', '3 splits inorder into [9] and [15, 20, 7].', 12, arr('postorder', post, { hi: { 4: 'ok' } }), arr('inorder', ino, { hi: { 1: 'ok' } }), tree('built', [3]));
    t('Build RIGHT first', 'Moving left in postorder gives 20, then 7, then 15.', 13, arr('postorder', post, { hi: { 1: 'on', 2: 'on', 3: 'ok' } }), arr('inorder', ino, { win: [2, 4], hi: { 3: 'ok' } }), tree('built', [3, null, 20, null, null, 15, 7]));
    t('Then build LEFT', 'Remaining postorder item is 9, matching slice [0..0].', 14, arr('postorder', post, { hi: { 0: 'ok' } }), arr('inorder', ino, { hi: { 0: 'ok' } }), tree('built', [3, 9, 20, null, null, 15, 7]));
    t('Tree rebuilt', 'Exact original tree restored.', 16, tree('built', [3, 9, 20, null, null, 15, 7], { hi: { 0: 'ok', 1: 'ok', 2: 'ok', 5: 'ok', 6: 'ok' } }));
  },
});

// ---------- 297 · Serialize and Deserialize Binary Tree ----------
addA2Z({
  n: 297, slug: 'serialize-and-deserialize-binary-tree', title: 'Serialize and deserialize Binary Tree', topic: T, diff: 'Hard',
  ask: 'Encode a binary tree into a string and decode that string back into an identical binary tree.',
  input: 'root = [1, 2, 3, null, null, 4, 5]',
  idea: 'Preorder DFS with "#" markers for null spots uniquely encodes both values and shape, so decoding mirrors encoding.',
  time: 'O(n)', space: 'O(n)',
  code: `
def codec(root):
    parts = []
    def enc(node):
        if not node:
            parts.append("#")
            return
        parts.append(str(node.val))
        enc(node.left)
        enc(node.right)
    enc(root)
    tokens = ",".join(parts).split(",")
    idx = 0
    def dec():
        nonlocal idx
        val = tokens[idx]
        idx += 1
        if val == "#": return None
        node = TreeNode(int(val))
        node.left = dec()
        node.right = dec()
        return node
    return dec()`,
  java: J`
public TreeNode codec(TreeNode root) { //@1
    List<String> parts = new ArrayList<>(); //@2
    enc(root, parts); //@10
    String[] tokens = String.join(",", parts).split(","); //@11
    return dec(tokens, new int[]{0}); //@12,22
}
private void enc(TreeNode node, List<String> parts) { //@3
    if (node == null) { parts.add("#"); return; } //@4,5,6
    parts.add(String.valueOf(node.val)); //@7
    enc(node.left, parts); //@8
    enc(node.right, parts); //@9
}
private TreeNode dec(String[] tokens, int[] idx) { //@13
    String val = tokens[idx[0]++]; //@14,15,16
    if (val.equals("#")) return null; //@17
    TreeNode node = new TreeNode(Integer.parseInt(val)); //@18
    node.left = dec(tokens, idx); //@19
    node.right = dec(tokens, idx); //@20
    return node; //@21
}`,
  easy: [
    [9, 'Write every node in preorder, putting "#" whenever a child is empty.'],
    [11, 'Join with commas to serialize, then split by commas to read tokens back.'],
    [21, 'Decode in the exact same preorder: "#" returns None, otherwise build the node and both children.'],
  ],
  quiz: [
    { at: 1, q: 'Why do we write "#" for empty children?', o: ['To shorten the string', 'Without null markers, shape is ambiguous', 'Java requires #'], a: 1, why: 'Preorder with null markers uniquely determines the exact structure of the tree.' },
    { at: 3, q: 'During decoding, what does encountering "#" immediately do?', o: ['Returns None', 'Skips two tokens', 'Rebuilds the root'], a: 0, why: 'Each "#" marks an empty child branch and terminates that recursive call.' },
  ],
  build: {
    in: () => [treeOf([1, 2, 3, null, null, 4, 5])],
    lib: nodeLib,
    out: (_, r) => heapOf(r).items,
    lines: [
      [5, 'What marker encodes an empty node?', '"#" preserves the exact tree shape.'],
      [7, 'Emit the current node value before its children.', 'Preorder matches the decoder order.'],
      [18, 'Create a node from the parsed integer token.', 'Each non-# token becomes a tree node.'],
      [19, 'Rebuild the left subtree first.', 'Decoder reads left before right, matching enc.'],
      [20, 'Then rebuild the right subtree.', 'Both subtrees restore the original tree.'],
    ],
    traps: [
      [5, 'return;', 'return', 'Skipping "#" loses null positions, so the decoder cannot rebuild the shape.'],
      [19, 'node.right = dec(tokens, idx);', 'node.right = dec()', 'Decoding right before left swaps every subtree into a mirror image.'],
    ],
  },
  want: '[1, 2, 3, None, None, 4, 5]',
  more: [[() => [treeOf([1, null, 2, null, null, 3])], '[1, None, 2, None, None, 3]']],
  run(t) {
    const a = [1, 2, 3, null, null, 4, 5];
    const toks = ['1', '2', '#', '#', '3', '4', '#', '#', '5', '#', '#'];
    t('Encode with preorder', 'Visit root, left, right, writing "#" for every empty spot.', 7, tree('tree', a, { hi: { 0: 'on' } }), arr('tokens', ['1']));
    t('Serialized stream', 'All 5 nodes and 6 null markers captured unambiguously.', 11, tree('tree', a, { hi: { 0: 'ok', 1: 'ok', 2: 'ok', 5: 'ok', 6: 'ok' } }), arr('tokens', toks, { hi: all(toks.length, 'ok') }));
    t('Decode "#"', 'Reading tokens in order: 2\'s children are both "#", so 2 is a leaf.', 17, arr('tokens', toks, { hi: { 1: 'ok', 2: 'bad', 3: 'bad' } }), tree('rebuilt', [1, 2]));
    t('Deserialized', 'Original tree restored identically.', 22, tree('rebuilt', a, { hi: { 0: 'ok', 1: 'ok', 2: 'ok', 5: 'ok', 6: 'ok' } }));
  },
});

// ---------- 114 · Flatten Binary Tree to Linked List ----------
addA2Z({
  n: 114, slug: 'flatten-binary-tree-to-linked-list', title: 'Flatten Binary Tree to LinkedList', topic: T, diff: 'Medium',
  ask: 'Flatten the tree in place into a right-skewed linked list following preorder (every left pointer becomes null).',
  input: 'root = [1, 2, 5, 3, 4, null, 6]',
  idea: 'Walk in reverse preorder (right, left, root) keeping prev as the head of the already-flattened tail. Point node.right = prev and node.left = None.',
  time: 'O(n)', space: 'O(height)',
  code: `
def flatten(root):
    prev = None
    def dfs(node):
        nonlocal prev
        if not node: return
        dfs(node.right)
        dfs(node.left)
        node.right = prev
        node.left = None
        prev = node
    dfs(root)
    return root`,
  java: J`
TreeNode prev = null; //@2
public TreeNode flatten(TreeNode root) { //@1
    dfs(root); //@11
    return root; //@12
}
private void dfs(TreeNode node) { //@3
    if (node == null) return; //@5
    dfs(node.right); //@6
    dfs(node.left); //@7
    node.right = prev; //@8
    node.left = null; //@9
    prev = node; //@10
}`,
  easy: [
    [2, 'Keep prev pointing to the front of the finished list (starts empty).'],
    [7, 'Walk backward through preorder: visit right first, then left.'],
    [10, 'Link this node.right to prev, clear node.left, and move prev to this node.'],
  ],
  quiz: [
    { at: 1, q: 'Which node is processed first in reverse preorder (right, left, root)?', o: ['Root 1', 'Node 6', 'Node 3'], a: 1, why: 'Going right before left reaches 6 first, which becomes the tail of the flattened list.' },
    { at: 4, q: 'After rewiring node.right = prev, why must we set node.left = None?', o: ['To avoid stale left links', 'To delete the tree', 'Because prev is null'], a: 0, why: 'The flattened list must have only right pointers and null left pointers everywhere.' },
  ],
  build: {
    in: () => [treeOf([1, 2, 5, 3, 4, null, 6])],
    out: (_, r) => flatTree(r),
    lines: [
      [6, 'Which side must reverse preorder visit first?', 'Visiting right before left builds the list from tail to head.'],
      [7, 'Which side comes next?', 'Left nodes attach just ahead of right nodes.'],
      [8, 'Rewire this node to point to the already-flattened tail.', 'Each node hooks onto prev.'],
      [[9, 10], 'Clear the left pointer and advance prev.', 'No left links remain and prev moves to this node.'],
    ],
    traps: [
      [6, 'dfs(node.left);', 'dfs(node.left)', 'Visiting left before right flattens in the wrong order.'],
      [[9, 10], 'node.left = prev;\nprev = node;', 'node.left = prev\nprev = node', 'Leaving left pointers non-null breaks the linked-list invariant.'],
    ],
  },
  want: '[1, 2, 3, 4, 5, 6]',
  more: [[() => [treeOf([1, 2, 3])], '[1, 2, 3]']],
  run(t) {
    const a = [1, 2, 5, 3, 4, null, 6];
    const chain = [];
    t('Reverse preorder', 'Visit right, then left, then root, stitching each node onto prev.', 2, tree('tree', a), arr('list', chain));
    [6, 5, 4, 3, 2, 1].forEach((v) => {
      chain.unshift(v);
      t(`Attach ${v}`, `Set ${v}.right = prev, ${v}.left = None, prev = ${v}.`, 10, tree('tree', a, { hi: { [a.indexOf(v)]: 'ok' } }), arr('list', chain, { hi: { 0: 'ok' } }));
    });
    t('Flattened!', 'Right-pointer chain follows exact preorder: 1 → 2 → 3 → 4 → 5 → 6.', 12, arr('list', chain, { hi: all(chain.length, 'ok') }));
  },
});
