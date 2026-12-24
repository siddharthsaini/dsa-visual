import { addA2Z } from './reg.js';
import { arr, vars, grid, all, rng } from '../trace.js';

const TP = 'Step 16 : Dynamic Programming [Patterns and Problems]';

// ── 70. Climbing Stairs ───────────────────────────────────────────────────────
addA2Z({
  n: 70, slug: 'climbing-stairs', title: 'Climbing Stars', topic: TP, diff: 'Easy',
  ask: 'You are climbing a staircase of n steps. Each move climbs 1 or 2 steps. How many distinct ways reach the top?',
  input: 'n = 5',
  idea: 'You can arrive at step i from step i − 1 (a 1-step jump) or step i − 2 (a 2-step jump). So ways[i] = ways[i − 1] + ways[i − 2].',
  time: 'O(n)', space: 'O(n)',
  code: `
def climbStairs(n):
    dp = [0] * (n + 1)
    dp[0] = 1
    dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]`,
  java: `
int climbStairs(int n) { //@1
    int[] dp = new int[n + 1]; //@2
    dp[0] = 1; //@3
    dp[1] = 1; //@4
    for (int i = 2; i <= n; i++) { //@5
        dp[i] = dp[i - 1] + dp[i - 2]; //@6
    } //@5
    return dp[n]; //@7
}`,
  easy: [
    [4, 'Prepare a table for steps 0 through n. There is 1 way to stand at step 0 and 1 way to reach step 1.'],
    [6, 'Every higher step is reached from one step below or two steps below, so add their way counts.'],
    [7, 'Return the count stored at step n.'],
  ],
  quiz: [
    {
      at: 1,
      q: 'Why is dp[0] set to 1 instead of 0?',
      o: ['So dp[2] counts the direct 2-step jump from step 0', 'Because you start with 1 coin', 'To avoid an index error'],
      a: 0,
      why: 'Step 2 can be reached by taking one 2-step jump from step 0 plus one 1-step jump from step 1, giving 1 + 1 = 2.',
    },
    {
      at: 3,
      q: 'Which two earlier cells determine dp[4]?',
      o: ['dp[1] and dp[2]', 'dp[2] and dp[3]', 'dp[0] and dp[3]'],
      a: 1,
      why: 'Only 1-step and 2-step jumps are allowed, so step 4 depends solely on steps 3 and 2.',
    },
  ],
  want: '8',
  more: [[() => [4], '5'], [() => [2], '2']],
  build: {
    in: () => [5],
    lines: [
      [2, 'Make a list big enough to hold steps 0 through n.', 'The table exists, all zeros for now.'],
      [4, 'How many ways reach step 1?', 'Both base cases (steps 0 and 1) are seeded with 1.'],
      [5, 'Which steps remain to compute?', 'We loop from step 2 up to step n, still writing nothing.'],
      [6, 'Combine the ways from one and two steps below.', 'Every step adds the two previous counts.'],
      [7, 'Which entry answers the question?', 'Return the number of ways to reach step n.'],
    ],
    traps: [
      [6, 'dp[i] = dp[i - 1] + 1;', 'dp[i] = dp[i - 1] + 1', 'This ignores the full count from two steps below and just adds 1.'],
      [7, 'return dp[n - 1];', 'return dp[n - 1]', 'Step n − 1 is one short of the top. We need dp[n].'],
    ],
    view: { bars: ['dp'], hide: ['n'] },
  },
  run(t) {
    const n = 5, dp = Array(n + 1).fill(0); dp[0] = 1; dp[1] = 1;
    t('Seed base cases', '`ways[0] = 1` (stay at start) and `ways[1] = 1` (one 1-step climb).', 4, arr('ways', dp, { bars: true, hi: { 0: 'ok', 1: 'ok' } }), vars({ n }));
    for (let i = 2; i <= n; i++) {
      dp[i] = dp[i - 1] + dp[i - 2];
      t(`Step ${i}`, `${dp[i - 1]} (from step ${i - 1}) + ${dp[i - 2]} (from step ${i - 2}) = ${dp[i]} ways.`, 6, arr('ways', dp, { bars: true, ptr: { i }, hi: { [i - 1]: 'on', [i - 2]: 'on', [i]: 'ok' } }));
    }
    t('Reached the top', `There are ${dp[n]} distinct ways to climb ${n} steps.`, 7, arr('ways', dp, { bars: true, hi: { [n]: 'ok' } }), vars({ answer: dp[n] }));
  },
});

// ── 213. House Robber II ──────────────────────────────────────────────────────
addA2Z({
  n: 213, slug: 'house-robber-ii', title: 'House Robber', topic: TP, diff: 'Medium',
  ask: 'Houses are arranged in a circle so the first and last are neighbors. Robbing two adjacent houses triggers the alarm. What is the maximum cash you can take?',
  input: 'nums = [2, 7, 9, 3, 1]',
  idea: 'Because house 0 and house n − 1 cannot both be robbed, solve linear House Robber twice: once skipping the last house and once skipping the first. Take the larger haul.',
  time: 'O(n)', space: 'O(1)',
  code: `
def rob(nums):
    if len(nums) == 1:
        return nums[0]
    def linear(arr):
        prev, cur = 0, 0
        for x in arr:
            prev, cur = cur, max(cur, prev + x)
        return cur
    return max(linear(nums[:-1]), linear(nums[1:]))`,
  java: `
int rob(int[] nums) { //@1
    if (nums.length == 1) { //@2
        return nums[0]; //@3
    } //@2
    return Math.max(linear(nums, 0, nums.length - 1), linear(nums, 1, nums.length)); //@9
} //@1
int linear(int[] nums, int l, int r) { //@4
    int prev = 0, cur = 0; //@5
    for (int i = l; i < r; i++) { //@6
        int next = Math.max(cur, prev + nums[i]); //@7
        prev = cur; //@7
        cur = next; //@7
    } //@6
    return cur; //@8
}`,
  easy: [
    [3, 'If there is only one house, rob it right away.'],
    [8, 'Write a helper that solves the straight-line House Robber problem with prev and cur.'],
    [9, 'Run it without the last house and without the first house, then return the better total.'],
  ],
  quiz: [
    {
      at: 2,
      q: 'Why can we split the circle into two straight-line runs?',
      o: ['The first and last houses are neighbors, so at least one must be skipped', 'The middle house is always skipped', 'It makes the array shorter by half'],
      a: 0,
      why: 'Every valid haul either omits the last house (inside nums[:-1]) or omits the first house (inside nums[1:]).',
    },
    {
      at: 7,
      q: 'In linear House Robber, what does prev + x represent?',
      o: ['Skipping the current house', 'Robbing the current house plus the best up to two houses back', 'Robbing two adjacent houses'],
      a: 1,
      why: 'Since adjacent houses cannot both be robbed, taking x forces us to pair it with prev.',
    },
  ],
  want: '11',
  more: [[() => [[5]], '5'], [() => [[1, 3, 1, 3, 10]], '13']],
  build: {
    in: () => [[2, 7, 9, 3, 1]],
    lines: [
      [2, 'Handle the case where there is only a single house.', 'With one house, there is no wrap-around neighbor to worry about.'],
      [5, 'Start both running bests at zero.', 'prev and cur start at 0 before scanning the street.'],
      [7, 'Either skip this house (cur) or rob it with prev.', 'Each house updates cur to the better haul and shifts cur into prev.'],
      [9, 'Run twice — without the last house, and without the first.', 'Take the maximum of both straight-line passes.'],
    ],
    traps: [
      [7, 'int next = prev + nums[i];\nprev = cur;\ncur = next;', 'prev, cur = cur, prev + x', 'You do not have to rob every second house. Taking cur lets you skip one when that pays more.'],
      [9, 'return linear(nums, 0, nums.length);', 'return linear(nums)', 'This forgets that house 0 and the last house touch in a circle and might rob both.'],
    ],
    view: { skin: { nums: 'house' } },
  },
  run(t) {
    const nums = [2, 7, 9, 3, 1], n = nums.length;
    t('Houses in a circle', 'House 0 and house 4 are neighbors, so we cannot rob both. We will run two linear passes.', 2, arr('nums', nums, { skin: 'house', hi: { 0: 'on', 4: 'on' } }));
    const runPass = (label, l, r, skip) => {
      let prev = 0, cur = 0;
      const best = [];
      t(label, `Skip house ${skip} (dimmed) and scan houses ${l} to ${r}.`, 5, arr('nums', nums, { skin: 'house', hi: { [skip]: 'dim' } }), arr('best', best), vars({ prev, cur }));
      for (let i = l; i <= r; i++) {
        const take = prev + nums[i], keep = cur;
        [prev, cur] = [cur, Math.max(keep, take)];
        best.push(cur);
        t(`House ${i} ($${nums[i]})`, `Take: ${take - nums[i]} + ${nums[i]} = ${take}. Skip: ${keep}. ${take > keep ? 'Take it.' : 'Skip it.'}`, 7, arr('nums', nums, { skin: 'house', ptr: { i }, hi: { [skip]: 'dim', [i]: take > keep ? 'ok' : 'on' } }), arr('best', best, { hi: { [best.length - 1]: 'ok' } }), vars({ prev, cur }));
      }
      return cur;
    };
    const a = runPass('Pass 1: skip last', 0, n - 2, n - 1);
    const b = runPass('Pass 2: skip first', 1, n - 1, 0);
    t('Pick the bigger haul', `Skip last: ${a}. Skip first: ${b}. Best circular haul is ${Math.max(a, b)}.`, 9, arr('nums', nums, { skin: 'house', hi: { 0: 'ok', 2: 'ok', 4: 'dim' } }), vars({ skipLast: a, skipFirst: b, answer: Math.max(a, b) }));
  },
});

