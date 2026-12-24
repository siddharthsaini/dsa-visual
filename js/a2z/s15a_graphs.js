import { addA2Z } from './reg.js';
import { arr, vars, grid, graph, map, all } from '../trace.js';

const T = 'Step 15 : Graphs [Concepts & Problems]';

// ---------- 323. Number of Connected Components in an Undirected Graph ----------

addA2Z({
  n: 323, slug: 'number-of-connected-components-in-an-undirected-graph',
  title: 'Connected Components / Logic Explanation', topic: T, diff: 'Medium',
  ask: 'You have n nodes labeled 0 to n − 1 and a list of undirected edges. How many separate connected components are there?',
  input: 'n = 5, edges = [[0,1],[1,2],[3,4]]',
  idea: 'Start a DFS from each unvisited node. One DFS explores an entire component, so the number of times you start a new DFS is the component count.',
  time: 'O(V + E)', space: 'O(V + E)',
  code: `
def countComponents(n, edges):
    g = [[] for _ in range(n)]
    for u, v in edges:
        g[u].append(v); g[v].append(u)
    seen = set()
    def dfs(u):
        seen.add(u)
        for v in g[u]:
            if v not in seen:
                dfs(v)
    count = 0
    for i in range(n):
        if i not in seen:
            count += 1
            dfs(i)
    return count`,
  java: `
int countComponents(int n, int[][] edges) { //@1
    List<List<Integer>> g = new ArrayList<>(); //@2
    for (int i = 0; i < n; i++) g.add(new ArrayList<>()); //@2
    for (int[] e : edges) { //@3
        g.get(e[0]).add(e[1]); g.get(e[1]).add(e[0]); //@4
    }
    Set<Integer> seen = new HashSet<>(); //@5
    int count = 0; //@11
    for (int i = 0; i < n; i++) { //@12
        if (!seen.contains(i)) { //@13
            count++; //@14
            dfs(i, g, seen); //@15
        }
    }
    return count; //@16
}
void dfs(int u, List<List<Integer>> g, Set<Integer> seen) { //@6
    seen.add(u); //@7
    for (int v : g.get(u)) { //@8
        if (!seen.contains(v)) dfs(v, g, seen); //@9,10
    }
}`,
  easy: [
    [4, 'Build an undirected adjacency list so each node knows its neighbors.'],
    [10, 'dfs(u) marks u visited and keeps walking to every unvisited neighbor.'],
    [15, 'Loop through all nodes. Each unvisited node starts a brand-new component, so increment count and flood it.'],
    [16, 'Return how many separate searches we started.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we add both u→v and v→u to g?', o: ['Because the graph is undirected', 'To avoid using a visited set', 'So DFS runs twice per edge'], a: 0, why: 'An undirected edge can be traversed in either direction.' },
    { at: 4, q: 'When DFS finishes exploring from node 0, which nodes are in seen?', o: ['Only node 0', 'Nodes 0, 1, 2', 'All 5 nodes'], a: 1, why: 'DFS reaches everything connected to 0, which is the whole component {0, 1, 2}.' },
  ],
  build: {
    in: () => [5, [[0, 1], [1, 2], [3, 4]]],
    lines: [
      [5, 'How do you remember which nodes are already explored?', 'You have a visited set, but DFS never adds nodes to it.'],
      [7, 'Mark the current node the moment DFS enters it.', 'DFS marks nodes, but never checks if a neighbor is already visited.'],
      [9, 'Only recurse into neighbors that have not been seen yet.', 'DFS explores components, but the main loop never checks if a node starts a new one.'],
      [13, 'Which nodes should kick off a new DFS?', 'The check is there, but count never increases.'],
      [14, 'Found a fresh component — record it!', 'Every unvisited node bumps count and floods its entire group.'],
    ],
    traps: [
      [7, '// forget to mark u visited', 'pass', 'Without adding u to seen, DFS bounces back and forth along the first edge forever.'],
      [13, 'if (seen.contains(i)) {', 'if i in seen:', 'Starting a DFS only when a node is already seen skips every single node and returns 0.'],
    ],
  },
  want: '2',
  more: [[[4, [[0, 1], [2, 3], [1, 2]]], '1']],
  run(t) {
    const n = 5, E = [[0, 1], [1, 2], [3, 4]];
    const adj = Array.from({ length: n }, () => []);
    E.forEach(([a, b], i) => { adj[a].push([b, i]); adj[b].push([a, i]); });
    const seen = new Set(), hi = {}, ehi = {}; let count = 0;
    const g = () => graph('nodes', [0, 1, 2, 3, 4], E, { hi: { ...hi }, ehi: { ...ehi } });
    t('Undirected graph', 'Five nodes, three edges. Visually there are two islands.', 4, g(), vars({ count }));
    const col = ['ok', 'on'];
    const dfs = (u, c) => {
      seen.add(u); hi[u] = c;
      t(`Visit ${u}`, `Mark node ${u} as seen and inspect its neighbors.`, 7, g(), arr('seen', [...seen]), vars({ count }));
      for (const [v, ei] of adj[u]) {
        if (!seen.has(v)) {
          ehi[ei] = c;
          dfs(v, c);
        }
      }
    };
    for (let i = 0; i < n; i++) {
      if (!seen.has(i)) {
        count++;
        t(`New component #${count}`, `Node ${i} is unseen, so start DFS #${count} from here.`, 14, g(), arr('seen', [...seen]), vars({ i, count }));
        dfs(i, col[(count - 1) % 2]);
      } else {
        t(`Skip node ${i}`, `Node ${i} was already reached by an earlier component.`, 13, g(), arr('seen', [...seen]), vars({ i, count }));
      }
    }
    t('Done', `Started ${count} DFS calls, so there are ${count} connected components.`, 16, g(), arr('seen', [...seen]), vars({ count }));
  },
});

// ---------- 733. Flood Fill ----------

addA2Z({
  n: 733, slug: 'flood-fill',
  title: 'Flood fill', topic: T, diff: 'Easy',
  ask: 'Starting at (sr, sc), recolor that pixel and every 4-directionally connected pixel sharing its original color to the new color.',
  input: 'image = [[1,1,1],[1,1,0],[1,0,1]], sr = 1, sc = 1, color = 2',
  idea: 'Save the original color. Guard against old == color to avoid infinite recursion, then DFS to paint every matching neighbor.',
  time: 'O(R × C)', space: 'O(R × C)',
  code: `
def floodFill(image, sr, sc, color):
    R, C = len(image), len(image[0])
    old = image[sr][sc]
    if old == color:
        return image
    def dfs(r, c):
        if r < 0 or r >= R or c < 0 or c >= C or image[r][c] != old:
            return
        image[r][c] = color
        dfs(r + 1, c)
        dfs(r - 1, c)
        dfs(r, c + 1)
        dfs(r, c - 1)
    dfs(sr, sc)
    return image`,
  java: `
int[][] floodFill(int[][] image, int sr, int sc, int color) { //@1
    int R = image.length, C = image[0].length; //@2
    int old = image[sr][sc]; //@3
    if (old == color) return image; //@4,5
    dfs(image, sr, sc, old, color, R, C); //@14
    return image; //@15
}
void dfs(int[][] image, int r, int c, int old, int color, int R, int C) { //@6
    if (r < 0 || r >= R || c < 0 || c >= C || image[r][c] != old) return; //@7,8
    image[r][c] = color; //@9
    dfs(image, r + 1, c, old, color, R, C); //@10
    dfs(image, r - 1, c, old, color, R, C); //@11
    dfs(image, r, c + 1, old, color, R, C); //@12
    dfs(image, r, c - 1, old, color, R, C); //@13
}`,
  easy: [
    [5, 'If the starting pixel already has the new color, return immediately so DFS never loops forever.'],
    [8, 'Stop when stepping out of bounds or onto a pixel that does not match the original color.'],
    [13, 'Recolor the pixel and recurse down, up, right, and left.'],
    [15, 'Kick off DFS at (sr, sc) and return the modified image.'],
  ],
  quiz: [
    { at: 1, q: 'What happens if old == color and we skip the guard?', o: ['Returns the right image', 'Recurses infinitely', 'Only paints one pixel'], a: 1, why: 'Repainting a pixel to its own color leaves it matching old, so DFS bounces forever.' },
    { at: 5, q: 'Why does the bottom-right 1 stay 1?', o: ['It is diagonally connected, not 4-directionally', 'DFS stops after 4 steps', 'It has color 0'], a: 0, why: 'Flood fill only moves up, down, left, and right — diagonals do not connect.' },
  ],
  build: {
    in: () => [[[1, 1, 1], [1, 1, 0], [1, 0, 1]], 1, 1, 2],
    lines: [
      [4, 'What edge case would make DFS bounce forever?', 'The guard is there, but DFS never checks bounds or pixel color.'],
      [7, 'When must a recursive call stop immediately?', 'DFS knows when to stop, but never paints the pixel.'],
      [9, 'Paint this matching pixel with the new color.', 'DFS is ready, but nobody calls it yet.'],
      [14, 'Start the flood from (sr, sc).', 'DFS recolors the whole connected component and stops at 0s and borders.'],
    ],
    traps: [
      [4, 'if (old != color)', 'if old != color:', 'Returning early when old differs from color skips every real flood fill!'],
      [7, 'if (r < 0 || r >= R || c < 0 || c >= C || image[r][c] == old)', 'if r < 0 or r >= R or c < 0 or c >= C or image[r][c] == old:', 'Stopping on pixels equal to old exits on the very first pixel without painting anything.'],
    ],
  },
  want: '[[2, 2, 2], [2, 2, 0], [2, 0, 1]]',
  more: [[[[[0, 0, 0], [0, 0, 0]], 0, 0, 0], '[[0, 0, 0], [0, 0, 0]]']],
  run(t) {
    const img = [[1, 1, 1], [1, 1, 0], [1, 0, 1]], R = 3, C = 3, old = 1, color = 2;
    const hi = { '1,1': 'on' };
    t('Start at (1, 1)', 'Original color is 1; new color is 2. Diagonals do not count.', 3, grid('image', img, { hi: { ...hi } }), vars({ old, color }));
    const dfs = (r, c) => {
      if (r < 0 || r >= R || c < 0 || c >= C || img[r][c] !== old) return;
      img[r][c] = color; hi[`${r},${c}`] = 'ok';
      t(`Paint (${r}, ${c})`, `Matches ${old}, so recolor to ${color} and explore its 4 neighbors.`, 9, grid('image', img, { hi: { ...hi } }), vars({ r, c }));
      dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);
    };
    dfs(1, 1);
    t('Flood fill complete', 'Notice (2, 2) stayed 1 because it is only diagonally adjacent.', 15, grid('image', img, { hi: { ...hi } }));
  },
});

