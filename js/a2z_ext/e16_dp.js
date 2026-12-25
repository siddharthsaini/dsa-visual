// Step 16 : Dynamic Programming [Patterns and Problems] — 17 non-LeetCode A2Z entries (a149..a165).
import { addExt } from './reg.js';
import { arr, vars, grid } from '../trace.js';

const TP = 'Step 16 : Dynamic Programming [Patterns and Problems]';
const C = String.raw;

// ── a149. Dynamic Programming Introduction ────────────────────────────────────
addExt({
  n: 'a149',
  slug: 'dp-introduction',
  title: 'Dynamic Programming Introduction',
  topic: TP,
  diff: 'Medium',
  url: 'https://takeuforward.org/blogs/data-structure-and-algorithm/dynamic-programming-memoization-tabulation',
  ask: 'Compute the n-th Fibonacci number without repeating subproblems by storing previously solved values in a DP table.',
  input: 'n = 6',
  idea: 'Naive recursion recomputes the same fib(k) exponentially many times. Tabulation fills dp[0..n] bottom-up so every state is computed once from dp[i − 1] and dp[i − 2].',
  time: 'O(n)',
  space: 'O(n)',
  code: `
def fibDP(n):
    if n <= 1:
        return n
    dp = [0] * (n + 1)
    dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]`,
  cpp: C`
int fibDP(int n) { //@1
    if (n <= 1) return n; //@2,3
    vector<int> dp(n + 1, 0); //@4
    dp[1] = 1; //@5
    for (int i = 2; i <= n; i++) { //@6
        dp[i] = dp[i - 1] + dp[i - 2]; //@7
    } //@6
    return dp[n]; //@8
}`,
  java: `
int fibDP(int n) { //@1
    if (n <= 1) return n; //@2,3
    int[] dp = new int[n + 1]; //@4
    dp[1] = 1; //@5
    for (int i = 2; i <= n; i++) { //@6
        dp[i] = dp[i - 1] + dp[i - 2]; //@7
    } //@6
    return dp[n]; //@8
}`,
  cppTraps: [
    'dp[i] = dp[i - 1] + 1;',
    'return dp[n - 1];',
  ],
  easy: [
    [3, 'Return n directly for base cases 0 and 1.'],
    [5, 'Create dp of size n + 1 initialized to 0 and seed dp[1] = 1.'],
    [7, 'Fill each cell bottom-up by adding the two previous cells.'],
    [8, 'Return dp[n].'],
  ],
  quiz: [
    {
      at: 2,
      q: 'What eliminates exponential recomputation in DP?',
      o: ['Sorting the input first', 'Storing each subproblem answer once in dp[]', 'Using a stack instead of an array'],
      a: 1,
      why: 'Fibonacci has overlapping subproblems; caching each result reduces time from O(2^n) to O(n).',
    },
    {
      at: 5,
      q: 'Which two entries are read to compute dp[5]?',
      o: ['dp[4] and dp[3]', 'dp[5] and dp[4]', 'dp[0] and dp[1]'],
      a: 0,
      why: 'By the recurrence, dp[5] = dp[4] + dp[3] = 3 + 2 = 5.',
    },
  ],
  want: '8',
  more: [[() => [5], '5'], [() => [1], '1']],
  build: {
    in: () => [6],
    lines: [
      [4, 'Allocate the DP table for indices 0 through n.', 'The table starts filled with zeros.'],
      [5, 'Seed the first non-zero Fibonacci value.', 'Now dp[0] = 0 and dp[1] = 1.'],
      [6, 'Loop over the remaining indices bottom-up.', 'Walk i from 2 up to n.'],
      [7, 'Combine the two preceding states.', 'Each state sums dp[i - 1] and dp[i - 2].'],
      [8, 'Return the n-th Fibonacci value.', 'Answer lives at dp[n].'],
    ],
    traps: [
      [7, 'dp[i] = dp[i - 1] + 1;', 'dp[i] = dp[i - 1] + 1', 'Adding 1 only counts steps instead of summing the previous two Fibonacci terms.'],
      [8, 'return dp[n - 1];', 'return dp[n - 1]', 'Index n - 1 stops one term early and returns fib(n - 1).'],
    ],
    view: { bars: ['dp'], hide: ['n'] },
  },
  run(t) {
    const n = 6, dp = Array(n + 1).fill(0);
    dp[1] = 1;
    t('Seed base cases', 'Start with `dp[0] = 0` and `dp[1] = 1`. Every later cell reuses earlier ones.', 5, arr('dp', dp, { bars: true, hi: { 0: 'ok', 1: 'ok' } }), vars({ n }));
    for (let i = 2; i <= n; i++) {
      dp[i] = dp[i - 1] + dp[i - 2];
      t(`Compute dp[${i}]`, `dp[${i - 1}] (${dp[i - 1]}) + dp[${i - 2}] (${dp[i - 2]}) = ${dp[i]}.`, 7, arr('dp', dp, { bars: true, ptr: { i }, hi: { [i - 1]: 'on', [i - 2]: 'on', [i]: 'ok' } }));
    }
    t('Done', `fib(${n}) = ${dp[n]} computed in O(n) with no repeated calls.`, 8, arr('dp', dp, { bars: true, hi: { [n]: 'ok' } }), vars({ answer: dp[n] }));
  },
});

// ── a150. Frog Jump(DP-3) ─────────────────────────────────────────────────────
addExt({
  n: 'a150',
  slug: 'frog-jump-dp3',
  title: 'Frog Jump(DP-3)',
  topic: TP,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/frog-jump',
  ask: 'A frog starts at stair 0 and wants to reach stair n − 1. From stair i it can jump to i + 1 or i + 2 paying |h[i] − h[j]| energy. Find the minimum total energy.',
  input: 'heights = [10, 30, 40, 20, 50]',
  idea: 'Minimum energy to reach stair i is the cheaper of arriving from stair i − 1 or from stair i − 2, adding the height difference of that last jump.',
  time: 'O(n)',
  space: 'O(n)',
  code: `
def frogJump(heights):
    n = len(heights)
    dp = [0] * n
    for i in range(1, n):
        one = dp[i - 1] + abs(heights[i] - heights[i - 1])
        two = dp[i - 2] + abs(heights[i] - heights[i - 2]) if i > 1 else inf
        dp[i] = min(one, two)
    return dp[n - 1]`,
  cpp: C`
int frogJump(vector<int>& heights) { //@1
    int n = heights.size(); //@2
    vector<int> dp(n, 0); //@3
    for (int i = 1; i < n; i++) { //@4
        int one = dp[i - 1] + abs(heights[i] - heights[i - 1]); //@5
        int two = i > 1 ? dp[i - 2] + abs(heights[i] - heights[i - 2]) : INT_MAX; //@6
        dp[i] = min(one, two); //@7
    } //@4
    return dp[n - 1]; //@8
}`,
  java: `
int frogJump(int[] heights) { //@1
    int n = heights.length; //@2
    int[] dp = new int[n]; //@3
    for (int i = 1; i < n; i++) { //@4
        int one = dp[i - 1] + Math.abs(heights[i] - heights[i - 1]); //@5
        int two = i > 1 ? dp[i - 2] + Math.abs(heights[i] - heights[i - 2]) : Integer.MAX_VALUE; //@6
        dp[i] = Math.min(one, two); //@7
    } //@4
    return dp[n - 1]; //@8
}`,
  cppTraps: [
    'int one = dp[i - 1] + heights[i] - heights[i - 1];',
    'dp[i] = max(one, two);',
  ],
  easy: [
    [3, 'Create dp[0..n-1] where dp[0] = 0 energy at the start.'],
    [5, 'Compute the cost of jumping 1 stair from i - 1.'],
    [6, 'When i > 1, compute the cost of jumping 2 stairs from i - 2.'],
    [7, 'Keep the smaller cost in dp[i] and return dp[n - 1].'],
  ],
  quiz: [
    {
      at: 2,
      q: 'Why must the jump cost use abs(heights[i] - heights[j])?',
      o: ['To keep indices valid', 'Because jumping downhill still costs positive energy', 'To sort the stairs'],
      a: 1,
      why: 'The energy is the absolute difference in elevation whether jumping up or down.',
    },
    {
      at: 4,
      q: 'At stair 4 (height 50), which previous stair gives the cheaper jump?',
      o: ['Stair 3 (cost 60)', 'Stair 2 (cost 40)', 'Both cost 50'],
      a: 1,
      why: 'From stair 2: dp[2] + |50 − 40| = 30 + 10 = 40, cheaper than from stair 3: 30 + 30 = 60.',
    },
  ],
  want: '40',
  more: [[() => [[10, 20, 30, 10]], '20'], [() => [[30, 10, 60, 10, 60, 50]], '40']],
  build: {
    in: () => [[10, 30, 40, 20, 50]],
    lines: [
      [3, 'Initialize the minimum-energy table with zeros.', 'dp[0] = 0 because starting on stair 0 costs nothing.'],
      [4, 'Walk stairs from 1 to n - 1.', 'Solve each stair once left to right.'],
      [5, 'Compute cost of arriving via a 1-step jump.', 'Add |h[i] - h[i - 1]| to dp[i - 1].'],
      [7, 'Pick the cheaper of the two arrivals.', 'Store min(one, two) in dp[i].'],
      [8, 'Return the cost at the final stair.', 'Answer is dp[n - 1].'],
    ],
    traps: [
      [5, 'int one = dp[i - 1] + heights[i] - heights[i - 1];', 'one = dp[i - 1] + heights[i] - heights[i - 1]', 'Dropping abs() treats downhill jumps as negative energy, giving the wrong total.'],
      [7, 'dp[i] = max(one, two);', 'dp[i] = max(one, two)', 'Taking max picks the most expensive path (and even inf at i = 1).'],
    ],
    view: { skin: { heights: 'hill' }, bars: ['dp'], hide: ['n'] },
  },
  run(t) {
    const h = [10, 30, 40, 20, 50], n = h.length, dp = Array(n).fill(0);
    t('Start at stair 0', 'Energy at stair 0 is `dp[0] = 0`. From each stair we can jump 1 or 2 steps ahead.', 3, arr('heights', h, { skin: 'hill', ptr: { i: 0 }, hi: { 0: 'ok' } }), arr('dp', dp, { bars: true, hi: { 0: 'ok' } }));
    for (let i = 1; i < n; i++) {
      const one = dp[i - 1] + Math.abs(h[i] - h[i - 1]);
      const two = i > 1 ? dp[i - 2] + Math.abs(h[i] - h[i - 2]) : Infinity;
      dp[i] = Math.min(one, two);
      const from = two < one ? i - 2 : i - 1;
      t(`Reach stair ${i} (h=${h[i]})`, `1-step: ${one}${i > 1 ? `, 2-step: ${two}` : ''}. Best from stair ${from} -> dp[${i}] = ${dp[i]}.`, 7, arr('heights', h, { skin: 'hill', ptr: { i }, hi: { [from]: 'on', [i]: 'ok' } }), arr('dp', dp, { bars: true, ptr: { i }, hi: { [from]: 'on', [i]: 'ok' } }), vars({ one, two: two === Infinity ? '∞' : two }));
    }
    t('Reached the end', `Minimum total energy to reach stair ${n - 1} is ${dp[n - 1]}.`, 8, arr('heights', h, { skin: 'hill', hi: { [n - 1]: 'ok' } }), arr('dp', dp, { bars: true, hi: { [n - 1]: 'ok' } }), vars({ answer: dp[n - 1] }));
  },
});

