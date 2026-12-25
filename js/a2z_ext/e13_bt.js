// Step 13 : Binary Trees [Traversals, Medium and Hard Problems] — 11 non-LeetCode A2Z entries (a108–a118)
import { addExt } from './reg.js';
import { arr, all, has, L, R, map, tree, vars } from '../trace.js';
import { Obj, treeOf } from '../pyrun.js';

const T = 'Step 13 : Binary Trees [Traversals, Medium and Hard Problems]';
const J = (s) => s[0].replace(/^\n/, '');
const C = String.raw;
const nodeLib = {
  TreeNode: (val, left = null, right = null) => new Obj(null, { val, left, right }),
  Node: (val, left = null, right = null) => new Obj(null, { val, left, right }),
};

// ---------- a108 · Introduction to Trees ----------
addExt({
  n: 'a108',
  slug: 'intro-to-trees',
  title: 'Introduction to Trees',
  topic: T,
  diff: 'Easy',
  url: 'https://takeuforward.org/binary-tree/introduction-to-trees/',
  ask: 'Given a 1-indexed level `i`, return the maximum number of nodes possible on that level of a binary tree.',
  input: 'i = 4',
  idea: 'Level 1 holds only the root (1 node). Each deeper level can double the previous count, so level `i` holds at most `2^(i - 1)` nodes.',
  time: 'O(i)',
  space: 'O(1)',
  code: `
def countNodes(i):
    ans = 1
    for _ in range(i - 1):
        ans *= 2
    return ans`,
  cpp: C`
int countNodes(int i) { //@1
    int ans = 1; //@2
    for (int k = 0; k < i - 1; k++) { //@3
        ans *= 2; //@4
    }
    return ans; //@5
}`.replace(/^\n/, ''),
  cppTraps: [
    'for (int k = 0; k < i; k++) {',
    'ans += 2;',
  ],
  java: J`
public int countNodes(int i) { //@1
    int ans = 1; //@2
    for (int k = 0; k < i - 1; k++) { //@3
        ans *= 2; //@4
    }
    return ans; //@5
}`,
  easy: [
    [2, 'Level 1 has only the root, so start with 1 node.'],
    [3, 'Repeat `i - 1` times to step down from level 1 to level `i`.'],
    [4, 'Every node can have at most 2 children, so double the count each level.'],
  ],
  quiz: [
    { at: 2, q: 'How many nodes can sit on level 1 (the root level)?', o: ['0', '1', '2'], a: 1, why: 'A binary tree starts with a single root node at level 1.' },
    { at: 4, q: 'Why does the loop run `i - 1` times instead of `i` times?', o: ['Level 1 is already counted by ans = 1', 'Leaves cannot have children', 'To avoid integer overflow'], a: 0, why: 'Because `ans` starts at level 1 (1 node), we only double `i - 1` times to reach level `i`.' },
  ],
  build: {
    in: () => [4],
    lines: [
      [2, 'How many nodes are on level 1?', 'The root level starts with 1 node.'],
      [3, 'How many times do we move down a level?', 'Stepping from level 1 to level `i` takes `i - 1` doublings.'],
      [4, 'How does the node capacity grow each level?', 'Each parent splits into at most 2 children, doubling the count.'],
      [5, 'Return the computed level capacity.', 'After `i - 1` doublings, `ans` equals `2^(i - 1)`.'],
    ],
    traps: [
      [3, 'for (int k = 0; k < i; k++) {', 'for _ in range(i):', 'Running `i` times doubles once too often, giving `2^i` instead of `2^(i - 1)`.'],
      [4, 'ans += 2;', 'ans += 2', 'Adding 2 grows linearly (1, 3, 5, 7) instead of doubling (1, 2, 4, 8).'],
    ],
  },
  want: '8',
  more: [[[1], '1'], [[5], '16']],
  run(t) {
    const a = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
    t('Level 1 holds 1 node', 'Start with the root at level 1: `ans = 1`.', 2, tree('tree', a, { hi: { 0: 'ok' }, tag: { 0: 'L1' } }), vars({ i: 4, level: 1, ans: 1 }));
    let ans = 1;
    const levels = [[0], [1, 2], [3, 4, 5, 6], [7, 8, 9, 10, 11, 12, 13, 14]];
    for (let lv = 2; lv <= 4; lv++) {
      ans *= 2;
      const hi = {}, tag = {};
      levels[lv - 1].forEach((idx) => { hi[idx] = 'on'; tag[idx] = `L${lv}`; });
      t(`Level ${lv}: ${ans} nodes`, `Each node on level ${lv - 1} can spawn 2 children, so ` + `ans = ${ans}.`, 4, tree('tree', a, { hi, tag }), vars({ i: 4, level: lv, ans }));
    }
    const hi = {};
    levels[3].forEach((idx) => { hi[idx] = 'ok'; });
    t('Answer: 8', 'Level 4 of a binary tree can hold at most `2^(4 - 1) = 8` nodes.', 5, tree('tree', a, { hi }), vars({ i: 4, ans: 8 }));
  },
});

// ---------- a109 · Binary Tree Representation in C++ ----------
addExt({
  n: 'a109',
  slug: 'binary-tree-representation-cpp',
  title: 'Binary Tree Representation in C++',
  topic: T,
  diff: 'Easy',
  url: 'https://takeuforward.org/binary-tree/binary-tree-representation-in-c/',
  ask: 'Represent a binary tree node with `val`, `left`, and `right` pointers. Build a 4-node tree from `vals` and return `[root, left, right, left.left]`.',
  input: 'vals = [1, 2, 3, 4]',
  idea: 'Allocate each node with `left` and `right` set to null, then wire `root->left`, `root->right`, and `root->left->left` using pointer links.',
  time: 'O(1)',
  space: 'O(1)',
  code: `
def buildTree(vals):
    root = TreeNode(vals[0])
    root.left = TreeNode(vals[1])
    root.right = TreeNode(vals[2])
    root.left.left = TreeNode(vals[3])
    return [root.val, root.left.val, root.right.val, root.left.left.val]`,
  cpp: C`
vector<int> buildTree(const vector<int>& vals) { //@1
    TreeNode* root = new TreeNode(vals[0]); //@2
    root->left = new TreeNode(vals[1]); //@3
    root->right = new TreeNode(vals[2]); //@4
    root->left->left = new TreeNode(vals[3]); //@5
    return {root->val, root->left->val, root->right->val, root->left->left->val}; //@6
}`.replace(/^\n/, ''),
  cppTraps: [
    'root->left = new TreeNode(vals[2]);',
    'root->right->left = new TreeNode(vals[3]);',
  ],
  java: J`
public List<Integer> buildTree(int[] vals) { //@1
    TreeNode root = new TreeNode(vals[0]); //@2
    root.left = new TreeNode(vals[1]); //@3
    root.right = new TreeNode(vals[2]); //@4
    root.left.left = new TreeNode(vals[3]); //@5
    return List.of(root.val, root.left.val, root.right.val, root.left.left.val); //@6
}`,
  easy: [
    [2, 'Create the root node from `vals[0]` with both child pointers empty.'],
    [3, 'Allocate `vals[1]` and attach it to `root->left`.'],
    [5, 'Follow `root->left` and attach `vals[3]` as its left child.'],
  ],
  quiz: [
    { at: 2, q: 'Before linking children, what are `root->left` and `root->right`?', o: ['Equal to `root`', 'Null pointers', 'Garbage values'], a: 1, why: 'The node constructor initializes both child pointers to `nullptr`.' },
    { at: 4, q: 'Which pointer path reaches node 4?', o: ['`root->right->left`', '`root->left->left`', '`root->left->right`'], a: 1, why: 'Node 4 is attached to the `left` pointer of `root->left` (node 2).' },
  ],
  build: {
    lib: nodeLib,
    in: () => [[1, 2, 3, 4]],
    lines: [
      [2, 'Which node must exist first?', 'The root must be allocated before attaching any children.'],
      [3, 'Attach the left child of the root.', 'Creating `root->left` also gives us the parent for node 4.'],
      [5, 'Attach the fourth value under `root->left`.', 'Following the `left` pointer twice links `root->left->left`.'],
      [6, 'Read back all four node values.', 'Walking the pointers confirms the exact structure built.'],
    ],
    traps: [
      [3, 'root.left = new TreeNode(vals[2]);', 'root.left = TreeNode(vals[2])', 'Using `vals[2]` here puts the right child value on the left branch.'],
      [5, 'root.right.left = new TreeNode(vals[3]);', 'root.right.left = TreeNode(vals[3])', 'Attaching under `root->right` leaves `root->left->left` null and crashes on readback.'],
    ],
  },
  want: '[1, 2, 3, 4]',
  more: [[[[10, 20, 30, 40]], '[10, 20, 30, 40]']],
  run(t) {
    const vals = [1, 2, 3, 4];
    t('Input array', 'We will wire these 4 values into a linked node structure.', 1, tree('tree', [1]), arr('vals', vals), vars({ root: 'null' }));
    t('Create root (1)', 'Allocate `root = new TreeNode(1)` with `left = right = nullptr`.', 2, tree('tree', [1], { hi: { 0: 'on' }, tag: { 0: 'root' } }), arr('vals', vals, { hi: { 0: 'ok' } }));
    t('Attach root->left (2)', 'Allocate `2` and store its pointer in `root->left`.', 3, tree('tree', [1, 2], { hi: { 0: 'ok', 1: 'on' }, tag: { 1: 'left' } }), arr('vals', vals, { hi: { 1: 'ok' } }));
    t('Attach root->right (3)', 'Allocate `3` and store its pointer in `root->right`.', 4, tree('tree', [1, 2, 3], { hi: { 0: 'ok', 1: 'ok', 2: 'on' }, tag: { 2: 'right' } }), arr('vals', vals, { hi: { 2: 'ok' } }));
    t('Attach root->left->left (4)', 'Follow `root->left` and link `4` as its `left` child.', 5, tree('tree', [1, 2, 3, 4], { hi: { 3: 'on' }, tag: { 3: 'L->L' } }), arr('vals', vals, { hi: { 3: 'ok' } }));
    t('Tree represented', 'Return `[1, 2, 3, 4]` by reading through the node pointers.', 6, tree('tree', [1, 2, 3, 4], { hi: all(4, 'ok') }), arr('result', [1, 2, 3, 4], { hi: all(4, 'ok') }));
  },
});

