// C++17 solutions and trap snippets for A2Z batch c05_s03b (29 problems).
import { addCpp } from './reg.js';
const C = String.raw;

addCpp({
73: C`
vector<vector<int>> setZeroes(vector<vector<int>>& matrix) { //@1
    int m = matrix.size(), n = matrix[0].size(); //@2
    bool col0 = false; //@3
    for (int r = 0; r < m; r++) { //@4
        if (matrix[r][0] == 0) { //@5
            col0 = true; //@6
        }
        for (int c = 1; c < n; c++) { //@7
            if (matrix[r][c] == 0) { //@8
                matrix[r][0] = matrix[0][c] = 0; //@9
            }
        }
    }
    for (int r = m - 1; r >= 0; r--) { //@10
        for (int c = n - 1; c >= 1; c--) { //@11
            if (matrix[r][0] == 0 || matrix[0][c] == 0) { //@12
                matrix[r][c] = 0; //@13
            }
        }
        if (col0) { //@14
            matrix[r][0] = 0; //@15
        }
    }
    return matrix; //@16
}
`,

48: C`
vector<vector<int>> rotate(vector<vector<int>>& matrix) { //@1
    int n = matrix.size(); //@2
    for (int i = 0; i < n; i++) { //@3
        for (int j = i + 1; j < n; j++) { //@4
            swap(matrix[i][j], matrix[j][i]); //@5
        }
    }
    for (auto& row : matrix) { //@6
        reverse(row.begin(), row.end()); //@7
    }
    return matrix; //@8
}
`,

54: C`
vector<int> spiralOrder(const vector<vector<int>>& matrix) { //@1
    int top = 0, bot = (int)matrix.size() - 1; //@2
    int left = 0, right = (int)matrix[0].size() - 1; //@3
    vector<int> out; //@4
    while (top <= bot && left <= right) { //@5
        for (int c = left; c <= right; c++) { //@6
            out.push_back(matrix[top][c]); //@7
        }
        top++; //@8
        for (int r = top; r <= bot; r++) { //@9
            out.push_back(matrix[r][right]); //@10
        }
        right--; //@11
        if (top <= bot) { //@12
            for (int c = right; c >= left; c--) { //@13
                out.push_back(matrix[bot][c]); //@14
            }
            bot--; //@15
        }
        if (left <= right) { //@16
            for (int r = bot; r >= top; r--) { //@17
                out.push_back(matrix[r][left]); //@18
            }
            left++; //@19
        }
    }
    return out; //@20
}
`,

560: C`
int subarraySum(const vector<int>& nums, int k) { //@1
    unordered_map<int, int> seen = {{0, 1}}; //@2
    int cur = 0; //@3
    int ans = 0; //@4
    for (int x : nums) { //@5
        cur += x; //@6
        if (auto it = seen.find(cur - k); it != seen.end()) ans += it->second; //@7
        seen[cur]++; //@8
    }
    return ans; //@9
}
`,

118: C`
vector<vector<int>> generate(int numRows) { //@1
    vector<vector<int>> tri; //@2
    for (int r = 0; r < numRows; r++) { //@3
        vector<int> row(r + 1, 1); //@4
        for (int c = 1; c < r; c++) { //@5
            row[c] = tri[r - 1][c - 1] + tri[r - 1][c]; //@6
        }
        tri.push_back(move(row)); //@7
    }
    return tri; //@8
}
`,

229: C`
vector<int> majorityElement(const vector<int>& nums) { //@1
    optional<int> a, b; int ca = 0, cb = 0; //@2
    for (int x : nums) { //@3
        if (a && x == *a) { //@4
            ca++; //@5
        } else if (b && x == *b) { //@6
            cb++; //@7
        } else if (ca == 0) { //@8
            a = x; ca = 1; //@9
        } else if (cb == 0) { //@10
            b = x; cb = 1; //@11
        } else { //@12
            ca--; //@13
            cb--; //@14
        }
    }
    vector<int> out; //@15
    for (optional<int> cand : {a, b}) { //@15
        int c = cand ? count(nums.begin(), nums.end(), *cand) : 0; //@15
        if (c > (int)nums.size() / 3) out.push_back(*cand); //@15
    }
    return out; //@15
}
`,

15: C`
vector<vector<int>> threeSum(vector<int>& nums) { //@1
    sort(nums.begin(), nums.end()); //@2
    int n = nums.size(); vector<vector<int>> out; //@3
    for (int i = 0; i < n - 2; i++) { //@4
        if (i > 0 && nums[i] == nums[i - 1]) { //@5
            continue; //@6
        }
        int l = i + 1, r = n - 1; //@7
        while (l < r) { //@8
            int s = nums[i] + nums[l] + nums[r]; //@9
            if (s == 0) { //@10
                out.push_back({nums[i], nums[l], nums[r]}); //@11
                l++; //@12
                r--; //@13
                while (l < r && nums[l] == nums[l - 1]) { //@14
                    l++; //@15
                }
            } else if (s < 0) { //@16
                l++; //@17
            } else { //@18
                r--; //@19
            }
        }
    }
    return out; //@20
}
`,

18: C`
vector<vector<int>> fourSum(vector<int>& nums, int target) { //@1
    sort(nums.begin(), nums.end()); //@2
    int n = nums.size(); vector<vector<int>> out; //@3
    for (int i = 0; i < n - 3; i++) { //@4
        if (i > 0 && nums[i] == nums[i - 1]) { //@5
            continue; //@6
        }
        for (int j = i + 1; j < n - 2; j++) { //@7
            if (j > i + 1 && nums[j] == nums[j - 1]) { //@8
                continue; //@9
            }
            int l = j + 1, r = n - 1; //@10
            while (l < r) { //@11
                long long s = (long long)nums[i] + nums[j] + nums[l] + nums[r]; //@12
                if (s == target) { //@13
                    out.push_back({nums[i], nums[j], nums[l], nums[r]}); //@14
                    l++; //@15
                    r--; //@16
                    while (l < r && nums[l] == nums[l - 1]) { //@17
                        l++; //@18
                    }
                } else if (s < target) { //@19
                    l++; //@20
                } else { //@21
                    r--; //@22
                }
            }
        }
    }
    return out; //@23
}
`,

56: C`
vector<vector<int>> merge(vector<vector<int>>& intervals) { //@1
    sort(intervals.begin(), intervals.end()); //@2
    vector<vector<int>> out; //@3
    for (const auto& iv : intervals) { //@4
        int s = iv[0], e = iv[1]; //@4
        if (out.empty() || out.back()[1] < s) { //@5
            out.push_back({s, e}); //@6
        } else { //@7
            out.back()[1] = max(out.back()[1], e); //@8
        }
    }
    return out; //@9
}
`,

88: C`
vector<int> merge(vector<int>& nums1, int m, const vector<int>& nums2, int n) { //@1
    int i = m - 1, j = n - 1, k = m + n - 1; //@2
    while (j >= 0) { //@3
        if (i >= 0 && nums1[i] > nums2[j]) { //@4
            nums1[k] = nums1[i]; //@5
            i--; //@6
        } else { //@7
            nums1[k] = nums2[j]; //@8
            j--; //@9
        }
        k--; //@10
    }
    return nums1; //@11
}
`,

493: C`
int reversePairs(const vector<int>& nums) { //@1
    return mergeSort(nums, 0, nums.size()).second; //@23
}
pair<vector<int>, int> mergeSort(const vector<int>& a, int lo, int hi) { //@2
    if (hi - lo <= 1) //@3
        return {vector<int>(a.begin() + lo, a.begin() + hi), 0}; //@4
    int m = lo + (hi - lo) / 2; //@5
    auto [l, c1] = mergeSort(a, lo, m); //@6
    auto [r, c2] = mergeSort(a, m, hi); //@7
    int cnt = c1 + c2; //@8
    int j = 0; //@9
    for (int x : l) { //@10
        while (j < (int)r.size() && (long long)x > 2LL * r[j]) { //@11
            j++; //@12
        }
        cnt += j; //@13
    }
    vector<int> out; int i = 0; j = 0; //@14
    out.reserve(l.size() + r.size()); //@14
    while (i < (int)l.size() && j < (int)r.size()) { //@15
        if (l[i] <= r[j]) { //@16
            out.push_back(l[i]); //@17
            i++; //@18
        } else { //@19
            out.push_back(r[j]); //@20
            j++; //@21
        }
    }
    out.insert(out.end(), l.begin() + i, l.end()); //@22
    out.insert(out.end(), r.begin() + j, r.end()); //@22
    return {move(out), cnt}; //@22
}
`,

152: C`
int maxProduct(const vector<int>& nums) { //@1
    int hi = nums[0], lo = nums[0], ans = nums[0]; //@2
    for (size_t i = 1; i < nums.size(); i++) { //@3
        int x = nums[i]; //@3
        if (x < 0) { //@4
            swap(hi, lo); //@5
        }
        hi = max(x, hi * x); //@6
        lo = min(x, lo * x); //@7
        ans = max(ans, hi); //@8
    }
    return ans; //@9
}
`,

704: C`
int search(const vector<int>& nums, int target) { //@1
    int lo = 0, hi = (int)nums.size() - 1; //@2
    while (lo <= hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        if (nums[mid] == target) //@5
            return mid; //@6
        else if (nums[mid] < target) //@7
            lo = mid + 1; //@8
        else //@9
            hi = mid - 1; //@10
    }
    return -1; //@11
}
`,

35: C`
int searchInsert(const vector<int>& nums, int target) { //@1
    int lo = 0, hi = nums.size(); //@2
    while (lo < hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        if (nums[mid] < target) //@5
            lo = mid + 1; //@6
        else //@7
            hi = mid; //@8
    }
    return lo; //@9
}
`,

34: C`
vector<int> searchRange(const vector<int>& nums, int target) { //@1
    auto bound = [&](int x) { //@2
        int lo = 0, hi = nums.size(); //@3
        while (lo < hi) { //@4
            int mid = lo + (hi - lo) / 2; //@5
            if (nums[mid] < x) //@6
                lo = mid + 1; //@7
            else //@8
                hi = mid; //@9
        }
        return lo; //@10
    };
    int first = bound(target); //@11
    if (first == (int)nums.size() || nums[first] != target) //@12
        return {-1, -1}; //@13
    return {first, bound(target + 1) - 1}; //@14
}
`,

33: C`
int search(const vector<int>& nums, int target) { //@1
    int lo = 0, hi = (int)nums.size() - 1; //@2
    while (lo <= hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        if (nums[mid] == target) //@5
            return mid; //@6
        if (nums[lo] <= nums[mid]) { //@7
            if (nums[lo] <= target && target < nums[mid]) //@8
                hi = mid - 1; //@9
            else //@10
                lo = mid + 1; //@11
        } else { //@12
            if (nums[mid] < target && target <= nums[hi]) //@13
                lo = mid + 1; //@14
            else //@15
                hi = mid - 1; //@16
        }
    }
    return -1; //@17
}
`,

81: C`
bool search(const vector<int>& nums, int target) { //@1
    int lo = 0, hi = (int)nums.size() - 1; //@2
    while (lo <= hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        if (nums[mid] == target) //@5
            return true; //@6
        if (nums[lo] == nums[mid] && nums[mid] == nums[hi]) { //@7
            lo++; //@8
            hi--; //@9
            continue; //@10
        }
        if (nums[lo] <= nums[mid]) { //@11
            if (nums[lo] <= target && target < nums[mid]) //@12
                hi = mid - 1; //@13
            else //@14
                lo = mid + 1; //@15
        } else { //@16
            if (nums[mid] < target && target <= nums[hi]) //@17
                lo = mid + 1; //@18
            else //@19
                hi = mid - 1; //@20
        }
    }
    return false; //@21
}
`,

153: C`
int findMin(const vector<int>& nums) { //@1
    int lo = 0, hi = (int)nums.size() - 1; //@2
    while (lo < hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        if (nums[mid] > nums[hi]) //@5
            lo = mid + 1; //@6
        else //@7
            hi = mid; //@8
    }
    return nums[lo]; //@9
}
`,

540: C`
int singleNonDuplicate(const vector<int>& nums) { //@1
    int lo = 0, hi = (int)nums.size() - 1; //@2
    while (lo < hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        if (mid % 2 == 1) //@5
            mid--; //@6
        if (nums[mid] == nums[mid + 1]) //@7
            lo = mid + 2; //@8
        else //@9
            hi = mid; //@10
    }
    return nums[lo]; //@11
}
`,

1482: C`
int minDays(const vector<int>& bloomDay, int m, int k) { //@1
    if (1LL * m * k > (long long)bloomDay.size()) //@2
        return -1; //@3
    auto [loIt, hiIt] = minmax_element(bloomDay.begin(), bloomDay.end()); //@4
    int lo = *loIt, hi = *hiIt; //@4
    while (lo < hi) { //@5
        int mid = lo + (hi - lo) / 2; //@6
        int bouquets = 0, run = 0; //@7,8
        for (int d : bloomDay) { //@9
            if (d <= mid) { //@10
                run++; //@11
                if (run == k) { //@12
                    bouquets++; //@13
                    run = 0; //@14
                }
            } else { //@15
                run = 0; //@16
            }
        }
        if (bouquets >= m) //@17
            hi = mid; //@18
        else //@19
            lo = mid + 1; //@20
    }
    return lo; //@21
}
`,

1283: C`
int smallestDivisor(const vector<int>& nums, int threshold) { //@1
    int lo = 1, hi = *max_element(nums.begin(), nums.end()); //@2
    while (lo < hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        int total = 0; //@5
        for (int x : nums) total += (x + mid - 1) / mid; //@5
        if (total <= threshold) //@6
            hi = mid; //@7
        else //@8
            lo = mid + 1; //@9
    }
    return lo; //@10
}
`,

1011: C`
int shipWithinDays(const vector<int>& weights, int days) { //@1
    int lo = *max_element(weights.begin(), weights.end()); //@2
    int hi = accumulate(weights.begin(), weights.end(), 0); //@2
    while (lo < hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        int need = 1, load = 0; //@5,6
        for (int w : weights) { //@7
            if (load + w > mid) { //@8
                need++; //@9
                load = 0; //@10
            }
            load += w; //@11
        }
        if (need <= days) //@12
            hi = mid; //@13
        else //@14
            lo = mid + 1; //@15
    }
    return lo; //@16
}
`,

1539: C`
int findKthPositive(const vector<int>& nums, int k) { //@1
    int lo = 0, hi = nums.size(); //@2
    while (lo < hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        if (nums[mid] - (mid + 1) < k) //@5
            lo = mid + 1; //@6
        else //@7
            hi = mid; //@8
    }
    return lo + k; //@9
}
`,

410: C`
int splitArray(const vector<int>& nums, int k) { //@1
    int lo = *max_element(nums.begin(), nums.end()); //@2
    int hi = accumulate(nums.begin(), nums.end(), 0); //@2
    while (lo < hi) { //@3
        int mid = lo + (hi - lo) / 2; //@4
        int groups = 1, cur = 0; //@5,6
        for (int x : nums) { //@7
            if (cur + x > mid) { //@8
                groups++; //@9
                cur = 0; //@10
            }
            cur += x; //@11
        }
        if (groups <= k) //@12
            hi = mid; //@13
        else //@14
            lo = mid + 1; //@15
    }
    return lo; //@16
}
`,

774: C`
double minmaxGasDist(const vector<int>& stations, int k) { //@1
    double lo = 0.0, hi = stations.back() - stations.front(); //@2
    for (int step = 0; step < 25; step++) { //@3
        double mid = (lo + hi) / 2.0; //@4
        int need = 0; //@5
        for (size_t i = 1; i < stations.size(); i++) //@6
            need += (int)((stations[i] - stations[i - 1]) / mid); //@7
        if (need <= k) //@8
            hi = mid; //@9
        else //@10
            lo = mid; //@11
    }
    return round(hi * 100.0) / 100.0; //@12
}
`,

4: C`
double findMedianSortedArrays(const vector<int>& a, const vector<int>& b) { //@1
    if (a.size() > b.size()) //@2
        return findMedianSortedArrays(b, a); //@3
    int m = a.size(), n = b.size(); //@4
    int half = (m + n + 1) / 2; //@5
    int lo = 0, hi = m; //@6
    while (lo <= hi) { //@7
        int i = lo + (hi - lo) / 2; //@8
        int j = half - i; //@9
        int l1 = i > 0 ? a[i - 1] : INT_MIN; //@10
        int r1 = i < m ? a[i] : INT_MAX; //@11
        int l2 = j > 0 ? b[j - 1] : INT_MIN; //@12
        int r2 = j < n ? b[j] : INT_MAX; //@13
        if (l1 <= r2 && l2 <= r1) { //@14
            if ((m + n) % 2 == 1) //@15
                return max(l1, l2); //@16
            return ((double)max(l1, l2) + min(r1, r2)) / 2.0; //@17
        }
        if (l1 > r2) //@18
            hi = i - 1; //@19
        else //@20
            lo = i + 1; //@21
    }
    return 0.0;
}
`,

74: C`
bool searchMatrix(const vector<vector<int>>& mat, int target) { //@1
    int rows = mat.size(), cols = mat[0].size(); //@2
    int lo = 0, hi = rows * cols - 1; //@3
    while (lo <= hi) { //@4
        int mid = lo + (hi - lo) / 2; //@5
        int val = mat[mid / cols][mid % cols]; //@6
        if (val == target) //@7
            return true; //@8
        else if (val < target) //@9
            lo = mid + 1; //@10
        else //@11
            hi = mid - 1; //@12
    }
    return false; //@13
}
`,

240: C`
bool searchMatrix(const vector<vector<int>>& mat, int target) { //@1
    int r = 0, c = (int)mat[0].size() - 1; //@2
    while (r < (int)mat.size() && c >= 0) { //@3
        if (mat[r][c] == target) //@4
            return true; //@5
        else if (mat[r][c] > target) //@6
            c--; //@7
        else //@8
            r++; //@9
    }
    return false; //@10
}
`,

1901: C`
vector<int> findPeakGrid(const vector<vector<int>>& mat) { //@1
    int rows = mat.size(), cols = mat[0].size(); //@2
    int lo = 0, hi = cols - 1; //@3
    while (lo <= hi) { //@4
        int mid = lo + (hi - lo) / 2; //@5
        int best = 0; //@6
        for (int r = 0; r < rows; r++) //@7
            if (mat[r][mid] > mat[best][mid]) //@8
                best = r; //@9
        int left = mid > 0 ? mat[best][mid - 1] : -1; //@10
        int right = mid < cols - 1 ? mat[best][mid + 1] : -1; //@11
        if (mat[best][mid] > left && mat[best][mid] > right) //@12
            return {best, mid}; //@13
        else if (right > mat[best][mid]) //@14
            lo = mid + 1; //@15
        else //@16
            hi = mid - 1; //@17
    }
    return {-1, -1};
}
`,
}, {
73: [
  'matrix[r][c] = 0;',
  'if (matrix[r][0] == 0 && matrix[0][c] == 0) {',
],
48: [
  'for (int j = 0; j < n; j++) {',
  'reverse(matrix.begin(), matrix.end());',
],
54: [
  'if (top < bot) {',
  'bot--;',
],
560: [
  'unordered_map<int, int> seen;',
  'seen[cur] = 1;',
],
118: [
  'for (int c = 0; c < r; c++) {',
  'row[c] = tri[r - 1][c - 1];',
],
229: [
  'if (c >= (int)nums.size() / 3) out.push_back(*cand);',
  'ca = 0;\ncb = 0;',
],
15: [
  'if (nums[i] == nums[i - 1]) {',
  'r--;',
],
18: [
  'if (j > 0 && nums[j] == nums[j - 1]) {',
  'long long s = (long long)nums[i] + nums[j] + nums[l];',
],
56: [
  'out.back()[1] = e;',
  'if (out.empty() || out.back()[1] <= s) {',
],
88: [
  'if (nums1[i] > nums2[j]) {',
  'while (i >= 0) {',
],
493: [
  'while (j < (int)r.size() && (long long)x >= 2LL * r[j]) {',
  'cnt += j + 1;',
],
152: [
  'hi = hi * x;',
  'lo = hi;',
],
704: [
  'while (lo < hi) {',
  'lo = mid;',
],
35: [
  'int lo = 0, hi = (int)nums.size() - 1;',
  'hi = mid - 1;',
],
34: [
  'if (first == (int)nums.size())',
  'return {first, bound(target + 1)};',
],
33: [
  'if (nums[lo] < nums[mid]) {',
  'if (target < nums[mid])',
],
81: [
  'if (nums[lo] == nums[mid]) {',
  'if (nums[lo] < nums[mid]) {',
],
153: [
  'if (nums[mid] < nums[hi]) lo = mid + 1;',
  'hi = mid - 1;',
],
540: [
  'mid++;',
  'lo = mid + 1;',
],
1482: [
  'run = run;',
  'lo = mid + 1;',
],
1283: [
  'for (int x : nums) total += x / mid;',
  'lo = mid + 1;',
],
1011: [
  'int lo = 1, hi = accumulate(weights.begin(), weights.end(), 0);',
  'hi = mid - 1;',
],
1539: [
  'if (nums[mid] - mid < k)',
  'int lo = 0, hi = (int)nums.size() - 1;',
],
410: [
  'if (cur + x >= mid) {',
  'hi = mid - 1;',
],
774: [
  'need += (int)(stations[i] - stations[i - 1]);',
  'lo = mid;',
],
4: [
  'if (l1 <= r1 && l2 <= r2) {',
  'return max(l1, l2) + min(r1, r2);',
],
74: [
  'int val = mat[mid / rows][mid % rows];',
  'int lo = 0, hi = rows + cols - 1;',
],
240: [
  'int r = 0, c = 0;',
  'r++;',
],
1901: [
  'if (mat[r][mid] < mat[best][mid])',
  'hi = mid - 1;',
],
});