// ── a151. Frog Jump with k distances(DP-4) ────────────────────────────────────
addExt({
  n: 'a151',
  slug: 'frog-jump-k-distances-dp4',
  title: 'Frog Jump with k distances(DP-4)',
  topic: TP,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/frog-jump-with-k-distances',
  ask: 'A frog starts at stair 0 and may jump 1 to k stairs forward, paying |h[i] − h[j]| energy. Find the minimum energy to reach stair n − 1.',
  input: 'heights = [10, 30, 40, 50, 20], k = 3',
  idea: 'Generalize DP-3: for each stair i, try every jump length j from 1 to k (staying inside bounds) and take the minimum dp[i − j] + |h[i] − h[i − j]|.',
  time: 'O(n · k)',
  space: 'O(n)',
  code: `
def frogJumpK(heights, k):
    n = len(heights)
    dp = [0] * n
    for i in range(1, n):
        best = inf
        for j in range(1, k + 1):
            if i - j >= 0:
                best = min(best, dp[i - j] + abs(heights[i] - heights[i - j]))
        dp[i] = best
    return dp[n - 1]`,
  cpp: C`
int frogJumpK(vector<int>& heights, int k) { //@1
    int n = heights.size(); //@2
    vector<int> dp(n, 0); //@3
    for (int i = 1; i < n; i++) { //@4
        int best = INT_MAX; //@5
        for (int j = 1; j <= k; j++) { //@6
            if (i - j >= 0) { //@7
                best = min(best, dp[i - j] + abs(heights[i] - heights[i - j])); //@8
            } //@7
        } //@6
        dp[i] = best; //@9
    } //@4
    return dp[n - 1]; //@10
}`,
  java: `
int frogJumpK(int[] heights, int k) { //@1
    int n = heights.length; //@2
    int[] dp = new int[n]; //@3
    for (int i = 1; i < n; i++) { //@4
        int best = Integer.MAX_VALUE; //@5
        for (int j = 1; j <= k; j++) { //@6
            if (i - j >= 0) { //@7
                best = Math.min(best, dp[i - j] + Math.abs(heights[i] - heights[i - j])); //@8
            } //@7
        } //@6
        dp[i] = best; //@9
    } //@4
    return dp[n - 1]; //@10
}`,
  cppTraps: [
    'for (int j = 1; j < k; j++) {',
    'best = min(best, abs(heights[i] - heights[i - j]));',
  ],
  easy: [
    [3, 'Set dp[0] = 0 for the starting stair.'],
    [6, 'For every stair i, try jump lengths j = 1 through k.'],
    [8, 'If i - j >= 0, relax best using dp[i - j] plus jump cost.'],
    [9, 'Save best into dp[i] and return dp[n - 1].'],
  ],
  quiz: [
    {
      at: 2,
      q: 'What is the time complexity when jumping up to k stairs?',
      o: ['O(n)', 'O(n · k)', 'O(k^n)'],
      a: 1,
      why: 'Each of the n stairs checks up to k previous stairs.',
    },
    {
      at: 4,
      q: 'How does stair 4 (h=20) achieve total energy 30 with k = 3?',
      o: ['3 -> 4', '2 -> 4', '1 -> 4 (jump of 3)'],
      a: 2,
      why: 'dp[1] + |20 − 30| = 20 + 10 = 30, beating 2 -> 4 (50) and 3 -> 4 (70).',
    },
  ],
  want: '30',
  more: [[() => [[10, 20, 30, 10], 2], '20'], [() => [[10, 40, 30, 10], 3], '0']],
  build: {
    in: () => [[10, 30, 40, 50, 20], 3],
    lines: [
      [3, 'Create dp array with dp[0] = 0.', 'Base energy at stair 0 is 0.'],
      [4, 'Compute stairs left to right.', 'Iterate i from 1 to n - 1.'],
      [6, 'Try every jump distance from 1 up to k.', 'Include k itself with range(1, k + 1).'],
      [8, 'Update best cost from stair i - j.', 'Add jump energy to previous dp[i - j].'],
      [9, 'Store the minimum energy for stair i.', 'Commit best into dp[i].'],
      [10, 'Return the final stair answer.', 'Answer is dp[n - 1].'],
    ],
    traps: [
      [6, 'for (int j = 1; j < k; j++) {', 'for j in range(1, k):', 'Stopping before k forbids jumping the full distance k.'],
      [8, 'best = min(best, abs(heights[i] - heights[i - j]));', 'best = min(best, abs(heights[i] - heights[i - j]))', 'Forgetting dp[i - j] counts only the last jump instead of cumulative energy.'],
    ],
    view: { skin: { heights: 'hill' }, bars: ['dp'], hide: ['n', 'k'] },
  },
  run(t) {
    const h = [10, 30, 40, 50, 20], k = 3, n = h.length, dp = Array(n).fill(0);
    t('Start with k = 3', 'At each stair, look back up to 3 hills to find the cheapest arrival.', 3, arr('heights', h, { skin: 'hill', ptr: { i: 0 }, hi: { 0: 'ok' } }), arr('dp', dp, { bars: true, hi: { 0: 'ok' } }), vars({ k }));
    for (let i = 1; i < n; i++) {
      let best = Infinity, from = i - 1;
      const hi = { [i]: 'ok' };
      for (let j = 1; j <= k; j++) {
        if (i - j >= 0) {
          hi[i - j] = 'on';
          const cand = dp[i - j] + Math.abs(h[i] - h[i - j]);
          if (cand < best) { best = cand; from = i - j; }
        }
      }
      dp[i] = best;
      hi[from] = 'ok';
      t(`Stair ${i} (h=${h[i]})`, `Checked up to ${k} steps back. Best jump from stair ${from} -> dp[${i}] = ${dp[i]}.`, 9, arr('heights', h, { skin: 'hill', ptr: { i }, hi }), arr('dp', dp, { bars: true, ptr: { i }, hi }), vars({ best, from }));
    }
    t('Finished', `Minimum energy with max jump k = ${k} is ${dp[n - 1]}.`, 10, arr('heights', h, { skin: 'hill', hi: { [n - 1]: 'ok' } }), arr('dp', dp, { bars: true, hi: { [n - 1]: 'ok' } }), vars({ answer: dp[n - 1] }));
  },
});

// ── a152. Ninja's Training (DP 7) ─────────────────────────────────────────────
addExt({
  n: 'a152',
  slug: 'ninjas-training-dp7',
  title: "Ninja's Training (DP 7)",
  topic: TP,
  diff: 'Medium',
  url: "https://takeuforward.org/practice/dsa/ninja's-training",
  ask: 'Each day you choose one of 3 activities with given points, but cannot repeat the previous day’s activity. Maximize total points.',
  input: 'points = [[1, 2, 5], [3, 1, 1], [3, 3, 3]]',
  idea: 'Let dp[d][t] be the best score up to day d when doing activity t on day d. It equals points[d][t] plus the best dp[d − 1][p] among p ≠ t.',
  time: 'O(n)',
  space: 'O(n)',
  code: `
def ninjaTraining(points):
    n = len(points)
    dp = [[0] * 3 for _ in range(n)]
    dp[0] = points[0][:]
    for d in range(1, n):
        for t in range(3):
            best = 0
            for p in range(3):
                if p != t:
                    best = max(best, dp[d - 1][p])
            dp[d][t] = points[d][t] + best
    return max(dp[n - 1])`,
  cpp: C`
int ninjaTraining(vector<vector<int>>& points) { //@1
    int n = points.size(); //@2
    vector<vector<int>> dp(n, vector<int>(3, 0)); //@3
    dp[0] = points[0]; //@4
    for (int d = 1; d < n; d++) { //@5
        for (int t = 0; t < 3; t++) { //@6
            int best = 0; //@7
            for (int p = 0; p < 3; p++) { //@8
                if (p != t) best = max(best, dp[d - 1][p]); //@9
            } //@8
            dp[d][t] = points[d][t] + best; //@10
        } //@6
    } //@5
    return max({dp[n - 1][0], dp[n - 1][1], dp[n - 1][2]}); //@11
}`,
  java: `
int ninjaTraining(int[][] points) { //@1
    int n = points.length; //@2
    int[][] dp = new int[n][3]; //@3
    dp[0] = points[0].clone(); //@4
    for (int d = 1; d < n; d++) { //@5
        for (int t = 0; t < 3; t++) { //@6
            int best = 0; //@7
            for (int p = 0; p < 3; p++) { //@8
                if (p != t) best = Math.max(best, dp[d - 1][p]); //@9
            } //@8
            dp[d][t] = points[d][t] + best; //@10
        } //@6
    } //@5
    return Math.max(dp[n - 1][0], Math.max(dp[n - 1][1], dp[n - 1][2])); //@11
}`,
  cppTraps: [
    'if (p == t) best = max(best, dp[d - 1][p]);',
    'return dp[n - 1][0];',
  ],
  easy: [
    [4, 'Copy day 0 points directly into dp[0].'],
    [9, 'For each task t on day d, find the best previous-day task p != t.'],
    [10, 'Add today’s points[d][t] to that best previous score.'],
    [11, 'Return the maximum value in the last row dp[n - 1].'],
  ],
  quiz: [
    {
      at: 1,
      q: 'Why can greedy (picking the highest task each day) fail?',
      o: ['Points can be negative', 'Taking a big score today blocks the same task tomorrow', 'It takes O(n^2) time'],
      a: 1,
      why: 'The constraint forbidding two identical consecutive tasks couples adjacent days.',
    },
    {
      at: 3,
      q: 'What is dp[1][0] for points = [[1, 2, 5], [3, 1, 1], [3, 3, 3]]?',
      o: ['4', '6', '8'],
      a: 2,
      why: 'points[1][0] = 3 plus max(dp[0][1]=2, dp[0][2]=5) = 8.',
    },
  ],
  want: '11',
  more: [[() => [[[10, 40, 70], [20, 50, 80], [30, 60, 90]]], '210'], [() => [[[5, 1, 1], [5, 1, 1]]], '6']],
  build: {
    in: () => [[[1, 2, 5], [3, 1, 1], [3, 3, 3]]],
    lines: [
      [4, 'Seed row 0 with day 0’s points.', 'Day 0 has no previous restriction.'],
      [5, 'Process days 1 through n - 1.', 'Each day depends only on the previous row.'],
      [6, 'Try all 3 tasks for day d.', 'Compute dp[d][t] for t = 0, 1, 2.'],
      [9, 'Only allow previous tasks p different from t.', 'Guard with if p != t before updating best.'],
      [10, 'Record today’s task score plus the best allowed prior score.', 'Write points[d][t] + best into dp[d][t].'],
      [11, 'Pick the best final activity.', 'Return max(dp[n - 1]).'],
    ],
    traps: [
      [9, 'if (p == t) best = Math.max(best, dp[d - 1][p]);', 'if p == t:', 'Checking p == t forces repeating the same task every day instead of switching tasks.'],
      [11, 'return dp[n - 1][0];', 'return dp[n - 1][0]', 'Only checking task 0 misses higher totals ending on task 1 or 2.'],
    ],
    view: { grid: ['points', 'dp'], hide: ['n', 'best'] },
  },
  run(t) {
    const pts = [[1, 2, 5], [3, 1, 1], [3, 3, 3]], n = pts.length;
    const dp = Array.from({ length: n }, () => [0, 0, 0]);
    dp[0] = [...pts[0]];
    const rows = ['d0', 'd1', 'd2'], cols = ['t0', 't1', 't2'];
    t('Seed day 0', 'On day 0, any task is allowed so `dp[0] = points[0]`.', 4, grid('points', pts, { rows, cols }), grid('dp', dp, { rows, cols, hi: { '0,0': 'ok', '0,1': 'ok', '0,2': 'ok' } }));
    for (let d = 1; d < n; d++) {
      for (let tk = 0; tk < 3; tk++) {
        let best = 0;
        const hi = { [`${d},${tk}`]: 'ok' };
        for (let p = 0; p < 3; p++) if (p !== tk) { hi[`${d - 1},${p}`] = 'on'; if (dp[d - 1][p] > best) best = dp[d - 1][p]; }
        dp[d][tk] = pts[d][tk] + best;
        t(`Day ${d}, task ${tk}`, `points[${d}][${tk}] (${pts[d][tk]}) + best other prev (${best}) = ${dp[d][tk]}.`, 10, grid('points', pts, { rows, cols, hi: { [`${d},${tk}`]: 'on' } }), grid('dp', dp, { rows, cols, hi }));
      }
    }
    const ans = Math.max(...dp[n - 1]);
    t('Best schedule', `Maximum points across final day choices is ${ans}.`, 11, grid('dp', dp, { rows, cols, hi: { '2,1': 'ok', '2,2': 'ok' } }), vars({ answer: ans }));
  },
});

