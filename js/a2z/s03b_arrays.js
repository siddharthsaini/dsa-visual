import { addA2Z } from './reg.js';
import { arr, vars, map, grid, ivals, all, rng } from '../trace.js';

const T = 'Step 3 : Solve Problems on Arrays [Easy -> Medium -> Hard]';

// 1. 73 - Set Matrix Zeros
addA2Z({
  n: 73, slug: 'set-matrix-zeroes', title: 'Set Matrix Zeros', topic: T, diff: 'Medium',
  ask: 'Given an m × n matrix, if an element is 0, set its entire row and column to 0 in place.',
  input: 'matrix = [[1, 1, 1], [1, 0, 1], [1, 1, 1]]',
  idea: 'Use the first row and first column as markers so we need no extra grid. One flag remembers whether column 0 itself must become 0.',
  time: 'O(m · n)', space: 'O(1)',
  code: `
def setZeroes(matrix):
    m, n = len(matrix), len(matrix[0])
    col0 = False
    for r in range(m):
        if matrix[r][0] == 0:
            col0 = True
        for c in range(1, n):
            if matrix[r][c] == 0:
                matrix[r][0] = matrix[0][c] = 0
    for r in range(m - 1, -1, -1):
        for c in range(n - 1, 0, -1):
            if matrix[r][0] == 0 or matrix[0][c] == 0:
                matrix[r][c] = 0
        if col0:
            matrix[r][0] = 0
    return matrix`,
  java: `
public int[][] setZeroes(int[][] matrix) { //@1
    int m = matrix.length, n = matrix[0].length; //@2
    boolean col0 = false; //@3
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
}`,
  easy: [
    [3, 'Borrow the top row and left column as a checklist of rows and columns to wipe. Keep one separate flag for column 0.'],
    [9, 'Scan every cell. Whenever you see a 0, mark its row header (left edge) and column header (top edge) with 0.'],
    [16, 'Walk backwards so the headers stay intact while filling in zeros. Wipe column 0 last using the flag.'],
  ],
  quiz: [
    { at: 2, q: 'We found a 0 at (1, 1). Why mark (1, 0) and (0, 1) instead of wiping right away?', o: ['Wiping now would create fake 0s that wipe other rows', 'It makes the matrix smaller'], a: 0, why: 'A freshly written 0 looks identical to an original 0, so later steps would wipe the whole grid.' },
    { at: 4, q: 'Why does the second pass go from the bottom-right back to the top-left?', o: ['Java requires backward loops', 'So row 0 and col 0 markers are read before being overwritten'], a: 1, why: 'If we overwrote row 0 or col 0 early, cells later in the loop would read the wrong markers.' },
  ],
  build: {
    in: () => [[[1, 1, 1], [1, 0, 1], [1, 1, 1]]],
    lines: [
      [6, 'Column 0 has its own flag because cell (0, 0) belongs to row 0. Set it when a 0 is in column 0.', 'We remember whether column 0 must be wiped, without marking inner zeros yet.'],
      [9, 'When a cell is 0, record it in its row header and column header.', 'Both passes have headers ready, but the second pass does not run backwards or fill zeros yet.'],
      [10, 'Walk rows backwards so row 0 markers stay safe until the end.', 'The second pass moves bottom-up, checking nothing inside yet.'],
      [12, 'A cell becomes 0 if either its row marker or its column marker is 0.', 'The whole inner grid and headers are updated correctly.'],
      [15, 'Finally, if column 0 originally held a 0, zero out matrix[r][0].', 'Every marked row, column, and column 0 is zeroed in place.'],
    ],
    traps: [
      [9, 'matrix[r][c] = 0;', 'matrix[r][c] = 0', 'The cell is already 0. We need to mark matrix[r][0] and matrix[0][c] so the whole row and column know to turn 0.'],
      [12, 'if (matrix[r][0] == 0 && matrix[0][c] == 0) {', 'if matrix[r][0] == 0 and matrix[0][c] == 0:', 'Using "and" only zeros the cell if both its row and column had a 0. Either one is enough, so it must be "or".'],
    ],
    view: { grid: ['matrix'], hide: ['m', 'n'] },
  },
  want: '[[1, 0, 1], [0, 0, 0], [1, 0, 1]]',
  more: [
    [[[[0, 1, 2, 0], [3, 4, 5, 2], [1, 3, 1, 5]]], '[[0, 0, 0, 0], [0, 4, 5, 0], [0, 3, 1, 0]]'],
  ],
  run(t) {
    const g = [[1, 1, 1], [1, 0, 1], [1, 1, 1]];
    const m = g.length, n = g[0].length;
    let col0 = false;
    t('Start grid', 'We want to zero row 1 and col 1 using no extra matrix — row 0 and col 0 will hold the flags.', 2, grid('matrix', g, { hi: { '1,1': 'bad' } }), vars({ col0 }));
    for (let r = 0; r < m; r++) {
      if (g[r][0] === 0) {
        col0 = true;
        t(`Mark col0 at (${r}, 0)`, `Cell (${r}, 0) is 0, so set \`col0 = True\`.`, 6, grid('matrix', g, { hi: { [`${r},0`]: 'bad' } }), vars({ r, col0 }));
      }
      for (let c = 1; c < n; c++) {
        if (g[r][c] === 0) {
          g[r][0] = 0; g[0][c] = 0;
          t(`Mark (${r}, ${c})`, `Found 0 at (${r}, ${c}). Write 0 into row marker (${r}, 0) and col marker (0, ${c}).`, 9, grid('matrix', g, { hi: { [`${r},${c}`]: 'bad', [`${r},0`]: 'on', [`0,${c}`]: 'on' } }), vars({ r, c, col0 }));
        }
      }
    }
    t('Markers ready', 'Row 0 and col 0 now remember every row and column to zero. Walk backwards to avoid clobbering them.', 10, grid('matrix', g, { hi: { '1,0': 'on', '0,1': 'on' } }), vars({ col0 }));
    for (let r = m - 1; r >= 0; r--) {
      for (let c = n - 1; c >= 1; c--) {
        if (g[r][0] === 0 || g[0][c] === 0) {
          g[r][c] = 0;
          t(`Zero (${r}, ${c})`, `Row marker (${r}, 0) is ${g[r][0]} or col marker (0, ${c}) is ${g[0][c]}, so set (${r}, ${c}) = 0.`, 13, grid('matrix', g, { hi: { [`${r},${c}`]: 'ok', [`${r},0`]: 'on', [`0,${c}`]: 'on' } }), vars({ r, c, col0 }));
        }
      }
      if (col0) {
        g[r][0] = 0;
      }
    }
    const done = {};
    for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) done[`${r},${c}`] = g[r][c] === 0 ? 'ok' : 'dim';
    t('Done', 'Every row and column containing an original 0 is now zeroed in place.', 16, grid('matrix', g, { hi: done }), vars({ col0 }));
  },
});

