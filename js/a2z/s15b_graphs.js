import { addA2Z } from './reg.js';
import { arr, vars, grid, graph, map } from '../trace.js';

const T = 'Step 15 : Graphs [Concepts & Problems]';

// ── 1091. Shortest Path in Binary Matrix ─────────────────────────────────────
addA2Z({
  n: 1091,
  slug: 'shortest-path-in-binary-matrix',
  title: 'Shortest path in a binary maze',
  topic: T,
  diff: 'Medium',
  ask: 'Given an n × n grid where 0 is open and 1 is blocked, find the length of the shortest 8-directional path from top-left to bottom-right, or −1 if none exists.',
  input: 'grid = [[0,1,0,0],[0,0,1,0],[1,0,0,1],[1,1,0,0]]',
  idea: 'All moves cost 1, so BFS explores cells in order of distance. Mark each open cell as visited the moment you enqueue it so no cell is processed twice.',
  time: 'O(n²)',
  space: 'O(n²)',
  code: `
def shortestPathBinaryMatrix(grid):
    n = len(grid)
    if grid[0][0] == 1 or grid[n - 1][n - 1] == 1:
        return -1
    q = deque([(0, 0, 1)])
    grid[0][0] = 1
    while q:
        r, c, d = q.popleft()
        if r == n - 1 and c == n - 1:
            return d
        for dr in [-1, 0, 1]:
            for dc in [-1, 0, 1]:
                nr, nc = r + dr, c + dc
                if 0 <= nr < n and 0 <= nc < n and grid[nr][nc] == 0:
                    grid[nr][nc] = 1
                    q.append((nr, nc, d + 1))
    return -1`,
  java: `
public int shortestPathBinaryMatrix(int[][] grid) { //@1
    int n = grid.length; //@2
    if (grid[0][0] == 1 || grid[n - 1][n - 1] == 1) //@3
        return -1; //@4
    Queue<int[]> q = new ArrayDeque<>(); //@5
    q.offer(new int[]{0, 0, 1}); //@5
    grid[0][0] = 1; //@6
    while (!q.isEmpty()) { //@7
        int[] cur = q.poll(); //@8
        int r = cur[0], c = cur[1], d = cur[2]; //@8
        if (r == n - 1 && c == n - 1) //@9
            return d; //@10
        for (int dr = -1; dr <= 1; dr++) { //@11
            for (int dc = -1; dc <= 1; dc++) { //@12
                int nr = r + dr, nc = c + dc; //@13
                if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] == 0) { //@14
                    grid[nr][nc] = 1; //@15
                    q.offer(new int[]{nr, nc, d + 1}); //@16
                }
            }
        }
    }
    return -1; //@17
}`,
  easy: [
    [4, 'If either the start or the destination is blocked, no path can exist, so return −1.'],
    [6, 'Put the start cell in a queue with distance 1 and mark it visited right away.'],
    [10, 'Pop the front cell. Because BFS grows wave by wave, the first time we hit the corner is the shortest path.'],
    [16, 'Check all 8 neighbors. Every open, unvisited neighbor gets marked and pushed with distance + 1.'],
  ],
  quiz: [
    { at: 2, q: 'From (0,0), which open cells are reached at distance 2?', o: ['Only (1,0)', '(1,0) and (1,1)', '(0,1) and (1,0)'], a: 1, why: 'Moves can be diagonal too, so (1,1) is only one step away from (0,0).' },
    { at: 4, q: 'Why mark grid[nr][nc] = 1 when enqueueing instead of when popping?', o: ['To avoid pushing the same cell multiple times', 'To allow revisiting shorter paths'], a: 0, why: 'In unweighted BFS, the first enqueue already has the shortest distance. Marking early prevents duplicates in the queue.' },
    { at: 6, q: 'What distance does the diagonal path reach (3,3) in?', o: ['3', '4', '5'], a: 1, why: 'Path length counts cells: (0,0) → (1,1) → (2,2) → (3,3) has 4 cells.' },
  ],
  build: {
    in: () => [[[0, 1, 0, 0], [0, 0, 1, 0], [1, 0, 0, 1], [1, 1, 0, 0]]],
    lines: [
      [3, 'First make sure neither the start nor the goal is blocked.', 'Blocked start or end cells are rejected immediately.'],
      [6, 'Mark the start cell so BFS never loops back to it.', 'The start cell is marked visited before exploring.'],
      [9, 'Stop as soon as we pop the bottom-right corner.', 'BFS stops and returns the distance on reaching the goal.'],
      [14, 'Only step into valid in-bounds open cells.', 'Neighbors are filtered by bounds and open status before enqueueing.'],
    ],
    traps: [
      [3, 'if (grid[0][0] == 1 && grid[n - 1][n - 1] == 1)', 'if grid[0][0] == 1 and grid[n - 1][n - 1] == 1:', 'Using `and` lets BFS start even when only one endpoint is blocked.'],
      [9, 'if (r == n - 1 || c == n - 1)', 'if r == n - 1 or c == n - 1:', 'Using `or` stops as soon as BFS touches the bottom row or right column, not the actual corner.'],
    ],
    view: { grid: ['grid'] },
  },
  want: '4',
  more: [
    [[[[0, 1], [1, 0]]], '2'],
    [[[[1, 0, 0], [0, 0, 0], [0, 0, 0]]], '-1'],
    [[[[0, 1], [1, 1]]], '-1'],
    [[[[0, 0, 0], [1, 1, 0], [1, 1, 0]]], '4'],
  ],
  run(t) {
    const raw = [
      [0, 1, 0, 0],
      [0, 0, 1, 0],
      [1, 0, 0, 1],
      [1, 1, 0, 0],
    ];
    const n = 4;
    const cells = raw.map((row) => row.map((v) => (v === 1 ? '▪' : '')));
    const seen = Array.from({ length: n }, () => Array(n).fill(false));
    const q = [[0, 0, 1]];
    const par = {};
    seen[0][0] = true;
    cells[0][0] = '1';
    const hi = { '0,0': 'on' };
    const snap = (extra = {}) => grid('maze', cells, { skin: 'hedge', hi: { ...hi, ...extra } });
    const fmtQ = () => q.map(([r, c, d]) => `(${r},${c}):${d}`);
    t('Start the BFS wave', 'Open cells are clear floor; walls are hedges. Enqueue (0,0) with distance 1 and mark it visited.', 6, snap(), arr('queue', fmtQ(), { wide: true }));
    while (q.length) {
      const [r, c, d] = q.shift();
      hi[`${r},${c}`] = 'ok';
      if (r === n - 1 && c === n - 1) {
        const pathHi = {};
        let cur = `${r},${c}`;
        while (cur) {
          pathHi[cur] = 'ok';
          cur = par[cur];
        }
        t('Reached the corner', `Popped (${r},${c}) at distance ${d}. Shortest 8-directional path length is ${d}.`, 10, snap(pathHi), vars({ ans: d }));
        return;
      }
      const added = [];
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < n && nc >= 0 && nc < n && raw[nr][nc] === 0 && !seen[nr][nc]) {
            seen[nr][nc] = true;
            par[`${nr},${nc}`] = `${r},${c}`;
            cells[nr][nc] = String(d + 1);
            hi[`${nr},${nc}`] = 'on';
            q.push([nr, nc, d + 1]);
            added.push(`(${nr},${nc})`);
          }
        }
      }
      if (added.length) {
        t(`Expand (${r},${c})`, `Distance ${d}. Mark and enqueue neighbors ${added.join(', ')} at distance ${d + 1}.`, 16, snap({ [`${r},${c}`]: 'on' }), arr('queue', fmtQ(), { wide: true }));
      }
    }
  },
});