// ---------- a110 · Binary Tree Representation in Java ----------
addExt({
  n: 'a110',
  slug: 'binary-tree-representation-java',
  title: 'Binary Tree Representation in Java',
  topic: T,
  diff: 'Easy',
  url: 'https://takeuforward.org/binary-tree/binary-tree-representation-in-java/',
  ask: 'Represent a binary tree node in Java using object references (`data`, `left`, `right`). Build a 4-node tree with `root.left.right` set and return `[root, left, right, left.right]`.',
  input: 'vals = [1, 2, 3, 5]',
  idea: 'Instantiate each `Node` object and link children via dot references: `root.left`, `root.right`, and `root.left.right`.',
  time: 'O(1)',
  space: 'O(1)',
  code: `
def createTree(vals):
    root = Node(vals[0])
    root.left = Node(vals[1])
    root.right = Node(vals[2])
    root.left.right = Node(vals[3])
    return [root.val, root.left.val, root.right.val, root.left.right.val]`,
  cpp: C`
vector<int> createTree(const vector<int>& vals) { //@1
    Node* root = new Node(vals[0]); //@2
    root->left = new Node(vals[1]); //@3
    root->right = new Node(vals[2]); //@4
    root->left->right = new Node(vals[3]); //@5
    return {root->val, root->left->val, root->right->val, root->left->right->val}; //@6
}`.replace(/^\n/, ''),
  cppTraps: [
    'root->left = new Node(vals[0]);',
    'root->left->left = new Node(vals[3]);',
  ],
  java: J`
public List<Integer> createTree(int[] vals) { //@1
    Node root = new Node(vals[0]); //@2
    root.left = new Node(vals[1]); //@3
    root.right = new Node(vals[2]); //@4
    root.left.right = new Node(vals[3]); //@5
    return List.of(root.val, root.left.val, root.right.val, root.left.right.val); //@6
}`,
  easy: [
    [2, 'Create the root `Node` object with `vals[0]`.'],
    [3, 'Point `root.left` to a new `Node` holding `vals[1]`.'],
    [5, 'Set the right child reference of `root.left` to `vals[3]`.'],
  ],
  quiz: [
    { at: 2, q: 'In Java, what replaces C++ pointer arrow `root->left`?', o: ['`root::left`', '`root.left`', '`*root.left`'], a: 1, why: 'Java has object references instead of raw pointers, so fields are accessed with dot notation.' },
    { at: 4, q: 'Which slot in the level-order array holds `root.left.right` (node 5)?', o: ['Index 3', 'Index 4', 'Index 5'], a: 1, why: 'For index `i = 1` (node 2), its right child sits at `2 * 1 + 2 = 4`.' },
  ],
  build: {
    lib: nodeLib,
    in: () => [[1, 2, 3, 5]],
    lines: [
      [2, 'Create the root object first.', 'Every child reference hangs off `root`.'],
      [3, 'Create the left child object.', '`root.left` must exist before setting `root.left.right`.'],
      [5, 'Link the right child of `root.left`.', 'Dot chaining reaches two levels down to attach `5`.'],
      [6, 'Return the four node values.', 'Reads every linked reference in the tree.'],
    ],
    traps: [
      [3, 'root.left = new Node(vals[0]);', 'root.left = Node(vals[0])', 'Duplicates the root value instead of storing `vals[1]` in `root.left`.'],
      [5, 'root.left.left = new Node(vals[3]);', 'root.left.left = Node(vals[3])', 'Attaches `5` to the left side instead of `root.left.right`, leaving `right` null.'],
    ],
  },
  want: '[1, 2, 3, 5]',
  more: [[[[7, 4, 9, 6]], '[7, 4, 9, 6]']],
  run(t) {
    const vals = [1, 2, 3, 5];
    t('Input values', 'Create linked Java `Node` objects for these 4 values.', 1, tree('tree', [1]), arr('vals', vals), vars({ root: 'null' }));
    t('new Node(1)', 'Instantiate `root` with `left = right = null`.', 2, tree('tree', [1], { hi: { 0: 'on' }, tag: { 0: 'root' } }), arr('vals', vals, { hi: { 0: 'ok' } }));
    t('root.left = new Node(2)', 'Link node 2 to `root.left`.', 3, tree('tree', [1, 2], { hi: { 0: 'ok', 1: 'on' }, tag: { 1: 'left' } }), arr('vals', vals, { hi: { 1: 'ok' } }));
    t('root.right = new Node(3)', 'Link node 3 to `root.right`.', 4, tree('tree', [1, 2, 3], { hi: { 0: 'ok', 1: 'ok', 2: 'on' }, tag: { 2: 'right' } }), arr('vals', vals, { hi: { 2: 'ok' } }));
    t('root.left.right = new Node(5)', 'Leave `2.left` null and point `2.right` to node 5.', 5, tree('tree', [1, 2, 3, null, 5], { hi: { 4: 'on' }, tag: { 4: 'L.R' } }), arr('vals', vals, { hi: { 3: 'ok' } }));
    t('Done', 'All 4 references are linked: `[1, 2, 3, 5]`.', 6, tree('tree', [1, 2, 3, null, 5], { hi: { 0: 'ok', 1: 'ok', 2: 'ok', 4: 'ok' } }), arr('result', [1, 2, 3, 5], { hi: all(4, 'ok') }));
  },
});