// ---------- 542. 01 Matrix ----------

addA2Z({
  n: 542, slug: '01-matrix',
  title: '0/1 Matrix (Bfs Problem)', topic: T, diff: 'Medium',
  ask: 'For every cell in a binary matrix, return the shortest distance to the nearest 0.',
  input: 'mat = [[0,0,0],[0,1,0],[1,1,1]]',
  idea: 'Multi-source BFS: push all 0s into the queue first and mark 1s as −1 (unvisited). Expand outward ring by ring so the first time you reach any cell is its shortest distance.',
  time: 'O(R × C)', space: 'O(R × C)',
  code: `
def updateMatrix(mat):
    R, C = len(mat), len(mat[0])
    q = deque()
    for r in range(R):
        for c in range(C):
            if mat[r][c] == 0:
                q.append((r, c))
            else:
                mat[r][c] = -1
    while q:
        r, c = q.popleft()
        for nr, nc in ((r+1, c), (r-1, c), (r, c+1), (r, c-1)):
            if 0 <= nr < R and 0 <= nc < C and mat[nr][nc] == -1:
                mat[nr][nc] = mat[r][c] + 1
                q.append((nr, nc))
    return mat`,
  java: `
int[][] updateMatrix(int[][] mat) { //@1
    int R = mat.length, C = mat[0].length; //@2
    Queue<int[]> q = new LinkedList<>(); //@3
    for (int r = 0; r < R; r++) { //@4
        for (int c = 0; c < C; c++) { //@5
            if (mat[r][c] == 0) q.add(new int[]{r, c}); //@6,7
            else mat[r][c] = -1; //@8,9
        }
    }
    int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}}; //@12
    while (!q.isEmpty()) { //@10
        int[] cur = q.poll(); //@11
        int r = cur[0], c = cur[1]; //@11
        for (int[] d : dirs) { //@12
            int nr = r + d[0], nc = c + d[1]; //@12
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && mat[nr][nc] == -1) { //@13
                mat[nr][nc] = mat[r][c] + 1; //@14
                q.add(new int[]{nr, nc}); //@15
            }
        }
    }
    return mat; //@16
}`,
  easy: [
    [9, 'Seed the queue with every 0 cell and mark every 1 cell as −1 (not yet reached).'],
    [11, 'Pop cells in BFS order so shorter distances always finish before longer ones.'],
    [15, 'Any unvisited neighbor (−1) gets distance current + 1 and joins the queue.'],
    [16, 'Return the matrix filled with shortest distances.'],
  ],
  quiz: [
    { at: 1, q: 'Why start BFS from all 0s at once instead of from each 1?', o: ['Each cell is visited only once in O(R×C)', 'It uses less memory than a single variable', 'BFS cannot start from a 1'], a: 0, why: 'Multi-source BFS computes every distance in one shared pass instead of restarting a search per 1.' },
    { at: 3, q: 'Why mark 1s as −1 before starting BFS?', o: ['To distinguish unvisited cells from finalized distance 1', 'Because negative numbers sort faster', 'So 0s are ignored'], a: 0, why: 'Without −1, you could not tell an unvisited 1 apart from a cell already assigned distance 1.' },
  ],
  build: {
    in: () => [[[0, 0, 0], [0, 1, 0], [1, 1, 1]]],
    lines: [
      [6, 'Which cells are the starting sources at distance 0?', 'The 0s are queued, but the 1s are not marked unvisited.'],
      [9, 'Mark every non-zero cell as unvisited so BFS knows what is left.', 'The sources are ready, but the BFS loop does not pop anything yet.'],
      [11, 'Take the next closest cell from the front of the queue.', 'Cells are popped, but unvisited neighbors are not checked.'],
      [13, 'Which neighbor should be updated?', 'Neighbors match, but their distance is never written.'],
      [14, 'A neighbor is one step farther than the current cell.', 'BFS waves outward from every 0 and assigns the shortest distance to each cell.'],
    ],
    traps: [
      [6, 'if (mat[r][c] == 1)', 'if mat[r][c] == 1:', 'Starting BFS from 1s measures distance to the nearest 1 instead of the nearest 0.'],
      [14, 'mat[nr][nc] = mat[r][c];', 'mat[nr][nc] = mat[r][c]', 'Forgetting + 1 leaves every cell at distance 0.'],
    ],
  },
  want: '[[0, 0, 0], [0, 1, 0], [1, 2, 1]]',
  more: [[[[[1, 1], [1, 0]]], '[[2, 1], [1, 0]]']],
  run(t) {
    const m = [[0, 0, 0], [0, 1, 0], [1, 1, 1]], R = 3, C = 3;
    const q = [], hi = {};
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
      if (m[r][c] === 0) { q.push([r, c]); hi[`${r},${c}`] = 'ok'; }
      else { m[r][c] = -1; hi[`${r},${c}`] = 'dim'; }
    }
    t('Seed all 0s', 'Every 0 enters the queue at distance 0; every 1 becomes −1 (unvisited).', 9, grid('mat', m, { hi: { ...hi } }), arr('queue', q.map(([r, c]) => `(${r},${c})`), { wide: true }));
    let wave = 0;
    while (q.length) {
      const sz = q.length; wave++;
      const nw = [];
      for (let i = 0; i < sz; i++) {
        const [r, c] = q.shift();
        for (const [nr, nc] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
          if (nr >= 0 && nr < R && nc >= 0 && nc < C && m[nr][nc] === -1) {
            m[nr][nc] = m[r][c] + 1;
            hi[`${nr},${nc}`] = 'on';
            q.push([nr, nc]);
            nw.push([nr, nc]);
          }
        }
      }
      if (nw.length) {
        t(`Distance ${wave}`, `All unvisited neighbors of distance ${wave - 1} cells get distance ${wave}.`, 14, grid('mat', m, { hi: { ...hi } }), arr('queue', q.map(([r, c]) => `(${r},${c})`), { wide: true }));
        nw.forEach(([r, c]) => { hi[`${r},${c}`] = 'ok'; });
      }
    }
    t('All distances found', 'Cell (2, 1) is the farthest at distance 2 from the nearest 0.', 16, grid('mat', m, { hi: { ...hi } }));
  },
});

// ---------- 130. Surrounded Regions ----------