// ── 1631. Path With Minimum Effort ───────────────────────────────────────────
addA2Z({
  n: 1631,
  slug: 'path-with-minimum-effort',
  title: 'Path with minimum effort',
  topic: T,
  diff: 'Medium',
  ask: 'Move 4-directionally from top-left to bottom-right. A path’s effort is the maximum absolute height difference between consecutive cells. Find the minimum possible effort.',
  input: 'heights = [[1,2,2],[3,8,2],[5,3,5]]',
  idea: 'Run Dijkstra where the cost of extending a path is max(effort_so_far, |Δheight|), not a sum. Always pop the cell with the smallest effort so far.',
  time: 'O(RC log(RC))',
  space: 'O(RC)',
  code: `
def minimumEffortPath(heights):
    R, C = len(heights), len(heights[0])
    dist = [[inf] * C for _ in range(R)]
    dist[0][0] = 0
    pq = [(0, 0, 0)]
    while pq:
        d, r, c = heappop(pq)
        if d > dist[r][c]:
            continue
        if r == R - 1 and c == C - 1:
            return d
        for dr, dc in [(0, 1), (0, -1), (1, 0), (-1, 0)]:
            nr, nc = r + dr, c + dc
            if 0 <= nr < R and 0 <= nc < C:
                nd = max(d, abs(heights[nr][nc] - heights[r][c]))
                if nd < dist[nr][nc]:
                    dist[nr][nc] = nd
                    heappush(pq, (nd, nr, nc))
    return 0`,
  java: `
public int minimumEffortPath(int[][] heights) { //@1
    int R = heights.length, C = heights[0].length; //@2
    int[][] dist = new int[R][C]; //@3
    for (int[] row : dist) Arrays.fill(row, Integer.MAX_VALUE); //@3
    dist[0][0] = 0; //@4
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]); //@5
    pq.offer(new int[]{0, 0, 0}); //@5
    int[][] dirs = {{0, 1}, {0, -1}, {1, 0}, {-1, 0}}; //@12
    while (!pq.isEmpty()) { //@6
        int[] cur = pq.poll(); //@7
        int d = cur[0], r = cur[1], c = cur[2]; //@7
        if (d > dist[r][c]) continue; //@8,9
        if (r == R - 1 && c == C - 1) //@10
            return d; //@11
        for (int[] dir : dirs) { //@12
            int nr = r + dir[0], nc = c + dir[1]; //@13
            if (nr >= 0 && nr < R && nc >= 0 && nc < C) { //@14
                int nd = Math.max(d, Math.abs(heights[nr][nc] - heights[r][c])); //@15
                if (nd < dist[nr][nc]) { //@16
                    dist[nr][nc] = nd; //@17
                    pq.offer(new int[]{nd, nr, nc}); //@18
                }
            }
        }
    }
    return 0; //@19
}`,
  easy: [
    [5, 'Set every cell’s best effort to ∞, except the start which is 0. Push (0, 0, 0) to a min-heap.'],
    [11, 'Pop the cell with the smallest effort so far. If it is the bottom-right corner, that effort is optimal.'],
    [15, 'For each neighbor, the new effort is the worse of the path so far and the height jump to that neighbor.'],
    [18, 'If that beats the neighbor’s best recorded effort, update it and push to the heap.'],
  ],
  quiz: [
    { at: 1, q: 'Why does Dijkstra work with max() instead of sum()?', o: ['Adding a step can never lower the max jump', 'Heights are always sorted'], a: 0, why: 'Because max(d, jump) ≥ d is monotonic, the first time a cell is popped from the min-heap its effort is final.' },
    { at: 4, q: 'From (0,1)=2, moving down to (1,1)=8 costs effort 6. Should we take that route?', o: ['Yes, it is shorter', 'No, wait for cheaper entries in the heap'], a: 1, why: 'The heap holds (2, 1, 0) and (2, 2, 0) with lower effort, so they are popped long before 6.' },
  ],
  build: {
    in: () => [[[1, 2, 2], [3, 8, 2], [5, 3, 5]]],
    lines: [
      [4, 'Starting at (0,0) takes zero effort.', 'The source distance is initialized to 0.'],
      [10, 'Stop once the min-heap pops the bottom-right cell.', 'Dijkstra finishes as soon as the destination is finalized.'],
      [15, 'Compute the bottleneck effort to step into the neighbor.', 'Each move tracks the maximum height difference seen on the path.'],
      [16, 'Relax only when this route strictly lowers the best effort.', 'Only improvements update dist and enter the heap.'],
    ],
    traps: [
      [15, 'int nd = d + Math.abs(heights[nr][nc] - heights[r][c]);', 'nd = d + abs(heights[nr][nc] - heights[r][c])', 'Adding jumps computes total climb instead of the single biggest jump.'],
      [16, 'if (nd > dist[nr][nc])', 'if nd > dist[nr][nc]:', 'Since dist starts at ∞, no finite effort is ever greater, so nothing relaxes.'],
    ],
    view: { grid: ['heights'] },
  },
  want: '2',
  more: [
    [[[[1, 2, 3], [3, 8, 4], [5, 3, 5]]], '1'],
    [[[[1, 10, 10], [1, 1, 10], [10, 1, 1]]], '0'],
  ],
  run(t) {
    const H = [[1, 2, 2], [3, 8, 2], [5, 3, 5]];
    const R = 3, C = 3;
    const dist = Array.from({ length: R }, () => Array(C).fill(Infinity));
    dist[0][0] = 0;
    const pq = [[0, 0, 0]];
    const hi = { '0,0': 'on' };
    const distStr = () => dist.map((row) => row.map((v) => (v === Infinity ? '∞' : String(v))));
    const g = (extra = {}) => grid('heights', H, { hi: { ...hi, ...extra } });
    const dG = (extra = {}) => grid('effort', distStr(), { hi: { ...hi, ...extra } });
    t('Initialize min-heap', 'Start at (0,0) with effort 0. All other cells begin at ∞.', 5, g(), dG(), arr('pq', ['0:(0,0)'], { wide: true }));
    while (pq.length) {
      pq.sort((a, b) => a[0] - b[0]);
      const [d, r, c] = pq.shift();
      if (d > dist[r][c]) continue;
      hi[`${r},${c}`] = 'ok';
      if (r === R - 1 && c === C - 1) {
        t('Goal popped!', `Reached (2,2) with minimum effort ${d}. The steep jump into 8 was avoided.`, 11, g({ '1,1': 'dim', '0,0': 'ok', '1,0': 'ok', '2,0': 'ok', '2,1': 'ok', '2,2': 'ok' }), dG(), vars({ effort: d }));
        return;
      }
      const notes = [];
      for (const [dr, dc] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < R && nc >= 0 && nc < C) {
          const jump = Math.abs(H[nr][nc] - H[r][c]);
          const nd = Math.max(d, jump);
          if (nd < dist[nr][nc]) {
            dist[nr][nc] = nd;
            hi[`${nr},${nc}`] = hi[`${nr},${nc}`] === 'ok' ? 'ok' : 'on';
            pq.push([nd, nr, nc]);
            notes.push(`(${nr},${nc})→${nd}`);
          }
        }
      }
      pq.sort((a, b) => a[0] - b[0]);
      t(`Pop (${r},${c}) effort ${d}`, notes.length ? `Relaxed ${notes.join(', ')} using max(d, |Δh|).` : 'No neighbor improved.', 18, g({ [`${r},${c}`]: 'on' }), dG(), arr('pq', pq.slice(0, 5).map(([e, x, y]) => `${e}:(${x},${y})`), { wide: true }));
    }
  },
});

// ── 787. Cheapest Flights Within K Stops ─────────────────────────────────────
addA2Z({
  n: 787,
  slug: 'cheapest-flights-within-k-stops',
  title: 'Cheapest flights within k stops',
  topic: T,
  diff: 'Medium',
  ask: 'Given directed flights [from, to, price], find the cheapest price from src to dst with at most k stops, or −1 if impossible.',
  input: 'n = 4, flights = [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], src = 0, dst = 3, k = 1',
  idea: 'Run k + 1 rounds of Bellman-Ford. Read from the previous round’s distances (dist) and write into a copy (nxt) so each round adds at most one flight.',
  time: 'O(k · E)',
  space: 'O(V)',
  code: `
def findCheapestPrice(n, flights, src, dst, k):
    dist = [inf] * n
    dist[src] = 0
    for _ in range(k + 1):
        nxt = dist.copy()
        for u, v, w in flights:
            if dist[u] + w < nxt[v]:
                nxt[v] = dist[u] + w
        dist = nxt
    return -1 if dist[dst] == inf else dist[dst]`,
  java: `
public int findCheapestPrice(int n, int[][] flights, int src, int dst, int k) { //@1
    int[] dist = new int[n]; //@2
    Arrays.fill(dist, Integer.MAX_VALUE); //@2
    dist[src] = 0; //@3
    for (int i = 0; i <= k; i++) { //@4
        int[] nxt = dist.clone(); //@5
        for (int[] f : flights) { //@6
            int u = f[0], v = f[1], w = f[2]; //@6
            if (dist[u] != Integer.MAX_VALUE && dist[u] + w < nxt[v]) { //@7
                nxt[v] = dist[u] + w; //@8
            }
        }
        dist = nxt; //@9
    }
    return dist[dst] == Integer.MAX_VALUE ? -1 : dist[dst]; //@10
}`,
  easy: [
    [3, 'Start all cities at cost ∞, except src at 0.'],
    [5, 'Each round allows one more flight. Copy dist into nxt so a single round never chains two flights.'],
    [9, 'Try every flight using old dist[u] values, save improvements in nxt[v], then swap dist = nxt.'],
    [10, 'After k + 1 flights, return dist[dst] or −1 if still unreachable.'],
  ],
  quiz: [
    { at: 1, q: 'Why k + 1 rounds instead of k?', o: ['k stops between src and dst means k + 1 flights', 'To account for return flights'], a: 0, why: 'With k = 0 stops you still take 1 direct flight. With k = 1 stop you take 2 flights.' },
    { at: 3, q: 'Why read from dist[u] instead of nxt[u]?', o: ['To stop one round from chaining extra stops', 'To avoid negative prices'], a: 0, why: 'Reading nxt[u] would let flight 1→2→3 all relax in the same round, violating the stop limit.' },
  ],
  build: {
    in: () => [4, [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]], 0, 3, 1],
    lines: [
      [3, 'The source city costs 0 to start from.', 'dist[src] is set to 0 before relaxing flights.'],
      [4, 'At most k stops means at most k + 1 flights.', 'The outer loop runs k + 1 relaxation rounds.'],
      [5, 'Snapshot distances before relaxing edges in this round.', 'nxt isolates updates for the current flight count.'],
      [7, 'Relax from the previous round’s distance.', 'Only paths using the allowed number of flights update nxt.'],
      [9, 'Commit this round’s distances before starting the next.', 'dist moves forward by one flight level.'],
    ],
    traps: [
      [4, 'for (int i = 0; i < k; i++)', 'for _ in range(k):', 'Running only k rounds misses the final flight needed after k stops.'],
      [7, 'if (nxt[u] != Integer.MAX_VALUE && nxt[u] + w < nxt[v])', 'if nxt[u] + w < nxt[v]:', 'Reading nxt[u] lets multiple flights chain inside one round, breaking the k-stop limit.'],
    ],
  },
  want: '700',
  more: [
    [[4, [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]], 0, 3, 2], '400'],
    [[3, [[0, 1, 100], [1, 2, 100], [0, 2, 500]], 0, 2, 0], '500'],
    [[3, [[0, 1, 100]], 0, 2, 1], '-1'],
  ],
  run(t) {
    const n = 4, flights = [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]], k = 1;
    const E = flights.map(([u, v, w]) => [u, v, String(w)]);
    let dist = [0, Infinity, Infinity, Infinity];
    const fmt = (a) => a.map((v) => (v === Infinity ? '∞' : String(v)));
    const g = (hi = {}, ehi = {}) => graph('flights', [0, 1, 2, 3], E, { directed: true, hi, ehi });
    t('Initial distances', 'src = 0, dst = 3, k = 1 (at most 2 flights). Only city 0 is reachable at cost 0.', 3, g({ 0: 'on' }), arr('dist', fmt(dist)));
    for (let round = 1; round <= k + 1; round++) {
      const nxt = [...dist];
      const ehi = {}, nhi = { 0: 'ok' };
      const changed = [];
      flights.forEach(([u, v, w], i) => {
        if (dist[u] < Infinity && dist[u] + w < nxt[v]) {
          nxt[v] = dist[u] + w;
          ehi[i] = 'ok';
          nhi[v] = 'on';
          changed.push(`${u}→${v} (${nxt[v]})`);
        } else {
          ehi[i] = 'dim';
        }
      });
      dist = nxt;
      t(`Round ${round} (≤${round} flights)`, `Read old dist, write nxt. Updated: ${changed.join(', ')}.`, 9, g(nhi, ehi), arr('dist', fmt(dist), { hi: { 3: dist[3] < Infinity ? 'ok' : '' } }), vars({ round, flights: round }));
    }
    t('Done within k = 1 stop', '0 → 1 → 3 costs 700. The cheaper 0 → 1 → 2 → 3 (400) needs 2 stops, so it is excluded.', 10, g({ 0: 'ok', 1: 'ok', 3: 'ok', 2: 'dim' }, { 0: 'ok', 3: 'ok', 1: 'dim', 2: 'dim', 4: 'dim' }), vars({ ans: 700 }));
  },
});