// ---------- a111 · Binary Tree Traversals in Binary Tree ----------
addExt({
  n: 'a111',
  slug: 'binary-tree-traversals-overview',
  title: 'Binary Tree Traversals in Binary Tree',
  topic: T,
  diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/pre%2C-post%2C-inorder-in-one-traversal',
  ask: 'Return all three depth-first traversals of a binary tree: `[preorder, inorder, postorder]`.',
  input: 'root = [1, 2, 3, 4, 5]',
  idea: 'Every DFS visits each node three times: on arrival (preorder), after returning from the left subtree (inorder), and after returning from the right subtree (postorder).',
  time: 'O(n)',
  space: 'O(height)',
  code: `
def allTraversals(root):
    pre, ino, post = [], [], []
    def dfs(node):
        if not node: return
        pre.append(node.val)
        dfs(node.left)
        ino.append(node.val)
        dfs(node.right)
        post.append(node.val)
    dfs(root)
    return [pre, ino, post]`,
  cpp: C`
vector<vector<int>> allTraversals(TreeNode* root) { //@1
    vector<int> pre, ino, post; //@2
    dfs(root, pre, ino, post); //@10
    return {pre, ino, post}; //@11
}
void dfs(TreeNode* node, vector<int>& pre, vector<int>& ino, vector<int>& post) { //@3
    if (!node) return; //@4
    pre.push_back(node->val); //@5
    dfs(node->left, pre, ino, post); //@6
    ino.push_back(node->val); //@7
    dfs(node->right, pre, ino, post); //@8
    post.push_back(node->val); //@9
}`.replace(/^\n/, ''),
  cppTraps: [
    'dfs(node->right, pre, ino, post);',
    'post.push_back(node->val);',
  ],
  java: J`
public List<List<Integer>> allTraversals(TreeNode root) { //@1
    List<Integer> pre = new ArrayList<>(), ino = new ArrayList<>(), post = new ArrayList<>(); //@2
    dfs(root, pre, ino, post); //@10
    return List.of(pre, ino, post); //@11
}
private void dfs(TreeNode node, List<Integer> pre, List<Integer> ino, List<Integer> post) { //@3
    if (node == null) return; //@4
    pre.add(node.val); //@5
    dfs(node.left, pre, ino, post); //@6
    ino.add(node.val); //@7
    dfs(node.right, pre, ino, post); //@8
    post.add(node.val); //@9
}`,
  easy: [
    [5, 'On first arrival (before left), record into preorder.'],
    [7, 'Between left and right, record into inorder.'],
    [9, 'After both subtrees finish, record into postorder.'],
  ],
  quiz: [
    { at: 2, q: 'When is a node added to `ino` (inorder)?', o: ['Before going left', 'Between left and right calls', 'After both children return'], a: 1, why: 'Inorder is Left -> Root -> Right, so the node is recorded after its left subtree finishes.' },
    { at: 6, q: 'In a leaf node like 4, what order is it added to the three lists?', o: ['pre, ino, post', 'post, ino, pre', 'ino, pre, post'], a: 0, why: 'Both child calls return immediately on null, so the leaf hits lines 5, 7, and 9 in sequence.' },
  ],
  build: {
    in: () => [treeOf([1, 2, 3, 4, 5])],
    lines: [
      [4, 'Base case for recursion.', 'Empty pointers return without accessing `node.val`.'],
      [5, 'First visit: before going left.', 'Preorder records each node upon arrival.'],
      [6, 'Explore the left subtree first.', 'Left finishes before inorder can record the node.'],
      [7, 'Second visit: between left and right.', 'Inorder records the node right after its left subtree.'],
      [8, 'Explore the right subtree next.', 'Right finishes before postorder can record the node.'],
      [9, 'Third visit: after both children finish.', 'Postorder records the node last, just before returning.'],
    ],
    traps: [
      [6, 'dfs(node.right, pre, ino, post);', 'dfs(node.right)', 'Recursing right first flips the traversal order of every subtree.'],
      [7, 'post.add(node.val);', 'post.append(node.val)', 'Appending to `post` between subtrees leaves `ino` empty and duplicates values in `post`.'],
    ],
  },
  want: '[[1, 2, 4, 5, 3], [4, 2, 5, 1, 3], [4, 5, 2, 3, 1]]',
  more: [[() => [treeOf([1, 3, 2, null, null, 4])], '[[1, 3, 2, 4], [3, 1, 4, 2], [3, 4, 2, 1]]']],
  run(t) {
    const a = [1, 2, 3, 4, 5], pre = [], ino = [], post = [], hi = {};
    t('Three visits per node', 'Each recursive call hits preorder, inorder, and postorder in order.', 2, tree('tree', a), arr('pre', pre), arr('ino', ino), arr('post', post));
    const go = (i) => {
      if (!has(a, i)) return;
      pre.push(a[i]); hi[i] = 'on';
      t(`Preorder ${a[i]}`, `1st visit to ${a[i]}: append to pre.`, 5, tree('tree', a, { hi: { ...hi }, tag: { [i]: 'pre' } }), arr('pre', pre, { hi: { [pre.length - 1]: 'on' } }), arr('ino', ino), arr('post', post));
      go(L(i));
      ino.push(a[i]);
      t(`Inorder ${a[i]}`, `2nd visit to ${a[i]} (left done): append to ino.`, 7, tree('tree', a, { hi: { ...hi }, tag: { [i]: 'ino' } }), arr('pre', pre), arr('ino', ino, { hi: { [ino.length - 1]: 'on' } }), arr('post', post));
      go(R(i));
      post.push(a[i]); hi[i] = 'ok';
      t(`Postorder ${a[i]}`, `3rd visit to ${a[i]} (both done): append to post.`, 9, tree('tree', a, { hi: { ...hi }, tag: { [i]: 'post' } }), arr('pre', pre), arr('ino', ino), arr('post', post, { hi: { [post.length - 1]: 'ok' } }));
    };
    go(0);
    t('All three complete', 'One DFS pass collected preorder, inorder, and postorder.', 11, tree('tree', a, { hi }), arr('pre', pre, { hi: all(pre.length, 'ok') }), arr('ino', ino, { hi: all(ino.length, 'ok') }), arr('post', post, { hi: all(post.length, 'ok') }));
  },
});