// ── 63. Unique Paths II ───────────────────────────────────────────────────────
addA2Z({
  n: 63, slug: 'unique-paths-ii', title: 'Grid Unique Paths 2', topic: TP, diff: 'Medium',
  ask: 'A robot moves only right or down from top-left to bottom-right, but some cells are blocked (1). How many unique paths exist?',
  input: 'g = [[0, 0, 0], [0, 1, 0], [0, 0, 0]]',
  idea: 'Blocked cells have 0 paths. For any open cell, add the paths from above and from the left.',
  time: 'O(R · C)', space: 'O(R · C)',
  code: `
def uniquePathsWithObstacles(g):
    R, C = len(g), len(g[0])
    dp = [[0] * C for _ in range(R)]
    for r in range(R):
        for c in range(C):
            if g[r][c] == 1:
                continue
            if r == 0 and c == 0:
                dp[r][c] = 1
            else:
                up = dp[r - 1][c] if r > 0 else 0
                left = dp[r][c - 1] if c > 0 else 0
                dp[r][c] = up + left
    return dp[R - 1][C - 1]`,
  java: `
int uniquePathsWithObstacles(int[][] g) { //@1
    int R = g.length, C = g[0].length; //@2
    int[][] dp = new int[R][C]; //@3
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
}`,
  easy: [
    [3, 'Build an R × C table filled with zeros.'],
    [9, 'Skip any obstacle cell (leaving its count at 0), and put 1 in the open starting corner.'],
    [14, 'Every other open cell adds the ways from above and from the left. Return the bottom-right corner.'],
  ],
  quiz: [
    {
      at: 2,
      q: 'What happens if the starting cell (0, 0) is an obstacle?',
      o: ['The continue skips setting dp[0][0] = 1, so every cell stays 0', 'It throws an error', 'It still puts 1 in dp[0][0]'],
      a: 0,
      why: 'Because the obstacle check comes before the start-cell check, dp[0][0] stays 0 and no path can spread.',
    },
    {
      at: 6,
      q: 'Why can cell (1, 1) contribute 0 ways to (1, 2) and (2, 1)?',
      o: ['It is a hedge obstacle, so its dp value remains 0', 'You cannot move into column 1', 'The grid is out of bounds'],
      a: 0,
      why: 'Obstacles are skipped during the fill, so neighbors read 0 from them.',
    },
  ],
  want: '2',
  more: [[() => [[[0, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0]]], '2'], [() => [[[1, 0], [0, 0]]], '0']],
  build: {
    in: () => [[[0, 0, 0], [0, 1, 0], [0, 0, 0]]],
    lines: [
      [3, 'Create a table of zeros with the same dimensions as g.', 'Every cell starts with 0 possible routes.'],
      [6, 'Check whether the current cell is blocked.', 'Obstacles are spotted and skipped so they keep 0 routes.'],
      [9, 'How many routes reach the open start cell (0, 0)?', 'The start cell seeds the grid with 1 route.'],
      [13, 'Combine the routes coming from above and from the left.', 'Every open cell sums up and left.'],
      [14, 'Where is the final answer?', 'Return the bottom-right cell.'],
    ],
    traps: [
      [6, 'if (g[r][c] == 0) {', 'if g[r][c] == 0:', 'That skips open cells instead of obstacles, leaving the entire grid empty.'],
      [13, 'dp[r][c] = Math.max(up, left);', 'dp[r][c] = max(up, left)', 'Taking max only keeps one direction. Routes from above and left must be added.'],
    ],
    view: { grid: ['dp'], hide: ['R', 'C', 'up', 'left'] },
  },
  run(t) {
    const g = [[0, 0, 0], [0, 1, 0], [0, 0, 0]], R = 3, C = 3;
    const maze = g.map((row) => row.map((v) => (v === 1 ? '▪' : '')));
    const dp = Array.from({ length: R }, () => Array(C).fill(''));
    t('Garden maze', 'Hedges mark blocked cells. The robot moves only right or down.', 3, grid('maze', maze, { skin: 'hedge' }), grid('dp', dp));
    for (let r = 0; r < R; r++) {
      for (let c = 0; c < C; c++) {
        if (g[r][c] === 1) {
          dp[r][c] = 0;
          t(`(${r}, ${c}) is blocked`, 'Obstacle cell: 0 ways pass through here.', 7, grid('maze', maze, { skin: 'hedge', hi: { [`${r},${c}`]: 'bad' } }), grid('dp', dp, { hi: { [`${r},${c}`]: 'dim' } }));
          continue;
        }
        if (r === 0 && c === 0) {
          dp[r][c] = 1;
          t('Start (0, 0)', 'Open starting cell gets 1 way.', 9, grid('maze', maze, { skin: 'hedge', hi: { '0,0': 'on' } }), grid('dp', dp, { hi: { '0,0': 'ok' } }));
        } else {
          const up = r > 0 ? dp[r - 1][c] : 0, left = c > 0 ? dp[r][c - 1] : 0;
          dp[r][c] = up + left;
          const hi = { [`${r},${c}`]: 'ok' };
          if (r > 0) hi[`${r - 1},${c}`] = 'on';
          if (c > 0) hi[`${r},${c - 1}`] = 'on';
          t(`Cell (${r}, ${c})`, `Above: ${up}. Left: ${left}. Total ways: ${dp[r][c]}.`, 13, grid('maze', maze, { skin: 'hedge', hi: { [`${r},${c}`]: 'on' } }), grid('dp', dp, { hi }));
        }
      }
    }
    t('Bottom-right reached', `There are ${dp[R - 1][C - 1]} unique paths around the hedge.`, 14, grid('maze', maze, { skin: 'hedge' }), grid('dp', dp, { hi: { '2,2': 'ok' } }), vars({ answer: dp[R - 1][C - 1] }));
  },
});

// ── 64. Minimum Path Sum ──────────────────────────────────────────────────────
addA2Z({
  n: 64, slug: 'minimum-path-sum', title: 'Minimum path sum in Grid', topic: TP, diff: 'Medium',
  ask: 'Each cell holds a non-negative cost. Move only right or down from top-left to bottom-right with the smallest total sum.',
  input: 'g = [[1, 3, 1], [1, 5, 1], [4, 2, 1]]',
  idea: 'Top row cells can only come from the left; first column cells only from above. Every inner cell adds its cost to the cheaper of above or left.',
  time: 'O(R · C)', space: 'O(R · C)',
  code: `
def minPathSum(g):
    R, C = len(g), len(g[0])
    dp = [[0] * C for _ in range(R)]
    dp[0][0] = g[0][0]
    for c in range(1, C):
        dp[0][c] = dp[0][c - 1] + g[0][c]
    for r in range(1, R):
        dp[r][0] = dp[r - 1][0] + g[r][0]
    for r in range(1, R):
        for c in range(1, C):
            dp[r][c] = g[r][c] + min(dp[r - 1][c], dp[r][c - 1])
    return dp[R - 1][C - 1]`,
  java: `
int minPathSum(int[][] g) { //@1
    int R = g.length, C = g[0].length; //@2
    int[][] dp = new int[R][C]; //@3
    dp[0][0] = g[0][0]; //@4
    for (int c = 1; c < C; c++) { //@5
        dp[0][c] = dp[0][c - 1] + g[0][c]; //@6
    } //@5
    for (int r = 1; r < R; r++) { //@7
        dp[r][0] = dp[r - 1][0] + g[r][0]; //@8
    } //@7
    for (int r = 1; r < R; r++) { //@9
        for (int c = 1; c < C; c++) { //@10
            dp[r][c] = g[r][c] + Math.min(dp[r - 1][c], dp[r][c - 1]); //@11
        } //@10
    } //@9
    return dp[R - 1][C - 1]; //@12
}`,
  easy: [
    [4, 'Copy the starting cell cost into dp[0][0].'],
    [8, 'Fill the top row and left column with running sums, since there is only one way along the edges.'],
    [12, 'Each interior cell takes its own cost plus the smaller of the cell above or to the left.'],
  ],
  quiz: [
    {
      at: 2,
      q: 'Why must the top row be filled with running sums instead of raw cell costs?',
      o: ['To reach (0, c) you must pass through all earlier cells in row 0', 'To avoid zero values', 'So it runs faster'],
      a: 0,
      why: 'Moving only right or down means every cell in row 0 is reached by summing all costs from (0, 0) to (0, c).',
    },
    {
      at: 6,
      q: 'At cell (2, 2), which neighbor gives the cheaper arrival?',
      o: ['Above: (1, 2) with cost 6', 'Left: (2, 1) with cost 8', 'Both tie at 7'],
      a: 0,
      why: 'Path 1 → 3 → 1 → 1 → 1 hits (1, 2) at cost 6, beating (2, 1) at cost 8.',
    },
  ],
  want: '7',
  more: [[() => [[[1, 2, 3], [4, 5, 6]]], '12']],
  build: {
    in: () => [[[1, 3, 1], [1, 5, 1], [4, 2, 1]]],
    lines: [
      [4, 'Seed the top-left corner with its own cost.', 'dp[0][0] starts with the cost of standing on the first cell.'],
      [6, 'Fill the top row as a running sum from left to right.', 'Along row 0 each cell adds the previous cumulative cost.'],
      [11, 'Choose the cheaper neighbor (above or left) and add this cell cost.', 'Every inner cell stores its minimum path sum.'],
      [12, 'Return the bottom-right corner.', 'dp[R−1][C−1] holds the cheapest total path.'],
    ],
    traps: [
      [6, 'dp[0][c] = g[0][c];', 'dp[0][c] = g[0][c]', 'This forgets the cost paid to reach the cell to the left.'],
      [11, 'dp[r][c] = g[r][c] + Math.max(dp[r - 1][c], dp[r][c - 1]);', 'dp[r][c] = g[r][c] + max(dp[r - 1][c], dp[r][c - 1])', 'Taking max finds the most expensive path instead of the cheapest.'],
    ],
    view: { grid: ['dp'], hide: ['R', 'C'] },
  },
  run(t) {
    const g = [[1, 3, 1], [1, 5, 1], [4, 2, 1]], R = 3, C = 3;
    const dp = Array.from({ length: R }, () => Array(C).fill(''));
    dp[0][0] = g[0][0];
    t('Cost grid', 'Seed `dp[0][0] = 1`. We want the cheapest route to `(2, 2)`.', 4, grid('cost', g), grid('dp', dp, { hi: { '0,0': 'ok' } }));
    for (let c = 1; c < C; c++) dp[0][c] = dp[0][c - 1] + g[0][c];
    for (let r = 1; r < R; r++) dp[r][0] = dp[r - 1][0] + g[r][0];
    t('Border prefix sums', 'Top row and left column only have one incoming direction.', 8, grid('cost', g), grid('dp', dp, { hi: { '0,0': 'dim', '0,1': 'on', '0,2': 'on', '1,0': 'on', '2,0': 'on' } }));
    for (let r = 1; r < R; r++) {
      for (let c = 1; c < C; c++) {
        const up = dp[r - 1][c], left = dp[r][c - 1];
        dp[r][c] = g[r][c] + Math.min(up, left);
        t(`Cell (${r}, ${c})`, `Cost ${g[r][c]} + min(above ${up}, left ${left}) = ${dp[r][c]}.`, 11, grid('cost', g, { hi: { [`${r},${c}`]: 'on' } }), grid('dp', dp, { hi: { [`${r - 1},${c}`]: up <= left ? 'on' : 'dim', [`${r},${c - 1}`]: left < up ? 'on' : 'dim', [`${r},${c}`]: 'ok' } }));
      }
    }
    t('Minimum total', `Cheapest path sums to ${dp[R - 1][C - 1]} (1 → 3 → 1 → 1 → 1).`, 12, grid('dp', dp, { hi: { '0,0': 'ok', '0,1': 'ok', '0,2': 'ok', '1,2': 'ok', '2,2': 'ok' } }), vars({ answer: dp[R - 1][C - 1] }));
  },
});