// ── a153. 3-d DP : Ninja and his friends (DP-13) ─────────────────────────────
addExt({
  n: 'a153',
  slug: 'ninja-and-his-friends-dp13',
  title: '3-d DP : Ninja and his friends (DP-13)',
  topic: TP,
  diff: 'Hard',
  url: 'https://takeuforward.org/practice/dsa/ninja-and-his-friends',
  ask: 'Two friends start at top corners (0, 0) and (0, C − 1) of a grid. Each step both move down 1 row and left, straight, or right by 1 column. If they land on the same cell, count it once. Maximize total chocolates collected.',
  input: 'grid = [[2, 3, 1], [3, 4, 2], [1, 2, 5]]',
  idea: 'Both friends are always on the same row r, so state is (r, j1, j2). Fill bottom-up using a 2D table dp[j1][j2] for the current row and transition from the 9 move pairs on row r + 1.',
  time: 'O(R · C²)',
  space: 'O(C²)',
  code: `
def cherryPickup(g):
    R, C = len(g), len(g[0])
    dp = [[0] * C for _ in range(C)]
    for j1 in range(C):
        for j2 in range(C):
            dp[j1][j2] = g[R - 1][j1] if j1 == j2 else g[R - 1][j1] + g[R - 1][j2]
    for r in range(R - 2, -1, -1):
        nxt = [[0] * C for _ in range(C)]
        for j1 in range(C):
            for j2 in range(C):
                val = g[r][j1] if j1 == j2 else g[r][j1] + g[r][j2]
                best = -1
                for d1 in (-1, 0, 1):
                    for d2 in (-1, 0, 1):
                        nj1, nj2 = j1 + d1, j2 + d2
                        if 0 <= nj1 < C and 0 <= nj2 < C:
                            best = max(best, val + dp[nj1][nj2])
                nxt[j1][j2] = best
        dp = nxt
    return dp[0][C - 1]`,
  cpp: C`
int cherryPickup(vector<vector<int>>& g) { //@1
    int R = g.size(), C = g[0].size(); //@2
    vector<vector<int>> dp(C, vector<int>(C, 0)); //@3
    for (int j1 = 0; j1 < C; j1++) { //@4
        for (int j2 = 0; j2 < C; j2++) { //@5
            dp[j1][j2] = (j1 == j2) ? g[R - 1][j1] : g[R - 1][j1] + g[R - 1][j2]; //@6
        } //@5
    } //@4
    for (int r = R - 2; r >= 0; r--) { //@7
        vector<vector<int>> nxt(C, vector<int>(C, 0)); //@8
        for (int j1 = 0; j1 < C; j1++) { //@9
            for (int j2 = 0; j2 < C; j2++) { //@10
                int val = (j1 == j2) ? g[r][j1] : g[r][j1] + g[r][j2]; //@11
                int best = -1; //@12
                for (int d1 = -1; d1 <= 1; d1++) { //@13
                    for (int d2 = -1; d2 <= 1; d2++) { //@14
                        int nj1 = j1 + d1, nj2 = j2 + d2; //@15
                        if (nj1 >= 0 && nj1 < C && nj2 >= 0 && nj2 < C) { //@16
                            best = max(best, val + dp[nj1][nj2]); //@17
                        } //@16
                    } //@14
                } //@13
                nxt[j1][j2] = best; //@18
            } //@10
        } //@9
        dp = nxt; //@19
    } //@7
    return dp[0][C - 1]; //@20
}`,
  java: `
int cherryPickup(int[][] g) { //@1
    int R = g.length, C = g[0].length; //@2
    int[][] dp = new int[C][C]; //@3
    for (int j1 = 0; j1 < C; j1++) { //@4
        for (int j2 = 0; j2 < C; j2++) { //@5
            dp[j1][j2] = (j1 == j2) ? g[R - 1][j1] : g[R - 1][j1] + g[R - 1][j2]; //@6
        } //@5
    } //@4
    for (int r = R - 2; r >= 0; r--) { //@7
        int[][] nxt = new int[C][C]; //@8
        for (int j1 = 0; j1 < C; j1++) { //@9
            for (int j2 = 0; j2 < C; j2++) { //@10
                int val = (j1 == j2) ? g[r][j1] : g[r][j1] + g[r][j2]; //@11
                int best = -1; //@12
                for (int d1 = -1; d1 <= 1; d1++) { //@13
                    for (int d2 = -1; d2 <= 1; d2++) { //@14
                        int nj1 = j1 + d1, nj2 = j2 + d2; //@15
                        if (nj1 >= 0 && nj1 < C && nj2 >= 0 && nj2 < C) { //@16
                            best = Math.max(best, val + dp[nj1][nj2]); //@17
                        } //@16
                    } //@14
                } //@13
                nxt[j1][j2] = best; //@18
            } //@10
        } //@9
        dp = nxt; //@19
    } //@7
    return dp[0][C - 1]; //@20
}`,
  cppTraps: [
    'dp[j1][j2] = g[R - 1][j1] + g[R - 1][j2];',
    'return dp[0][0];',
  ],
  easy: [
    [6, 'Seed the bottom row: if j1 == j2 collect once, otherwise add both cells.'],
    [11, 'Move upward row by row; compute today’s chocolates val for pair (j1, j2).'],
    [17, 'Try all 9 next-row column pairs (j1+d1, j2+d2) and keep the maximum total.'],
    [20, 'The friends start at (0, 0) and (0, C - 1), so return dp[0][C - 1].'],
  ],
  quiz: [
    {
      at: 1,
      q: 'Why do we only need 2 column indices instead of 2 row indices too?',
      o: ['Columns are fixed', 'Both friends drop down 1 row every move, so they share row r', 'They move in opposite directions'],
      a: 1,
      why: 'Synchronizing row r reduces the state from 4D (r1, c1, r2, c2) to 3D (r, j1, j2).',
    },
    {
      at: 3,
      q: 'What is dp[0][2] at row 0 (the final answer)?',
      o: ['14', '16', '17'],
      a: 2,
      why: 'Row 0: (0,2)=3, Row 1: (0,1)=7, Row 2: (1,2)=7 => 3 + 7 + 7 = 17.',
    },
  ],
  want: '17',
  more: [[() => [[[2, 3], [4, 5]]], '14'], [() => [[[3, 1, 1], [2, 5, 1], [1, 5, 5]]], '21']],
  build: {
    in: () => [[[2, 3, 1], [3, 4, 2], [1, 2, 5]]],
    lines: [
      [6, 'Seed dp[j1][j2] on the last row without double counting.', 'Same column collects once; distinct columns add both.'],
      [7, 'Walk upward from row R - 2 down to row 0.', 'Bottom-up lets each row read directly from dp below it.'],
      [11, 'Value collected at (r, j1) and (r, j2).', 'Avoid counting a shared cell twice.'],
      [17, 'Maximize over all valid (nj1, nj2) pairs below.', 'Add val to dp[nj1][nj2].'],
      [20, 'Return starting state for top-left and top-right.', 'Answer is dp[0][C - 1].'],
    ],
    traps: [
      [6, 'dp[j1][j2] = g[R - 1][j1] + g[R - 1][j2];', 'dp[j1][j2] = g[R - 1][j1] + g[R - 1][j2]', 'When both friends stand on the same cell, this counts that cell’s chocolates twice.'],
      [20, 'return dp[0][0];', 'return dp[0][0]', 'The second friend starts at column C - 1, not column 0.'],
    ],
    view: { grid: ['g', 'dp'], hide: ['R', 'C', 'val', 'best', 'd1', 'd2', 'nj1', 'nj2', 'nxt'] },
  },
  run(t) {
    const g = [[2, 3, 1], [3, 4, 2], [1, 2, 5]], R = 3, C = 3;
    const cols = ['c0', 'c1', 'c2'], rows = ['r0', 'r1', 'r2'];
    let dp = Array.from({ length: C }, (_, j1) => Array.from({ length: C }, (_, j2) => (j1 === j2 ? g[R - 1][j1] : g[R - 1][j1] + g[R - 1][j2])));
    t('Seed bottom row (r = 2)', 'For each pair (j1, j2), same cell counts once; different cells add both values.', 6, grid('g', g, { rows, cols, hi: { '2,0': 'on', '2,1': 'on', '2,2': 'on' } }), grid('dp', dp, { rows: cols, cols, hi: { '0,0': 'ok', '1,1': 'ok', '2,2': 'ok' } }));
    for (let r = R - 2; r >= 0; r--) {
      const nxt = Array.from({ length: C }, () => Array(C).fill(0));
      for (let j1 = 0; j1 < C; j1++) {
        for (let j2 = 0; j2 < C; j2++) {
          const val = j1 === j2 ? g[r][j1] : g[r][j1] + g[r][j2];
          let best = -1;
          for (const d1 of [-1, 0, 1]) for (const d2 of [-1, 0, 1]) {
            const nj1 = j1 + d1, nj2 = j2 + d2;
            if (nj1 >= 0 && nj1 < C && nj2 >= 0 && nj2 < C) best = Math.max(best, val + dp[nj1][nj2]);
          }
          nxt[j1][j2] = best;
        }
      }
      dp = nxt;
      t(`Fold row ${r}`, `Each dp[j1][j2] picks the best of 9 transitions into row ${r + 1}.`, 19, grid('g', g, { rows, cols, hi: { [`${r},0`]: 'on', [`${r},1`]: 'on', [`${r},2`]: 'on' } }), grid('dp', dp, { rows: cols, cols, hi: r === 0 ? { '0,2': 'ok' } : {} }));
    }
    t('Top corners result', `Starting at (0, 0) and (0, 2) yields dp[0][2] = ${dp[0][C - 1]}.`, 20, grid('dp', dp, { rows: cols, cols, hi: { '0,2': 'ok' } }), vars({ answer: dp[0][C - 1] }));
  },
});

// ── a154. Subset sum equal to target (DP- 14) ─────────────────────────────────
addExt({
  n: 'a154',
  slug: 'subset-sum-equal-to-target-dp14',
  title: 'Subset sum equal to target (DP- 14)',
  topic: TP,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/check-if-there-exists-a-subsequence-with-sum-k',
  ask: 'Given an array of non-negative integers and a target sum, determine if any subset adds up to exactly target.',
  input: 'nums = [2, 3, 1, 1], target = 4',
  idea: 'dp[i][s] is True if a subset of the first i items can sum to s. Each item is either skipped (dp[i − 1][s]) or taken when x ≤ s (dp[i − 1][s − x]).',
  time: 'O(n · target)',
  space: 'O(n · target)',
  code: `
def subsetSum(nums, target):
    n = len(nums)
    dp = [[False] * (target + 1) for _ in range(n + 1)]
    for i in range(n + 1):
        dp[i][0] = True
    for i in range(1, n + 1):
        x = nums[i - 1]
        for s in range(1, target + 1):
            skip = dp[i - 1][s]
            take = dp[i - 1][s - x] if x <= s else False
            dp[i][s] = skip or take
    return dp[n][target]`,
  cpp: C`
bool subsetSum(vector<int>& nums, int target) { //@1
    int n = nums.size(); //@2
    vector<vector<bool>> dp(n + 1, vector<bool>(target + 1, false)); //@3
    for (int i = 0; i <= n; i++) dp[i][0] = true; //@4,5
    for (int i = 1; i <= n; i++) { //@6
        int x = nums[i - 1]; //@7
        for (int s = 1; s <= target; s++) { //@8
            bool skip = dp[i - 1][s]; //@9
            bool take = (x <= s) ? dp[i - 1][s - x] : false; //@10
            dp[i][s] = skip || take; //@11
        } //@8
    } //@6
    return dp[n][target]; //@12
}`,
  java: `
boolean subsetSum(int[] nums, int target) { //@1
    int n = nums.length; //@2
    boolean[][] dp = new boolean[n + 1][target + 1]; //@3
    for (int i = 0; i <= n; i++) dp[i][0] = true; //@4,5
    for (int i = 1; i <= n; i++) { //@6
        int x = nums[i - 1]; //@7
        for (int s = 1; s <= target; s++) { //@8
            boolean skip = dp[i - 1][s]; //@9
            boolean take = (x <= s) ? dp[i - 1][s - x] : false; //@10
            dp[i][s] = skip || take; //@11
        } //@8
    } //@6
    return dp[n][target]; //@12
}`,
  cppTraps: [
    'bool take = (x <= s) ? dp[i][s - x] : false;',
    'dp[i][s] = skip && take;',
  ],
  easy: [
    [5, 'Sum 0 is always reachable with the empty subset, so set dp[i][0] = True.'],
    [9, 'Skipping item x keeps reachability from dp[i - 1][s].'],
    [10, 'Taking item x checks if s - x was reachable using earlier items.'],
    [11, 'Combine with OR and return dp[n][target].'],
  ],
  quiz: [
    {
      at: 1,
      q: 'Why is column 0 set to True for every row?',
      o: ['To mark unused items', 'The empty subset always sums to 0', 'To prevent negative indices'],
      a: 1,
      why: 'Taking zero elements gives sum 0 regardless of how many items are available.',
    },
    {
      at: 3,
      q: 'Why does taking item x look at row i − 1 instead of row i?',
      o: ['Row i is not ready', 'Each array element can be used at most once', 'It is faster'],
      a: 1,
      why: 'Looking in row i would let the same element be picked multiple times (unbounded).',
    },
  ],
  want: 'True',
  more: [[() => [[2, 5, 7], 4], 'False'], [() => [[1, 3, 5], 6], 'True']],
  build: {
    in: () => [[2, 3, 1, 1], 4],
    lines: [
      [5, 'Every prefix can form sum 0 using the empty subset.', 'Seed column 0 to True.'],
      [6, 'Introduce items one by one.', 'Row i considers nums[0..i-1].'],
      [10, 'Check if taking x reaches sum s.', 'Must read row i - 1 at column s - x.'],
      [11, 'A sum is reachable if skip OR take succeeds.', 'Combine both branches with or.'],
      [12, 'Return whether target is reachable with all items.', 'Answer is dp[n][target].'],
    ],
    traps: [
      [10, 'bool take = (x <= s) ? dp[i][s - x] : false;', 'take = dp[i][s - x] if x <= s else False', 'Reading row i reuses the same element multiple times, falsely returning True for sums like 4 from [2, 5, 7].'],
      [11, 'dp[i][s] = skip && take;', 'dp[i][s] = skip and take', 'AND requires both skipping AND taking x to succeed, instead of either one.'],
    ],
    view: { grid: ['dp'], hide: ['n', 'target', 'x', 'skip', 'take'] },
  },
  run(t) {
    const nums = [2, 3, 1, 1], target = 4, n = nums.length;
    const dp = Array.from({ length: n + 1 }, () => Array(target + 1).fill(false));
    for (let i = 0; i <= n; i++) dp[i][0] = true;
    const rows = ['∅', ...nums.map(String)], cols = Array.from({ length: target + 1 }, (_, i) => String(i));
    const showG = (d) => d.map((r) => r.map((v) => (v ? 'T' : 'F')));
    t('Seed column 0', 'Empty subset makes sum 0 reachable for every prefix (`T`).', 5, arr('nums', nums), grid('dp', showG(dp), { rows, cols, hi: { '0,0': 'ok', '1,0': 'ok', '2,0': 'ok', '3,0': 'ok', '4,0': 'ok' } }));
    for (let i = 1; i <= n; i++) {
      const x = nums[i - 1], hi = {};
      for (let s = 1; s <= target; s++) {
        dp[i][s] = dp[i - 1][s] || (x <= s ? dp[i - 1][s - x] : false);
        if (dp[i][s]) hi[`${i},${s}`] = 'ok';
      }
      t(`Process item ${x}`, `Row ${i}: carry down T from row ${i - 1} or shift right by ${x}.`, 11, arr('nums', nums, { ptr: { i: i - 1 }, hi: { [i - 1]: 'on' } }), grid('dp', showG(dp), { rows, cols, hi }));
    }
    t('Check dp[n][target]', `dp[${n}][${target}] = ${dp[n][target] ? 'T' : 'F'} — target ${target} is reachable!`, 12, grid('dp', showG(dp), { rows, cols, hi: { [`${n},${target}`]: 'ok' } }), vars({ answer: 'True' }));
  },
});