// ---------- a112 · Preorder, Inorder, and Postorder Traversal in one Traversal ----------
addExt({
  n: 'a112',
  slug: 'pre-in-post-one-traversal',
  title: 'Preorder, Inorder, and Postorder Traversal in one Traversal',
  topic: T,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/pre,-post,-inorder-in-one-traversal',
  ask: 'Compute preorder, inorder, and postorder traversals iteratively in a single pass using one stack.',
  input: 'root = [1, 2, 3, 4, 5]',
  idea: 'Store `(node, state)` on a stack. State 1 records preorder, upgrades to state 2, and pushes left. State 2 records inorder, upgrades to state 3, and pushes right. State 3 records postorder.',
  time: 'O(n)',
  space: 'O(n)',
  code: `
def oneTraversal(root):
    if not root: return [[], [], []]
    pre, ino, post = [], [], []
    st = [[root, 1]]
    while st:
        node, state = st.pop()
        if state == 1:
            pre.append(node.val)
            st.append([node, 2])
            if node.left: st.append([node.left, 1])
        elif state == 2:
            ino.append(node.val)
            st.append([node, 3])
            if node.right: st.append([node.right, 1])
        else:
            post.append(node.val)
    return [pre, ino, post]`,
  cpp: C`
vector<vector<int>> oneTraversal(TreeNode* root) { //@1
    if (!root) return {{}, {}, {}}; //@2
    vector<int> pre, ino, post; //@3
    stack<pair<TreeNode*, int>> st; //@4
    st.push({root, 1}); //@4
    while (!st.empty()) { //@5
        auto [node, state] = st.top(); st.pop(); //@6
        if (state == 1) { //@7
            pre.push_back(node->val); //@8
            st.push({node, 2}); //@9
            if (node->left) st.push({node->left, 1}); //@10
        } else if (state == 2) { //@11
            ino.push_back(node->val); //@12
            st.push({node, 3}); //@13
            if (node->right) st.push({node->right, 1}); //@14
        } else { //@15
            post.push_back(node->val); //@16
        }
    }
    return {pre, ino, post}; //@17
}`.replace(/^\n/, ''),
  cppTraps: [
    'if (node->left) st.push({node->left, 2});',
    'st.push({node, 2});',
  ],
  java: J`
public List<List<Integer>> oneTraversal(TreeNode root) { //@1
    if (root == null) return List.of(List.of(), List.of(), List.of()); //@2
    List<Integer> pre = new ArrayList<>(), ino = new ArrayList<>(), post = new ArrayList<>(); //@3
    Deque<Object[]> st = new ArrayDeque<>(); //@4
    st.push(new Object[]{root, 1}); //@4
    while (!st.isEmpty()) { //@5
        Object[] cur = st.pop(); //@6
        TreeNode node = (TreeNode) cur[0]; int state = (int) cur[1]; //@6
        if (state == 1) { //@7
            pre.add(node.val); //@8
            st.push(new Object[]{node, 2}); //@9
            if (node.left != null) st.push(new Object[]{node.left, 1}); //@10
        } else if (state == 2) { //@11
            ino.add(node.val); //@12
            st.push(new Object[]{node, 3}); //@13
            if (node.right != null) st.push(new Object[]{node.right, 1}); //@14
        } else { //@15
            post.add(node.val); //@16
        }
    }
    return List.of(pre, ino, post); //@17
}`,
  easy: [
    [4, 'Seed the stack with `(root, 1)` to begin in preorder state.'],
    [9, 'Push the current node back with state 2 BEFORE pushing its left child so left finishes first.'],
    [13, 'Push the current node back with state 3 BEFORE pushing its right child so right finishes first.'],
  ],
  quiz: [
    { at: 2, q: 'In state 1, why must `[node, 2]` be pushed before `[node.left, 1]`?', o: ['Stack is LIFO, so left must sit on top', 'To save memory', 'So right runs before left'], a: 0, why: 'We want to finish the entire left subtree before returning to `node` in state 2.' },
    { at: 5, q: 'What happens when a node is popped with state 3?', o: ['Push its right child', 'Append to postorder and do not re-push', 'Reset it to state 1'], a: 1, why: 'Both subtrees are already done, so state 3 records postorder and retires the node.' },
  ],
  build: {
    in: () => [treeOf([1, 2, 3, 4, 5])],
    lines: [
      [4, 'Initialize the stack with the root in state 1.', 'Every node enters the stack at state 1 (preorder).'],
      [6, 'Pop the top `(node, state)` entry.', 'Each iteration processes one visit stage of one node.'],
      [9, 'Upgrade the node from state 1 to state 2.', 'Putting state 2 underneath ensures left runs before inorder.'],
      [10, 'Schedule the left child on top of state 2.', 'The left subtree completes before we revisit this node.'],
      [13, 'Upgrade the node from state 2 to state 3.', 'Putting state 3 underneath ensures right runs before postorder.'],
      [14, 'Schedule the right child on top of state 3.', 'The right subtree completes before postorder records this node.'],
    ],
    traps: [
      [10, 'if (node.left != null) st.push(new Object[]{node.left, 2});', 'if node.left: st.append([node.left, 2])', 'Pushing the left child at state 2 skips its preorder visit completely.'],
      [13, 'st.push(new Object[]{node, 2});', 'st.append([node, 2])', 'Re-pushing state 2 instead of state 3 causes an infinite loop.'],
    ],
  },
  want: '[[1, 2, 4, 5, 3], [4, 2, 5, 1, 3], [4, 5, 2, 3, 1]]',
  more: [[() => [treeOf([1, null, 2, null, null, 3])], '[[1, 2, 3], [1, 3, 2], [3, 2, 1]]']],
  run(t) {
    const a = [1, 2, 3, 4, 5], pre = [], ino = [], post = [], hi = {};
    const st = [[0, 1]];
    const fmtSt = () => st.map(([i, s]) => `${a[i]}:${s}`);
    t('Seed stack', 'Start with `[1:1]` on the stack.', 4, tree('tree', a, { hi: { 0: 'on' }, tag: { 0: 's=1' } }), arr('stack', fmtSt()), arr('pre', pre), arr('ino', ino), arr('post', post));
    while (st.length) {
      const [i, state] = st.pop();
      if (state === 1) {
        pre.push(a[i]); hi[i] = 'on';
        st.push([i, 2]);
        if (has(a, L(i))) st.push([L(i), 1]);
        t(`Pop ${a[i]}:1 → pre`, `Record ${a[i]} in pre, push ${a[i]}:2${has(a, L(i)) ? ` then left ${a[L(i)]}:1` : ''}.`, 8, tree('tree', a, { hi: { ...hi }, tag: { [i]: 's=1' } }), arr('stack', fmtSt()), arr('pre', pre, { hi: { [pre.length - 1]: 'on' } }), arr('ino', ino), arr('post', post));
      } else if (state === 2) {
        ino.push(a[i]);
        st.push([i, 3]);
        if (has(a, R(i))) st.push([R(i), 1]);
        t(`Pop ${a[i]}:2 → ino`, `Record ${a[i]} in ino, push ${a[i]}:3${has(a, R(i)) ? ` then right ${a[R(i)]}:1` : ''}.`, 12, tree('tree', a, { hi: { ...hi }, tag: { [i]: 's=2' } }), arr('stack', fmtSt()), arr('pre', pre), arr('ino', ino, { hi: { [ino.length - 1]: 'on' } }), arr('post', post));
      } else {
        post.push(a[i]); hi[i] = 'ok';
        t(`Pop ${a[i]}:3 → post`, `Both subtrees done. Record ${a[i]} in post.`, 16, tree('tree', a, { hi: { ...hi }, tag: { [i]: 's=3' } }), arr('stack', fmtSt()), arr('pre', pre), arr('ino', ino), arr('post', post, { hi: { [post.length - 1]: 'ok' } }));
      }
    }
    t('All three complete', 'One iterative pass built all three traversals.', 17, tree('tree', a, { hi }), arr('pre', pre, { hi: all(pre.length, 'ok') }), arr('ino', ino, { hi: all(ino.length, 'ok') }), arr('post', post, { hi: all(post.length, 'ok') }));
  },
});