// ── 120. Triangle ─────────────────────────────────────────────────────────────
addA2Z({
  n: 120, slug: 'triangle', title: 'Minimum path sum in Triangular Grid', topic: TP, diff: 'Medium',
  ask: 'Given a triangle of numbers, walk from the top to any number in the bottom row. Each step goes to an adjacent index below (c or c + 1). Minimize the sum.',
  input: 'tri = [[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]]',
  idea: 'Work bottom-up from the second-to-last row to the apex. Each cell adds the smaller of its two children directly below it.',
  time: 'O(n²)', space: 'O(n²)',
  code: `
def minimumTotal(tri):
    n = len(tri)
    dp = [row[:] for row in tri]
    for r in range(n - 2, -1, -1):
        for c in range(r + 1):
            dp[r][c] += min(dp[r + 1][c], dp[r + 1][c + 1])
    return dp[0][0]`,
  java: `
int minimumTotal(int[][] tri) { //@1
    int n = tri.length; //@2
    int[][] dp = new int[n][]; //@3
    for (int i = 0; i < n; i++) dp[i] = tri[i].clone(); //@3
    for (int r = n - 2; r >= 0; r--) { //@4
        for (int c = 0; c <= r; c++) { //@5
            dp[r][c] += Math.min(dp[r + 1][c], dp[r + 1][c + 1]); //@6
        } //@5
    } //@4
    return dp[0][0]; //@7
}`,
  easy: [
    [3, 'Copy the triangle so the bottom row already holds its final values.'],
    [6, 'Walk upward row by row. Add the cheaper of the two cells just below each entry.'],
    [7, 'The top cell now holds the cheapest total path sum.'],
  ],
  quiz: [
    {
      at: 1,
      q: 'Why is walking bottom-up so convenient for Triangle?',
      o: ['The bottom row needs no choices and every cell above has exactly two children below', 'You can ignore the bottom row', 'It skips half the triangle'],
      a: 0,
      why: 'Top-down needs boundary checks for left and right edges plus a final min over the bottom row. Bottom-up collapses everything into dp[0][0].',
    },
    {
      at: 5,
      q: 'When updating (1, 0) = 3, which two updated cells in row 2 does it compare?',
      o: ['7 and 6', '6 and 10', '4 and 1'],
      a: 0,
      why: 'Row 2 has already been updated to [7, 6, 10], so (1, 0) compares dp[2][0] = 7 and dp[2][1] = 6.',
    },
  ],
  want: '11',
  more: [[() => [[[1], [2, 3], [4, 5, 6]]], '7']],
  build: {
    in: () => [[[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]]],
    lines: [
      [3, 'Clone the triangle rows so we can update from the bottom up.', 'dp starts as a copy of the triangle.'],
      [4, 'From which row upward do we collapse?', 'We walk from row n − 2 down to row 0.'],
      [6, 'Pick the smaller of the two children directly below.', 'Each cell accumulates its best downward total.'],
      [7, 'Which cell holds the answer once we reach the top?', 'dp[0][0] holds the minimum path sum.'],
    ],
    traps: [
      [4, 'for (int r = 0; r < n - 1; r++) {', 'for r in range(n - 1):', 'Going top-down reads raw row r + 1 values that have not been solved yet.'],
      [6, 'dp[r][c] += Math.max(dp[r + 1][c], dp[r + 1][c + 1]);', 'dp[r][c] += max(dp[r + 1][c], dp[r + 1][c + 1])', 'This maximizes the sum instead of minimizing it.'],
    ],
    view: { grid: ['dp'], hide: ['n', 'tri'] },
  },
  run(t) {
    const tri = [[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]], n = tri.length;
    const dp = tri.map((r) => [...r]);
    const pad = () => dp.map((row) => [...row, ...Array(n - row.length).fill('')]);
    t('Bottom row is ready', 'Each bottom cell has no moves left. We collapse rows upward.', 3, grid('dp', pad(), { hi: { '3,0': 'ok', '3,1': 'ok', '3,2': 'ok', '3,3': 'ok' } }));
    for (let r = n - 2; r >= 0; r--) {
      for (let c = 0; c <= r; c++) {
        const a = dp[r + 1][c], b = dp[r + 1][c + 1];
        dp[r][c] += Math.min(a, b);
        t(`Cell (${r}, ${c})`, `${tri[r][c]} + min(${a}, ${b}) = ${dp[r][c]}.`, 6, grid('dp', pad(), { hi: { [`${r + 1},${c}`]: a <= b ? 'on' : 'dim', [`${r + 1},${c + 1}`]: b < a ? 'on' : 'dim', [`${r},${c}`]: 'ok' } }));
      }
    }
    t('Apex answer', `Minimum path sum is ${dp[0][0]} (2 → 3 → 5 → 1).`, 7, grid('dp', pad(), { hi: { '0,0': 'ok', '1,0': 'ok', '2,1': 'ok', '3,1': 'ok' } }), vars({ answer: dp[0][0] }));
  },
});

// ── 931. Minimum Falling Path Sum ─────────────────────────────────────────────
addA2Z({
  n: 931, slug: 'minimum-falling-path-sum', title: 'Minimum/Maximum Falling Path Sum', topic: TP, diff: 'Medium',
  ask: 'Start anywhere in the top row and fall down one row at a time: straight down, down-left, or down-right. Return the minimum total sum.',
  input: 'mat = [[2, 1, 3], [6, 5, 4], [7, 8, 9]]',
  idea: 'Each cell picks the smallest of the up to three reachable cells in the row above and adds its own value. The answer is the minimum of the last row.',
  time: 'O(R · C)', space: 'O(R · C)',
  code: `
def minFallingPathSum(mat):
    R, C = len(mat), len(mat[0])
    dp = [row[:] for row in mat]
    for r in range(1, R):
        for c in range(C):
            best = dp[r - 1][c]
            if c > 0:
                best = min(best, dp[r - 1][c - 1])
            if c + 1 < C:
                best = min(best, dp[r - 1][c + 1])
            dp[r][c] += best
    return min(dp[-1])`,
  java: `
int minFallingPathSum(int[][] mat) { //@1
    int R = mat.length, C = mat[0].length; //@2
    int[][] dp = new int[R][C]; //@3
    for (int i = 0; i < R; i++) dp[i] = mat[i].clone(); //@3
    for (int r = 1; r < R; r++) { //@4
        for (int c = 0; c < C; c++) { //@5
            int best = dp[r - 1][c]; //@6
            if (c > 0) { //@7
                best = Math.min(best, dp[r - 1][c - 1]); //@8
            } //@7
            if (c + 1 < C) { //@9
                best = Math.min(best, dp[r - 1][c + 1]); //@10
            } //@9
            dp[r][c] += best; //@11
        } //@5
    } //@4
    int ans = dp[R - 1][0]; //@12
    for (int v : dp[R - 1]) ans = Math.min(ans, v); //@12
    return ans; //@12
}`,
  easy: [
    [3, 'Copy the matrix so the top row already holds the starting sums.'],
    [11, 'For each cell below, look at straight above, up-left, and up-right, and add the smallest one.'],
    [12, 'Return the smallest sum found anywhere in the bottom row.'],
  ],
  quiz: [
    {
      at: 2,
      q: 'How many cells in row r − 1 can fall into the leftmost column (c = 0)?',
      o: ['1 (only straight above)', '2 (straight above and up-right)', '3'],
      a: 1,
      why: 'There is no column −1, so only (r − 1, 0) and (r − 1, 1) are valid.',
    },
    {
      at: 8,
      q: 'Why must we take min(dp[-1]) instead of dp[-1][-1]?',
      o: ['A falling path can end in any column of the bottom row', 'The last column is always largest', 'Only odd columns count'],
      a: 0,
      why: 'In our example, the winning path ends at (2, 0) with sum 13, not (2, 2).',
    },
  ],
  want: '13',
  more: [[() => [[[1, 5], [5, 1]]], '2']],
  build: {
    in: () => [[[2, 1, 3], [6, 5, 4], [7, 8, 9]]],
    lines: [
      [3, 'Start dp as a copy of the matrix.', 'Row 0 already has the starting falling sums.'],
      [6, 'Start best with the cell directly above.', 'We have one candidate; next check the two diagonals.'],
      [8, 'Compare with the up-left neighbor when inside bounds.', 'best now holds the smaller of straight up and up-left.'],
      [11, 'Add the cheapest upper neighbor to the current cell.', 'dp[r][c] stores the minimum falling sum ending here.'],
      [12, 'Pick the best ending column in the bottom row.', 'Return the minimum value of the final row.'],
    ],
    traps: [
      [8, 'best = Math.max(best, dp[r - 1][c - 1]);', 'best = max(best, dp[r - 1][c - 1])', 'Taking max chooses the worse diagonal neighbor instead of the smaller one.'],
      [12, 'return dp[R - 1][C - 1];', 'return dp[-1][-1]', 'The minimum falling path can finish in any column, not just the bottom-right corner.'],
    ],
    view: { grid: ['dp'], hide: ['R', 'C', 'mat'] },
  },
  run(t) {
    const mat = [[2, 1, 3], [6, 5, 4], [7, 8, 9]], R = 3, C = 3;
    const dp = mat.map((r) => [...r]);
    t('Row 0 seeded', 'A falling path can start at any column in row 0.', 3, grid('dp', dp, { hi: { '0,0': 'ok', '0,1': 'ok', '0,2': 'ok' } }));
    for (let r = 1; r < R; r++) {
      for (let c = 0; c < C; c++) {
        let best = dp[r - 1][c];
        const cands = [`${r - 1},${c}`];
        if (c > 0) { best = Math.min(best, dp[r - 1][c - 1]); cands.push(`${r - 1},${c - 1}`); }
        if (c + 1 < C) { best = Math.min(best, dp[r - 1][c + 1]); cands.push(`${r - 1},${c + 1}`); }
        dp[r][c] += best;
        const hi = Object.fromEntries(cands.map((k) => [k, 'on']));
        hi[`${r},${c}`] = 'ok';
        t(`Cell (${r}, ${c})`, `${mat[r][c]} + min(${cands.map((k) => { const [rr, cc] = k.split(','); return dp[rr][cc]; }).join(', ')}) = ${dp[r][c]}.`, 11, grid('dp', dp, { hi }));
      }
    }
    const ans = Math.min(...dp[R - 1]), winC = dp[R - 1].indexOf(ans);
    t('Minimum of last row', `Row 2 has [${dp[2].join(', ')}]. Minimum falling sum is ${ans}.`, 12, grid('dp', dp, { hi: { [`2,${winC}`]: 'ok' } }), vars({ answer: ans }));
  },
});

