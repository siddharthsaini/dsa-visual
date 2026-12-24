import { addCpp } from './reg.js';

const C = String.raw;

addCpp({
  402: C`
string removeKdigits(string num, int k) { //@1
    string st; //@2
    for (char d : num) { //@3
        while (k > 0 && !st.empty() && st.back() > d) { //@4
            st.pop_back(); //@5
            k--; //@6
        }
        st.push_back(d); //@7
    }
    while (k > 0) { //@8
        st.pop_back(); //@9
        k--; //@10
    }
    size_t i = 0; //@11
    while (i < st.size() && st[i] == '0') //@12
        i++; //@13
    string res = st.substr(i); //@14
    return res.empty() ? "0" : res; //@15
}
`,

  84: C`
int largestRectangleArea(vector<int>& heights) { //@1
    stack<int> st; //@2
    int best = 0; //@3
    int n = heights.size(); //@4
    for (int i = 0; i <= n; i++) { //@5
        int cur = i < n ? heights[i] : 0; //@6
        while (!st.empty() && heights[st.top()] > cur) { //@7
            int h = heights[st.top()]; st.pop(); //@8
            int w = st.empty() ? i : i - st.top() - 1; //@9
            best = max(best, h * w); //@10
        }
        st.push(i); //@11
    }
    return best; //@12
}
`,

  85: C`
int maximalRectangle(vector<vector<char>>& matrix) { //@1
    int cols = matrix[0].size(); //@2
    vector<int> heights(cols, 0); //@3
    int best = 0; //@4
    for (const auto& row : matrix) { //@5
        for (int c = 0; c < cols; c++) //@6
            heights[c] = row[c] == '1' ? heights[c] + 1 : 0; //@7
        stack<int> st; //@8
        for (int i = 0; i <= cols; i++) { //@9
            int cur = i < cols ? heights[i] : 0; //@10
            while (!st.empty() && heights[st.top()] > cur) { //@11
                int h = heights[st.top()]; st.pop(); //@12
                int w = st.empty() ? i : i - st.top() - 1; //@13
                best = max(best, h * w); //@14
            }
            st.push(i); //@15
        }
    }
    return best; //@16
}
`,

  239: C`
vector<int> maxSlidingWindow(vector<int>& nums, int k) { //@1
    deque<int> dq; //@2
    vector<int> ans; //@3
    for (int r = 0; r < (int)nums.size(); r++) { //@4
        while (!dq.empty() && nums[dq.back()] <= nums[r]) //@5
            dq.pop_back(); //@6
        dq.push_back(r); //@7
        if (dq.front() <= r - k) //@8
            dq.pop_front(); //@9
        if (r >= k - 1) //@10
            ans.push_back(nums[dq.front()]); //@11
    }
    return ans; //@12
}
`,

  146: C`
class LRUCache { //@1
    int cap = 0; //@2,3
    list<pair<int, int>> order; //@4
    unordered_map<int, list<pair<int, int>>::iterator> cache; //@4
public:
    void setup(int capacity) { //@5
        cap = capacity; //@6
        order.clear(); cache.clear(); //@7
    }
    int get(int key) { //@8
        if (!cache.count(key)) //@9
            return -1; //@10
        int val = cache[key]->second; order.erase(cache[key]); //@11
        order.push_back({key, val}); cache[key] = prev(order.end()); //@12
        return val; //@13
    }
    void put(int key, int value) { //@14
        if (cache.count(key)) { //@15
            order.erase(cache[key]); //@16
        } else if ((int)cache.size() == cap) { //@17
            int old = order.front().first; //@18
            order.pop_front(); cache.erase(old); //@19
        }
        order.push_back({key, value}); cache[key] = prev(order.end()); //@20
    }
};
`,

  460: C`
class LFUCache { //@1
    int cap = 0, minf = 0; //@2,3,4
    unordered_map<int, int> val; //@5
    unordered_map<int, int> freq; //@6
    unordered_map<int, list<int>> groups; //@7
    unordered_map<int, list<int>::iterator> pos; //@7
    void touch(int key) { //@14
        int f = freq[key]; //@15
        groups[f].erase(pos[key]); //@16
        if (groups[f].empty() && minf == f) //@17
            minf++; //@18
        freq[key] = f + 1; //@19
        groups[f + 1].push_back(key); //@20,21,22
        pos[key] = prev(groups[f + 1].end()); //@22
    }
public:
    void setup(int capacity) { //@8
        cap = capacity; minf = 0; //@9,10
        val.clear(); freq.clear(); groups.clear(); pos.clear(); //@11,12,13
    }
    int get(int key) { //@23
        if (!val.count(key)) return -1; //@24,25
        touch(key); //@26
        return val[key]; //@27
    }
    void put(int key, int value) { //@28
        if (cap == 0) return; //@29,30
        if (val.count(key)) { //@31
            val[key] = value; touch(key); return; //@32,33,34
        }
        if ((int)val.size() == cap) { //@35
            int old = groups[minf].front(); //@36
            groups[minf].pop_front(); //@37
            val.erase(old); //@38
            freq.erase(old); pos.erase(old); //@39
        }
        val[key] = value; //@40
        freq[key] = 1; //@41
        groups[1].push_back(key); //@42,43,44
        pos[key] = prev(groups[1].end()); //@44
        minf = 1; //@45
    }
};
`,

  3: C`
int lengthOfLongestSubstring(string s) { //@1
    unordered_map<char, int> seen; //@2
    int l = 0; //@3
    int best = 0; //@4
    for (int r = 0; r < (int)s.size(); r++) { //@5
        char c = s[r]; //@6
        if (seen.count(c) && seen[c] >= l) { //@7
            l = seen[c] + 1; //@8
        }
        seen[c] = r; //@9
        best = max(best, r - l + 1); //@10
    }
    return best; //@11
}
`,

  424: C`
int characterReplacement(string s, int k) { //@1
    unordered_map<char, int> cnt; //@2
    int l = 0, top = 0, best = 0; //@3,4,5
    for (int r = 0; r < (int)s.size(); r++) { //@6
        char c = s[r]; //@7
        cnt[c]++; //@8
        top = max(top, cnt[c]); //@9
        while ((r - l + 1) - top > k) { //@10
            cnt[s[l]]--; //@11
            l++; //@12
        }
        best = max(best, r - l + 1); //@13
    }
    return best; //@14
}
`,

  930: C`
int atMost(const vector<int>& nums, int g) { //@2
    if (g < 0) //@3
        return 0; //@4
    int l = 0, s = 0, ans = 0; //@5,6,7
    for (int r = 0; r < (int)nums.size(); r++) { //@8
        s += nums[r]; //@9
        while (s > g) { //@10
            s -= nums[l++]; //@11,12
        }
        ans += r - l + 1; //@13
    }
    return ans; //@14
}
int numSubarraysWithSum(vector<int>& nums, int goal) { //@1
    return atMost(nums, goal) - atMost(nums, goal - 1); //@15
}
`,

  1248: C`
int atMost(const vector<int>& nums, int g) { //@2
    if (g < 0) //@3
        return 0; //@4
    int l = 0, odd = 0, ans = 0; //@5,6,7
    for (int r = 0; r < (int)nums.size(); r++) { //@8
        odd += nums[r] % 2; //@9
        while (odd > g) { //@10
            odd -= nums[l] % 2; //@11
            l++; //@12
        }
        ans += r - l + 1; //@13
    }
    return ans; //@14
}
int numberOfSubarrays(vector<int>& nums, int k) { //@1
    return atMost(nums, k) - atMost(nums, k - 1); //@15
}
`,

  1358: C`
int numberOfSubstrings(string s) { //@1
    int cnt[3] = {0, 0, 0}; //@2
    int l = 0, ans = 0; //@3,4
    for (int r = 0; r < (int)s.size(); r++) { //@5
        cnt[s[r] - 'a']++; //@6
        while (cnt[0] > 0 && cnt[1] > 0 && cnt[2] > 0) { //@7
            ans += (int)s.size() - r; //@8
            cnt[s[l] - 'a']--; //@9
            l++; //@10
        }
    }
    return ans; //@11
}
`,

  1423: C`
int maxScore(vector<int>& cards, int k) { //@1
    int left = accumulate(cards.begin(), cards.begin() + k, 0); //@2
    int right = 0; //@3
    int best = left; //@4
    int n = cards.size(); //@5
    for (int i = 0; i < k; i++) { //@6
        left -= cards[k - 1 - i]; //@7
        right += cards[n - 1 - i]; //@8
        best = max(best, left + right); //@9
    }
    return best; //@10
}
`,

  340: C`
int lengthOfLongestSubstringKDistinct(string s, int k) { //@1
    unordered_map<char, int> cnt; //@2
    int l = 0, best = 0; //@3,4
    for (int r = 0; r < (int)s.size(); r++) { //@5
        char c = s[r]; //@6
        cnt[c]++; //@7
        while ((int)cnt.size() > k) { //@8
            cnt[s[l]]--; //@9
            if (cnt[s[l]] == 0) //@10
                cnt.erase(s[l]); //@11
            l++; //@12
        }
        best = max(best, r - l + 1); //@13
    }
    return best; //@14
}
`,

  76: C`
string minWindow(string s, string t) { //@1
    if (t.empty()) return ""; //@2,3
    unordered_map<char, int> need, have; //@4,5
    for (char c : t) need[c]++; //@4
    int formed = 0, goal = need.size(), l = 0; //@6,7,8
    int bestLen = INT_MAX, bestL = 0, bestR = 0; //@9
    for (int r = 0; r < (int)s.size(); r++) { //@10
        char c = s[r]; //@11
        have[c]++; //@12
        if (need.count(c) && have[c] == need[c]) //@13
            formed++; //@14
        while (formed == goal) { //@15
            if (r - l + 1 < bestLen) { //@16
                bestLen = r - l + 1; bestL = l; bestR = r; //@17
            }
            char d = s[l]; //@18
            have[d]--; //@19
            if (need.count(d) && have[d] < need[d]) //@20
                formed--; //@21
            l++; //@22
        }
    }
    if (bestLen == INT_MAX) return ""; //@23,24
    return s.substr(bestL, bestR - bestL + 1); //@25
}
`,

  727: C`
string minWindowSubseq(string s1, string s2) { //@1
    int n = s1.size(), m = s2.size(), i = 0; //@2,3,4
    string best; //@5
    while (i < n) { //@6
        int j = 0; //@7
        while (i < n) { //@8
            if (s1[i] == s2[j]) { //@9
                j++; //@10
                if (j == m) break; //@11,12
            }
            i++; //@13
        }
        if (j < m) break; //@14,15
        int end = i; //@16
        j = m - 1; //@17
        while (j >= 0) { //@18
            if (s1[i] == s2[j]) j--; //@19,20
            i--; //@21
        }
        i++; //@22
        if (best.empty() || end - i + 1 < (int)best.size()) { //@23
            best = s1.substr(i, end - i + 1); //@24
        }
        i++; //@25
    }
    return best; //@26
}
`,

  455: C`
int findContentChildren(vector<int>& g, vector<int>& s) { //@1
    sort(g.begin(), g.end()); //@2
    sort(s.begin(), s.end()); //@3
    int i = 0, j = 0; //@4,5
    while (i < (int)g.size() && j < (int)s.size()) { //@6
        if (s[j] >= g[i]) //@7
            i++; //@8
        j++; //@9
    }
    return i; //@10
}
`,

  860: C`
bool lemonadeChange(vector<int>& bills) { //@1
    int five = 0, ten = 0; //@2,3
    for (int b : bills) { //@4
        if (b == 5) five++; //@5,6
        else if (b == 10) { //@7
            if (five == 0) return false; //@8,9
            five--; //@10
            ten++; //@11
        } else { //@12
            if (ten > 0 && five > 0) { //@13
                ten--; //@14
                five--; //@15
            } else if (five >= 3) { //@16
                five -= 3; //@17
            } else { //@18
                return false; //@19
            }
        }
    }
    return true; //@20
}
`,

  678: C`
bool checkValidString(string s) { //@1
    int lo = 0, hi = 0; //@2,3
    for (char c : s) { //@4
        if (c == '(') { //@5
            lo++; //@6
            hi++; //@7
        } else if (c == ')') { //@8
            lo--; //@9
            hi--; //@10
        } else { //@11
            lo--; //@12
            hi++; //@13
        }
        if (hi < 0) return false; //@14,15
        if (lo < 0) lo = 0; //@16,17
    }
    return lo == 0; //@18
}
`,

  55: C`
bool canJump(vector<int>& nums) { //@1
    int far = 0; //@2
    for (int i = 0; i < (int)nums.size(); i++) { //@3
        if (i > far) return false; //@4,5
        far = max(far, i + nums[i]); //@6
    }
    return true; //@7
}
`,

  45: C`
int jump(vector<int>& nums) { //@1
    int jumps = 0, end = 0, far = 0; //@2,3,4
    for (int i = 0; i < (int)nums.size() - 1; i++) { //@5
        far = max(far, i + nums[i]); //@6
        if (i == end) { //@7
            jumps++; //@8
            end = far; //@9
        }
    }
    return jumps; //@10
}
`,

  135: C`
int candy(vector<int>& ratings) { //@1
    int n = ratings.size(); //@2
    vector<int> candies(n, 1); //@3
    for (int i = 1; i < n; i++) { //@4
        if (ratings[i] > ratings[i - 1]) { //@5
            candies[i] = candies[i - 1] + 1; //@6
        }
    }
    for (int i = n - 2; i >= 0; i--) { //@7
        if (ratings[i] > ratings[i + 1]) { //@8
            candies[i] = max(candies[i], candies[i + 1] + 1); //@9
        }
    }
    return accumulate(candies.begin(), candies.end(), 0); //@10
}
`,

  57: C`
vector<vector<int>> insert(vector<vector<int>>& intervals, vector<int>& nw) { //@1
    vector<vector<int>> res; //@2
    int i = 0, n = intervals.size(); //@3,4
    while (i < n && intervals[i][1] < nw[0]) { //@5
        res.push_back(intervals[i]); //@6
        i++; //@7
    }
    while (i < n && intervals[i][0] <= nw[1]) { //@8
        nw[0] = min(nw[0], intervals[i][0]); //@9
        nw[1] = max(nw[1], intervals[i][1]); //@10
        i++; //@11
    }
    res.push_back(nw); //@12
    while (i < n) { //@13
        res.push_back(intervals[i]); //@14
        i++; //@15
    }
    return res; //@16
}
`,

  23: C`
ListNode* mergeKLists(vector<ListNode*>& lists) { //@1
    vector<ListNode*> cur = lists; //@2
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> heap; //@3
    for (int i = 0; i < (int)cur.size(); i++) { //@4
        ListNode* node = cur[i]; //@4
        if (node != nullptr) { //@5
            heap.push({node->val, i}); //@6
        }
    }
    ListNode* head = nullptr; //@7
    ListNode* tail = nullptr; //@8
    while (!heap.empty()) { //@9
        auto [val, i] = heap.top(); heap.pop(); //@10
        ListNode* node = cur[i]; //@11
        cur[i] = node->next; //@12
        if (cur[i] != nullptr) { //@13
            heap.push({cur[i]->val, i}); //@14
        }
        if (head == nullptr) { //@15
            head = node; //@16
            tail = node; //@17
        } else { //@18
            tail->next = node; //@19
            tail = node; //@20
        }
    }
    return head; //@21
}
`,

  621: C`
int leastInterval(vector<char>& tasks, int n) { //@1
    int counts[26] = {}; //@2
    for (char c : tasks) counts[c - 'A']++; //@2
    priority_queue<int, vector<int>, greater<int>> heap; //@3
    for (int c : counts) if (c > 0) heap.push(-c); //@3,4
    queue<pair<int, int>> q; //@5
    int time = 0; //@6
    while (!heap.empty() || !q.empty()) { //@7
        time++; //@8
        if (!heap.empty()) { //@9
            int left = heap.top() + 1; heap.pop(); //@10
            if (left < 0) { //@11
                q.push({left, time + n}); //@12
            }
        }
        if (!q.empty() && q.front().second == time) { //@13
            heap.push(q.front().first); q.pop(); //@14
        }
    }
    return time; //@15
}
`,
}, {
  402: [
    'while (k > 0 && !st.empty() && st.back() < d)',
    'return res;',
  ],
  84: [
    'while (!st.empty() && heights[st.top()] < cur)',
    'int w = st.empty() ? i : i - st.top();',
  ],
  85: [
    "heights[c] = row[c] == '1' ? heights[c] + 1 : heights[c];",
    'int w = st.empty() ? i : i - st.top() + 1;',
  ],
  239: [
    'while (!dq.empty() && nums[dq.back()] >= nums[r])',
    'dq.pop_back();',
  ],
  146: [
    'order.push_back({key, -1}); cache[key] = prev(order.end());',
    'int old = order.back().first;',
  ],
  460: [
    'if (groups[f].empty())',
    'minf = 0;',
  ],
  3: [
    'if (seen.count(c)) {',
    'l = seen[c];',
  ],
  424: [
    'top = cnt[c];',
    'while ((r - l + 1) - top >= k) {',
  ],
  930: [
    'while (s >= g) {',
    'ans += 1;',
  ],
  1248: [
    'odd += nums[r];',
    'return atMost(nums, k);',
  ],
  1358: [
    'while (cnt[0] > 0 || cnt[1] > 0 || cnt[2] > 0) {',
    'ans += 1;',
  ],
  1423: [
    'left -= cards[i];',
    'best = left + right;',
  ],
  340: [
    'while ((int)cnt.size() >= k) {',
    'cnt[s[l]] = 0;',
  ],
  76: [
    'if (need.count(c) && have[c] >= need[c])',
    'if (need.count(d) && have[d] <= need[d])',
  ],
  727: [
    'if (end - i + 1 < (int)best.size()) {',
    'i = end + 1;',
  ],
  455: [
    'while (i < (int)g.size() || j < (int)s.size()) {',
    'if (s[j] > g[i])',
  ],
  860: [
    'if (ten > 0 || five > 0) {',
    '} else if (five >= 2) {',
  ],
  678: [
    'if (lo < 0) return false;',
    'return hi == 0;',
  ],
  55: [
    'if (i >= far) return false;',
    'far = max(far, nums[i]);',
  ],
  45: [
    'for (int i = 0; i < (int)nums.size(); i++) {',
    'far = i + nums[i];',
  ],
  135: [
    'if (ratings[i] >= ratings[i - 1]) {',
    'candies[i] = candies[i + 1] + 1;',
  ],
  57: [
    'while (i < n && intervals[i][0] < nw[0]) {',
    'while (i < n && intervals[i][0] < nw[1]) {',
  ],
  23: [
    'heap.push({val, i});',
    'head = node;',
  ],
  621: [
    'int left = heap.top() - 1; heap.pop();',
    'q.push({left, time + n - 1});',
  ],
});