// ---------- a113 · Top View of Binary Tree ----------
addExt({
  n: 'a113',
  slug: 'top-view-of-binary-tree',
  title: 'Top View of Binary Tree',
  topic: T,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/top-view-of-bt',
  ask: 'Return the nodes visible when looking at the binary tree straight down from above, ordered from leftmost column to rightmost column.',
  input: 'root = [1, 2, 3, 4, 5, 6, 7]',
  idea: 'Run BFS tracking each node’s horizontal distance (`col`, root at 0, left `col - 1`, right `col + 1`). Because BFS visits top levels first, save only the first node seen for each `col`.',
  time: 'O(n log n)',
  space: 'O(n)',
  code: `
def topView(root):
    if not root: return []
    top = {}
    q = deque([[root, 0]])
    while q:
        node, col = q.popleft()
        if col not in top:
            top[col] = node.val
        if node.left: q.append([node.left, col - 1])
        if node.right: q.append([node.right, col + 1])
    return [top[c] for c in sorted(top)]`,
  cpp: C`
vector<int> topView(TreeNode* root) { //@1
    if (!root) return {}; //@2
    map<int, int> top; //@3
    queue<pair<TreeNode*, int>> q; //@4
    q.push({root, 0}); //@4
    while (!q.empty()) { //@5
        auto [node, col] = q.front(); q.pop(); //@6
        if (!top.count(col)) { //@7
            top[col] = node->val; //@8
        }
        if (node->left) q.push({node->left, col - 1}); //@9
        if (node->right) q.push({node->right, col + 1}); //@10
    }
    vector<int> ans; //@11
    for (auto& [c, v] : top) ans.push_back(v); //@11
    return ans; //@11
}`.replace(/^\n/, ''),
  cppTraps: [
    'if (true) {',
    'top[col] = col;',
  ],
  java: J`
public List<Integer> topView(TreeNode root) { //@1
    if (root == null) return List.of(); //@2
    Map<Integer, Integer> top = new TreeMap<>(); //@3
    Deque<Object[]> q = new ArrayDeque<>(); //@4
    q.offer(new Object[]{root, 0}); //@4
    while (!q.isEmpty()) { //@5
        Object[] cur = q.poll(); //@6
        TreeNode node = (TreeNode) cur[0]; int col = (int) cur[1]; //@6
        if (!top.containsKey(col)) { //@7
            top.put(col, node.val); //@8
        }
        if (node.left != null) q.offer(new Object[]{node.left, col - 1}); //@9
        if (node.right != null) q.offer(new Object[]{node.right, col + 1}); //@10
    }
    return new ArrayList<>(top.values()); //@11
}`,
  easy: [
    [4, 'Start BFS at the root with horizontal column `0`.'],
    [7, 'Keep only the first (highest) node reached in each column.'],
    [10, 'Left children step to `col - 1`; right children step to `col + 1`.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we use BFS instead of simple DFS here?', o: ['BFS uses less memory', 'BFS visits shallower nodes before deeper ones', 'DFS cannot track columns'], a: 1, why: 'With BFS, the very first time a column is visited is guaranteed to be at minimum depth.' },
    { at: 6, q: 'When node 5 arrives at column 0, why is it ignored?', o: ['It is a leaf', 'Column 0 already holds root 1', 'Its value is larger than 1'], a: 1, why: 'Node 1 sits directly above node 5 in column 0, blocking it from the top view.' },
  ],
  build: {
    in: () => [treeOf([1, 2, 3, 4, 5, 6, 7])],
    lines: [
      [4, 'Queue the root at column 0.', 'BFS needs a starting node and horizontal coordinate.'],
      [6, 'Pop the next `(node, col)` from the front.', 'Processing FIFO visits level by level from the top down.'],
      [7, 'Only write when this column is unseen.', 'Higher nodes must not be overwritten by deeper nodes below them.'],
      [8, 'Record the node for this column.', 'Stores the topmost visible value at `col`.'],
      [11, 'Return values sorted by column.', 'Horizontal distances range from leftmost to rightmost.'],
    ],
    traps: [
      [7, 'if (true) {', 'if True:', 'Always overwriting keeps the lowest node in each column (bottom view instead of top view).'],
      [8, 'top.put(col, col);', 'top[col] = col', 'Stores the column coordinate instead of the node value.'],
    ],
  },
  want: '[4, 2, 1, 3, 7]',
  more: [[() => [treeOf([1, 2, 3, 4, null, null, 5, 6])], '[6, 4, 2, 1, 3, 5]']],
  run(t) {
    const a = [1, 2, 3, 4, 5, 6, 7], top = new Map(), hi = {}, tag = {};
    const q = [[0, 0]];
    t('BFS with column', 'Root starts at `col = 0`. Going left subtracts 1; going right adds 1.', 4, tree('tree', a, { tag: { 0: 'c=0' } }), map('top', top));
    while (q.length) {
      const [i, col] = q.shift();
      tag[i] = `c=${col}`;
      const first = !top.has(col);
      if (first) { top.set(col, a[i]); hi[i] = 'ok'; } else hi[i] = 'on';
      const sortedTop = [...top.entries()].sort((x, y) => x[0] - y[0]);
      t(first ? `Keep ${a[i]} at col ${col}` : `Skip ${a[i]} (col ${col} taken)`, first ? `Column ${col} is empty, so ${a[i]} is visible from above.` : `Column ${col} already has ${top.get(col)} above ${a[i]}.`, first ? 8 : 7, tree('tree', a, { hi: { ...hi }, tag: { ...tag } }), map('top', sortedTop, { hi: first ? { [col]: 'ok' } : { [col]: 'on' } }));
      if (has(a, L(i))) q.push([L(i), col - 1]);
      if (has(a, R(i))) q.push([R(i), col + 1]);
    }
    const ans = [...top.entries()].sort((x, y) => x[0] - y[0]).map(([, v]) => v);
    t('Top view ready', `Sorted by column: [${ans.join(', ')}].`, 11, tree('tree', a, { hi, tag }), arr('ans', ans, { hi: all(ans.length, 'ok') }));
  },
});

// ---------- a114 · Bottom View of Binary Tree ----------
addExt({
  n: 'a114',
  slug: 'bottom-view-of-binary-tree',
  title: 'Bottom View of Binary Tree',
  topic: T,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/bottom-view-of-bt',
  ask: 'Return the nodes visible when looking at the binary tree from below, ordered from leftmost column to rightmost column (rightmost wins ties).',
  input: 'root = [1, 2, 3, 4, 5, 6, 7]',
  idea: 'Use the exact same BFS with horizontal distance `col`, except always overwrite `bot[col] = node.val` so deeper (and later, rightmost) nodes win.',
  time: 'O(n log n)',
  space: 'O(n)',
  code: `
def bottomView(root):
    if not root: return []
    bot = {}
    q = deque([[root, 0]])
    while q:
        node, col = q.popleft()
        bot[col] = node.val
        if node.left: q.append([node.left, col - 1])
        if node.right: q.append([node.right, col + 1])
    return [bot[c] for c in sorted(bot)]`,
  cpp: C`
vector<int> bottomView(TreeNode* root) { //@1
    if (!root) return {}; //@2
    map<int, int> bot; //@3
    queue<pair<TreeNode*, int>> q; //@4
    q.push({root, 0}); //@4
    while (!q.empty()) { //@5
        auto [node, col] = q.front(); q.pop(); //@6
        bot[col] = node->val; //@7
        if (node->left) q.push({node->left, col - 1}); //@8
        if (node->right) q.push({node->right, col + 1}); //@9
    }
    vector<int> ans; //@10
    for (auto& [c, v] : bot) ans.push_back(v); //@10
    return ans; //@10
}`.replace(/^\n/, ''),
  cppTraps: [
    'if (!bot.count(col)) bot[col] = node->val;',
    'auto [node, col] = q.back(); q.pop();',
  ],
  java: J`
public List<Integer> bottomView(TreeNode root) { //@1
    if (root == null) return List.of(); //@2
    Map<Integer, Integer> bot = new TreeMap<>(); //@3
    Deque<Object[]> q = new ArrayDeque<>(); //@4
    q.offer(new Object[]{root, 0}); //@4
    while (!q.isEmpty()) { //@5
        Object[] cur = q.poll(); //@6
        TreeNode node = (TreeNode) cur[0]; int col = (int) cur[1]; //@6
        bot.put(col, node.val); //@7
        if (node.left != null) q.offer(new Object[]{node.left, col - 1}); //@8
        if (node.right != null) q.offer(new Object[]{node.right, col + 1}); //@9
    }
    return new ArrayList<>(bot.values()); //@10
}`,
  easy: [
    [4, 'Begin BFS at the root with column `0`.'],
    [7, 'Always overwrite `bot[col]` so the lowest (and rightmost on ties) node survives.'],
    [10, 'Read columns in sorted order from left to right.'],
  ],
  quiz: [
    { at: 2, q: 'What is the one-line difference from Top View?', o: ['Use a stack instead of a queue', 'Always overwrite `bot[col]` instead of keeping the first', 'Start `col` at 1'], a: 1, why: 'Overwriting during level-order BFS ensures the deepest and rightmost node in each column remains.' },
    { at: 7, q: 'Why does node 6 beat node 5 at column 0?', o: ['6 is larger', 'BFS visits 6 after 5 at the same depth', '6 is a root'], a: 1, why: 'Nodes 5 and 6 share depth 2 and column 0; pushing left before right means 6 overwrites 5.' },
  ],
  build: {
    in: () => [treeOf([1, 2, 3, 4, 5, 6, 7])],
    lines: [
      [4, 'Queue the root at column 0.', 'Starts the level-order sweep with coordinate 0.'],
      [6, 'Pop the front `(node, col)` pair.', 'Ensures shallower levels are always visited before deeper ones.'],
      [7, 'Always overwrite the value stored for `col`.', 'Later nodes at equal or greater depth replace earlier ones.'],
      [10, 'Return values sorted by column.', 'Outputs the bottom view from leftmost to rightmost column.'],
    ],
    traps: [
      [6, 'Object[] cur = q.pollLast();', 'node, col = q.pop()', 'Popping from the back turns BFS into DFS-like order, breaking tie-breaking and depth priority.'],
      [7, 'bot.putIfAbsent(col, node.val);', 'if col not in bot: bot[col] = node.val', 'Skipping overwrites keeps the highest node instead of the lowest (computes top view).'],
    ],
  },
  want: '[4, 2, 6, 3, 7]',
  more: [[() => [treeOf([20, 8, 22, 5, 3, null, 25])], '[5, 8, 3, 22, 25]']],
  run(t) {
    const a = [1, 2, 3, 4, 5, 6, 7], bot = new Map(), hi = {}, tag = {};
    const q = [[0, 0]];
    t('Overwrite per column', 'BFS goes top-to-bottom, left-to-right, overwriting `bot[col]` every time.', 4, tree('tree', a, { tag: { 0: 'c=0' } }), map('bot', bot));
    while (q.length) {
      const [i, col] = q.shift();
      const prev = bot.has(col);
      tag[i] = `c=${col}`;
      bot.set(col, a[i]);
      hi[i] = prev ? 'on' : 'ok';
      const sortedBot = [...bot.entries()].sort((x, y) => x[0] - y[0]);
      t(`bot[${col}] = ${a[i]}`, prev ? `Overwrite column ${col} with deeper/rightmost node ${a[i]}.` : `First node seen in column ${col}: ${a[i]}.`, 7, tree('tree', a, { hi: { ...hi }, tag: { ...tag } }), map('bot', sortedBot, { hi: { [col]: 'ok' } }));
      if (has(a, L(i))) q.push([L(i), col - 1]);
      if (has(a, R(i))) q.push([R(i), col + 1]);
    }
    const ans = [...bot.entries()].sort((x, y) => x[0] - y[0]).map(([, v]) => v);
    const keep = {};
    for (const [, v] of [...bot.entries()]) {
      const idx = a.indexOf(v);
      if (idx >= 0) keep[idx] = 'ok';
    }
    t('Bottom view ready', `Sorted by column: [${ans.join(', ')}].`, 10, tree('tree', a, { hi: keep, tag }), arr('ans', ans, { hi: all(ans.length, 'ok') }));
  },
});