// ── 416. Partition Equal Subset Sum ───────────────────────────────────────────
addA2Z({
  n: 416, slug: 'partition-equal-subset-sum', title: 'Partition Equal Subset Sum', topic: TP, diff: 'Medium',
  ask: 'Can you split nums into two subsets whose sums are equal?',
  input: 'nums = [1, 5, 11, 5]',
  idea: 'If the total sum is odd, splitting evenly is impossible. Otherwise check whether any subset adds up to total // 2 using 1D 0/1 knapsack DP updated backwards.',
  time: 'O(n · target)', space: 'O(target)',
  code: `
def canPartition(nums):
    total = sum(nums)
    if total % 2 == 1:
        return False
    target = total // 2
    dp = [False] * (target + 1)
    dp[0] = True
    for x in nums:
        for s in range(target, x - 1, -1):
            if dp[s - x]:
                dp[s] = True
    return dp[target]`,
  java: `
boolean canPartition(int[] nums) { //@1
    int total = 0; //@2
    for (int x : nums) total += x; //@2
    if (total % 2 == 1) { //@3
        return false; //@4
    } //@3
    int target = total / 2; //@5
    boolean[] dp = new boolean[target + 1]; //@6
    dp[0] = true; //@7
    for (int x : nums) { //@8
        for (int s = target; s >= x; s--) { //@9
            if (dp[s - x]) { //@10
                dp[s] = true; //@11
            } //@10
        } //@9
    } //@8
    return dp[target]; //@12
}`,
  easy: [
    [4, 'An odd total can never split into two equal integers, so return False immediately.'],
    [7, 'Create a reachable array for sums 0 through total // 2, with sum 0 reachable by picking nothing.'],
    [12, 'For each number, walk sums backwards so each item is used at most once, marking s reachable if s − x already was.'],
  ],
  quiz: [
    {
      at: 2,
      q: 'Why does the inner loop walk s backwards from target down to x?',
      o: ['So the same number x is not reused multiple times in one round', 'To make the code shorter', 'Because Java arrays are indexed backwards'],
      a: 0,
      why: 'Walking forward would let dp[s] read an entry already set by the same x earlier in the loop, turning 0/1 knapsack into unbounded.',
    },
    {
      at: 5,
      q: 'After processing [1, 5, 11, 5], which subset gives target 11?',
      o: ['[1, 5, 5] (and the rest is [11])', '[1, 11]', '[5, 5]'],
      a: 0,
      why: '1 + 5 + 5 = 11 and the remaining element is 11, so the split is equal.',
    },
  ],
  want: 'True',
  more: [[() => [[1, 2, 5]], 'False'], [() => [[1, 2, 3]], 'True']],
  build: {
    in: () => [[1, 5, 11, 5]],
    lines: [
      [3, 'Reject inputs whose total sum cannot be halved evenly.', 'Odd totals exit immediately with False.'],
      [7, 'Which sum is trivially reachable with zero items?', 'Sum 0 is always reachable.'],
      [9, 'Loop sums in the order that uses each number at most once.', 'Stepping backwards from target to x keeps this 0/1 DP.'],
      [11, 'Mark sum s reachable when s − x was reachable.', 'Each number expands the set of reachable sums.'],
      [12, 'Return whether target sum is reachable.', 'dp[target] tells us if an equal split exists.'],
    ],
    traps: [
      [9, 'for (int s = x; s <= target; s++) {', 'for s in range(x, target + 1):', 'Stepping forward lets one number be added over and over (e.g. turning [1, 2, 5] into target 4).'],
      [3, 'if (total % 2 == 0) {', 'if total % 2 == 0:', 'Even totals are the ones that CAN be split. Odd totals should return False.'],
    ],
    view: { hide: ['total', 'target'] },
  },
  run(t) {
    const nums = [1, 5, 11, 5], target = 11;
    const dp = Array(target + 1).fill(false); dp[0] = true;
    const show = () => dp.map((v) => (v ? 'T' : '·'));
    const hiOf = (extra = {}) => Object.fromEntries([...dp.map((v, i) => [i, v ? 'ok' : '']), ...Object.entries(extra)]);
    t('Target is 11', 'Total is 22 (even), so we just need a subset summing to 11. Only 0 is reachable yet.', 7, arr('nums', nums), arr('dp', show(), { hi: hiOf() }), vars({ target }));
    nums.forEach((x, idx) => {
      const added = [];
      for (let s = target; s >= x; s--) {
        if (dp[s - x] && !dp[s]) { dp[s] = true; added.push(s); }
      }
      const extra = Object.fromEntries(added.map((s) => [s, 'on']));
      t(`Process ${x}`, added.length ? `Scan backwards: ${x} unlocks sum${added.length > 1 ? 's' : ''} ${added.reverse().join(', ')}.` : `Scan backwards: ${x} unlocks no new sums.`, 11, arr('nums', nums, { ptr: { idx }, hi: { [idx]: 'on' } }), arr('dp', show(), { hi: hiOf(extra) }), vars({ x, target }));
    });
    t('Equal split found', '`dp[11]` is True, so [1, 5, 5] and [11] partition equally.', 12, arr('dp', show(), { hi: { ...hiOf(), [target]: 'ok' } }), vars({ answer: 'True' }));
  },
});

// ── 2035. Partition Set Into 2 Subsets With Min Absolute Sum Diff ─────────────
addA2Z({
  n: 2035, slug: 'partition-array-into-two-arrays-to-minimize-sum-difference', title: 'Partition Set Into 2 Subsets With Min Absolute Sum Diff', topic: TP, diff: 'Hard',
  ask: 'Split an array of 2n integers (positive or negative) into two arrays of length n so the absolute difference of their sums is as small as possible.',
  input: 'nums = [3, 9, 7, 3]',
  idea: 'Use meet-in-the-middle: enumerate subset sums by count k for each half. For every k-sum a on the left, binary-search the (n − k)-sum on the right closest to total / 2 − a.',
  time: 'O(n · 2ⁿ)', space: 'O(2ⁿ)',
  code: `
def minimumDifference(nums):
    n = len(nums) // 2
    left, right = nums[:n], nums[n:]
    total = sum(nums)
    def sums(arr):
        res = [set() for _ in range(len(arr) + 1)]
        res[0].add(0)
        for x in arr:
            for k in range(len(arr), 0, -1):
                for s in list(res[k - 1]):
                    res[k].add(s + x)
        return res
    ls = sums(left)
    rs = sums(right)
    best = inf
    for k in range(n + 1):
        rlist = sorted(rs[n - k])
        for a in ls[k]:
            need = total / 2 - a
            j = bisect_left(rlist, need)
            for idx in (j, j - 1):
                if 0 <= idx < len(rlist):
                    sub = a + rlist[idx]
                    best = min(best, abs(total - 2 * sub))
    return best`,
  java: `
int minimumDifference(int[] nums) { //@1
    int n = nums.length / 2, total = 0; //@2,4
    for (int x : nums) total += x; //@4
    int[] left = java.util.Arrays.copyOfRange(nums, 0, n); //@3
    int[] right = java.util.Arrays.copyOfRange(nums, n, 2 * n); //@3
    java.util.List<java.util.Set<Integer>> ls = sums(left); //@13
    java.util.List<java.util.Set<Integer>> rs = sums(right); //@14
    int best = Integer.MAX_VALUE; //@15
    for (int k = 0; k <= n; k++) { //@16
        java.util.List<Integer> rlist = new java.util.ArrayList<>(rs.get(n - k)); //@17
        java.util.Collections.sort(rlist); //@17
        for (int a : ls.get(k)) { //@18
            double need = total / 2.0 - a; //@19
            int j = lowerBound(rlist, need); //@20
            for (int idx : new int[]{j, j - 1}) { //@21
                if (idx >= 0 && idx < rlist.size()) { //@22
                    int sub = a + rlist.get(idx); //@23
                    best = Math.min(best, Math.abs(total - 2 * sub)); //@24
                } //@22
            } //@21
        } //@18
    } //@16
    return best; //@25
} //@1
java.util.List<java.util.Set<Integer>> sums(int[] arr) { //@5
    java.util.List<java.util.Set<Integer>> res = new java.util.ArrayList<>(); //@6
    for (int i = 0; i <= arr.length; i++) res.add(new java.util.HashSet<>()); //@6
    res.get(0).add(0); //@7
    for (int x : arr) { //@8
        for (int k = arr.length; k > 0; k--) { //@9
            for (int s : new java.util.ArrayList<>(res.get(k - 1))) { //@10
                res.get(k).add(s + x); //@11
            } //@10
        } //@9
    } //@8
    return res; //@12
}`,
  easy: [
    [4, 'Cut the array into two halves of length n and compute the total sum.'],
    [14, 'For each half, group all subset sums by how many elements (k) were picked.'],
    [25, 'Pair k items from the left with n − k items from the right, binary-searching for the pair closest to half the total.'],
  ],
  quiz: [
    {
      at: 2,
      q: 'If you pick k elements from the left half, how many must you pick from the right half?',
      o: ['k elements', 'n − k elements', 'n elements'],
      a: 1,
      why: 'Each partition must have exactly n elements total, so k + (n − k) = n.',
    },
    {
      at: 5,
      q: 'If one half sums to sub, what is the absolute difference between the two halves?',
      o: ['|total − sub|', '|total − 2 · sub|', '|sub / 2|'],
      a: 1,
      why: 'The other half sums to total − sub, so |(total − sub) − sub| = |total − 2 · sub|.',
    },
  ],
  want: '2',
  more: [[() => [[-36, 36]], '72'], [() => [[2, -1, 0, 4, -2, -9]], '0']],
  build: {
    in: () => [[3, 9, 7, 3]],
    lines: [
      [7, 'Seed the empty subset sum (0 elements chosen).', 'res[0] contains 0 so larger subsets can build from it.'],
      [11, 'Add x to every (k − 1)-element sum to form a k-element sum.', 'Each half collects subset sums grouped by size k.'],
      [17, 'Sort the matching right-half sums for binary search.', 'With k from left, we take n − k from right and sort them.'],
      [20, 'Find the right sum closest to total / 2 − a.', 'bisect_left locates the nearest candidates (j and j − 1).'],
      [24, 'Measure the gap between the two halves and keep the smallest.', 'abs(total − 2 * sub) works for both positive and negative numbers.'],
    ],
    traps: [
      [17, 'java.util.List<Integer> rlist = new java.util.ArrayList<>(rs.get(k));\njava.util.Collections.sort(rlist);', 'rlist = sorted(rs[k])', 'Picking k from both halves gives 2k items instead of n. We need rs[n − k].'],
      [24, 'best = Math.min(best, Math.abs(total - sub));', 'best = min(best, abs(total - sub))', 'That is the sum of the second half, not the difference between the two halves.'],
    ],
    view: { hide: ['left', 'right', 'n', 'ls', 'rs', 'total', 'res', 'arr'] },
  },
  run(t) {
    const nums = [3, 9, 7, 3], n = 2, left = [3, 9], right = [7, 3], total = 22;
    t('Split in half', 'We need 2 elements per side, aiming near total / 2 = 11.', 3, arr('left', left, { hi: all(2, 'on') }), arr('right', right, { hi: all(2, 'ok') }), vars({ total, half: 11 }));
    const ls = [[0], [3, 9], [12]], rs = [[0], [3, 7], [10]];
    const fmt = (g) => g.map((s) => s.join(','));
    t('Group subset sums', 'Row k holds all sums using k items from each half.', 14, arr('left sums', fmt(ls), { wide: true }), arr('right sums', fmt(rs), { wide: true }), vars({ total }));
    let best = Infinity, bestPair = '';
    for (let k = 0; k <= n; k++) {
      const rlist = [...rs[n - k]].sort((a, b) => a - b);
      for (const a of ls[k]) {
        const need = total / 2 - a;
        let j = 0; while (j < rlist.length && rlist[j] < need) j++;
        for (const idx of [j, j - 1]) if (idx >= 0 && idx < rlist.length) {
          const sub = a + rlist[idx], diff = Math.abs(total - 2 * sub);
          if (diff < best) { best = diff; bestPair = `${a} + ${rlist[idx]} = ${sub}`; }
        }
      }
      t(`Try k = ${k}`, `Pair left[${k}] = {${ls[k].join(', ')}} with right[${n - k}] = {${rlist.join(', ')}}. Best diff so far: ${best}.`, 24, arr('left sums', fmt(ls), { wide: true, hi: { [k]: 'on' } }), arr('right sums', fmt(rs), { wide: true, hi: { [n - k]: 'ok' } }), vars({ k, best }));
    }
    t('Smallest gap', `Best subset sum is ${bestPair}, leaving 10 vs 12 for diff ${best}.`, 25, arr('nums', nums, { hi: { 1: 'ok', 3: 'ok' } }), vars({ best: bestPair, answer: best }));
  },
});

