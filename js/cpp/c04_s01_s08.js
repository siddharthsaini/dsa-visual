// C++17 solutions (//@n Python line mapping) & trap snippets for A2Z Step 1–3 (s01–s08).
import { addCpp } from './reg.js';

const C = String.raw;

addCpp({
7: C`
int reverse(int x) { //@1
    int lim = INT_MAX; //@2
    int rev = 0; //@3
    int sign = x < 0 ? -1 : 1; //@4
    long long cur = llabs((long long)x); //@5
    while (cur > 0) { //@6
        int d = (int)(cur % 10); //@7
        cur /= 10; //@8
        if (rev > (lim - d) / 10) { //@9
            return 0; //@10
        }
        rev = rev * 10 + d; //@11
    }
    return sign * rev; //@12
}`,

9: C`
bool isPalindrome(int x) { //@1
    if (x < 0 || (x % 10 == 0 && x != 0)) { //@2
        return false; //@3
    }
    int half = 0; //@4
    while (x > half) { //@5
        half = half * 10 + x % 10; //@6
        x /= 10; //@7
    }
    return x == half || x == half / 10; //@8
}`,

1134: C`
bool isArmstrong(int n) { //@1
    int k = (int)to_string(n).size(); //@2
    int cur = n; //@3
    int total = 0; //@4
    while (cur > 0) { //@5
        int d = cur % 10; //@6
        total += (int)round(pow(d, k)); //@7
        cur /= 10; //@8
    }
    return total == n; //@9
}`,

344: C`
void reverseString(vector<char>& s) { //@1
    int l = 0; //@2
    int r = (int)s.size() - 1; //@3
    while (l < r) { //@4
        swap(s[l], s[r]); //@5
        l++; //@6
        r--; //@7
    }
}`,

125: C`
bool isPalindrome(string s) { //@1
    int l = 0, r = (int)s.size() - 1; //@2
    while (l < r) { //@3
        while (l < r && !isalnum((unsigned char)s[l])) { //@4
            l++; //@5
        }
        while (l < r && !isalnum((unsigned char)s[r])) { //@6
            r--; //@7
        }
        if (tolower((unsigned char)s[l]) != tolower((unsigned char)s[r])) { //@8
            return false; //@9
        }
        l++; //@10
        r--; //@11
    }
    return true; //@12
}`,

509: C`
int fib(int n) { //@1
    if (n <= 1) { //@2
        return n; //@3
    }
    int a = 0, b = 1; //@4
    for (int i = 2; i <= n; i++) { //@5
        int next = a + b; //@6
        a = b; //@6
        b = next; //@6
    }
    return b; //@7
}`,

1838: C`
int maxFrequency(vector<int>& nums, int k) { //@1
    sort(nums.begin(), nums.end()); //@2
    int l = 0, best = 1; //@3,5
    long long total = 0; //@4
    for (int r = 0; r < (int)nums.size(); r++) { //@6
        total += nums[r]; //@7
        while ((long long)nums[r] * (r - l + 1) - total > k) { //@8
            total -= nums[l]; //@9
            l++; //@10
        }
        best = max(best, r - l + 1); //@11
    }
    return best; //@12
}`,

231: C`
bool isPowerOfTwo(int n) { //@1
    if (n <= 0) { //@2
        return false; //@3
    }
    return (n & (n - 1)) == 0; //@4
}`,

29: C`
int divide(int dividend, int divisor) { //@1
    if (dividend == INT_MIN && divisor == -1) { //@2
        return INT_MAX; //@3
    }
    bool neg = (dividend < 0) != (divisor < 0); //@4
    long long a = llabs((long long)dividend); //@5
    long long b = llabs((long long)divisor); //@5
    long long ans = 0; //@6
    while (a >= b) { //@7
        long long temp = b, mult = 1; //@8
        while (temp <= a - temp) { //@9
            temp += temp; //@10
            mult += mult; //@11
        }
        a -= temp; //@12
        ans += mult; //@13
    }
    return (int)(neg ? -ans : ans); //@14
}`,

2220: C`
int minBitFlips(int start, int goal) { //@1
    int diff = start ^ goal; //@2
    int flips = 0; //@3
    while (diff > 0) { //@4
        diff &= diff - 1; //@5
        flips++; //@6
    }
    return flips; //@7
}`,

204: C`
int countPrimes(int n) { //@1
    if (n < 2) { //@2
        return 0; //@3
    }
    vector<bool> prime(n, true); //@4
    prime[0] = false; //@5
    prime[1] = false; //@6
    int p = 2; //@7
    while (p * p < n) { //@8
        if (prime[p]) { //@9
            for (int m = p * p; m < n; m += p) { //@10
                prime[m] = false; //@11
            }
        }
        p++; //@12
    }
    int count = 0; //@13
    for (bool isP : prime) if (isP) count++; //@13
    return count; //@13
}`,

1752: C`
bool check(vector<int>& nums) { //@1
    int drops = 0; //@2
    int n = (int)nums.size(); //@3
    for (int i = 0; i < n; i++) { //@4
        if (nums[i] > nums[(i + 1) % n]) { //@5
            drops++; //@6
        }
    }
    return drops <= 1; //@7
}`,

26: C`
vector<int> removeDuplicates(vector<int>& nums) { //@1
    int w = 1; //@2
    for (int r = 1; r < (int)nums.size(); r++) { //@3
        if (nums[r] != nums[r - 1]) { //@4
            nums[w] = nums[r]; //@5
            w++; //@6
        }
    }
    return vector<int>(nums.begin(), nums.begin() + w); //@7
}`,

189: C`
vector<int> rotate(vector<int>& nums, int k) { //@1
    int n = (int)nums.size(); //@2
    k = k % n; //@3
    auto rev = [&](int l, int r) { //@4
        while (l < r) { //@5
            swap(nums[l], nums[r]); //@6
            l++; //@7
            r--; //@8
        }
    };
    rev(0, n - 1); //@9
    rev(0, k - 1); //@10
    rev(k, n - 1); //@11
    return nums; //@12
}`,

268: C`
int missingNumber(vector<int>& nums) { //@1
    int n = (int)nums.size(); //@2
    int want = n * (n + 1) / 2; //@3
    int got = 0; //@4
    for (int x : nums) { //@5
        got += x; //@6
    }
    return want - got; //@7
}`,

485: C`
int findMaxConsecutiveOnes(vector<int>& nums) { //@1
    int cur = 0; //@2
    int best = 0; //@3
    for (int x : nums) { //@4
        if (x == 1) { //@5
            cur++; //@6
            best = max(best, cur); //@7
        } else { //@8
            cur = 0; //@9
        }
    }
    return best; //@10
}`,

1: C`
vector<int> twoSum(vector<int>& nums, int target) { //@1
    unordered_map<int, int> seen; //@2
    for (int i = 0; i < (int)nums.size(); i++) { //@3
        int x = nums[i]; //@3
        int need = target - x; //@4
        if (seen.count(need)) { //@5
            return {seen[need], i}; //@6
        }
        seen[x] = i; //@7
    }
    return {}; //@8
}`,

75: C`
vector<int> sortColors(vector<int>& nums) { //@1
    int l = 0; //@2
    int m = 0; //@3
    int r = (int)nums.size() - 1; //@4
    while (m <= r) { //@5
        if (nums[m] == 0) { //@6
            swap(nums[l], nums[m]); //@7
            l++; //@8
            m++; //@9
        } else if (nums[m] == 1) { //@10
            m++; //@11
        } else { //@12
            swap(nums[m], nums[r]); //@13
            r--; //@14
        }
    }
    return nums; //@15
}`,

169: C`
int majorityElement(vector<int>& nums) { //@1
    int cand = 0; //@2
    int count = 0; //@3
    for (int x : nums) { //@4
        if (count == 0) { //@5
            cand = x; //@6
        }
        if (x == cand) { //@7
            count++; //@8
        } else { //@9
            count--; //@10
        }
    }
    return cand; //@11
}`,

53: C`
int maxSubArray(vector<int>& nums) { //@1
    int cur = nums[0]; //@2
    int best = nums[0]; //@3
    for (int i = 1; i < (int)nums.size(); i++) { //@4
        int x = nums[i]; //@4
        cur = max(x, cur + x); //@5
        best = max(best, cur); //@6
    }
    return best; //@7
}`,

121: C`
int maxProfit(vector<int>& prices) { //@1
    int low = prices[0]; //@2
    int best = 0; //@3
    for (int i = 1; i < (int)prices.size(); i++) { //@4
        int p = prices[i]; //@4
        best = max(best, p - low); //@5
        low = min(low, p); //@6
    }
    return best; //@7
}`,

2149: C`
vector<int> rearrangeArray(vector<int>& nums) { //@1
    vector<int> out(nums.size(), 0); //@2
    int pos = 0; //@3
    int neg = 1; //@4
    for (int x : nums) { //@5
        if (x > 0) { //@6
            out[pos] = x; //@7
            pos += 2; //@8
        } else { //@9
            out[neg] = x; //@10
            neg += 2; //@11
        }
    }
    return out; //@12
}`,

31: C`
vector<int> nextPermutation(vector<int>& nums) { //@1
    int n = (int)nums.size(); //@2
    int i = n - 2; //@3
    while (i >= 0 && nums[i] >= nums[i + 1]) { //@4
        i--; //@5
    }
    if (i >= 0) { //@6
        int j = n - 1; //@7
        while (nums[j] <= nums[i]) { //@8
            j--; //@9
        }
        swap(nums[i], nums[j]); //@10
    }
    int l = i + 1, r = n - 1; //@11
    while (l < r) { //@12
        swap(nums[l], nums[r]); //@13
        l++; //@14
        r--; //@15
    }
    return nums; //@16
}`,

128: C`
int longestConsecutive(vector<int>& nums) { //@1
    unordered_set<int> seen(nums.begin(), nums.end()); //@2
    int best = 0; //@3
    for (int x : seen) { //@4
        if (!seen.count(x - 1)) { //@5
            int cur = x; //@6
            int run = 1; //@7
            while (seen.count(cur + 1)) { //@8
                cur++; //@9
                run++; //@10
            }
            best = max(best, run); //@11
        }
    }
    return best; //@12
}`
}, {
  7: ['int sign = 1;', 'rev = rev + d;'],
  9: ['if (x < 0) {', 'return x == half;'],
  1134: ['total += (int)round(pow(d, 3));', 'return total == cur;'],
  344: ['int r = (int)s.size();', 'l += 2;'],
  125: ['while (l < r && isalnum((unsigned char)s[l])) {', 'if (s[l] != s[r]) {'],
  509: ['for (int i = 2; i < n; i++) {', 'int next = b + 1; a = b; b = next;'],
  1838: ['reverse(nums.begin(), nums.end());', 'while ((long long)nums[r] * (r - l + 1) + total > k) {'],
  231: ['if (n < 0) {', 'return (n | (n - 1)) == 0;'],
  29: ['temp += b;', 'return (int)ans;'],
  2220: ['int diff = start | goal;', 'diff -= 1;'],
  204: ['for (int m = p; m < n; m += p) {', 'return (int)prime.size();'],
  1752: ['if (nums[i] >= nums[(i + 1) % n]) {', 'return drops == 1;'],
  26: ['if (nums[r] == nums[r - 1]) {', 'int w = 0;'],
  189: ['k = k;', 'rev(0, k);'],
  268: ['int want = n * (n - 1) / 2;', 'return got - want;'],
  485: ['cur--;', 'best = cur;'],
  1: ['int need = target + x;', 'return {i, seen[need]};'],
  75: ['while (m < r) {', 'm++; r--;'],
  169: ['if (count < 0) {', 'count++;'],
  53: ['cur = cur + x;', 'best = cur;'],
  121: ['int low = 0;', 'best = max(best, low - p);'],
  2149: ['int pos = 1;', 'pos += 1;'],
  31: ['while (i >= 0 && nums[i] > nums[i + 1]) {', 'while (nums[j] >= nums[i]) {'],
  128: ['if (seen.count(x - 1)) {', 'while (seen.count(cur - 1)) {'],
});