addA2Z({
  n: 130, slug: 'surrounded-regions',
  title: 'Surrounded Regions (dfs)', topic: T, diff: 'Medium',
  ask: 'Flip every "O" region that is completely surrounded by "X" into "X". Any "O" connected to the border stays "O".',
  input: 'board = 4×4 grid with O pocket and border O',
  idea: 'Invert the problem: instead of testing whether a region is trapped, DFS from every border "O" and mark it safe ("T"). Then flip remaining "O" to "X" and restore "T" to "O".',
  time: 'O(R × C)', space: 'O(R × C)',
  code: `
def solve(board):
    R, C = len(board), len(board[0])
    def dfs(r, c):
        if r < 0 or r >= R or c < 0 or c >= C or board[r][c] != "O":
            return
        board[r][c] = "T"
        dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1)
    for r in range(R):
        for c in range(C):
            if r in (0, R - 1) or c in (0, C - 1):
                dfs(r, c)
    for r in range(R):
        for c in range(C):
            if board[r][c] == "O":
                board[r][c] = "X"
            elif board[r][c] == "T":
                board[r][c] = "O"
    return board`,
  java: `
char[][] solve(char[][] board) { //@1
    int R = board.length, C = board[0].length; //@2
    for (int r = 0; r < R; r++) { //@8
        for (int c = 0; c < C; c++) { //@9
            if (r == 0 || r == R - 1 || c == 0 || c == C - 1) //@10
                dfs(board, r, c, R, C); //@11
        }
    }
    for (int r = 0; r < R; r++) { //@12
        for (int c = 0; c < C; c++) { //@13
            if (board[r][c] == 'O') board[r][c] = 'X'; //@14,15
            else if (board[r][c] == 'T') board[r][c] = 'O'; //@16,17
        }
    }
    return board; //@18
}
void dfs(char[][] board, int r, int c, int R, int C) { //@3
    if (r < 0 || r >= R || c < 0 || c >= C || board[r][c] != 'O') return; //@4,5
    board[r][c] = 'T'; //@6
    dfs(board, r + 1, c, R, C); dfs(board, r - 1, c, R, C); //@7
    dfs(board, r, c + 1, R, C); dfs(board, r, c - 1, R, C); //@7
}`,
  easy: [
    [7, 'DFS marks any reachable "O" with a temporary symbol "T" meaning safe.'],
    [11, 'Start that DFS from every cell on the four borders of the board.'],
    [17, 'Now scan the grid: leftover "O"s are trapped so turn them into "X"; "T"s were safe so turn them back into "O".'],
    [18, 'Return the updated board.'],
  ],
  quiz: [
    { at: 1, q: 'Why start DFS from the border instead of interior O cells?', o: ['Border-connected Os are definitely NOT surrounded', 'Interior Os have fewer neighbors', 'To visit X cells first'], a: 0, why: 'Any O reachable from the border escapes; every other O left behind must be completely surrounded.' },
    { at: 3, q: 'After marking border-connected Os as T, what are the remaining Os?', o: ['Cells that escaped', 'Completely surrounded cells to flip to X', 'Walls'], a: 1, why: 'Because they could not be reached from any border O, they are enclosed by Xs on all sides.' },
  ],
  build: {
    in: () => [[['X', 'X', 'X', 'X'], ['X', 'O', 'O', 'X'], ['X', 'X', 'O', 'X'], ['X', 'O', 'X', 'X']]],
    lines: [
      [6, 'Mark safe border-connected Os with a temporary symbol.', 'Border Os become T, but we have not picked which cells start DFS.'],
      [10, 'Which cells can save an O region from being captured?', 'Safe regions are marked T, but the final pass flips nothing yet.'],
      [14, 'In the final pass, which symbol gets captured as X?', 'Trapped Os become X, but safe Ts stay T.'],
      [16, 'Restore the safe temporary markers back to O.', 'Trapped Os flip to X and border-safe Ts return to O.'],
    ],
    traps: [
      [10, 'if (r > 0 && r < R - 1 && c > 0 && c < C - 1)', 'if r > 0 and r < R - 1 and c > 0 and c < C - 1:', 'Starting DFS inside the board protects the trapped Os and flips the border O instead!'],
      [14, 'if (board[r][c] == \'T\')', 'if board[r][c] == "T":', 'Flipping T instead of O captures the safe border cells and leaves the surrounded pocket untouched.'],
    ],
  },
  want: '[["X", "X", "X", "X"], ["X", "X", "X", "X"], ["X", "X", "X", "X"], ["X", "O", "X", "X"]]',
  more: [[[[['X', 'O', 'X'], ['X', 'O', 'X'], ['X', 'X', 'X']]], '[["X", "O", "X"], ["X", "O", "X"], ["X", "X", "X"]]']],
  run(t) {
    const b = [['X', 'X', 'X', 'X'], ['X', 'O', 'O', 'X'], ['X', 'X', 'O', 'X'], ['X', 'O', 'X', 'X']];
    const R = 4, C = 4;
    const paint = (extra = {}) => {
      const hi = {};
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
        hi[`${r},${c}`] = b[r][c] === 'T' ? 'ok' : b[r][c] === 'X' ? 'dim' : 'on';
      }
      return { ...hi, ...extra };
    };
    t('Initial board', 'The center pocket of Os is surrounded by Xs. Cell (3, 1) touches the border.', 2, grid('board', b, { hi: paint() }));
    const dfs = (r, c) => {
      if (r < 0 || r >= R || c < 0 || c >= C || b[r][c] !== 'O') return;
      b[r][c] = 'T';
      t(`Mark (${r}, ${c}) safe`, 'Connected to the border, so temporarily change O to T.', 6, grid('board', b, { hi: paint() }));
      dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);
    };
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
      if (r === 0 || r === R - 1 || c === 0 || c === C - 1) dfs(r, c);
    }
    const flipHi = {};
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
      if (b[r][c] === 'O') { b[r][c] = 'X'; flipHi[`${r},${c}`] = 'bad'; }
    }
    t('Capture trapped Os', 'Every remaining O could not reach the border, so flip it to X.', 15, grid('board', b, { hi: paint(flipHi) }));
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) if (b[r][c] === 'T') b[r][c] = 'O';
    t('Restore safe Ts', 'Turn safe Ts back to O. Only the surrounded pocket was captured.', 18, grid('board', b, { hi: { ...paint(), '3,1': 'ok' } }));
  },
});

// ---------- 1020. Number of Enclaves ----------

addA2Z({
  n: 1020, slug: 'number-of-enclaves',
  title: 'Number of Enclaves [flood fill implementation - multisource]', topic: T, diff: 'Medium',
  ask: '1 is land and 0 is sea. How many land cells cannot reach the edge of the grid by walking up, down, left, or right?',
  input: 'grid = [[0,0,0,0],[1,0,1,0],[0,1,1,0],[0,0,0,0]]',
  idea: 'Same border-flood idea as Surrounded Regions: sink every land cell connected to the border by turning it to 0. Whatever 1s remain are trapped enclaves.',
  time: 'O(R × C)', space: 'O(R × C)',
  code: `
def numEnclaves(grid):
    R, C = len(grid), len(grid[0])
    def dfs(r, c):
        if r < 0 or r >= R or c < 0 or c >= C or grid[r][c] == 0:
            return
        grid[r][c] = 0
        dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1)
    for r in range(R):
        dfs(r, 0); dfs(r, C - 1)
    for c in range(C):
        dfs(0, c); dfs(R - 1, c)
    total = 0
    for r in range(R):
        total += sum(grid[r])
    return total`,
  java: `
int numEnclaves(int[][] grid) { //@1
    int R = grid.length, C = grid[0].length; //@2
    for (int r = 0; r < R; r++) { //@8
        dfs(grid, r, 0, R, C); dfs(grid, r, C - 1, R, C); //@9
    }
    for (int c = 0; c < C; c++) { //@10
        dfs(grid, 0, c, R, C); dfs(grid, R - 1, c, R, C); //@11
    }
    int total = 0; //@12
    for (int r = 0; r < R; r++) { //@13
        for (int v : grid[r]) total += v; //@14
    }
    return total; //@15
}
void dfs(int[][] grid, int r, int c, int R, int C) { //@3
    if (r < 0 || r >= R || c < 0 || c >= C || grid[r][c] == 0) return; //@4,5
    grid[r][c] = 0; //@6
    dfs(grid, r + 1, c, R, C); dfs(grid, r - 1, c, R, C); //@7
    dfs(grid, r, c + 1, R, C); dfs(grid, r, c - 1, R, C); //@7
}`,
  easy: [
    [7, 'dfs sinks a land cell to 0 and spreads to any touching land.'],
    [11, 'Flood from the left/right columns and the top/bottom rows to sink all land that can escape.'],
    [14, 'Sum what is left in every row — only trapped land cells still hold 1.'],
    [15, 'Return the total count of enclaves.'],
  ],
  quiz: [
    { at: 1, q: 'Why sink border land cells instead of just ignoring them?', o: ['Because interior land attached to them can also escape', 'To make the grid rectangular', 'So sum() stops early'], a: 0, why: 'DFS follows the whole connected component, removing every land cell with a path to the edge.' },
    { at: 3, q: 'After sinking all border-connected land, what does sum(grid[r]) count?', o: ['Water cells', 'Border land cells', 'Trapped enclave land cells'], a: 2, why: 'Every surviving 1 is land with no path to the boundary.' },
  ],
  build: {
    in: () => [[[0, 0, 0, 0], [1, 0, 1, 0], [0, 1, 1, 0], [0, 0, 0, 0]]],
    lines: [
      [4, 'When should the DFS stop walking?', 'DFS knows when to stop, but does not sink the land it visits.'],
      [6, 'Turn visited land into water so you never revisit or count it.', 'DFS sinks land, but has not been triggered from the left/right borders.'],
      [9, 'Launch DFS from both vertical borders (columns 0 and C − 1).', 'Border land is sunk, but the remaining 1s are not summed yet.'],
      [14, 'Count all surviving 1s in each row.', 'Every escaping land cell is gone, leaving only the enclaves.'],
    ],
    traps: [
      [6, '// leave grid[r][c] as 1', 'pass', 'Without sinking land to 0, DFS walks back and forth across adjacent land forever.'],
      [9, 'dfs(grid, r, 1, R, C); dfs(grid, r, C - 2, R, C);', 'dfs(r, 1); dfs(r, C - 2)', 'Starting one column inside misses the actual edge and accidentally sinks interior enclaves!'],
    ],
  },
  want: '3',
  more: [[[[[0, 1, 1, 0], [0, 0, 1, 0], [0, 0, 1, 0], [0, 0, 0, 0]]], '0']],
  run(t) {
    const g = [[0, 0, 0, 0], [1, 0, 1, 0], [0, 1, 1, 0], [0, 0, 0, 0]], R = 4, C = 4;
    const draw = (hiOverride = {}) => {
      const cells = g.map((row) => row.map((v) => (v === 0 ? '▪' : '1')));
      const hi = {};
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
        hi[`${r},${c}`] = g[r][c] === 0 ? 'dim' : 'on';
      }
      return grid('enclaves', cells, { skin: 'hedge', hi: { ...hi, ...hiOverride } });
    };
    t('Land and sea', 'Hedges are sea (0). Cell (1, 0) touches the left edge; the 3-cell cluster in the middle does not.', 2, draw());
    const dfs = (r, c) => {
      if (r < 0 || r >= R || c < 0 || c >= C || g[r][c] === 0) return;
      g[r][c] = 0;
      t(`Sink (${r}, ${c})`, 'This land cell can walk off the border, so sink it to 0.', 6, draw({ [`${r},${c}`]: 'ok' }));
      dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);
    };
    for (let r = 0; r < R; r++) { dfs(r, 0); dfs(r, C - 1); }
    for (let c = 0; c < C; c++) { dfs(0, c); dfs(R - 1, c); }
    const badHi = {}; let total = 0;
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) if (g[r][c] === 1) { badHi[`${r},${c}`] = 'bad'; total++; }
    t('Count enclaves', `Only ${total} land cells remain — none of them can reach the border.`, 15, draw(badHi), vars({ total }));
  },
});

// ---------- 127. Word Ladder ----------