// ---------- a115 · Root to Node Path in Binary Tree ----------
addExt({
  n: 'a115',
  slug: 'root-to-node-path-bt',
  title: 'Root to Node Path in Binary Tree',
  topic: T,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/print-root-to-leaf-path-in-bt',
  ask: 'Return the list of node values along the unique path from `root` to `target`.',
  input: 'root = [1, 2, 3, 4, 5, 6, 7], target = 5',
  idea: 'Append each node as DFS enters it. Return `True` if the node itself or either subtree finds `target`. Otherwise pop the node (backtrack) and return `False`.',
  time: 'O(n)',
  space: 'O(height)',
  code: `
def rootToNodePath(root, target):
    path = []
    def dfs(node):
        if not node: return False
        path.append(node.val)
        if node.val == target: return True
        if dfs(node.left) or dfs(node.right):
            return True
        path.pop()
        return False
    dfs(root)
    return path`,
  cpp: C`
vector<int> rootToNodePath(TreeNode* root, int target) { //@1
    vector<int> path; //@2
    dfs(root, target, path); //@11
    return path; //@12
}
bool dfs(TreeNode* node, int target, vector<int>& path) { //@3
    if (!node) return false; //@4
    path.push_back(node->val); //@5
    if (node->val == target) return true; //@6
    if (dfs(node->left, target, path) || dfs(node->right, target, path)) { //@7
        return true; //@8
    }
    path.pop_back(); //@9
    return false; //@10
}`.replace(/^\n/, ''),
  cppTraps: [
    'if (node->val == target) return false;',
    'path.push_back(node->val);',
  ],
  java: J`
public List<Integer> rootToNodePath(TreeNode root, int target) { //@1
    List<Integer> path = new ArrayList<>(); //@2
    dfs(root, target, path); //@11
    return path; //@12
}
private boolean dfs(TreeNode node, int target, List<Integer> path) { //@3
    if (node == null) return false; //@4
    path.add(node.val); //@5
    if (node.val == target) return true; //@6
    if (dfs(node.left, target, path) || dfs(node.right, target, path)) { //@7
        return true; //@8
    }
    path.remove(path.size() - 1); //@9
    return false; //@10
}`,
  easy: [
    [5, 'Add the current node onto the active `path`.'],
    [6, 'If it equals `target`, stop right away and keep `path` intact.'],
    [9, 'If neither child reached `target`, pop this node before backing out.'],
  ],
  quiz: [
    { at: 4, q: 'Why do we pop node 4 after checking its children?', o: ['4 is a leaf', 'Target 5 was not found in 4’s subtree', 'To sort the path'], a: 1, why: 'Node 4 is a dead end, so backtracking removes it before exploring node 2’s right child.' },
    { at: 6, q: 'Why do we stop exploring node 3 once 5 is found?', o: ['Returning True unwinds the call stack immediately', 'Node 3 is null', 'Target is always on the left'], a: 0, why: 'Short-circuit `or` plus returning `True` leaves `[1, 2, 5]` untouched in `path`.' },
  ],
  build: {
    in: () => [treeOf([1, 2, 3, 4, 5, 6, 7]), 5],
    lines: [
      [4, 'Base case on an empty pointer.', 'An empty branch cannot contain `target`.'],
      [5, 'Tentatively add this node to `path`.', 'Every ancestor must be on the path while we explore below.'],
      [6, 'Check whether we reached `target`.', 'Returning `True` freezes `path` at the exact answer.'],
      [9, 'Backtrack when neither subtree matched.', 'Removes dead-end nodes before returning to the parent.'],
      [10, 'Tell the parent this branch failed.', 'Signals the caller to try its other child or backtrack too.'],
    ],
    traps: [
      [6, 'if (node.val == target) return false;', 'if node.val == target: return False', 'Returning `False` keeps searching and pops the target right back off `path`.'],
      [9, 'path.add(node.val);', 'path.append(node.val)', 'Appending instead of popping pollutes `path` with every dead-end branch.'],
    ],
  },
  want: '[1, 2, 5]',
  more: [[() => [treeOf([1, 2, 3, 4, 5, 6, 7]), 6], '[1, 3, 6]']],
  run(t) {
    const a = [1, 2, 3, 4, 5, 6, 7], target = 5, path = [], hi = {};
    t('Search for 5', 'DFS adds nodes as it goes down and pops dead ends on the way back.', 2, tree('tree', a, { tag: { 4: 'target' } }), arr('path', path), vars({ target }));
    const dfs = (i) => {
      if (!has(a, i)) return false;
      path.push(a[i]); hi[i] = 'on';
      t(`Enter ${a[i]}`, `Append ${a[i]} to path.`, 5, tree('tree', a, { hi: { ...hi }, tag: { 4: 'target' } }), arr('path', path, { hi: { [path.length - 1]: 'on' } }), vars({ target }));
      if (a[i] === target) {
        for (const k of Object.keys(hi)) if (hi[k] === 'on') hi[k] = 'ok';
        t(`Found ${target}!`, `Target reached. Return True to keep [${path.join(', ')}].`, 6, tree('tree', a, { hi: { ...hi }, tag: { 4: 'found' } }), arr('path', path, { hi: all(path.length, 'ok') }), vars({ target }));
        return true;
      }
      if (dfs(L(i)) || dfs(R(i))) return true;
      path.pop(); delete hi[i];
      t(`Backtrack ${a[i]}`, `Neither child of ${a[i]} reached ${target}. Pop ${a[i]}.`, 9, tree('tree', a, { hi: { ...hi }, tag: { [i]: 'pop', 4: 'target' } }), arr('path', path), vars({ target }));
      return false;
    };
    dfs(0);
    t('Path complete', `Root-to-node path to 5 is [${path.join(', ')}].`, 12, tree('tree', a, { hi }), arr('path', path, { hi: all(path.length, 'ok') }));
  },
});