// ── a155. Count Subsets with Sum K (DP - 17) ──────────────────────────────────
addExt({
  n: 'a155',
  slug: 'count-subsets-with-sum-k-dp17',
  title: 'Count Subsets with Sum K (DP - 17)',
  topic: TP,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/count-all-subsequences-with-sum-k',
  ask: 'Count how many subsets of an array of non-negative integers add up to exactly target.',
  input: 'nums = [1, 2, 2, 3], target = 3',
  idea: 'Same state as Subset Sum, but replace boolean OR with integer addition: dp[i][s] = skip + take. Starting s at 0 also handles zeros correctly.',
  time: 'O(n · target)',
  space: 'O(n · target)',
  code: `
def countSubsets(nums, target):
    n = len(nums)
    dp = [[0] * (target + 1) for _ in range(n + 1)]
    dp[0][0] = 1
    for i in range(1, n + 1):
        x = nums[i - 1]
        for s in range(target + 1):
            skip = dp[i - 1][s]
            take = dp[i - 1][s - x] if x <= s else 0
            dp[i][s] = skip + take
    return dp[n][target]`,
  cpp: C`
int countSubsets(vector<int>& nums, int target) { //@1
    int n = nums.size(); //@2
    vector<vector<int>> dp(n + 1, vector<int>(target + 1, 0)); //@3
    dp[0][0] = 1; //@4
    for (int i = 1; i <= n; i++) { //@5
        int x = nums[i - 1]; //@6
        for (int s = 0; s <= target; s++) { //@7
            int skip = dp[i - 1][s]; //@8
            int take = (x <= s) ? dp[i - 1][s - x] : 0; //@9
            dp[i][s] = skip + take; //@10
        } //@7
    } //@5
    return dp[n][target]; //@11
}`,
  java: `
int countSubsets(int[] nums, int target) { //@1
    int n = nums.length; //@2
    int[][] dp = new int[n + 1][target + 1]; //@3
    dp[0][0] = 1; //@4
    for (int i = 1; i <= n; i++) { //@5
        int x = nums[i - 1]; //@6
        for (int s = 0; s <= target; s++) { //@7
            int skip = dp[i - 1][s]; //@8
            int take = (x <= s) ? dp[i - 1][s - x] : 0; //@9
            dp[i][s] = skip + take; //@10
        } //@7
    } //@5
    return dp[n][target]; //@11
}`,
  cppTraps: [
    'for (int s = 1; s <= target; s++) {',
    'dp[i][s] = max(skip, take);',
  ],
  easy: [
    [4, 'With 0 items, there is exactly 1 subset summing to 0 (the empty set).'],
    [7, 'Loop s starting from 0 so zeros double the subset counts properly.'],
    [10, 'Add skip ways and take ways together.'],
    [11, 'Return dp[n][target].'],
  ],
  quiz: [
    {
      at: 1,
      q: 'Why loop s from 0 instead of 1 when counting subsets?',
      o: ['To handle 0s in nums correctly', 'To avoid an out-of-bounds error', 'It makes the code faster'],
      a: 0,
      why: 'When x = 0, s = 0 gives skip + take = dp[i−1][0] + dp[i−1][0], doubling ways as expected.',
    },
    {
      at: 3,
      q: 'Which 3 subsets of [1, 2, 2, 3] sum to 3?',
      o: ['[1,2], [1,2], [3]', '[1,3], [2], [1,2]', '[1,2], [3]'],
      a: 0,
      why: 'There are two distinct 2s, so {1, first 2}, {1, second 2}, and {3} are 3 subsets.',
    },
  ],
  want: '3',
  more: [[() => [[0, 0, 1], 1], '4'], [() => [[2, 4, 6], 5], '0']],
  build: {
    in: () => [[1, 2, 2, 3], 3],
    lines: [
      [4, 'Seed the single empty subset at sum 0.', 'dp[0][0] = 1 starts all counts.'],
      [5, 'Process each element row by row.', 'Row i uses the first i items.'],
      [7, 'Iterate sums from 0 through target.', 'Starting at 0 properly doubles counts on zeros.'],
      [9, 'Count subsets that include item x.', 'Read dp[i - 1][s - x] when x <= s.'],
      [10, 'Total ways = skip ways + take ways.', 'Sum both mutually exclusive cases.'],
      [11, 'Return the count at dp[n][target].', 'Answer is in the bottom-right cell.'],
    ],
    traps: [
      [7, 'for (int s = 1; s <= target; s++) {', 'for s in range(1, target + 1):', 'Skipping s = 0 leaves dp[i][0] = 0 for every row i >= 1, breaking inputs with zeros or base sums.'],
      [10, 'dp[i][s] = max(skip, take);', 'dp[i][s] = max(skip, take)', 'max() ignores that skip and take are distinct subsets that must be summed.'],
    ],
    view: { grid: ['dp'], hide: ['n', 'target', 'x', 'skip', 'take'] },
  },
  run(t) {
    const nums = [1, 2, 2, 3], target = 3, n = nums.length;
    const dp = Array.from({ length: n + 1 }, () => Array(target + 1).fill(0));
    dp[0][0] = 1;
    const rows = ['∅', ...nums.map(String)], cols = ['0', '1', '2', '3'];
    t('Seed dp[0][0] = 1', 'One empty subset makes sum 0 before considering any element.', 4, arr('nums', nums), grid('dp', dp, { rows, cols, hi: { '0,0': 'ok' } }));
    for (let i = 1; i <= n; i++) {
      const x = nums[i - 1], hi = {};
      for (let s = 0; s <= target; s++) {
        dp[i][s] = dp[i - 1][s] + (x <= s ? dp[i - 1][s - x] : 0);
        if (dp[i][s] > 0) hi[`${i},${s}`] = 'on';
      }
      hi[`${i},${target}`] = dp[i][target] > 0 ? 'ok' : '';
      t(`Process item ${x}`, `Row ${i}: each cell adds skip (above) + take (above, left by ${x}).`, 10, arr('nums', nums, { ptr: { i: i - 1 }, hi: { [i - 1]: 'on' } }), grid('dp', dp, { rows, cols, hi }));
    }
    t('Count complete', `There are ${dp[n][target]} subsets summing to ${target}.`, 11, grid('dp', dp, { rows, cols, hi: { [`${n},${target}`]: 'ok' } }), vars({ answer: dp[n][target] }));
  },
});

// ── a156. Count Partitions with Given Difference (DP - 18) ────────────────────
addExt({
  n: 'a156',
  slug: 'count-partitions-given-diff-dp18',
  title: 'Count Partitions with Given Difference (DP - 18)',
  topic: TP,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/count-partitions-with-given-difference',
  ask: 'Partition nums into two subsets S1 and S2 such that sum(S1) − sum(S2) = d and sum(S1) ≥ sum(S2). Count valid partitions.',
  input: 'nums = [5, 2, 6, 4], d = 3',
  idea: 'Since S1 + S2 = total and S1 − S2 = d, we get S2 = (total − d) / 2. Return 0 if total < d or total − d is odd; otherwise count subsets summing to S2.',
  time: 'O(n · target)',
  space: 'O(n · target)',
  code: `
def countPartitions(nums, d):
    total = sum(nums)
    if total < d or (total - d) % 2 == 1:
        return 0
    target = (total - d) // 2
    n = len(nums)
    dp = [[0] * (target + 1) for _ in range(n + 1)]
    dp[0][0] = 1
    for i in range(1, n + 1):
        x = nums[i - 1]
        for s in range(target + 1):
            dp[i][s] = dp[i - 1][s] + (dp[i - 1][s - x] if x <= s else 0)
    return dp[n][target]`,
  cpp: C`
int countPartitions(vector<int>& nums, int d) { //@1
    int total = 0; //@2
    for (int x : nums) total += x; //@2
    if (total < d || (total - d) % 2 == 1) return 0; //@3,4
    int target = (total - d) / 2; //@5
    int n = nums.size(); //@6
    vector<vector<int>> dp(n + 1, vector<int>(target + 1, 0)); //@7
    dp[0][0] = 1; //@8
    for (int i = 1; i <= n; i++) { //@9
        int x = nums[i - 1]; //@10
        for (int s = 0; s <= target; s++) { //@11
            dp[i][s] = dp[i - 1][s] + (x <= s ? dp[i - 1][s - x] : 0); //@12
        } //@11
    } //@9
    return dp[n][target]; //@13
}`,
  java: `
int countPartitions(int[] nums, int d) { //@1
    int total = 0; //@2
    for (int x : nums) total += x; //@2
    if (total < d || (total - d) % 2 == 1) return 0; //@3,4
    int target = (total - d) / 2; //@5
    int n = nums.length; //@6
    int[][] dp = new int[n + 1][target + 1]; //@7
    dp[0][0] = 1; //@8
    for (int i = 1; i <= n; i++) { //@9
        int x = nums[i - 1]; //@10
        for (int s = 0; s <= target; s++) { //@11
            dp[i][s] = dp[i - 1][s] + (x <= s ? dp[i - 1][s - x] : 0); //@12
        } //@11
    } //@9
    return dp[n][target]; //@13
}`,
  cppTraps: [
    'dp[i][s] = dp[i - 1][s] + dp[i][s - x];',
    'if (total < d) return 0;',
  ],
  easy: [
    [4, 'If total < d or total − d is odd, no integer split exists so return 0.'],
    [5, 'Set target = (total − d) // 2 for the smaller subset S2.'],
    [12, 'Run standard subset-sum counting DP over dp[0..n][0..target].'],
    [13, 'Return dp[n][target].'],
  ],
  quiz: [
    {
      at: 1,
      q: 'With total = 17 and d = 3, what target sum must S2 reach?',
      o: ['14', '7', '10'],
      a: 1,
      why: 'S2 = (total − d) / 2 = (17 − 3) / 2 = 7, so S1 = 10 and S1 − S2 = 3.',
    },
    {
      at: 2,
      q: 'When must countPartitions immediately return 0?',
      o: ['When nums has duplicates', 'When total < d or (total − d) is odd', 'When d is 0'],
      a: 1,
      why: 'Non-negative elements require total >= d and even parity for (total − d) / 2 to be an integer.',
    },
  ],
  want: '1',
  more: [[() => [[1, 1, 1, 1], 0], '6'], [() => [[1, 2, 3], 1], '0']],
  build: {
    in: () => [[5, 2, 6, 4], 3],
    lines: [
      [3, 'Reject impossible totals before building the table.', 'Check both total < d and odd (total - d).'],
      [8, 'Seed the empty subset at sum 0.', 'dp[0][0] = 1.'],
      [9, 'Fill the subset-count table row by row.', 'Walk items i = 1..n.'],
      [12, 'Sum skip and take ways.', 'Add dp[i - 1][s] and dp[i - 1][s - x].'],
      [13, 'Return the partition count.', 'Answer is dp[n][target].'],
    ],
    traps: [
      [12, 'dp[i][s] = dp[i - 1][s] + dp[i][s - x];', 'dp[i][s] = dp[i - 1][s] + dp[i][s - x]', 'Reading the current row i allows reusing the same element multiple times instead of once.'],
      [3, 'if (total < d) return 0;', 'if total < d:', 'Skipping the parity check lets odd (total - d) silently floor-divide and return false counts.'],
    ],
    view: { grid: ['dp'], hide: ['n', 'x'] },
  },
  run(t) {
    const nums = [5, 2, 6, 4], d = 3, total = 17, target = (total - d) / 2, n = nums.length;
    const dp = Array.from({ length: n + 1 }, () => Array(target + 1).fill(0));
    dp[0][0] = 1;
    const rows = ['∅', ...nums.map(String)], cols = Array.from({ length: target + 1 }, (_, i) => String(i));
    t('Reduce to subset sum', `total = ${total}, d = ${d} -> S2 target = (${total} − ${d}) / 2 = ${target}.`, 5, arr('nums', nums), vars({ total, d, target }));
    for (let i = 1; i <= n; i++) {
      const x = nums[i - 1], hi = {};
      for (let s = 0; s <= target; s++) {
        dp[i][s] = dp[i - 1][s] + (x <= s ? dp[i - 1][s - x] : 0);
        if (dp[i][s] > 0) hi[`${i},${s}`] = 'on';
      }
      t(`Process item ${x}`, `Update counts of subsets summing to 0..${target}.`, 12, arr('nums', nums, { ptr: { i: i - 1 }, hi: { [i - 1]: 'on' } }), grid('dp', dp, { rows, cols, hi }));
    }
    t('Done', `Only 1 partition ({5, 2} vs {6, 4}) achieves difference ${d}.`, 13, grid('dp', dp, { rows, cols, hi: { [`${n},${target}`]: 'ok' } }), vars({ answer: dp[n][target] }));
  },
});

// ── a157. Unbounded Knapsack (DP - 23) ────────────────────────────────────────
addExt({
  n: 'a157',
  slug: 'unbounded-knapsack-dp23',
  title: 'Unbounded Knapsack (DP - 23)',
  topic: TP,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/unbounded-knapsack',
  ask: 'You have n item types, each with weight wt[i], value val[i], and unlimited supply. Maximize value inside capacity cap.',
  input: 'wt = [2, 3, 4], val = [5, 11, 13], cap = 6',
  idea: 'Like 0/1 Knapsack, except when you take item i you stay on the SAME row i (dp[i][w − wt[i − 1]]) because you may pick that item again.',
  time: 'O(n · cap)',
  space: 'O(n · cap)',
  code: `
def unboundedKnapsack(wt, val, cap):
    n = len(wt)
    dp = [[0] * (cap + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        wi, vi = wt[i - 1], val[i - 1]
        for w in range(1, cap + 1):
            skip = dp[i - 1][w]
            take = vi + dp[i][w - wi] if wi <= w else 0
            dp[i][w] = max(skip, take)
    return dp[n][cap]`,
  cpp: C`
int unboundedKnapsack(vector<int>& wt, vector<int>& val, int cap) { //@1
    int n = wt.size(); //@2
    vector<vector<int>> dp(n + 1, vector<int>(cap + 1, 0)); //@3
    for (int i = 1; i <= n; i++) { //@4
        int wi = wt[i - 1], vi = val[i - 1]; //@5
        for (int w = 1; w <= cap; w++) { //@6
            int skip = dp[i - 1][w]; //@7
            int take = (wi <= w) ? vi + dp[i][w - wi] : 0; //@8
            dp[i][w] = max(skip, take); //@9
        } //@6
    } //@4
    return dp[n][cap]; //@10
}`,
  java: `
int unboundedKnapsack(int[] wt, int[] val, int cap) { //@1
    int n = wt.length; //@2
    int[][] dp = new int[n + 1][cap + 1]; //@3
    for (int i = 1; i <= n; i++) { //@4
        int wi = wt[i - 1], vi = val[i - 1]; //@5
        for (int w = 1; w <= cap; w++) { //@6
            int skip = dp[i - 1][w]; //@7
            int take = (wi <= w) ? vi + dp[i][w - wi] : 0; //@8
            dp[i][w] = Math.max(skip, take); //@9
        } //@6
    } //@4
    return dp[n][cap]; //@10
}`,
  cppTraps: [
    'int take = (wi <= w) ? vi + dp[i - 1][w - wi] : 0;',
    'dp[i][w] = min(skip, take);',
  ],
  easy: [
    [3, 'Build an (n + 1) × (cap + 1) table filled with zeros.'],
    [7, 'Skipping item i copies dp[i - 1][w] from the row above.'],
    [8, 'Taking item i adds vi to dp[i][w - wi] on the SAME row so it can repeat.'],
    [9, 'Store max(skip, take) and return dp[n][cap].'],
  ],
  quiz: [
    {
      at: 1,
      q: 'What single change turns 0/1 Knapsack into Unbounded Knapsack?',
      o: ['Sort by value first', 'Read dp[i][w − wi] instead of dp[i − 1][w − wi] when taking', 'Start w from cap down to 1'],
      a: 1,
      why: 'Staying on row i allows taking item i any number of times.',
    },
    {
      at: 3,
      q: 'How do we reach value 22 with cap = 6, wt = [2, 3, 4], val = [5, 11, 13]?',
      o: ['Take weight 2 three times (15)', 'Take weight 3 twice (22)', 'Take weight 2 and 4 (18)'],
      a: 1,
      why: 'Two copies of item (wt=3, val=11) fill capacity 6 for total value 22.',
    },
  ],
  want: '22',
  more: [[() => [[2, 4, 6], [5, 11, 13], 10], '27'], [() => [[3, 5], [10, 12], 2], '0']],
  build: {
    in: () => [[2, 3, 4], [5, 11, 13], 6],
    lines: [
      [3, 'Create zero-filled DP table of size (n + 1) × (cap + 1).', 'Row 0 and column 0 stay 0.'],
      [4, 'Consider each item type one row at a time.', 'Row i allows items 0..i-1.'],
      [8, 'Option 2: take this item type again.', 'Stay on row i: vi + dp[i][w - wi].'],
      [9, 'Store the better option.', 'Write max(skip, take) into dp[i][w].'],
      [10, 'Return max value at full capacity.', 'Answer is dp[n][cap].'],
    ],
    traps: [
      [8, 'int take = (wi <= w) ? vi + dp[i - 1][w - wi] : 0;', 'take = vi + dp[i - 1][w - wi] if wi <= w else 0', 'Reading row i - 1 allows each item only once (0/1 Knapsack), giving 18 instead of 22.'],
      [9, 'dp[i][w] = min(skip, take);', 'dp[i][w] = min(skip, take)', 'min() discards profitable items and keeps 0.'],
    ],
    view: { grid: ['dp'], hide: ['n', 'cap', 'wi', 'vi', 'skip', 'take'] },
  },
  run(t) {
    const wt = [2, 3, 4], val = [5, 11, 13], cap = 6, n = wt.length;
    const dp = Array.from({ length: n + 1 }, () => Array(cap + 1).fill(0));
    const rows = ['∅', 'w2/v5', 'w3/v11', 'w4/v13'], cols = Array.from({ length: cap + 1 }, (_, i) => String(i));
    t('Empty knapsack table', 'Every cell starts at 0. Taking item i reads SAME row `dp[i][w − wi]` to allow repeats.', 3, arr('wt', wt), arr('val', val), grid('dp', dp, { rows, cols }));
    for (let i = 1; i <= n; i++) {
      const wi = wt[i - 1], vi = val[i - 1], hi = {};
      for (let w = 1; w <= cap; w++) {
        const skip = dp[i - 1][w], take = wi <= w ? vi + dp[i][w - wi] : 0;
        dp[i][w] = Math.max(skip, take);
        if (take > skip) hi[`${i},${w}`] = 'ok';
      }
      t(`Item ${i - 1} (wt=${wi}, val=${vi})`, `Cells in green improved by taking weight ${wi} (possibly repeatedly!).`, 9, arr('wt', wt, { ptr: { i: i - 1 }, hi: { [i - 1]: 'on' } }), grid('dp', dp, { rows, cols, hi }));
    }
    t('Maximum value', `With unlimited supply, capacity ${cap} achieves value ${dp[n][cap]}.`, 10, grid('dp', dp, { rows, cols, hi: { [`${n},${cap}`]: 'ok' } }), vars({ answer: dp[n][cap] }));
  },
});