addA2Z({
  n: 127, slug: 'word-ladder',
  title: 'Word ladder - 1', topic: T, diff: 'Hard',
  ask: 'Transform beginWord to endWord by changing one letter at a time, with every intermediate word in wordList. Return the number of words in the shortest sequence, or 0 if impossible.',
  input: 'begin = "hit", end = "cog", list = ["hot","dot","dog","lot","log","cog"]',
  idea: 'Each word is a node and words differing by one letter share an edge. BFS explores shortest paths first, so the first time you pop endWord gives the minimum length.',
  time: 'O(N × L × 26)', space: 'O(N)',
  code: `
def ladderLength(beginWord, endWord, wordList):
    words = set(wordList)
    if endWord not in words:
        return 0
    q = deque([(beginWord, 1)])
    while q:
        word, dist = q.popleft()
        if word == endWord:
            return dist
        for i in range(len(word)):
            for ch in "abcdefghijklmnopqrstuvwxyz":
                nxt = word[:i] + ch + word[i+1:]
                if nxt in words:
                    words.remove(nxt)
                    q.append((nxt, dist + 1))
    return 0`,
  java: `
int ladderLength(String beginWord, String endWord, List<String> wordList) { //@1
    Set<String> words = new HashSet<>(wordList); //@2
    if (!words.contains(endWord)) return 0; //@3,4
    Queue<String> q = new LinkedList<>(); //@5
    q.add(beginWord); //@5
    int dist = 1; //@5
    while (!q.isEmpty()) { //@6
        for (int sz = q.size(); sz > 0; sz--) { //@6
            String word = q.poll(); //@7
            if (word.equals(endWord)) return dist; //@8,9
            char[] a = word.toCharArray(); //@10
            for (int i = 0; i < a.length; i++) { //@10
                char old = a[i]; //@11
                for (char ch = 'a'; ch <= 'z'; ch++) { //@11
                    a[i] = ch; //@12
                    String nxt = new String(a); //@12
                    if (words.contains(nxt)) { //@13
                        words.remove(nxt); //@14
                        q.add(nxt); //@15
                    }
                }
                a[i] = old; //@10
            }
        }
        dist++; //@15
    }
    return 0; //@16
}`,
  easy: [
    [4, 'Put wordList into a set for O(1) lookup. If endWord is missing, no ladder exists.'],
    [9, 'BFS pops words by increasing length. The first time we see endWord is the shortest ladder.'],
    [15, 'Try replacing every letter with a–z. Remove each matched word so we never visit it twice, and push it with dist + 1.'],
    [16, 'If the queue runs empty without reaching endWord, return 0.'],
  ],
  quiz: [
    { at: 1, q: 'Why use BFS instead of DFS for Word Ladder?', o: ['BFS finds the shortest transformation first', 'DFS cannot check strings', 'BFS uses no queue'], a: 0, why: 'All single-letter steps cost 1, so BFS explores level by level and hits endWord at minimum distance.' },
    { at: 3, q: 'Why do we remove nxt from words immediately when pushing it?', o: ['So it is never pushed again by a longer or equal path', 'To save one character', 'Because sets only allow 1 element'], a: 0, why: 'Marking on enqueue prevents duplicate queue entries and cycles.' },
  ],
  build: {
    in: () => ['hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log', 'cog']],
    lines: [
      [5, 'Seed the BFS queue with the starting word and distance 1.', 'The queue starts right, but never checks if we reached endWord.'],
      [8, 'Stop and return dist when we pop the target word.', 'We recognize the goal, but never filter generated candidates.'],
      [13, 'Which mutated words are valid next steps?', 'Valid words are removed, but never added back with an updated distance.'],
      [15, 'Enqueue the next word with dist + 1.', 'BFS waves through the dictionary and returns the shortest ladder length.'],
    ],
    traps: [
      [13, 'if (!words.contains(nxt))', 'if nxt not in words:', 'Keeping words NOT in the dictionary wanders off into random strings and never uses wordList!'],
      [15, 'q.add(nxt); // without incrementing dist', 'q.append((nxt, dist))', 'Forgetting + 1 leaves every word at distance 1 instead of counting transformation steps.'],
    ],
  },
  want: '5',
  more: [[['hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log']], '0']],
  run(t) {
    const words = ['hit', 'hot', 'dot', 'lot', 'dog', 'log', 'cog'];
    const E = [[0, 1], [1, 2], [1, 3], [2, 3], [2, 4], [3, 5], [4, 5], [4, 6], [5, 6]];
    const hi = { 0: 'on' }, ehi = {};
    const g = () => graph('word graph', words, E, { hi: { ...hi }, ehi: { ...ehi } });
    t('Implicit graph', 'Edges connect words differing by exactly 1 letter.', 5, g(), arr('queue', ['hit:1'], { wide: true }));
    const layers = [[['hot', 1, 2, [0]]], [['dot', 2, 3, [1]], ['lot', 3, 3, [2]]], [['dog', 4, 4, [4]], ['log', 5, 4, [5]]], [['cog', 6, 5, [7, 8]]]];
    hi[0] = 'ok';
    for (const layer of layers) {
      for (const [, idx, , es] of layer) { hi[idx] = 'on'; es.forEach((e) => { ehi[e] = 'ok'; }); }
      const d = layer[0][2];
      t(`Level ${d}`, `Found ${layer.map(([w]) => w).join(', ')} at ladder length ${d}.`, d === 5 ? 9 : 15, g(), arr('queue', layer.map(([w, , x]) => `${w}:${x}`), { wide: true }), vars({ dist: d }));
      for (const [, idx] of layer) hi[idx] = 'ok';
    }
    t('Shortest length is 5', 'hit → hot → dot → dog → cog (or via lot → log) takes 5 words.', 9, g(), vars({ answer: 5 }));
  },
});

// ---------- 126. Word Ladder II ----------

addA2Z({
  n: 126, slug: 'word-ladder-ii',
  title: 'Word ladder - 2', topic: T, diff: 'Hard',
  ask: 'Return ALL shortest transformation sequences from beginWord to endWord using words from wordList.',
  input: 'begin = "hit", end = "cog", list = ["hot","dot","dog","lot","log","cog"]',
  idea: 'Run BFS level by level, storing all paths that reach each word in the next layer. Only remove newly reached words AFTER the whole level finishes so equal-length paths can share words.',
  time: 'O(N × L × 26 + paths)', space: 'O(N × paths)',
  code: `
def findLadders(beginWord, endWord, wordList):
    words = set(wordList)
    if endWord not in words:
        return []
    layer = defaultdict(list)
    layer[beginWord] = [[beginWord]]
    while layer:
        nxt = defaultdict(list)
        for w in layer:
            if w == endWord:
                return sorted(layer[w])
            for i in range(len(w)):
                for ch in "abcdefghijklmnopqrstuvwxyz":
                    nw = w[:i] + ch + w[i+1:]
                    if nw in words:
                        for p in layer[w]:
                            nxt[nw].append(p + [nw])
        words = words - set(nxt.keys())
        layer = nxt
    return []`,
  java: `
List<List<String>> findLadders(String beginWord, String endWord, List<String> wordList) { //@1
    Set<String> words = new HashSet<>(wordList); //@2
    if (!words.contains(endWord)) return new ArrayList<>(); //@3,4
    Map<String, List<List<String>>> layer = new HashMap<>(); //@5
    layer.put(beginWord, List.of(List.of(beginWord))); //@6
    while (!layer.isEmpty()) { //@7
        Map<String, List<List<String>>> nxt = new HashMap<>(); //@8
        for (String w : layer.keySet()) { //@9
            if (w.equals(endWord)) return sortPaths(layer.get(w)); //@10,11
            char[] a = w.toCharArray(); //@12
            for (int i = 0; i < a.length; i++) { //@12
                char old = a[i]; //@13
                for (char ch = 'a'; ch <= 'z'; ch++) { //@13
                    a[i] = ch; String nw = new String(a); //@14
                    if (words.contains(nw)) { //@15
                        for (List<String> p : layer.get(w)) { //@16
                            List<String> np = new ArrayList<>(p); np.add(nw); //@17
                            nxt.computeIfAbsent(nw, k -> new ArrayList<>()).add(np); //@17
                        }
                    }
                }
                a[i] = old; //@12
            }
        }
        words.removeAll(nxt.keySet()); //@18
        layer = nxt; //@19
    }
    return new ArrayList<>(); //@20
}`,
  easy: [
    [6, 'layer maps each word at the current BFS depth to every shortest path reaching it.'],
    [11, 'As soon as endWord appears in the current layer, every path to it is shortest — return them sorted.'],
    [17, 'Extend every path in layer[w] to each valid next word nw and collect them in nxt.'],
    [19, 'Only remove words in nxt from the dictionary after the entire level finishes, then advance to nxt.'],
  ],
  quiz: [
    { at: 2, q: 'Why remove used words AFTER finishing a whole BFS layer instead of immediately?', o: ['So two different paths at the same depth can both reach the same word', 'To make the dictionary bigger', 'So shorter paths are skipped'], a: 0, why: 'Immediate removal would hide alternate shortest paths that converge on the same word at the same step.' },
    { at: 4, q: 'Why can we return as soon as endWord appears in layer?', o: ['Every later layer is strictly longer', 'There is always only one path', 'The queue is empty'], a: 0, why: 'Because BFS processes all paths of length d before any path of length d + 1.' },
  ],
  build: {
    in: () => ['hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log', 'cog']],
    lines: [
      [6, 'Initialize layer with the single starting path [[beginWord]].', 'layer starts with hit, but we never stop when we hit endWord.'],
      [10, 'When do we know we have collected all shortest paths?', 'We stop at endWord, but have not checked if mutated words are valid.'],
      [15, 'Only extend to words still remaining in the dictionary.', 'Next layer is built, but used words are never removed after the level.'],
      [18, 'Remove all words discovered in this level so later levels cannot loop back.', 'All shortest paths to endWord are found and returned cleanly.'],
    ],
    traps: [
      [15, 'if (!words.contains(nw))', 'if nw not in words:', 'Checking words outside wordList produces invalid transformations!'],
      [18, '// keep used words in dictionary', 'pass', 'Never removing used words lets paths cycle back and forth across levels forever.'],
    ],
  },
  want: '[["hit", "hot", "dot", "dog", "cog"], ["hit", "hot", "lot", "log", "cog"]]',
  more: [[['a', 'c', ['b', 'c']], '[["a", "c"]]']],
  run(t) {
    const words = ['hit', 'hot', 'dot', 'lot', 'dog', 'log', 'cog'];
    const E = [[0, 1], [1, 2], [1, 3], [2, 4], [3, 5], [4, 6], [5, 6]];
    const hi = { 0: 'on' }, ehi = {};
    const g = () => graph('shortest DAG', words, E, { directed: true, hi: { ...hi }, ehi: { ...ehi } });
    t('Layer 1', 'layer = { hit: [["hit"]] }', 6, g(), map('layer', { hit: '1 path' }));
    hi[0] = 'ok'; hi[1] = 'on'; ehi[0] = 'ok';
    t('Layer 2', 'Extend hit → hot. Remove {hot} after level completes.', 18, g(), map('layer', { hot: 'hit→hot' }));
    hi[1] = 'ok'; hi[2] = 'on'; hi[3] = 'on'; ehi[1] = 'ok'; ehi[2] = 'ok';
    t('Layer 3', 'Branch to dot and lot. Remove {dot, lot} after level completes.', 18, g(), map('layer', { dot: 'hit→hot→dot', lot: 'hit→hot→lot' }));
    hi[2] = 'ok'; hi[3] = 'ok'; hi[4] = 'on'; hi[5] = 'on'; ehi[3] = 'ok'; ehi[4] = 'ok';
    t('Layer 4', 'Extend dot→dog and lot→log. Remove {dog, log}.', 18, g(), map('layer', { dog: '…→dot→dog', log: '…→lot→log' }));
    hi[4] = 'ok'; hi[5] = 'ok'; hi[6] = 'ok'; ehi[5] = 'ok'; ehi[6] = 'ok';
    t('Layer 5 — found cog!', 'Both shortest paths reach cog at length 5, so return both.', 11, g(), arr('paths', ['hit→hot→dot→dog→cog', 'hit→hot→lot→log→cog'], { wide: true, hi: all(2, 'ok') }));
  },
});