// 2. 48 - Rotate Matrix by 90 degrees
addA2Z({
  n: 48, slug: 'rotate-image', title: 'Rotate Matrix by 90 degrees', topic: T, diff: 'Medium',
  ask: 'Rotate an n × n 2D matrix by 90 degrees clockwise in place.',
  input: 'matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]',
  idea: 'Rotating 90° clockwise is two simple steps: transpose across the main diagonal, then reverse every row.',
  time: 'O(n²)', space: 'O(1)',
  code: `
def rotate(matrix):
    n = len(matrix)
    for i in range(n):
        for j in range(i + 1, n):
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
    for row in matrix:
        row.reverse()
    return matrix`,
  java: `
public int[][] rotate(int[][] matrix) { //@1
    int n = matrix.length; //@2
    for (int i = 0; i < n; i++) { //@3
        for (int j = i + 1; j < n; j++) { //@4
            int tmp = matrix[i][j]; matrix[i][j] = matrix[j][i]; matrix[j][i] = tmp; //@5
        }
    }
    for (int[] row : matrix) { //@6
        for (int l = 0, r = n - 1; l < r; l++, r--) { //@7
            int tmp = row[l]; row[l] = row[r]; row[r] = tmp; //@7
        }
    }
    return matrix; //@8
}`,
  easy: [
    [2, 'Find the side length n of the square matrix.'],
    [5, 'Transpose: swap every cell above the main diagonal with its mirror below it.'],
    [8, 'Reverse each row left to right. Transpose + reverse = 90° clockwise.'],
  ],
  quiz: [
    { at: 2, q: 'Why does the inner loop start at j = i + 1 instead of j = 0?', o: ['To avoid swapping every pair twice (which undoes it)', 'Because the diagonal is always 0'], a: 0, why: 'Swapping (i, j) with (j, i) and later (j, i) with (i, j) puts both values right back where they started.' },
    { at: 5, q: 'After transposing, what turns the matrix into a 90° clockwise rotation?', o: ['Reverse each row', 'Reverse each column'], a: 0, why: 'Reversing each row puts the old bottom row on the left and the old top row on the right. Reversing columns gives 90° counter-clockwise.' },
  ],
  build: {
    in: () => [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]],
    lines: [
      [4, 'Only walk the upper triangle above the diagonal so each pair swaps once.', 'The loop bounds are right, but no swap happens inside yet.'],
      [5, 'Swap cell (i, j) with its mirror (j, i) across the diagonal.', 'The matrix is transposed; columns have become rows.'],
      [6, 'Now visit every row in the transposed matrix.', 'Rows are visited, but not reversed yet.'],
      [7, 'Reverse each row left to right to complete the clockwise turn.', 'The matrix is rotated 90° clockwise in place.'],
    ],
    traps: [
      [4, 'for (int j = 0; j < n; j++) {', 'for j in range(n):', 'Looping over the whole row swaps every pair twice, leaving the matrix un-transposed.'],
      [7, 'Collections.reverse(Arrays.asList(matrix));', 'matrix.reverse()', 'Reversing the order of rows rotates 90° counter-clockwise instead of clockwise.'],
    ],
    view: { grid: ['matrix'], hide: ['n'] },
  },
  want: '[[7, 4, 1], [8, 5, 2], [9, 6, 3]]',
  more: [
    [[[[1, 2], [3, 4]]], '[[3, 1], [4, 2]]'],
  ],
  run(t) {
    const g = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
    const n = g.length;
    t('Original matrix', 'Two simple moves rotate 90° clockwise in place: transpose, then reverse each row.', 2, grid('matrix', g));
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const a = g[i][j], b = g[j][i];
        g[i][j] = b; g[j][i] = a;
        t(`Swap (${i},${j}) & (${j},${i})`, `Swap ${a} and ${b} across the main diagonal.`, 5, grid('matrix', g, { hi: { [`${i},${j}`]: 'on', [`${j},${i}`]: 'on' } }), vars({ i, j }));
      }
    }
    t('Transposed', 'Every row is now a column. Next, reverse each row left to right.', 6, grid('matrix', g, { hi: { '0,0': 'dim', '1,1': 'dim', '2,2': 'dim' } }));
    for (let r = 0; r < n; r++) {
      g[r].reverse();
      const hi = {};
      for (let c = 0; c < n; c++) hi[`${r},${c}`] = 'ok';
      t(`Reverse row ${r}`, `Row ${r} becomes [${g[r].join(', ')}].`, 7, grid('matrix', g, { hi }), vars({ row: r }));
    }
    const done = {};
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) done[`${r},${c}`] = 'ok';
    t('Rotated 90° clockwise', 'Transpose + reverse rows rotated the matrix in place with O(1) extra space.', 8, grid('matrix', g, { hi: done }));
  },
});

// 3. 54 - Spiral Matrix
addA2Z({
  n: 54, slug: 'spiral-matrix', title: 'Print the matrix in spiral manner', topic: T, diff: 'Medium',
  ask: 'Return all elements of an m × n matrix in clockwise spiral order.',
  input: 'matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]',
  idea: 'Track four shrinking walls: top, bot, left, right. Peel one edge at a time and pull its wall inward until the walls cross.',
  time: 'O(m · n)', space: 'O(1)',
  code: `
def spiralOrder(matrix):
    top, bot = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    out = []
    while top <= bot and left <= right:
        for c in range(left, right + 1):
            out.append(matrix[top][c])
        top += 1
        for r in range(top, bot + 1):
            out.append(matrix[r][right])
        right -= 1
        if top <= bot:
            for c in range(right, left - 1, -1):
                out.append(matrix[bot][c])
            bot -= 1
        if left <= right:
            for r in range(bot, top - 1, -1):
                out.append(matrix[r][left])
            left += 1
    return out`,
  java: `
public List<Integer> spiralOrder(int[][] matrix) { //@1
    int top = 0, bot = matrix.length - 1; //@2
    int left = 0, right = matrix[0].length - 1; //@3
    List<Integer> out = new ArrayList<>(); //@4
    while (top <= bot && left <= right) { //@5
        for (int c = left; c <= right; c++) { //@6
            out.add(matrix[top][c]); //@7
        }
        top++; //@8
        for (int r = top; r <= bot; r++) { //@9
            out.add(matrix[r][right]); //@10
        }
        right--; //@11
        if (top <= bot) { //@12
            for (int c = right; c >= left; c--) { //@13
                out.add(matrix[bot][c]); //@14
            }
            bot--; //@15
        }
        if (left <= right) { //@16
            for (int r = bot; r >= top; r--) { //@17
                out.add(matrix[r][left]); //@18
            }
            left++; //@19
        }
    }
    return out; //@20
}`,
  easy: [
    [4, 'Set four walls around the matrix: top, bottom, left, and right.'],
    [11, 'Walk across the top edge and down the right edge, pulling each wall in once read.'],
    [20, 'If rows or columns still remain, walk back along the bottom and up the left. Stop when walls cross.'],
  ],
  quiz: [
    { at: 3, q: 'We just read the top row (1, 2, 3) and incremented top. Where does the right-edge loop start?', o: ['At row 0 (value 3)', 'At row 1 (value 6)'], a: 1, why: 'Pulling top down by 1 means the corner value 3 is never added twice.' },
    { at: 5, q: 'Why guard the bottom-row walk with `if top <= bot`?', o: ['In a single remaining row, the top walk already read it', 'To skip even-numbered rows'], a: 0, why: 'After `top += 1`, a 1-row strip has `top > bot`. Walking the bottom would read the same cells backwards.' },
  ],
  build: {
    in: () => [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]],
    lines: [
      [8, 'After sweeping the top row, pull the top wall down so the corner is not reread.', 'Top shrinks after the top sweep, but the right wall stays put.'],
      [11, 'After sweeping the right column, pull the right wall left.', 'Both top and right walls shrink cleanly.'],
      [12, 'Before sweeping the bottom row, check that an unread row still exists.', 'Only guarded rows sweep backwards, but bot never moves up yet.'],
      [15, 'Pull the bottom wall up once it has been read.', 'Bottom shrinks cleanly; now guard the left edge too.'],
      [16, 'Before sweeping the left column, check that an unread column still exists.', 'All four walls shrink safely with no duplicate cells.'],
    ],
    traps: [
      [12, 'if (top < bot) {', 'if top < bot:', 'When top == bot, one unread row is still left (like the middle row of a 3×4 matrix). Strictly less skips it.'],
      [8, 'bot--;', 'bot -= 1', 'We just read the top row, not the bottom. Pulling bot up drops unread bottom cells and revisits the top corner.'],
    ],
    view: { grid: ['matrix'] },
  },
  want: '[1, 2, 3, 6, 9, 8, 7, 4, 5]',
  more: [
    [[[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]], '[1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]'],
    [[[[1, 2, 3], [4, 5, 6]]], '[1, 2, 3, 6, 5, 4]'],
  ],
  run(t) {
    const g = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
    let top = 0, bot = g.length - 1, left = 0, right = g[0].length - 1;
    const out = [], seen = {};
    t('Four walls', 'We peel the outer ring clockwise, shrinking `top`, `bot`, `left`, `right` as we go.', 4, grid('matrix', g), arr('out', out), vars({ top, bot, left, right }));
    while (top <= bot && left <= right) {
      const hiTop = { ...seen };
      for (let c = left; c <= right; c++) { out.push(g[top][c]); hiTop[`${top},${c}`] = 'on'; seen[`${top},${c}`] = 'ok'; }
      t(`Top row ${top}`, `Sweep left→right along row ${top}, then move \`top\` down.`, 8, grid('matrix', g, { hi: hiTop }), arr('out', out), vars({ top: top + 1, bot, left, right }));
      top++;
      if (top <= bot) {
        const hiR = { ...seen };
        for (let r = top; r <= bot; r++) { out.push(g[r][right]); hiR[`${r},${right}`] = 'on'; seen[`${r},${right}`] = 'ok'; }
        t(`Right col ${right}`, `Sweep top→bottom along col ${right}, then move \`right\` left.`, 11, grid('matrix', g, { hi: hiR }), arr('out', out), vars({ top, bot, left, right: right - 1 }));
        right--;
      } else {
        right--;
      }
      if (top <= bot && left <= right) {
        const hiB = { ...seen };
        for (let c = right; c >= left; c--) { out.push(g[bot][c]); hiB[`${bot},${c}`] = 'on'; seen[`${bot},${c}`] = 'ok'; }
        t(`Bottom row ${bot}`, `Sweep right→left along row ${bot}, then move \`bot\` up.`, 15, grid('matrix', g, { hi: hiB }), arr('out', out), vars({ top, bot: bot - 1, left, right }));
        bot--;
      }
      if (left <= right && top <= bot) {
        const hiL = { ...seen };
        for (let r = bot; r >= top; r--) { out.push(g[r][left]); hiL[`${r},${left}`] = 'on'; seen[`${r},${left}`] = 'ok'; }
        t(`Left col ${left}`, `Sweep bottom→top along col ${left}, then move \`left\` right.`, 19, grid('matrix', g, { hi: hiL }), arr('out', out), vars({ top, bot, left: left + 1, right }));
        left++;
      }
    }
    t('Spiral complete', `The walls crossed. Spiral order: [${out.join(', ')}].`, 20, grid('matrix', g, { hi: seen }), arr('out', out, { hi: all(out.length, 'ok') }));
  },
});