// ── a158. Rod Cutting Problem | (DP - 24) ─────────────────────────────────────
addExt({
  n: 'a158',
  slug: 'rod-cutting-dp24',
  title: 'Rod Cutting Problem | (DP - 24)',
  topic: TP,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/minimum-cost-to-connect-sticks',
  ask: 'A rod of length n can be cut into integer pieces. Piece length k sells for prices[k − 1]. Maximize total revenue.',
  input: 'prices = [2, 5, 7, 8, 10]',
  idea: 'This is Unbounded Knapsack in disguise: capacity is rod length n, piece sizes are 1..n. dp[L] tries every first cut k from 1 to L and takes max(prices[k − 1] + dp[L − k]).',
  time: 'O(n²)',
  space: 'O(n)',
  code: `
def rodCutting(prices):
    n = len(prices)
    dp = [0] * (n + 1)
    for length in range(1, n + 1):
        best = 0
        for cut in range(1, length + 1):
            best = max(best, prices[cut - 1] + dp[length - cut])
        dp[length] = best
    return dp[n]`,
  cpp: C`
int rodCutting(vector<int>& prices) { //@1
    int n = prices.size(); //@2
    vector<int> dp(n + 1, 0); //@3
    for (int length = 1; length <= n; length++) { //@4
        int best = 0; //@5
        for (int cut = 1; cut <= length; cut++) { //@6
            best = max(best, prices[cut - 1] + dp[length - cut]); //@7
        } //@6
        dp[length] = best; //@8
    } //@4
    return dp[n]; //@9
}`,
  java: `
int rodCutting(int[] prices) { //@1
    int n = prices.length; //@2
    int[] dp = new int[n + 1]; //@3
    for (int length = 1; length <= n; length++) { //@4
        int best = 0; //@5
        for (int cut = 1; cut <= length; cut++) { //@6
            best = Math.max(best, prices[cut - 1] + dp[length - cut]); //@7
        } //@6
        dp[length] = best; //@8
    } //@4
    return dp[n]; //@9
}`,
  cppTraps: [
    'best = max(best, prices[cut - 1]);',
    'return prices[n - 1];',
  ],
  easy: [
    [3, 'A rod of length 0 yields revenue 0, so start dp[0] = 0.'],
    [6, 'For each rod length, try every possible first piece size cut = 1..length.'],
    [7, 'Add that piece’s price to the optimal revenue of the remaining length - cut.'],
    [9, 'Return dp[n].'],
  ],
  quiz: [
    {
      at: 1,
      q: 'Which classic DP pattern is Rod Cutting identical to?',
      o: ['Longest Common Subsequence', 'Unbounded Knapsack', 'Matrix Chain Multiplication'],
      a: 1,
      why: 'Each piece length can be cut as many times as needed to fill total length n.',
    },
    {
      at: 4,
      q: 'For prices = [2, 5, 7, 8, 10], what is the best way to cut length 4?',
      o: ['One piece of 4 (8)', 'Two pieces of 2 (10)', 'Four pieces of 1 (8)'],
      a: 1,
      why: 'prices[1] + dp[2] = 5 + 5 = 10 beats leaving it uncut (8).',
    },
  ],
  want: '12',
  more: [[() => [[1, 5, 8, 9]], '10'], [() => [[3, 5, 8]], '9']],
  build: {
    in: () => [[2, 5, 7, 8, 10]],
    lines: [
      [3, 'Allocate dp[0..n] with dp[0] = 0.', 'Zero-length rod has zero revenue.'],
      [4, 'Solve every rod length from 1 to n.', 'Build shorter optimal rods before longer ones.'],
      [6, 'Try every first cut size from 1 to length.', 'Include cutting the whole rod uncut (cut == length).'],
      [7, 'Score this cut plus optimal remainder.', 'Take max with prices[cut - 1] + dp[length - cut].'],
      [8, 'Save the best revenue for this length.', 'Commit best into dp[length].'],
      [9, 'Return the best revenue for length n.', 'Answer is dp[n].'],
    ],
    traps: [
      [7, 'best = max(best, prices[cut - 1]);', 'best = max(best, prices[cut - 1])', 'Dropping dp[length - cut] ignores the revenue from selling the leftover rod.'],
      [9, 'return prices[n - 1];', 'return prices[n - 1]', 'Returning the uncut price ignores all profitable cuts.'],
    ],
    view: { bars: ['dp', 'prices'], hide: ['n', 'best'] },
  },
  run(t) {
    const prices = [2, 5, 7, 8, 10], n = prices.length, dp = Array(n + 1).fill(0);
    t('Seed dp[0] = 0', 'For each length L, try cutting off a piece of size k (1..L) and reuse `dp[L − k]`.', 3, arr('prices', prices), arr('dp', dp, { bars: true, hi: { 0: 'ok' } }));
    for (let len = 1; len <= n; len++) {
      let best = 0, bestCut = 1;
      for (let cut = 1; cut <= len; cut++) {
        const cand = prices[cut - 1] + dp[len - cut];
        if (cand > best) { best = cand; bestCut = cut; }
      }
      dp[len] = best;
      t(`Length ${len}`, `Best first cut k=${bestCut}: prices[${bestCut - 1}] (${prices[bestCut - 1]}) + dp[${len - bestCut}] (${dp[len - bestCut]}) = ${best}.`, 8, arr('prices', prices, { ptr: { cut: bestCut - 1 }, hi: { [bestCut - 1]: 'on' } }), arr('dp', dp, { bars: true, ptr: { len }, hi: { [len - bestCut]: 'on', [len]: 'ok' } }));
    }
    t('Best revenue', `Maximum revenue for rod of length ${n} is ${dp[n]}.`, 9, arr('dp', dp, { bars: true, hi: { [n]: 'ok' } }), vars({ answer: dp[n] }));
  },
});

// ── a159. Print Longest Common Subsequence | (DP - 26) ────────────────────────
addExt({
  n: 'a159',
  slug: 'print-longest-common-subsequence-dp26',
  title: 'Print Longest Common Subsequence | (DP - 26)',
  topic: TP,
  diff: 'Hard',
  url: 'https://takeuforward.org/practice/dsa/longest-common-subsequence',
  ask: 'Given two strings s1 and s2, build the LCS DP table and backtrack through it to return one actual Longest Common Subsequence string.',
  input: 's1 = "abcde", s2 = "bdgek"',
  idea: 'Fill the standard (m + 1) × (n + 1) LCS length table, then walk backward from (m, n): if chars match, prepend the char and go diagonal; otherwise step toward the larger neighbor.',
  time: 'O(m · n)',
  space: 'O(m · n)',
  code: `
def printLCS(s1, s2):
    m, n = len(s1), len(s2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i - 1] == s2[j - 1]:
                dp[i][j] = 1 + dp[i - 1][j - 1]
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    res = ""
    i, j = m, n
    while i > 0 and j > 0:
        if s1[i - 1] == s2[j - 1]:
            res = s1[i - 1] + res
            i -= 1
            j -= 1
        elif dp[i - 1][j] >= dp[i][j - 1]:
            i -= 1
        else:
            j -= 1
    return res`,
  cpp: C`
string printLCS(string s1, string s2) { //@1
    int m = s1.size(), n = s2.size(); //@2
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0)); //@3
    for (int i = 1; i <= m; i++) { //@4
        for (int j = 1; j <= n; j++) { //@5
            if (s1[i - 1] == s2[j - 1]) dp[i][j] = 1 + dp[i - 1][j - 1]; //@6,7
            else dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]); //@8,9
        } //@5
    } //@4
    string res = ""; //@10
    int i = m, j = n; //@11
    while (i > 0 && j > 0) { //@12
        if (s1[i - 1] == s2[j - 1]) { //@13
            res = s1[i - 1] + res; //@14
            i--; j--; //@15,16
        } else if (dp[i - 1][j] >= dp[i][j - 1]) { //@17
            i--; //@18
        } else { //@19
            j--; //@20
        } //@13
    } //@12
    return res; //@21
}`,
  java: `
String printLCS(String s1, String s2) { //@1
    int m = s1.length(), n = s2.length(); //@2
    int[][] dp = new int[m + 1][n + 1]; //@3
    for (int i = 1; i <= m; i++) { //@4
        for (int j = 1; j <= n; j++) { //@5
            if (s1.charAt(i - 1) == s2.charAt(j - 1)) dp[i][j] = 1 + dp[i - 1][j - 1]; //@6,7
            else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]); //@8,9
        } //@5
    } //@4
    String res = ""; //@10
    int i = m, j = n; //@11
    while (i > 0 && j > 0) { //@12
        if (s1.charAt(i - 1) == s2.charAt(j - 1)) { //@13
            res = s1.charAt(i - 1) + res; //@14
            i--; j--; //@15,16
        } else if (dp[i - 1][j] >= dp[i][j - 1]) { //@17
            i--; //@18
        } else { //@19
            j--; //@20
        } //@13
    } //@12
    return res; //@21
}`,
  cppTraps: [
    'res = res + s1[i - 1];',
    'else if (dp[i - 1][j] < dp[i][j - 1]) {',
  ],
  easy: [
    [7, 'Build the LCS table: matching chars add 1 diagonally.'],
    [9, 'Mismatched chars carry the max of top or left.'],
    [14, 'Backtrack from (m, n): when chars match, prepend the char and step diagonally up-left.'],
    [18, 'On a mismatch, move toward whichever neighbor (up or left) holds the larger value.'],
  ],
  quiz: [
    {
      at: 2,
      q: 'Why must matched characters be prepended while backtracking from (m, n)?',
      o: ['Strings are immutable', 'Backtracking discovers the LCS from last character to first', 'It avoids duplicates'],
      a: 1,
      why: 'Walking from (m, n) to (0, 0) visits matching characters in reverse order.',
    },
    {
      at: 4,
      q: 'On a mismatch at (i, j) during backtracking, which way do we move?',
      o: ['Always diagonally', 'Toward the larger of dp[i−1][j] and dp[i][j−1]', 'Always left'],
      a: 1,
      why: 'Moving to the larger neighbor preserves the optimal LCS length computed earlier.',
    },
  ],
  want: '"bde"',
  more: [[() => ['ace', 'abcde'], '"ace"'], [() => ['ab', 'cd'], '""']],
  build: {
    in: () => ['abcde', 'bdgek'],
    lines: [
      [3, 'Allocate the (m + 1) × (n + 1) LCS table.', 'Row 0 and column 0 stay 0.'],
      [7, 'On a match, extend the diagonal subproblem.', 'dp[i][j] = 1 + dp[i - 1][j - 1].'],
      [9, 'On a mismatch, inherit the larger neighbor.', 'dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]).'],
      [14, 'Prepend matched char while backtracking.', 'Backtracking visits chars from back to front.'],
      [17, 'When mismatched, choose the neighbor with higher LCS.', 'Go up when dp[i - 1][j] >= dp[i][j - 1].'],
      [21, 'Return the reconstructed LCS string.', 'res holds the forward subsequence.'],
    ],
    traps: [
      [14, 'res = res + s1[i - 1];', 'res = res + s1[i - 1]', 'Appending instead of prepending returns the LCS backwards ("edb").'],
      [17, 'else if (dp[i - 1][j] < dp[i][j - 1]) {', 'elif dp[i - 1][j] < dp[i][j - 1]:', 'Stepping toward the smaller neighbor throws away matching characters.'],
    ],
    view: { grid: ['dp'], words: ['s1', 's2'], hide: ['m', 'n'] },
  },
  run(t) {
    const s1 = 'abcde', s2 = 'bdgek', m = s1.length, n = s2.length;
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    const rows = ['∅', ...s1], cols = ['∅', ...s2];
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
      dp[i][j] = s1[i - 1] === s2[j - 1] ? 1 + dp[i - 1][j - 1] : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
    t('LCS table built', `Filled ${m}×${n} table. Bottom-right says LCS length is ${dp[m][n]}. Now backtrack!`, 9, grid('dp', dp, { rows, cols, hi: { [`${m},${n}`]: 'on' } }));
    let i = m, j = n, res = '';
    const path = {};
    while (i > 0 && j > 0) {
      if (s1[i - 1] === s2[j - 1]) {
        path[`${i},${j}`] = 'ok';
        res = s1[i - 1] + res;
        t(`Match '${s1[i - 1]}'`, `(${i},${j}): prepend '${s1[i - 1]}' -> res = "${res}", step diagonally.`, 14, grid('dp', dp, { rows, cols, hi: { ...path } }), vars({ i, j, res: `"${res}"` }));
        i--; j--;
      } else if (dp[i - 1][j] >= dp[i][j - 1]) {
        path[`${i},${j}`] = 'on';
        t(`Move up from (${i},${j})`, `dp[${i - 1}][${j}] (${dp[i - 1][j]}) >= dp[${i}][${j - 1}] (${dp[i][j - 1]}).`, 18, grid('dp', dp, { rows, cols, hi: { ...path } }), vars({ i, j, res: `"${res}"` }));
        i--;
      } else {
        path[`${i},${j}`] = 'on';
        t(`Move left from (${i},${j})`, `dp[${i}][${j - 1}] (${dp[i][j - 1]}) > dp[${i - 1}][${j}] (${dp[i - 1][j]}).`, 20, grid('dp', dp, { rows, cols, hi: { ...path } }), vars({ i, j, res: `"${res}"` }));
        j--;
      }
    }
    t('LCS reconstructed', `Longest common subsequence is "${res}".`, 21, grid('dp', dp, { rows, cols, hi: path }), vars({ answer: `"${res}"` }));
  },
});