// ---------- 711. Number of Distinct Islands II ----------

addA2Z({
  n: 711, slug: 'number-of-distinct-islands-ii',
  title: 'Number of Distinct Islands [dfs multisource]', topic: T, diff: 'Hard',
  ask: 'Count how many distinct island shapes exist if two islands are considered the same after any rotation or reflection.',
  input: 'grid = 4×5 grid with 2 rotated L-shapes and 1 single cell',
  idea: 'Collect each island’s cells via DFS. Normalize by generating all 8 reflections/rotations, sorting each, shifting its first cell to (0, 0), and keeping the lexicographically smallest tuple.',
  time: 'O(R × C log(R × C))', space: 'O(R × C)',
  code: `
def numDistinctIslands2(grid):
    R, C = len(grid), len(grid[0])
    def dfs(r, c, pts):
        if r < 0 or r >= R or c < 0 or c >= C or grid[r][c] == 0:
            return
        grid[r][c] = 0
        pts.append((r, c))
        dfs(r + 1, c, pts); dfs(r - 1, c, pts)
        dfs(r, c + 1, pts); dfs(r, c - 1, pts)
    def norm(pts):
        forms = []
        for sx, sy in ((1, 1), (1, -1), (-1, 1), (-1, -1)):
            a = sorted([(sx * r, sy * c) for r, c in pts])
            b = sorted([(sx * c, sy * r) for r, c in pts])
            for s in (a, b):
                r0, c0 = s[0]
                forms.append(tuple([(r - r0, c - c0) for r, c in s]))
        return min(forms)
    shapes = set()
    for r in range(R):
        for c in range(C):
            if grid[r][c] == 1:
                pts = []
                dfs(r, c, pts)
                shapes.add(norm(pts))
    return len(shapes)`,
  java: `
int numDistinctIslands2(int[][] grid) { //@1
    int R = grid.length, C = grid[0].length; //@2
    Set<String> shapes = new HashSet<>(); //@19
    for (int r = 0; r < R; r++) { //@20
        for (int c = 0; c < C; c++) { //@21
            if (grid[r][c] == 1) { //@22
                List<int[]> pts = new ArrayList<>(); //@23
                dfs(grid, r, c, pts, R, C); //@24
                shapes.add(norm(pts)); //@25
            }
        }
    }
    return shapes.size(); //@26
}
void dfs(int[][] grid, int r, int c, List<int[]> pts, int R, int C) { //@3
    if (r < 0 || r >= R || c < 0 || c >= C || grid[r][c] == 0) return; //@4,5
    grid[r][c] = 0; //@6
    pts.add(new int[]{r, c}); //@7
    dfs(grid, r + 1, c, pts, R, C); dfs(grid, r - 1, c, pts, R, C); //@8
    dfs(grid, r, c + 1, pts, R, C); dfs(grid, r, c - 1, pts, R, C); //@9
}
String norm(List<int[]> pts) { //@10
    List<String> forms = new ArrayList<>(); //@11
    int[][] signs = {{1,1},{1,-1},{-1,1},{-1,-1}}; //@12
    for (int[] sg : signs) { //@12
        for (int swap = 0; swap < 2; swap++) { //@13,14,15
            List<int[]> s = new ArrayList<>(); //@15
            for (int[] p : pts) s.add(swap == 0 ? new int[]{sg[0]*p[0], sg[1]*p[1]} : new int[]{sg[0]*p[1], sg[1]*p[0]}); //@13,14
            s.sort((x, y) -> x[0] != y[0] ? x[0] - y[0] : x[1] - y[1]); //@13,14
            int r0 = s.get(0)[0], c0 = s.get(0)[1]; //@16
            StringBuilder sb = new StringBuilder(); //@17
            for (int[] p : s) sb.append(p[0]-r0).append(',').append(p[1]-c0).append(';'); //@17
            forms.add(sb.toString()); //@17
        }
    }
    Collections.sort(forms); return forms.get(0); //@18
}`,
  easy: [
    [9, 'dfs collects all (r, c) coordinates of one island and sinks them to 0 so it is not counted twice.'],
    [15, 'Generate all 8 symmetries by combining sign flips (±1, ±1) with optionally swapping r and c.'],
    [18, 'Shift each transformed shape so its smallest cell sits at (0, 0), then pick the minimum tuple as its canonical signature.'],
    [26, 'Insert each canonical signature into a set and return its size.'],
  ],
  quiz: [
    { at: 2, q: 'Why generate 8 transformations in norm(pts)?', o: ['A square has 4 rotations × 2 reflections = 8 symmetries', 'Because each cell has 8 neighbors', 'To visit diagonals'], a: 0, why: 'Any rotation (0°, 90°, 180°, 270°) or mirror image maps to one of those 8 sign/swap combinations.' },
    { at: 3, q: 'Why subtract s[0] = (r0, c0) from every cell?', o: ['So identical shapes at different positions match', 'To flip the island upside down', 'To remove the first cell'], a: 0, why: 'Shifting to origin (0, 0) removes translation differences.' },
  ],
  build: {
    in: () => [[[1, 1, 0, 0, 0], [1, 0, 0, 0, 0], [0, 0, 1, 0, 1], [0, 0, 0, 1, 1]]],
    lines: [
      [6, 'Sink visited land cells so DFS never loops on the same island.', 'DFS collects points, but misses the rotated/swapped symmetry half.'],
      [14, 'Also swap r and c to cover 90° and 270° rotations.', 'All 8 symmetries are created, but not shifted to the origin yet.'],
      [17, 'Shift each sorted transform so its first cell is at (0, 0).', 'Canonical shape signatures are ready, but never added to the set.'],
      [25, 'Record each island’s canonical signature in shapes.', 'Congruent islands collapse into one entry in the set.'],
    ],
    traps: [
      [6, '// forget to clear grid[r][c]', 'pass', 'Without sinking land to 0, DFS bounces infinitely between neighboring land cells.'],
      [17, 'forms.add(toKey(s)); // forget origin shift', 'forms.append(tuple(s))', 'Without subtracting (r0, c0), identical islands in different places get different signatures!'],
    ],
  },
  want: '2',
  more: [[[[[1, 1, 0, 0], [1, 0, 0, 0], [0, 0, 0, 1], [0, 0, 1, 1]]], '1']],
  run(t) {
    const g = [[1, 1, 0, 0, 0], [1, 0, 0, 0, 0], [0, 0, 1, 0, 1], [0, 0, 0, 1, 1]];
    const draw = (hi) => grid('grid', g, { hi });
    const base = {};
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) base[`${r},${c}`] = g[r][c] ? 'on' : 'dim';
    t('Three islands on the grid', 'Top-left L, single cell in the middle, and bottom-right rotated L.', 2, draw(base));
    const h1 = { ...base, '0,0': 'ok', '0,1': 'ok', '1,0': 'ok' };
    t('Island #1: L-shape', 'Canonical shape after 8 symmetries + origin shift: (0,0)(0,1)(1,0).', 25, draw(h1), arr('shapes', ['L:(0,0)(0,1)(1,0)'], { wide: true }));
    const h2 = { ...h1, '2,2': 'on' };
    t('Island #2: single cell', 'Canonical shape: (0,0). Different from L, so set size is 2.', 25, draw(h2), arr('shapes', ['L:(0,0)(0,1)(1,0)', 'dot:(0,0)'], { wide: true }));
    const h3 = { ...h2, '2,4': 'ok', '3,3': 'ok', '3,4': 'ok' };
    t('Island #3: rotated L', 'Its 180° rotation matches (0,0)(0,1)(1,0)! Already in shapes.', 25, draw(h3), arr('shapes', ['L:(0,0)(0,1)(1,0)', 'dot:(0,0)'], { wide: true, hi: all(2, 'ok') }), vars({ answer: 2 }));
  },
});

// ---------- 785. Is Graph Bipartite? ----------