// ── 322. Coin Change ──────────────────────────────────────────────────────────
addA2Z({
  n: 322, slug: 'coin-change', title: 'Minimum Coins', topic: TP, diff: 'Medium',
  ask: 'You have unlimited copies of each coin denomination. Find the fewest coins needed to make amount, or −1 if impossible.',
  input: 'coins = [1, 3, 4], amount = 6',
  idea: 'Greedy fails here (4 + 1 + 1 uses 3 coins, while 3 + 3 uses 2). Instead build dp[a] = fewest coins to make amount a by trying every coin c ≤ a.',
  time: 'O(amount · len(coins))', space: 'O(amount)',
  code: `
def coinChange(coins, amount):
    dp = [inf] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if a >= c:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return dp[amount] if dp[amount] < inf else -1`,
  java: `
int coinChange(int[] coins, int amount) { //@1
    int[] dp = new int[amount + 1]; //@2
    java.util.Arrays.fill(dp, amount + 1); //@2
    dp[0] = 0; //@3
    for (int a = 1; a <= amount; a++) { //@4
        for (int c : coins) { //@5
            if (a >= c) { //@6
                dp[a] = Math.min(dp[a], dp[a - c] + 1); //@7
            } //@6
        } //@5
    } //@4
    return dp[amount] > amount ? -1 : dp[amount]; //@8
}`,
  easy: [
    [3, 'Set every amount to infinity (unreachable), except amount 0 which needs 0 coins.'],
    [7, 'For each amount from 1 to target, try subtracting every coin that fits and take dp[a − c] + 1.'],
    [8, 'If the target amount is still infinity, return −1; otherwise return dp[amount].'],
  ],
  quiz: [
    {
      at: 1,
      q: 'Why does greedy (always pick the biggest coin) fail for coins = [1, 3, 4], amount = 6?',
      o: ['Greedy picks 4 + 1 + 1 (3 coins), whereas 3 + 3 uses only 2 coins', 'Greedy cannot pick 4', 'Greedy returns −1'],
      a: 0,
      why: 'Locally picking the largest coin misses the optimal 3 + 3 combination.',
    },
    {
      at: 7,
      q: 'What does a final dp[amount] equal to infinity mean?',
      o: ['Zero coins are needed', 'No combination of coins can make amount', 'We ran out of coins'],
      a: 1,
      why: 'Because dp[amount] was never improved by any transition, return −1.',
    },
  ],
  want: '2',
  more: [[() => [[1, 2, 5], 11], '3'], [() => [[2], 3], '-1']],
  build: {
    in: () => [[1, 3, 4], 6],
    lines: [
      [2, 'Initialize every amount as unreachable so min() can improve it.', 'All entries start at infinity.'],
      [3, 'How many coins make amount 0?', 'Amount 0 costs 0 coins.'],
      [6, 'Make sure the coin is not larger than the amount.', 'We only try coins that fit into a.'],
      [7, 'Use coin c and add 1 to the best solution for a − c.', 'Each amount keeps the fewest coins across all choices.'],
      [8, 'Convert infinity back to −1 if unreachable.', 'Return the minimum coin count or −1.'],
    ],
    traps: [
      [2, 'int[] dp = new int[amount + 1];', 'dp = [0] * (amount + 1)', 'Starting at 0 means min() always keeps 0 instead of finding real coin counts.'],
      [7, 'dp[a] = Math.min(dp[a], dp[a - c]);', 'dp[a] = min(dp[a], dp[a - c])', 'This forgets to count the coin c you just added (+ 1).'],
    ],
    view: { skin: { coins: 'coin' }, hide: ['amount'] },
  },
  run(t) {
    const coins = [1, 3, 4], amount = 6;
    const dp = Array(amount + 1).fill(Infinity); dp[0] = 0;
    const fmt = () => dp.map((v) => (v === Infinity ? '∞' : v));
    t('Set up table', 'Amount 0 needs 0 coins. All other amounts start at ∞.', 3, arr('coins', coins, { skin: 'coin' }), arr('dp', fmt(), { hi: { 0: 'ok' } }), vars({ amount }));
    for (let a = 1; a <= amount; a++) {
      let bestC = -1;
      for (const c of coins) {
        if (a >= c && dp[a - c] + 1 < dp[a]) { dp[a] = dp[a - c] + 1; bestC = c; }
      }
      t(`Amount ${a}`, `Best choice uses coin ${bestC}: dp[${a - bestC}] + 1 = ${dp[a]}.`, 7, arr('coins', coins, { skin: 'coin', hi: { [coins.indexOf(bestC)]: 'ok' } }), arr('dp', fmt(), { ptr: { a }, hi: { [a - bestC]: 'on', [a]: 'ok' } }), vars({ a, bestCoin: bestC }));
    }
    t('Fewest coins', `Amount ${amount} takes ${dp[amount]} coins (3 + 3, beating greedy 4 + 1 + 1).`, 8, arr('coins', coins, { skin: 'coin', hi: { 1: 'ok' } }), arr('dp', fmt(), { hi: { [amount]: 'ok' } }), vars({ answer: dp[amount] }));
  },
});

// ── 494. Target Sum ───────────────────────────────────────────────────────────
addA2Z({
  n: 494, slug: 'target-sum', title: 'Target Sum', topic: TP, diff: 'Medium',
  ask: 'Assign + or − in front of every integer in nums. How many ways make the expression equal target?',
  input: 'nums = [1, 1, 1, 1, 1], target = 3',
  idea: 'Split numbers into a + group (P) and a − group (N). Since P − N = target and P + N = total, we simply count subsets that sum to need = (total + target) // 2.',
  time: 'O(n · need)', space: 'O(need)',
  code: `
def findTargetSumWays(nums, target):
    total = sum(nums)
    if abs(target) > total or (total + target) % 2 == 1:
        return 0
    need = (total + target) // 2
    dp = [0] * (need + 1)
    dp[0] = 1
    for x in nums:
        for s in range(need, x - 1, -1):
            dp[s] += dp[s - x]
    return dp[need]`,
  java: `
int findTargetSumWays(int[] nums, int target) { //@1
    int total = 0; //@2
    for (int x : nums) total += x; //@2
    if (Math.abs(target) > total || (total + target) % 2 == 1) { //@3
        return 0; //@4
    } //@3
    int need = (total + target) / 2; //@5
    int[] dp = new int[need + 1]; //@6
    dp[0] = 1; //@7
    for (int x : nums) { //@8
        for (int s = need; s >= x; s--) { //@9
            dp[s] += dp[s - x]; //@10
        } //@9
    } //@8
    return dp[need]; //@11
}`,
  easy: [
    [4, 'If target is impossible (too large or wrong parity), return 0 right away.'],
    [7, 'Compute need = (total + target) // 2 and seed dp[0] = 1 (one way to make sum 0).'],
    [11, 'Count subsets summing to need with backwards 0/1 knapsack updates.'],
  ],
  quiz: [
    {
      at: 1,
      q: 'For nums = [1, 1, 1, 1, 1] (total 5) and target = 3, what subset sum must the + group equal?',
      o: ['3', '4', '2'],
      a: 1,
      why: '(5 + 3) / 2 = 4. Putting + on four 1s and − on one 1 gives 4 − 1 = 3.',
    },
    {
      at: 4,
      q: 'Why do we add dp[s - x] instead of setting dp[s] = max(...)?',
      o: ['We want the total number of valid assignments, not just True/False', 'Because numbers are negative', 'To avoid overflow'],
      a: 0,
      why: 'Every distinct way to make s − x yields a new way to make s by adding x.',
    },
  ],
  want: '5',
  more: [[() => [[1, 2, 1], 0], '2'], [() => [[1], 2], '0']],
  build: {
    in: () => [[1, 1, 1, 1, 1], 3],
    lines: [
      [3, 'Guard against targets that exceed total or have odd (total + target).', 'Impossible targets exit immediately with 0.'],
      [7, 'How many subsets sum to 0?', 'One way: choose nothing (dp[0] = 1).'],
      [9, 'Walk sums backwards so each item is used once.', 'Each element updates sums from need down to x.'],
      [10, 'Accumulate all ways that reach s by including x.', 'dp[s] adds dp[s − x] for every choice.'],
      [11, 'Return the count for subset sum need.', 'dp[need] equals the number of +/− assignments.'],
    ],
    traps: [
      [9, 'for (int s = x; s <= need; s++) {', 'for s in range(x, need + 1):', 'Going forward reuses the same number more than once.'],
      [10, 'dp[s] = Math.max(dp[s], dp[s - x]);', 'dp[s] = max(dp[s], dp[s - x])', 'That only tracks whether a sum is possible, losing the count of ways.'],
    ],
    view: { hide: ['total', 'target', 'need'] },
  },
  run(t) {
    const nums = [1, 1, 1, 1, 1], target = 3, need = 4;
    const dp = Array(need + 1).fill(0); dp[0] = 1;
    t('Reduce to subset sum', 'total = 5, target = 3 → `need = (5 + 3) / 2 = 4`. Count ways to pick a sum of 4.', 7, arr('nums', nums), arr('dp', dp, { hi: { 0: 'ok' } }), vars({ target, need }));
    nums.forEach((x, idx) => {
      for (let s = need; s >= x; s--) dp[s] += dp[s - x];
      t(`Include item ${idx} (${x})`, `Add counts from s − ${x} walking backwards: [${dp.join(', ')}].`, 10, arr('nums', nums, { ptr: { idx }, hi: { [idx]: 'on' } }), arr('dp', dp, { hi: all(need + 1, 'ok') }), vars({ need }));
    });
    t('Five assignments', 'Choose which one of the five 1s gets the minus sign: 5 ways.', 11, arr('dp', dp, { hi: { [need]: 'ok' } }), vars({ answer: dp[need] }));
  },
});

