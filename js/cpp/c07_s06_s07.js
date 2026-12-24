import { addCpp } from './reg.js';

const C = String.raw;

addCpp({
  25: C`
ListNode* reverseKGroup(ListNode* head, int k) { //@1
    ListNode dummy(0, head); //@2
    ListNode* groupPrev = &dummy; //@3
    while (true) { //@4
        ListNode* kth = groupPrev; //@5
        for (int i = 0; i < k; i++) { //@6
            kth = kth->next; //@7
            if (!kth) //@8
                return dummy.next; //@9
        }
        ListNode* groupNext = kth->next; //@10
        ListNode* prev = groupNext; //@11
        ListNode* cur = groupPrev->next; //@12
        while (cur != groupNext) { //@13
            ListNode* nxt = cur->next; //@14
            cur->next = prev; //@15
            prev = cur; //@16
            cur = nxt; //@17
        }
        ListNode* tmp = groupPrev->next; //@18
        groupPrev->next = kth; //@19
        groupPrev = tmp; //@20
    }
}
`,

  61: C`
ListNode* rotateRight(ListNode* head, int k) { //@1
    if (!head || !head->next || k == 0) //@2
        return head; //@3
    int n = 1; //@4
    ListNode* tail = head; //@5
    while (tail->next) { //@6
        tail = tail->next; //@7
        n++; //@8
    }
    k = k % n; //@9
    if (k == 0) //@10
        return head; //@11
    tail->next = head; //@12
    int steps = n - k; //@13
    ListNode* newTail = head; //@14
    for (int i = 0; i < steps - 1; i++) //@15
        newTail = newTail->next; //@16
    ListNode* newHead = newTail->next; //@17
    newTail->next = nullptr; //@18
    return newHead; //@19
}
`,

  138: C`
Node* copyRandomList(Node* head) { //@1
    if (!head) //@2
        return nullptr; //@3
    unordered_map<Node*, Node*> clones; //@4
    Node* cur = head; //@5
    while (cur) { //@6
        clones[cur] = new Node(cur->val); //@7
        cur = cur->next; //@8
    }
    cur = head; //@9
    while (cur) { //@10
        if (cur->next) //@11
            clones[cur]->next = clones[cur->next]; //@12
        if (cur->random) //@13
            clones[cur]->random = clones[cur->random]; //@14
        cur = cur->next; //@15
    }
    return clones[head]; //@16
}
`,

  50: C`
class Solution {
public:
    double myPow(double x, int n) { //@1
        long long k = n; //@1
        if (k < 0) { //@2
            x = 1.0 / x; //@3
            k = -k; //@4
        }
        return power(x, k); //@12
    }
private:
    double power(double a, long long k) { //@5
        if (k == 0) //@6
            return 1.0; //@7
        double half = power(a, k / 2); //@8
        if (k % 2 == 0) //@9
            return half * half; //@10
        return half * half * a; //@11
    }
};
`,

  1922: C`
class Solution {
    static constexpr long long MOD = 1'000'000'007LL; //@2
public:
    int countGoodNumbers(long long n) { //@1
        long long even = (n + 1) / 2; //@11
        long long odd = n / 2; //@12
        return static_cast<int>((power(5, even) * power(4, odd)) % MOD); //@13
    }
private:
    long long power(long long a, long long k) { //@3
        if (k == 0) //@4
            return 1; //@5
        long long half = power(a, k / 2); //@6
        long long res = (half * half) % MOD; //@7
        if (k % 2 == 1) //@8
            res = (res * a) % MOD; //@9
        return res; //@10
    }
};
`,

  22: C`
class Solution {
public:
    vector<string> generateParenthesis(int n) { //@1
        vector<string> ans; //@2
        bt(0, 0, "", n, ans); //@11
        return ans; //@12
    }
private:
    void bt(int openC, int closeC, string path, int n, vector<string>& ans) { //@3
        if (static_cast<int>(path.size()) == 2 * n) { //@4
            ans.push_back(path); //@5
            return; //@6
        }
        if (openC < n) //@7
            bt(openC + 1, closeC, path + "(", n, ans); //@8
        if (closeC < openC) //@9
            bt(openC, closeC + 1, path + ")", n, ans); //@10
    }
};
`,

  78: C`
class Solution {
public:
    vector<vector<int>> subsets(vector<int>& nums) { //@1
        vector<vector<int>> ans; //@2
        vector<int> path; //@3
        bt(0, nums, path, ans); //@12
        return ans; //@13
    }
private:
    void bt(int i, vector<int>& nums, vector<int>& path, vector<vector<int>>& ans) { //@4
        if (i == static_cast<int>(nums.size())) { //@5
            ans.push_back(path); //@6
            return; //@7
        }
        path.push_back(nums[i]); //@8
        bt(i + 1, nums, path, ans); //@9
        path.pop_back(); //@10
        bt(i + 1, nums, path, ans); //@11
    }
};
`,

  940: C`
class Solution {
public:
    int distinctSubseqII(string s) { //@1
        constexpr long long MOD = 1'000'000'007LL; //@2
        long long dp = 0; //@3
        unordered_map<char, long long> last; //@4
        for (char ch : s) { //@5
            long long prev = last.count(ch) ? last[ch] : 0; //@6
            last[ch] = (dp + 1) % MOD; //@7
            dp = (dp + last[ch] - prev + MOD) % MOD; //@8
        }
        return static_cast<int>(dp); //@9
    }
};
`,

  39: C`
class Solution {
public:
    vector<vector<int>> combinationSum(vector<int>& candidates, int target) { //@1
        vector<vector<int>> ans; //@2
        vector<int> path; //@3
        bt(0, target, candidates, path, ans); //@14
        return ans; //@15
    }
private:
    void bt(int start, int remain, vector<int>& c, vector<int>& path, vector<vector<int>>& ans) { //@4
        if (remain == 0) { //@5
            ans.push_back(path); //@6
            return; //@7
        }
        if (remain < 0) //@8
            return; //@9
        for (int i = start; i < static_cast<int>(c.size()); i++) { //@10
            path.push_back(c[i]); //@11
            bt(i, remain - c[i], c, path, ans); //@12
            path.pop_back(); //@13
        }
    }
};
`,

  40: C`
class Solution {
public:
    vector<vector<int>> combinationSum2(vector<int>& candidates, int target) { //@1
        sort(candidates.begin(), candidates.end()); //@2
        vector<vector<int>> ans; //@3
        vector<int> path; //@4
        bt(0, target, candidates, path, ans); //@17
        return ans; //@18
    }
private:
    void bt(int start, int remain, vector<int>& c, vector<int>& path, vector<vector<int>>& ans) { //@5
        if (remain == 0) { //@6
            ans.push_back(path); //@7
            return; //@8
        }
        for (int i = start; i < static_cast<int>(c.size()); i++) { //@9
            if (i > start && c[i] == c[i - 1]) //@10
                continue; //@11
            if (c[i] > remain) //@12
                break; //@13
            path.push_back(c[i]); //@14
            bt(i + 1, remain - c[i], c, path, ans); //@15
            path.pop_back(); //@16
        }
    }
};
`,

  90: C`
class Solution {
public:
    vector<vector<int>> subsetsWithDup(vector<int>& nums) { //@1
        sort(nums.begin(), nums.end()); //@2
        vector<vector<int>> ans; //@3
        vector<int> path; //@4
        bt(0, nums, path, ans); //@13
        return ans; //@14
    }
private:
    void bt(int start, vector<int>& nums, vector<int>& path, vector<vector<int>>& ans) { //@5
        ans.push_back(path); //@6
        for (int i = start; i < static_cast<int>(nums.size()); i++) { //@7
            if (i > start && nums[i] == nums[i - 1]) //@8
                continue; //@9
            path.push_back(nums[i]); //@10
            bt(i + 1, nums, path, ans); //@11
            path.pop_back(); //@12
        }
    }
};
`,

  131: C`
class Solution {
public:
    vector<vector<string>> partition(string s) { //@1
        vector<vector<string>> ans; //@2
        vector<string> path; //@3
        bt(0, s, path, ans); //@14
        return ans; //@15
    }
private:
    void bt(int start, const string& s, vector<string>& path, vector<vector<string>>& ans) { //@4
        if (start == static_cast<int>(s.size())) { //@5
            ans.push_back(path); //@6
            return; //@7
        }
        for (int end = start + 1; end <= static_cast<int>(s.size()); end++) { //@8
            string part = s.substr(start, end - start); //@9
            if (isPal(part)) { //@10
                path.push_back(part); //@11
                bt(end, s, path, ans); //@12
                path.pop_back(); //@13
            }
        }
    }
    bool isPal(const string& t) { //@10
        int l = 0, r = static_cast<int>(t.size()) - 1; //@10
        while (l < r) if (t[l++] != t[r--]) return false; //@10
        return true; //@10
    }
};
`,

  79: C`
class Solution {
public:
    bool exist(vector<vector<char>>& board, string word) { //@1
        int rows = board.size(), cols = board[0].size(); //@2
        for (int r = 0; r < rows; r++) //@15
            for (int c = 0; c < cols; c++) //@16
                if (dfs(board, word, r, c, 0, rows, cols)) //@17
                    return true; //@18
        return false; //@19
    }
private:
    bool dfs(vector<vector<char>>& board, const string& word, int r, int c, int i, int rows, int cols) { //@3
        if (i == static_cast<int>(word.size())) //@4
            return true; //@5
        if (r < 0 || r >= rows || c < 0 || c >= cols) //@6
            return false; //@7
        if (board[r][c] != word[i]) //@8
            return false; //@9
        char ch = board[r][c]; //@10
        board[r][c] = '#'; //@11
        bool found = dfs(board, word, r + 1, c, i + 1, rows, cols) || dfs(board, word, r - 1, c, i + 1, rows, cols) || dfs(board, word, r, c + 1, i + 1, rows, cols) || dfs(board, word, r, c - 1, i + 1, rows, cols); //@12
        board[r][c] = ch; //@13
        return found; //@14
    }
};
`,

  51: C`
class Solution {
public:
    vector<vector<string>> solveNQueens(int n) { //@1
        vector<string> board(n, string(n, '.')); //@2
        unordered_set<int> cols; //@3
        unordered_set<int> diag1; //@4
        unordered_set<int> diag2; //@5
        vector<vector<string>> ans; //@6
        bt(0, n, board, cols, diag1, diag2, ans); //@23
        return ans; //@24
    }
private:
    void bt(int r, int n, vector<string>& board, unordered_set<int>& cols, unordered_set<int>& diag1, unordered_set<int>& diag2, vector<vector<string>>& ans) { //@7
        if (r == n) { //@8
            ans.push_back(board); //@9
            return; //@10
        }
        for (int c = 0; c < n; c++) { //@11
            if (cols.count(c) || diag1.count(r - c) || diag2.count(r + c)) //@12
                continue; //@13
            board[r][c] = 'Q'; //@14
            cols.insert(c); //@15
            diag1.insert(r - c); //@16
            diag2.insert(r + c); //@17
            bt(r + 1, n, board, cols, diag1, diag2, ans); //@18
            board[r][c] = '.'; //@19
            cols.erase(c); //@20
            diag1.erase(r - c); //@21
            diag2.erase(r + c); //@22
        }
    }
};
`,

  139: C`
class Solution {
public:
    bool wordBreak(string s, vector<string>& wordDict) { //@1
        unordered_set<string> words(wordDict.begin(), wordDict.end()); //@2
        unordered_map<int, bool> memo; //@3
        return dfs(0, s, words, memo); //@15
    }
private:
    bool dfs(int i, const string& s, unordered_set<string>& words, unordered_map<int, bool>& memo) { //@4
        if (i == static_cast<int>(s.size())) //@5
            return true; //@6
        if (memo.count(i)) //@7
            return memo[i]; //@8
        for (int j = i + 1; j <= static_cast<int>(s.size()); j++) { //@9
            if (words.count(s.substr(i, j - i)) && dfs(j, s, words, memo)) { //@10
                memo[i] = true; //@11
                return true; //@12
            }
        }
        memo[i] = false; //@13
        return false; //@14
    }
};
`,

  37: C`
class Solution {
public:
    void solveSudoku(vector<vector<char>>& board) { //@1
        array<unordered_set<char>, 9> rows; //@2
        array<unordered_set<char>, 9> cols; //@3
        array<unordered_set<char>, 9> boxes; //@4
        vector<pair<int, int>> empty; //@5
        for (int r = 0; r < 9; r++) { //@6
            for (int c = 0; c < 9; c++) { //@7
                if (board[r][c] == '.') empty.emplace_back(r, c); //@8,9
                else { //@10
                    char ch = board[r][c]; //@11
                    rows[r].insert(ch); //@12
                    cols[c].insert(ch); //@13
                    boxes[(r / 3) * 3 + c / 3].insert(ch); //@14
                }
            }
        }
        bt(0, board, empty, rows, cols, boxes); //@34,35
    }
private:
    bool bt(int idx, vector<vector<char>>& board, vector<pair<int, int>>& empty, array<unordered_set<char>, 9>& rows, array<unordered_set<char>, 9>& cols, array<unordered_set<char>, 9>& boxes) { //@15
        if (idx == static_cast<int>(empty.size())) //@16
            return true; //@17
        auto [r, c] = empty[idx]; //@18
        int b = (r / 3) * 3 + c / 3; //@19
        for (char d = '1'; d <= '9'; d++) { //@20
            if (rows[r].count(d) || cols[c].count(d) || boxes[b].count(d)) //@21
                continue; //@22
            board[r][c] = d; //@23
            rows[r].insert(d); //@24
            cols[c].insert(d); //@25
            boxes[b].insert(d); //@26
            if (bt(idx + 1, board, empty, rows, cols, boxes)) //@27
                return true; //@28
            board[r][c] = '.'; //@29
            rows[r].erase(d); //@30
            cols[c].erase(d); //@31
            boxes[b].erase(d); //@32
        }
        return false; //@33
    }
};
`,

  282: C`
class Solution {
public:
    vector<string> addOperators(string num, int target) { //@1
        vector<string> ans; //@2
        bt(0, "", 0, 0, num, target, ans); //@19
        return ans; //@20
    }
private:
    void bt(int i, const string& expr, long long val, long long prev, const string& num, int target, vector<string>& ans) { //@3
        if (i == static_cast<int>(num.size())) { //@4
            if (val == target) //@5
                ans.push_back(expr); //@6
            return; //@7
        }
        for (int j = i + 1; j <= static_cast<int>(num.size()); j++) { //@8
            string s = num.substr(i, j - i); //@9
            if (s.size() > 1 && s[0] == '0') //@10
                break; //@11
            long long cur = stoll(s); //@12
            if (i == 0) //@13
                bt(j, s, cur, cur, num, target, ans); //@14
            else { //@15
                bt(j, expr + "+" + s, val + cur, cur, num, target, ans); //@16
                bt(j, expr + "-" + s, val - cur, -cur, num, target, ans); //@17
                bt(j, expr + "*" + s, val - prev + prev * cur, prev * cur, num, target, ans); //@18
            }
        }
    }
};
`,

  225: C`
class MyStack { //@1
    queue<int> q; //@2,3
public:
    void push(int x) { //@4
        q.push(x); //@5
        for (int i = 0; i < static_cast<int>(q.size()) - 1; i++) { //@6
            q.push(q.front()); //@7
            q.pop(); //@7
        }
    }
    int pop() { //@8
        int v = q.front(); q.pop(); return v; //@9
    }
    int top() { return q.front(); } //@10,11
    bool empty() { return q.empty(); } //@12,13
};
`,

  232: C`
class MyQueue { //@1
    stack<int> s1; //@2,3
    stack<int> s2; //@4
public:
    void push(int x) { s1.push(x); } //@5,6
    int peek() { //@7
        if (s2.empty()) { //@8
            while (!s1.empty()) { //@9
                s2.push(s1.top()); s1.pop(); //@10
            }
        }
        return s2.top(); //@11
    }
    int pop() { //@12
        peek(); //@13
        int v = s2.top(); s2.pop(); return v; //@14
    }
    bool empty() { return s1.empty() && s2.empty(); } //@15,16
};
`,

  20: C`
bool isValid(string s) { //@1
    unordered_map<char, char> pair = {{')', '('}, {']', '['}, {'}', '{'}}; //@2
    stack<char> st; //@3
    for (char ch : s) { //@4
        if (pair.count(ch)) { //@5
            if (st.empty() || st.top() != pair[ch]) //@6
                return false; //@7
            st.pop(); //@6
        } else { //@8
            st.push(ch); //@9
        }
    }
    return st.empty(); //@10
}
`,

  155: C`
class MinStack { //@1
    stack<int> st; //@2,3
    stack<int> mn; //@4
public:
    void push(int val) { //@5
        st.push(val); //@6
        int cur = mn.empty() ? val : min(val, mn.top()); //@7
        mn.push(cur); //@8
    }
    void pop() { //@9
        st.pop(); //@10
        mn.pop(); //@11
    }
    int top() { return st.top(); } //@12,13
    int getMin() { return mn.top(); } //@14,15
};
`,

  496: C`
vector<int> nextGreaterElement(vector<int>& nums1, vector<int>& nums2) { //@1
    unordered_map<int, int> nxt; //@2
    stack<int> st; //@3
    for (int x : nums2) { //@4
        while (!st.empty() && st.top() < x) { //@5
            nxt[st.top()] = x; //@6
            st.pop(); //@6
        }
        st.push(x); //@7
    }
    vector<int> ans; //@8
    for (int x : nums1) //@8
        ans.push_back(nxt.count(x) ? nxt[x] : -1); //@8
    return ans; //@8
}
`,

  503: C`
vector<int> nextGreaterElements(vector<int>& nums) { //@1
    int n = nums.size(); //@2
    vector<int> res(n, -1); //@3
    stack<int> st; //@4
    for (int i = 0; i < 2 * n; i++) { //@5
        int x = nums[i % n]; //@6
        while (!st.empty() && nums[st.top()] < x) { //@7
            res[st.top()] = x; //@8
            st.pop(); //@8
        }
        if (i < n) //@9
            st.push(i); //@10
    }
    return res; //@11
}
`,

  42: C`
int trap(vector<int>& height) { //@1
    int l = 0, r = static_cast<int>(height.size()) - 1; //@2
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
}
`,

  907: C`
int sumSubarrayMins(vector<int>& nums) { //@1
    constexpr long long MOD = 1'000'000'007LL; //@2
    stack<int> st; //@3
    long long ans = 0; //@4
    int n = nums.size(); //@5
    for (int i = 0; i <= n; i++) { //@6
        int cur = i < n ? nums[i] : -1; //@7
        while (!st.empty() && nums[st.top()] >= cur) { //@8
            int mid = st.top(); st.pop(); //@9
            long long left = mid - (st.empty() ? -1 : st.top()); //@10
            long long right = i - mid; //@11
            ans = (ans + nums[mid] * left * right) % MOD; //@12
        }
        st.push(i); //@13
    }
    return static_cast<int>(ans); //@14
}
`,

  2104: C`
class Solution {
public:
    long long subArrayRanges(vector<int>& nums) { //@1
        return total(nums, true) - total(nums, false); //@14
    }
private:
    long long total(vector<int>& nums, bool isMax) { //@2
        stack<int> st; //@3
        long long res = 0; //@4
        int n = nums.size(); //@5
        for (int i = 0; i <= n; i++) { //@6
            while (!st.empty() && (i == n || (isMax ? nums[st.top()] < nums[i] : nums[st.top()] > nums[i]))) { //@7
                int mid = st.top(); st.pop(); //@8
                long long left = mid - (st.empty() ? -1 : st.top()); //@9
                long long right = i - mid; //@10
                res += nums[mid] * left * right; //@11
            }
            st.push(i); //@12
        }
        return res; //@13
    }
};
`,
}, {
  25: [
    'ListNode* prev = nullptr;',
    'cur->next = nxt;',
  ],
  61: [
    'int steps = k;',
    'tail->next = nullptr;',
  ],
  138: [
    'clones[cur] = cur;',
    'clones[cur]->random = cur->random;',
  ],
  50: [
    'if (k > 0) {',
    'double half = power(a, k - 1);',
  ],
  1922: [
    'long long even = n / 2;',
    'return static_cast<int>(power(5, even) * power(4, odd));',
  ],
  22: [
    'if (closeC < n)',
    'if (openC <= n)',
  ],
  78: [
    'ans.push_back(&path);',
    ';',
  ],
  940: [
    'dp = (dp + last[ch]) % MOD;',
    'last[ch] = dp;',
  ],
  39: [
    'bt(i + 1, remain - c[i], c, path, ans);',
    'for (int i = 0; i < static_cast<int>(c.size()); i++) {',
  ],
  40: [
    'if (i > 0 && c[i] == c[i - 1])',
    'bt(i, remain - c[i], c, path, ans);',
  ],
  90: [
    'reverse(nums.begin(), nums.end());',
    'if (i > 0 && nums[i] == nums[i - 1])',
  ],
  131: [
    'for (int end = start; end <= static_cast<int>(s.size()); end++) {',
    'if (part.size() == 1) {',
  ],
  79: [
    'board[r][c] = ch;',
    ';',
  ],
  51: [
    'if (cols.count(c) || diag1.count(r - c))',
    ';',
  ],
  139: [
    'for (int j = i + 1; j < static_cast<int>(s.size()); j++) {',
    'if (words.count(s.substr(i, j - i))) {',
  ],
  37: [
    'if (rows[r].count(d) && cols[c].count(d) && boxes[b].count(d))',
    'if (!bt(idx + 1, board, empty, rows, cols, boxes))',
  ],
  282: [
    "if (s[0] == '0')",
    'bt(j, expr + "*" + s, val * cur, cur, num, target, ans);',
  ],
  225: [
    'for (int i = 0; i < static_cast<int>(q.size()); i++)',
    'return q.back();',
  ],
  232: [
    'if (true)',
    'return s1.empty() || s2.empty();',
  ],
  20: [
    'if (st.empty() || st.top() == pair[ch])',
    'return true;',
  ],
  155: [
    'int cur = mn.empty() ? val : max(val, mn.top());',
    'mn.top();',
  ],
  496: [
    'while (!st.empty() && st.top() > x)',
    'ans.push_back(nxt.count(x) ? nxt[x] : 0);',
  ],
  503: [
    'for (int i = 0; i < n; i++)',
    'int x = nums[i];',
  ],
  42: [
    'if (height[l] > height[r])',
    'water += height[l] - lmax;',
  ],
  907: [
    'while (!st.empty() && nums[st.top()] <= cur)',
    'ans = (ans + nums[mid] * (left + right)) % MOD;',
  ],
  2104: [
    'res += nums[mid] + left * right;',
    'return total(nums, true) + total(nums, false);',
  ],
});