// ── 743. Network Delay Time ──────────────────────────────────────────────────
addA2Z({
  n: 743,
  slug: 'network-delay-time',
  title: 'Network Delay time',
  topic: T,
  diff: 'Medium',
  ask: 'A signal leaves node k and travels along directed weighted edges. Return the minimum time for every node to receive it, or −1 if any node is unreachable.',
  input: 'times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2',
  idea: 'Run Dijkstra from node k to compute the shortest arrival time to every node. The answer is the slowest arrival time (or −1 if any node stays at ∞).',
  time: 'O(E log V)',
  space: 'O(V + E)',
  code: `
def networkDelayTime(times, n, k):
    g = [[] for _ in range(n + 1)]
    for u, v, w in times:
        g[u].append((v, w))
    dist = [inf] * (n + 1)
    dist[k] = 0
    pq = [(0, k)]
    while pq:
        d, u = heappop(pq)
        if d > dist[u]:
            continue
        for v, w in g[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heappush(pq, (d + w, v))
    ans = max(dist[1:])
    return -1 if ans == inf else ans`,
  java: `
public int networkDelayTime(int[][] times, int n, int k) { //@1
    List<int[]>[] g = new ArrayList[n + 1]; //@2
    for (int i = 0; i <= n; i++) g[i] = new ArrayList<>(); //@2
    for (int[] e : times) g[e[0]].add(new int[]{e[1], e[2]}); //@3,4
    int[] dist = new int[n + 1]; //@5
    Arrays.fill(dist, Integer.MAX_VALUE); //@5
    dist[k] = 0; //@6
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]); //@7
    pq.offer(new int[]{0, k}); //@7
    while (!pq.isEmpty()) { //@8
        int[] cur = pq.poll(); //@9
        int d = cur[0], u = cur[1]; //@9
        if (d > dist[u]) continue; //@10,11
        for (int[] e : g[u]) { //@12
            int v = e[0], w = e[1]; //@12
            if (d + w < dist[v]) { //@13
                dist[v] = d + w; //@14
                pq.offer(new int[]{d + w, v}); //@15
            }
        }
    }
    int ans = 0; //@16
    for (int i = 1; i <= n; i++) ans = Math.max(ans, dist[i]); //@16
    return ans == Integer.MAX_VALUE ? -1 : ans; //@17
}`,
  easy: [
    [7, 'Build an adjacency list, set dist[k] = 0 (others ∞), and push (0, k) to a min-heap.'],
    [11, 'Pop the closest unvisited node. Skip stale entries whose distance is worse than dist[u].'],
    [15, 'Relax every outgoing edge: if d + w beats dist[v], update and push to the heap.'],
    [17, 'Wait until the last node hears the signal: take max(dist[1:]), or −1 if any node is still ∞.'],
  ],
  quiz: [
    { at: 1, q: 'Why do we take max(dist[1:]) at the end?', o: ['All nodes receive the signal only when the farthest one does', 'We want the longest simple path'], a: 0, why: 'Signals spread in parallel along all edges, so total delay equals the maximum shortest-path time.' },
    { at: 3, q: 'Node 1 and node 3 are both at time 1 from node 2. When does node 4 receive the signal?', o: ['Time 1', 'Time 2', 'Time 3'], a: 1, why: 'Edge 3 → 4 takes 1 unit, so 1 + 1 = 2.' },
  ],
  build: {
    in: () => [[[2, 1, 1], [2, 3, 1], [3, 4, 1]], 4, 2],
    lines: [
      [6, 'The signal starts at node k at time 0.', 'dist[k] is seeded with 0.'],
      [10, 'Skip outdated heap entries when a shorter route was already found.', 'Stale heap pops are ignored.'],
      [13, 'Relax an edge only when going through u arrives sooner.', 'Only strictly faster arrival times update dist[v].'],
      [16, 'The network finishes when the slowest node receives the signal.', 'ans captures the maximum shortest-path distance.'],
    ],
    traps: [
      [13, 'if (d + w > dist[v])', 'if d + w > dist[v]:', 'Because dist starts at ∞, no finite arrival time is greater, so nothing relaxes.'],
      [16, 'int ans = Integer.MAX_VALUE; for (int i = 1; i <= n; i++) ans = Math.min(ans, dist[i]);', 'ans = min(dist[1:])', 'The minimum is always 0 (the source node itself), not the time for all nodes.'],
    ],
  },
  want: '2',
  more: [
    [[[[1, 2, 1]], 2, 2], '-1'],
    [[[[1, 2, 4], [1, 3, 1], [3, 2, 2], [2, 4, 1]], 4, 1], '4'],
  ],
  run(t) {
    const times = [[2, 1, 1], [2, 3, 1], [3, 4, 1]], n = 4, k = 2;
    const E = times.map(([u, v, w]) => [u - 1, v - 1, String(w)]);
    const adj = Array.from({ length: n + 1 }, () => []);
    times.forEach(([u, v, w], i) => adj[u].push([v, w, i]));
    const dist = [0, Infinity, Infinity, Infinity, Infinity];
    dist[k] = 0;
    const pq = [[0, k]];
    const hi = { [k - 1]: 'on' }, ehi = {};
    const fmt = () => dist.slice(1).map((v) => (v === Infinity ? '∞' : String(v)));
    const g = () => graph('network', [1, 2, 3, 4], E, { directed: true, hi: { ...hi }, ehi: { ...ehi } });
    t('Seed source node 2', 'dist[2] = 0 and push (0, 2) onto the min-heap.', 7, g(), arr('dist[1..4]', fmt()), arr('pq', ['(0,2)'], { wide: true }));
    while (pq.length) {
      pq.sort((a, b) => a[0] - b[0]);
      const [d, u] = pq.shift();
      if (d > dist[u]) continue;
      hi[u - 1] = 'ok';
      const rel = [];
      for (const [v, w, i] of adj[u]) {
        if (d + w < dist[v]) {
          dist[v] = d + w;
          ehi[i] = 'ok';
          hi[v - 1] = 'on';
          pq.push([d + w, v]);
          rel.push(`${v}=${d + w}`);
        }
      }
      pq.sort((a, b) => a[0] - b[0]);
      t(`Pop node ${u} (t=${d})`, rel.length ? `Signal reaches ${rel.join(', ')}.` : 'No outgoing edges to relax.', 15, g(), arr('dist[1..4]', fmt()), arr('pq', pq.map(([x, y]) => `(${x},${y})`), { wide: true }));
    }
    t('Maximum delay is 2', 'Arrival times are [1, 0, 1, 2]. Every node has heard the signal by time 2.', 17, g(), arr('dist[1..4]', fmt(), { hi: { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'on' } }), vars({ ans: 2 }));
  },
});

// ── 1976. Number of Ways to Arrive at Destination ────────────────────────────
addA2Z({
  n: 1976,
  slug: 'number-of-ways-to-arrive-at-destination',
  title: 'Number of ways to arrive at destination',
  topic: T,
  diff: 'Medium',
  ask: 'Count how many distinct shortest paths run from node 0 to node n − 1 in an undirected weighted graph, modulo 10⁹ + 7.',
  input: 'n = 5, roads = [[0,1,2],[0,2,1],[1,3,1],[2,3,2],[3,4,1],[1,4,2]]',
  idea: 'Run Dijkstra while carrying a ways[] array. A strictly shorter path replaces ways[v] with ways[u]; a tied shortest path adds ways[u] into ways[v].',
  time: 'O(E log V)',
  space: 'O(V + E)',
  code: `
def countPaths(n, roads):
    MOD = 1000000007
    g = [[] for _ in range(n)]
    for u, v, w in roads:
        g[u].append((v, w))
        g[v].append((u, w))
    dist = [inf] * n
    ways = [0] * n
    dist[0] = 0
    ways[0] = 1
    pq = [(0, 0)]
    while pq:
        d, u = heappop(pq)
        if d > dist[u]:
            continue
        for v, w in g[u]:
            nd = d + w
            if nd < dist[v]:
                dist[v] = nd
                ways[v] = ways[u]
                heappush(pq, (nd, v))
            elif nd == dist[v]:
                ways[v] = (ways[v] + ways[u]) % MOD
    return ways[n - 1]`,
  java: `
public int countPaths(int n, int[][] roads) { //@1
    long MOD = 1_000_000_007L; //@2
    List<int[]>[] g = new ArrayList[n]; //@3
    for (int i = 0; i < n; i++) g[i] = new ArrayList<>(); //@3
    for (int[] r : roads) { //@4
        g[r[0]].add(new int[]{r[1], r[2]}); //@5
        g[r[1]].add(new int[]{r[0], r[2]}); //@6
    }
    long[] dist = new long[n]; //@7
    Arrays.fill(dist, Long.MAX_VALUE); //@7
    long[] ways = new long[n]; //@8
    dist[0] = 0; //@9
    ways[0] = 1; //@10
    PriorityQueue<long[]> pq = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0])); //@11
    pq.offer(new long[]{0, 0}); //@11
    while (!pq.isEmpty()) { //@12
        long[] cur = pq.poll(); //@13
        long d = cur[0]; int u = (int) cur[1]; //@13
        if (d > dist[u]) continue; //@14,15
        for (int[] e : g[u]) { //@16
            int v = e[0]; long nd = d + e[1]; //@17
            if (nd < dist[v]) { //@18
                dist[v] = nd; //@19
                ways[v] = ways[u]; //@20
                pq.offer(new long[]{nd, v}); //@21
            } else if (nd == dist[v]) { //@22
                ways[v] = (ways[v] + ways[u]) % MOD; //@23
            }
        }
    }
    return (int) ways[n - 1]; //@24
}`,
  easy: [
    [11, 'Start node 0 with dist = 0 and ways = 1. Every other node begins at dist = ∞ and ways = 0.'],
    [15, 'Pop the closest node u; ignore stale heap entries.'],
    [21, 'Found a strictly shorter path to v? Overwrite dist[v] and copy ways[v] = ways[u].'],
    [23, 'Found a tie? Add ways[u] to ways[v] modulo 10⁹ + 7. Do not push v again.'],
  ],
  quiz: [
    { at: 3, q: 'Node 3 is reached from 2 at cost 3 (1 way), then from 1 at cost 3 (1 way). What is ways[3]?', o: ['1', '2', '3'], a: 1, why: 'Both paths tie for shortest distance 3, so ways[3] = 1 + 1 = 2.' },
    { at: 5, q: 'Why do we NOT push v back into the heap on a tie (nd == dist[v])?', o: ['Its distance did not change, and ways[v] will be final before v is popped', 'To keep the answer under MOD'], a: 0, why: 'With positive edge weights, all predecessors reaching v at dist[v] are popped before v itself.' },
  ],
  build: {
    in: () => [5, [[0, 1, 2], [0, 2, 1], [1, 3, 1], [2, 3, 2], [3, 4, 1], [1, 4, 2]]],
    lines: [
      [10, 'There is 1 way to stay at the starting node.', 'ways[0] starts at 1.'],
      [18, 'Check if this edge strictly beats the best distance to v.', 'Strictly shorter paths reset the count.'],
      [20, 'Copy the predecessor’s path count when resetting.', 'ways[v] inherits ways[u] on a new best distance.'],
      [23, 'On a tie, accumulate all ways arriving through u.', 'Tied shortest paths add ways[u] into ways[v].'],
    ],
    traps: [
      [18, 'if (nd <= dist[v])', 'if nd <= dist[v]:', 'Using `<=` treats ties as resets and overwrites earlier shortest paths instead of adding them.'],
      [23, 'ways[v] = (ways[v] + 1) % MOD;', 'ways[v] = (ways[v] + 1) % MOD', 'Adding 1 forgets that u itself may have multiple shortest paths leading into it.'],
    ],
  },
  want: '3',
  more: [
    [[2, [[0, 1, 5]]], '1'],
    [[4, [[0, 1, 1], [0, 2, 1], [1, 3, 1], [2, 3, 1]]], '2'],
  ],
  run(t) {
    const n = 5, roads = [[0, 1, 2], [0, 2, 1], [1, 3, 1], [2, 3, 2], [3, 4, 1], [1, 4, 2]];
    const E = roads.map(([u, v, w]) => [u, v, String(w)]);
    const adj = Array.from({ length: n }, () => []);
    roads.forEach(([u, v, w], i) => { adj[u].push([v, w, i]); adj[v].push([u, w, i]); });
    const dist = Array(n).fill(Infinity), ways = Array(n).fill(0);
    dist[0] = 0; ways[0] = 1;
    const pq = [[0, 0]];
    const hi = { 0: 'on' }, ehi = {};
    const fmtD = () => dist.map((v) => (v === Infinity ? '∞' : String(v)));
    const g = () => graph('roads', [0, 1, 2, 3, 4], E, { hi: { ...hi }, ehi: { ...ehi } });
    t('Seed node 0', 'dist[0] = 0 and ways[0] = 1. We want shortest path count to node 4.', 11, g(), arr('dist', fmtD()), arr('ways', ways));
    while (pq.length) {
      pq.sort((a, b) => a[0] - b[0]);
      const [d, u] = pq.shift();
      if (d > dist[u]) continue;
      hi[u] = 'ok';
      const msgs = [];
      for (const [v, w, i] of adj[u]) {
        const nd = d + w;
        if (nd < dist[v]) {
          dist[v] = nd;
          ways[v] = ways[u];
          hi[v] = 'on';
          ehi[i] = 'ok';
          pq.push([nd, v]);
          msgs.push(`new best ${v}: d=${nd}, ways=${ways[v]}`);
        } else if (nd === dist[v]) {
          ways[v] += ways[u];
          ehi[i] = 'on';
          msgs.push(`tie at ${v}: ways+=${ways[u]} → ${ways[v]}`);
        }
      }
      if (msgs.length) {
        t(`Pop node ${u} (d=${d}, ways=${ways[u]})`, msgs.join(' · '), 23, g(), arr('dist', fmtD()), arr('ways', ways, { hi: { 4: ways[4] > 0 ? 'ok' : '' } }));
      }
    }
    t('Three shortest paths!', '0→1→4, 0→1→3→4, and 0→2→3→4 all have total cost 4. ways[4] = 3.', 24, g(), arr('dist', fmtD()), arr('ways', ways, { hi: { 4: 'ok' } }), vars({ ans: ways[4] }));
  },
});

