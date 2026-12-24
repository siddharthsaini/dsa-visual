import { addCpp } from './reg.js';

const C = String.raw;

addCpp({
  1021: C`
string removeOuterParentheses(string s) { //@1
    string res; //@2
    int depth = 0; //@3
    for (char c : s) { //@4
        if (c == '(') { //@5
            if (depth > 0) res += c; //@6
            depth++; //@7
        } else { //@8
            depth--; //@9
            if (depth > 0) res += c; //@10
        }
    }
    return res; //@11
}
`,

  1903: C`
string largestOddNumber(string num) { //@1
    for (int i = (int)num.size() - 1; i >= 0; i--) { //@2
        if ((num[i] - '0') % 2 == 1) { //@3
            return num.substr(0, i + 1); //@4
        }
    }
    return ""; //@5
}
`,

  14: C`
string longestCommonPrefix(vector<string>& strs) { //@1
    string pref = strs[0]; //@2
    for (size_t i = 1; i < strs.size(); i++) { //@3
        while (strs[i].compare(0, pref.size(), pref) != 0) { //@4
            pref.pop_back(); //@5
            if (pref.empty()) { //@6
                return ""; //@7
            }
        }
    }
    return pref; //@8
}
`,

  205: C`
bool isIsomorphic(string s, string t) { //@1
    unordered_map<char, char> st; //@2
    unordered_map<char, char> ts; //@3
    for (size_t i = 0; i < s.size(); i++) { //@4
        char a = s[i], b = t[i]; //@5
        if ((st.count(a) && st[a] != b) || (ts.count(b) && ts[b] != a)) { //@5
            return false; //@6
        }
        st[a] = b; //@7
        ts[b] = a; //@8
    }
    return true; //@9
}
`,

  796: C`
bool rotateString(string s, string goal) { //@1
    if (s.size() != goal.size()) { //@2
        return false; //@3
    }
    return (s + s).find(goal) != string::npos; //@4
}
`,

  242: C`
bool isAnagram(string s, string t) { //@1
    if (s.size() != t.size()) { //@2
        return false; //@3
    }
    int cnt[26] = {}; //@4
    for (char c : s) { //@5
        cnt[c - 'a']++; //@6
    }
    for (char c : t) { //@7
        cnt[c - 'a']--; //@8
        if (cnt[c - 'a'] < 0) { //@9
            return false; //@10
        }
    }
    return true; //@11
}
`,

  451: C`
string frequencySort(string s) { //@1
    unordered_map<char, int> cnt; //@2
    for (char c : s) cnt[c]++; //@2
    vector<char> order; //@3
    for (auto& [c, _] : cnt) order.push_back(c); //@3
    sort(order.begin(), order.end(), [&](char a, char b) { return cnt[a] > cnt[b]; }); //@3
    string out; //@4
    for (char c : order) { //@5
        out.append(cnt[c], c); //@6
    }
    return out; //@7
}
`,

  1614: C`
int maxDepth(string s) { //@1
    int depth = 0, best = 0; //@2
    for (char c : s) { //@4
        if (c == '(') { //@5
            depth++; //@6
            best = max(best, depth); //@7
        } else if (c == ')') { //@8
            depth--; //@9
        }
    }
    return best; //@10
}
`,

  13: C`
int romanToInt(string s) { //@1
    unordered_map<char, int> val = {{'I', 1}, {'V', 5}, {'X', 10}, {'L', 50}, {'C', 100}, {'D', 500}, {'M', 1000}}; //@2
    int total = 0; //@3
    for (size_t i = 0; i < s.size(); i++) { //@4
        if (i + 1 < s.size() && val[s[i]] < val[s[i + 1]]) { //@5
            total -= val[s[i]]; //@6
        } else { //@7
            total += val[s[i]]; //@8
        }
    }
    return total; //@9
}
`,

  8: C`
int myAtoi(string s) { //@1
    size_t i = 0; //@2
    while (i < s.size() && s[i] == ' ') i++; //@2
    if (i == s.size()) return 0; //@3
    int sign = 1; //@5
    if (s[i] == '-' || s[i] == '+') { //@7
        sign = s[i] == '-' ? -1 : 1; //@8
        i++; //@9
    }
    long long num = 0; //@10
    while (i < s.size() && isdigit(static_cast<unsigned char>(s[i]))) { //@11
        num = num * 10 + (s[i] - '0'); //@12
        if (sign * num > INT_MAX) return INT_MAX; //@16
        if (sign * num < INT_MIN) return INT_MIN; //@15
        i++; //@13
    }
    num = sign * num; //@14
    return static_cast<int>(clamp(num, (long long)INT_MIN, (long long)INT_MAX)); //@17
}
`,

  992: C`
int subarraysWithKDistinct(vector<int>& nums, int k) { //@1
    auto atMost = [&](int lim) { //@2
        unordered_map<int, int> cnt; //@3
        int l = 0, ans = 0; //@4
        for (int r = 0; r < (int)nums.size(); r++) { //@6
            cnt[nums[r]]++; //@7
            while ((int)cnt.size() > lim) { //@8
                cnt[nums[l]]--; //@9
                if (cnt[nums[l]] == 0) cnt.erase(nums[l]); //@11
                l++; //@12
            }
            ans += r - l + 1; //@13
        }
        return ans; //@14
    };
    return atMost(k) - atMost(k - 1); //@15
}
`,

  5: C`
string longestPalindrome(string s) { //@1
    string best; //@2
    auto expand = [&](int l, int r) { //@3
        while (l >= 0 && r < (int)s.size() && s[l] == s[r]) { //@4
            l--; //@5
            r++; //@6
        }
        return s.substr(l + 1, r - l - 1); //@7
    };
    for (int i = 0; i < (int)s.size(); i++) { //@8
        string odd = expand(i, i); //@9
        string even = expand(i, i + 1); //@10
        if (odd.size() > best.size()) best = odd; //@11
        if (even.size() > best.size()) best = even; //@12
    }
    return best; //@13
}
`,

  1781: C`
int beautySum(string s) { //@1
    int total = 0; //@2
    for (size_t i = 0; i < s.size(); i++) { //@3
        unordered_map<char, int> cnt; //@4
        for (size_t j = i; j < s.size(); j++) { //@5
            cnt[s[j]]++; //@6
            int hi = 0, lo = (int)s.size(); //@7
            for (auto& [_, v] : cnt) { hi = max(hi, v); lo = min(lo, v); } //@7
            total += hi - lo; //@8
        }
    }
    return total; //@9
}
`,

  921: C`
int minAddToMakeValid(string s) { //@1
    int needOpen = 0, openCnt = 0; //@2
    for (char c : s) { //@4
        if (c == '(') { //@5
            openCnt++; //@6
        } else if (openCnt > 0) { //@7
            openCnt--; //@8
        } else { //@9
            needOpen++; //@10
        }
    }
    return openCnt + needOpen; //@11
}
`,

  38: C`
string countAndSay(int n) { //@1
    string s = "1"; //@2
    for (int step = 0; step < n - 1; step++) { //@3
        string out; //@4
        size_t i = 0; //@5
        while (i < s.size()) { //@6
            size_t j = i; //@7
            while (j < s.size() && s[j] == s[i]) { //@8
                j++; //@9
            }
            out += to_string(j - i); //@10
            out += s[i]; //@11
            i = j; //@12
        }
        s = out; //@13
    }
    return s; //@14
}
`,

  28: C`
int strStr(string haystack, string needle) { //@1
    int n = (int)haystack.size(), m = (int)needle.size(); //@2
    if (m > n) return -1; //@3
    long long base = 31, mod = 1000000007LL; //@5
    long long top = 1; //@6
    for (int i = 0; i < m - 1; i++) top = (top * base) % mod; //@6
    long long nh = 0, wh = 0; //@7
    for (int i = 0; i < m; i++) { //@9
        nh = (nh * base + needle[i]) % mod; //@10
        wh = (wh * base + haystack[i]) % mod; //@11
    }
    for (int i = 0; i <= n - m; i++) { //@12
        if (wh == nh && haystack.compare(i, m, needle) == 0) { //@13
            return i; //@14
        }
        if (i + m < n) { //@15
            long long drop = (haystack[i] * top) % mod; //@16
            wh = ((wh - drop + mod) * base + haystack[i + m]) % mod; //@16
        }
    }
    return -1; //@17
}
`,

  686: C`
int repeatedStringMatch(string a, string b) { //@1
    auto rabinKarp = [](const string& text, const string& pat) { //@2
        int n = (int)text.size(), m = (int)pat.size(); //@3
        long long base = 31, mod = 1000000007LL; //@4
        long long top = 1; //@5
        for (int i = 0; i < m - 1; i++) top = (top * base) % mod; //@5
        long long ph = 0, th = 0; //@6
        for (int i = 0; i < m; i++) { //@8
            ph = (ph * base + pat[i]) % mod; //@9
            th = (th * base + text[i]) % mod; //@10
        }
        for (int i = 0; i <= n - m; i++) { //@11
            if (th == ph && text.compare(i, m, pat) == 0) return true; //@12
            if (i + m < n) { //@14
                long long drop = (text[i] * top) % mod; //@15
                th = ((th - drop + mod) * base + text[i + m]) % mod; //@15
            }
        }
        return false; //@16
    };
    int reps = ((int)b.size() + (int)a.size() - 1) / (int)a.size(); //@17
    string cur; //@18
    for (int i = 0; i < reps; i++) cur += a; //@18
    if (rabinKarp(cur, b)) { //@19
        return reps; //@20
    }
    if (rabinKarp(cur + a, b)) { //@21
        return reps + 1; //@22
    }
    return -1; //@23
}
`,

  214: C`
string shortestPalindrome(string s) { //@1
    if (s.empty()) return ""; //@2
    string rev(s.rbegin(), s.rend()); //@4
    string t = s + "#" + rev; //@5
    vector<int> lps(t.size(), 0); //@6
    int j = 0; //@7
    for (size_t i = 1; i < t.size(); i++) { //@8
        while (j > 0 && t[i] != t[j]) { //@9
            j = lps[j - 1]; //@10
        }
        if (t[i] == t[j]) { //@11
            j++; //@12
        }
        lps[i] = j; //@13
    }
    int cut = lps.back(); //@14
    return rev.substr(0, s.size() - cut) + s; //@15
}
`,

  1392: C`
string longestPrefix(string s) { //@1
    int n = (int)s.size(); //@2
    vector<int> lps(n, 0); //@3
    int j = 0; //@4
    for (int i = 1; i < n; i++) { //@5
        while (j > 0 && s[i] != s[j]) { //@6
            j = lps[j - 1]; //@7
        }
        if (s[i] == s[j]) { //@8
            j++; //@9
        }
        lps[i] = j; //@10
    }
    return s.substr(0, lps.back()); //@11
}
`,

  237: C`
void deleteNode(ListNode* head, ListNode* node) { //@1
    node->val = node->next->val; //@2
    node->next = node->next->next; //@3
}
`,

  876: C`
ListNode* middleNode(ListNode* head) { //@1
    ListNode *slow = head, *fast = head; //@2
    while (fast && fast->next) { //@3
        slow = slow->next; //@4
        fast = fast->next->next; //@5
    }
    return slow; //@6
}
`,

  141: C`
bool hasCycle(ListNode* head) { //@1
    ListNode *slow = head, *fast = head; //@2
    while (fast && fast->next) { //@3
        slow = slow->next; //@4
        fast = fast->next->next; //@5
        if (slow == fast) //@6
            return true; //@7
    }
    return false; //@8
}
`,

  142: C`
ListNode* detectCycle(ListNode* head) { //@1
    ListNode *slow = head, *fast = head; //@2
    while (fast && fast->next) { //@3
        slow = slow->next; //@4
        fast = fast->next->next; //@5
        if (slow == fast) { //@6
            slow = head; //@7
            while (slow != fast) { //@8
                slow = slow->next; //@9
                fast = fast->next; //@10
            }
            return slow; //@11
        }
    }
    return nullptr; //@12
}
`,

  234: C`
bool isPalindrome(ListNode* head) { //@1
    ListNode *slow = head, *fast = head; //@2
    while (fast && fast->next) { //@3
        slow = slow->next; //@4
        fast = fast->next->next; //@5
    }
    ListNode* prev = nullptr; //@6
    while (slow) { //@7
        ListNode* nxt = slow->next; //@8
        slow->next = prev; //@9
        prev = slow; //@10
        slow = nxt; //@11
    }
    ListNode* left = head; //@12
    while (prev) { //@13
        if (left->val != prev->val) //@14
            return false; //@15
        left = left->next; //@16
        prev = prev->next; //@17
    }
    return true; //@18
}
`,

  19: C`
ListNode* removeNthFromEnd(ListNode* head, int n) { //@1
    ListNode dummy(0, head); //@2
    ListNode *slow = &dummy, *fast = &dummy; //@3
    for (int i = 0; i < n; i++) //@4
        fast = fast->next; //@5
    while (fast->next) { //@6
        slow = slow->next; //@7
        fast = fast->next; //@8
    }
    slow->next = slow->next->next; //@9
    return dummy.next; //@10
}
`,

  148: C`
ListNode* sortList(ListNode* head) { //@1
    if (!head || !head->next) //@2
        return head; //@3
    ListNode *slow = head, *fast = head->next; //@4
    while (fast && fast->next) { //@5
        slow = slow->next; //@6
        fast = fast->next->next; //@7
    }
    ListNode* mid = slow->next; //@8
    slow->next = nullptr; //@9
    ListNode* left = sortList(head); //@10
    ListNode* right = sortList(mid); //@11
    ListNode dummy(0), *tail = &dummy; //@12,13
    while (left && right) { //@14
        if (left->val <= right->val) { //@15
            tail->next = left; //@16
            left = left->next; //@17
        } else { //@18
            tail->next = right; //@19
            right = right->next; //@20
        }
        tail = tail->next; //@21
    }
    tail->next = left ? left : right; //@22
    return dummy.next; //@23
}
`,

  160: C`
ListNode* getIntersectionNode(ListNode* headA, ListNode* headB) { //@1
    ListNode *a = headA, *b = headB; //@2
    while (a != b) { //@3
        a = a ? a->next : headB; //@4
        b = b ? b->next : headA; //@5
    }
    return a; //@6
}
`,

  2: C`
ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) { //@1
    ListNode dummy(0); //@2
    ListNode* tail = &dummy; //@3
    int carry = 0; //@4
    while (l1 || l2 || carry) { //@5
        int total = carry; //@6
        if (l1) { //@7
            total += l1->val; //@8
            l1 = l1->next; //@9
        }
        if (l2) { //@10
            total += l2->val; //@11
            l2 = l2->next; //@12
        }
        carry = total / 10; //@13
        tail->next = new ListNode(total % 10); //@14
        tail = tail->next; //@15
    }
    return dummy.next; //@16
}
`,
}, {
  1021: [
    'if (depth >= 0) res += c;',
    'if (depth >= 0) res += c;',
  ],
  1903: [
    'if ((num[i] - \'0\') % 2 == 0) {',
    'return num.substr(0, i);',
  ],
  14: [
    'while (strs[i].compare(0, pref.size(), pref) == 0) {',
    'pref = pref.substr(1);',
  ],
  205: [
    'if (st.count(a) && st[a] != b) {',
    'st[b] = a;',
  ],
  796: [
    'if (s.size() == goal.size()) {',
    'return s.find(goal) != string::npos;',
  ],
  242: [
    'cnt[c - \'a\']++;',
    'if (cnt[c - \'a\'] == 0) {',
  ],
  451: [
    'sort(order.begin(), order.end(), [&](char a, char b) { return cnt[a] < cnt[b]; });',
    'out.push_back(c);',
  ],
  1614: [
    'best = depth;',
    'depth++;',
  ],
  13: [
    'if (i + 1 < s.size() && val[s[i]] > val[s[i + 1]]) {',
    'total += val[s[i]];',
  ],
  8: [
    'num = num + (s[i] - \'0\');',
    'return static_cast<int>(num);',
  ],
  992: [
    'ans += 1;',
    'return atMost(k);',
  ],
  5: [
    'return s.substr(l, r - l);',
    'string even = expand(i, i);',
  ],
  1781: [
    'cnt[s[i]]++;',
    'total += hi;',
  ],
  921: [
    '} else if (openCnt >= 0) {',
    'return abs(openCnt - needOpen);',
  ],
  38: [
    'out += to_string(j);',
    'i++;',
  ],
  28: [
    'for (int i = 0; i < m; i++) top = (top * base) % mod;',
    'wh = (wh * base + haystack[i + m]) % mod;',
  ],
  686: [
    'int reps = (int)b.size() / (int)a.size();',
    'return reps;',
  ],
  214: [
    'string t = s + rev;',
    'return rev + s;',
  ],
  1392: [
    'j = 0;',
    'return s.substr(0, lps.back() + 1);',
  ],
  237: [
    'node = node->next;',
    'node->next = nullptr;',
  ],
  876: [
    'while (fast) {',
    'fast = fast->next;',
  ],
  141: [
    'while (slow && fast) {',
    'if (slow->val == fast->val)',
  ],
  142: [
    'slow = slow->next;',
    'return head;',
  ],
  234: [
    'slow->next = nxt;',
    'return true;',
  ],
  19: [
    'while (fast) {',
    'return head;',
  ],
  148: [
    'ListNode *slow = head, *fast = head;',
    'tail->next = left;',
  ],
  160: [
    'a = a ? a->next : headA;',
    'while (a != b && a && b) {',
  ],
  2: [
    'while (l1 || l2) {',
    'carry = total % 10;',
  ],
});