addA2Z({
  n: 785, slug: 'is-graph-bipartite',
  title: 'Bipartite Graph (DFS)', topic: T, diff: 'Medium',
  ask: 'Can you color every node with one of two colors (0 or 1) so no edge connects two nodes of the same color?',
  input: 'graph = [[1,3],[0,2],[1,3],[0,2]]',
  idea: 'DFS 2-coloring: give each unvisited node color 0, and force every neighbor to take the opposite color (1 − c). If any edge meets a neighbor with the same color, it is not bipartite.',
  time: 'O(V + E)', space: 'O(V)',
  code: `
def isBipartite(graph):
    color = {}
    def dfs(u, c):
        color[u] = c
        for v in graph[u]:
            if v in color:
                if color[v] == c:
                    return False
            elif not dfs(v, 1 - c):
                return False
        return True
    for u in range(len(graph)):
        if u not in color and not dfs(u, 0):
            return False
    return True`,
  java: `
boolean isBipartite(int[][] graph) { //@1
    Map<Integer, Integer> color = new HashMap<>(); //@2
    for (int u = 0; u < graph.length; u++) { //@12
        if (!color.containsKey(u) && !dfs(u, 0, graph, color)) //@13
            return false; //@14
    }
    return true; //@15
}
boolean dfs(int u, int c, int[][] graph, Map<Integer, Integer> color) { //@3
    color.put(u, c); //@4
    for (int v : graph[u]) { //@5
        if (color.containsKey(v)) { //@6
            if (color.get(v) == c) return false; //@7,8
        } else if (!dfs(v, 1 - c, graph, color)) { //@9
            return false; //@10
        }
    }
    return true; //@11
}`,
  easy: [
    [4, 'Assign node u color c (either 0 or 1) as soon as we enter it.'],
    [8, 'If a neighbor is already colored the same as u, return False — conflict found.'],
    [10, 'Otherwise recursively color the neighbor with 1 − c (the opposite color).'],
    [15, 'Loop over all nodes so disconnected components are checked too.'],
  ],
  quiz: [
    { at: 2, q: 'What does 1 − c produce when c is 0 or 1?', o: ['Flips 0 to 1 and 1 to 0', 'Always returns 1', 'Checks parity of node id'], a: 0, why: '1 − 0 = 1 and 1 − 1 = 0, alternating colors across every edge.' },
    { at: 4, q: 'Which graphs are never bipartite?', o: ['Graphs with an odd-length cycle', 'Trees', 'Even cycles like a square'], a: 0, why: 'Walking around an odd cycle forces the starting node to clash with itself.' },
  ],
  build: {
    in: () => [[[1, 3], [0, 2], [1, 3], [0, 2]]],
    lines: [
      [4, 'Save the color assigned to node u.', 'u is colored, but we never check for clashes with already-colored neighbors.'],
      [7, 'When does an already-colored neighbor break bipartiteness?', 'Conflicts are caught, but uncolored neighbors are not recursed on.'],
      [9, 'Color an unvisited neighbor with the opposite color.', 'DFS works on one component, but disconnected nodes still need to be checked.'],
      [13, 'Only start a new DFS from nodes that have not been colored yet.', 'All components are 2-colored cleanly and checked for conflicts.'],
    ],
    traps: [
      [7, 'if (color.get(v) != c)', 'if color[v] != c:', 'Rejecting neighbors with the opposite color fails on every valid edge!'],
      [9, 'else if (!dfs(v, c, graph, color))', 'elif not dfs(v, c):', 'Passing the same color c instead of 1 − c creates an instant conflict with every neighbor.'],
    ],
  },
  want: 'True',
  more: [[[[[1, 2, 3], [0, 2], [0, 1, 3], [0, 2]]], 'False']],
  run(t) {
    const E = [[0, 1], [1, 2], [2, 3], [3, 0]], hi = {}, ehi = {};
    const g = () => graph('4-cycle', [0, 1, 2, 3], E, { hi: { ...hi }, ehi: { ...ehi } });
    t('Two colors needed', 'Try painting with color 0 (green) and color 1 (amber).', 2, g());
    hi[0] = 'ok';
    t('Color 0 → green', 'Start DFS at node 0 with color 0.', 4, g(), map('color', { 0: '0 (green)' }));
    hi[1] = 'on'; ehi[0] = 'ok';
    t('Color 1 → amber', 'Edge 0–1: neighbor 1 must take 1 − 0 = 1.', 9, g(), map('color', { 0: '0', 1: '1' }));
    hi[2] = 'ok'; ehi[1] = 'ok';
    t('Color 2 → green', 'Edge 1–2: neighbor 2 must take 1 − 1 = 0.', 9, g(), map('color', { 0: '0', 1: '1', 2: '0' }));
    hi[3] = 'on'; ehi[2] = 'ok';
    t('Color 3 → amber', 'Edge 2–3: neighbor 3 takes color 1.', 9, g(), map('color', { 0: '0', 1: '1', 2: '0', 3: '1' }));
    ehi[3] = 'ok';
    t('Check edge 3–0', 'Node 3 is 1, node 0 is 0 — different colors! Graph is bipartite.', 15, g(), map('color', { 0: '0', 1: '1', 2: '0', 3: '1' }), vars({ answer: 'True' }));
  },
});

// ---------- 210. Course Schedule II (DFS cycle detection + topo sort) ----------

addA2Z({
  n: 210, slug: 'course-schedule-ii',
  title: 'Cycle Detection in Directed Graph (DFS)', topic: T, diff: 'Medium',
  ask: 'Each pair [a, b] means you must take course b before course a. Return a valid course order, or [] if a cycle makes it impossible.',
  input: 'n = 4, prerequisites = [[0,2],[3,0],[1,3],[1,0]]',
  idea: '3-color DFS: 0 = unvisited, 1 = on current path, 2 = finished. Seeing a neighbor in state 1 means a directed cycle! Append nodes on exit and reverse for topological order.',
  time: 'O(V + E)', space: 'O(V + E)',
  code: `
def findOrder(numCourses, prerequisites):
    g = [[] for _ in range(numCourses)]
    for a, b in prerequisites:
        g[b].append(a)
    state = [0] * numCourses
    order = []
    def dfs(u):
        state[u] = 1
        for v in g[u]:
            if state[v] == 1:
                return False
            if state[v] == 0 and not dfs(v):
                return False
        state[u] = 2
        order.append(u)
        return True
    for i in range(numCourses):
        if state[i] == 0 and not dfs(i):
            return []
    return order[::-1]`,
  java: `
int[] findOrder(int numCourses, int[][] prerequisites) { //@1
    List<List<Integer>> g = new ArrayList<>(); //@2
    for (int i = 0; i < numCourses; i++) g.add(new ArrayList<>()); //@2
    for (int[] p : prerequisites) g.get(p[1]).add(p[0]); //@3,4
    int[] state = new int[numCourses]; //@5
    List<Integer> order = new ArrayList<>(); //@6
    for (int i = 0; i < numCourses; i++) { //@17
        if (state[i] == 0 && !dfs(i, g, state, order)) //@18
            return new int[0]; //@19
    }
    Collections.reverse(order); //@20
    return order.stream().mapToInt(Integer::intValue).toArray(); //@20
}
boolean dfs(int u, List<List<Integer>> g, int[] state, List<Integer> order) { //@7
    state[u] = 1; //@8
    for (int v : g.get(u)) { //@9
        if (state[v] == 1) return false; //@10,11
        if (state[v] == 0 && !dfs(v, g, state, order)) return false; //@12,13
    }
    state[u] = 2; //@14
    order.add(u); //@15
    return true; //@16
}`,
  easy: [
    [4, 'Draw directed edges b → a meaning prerequisite b must come before course a.'],
    [11, 'Mark nodes 1 while on the recursion stack. Reaching a state-1 node means a cycle exists.'],
    [16, 'After all dependents finish, mark u as 2 (done) and append it to order (post-order).'],
    [20, 'Reverse the post-order list so every prerequisite appears before its dependents.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we need 3 states instead of a simple boolean visited array?', o: ['To distinguish an active cycle (1) from a safely finished node (2)', 'To save memory', 'Because graphs can have 3 colors'], a: 0, why: 'Reaching a finished node (state 2) is just a harmless diamond path; reaching an active ancestor (state 1) is a true cycle.' },
    { at: 4, q: 'Why reverse order at the end?', o: ['Nodes were appended after all courses that depend on them', 'To sort numerically', 'To remove cycles'], a: 0, why: 'Post-order puts dependents first; reversing puts prerequisites first.' },
  ],
  build: {
    in: () => [4, [[0, 2], [3, 0], [1, 3], [1, 0]]],
    lines: [
      [4, 'Which direction does the prerequisite arrow point?', 'Edges point b→a, but DFS never marks active nodes.'],
      [8, 'Mark u as actively visiting on the current path.', 'u is marked 1, but we never check if a neighbor forms a cycle.'],
      [10, 'Which state means we walked back onto our own active path?', 'Cycles are caught, but finished nodes are never added to order.'],
      [15, 'Record u once all courses depending on it have finished.', 'order holds the reverse topological order, waiting to be flipped.'],
      [20, 'Flip post-order so prerequisites come before dependents.', 'Returns a valid course order whenever the graph is acyclic.'],
    ],
    traps: [
      [4, 'g.get(p[0]).add(p[1]);', 'g[a].append(b)', 'Reversing the arrows produces the opposite order with dependents before prerequisites!'],
      [10, 'if (state[v] == 2) return false;', 'if state[v] == 2:', 'Treating already-finished nodes as cycles falsely rejects valid diamond DAGs like 0→3→1 and 0→1.'],
    ],
  },
  want: '[2, 0, 3, 1]',
  more: [[[2, [[1, 0], [0, 1]]], '[]']],
  run(t) {
    const E = [[2, 0], [0, 3], [3, 1], [0, 1]], hi = {}, ehi = {}, order = [];
    const st = [0, 0, 0, 0];
    const g = () => graph('prerequisites', [0, 1, 2, 3], E, { directed: true, hi: { ...hi }, ehi: { ...ehi } });
    t('Directed edges b → a', 'Unique valid order: 2 must come first, then 0, then 3, then 1.', 4, g(), arr('state', st));
    hi[0] = 'on'; st[0] = 1;
    t('DFS(0): visiting', 'state[0] = 1 (on stack). Follow edge 0 → 3.', 8, g(), arr('state', st));
    hi[3] = 'on'; st[3] = 1; ehi[1] = 'ok';
    t('DFS(3): visiting', 'state[3] = 1. Follow edge 3 → 1.', 8, g(), arr('state', st));
    hi[1] = 'on'; st[1] = 1; ehi[2] = 'ok';
    t('DFS(1): finish', 'No outgoing edges. Mark 1 done (state 2), append 1.', 15, g(), arr('state', [1, 2, 0, 1]), arr('order', [1]));
    hi[1] = 'ok'; st[1] = 2; order.push(1);
    hi[3] = 'ok'; st[3] = 2; order.push(3);
    t('Back to 3: finish', 'All neighbors of 3 finished. Append 3.', 15, g(), arr('state', st), arr('order', order));
    ehi[3] = 'dim';
    t('Edge 0 → 1 is safe', 'state[1] == 2 (already finished, NOT a cycle!).', 10, g(), arr('state', st), arr('order', order));
    hi[0] = 'ok'; st[0] = 2; order.push(0);
    t('Finish 0', 'Append 0. Next unvisited node is 2.', 15, g(), arr('state', st), arr('order', order));
    hi[2] = 'ok'; st[2] = 2; ehi[0] = 'dim'; order.push(2);
    t('Finish 2', 'Neighbor 0 is already state 2. Append 2.', 15, g(), arr('state', st), arr('order', order));
    t('Reverse post-order', 'order[::-1] = [2, 0, 3, 1].', 20, g(), arr('result', [2, 0, 3, 1], { hi: all(4, 'ok') }));
  },
});