// ── 1334. Find the City With the Smallest Number of Neighbors ────────────────
addA2Z({
  n: 1334,
  slug: 'find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance',
  title: 'Find the city with the smallest number of neighbors in a threshold distance',
  topic: T,
  diff: 'Medium',
  ask: 'Return the city with the fewest reachable cities within distance threshold. Break ties by choosing the city with the greatest number.',
  input: 'n = 4, edges = [[0,1,3],[1,2,1],[1,3,4],[2,3,1]], threshold = 4',
  idea: 'Run Floyd-Warshall to compute all-pairs shortest distances, then count how many other cities lie within threshold for each city (using ≤ to keep the largest index on ties).',
  time: 'O(n³)',
  space: 'O(n²)',
  code: `
def findTheCity(n, edges, t):
    d = [[inf] * n for _ in range(n)]
    for i in range(n):
        d[i][i] = 0
    for u, v, w in edges:
        d[u][v] = w
        d[v][u] = w
    for k in range(n):
        for i in range(n):
            for j in range(n):
                if d[i][k] + d[k][j] < d[i][j]:
                    d[i][j] = d[i][k] + d[k][j]
    best, ans = n, -1
    for i in range(n):
        cnt = sum(1 for j in range(n) if i != j and d[i][j] <= t)
        if cnt <= best:
            best, ans = cnt, i
    return ans`,
  java: `
public int findTheCity(int n, int[][] edges, int t) { //@1
    int[][] d = new int[n][n]; //@2
    for (int i = 0; i < n; i++) { //@3
        Arrays.fill(d[i], 1000000); //@2
        d[i][i] = 0; //@4
    }
    for (int[] e : edges) { //@5
        d[e[0]][e[1]] = e[2]; //@6
        d[e[1]][e[0]] = e[2]; //@7
    }
    for (int k = 0; k < n; k++) //@8
        for (int i = 0; i < n; i++) //@9
            for (int j = 0; j < n; j++) //@10
                if (d[i][k] + d[k][j] < d[i][j]) //@11
                    d[i][j] = d[i][k] + d[k][j]; //@12
    int best = n, ans = -1; //@13
    for (int i = 0; i < n; i++) { //@14
        int cnt = 0; //@15
        for (int j = 0; j < n; j++) if (i != j && d[i][j] <= t) cnt++; //@15
        if (cnt <= best) { //@16
            best = cnt; ans = i; //@17
        }
    }
    return ans; //@18
}`,
  easy: [
    [7, 'Fill an n × n distance table: 0 on the diagonal, edge weights for direct roads, ∞ elsewhere.'],
    [12, 'Floyd-Warshall: for every intermediate city k, try routing i → k → j to shorten d[i][j].'],
    [15, 'For each city i, count how many other cities have distance ≤ threshold.'],
    [18, 'Keep the city with the smallest count; use ≤ so ties favor the greatest city number.'],
  ],
  quiz: [
    { at: 2, q: 'With k = 1 allowed as a stop, how does d[0][2] improve?', o: ['Stays ∞', 'Becomes 4 via 0 → 1 → 2', 'Becomes 3'], a: 1, why: 'd[0][1] + d[1][2] = 3 + 1 = 4, which beats ∞.' },
    { at: 5, q: 'Both city 0 and city 3 have 2 reachable neighbors within threshold 4. Which wins?', o: ['City 0', 'City 3'], a: 1, why: 'Ties are broken by picking the city with the greatest number.' },
  ],
  build: {
    in: () => [4, [[0, 1, 3], [1, 2, 1], [1, 3, 4], [2, 3, 1]], 4],
    lines: [
      [4, 'The distance from any city to itself is 0.', 'The diagonal is initialized to 0.'],
      [8, 'Loop over each intermediate hub city k on the outside.', 'Floyd-Warshall unlocks one stopover city at a time.'],
      [11, 'Relax pair (i, j) if routing through k is shorter.', 'Indirect paths shorten the distance matrix.'],
      [16, 'Use <= so a tie picks the higher-numbered city.', 'The tie-breaker prefers the greatest city index.'],
    ],
    traps: [
      [11, 'if (d[i][k] + d[k][j] > d[i][j])', 'if d[i][k] + d[k][j] > d[i][j]:', 'Flipping `<` to `>` stops shorter indirect paths from ever updating the matrix.'],
      [16, 'if (cnt < best)', 'if cnt < best:', 'Strict `<` keeps the smallest index on ties instead of the greatest index.'],
    ],
  },
  want: '3',
  more: [
    [[5, [[0, 1, 2], [0, 4, 8], [1, 2, 3], [1, 4, 2], [2, 3, 1], [3, 4, 1]], 2], '0'],
    [[3, [[0, 1, 5], [1, 2, 5]], 3], '2'],
  ],
  run(t) {
    const n = 4, edges = [[0, 1, 3], [1, 2, 1], [1, 3, 4], [2, 3, 1]], th = 4;
    const E = edges.map(([u, v, w]) => [u, v, String(w)]);
    const d = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 0 : Infinity)));
    for (const [u, v, w] of edges) { d[u][v] = w; d[v][u] = w; }
    const fmt = () => d.map((r) => r.map((v) => (v === Infinity ? '∞' : String(v))));
    const g = (hi = {}) => graph('cities', [0, 1, 2, 3], E, { hi });
    t('Direct roads only', 'Fill the 4×4 matrix with 0 on the diagonal, edge weights, and ∞ elsewhere.', 7, g(), grid('dist', fmt(), { rows: [0, 1, 2, 3], cols: [0, 1, 2, 3] }));
    for (let k = 0; k < n; k++) {
      const hi = {};
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          if (d[i][k] + d[k][j] < d[i][j]) {
            d[i][j] = d[i][k] + d[k][j];
            hi[`${i},${j}`] = 'on';
          }
        }
      }
      t(`Allow stopover k = ${k}`, Object.keys(hi).length ? `Routing through city ${k} shortened ${Object.keys(hi).length} entries.` : `No pair improved via city ${k}.`, 12, g({ [k]: 'on' }), grid('dist', fmt(), { rows: [0, 1, 2, 3], cols: [0, 1, 2, 3], hi }));
    }
    const counts = d.map((row, i) => row.filter((v, j) => i !== j && v <= th).length);
    t('Count neighbors ≤ 4', `Reachable counts: ${counts.join(', ')}. Cities 0 and 3 tie at 2; choose the greatest index, 3.`, 18, g({ 0: 'dim', 3: 'ok' }), arr('count', counts, { hi: { 0: 'on', 3: 'ok' } }), vars({ threshold: th, ans: 3 }));
  },
});

