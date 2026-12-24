// C++17 solutions and build-puzzle traps for LeetCode 75 batch A (25 problems).
import { addCpp } from './reg.js';
const C = String.raw;

addCpp({
  1768: C`
string mergeAlternately(string a, string b) { //@1
    string out; //@2
    size_t i = 0; //@3
    while (i < a.size() || i < b.size()) { //@4
        if (i < a.size()) out += a[i]; //@5
        if (i < b.size()) out += b[i]; //@6
        i++; //@7
    }
    return out; //@8
}`,

  1071: C`
string gcdOfStrings(string s, string t) { //@1
    if (s + t != t + s) { //@2
        return ""; //@3
    }
    size_t g = gcd(s.size(), t.size()); //@4
    return s.substr(0, g); //@5
}`,

  1431: C`
vector<bool> kidsWithCandies(vector<int>& candies, int extra) { //@1
    int best = *max_element(candies.begin(), candies.end()); //@2
    vector<bool> ans; //@3
    for (int c : candies) ans.push_back(c + extra >= best); //@3
    return ans; //@3
}`,

  605: C`
bool canPlaceFlowers(vector<int>& bed, int n) { //@1
    int m = bed.size();
    for (int i = 0; i < m; i++) { //@2
        bool left = i == 0 || bed[i - 1] == 0; //@3
        bool right = i == m - 1 || bed[i + 1] == 0; //@4
        if (bed[i] == 0 && left && right) { //@5
            bed[i] = 1; //@6
            n--; //@7
        }
    }
    return n <= 0; //@8
}`,

  345: C`
string reverseVowels(string s) { //@1
    const string V = "aeiouAEIOU"; //@2
    int l = 0, r = (int)s.size() - 1; //@3
    while (l < r) { //@4
        if (V.find(s[l]) == string::npos) l++; //@5
        else if (V.find(s[r]) == string::npos) r--; //@6
        else { //@7
            swap(s[l], s[r]); //@8
            l++; r--; //@9
        }
    }
    return s; //@10
}`,

  151: C`
string reverseWords(string s) { //@1
    istringstream iss(s); //@2
    vector<string> words; //@2
    for (string w; iss >> w;) words.push_back(w); //@2
    reverse(words.begin(), words.end()); //@3
    string out; //@4
    for (size_t i = 0; i < words.size(); i++) out += (i ? " " : "") + words[i]; //@4
    return out; //@4
}`,

  238: C`
vector<int> productExceptSelf(vector<int>& nums) { //@1
    int n = nums.size(); vector<int> ans(n, 1); //@2
    int pre = 1; //@3
    for (int i = 0; i < n; i++) { //@4
        ans[i] = pre; //@5
        pre *= nums[i]; //@6
    }
    int suf = 1; //@7
    for (int i = n - 1; i >= 0; i--) { //@8
        ans[i] *= suf; //@9
        suf *= nums[i]; //@10
    }
    return ans; //@11
}`,

  334: C`
bool increasingTriplet(vector<int>& nums) { //@1
    int first = INT_MAX, second = INT_MAX; //@2
    for (int x : nums) { //@3
        if (x <= first) first = x; //@4
        else if (x <= second) second = x; //@5
        else return true; //@6
    }
    return false; //@7
}`,

  443: C`
int compress(vector<char>& chars) { //@1
    int w = 0, i = 0, n = chars.size(); //@2
    while (i < n) { //@3
        int j = i; //@4
        while (j < n && chars[j] == chars[i]) { //@5
            j++; //@6
        }
        chars[w++] = chars[i]; //@7
        if (j - i > 1) { //@8
            for (char d : to_string(j - i)) { //@9
                chars[w++] = d; //@10
            }
        }
        i = j; //@11
    }
    return w; //@12
}`,

  283: C`
void moveZeroes(vector<int>& nums) { //@1
    int w = 0; //@2
    for (int r = 0; r < (int)nums.size(); r++) { //@3
        if (nums[r] != 0) { //@4
            swap(nums[w], nums[r]); //@5
            w++; //@6
        }
    }
}`,

  392: C`
bool isSubsequence(string s, string t) { //@1
    size_t i = 0; //@2
    for (char ch : t) { //@3
        if (i < s.size() && s[i] == ch) { //@4
            i++; //@5
        }
    }
    return i == s.size(); //@6
}`,

  11: C`
int maxArea(vector<int>& h) { //@1
    int l = 0, r = (int)h.size() - 1; //@2
    int best = 0; //@3
    while (l < r) { //@4
        best = max(best, (r - l) * min(h[l], h[r])); //@5
        if (h[l] < h[r]) l++; //@6
        else r--; //@7
    }
    return best; //@8
}`,

  1679: C`
int maxOperations(vector<int>& nums, int k) { //@1
    sort(nums.begin(), nums.end()); //@2
    int l = 0, r = (int)nums.size() - 1; //@3
    int ops = 0; //@4
    while (l < r) { //@5
        int s = nums[l] + nums[r]; //@6
        if (s == k) { //@7
            ops++; l++; r--; //@8
        } else if (s < k) l++; //@9
        else r--; //@10
    }
    return ops; //@11
}`,

  643: C`
double findMaxAverage(vector<int>& nums, int k) { //@1
    int cur = accumulate(nums.begin(), nums.begin() + k, 0); //@2
    int best = cur; //@3
    for (int r = k; r < (int)nums.size(); r++) { //@4
        cur += nums[r] - nums[r - k]; //@5
        best = max(best, cur); //@6
    }
    return (double)best / k; //@7
}`,

  1456: C`
int maxVowels(string s, int k) { //@1
    const string V = "aeiou"; //@2
    auto isV = [&](char c) { return V.find(c) != string::npos; }; //@2
    int cur = 0; //@3
    for (int i = 0; i < k; i++) cur += isV(s[i]); //@3
    int best = cur; //@4
    for (int r = k; r < (int)s.size(); r++) { //@5
        cur += isV(s[r]) - isV(s[r - k]); //@6
        best = max(best, cur); //@7
    }
    return best; //@8
}`,

  1004: C`
int longestOnes(vector<int>& nums, int k) { //@1
    int l = 0, zeros = 0, best = 0; //@2
    for (int r = 0; r < (int)nums.size(); r++) { //@3
        zeros += nums[r] == 0; //@4
        while (zeros > k) { //@5
            zeros -= nums[l] == 0; //@6
            l++; //@7
        }
        best = max(best, r - l + 1); //@8
    }
    return best; //@9
}`,

  1493: C`
int longestSubarray(vector<int>& nums) { //@1
    int l = 0, zeros = 0, best = 0; //@2
    for (int r = 0; r < (int)nums.size(); r++) { //@3
        zeros += nums[r] == 0; //@4
        while (zeros > 1) { //@5
            zeros -= nums[l] == 0; //@6
            l++; //@7
        }
        best = max(best, r - l); //@8
    }
    return best; //@9
}`,

  1732: C`
int largestAltitude(vector<int>& gain) { //@1
    int alt = 0, best = 0; //@2
    for (int g : gain) { //@3
        alt += g; //@4
        best = max(best, alt); //@5
    }
    return best; //@6
}`,

  724: C`
int pivotIndex(vector<int>& nums) { //@1
    int total = accumulate(nums.begin(), nums.end(), 0); //@2
    int left = 0; //@3
    for (int i = 0; i < (int)nums.size(); i++) { //@4
        if (left == total - left - nums[i]) { //@5
            return i; //@6
        }
        left += nums[i]; //@7
    }
    return -1; //@8
}`,

  2215: C`
vector<vector<int>> findDifference(vector<int>& a, vector<int>& b) { //@1
    unordered_set<int> A(a.begin(), a.end()), B(b.begin(), b.end()); //@2
    vector<int> onlyA, onlyB; //@3
    for (int x : A) if (!B.count(x)) onlyA.push_back(x); //@3
    for (int x : B) if (!A.count(x)) onlyB.push_back(x); //@3
    return {onlyA, onlyB}; //@3
}`,

  1207: C`
bool uniqueOccurrences(vector<int>& arr) { //@1
    unordered_map<int, int> count; //@2
    for (int x : arr) count[x]++; //@2
    unordered_set<int> seen; //@3
    for (auto& [x, c] : count) { //@4
        if (seen.count(c)) return false; //@5
        seen.insert(c); //@6
    }
    return true; //@7
}`,

  1657: C`
bool closeStrings(string a, string b) { //@1
    array<int, 26> ca{}, cb{}; //@2
    for (char c : a) ca[c - 'a']++; //@2
    for (char c : b) cb[c - 'a']++; //@2
    for (int i = 0; i < 26; i++) { //@3
        if ((ca[i] == 0) != (cb[i] == 0)) { //@3
            return false; //@4
        }
    }
    sort(ca.begin(), ca.end()); sort(cb.begin(), cb.end()); //@5
    return ca == cb; //@5
}`,

  2352: C`
int equalPairs(vector<vector<int>>& grid) { //@1
    int n = grid.size();
    map<vector<int>, int> rows; //@2
    for (const auto& r : grid) rows[r]++; //@2
    int ans = 0; //@3
    for (int c = 0; c < n; c++) { //@4
        vector<int> col(n); //@4
        for (int r = 0; r < n; r++) col[r] = grid[r][c]; //@4
        ans += rows[col]; //@5
    }
    return ans; //@6
}`,

  2390: C`
string removeStars(string s) { //@1
    string st; //@2
    for (char ch : s) { //@3
        if (ch == '*') st.pop_back(); //@4
        else st.push_back(ch); //@5
    }
    return st; //@6
}`,

  735: C`
vector<int> asteroidCollision(vector<int>& asteroids) { //@1
    vector<int> st; //@2
    for (int a : asteroids) { //@3
        bool alive = true; //@4
        while (alive && a < 0 && !st.empty() && st.back() > 0) { //@5
            if (st.back() < -a) st.pop_back(); //@6
            else if (st.back() == -a) { st.pop_back(); alive = false; } //@7
            else alive = false; //@8
        }
        if (alive) st.push_back(a); //@9
    }
    return st; //@10
}`,
}, {
  1768: [
    'while (i < a.size() && i < b.size()) {',
    'i += 2;',
  ],
  1071: [
    'if (s + t == t + s) {',
    'return s.substr(0, min(s.size(), t.size()));',
  ],
  1431: [
    'int best = *max_element(candies.begin(), candies.end()) + extra;',
    'for (int c : candies) ans.push_back(c + extra > best);',
  ],
  605: [
    'if (bed[i] == 0) {',
    'bool right = i == m - 1 || bed[i + 1] == 1;',
  ],
  345: [
    'if (V.find(s[l]) != string::npos) l++;',
    's[l] = s[r];',
  ],
  151: [
    "for (string w; getline(iss, w, ' ');) words.push_back(w);",
    'for (size_t i = 0; i < words.size(); i++) out += words[i];',
  ],
  238: [
    'pre += nums[i];',
    'for (int i = 0; i < n; i++) {',
  ],
  334: [
    'if (x < first) first = x;',
    'else return false;',
  ],
  443: [
    'if (j - i > 0) {',
    'i++;',
  ],
  283: [
    'if (nums[r] == 0) {',
    'w = r;',
  ],
  392: [
    'if (i < s.size() && s[i] != ch) {',
    'return i > 0;',
  ],
  11: [
    'best = max(best, (r - l) * max(h[l], h[r]));',
    'if (h[l] > h[r]) l++;',
  ],
  1679: [
    'ops++;',
    '} else if (s > k) l++;',
  ],
  643: [
    'cur += nums[r];',
    'best = max(best, nums[r]);',
  ],
  1456: [
    'cur += isV(s[r]);',
    'best = cur;',
  ],
  1004: [
    'while (zeros > 0) {',
    'best = max(best, r - l);',
  ],
  1493: [
    'while (zeros > 0) {',
    'best = max(best, r - l + 1);',
  ],
  1732: [
    'alt = g;',
    'best = alt;',
  ],
  724: [
    'if (left == total - left) {',
    'left = nums[i];',
  ],
  2215: [
    'return {onlyB, onlyA};',
    'return {vector<int>(A.begin(), A.end()), vector<int>(B.begin(), B.end())};',
  ],
  1207: [
    'for (auto& [c, cnt] : count) {',
    'if (seen.count(c)) return true;',
  ],
  1657: [
    'if (a.size() == b.size()) {',
    'return ca == cb;',
  ],
  2352: [
    'for (const auto& col : grid) {',
    'ans++;',
  ],
  2390: [
    "if (ch == '*') st.push_back(ch);",
    'else st.pop_back();',
  ],
  735: [
    'if (st.back() > -a) st.pop_back();',
    'st.push_back(a);',
  ],
});