// ── 518. Coin Change II ───────────────────────────────────────────────────────
addA2Z({
  n: 518, slug: 'coin-change-ii', title: 'Coin Change 2', topic: TP, diff: 'Medium',
  ask: 'Given unlimited coins of each denomination, count how many combinations make up amount (order does not matter).',
  input: 'amount = 5, coins = [1, 2, 5]',
  idea: 'Put the coin loop OUTSIDE and the amount loop FORWARD inside. Processing one coin completely before moving to the next counts each combination once, never duplicates like 1+2 and 2+1.',
  time: 'O(amount · len(coins))', space: 'O(amount)',
  code: `
def change(amount, coins):
    dp = [0] * (amount + 1)
    dp[0] = 1
    for c in coins:
        for a in range(c, amount + 1):
            dp[a] += dp[a - c]
    return dp[amount]`,
  java: `
int change(int amount, int[] coins) { //@1
    int[] dp = new int[amount + 1]; //@2
    dp[0] = 1; //@3
    for (int c : coins) { //@4
        for (int a = c; a <= amount; a++) { //@5
            dp[a] += dp[a - c]; //@6
        } //@5
    } //@4
    return dp[amount]; //@7
}`,
  easy: [
    [3, 'Seed dp[0] = 1: there is one way to make amount 0 (pick no coins).'],
    [6, 'For each coin, sweep amounts forward so the coin may be reused as many times as needed.'],
    [7, 'Return dp[amount] — the number of unique combinations.'],
  ],
  quiz: [
    {
      at: 1,
      q: 'Why does the coin loop stay outside the amount loop?',
      o: ['So each coin type is introduced once and combinations are not double-counted in different orders', 'Because coins must be sorted', 'To save memory'],
      a: 0,
      why: 'Putting amounts outside would count 1 + 2 and 2 + 1 as two different answers.',
    },
    {
      at: 3,
      q: 'Why does the inner loop walk forward (c to amount) instead of backwards?',
      o: ['Each coin has unlimited supply, so earlier updates in the same pass should be reusable', 'To skip even amounts', 'It is faster in Python'],
      a: 0,
      why: 'Forward updates let coin 2 form 2, then 4, then 6 in a single pass.',
    },
  ],
  want: '4',
  more: [[() => [6, [1, 2, 5]], '5'], [() => [3, [2]], '0']],
  build: {
    in: () => [5, [1, 2, 5]],
    lines: [
      [3, 'Seed the empty amount with 1 way.', 'dp[0] = 1 anchors all coin additions.'],
      [4, 'Iterate coins in the outer loop to avoid counting permutations.', 'Each coin layer is processed completely before the next.'],
      [5, 'Sweep amounts forward so coins can be reused.', 'From c up to amount, unlimited copies of c apply.'],
      [6, 'Add the number of ways to make a − c.', 'dp[a] grows by every combination that ends with coin c.'],
      [7, 'Return the total combinations for amount.', 'dp[amount] holds the final answer.'],
    ],
    traps: [
      [5, 'for (int a = amount; a >= c; a--) {', 'for a in range(amount, c - 1, -1):', 'Going backwards restricts every coin to at most one use instead of unlimited copies.'],
      [6, 'dp[a] = dp[a - c];', 'dp[a] = dp[a - c]', 'Overwriting wipes out the combinations built using earlier coins.'],
    ],
    view: { skin: { coins: 'coin' }, hide: ['amount'] },
  },
  run(t) {
    const amount = 5, coins = [1, 2, 5];
    const dp = Array(amount + 1).fill(0); dp[0] = 1;
    t('Seed base case', '1 way to make amount 0. We introduce coins one type at a time.', 3, arr('coins', coins, { skin: 'coin' }), arr('dp', dp, { hi: { 0: 'ok' } }), vars({ amount }));
    coins.forEach((c, idx) => {
      for (let a = c; a <= amount; a++) dp[a] += dp[a - c];
      t(`Allow coin ${c}`, `Sweep forward from ${c} to ${amount}. Ways now: [${dp.join(', ')}].`, 6, arr('coins', coins, { skin: 'coin', ptr: { idx }, hi: { [idx]: 'ok' } }), arr('dp', dp, { hi: rng(c, amount, 'on') }), vars({ coin: c }));
    });
    t('Total combinations', '4 ways: 5, 2+2+1, 2+1+1+1, 1+1+1+1+1.', 7, arr('coins', coins, { skin: 'coin' }), arr('dp', dp, { hi: { [amount]: 'ok' } }), vars({ answer: dp[amount] }));
  },
});

// ── 516. Longest Palindromic Subsequence ──────────────────────────────────────
addA2Z({
  n: 516, slug: 'longest-palindromic-subsequence', title: 'Longest Palindromic Subsequence', topic: TP, diff: 'Medium',
  ask: 'Find the length of the longest subsequence of s that reads the same forwards and backwards.',
  input: 's = "bbbab"',
  idea: 'Let dp[i][j] be the answer for substring s[i..j]. Every single character is length 1. If s[i] == s[j], wrap dp[i + 1][j − 1] with 2; otherwise take the better of dropping i or dropping j.',
  time: 'O(n²)', space: 'O(n²)',
  code: `
def longestPalindromeSubseq(s):
    n = len(s)
    dp = [[0] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        dp[i][i] = 1
        for j in range(i + 1, n):
            if s[i] == s[j]:
                dp[i][j] = dp[i + 1][j - 1] + 2
            else:
                dp[i][j] = max(dp[i + 1][j], dp[i][j - 1])
    return dp[0][n - 1]`,
  java: `
int longestPalindromeSubseq(String s) { //@1
    int n = s.length(); //@2
    int[][] dp = new int[n][n]; //@3
    for (int i = n - 1; i >= 0; i--) { //@4
        dp[i][i] = 1; //@5
        for (int j = i + 1; j < n; j++) { //@6
            if (s.charAt(i) == s.charAt(j)) { //@7
                dp[i][j] = dp[i + 1][j - 1] + 2; //@8
            } else { //@9
                dp[i][j] = Math.max(dp[i + 1][j], dp[i][j - 1]); //@10
            } //@9
        } //@6
    } //@4
    return dp[0][n - 1]; //@11
}`,
  easy: [
    [5, 'Walk start index i backwards from the end; every single letter dp[i][i] is a palindrome of length 1.'],
    [10, 'Matching ends add 2 to the inner substring dp[i+1][j−1]; mismatches keep the best of dropping either end.'],
    [11, 'Return dp[0][n − 1], covering the entire string.'],
  ],
  quiz: [
    {
      at: 2,
      q: 'Why does the outer loop run i from n − 1 down to 0?',
      o: ['dp[i][j] reads row i + 1, so later start indices must be solved first', 'Strings are stored backwards', 'To save space'],
      a: 0,
      why: 'Both transitions depend on dp[i + 1][...], which is already ready when moving bottom-to-top.',
    },
    {
      at: 6,
      q: 'When s[i] and s[j] match (with i < j), how much length do they add?',
      o: ['1', '2 (one for each end)', '0'],
      a: 1,
      why: 'Both characters join the palindrome on the left and right ends.',
    },
  ],
  want: '4',
  more: [[() => ['cbbd'], '2'], [() => ['a'], '1']],
  build: {
    in: () => ['bbbab'],
    lines: [
      [4, 'Walk i backwards so row i + 1 is already filled.', 'The outer loop builds substrings from shortest to longest.'],
      [5, 'What is the longest palindrome inside a single character?', 'The diagonal is filled with 1s.'],
      [7, 'Check whether the two outer letters match.', 'Branches between wrapping a match and shrinking one end.'],
      [8, 'Matching outer letters add 2 to the inner result.', 'dp[i+1][j−1] + 2 extends the palindrome on both ends.'],
      [10, 'Mismatch: drop either the left or right end and take the max.', 'Every interval stores its best palindromic subsequence.'],
    ],
    traps: [
      [4, 'for (int i = 0; i < n; i++) {', 'for i in range(n):', 'Walking forward reads dp[i + 1] before those rows have been computed.'],
      [8, 'dp[i][j] = dp[i + 1][j - 1] + 1;', 'dp[i][j] = dp[i + 1][j - 1] + 1', 'Two matching end characters add 2 to the length, not 1.'],
    ],
    view: { grid: ['dp'], hide: ['n', 's'] },
  },
  run(t) {
    const s = 'bbbab', n = s.length;
    const dp = Array.from({ length: n }, () => Array(n).fill(0));
    const lbls = [...s];
    t('Empty interval table', 'Row i is start index, column j is end index. Only i ≤ j matters.', 3, grid('dp', dp, { rows: lbls, cols: lbls }));
    for (let i = n - 1; i >= 0; i--) {
      dp[i][i] = 1;
      for (let j = i + 1; j < n; j++) {
        const same = s[i] === s[j];
        dp[i][j] = same ? dp[i + 1][j - 1] + 2 : Math.max(dp[i + 1][j], dp[i][j - 1]);
        const hi = same ? { [`${i + 1},${j - 1}`]: 'on', [`${i},${j}`]: 'ok' } : { [`${i + 1},${j}`]: 'on', [`${i},${j - 1}`]: 'on', [`${i},${j}`]: 'ok' };
        t(`s[${i}..${j}] = "${s.slice(i, j + 1)}"`, same ? `"${s[i]}" matches "${s[j]}": ${dp[i + 1][j - 1]} + 2 = ${dp[i][j]}.` : `Ends differ: max(${dp[i + 1][j]}, ${dp[i][j - 1]}) = ${dp[i][j]}.`, same ? 8 : 10, grid('dp', dp, { rows: lbls, cols: lbls, hi }));
      }
    }
    t('Full string answer', `Longest palindromic subsequence of "${s}" has length ${dp[0][n - 1]} ("bbbb").`, 11, grid('dp', dp, { rows: lbls, cols: lbls, hi: { [`0,${n - 1}`]: 'ok' } }), vars({ answer: dp[0][n - 1] }));
  },
});