// ── 1319. Number of Operations to Make Network Connected ─────────────────────
addA2Z({
  n: 1319,
  slug: 'number-of-operations-to-make-network-connected',
  title: 'Number of operations to make network connected',
  topic: T,
  diff: 'Medium',
  ask: 'You have n computers and existing cables. You may unplug any redundant cable and move it anywhere. Return the minimum moves to connect all computers, or −1 if impossible.',
  input: 'n = 5, connections = [[0,1],[0,2],[1,2],[3,4]]',
  idea: 'Connecting n computers needs at least n − 1 cables. If enough cables exist, count connected components with Union-Find; joining c components takes c − 1 cable moves.',
  time: 'O(E α(n))',
  space: 'O(n)',
  code: `
def makeConnected(n, connections):
    if len(connections) < n - 1:
        return -1
    par = list(range(n))
    def find(x):
        while par[x] != x:
            par[x] = par[par[x]]
            x = par[x]
        return x
    comps = n
    for a, b in connections:
        ra, rb = find(a), find(b)
        if ra != rb:
            par[rb] = ra
            comps -= 1
    return comps - 1`,
  java: `
public int makeConnected(int n, int[][] connections) { //@1
    if (connections.length < n - 1) return -1; //@2,3
    int[] par = new int[n]; //@4
    for (int i = 0; i < n; i++) par[i] = i; //@4
    int comps = n; //@10
    for (int[] c : connections) { //@11
        int ra = find(par, c[0]), rb = find(par, c[1]); //@12
        if (ra != rb) { //@13
            par[rb] = ra; //@14
            comps--; //@15
        }
    }
    return comps - 1; //@16
}
private int find(int[] par, int x) { //@5
    while (par[x] != x) { //@6
        par[x] = par[par[x]]; //@7
        x = par[x]; //@8
    }
    return x; //@9
}`,
  easy: [
    [3, 'If there are fewer than n − 1 cables in total, connecting n computers is impossible: return −1.'],
    [10, 'Start with n separate components using Union-Find.'],
    [15, 'Process each cable. If it joins two different components, merge them and decrement comps.'],
    [16, 'Whatever cables formed cycles are spare. You need comps − 1 moves to link the remaining groups.'],
  ],
  quiz: [
    { at: 1, q: 'With 5 computers, what is the minimum number of cables required to connect them all?', o: ['4', '5', '6'], a: 0, why: 'A spanning tree on n nodes has exactly n − 1 edges.' },
    { at: 4, q: 'Cable (1, 2) connects two nodes already in the same component. What does that mean?', o: ['It is a spare cable we can move', 'We must return −1'], a: 0, why: 'It creates a cycle, so removing it keeps {0, 1, 2} connected and frees a cable.' },
  ],
  build: {
    in: () => [5, [[0, 1], [0, 2], [1, 2], [3, 4]]],
    lines: [
      [2, 'Check whether enough cables exist to build a spanning tree.', 'Insufficient cables immediately return −1.'],
      [13, 'Only merge when the two endpoints live in different groups.', 'Cycle edges leave comps unchanged.'],
      [15, 'Merging two components reduces the count by 1.', 'Each useful cable drops comps by one.'],
      [16, 'Connecting c components requires c − 1 cables.', 'The answer is comps − 1.'],
    ],
    traps: [
      [2, 'if (connections.length < n)', 'if len(connections) < n:', 'Only n − 1 cables are needed for a spanning tree, not n. This trap fails on trees.'],
      [16, 'return comps;', 'return comps', 'Two components only need 1 cable between them, not 2.'],
    ],
  },
  want: '1',
  more: [
    [[4, [[0, 1], [0, 2], [1, 2]]], '1'],
    [[6, [[0, 1], [0, 2], [0, 3], [1, 2]]], '-1'],
    [[4, [[0, 1], [1, 2], [2, 3]]], '0'],
  ],
  run(t) {
    const n = 5, edges = [[0, 1], [0, 2], [1, 2], [3, 4]];
    const par = [0, 1, 2, 3, 4];
    const find = (x) => { while (par[x] !== x) x = par[x]; return x; };
    let comps = n;
    const ehi = {};
    const g = (hi = {}) => graph('network', [0, 1, 2, 3, 4], edges, { hi, ehi: { ...ehi } });
    t('Check cable count', `n = 5 needs at least 4 cables. We have ${edges.length}, so connecting is possible.`, 2, g(), arr('par', par), vars({ comps }));
    edges.forEach(([a, b], i) => {
      const ra = find(a), rb = find(b);
      if (ra !== rb) {
        par[rb] = ra;
        comps--;
        ehi[i] = 'ok';
        t(`Cable ${a}–${b} merges`, `Joins component ${ra} and ${rb}. comps drops to ${comps}.`, 15, g({ [a]: 'on', [b]: 'on' }), arr('par', par, { hi: { [rb]: 'on' } }), vars({ comps }));
      } else {
        ehi[i] = 'bad';
        t(`Cable ${a}–${b} is spare`, `Nodes ${a} and ${b} are already connected! This redundant cable can be moved.`, 13, g({ [a]: 'ok', [b]: 'ok' }), arr('par', par), vars({ comps }));
      }
    });
    t('Answer: comps − 1 = 1', 'Two components remain: {0,1,2} and {3,4}. Move the spare cable 1–2 to link them.', 16, g({ 0: 'ok', 1: 'ok', 2: 'ok', 3: 'on', 4: 'on' }), arr('par', par), vars({ comps, moves: comps - 1 }));
  },
});

// ── 947. Most Stones Removed with Same Row or Column ─────────────────────────
addA2Z({
  n: 947,
  slug: 'most-stones-removed-with-same-row-or-column',
  title: 'Most stones removed with same rows or columns',
  topic: T,
  diff: 'Medium',
  ask: 'A stone can be removed if another stone shares its row or column. Return the maximum number of stones that can be removed.',
  input: 'stones = [[0,0],[0,1],[1,0],[1,2],[2,1],[2,2]]',
  idea: 'Every connected component of stones (sharing a row or column) can be reduced down to 1 stone. Union each stone’s row with its column (offset so rows and cols stay disjoint), then return stones − components.',
  time: 'O(n α(n))',
  space: 'O(n)',
  code: `
def removeStones(stones):
    par = {}
    def find(x):
        if x not in par:
            par[x] = x
        while par[x] != x:
            par[x] = par[par[x]]
            x = par[x]
        return x
    for r, c in stones:
        ra, rb = find(r), find(c + 10001)
        if ra != rb:
            par[rb] = ra
    roots = set([find(r) for r, c in stones])
    return len(stones) - len(roots)`,
  java: `
public int removeStones(int[][] stones) { //@1
    Map<Integer, Integer> par = new HashMap<>(); //@2
    for (int[] s : stones) { //@10
        int ra = find(par, s[0]), rb = find(par, s[1] + 10001); //@11
        if (ra != rb) par.put(rb, ra); //@12,13
    }
    Set<Integer> roots = new HashSet<>(); //@14
    for (int[] s : stones) roots.add(find(par, s[0])); //@14
    return stones.length - roots.size(); //@15
}
private int find(Map<Integer, Integer> par, int x) { //@3
    par.putIfAbsent(x, x); //@4,5
    while (par.get(x) != x) { //@6
        par.put(x, par.get(par.get(x))); //@7
        x = par.get(x); //@8
    }
    return x; //@9
}`,
  easy: [
    [9, 'Write a Union-Find over a map so rows and columns create entries only when used.'],
    [13, 'For each stone (r, c), union row r with column c + 10001 so row IDs and column IDs never collide.'],
    [14, 'Count distinct roots among all stones — that is the number of connected components.'],
    [15, 'One stone must stay per component, so you can remove len(stones) − len(roots).'],
  ],
  quiz: [
    { at: 1, q: 'Why add 10001 to column c?', o: ['To keep row numbers and column numbers separate', 'Because columns are 1-indexed'], a: 0, why: 'Without an offset, row 1 and column 1 would map to the same Union-Find node even when no stone links them.' },
    { at: 5, q: 'All 6 stones form 1 connected component. How many can be removed?', o: ['6', '5', '1'], a: 1, why: 'You always leave 1 stone behind per component: 6 − 1 = 5.' },
  ],
  build: {
    in: () => [[[0, 0], [0, 1], [1, 0], [1, 2], [2, 1], [2, 2]]],
    lines: [
      [11, 'Link each stone’s row node with its offset column node.', 'Rows and columns are unioned in separate ID spaces.'],
      [13, 'Merge the two distinct sets.', 'The row and column now share one component root.'],
      [14, 'Count unique component roots across all stones.', 'roots holds one entry per connected component.'],
      [15, 'Each component keeps 1 stone; all others are removed.', 'Returns total stones minus number of components.'],
    ],
    traps: [
      [11, 'int ra = find(par, s[0]), rb = find(par, s[1]);', 'ra, rb = find(r), find(c)', 'Without offsetting c, row i and column i collide and falsely merge separate stones.'],
      [15, 'return roots.size();', 'return len(roots)', 'roots.size() counts the stones left behind, not the stones removed.'],
    ],
  },
  want: '5',
  more: [
    [[[[0, 0], [0, 2], [1, 1], [2, 0], [2, 2]]], '3'],
    [[[[0, 1], [1, 0]]], '0'],
    [[[[0, 0]]], '0'],
  ],
  run(t) {
    const stones = [[0, 0], [0, 1], [1, 0], [1, 2], [2, 1], [2, 2]];
    const cells = Array.from({ length: 3 }, () => Array(3).fill(''));
    stones.forEach(([r, c]) => { cells[r][c] = '●'; });
    const par = {};
    const find = (x) => { if (!(x in par)) par[x] = x; while (par[x] !== x) x = par[x]; return x; };
    const hi = {};
    t('6 stones on a 3×3 board', 'Two stones connect if they share a row or a column.', 10, grid('board', cells, { rows: ['r0', 'r1', 'r2'], cols: ['c0', 'c1', 'c2'] }), vars({ stones: 6 }));
    stones.forEach(([r, c]) => {
      const ra = find(r), rb = find(c + 10);
      if (ra !== rb) par[rb] = ra;
      hi[`${r},${c}`] = 'on';
      const roots = new Set(stones.slice(0, Object.keys(hi).length).map(([x]) => find(x)));
      t(`Union r${r} ↔ c${c}`, `Row ${r} and column ${c} are now in root ${find(r)}.`, 13, grid('board', cells, { rows: ['r0', 'r1', 'r2'], cols: ['c0', 'c1', 'c2'], hi: { ...hi } }), vars({ root: find(r), components: roots.size }));
    });
    const allOk = Object.fromEntries(stones.map(([r, c]) => [`${r},${c}`, 'ok']));
    t('Remove 6 − 1 = 5 stones', 'All 6 stones belong to 1 connected component, so 5 can be removed and 1 remains.', 15, grid('board', cells, { rows: ['r0', 'r1', 'r2'], cols: ['c0', 'c1', 'c2'], hi: allOk }), vars({ stones: 6, components: 1, removed: 5 }));
  },
});