// ── a160. Longest Common Substring | (DP - 27) ────────────────────────────────
addExt({
  n: 'a160',
  slug: 'longest-common-substring-dp27',
  title: 'Longest Common Substring | (DP - 27)',
  topic: TP,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/longest-common-substring',
  ask: 'Find the length of the longest contiguous substring shared by strings s1 and s2.',
  input: 's1 = "abcd", s2 = "xbcy"',
  idea: 'Because substrings must be contiguous, dp[i][j] resets to 0 on a mismatch! On a match it extends dp[i − 1][j − 1] + 1. Track the global maximum across the whole table.',
  time: 'O(m · n)',
  space: 'O(m · n)',
  code: `
def longestCommonSubstring(s1, s2):
    m, n = len(s1), len(s2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    best = 0
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i - 1] == s2[j - 1]:
                dp[i][j] = 1 + dp[i - 1][j - 1]
                best = max(best, dp[i][j])
    return best`,
  cpp: C`
int longestCommonSubstring(string s1, string s2) { //@1
    int m = s1.size(), n = s2.size(); //@2
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0)); //@3
    int best = 0; //@4
    for (int i = 1; i <= m; i++) { //@5
        for (int j = 1; j <= n; j++) { //@6
            if (s1[i - 1] == s2[j - 1]) { //@7
                dp[i][j] = 1 + dp[i - 1][j - 1]; //@8
                best = max(best, dp[i][j]); //@9
            } //@7
        } //@6
    } //@5
    return best; //@10
}`,
  java: `
int longestCommonSubstring(String s1, String s2) { //@1
    int m = s1.length(), n = s2.length(); //@2
    int[][] dp = new int[m + 1][n + 1]; //@3
    int best = 0; //@4
    for (int i = 1; i <= m; i++) { //@5
        for (int j = 1; j <= n; j++) { //@6
            if (s1.charAt(i - 1) == s2.charAt(j - 1)) { //@7
                dp[i][j] = 1 + dp[i - 1][j - 1]; //@8
                best = Math.max(best, dp[i][j]); //@9
            } //@7
        } //@6
    } //@5
    return best; //@10
}`,
  cppTraps: [
    'dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);',
    'return dp[m][n];',
  ],
  easy: [
    [3, 'Start with an (m + 1) × (n + 1) table filled with zeros.'],
    [8, 'When chars match, extend the contiguous diagonal streak by 1.'],
    [9, 'Update best whenever a longer streak appears — mismatches stay 0.'],
    [10, 'Return best (not dp[m][n]).'],
  ],
  quiz: [
    {
      at: 1,
      q: 'How does Longest Common Substring differ from LCS?',
      o: ['It allows gaps', 'Mismatches stay 0 because substrings must be contiguous', 'It uses O(1) space only'],
      a: 1,
      why: 'A mismatch breaks the contiguous streak, so dp[i][j] must reset to 0.',
    },
    {
      at: 3,
      q: 'Why return best instead of dp[m][n]?',
      o: ['The longest match can end anywhere inside the table', 'dp[m][n] is always 0', 'best is one bigger'],
      a: 0,
      why: 'If the last characters do not match, dp[m][n] is 0 even when an interior substring exists.',
    },
  ],
  want: '2',
  more: [[() => ['abcdf', 'bcdef'], '3'], [() => ['aaa', 'bbb'], '0']],
  build: {
    in: () => ['abcd', 'xbcy'],
    lines: [
      [3, 'Allocate zero-filled DP grid.', 'Mismatches stay 0 automatically.'],
      [7, 'Check whether current characters match.', 'Only matches extend a substring.'],
      [8, 'Extend the diagonal streak by 1.', 'dp[i][j] = 1 + dp[i - 1][j - 1].'],
      [9, 'Record the best streak seen anywhere.', 'Update best = max(best, dp[i][j]).'],
      [10, 'Return the global best length.', 'Do not return dp[m][n].'],
    ],
    traps: [
      [8, 'dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);', 'dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])', 'Carrying neighbors turns this into subsequence matching (non-contiguous), failing on "abcdf" vs "bcdef" and others.'],
      [10, 'return dp[m][n];', 'return dp[m][n]', 'For "abcd" and "xbcy", d != y so dp[m][n] = 0 instead of 2 ("bc").'],
    ],
    view: { grid: ['dp'], words: ['s1', 's2'], hide: ['m', 'n'] },
  },
  run(t) {
    const s1 = 'abcd', s2 = 'xbcy', m = s1.length, n = s2.length;
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    const rows = ['∅', ...s1], cols = ['∅', ...s2];
    let best = 0, bestCell = '0,0';
    t('Initialize table', 'Mismatches stay 0 so only contiguous diagonal streaks grow.', 4, grid('dp', dp, { rows, cols }), vars({ best }));
    for (let i = 1; i <= m; i++) {
      const hi = {};
      for (let j = 1; j <= n; j++) {
        if (s1[i - 1] === s2[j - 1]) {
          dp[i][j] = 1 + dp[i - 1][j - 1];
          hi[`${i},${j}`] = 'ok';
          if (dp[i][j] > best) { best = dp[i][j]; bestCell = `${i},${j}`; }
        }
      }
      t(`Row ${i} ('${s1[i - 1]}')`, `Diagonal streaks updated; best substring so far has length ${best}.`, 9, grid('dp', dp, { rows, cols, hi }), vars({ best }));
    }
    t('Finished', `Longest common substring is "bc" with length ${best} (notice dp[4][4] is 0!).`, 10, grid('dp', dp, { rows, cols, hi: { [bestCell]: 'ok', '4,4': 'bad' } }), vars({ answer: best }));
  },
});

// ── a161. Printing Longest Increasing Subsequence|(DP-42) ─────────────────────
addExt({
  n: 'a161',
  slug: 'print-lis-dp42',
  title: 'Printing Longest Increasing Subsequence|(DP-42)',
  topic: TP,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/print-longest-increasing-subsequence',
  ask: 'Return one Longest Strictly Increasing Subsequence from nums by tracking parent pointers alongside the LIS DP array.',
  input: 'nums = [5, 4, 11, 1, 16, 8]',
  idea: 'Maintain dp[i] (LIS length ending at i) and prev[i] (previous index in that LIS, initialized to i). Whenever nums[j] < nums[i] improves dp[i], save prev[i] = j. Follow prev from the best index and reverse.',
  time: 'O(n²)',
  space: 'O(n)',
  code: `
def printLIS(nums):
    n = len(nums)
    dp = [1] * n
    prev = list(range(n))
    best = 0
    for i in range(n):
        for j in range(i):
            if nums[j] < nums[i] and dp[j] + 1 > dp[i]:
                dp[i] = dp[j] + 1
                prev[i] = j
        if dp[i] > dp[best]:
            best = i
    res = []
    cur = best
    while prev[cur] != cur:
        res.append(nums[cur])
        cur = prev[cur]
    res.append(nums[cur])
    res.reverse()
    return res`,
  cpp: C`
vector<int> printLIS(vector<int>& nums) { //@1
    int n = nums.size(); //@2
    vector<int> dp(n, 1), prev(n); //@3,4
    for (int i = 0; i < n; i++) prev[i] = i; //@4
    int best = 0; //@5
    for (int i = 0; i < n; i++) { //@6
        for (int j = 0; j < i; j++) { //@7
            if (nums[j] < nums[i] && dp[j] + 1 > dp[i]) { //@8
                dp[i] = dp[j] + 1; //@9
                prev[i] = j; //@10
            } //@8
        } //@7
        if (dp[i] > dp[best]) best = i; //@11,12
    } //@6
    vector<int> res; //@13
    int cur = best; //@14
    while (prev[cur] != cur) { //@15
        res.push_back(nums[cur]); //@16
        cur = prev[cur]; //@17
    } //@15
    res.push_back(nums[cur]); //@18
    reverse(res.begin(), res.end()); //@19
    return res; //@20
}`,
  java: `
int[] printLIS(int[] nums) { //@1
    int n = nums.length; //@2
    int[] dp = new int[n], prev = new int[n]; //@3,4
    for (int i = 0; i < n; i++) prev[i] = i; //@4
    int best = 0; //@5
    for (int i = 0; i < n; i++) { //@6
        for (int j = 0; j < i; j++) { //@7
            if (nums[j] < nums[i] && dp[j] + 1 > dp[i]) { //@8
                dp[i] = dp[j] + 1; //@9
                prev[i] = j; //@10
            } //@8
        } //@7
        if (dp[i] > dp[best]) best = i; //@11,12
    } //@6
    List<Integer> res = new ArrayList<>(); //@13
    int cur = best; //@14
    while (prev[cur] != cur) { //@15
        res.add(nums[cur]); //@16
        cur = prev[cur]; //@17
    } //@15
    res.add(nums[cur]); //@18
    Collections.reverse(res); //@19
    return res.stream().mapToInt(Integer::intValue).toArray(); //@20
}`,
  cppTraps: [
    'if (nums[j] <= nums[i] && dp[j] + 1 > dp[i]) {',
    'return res;',
  ],
  easy: [
    [4, 'Every element starts with LIS length 1 and points to itself in prev.'],
    [10, 'When nums[j] < nums[i] extends a longer sequence, update both dp[i] and prev[i] = j.'],
    [17, 'Starting from best, follow prev[cur] until reaching a self-loop root.'],
    [19, 'Reverse res because backtracking collects elements back to front.'],
  ],
  quiz: [
    {
      at: 1,
      q: 'What does prev[i] = i signify?',
      o: ['Index i is skipped', 'Index i starts an increasing subsequence', 'There is a cycle'],
      a: 1,
      why: 'The backtrack loop stops cleanly when prev[cur] == cur, meaning cur is the first element.',
    },
    {
      at: 5,
      q: 'Why must res be reversed before returning?',
      o: ['To sort it', 'Because parent pointers walk from the largest element back to the smallest', 'To remove duplicates'],
      a: 1,
      why: 'Backtracking gathers [16, 11, 5], which reverses to [5, 11, 16].',
    },
  ],
  want: '[5, 11, 16]',
  more: [[() => [[2, 2, 3]], '[2, 3]'], [() => [[10, 2, 5, 3, 7]], '[2, 5, 7]']],
  build: {
    in: () => [[5, 4, 11, 1, 16, 8]],
    lines: [
      [4, 'Initialize parent pointer prev[i] = i for each index.', 'Self-pointers mark starts of subsequences.'],
      [8, 'Only extend strictly increasing sequences that improve dp[i].', 'Check nums[j] < nums[i] and dp[j] + 1 > dp[i].'],
      [10, 'Save j as the predecessor of i.', 'prev[i] = j records the winning link.'],
      [12, 'Track the index ending the longest LIS.', 'Update best when dp[i] > dp[best].'],
      [17, 'Step backward along parent pointers.', 'cur = prev[cur] climbs back to the start.'],
      [19, 'Reverse collected elements into forward order.', 'res.reverse() restores left-to-right order.'],
    ],
    traps: [
      [8, 'if (nums[j] <= nums[i] && dp[j] + 1 > dp[i]) {', 'if nums[j] <= nums[i] and dp[j] + 1 > dp[i]:', 'Using <= allows equal duplicates like [2, 2, 3] instead of strictly increasing [2, 3].'],
      [19, 'return res;', 'pass', 'Skipping reverse() returns the subsequence backwards ([16, 11, 5]).'],
    ],
    view: { bars: ['nums'], hide: ['n', 'best', 'cur'] },
  },
  run(t) {
    const nums = [5, 4, 11, 1, 16, 8], n = nums.length;
    const dp = Array(n).fill(1), prev = Array.from({ length: n }, (_, i) => i);
    let best = 0;
    t('Seed dp and prev', 'Each element starts as a length-1 LIS pointing to itself (`prev[i] = i`).', 4, arr('nums', nums, { bars: true }), arr('dp', dp), arr('prev', prev));
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < i; j++) {
        if (nums[j] < nums[i] && dp[j] + 1 > dp[i]) { dp[i] = dp[j] + 1; prev[i] = j; }
      }
      if (dp[i] > dp[best]) best = i;
      t(`Index ${i} (val=${nums[i]})`, `dp[${i}] = ${dp[i]}, prev[${i}] = ${prev[i]}. Best end so far: index ${best}.`, 10, arr('nums', nums, { bars: true, ptr: { i }, hi: { [i]: 'ok', ...(prev[i] !== i ? { [prev[i]]: 'on' } : {}) } }), arr('dp', dp, { ptr: { i }, hi: { [best]: 'ok' } }), arr('prev', prev, { hi: { [i]: 'on' } }));
    }
    const res = [], hi = {};
    let cur = best;
    while (prev[cur] !== cur) { hi[cur] = 'ok'; res.push(nums[cur]); cur = prev[cur]; }
    hi[cur] = 'ok'; res.push(nums[cur]); res.reverse();
    t('Backtrack & reverse', `Follow prev from ${best}: [${res.join(', ')}].`, 19, arr('nums', nums, { bars: true, hi }), vars({ answer: `[${res.join(', ')}]` }));
  },
});