// 4. 560 - Subarray Sum Equals K
addA2Z({
  n: 560, slug: 'subarray-sum-equals-k', title: 'Count subarrays with given sum', topic: T, diff: 'Medium',
  ask: 'Count the number of contiguous subarrays whose elements add up to k. Numbers may be negative or zero.',
  input: 'nums = [1, 2, 3, -2, 2], k = 3',
  idea: 'If the running sum is cur, any earlier prefix with sum cur − k ends just before a subarray summing to k. Store prefix counts in a hash map.',
  time: 'O(n)', space: 'O(n)',
  code: `
def subarraySum(nums, k):
    seen = {0: 1}
    cur = 0
    ans = 0
    for x in nums:
        cur += x
        ans += seen.get(cur - k, 0)
        seen[cur] = seen.get(cur, 0) + 1
    return ans`,
  java: `
public int subarraySum(int[] nums, int k) { //@1
    Map<Integer, Integer> seen = new HashMap<>(); //@2
    seen.put(0, 1); //@2
    int cur = 0; //@3
    int ans = 0; //@4
    for (int x : nums) { //@5
        cur += x; //@6
        ans += seen.getOrDefault(cur - k, 0); //@7
        seen.put(cur, seen.getOrDefault(cur, 0) + 1); //@8
    }
    return ans; //@9
}`,
  easy: [
    [2, 'Seed the count map with prefix sum 0 seen once, so subarrays starting at index 0 are counted.'],
    [7, 'Add the current number to the running sum. Look up how many times (sum − k) appeared earlier and add that to the answer.'],
    [9, 'Record the current running sum in the map so future positions can match against it.'],
  ],
  quiz: [
    { at: 1, q: 'Why do we put `{0: 1}` in `seen` before the loop begins?', o: ['To count subarrays that start at index 0', 'Because 0 is always inside nums'], a: 0, why: 'When `cur == k`, `cur - k == 0`. Without `{0: 1}`, that subarray from the start would be missed.' },
    { at: 3, q: 'At index 1, `cur = 3` and `k = 3`. Which key do we look up in `seen`?', o: ['3', '0', '6'], a: 1, why: '`cur - k = 3 - 3 = 0`. Since `seen[0] = 1`, we add 1 for the subarray `[1, 2]`.' },
    { at: 6, q: 'At index 4, `cur = 6` again. Why did we store counts instead of just a set of sums?', o: ['A prefix sum can repeat, giving multiple valid start points', 'Maps are shorter to type'], a: 0, why: 'If the prefix sum `cur - k` happened twice earlier, two different subarrays end here with sum `k`.' },
  ],
  build: {
    in: () => [[1, 2, 3, -2, 2], 3],
    lines: [
      [2, 'Seed the map so a subarray starting at index 0 (where cur − k = 0) gets counted.', 'The map starts with {0: 1}, ready to track prefix sums.'],
      [6, 'Extend the running prefix sum with the current element.', 'The running sum updates, but we have not counted matches yet.'],
      [7, 'Count how many earlier prefixes equal cur − k.', 'Matches are added to ans, but new prefix sums are not recorded yet.'],
      [8, 'Record how many times cur has now occurred.', 'Every valid subarray summing to k is counted in one pass.'],
    ],
    traps: [
      [2, 'Map<Integer, Integer> seen = new HashMap<>();', 'seen = {}', 'Without {0: 1}, any subarray that starts right at index 0 (like [1, 2] for k = 3) is missed.'],
      [8, 'seen.put(cur, 1);', 'seen[cur] = 1', 'Overwriting with 1 forgets earlier occurrences of the same prefix sum, undercounting when numbers cancel out.'],
    ],
  },
  want: '4',
  more: [
    [[[1, -1, 1, 1], 1], '5'],
    [[[1, -1, 0], 0], '3'],
  ],
  run(t) {
    const nums = [1, 2, 3, -2, 2], k = 3;
    const seen = { 0: 1 };
    let cur = 0, ans = 0;
    t('Seed the map', 'Start with `seen = {0: 1}` so subarrays starting at index 0 match when `cur == k`.', 2, arr('nums', nums), map('seen', seen), vars({ k, cur, ans }));
    for (let i = 0; i < nums.length; i++) {
      const x = nums[i];
      cur += x;
      const need = cur - k;
      const hit = seen[need] || 0;
      ans += hit;
      seen[cur] = (seen[cur] || 0) + 1;
      t(`x = ${x} → cur = ${cur}`, `Need \`cur - k = ${need}\`. Map has ${hit} match${hit === 1 ? '' : 'es'}, so \`ans = ${ans}\`. Record \`seen[${cur}] = ${seen[cur]}\`.`, hit ? 7 : 8,
        arr('nums', nums, { ptr: { i }, hi: { [i]: hit ? 'ok' : 'on' } }),
        map('seen', seen, { hi: hit ? { [need]: 'ok', [cur]: 'on' } : { [cur]: 'on' } }),
        vars({ k, cur, need, ans }));
    }
    t('Total count', `Found ${ans} subarrays summing to ${k}: [1,2], [3], [2,3,-2], [3,-2,2].`, 9, arr('nums', nums), map('seen', seen), vars({ k, ans }));
  },
});

// 5. 118 - Pascal's Triangle
addA2Z({
  n: 118, slug: 'pascals-triangle', title: "Pascal's Triangle", topic: T, diff: 'Easy',
  ask: 'Given numRows, return the first numRows rows of Pascal’s triangle.',
  input: 'numRows = 5',
  idea: 'Every row starts and ends with 1. Each inner entry is the sum of the two entries directly above it in the previous row.',
  time: 'O(n²)', space: 'O(n²)',
  code: `
def generate(numRows):
    tri = []
    for r in range(numRows):
        row = [1] * (r + 1)
        for c in range(1, r):
            row[c] = tri[r - 1][c - 1] + tri[r - 1][c]
        tri.append(row)
    return tri`,
  java: `
public List<List<Integer>> generate(int numRows) { //@1
    List<List<Integer>> tri = new ArrayList<>(); //@2
    for (int r = 0; r < numRows; r++) { //@3
        List<Integer> row = new ArrayList<>(Collections.nCopies(r + 1, 1)); //@4
        for (int c = 1; c < r; c++) { //@5
            row.set(c, tri.get(r - 1).get(c - 1) + tri.get(r - 1).get(c)); //@6
        }
        tri.add(row); //@7
    }
    return tri; //@8
}`,
  easy: [
    [4, 'For each row r, start with (r + 1) ones so both edges are already correct.'],
    [6, 'Fill every inner position c by adding the two numbers above it from row r − 1.'],
    [8, 'Append the finished row to the triangle.'],
  ],
  quiz: [
    { at: 2, q: 'Row 1 is [1, 1]. Does the inner loop `range(1, r)` run for r = 1?', o: ['Yes, once', 'No, both entries are edges'], a: 1, why: '`range(1, 1)` is empty. Both numbers in row 1 are edge 1s.' },
    { at: 5, q: 'Building row 4 ([1, ?, ?, ?, 1]) from row 3 ([1, 3, 3, 1]). What goes in index 2?', o: ['4', '6', '5'], a: 1, why: 'Row 3 indices 1 and 2 are 3 and 3, and 3 + 3 = 6.' },
  ],
  build: {
    in: () => [5],
    lines: [
      [3, 'Loop through each row index from 0 to numRows − 1.', 'The loop visits every row index, ready to build each row.'],
      [4, 'Start each row filled with 1s so both ends are already set.', 'Every row has the right length of 1s, before inner sums are added.'],
      [5, 'Only visit inner positions strictly between index 0 and index r.', 'The inner positions are visited, waiting for the addition formula.'],
      [6, 'Set each inner entry to the sum of the two entries above it.', 'All rows of Pascal’s triangle are assembled.'],
    ],
    traps: [
      [5, 'for (int c = 0; c < r; c++) {', 'for c in range(r):', 'Starting at c = 0 tries to read index -1 of the previous row and overwrites the left edge 1.'],
      [6, 'row.set(c, tri.get(r - 1).get(c - 1));', 'row[c] = tri[r - 1][c - 1]', 'Each inner number is the sum of BOTH parents above it, not just the one to the upper left.'],
    ],
  },
  want: '[[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]]',
  more: [
    [[[1]], '[[1]]'],
    [[[4]], '[[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]]'],
  ],
  run(t) {
    const N = 5, tri = [];
    const pad = (hi = {}) => {
      const cells = Array.from({ length: N }, (_, r) =>
        Array.from({ length: N }, (_, c) => (r < tri.length && c < tri[r].length ? String(tri[r][c]) : ''))
      );
      return grid('triangle', cells, { hi });
    };
    t('Empty triangle', 'We will build 5 rows. Every row starts and ends with 1.', 2, pad(), vars({ numRows: N }));
    for (let r = 0; r < N; r++) {
      const row = Array(r + 1).fill(1);
      for (let c = 1; c < r; c++) row[c] = tri[r - 1][c - 1] + tri[r - 1][c];
      tri.push(row);
      const hi = {};
      for (let c = 0; c <= r; c++) hi[`${r},${c}`] = c === 0 || c === r ? 'on' : 'ok';
      if (r >= 2) {
        t(`Row ${r}`, `Edges are 1. Inner values come from adding pairs directly above in row ${r - 1}: [${row.join(', ')}].`, 6, pad(hi), vars({ r }));
      } else {
        t(`Row ${r}`, `All entries in row ${r} are edge 1s: [${row.join(', ')}].`, 4, pad(hi), vars({ r }));
      }
    }
    const done = {};
    for (let r = 0; r < N; r++) for (let c = 0; c <= r; c++) done[`${r},${c}`] = 'ok';
    t('Triangle ready', 'All 5 rows of Pascal’s triangle are built.', 8, pad(done));
  },
});