// ---------- 207. Course Schedule I (Kahn's BFS) ----------

addA2Z({
  n: 207, slug: 'course-schedule',
  title: 'Course Schedule - I', topic: T, diff: 'Medium',
  ask: 'Given numCourses and prerequisites [a, b] (take b before a), return True if you can finish all courses.',
  input: 'n = 4, prerequisites = [[1,0],[2,1],[3,2],[1,3]]',
  idea: 'Kahn’s BFS topological sort: track each course’s indegree (prerequisites left). Repeatedly take courses with indegree 0 and lower their dependents’ indegree. You finish all courses iff every course gets taken.',
  time: 'O(V + E)', space: 'O(V + E)',
  code: `
def canFinish(numCourses, prerequisites):
    g = [[] for _ in range(numCourses)]
    indeg = [0] * numCourses
    for a, b in prerequisites:
        g[b].append(a)
        indeg[a] += 1
    q = deque([i for i in range(numCourses) if indeg[i] == 0])
    done = 0
    while q:
        u = q.popleft()
        done += 1
        for v in g[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return done == numCourses`,
  java: `
boolean canFinish(int numCourses, int[][] prerequisites) { //@1
    List<List<Integer>> g = new ArrayList<>(); //@2
    for (int i = 0; i < numCourses; i++) g.add(new ArrayList<>()); //@2
    int[] indeg = new int[numCourses]; //@3
    for (int[] p : prerequisites) { //@4
        g.get(p[1]).add(p[0]); //@5
        indeg[p[0]]++; //@6
    }
    Queue<Integer> q = new LinkedList<>(); //@7
    for (int i = 0; i < numCourses; i++) //@7
        if (indeg[i] == 0) q.add(i); //@7
    int done = 0; //@8
    while (!q.isEmpty()) { //@9
        int u = q.poll(); //@10
        done++; //@11
        for (int v : g.get(u)) { //@12
            if (--indeg[v] == 0) q.add(v); //@13,14,15
        }
    }
    return done == numCourses; //@16
}`,
  easy: [
    [6, 'Count how many prerequisites (indegree) each course is waiting on.'],
    [8, 'Put every course with indegree 0 into the queue — you can take those right away.'],
    [15, 'Take course u, count it as done, and unlock any dependent whose indegree drops to 0.'],
    [16, 'If all courses were taken (no cycle blocked them), return True.'],
  ],
  quiz: [
    { at: 1, q: 'What does indeg[a] == 0 mean?', o: ['All prerequisites of course a are satisfied', 'Course a has no dependents', 'Course a is in a cycle'], a: 0, why: 'Indegree counts incoming prerequisite edges; zero means nothing blocks taking course a.' },
    { at: 3, q: 'Why do courses 1, 2, 3 never enter the queue?', o: ['Each one waits on the previous one in a cycle', 'They have indegree 0', 'The queue is capped at 1'], a: 0, why: 'After taking 0, courses 1, 2, and 3 all still have indegree 1 because of the cycle 1 → 2 → 3 → 1.' },
  ],
  build: {
    in: () => [4, [[1, 0], [2, 1], [3, 2], [1, 3]]],
    lines: [
      [6, 'Each edge b → a adds one prerequisite waiting on course a.', 'indeg is counted, but the queue has not been seeded yet.'],
      [7, 'Which courses can you take right away?', 'Ready courses start in the queue, but dependents are never unlocked.'],
      [13, 'Taking u satisfies one prerequisite of neighbor v.', 'indeg drops, now decide when v becomes ready.'],
      [14, 'When is neighbor v unlocked?', 'Every ready course is popped and counted in done.'],
      [16, 'Compare courses completed with total courses.', 'Returns True iff there is no cycle.'],
    ],
    traps: [
      [7, 'if (indeg[i] > 0) q.add(i);', 'q = deque([i for i in range(numCourses) if indeg[i] > 0])', 'Seeding courses with indegree > 0 starts with blocked courses instead of prerequisite-free ones!'],
      [14, 'if (--indeg[v] >= 0) q.add(v);', 'if indeg[v] >= 0:', 'Checking >= 0 pushes courses before all prerequisites finish and loops around cycles forever.'],
    ],
  },
  want: 'False',
  more: [[[4, [[1, 0], [2, 0], [3, 1], [3, 2]]], 'True'], [[2, [[1, 0]]], 'True']],
  run(t) {
    const E = [[0, 1], [1, 2], [2, 3], [3, 1]];
    const indeg = [0, 2, 1, 1], hi = { 0: 'on' }, ehi = {};
    const g = () => graph('courses', [0, 1, 2, 3], E, { directed: true, hi: { ...hi }, ehi: { ...ehi } });
    t('Initial indegrees', 'Course 0 has 0 prerequisites. Courses 1, 2, 3 form a cycle 1→2→3→1.', 7, g(), arr('indeg', indeg), arr('queue', [0]), vars({ done: 0 }));
    hi[0] = 'ok'; ehi[0] = 'ok'; indeg[1] = 1;
    t('Take course 0', 'Decrement indeg[1] from 2 to 1. Still blocked by course 3!', 13, g(), arr('indeg', indeg), arr('queue', []), vars({ done: 1 }));
    hi[1] = 'bad'; hi[2] = 'bad'; hi[3] = 'bad'; ehi[1] = 'bad'; ehi[2] = 'bad'; ehi[3] = 'bad';
    t('Queue empty — cycle!', 'done = 1, but numCourses = 4. Courses 1, 2, 3 are deadlocked, so return False.', 16, g(), arr('indeg', indeg), vars({ done: 1, answer: 'False' }));
  },
});

// ---------- 802. Find Eventual Safe States ----------