// ---------- a116 · Check for Children Sum Property ----------
addExt({
  n: 'a116',
  slug: 'children-sum-property-bt',
  title: 'Check for Children Sum Property',
  topic: T,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/children-sum-property-in-binary-tree',
  ask: 'Return `True` if every non-leaf node’s value equals the sum of its existing children’s values.',
  input: 'root = [10, 4, 6, 1, 3, 2, 4]',
  idea: 'Empty nodes and leaves always pass. For any internal node, sum its left and right child values (treating null as 0), confirm equality with `node.val`, and recurse on both subtrees.',
  time: 'O(n)',
  space: 'O(height)',
  code: `
def isChildrenSum(root):
    if not root: return True
    if not root.left and not root.right: return True
    total = 0
    if root.left: total += root.left.val
    if root.right: total += root.right.val
    if root.val != total: return False
    return isChildrenSum(root.left) and isChildrenSum(root.right)`,
  cpp: C`
bool isChildrenSum(TreeNode* root) { //@1
    if (!root) return true; //@2
    if (!root->left && !root->right) return true; //@3
    int total = 0; //@4
    if (root->left) total += root->left->val; //@5
    if (root->right) total += root->right->val; //@6
    if (root->val != total) return false; //@7
    return isChildrenSum(root->left) && isChildrenSum(root->right); //@8
}`.replace(/^\n/, ''),
  cppTraps: [
    'if (root->left) total += 1;',
    'if (root->val < total) return false;',
  ],
  java: J`
public boolean isChildrenSum(TreeNode root) { //@1
    if (root == null) return true; //@2
    if (root.left == null && root.right == null) return true; //@3
    int total = 0; //@4
    if (root.left != null) total += root.left.val; //@5
    if (root.right != null) total += root.right.val; //@6
    if (root.val != total) return false; //@7
    return isChildrenSum(root.left) && isChildrenSum(root.right); //@8
}`,
  easy: [
    [3, 'Leaves have no children to sum, so they automatically satisfy the rule.'],
    [6, 'Add whichever children exist; a missing child contributes 0.'],
    [7, 'Reject the whole tree immediately if any internal node disagrees with its child sum.'],
  ],
  quiz: [
    { at: 2, q: 'What must node 10 equal to satisfy the Children Sum Property?', o: ['Sum of all nodes below it', '4 + 6 = 10', 'max(4, 6) = 6'], a: 1, why: 'Each node is checked only against its direct left and right children, not the entire subtree.' },
    { at: 3, q: 'Why do we check leaf nodes before comparing `root.val != total`?', o: ['Leaves have total = 0 so non-zero leaves would fail', 'Leaves are always root', 'To skip recursion'], a: 0, why: 'A leaf has no children (`total = 0`), so without line 3 any leaf like `1` or `3` would return `False`.' },
  ],
  build: {
    in: () => [treeOf([10, 4, 6, 1, 3, 2, 4])],
    lines: [
      [2, 'Base case for an empty pointer.', 'Stops recursion safely before inspecting `left`, `right`, or `val`.'],
      [5, 'Add the left child’s value when present.', 'Must accumulate before comparing `total` against `root.val`.'],
      [7, 'Check whether the node matches its children’s sum.', 'Any mismatch immediately disqualifies the entire tree.'],
    ],
    traps: [
      [5, 'if (root.left != null) total += 1;', 'if root.left: total += 1', 'Adds 1 per child (counting degree) instead of adding the child’s value.'],
      [7, 'if (root.val < total) return false;', 'if root.val < total: return False', 'Allows parents strictly greater than their children’s sum, passing invalid trees like `[10, 4, 5]`.'],
    ],
  },
  want: 'True',
  more: [[() => [treeOf([10, 4, 5])], 'False'], [() => [treeOf([10, 4, 6, 1, 3, 2, 5])], 'False'], [() => [treeOf([10, 10, null])], 'True']],
  run(t) {
    const a = [10, 4, 6, 1, 3, 2, 4], hi = {};
    t('Check every internal node', 'Each node with children must equal `left + right`.', 1, tree('tree', a));
    const check = (i) => {
      if (!has(a, i)) return true;
      const li = L(i), ri = R(i);
      if (!has(a, li) && !has(a, ri)) {
        hi[i] = 'ok';
        t(`Leaf ${a[i]} passes`, `${a[i]} has no children, so it satisfies the property.`, 3, tree('tree', a, { hi: { ...hi }, tag: { [i]: 'leaf' } }));
        return true;
      }
      const lv = has(a, li) ? a[li] : 0, rv = has(a, ri) ? a[ri] : 0, total = lv + rv;
      hi[i] = 'on';
      t(`Check ${a[i]} == ${lv} + ${rv}`, `Sum of direct children is ${total}; node value is ${a[i]}.`, 7, tree('tree', a, { hi: { ...hi }, tag: { [i]: `=${total}` } }), vars({ node: a[i], left: lv, right: rv, total }));
      hi[i] = 'ok';
      return check(li) && check(ri);
    };
    check(0);
    t('Property holds', 'Every internal node equals the sum of its direct children → True.', 8, tree('tree', a, { hi }), vars({ result: 'True' }));
  },
});

// ---------- a117 · Minimum time taken to BURN the Binary Tree from a Node ----------
addExt({
  n: 'a117',
  slug: 'burn-binary-tree',
  title: 'Minimum time taken to BURN the Binary Tree from a Node',
  topic: T,
  diff: 'Hard',
  url: 'https://takeuforward.org/practice/dsa/minimum-time-taken-to-burn-the-bt-from-a-given-node',
  ask: 'Fire starts at the node with value `target` and spreads to left child, right child, and parent every second. Return the minimum time to burn the whole tree.',
  input: 'root = [1, 2, 3, 4, 5, null, 6, null, null, 7, 8], target = 2',
  idea: 'Record each node’s parent pointer in one DFS so the tree acts like an undirected graph, then run BFS level by level from `target` counting elapsed seconds.',
  time: 'O(n)',
  space: 'O(n)',
  code: `
def minBurnTime(root, target):
    parent = {}
    start = None
    def dfs(node, par):
        nonlocal start
        if not node: return
        parent[node] = par
        if node.val == target: start = node
        dfs(node.left, node)
        dfs(node.right, node)
    dfs(root, None)
    q = deque([start])
    seen = {start}
    time = -1
    while q:
        time += 1
        for _ in range(len(q)):
            node = q.popleft()
            for nxt in (node.left, node.right, parent[node]):
                if nxt and nxt not in seen:
                    seen.add(nxt)
                    q.append(nxt)
    return time`,
  cpp: C`
int minBurnTime(TreeNode* root, int target) { //@1
    unordered_map<TreeNode*, TreeNode*> parent; //@2
    TreeNode* start = nullptr; //@3
    dfs(root, nullptr, target, parent, start); //@11
    queue<TreeNode*> q; q.push(start); //@12
    unordered_set<TreeNode*> seen = {start}; //@13
    int time = -1; //@14
    while (!q.empty()) { //@15
        time++; //@16
        int sz = q.size(); //@17
        for (int i = 0; i < sz; i++) { //@17
            TreeNode* node = q.front(); q.pop(); //@18
            for (TreeNode* nxt : {node->left, node->right, parent[node]}) { //@19
                if (nxt && !seen.count(nxt)) { //@20
                    seen.insert(nxt); //@21
                    q.push(nxt); //@22
                }
            }
        }
    }
    return time; //@23
}
void dfs(TreeNode* node, TreeNode* par, int target, unordered_map<TreeNode*, TreeNode*>& parent, TreeNode*& start) { //@4,5
    if (!node) return; //@6
    parent[node] = par; //@7
    if (node->val == target) start = node; //@8
    dfs(node->left, node, target, parent, start); //@9
    dfs(node->right, node, target, parent, start); //@10
}`.replace(/^\n/, ''),
  cppTraps: [
    'parent[node] = node;',
    'queue<TreeNode*> q; q.push(root);',
  ],
  java: J`
public int minBurnTime(TreeNode root, int target) { //@1
    Map<TreeNode, TreeNode> parent = new HashMap<>(); //@2
    TreeNode start = dfs(root, null, target, parent); //@3,11
    Deque<TreeNode> q = new ArrayDeque<>(); q.offer(start); //@12
    Set<TreeNode> seen = new HashSet<>(); seen.add(start); //@13
    int time = -1; //@14
    while (!q.isEmpty()) { //@15
        time++; //@16
        for (int sz = q.size(); sz > 0; sz--) { //@17
            TreeNode node = q.poll(); //@18
            for (TreeNode nxt : Arrays.asList(node.left, node.right, parent.get(node))) { //@19
                if (nxt != null && seen.add(nxt)) { //@20,21
                    q.offer(nxt); //@22
                }
            }
        }
    }
    return time; //@23
}
private TreeNode dfs(TreeNode node, TreeNode par, int target, Map<TreeNode, TreeNode> parent) { //@4,5
    if (node == null) return null; //@6
    parent.put(node, par); //@7
    TreeNode found = (node.val == target) ? node : null; //@8
    TreeNode left = dfs(node.left, node, target, parent); //@9
    TreeNode right = dfs(node.right, node, target, parent); //@10
    return found != null ? found : (left != null ? left : right);
}`,
  easy: [
    [7, 'Save each node’s parent so fire can travel upward as well as downward.'],
    [16, 'Each BFS wave represents 1 second of fire spread; starting `time = -1` makes the initial node `t = 0`.'],
    [21, 'Mark neighbors as burning immediately when queued so no node burns twice.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we start `time` at `-1`?', o: ['To handle empty trees', 'So the starting wave at `target` counts as second 0', 'Because parent pointers add 1'], a: 1, why: 'The loop increments `time` at the start of every wave, so the initial wave containing only `start` becomes `t = 0`.' },
    { at: 4, q: 'From node 1 at t = 1, which unburned neighbor catches fire at t = 2?', o: ['Node 2', 'Node 3', 'Node 6'], a: 1, why: 'Node 2 is already burned, so fire spreads from 1 to its right child 3 at t = 2.' },
  ],
  build: {
    in: () => [treeOf([1, 2, 3, 4, 5, null, 6, null, null, 7, 8]), 2],
    lines: [
      [7, 'Record each node’s parent link.', 'Enables fire to travel upward from any node.'],
      [11, 'Run the preprocessing DFS.', 'Populates `parent` and locates `start` before BFS begins.'],
      [12, 'Seed the BFS queue with `start`.', 'Fire begins spreading outward from the target node.'],
      [16, 'Advance the clock by 1 second per wave.', 'All nodes at the current distance burn simultaneously.'],
      [21, 'Mark each newly ignited neighbor visited.', 'Prevents fire from bouncing endlessly back and forth.'],
    ],
    traps: [
      [7, 'parent.put(node, node);', 'parent[node] = node', 'Pointing a node to itself blocks fire from ever climbing to its ancestors.'],
      [12, 'Deque<TreeNode> q = new ArrayDeque<>(); q.offer(root);', 'q = deque([root])', 'Starts the fire at the root instead of `target`, giving the wrong burn time when `target` is deeper.'],
    ],
  },
  want: '3',
  more: [[() => [treeOf([1, 2, 3, 4, null, 5, 6, null, 7]), 7], '5']],
  run(t) {
    const a = [1, 2, 3, 4, 5, null, 6, null, null, 7, 8];
    const par = {};
    for (let i = 0; i < a.length; i++) {
      if (!has(a, i)) continue;
      if (has(a, L(i))) par[L(i)] = i;
      if (has(a, R(i))) par[R(i)] = i;
    }
    const start = 1;
    t('Map parent links', 'Now every node can reach `left`, `right`, and `parent`. Fire starts at 2.', 11, tree('tree', a, { hi: { [start]: 'on' }, tag: { [start]: 'fire' } }), vars({ target: 2, time: -1 }));
    let q = [start];
    const seen = new Set([start]), hi = {}, tag = {};
    let time = -1;
    while (q.length) {
      time++;
      const nxt = [];
      for (const i of q) {
        hi[i] = time === 0 ? 'on' : 'ok';
        tag[i] = `t=${time}`;
        for (const j of [L(i), R(i), par[i]]) {
          if (j !== undefined && has(a, j) && !seen.has(j)) {
            seen.add(j);
            nxt.push(j);
          }
        }
      }
      t(`Second ${time}`, `Burning wave at t = ${time}: [${q.map((i) => a[i]).join(', ')}].`, 16, tree('tree', a, { hi: { ...hi }, tag: { ...tag } }), arr('wave', q.map((i) => a[i]), { hi: all(q.length, 'on') }), vars({ time }));
      q = nxt;
    }
    t('Tree burned', `Minimum time to burn the whole tree from node 2 is ${time}.`, 23, tree('tree', a, { hi, tag }), vars({ time }));
  },
});