// ── 721. Accounts Merge ──────────────────────────────────────────────────────
addA2Z({
  n: 721,
  slug: 'accounts-merge',
  title: 'Accounts merge',
  topic: T,
  diff: 'Medium',
  ask: 'Each account has a name followed by emails. Two accounts belong to the same person if they share any email. Merge them and sort each person’s emails.',
  input: 'accounts = [["Alice","a@m","b@m"],["Alice","b@m","c@m"],["Bob","x@m"]]',
  idea: 'Union account indices whenever they share an email (tracked in an owner map). Group all unique emails by their account’s Union-Find root, then sort.',
  time: 'O(NK log(NK))',
  space: 'O(NK)',
  code: `
def accountsMerge(accounts):
    n = len(accounts)
    par = list(range(n))
    def find(x):
        while par[x] != x:
            par[x] = par[par[x]]
            x = par[x]
        return x
    owner = {}
    for i, acc in enumerate(accounts):
        for email in acc[1:]:
            if email in owner:
                ra, rb = find(i), find(owner[email])
                if ra != rb:
                    par[rb] = ra
            else:
                owner[email] = i
    groups = defaultdict(list)
    for email, i in owner.items():
        groups[find(i)].append(email)
    res = []
    for root, emails in groups.items():
        res.append([accounts[root][0]] + sorted(emails))
    return sorted(res)`,
  java: `
public List<List<String>> accountsMerge(List<List<String>> accounts) { //@1
    int n = accounts.size(); //@2
    int[] par = new int[n]; //@3
    for (int i = 0; i < n; i++) par[i] = i; //@3
    Map<String, Integer> owner = new HashMap<>(); //@9
    for (int i = 0; i < n; i++) { //@10
        List<String> acc = accounts.get(i); //@10
        for (int j = 1; j < acc.size(); j++) { //@11
            String email = acc.get(j); //@11
            if (owner.containsKey(email)) { //@12
                int ra = find(par, i), rb = find(par, owner.get(email)); //@13
                if (ra != rb) par[rb] = ra; //@14,15
            } else { //@16
                owner.put(email, i); //@17
            }
        }
    }
    Map<Integer, List<String>> groups = new HashMap<>(); //@18
    for (Map.Entry<String, Integer> e : owner.entrySet()) { //@19
        groups.computeIfAbsent(find(par, e.getValue()), k -> new ArrayList<>()).add(e.getKey()); //@20
    }
    List<List<String>> res = new ArrayList<>(); //@21
    for (Map.Entry<Integer, List<String>> e : groups.entrySet()) { //@22
        Collections.sort(e.getValue()); //@23
        List<String> merged = new ArrayList<>(); //@23
        merged.add(accounts.get(e.getKey()).get(0)); //@23
        merged.addAll(e.getValue()); //@23
        res.add(merged); //@23
    }
    res.sort((a, b) -> a.get(0).compareTo(b.get(0))); //@24
    return res; //@24
}
private int find(int[] par, int x) { //@4
    while (par[x] != x) { //@5
        par[x] = par[par[x]]; //@6
        x = par[x]; //@7
    }
    return x; //@8
}`,
  easy: [
    [9, 'Create a Union-Find for account indices 0..n−1 and a map owner[email] = first account seen.'],
    [17, 'When an email is already in owner, union the current account with the previous owner.'],
    [20, 'Collect every email under its owner’s final Union-Find root.'],
    [24, 'Prepend the account name and sort each group’s emails.'],
  ],
  quiz: [
    { at: 2, q: 'Account 1 has "b@m", which is already owned by account 0. What do we do?', o: ['Union account 0 and account 1', 'Overwrite owner["b@m"] = 1'], a: 0, why: 'Unioning links all emails of both accounts together, including "a@m" and "c@m".' },
    { at: 4, q: 'When grouping emails at the end, should we key by i or by find(i)?', o: ['i', 'find(i)'], a: 1, why: 'find(i) maps merged accounts to the same root so their emails combine.' },
  ],
  build: {
    in: () => [[['Alice', 'a@m', 'b@m'], ['Alice', 'b@m', 'c@m'], ['Bob', 'x@m']]],
    lines: [
      [12, 'Detect emails seen in an earlier account.', 'Duplicate emails trigger a union of the two owners.'],
      [15, 'Attach the previous owner’s root under the current root.', 'Shared emails merge the two accounts.'],
      [17, 'Otherwise record this account as the email’s first owner.', 'owner maps every unique email to one account index.'],
      [20, 'Group each email under its Union-Find root.', 'Merged accounts share a single email list.'],
      [23, 'Build each result entry with name followed by sorted emails.', 'Emails are sorted before prepending the owner name.'],
    ],
    traps: [
      [20, 'groups.computeIfAbsent(e.getValue(), k -> new ArrayList<>()).add(e.getKey());', 'groups[i].append(email)', 'Grouping by raw owner `i` skips the Union-Find root and keeps merged accounts separate.'],
      [23, 'merged.addAll(e.getValue());', 'res.append([accounts[root][0]] + emails)', 'Forgetting to sort emails breaks the required alphabetical order.'],
    ],
  },
  want: '[["Alice", "a@m", "b@m", "c@m"], ["Bob", "x@m"]]',
  more: [
    [[[['G', 'g2', 'g1'], ['G', 'g3', 'g2'], ['B', 'b1']]], '[["B", "b1"], ["G", "g1", "g2", "g3"]]'],
  ],
  run(t) {
    const accounts = [['Alice', 'a@m', 'b@m'], ['Alice', 'b@m', 'c@m'], ['Bob', 'x@m']];
    const par = [0, 1, 2];
    const find = (x) => { while (par[x] !== x) x = par[x]; return x; };
    const owner = {};
    t('Three accounts', 'Index 0 = Alice, 1 = Alice, 2 = Bob. Shared emails will merge their indices.', 9, arr('par', par), map('owner', owner));
    accounts.forEach((acc, i) => {
      for (const email of acc.slice(1)) {
        if (email in owner) {
          const ra = find(i), rb = find(owner[email]);
          if (ra !== rb) par[rb] = ra;
          t(`Shared ${email}!`, `Already owned by account ${owner[email]}. Union account ${i} and ${owner[email]} → par[${rb}] = ${ra}.`, 15, arr('par', par, { hi: { [rb]: 'on' } }), map('owner', owner, { hi: { [email]: 'on' } }));
        } else {
          owner[email] = i;
          t(`Record ${email}`, `First time seeing ${email}; assign owner[${email}] = ${i}.`, 17, arr('par', par), map('owner', owner, { hi: { [email]: 'ok' } }));
        }
      }
    });
    const groups = {};
    Object.entries(owner).forEach(([email, i]) => {
      const r = find(i);
      (groups[r] ||= []).push(email);
    });
    const shown = Object.entries(groups).map(([r, es]) => [`${accounts[r][0]}(${r})`, es.sort().join(', ')]);
    t('Group by root & sort', 'Alice’s emails merge into [a@m, b@m, c@m]; Bob stays [x@m].', 24, arr('par', par, { hi: { 0: 'ok', 1: 'ok', 2: 'on' } }), map('merged', shown, { hi: { 'Alice(1)': 'ok', 'Bob(2)': 'ok' } }));
  },
});

// ── 305. Number of Islands II ────────────────────────────────────────────────
addA2Z({
  n: 305,
  slug: 'number-of-islands-ii',
  title: 'Number of island II',
  topic: T,
  diff: 'Hard',
  ask: 'Start with an m × n ocean of 0s. Flip cells to land (1) one by one in positions. After each flip, report the current number of 4-connected islands.',
  input: 'm = 3, n = 3, positions = [[0,0],[0,1],[1,2],[2,1],[1,1]]',
  idea: 'Maintain islands dynamically with Union-Find. Each new land cell starts with count + 1, then checks its 4 neighbors — every merge with a distinct island lowers count by 1.',
  time: 'O(k α(mn))',
  space: 'O(k)',
  code: `
def numIslands2(m, n, positions):
    par = {}
    def find(x):
        while par[x] != x:
            par[x] = par[par[x]]
            x = par[x]
        return x
    ans = []
    cnt = 0
    for r, c in positions:
        key = r * n + c
        if key in par:
            ans.append(cnt)
            continue
        par[key] = key
        cnt += 1
        for dr, dc in [(0, 1), (0, -1), (1, 0), (-1, 0)]:
            nr, nc = r + dr, c + dc
            nk = nr * n + nc
            if 0 <= nr < m and 0 <= nc < n and nk in par:
                ra, rb = find(key), find(nk)
                if ra != rb:
                    par[rb] = ra
                    cnt -= 1
        ans.append(cnt)
    return ans`,
  java: `
public List<Integer> numIslands2(int m, int n, int[][] positions) { //@1
    Map<Integer, Integer> par = new HashMap<>(); //@2
    List<Integer> ans = new ArrayList<>(); //@8
    int cnt = 0; //@9
    int[][] dirs = {{0, 1}, {0, -1}, {1, 0}, {-1, 0}}; //@17
    for (int[] p : positions) { //@10
        int r = p[0], c = p[1], key = r * n + c; //@11
        if (par.containsKey(key)) { //@12
            ans.add(cnt); //@13
            continue; //@14
        }
        par.put(key, key); //@15
        cnt++; //@16
        for (int[] d : dirs) { //@17
            int nr = r + d[0], nc = c + d[1], nk = nr * n + nc; //@18,19
            if (nr >= 0 && nr < m && nc >= 0 && nc < n && par.containsKey(nk)) { //@20
                int ra = find(par, key), rb = find(par, nk); //@21
                if (ra != rb) { //@22
                    par.put(rb, ra); //@23
                    cnt--; //@24
                }
            }
        }
        ans.add(cnt); //@25
    }
    return ans; //@26
}
private int find(Map<Integer, Integer> par, int x) { //@3
    while (par.get(x) != x) { //@4
        par.put(x, par.get(par.get(x))); //@5
        x = par.get(x); //@6
    }
    return x; //@7
}`,
  easy: [
    [14, 'Ignore duplicate land flips: if the cell is already land, just record the current island count.'],
    [16, 'A new land cell begins as its own island, so increment cnt.'],
    [24, 'Check its 4 neighbors. Each time a neighbor belongs to a different island, union them and decrement cnt.'],
    [26, 'Append cnt after each position.'],
  ],
  quiz: [
    { at: 5, q: 'Before adding (1,1), there are 3 separate islands. (1,1) touches all 3. What is the new island count?', o: ['3', '2', '1'], a: 2, why: 'cnt becomes 3 + 1 = 4, then merges with 3 distinct neighbor islands: 4 − 3 = 1.' },
    { at: 2, q: 'What if positions repeats a cell that is already land?', o: ['Count increases by 1', 'Skip merging and append the unchanged count'], a: 1, why: 'Duplicate coordinates do not add a new island.' },
  ],
  build: {
    in: () => [3, 3, [[0, 0], [0, 1], [1, 2], [2, 1], [1, 1]]],
    lines: [
      [12, 'Skip cells that were already turned into land.', 'Duplicate land positions leave the island count unchanged.'],
      [16, 'Assume the new land cell creates a fresh island.', 'cnt increases by 1 before checking merges.'],
      [22, 'Decrement only when the neighbor belongs to a different island.', 'Already-connected neighbors do not lower cnt twice.'],
      [24, 'Merging two distinct islands reduces the total count.', 'cnt drops by 1 for each successful union.'],
    ],
    traps: [
      [12, 'if (!par.containsKey(key))', 'if key not in par:', 'Flipping `in` to `not in` skips every brand-new land cell and leaves cnt at 0.'],
      [22, 'if (par.containsKey(nk))', 'if nk in par:', 'If two neighbors already belong to the same island, this decrements cnt twice and undercounts.'],
    ],
  },
  want: '[1, 1, 2, 3, 1]',
  more: [
    [[2, 2, [[0, 0], [1, 1], [0, 1], [0, 0]]], '[1, 2, 1, 1]'],
    [[2, 2, [[0, 0], [0, 1], [1, 0], [1, 1]]], '[1, 1, 1, 1]'],
    [[3, 3, [[0, 0], [0, 1], [1, 2], [2, 1]]], '[1, 1, 2, 3]'],
  ],
  run(t) {
    const m = 3, n = 3, positions = [[0, 0], [0, 1], [1, 2], [2, 1], [1, 1]];
    const cells = Array.from({ length: m }, () => Array(n).fill(0));
    const par = {}, ans = [];
    const find = (x) => { while (par[x] !== x) x = par[x]; return x; };
    let cnt = 0;
    t('Empty ocean', 'Start with a 3×3 grid of water (0). Flip cells to land (1) one by one.', 9, grid('grid', cells), arr('ans', ans), vars({ cnt }));
    positions.forEach(([r, c]) => {
      const key = r * n + c;
      cells[r][c] = 1;
      par[key] = key;
      cnt++;
      let merges = 0;
      for (const [dr, dc] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
        const nr = r + dr, nc = c + dc, nk = nr * n + nc;
        if (nr >= 0 && nr < m && nc >= 0 && nc < n && nk in par) {
          const ra = find(key), rb = find(nk);
          if (ra !== rb) { par[rb] = ra; cnt--; merges++; }
        }
      }
      ans.push(cnt);
      const hi = {};
      for (let x = 0; x < m; x++) for (let y = 0; y < n; y++) if (cells[x][y] === 1) hi[`${x},${y}`] = x === r && y === c ? 'on' : 'ok';
      t(`Add land (${r},${c})`, merges ? `Merged with ${merges} distinct island${merges > 1 ? 's' : ''}! Total is now ${cnt}.` : `No adjacent island found. New island brings total to ${cnt}.`, 25, grid('grid', cells, { hi }), arr('ans', ans, { hi: { [ans.length - 1]: 'on' } }), vars({ cnt, merges }));
    });
  },
});