// 6. 229 - Majority Element II
addA2Z({
  n: 229, slug: 'majority-element-ii', title: 'Majority Element (n/3 times)', topic: T, diff: 'Medium',
  ask: 'Return all elements that appear strictly more than ⌊n / 3⌋ times. There can be at most two.',
  input: 'nums = [3, 2, 3, 1, 2, 3, 2]',
  idea: 'Extended Boyer–Moore voting: keep at most two candidates and cancel three different numbers together. Then recount to verify the survivors.',
  time: 'O(n)', space: 'O(1)',
  code: `
def majorityElement(nums):
    a, b, ca, cb = None, None, 0, 0
    for x in nums:
        if x == a:
            ca += 1
        elif x == b:
            cb += 1
        elif ca == 0:
            a, ca = x, 1
        elif cb == 0:
            b, cb = x, 1
        else:
            ca -= 1
            cb -= 1
    return [x for x in (a, b) if nums.count(x) > len(nums) // 3]`,
  java: `
public List<Integer> majorityElement(int[] nums) { //@1
    Integer a = null, b = null; int ca = 0, cb = 0; //@2
    for (int x : nums) { //@3
        if (a != null && x == a) { //@4
            ca++; //@5
        } else if (b != null && x == b) { //@6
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
    List<Integer> out = new ArrayList<>(); //@15
    for (Integer cand : new Integer[]{a, b}) { //@15
        int c = 0; for (int x : nums) if (cand != null && x == cand) c++; //@15
        if (c > nums.length / 3) out.add(cand); //@15
    }
    return out; //@15
}`,
  easy: [
    [2, 'At most two numbers can appear more than a third of the time, so keep two candidate slots and two vote counters.'],
    [14, 'Matching a candidate adds a vote. A third distinct number cancels one vote from both slots at once.'],
    [15, 'Recount the two survivors at the end and keep only those that truly beat ⌊n / 3⌋.'],
  ],
  quiz: [
    { at: 1, q: 'How many distinct numbers can each appear strictly more than n/3 times?', o: ['At most 2', 'At most 3', 'Unlimited'], a: 0, why: 'Three numbers each above n/3 would sum to more than n, which is impossible.' },
    { at: 5, q: 'Candidates are 3 (votes: 2) and 2 (votes: 1). Next comes 1. What happens?', o: ['Ignore 1', 'Decrease both vote counts by 1'], a: 1, why: 'One copy of 3, 2, and 1 cancel out together, keeping the relative lead of any true majority.' },
    { at: 9, q: 'Why do we still recount `a` and `b` after the voting pass?', o: ['Survivors are not guaranteed to exceed n/3', 'To sort them'], a: 0, why: 'In [1, 2, 3], 1 and 2 survive in the slots even though none appears more than once.' },
  ],
  build: {
    in: () => [[3, 2, 3, 1, 2, 3, 2]],
    lines: [
      [4, 'Check whether x matches the first candidate before claiming an empty slot.', 'Candidate a gets votes when matched, but empty slots are never filled yet.'],
      [8, 'If slot a has no votes left, seat x as candidate a.', 'Slot a fills, waiting for cancellations when three different values meet.'],
      [[13, 14], 'A third distinct value cancels one vote from each candidate.', 'Voting works cleanly; only the final check remains.'],
      [15, 'Verify each surviving candidate truly appears more than len(nums) // 3 times.', 'Only true n/3 majorities are returned.'],
    ],
    traps: [
      [15, 'if (c >= nums.length / 3) out.add(cand);', 'return [x for x in (a, b) if nums.count(x) >= len(nums) // 3]', 'The threshold is strictly greater than ⌊n / 3⌋. Using >= keeps elements tied at exactly n/3 (like in [1, 2, 3]).'],
      [[13, 14], 'ca = 0;\ncb = 0;', 'ca = 0\ncb = 0', 'Resetting both counts throws away all earlier votes for a true majority instead of cancelling just one triple.'],
    ],
  },
  want: '[3, 2]',
  more: [
    [[[1, 1, 1, 3, 3, 2, 2, 2]], '[1, 2]'],
    [[[1, 2, 3]], '[]'],
    [[[1, 1, 1, 2, 3, 4, 5]], '[1]'],
  ],
  run(t) {
    const nums = [3, 2, 3, 1, 2, 3, 2];
    let a = null, b = null, ca = 0, cb = 0;
    const fmt = (v) => (v === null ? '—' : v);
    t('Two candidate slots', `n = ${nums.length}, threshold > ⌊${nums.length}/3⌋ = ${Math.floor(nums.length / 3)}. Keep two candidate slots.`, 2, arr('nums', nums), vars({ a: fmt(a), ca, b: fmt(b), cb }));
    for (let i = 0; i < nums.length; i++) {
      const x = nums[i];
      let msg = '', line = 4, state = 'on';
      if (x === a) { ca++; msg = `${x} matches slot a → ca = ${ca}.`; line = 5; state = 'ok'; }
      else if (x === b) { cb++; msg = `${x} matches slot b → cb = ${cb}.`; line = 7; state = 'ok'; }
      else if (ca === 0) { a = x; ca = 1; msg = `Slot a is empty → seat ${x} with 1 vote.`; line = 9; }
      else if (cb === 0) { b = x; cb = 1; msg = `Slot b is empty → seat ${x} with 1 vote.`; line = 11; }
      else { ca--; cb--; msg = `${x} matches neither → cancel 1 vote from both slots.`; line = 13; state = 'bad'; }
      t(`See ${x}`, msg, line, arr('nums', nums, { ptr: { i }, hi: { [i]: state } }), vars({ a: fmt(a), ca, b: fmt(b), cb }));
    }
    const out = [a, b].filter((v) => v !== null && nums.filter((y) => y === v).length > Math.floor(nums.length / 3));
    t('Verify survivors', `Count(3) = 3 > 2, Count(2) = 3 > 2. Both qualify: [${out.join(', ')}].`, 15, arr('nums', nums), arr('out', out, { hi: all(out.length, 'ok') }), vars({ need: '> 2' }));
  },
});

