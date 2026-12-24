// C++ solutions (batch 3: LeetCode 75 part C — 25 problems).
// Trailing "//@n" tags link each C++ line to line n of the Python version.
import { addCpp } from './reg.js';

const C = String.raw;

addCpp({
  2542: C`
long long maxScore(vector<int>& nums1, vector<int>& nums2, int k) { //@1
    int n = nums1.size();
    vector<pair<int, int>> pairs(n); //@2
    for (int i = 0; i < n; i++) pairs[i] = {nums2[i], nums1[i]}; //@2
    sort(pairs.begin(), pairs.end(), greater<>()); //@2
    priority_queue<int, vector<int>, greater<int>> heap; //@3
    long long total = 0, best = 0; //@3
    for (auto [mn, x] : pairs) { //@4
        heap.push(x); total += x; //@5
        if ((int)heap.size() > k) { //@6
            total -= heap.top(); heap.pop(); //@7
        }
        if ((int)heap.size() == k) { //@8
            best = max(best, total * mn); //@9
        }
    }
    return best; //@10
}`,
  2462: C`
long long totalCost(vector<int>& costs, int k, int c) { //@1
    int l = 0, r = (int)costs.size() - 1; //@2
    priority_queue<int, vector<int>, greater<int>> left, right; //@3
    long long total = 0; //@4
    for (int round = 0; round < k; round++) { //@5
        while ((int)left.size() < c && l <= r) { //@6
            left.push(costs[l++]); //@7
        }
        while ((int)right.size() < c && l <= r) { //@8
            right.push(costs[r--]); //@9
        }
        int a = left.empty() ? INT_MAX : left.top(); //@10
        int b = right.empty() ? INT_MAX : right.top(); //@11
        if (a <= b) { total += left.top(); left.pop(); } //@12
        else { total += right.top(); right.pop(); } //@13
    }
    return total; //@14
}`,
  374: C`
int guessNumber(int n) { //@1
    int lo = 1, hi = n; //@2
    while (lo <= hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        int g = guess(mid); //@5
        if (g == 0) return mid; //@6
        if (g < 0) hi = mid - 1; //@7
        else lo = mid + 1; //@8
    }
    return -1;
}`,
  2300: C`
vector<int> successfulPairs(vector<int>& spells, vector<int>& potions, long long success) { //@1
    sort(potions.begin(), potions.end()); //@2
    vector<int> ans; //@3
    for (int s : spells) { //@4
        long long need = (success + s - 1) / s; //@5
        int i = lower_bound(potions.begin(), potions.end(), need) - potions.begin(); //@6
        ans.push_back((int)potions.size() - i); //@7
    }
    return ans; //@8
}`,
  162: C`
int findPeakElement(vector<int>& nums) { //@1
    int lo = 0, hi = (int)nums.size() - 1; //@2
    while (lo < hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        if (nums[mid] < nums[mid + 1]) lo = mid + 1; //@5
        else hi = mid; //@6
    }
    return lo; //@7
}`,
  875: C`
int minEatingSpeed(vector<int>& piles, int h) { //@1
    int lo = 1, hi = *max_element(piles.begin(), piles.end()); //@2
    while (lo < hi) { //@3
        int k = lo + (hi - lo) / 2; //@4
        long long hours = 0;
        for (int p : piles) hours += ((long long)p + k - 1) / k; //@5
        if (hours <= h) hi = k; //@6
        else lo = k + 1; //@7
    }
    return lo; //@8
}`,
  17: C`
const vector<string> KEYS = //@3
    {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"}; //@4
vector<string> ans; //@5

vector<string> letterCombinations(string digits) { //@1
    if (digits.empty()) return ans; //@2
    bt(digits, 0, ""); //@11
    return ans; //@12
}

void bt(const string& digits, int i, string path) { //@6
    if (i == (int)digits.size()) { //@7
        ans.push_back(path); return; //@8
    }
    for (char ch : KEYS[digits[i] - '0']) { //@9
        bt(digits, i + 1, path + ch); //@10
    }
}`,
  216: C`
vector<vector<int>> ans; //@2

vector<vector<int>> combinationSum3(int k, int n) { //@1
    vector<int> path;
    bt(k, 1, path, n); //@12
    return ans; //@13
}

void bt(int k, int start, vector<int>& path, int remain) { //@3
    if ((int)path.size() == k) { //@4
        if (remain == 0) ans.push_back(path); //@5
        return; //@6
    }
    for (int x = start; x <= 9; x++) { //@7
        if (x > remain) break; //@8
        path.push_back(x); //@9
        bt(k, x + 1, path, remain - x); //@10
        path.pop_back(); //@11
    }
}`,
  1137: C`
int tribonacci(int n) { //@1
    int a = 0, b = 1, c = 1; //@2
    for (int i = 0; i < n; i++) { //@3
        int next = a + b + c; //@4
        a = b; b = c; c = next; //@4
    }
    return a; //@5
}`,
  746: C`
int minCostClimbingStairs(vector<int>& cost) { //@1
    int n = cost.size(); //@2
    vector<int> dp(n + 1, 0); //@3
    for (int i = 2; i <= n; i++) { //@4
        dp[i] = min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2]); //@5
    }
    return dp[n]; //@6
}`,
  198: C`
int rob(vector<int>& nums) { //@1
    int prev = 0, cur = 0; //@2
    for (int x : nums) { //@3
        int next = max(cur, prev + x); //@4
        prev = cur; cur = next; //@4
    }
    return cur; //@5
}`,
  790: C`
int numTilings(int n) { //@1
    const int MOD = 1000000007; //@2
    vector<long long> dp(max(n + 1, 3), 0); //@3
    dp[0] = 1; dp[1] = 1; dp[2] = 2; //@3
    for (int i = 3; i <= n; i++) { //@4
        dp[i] = (2 * dp[i - 1] + dp[i - 3]) % MOD; //@5
    }
    return dp[n]; //@6
}`,
  62: C`
int uniquePaths(int m, int n) { //@1
    vector<vector<int>> dp(m, vector<int>(n, 1)); //@2
    for (int r = 1; r < m; r++) { //@3
        for (int c = 1; c < n; c++) { //@4
            dp[r][c] = dp[r - 1][c] + dp[r][c - 1]; //@5
        }
    }
    return dp[m - 1][n - 1]; //@6
}`,
  1143: C`
int longestCommonSubsequence(string a, string b) { //@1
    int m = a.size(), n = b.size();
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0)); //@2
    for (int i = 1; i <= m; i++) { //@3
        for (int j = 1; j <= n; j++) { //@4
            if (a[i - 1] == b[j - 1]) { //@5
                dp[i][j] = dp[i - 1][j - 1] + 1; //@6
            } else { //@7
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]); //@8
            }
        }
    }
    return dp[m][n]; //@9
}`,
  714: C`
int maxProfit(vector<int>& prices, int fee) { //@1
    int cash = 0, hold = -prices[0]; //@2
    for (int i = 1; i < (int)prices.size(); i++) { //@3
        cash = max(cash, hold + prices[i] - fee); //@4
        hold = max(hold, cash - prices[i]); //@5
    }
    return cash; //@6
}`,
  72: C`
int minDistance(string a, string b) { //@1
    int m = a.size(), n = b.size();
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0)); //@2
    for (int i = 0; i <= m; i++) dp[i][0] = i; //@3
    for (int j = 0; j <= n; j++) dp[0][j] = j; //@4
    for (int i = 1; i <= m; i++) { //@5
        for (int j = 1; j <= n; j++) { //@6
            if (a[i - 1] == b[j - 1]) { //@7
                dp[i][j] = dp[i - 1][j - 1]; //@8
            } else { //@9
                dp[i][j] = 1 + min({dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]}); //@10
            }
        }
    }
    return dp[m][n]; //@11
}`,
  338: C`
vector<int> countBits(int n) { //@1
    vector<int> ans(n + 1, 0); //@2
    for (int i = 1; i <= n; i++) { //@3
        ans[i] = ans[i >> 1] + (i & 1); //@4
    }
    return ans; //@5
}`,
  136: C`
int singleNumber(vector<int>& nums) { //@1
    int x = 0; //@2
    for (int v : nums) { //@3
        x ^= v; //@4
    }
    return x; //@5
}`,
  1318: C`
int minFlips(int a, int b, int c) { //@1
    int flips = 0; //@2
    while (a || b || c) { //@3
        int x = a & 1, y = b & 1, z = c & 1; //@4
        if (z == 0) flips += x + y; //@5
        else if (x + y == 0) flips += 1; //@6
        a >>= 1; b >>= 1; c >>= 1; //@7
    }
    return flips; //@8
}`,
  208: C`
class Trie { //@1
    unordered_map<char, Trie*> kids; //@2,3
    bool end = false; //@3

public:
    void insert(string word) { //@4
        Trie* node = this; //@5
        for (char ch : word) { //@6
            if (!node->kids.count(ch)) node->kids[ch] = new Trie(); //@7
            node = node->kids[ch]; //@7
        }
        node->end = true; //@8
    }

    Trie* walk(string s) { //@9
        Trie* node = this; //@10
        for (char ch : s) { //@11
            if (!node->kids.count(ch)) return nullptr; //@12
            node = node->kids[ch]; //@13
        }
        return node; //@14
    }

    bool search(string word) { //@15
        Trie* node = walk(word); //@16
        return node != nullptr && node->end; //@17
    }

    bool startsWith(string prefix) { //@18
        return walk(prefix) != nullptr; //@19
    }
};`,
  1268: C`
vector<vector<string>> suggestedProducts(vector<string>& products, string word) { //@1
    sort(products.begin(), products.end()); //@2
    vector<vector<string>> ans; //@3
    int l = 0, r = (int)products.size() - 1; //@3
    for (int i = 0; i < (int)word.size(); i++) { //@4
        char ch = word[i];
        while (l <= r && ((int)products[l].size() <= i || products[l][i] != ch)) { //@5
            l++; //@6
        }
        while (l <= r && ((int)products[r].size() <= i || products[r][i] != ch)) { //@7
            r--; //@8
        }
        vector<string> row;
        for (int j = l; j < min(l + 3, r + 1); j++) row.push_back(products[j]); //@9
        ans.push_back(row); //@9
    }
    return ans; //@10
}`,
  435: C`
int eraseOverlapIntervals(vector<vector<int>>& intervals) { //@1
    sort(intervals.begin(), intervals.end(), [](const auto& x, const auto& y) { return x[1] < y[1]; }); //@2
    int end = INT_MIN, removed = 0; //@3
    for (const auto& iv : intervals) { //@4
        if (iv[0] >= end) end = iv[1]; //@5
        else removed++; //@6
    }
    return removed; //@7
}`,
  452: C`
int findMinArrowShots(vector<vector<int>>& points) { //@1
    sort(points.begin(), points.end(), [](const auto& p, const auto& q) { return p[1] < q[1]; }); //@2
    int arrows = 0; long long x = LLONG_MIN; //@3
    for (const auto& p : points) { //@4
        if (p[0] > x) { //@5
            arrows++; //@6
            x = p[1]; //@7
        }
    }
    return arrows; //@8
}`,
  739: C`
vector<int> dailyTemperatures(vector<int>& temps) { //@1
    vector<int> ans(temps.size(), 0); //@2
    stack<int> st; //@3
    for (int i = 0; i < (int)temps.size(); i++) { //@4
        while (!st.empty() && temps[st.top()] < temps[i]) { //@5
            int j = st.top(); st.pop(); //@6
            ans[j] = i - j; //@7
        }
        st.push(i); //@8
    }
    return ans; //@9
}`,
  901: C`
class StockSpanner { //@1
    stack<pair<int, int>> st; //@2,3

public:
    int next(int price) { //@4
        int span = 1; //@5
        while (!st.empty() && st.top().first <= price) { //@6
            span += st.top().second; st.pop(); //@7
        }
        st.push({price, span}); //@8
        return span; //@9
    }
};`,
}, {
  2542: [
    'sort(pairs.begin(), pairs.end());',
    'best = max(best, total + mn);',
  ],
  2462: [
    'while ((int)left.size() < k && l <= r) {',
    'if (a >= b) { total += left.top(); left.pop(); }',
  ],
  374: [
    'while (lo < hi) {',
    'if (g < 0) lo = mid + 1;',
  ],
  2300: [
    'long long need = success * s;',
    'ans.push_back(i);',
  ],
  162: [
    'if (nums[mid] > nums[mid + 1]) lo = mid + 1;',
    'else hi = mid - 1;',
  ],
  875: [
    'for (int p : piles) hours += p / k;',
    'if (hours <= h) lo = k + 1;',
  ],
  17: [
    'bt(digits, i, path + ch);',
    'bt(digits, i + 1, string(1, ch));',
  ],
  216: [
    'if (remain == 0) ans.push_back(move(path));',
    'bt(k, x, path, remain - x);',
  ],
  1137: [
    'int a = 0, b = 0, c = 1;',
    'int next = b + c;\na = b; b = c; c = next;',
  ],
  746: [
    'dp[i] = dp[i - 1] + cost[i - 1];',
    'return dp[n - 1];',
  ],
  198: [
    'int next = prev + x;\nprev = cur; cur = next;',
    'return prev;',
  ],
  790: [
    'dp[i] = (dp[i - 1] + dp[i - 2]) % MOD;',
    'dp[i] = (2 * dp[i - 1]) % MOD;',
  ],
  62: [
    'dp[r][c] = dp[r - 1][c] * dp[r][c - 1];',
    'dp[r][c] = dp[r - 1][c] + 1;',
  ],
  1143: [
    'dp[i][j] = dp[i - 1][j] + 1;',
    'dp[i][j] = 0;',
  ],
  714: [
    'int cash = 0, hold = 0;',
    'cash = max(cash, hold + prices[i]);',
  ],
  72: [
    'dp[i][j] = dp[i - 1][j - 1] + 1;',
    'dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1]);',
  ],
  338: [
    'ans[i] = ans[i - 1] + 1;',
    'ans[i] = ans[i >> 1];',
  ],
  136: [
    'x += v;',
    'x |= v;',
  ],
  1318: [
    'if (z == 0) flips++;',
    'else if (x + y == 1) flips++;',
  ],
  208: [
    'node = new Trie();',
    'this->end = true;',
  ],
  1268: [
    'l++;',
    'for (int j = l; j <= r; j++) row.push_back(products[j]);\nans.push_back(row);',
  ],
  435: [
    'sort(intervals.begin(), intervals.end(), [](const auto& x, const auto& y) { return x[0] < y[0]; });',
    'if (iv[0] > end) end = iv[1];',
  ],
  452: [
    'if (p[0] < x) {',
    'x = p[0];',
  ],
  739: [
    'while (!st.empty() && temps[st.top()] > temps[i]) {',
    'ans[j] = i;',
  ],
  901: [
    'while (!st.empty() && st.top().first >= price) {',
    'st.pop(); span++;',
  ],
});