// ── 1312. Minimum Insertion Steps to Make a String Palindrome ────────────────
addA2Z({
  n: 1312, slug: 'minimum-insertion-steps-to-make-a-string-palindrome', title: 'Minimum insertions to make string palindrome', topic: TP, diff: 'Hard',
  ask: 'You may insert any character anywhere in s. Find the minimum insertions needed to turn s into a palindrome.',
  input: 's = "mbadm"',
  idea: 'Keep the longest palindromic subsequence (which equals LCS(s, reversed(s))). Every remaining character needs exactly one matching partner inserted, so answer = len(s) − LPS.',
  time: 'O(n²)', space: 'O(n²)',
  code: `
def minInsertions(s):
    n = len(s)
    t = s[::-1]
    dp = [[0] * (n + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        for j in range(1, n + 1):
            if s[i - 1] == t[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return n - dp[n][n]`,
  java: `
int minInsertions(String s) { //@1
    int n = s.length(); //@2
    String t = new StringBuilder(s).reverse().toString(); //@3
    int[][] dp = new int[n + 1][n + 1]; //@4
    for (int i = 1; i <= n; i++) { //@5
        for (int j = 1; j <= n; j++) { //@6
            if (s.charAt(i - 1) == t.charAt(j - 1)) { //@7
                dp[i][j] = dp[i - 1][j - 1] + 1; //@8
            } else { //@9
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]); //@10
            } //@9
        } //@6
    } //@5
    return n - dp[n][n]; //@11
}`,
  easy: [
    [3, 'Reverse s into t so finding the longest palindrome becomes a standard LCS table.'],
    [10, 'Fill the LCS table: match adds 1 to the diagonal, mismatch takes max of above and left.'],
    [11, 'Subtract the longest palindrome length from n — every unmatched character needs 1 insertion.'],
  ],
  quiz: [
    {
      at: 2,
      q: 'Why does LCS(s, reverse(s)) equal the longest palindromic subsequence of s?',
      o: ['A subsequence that matches s in reverse order reads the same forwards and backwards', 'Because LCS always returns even numbers', 'Reversing removes duplicates'],
      a: 0,
      why: 'Every common subsequence between s and its reverse is palindromic.',
    },
    {
      at: 8,
      q: 'For "mbadm" (length 5, LPS = 3), how many insertions are needed?',
      o: ['3', '2', '1'],
      a: 1,
      why: '5 − 3 = 2 insertions (for example turning "mbadm" into "mbdadbm").',
    },
  ],
  want: '2',
  more: [[() => ['zzazz'], '0'], [() => ['aaba'], '1'], [() => ['abc'], '2']],
  build: {
    in: () => ['mbadm'],
    lines: [
      [3, 'Create the reversed string to run LCS against.', 't is s reversed.'],
      [7, 'Compare the current pair of characters.', 'Branches between a diagonal match and dropping one character.'],
      [8, 'Match: extend the diagonal by 1.', 'Both letters are consumed together.'],
      [10, 'Mismatch: keep the longer of above or left.', 'The table now computes LPS = LCS(s, reverse(s)).'],
      [11, 'How many characters still need a mirror copy?', 'n − dp[n][n] gives the minimum insertions.'],
    ],
    traps: [
      [8, 'dp[i][j] = dp[i - 1][j] + 1;', 'dp[i][j] = dp[i - 1][j] + 1', 'A match consumes one letter from BOTH strings, so read the diagonal dp[i−1][j−1].'],
      [11, 'return dp[n][n];', 'return dp[n][n]', 'That is the length of the palindrome already present, not how many letters to insert.'],
    ],
    view: { grid: ['dp'], words: ['s', 't'], hide: ['n', 's', 't'] },
  },
  run(t) {
    const s = 'mbadm', rev = 'mdabm', n = s.length;
    const dp = Array.from({ length: n + 1 }, () => Array(n + 1).fill(0));
    const o = { rows: ['∅', ...s], cols: ['∅', ...rev] };
    t('Reverse to find LPS', 'LCS("mbadm", "mdabm") finds the longest palindromic subsequence.', 3, grid('dp', dp, o));
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= n; j++) {
        const same = s[i - 1] === rev[j - 1];
        dp[i][j] = same ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
        if (same || i === n) {
          t(`"${s[i - 1]}" vs "${rev[j - 1]}"`, same ? `Match! Diagonal + 1 = ${dp[i][j]}.` : `Mismatch: max(${dp[i - 1][j]}, ${dp[i][j - 1]}) = ${dp[i][j]}.`, same ? 8 : 10, grid('dp', dp, { ...o, hi: same ? { [`${i - 1},${j - 1}`]: 'on', [`${i},${j}`]: 'ok' } : { [`${i - 1},${j}`]: 'on', [`${i},${j - 1}`]: 'on', [`${i},${j}`]: 'ok' } }));
        }
      }
    }
    t('Subtract from length', `LPS is ${dp[n][n]} ("mam" / "mbm"). Insertions needed: ${n} − ${dp[n][n]} = ${n - dp[n][n]}.`, 11, grid('dp', dp, { ...o, hi: { [`${n},${n}`]: 'ok' } }), vars({ len: n, lps: dp[n][n], answer: n - dp[n][n] }));
  },
});

// ── 583. Delete Operation for Two Strings ─────────────────────────────────────
addA2Z({
  n: 583, slug: 'delete-operation-for-two-strings', title: 'Minimum Insertions/Deletions to Convert String', topic: TP, diff: 'Medium',
  ask: 'In one step you may delete one character from either string. What is the minimum number of deletions to make both strings equal?',
  input: 'a = "sea", b = "eat"',
  idea: 'The longest string you can keep is their LCS. Everything outside the LCS must be removed from a and from b, giving m + n − 2 · LCS.',
  time: 'O(m · n)', space: 'O(m · n)',
  code: `
def minDistance(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return m + n - 2 * dp[m][n]`,
  java: `
int minDistance(String a, String b) { //@1
    int m = a.length(), n = b.length(); //@2
    int[][] dp = new int[m + 1][n + 1]; //@3
    for (int i = 1; i <= m; i++) { //@4
        for (int j = 1; j <= n; j++) { //@5
            if (a.charAt(i - 1) == b.charAt(j - 1)) { //@6
                dp[i][j] = dp[i - 1][j - 1] + 1; //@7
            } else { //@8
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]); //@9
            } //@8
        } //@5
    } //@4
    return m + n - 2 * dp[m][n]; //@10
}`,
  easy: [
    [3, 'Build an (m + 1) × (n + 1) LCS table starting at zeros.'],
    [9, 'Fill the table: matching characters add 1 to the diagonal; mismatches take max of above or left.'],
    [10, 'Delete everything except the LCS from both strings: (m − lcs) + (n − lcs) = m + n − 2 · lcs.'],
  ],
  quiz: [
    {
      at: 2,
      q: 'If LCS("sea", "eat") = 2 ("ea"), how many deletions turn both into "ea"?',
      o: ['1', '2 (delete "s" from "sea" and "t" from "eat")', '4'],
      a: 1,
      why: '(3 − 2) + (3 − 2) = 2 deletions total.',
    },
    {
      at: 8,
      q: 'Why is the LCS multiplied by 2 in m + n − 2 * dp[m][n]?',
      o: ['Because the shared characters are kept in both a and b', 'Each deletion counts twice', 'There are two loops'],
      a: 0,
      why: 'We delete (m − lcs) from a and (n − lcs) from b, which simplifies to m + n − 2 · lcs.',
    },
  ],
  want: '2',
  more: [[() => ['abc', 'ac'], '1'], [() => ['ab', 'cd'], '4']],
  build: {
    in: () => ['sea', 'eat'],
    lines: [
      [3, 'Allocate the zero-initialized LCS table.', 'Row 0 and column 0 represent empty prefixes.'],
      [6, 'Compare the current pair of characters.', 'Handles matching vs mismatching letters.'],
      [7, 'Equal letters grow the common subsequence by 1.', 'Diagonal cell plus 1 records the match.'],
      [9, 'Mismatch: skip one letter from a or b and keep the best.', 'Every cell holds the LCS of its prefixes.'],
      [10, 'Count the characters deleted from both strings.', 'm + n − 2 * dp[m][n] leaves only the LCS in each.'],
    ],
    traps: [
      [7, 'dp[i][j] = dp[i - 1][j - 1];', 'dp[i][j] = dp[i - 1][j - 1]', 'Forgetting + 1 means matches never increase the LCS length.'],
      [10, 'return m + n - dp[m][n];', 'return m + n - dp[m][n]', 'The LCS characters are kept in BOTH strings, so subtract dp[m][n] twice.'],
    ],
    view: { grid: ['dp'], words: ['a', 'b'], hide: ['m', 'n', 'a', 'b'] },
  },
  run(t) {
    const a = 'sea', b = 'eat', m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    const o = { rows: ['∅', ...a], cols: ['∅', ...b] };
    t('Empty prefix borders', 'Find LCS("sea", "eat") first.', 3, grid('dp', dp, o));
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const same = a[i - 1] === b[j - 1];
        dp[i][j] = same ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
        t(`"${a[i - 1]}" vs "${b[j - 1]}"`, same ? `Match! Diagonal + 1 = ${dp[i][j]}.` : `Different: max(${dp[i - 1][j]}, ${dp[i][j - 1]}) = ${dp[i][j]}.`, same ? 7 : 9, grid('dp', dp, { ...o, hi: same ? { [`${i - 1},${j - 1}`]: 'on', [`${i},${j}`]: 'ok' } : { [`${i - 1},${j}`]: 'on', [`${i},${j - 1}`]: 'on', [`${i},${j}`]: 'ok' } }));
      }
    }
    const ans = m + n - 2 * dp[m][n];
    t('Total deletions', `Keep "ea" (length ${dp[m][n]}). Delete ${m} + ${n} − 2×${dp[m][n]} = ${ans} characters.`, 10, grid('dp', dp, { ...o, hi: { [`${m},${n}`]: 'ok' } }), vars({ lcs: dp[m][n], answer: ans }));
  },
});