// ── 827. Making a Large Island ───────────────────────────────────────────────
addA2Z({
  n: 827,
  slug: 'making-a-large-island',
  title: 'Making a Large Island',
  topic: T,
  diff: 'Hard',
  ask: 'You may flip at most one 0 to 1 in an n × n binary grid. Return the size of the largest 4-connected island you can form.',
  input: 'grid = [[1,1,0],[1,0,1],[0,1,1]]',
  idea: 'Label each existing island with a unique ID (starting at 2) and store its area in a map. Then test every 0 cell by summing 1 plus the areas of its unique neighboring island IDs.',
  time: 'O(n²)',
  space: 'O(n²)',
  code: `
def largestIsland(grid):
    n = len(grid)
    size = {}
    def dfs(r, c, cid):
        if r < 0 or r >= n or c < 0 or c >= n or grid[r][c] != 1:
            return 0
        grid[r][c] = cid
        return 1 + dfs(r + 1, c, cid) + dfs(r - 1, c, cid) + dfs(r, c + 1, cid) + dfs(r, c - 1, cid)
    cid = 2
    for r in range(n):
        for c in range(n):
            if grid[r][c] == 1:
                size[cid] = dfs(r, c, cid)
                cid += 1
    best = max(size.values()) if size else 0
    for r in range(n):
        for c in range(n):
            if grid[r][c] == 0:
                seen = set()
                for dr, dc in [(0, 1), (0, -1), (1, 0), (-1, 0)]:
                    nr, nc = r + dr, c + dc
                    if 0 <= nr < n and 0 <= nc < n and grid[nr][nc] > 1:
                        seen.add(grid[nr][nc])
                best = max(best, 1 + sum([size[i] for i in seen]))
    return best`,
  java: `
public int largestIsland(int[][] grid) { //@1
    int n = grid.length; //@2
    Map<Integer, Integer> size = new HashMap<>(); //@3
    int cid = 2; //@9
    for (int r = 0; r < n; r++) { //@10
        for (int c = 0; c < n; c++) { //@11
            if (grid[r][c] == 1) { //@12
                size.put(cid, dfs(grid, r, c, cid)); //@13
                cid++; //@14
            }
        }
    }
    int best = 0; //@15
    for (int v : size.values()) best = Math.max(best, v); //@15
    int[][] dirs = {{0, 1}, {0, -1}, {1, 0}, {-1, 0}}; //@20
    for (int r = 0; r < n; r++) { //@16
        for (int c = 0; c < n; c++) { //@17
            if (grid[r][c] == 0) { //@18
                Set<Integer> seen = new HashSet<>(); //@19
                for (int[] d : dirs) { //@20
                    int nr = r + d[0], nc = c + d[1]; //@21
                    if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] > 1) //@22
                        seen.add(grid[nr][nc]); //@23
                }
                int area = 1; //@24
                for (int id : seen) area += size.get(id); //@24
                best = Math.max(best, area); //@24
            }
        }
    }
    return best; //@25
}
private int dfs(int[][] grid, int r, int c, int cid) { //@4
    int n = grid.length;
    if (r < 0 || r >= n || c < 0 || c >= n || grid[r][c] != 1) return 0; //@5,6
    grid[r][c] = cid; //@7
    return 1 + dfs(grid, r + 1, c, cid) + dfs(grid, r - 1, c, cid) + dfs(grid, r, c + 1, cid) + dfs(grid, r, c - 1, cid); //@8
}`,
  easy: [
    [14, 'Paint every island with its own ID (2, 3, …) via DFS and save its size in size[id].'],
    [15, 'Seed best with the largest existing island in case there are no zeros to flip.'],
    [23, 'For each 0, collect the distinct island IDs touching its 4 sides into a set.'],
    [25, 'Add 1 for the flipped cell plus the sizes of those unique islands. Keep the maximum.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we start island IDs at 2 instead of 1?', o: ['0 is water and 1 means unvisited land', 'IDs must be prime numbers'], a: 0, why: 'Using 2, 3, … lets us tell unvisited land (1) apart from already painted islands (> 1).' },
    { at: 4, q: 'At (1,1), island 2 touches both up and left. Why use a set for neighbor IDs?', o: ['To avoid counting island 2 twice', 'To keep IDs sorted'], a: 0, why: 'Without deduplicating, we would add area 3 twice and overcount.' },
  ],
  build: {
    in: () => [[[1, 1, 0], [1, 0, 1], [0, 1, 1]]],
    lines: [
      [13, 'Record each newly painted island’s total area.', 'size maps each island ID to its cell count.'],
      [15, 'Handle grids with no zeros by starting best at the largest existing island.', 'best starts as max existing area (or 0).'],
      [19, 'Use a set so the same adjacent island is never counted twice.', 'seen deduplicates neighboring island IDs.'],
      [24, 'Combine 1 (the flipped cell) with all unique neighbor areas.', 'best updates with the largest merged island size.'],
    ],
    traps: [
      [15, 'int best = 0;', 'best = 0', 'If the whole grid is 1s, there are no 0s to flip, so best stays 0 instead of n².'],
      [24, 'int area = 0; for (int id : seen) area += size.get(id); best = Math.max(best, area);', 'best = max(best, sum([size[i] for i in seen]))', 'Forgets to add +1 for the newly flipped water cell itself.'],
    ],
  },
  want: '7',
  more: [
    [[[[1, 0], [0, 1]]], '3'],
    [[[[1, 1], [1, 1]]], '4'],
    [[[[0, 0], [0, 0]]], '1'],
  ],
  run(t) {
    const g = [[1, 1, 0], [1, 0, 1], [0, 1, 1]];
    const n = 3, size = {};
    const dfs = (r, c, cid) => {
      if (r < 0 || r >= n || c < 0 || c >= n || g[r][c] !== 1) return 0;
      g[r][c] = cid;
      return 1 + dfs(r + 1, c, cid) + dfs(r - 1, c, cid) + dfs(r, c + 1, cid) + dfs(r, c - 1, cid);
    };
    t('Initial binary grid', 'Two separate islands of size 3. Flipping one 0 might bridge them.', 2, grid('grid', g));
    let cid = 2;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (g[r][c] === 1) {
      size[cid] = dfs(r, c, cid);
      const hi = {};
      for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) if (g[x][y] === cid) hi[`${x},${y}`] = cid === 2 ? 'ok' : 'on';
      t(`Label island ${cid}`, `DFS paints island ${cid} and records area ${size[cid]}.`, 13, grid('grid', g, { hi }), map('size', size));
      cid++;
    }
    let best = Math.max(...Object.values(size));
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (g[r][c] === 0) {
      const seen = new Set();
      for (const [dr, dc] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < n && nc >= 0 && nc < n && g[nr][nc] > 1) seen.add(g[nr][nc]);
      }
      const area = 1 + [...seen].reduce((s, id) => s + size[id], 0);
      best = Math.max(best, area);
      t(`Try flipping (${r},${c})`, `Unique neighbors: {${[...seen].join(', ')}}. Area = 1 + ${area - 1} = ${area}.`, 24, grid('grid', g, { hi: { [`${r},${c}`]: area === 7 ? 'ok' : 'on' } }), map('size', size), vars({ area, best }));
    }
  },
});