// ---------- a118 · Requirements needed to construct a Unique Binary Tree | Theory ----------
addExt({
  n: 'a118',
  slug: 'unique-binary-tree-requirements',
  title: 'Requirements needed to construct a Unique Binary Tree | Theory',
  topic: T,
  diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/requirements-needed-to-construct-a-unique-bt',
  ask: 'Given two traversal codes (`1` = Preorder, `2` = Inorder, `3` = Postorder), return `True` if they uniquely determine a binary tree.',
  input: 'a = 1 (Preorder), b = 2 (Inorder)',
  idea: 'Preorder or postorder finds the root, while inorder splits left and right subtrees. You need two distinct traversals and at least one must be inorder (`2`).',
  time: 'O(1)',
  space: 'O(1)',
  code: `
def isPossible(a, b):
    if a == b: return False
    return a == 2 or b == 2`,
  cpp: C`
bool isPossible(int a, int b) { //@1
    if (a == b) return false; //@2
    return a == 2 || b == 2; //@3
}`.replace(/^\n/, ''),
  cppTraps: [
    'if (a != b) return false;',
    'return a == 1 || b == 1;',
  ],
  java: J`
public boolean isPossible(int a, int b) { //@1
    if (a == b) return false; //@2
    return a == 2 || b == 2; //@3
}`,
  easy: [
    [2, 'Two copies of the same traversal (even Inorder + Inorder) cannot uniquely define a tree.'],
    [3, 'At least one of the two traversals must be Inorder (`2`) to separate left from right.'],
  ],
  quiz: [
    { at: 2, q: 'Why are Preorder + Postorder NOT enough?', o: ['They never mention the root', 'Different shapes share the same Preorder and Postorder', 'They only work on BSTs'], a: 1, why: 'Without Inorder, you cannot tell whether a single child goes on the left or on the right.' },
    { at: 3, q: 'Which pair builds a unique binary tree?', o: ['(1, 3)', '(2, 2)', '(2, 3)'], a: 2, why: 'Postorder (3) + Inorder (2) gives both the root and the left/right split.' },
  ],
  build: {
    in: () => [1, 2],
    lines: [
      [2, 'Reject identical traversal pairs.', 'Even two copies of Inorder (`2, 2`) do not uniquely determine shape.'],
      [3, 'Require Inorder as one of the pair.', 'Only Inorder splits nodes into left and right subtrees around the root.'],
    ],
    traps: [
      [2, 'if (a != b) return false;', 'if a != b: return False', 'Rejects every pair of different traversals, including valid `(1, 2)` and `(2, 3)`.'],
      [3, 'return a == 1 || b == 1;', 'return a == 1 or b == 1', 'Requires Preorder instead of Inorder, wrongly accepting `(1, 3)` and rejecting `(2, 3)`.'],
    ],
  },
  want: 'True',
  more: [[[2, 3], 'True'], [[1, 3], 'False'], [[2, 2], 'False']],
  run(t) {
    const leftTree = [1, 2, null];
    const rightTree = [1, null, 2];
    t('Ambiguous pair: Pre + Post', 'Preorder `[1, 2]` and Postorder `[2, 1]` match this left-leaning tree…', 2, tree('tree', leftTree, { hi: { 0: 'on', 1: 'on' }, tag: { 0: 'root', 1: 'L' } }), vars({ pre: '[1, 2]', post: '[2, 1]', ino: '[2, 1]' }));
    t('Same Pre + Post, different tree!', '…AND this right-leaning tree. Only Inorder separates them (`[2, 1]` vs `[1, 2]`).', 2, tree('tree', rightTree, { hi: { 0: 'on', 2: 'on' }, tag: { 0: 'root', 2: 'R' } }), vars({ pre: '[1, 2]', post: '[2, 1]', ino: '[1, 2]' }));
    t('Check a == b', 'For input `a = 1, b = 2`, the two traversals are distinct.', 2, tree('tree', [1, 2, 3], { hi: { 0: 'on', 1: 'ok', 2: 'ok' }, tag: { 0: 'root', 1: 'left', 2: 'right' } }), vars({ a: 1, b: 2, distinct: 'True' }));
    t('Check Inorder present', '`a == 2 or b == 2` is True because `b = 2` (Inorder). Unique tree guaranteed!', 3, tree('tree', [1, 2, 3], { hi: all(3, 'ok'), tag: { 0: 'pre=1st', 1: 'ino=L', 2: 'ino=R' } }), vars({ a: 1, b: 2, result: 'True' }));
  },
});