// ── 1092. Shortest Common Supersequence ───────────────────────────────────────
addA2Z({
  n: 1092, slug: 'shortest-common-supersequence', title: 'Shortest Common Supersequence', topic: TP, diff: 'Hard',
  ask: 'Return the shortest string that contains both a and b as subsequences.',
  input: 'a = "abac", b = "cab"',
  idea: 'Fill the LCS table, then walk backwards from (m, n) to (0, 0). Emit a matched character once diagonally; on a mismatch, step toward the larger LCS neighbor and emit the dropped character. Append any leftovers and reverse.',
  time: 'O(m · n)', space: 'O(m · n)',
  code: `
def shortestCommonSupersequence(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    res = []
    i, j = m, n
    while i > 0 and j > 0:
        if a[i - 1] == b[j - 1]:
            res.append(a[i - 1])
            i -= 1
            j -= 1
        elif dp[i - 1][j] >= dp[i][j - 1]:
            res.append(a[i - 1])
            i -= 1
        else:
            res.append(b[j - 1])
            j -= 1
    while i > 0:
        res.append(a[i - 1])
        i -= 1
    while j > 0:
        res.append(b[j - 1])
        j -= 1
    return "".join(reversed(res))`,
  java: `
String shortestCommonSupersequence(String a, String b) { //@1
    int m = a.length(), n = b.length(); //@2
    int[][] dp = new int[m + 1][n + 1]; //@3
    for (int i = 1; i <= m; i++) { //@4
        for (int j = 1; j <= n; j++) { //@5
            if (a.charAt(i - 1) == b.charAt(j - 1)) { //@6
                dp[i][j] = dp[i - 1][j - 1] + 1; //@7
            } else { //@8
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]); //@9
            } //@8
        } //@5
    } //@4
    StringBuilder res = new StringBuilder(); //@10
    int i = m, j = n; //@11
    while (i > 0 && j > 0) { //@12
        if (a.charAt(i - 1) == b.charAt(j - 1)) { //@13
            res.append(a.charAt(i - 1)); //@14
            i--; j--; //@15,16
        } else if (dp[i - 1][j] >= dp[i][j - 1]) { //@17
            res.append(a.charAt(i - 1)); //@18
            i--; //@19
        } else { //@20
            res.append(b.charAt(j - 1)); //@21
            j--; //@22
        } //@13
    } //@12
    while (i > 0) { res.append(a.charAt(i - 1)); i--; } //@23,24,25
    while (j > 0) { res.append(b.charAt(j - 1)); j--; } //@26,27,28
    return res.reverse().toString(); //@29
}`,
  easy: [
    [9, 'Fill the standard LCS table for a and b.'],
    [22, 'Walk back from (m, n): emit matching characters once (diagonally); otherwise follow the bigger LCS neighbor and emit the character you leave behind.'],
    [29, 'Drain whichever string still has prefix letters left, then reverse the result.'],
  ],
  quiz: [
    {
      at: 3,
      q: 'Why do matching letters only get appended once during backtracking?',
      o: ['One shared copy satisfies both strings at the same time', 'To keep the strings separate', 'Because the other copy is in res already'],
      a: 0,
      why: 'Sharing the LCS characters is what makes the supersequence as short as possible (m + n − LCS).',
    },
    {
      at: 6,
      q: 'Why must we reverse res at the end?',
      o: ['Because backtracking walks from the end (m, n) back to the start (0, 0)', 'To match b first', 'So Java StringBuilder compiles'],
      a: 0,
      why: 'Characters are collected right-to-left, so reversing restores left-to-right order.',
    },
  ],
  want: '"cabac"',
  more: [[() => ['abc', 'ac'], '"abc"'], [() => ['ab', 'cd'], '"cdab"']],
  build: {
    in: () => ['abac', 'cab'],
    lines: [
      [7, 'When two letters match, extend the diagonal LCS cell.', 'The LCS table records every shared subsequence.'],
      [13, 'While backtracking, check whether the current letters match.', 'Matches advance both pointers and emit one shared letter.'],
      [17, 'On a mismatch, step toward the neighbor with the larger LCS.', 'Preserves the longest shared core while emitting the skipped letter.'],
      [23, 'Append any leftover prefix characters from string a.', 'Covers the case where b finishes before a.'],
      [29, 'Flip the collected characters back into forward order.', 'Returns the shortest common supersequence.'],
    ],
    traps: [
      [17, '} else if (dp[i - 1][j] <= dp[i][j - 1]) {', 'elif dp[i - 1][j] <= dp[i][j - 1]:', 'Stepping toward the smaller LCS branch throws away shared letters and produces a longer string.'],
      [29, 'return res.toString();', 'return "".join(res)', 'Backtracking records characters from end to start, so forgetting reverse leaves the answer backwards.'],
    ],
    view: { grid: ['dp'], words: ['a', 'b'], hide: ['m', 'n', 'a', 'b', 'res'] },
  },
  run(t) {
    const a = 'abac', b = 'cab', m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    const o = { rows: ['∅', ...a], cols: ['∅', ...b] };
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
    t('LCS table built', 'LCS("abac", "cab") has length 2 ("ab"). Now backtrack from (4, 3).', 9, grid('dp', dp, { ...o, hi: { '4,3': 'on' } }));
    const res = [], trail = { '4,3': 'ok' };
    let i = m, j = n;
    while (i > 0 && j > 0) {
      if (a[i - 1] === b[j - 1]) {
        res.push(a[i - 1]); i--; j--; trail[`${i},${j}`] = 'ok';
        t(`Match "${res.at(-1)}"`, `Take diagonal to (${i}, ${j}) and emit "${res.at(-1)}" once.`, 14, grid('dp', dp, { ...o, hi: { ...trail } }), arr('res', res));
      } else if (dp[i - 1][j] >= dp[i][j - 1]) {
        res.push(a[i - 1]); i--; trail[`${i},${j}`] = 'on';
        t(`Take "${res.at(-1)}" from a`, `Above (${dp[i][j]}) ≥ left (${dp[i + 1][j - 1]}). Move up to (${i}, ${j}).`, 18, grid('dp', dp, { ...o, hi: { ...trail } }), arr('res', res));
      } else {
        res.push(b[j - 1]); j--; trail[`${i},${j}`] = 'on';
        t(`Take "${res.at(-1)}" from b`, `Left wins. Move left to (${i}, ${j}).`, 21, grid('dp', dp, { ...o, hi: { ...trail } }), arr('res', res));
      }
    }
    while (i > 0) { res.push(a[i - 1]); i--; trail[`${i},${j}`] = 'on'; }
    while (j > 0) { res.push(b[j - 1]); j--; trail[`${i},${j}`] = 'on'; }
    const ans = [...res].reverse().join('');
    t('Reverse to finish', `Leftover prefix added, then reversed: "${ans}" contains both "abac" and "cab".`, 29, grid('dp', dp, { ...o, hi: { ...trail } }), arr('res', res, { hi: all(res.length, 'ok') }), vars({ answer: `"${ans}"` }));
  },
});

// ── 115. Distinct Subsequences ────────────────────────────────────────────────
addA2Z({
  n: 115, slug: 'distinct-subsequences', title: 'Distinct Subsequences', topic: TP, diff: 'Hard',
  ask: 'Count the number of distinct subsequences of s that equal t.',
  input: 's = "babgbag", t = "bag"',
  idea: 'dp[i][j] counts ways to form t[:i] from s[:j]. An empty target is always formed in 1 way. You may always skip s[j − 1]; if it matches t[i − 1], also add dp[i − 1][j − 1].',
  time: 'O(|t| · |s|)', space: 'O(|t| · |s|)',
  code: `
def numDistinct(s, t):
    m, n = len(s), len(t)
    dp = [[0] * (m + 1) for _ in range(n + 1)]
    for j in range(m + 1):
        dp[0][j] = 1
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            dp[i][j] = dp[i][j - 1]
            if t[i - 1] == s[j - 1]:
                dp[i][j] += dp[i - 1][j - 1]
    return dp[n][m]`,
  java: `
int numDistinct(String s, String t) { //@1
    int m = s.length(), n = t.length(); //@2
    int[][] dp = new int[n + 1][m + 1]; //@3
    for (int j = 0; j <= m; j++) { //@4
        dp[0][j] = 1; //@5
    } //@4
    for (int i = 1; i <= n; i++) { //@6
        for (int j = 1; j <= m; j++) { //@7
            dp[i][j] = dp[i][j - 1]; //@8
            if (t.charAt(i - 1) == s.charAt(j - 1)) { //@9
                dp[i][j] += dp[i - 1][j - 1]; //@10
            } //@9
        } //@7
    } //@6
    return dp[n][m]; //@11
}`,
  easy: [
    [5, 'Row 0 is all 1s because there is exactly one way to build an empty target string: delete everything.'],
    [10, 'Always carry over the count from skipping s[j − 1]. If letters match, also add the diagonal (using both letters).'],
    [11, 'Return dp[n][m], the count using both full strings.'],
  ],
  quiz: [
    {
      at: 1,
      q: 'Why is the entire first row (empty target t) initialized to 1?',
      o: ['Every prefix of s forms the empty string in exactly 1 way (pick nothing)', 'To match s length', 'To avoid division by zero'],
      a: 0,
      why: 'Without seeding row 0 with 1s, every diagonal addition would stay 0.',
    },
    {
      at: 7,
      q: 'When s[j − 1] matches t[i − 1], why do we ADD dp[i − 1][j − 1] instead of replacing dp[i][j − 1]?',
      o: ['We can either use s[j − 1] to match t[i − 1], or skip s[j − 1] and use an earlier copy', 'To double the answer', 'Because strings may differ in case'],
      a: 0,
      why: 'Both choices produce valid distinct subsequences, so their counts add together.',
    },
  ],
  want: '5',
  more: [[() => ['rabbbit', 'rabbit'], '3'], [() => ['ab', 'c'], '0']],
  build: {
    in: () => ['babgbag', 'bag'],
    lines: [
      [5, 'How many ways form an empty target from any prefix of s?', 'Row 0 is seeded with 1s.'],
      [8, 'Carry forward the count from skipping s[j − 1].', 'You can always ignore the newest letter of s.'],
      [9, 'When can we also use s[j − 1] to match t[i − 1]?', 'Checks whether the two current letters match.'],
      [10, 'Add the ways that formed the shorter target from the shorter source.', 'Combines skip (left) and match (diagonal).'],
      [11, 'Return the final count using both full strings.', 'dp[n][m] holds the number of distinct subsequences.'],
    ],
    traps: [
      [5, 'dp[0][j] = 0;', 'dp[0][j] = 0', 'With row 0 stuck at 0, nothing can ever accumulate above 0.'],
      [10, 'dp[i][j] += dp[i - 1][j];', 'dp[i][j] += dp[i - 1][j]', 'Using s[j − 1] consumes it, so you must read dp[i − 1][j − 1], not dp[i − 1][j].'],
    ],
    view: { grid: ['dp'], words: ['t', 's'], hide: ['m', 'n', 's', 't'] },
  },
  run(t) {
    const s = 'babgbag', tgt = 'bag', m = s.length, n = tgt.length;
    const dp = Array.from({ length: n + 1 }, (_, i) => Array(m + 1).fill(i === 0 ? 1 : 0));
    const o = { rows: ['∅', ...tgt], cols: ['∅', ...s] };
    t('Empty target base case', 'Row 0 is all 1s: skipping every letter of s always gives ∅.', 5, grid('dp', dp, { ...o, hi: Object.fromEntries(Array.from({ length: m + 1 }, (_, j) => [`0,${j}`, 'ok'])) }));
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= m; j++) {
        dp[i][j] = dp[i][j - 1];
        const same = tgt[i - 1] === s[j - 1];
        if (same) dp[i][j] += dp[i - 1][j - 1];
        if (same) {
          t(`Match "${s[j - 1]}" at (${i}, ${j})`, `Skip (${dp[i][j - 1]}) + match diagonal (${dp[i - 1][j - 1]}) = ${dp[i][j]}.`, 10, grid('dp', dp, { ...o, hi: { [`${i},${j - 1}`]: 'on', [`${i - 1},${j - 1}`]: 'on', [`${i},${j}`]: 'ok' } }));
        }
      }
      t(`Finished target "${tgt.slice(0, i)}"`, `Row ${i}: [${dp[i].join(', ')}].`, 8, grid('dp', dp, { ...o, hi: Object.fromEntries(Array.from({ length: m + 1 }, (_, j) => [`${i},${j}`, 'on'])) }));
    }
    t('Distinct ways found', `"bag" appears ${dp[n][m]} times as a subsequence of "babgbag".`, 11, grid('dp', dp, { ...o, hi: { [`${n},${m}`]: 'ok' } }), vars({ answer: dp[n][m] }));
  },
});