// 7. 15 - 3Sum
addA2Z({
  n: 15, slug: '3sum', title: '3-Sum Problem', topic: T, diff: 'Medium',
  ask: 'Return all unique triplets [a, b, c] from the array such that a + b + c = 0.',
  input: 'nums = [-1, 0, 1, 2, -1, -4]',
  idea: 'Sort the array, fix the first number i, and sweep two pointers l and r across the rest. Skip duplicates so every triplet appears once.',
  time: 'O(n²)', space: 'O(1)',
  code: `
def threeSum(nums):
    nums.sort()
    out = []
    for i in range(len(nums) - 2):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        l, r = i + 1, len(nums) - 1
        while l < r:
            s = nums[i] + nums[l] + nums[r]
            if s == 0:
                out.append([nums[i], nums[l], nums[r]])
                l += 1
                r -= 1
                while l < r and nums[l] == nums[l - 1]:
                    l += 1
            elif s < 0:
                l += 1
            else:
                r -= 1
    return out`,
  java: `
public List<List<Integer>> threeSum(int[] nums) { //@1
    Arrays.sort(nums); //@2
    List<List<Integer>> out = new ArrayList<>(); //@3
    for (int i = 0; i < nums.length - 2; i++) { //@4
        if (i > 0 && nums[i] == nums[i - 1]) { //@5
            continue; //@6
        }
        int l = i + 1, r = nums.length - 1; //@7
        while (l < r) { //@8
            int s = nums[i] + nums[l] + nums[r]; //@9
            if (s == 0) { //@10
                out.add(Arrays.asList(nums[i], nums[l], nums[r])); //@11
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
}`,
  easy: [
    [2, 'Sort the numbers so duplicates sit side by side and pointers know which way to move.'],
    [7, 'Fix one number i (skipping repeats) and place pointers l and r on the rest.'],
    [19, 'Sum the three: save it on 0 and skip duplicate l values; push l right if too small, pull r left if too big.'],
  ],
  quiz: [
    { at: 2, q: 'After sorting we have [-4, -1, -1, 0, 1, 2]. With i = 0 (-4), l = 1 (-1), r = 5 (2), sum is -3. Which pointer moves?', o: ['l moves right', 'r moves left'], a: 0, why: 'The array is sorted, so moving l right increases the sum toward 0.' },
    { at: 6, q: 'We already processed i = 1 (-1). Why skip i = 2 (-1)?', o: ['Any valid pair for the second -1 was already found', 'Negative numbers only work once'], a: 0, why: 'Skipping repeated anchor values prevents duplicate triplets like [-1, 0, 1].' },
  ],
  build: {
    in: () => [[-1, 0, 1, 2, -1, -4]],
    lines: [
      [2, 'Sort the array first so two pointers and duplicate skipping work.', 'The array is sorted, letting pointers steer toward 0.'],
      [5, 'Skip repeated anchor values after index 0 so we do not emit duplicate triplets.', 'Each distinct anchor i is checked once.'],
      [14, 'After recording a triplet, skip any repeated value at l.', 'Unique triplets are collected without duplicates.'],
      [17, 'When the sum is too small, move l right to get a bigger number.', 'Both pointers steer toward 0 correctly.'],
      [19, 'When the sum is too big, move r left to get a smaller number.', 'All unique zero-sum triplets are found.'],
    ],
    traps: [
      [5, 'if (nums[i] == nums[i - 1]) {', 'if nums[i] == nums[i - 1]:', 'Without i > 0, Python checks nums[0] == nums[-1], skipping all-zero arrays like [0, 0, 0, 0].'],
      [17, 'r--;', 'r -= 1', 'The sum is already too small. Moving r left makes it even smaller instead of closer to 0.'],
    ],
    view: { hide: ['s'] },
  },
  want: '[[-1, -1, 2], [-1, 0, 1]]',
  more: [
    [[[0, 0, 0, 0]], '[[0, 0, 0]]'],
    [[[-2, 0, 0, 2, 2]], '[[-2, 0, 2]]'],
    [[[-4, 0, 1, 3]], '[[-4, 1, 3]]'],
  ],
  run(t) {
    const nums = [-1, 0, 1, 2, -1, -4].sort((a, b) => a - b);
    const out = [];
    t('Sorted input', 'Sorting turns [-1, 0, 1, 2, -1, -4] into [-4, -1, -1, 0, 1, 2] so two pointers can steer the sum.', 2, arr('nums', nums), arr('out', out, { wide: true }));
    for (let i = 0; i < nums.length - 2; i++) {
      if (i > 0 && nums[i] === nums[i - 1]) {
        t(`Skip duplicate i = ${i}`, `\`nums[${i}] = ${nums[i]}\` matches the previous anchor, so skip it.`, 6, arr('nums', nums, { ptr: { i }, hi: { [i]: 'dim' } }), arr('out', out.map((x) => `[${x.join(',')}]`), { wide: true }));
        continue;
      }
      let l = i + 1, r = nums.length - 1;
      while (l < r) {
        const s = nums[i] + nums[l] + nums[r];
        if (s === 0) {
          out.push([nums[i], nums[l], nums[r]]);
          t(`Found [${nums[i]}, ${nums[l]}, ${nums[r]}]`, `${nums[i]} + ${nums[l]} + ${nums[r]} = 0! Save it and advance both pointers.`, 11,
            arr('nums', nums, { ptr: { i, l, r }, hi: { [i]: 'ok', [l]: 'ok', [r]: 'ok' } }),
            arr('out', out.map((x) => `[${x.join(',')}]`), { wide: true, hi: { [out.length - 1]: 'ok' } }),
            vars({ s }));
          l++; r--;
          while (l < r && nums[l] === nums[l - 1]) l++;
        } else if (s < 0) {
          t(`Sum ${s} < 0`, `${nums[i]} + ${nums[l]} + ${nums[r]} = ${s} is too small → move \`l\` right.`, 17,
            arr('nums', nums, { ptr: { i, l, r }, hi: { [i]: 'on', [l]: 'on', [r]: 'on' } }),
            arr('out', out.map((x) => `[${x.join(',')}]`), { wide: true }),
            vars({ s }));
          l++;
        } else {
          t(`Sum ${s} > 0`, `${nums[i]} + ${nums[l]} + ${nums[r]} = ${s} is too big → move \`r\` left.`, 19,
            arr('nums', nums, { ptr: { i, l, r }, hi: { [i]: 'on', [l]: 'on', [r]: 'on' } }),
            arr('out', out.map((x) => `[${x.join(',')}]`), { wide: true }),
            vars({ s }));
          r--;
        }
      }
    }
    t('Done', `Unique triplets summing to 0: ${out.map((x) => `[${x.join(', ')}]`).join(', ')}.`, 20, arr('out', out.map((x) => `[${x.join(',')}]`), { wide: true, hi: all(out.length, 'ok') }));
  },
});

