import { addCpp } from './reg.js';
const C = String.raw;

addCpp({
  394: C`
string decodeString(string s) { //@1
    stack<pair<string, int>> st; //@2
    string cur; int k = 0; //@2
    for (char ch : s) { //@3
        if (isdigit(ch)) k = k * 10 + (ch - '0'); //@4
        else if (ch == '[') { //@5
            st.push({cur, k}); cur.clear(); k = 0; //@6
        } else if (ch == ']') { //@7
            auto [prev, n] = st.top(); st.pop(); //@8
            string rep; for (int i = 0; i < n; i++) rep += cur; //@9
            cur = prev + rep; //@9
        } else cur += ch; //@10
    }
    return cur; //@11
}`,

  933: C`
class RecentCounter { //@1
    deque<int> q; //@2,3
public:
    int ping(int t) { //@4
        q.push_back(t); //@5
        while (q.front() < t - 3000) { //@6
            q.pop_front(); //@7
        }
        return q.size(); //@8
    }
};`,

  649: C`
string predictPartyVictory(string senate) { //@1
    int n = senate.size(); //@2
    queue<int> R, D;
    for (int i = 0; i < n; i++) {
        if (senate[i] == 'R') R.push(i); //@3
        else D.push(i); //@4
    }
    while (!R.empty() && !D.empty()) { //@5
        int r = R.front(); R.pop(); int d = D.front(); D.pop(); //@6
        if (r < d) R.push(r + n); //@7
        else D.push(d + n); //@8
    }
    return R.empty() ? "Dire" : "Radiant"; //@9
}`,

  2095: C`
ListNode* deleteMiddle(ListNode* head) { //@1
    if (!head->next) return nullptr; //@2
    ListNode *slow = head, *fast = head->next->next; //@3
    while (fast && fast->next) { //@4
        slow = slow->next; //@5
        fast = fast->next->next; //@6
    }
    slow->next = slow->next->next; //@7
    return head; //@8
}`,

  328: C`
ListNode* oddEvenList(ListNode* head) { //@1
    if (!head) return head; //@2
    ListNode *odd = head, *even = head->next; //@3
    ListNode* evenHead = even; //@4
    while (even && even->next) { //@5
        odd->next = even->next; odd = odd->next; //@6
        even->next = odd->next; even = even->next; //@7
    }
    odd->next = evenHead; //@8
    return head; //@9
}`,

  206: C`
ListNode* reverseList(ListNode* head) { //@1
    ListNode *prev = nullptr, *cur = head; //@2
    while (cur) { //@3
        ListNode* nxt = cur->next; //@4
        cur->next = prev; //@5
        prev = cur; cur = nxt; //@6
    }
    return prev; //@7
}`,

  2130: C`
int pairSum(ListNode* head) { //@1
    ListNode *slow = head, *fast = head; //@2
    while (fast && fast->next) { //@3
        slow = slow->next; fast = fast->next->next; //@4
    }
    ListNode* prev = nullptr; //@5
    while (slow) { //@6
        ListNode* nxt = slow->next; slow->next = prev; //@7
        prev = slow; slow = nxt; //@7
    }
    int best = 0; //@8
    while (prev) { //@9
        best = max(best, head->val + prev->val); //@10
        head = head->next; prev = prev->next; //@11
    }
    return best; //@12
}`,

  104: C`
int maxDepth(TreeNode* root) { //@1
    if (!root) return 0; //@2
    int l = maxDepth(root->left); //@3
    int r = maxDepth(root->right); //@4
    return 1 + max(l, r); //@5
}`,

  872: C`
bool leafSimilar(TreeNode* r1, TreeNode* r2) { //@1
    vector<int> a, b;
    leaves(r1, a); leaves(r2, b);
    return a == b; //@9
}

void leaves(TreeNode* node, vector<int>& out) { //@2
    if (!node) return; //@3
    if (!node->left && !node->right) { //@4
        out.push_back(node->val); //@5
    }
    leaves(node->left, out); //@6
    leaves(node->right, out); //@7
}`,

  1448: C`
int goodNodes(TreeNode* root) { //@1
    return dfs(root, INT_MIN); //@7
}

int dfs(TreeNode* node, int mx) { //@2
    if (!node) return 0; //@3
    int good = node->val >= mx ? 1 : 0; //@4
    mx = max(mx, node->val); //@5
    return good + dfs(node->left, mx) + dfs(node->right, mx); //@6
}`,

  437: C`
unordered_map<long long, int> seen;

int pathSum(TreeNode* root, int target) { //@1
    seen[0] = 1; //@2
    return dfs(root, 0LL, target); //@11
}

int dfs(TreeNode* node, long long cur, int target) { //@3
    if (!node) return 0; //@4
    cur += node->val; //@5
    int ans = seen.count(cur - target) ? seen[cur - target] : 0; //@6
    seen[cur]++; //@7
    ans += dfs(node->left, cur, target) + dfs(node->right, cur, target); //@8
    seen[cur]--; //@9
    return ans; //@10
}`,

  1372: C`
int best = 0; //@2

int longestZigZag(TreeNode* root) { //@1
    dfs(root, 0, 0); //@9
    return best; //@10
}

void dfs(TreeNode* node, int left, int right) { //@3
    if (!node) return; //@5
    best = max({best, left, right}); //@6
    dfs(node->left, right + 1, 0); //@7
    dfs(node->right, 0, left + 1); //@8
}`,

  236: C`
TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) { //@1
    if (!root || root == p || root == q) { //@2
        return root; //@3
    }
    TreeNode* l = lowestCommonAncestor(root->left, p, q); //@4
    TreeNode* r = lowestCommonAncestor(root->right, p, q); //@5
    if (l && r) return root; //@6
    return l ? l : r; //@7
}`,

  199: C`
vector<int> rightSideView(TreeNode* root) { //@1
    vector<int> ans; //@2
    deque<TreeNode*> q; //@2
    if (root) q.push_back(root); //@2
    while (!q.empty()) { //@3
        ans.push_back(q.back()->val); //@4
        for (int n = q.size(); n > 0; n--) { //@5
            TreeNode* node = q.front(); q.pop_front(); //@6
            if (node->left) q.push_back(node->left); //@7
            if (node->right) q.push_back(node->right); //@8
        }
    }
    return ans; //@9
}`,

  1161: C`
int maxLevelSum(TreeNode* root) { //@1
    int best = INT_MIN, ans = 0, level = 0; //@2
    queue<TreeNode*> q; q.push(root); //@3
    while (!q.empty()) { //@4
        level++; //@5
        int s = 0; //@6
        for (int n = q.size(); n > 0; n--) { //@7
            TreeNode* node = q.front(); q.pop(); s += node->val; //@8
            if (node->left) q.push(node->left); //@9
            if (node->right) q.push(node->right); //@10
        }
        if (s > best) { best = s; ans = level; } //@11
    }
    return ans; //@12
}`,

  700: C`
TreeNode* searchBST(TreeNode* root, int val) { //@1
    while (root && root->val != val) { //@2
        root = val < root->val ? root->left : root->right; //@3
    }
    return root; //@4
}`,

  450: C`
TreeNode* deleteNode(TreeNode* root, int key) { //@1
    if (!root) return nullptr; //@2
    if (key < root->val) root->left = deleteNode(root->left, key); //@3
    else if (key > root->val) root->right = deleteNode(root->right, key); //@4
    else { //@5
        if (!root->left) return root->right; //@6
        if (!root->right) return root->left; //@7
        TreeNode* succ = root->right; //@8
        while (succ->left) succ = succ->left; //@9
        root->val = succ->val; //@10
        root->right = deleteNode(root->right, succ->val); //@11
    }
    return root; //@12
}`,

  841: C`
bool canVisitAllRooms(vector<vector<int>>& rooms) { //@1
    unordered_set<int> seen = {0}; //@2
    stack<int> st; st.push(0); //@3
    while (!st.empty()) { //@4
        int room = st.top(); st.pop(); //@5
        for (int key : rooms[room]) { //@6
            if (!seen.count(key)) { //@7
                seen.insert(key); //@8
                st.push(key); //@9
            }
        }
    }
    return seen.size() == rooms.size(); //@10
}`,

  547: C`
int findCircleNum(vector<vector<int>>& M) { //@1
    int n = M.size(), count = 0; vector<bool> seen(n, false); //@2
    for (int i = 0; i < n; i++) { //@8
        if (!seen[i]) { //@9
            count++; //@10
            dfs(M, seen, i); //@11
        }
    }
    return count; //@12
}

void dfs(vector<vector<int>>& M, vector<bool>& seen, int i) { //@3
    seen[i] = true; //@4
    for (int j = 0; j < M.size(); j++) { //@5
        if (M[i][j] == 1 && !seen[j]) { //@6
            dfs(M, seen, j); //@7
        }
    }
}`,

  1466: C`
int minReorder(int n, vector<vector<int>>& connections) { //@1
    vector<vector<pair<int, int>>> g(n); //@2
    for (auto& c : connections) { //@3
        g[c[0]].push_back({c[1], 1}); //@4
        g[c[1]].push_back({c[0], 0}); //@5
    }
    return dfs(g, 0, -1); //@12
}

int dfs(vector<vector<pair<int, int>>>& g, int u, int parent) { //@6
    int cost = 0; //@7
    for (auto [v, away] : g[u]) { //@8
        if (v != parent) { //@9
            cost += away + dfs(g, v, u); //@10
        }
    }
    return cost; //@11
}`,

  399: C`
unordered_map<string, unordered_map<string, double>> g; //@2

vector<double> calcEquation(vector<vector<string>>& equations,
                            vector<double>& values,
                            vector<vector<string>>& queries) { //@1
    for (int i = 0; i < values.size(); i++) { //@3
        string a = equations[i][0], b = equations[i][1];
        g[a][b] = values[i]; //@4
        g[b][a] = 1.0 / values[i]; //@4
    }
    vector<double> ans;
    for (auto& q : queries) { //@14
        unordered_set<string> seen;
        ans.push_back(dfs(q[0], q[1], seen)); //@14
    }
    return ans;
}

double dfs(const string& u, const string& target, unordered_set<string>& seen) { //@5
    if (!g.count(u)) return -1.0; //@6
    if (u == target) return 1.0; //@7
    seen.insert(u); //@8
    for (auto& [v, w] : g[u]) { //@9
        if (!seen.count(v)) { //@10
            double r = dfs(v, target, seen); //@11
            if (r != -1.0) return w * r; //@12
        }
    }
    return -1.0; //@13
}`,

  1926: C`
int nearestExit(vector<vector<char>>& maze, vector<int>& entrance) { //@1
    int R = maze.size(), C = maze[0].size(); //@2
    queue<array<int, 3>> q; //@3
    q.push({entrance[0], entrance[1], 0}); //@3
    maze[entrance[0]][entrance[1]] = '+'; //@4
    int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    while (!q.empty()) { //@5
        auto [r, c, d] = q.front(); q.pop(); //@6
        for (auto& [dr, dc] : dirs) { //@7
            int nr = r + dr, nc = c + dc; //@8
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && maze[nr][nc] == '.') { //@9
                if (nr == 0 || nr == R - 1 || nc == 0 || nc == C - 1) { //@10
                    return d + 1; //@11
                }
                maze[nr][nc] = '+'; //@12
                q.push({nr, nc, d + 1}); //@13
            }
        }
    }
    return -1; //@14
}`,

  994: C`
int orangesRotting(vector<vector<int>>& grid) { //@1
    int R = grid.size(), C = grid[0].size(); //@2
    queue<pair<int, int>> q;
    int fresh = 0;
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            if (grid[r][c] == 2) q.push({r, c}); //@3
            else if (grid[r][c] == 1) fresh++; //@4
        }
    }
    int minutes = 0; //@5
    int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    while (!q.empty() && fresh > 0) { //@6
        minutes++; //@7
        for (int n = q.size(); n > 0; n--) { //@8
            auto [r, c] = q.front(); q.pop(); //@9
            for (auto& [dr, dc] : dirs) { //@10
                int nr = r + dr, nc = c + dc;
                if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] == 1) { //@11
                    grid[nr][nc] = 2; fresh--; //@12
                    q.push({nr, nc}); //@13
                }
            }
        }
    }
    return fresh == 0 ? minutes : -1; //@14
}`,

  215: C`
int findKthLargest(vector<int>& nums, int k) { //@1
    priority_queue<int, vector<int>, greater<int>> heap; //@2
    for (int x : nums) { //@3
        heap.push(x); //@4
        if (heap.size() > k) { //@5
            heap.pop(); //@6
        }
    }
    return heap.top(); //@7
}`,

  2336: C`
class SmallestInfiniteSet { //@1
    int next = 1; //@2,3
    priority_queue<int, vector<int>, greater<int>> heap; //@4
    unordered_set<int> added; //@4
public:
    int popSmallest() { //@5
        if (!heap.empty()) { //@6
            int x = heap.top(); heap.pop(); added.erase(x); //@7
            return x; //@8
        }
        next++; //@9
        return next - 1; //@10
    }

    void addBack(int num) { //@11
        if (num < next && !added.count(num)) { //@12
            heap.push(num); added.insert(num); //@13
        }
    }
};`,
}, {
  394: [
    "if (isdigit(ch)) k = ch - '0';",
    'auto [prev, n] = st.top(); st.pop();\nstring rep; for (int i = 0; i < n; i++) rep += cur;\ncur = rep + prev;',
  ],
  933: [
    'if (q.front() < t - 3000) {',
    'q.pop_back();',
  ],
  649: [
    'if (!R.empty() && !D.empty()) {',
    'if (r > d) R.push(r + n);',
  ],
  2095: [
    'ListNode *slow = head, *fast = head;',
    'slow->next = fast;',
  ],
  328: [
    'while (even) {',
    'odd->next = even;',
  ],
  206: [
    'cur->next = nxt;',
    'cur = nxt; prev = cur;',
  ],
  2130: [
    'slow = slow->next; fast = fast->next;',
    'best = head->val + prev->val;',
  ],
  104: [
    'return max(l, r);',
    'return 1 + min(l, r);',
  ],
  872: [
    'if (!node->left || !node->right) {',
    'return r1 == r2;',
  ],
  1448: [
    'int good = node->val > mx ? 1 : 0;',
    'return dfs(node->left, mx) + dfs(node->right, mx);',
  ],
  437: [
    'cur = node->val;',
    'int ans = seen.count(cur + target) ? seen[cur + target] : 0;',
  ],
  1372: [
    'dfs(node->left, right, 0);\ndfs(node->right, 0, left);',
    'dfs(node->left, left + 1, 0);\ndfs(node->right, 0, right + 1);',
  ],
  236: [
    'if (l || r) return root;',
    'return root;',
  ],
  199: [
    'ans.push_back(q.front()->val);',
    'else if (node->right) q.push_back(node->right);',
  ],
  1161: [
    'TreeNode* node = q.front(); q.pop(); s++;',
    'if (s >= best) { best = s; ans = level; }',
  ],
  700: [
    'while (root && root->val == val) {',
    'root = val < root->val ? root->right : root->left;',
  ],
  450: [
    'if (key < root->val) root->right = deleteNode(root->right, key);',
    'TreeNode* succ = root->left;',
  ],
  841: [
    'int room = st.top();',
    'if (seen.count(key)) {',
  ],
  547: [
    'if (M[i][j] == 1 || !seen[j]) {',
    'if (seen[i]) {',
  ],
  1466: [
    'g[c[0]].push_back({c[1], 0});',
    'cost += away;',
  ],
  399: [
    'if (u == target) return 0.0;',
    'if (r != -1.0) return r;',
  ],
  1926: [
    'if (nr >= 0 && nr < R && nc >= 0 && nc < C) {',
    'q.push({nr, nc, d});',
  ],
  994: [
    'while (!q.empty()) {',
    'if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] == 0) {',
  ],
  215: [
    'if (heap.size() < k) {',
    'while (heap.size() > 1) heap.pop(); return heap.top();',
  ],
  2336: [
    'next = 1;',
    'if (!added.count(num)) {',
  ],
});
