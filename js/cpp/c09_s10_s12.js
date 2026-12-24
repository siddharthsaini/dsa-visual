import { addCpp } from './reg.js';

const C = String.raw;

addCpp({
  846: C`
bool isNStraightHand(vector<int>& hand, int groupSize) { //@1
    if (hand.size() % groupSize != 0) { //@2
        return false; //@3
    }
    unordered_map<int, int> count; //@4
    for (int c : hand) count[c]++; //@4
    set<int> heap; //@5,6
    for (auto& [k, _] : count) heap.insert(k); //@5,6
    while (!heap.empty()) { //@7
        int first = *heap.begin(); //@8
        for (int x = first; x < first + groupSize; x++) { //@9
            if (count[x] == 0) { //@10
                return false; //@11
            }
            count[x]--; //@12
            if (count[x] == 0) { //@13
                if (x != *heap.begin()) { //@14
                    return false; //@15
                }
                heap.erase(heap.begin()); //@16
            }
        }
    }
    return true; //@17
}
`,

  355: C`
class Twitter { //@1
    int time = 0; //@2,3
    unordered_map<int, vector<pair<int, int>>> tweets; //@4
    unordered_map<int, unordered_set<int>> followees; //@5
public:
    void postTweet(int userId, int tweetId) { //@6
        time++; //@7
        tweets[userId].push_back({time, tweetId}); //@8
    }
    vector<int> getNewsFeed(int userId) { //@9
        unordered_set<int> users = followees[userId]; //@10
        users.insert(userId); //@11
        using Entry = tuple<int, int, int, int>;
        priority_queue<Entry, vector<Entry>, greater<Entry>> heap; //@12
        for (int u : users) { //@13
            auto& tlist = tweets[u]; //@14
            if (!tlist.empty()) { //@15
                int idx = (int)tlist.size() - 1; //@16
                auto [ts, tid] = tlist[idx]; //@17
                heap.push({-ts, tid, u, idx}); //@18
            }
        }
        vector<int> feed; //@19
        while (!heap.empty() && feed.size() < 10) { //@20
            auto [neg, tid, u, idx] = heap.top(); heap.pop(); //@21
            feed.push_back(tid); //@22
            if (idx > 0) { //@23
                auto [ts, nxt] = tweets[u][idx - 1]; //@24
                heap.push({-ts, nxt, u, idx - 1}); //@25
            }
        }
        return feed; //@26
    }
    void follow(int followerId, int followeeId) { //@27
        if (followerId != followeeId) { //@28
            followees[followerId].insert(followeeId); //@29
        }
    }
    void unfollow(int followerId, int followeeId) { //@30
        if (followees.count(followerId)) { //@31
            followees[followerId].erase(followeeId); //@31
        }
    }
};
`,

  703: C`
class KthLargest { //@1
    int k = 0; //@2,3
    priority_queue<int, vector<int>, greater<int>> heap; //@4
public:
    void init(int k, vector<int>& nums) { //@5
        this->k = k; //@6
        heap = decltype(heap)(); //@7
        for (int x : nums) { //@8
            add(x); //@9
        }
    }
    int add(int val) { //@10
        heap.push(val); //@11
        if ((int)heap.size() > k) { //@12
            heap.pop(); //@13
        }
        return heap.top(); //@14
    }
};
`,

  295: C`
class MedianFinder { //@1
    priority_queue<int> lo; //@2,3
    priority_queue<int, vector<int>, greater<int>> hi; //@4
public:
    void addNum(int num) { //@5
        lo.push(num); //@6
        hi.push(lo.top()); lo.pop(); //@7
        if (hi.size() > lo.size()) { //@8
            lo.push(hi.top()); hi.pop(); //@9
        }
    }
    double findMedian() { //@10
        if (lo.size() > hi.size()) { //@11
            return static_cast<double>(lo.top()); //@12
        }
        return (lo.top() + hi.top()) / 2.0; //@13
    }
};
`,

  347: C`
vector<int> topKFrequent(vector<int>& nums, int k) { //@1
    unordered_map<int, int> count; //@2
    for (int x : nums) count[x]++; //@2
    using P = pair<int, int>;
    priority_queue<P, vector<P>, greater<P>> heap; //@3
    for (auto& [num, freq] : count) { //@4
        heap.push({freq, num}); //@5
        if ((int)heap.size() > k) { //@6
            heap.pop(); //@7
        }
    }
    vector<int> ans; //@8
    while (!heap.empty()) { ans.push_back(heap.top().second); heap.pop(); } //@8
    return ans; //@8
}
`,

  421: C`
int findMaximumXOR(vector<int>& nums) { //@1
    int mx = *max_element(nums.begin(), nums.end()); //@2
    int top = 0; while ((mx >> top) > 1) top++; //@2
    vector<array<int, 2>> trie = {{-1, -1}}; //@3
    int best = 0; //@4
    for (int x : nums) { //@5
        int node = 0; //@6
        for (int b = top; b >= 0; b--) { //@7
            int bit = (x >> b) & 1; //@8
            if (trie[node][bit] == -1) { //@9
                trie[node][bit] = (int)trie.size(); //@10
                trie.push_back({-1, -1}); //@11
            }
            node = trie[node][bit]; //@12
        }
    }
    for (int x : nums) { //@13
        int node = 0; //@14
        int val = 0; //@15
        for (int b = top; b >= 0; b--) { //@16
            int bit = (x >> b) & 1; //@17
            int want = 1 - bit; //@18
            if (trie[node][want] != -1) { //@19
                val = val | (1 << b); //@20
                node = trie[node][want]; //@21
            } else { //@22
                node = trie[node][bit]; //@23
            }
        }
        best = max(best, val); //@24
    }
    return best; //@25
}
`,

  1707: C`
vector<int> maximizeXor(vector<int>& nums, vector<vector<int>>& queries) { //@1
    sort(nums.begin(), nums.end()); //@2
    int top = nums.back(); //@3
    for (auto& q : queries) top = max(top, q[0]); //@3
    int msb = 0; while ((top >> msb) > 1) msb++; top = msb; //@4
    vector<int> order(queries.size()); //@5
    iota(order.begin(), order.end(), 0); //@5
    sort(order.begin(), order.end(), [&](int a, int b) { return queries[a][1] < queries[b][1]; }); //@5
    vector<array<int, 2>> trie = {{-1, -1}}; //@6
    vector<int> ans(queries.size(), -1); //@7
    int i = 0; //@8
    for (int qi : order) { //@9
        int x = queries[qi][0], limit = queries[qi][1]; //@10
        while (i < (int)nums.size() && nums[i] <= limit) { //@11
            int node = 0; //@12
            for (int b = top; b >= 0; b--) { //@13
                int bit = (nums[i] >> b) & 1; //@14
                if (trie[node][bit] == -1) { //@15
                    trie[node][bit] = (int)trie.size(); //@16
                    trie.push_back({-1, -1}); //@17
                }
                node = trie[node][bit]; //@18
            }
            i++; //@19
        }
        if (i == 0) { //@20
            continue; //@21
        }
        int node = 0; //@22
        int val = 0; //@23
        for (int b = top; b >= 0; b--) { //@24
            int bit = (x >> b) & 1; //@25
            int want = 1 - bit; //@26
            if (trie[node][want] != -1) { //@27
                val = val | (1 << b); //@28
                node = trie[node][want]; //@29
            } else { //@30
                node = trie[node][bit]; //@31
            }
        }
        ans[qi] = val; //@32
    }
    return ans; //@33
}
`,

  144: C`
vector<int> preorderTraversal(TreeNode* root) { //@1
    vector<int> ans; //@2
    dfs(root, ans); //@8
    return ans; //@9
}
void dfs(TreeNode* node, vector<int>& ans) { //@3
    if (!node) return; //@4
    ans.push_back(node->val); //@5
    dfs(node->left, ans); //@6
    dfs(node->right, ans); //@7
}
`,

  94: C`
vector<int> inorderTraversal(TreeNode* root) { //@1
    vector<int> ans; //@2
    dfs(root, ans); //@8
    return ans; //@9
}
void dfs(TreeNode* node, vector<int>& ans) { //@3
    if (!node) return; //@4
    dfs(node->left, ans); //@5
    ans.push_back(node->val); //@6
    dfs(node->right, ans); //@7
}
`,

  145: C`
vector<int> postorderTraversal(TreeNode* root) { //@1
    vector<int> ans; //@2
    dfs(root, ans); //@8
    return ans; //@9
}
void dfs(TreeNode* node, vector<int>& ans) { //@3
    if (!node) return; //@4
    dfs(node->left, ans); //@5
    dfs(node->right, ans); //@6
    ans.push_back(node->val); //@7
}
`,

  102: C`
vector<vector<int>> levelOrder(TreeNode* root) { //@1
    vector<vector<int>> ans; //@3
    if (!root) return ans; //@2
    deque<TreeNode*> q; q.push_back(root); //@3
    while (!q.empty()) { //@4
        vector<int> level; //@5
        for (int i = (int)q.size(); i > 0; i--) { //@6
            TreeNode* node = q.front(); q.pop_front(); //@7
            level.push_back(node->val); //@8
            if (node->left) q.push_back(node->left); //@9
            if (node->right) q.push_back(node->right); //@10
        }
        ans.push_back(level); //@11
    }
    return ans; //@12
}
`,

  110: C`
bool isBalanced(TreeNode* root) { //@1
    return height(root) != -1; //@9
}
int height(TreeNode* node) { //@2
    if (!node) return 0; //@3
    int l = height(node->left); //@4
    int r = height(node->right); //@5
    if (l == -1 || r == -1 || abs(l - r) > 1) { //@6
        return -1; //@7
    }
    return 1 + max(l, r); //@8
}
`,

  543: C`
int diameterOfBinaryTree(TreeNode* root) { //@1
    int best = 0; //@2
    depth(root, best); //@10
    return best; //@11
}
int depth(TreeNode* node, int& best) { //@3,4
    if (!node) return 0; //@5
    int l = depth(node->left, best); //@6
    int r = depth(node->right, best); //@7
    best = max(best, l + r); //@8
    return 1 + max(l, r); //@9
}
`,

  124: C`
int maxPathSum(TreeNode* root) { //@1
    int best = INT_MIN; //@2
    gain(root, best); //@10
    return best; //@11
}
int gain(TreeNode* node, int& best) { //@3,4
    if (!node) return 0; //@5
    int l = max(0, gain(node->left, best)); //@6
    int r = max(0, gain(node->right, best)); //@7
    best = max(best, node->val + l + r); //@8
    return node->val + max(l, r); //@9
}
`,

  100: C`
bool isSameTree(TreeNode* p, TreeNode* q) { //@1
    if (!p && !q) return true; //@2
    if (!p || !q || p->val != q->val) return false; //@3
    return isSameTree(p->left, q->left) && isSameTree(p->right, q->right); //@4
}
`,

  103: C`
vector<vector<int>> zigzagLevelOrder(TreeNode* root) { //@1
    vector<vector<int>> ans; //@3
    if (!root) return ans; //@2
    deque<TreeNode*> q; q.push_back(root); //@3
    bool rev = false; //@3
    while (!q.empty()) { //@4
        vector<int> level; //@5
        for (int i = (int)q.size(); i > 0; i--) { //@6
            TreeNode* node = q.front(); q.pop_front(); //@7
            level.push_back(node->val); //@8
            if (node->left) q.push_back(node->left); //@9
            if (node->right) q.push_back(node->right); //@10
        }
        if (rev) reverse(level.begin(), level.end()); //@11
        ans.push_back(level); //@11
        rev = !rev; //@12
    }
    return ans; //@13
}
`,
}, {
  846: [
    'if (x == *heap.begin()) {',
    'heap.erase(prev(heap.end()));',
  ],
  355: [
    'heap.push({ts, tid, u, idx});',
    'heap.push({-ts, nxt, u, idx + 1});',
  ],
  703: [
    'if ((int)heap.size() >= k) {',
    'return heap.back();',
  ],
  295: [
    'lo.push(-num);',
    'return (-lo.top() + hi.top()) / 2.0;',
  ],
  347: [
    'heap.push({num, freq});',
    'if ((int)heap.size() < k) {',
  ],
  421: [
    'if (trie[node][bit] != -1) {',
    'val = val | bit;',
  ],
  1707: [
    'while (i < (int)nums.size() && nums[i] < limit) {',
    'ans[i] = val;',
  ],
  144: [
    'ans.push_back(node->left->val);',
    'dfs(node->right, ans);',
  ],
  94: [
    'dfs(node->right, ans);',
    'ans.push_back(node->left->val);',
  ],
  145: [
    'dfs(node->right, ans);',
    'if (!node->left) ans.push_back(node->val);',
  ],
  102: [
    'if (node->right) q.push_back(node->right);',
    'TreeNode* node = q.back(); q.pop_back();',
  ],
  110: [
    'if (l == -1 || r == -1 || abs(l - r) >= 1) {\n    return -1;\n}',
    'return max(l, r);',
  ],
  543: [
    'best = max(best, l + r + 1);',
    'return 1 + min(l, r);',
  ],
  124: [
    'int best = 0;',
    'return node->val + l + r;',
  ],
  100: [
    'if (!p || !q || p->val == q->val) return false;',
    'return isSameTree(p->left, q->left) || isSameTree(p->right, q->right);',
  ],
  103: [
    'if (!rev) reverse(level.begin(), level.end()); ans.push_back(level);',
    'rev = true;',
  ],
});