// 8. 18 - 4Sum
addA2Z({
  n: 18, slug: '4sum', title: '4-Sum Problem', topic: T, diff: 'Medium',
  ask: 'Return all unique quadruplets [a, b, c, d] from the array such that a + b + c + d = target.',
  input: 'nums = [1, 0, -1, 0, -2, 2], target = 0',
  idea: 'Same idea as 3-Sum with one extra loop: sort, fix i and j (skipping duplicates at each), then sweep two pointers l and r.',
  time: 'O(n³)', space: 'O(1)',
  code: `
def fourSum(nums, target):
    nums.sort()
    n, out = len(nums), []
    for i in range(n - 3):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        for j in range(i + 1, n - 2):
            if j > i + 1 and nums[j] == nums[j - 1]:
                continue
            l, r = j + 1, n - 1
            while l < r:
                s = nums[i] + nums[j] + nums[l] + nums[r]
                if s == target:
                    out.append([nums[i], nums[j], nums[l], nums[r]])
                    l += 1
                    r -= 1
                    while l < r and nums[l] == nums[l - 1]:
                        l += 1
                elif s < target:
                    l += 1
                else:
                    r -= 1
    return out`,
  java: `
public List<List<Integer>> fourSum(int[] nums, int target) { //@1
    Arrays.sort(nums); //@2
    int n = nums.length; List<List<Integer>> out = new ArrayList<>(); //@3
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
                long s = (long) nums[i] + nums[j] + nums[l] + nums[r]; //@12
                if (s == target) { //@13
                    out.add(Arrays.asList(nums[i], nums[j], nums[l], nums[r])); //@14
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
}`,
  easy: [
    [2, 'Sort the array so duplicates cluster together and two pointers can steer the sum.'],
    [10, 'Fix the first two indices i and j, skipping repeats at each level.'],
    [23, 'Use l and r on the remaining suffix just like 3-Sum to match target with no duplicate quadruplets.'],
  ],
  quiz: [
    { at: 2, q: 'Why does the j-duplicate check test `j > i + 1` instead of `j > 0`?', o: ['When j == i + 1, nums[j] is allowed to equal nums[i]', 'Because j starts at 0'], a: 0, why: 'Using the same value for both i and j (like [2, 2, 2, 2]) is valid. Only repeating j for the SAME i is a duplicate.' },
    { at: 6, q: 'In Java, why compute the sum using `long`?', o: ['Adding four large ints can overflow 32-bit int', 'long is faster to sort'], a: 0, why: 'Four numbers near 10⁹ sum to 4 × 10⁹, past Integer.MAX_VALUE.' },
  ],
  build: {
    in: () => [[1, 0, -1, 0, -2, 2], 0],
    lines: [
      [2, 'Sort first so duplicates sit next to each other and two pointers work.', 'The array is sorted, ready for two fixed anchors and two pointers.'],
      [8, 'Skip duplicate values of j, but only after j passes i + 1.', 'Both anchor loops skip repeats safely.'],
      [12, 'Compute the sum of all four selected elements.', 'The four-element sum is compared with target.'],
      [17, 'After recording a match, skip duplicate values of l.', 'Every unique quadruplet summing to target is returned.'],
    ],
    traps: [
      [8, 'if (j > 0 && nums[j] == nums[j - 1]) {', 'if j > 0 and nums[j] == nums[j - 1]:', 'Checking j > 0 skips j = i + 1 when nums[j] == nums[i], missing valid answers like [2, 2, 2, 2].'],
      [12, 'long s = (long) nums[i] + nums[j] + nums[l];', 's = nums[i] + nums[j] + nums[l]', 'That only adds three numbers and leaves out nums[r].'],
    ],
    view: { hide: ['n', 's'] },
  },
  want: '[[-2, -1, 1, 2], [-2, 0, 0, 2], [-1, 0, 0, 1]]',
  more: [
    [[[2, 2, 2, 2, 2], 8], '[[2, 2, 2, 2]]'],
  ],
  run(t) {
    const nums = [1, 0, -1, 0, -2, 2].sort((a, b) => a - b), target = 0;
    const out = [];
    t('Sorted input', 'Sorted: [-2, -1, 0, 0, 1, 2]. Fix `i` and `j`, then sweep `l` and `r`.', 2, arr('nums', nums), arr('out', out, { wide: true }), vars({ target }));
    for (let i = 0; i < nums.length - 3; i++) {
      if (i > 0 && nums[i] === nums[i - 1]) continue;
      for (let j = i + 1; j < nums.length - 2; j++) {
        if (j > i + 1 && nums[j] === nums[j - 1]) continue;
        let l = j + 1, r = nums.length - 1;
        while (l < r) {
          const s = nums[i] + nums[j] + nums[l] + nums[r];
          if (s === target) {
            out.push([nums[i], nums[j], nums[l], nums[r]]);
            t(`Match!`, `[${nums[i]}, ${nums[j]}, ${nums[l]}, ${nums[r]}] sums to ${target}.`, 14,
              arr('nums', nums, { ptr: { i, j, l, r }, hi: { [i]: 'ok', [j]: 'ok', [l]: 'ok', [r]: 'ok' } }),
              arr('out', out.map((x) => `[${x.join(',')}]`), { wide: true, hi: { [out.length - 1]: 'ok' } }),
              vars({ s, target }));
            l++; r--;
            while (l < r && nums[l] === nums[l - 1]) l++;
          } else {
            if (out.length === 0 || (i === 0 && j === 2)) {
              t(`Sum ${s} (${s < target ? '<' : '>'} ${target})`, `Move \`${s < target ? 'l' : 'r'}\` ${s < target ? 'right' : 'left'}.`, s < target ? 20 : 22,
                arr('nums', nums, { ptr: { i, j, l, r }, hi: { [i]: 'on', [j]: 'on', [l]: 'on', [r]: 'on' } }),
                arr('out', out.map((x) => `[${x.join(',')}]`), { wide: true }),
                vars({ s, target }));
            }
            if (s < target) l++; else r--;
          }
        }
      }
    }
    t('All quadruplets found', `Found ${out.length} unique quadruplets summing to ${target}.`, 23, arr('out', out.map((x) => `[${x.join(',')}]`), { wide: true, hi: all(out.length, 'ok') }));
  },
});

// 9. 56 - Merge Overlapping Subintervals
addA2Z({
  n: 56, slug: 'merge-intervals', title: 'Merge Overlapping Subintervals', topic: T, diff: 'Medium',
  ask: 'Merge all overlapping intervals and return the resulting non-overlapping intervals.',
  input: 'intervals = [[1, 3], [2, 6], [8, 10], [15, 18]]',
  idea: 'Sort intervals by start time. Walk through them: if the next starts after the last ends, push it; otherwise extend the last interval’s end.',
  time: 'O(n log n)', space: 'O(n)',
  code: `
def merge(intervals):
    intervals.sort()
    out = []
    for s, e in intervals:
        if not out or out[-1][1] < s:
            out.append([s, e])
        else:
            out[-1][1] = max(out[-1][1], e)
    return out`,
  java: `
public int[][] merge(int[][] intervals) { //@1
    Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0])); //@2
    List<int[]> out = new ArrayList<>(); //@3
    for (int[] iv : intervals) { //@4
        int s = iv[0], e = iv[1]; //@4
        if (out.isEmpty() || out.get(out.size() - 1)[1] < s) { //@5
            out.add(new int[]{s, e}); //@6
        } else { //@7
            out.get(out.size() - 1)[1] = Math.max(out.get(out.size() - 1)[1], e); //@8
        }
    }
    return out.toArray(new int[0][]); //@9
}`,
  easy: [
    [2, 'Sort the intervals by start time so any overlapping pair sits next to each other.'],
    [6, 'If the new interval starts strictly after the previous one ends, keep it as a separate block.'],
    [9, 'Otherwise they overlap (or touch): stretch the previous block’s end to whichever end is further right.'],
  ],
  quiz: [
    { at: 2, q: 'We have [1, 3] saved and [2, 6] arrives. Do they overlap?', o: ['Yes, 2 ≤ 3', 'No'], a: 0, why: 'Because 2 falls inside [1, 3], they merge into [1, 6].' },
    { at: 3, q: 'Suppose [1, 4] is saved and [2, 3] arrives. What should the merged end be?', o: ['3', '4'], a: 1, why: '[2, 3] sits completely inside [1, 4]. Taking `max(4, 3) = 4` avoids shrinking it.' },
  ],
  build: {
    in: () => [[[1, 3], [2, 6], [8, 10], [15, 18]]],
    lines: [
      [2, 'Sort intervals by start time so overlapping intervals become neighbors.', 'Intervals are in start order, ready to merge.'],
      [5, 'Decide when [s, e] starts a brand-new block instead of merging.', 'The overlap check is in place, but nothing is appended yet.'],
      [6, 'When there is no overlap, append [s, e] as a new interval.', 'Disjoint blocks are kept, waiting for overlapping ends to stretch.'],
      [8, 'When they overlap, extend the last block’s end without shrinking it.', 'All overlapping intervals are merged.'],
    ],
    traps: [
      [8, 'out.get(out.size() - 1)[1] = e;', 'out[-1][1] = e', 'If [2, 3] lies completely inside [1, 4], overwriting with e shrinks the merged interval to [1, 3].'],
      [5, 'if (out.isEmpty() || out.get(out.size() - 1)[1] <= s) {', 'if not out or out[-1][1] <= s:', 'Intervals that touch at an endpoint (like [1, 4] and [4, 5]) still overlap and must merge.'],
    ],
    view: { ivals: ['intervals', 'out'] },
  },
  want: '[[1, 6], [8, 10], [15, 18]]',
  more: [
    [[[[1, 4], [2, 3]]], '[[1, 4]]'],
    [[[[2, 6], [1, 3], [8, 10]]], '[[1, 6], [8, 10]]'],
    [[[[1, 4], [4, 5]]], '[[1, 5]]'],
  ],
  run(t) {
    const ivs = [[1, 3], [2, 6], [8, 10], [15, 18]], out = [];
    t('Sorted intervals', 'Scan left to right. Either start a new merged block or stretch the last one.', 2, ivals('intervals', ivs));
    for (let i = 0; i < ivs.length; i++) {
      const [s, e] = ivs[i];
      if (!out.length || out.at(-1)[1] < s) {
        out.push([s, e]);
        t(`Add [${s}, ${e}]`, out.length === 1 ? `First interval starts \`out\`.` : `${s} > ${out.at(-2)[1]}, so no overlap. Start a new block.`, 6,
          ivals('intervals', ivs, { hi: { [i]: 'on' } }),
          ivals('out', out, { hi: { [out.length - 1]: 'ok' } }));
      } else {
        const old = out.at(-1)[1];
        out.at(-1)[1] = Math.max(old, e);
        t(`Merge [${s}, ${e}]`, `${s} ≤ ${old}: overlap! Stretch end to max(${old}, ${e}) = ${out.at(-1)[1]}.`, 8,
          ivals('intervals', ivs, { hi: { [i]: 'on' } }),
          ivals('out', out, { hi: { [out.length - 1]: 'ok' } }));
      }
    }
    t('Merged', `Result: ${out.map((x) => `[${x[0]}, ${x[1]}]`).join(', ')}.`, 9, ivals('out', out, { hi: all(out.length, 'ok') }));
  },
});