// ── a162. Longest Increasing Subsequence |(DP-43) ─────────────────────────────
addExt({
  n: 'a162',
  slug: 'lis-binary-search-dp43',
  title: 'Longest Increasing Subsequence |(DP-43)',
  topic: TP,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/longest-increasing-subsequence',
  ask: 'Compute the length of the Longest Strictly Increasing Subsequence in O(n log n) time using binary search.',
  input: 'nums = [1, 7, 8, 4, 5, 6]',
  idea: 'Maintain a sorted list tails where tails[k] is the smallest possible ending value of any increasing subsequence of length k + 1. For each x, binary search (lower_bound) its position: append if at the end, else overwrite.',
  time: 'O(n log n)',
  space: 'O(n)',
  code: `
def lengthOfLIS(nums):
    tails = []
    for x in nums:
        pos = bisect_left(tails, x)
        if pos == len(tails):
            tails.append(x)
        else:
            tails[pos] = x
    return len(tails)`,
  cpp: C`
int lengthOfLIS(vector<int>& nums) { //@1
    vector<int> tails; //@2
    for (int x : nums) { //@3
        int pos = lower_bound(tails.begin(), tails.end(), x) - tails.begin(); //@4
        if (pos == (int)tails.size()) { //@5
            tails.push_back(x); //@6
        } else { //@7
            tails[pos] = x; //@8
        } //@5
    } //@3
    return tails.size(); //@9
}`,
  java: `
int lengthOfLIS(int[] nums) { //@1
    List<Integer> tails = new ArrayList<>(); //@2
    for (int x : nums) { //@3
        int pos = Collections.binarySearch(tails, x); //@4
        if (pos < 0) pos = -(pos + 1); //@4
        if (pos == tails.size()) { //@5
            tails.add(x); //@6
        } else { //@7
            tails.set(pos, x); //@8
        } //@5
    } //@3
    return tails.size(); //@9
}`,
  cppTraps: [
    'int pos = upper_bound(tails.begin(), tails.end(), x) - tails.begin();',
    'tails.push_back(x);',
  ],
  easy: [
    [2, 'Keep tails sorted: tails[k] holds the smallest tail of a length-(k+1) IS.'],
    [4, 'Use lower_bound (bisect_left) to find the first element >= x.'],
    [6, 'If x beats all tails, extend tails by appending x.'],
    [8, 'Otherwise replace tails[pos] with the smaller value x.'],
  ],
  quiz: [
    {
      at: 2,
      q: 'Does tails always contain the actual LIS elements?',
      o: ['Yes, always', 'No, only its length is guaranteed to equal the LIS length', 'Only when sorted'],
      a: 1,
      why: 'Overwriting an earlier tail keeps the length valid and lowers future thresholds, even if order changes.',
    },
    {
      at: 4,
      q: 'Why must we use lower_bound instead of upper_bound?',
      o: ['upper_bound is slower', 'For strict increasing, equal x must replace itself instead of appending', 'lower_bound works on unsorted lists'],
      a: 1,
      why: 'On [2, 2, 2], upper_bound appends duplicates and wrongly returns length 3 instead of 1.',
    },
  ],
  want: '4',
  more: [[() => [[2, 2, 2]], '1'], [() => [[10, 9, 2, 5, 3, 7, 101, 18]], '4']],
  build: {
    in: () => [[1, 7, 8, 4, 5, 6]],
    lines: [
      [2, 'Create empty tails list.', 'Holds smallest end value for each length.'],
      [3, 'Scan each number in nums.', 'Process left to right.'],
      [4, 'Find first tail >= x via bisect_left.', 'Strict increasing requires >= (lower_bound).'],
      [6, 'If x exceeds all tails, grow the LIS length.', 'Append x to tails.'],
      [8, 'Otherwise shrink tails[pos] to x.', 'Makes future extensions easier without changing length.'],
      [9, 'Return the final LIS length.', 'Length of tails equals the answer.'],
    ],
    traps: [
      [4, 'int pos = upper_bound(tails.begin(), tails.end(), x) - tails.begin();', 'pos = bisect_right(tails, x)', 'upper_bound places equal elements to the right, allowing duplicates like [2, 2, 2] to grow tails to length 3.'],
      [8, 'tails.push_back(x);', 'tails.append(x)', 'Appending instead of overwriting destroys the optimal tails invariant and returns n.'],
    ],
    view: { bars: ['tails'], hide: ['pos'] },
  },
  run(t) {
    const nums = [1, 7, 8, 4, 5, 6], tails = [];
    const bsLeft = (a, x) => { let l = 0, r = a.length; while (l < r) { const m = (l + r) >> 1; if (a[m] < x) l = m + 1; else r = m; } return l; };
    t('Start with empty tails', 'For each x, find the first tail >= x. Append to extend, or overwrite to keep tails small.', 2, arr('nums', nums), arr('tails', []));
    for (let i = 0; i < nums.length; i++) {
      const x = nums[i], pos = bsLeft(tails, x);
      let msg;
      if (pos === tails.length) { tails.push(x); msg = `${x} extends tails -> append at index ${pos}.`; }
      else { msg = `Replace tails[${pos}] (${tails[pos]}) with smaller ${x}.`; tails[pos] = x; }
      t(`See x = ${x}`, msg, pos === tails.length - 1 ? 6 : 8, arr('nums', nums, { ptr: { i }, hi: { [i]: 'on' } }), arr('tails', tails, { bars: true, ptr: { pos }, hi: { [pos]: 'ok' } }));
    }
    t('Final LIS length', `len(tails) = ${tails.length} in O(n log n) time.`, 9, arr('tails', tails, { bars: true, hi: { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'ok' } }), vars({ answer: tails.length }));
  },
});

// ── a163. Longest Bitonic Subsequence |(DP-46) ────────────────────────────────
addExt({
  n: 'a163',
  slug: 'longest-bitonic-subsequence-dp46',
  title: 'Longest Bitonic Subsequence |(DP-46)',
  topic: TP,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/longest-bitonic-subsequence',
  ask: 'A bitonic subsequence strictly increases and then strictly decreases (either part may be empty). Find the maximum length.',
  input: 'nums = [1, 11, 2, 10, 4, 1]',
  idea: 'Compute LIS ending at each index i (inc[i]) from left to right, and LDS starting at i (dec[i]) from right to left. Treating index i as the peak gives length inc[i] + dec[i] − 1.',
  time: 'O(n²)',
  space: 'O(n)',
  code: `
def longestBitonic(nums):
    n = len(nums)
    inc = [1] * n
    dec = [1] * n
    for i in range(n):
        for j in range(i):
            if nums[j] < nums[i]:
                inc[i] = max(inc[i], inc[j] + 1)
    for i in range(n - 1, -1, -1):
        for j in range(n - 1, i, -1):
            if nums[j] < nums[i]:
                dec[i] = max(dec[i], dec[j] + 1)
    return max(inc[i] + dec[i] - 1 for i in range(n))`,
  cpp: C`
int longestBitonic(vector<int>& nums) { //@1
    int n = nums.size(); //@2
    vector<int> inc(n, 1), dec(n, 1); //@3,4
    for (int i = 0; i < n; i++) { //@5
        for (int j = 0; j < i; j++) { //@6
            if (nums[j] < nums[i]) inc[i] = max(inc[i], inc[j] + 1); //@7,8
        } //@6
    } //@5
    for (int i = n - 1; i >= 0; i--) { //@9
        for (int j = n - 1; j > i; j--) { //@10
            if (nums[j] < nums[i]) dec[i] = max(dec[i], dec[j] + 1); //@11,12
        } //@10
    } //@9
    int best = 0; //@13
    for (int i = 0; i < n; i++) best = max(best, inc[i] + dec[i] - 1); //@13
    return best; //@13
}`,
  java: `
int longestBitonic(int[] nums) { //@1
    int n = nums.length; //@2
    int[] inc = new int[n], dec = new int[n]; //@3,4
    Arrays.fill(inc, 1); //@3
    Arrays.fill(dec, 1); //@4
    for (int i = 0; i < n; i++) { //@5
        for (int j = 0; j < i; j++) { //@6
            if (nums[j] < nums[i]) inc[i] = Math.max(inc[i], inc[j] + 1); //@7,8
        } //@6
    } //@5
    for (int i = n - 1; i >= 0; i--) { //@9
        for (int j = n - 1; j > i; j--) { //@10
            if (nums[j] < nums[i]) dec[i] = Math.max(dec[i], dec[j] + 1); //@11,12
        } //@10
    } //@9
    int best = 0; //@13
    for (int i = 0; i < n; i++) best = Math.max(best, inc[i] + dec[i] - 1); //@13
    return best; //@13
}`,
  cppTraps: [
    'if (nums[j] > nums[i]) dec[i] = max(dec[i], dec[j] + 1);',
    'for (int i = 0; i < n; i++) best = max(best, inc[i] + dec[i]);',
  ],
  easy: [
    [8, 'Compute inc[i]: longest strictly increasing subsequence ending at i.'],
    [12, 'Compute dec[i] right-to-left: longest strictly decreasing subsequence starting at i.'],
    [13, 'Subtract 1 from inc[i] + dec[i] so the peak element is not counted twice.'],
  ],
  quiz: [
    {
      at: 1,
      q: 'Why subtract 1 in inc[i] + dec[i] − 1?',
      o: ['To exclude the first element', 'Because the peak element i is counted in both inc[i] and dec[i]', 'Arrays are 0-indexed'],
      a: 1,
      why: 'Both subsequences include nums[i], so subtracting 1 removes the duplicate peak.',
    },
    {
      at: 3,
      q: 'What is the peak value for [1, 11, 2, 10, 4, 1] achieving length 5?',
      o: ['11 or 10', '4', '2'],
      a: 0,
      why: 'Both [1, 11, 10, 4, 1] (peak 11) and [1, 2, 10, 4, 1] (peak 10) have length 5.',
    },
  ],
  want: '5',
  more: [[() => [[1, 4, 6, 3, 2]], '5'], [() => [[1, 2, 3, 4]], '4']],
  build: {
    in: () => [[1, 11, 2, 10, 4, 1]],
    lines: [
      [3, 'Initialize inc with 1s for every index.', 'Each element is an increasing sequence of length 1.'],
      [8, 'Extend increasing sequences ending at i.', 'inc[i] = max(inc[i], inc[j] + 1) when nums[j] < nums[i].'],
      [12, 'Extend decreasing sequences starting at i (scanning right-to-left).', 'dec[i] = max(dec[i], dec[j] + 1) when nums[j] < nums[i].'],
      [13, 'Combine left climb and right descent minus the shared peak.', 'Return max(inc[i] + dec[i] - 1).'],
    ],
    traps: [
      [12, 'if (nums[j] > nums[i]) dec[i] = max(dec[i], dec[j] + 1);', 'if nums[j] > nums[i]: dec[i] = max(dec[i], dec[j] + 1)', 'Flipping the comparison computes an increasing suffix instead of a decreasing suffix.'],
      [13, 'for (int i = 0; i < n; i++) best = max(best, inc[i] + dec[i]);', 'return max(inc[i] + dec[i] for i in range(n))', 'Forgetting - 1 double-counts every peak element and reports length 6 instead of 5.'],
    ],
    view: { bars: ['nums'], hide: ['n'] },
  },
  run(t) {
    const nums = [1, 11, 2, 10, 4, 1], n = nums.length;
    const inc = Array(n).fill(1), dec = Array(n).fill(1);
    for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) if (nums[j] < nums[i]) inc[i] = Math.max(inc[i], inc[j] + 1);
    t('Left pass: LIS (inc)', 'Computed longest increasing subsequence ending at each index.', 8, arr('nums', nums, { bars: true }), arr('inc', inc, { hi: { 1: 'on', 3: 'on' } }));
    for (let i = n - 1; i >= 0; i--) for (let j = n - 1; j > i; j--) if (nums[j] < nums[i]) dec[i] = Math.max(dec[i], dec[j] + 1);
    t('Right pass: LDS (dec)', 'Computed longest decreasing subsequence starting at each index.', 12, arr('nums', nums, { bars: true }), arr('inc', inc), arr('dec', dec, { hi: { 1: 'on', 3: 'on' } }));
    const tot = inc.map((v, i) => v + dec[i] - 1);
    const best = Math.max(...tot);
    t('Combine at each peak', `inc[i] + dec[i] − 1 gives [${tot.join(', ')}]. Maximum length is ${best}.`, 13, arr('nums', nums, { bars: true, hi: { 1: 'ok', 3: 'ok' } }), arr('bitonic', tot, { hi: { 1: 'ok', 3: 'ok' } }), vars({ answer: best }));
  },
});

