// C++17 solutions & Build-the-code traps: A2Z Step 16 (Dynamic Programming) — 31 problems.
import { addCpp } from './reg.js';
const C = String.raw;

addCpp({

70: C`
int climbStairs(int n) { //@1
    vector<int> dp(n + 1, 0); //@2
    dp[0] = 1; //@3
    dp[1] = 1; //@4
    for (int i = 2; i <= n; i++) { //@5
        dp[i] = dp[i - 1] + dp[i - 2]; //@6
    } //@5
    return dp[n]; //@7
}
`,

213: C`
int rob(vector<int>& nums) { //@1
    if (nums.size() == 1) { //@2
        return nums[0]; //@3
    } //@2
    auto linear = [&](int l, int r) { //@4
        int prev = 0, cur = 0; //@5
        for (int i = l; i < r; i++) { //@6
            int next = max(cur, prev + nums[i]); //@7
            prev = cur; //@7
            cur = next; //@7
        } //@6
        return cur; //@8
    };
    return max(linear(0, (int)nums.size() - 1), linear(1, (int)nums.size())); //@9
}
`,

63: C`
int uniquePathsWithObstacles(vector<vector<int>>& g) { //@1
    int R = g.size(), C = g[0].size(); //@2
    vector<vector<int>> dp(R, vector<int>(C, 0)); //@3
    for (int r = 0; r < R; r++) { //@4
        for (int c = 0; c < C; c++) { //@5
            if (g[r][c] == 1) { //@6
                continue; //@7
            } //@6
            if (r == 0 && c == 0) { //@8
                dp[r][c] = 1; //@9
            } else { //@10
                int up = r > 0 ? dp[r - 1][c] : 0; //@11
                int left = c > 0 ? dp[r][c - 1] : 0; //@12
                dp[r][c] = up + left; //@13
            } //@10
        } //@5
    } //@4
    return dp[R - 1][C - 1]; //@14
}
`,

64: C`
int minPathSum(vector<vector<int>>& g) { //@1
    int R = g.size(), C = g[0].size(); //@2
    vector<vector<int>> dp(R, vector<int>(C, 0)); //@3
    dp[0][0] = g[0][0]; //@4
    for (int c = 1; c < C; c++) { //@5
        dp[0][c] = dp[0][c - 1] + g[0][c]; //@6
    } //@5
    for (int r = 1; r < R; r++) { //@7
        dp[r][0] = dp[r - 1][0] + g[r][0]; //@8
    } //@7
    for (int r = 1; r < R; r++) { //@9
        for (int c = 1; c < C; c++) { //@10
            dp[r][c] = g[r][c] + min(dp[r - 1][c], dp[r][c - 1]); //@11
        } //@10
    } //@9
    return dp[R - 1][C - 1]; //@12
}
`,

120: C`
int minimumTotal(vector<vector<int>>& tri) { //@1
    int n = tri.size(); //@2
    vector<vector<int>> dp = tri; //@3
    for (int r = n - 2; r >= 0; r--) { //@4
        for (int c = 0; c <= r; c++) { //@5
            dp[r][c] += min(dp[r + 1][c], dp[r + 1][c + 1]); //@6
        } //@5
    } //@4
    return dp[0][0]; //@7
}
`,

931: C`
int minFallingPathSum(vector<vector<int>>& mat) { //@1
    int R = mat.size(), C = mat[0].size(); //@2
    vector<vector<int>> dp = mat; //@3
    for (int r = 1; r < R; r++) { //@4
        for (int c = 0; c < C; c++) { //@5
            int best = dp[r - 1][c]; //@6
            if (c > 0) { //@7
                best = min(best, dp[r - 1][c - 1]); //@8
            } //@7
            if (c + 1 < C) { //@9
                best = min(best, dp[r - 1][c + 1]); //@10
            } //@9
            dp[r][c] += best; //@11
        } //@5
    } //@4
    return *min_element(dp[R - 1].begin(), dp[R - 1].end()); //@12
}
`,

416: C`
bool canPartition(vector<int>& nums) { //@1
    int total = accumulate(nums.begin(), nums.end(), 0); //@2
    if (total % 2 == 1) { //@3
        return false; //@4
    } //@3
    int target = total / 2; //@5
    vector<bool> dp(target + 1, false); //@6
    dp[0] = true; //@7
    for (int x : nums) { //@8
        for (int s = target; s >= x; s--) { //@9
            if (dp[s - x]) { //@10
                dp[s] = true; //@11
            } //@10
        } //@9
    } //@8
    return dp[target]; //@12
}
`,

2035: C`
int minimumDifference(vector<int>& nums) { //@1
    int n = nums.size() / 2; //@2
    vector<int> left(nums.begin(), nums.begin() + n); //@3
    vector<int> right(nums.begin() + n, nums.end()); //@3
    int total = accumulate(nums.begin(), nums.end(), 0); //@4
    auto sums = [](const vector<int>& arr) { //@5
        int m = arr.size(); //@6
        vector<unordered_set<int>> res(m + 1); //@6
        res[0].insert(0); //@7
        for (int x : arr) { //@8
            for (int k = m; k > 0; k--) { //@9
                vector<int> prev(res[k - 1].begin(), res[k - 1].end()); //@10
                for (int s : prev) { //@10
                    res[k].insert(s + x); //@11
                } //@10
            } //@9
        } //@8
        return res; //@12
    };
    auto ls = sums(left); //@13
    auto rs = sums(right); //@14
    int best = INT_MAX; //@15
    for (int k = 0; k <= n; k++) { //@16
        vector<int> rlist(rs[n - k].begin(), rs[n - k].end()); //@17
        sort(rlist.begin(), rlist.end()); //@17
        for (int a : ls[k]) { //@18
            double need = total / 2.0 - a; //@19
            int j = lower_bound(rlist.begin(), rlist.end(), need) - rlist.begin(); //@20
            for (int idx : {j, j - 1}) { //@21
                if (idx >= 0 && idx < (int)rlist.size()) { //@22
                    int sub = a + rlist[idx]; //@23
                    best = min(best, abs(total - 2 * sub)); //@24
                } //@22
            } //@21
        } //@18
    } //@16
    return best; //@25
}
`,

322: C`
int coinChange(vector<int>& coins, int amount) { //@1
    vector<int> dp(amount + 1, amount + 1); //@2
    dp[0] = 0; //@3
    for (int a = 1; a <= amount; a++) { //@4
        for (int c : coins) { //@5
            if (a >= c) { //@6
                dp[a] = min(dp[a], dp[a - c] + 1); //@7
            } //@6
        } //@5
    } //@4
    return dp[amount] > amount ? -1 : dp[amount]; //@8
}
`,

494: C`
int findTargetSumWays(vector<int>& nums, int target) { //@1
    int total = accumulate(nums.begin(), nums.end(), 0); //@2
    if (abs(target) > total || (total + target) % 2 == 1) { //@3
        return 0; //@4
    } //@3
    int need = (total + target) / 2; //@5
    vector<int> dp(need + 1, 0); //@6
    dp[0] = 1; //@7
    for (int x : nums) { //@8
        for (int s = need; s >= x; s--) { //@9
            dp[s] += dp[s - x]; //@10
        } //@9
    } //@8
    return dp[need]; //@11
}
`,

518: C`
int change(int amount, vector<int>& coins) { //@1
    vector<int> dp(amount + 1, 0); //@2
    dp[0] = 1; //@3
    for (int c : coins) { //@4
        for (int a = c; a <= amount; a++) { //@5
            dp[a] += dp[a - c]; //@6
        } //@5
    } //@4
    return dp[amount]; //@7
}
`,

516: C`
int longestPalindromeSubseq(string s) { //@1
    int n = s.size(); //@2
    vector<vector<int>> dp(n, vector<int>(n, 0)); //@3
    for (int i = n - 1; i >= 0; i--) { //@4
        dp[i][i] = 1; //@5
        for (int j = i + 1; j < n; j++) { //@6
            if (s[i] == s[j]) { //@7
                dp[i][j] = dp[i + 1][j - 1] + 2; //@8
            } else { //@9
                dp[i][j] = max(dp[i + 1][j], dp[i][j - 1]); //@10
            } //@9
        } //@6
    } //@4
    return dp[0][n - 1]; //@11
}
`,

1312: C`
int minInsertions(string s) { //@1
    int n = s.size(); //@2
    string t(s.rbegin(), s.rend()); //@3
    vector<vector<int>> dp(n + 1, vector<int>(n + 1, 0)); //@4
    for (int i = 1; i <= n; i++) { //@5
        for (int j = 1; j <= n; j++) { //@6
            if (s[i - 1] == t[j - 1]) { //@7
                dp[i][j] = dp[i - 1][j - 1] + 1; //@8
            } else { //@9
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]); //@10
            } //@9
        } //@6
    } //@5
    return n - dp[n][n]; //@11
}
`,

583: C`
int minDistance(string a, string b) { //@1
    int m = a.size(), n = b.size(); //@2
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0)); //@3
    for (int i = 1; i <= m; i++) { //@4
        for (int j = 1; j <= n; j++) { //@5
            if (a[i - 1] == b[j - 1]) { //@6
                dp[i][j] = dp[i - 1][j - 1] + 1; //@7
            } else { //@8
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]); //@9
            } //@8
        } //@5
    } //@4
    return m + n - 2 * dp[m][n]; //@10
}
`,

1092: C`
string shortestCommonSupersequence(string a, string b) { //@1
    int m = a.size(), n = b.size(); //@2
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0)); //@3
    for (int i = 1; i <= m; i++) { //@4
        for (int j = 1; j <= n; j++) { //@5
            if (a[i - 1] == b[j - 1]) { //@6
                dp[i][j] = dp[i - 1][j - 1] + 1; //@7
            } else { //@8
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]); //@9
            } //@8
        } //@5
    } //@4
    string res; //@10
    int i = m, j = n; //@11
    while (i > 0 && j > 0) { //@12
        if (a[i - 1] == b[j - 1]) { //@13
            res.push_back(a[i - 1]); //@14
            i--; //@15
            j--; //@16
        } else if (dp[i - 1][j] >= dp[i][j - 1]) { //@17
            res.push_back(a[i - 1]); //@18
            i--; //@19
        } else { //@20
            res.push_back(b[j - 1]); //@21
            j--; //@22
        } //@13
    } //@12
    while (i > 0) { //@23
        res.push_back(a[i - 1]); //@24
        i--; //@25
    } //@23
    while (j > 0) { //@26
        res.push_back(b[j - 1]); //@27
        j--; //@28
    } //@26
    reverse(res.begin(), res.end()); //@29
    return res; //@29
}
`,

115: C`
int numDistinct(string s, string t) { //@1
    int m = s.size(), n = t.size(); //@2
    vector<vector<unsigned long long>> dp(n + 1, vector<unsigned long long>(m + 1, 0)); //@3
    for (int j = 0; j <= m; j++) { //@4
        dp[0][j] = 1; //@5
    } //@4
    for (int i = 1; i <= n; i++) { //@6
        for (int j = 1; j <= m; j++) { //@7
            dp[i][j] = dp[i][j - 1]; //@8
            if (t[i - 1] == s[j - 1]) { //@9
                dp[i][j] += dp[i - 1][j - 1]; //@10
            } //@9
        } //@7
    } //@6
    return (int)dp[n][m]; //@11
}
`,

44: C`
bool isMatch(string s, string p) { //@1
    int m = s.size(), n = p.size(); //@2
    vector<vector<bool>> dp(m + 1, vector<bool>(n + 1, false)); //@3
    dp[0][0] = true; //@4
    for (int j = 1; j <= n; j++) { //@5
        if (p[j - 1] == '*') { //@6
            dp[0][j] = dp[0][j - 1]; //@7
        } //@6
    } //@5
    for (int i = 1; i <= m; i++) { //@8
        for (int j = 1; j <= n; j++) { //@9
            if (p[j - 1] == '*') { //@10
                dp[i][j] = dp[i - 1][j] || dp[i][j - 1]; //@11
            } else if (p[j - 1] == '?' || s[i - 1] == p[j - 1]) { //@12
                dp[i][j] = dp[i - 1][j - 1]; //@13
            } //@12
        } //@9
    } //@8
    return dp[m][n]; //@14
}
`,

122: C`
int maxProfit(vector<int>& prices) { //@1
    int profit = 0; //@2
    for (int i = 1; i < (int)prices.size(); i++) { //@3
        if (prices[i] > prices[i - 1]) { //@4
            profit += prices[i] - prices[i - 1]; //@5
        } //@4
    } //@3
    return profit; //@6
}
`,

123: C`
int maxProfit(vector<int>& prices) { //@1
    int b1 = INT_MIN, s1 = 0, b2 = INT_MIN, s2 = 0; //@2
    for (int p : prices) { //@3
        b1 = max(b1, -p); //@4
        s1 = max(s1, b1 + p); //@5
        b2 = max(b2, s1 - p); //@6
        s2 = max(s2, b2 + p); //@7
    } //@3
    return s2; //@8
}
`,

188: C`
int maxProfit(int k, vector<int>& prices) { //@1
    if (k == 0 || prices.empty()) { //@2
        return 0; //@3
    } //@2
    vector<int> buy(k + 1, INT_MIN); //@4
    vector<int> sell(k + 1, 0); //@5
    for (int p : prices) { //@6
        for (int t = 1; t <= k; t++) { //@7
            buy[t] = max(buy[t], sell[t - 1] - p); //@8
            sell[t] = max(sell[t], buy[t] + p); //@9
        } //@7
    } //@6
    return sell[k]; //@10
}
`,

309: C`
int maxProfit(vector<int>& prices) { //@1
    int hold = INT_MIN, sold = 0, rest = 0; //@2
    for (int p : prices) { //@3
        int nh = max(hold, rest - p); //@4
        int ns = hold + p; //@5
        int nr = max(rest, sold); //@6
        hold = nh; sold = ns; rest = nr; //@7
    } //@3
    return max(sold, rest); //@8
}
`,

300: C`
int lengthOfLIS(vector<int>& nums) { //@1
    int n = nums.size(); //@2
    vector<int> dp(n, 1); //@2
    for (int i = 0; i < n; i++) { //@3
        for (int j = 0; j < i; j++) { //@4
            if (nums[j] < nums[i]) { //@5
                dp[i] = max(dp[i], dp[j] + 1); //@6
            } //@5
        } //@4
    } //@3
    return *max_element(dp.begin(), dp.end()); //@7
}
`,

368: C`
vector<int> largestDivisibleSubset(vector<int>& nums) { //@1
    sort(nums.begin(), nums.end()); //@2
    int n = nums.size(); //@3
    vector<vector<int>> dp(n); //@3
    for (int i = 0; i < n; i++) dp[i] = {nums[i]}; //@3
    vector<int> best = dp[0]; //@4
    for (int i = 0; i < n; i++) { //@5
        for (int j = 0; j < i; j++) { //@6
            if (nums[i] % nums[j] == 0 && dp[j].size() + 1 > dp[i].size()) { //@7
                dp[i] = dp[j]; //@8
                dp[i].push_back(nums[i]); //@8
            } //@7
        } //@6
        if (dp[i].size() > best.size()) { //@9
            best = dp[i]; //@10
        } //@9
    } //@5
    return best; //@11
}
`,

1048: C`
int longestStrChain(vector<string>& words) { //@1
    sort(words.begin(), words.end(), [](const string& a, const string& b) { return a.size() < b.size(); }); //@2
    unordered_map<string, int> dp; //@3
    int best = 1; //@4
    for (const string& w : words) { //@5
        dp[w] = 1; //@6
        for (int k = 0; k < (int)w.size(); k++) { //@7
            string prev = w.substr(0, k) + w.substr(k + 1); //@8
            if (dp.count(prev)) { //@9
                dp[w] = max(dp[w], dp[prev] + 1); //@10
            } //@9
        } //@7
        best = max(best, dp[w]); //@11
    } //@5
    return best; //@12
}
`,

673: C`
int findNumberOfLIS(vector<int>& nums) { //@1
    int n = nums.size(); //@2
    vector<int> dp(n, 1); //@3
    vector<int> cnt(n, 1); //@4
    for (int i = 0; i < n; i++) { //@5
        for (int j = 0; j < i; j++) { //@6
            if (nums[j] < nums[i]) { //@7
                if (dp[j] + 1 > dp[i]) { //@8
                    dp[i] = dp[j] + 1; //@9
                    cnt[i] = cnt[j]; //@10
                } else if (dp[j] + 1 == dp[i]) { //@11
                    cnt[i] += cnt[j]; //@12
                } //@11
            } //@7
        } //@6
    } //@5
    int best = *max_element(dp.begin(), dp.end()); //@13
    int ans = 0; //@14
    for (int i = 0; i < n; i++) { //@14
        if (dp[i] == best) ans += cnt[i]; //@14
    } //@14
    return ans; //@14
}
`,

1547: C`
int minCost(int n, vector<int>& cuts) { //@1
    vector<int> c = {0}; //@2
    sort(cuts.begin(), cuts.end()); //@2
    c.insert(c.end(), cuts.begin(), cuts.end()); //@2
    c.push_back(n); //@2
    int m = c.size(); //@3
    vector<vector<int>> dp(m, vector<int>(m, 0)); //@4
    for (int gap = 2; gap < m; gap++) { //@5
        for (int i = 0; i < m - gap; i++) { //@6
            int j = i + gap; //@7
            int best = INT_MAX; //@8
            for (int k = i + 1; k < j; k++) { //@8
                best = min(best, dp[i][k] + dp[k][j]); //@8
            } //@8
            dp[i][j] = best + c[j] - c[i]; //@8
        } //@6
    } //@5
    return dp[0][m - 1]; //@9
}
`,

312: C`
int maxCoins(vector<int>& nums) { //@1
    vector<int> a = {1}; //@2
    a.insert(a.end(), nums.begin(), nums.end()); //@2
    a.push_back(1); //@2
    int n = a.size(); //@3
    vector<vector<int>> dp(n, vector<int>(n, 0)); //@4
    for (int gap = 2; gap < n; gap++) { //@5
        for (int i = 0; i < n - gap; i++) { //@6
            int j = i + gap; //@7
            for (int k = i + 1; k < j; k++) { //@8
                int coins = a[i] * a[k] * a[j] + dp[i][k] + dp[k][j]; //@9
                if (coins > dp[i][j]) { //@10
                    dp[i][j] = coins; //@11
                } //@10
            } //@8
        } //@6
    } //@5
    return dp[0][n - 1]; //@12
}
`,

1106: C`
bool parseBoolExpr(string expression) { //@1
    vector<char> st; //@2
    for (char ch : expression) { //@3
        if (ch == ',') { //@4
            continue; //@5
        } //@4
        if (ch != ')') { //@6
            st.push_back(ch); //@7
            continue; //@8
        } //@6
        vector<char> vals; //@9
        while (st.back() != '(') { //@10
            vals.push_back(st.back()); //@11
            st.pop_back(); //@11
        } //@10
        st.pop_back(); //@12
        char op = st.back(); //@13
        st.pop_back(); //@13
        if (op == '!') { //@14
            st.push_back(vals[0] == 'f' ? 't' : 'f'); //@15
        } else if (op == '&') { //@16
            bool allT = all_of(vals.begin(), vals.end(), [](char v) { return v == 't'; }); //@17
            st.push_back(allT ? 't' : 'f'); //@17
        } else { //@18
            bool anyT = any_of(vals.begin(), vals.end(), [](char v) { return v == 't'; }); //@19
            st.push_back(anyT ? 't' : 'f'); //@19
        } //@14
    } //@3
    return st[0] == 't'; //@20
}
`,

132: C`
int minCut(string s) { //@1
    int n = s.size(); //@2
    vector<int> dp(n + 1); //@3
    for (int i = 0; i <= n; i++) dp[i] = i - 1; //@3
    for (int i = 0; i < n; i++) { //@4
        for (int j = 0; j <= i; j++) { //@5
            string sub = s.substr(j, i - j + 1); //@6
            string rev(sub.rbegin(), sub.rend()); //@7
            if (sub == rev) { //@7
                dp[i + 1] = min(dp[i + 1], dp[j] + 1); //@8
            } //@7
        } //@5
    } //@4
    return dp[n]; //@9
}
`,

1043: C`
int maxSumAfterPartitioning(vector<int>& arr, int k) { //@1
    int n = arr.size(); //@2
    vector<int> dp(n + 1, 0); //@3
    for (int i = 1; i <= n; i++) { //@4
        int best = 0; //@5
        for (int size = 1; size <= min(k, i); size++) { //@6
            best = max(best, arr[i - size]); //@7
            dp[i] = max(dp[i], dp[i - size] + best * size); //@8
        } //@6
    } //@4
    return dp[n]; //@9
}
`,

1277: C`
int countSquares(vector<vector<int>>& matrix) { //@1
    int m = matrix.size(), n = matrix[0].size(); //@2
    vector<vector<int>> dp(m, vector<int>(n, 0)); //@3
    int total = 0; //@4
    for (int r = 0; r < m; r++) { //@5
        for (int c = 0; c < n; c++) { //@6
            if (matrix[r][c] == 1) { //@7
                if (r == 0 || c == 0) { //@8
                    dp[r][c] = 1; //@9
                } else { //@10
                    dp[r][c] = 1 + min({dp[r - 1][c], dp[r][c - 1], dp[r - 1][c - 1]}); //@11
                } //@10
                total += dp[r][c]; //@12
            } //@7
        } //@6
    } //@5
    return total; //@13
}
`,

}, {

70: [
  `dp[i] = dp[i - 1] + 1;`,
  `return dp[n - 1];`,
],
213: [
  `int next = prev + nums[i];\nprev = cur;\ncur = next;`,
  `return linear(0, (int)nums.size());`,
],
63: [
  `if (g[r][c] == 0) {`,
  `dp[r][c] = max(up, left);`,
],
64: [
  `dp[0][c] = g[0][c];`,
  `dp[r][c] = g[r][c] + max(dp[r - 1][c], dp[r][c - 1]);`,
],
120: [
  `for (int r = 0; r < n - 1; r++) {`,
  `dp[r][c] += max(dp[r + 1][c], dp[r + 1][c + 1]);`,
],
931: [
  `best = max(best, dp[r - 1][c - 1]);`,
  `return dp[R - 1][C - 1];`,
],
416: [
  `for (int s = x; s <= target; s++) {`,
  `if (total % 2 == 0) {`,
],
2035: [
  `vector<int> rlist(rs[k].begin(), rs[k].end());\nsort(rlist.begin(), rlist.end());`,
  `best = min(best, abs(total - sub));`,
],
322: [
  `vector<int> dp(amount + 1, 0);`,
  `dp[a] = min(dp[a], dp[a - c]);`,
],
494: [
  `for (int s = x; s <= need; s++) {`,
  `dp[s] = max(dp[s], dp[s - x]);`,
],
518: [
  `for (int a = amount; a >= c; a--) {`,
  `dp[a] = dp[a - c];`,
],
516: [
  `for (int i = 0; i < n; i++) {`,
  `dp[i][j] = dp[i + 1][j - 1] + 1;`,
],
1312: [
  `dp[i][j] = dp[i - 1][j] + 1;`,
  `return dp[n][n];`,
],
583: [
  `dp[i][j] = dp[i - 1][j - 1];`,
  `return m + n - dp[m][n];`,
],
1092: [
  `} else if (dp[i - 1][j] <= dp[i][j - 1]) {`,
  `return res;`,
],
115: [
  `dp[0][j] = 0;`,
  `dp[i][j] += dp[i - 1][j];`,
],
44: [
  `dp[i][j] = dp[i][j - 1];`,
  `dp[i][j] = dp[i - 1][j];`,
],
122: [
  `if (prices[i] < prices[i - 1]) {`,
  `profit = prices[i] - prices[i - 1];`,
],
123: [
  `int b1 = 0, s1 = 0, b2 = 0, s2 = 0;`,
  `b2 = max(b2, -p);`,
],
188: [
  `vector<int> buy(k + 1, 0);`,
  `buy[t] = max(buy[t], -p);`,
],
309: [
  `int nh = max(hold, sold - p);`,
  `int hold = 0, sold = 0, rest = 0;`,
],
300: [
  `if (nums[j] <= nums[i]) {`,
  `dp[i] = dp[j] + 1;`,
],
368: [
  `if (nums[i] % nums[j] == 0) {`,
  `dp[i] = {nums[j], nums[i]};`,
],
1048: [
  `sort(words.begin(), words.end());`,
  `dp[w] = dp[prev] + 1;`,
],
673: [
  `cnt[i] += cnt[j];`,
  `cnt[i] = cnt[j];`,
],
1547: [
  `vector<int> c = {0};\nc.insert(c.end(), cuts.begin(), cuts.end());\nc.push_back(n);`,
  `dp[i][j] = best;`,
],
312: [
  `vector<int> a = {0};\na.insert(a.end(), nums.begin(), nums.end());\na.push_back(0);`,
  `int coins = a[k - 1] * a[k] * a[k + 1] + dp[i][k] + dp[k][j];`,
],
1106: [
  `bool anyT = any_of(vals.begin(), vals.end(), [](char v) { return v == 't'; });\nst.push_back(anyT ? 't' : 'f');`,
  `bool allT = all_of(vals.begin(), vals.end(), [](char v) { return v == 't'; });\nst.push_back(allT ? 't' : 'f');`,
],
132: [
  `for (int i = 0; i <= n; i++) dp[i] = i;`,
  `dp[i + 1] = dp[j] + 1;`,
],
1043: [
  `dp[i] = max(dp[i], dp[i - size] + best);`,
  `for (int size = 1; size < min(k, i); size++) {`,
],
1277: [
  `dp[r][c] = 1 + max({dp[r - 1][c], dp[r][c - 1], dp[r - 1][c - 1]});`,
  `total = max(total, dp[r][c]);`,
],

});
