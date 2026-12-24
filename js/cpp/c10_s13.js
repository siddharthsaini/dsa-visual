// C++17 solutions and trap snippets for A2Z problems (Trees & BSTs, batch c10_s13).
import { addCpp } from './reg.js';
const C = String.raw;

addCpp({
  545: C`
vector<int> boundaryOfBinaryTree(TreeNode* root) { //@1
    vector<int> ans; //@4
    if (!root) return ans; //@2
    if (!isLeaf(root)) ans.push_back(root->val); //@4
    TreeNode* cur = root->left; //@5
    while (cur) { //@6
        if (!isLeaf(cur)) ans.push_back(cur->val); //@7
        cur = cur->left ? cur->left : cur->right; //@8
    }
    leaves(root, ans); //@14
    vector<int> right; //@15
    cur = root->right; //@15
    while (cur) { //@16
        if (!isLeaf(cur)) right.push_back(cur->val); //@17
        cur = cur->right ? cur->right : cur->left; //@18
    }
    reverse(right.begin(), right.end()); //@19
    ans.insert(ans.end(), right.begin(), right.end()); //@19
    return ans; //@20
}
bool isLeaf(TreeNode* n) { return !n->left && !n->right; } //@3
void leaves(TreeNode* n, vector<int>& ans) { //@9
    if (!n) return; //@10
    if (isLeaf(n)) { ans.push_back(n->val); return; } //@11
    leaves(n->left, ans); //@12
    leaves(n->right, ans); //@13
}`,

  987: C`
vector<vector<int>> verticalTraversal(TreeNode* root) { //@1
    vector<tuple<int, int, int>> nodes; //@2
    dfs(root, 0, 0, nodes); //@8
    sort(nodes.begin(), nodes.end()); //@9
    map<int, vector<int>> cols; //@10
    for (auto [c, r, v] : nodes) { //@11
        cols[c].push_back(v); //@12
    }
    vector<vector<int>> ans; //@13
    for (auto& [c, vals] : cols) ans.push_back(move(vals)); //@13
    return ans; //@13
}
void dfs(TreeNode* node, int r, int c, vector<tuple<int, int, int>>& nodes) { //@3
    if (!node) return; //@4
    nodes.push_back({c, r, node->val}); //@5
    dfs(node->left, r + 1, c - 1, nodes); //@6
    dfs(node->right, r + 1, c + 1, nodes); //@7
}`,

  101: C`
bool isSymmetric(TreeNode* root) { //@1
    return !root || mirror(root->left, root->right); //@6
}
bool mirror(TreeNode* a, TreeNode* b) { //@2
    if (!a && !b) return true; //@3
    if (!a || !b || a->val != b->val) return false; //@4
    return mirror(a->left, b->right) && mirror(a->right, b->left); //@5
}`,

  662: C`
int widthOfBinaryTree(TreeNode* root) { //@1
    if (!root) return 0; //@2
    int best = 0; //@3
    queue<pair<TreeNode*, unsigned long long>> q; //@3
    q.push({root, 0}); //@3
    while (!q.empty()) { //@4
        unsigned long long base = q.front().second, first = 0, last = 0; //@5
        int n = q.size(); //@9
        for (int k = 0; k < n; k++) { //@9
            auto [node, idx] = q.front(); //@10
            q.pop(); //@10
            unsigned long long i = idx - base; //@11
            if (k == 0) first = i; //@6
            if (k == n - 1) last = i; //@7
            if (node->left) q.push({node->left, 2 * i}); //@12
            if (node->right) q.push({node->right, 2 * i + 1}); //@13
        }
        best = max(best, (int)(last - first + 1)); //@8
    }
    return best; //@14
}`,

  863: C`
vector<int> distanceK(TreeNode* root, TreeNode* target, int k) { //@1
    unordered_map<TreeNode*, TreeNode*> parent; //@2
    mark(root, nullptr, parent); //@8
    queue<TreeNode*> q; q.push(target); //@9
    unordered_set<TreeNode*> seen; seen.insert(target); //@9
    for (int d = 0; d < k; d++) { //@10
        for (int i = q.size(); i > 0; i--) { //@11
            TreeNode* cur = q.front(); q.pop(); //@12
            for (TreeNode* nxt : {cur->left, cur->right, parent[cur]}) { //@13
                if (nxt && seen.insert(nxt).second) q.push(nxt); //@14,15,16
            }
        }
    }
    vector<int> ans; //@17
    while (!q.empty()) { ans.push_back(q.front()->val); q.pop(); } //@17
    return ans; //@17
}
void mark(TreeNode* node, TreeNode* p, unordered_map<TreeNode*, TreeNode*>& parent) { //@3
    if (!node) return; //@4
    parent[node] = p; //@5
    mark(node->left, node, parent); //@6
    mark(node->right, node, parent); //@7
}`,

  222: C`
int countNodes(TreeNode* root) { //@1
    if (!root) return 0; //@2
    int lh = 0, rh = 0; //@3
    TreeNode *l = root, *r = root; //@4
    while (l) { lh++; l = l->left; } //@5
    while (r) { rh++; r = r->right; } //@6
    if (lh == rh) { //@7
        return (1 << lh) - 1; //@8
    }
    return 1 + countNodes(root->left) + countNodes(root->right); //@9
}`,

  105: C`
TreeNode* buildTree(vector<int>& preorder, vector<int>& inorder) { //@1
    unordered_map<int, int> pos; //@2
    for (int i = 0; i < (int)inorder.size(); i++) pos[inorder[i]] = i; //@3,4
    int idx = 0; //@5
    return build(0, (int)inorder.size() - 1, preorder, pos, idx); //@16
}
TreeNode* build(int l, int r, const vector<int>& preorder, unordered_map<int, int>& pos, int& idx) { //@6
    if (l > r) return nullptr; //@8
    int val = preorder[idx++]; //@9,10
    TreeNode* root = new TreeNode(val); //@11
    int mid = pos[val]; //@12
    root->left = build(l, mid - 1, preorder, pos, idx); //@13
    root->right = build(mid + 1, r, preorder, pos, idx); //@14
    return root; //@15
}`,

  106: C`
TreeNode* buildTree(vector<int>& inorder, vector<int>& postorder) { //@1
    unordered_map<int, int> pos; //@2
    for (int i = 0; i < (int)inorder.size(); i++) pos[inorder[i]] = i; //@3,4
    int idx = (int)postorder.size() - 1; //@5
    return build(0, (int)inorder.size() - 1, postorder, pos, idx); //@16
}
TreeNode* build(int l, int r, const vector<int>& postorder, unordered_map<int, int>& pos, int& idx) { //@6
    if (l > r) return nullptr; //@8
    int val = postorder[idx--]; //@9,10
    TreeNode* root = new TreeNode(val); //@11
    int mid = pos[val]; //@12
    root->right = build(mid + 1, r, postorder, pos, idx); //@13
    root->left = build(l, mid - 1, postorder, pos, idx); //@14
    return root; //@15
}`,

  297: C`
TreeNode* codec(TreeNode* root) { //@1
    vector<string> parts; //@2
    enc(root, parts); //@10
    string data; //@11
    for (int i = 0; i < (int)parts.size(); i++) data += (i ? "," : "") + parts[i]; //@11
    vector<string> tokens; //@11
    stringstream ss(data); //@11
    string tok; //@11
    while (getline(ss, tok, ',')) tokens.push_back(tok); //@11
    int idx = 0; //@12
    return dec(tokens, idx); //@22
}
void enc(TreeNode* node, vector<string>& parts) { //@3
    if (!node) { parts.push_back("#"); return; } //@4,5,6
    parts.push_back(to_string(node->val)); //@7
    enc(node->left, parts); //@8
    enc(node->right, parts); //@9
}
TreeNode* dec(const vector<string>& tokens, int& idx) { //@13
    const string& val = tokens[idx++]; //@14,15,16
    if (val == "#") return nullptr; //@17
    TreeNode* node = new TreeNode(stoi(val)); //@18
    node->left = dec(tokens, idx); //@19
    node->right = dec(tokens, idx); //@20
    return node; //@21
}`,

  114: C`
TreeNode* flatten(TreeNode* root) { //@1
    TreeNode* prev = nullptr; //@2
    dfs(root, prev); //@11
    return root; //@12
}
void dfs(TreeNode* node, TreeNode*& prev) { //@3
    if (!node) return; //@5
    dfs(node->right, prev); //@6
    dfs(node->left, prev); //@7
    node->right = prev; //@8
    node->left = nullptr; //@9
    prev = node; //@10
}`,

  701: C`
TreeNode* insertIntoBST(TreeNode* root, int val) { //@1
    if (!root) return new TreeNode(val); //@2
    if (val < root->val) { //@3
        root->left = insertIntoBST(root->left, val); //@4
    } else { //@5
        root->right = insertIntoBST(root->right, val); //@6
    }
    return root; //@7
}`,

  230: C`
int kthSmallest(TreeNode* root, int k) { //@1
    stack<TreeNode*> st; //@2
    TreeNode* cur = root; //@3
    while (cur || !st.empty()) { //@4
        while (cur) { //@5
            st.push(cur); //@6
            cur = cur->left; //@7
        }
        cur = st.top(); st.pop(); //@8
        k--; //@9
        if (k == 0) return cur->val; //@10
        cur = cur->right; //@11
    }
    return -1; //@12
}`,

  98: C`
bool isValidBST(TreeNode* root) { //@1
    return check(root, LLONG_MIN, LLONG_MAX); //@6
}
bool check(TreeNode* node, long long lo, long long hi) { //@2
    if (!node) return true; //@3
    if (node->val <= lo || node->val >= hi) return false; //@4
    return check(node->left, lo, node->val) && check(node->right, node->val, hi); //@5
}`,

  235: C`
TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) { //@1
    TreeNode* cur = root; //@2
    while (cur) { //@3
        if (p->val < cur->val && q->val < cur->val) { //@4
            cur = cur->left; //@5
        } else if (p->val > cur->val && q->val > cur->val) { //@6
            cur = cur->right; //@7
        } else { //@8
            return cur; //@9
        }
    }
    return nullptr; //@10
}`,

  1008: C`
TreeNode* bstFromPreorder(vector<int>& preorder) { //@1
    int i = 0; //@2
    return build(preorder, i, INT_MAX); //@12
}
TreeNode* build(const vector<int>& preorder, int& i, int bound) { //@3
    if (i == (int)preorder.size() || preorder[i] > bound) { //@5
        return nullptr; //@6
    }
    TreeNode* root = new TreeNode(preorder[i]); //@7
    i++; //@8
    root->left = build(preorder, i, root->val); //@9
    root->right = build(preorder, i, bound); //@10
    return root; //@11
}`,

  285: C`
TreeNode* inorderSuccessor(TreeNode* root, TreeNode* p) { //@1
    TreeNode* succ = nullptr; //@2
    while (root) { //@3
        if (p->val < root->val) { //@4
            succ = root; //@5
            root = root->left; //@6
        } else { //@7
            root = root->right; //@8
        }
    }
    return succ; //@9
}`,

  173: C`
class BSTIterator { //@1
    stack<TreeNode*> st; //@2,3
public:
    BSTIterator(TreeNode* root) { //@4
        while (root) { //@5
            st.push(root); //@6
            root = root->left; //@7
        }
    }
    int next() { //@8
        TreeNode* node = st.top(); st.pop(); //@9
        TreeNode* cur = node->right; //@10
        while (cur) { //@11
            st.push(cur); //@12
            cur = cur->left; //@13
        }
        return node->val; //@14
    }
    bool hasNext() { //@15
        return !st.empty(); //@16
    }
};`,

  653: C`
bool findTarget(TreeNode* root, int k) { //@1
    unordered_set<int> seen; //@2
    return dfs(root, k, seen); //@8
}
bool dfs(TreeNode* node, int k, unordered_set<int>& seen) { //@3
    if (!node) return false; //@4
    if (seen.count(k - node->val)) return true; //@5
    seen.insert(node->val); //@6
    return dfs(node->left, k, seen) || dfs(node->right, k, seen); //@7
}`,

  99: C`
TreeNode* recoverTree(TreeNode* root) { //@1
    TreeNode *first = nullptr, *second = nullptr, *prev = nullptr; //@2,3,4
    dfs(root, first, second, prev); //@16
    swap(first->val, second->val); //@17
    return root; //@18
}
void dfs(TreeNode* node, TreeNode*& first, TreeNode*& second, TreeNode*& prev) { //@5
    if (!node) return; //@9
    dfs(node->left, first, second, prev); //@10
    if (prev && prev->val > node->val) { //@11
        if (!first) first = prev; //@12
        second = node; //@13
    }
    prev = node; //@14
    dfs(node->right, first, second, prev); //@15
}`,
}, {
  545: [
    'ans.push_back(cur->val);',
    'ans.insert(ans.end(), right.begin(), right.end());',
  ],
  987: [
    'nodes.push_back({c, r, node->val});\ndfs(node->left, r + 1, c + 1, nodes);\ndfs(node->right, r + 1, c - 1, nodes);',
    'sort(nodes.begin(), nodes.end(), [](auto& a, auto& b) { return get<0>(a) < get<0>(b); });',
  ],
  101: [
    'return mirror(a->left, b->left) && mirror(a->right, b->right);',
    'return mirror(a->left, b->right) || mirror(a->right, b->left);',
  ],
  662: [
    'best = max(best, (int)(last - first));',
    'if (node->right) q.push({node->right, 2 * i});',
  ],
  863: [
    'for (TreeNode* nxt : {cur->left, cur->right}) {',
    'if (nxt) {',
  ],
  222: [
    'while (l) { lh++; l = l->left; }\nwhile (r) { rh++; r = r->left; }',
    'return 1 << lh;',
  ],
  105: [
    'root->right = build(mid + 1, r, preorder, pos, idx);',
    'root->left = build(l, mid, preorder, pos, idx);',
  ],
  106: [
    'root->left = build(l, mid - 1, postorder, pos, idx);',
    'int idx = 0;',
  ],
  297: [
    'return;',
    'node->right = dec(tokens, idx);',
  ],
  114: [
    'dfs(node->left, prev);',
    'node->left = prev;\nprev = node;',
  ],
  701: [
    'if (!root) return nullptr;',
    'if (val > root->val) {',
  ],
  230: [
    'k++;',
    'cur = cur->left;',
  ],
  98: [
    'if (node->val < lo || node->val > hi) return false;',
    'return check(node->left, LLONG_MIN, node->val) && check(node->right, node->val, LLONG_MAX);',
  ],
  235: [
    'if (p->val < cur->val || q->val < cur->val) {',
    'cur = cur->right;',
  ],
  1008: [
    'if (i == (int)preorder.size() || preorder[i] < bound) return nullptr;',
    'root->right = build(preorder, i, root->val);',
  ],
  285: [
    'if (p->val <= root->val) {',
    'root = root->right;',
  ],
  173: [
    'TreeNode* cur = node->left;',
    'return st.empty();',
  ],
  653: [
    'if (seen.count(k + node->val)) return true;',
    'return dfs(node->left, k, seen) && dfs(node->right, k, seen);',
  ],
  99: [
    'if (prev && prev->val < node->val) {',
    'first = prev;',
  ],
});