// ── a164. Matrix Chain Multiplication|(DP-48) ─────────────────────────────────
addExt({
  n: 'a164',
  slug: 'matrix-chain-multiplication-dp48',
  title: 'Matrix Chain Multiplication|(DP-48)',
  topic: TP,
  diff: 'Hard',
  url: 'https://takeuforward.org/practice/dsa/matrix-chain-multiplication',
  ask: 'Matrix Ai has dimensions dims[i − 1] × dims[i]. Use top-down memoized DP to find the minimum scalar multiplications needed to multiply the chain.',
  input: 'dims = [10, 20, 30, 40]',
  idea: 'Split interval [i, j] at every partition point k (i ≤ k < j). Cost is solve(i, k) + solve(k + 1, j) + dims[i − 1] · dims[k] · dims[j]. Memoize in dp[i][j].',
  time: 'O(n³)',
  space: 'O(n²)',
  code: `
def mcmMemo(dims):
    n = len(dims)
    dp = [[-1] * n for _ in range(n)]
    def solve(i, j):
        if i == j:
            return 0
        if dp[i][j] != -1:
            return dp[i][j]
        best = inf
        for k in range(i, j):
            cost = dims[i - 1] * dims[k] * dims[j] + solve(i, k) + solve(k + 1, j)
            best = min(best, cost)
        dp[i][j] = best
        return best
    return solve(1, n - 1)`,
  cpp: C`
int mcmMemo(vector<int>& dims) { //@1
    int n = dims.size(); //@2
    vector<vector<int>> dp(n, vector<int>(n, -1)); //@3
    function<int(int,int)> solve = [&](int i, int j) { //@4
        if (i == j) return 0; //@5,6
        if (dp[i][j] != -1) return dp[i][j]; //@7,8
        int best = INT_MAX; //@9
        for (int k = i; k < j; k++) { //@10
            int cost = dims[i - 1] * dims[k] * dims[j] + solve(i, k) + solve(k + 1, j); //@11
            best = min(best, cost); //@12
        } //@10
        return dp[i][j] = best; //@13,14
    };
    return solve(1, n - 1); //@15
}`,
  java: `
int mcmMemo(int[] dims) { //@1
    int n = dims.length; //@2
    int[][] dp = new int[n][n]; //@3
    for (int[] row : dp) Arrays.fill(row, -1); //@3
    return solve(1, n - 1, dims, dp); //@15
} //@1
int solve(int i, int j, int[] dims, int[][] dp) { //@4
    if (i == j) return 0; //@5,6
    if (dp[i][j] != -1) return dp[i][j]; //@7,8
    int best = Integer.MAX_VALUE; //@9
    for (int k = i; k < j; k++) { //@10
        int cost = dims[i - 1] * dims[k] * dims[j] + solve(i, k, dims, dp) + solve(k + 1, j, dims, dp); //@11
        best = Math.min(best, cost); //@12
    } //@10
    return dp[i][j] = best; //@13,14
}`,
  cppTraps: [
    'int cost = dims[i] * dims[k] * dims[j] + solve(i, k) + solve(k + 1, j);',
    'return solve(0, n - 1);',
  ],
  easy: [
    [6, 'A single matrix (i == j) needs 0 multiplications.'],
    [8, 'Return dp[i][j] right away when already solved.'],
    [11, 'Split [i, j] at k: add left cost, right cost, and merge cost dims[i−1]·dims[k]·dims[j].'],
    [15, 'Call solve(1, n - 1) covering all n - 1 matrices.'],
  ],
  quiz: [
    {
      at: 1,
      q: 'With dims = [10, 20, 30, 40], how many matrices are being multiplied?',
      o: ['4 matrices', '3 matrices (10×20, 20×30, 30×40)', '2 matrices'],
      a: 1,
      why: 'n dimension values define n − 1 consecutive matrices.',
    },
    {
      at: 3,
      q: 'Which parenthesization minimizes cost for [10, 20, 30, 40]?',
      o: ['(AB)C = 18000', 'A(BC) = 32000', 'Both equal 24000'],
      a: 0,
      why: '(AB)C costs 10·20·30 + 10·30·40 = 6000 + 12000 = 18000.',
    },
  ],
  want: '18000',
  more: [[() => [[40, 20, 30, 10, 30]], '26000'], [() => [[10, 20, 30]], '6000']],
  build: {
    in: () => [[10, 20, 30, 40]],
    lines: [
      [3, 'Initialize memo table with -1.', 'Distinguishes unsolved states from 0 cost.'],
      [6, 'Base case: one matrix takes 0 work.', 'if i == j: return 0.'],
      [8, 'Return cached result if computed.', 'Avoids exponential re-exploration.'],
      [11, 'Try split k combining left [i..k] and right [k+1..j].', 'Merge cost is dims[i - 1] * dims[k] * dims[j].'],
      [13, 'Memoize the best cost into dp[i][j].', 'Cache before returning.'],
      [15, 'Solve the full matrix chain 1..n-1.', 'Entry call is solve(1, n - 1).'],
    ],
    traps: [
      [11, 'int cost = dims[i] * dims[k] * dims[j] + solve(i, k) + solve(k + 1, j);', 'cost = dims[i] * dims[k] * dims[j] + solve(i, k) + solve(k + 1, j)', 'Matrix Ai has row count dims[i - 1], not dims[i].'],
      [15, 'return solve(0, n - 1);', 'return solve(0, n - 1)', 'Starting at i = 0 accesses dims[-1] instead of the first matrix A1.'],
    ],
    view: { grid: ['dp'], hide: ['n', 'cost', 'best', 'k'] },
  },
  run(t) {
    const dims = [10, 20, 30, 40], n = dims.length;
    const dp = Array.from({ length: n }, () => Array(n).fill('·'));
    const labels = ['0', '1', '2', '3'];
    t('3 matrices to multiply', 'A1 = 10×20, A2 = 20×30, A3 = 30×40. We call `solve(1, 3)` and cache into `dp[i][j]`.', 4, arr('dims', dims), grid('dp', dp, { rows: labels, cols: labels }));
    dp[1][1] = 0; dp[2][2] = 0; dp[3][3] = 0;
    t('Base cases', 'Single matrices need 0 multiplications along the diagonal.', 6, grid('dp', dp, { rows: labels, cols: labels, hi: { '1,1': 'ok', '2,2': 'ok', '3,3': 'ok' } }));
    dp[1][2] = 10 * 20 * 30;
    t('Memo solve(1, 2)', 'AB = 10 · 20 · 30 = 6000.', 13, grid('dp', dp, { rows: labels, cols: labels, hi: { '1,2': 'ok' } }));
    dp[2][3] = 20 * 30 * 40;
    t('Memo solve(2, 3)', 'BC = 20 · 30 · 40 = 24000.', 13, grid('dp', dp, { rows: labels, cols: labels, hi: { '2,3': 'ok' } }));
    dp[1][3] = Math.min(dp[1][2] + 10 * 30 * 40, dp[2][3] + 10 * 20 * 40);
    t('Memo solve(1, 3)', 'k=1: 0+24000+8000=32000; k=2: 6000+0+12000=18000. Best = 18000!', 15, grid('dp', dp, { rows: labels, cols: labels, hi: { '1,2': 'on', '2,3': 'on', '1,3': 'ok' } }), vars({ answer: dp[1][3] }));
  },
});

// ── a165. Matrix Chain Multiplication | Bottom-Up|(DP-49) ─────────────────────
addExt({
  n: 'a165',
  slug: 'matrix-chain-multiplication-bottom-up-dp49',
  title: 'Matrix Chain Multiplication | Bottom-Up|(DP-49)',
  topic: TP,
  diff: 'Hard',
  url: 'https://takeuforward.org/practice/dsa/matrix-chain-multiplication',
  ask: 'Convert top-down Matrix Chain Multiplication into an iterative bottom-up tabulation solution with no recursion.',
  input: 'dims = [10, 20, 30, 40]',
  idea: 'Because dp[i][j] depends on dp[i][k] (same row, smaller j) and dp[k + 1][j] (larger row i, same j), fill i from n − 1 down to 1 and j from i + 1 up to n − 1.',
  time: 'O(n³)',
  space: 'O(n²)',
  code: `
def mcmTab(dims):
    n = len(dims)
    dp = [[0] * n for _ in range(n)]
    for i in range(n - 1, 0, -1):
        for j in range(i + 1, n):
            best = inf
            for k in range(i, j):
                cost = dims[i - 1] * dims[k] * dims[j] + dp[i][k] + dp[k + 1][j]
                best = min(best, cost)
            dp[i][j] = best
    return dp[1][n - 1]`,
  cpp: C`
int mcmTab(vector<int>& dims) { //@1
    int n = dims.size(); //@2
    vector<vector<int>> dp(n, vector<int>(n, 0)); //@3
    for (int i = n - 1; i >= 1; i--) { //@4
        for (int j = i + 1; j < n; j++) { //@5
            int best = INT_MAX; //@6
            for (int k = i; k < j; k++) { //@7
                int cost = dims[i - 1] * dims[k] * dims[j] + dp[i][k] + dp[k + 1][j]; //@8
                best = min(best, cost); //@9
            } //@7
            dp[i][j] = best; //@10
        } //@5
    } //@4
    return dp[1][n - 1]; //@11
}`,
  java: `
int mcmTab(int[] dims) { //@1
    int n = dims.length; //@2
    int[][] dp = new int[n][n]; //@3
    for (int i = n - 1; i >= 1; i--) { //@4
        for (int j = i + 1; j < n; j++) { //@5
            int best = Integer.MAX_VALUE; //@6
            for (int k = i; k < j; k++) { //@7
                int cost = dims[i - 1] * dims[k] * dims[j] + dp[i][k] + dp[k + 1][j]; //@8
                best = Math.min(best, cost); //@9
            } //@7
            dp[i][j] = best; //@10
        } //@5
    } //@4
    return dp[1][n - 1]; //@11
}`,
  cppTraps: [
    'for (int i = 1; i < n; i++) {',
    'return dp[0][n - 1];',
  ],
  easy: [
    [3, 'Initialize dp with 0s so diagonal base cases dp[i][i] = 0 are already done.'],
    [4, 'Iterate i downward from n - 1 to 1 so dp[k + 1][j] is ready before dp[i][j].'],
    [5, 'Iterate j upward from i + 1 to n - 1 so dp[i][k] is ready before dp[i][j].'],
    [11, 'Return dp[1][n - 1].'],
  ],
  quiz: [
    {
      at: 1,
      q: 'Why does the outer loop run i downward from n − 1 to 1?',
      o: ['To save memory', 'So row k + 1 (> i) is already computed when filling dp[i][j]', 'Just for style'],
      a: 1,
      why: 'The transition reads dp[k + 1][j] which lies below row i, so bottom rows must finish first.',
    },
    {
      at: 3,
      q: 'Where does the final answer live in the bottom-up table?',
      o: ['dp[n−1][n−1]', 'dp[1][n−1]', 'dp[0][n−1]'],
      a: 1,
      why: 'Matrices are indexed 1..n−1, so the full chain cost is dp[1][n−1].',
    },
  ],
  want: '18000',
  more: [[() => [[40, 20, 30, 10, 30]], '26000'], [() => [[10, 20, 30]], '6000']],
  build: {
    in: () => [[10, 20, 30, 40]],
    lines: [
      [3, 'Zero-fill the DP grid so all diagonals start at 0.', 'Base cases dp[i][i] = 0 need no extra loop.'],
      [4, 'Sweep row i downward from n - 1 to 1.', 'Ensures dp[k + 1][j] is already filled.'],
      [5, 'Sweep column j upward from i + 1 to n - 1.', 'Ensures dp[i][k] is already filled.'],
      [8, 'Combine split k costs from already-filled cells.', 'dims[i - 1] * dims[k] * dims[j] + dp[i][k] + dp[k + 1][j].'],
      [10, 'Store the best cost in dp[i][j].', 'Commit minimum over all splits k.'],
      [11, 'Return the full chain result.', 'Answer lives at dp[1][n - 1].'],
    ],
    traps: [
      [4, 'for (int i = 1; i < n; i++) {', 'for i in range(1, n):', 'Filling top-to-bottom reads uncomputed 0s from dp[k + 1][j] below row i.'],
      [11, 'return dp[0][n - 1];', 'return dp[0][n - 1]', 'Row 0 is never filled and stays 0; the answer is at dp[1][n - 1].'],
    ],
    view: { grid: ['dp'], hide: ['n', 'cost', 'best', 'k'] },
  },
  run(t) {
    const dims = [10, 20, 30, 40], n = dims.length;
    const dp = Array.from({ length: n }, () => Array(n).fill(0));
    const labels = ['0', '1', '2', '3'];
    t('Zero-initialized grid', 'Diagonal entries `dp[i][i]` are 0. Sweep `i` bottom-up and `j` left-to-right.', 3, arr('dims', dims), grid('dp', dp, { rows: labels, cols: labels, hi: { '1,1': 'ok', '2,2': 'ok', '3,3': 'ok' } }));
    for (let i = n - 1; i >= 1; i--) {
      for (let j = i + 1; j < n; j++) {
        let best = Infinity, bestK = i;
        const hi = { [`${i},${j}`]: 'ok' };
        for (let k = i; k < j; k++) {
          const cost = dims[i - 1] * dims[k] * dims[j] + dp[i][k] + dp[k + 1][j];
          if (cost < best) { best = cost; bestK = k; }
        }
        hi[`${i},${bestK}`] = 'on';
        hi[`${bestK + 1},${j}`] = 'on';
        dp[i][j] = best;
        t(`Fill dp[${i}][${j}]`, `Best split k=${bestK}: dp[${i}][${bestK}] + dp[${bestK + 1}][${j}] + ${dims[i - 1]}·${dims[bestK]}·${dims[j]} = ${best}.`, 10, grid('dp', dp, { rows: labels, cols: labels, hi }), vars({ i, j, k: bestK, cost: best }));
      }
    }
    t('Bottom-up complete', `Minimum multiplications for chain 1..3 is dp[1][3] = ${dp[1][n - 1]}.`, 11, grid('dp', dp, { rows: labels, cols: labels, hi: { '1,3': 'ok' } }), vars({ answer: dp[1][n - 1] }));
  },
});