// ── 778. Swim in Rising Water ────────────────────────────────────────────────
addA2Z({
  n: 778,
  slug: 'swim-in-rising-water',
  title: 'Swim in rising water',
  topic: T,
  diff: 'Hard',
  ask: 'Each cell shows its elevation. At time t you can swim across any cell with elevation ≤ t. Return the least time to swim from top-left to bottom-right.',
  input: 'grid = [[0,2,1],[3,4,2],[5,1,3]]',
  idea: 'Always expand the lowest-elevation cell on the frontier using a min-heap. The highest elevation popped on the way to the bottom-right corner is the minimum water level needed.',
  time: 'O(n² log n)',
  space: 'O(n²)',
  code: `
def swimInWater(grid):
    n = len(grid)
    pq = [(grid[0][0], 0, 0)]
    seen = {(0, 0)}
    ans = 0
    while pq:
        t, r, c = heappop(pq)
        ans = max(ans, t)
        if r == n - 1 and c == n - 1:
            return ans
        for dr, dc in [(0, 1), (0, -1), (1, 0), (-1, 0)]:
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and (nr, nc) not in seen:
                seen.add((nr, nc))
                heappush(pq, (grid[nr][nc], nr, nc))
    return ans`,
  java: `
public int swimInWater(int[][] grid) { //@1
    int n = grid.length; //@2
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]); //@3
    pq.offer(new int[]{grid[0][0], 0, 0}); //@3
    boolean[][] seen = new boolean[n][n]; //@4
    seen[0][0] = true; //@4
    int ans = 0; //@5
    int[][] dirs = {{0, 1}, {0, -1}, {1, 0}, {-1, 0}}; //@11
    while (!pq.isEmpty()) { //@6
        int[] cur = pq.poll(); //@7
        int t = cur[0], r = cur[1], c = cur[2]; //@7
        ans = Math.max(ans, t); //@8
        if (r == n - 1 && c == n - 1) //@9
            return ans; //@10
        for (int[] d : dirs) { //@11
            int nr = r + d[0], nc = c + d[1]; //@12
            if (nr >= 0 && nr < n && nc >= 0 && nc < n && !seen[nr][nc]) { //@13
                seen[nr][nc] = true; //@14
                pq.offer(new int[]{grid[nr][nc], nr, nc}); //@15
            }
        }
    }
    return ans; //@16
}`,
  easy: [
    [5, 'Push the start cell with its own elevation and mark it seen.'],
    [8, 'Pop the lowest frontier cell and raise the water level ans = max(ans, t).'],
    [10, 'The first time we pop the bottom-right corner, water level ans is the minimum possible.'],
    [15, 'Push every unvisited 4-neighbor so it waits until the water rises high enough.'],
  ],
  quiz: [
    { at: 2, q: 'From (0,0)=0, neighbors are 2 and 3. Which cell floods first?', o: ['(0,1) at height 2', '(1,0) at height 3'], a: 0, why: 'The min-heap always pops the lowest elevation first.' },
    { at: 4, q: 'At water level 2 we reach (0,2)=1. Should ans drop from 2 down to 1?', o: ['Yes, we stepped down', 'No, keep ans = max(ans, t)'], a: 1, why: 'We already had to raise the water to 2 just to pass (0,1). Water only rises.' },
  ],
  build: {
    in: () => [[[0, 2, 1], [3, 4, 2], [5, 1, 3]]],
    lines: [
      [3, 'Start the min-heap with the elevation of (0,0).', 'The start cell itself may require waiting for water to rise.'],
      [8, 'Update the water level to the max elevation popped so far.', 'ans only ever increases as higher cells are needed.'],
      [9, 'Return immediately once the bottom-right corner is popped.', 'The first time we reach the goal gives the minimum water level.'],
      [15, 'Push each unseen neighbor with its elevation.', 'Neighbors enter the min-heap frontier.'],
    ],
    traps: [
      [3, 'pq.offer(new int[]{0, 0, 0});', 'pq = [(0, 0, 0)]', 'If grid[0][0] is higher than its neighbors, ignoring its elevation undercounts the wait time.'],
      [8, 'ans = t;', 'ans = t', 'Stepping into a lower cell behind a ridge would wrongly lower the required water level.'],
    ],
  },
  want: '3',
  more: [
    [[[[0, 2], [1, 3]]], '3'],
    [[[[3, 2], [0, 1]]], '3'],
  ],
  run(t) {
    const G = [[0, 2, 1], [3, 4, 2], [5, 1, 3]];
    const n = 3;
    const pq = [[G[0][0], 0, 0]];
    const seen = new Set(['0,0']);
    const hi = { '0,0': 'on' };
    let ans = 0;
    const g = (extra = {}) => grid('elevation', G, { hi: { ...hi, ...extra } });
    t('Water starts at (0,0)', 'Push (0, 0, 0) into the min-heap. We want to reach (2,2).', 3, g(), arr('pq', ['0:(0,0)'], { wide: true }), vars({ water: ans }));
    while (pq.length) {
      pq.sort((a, b) => a[0] - b[0]);
      const [h, r, c] = pq.shift();
      ans = Math.max(ans, h);
      hi[`${r},${c}`] = 'ok';
      if (r === n - 1 && c === n - 1) {
        t('Reached (2,2) at t = 3', 'Safe path: 0 → 2 → 1 → 2 → 3. Water level 3 is enough to swim across.', 10, g({ '1,0': 'dim', '1,1': 'dim', '2,0': 'dim', '2,1': 'dim' }), vars({ water: ans }));
        return;
      }
      const added = [];
      for (const [dr, dc] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
        const nr = r + dr, nc = c + dc, k = `${nr},${nc}`;
        if (nr >= 0 && nr < n && nc >= 0 && nc < n && !seen.has(k)) {
          seen.add(k);
          hi[k] = 'on';
          pq.push([G[nr][nc], nr, nc]);
          added.push(`${G[nr][nc]}:(${nr},${nc})`);
        }
      }
      pq.sort((a, b) => a[0] - b[0]);
      t(`Flood (${r},${c}) height ${h}`, `Water level = max(${ans}, ${h}) = ${ans}. Enqueued: ${added.join(', ') || 'none'}.`, 15, g({ [`${r},${c}`]: 'on' }), arr('pq', pq.slice(0, 5).map(([x, y, z]) => `${x}:(${y},${z})`), { wide: true }), vars({ water: ans }));
    }
  },
});

// ── 1192. Critical Connections in a Network (Bridges) ────────────────────────
addA2Z({
  n: 1192,
  slug: 'critical-connections-in-a-network',
  title: 'Bridges in Graph',
  topic: T,
  diff: 'Hard',
  ask: 'A critical connection (bridge) is an edge whose removal splits the graph into more components. Find all bridges in an undirected graph.',
  input: 'n = 4, connections = [[0,1],[1,2],[2,0],[1,3]]',
  idea: 'Use Tarjan’s DFS. Track discovery time tin[u] and lowest reachable time low[u]. An edge (u, v) is a bridge iff v’s subtree has no back-edge to u or above (low[v] > tin[u]).',
  time: 'O(V + E)',
  space: 'O(V + E)',
  code: `
def criticalConnections(n, connections):
    g = [[] for _ in range(n)]
    for u, v in connections:
        g[u].append(v)
        g[v].append(u)
    tin = [-1] * n
    low = [0] * n
    bridges = []
    timer = [0]
    def dfs(u, par):
        tin[u] = low[u] = timer[0]
        timer[0] += 1
        for v in g[u]:
            if v == par:
                continue
            if tin[v] == -1:
                dfs(v, u)
                low[u] = min(low[u], low[v])
                if low[v] > tin[u]:
                    bridges.append([u, v])
            else:
                low[u] = min(low[u], tin[v])
    dfs(0, -1)
    return bridges`,
  java: `
private int timer = 0; //@9
public List<List<Integer>> criticalConnections(int n, List<List<Integer>> connections) { //@1
    List<Integer>[] g = new ArrayList[n]; //@2
    for (int i = 0; i < n; i++) g[i] = new ArrayList<>(); //@2
    for (List<Integer> e : connections) { //@3
        g[e.get(0)].add(e.get(1)); //@4
        g[e.get(1)].add(e.get(0)); //@5
    }
    int[] tin = new int[n], low = new int[n]; //@6,7
    Arrays.fill(tin, -1); //@6
    List<List<Integer>> bridges = new ArrayList<>(); //@8
    dfs(0, -1, g, tin, low, bridges); //@23
    return bridges; //@24
}
private void dfs(int u, int par, List<Integer>[] g, int[] tin, int[] low, List<List<Integer>> bridges) { //@10
    tin[u] = low[u] = timer++; //@11,12
    for (int v : g[u]) { //@13
        if (v == par) continue; //@14,15
        if (tin[v] == -1) { //@16
            dfs(v, u, g, tin, low, bridges); //@17
            low[u] = Math.min(low[u], low[v]); //@18
            if (low[v] > tin[u]) //@19
                bridges.add(Arrays.asList(u, v)); //@20
        } else { //@21
            low[u] = Math.min(low[u], tin[v]); //@22
        }
    }
}`,
  easy: [
    [12, 'On entering node u, set both its discovery time tin[u] and lowest reachable time low[u] to the timer.'],
    [15, 'Ignore the edge that goes straight back to your parent.'],
    [20, 'After returning from child v, pull low[u] = min(low[u], low[v]). If low[v] > tin[u], edge (u, v) is a bridge.'],
    [22, 'If v was already visited, it is a back-edge: update low[u] = min(low[u], tin[v]).'],
  ],
  quiz: [
    { at: 3, q: 'From node 2, we see already-visited node 0 (tin = 0). What does low[2] become?', o: ['Stays 2', 'Drops to 0', 'Drops to 1'], a: 1, why: 'The back-edge 2 → 0 proves node 2 can reach time 0 without using its tree edge to node 1.' },
    { at: 5, q: 'Node 3 has low[3] = 3 and parent 1 has tin[1] = 1. Is edge (1, 3) a bridge?', o: ['Yes, 3 > 1', 'No, it is in a cycle'], a: 0, why: 'Node 3 cannot reach 1 or any ancestor via another path, so cutting (1, 3) disconnects it.' },
  ],
  build: {
    in: () => [4, [[0, 1], [1, 2], [2, 0], [1, 3]]],
    lines: [
      [11, 'Stamp discovery time and initial low-link when entering u.', 'Both tin[u] and low[u] start at the current DFS timestamp.'],
      [14, 'Skip the parent edge so we do not mistake it for a cycle.', 'Only genuine back-edges lower low[u].'],
      [19, 'Test whether child v has any back-edge above u.', 'Edges with low[v] > tin[u] are bridges.'],
      [22, 'When hitting a visited ancestor, pull low[u] down to tin[v].', 'Back-edges lower low[u] and protect cycle edges.'],
    ],
    traps: [
      [14, 'if (v == u) continue;', 'if v == u:', 'Failing to skip the parent treats the tree edge back to par as a cycle, hiding every bridge.'],
      [19, 'if (low[v] >= tin[u])', 'if low[v] >= tin[u]:', 'Using `>=` falsely treats edges whose child can only reach u (no ancestor above u) as bridges.'],
    ],
  },
  want: '[[1, 3]]',
  more: [
    [[5, [[0, 1], [1, 2], [2, 0], [1, 3], [3, 4]]], '[[3, 4], [1, 3]]'],
    [[3, [[0, 1], [1, 2], [2, 0]]], '[]'],
  ],
  run(t) {
    const E = [[0, 1], [1, 2], [2, 0], [1, 3]];
    const tin = [-1, -1, -1, -1], low = [0, 0, 0, 0];
    const fmtT = () => tin.map((v) => (v < 0 ? '·' : String(v)));
    const g = (hi = {}, ehi = {}) => graph('network', [0, 1, 2, 3], E, { hi, ehi });
    t('Start Tarjan DFS at 0', 'tin = discovery time, low = earliest reachable time via subtree + back-edges.', 11, g({ 0: 'on' }), arr('tin', fmtT()), arr('low', low));
    tin[0] = low[0] = 0; tin[1] = low[1] = 1;
    t('Visit 0 → 1', 'Stamp tin[0]=0, tin[1]=1.', 12, g({ 0: 'ok', 1: 'on' }, { 0: 'on' }), arr('tin', fmtT()), arr('low', low));
    tin[2] = low[2] = 2;
    t('Visit 1 → 2', 'Stamp tin[2]=2. Next, check neighbors of node 2.', 12, g({ 0: 'ok', 1: 'ok', 2: 'on' }, { 0: 'ok', 1: 'on' }), arr('tin', fmtT()), arr('low', low));
    low[2] = 0; low[1] = 0;
    t('Back-edge 2 → 0!', 'Node 0 is already visited (tin=0), so low[2] drops to 0, then unwinds low[1] to 0. Cycle edges are safe!', 22, g({ 0: 'ok', 1: 'ok', 2: 'ok' }, { 0: 'ok', 1: 'ok', 2: 'ok' }), arr('tin', fmtT()), arr('low', low, { hi: { 1: 'on', 2: 'on' } }));
    tin[3] = low[3] = 3;
    t('Visit 1 → 3', 'Stamp tin[3]=low[3]=3. Node 3 has no other edges.', 12, g({ 0: 'ok', 1: 'ok', 2: 'ok', 3: 'on' }, { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'on' }), arr('tin', fmtT()), arr('low', low));
    t('Bridge found: [1, 3]', 'low[3] (3) > tin[1] (1), so removing edge 1–3 disconnects node 3!', 20, g({ 0: 'ok', 1: 'ok', 2: 'ok', 3: 'bad' }, { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'bad' }), arr('tin', fmtT()), arr('low', low), vars({ bridges: '[[1, 3]]' }));
  },
});