addA2Z({
  n: 802, slug: 'find-eventual-safe-states',
  title: 'Find eventual safe states', topic: T, diff: 'Medium',
  ask: 'A node is eventually safe if every possible path starting from it reaches a terminal node (no outgoing edges). Return all safe nodes in ascending order.',
  input: 'graph = [[1,2],[2,3],[4],[0],[],[]]',
  idea: 'Use 3-state DFS: 0 = unvisited, 1 = visiting (unsafe/cycle if reached again), 2 = confirmed safe. A node is safe iff every outgoing neighbor is safe.',
  time: 'O(V + E)', space: 'O(V)',
  code: `
def eventualSafeNodes(graph):
    n = len(graph)
    state = [0] * n
    def dfs(u):
        if state[u] > 0:
            return state[u] == 2
        state[u] = 1
        for v in graph[u]:
            if not dfs(v):
                return False
        state[u] = 2
        return True
    res = []
    for i in range(n):
        if dfs(i):
            res.append(i)
    return res`,
  java: `
List<Integer> eventualSafeNodes(int[][] graph) { //@1
    int n = graph.length; //@2
    int[] state = new int[n]; //@3
    List<Integer> res = new ArrayList<>(); //@13
    for (int i = 0; i < n; i++) { //@14
        if (dfs(i, graph, state)) res.add(i); //@15,16
    }
    return res; //@17
}
boolean dfs(int u, int[][] graph, int[] state) { //@4
    if (state[u] > 0) return state[u] == 2; //@5,6
    state[u] = 1; //@7
    for (int v : graph[u]) { //@8
        if (!dfs(v, graph, state)) return false; //@9,10
    }
    state[u] = 2; //@11
    return true; //@12
}`,
  easy: [
    [6, 'If we already touched u, return True only if it was confirmed safe (state 2).'],
    [10, 'Assume u is unsafe (state 1) while checking all neighbors. If any neighbor fails, u stays unsafe.'],
    [12, 'If every neighbor is safe (including when u has no neighbors), mark u as safe (state 2).'],
    [17, 'Collect every node for which dfs(i) returns True.'],
  ],
  quiz: [
    { at: 2, q: 'Why leave state[u] as 1 when returning False early?', o: ['So future searches immediately know u leads into a cycle', 'Because 1 means safe', 'To save an assignment'], a: 0, why: 'Memoizing unsafe nodes avoids re-exploring cycles over and over.' },
    { at: 4, q: 'Why is node 2 safe even though nodes 0 and 1 point to it?', o: ['Safety only cares about outgoing paths from node 2', 'Incoming edges cancel cycles', 'Because 2 < 3'], a: 0, why: 'From node 2 you can only move to terminal node 4, never into the cycle 0→1→3→0.' },
  ],
  build: {
    in: () => [[[1, 2], [2, 3], [4], [0], [], []]],
    lines: [
      [6, 'For an already-visited node, which state means it is safe?', 'Memoized checks work, but nodes are never marked visiting.'],
      [7, 'Mark u as visiting before recursing on its neighbors.', 'Visiting is marked, but we never check if every neighbor is safe.'],
      [9, 'If any outgoing neighbor is unsafe, u cannot be safe either.', 'Unsafe paths bail out, but surviving nodes are never marked safe.'],
      [11, 'All neighbors are safe — promote u to state 2.', 'Every node is accurately classified as safe (2) or unsafe (1).'],
    ],
    traps: [
      [6, 'return state[u] == 1;', 'return state[u] == 1', 'Returning True for state 1 calls cycle nodes safe!'],
      [11, 'state[u] = 1;', 'state[u] = 1', 'Leaving finished nodes at state 1 makes every safe node look unsafe on subsequent checks.'],
    ],
  },
  want: '[2, 4, 5]',
  more: [[[[[1, 2], [2, 3], [5], [0], [5], [], []]], '[2, 4, 5, 6]']],
  run(t) {
    const E = [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 0]];
    const st = [0, 0, 0, 0, 0, 0], hi = {}, ehi = {};
    const g = () => graph('directed graph', [0, 1, 2, 3, 4, 5], E, { directed: true, hi: { ...hi }, ehi: { ...ehi } });
    t('Which nodes escape cycles?', 'Nodes 4 and 5 are terminal. Cycle is 0 → 1 → 3 → 0.', 3, g(), arr('state', st));
    hi[0] = 'on'; hi[1] = 'on'; hi[2] = 'on'; hi[4] = 'ok';
    st[0] = 1; st[1] = 1; st[2] = 2; st[4] = 2; ehi[1] = 'ok'; ehi[2] = 'ok'; ehi[4] = 'ok';
    t('Path 0 → 2 → 4 is safe', 'Terminal node 4 is safe (2), so node 2 is also safe (2).', 11, g(), arr('state', st));
    hi[3] = 'bad'; st[3] = 1; ehi[0] = 'bad'; ehi[3] = 'bad'; ehi[5] = 'bad';
    t('Cycle 0 → 1 → 3 → 0!', '3 hits state-1 node 0, so 3, 1, and 0 all stay unsafe (1).', 6, g(), arr('state', st));
    hi[0] = 'bad'; hi[1] = 'bad'; hi[2] = 'ok'; hi[5] = 'ok'; st[5] = 2;
    t('Node 5 is terminal (safe)', 'Final safe states: [2, 4, 5].', 17, g(), arr('state', st), arr('safe', [2, 4, 5], { hi: all(3, 'ok') }));
  },
});

// ---------- 269. Alien Dictionary ----------

addA2Z({
  n: 269, slug: 'alien-dictionary',
  title: 'Alien dictionary', topic: T, diff: 'Hard',
  ask: 'Words are sorted in an unknown alien alphabet. Infer a valid character ordering, or return "" if the input is contradictory.',
  input: 'words = ["wrt","wrf","er","ett","rftt"]',
  idea: 'Compare each adjacent pair of words. The first differing character gives a directed edge a[j] → b[j]. Watch for invalid prefixes like ["abc", "ab"], then run Kahn’s topological sort.',
  time: 'O(total chars)', space: 'O(1)',
  code: `
def alienOrder(words):
    chars = set()
    for w in words:
        for ch in w:
            chars.add(ch)
    g = defaultdict(list)
    indeg = {}
    for ch in chars:
        indeg[ch] = 0
    for i in range(len(words) - 1):
        a, b = words[i], words[i + 1]
        if len(a) > len(b) and a.startswith(b):
            return ""
        for j in range(min(len(a), len(b))):
            if a[j] != b[j]:
                g[a[j]].append(b[j])
                indeg[b[j]] += 1
                break
    q = deque([ch for ch in indeg if indeg[ch] == 0])
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in g[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return "".join(order) if len(order) == len(indeg) else ""`,
  java: `
String alienOrder(String[] words) { //@1
    Set<Character> chars = new HashSet<>(); //@2
    for (String w : words) for (char ch : w.toCharArray()) chars.add(ch); //@3,4,5
    Map<Character, List<Character>> g = new HashMap<>(); //@6
    Map<Character, Integer> indeg = new HashMap<>(); //@7
    for (char ch : chars) { indeg.put(ch, 0); g.put(ch, new ArrayList<>()); } //@8,9
    for (int i = 0; i < words.length - 1; i++) { //@10
        String a = words[i], b = words[i + 1]; //@11
        if (a.length() > b.length() && a.startsWith(b)) return ""; //@12,13
        for (int j = 0; j < Math.min(a.length(), b.length()); j++) { //@14
            if (a.charAt(j) != b.charAt(j)) { //@15
                g.get(a.charAt(j)).add(b.charAt(j)); //@16
                indeg.put(b.charAt(j), indeg.get(b.charAt(j)) + 1); //@17
                break; //@18
            }
        }
    }
    Queue<Character> q = new LinkedList<>(); //@19
    for (char ch : indeg.keySet()) if (indeg.get(ch) == 0) q.add(ch); //@19
    StringBuilder order = new StringBuilder(); //@20
    while (!q.isEmpty()) { //@21
        char u = q.poll(); order.append(u); //@22,23
        for (char v : g.get(u)) { //@24
            indeg.put(v, indeg.get(v) - 1); //@25
            if (indeg.get(v) == 0) q.add(v); //@26,27
        }
    }
    return order.length() == indeg.size() ? order.toString() : ""; //@28
}`,
  easy: [
    [9, 'Collect every distinct character and start each one with indegree 0.'],
    [13, 'If a longer word appears before its own prefix (like "abc" before "ab"), the order is invalid — return "".'],
    [18, 'For each adjacent pair, only the FIRST differing letter gives an ordering rule a[j] → b[j], then break.'],
    [28, 'Run Kahn’s BFS. If every character was emitted, return the joined string; otherwise a cycle exists, so return "".'],
  ],
  quiz: [
    { at: 2, q: 'Why break after the first mismatching letter in a pair (a, b)?', o: ['Later letters do not affect alphabetical order once an earlier position differs', 'To avoid checking the last letter', 'Because strings only have 1 mismatch'], a: 0, why: 'Just like "cat" < "dog": comparing "a" vs "o" tells us nothing because "c" < "d" already decided the order.' },
    { at: 3, q: 'Why return "" when len(a) > len(b) and a.startswith(b)?', o: ['A prefix must always come before a longer word sharing that prefix', 'Because longer words are ignored', 'To prevent division by zero'], a: 0, why: 'No alphabet ordering can ever place "abc" before "ab".' },
  ],
  build: {
    in: () => [['wrt', 'wrf', 'er', 'ett', 'rftt']],
    lines: [
      [12, 'Catch the invalid prefix case where a longer word comes before its prefix.', 'Prefix errors are caught, now find the ordering constraint between two words.'],
      [15, 'Look for the first position where adjacent words differ.', 'Ordering edge is added, now stop comparing this pair.'],
      [18, 'Stop right after recording the first mismatch for this pair.', 'Constraints are built; now unlock characters during Kahn’s BFS.'],
      [26, 'When does a character become ready to append to order?', 'BFS emits letters, now verify no cycle blocked any letter.'],
      [28, 'Return the joined order only if every character was placed.', 'Returns the alien alphabet order or "" on contradiction.'],
    ],
    traps: [
      [12, 'if (a.length() < b.length() && b.startsWith(a)) return "";', 'if len(a) < len(b) and b.startswith(a):', 'A shorter prefix coming first is VALID — rejecting it breaks legal inputs!'],
      [18, 'continue;', 'continue', 'Continuing past the first mismatch adds bogus constraints like a→b from comparing "ba" and "ab"!'],
    ],
  },
  want: '"wertf"',
  more: [[[['abc', 'ab']], '""'], [[['ba', 'ab']], '"ba"'], [[['z', 'x', 'z']], '""']],
  run(t) {
    const words = ['wrt', 'wrf', 'er', 'ett', 'rftt'];
    const nodes = ['w', 'e', 'r', 't', 'f'];
    const edges = [];
    const hi = {}, ehi = {};
    const g = () => graph('alphabet DAG', nodes, edges, { directed: true, hi: { ...hi }, ehi: { ...ehi } });
    const pairs = [
      ['wrt', 'wrf', 3, 4, 't → f'],
      ['wrf', 'er', 0, 1, 'w → e'],
      ['er', 'ett', 2, 3, 'r → t'],
      ['ett', 'rftt', 1, 2, 'e → r'],
    ];
    t('Compare adjacent words', 'Every adjacent pair gives at most one ordering edge.', 10, g(), arr('words', words, { wide: true }));
    pairs.forEach(([a, b, u, v, rule], i) => {
      edges.push([u, v]); ehi[edges.length - 1] = 'on';
      t(`${a} vs ${b}`, `First differing letter gives ${rule}.`, 16, g(), arr('words', words, { wide: true, hi: { [i]: 'on', [i + 1]: 'on' } }));
      ehi[edges.length - 1] = 'ok';
    });
    const order = ['w', 'e', 'r', 't', 'f'];
    order.forEach((ch, i) => {
      hi[i] = 'ok';
      t(`Pop '${ch}'`, `Indegree of '${ch}' is 0. Append to order.`, 23, g(), arr('order', order.slice(0, i + 1), { hi: all(i + 1, 'ok') }));
    });
    t('Alien alphabet order', 'Every character placed with no cycle: "wertf".', 28, g(), vars({ answer: '"wertf"' }));
  },
});