// 10. 88 - Merge Sorted Array
addA2Z({
  n: 88, slug: 'merge-sorted-array', title: 'Merge two sorted arrays without extra space', topic: T, diff: 'Easy',
  ask: 'Merge sorted array nums2 (length n) into nums1 (length m + n, with n trailing zeros) in place.',
  input: 'nums1 = [1, 2, 3, 0, 0, 0], m = 3, nums2 = [2, 5, 6], n = 3',
  idea: 'Fill nums1 from the back! Comparing the largest remaining numbers places them into the empty tail without overwriting anything unread.',
  time: 'O(m + n)', space: 'O(1)',
  code: `
def merge(nums1, m, nums2, n):
    i, j, k = m - 1, n - 1, m + n - 1
    while j >= 0:
        if i >= 0 and nums1[i] > nums2[j]:
            nums1[k] = nums1[i]
            i -= 1
        else:
            nums1[k] = nums2[j]
            j -= 1
        k -= 1
    return nums1`,
  java: `
public int[] merge(int[] nums1, int m, int[] nums2, int n) { //@1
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
}`,
  easy: [
    [2, 'Put three pointers at the backs: last real item in nums1 (i), last item in nums2 (j), and last slot of nums1 (k).'],
    [9, 'Copy whichever of nums1[i] and nums2[j] is larger into nums1[k], and step that pointer back.'],
    [11, 'Stop once j runs out — any leftover items at the front of nums1 are already in place.'],
  ],
  quiz: [
    { at: 1, q: 'Why write from index k = m + n − 1 backward instead of starting at index 0?', o: ['Writing at the front would overwrite unread items in nums1', 'Java arrays only grow backwards'], a: 0, why: 'The trailing zeros at the back are free space. Filling from right to left never clobbers unread values.' },
    { at: 5, q: 'Why does the loop condition check `j >= 0` instead of `i >= 0`?', o: ['Once nums2 is placed, leftover nums1 items are already sorted in place', 'nums1 is always shorter'], a: 0, why: 'If `nums1` runs out first (`i < 0`), we still need to copy the rest of `nums2` into the front.' },
  ],
  build: {
    in: () => [[1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3],
    lines: [
      [2, 'Start i, j, and k at the back ends of nums1 data, nums2, and nums1 buffer.', 'All three pointers start at the back, waiting to merge.'],
      [3, 'Keep looping until every element from nums2 has been placed.', 'The loop stops only once nums2 is completely consumed.'],
      [4, 'Take from nums1 only when i is still valid and nums1[i] is larger.', 'The larger element goes from nums1; otherwise the else branch handles nums2.'],
      [8, 'Otherwise place nums2[j] at the write pointer k.', 'Both branches fill slot k with the right value.'],
      [10, 'Step the write pointer k one slot left each round.', 'Both sorted arrays are merged cleanly into nums1.'],
    ],
    traps: [
      [4, 'if (nums1[i] > nums2[j]) {', 'if nums1[i] > nums2[j]:', 'When nums1 runs out first (i = -1), missing `i >= 0` reads past the front of nums1.'],
      [3, 'while (i >= 0) {', 'while i >= 0:', 'Stopping when i runs out leaves smaller items from nums2 uncopied when nums1 finishes first.'],
    ],
    view: { hide: ['m', 'n'] },
  },
  want: '[1, 2, 2, 3, 5, 6]',
  more: [
    [[[4, 5, 6, 0, 0, 0], 3, [1, 2, 3], 3], '[1, 2, 3, 4, 5, 6]'],
    [[[0], 0, [1], 1], '[1]'],
  ],
  run(t) {
    const a = [1, 2, 3, 0, 0, 0], b = [2, 5, 6];
    let i = 2, j = 2, k = 5;
    t('Start from the back', 'Trailing zeros give free space. Compare the largest remaining items and write at `k`.', 2,
      arr('nums1', a, { ptr: { i, k } }), arr('nums2', b, { ptr: { j } }));
    while (j >= 0) {
      if (i >= 0 && a[i] > b[j]) {
        const v = a[i]; a[k] = v;
        t(`Place ${v} from nums1`, `${v} > ${b[j]}, so write \`nums1[${k}] = ${v}\` and move \`i\` and \`k\` left.`, 5,
          arr('nums1', a, { ptr: { i, k }, hi: { [k]: 'ok', [i]: 'on' } }),
          arr('nums2', b, { ptr: { j } }));
        i--;
      } else {
        const v = b[j]; a[k] = v;
        t(`Place ${v} from nums2`, `${i < 0 ? 'nums1 ran out' : `${v} ≥ ${a[i]}`}, so write \`nums1[${k}] = ${v}\` and move \`j\` and \`k\` left.`, 8,
          arr('nums1', a, { ptr: { ...(i >= 0 ? { i } : {}), k }, hi: { [k]: 'ok' } }),
          arr('nums2', b, { ptr: { j }, hi: { [j]: 'on' } }));
        j--;
      }
      k--;
    }
    t('Merged in place', '`nums2` is empty and the leftover front of `nums1` is already sorted.', 11, arr('nums1', a, { hi: all(a.length, 'ok') }));
  },
});

// 11. 493 - Reverse Pairs
addA2Z({
  n: 493, slug: 'reverse-pairs', title: 'Reverse Pairs', topic: T, diff: 'Hard',
  ask: 'Count pairs (i, j) with i < j and nums[i] > 2 · nums[j].',
  input: 'nums = [2, 4, 3, 5, 1]',
  idea: 'Use merge sort. Before merging two sorted halves l and r, a single forward pointer j counts how many r[j] satisfy x > 2 · r[j] for each x in l.',
  time: 'O(n log n)', space: 'O(n)',
  code: `
def reversePairs(nums):
    def sort(a):
        if len(a) <= 1:
            return a, 0
        m = len(a) // 2
        l, c1 = sort(a[:m])
        r, c2 = sort(a[m:])
        cnt = c1 + c2
        j = 0
        for x in l:
            while j < len(r) and x > 2 * r[j]:
                j += 1
            cnt += j
        out, i, j = [], 0, 0
        while i < len(l) and j < len(r):
            if l[i] <= r[j]:
                out.append(l[i])
                i += 1
            else:
                out.append(r[j])
                j += 1
        return out + l[i:] + r[j:], cnt
    return sort(nums)[1]`,
  java: `
public int reversePairs(int[] nums) { //@1
    return sort(nums)[1]; //@23
}
private int[] sort(int[] a) { //@2
    if (a.length <= 1) return a; //@3 //@4
    int m = a.length / 2; //@5
    int[] l = sort(Arrays.copyOfRange(a, 0, m)); //@6
    int[] r = sort(Arrays.copyOfRange(a, m, a.length)); //@7
    int cnt = 0; //@8
    int j = 0; //@9
    for (int x : l) { //@10
        while (j < r.length && (long) x > 2L * r[j]) { //@11
            j++; //@12
        }
        cnt += j; //@13
    }
    int[] out = new int[a.length]; int i = 0; j = 0; int k = 0; //@14
    while (i < l.length && j < r.length) { //@15
        if (l[i] <= r[j]) { //@16
            out[k++] = l[i++]; //@17 //@18
        } else { //@19
            out[k++] = r[j++]; //@20 //@21
        }
    }
    while (i < l.length) out[k++] = l[i++]; //@22
    while (j < r.length) out[k++] = r[j++]; //@22
    return out; //@22
}`,
  easy: [
    [7, 'Split the array in half and recursively sort and count pairs inside each half.'],
    [13, 'Before merging, both halves are sorted: advance j while x > 2 · r[j], and add j for every x in the left half.'],
    [23, 'Merge the two sorted halves normally and pass the combined total upward.'],
  ],
  quiz: [
    { at: 2, q: 'Why does pointer j never need to reset to 0 for the next x in the left half?', o: ['Because l is sorted, so the next x is at least as big', 'Because r only has 1 element'], a: 0, why: 'If an earlier smaller x beat `2 * r[j]`, a larger x definitely beats it too. So j only moves forward, giving O(n) counting per merge.' },
    { at: 5, q: 'In left = [2, 4] and right = [1, 3, 5], does pair (2, 1) count as a reverse pair?', o: ['Yes', 'No, 2 is not strictly greater than 2 × 1'], a: 1, why: 'The rule is strictly greater: `2 > 2 * 1` is `2 > 2`, which is false.' },
  ],
  build: {
    in: () => [[2, 4, 3, 5, 1]],
    lines: [
      [8, 'Start this level’s count with the pairs already found inside the two halves.', 'Inner counts carry upward, waiting for cross-half pairs.'],
      [11, 'Advance j while the left value is strictly greater than twice the right value.', 'Pointer j stops at the exact first non-qualifying element.'],
      [13, 'Add j (the count of qualifying right elements) for this x.', 'Every cross-half reverse pair is counted before merging.'],
      [16, 'When merging, pick from l when l[i] <= r[j] so both halves combine sorted.', 'The sorted merge and total reverse-pair count are complete.'],
    ],
    traps: [
      [11, 'while (j < r.length && (long) x >= 2L * r[j]) {', 'while j < len(r) and x >= 2 * r[j]:', 'The problem requires strictly greater than 2 * r[j]; counting equal pairs like (2, 1) gives too many.'],
      [13, 'cnt += j + 1;', 'cnt += j + 1', 'After the while loop stops, j is already the exact number of matching elements (indices 0 .. j-1). Adding 1 overcounts every x.'],
    ],
    view: { hide: ['m', 'c1', 'c2'] },
  },
  want: '3',
  more: [
    [[[1, 3, 2, 3, 1]], '2'],
    [[[5, 4, 3, 2, 1]], '4'],
  ],
  run(t) {
    const nums = [2, 4, 3, 5, 1];
    let total = 0;
    t('Input array', 'We count `(i, j)` with `i < j` and `nums[i] > 2 · nums[j]` using merge sort.', 1, arr('nums', nums), vars({ total }));
    function go(a, depth) {
      if (a.length <= 1) return a;
      const m = a.length >> 1;
      const l = go(a.slice(0, m), depth + 1);
      const r = go(a.slice(m), depth + 1);
      let j = 0, cross = 0;
      for (let i = 0; i < l.length; i++) {
        const x = l[i];
        while (j < r.length && x > 2 * r[j]) j++;
        cross += j;
        if (j > 0) {
          t(`Count for ${x}`, `${x} > 2 · r[0..${j - 1}]: adds ${j} cross pair${j === 1 ? '' : 's'}.`, 13,
            arr('left', l, { ptr: { i }, hi: { [i]: 'on' } }),
            arr('right', r, { ptr: { j: Math.min(j, r.length - 1) }, hi: rng(0, j - 1, 'ok') }),
            vars({ cross, total: total + cross }));
        }
      }
      total += cross;
      const out = []; let i = 0; j = 0;
      while (i < l.length && j < r.length) out.push(l[i] <= r[j] ? l[i++] : r[j++]);
      while (i < l.length) out.push(l[i++]);
      while (j < r.length) out.push(r[j++]);
      t(`Merged [${out.join(', ')}]`, `Added ${cross} cross pair${cross === 1 ? '' : 's'}. Running total = ${total}.`, 22,
        arr('merged', out, { hi: all(out.length, cross ? 'ok' : 'dim') }),
        vars({ cross, total }));
      return out;
    }
    const sorted = go(nums, 0);
    t('Done', `Total reverse pairs = ${total}: (4, 1), (3, 1), (5, 1).`, 23, arr('sorted', sorted, { hi: all(sorted.length, 'ok') }), vars({ total }));
  },
});

// 12. 152 - Maximum Product Subarray
addA2Z({
  n: 152, slug: 'maximum-product-subarray', title: 'Maximum Product Subarray', topic: T, diff: 'Medium',
  ask: 'Find the contiguous subarray with the largest product and return that product.',
  input: 'nums = [2, 3, -2, 4, -1]',
  idea: 'A negative number flips the best product into the worst and the worst into the best. Track both hi (max ending here) and lo (min ending here).',
  time: 'O(n)', space: 'O(1)',
  code: `
def maxProduct(nums):
    hi = lo = ans = nums[0]
    for x in nums[1:]:
        if x < 0:
            hi, lo = lo, hi
        hi = max(x, hi * x)
        lo = min(x, lo * x)
        ans = max(ans, hi)
    return ans`,
  java: `
public int maxProduct(int[] nums) { //@1
    int hi = nums[0], lo = nums[0], ans = nums[0]; //@2
    for (int i = 1; i < nums.length; i++) { //@3
        int x = nums[i]; //@3
        if (x < 0) { //@4
            int tmp = hi; hi = lo; lo = tmp; //@5
        }
        hi = Math.max(x, hi * x); //@6
        lo = Math.min(x, lo * x); //@7
        ans = Math.max(ans, hi); //@8
    }
    return ans; //@9
}`,
  easy: [
    [2, 'Seed best-so-far (ans), best ending here (hi), and worst ending here (lo) with the first number.'],
    [5, 'Whenever a negative number arrives, swap hi and lo because multiplying by a negative flips their roles.'],
    [9, 'Update hi and lo (either extending or starting fresh at x), and keep the biggest hi seen.'],
  ],
  quiz: [
    { at: 3, q: 'We are at -2 with hi = 6 and lo = 3. Why do we still keep track of lo = -12?', o: ['Another negative later can multiply -12 into a huge positive', 'To avoid dividing by zero'], a: 0, why: 'A single negative turns the most negative streak into the biggest positive streak.' },
    { at: 5, q: 'At the final -1, hi = 4 and lo = -48. After swapping and multiplying by -1, what is the new hi?', o: ['4', '48', '-4'], a: 1, why: 'Swapping puts -48 into hi. Then `(-48) * (-1) = 48`!' },
  ],
  build: {
    in: () => [[2, 3, -2, 4, -1]],
    lines: [
      [2, 'Initialize hi, lo, and ans to the first element (not 0 or 1).', 'All three trackers start at nums[0].'],
      [4, 'Check when the current element is negative and flips signs.', 'We detect negative values, waiting to swap hi and lo.'],
      [5, 'Swap hi and lo so the worst negative product becomes the new candidate for best.', 'Signs flip correctly before updating hi and lo.'],
      [6, 'Update hi as either starting fresh at x or extending hi * x.', 'hi tracks the best product ending here (even after a 0).'],
      [8, 'Keep the largest hi encountered anywhere in the array.', 'The maximum product subarray is returned.'],
    ],
    traps: [
      [6, 'hi = hi * x;', 'hi = hi * x', 'Forgetting max(x, hi * x) traps hi at 0 forever after seeing a zero (like in [0, 2]).'],
      [5, 'lo = hi;', 'lo = hi', 'Copying hi over lo loses the most negative product, so a second negative can never flip it into the winner.'],
    ],
    view: { bars: ['nums'] },
  },
  want: '48',
  more: [
    [[[-2, 0, -1]], '0'],
    [[[2, 3, -2, 4]], '6'],
    [[[0, 2]], '2'],
  ],
  run(t) {
    const nums = [2, 3, -2, 4, -1];
    const signHi = (at) => Object.fromEntries(nums.map((v, i) => [i, i === at ? (v < 0 ? 'bad' : 'ok') : (v < 0 ? 'dim' : '')]));
    let hi = nums[0], lo = nums[0], ans = nums[0];
    t('Start at index 0', `Seed \`hi = lo = ans = ${nums[0]}\`. Negatives are shaded so you can see sign flips.`, 2,
      arr('nums', nums, { bars: true, ptr: { i: 0 }, hi: signHi(0) }),
      vars({ hi, lo, ans }));
    for (let i = 1; i < nums.length; i++) {
      const x = nums[i];
      const flipped = x < 0;
      if (flipped) [hi, lo] = [lo, hi];
      hi = Math.max(x, hi * x);
      lo = Math.min(x, lo * x);
      ans = Math.max(ans, hi);
      t(`i = ${i} (x = ${x})`,
        flipped
          ? `Negative! Swap \`hi\` and \`lo\`, then multiply → \`hi = ${hi}\`, \`lo = ${lo}\`, \`ans = ${ans}\`.`
          : `Positive: extend or restart → \`hi = ${hi}\`, \`lo = ${lo}\`, \`ans = ${ans}\`.`,
        flipped ? 5 : 6,
        arr('nums', nums, { bars: true, ptr: { i }, hi: signHi(i) }),
        vars({ x, hi, lo, ans }));
    }
    t('Maximum product', `The whole array [2, 3, -2, 4, -1] has two negatives and multiplies to ${ans}.`, 9,
      arr('nums', nums, { bars: true, hi: all(nums.length, 'ok') }),
      vars({ ans }));
  },
});
