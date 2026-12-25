import { addExt } from './reg.js';
import { arr, vars, grid, graph } from '../trace.js';

const T = 'Step 15 : Graphs [Concepts & Problems]';

// ── a137. Dijkstra's Algorithm ───────────────────────────────────────────────
addExt({
  n: 'a137',
  slug: 'dijkstras-algorithm',
  title: "Dijkstra's Algorithm",
  topic: T,
  diff: 'Medium',
  url: "https://takeuforward.org/practice/dsa/dijkstra's-algorithm",
  ask: 'Given an undirected graph with n nodes, non-negative weighted edges [u, v, w], and a source src, find the shortest distance from src to every node (∞ if unreachable).',
  input: 'n = 4, edges = [[0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 1], [2, 3, 5]], src = 0',
  idea: 'Use a min-heap keyed by distance so you always finalize the closest unvisited node first. Skip stale heap entries whose distance exceeds dist[u], and relax each neighbor when d + w improves dist[v].',
  time: 'O((V + E) log V)',
  space: 'O(V + E)',
  code: `
def dijkstra(n, edges, src):
    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))
        adj[v].append((u, w))
    dist = [inf] * n
    dist[src] = 0
    pq = [(0, src)]
    while pq:
        d, u = heappop(pq)
        if d > dist[u]:
            continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heappush(pq, (dist[v], v))
    return dist`,
  cpp: `
vector<int> dijkstra(int n, vector<vector<int>>& edges, int src) { //@1
    vector<vector<pair<int, int>>> adj(n); //@2
    for (auto& e : edges) { //@3
        adj[e[0]].push_back({e[1], e[2]}); //@4
        adj[e[1]].push_back({e[0], e[2]}); //@5
    }
    const int INF = 1e9; //@6
    vector<int> dist(n, INF); //@6
    dist[src] = 0; //@7
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq; //@8
    pq.push({0, src}); //@8
    while (!pq.empty()) { //@9
        auto [d, u] = pq.top(); pq.pop(); //@10
        if (d > dist[u]) continue; //@11,12
        for (auto [v, w] : adj[u]) { //@13
            if (d + w < dist[v]) { //@14
                dist[v] = d + w; //@15
                pq.push({dist[v], v}); //@16
            }
        }
    }
    return dist; //@17
}`,
  cppTraps: [
    'dist[src] = 1;',
    'if (d + w > dist[v])',
  ],
  java: `
public int[] dijkstra(int n, int[][] edges, int src) { //@1
    List<int[]>[] adj = new ArrayList[n]; //@2
    for (int i = 0; i < n; i++) adj[i] = new ArrayList<>(); //@2
    for (int[] e : edges) { //@3
        adj[e[0]].add(new int[]{e[1], e[2]}); //@4
        adj[e[1]].add(new int[]{e[0], e[2]}); //@5
    }
    int[] dist = new int[n]; //@6
    Arrays.fill(dist, Integer.MAX_VALUE); //@6
    dist[src] = 0; //@7
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]); //@8
    pq.offer(new int[]{0, src}); //@8
    while (!pq.isEmpty()) { //@9
        int[] cur = pq.poll(); //@10
        int d = cur[0], u = cur[1]; //@10
        if (d > dist[u]) continue; //@11,12
        for (int[] nxt : adj[u]) { //@13
            int v = nxt[0], w = nxt[1]; //@13
            if (d + w < dist[v]) { //@14
                dist[v] = d + w; //@15
                pq.offer(new int[]{dist[v], v}); //@16
            }
        }
    }
    return dist; //@17
}`,
  easy: [
    [7, 'The source starts at distance 0; every other node starts at infinity.'],
    [10, 'Always pop the node with the smallest distance currently in the min-heap.'],
    [12, 'If a shorter path to u was already settled earlier, ignore this stale entry.'],
    [16, 'When going through u gives a shorter path to v, update dist[v] and push it into the heap.'],
  ],
  quiz: [
    { at: 2, q: 'After popping node 0, which node does Dijkstra pop next?', o: ['Node 1 (dist 4)', 'Node 2 (dist 1)'], a: 1, why: 'The min-heap always pops the smallest tentative distance first, so (1, 2) comes out before (4, 1).' },
    { at: 4, q: 'Why does Dijkstra keep the check `if d > dist[u]: continue`?', o: ['Because a node may be pushed multiple times with older, larger distances', 'To handle negative edge weights'], a: 0, why: 'Each better path pushes a new pair without removing the old one. Skipping stale pairs avoids redundant work.' },
    { at: 5, q: 'What is the shortest path from 0 to 3?', o: ['0 → 2 → 3 (cost 6)', '0 → 1 → 3 (cost 5)', '0 → 2 → 1 → 3 (cost 4)'], a: 2, why: 'Going through 2 then 1 costs 1 + 2 + 1 = 4, beating both direct alternatives.' },
  ],
  build: {
    in: () => [4, [[0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 1], [2, 3, 5]], 0],
    lines: [
      [7, 'Set the distance of the starting node to 0.', 'The source node distance starts at 0.'],
      [10, 'Pop the closest unexpanded node from the min-heap.', 'Min-heap extraction picks the smallest distance first.'],
      [14, 'Check whether going through u improves dist[v].', 'Relaxation only happens when d + w is strictly smaller.'],
      [16, 'Push the improved (distance, node) pair onto the heap.', 'Updated neighbors are scheduled for expansion.'],
    ],
    traps: [
      [7, 'dist[src] = 1;', 'dist[src] = 1', 'Starting the source at distance 1 shifts every shortest path up by 1.'],
      [14, 'if (d + w > dist[v])', 'if d + w > dist[v]:', 'Comparing with `>` never relaxes from infinity, so other nodes stay unreachable.'],
    ],
  },
  want: '[0, 3, 1, 4]',
  more: [
    [[4, [[0, 1, 2], [1, 2, 3], [0, 3, 10], [2, 3, 1]], 0], '[0, 2, 5, 6]'],
    [[3, [[0, 1, 5], [1, 2, 2]], 2], '[7, 2, 0]'],
    [[3, [[0, 1, 1]], 0], '[0, 1, ∞]'],
  ],
  run(t) {
    const n = 4;
    const nodes = ['0', '1', '2', '3'];
    const edges = [[0, 1, '4'], [0, 2, '1'], [2, 1, '2'], [1, 3, '1'], [2, 3, '5']];
    const adj = Array.from({ length: n }, () => []);
    edges.forEach(([u, v, w], idx) => {
      adj[u].push([v, +w, idx]);
      adj[v].push([u, +w, idx]);
    });
    const dist = [0, Infinity, Infinity, Infinity];
    const fmtDist = () => dist.map((x) => (x === Infinity ? '∞' : String(x)));
    const pq = [[0, 0]];
    const fmtPQ = () => [...pq].sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(([d, u]) => `(${d},${u})`);
    const hi = { 0: 'on' };
    const ehi = {};
    t('Initialize distances', 'Set dist[0] = 0 and push (0, 0) into the min-heap. All other nodes start at ∞.', 8,
      graph('weighted graph', nodes, edges, { hi, ehi }), arr('dist', fmtDist()), arr('pq', fmtPQ(), { wide: true }));
    while (pq.length) {
      pq.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      const [d, u] = pq.shift();
      if (d > dist[u]) {
        t(`Skip stale (${d},${u})`, `dist[${u}] is already ${dist[u]}, which is smaller than ${d}. Ignore this entry.`, 12,
          graph('weighted graph', nodes, edges, { hi, ehi }), arr('dist', fmtDist()), arr('pq', fmtPQ(), { wide: true }));
        continue;
      }
      hi[u] = 'ok';
      const updated = [];
      const stepEhi = { ...ehi };
      for (const [v, w, idx] of adj[u]) {
        if (d + w < dist[v]) {
          dist[v] = d + w;
          pq.push([dist[v], v]);
          stepEhi[idx] = 'on';
          ehi[idx] = 'ok';
          hi[v] = 'on';
          updated.push(`${v}→${dist[v]}`);
        }
      }
      t(`Pop (${d},${u})`, updated.length
        ? `Finalize node ${u} at distance ${d}. Relax neighbors: ${updated.join(', ')}.`
        : `Finalize node ${u} at distance ${d}. No neighbor distance improves.`,
        updated.length ? 16 : 10,
        graph('weighted graph', nodes, edges, { hi: { ...hi, [u]: 'ok' }, ehi: stepEhi }),
        arr('dist', fmtDist(), { hi: { [u]: 'ok' } }), arr('pq', fmtPQ(), { wide: true }));
    }
    t('All shortest paths found', 'The heap is empty. Final shortest distances from 0 are [0, 3, 1, 4].', 17,
      graph('weighted graph', nodes, edges, { hi: { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'ok' }, ehi }),
      arr('dist', fmtDist(), { hi: { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'ok' } }), vars({ ans: '[0, 3, 1, 4]' }));
  },
});

// ── a138. Why Priority Queue is used in Dijkstra's Algorithm ─────────────────
addExt({
  n: 'a138',
  slug: 'why-pq-in-dijkstra',
  title: "Why Priority Queue is used in Dijkstra's Algorithm",
  topic: T,
  diff: 'Medium',
  url: "https://takeuforward.org/practice/dsa/dijkstra's-algorithm",
  ask: 'Run Dijkstra on a directed weighted graph from src using a min-heap (priority queue) and return [dist, expanded], where expanded counts how many non-stale states are popped and scanned.',
  input: 'n = 4, edges = [[0, 1, 10], [0, 2, 1], [2, 1, 2], [1, 3, 1]], src = 0',
  idea: 'A plain FIFO queue explores nodes in insertion order, so a long early path like 0→1 (10) gets expanded before the shorter 0→2→1 (3), wasting extra work re-expanding node 1 and its descendants. A min-heap always picks the smallest tentative distance first, minimizing wasted expansions.',
  time: 'O((V + E) log V)',
  space: 'O(V + E)',
  code: `
def dijkstraWithPQ(n, edges, src):
    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))
    dist = [inf] * n
    dist[src] = 0
    pq = [(0, src)]
    expanded = 0
    while pq:
        d, u = heappop(pq)
        if d > dist[u]:
            continue
        expanded += 1
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heappush(pq, (dist[v], v))
    return [dist, expanded]`,
  cpp: `
pair<vector<int>, int> dijkstraWithPQ(int n, vector<vector<int>>& edges, int src) { //@1
    vector<vector<pair<int, int>>> adj(n); //@2
    for (auto& e : edges) { //@3
        adj[e[0]].push_back({e[1], e[2]}); //@4
    }
    const int INF = 1e9; //@5
    vector<int> dist(n, INF); //@5
    dist[src] = 0; //@6
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq; //@7
    pq.push({0, src}); //@7
    int expanded = 0; //@8
    while (!pq.empty()) { //@9
        auto [d, u] = pq.top(); pq.pop(); //@10
        if (d > dist[u]) continue; //@11,12
        expanded++; //@13
        for (auto [v, w] : adj[u]) { //@14
            if (d + w < dist[v]) { //@15
                dist[v] = d + w; //@16
                pq.push({dist[v], v}); //@17
            }
        }
    }
    return {dist, expanded}; //@18
}`,
  cppTraps: [
    'auto [d, u] = pq.back(); pq.pop_back();',
    'if (d >= dist[u]) continue;',
  ],
  java: `
public int[][] dijkstraWithPQ(int n, int[][] edges, int src) { //@1
    List<int[]>[] adj = new ArrayList[n]; //@2
    for (int i = 0; i < n; i++) adj[i] = new ArrayList<>(); //@2
    for (int[] e : edges) { //@3
        adj[e[0]].add(new int[]{e[1], e[2]}); //@4
    }
    int[] dist = new int[n]; //@5
    Arrays.fill(dist, Integer.MAX_VALUE); //@5
    dist[src] = 0; //@6
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]); //@7
    pq.offer(new int[]{0, src}); //@7
    int expanded = 0; //@8
    while (!pq.isEmpty()) { //@9
        int[] cur = pq.poll(); //@10
        int d = cur[0], u = cur[1]; //@10
        if (d > dist[u]) continue; //@11,12
        expanded++; //@13
        for (int[] nxt : adj[u]) { //@14
            int v = nxt[0], w = nxt[1]; //@14
            if (d + w < dist[v]) { //@15
                dist[v] = d + w; //@16
                pq.offer(new int[]{dist[v], v}); //@17
            }
        }
    }
    return new int[][]{dist, new int[]{expanded}}; //@18
}`,
  easy: [
    [10, 'Using heappop picks the smallest distance first instead of the oldest entry in the list.'],
    [12, 'When (10, 1) is finally popped later, dist[1] is already 3, so we skip scanning node 1 again.'],
    [13, 'Only non-stale pops count as expansions. With a min-heap, every node is expanded at most once.'],
    [17, 'With a FIFO queue, node 1 (at 10) and node 3 (at 11) would both be expanded before the shorter route arrives.'],
  ],
  quiz: [
    { at: 2, q: 'Why does a min-heap avoid wasted work after pushing (10, 1) and (1, 2)?', o: ['It pops (1, 2) first, discovering the cheaper path 0→2→1 (3)', 'It deletes (10, 1) automatically'], a: 0, why: 'Expanding 2 first lowers dist[1] to 3 before (10, 1) ever reaches the top of the heap.' },
    { at: 4, q: 'How many expansions does a plain FIFO queue do on this graph compared to the min-heap (4)?', o: ['4 expansions', '5 expansions', '6 expansions'], a: 2, why: 'A FIFO queue expands 0(0), 1(10), 2(1), 3(11), 1(3), and 3(4) — 6 expansions instead of 4.' },
  ],
  build: {
    in: () => [4, [[0, 1, 10], [0, 2, 1], [2, 1, 2], [1, 3, 1]], 0],
    lines: [
      [6, 'Start with dist[src] = 0.', 'Source distance is initialized to 0.'],
      [10, 'Pop the minimum-distance pair from the priority queue.', 'Priority queue guarantees greedy shortest-first order.'],
      [11, 'Skip stale entries whose distance is worse than dist[u].', 'Stale longer paths do not get expanded.'],
      [13, 'Count this node as expanded only after passing the stale check.', 'Counts non-stale expansions (4 with PQ vs 6 with FIFO).'],
      [17, 'Push the improved (distance, neighbor) pair into the heap.', 'New shorter routes enter the min-heap.'],
    ],
    traps: [
      [10, 'auto [d, u] = pq.back(); pq.pop_back();', 'd, u = pq.pop()', 'Popping from the back ignores tentative distance order and expands suboptimal paths before shorter ones, doing extra work.'],
      [11, 'if (d >= dist[u]) continue;', 'if d >= dist[u]:', 'Using `>=` skips valid optimal entries where d equals dist[u], expanding nothing.'],
    ],
  },
  want: '[[0, 3, 1, 4], 4]',
  more: [
    [[4, [[0, 1, 5], [0, 2, 1], [2, 1, 1], [1, 3, 2]], 0], '[[0, 2, 1, 4], 4]'],
    [[4, [[0, 1, 8], [0, 2, 2], [2, 1, 1], [1, 3, 1], [0, 3, 20]], 0], '[[0, 3, 2, 4], 4]'],
    [[3, [[0, 1, 2], [1, 2, 3]], 0], '[[0, 2, 5], 3]'],
  ],
  run(t) {
    const nodes = ['0', '1', '2', '3'];
    const edges = [[0, 1, '10'], [0, 2, '1'], [2, 1, '2'], [1, 3, '1']];
    const dist = [0, Infinity, Infinity, Infinity];
    const fmt = () => dist.map((x) => (x === Infinity ? '∞' : String(x)));
    t('Start with source 0', 'Push (0, 0). A FIFO queue would expand long early routes first; a min-heap picks the smallest cost.', 7,
      graph('directed graph', nodes, edges, { directed: true, hi: { 0: 'on' } }),
      arr('dist', fmt()), arr('pq', ['(0,0)'], { wide: true }), vars({ expanded: 0 }));
    dist[1] = 10; dist[2] = 1;
    t('Expand 0 (cost 0)', 'Neighbors pushed: (10, 1) and (1, 2). The min-heap puts (1, 2) at the top!', 17,
      graph('directed graph', nodes, edges, { directed: true, hi: { 0: 'ok', 1: 'on', 2: 'on' }, ehi: { 0: 'on', 1: 'on' } }),
      arr('dist', fmt()), arr('pq', ['(1,2)', '(10,1)'], { wide: true }), vars({ expanded: 1 }));
    dist[1] = 3;
    t('PQ pops (1, 2) before (10, 1)', 'Edge 2→1 gives dist[1] = 3, beating 10! Push (3, 1) while (10, 1) stays stale behind it.', 17,
      graph('directed graph', nodes, edges, { directed: true, hi: { 0: 'ok', 2: 'ok', 1: 'on' }, ehi: { 1: 'ok', 2: 'on' } }),
      arr('dist', fmt()), arr('pq', ['(3,1)', '(10,1)'], { wide: true }), vars({ expanded: 2 }));
    dist[3] = 4;
    t('Expand 1 (cost 3)', 'Node 1 expands only once at its true optimal distance 3 and sets dist[3] = 4.', 17,
      graph('directed graph', nodes, edges, { directed: true, hi: { 0: 'ok', 2: 'ok', 1: 'ok', 3: 'on' }, ehi: { 1: 'ok', 2: 'ok', 3: 'on' } }),
      arr('dist', fmt()), arr('pq', ['(4,3)', '(10,1)'], { wide: true }), vars({ expanded: 3 }));
    t('Expand 3 (cost 4)', 'Node 3 is finalized at distance 4. Next up is the stale (10, 1) entry.', 13,
      graph('directed graph', nodes, edges, { directed: true, hi: { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'ok' }, ehi: { 1: 'ok', 2: 'ok', 3: 'ok' } }),
      arr('dist', fmt()), arr('pq', ['(10,1)'], { wide: true }), vars({ expanded: 4 }));
    t('Skip stale (10, 1)', '10 > dist[1] (3), so skip! PQ did 4 expansions vs 6 for a plain FIFO queue.', 12,
      graph('directed graph', nodes, edges, { directed: true, hi: { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'ok' }, ehi: { 1: 'ok', 2: 'ok', 3: 'ok' } }),
      arr('dist', fmt()), vars({ pqExpansions: 4, fifoExpansions: 6 }));
  },
});

// ── a139. Minimum Multiplications to Reach End ───────────────────────────────
addExt({
  n: 'a139',
  slug: 'minimum-multiplications-to-reach-end',
  title: 'Minimum Multiplications to Reach End',
  topic: T,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/minimum-multiplications-to-reach-end',
  ask: 'Starting from start, each step multiplies the current value by any element of arr modulo mod. Find the minimum steps to reach end, or −1 if impossible. (Standard judge problems fix mod = 100000; mod is a parameter here so the state graph stays small.)',
  input: 'arr = [2, 5, 7], start = 3, end = 30, mod = 100',
  idea: 'Treat each remainder 0..mod−1 as a graph node with unit-cost edges x → (x × factor) % mod. Run BFS from start so the first time you generate end is guaranteed to use the fewest multiplications.',
  time: 'O(mod × |arr|)',
  space: 'O(mod)',
  code: `
def minMultiplications(arr, start, end, mod):
    if start == end:
        return 0
    dist = [inf] * mod
    dist[start] = 0
    q = deque([(start, 0)])
    while q:
        num, steps = q.popleft()
        for factor in arr:
            nxt = (num * factor) % mod
            if steps + 1 < dist[nxt]:
                if nxt == end:
                    return steps + 1
                dist[nxt] = steps + 1
                q.append((nxt, steps + 1))
    return -1`,
  cpp: `
int minMultiplications(vector<int>& arr, int start, int end, int mod) { //@1
    if (start == end) return 0; //@2,3
    const int INF = 1e9; //@4
    vector<int> dist(mod, INF); //@4
    dist[start] = 0; //@5
    queue<pair<int, int>> q; //@6
    q.push({start, 0}); //@6
    while (!q.empty()) { //@7
        auto [num, steps] = q.front(); q.pop(); //@8
        for (int factor : arr) { //@9
            int nxt = (int)((1LL * num * factor) % mod); //@10
            if (steps + 1 < dist[nxt]) { //@11
                if (nxt == end) return steps + 1; //@12,13
                dist[nxt] = steps + 1; //@14
                q.push({nxt, steps + 1}); //@15
            }
        }
    }
    return -1; //@16
}`,
  cppTraps: [
    'int nxt = num * factor;',
    'if (steps + 1 > dist[nxt])',
  ],
  java: `
public int minMultiplications(int[] arr, int start, int end, int mod) { //@1
    if (start == end) return 0; //@2,3
    int[] dist = new int[mod]; //@4
    Arrays.fill(dist, Integer.MAX_VALUE); //@4
    dist[start] = 0; //@5
    Queue<int[]> q = new ArrayDeque<>(); //@6
    q.offer(new int[]{start, 0}); //@6
    while (!q.isEmpty()) { //@7
        int[] cur = q.poll(); //@8
        int num = cur[0], steps = cur[1]; //@8
        for (int factor : arr) { //@9
            int nxt = (int)((1L * num * factor) % mod); //@10
            if (steps + 1 < dist[nxt]) { //@11
                if (nxt == end) return steps + 1; //@12,13
                dist[nxt] = steps + 1; //@14
                q.offer(new int[]{nxt, steps + 1}); //@15
            }
        }
    }
    return -1; //@16
}`,
  easy: [
    [3, 'If start already equals end, zero multiplications are needed.'],
    [10, 'Every edge corresponds to multiplying by one factor and taking the remainder mod.'],
    [13, 'Because BFS visits states in order of step count, the first hit on end is the shortest path.'],
    [14, 'Record dist[nxt] immediately so the same remainder is never queued twice at a higher cost.'],
  ],
  quiz: [
    { at: 2, q: 'From 3 with multipliers [2, 5, 7], which states are at distance 1?', o: ['6, 15, 21', '5, 8, 10', '6, 12, 30'], a: 0, why: '3×2=6, 3×5=15, and 3×7=21 are all one step away.' },
    { at: 3, q: 'Why does BFS work instead of Dijkstra here?', o: ['Every multiplication has equal cost 1', 'The numbers are always sorted'], a: 0, why: 'All transitions have unit weight, so a FIFO queue already pops states in non-decreasing step order.' },
  ],
  build: {
    in: () => [[2, 5, 7], 3, 30, 100],
    lines: [
      [8, 'Pop the front (value, steps) state from the BFS queue.', 'FIFO queue guarantees minimum steps first.'],
      [10, 'Compute the next remainder modulo mod.', 'Modulo keeps every state in range 0..mod−1.'],
      [11, 'Only visit nxt if we reached it in fewer steps.', 'Prevents revisiting already-settled remainders.'],
      [13, 'Return steps + 1 as soon as nxt equals end.', 'First arrival at end is optimal in BFS.'],
    ],
    traps: [
      [10, 'int nxt = num * factor;', 'nxt = num * factor', 'Skipping `% mod` produces out-of-bounds states and misses wrap-around paths.'],
      [11, 'if (steps + 1 > dist[nxt])', 'if steps + 1 > dist[nxt]:', 'Using `>` never enters the branch from infinity, so BFS always returns −1.'],
    ],
  },
  want: '2',
  more: [
    [[[3, 4], 7, 2, 10], '2'],
    [[[2, 4], 3, 5, 10], '-1'],
    [[[2, 3], 5, 5, 10], '0'],
  ],
  run(t) {
    t('Start BFS at 3', 'Every remainder is a graph vertex; each edge multiplies by a factor mod 100.', 6,
      graph('state graph', ['3'], [], { directed: true, hi: { 0: 'on' } }),
      arr('queue', ['(3,0)'], { wide: true }), vars({ start: 3, end: 30, mod: 100 }));
    t('Expand 3 (step 0)', 'Multiply 3 by [2, 5, 7] mod 100 to reach 6, 15, and 21 in 1 step.', 15,
      graph('state graph', ['3', '6', '15', '21'],
        [[0, 1, '×2'], [0, 2, '×5'], [0, 3, '×7']],
        { directed: true, hi: { 0: 'ok', 1: 'on', 2: 'on', 3: 'on' }, ehi: { 0: 'on', 1: 'on', 2: 'on' } }),
      arr('queue', ['(6,1)', '(15,1)', '(21,1)'], { wide: true }), vars({ steps: 1 }));
    t('Expand 6 (step 1) → hit 30', '6 × 2 = 12 (queued), then 6 × 5 = 30 matches end! Return 2.', 13,
      graph('state graph', ['3', '6', '15', '21', '12', '30'],
        [[0, 1, '×2'], [0, 2, '×5'], [0, 3, '×7'], [1, 4, '×2'], [1, 5, '×5']],
        { directed: true, hi: { 0: 'ok', 1: 'ok', 5: 'ok', 4: 'on' }, ehi: { 0: 'ok', 4: 'ok', 3: 'on' } }),
      arr('queue', ['(15,1)', '(21,1)', '(12,2)'], { wide: true }), vars({ ans: 2 }));
  },
});

// ── a140. Bellman Ford Algorithm ─────────────────────────────────────────────
addExt({
  n: 'a140',
  slug: 'bellman-ford-algorithm',
  title: 'Bellman Ford Algorithm',
  topic: T,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/bellman-ford-algorithm',
  ask: 'Given a directed graph with n nodes, weighted edges [u, v, w] (which may be negative), and a source src, find shortest distances from src to all nodes, or return [-1] if a reachable negative cycle exists.',
  input: 'n = 4, edges = [[1, 3, 2], [2, 1, -3], [0, 2, 5], [0, 1, 4], [2, 3, 4]], src = 0',
  idea: 'A simple shortest path uses at most n − 1 edges, so relax every edge n − 1 times. If any edge can still relax on an extra pass, a reachable negative-weight cycle exists.',
  time: 'O(VE)',
  space: 'O(V)',
  code: `
def bellmanFord(n, edges, src):
    dist = [inf] * n
    dist[src] = 0
    for _ in range(n - 1):
        for u, v, w in edges:
            if dist[u] != inf and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
    for u, v, w in edges:
        if dist[u] != inf and dist[u] + w < dist[v]:
            return [-1]
    return dist`,
  cpp: `
vector<int> bellmanFord(int n, vector<vector<int>>& edges, int src) { //@1
    const int INF = 1e9; //@2
    vector<int> dist(n, INF); //@2
    dist[src] = 0; //@3
    for (int i = 0; i < n - 1; i++) { //@4
        for (auto& e : edges) { //@5
            int u = e[0], v = e[1], w = e[2]; //@5
            if (dist[u] != INF && dist[u] + w < dist[v]) //@6
                dist[v] = dist[u] + w; //@7
        }
    }
    for (auto& e : edges) { //@8
        int u = e[0], v = e[1], w = e[2]; //@8
        if (dist[u] != INF && dist[u] + w < dist[v]) //@9
            return {-1}; //@10
    }
    return dist; //@11
}`,
  cppTraps: [
    'for (int i = 0; i < 1; i++) {',
    'if (dist[u] != INF && dist[u] + w > dist[v])',
  ],
  java: `
public int[] bellmanFord(int n, int[][] edges, int src) { //@1
    int[] dist = new int[n]; //@2
    Arrays.fill(dist, Integer.MAX_VALUE); //@2
    dist[src] = 0; //@3
    for (int i = 0; i < n - 1; i++) { //@4
        for (int[] e : edges) { //@5
            int u = e[0], v = e[1], w = e[2]; //@5
            if (dist[u] != Integer.MAX_VALUE && dist[u] + w < dist[v]) //@6
                dist[v] = dist[u] + w; //@7
        }
    }
    for (int[] e : edges) { //@8
        int u = e[0], v = e[1], w = e[2]; //@8
        if (dist[u] != Integer.MAX_VALUE && dist[u] + w < dist[v]) //@9
            return new int[]{-1}; //@10
    }
    return dist; //@11
}`,
  easy: [
    [4, 'Repeat edge relaxation n − 1 times because any shortest path without cycles has at most n − 1 edges.'],
    [6, 'Only relax from reachable nodes (dist[u] != ∞) to avoid bogus arithmetic on unreachable vertices.'],
    [9, 'One extra pass checks for negative cycles: if any distance still shrinks, return [-1].'],
  ],
  quiz: [
    { at: 2, q: 'After pass 1 with edge order (1,3,2), (2,1,-3), (0,2,5), (0,1,4), (2,3,4), what is dist[3]?', o: ['4', '9', '∞'], a: 1, why: '0→2 sets dist[2]=5 and 2→3 sets dist[3]=9. The shorter 0→2→1→3 path needs another pass!' },
    { at: 4, q: 'Why do we run one extra relaxation pass after n − 1 iterations?', o: ['To detect a reachable negative-weight cycle', 'To sort the distances'], a: 0, why: 'Without negative cycles, all shortest paths settle within n − 1 passes. Any further drop proves a negative cycle.' },
  ],
  build: {
    in: () => [4, [[1, 3, 2], [2, 1, -3], [0, 2, 5], [0, 1, 4], [2, 3, 4]], 0],
    lines: [
      [3, 'Set dist[src] = 0.', 'Source distance starts at 0.'],
      [4, 'Relax all edges n − 1 times.', 'Guarantees shortest paths of up to n − 1 edges settle.'],
      [6, 'Relax edge (u, v, w) when u is reachable and d + w improves dist[v].', 'Core relaxation condition for Bellman-Ford.'],
      [9, 'Run a final check for any edge that can still relax.', 'Detects reachable negative-weight cycles.'],
      [10, 'Return [-1] when a negative cycle is found.', 'Reports the negative cycle sentinel.'],
    ],
    traps: [
      [4, 'for (int i = 0; i < 1; i++) {', 'for _ in range(1):', 'Only 1 pass misses multi-hop improvements like 0→2→1→3, so the final pass mistakes it for a negative cycle.'],
      [9, 'if (dist[u] != INF && dist[u] + w > dist[v])', 'if dist[u] != inf and dist[u] + w > dist[v]:', 'Using `>` triggers a false negative-cycle alert on normal graphs.'],
    ],
  },
  want: '[0, 2, 5, 4]',
  more: [
    [[3, [[0, 1, 1], [1, 2, -3], [2, 0, 1]], 0], '[-1]'],
    [[4, [[0, 1, 3], [2, 3, -1]], 0], '[0, 3, ∞, ∞]'],
    [[4, [[0, 1, 5], [1, 2, -2], [2, 3, 1], [0, 3, 10]], 0], '[0, 5, 3, 4]'],
  ],
  run(t) {
    const n = 4;
    const nodes = ['0', '1', '2', '3'];
    const raw = [[1, 3, 2], [2, 1, -3], [0, 2, 5], [0, 1, 4], [2, 3, 4]];
    const edges = raw.map(([u, v, w]) => [u, v, String(w)]);
    const dist = [0, Infinity, Infinity, Infinity];
    const fmt = () => dist.map((x) => (x === Infinity ? '∞' : String(x)));
    t('Initialize distances', 'dist[0] = 0 and all other nodes are ∞. Edge 2→1 has a negative weight (−3).', 3,
      graph('directed graph', nodes, edges, { directed: true, hi: { 0: 'on' } }), arr('dist', fmt()));
    for (let pass = 1; pass <= n - 1; pass++) {
      const ehi = {};
      const hi = { 0: 'ok' };
      const notes = [];
      raw.forEach(([u, v, w], idx) => {
        if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
          dist[v] = dist[u] + w;
          ehi[idx] = 'on';
          hi[v] = 'on';
          notes.push(`${u}→${v}: ${dist[v]}`);
        }
      });
      t(`Pass ${pass} of ${n - 1}`, notes.length
        ? `Relaxed edges: ${notes.join(', ')}.`
        : 'No distances changed during this pass — shortest paths have already converged.',
        notes.length ? 7 : 4,
        graph('directed graph', nodes, edges, { directed: true, hi, ehi }), arr('dist', fmt()));
    }
    t('Negative cycle check', 'Extra pass finds no edge with dist[u] + w < dist[v]. No negative cycle! Return [0, 2, 5, 4].', 11,
      graph('directed graph', nodes, edges, { directed: true, hi: { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'ok' } }),
      arr('dist', fmt(), { hi: { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'ok' } }), vars({ negCycle: 'false' }));
  },
});

// ── a141. Floyd Warshall Algorithm ───────────────────────────────────────────
addExt({
  n: 'a141',
  slug: 'floyd-warshall-algorithm',
  title: 'Floyd Warshall Algorithm',
  topic: T,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/floyd-warshall-algorithm',
  ask: 'Given an n × n adjacency matrix where ∞ means no direct edge (and no negative cycles exist), compute the all-pairs shortest path matrix.',
  input: 'mat = [[0, 3, ∞, 7], [8, 0, 2, ∞], [5, ∞, 0, 1], [2, ∞, ∞, 0]]',
  idea: 'Allow intermediate vertices one by one: for each k from 0 to n − 1, test whether going i → k → j beats the current distance dist[i][j].',
  time: 'O(n³)',
  space: 'O(n²)',
  code: `
def floydWarshall(mat):
    n = len(mat)
    dist = [row[:] for row in mat]
    for k in range(n):
        for i in range(n):
            for j in range(n):
                if dist[i][k] != inf and dist[k][j] != inf:
                    if dist[i][k] + dist[k][j] < dist[i][j]:
                        dist[i][j] = dist[i][k] + dist[k][j]
    return dist`,
  cpp: `
vector<vector<int>> floydWarshall(vector<vector<int>>& mat) { //@1
    int n = mat.size(); //@2
    const int INF = 1e9; //@2
    vector<vector<int>> dist = mat; //@3
    for (int k = 0; k < n; k++) { //@4
        for (int i = 0; i < n; i++) { //@5
            for (int j = 0; j < n; j++) { //@6
                if (dist[i][k] != INF && dist[k][j] != INF) { //@7
                    if (dist[i][k] + dist[k][j] < dist[i][j]) //@8
                        dist[i][j] = dist[i][k] + dist[k][j]; //@9
                }
            }
        }
    }
    return dist; //@10
}`,
  cppTraps: [
    'for (int k = 0; k < n - 1; k++) {',
    'if (dist[i][k] + dist[k][j] > dist[i][j])',
  ],
  java: `
public int[][] floydWarshall(int[][] mat) { //@1
    int n = mat.length; //@2
    int INF = (int) 1e9; //@2
    int[][] dist = new int[n][n]; //@3
    for (int i = 0; i < n; i++) dist[i] = mat[i].clone(); //@3
    for (int k = 0; k < n; k++) { //@4
        for (int i = 0; i < n; i++) { //@5
            for (int j = 0; j < n; j++) { //@6
                if (dist[i][k] != INF && dist[k][j] != INF) { //@7
                    if (dist[i][k] + dist[k][j] < dist[i][j]) //@8
                        dist[i][j] = dist[i][k] + dist[k][j]; //@9
                }
            }
        }
    }
    return dist; //@10
}`,
  easy: [
    [4, 'The outer loop picks the intermediate vertex k that paths are now allowed to pass through.'],
    [7, 'Skip pairs where either leg (i→k or k→j) is unreachable.'],
    [9, 'If detouring through k gives a shorter distance from i to j, update dist[i][j].'],
  ],
  quiz: [
    { at: 2, q: 'After allowing k = 0 as an intermediate node, which path shrinks from ∞ to 5?', o: ['3 → 1 (via 0)', '0 → 2 (via 0)'], a: 0, why: '3→0 costs 2 and 0→1 costs 3, so 3→0→1 gives dist[3][1] = 5.' },
    { at: 5, q: 'Why must k be the outermost loop?', o: ['So all pairs finish considering k before moving to k + 1', 'Only for cache locality'], a: 0, why: 'Each DP layer expands the allowed intermediate set {0..k}. Putting k inside misses multi-hop detours.' },
  ],
  build: {
    in: () => [[[0, 3, Infinity, 7], [8, 0, 2, Infinity], [5, Infinity, 0, 1], [2, Infinity, Infinity, 0]]],
    lines: [
      [4, 'Loop over every intermediate node k from 0 to n − 1.', 'Expands the allowed via-vertex set one node at a time.'],
      [5, 'Loop over every start node i.', 'Fixes the source endpoint.'],
      [6, 'Loop over every destination node j.', 'Fixes the target endpoint.'],
      [8, 'Check if going i → k → j is shorter than dist[i][j].', 'Tests the detour through k.'],
      [9, 'Store the improved distance in dist[i][j].', 'Updates the all-pairs matrix in place.'],
    ],
    traps: [
      [4, 'for (int k = 0; k < n - 1; k++) {', 'for k in range(n - 1):', 'Skipping the last vertex k = n − 1 misses shortcuts that route through node n − 1.'],
      [8, 'if (dist[i][k] + dist[k][j] > dist[i][j])', 'if dist[i][k] + dist[k][j] > dist[i][j]:', 'Using `>` keeps worse detours instead of shorter ones.'],
    ],
  },
  want: '[[0, 3, 5, 6], [5, 0, 2, 3], [3, 6, 0, 1], [2, 5, 7, 0]]',
  more: [
    [[[[0, 4, Infinity], [Infinity, 0, 1], [2, Infinity, 0]]], '[[0, 4, 5], [3, 0, 1], [2, 6, 0]]'],
    [[[[0, 2, Infinity], [Infinity, 0, Infinity], [Infinity, Infinity, 0]]], '[[0, 2, ∞], [∞, 0, ∞], [∞, ∞, 0]]'],
    [[[[0, 5, 10], [Infinity, 0, -2], [Infinity, Infinity, 0]]], '[[0, 5, 3], [∞, 0, -2], [∞, ∞, 0]]'],
  ],
  run(t) {
    const n = 4;
    const nodes = ['0', '1', '2', '3'];
    const edges = [[0, 1, '3'], [0, 3, '7'], [1, 0, '8'], [1, 2, '2'], [2, 0, '5'], [2, 3, '1'], [3, 0, '2']];
    const dist = [
      [0, 3, Infinity, 7],
      [8, 0, 2, Infinity],
      [5, Infinity, 0, 1],
      [2, Infinity, Infinity, 0],
    ];
    const fmt = () => dist.map((r) => r.map((x) => (x === Infinity ? '∞' : String(x))));
    t('Initial distance matrix', 'Direct edges only; ∞ means no direct edge yet.', 3,
      graph('weighted digraph', nodes, edges, { directed: true }),
      grid('dist', fmt(), { rows: nodes, cols: nodes }));
    for (let k = 0; k < n; k++) {
      const hi = {};
      const changes = [];
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          if (dist[i][k] !== Infinity && dist[k][j] !== Infinity && dist[i][k] + dist[k][j] < dist[i][j]) {
            dist[i][j] = dist[i][k] + dist[k][j];
            hi[`${i},${j}`] = 'on';
            changes.push(`(${i},${j})→${dist[i][j]}`);
          }
        }
      }
      t(`Via vertex k = ${k}`, changes.length
        ? `Allowing detours through ${k} improves: ${changes.join(', ')}.`
        : `No pair gets shorter by routing through ${k}.`,
        9,
        graph('weighted digraph', nodes, edges, { directed: true, hi: { [k]: 'on' } }),
        grid('dist', fmt(), { rows: nodes, cols: nodes, hi }));
    }
    t('All pairs finalized', 'Every vertex 0..3 has been considered as an intermediate node.', 10,
      graph('weighted digraph', nodes, edges, { directed: true, hi: { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'ok' } }),
      grid('dist', fmt(), { rows: nodes, cols: nodes }));
  },
});

// ── a142. Minimum Spanning Tree ──────────────────────────────────────────────
addExt({
  n: 'a142',
  slug: 'minimum-spanning-tree',
  title: 'Minimum Spanning Tree',
  topic: T,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/find-the-mst-weight',
  ask: 'Given a connected undirected weighted graph with n nodes, find the total weight of a Minimum Spanning Tree (n − 1 edges connecting all nodes with no cycles and minimum total weight), or −1 if disconnected.',
  input: 'n = 4, edges = [[0, 1, 1], [0, 2, 4], [1, 2, 2], [1, 3, 5], [2, 3, 3]]',
  idea: 'By the cut property, the lightest edge crossing between the vertices already in the tree and those outside always belongs to some MST. Repeat n − 1 times to add every vertex.',
  time: 'O(VE)',
  space: 'O(V)',
  code: `
def mstWeight(n, edges):
    inTree = [False] * n
    inTree[0] = True
    total = 0
    for _ in range(n - 1):
        bestW = inf
        bestV = -1
        for u, v, w in edges:
            if inTree[u] != inTree[v] and w < bestW:
                bestW = w
                bestV = v if inTree[u] else u
        if bestV == -1:
            return -1
        inTree[bestV] = True
        total += bestW
    return total`,
  cpp: `
int mstWeight(int n, vector<vector<int>>& edges) { //@1
    vector<bool> inTree(n, false); //@2
    inTree[0] = true; //@3
    int total = 0; //@4
    const int INF = 1e9; //@6
    for (int step = 0; step < n - 1; step++) { //@5
        int bestW = INF, bestV = -1; //@6,7
        for (auto& e : edges) { //@8
            int u = e[0], v = e[1], w = e[2]; //@8
            if (inTree[u] != inTree[v] && w < bestW) { //@9
                bestW = w; //@10
                bestV = inTree[u] ? v : u; //@11
            }
        }
        if (bestV == -1) return -1; //@12,13
        inTree[bestV] = true; //@14
        total += bestW; //@15
    }
    return total; //@16
}`,
  cppTraps: [
    'inTree[0] = false;',
    'if (inTree[u] == inTree[v] && w < bestW)',
  ],
  java: `
public int mstWeight(int n, int[][] edges) { //@1
    boolean[] inTree = new boolean[n]; //@2
    inTree[0] = true; //@3
    int total = 0; //@4
    for (int step = 0; step < n - 1; step++) { //@5
        int bestW = Integer.MAX_VALUE, bestV = -1; //@6,7
        for (int[] e : edges) { //@8
            int u = e[0], v = e[1], w = e[2]; //@8
            if (inTree[u] != inTree[v] && w < bestW) { //@9
                bestW = w; //@10
                bestV = inTree[u] ? v : u; //@11
            }
        }
        if (bestV == -1) return -1; //@12,13
        inTree[bestV] = true; //@14
        total += bestW; //@15
    }
    return total; //@16
}`,
  easy: [
    [3, 'Start the growing tree with node 0 inside it.'],
    [9, 'A cut edge has exactly one endpoint in the tree and one outside (inTree[u] != inTree[v]).'],
    [14, 'Add the endpoint reached by the cheapest cut edge to the tree and accumulate its weight.'],
  ],
  quiz: [
    { at: 2, q: 'With {0} in the tree, which cut edge is picked first?', o: ['(0, 1) with weight 1', '(0, 2) with weight 4'], a: 0, why: '(0, 1) is the lightest edge crossing the cut from {0} to {1, 2, 3}.' },
    { at: 4, q: 'How many edges are in any spanning tree of n connected vertices?', o: ['n', 'n − 1', 'E − 1'], a: 1, why: 'A tree connecting n vertices without cycles always has exactly n − 1 edges.' },
  ],
  build: {
    in: () => [4, [[0, 1, 1], [0, 2, 4], [1, 2, 2], [1, 3, 5], [2, 3, 3]]],
    lines: [
      [3, 'Seed the MST with vertex 0.', 'Begins the cut with node 0 inside the tree.'],
      [5, 'Repeat n − 1 times to add the remaining vertices.', 'A spanning tree on n nodes has exactly n − 1 edges.'],
      [9, 'Keep only edges crossing the cut that beat bestW.', 'Applies the MST cut property.'],
      [11, 'Remember whichever endpoint is outside the tree.', 'Selects the new vertex to pull into the MST.'],
      [14, 'Mark bestV as included in the tree.', 'Expands the tree set so cycles cannot form.'],
    ],
    traps: [
      [3, 'inTree[0] = false;', 'inTree[0] = False', 'With no vertex in the tree, no edge crosses the cut and the algorithm returns −1.'],
      [9, 'if (inTree[u] == inTree[v] && w < bestW)', 'if inTree[u] == inTree[v] and w < bestW:', 'Checking `==` ignores cut edges and never grows the tree.'],
    ],
  },
  want: '6',
  more: [
    [[5, [[0, 1, 2], [0, 3, 6], [1, 2, 3], [1, 3, 8], [1, 4, 5], [2, 4, 7]]], '16'],
    [[3, [[0, 1, 5], [1, 2, 2], [0, 2, 4]]], '6'],
    [[3, [[0, 1, 3]]], '-1'],
  ],
  run(t) {
    const n = 4;
    const nodes = ['0', '1', '2', '3'];
    const raw = [[0, 1, 1], [0, 2, 4], [1, 2, 2], [1, 3, 5], [2, 3, 3]];
    const edges = raw.map(([u, v, w]) => [u, v, String(w)]);
    const inTree = [true, false, false, false];
    const ehi = {};
    let total = 0;
    const hiOf = () => Object.fromEntries(inTree.map((v, i) => [i, v ? 'ok' : '']));
    t('Seed tree with node 0', 'Cut separates {0} from {1, 2, 3}. We need n − 1 = 3 cheapest cut edges.', 3,
      graph('MST cut', nodes, edges, { hi: hiOf(), ehi }), arr('inTree', inTree.map((x) => (x ? 'T' : 'F'))), vars({ total }));
    for (let step = 1; step <= n - 1; step++) {
      let bestW = Infinity, bestV = -1, bestIdx = -1;
      raw.forEach(([u, v, w], idx) => {
        if (inTree[u] !== inTree[v] && w < bestW) {
          bestW = w;
          bestV = inTree[u] ? v : u;
          bestIdx = idx;
        }
      });
      inTree[bestV] = true;
      total += bestW;
      ehi[bestIdx] = 'ok';
      const [bu, bv] = raw[bestIdx];
      t(`Pick edge (${bu}, ${bv}) weight ${bestW}`, `Cheapest edge crossing the cut adds node ${bestV}. Total weight = ${total}.`, 15,
        graph('MST cut', nodes, edges, { hi: { ...hiOf(), [bestV]: 'on' }, ehi: { ...ehi, [bestIdx]: 'on' } }),
        arr('inTree', inTree.map((x) => (x ? 'T' : 'F'))), vars({ total }));
    }
    t('MST complete', 'All 4 nodes are connected with 3 edges and minimum total weight 6.', 16,
      graph('MST cut', nodes, edges, { hi: hiOf(), ehi }), vars({ ans: total }));
  },
});

// ── a143. Prim's Algorithm ───────────────────────────────────────────────────
addExt({
  n: 'a143',
  slug: 'prims-algorithm',
  title: "Prim's Algorithm",
  topic: T,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/find-the-mst-weight',
  ask: "Compute the total weight of a connected undirected weighted graph's Minimum Spanning Tree using Prim's algorithm with a min-heap.",
  input: 'n = 5, edges = [[0, 1, 2], [0, 3, 6], [1, 2, 3], [1, 3, 8], [1, 4, 5], [2, 4, 7]]',
  idea: 'Grow one tree from node 0. Keep candidate edges (weight, node) in a min-heap so each pop picks the cheapest edge leading to an unvisited node in O(E log V).',
  time: 'O(E log V)',
  space: 'O(V + E)',
  code: `
def primMST(n, edges):
    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))
        adj[v].append((u, w))
    seen = [False] * n
    pq = [(0, 0)]
    total = 0
    while pq:
        w, u = heappop(pq)
        if seen[u]:
            continue
        seen[u] = True
        total += w
        for v, ew in adj[u]:
            if not seen[v]:
                heappush(pq, (ew, v))
    return total`,
  cpp: `
int primMST(int n, vector<vector<int>>& edges) { //@1
    vector<vector<pair<int, int>>> adj(n); //@2
    for (auto& e : edges) { //@3
        adj[e[0]].push_back({e[1], e[2]}); //@4
        adj[e[1]].push_back({e[0], e[2]}); //@5
    }
    vector<bool> seen(n, false); //@6
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq; //@7
    pq.push({0, 0}); //@7
    int total = 0; //@8
    while (!pq.empty()) { //@9
        auto [w, u] = pq.top(); pq.pop(); //@10
        if (seen[u]) continue; //@11,12
        seen[u] = true; //@13
        total += w; //@14
        for (auto [v, ew] : adj[u]) { //@15
            if (!seen[v]) pq.push({ew, v}); //@16,17
        }
    }
    return total; //@18
}`,
  cppTraps: [
    'auto [w, u] = st.back(); st.pop_back();',
    'if (!seen[u]) continue;',
  ],
  java: `
public int primMST(int n, int[][] edges) { //@1
    List<int[]>[] adj = new ArrayList[n]; //@2
    for (int i = 0; i < n; i++) adj[i] = new ArrayList<>(); //@2
    for (int[] e : edges) { //@3
        adj[e[0]].add(new int[]{e[1], e[2]}); //@4
        adj[e[1]].add(new int[]{e[0], e[2]}); //@5
    }
    boolean[] seen = new boolean[n]; //@6
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]); //@7
    pq.offer(new int[]{0, 0}); //@7
    int total = 0; //@8
    while (!pq.isEmpty()) { //@9
        int[] cur = pq.poll(); //@10
        int w = cur[0], u = cur[1]; //@10
        if (seen[u]) continue; //@11,12
        seen[u] = true; //@13
        total += w; //@14
        for (int[] nxt : adj[u]) { //@15
            if (!seen[nxt[0]]) pq.offer(new int[]{nxt[1], nxt[0]}); //@16,17
        }
    }
    return total; //@18
}`,
  easy: [
    [7, 'Push (0, 0) so the first node joins the tree with zero edge cost.'],
    [10, 'Always pop the lightest crossing edge available in the min-heap.'],
    [12, 'If u is already in the MST, skip this edge so we never form a cycle.'],
    [17, 'Push edges to every unvisited neighbor of u into the heap.'],
  ],
  quiz: [
    { at: 3, q: 'After adding node 0 and node 1, which edge is popped next?', o: ['(3, 2)', '(5, 4)', '(6, 3)'], a: 0, why: 'The heap holds (3, 2), (5, 4), (6, 3), and (8, 3); (3, 2) is smallest.' },
    { at: 5, q: 'Why do we check `if seen[u]: continue` right after popping?', o: ['A node may already have been added via a cheaper edge', 'To sort the graph edges'], a: 0, why: 'Multiple edges can push the same target vertex. Only the cheapest one is accepted.' },
  ],
  build: {
    in: () => [5, [[0, 1, 2], [0, 3, 6], [1, 2, 3], [1, 3, 8], [1, 4, 5], [2, 4, 7]]],
    lines: [
      [10, 'Pop the lightest (weight, node) edge from the min-heap.', 'Selects the cheapest candidate edge.'],
      [11, 'Ignore nodes that are already in the MST.', 'Prevents cycles and double-counting weight.'],
      [13, 'Mark u as included in the MST.', 'Adds u permanently to the growing tree.'],
      [16, 'Only consider neighbors not yet in the MST.', 'Avoids pushing internal tree edges.'],
      [17, 'Push (edge weight, neighbor) into the min-heap.', 'Offers new cut edges for future steps.'],
    ],
    traps: [
      [10, 'auto [w, u] = st.back(); st.pop_back();', 'w, u = pq.pop()', 'Popping from the end acts like a stack instead of a min-heap, picking heavier edges first.'],
      [11, 'if (!seen[u]) continue;', 'if not seen[u]:', 'Inverting the check skips node 0 right away and returns 0.'],
    ],
  },
  want: '16',
  more: [
    [[4, [[0, 1, 1], [0, 2, 4], [1, 2, 2], [1, 3, 5], [2, 3, 3]]], '6'],
    [[3, [[0, 1, 5], [1, 2, 2], [0, 2, 4]]], '6'],
    [[4, [[0, 1, 10], [0, 2, 1], [1, 2, 2], [1, 3, 3], [2, 3, 100]]], '6'],
  ],
  run(t) {
    const n = 5;
    const nodes = ['0', '1', '2', '3', '4'];
    const raw = [[0, 1, 2], [0, 3, 6], [1, 2, 3], [1, 3, 8], [1, 4, 5], [2, 4, 7]];
    const edges = raw.map(([u, v, w]) => [u, v, String(w)]);
    const adj = Array.from({ length: n }, () => []);
    raw.forEach(([u, v, w], idx) => {
      adj[u].push([v, w, idx]);
      adj[v].push([u, w, idx]);
    });
    const seen = Array(n).fill(false);
    const pq = [[0, 0, -1]];
    const ehi = {};
    let total = 0;
    const fmtPQ = () => [...pq].sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(([w, u]) => `(${w},${u})`);
    const hiOf = () => Object.fromEntries(seen.map((x, i) => [i, x ? 'ok' : '']));
    t("Start Prim's at node 0", 'Push (0, 0) into the min-heap. Total MST weight starts at 0.', 7,
      graph("Prim's MST", nodes, edges, { hi: { 0: 'on' }, ehi }), arr('pq', fmtPQ(), { wide: true }), vars({ total }));
    while (pq.length) {
      pq.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      const [w, u, ei] = pq.shift();
      if (seen[u]) {
        t(`Skip (${w}, ${u})`, `Node ${u} is already in the MST, so edge weight ${w} would form a cycle.`, 12,
          graph("Prim's MST", nodes, edges, { hi: hiOf(), ehi }), arr('pq', fmtPQ(), { wide: true }), vars({ total }));
        continue;
      }
      seen[u] = true;
      total += w;
      if (ei >= 0) ehi[ei] = 'ok';
      for (const [v, ew, idx] of adj[u]) {
        if (!seen[v]) pq.push([ew, v, idx]);
      }
      t(`Add node ${u} (+${w})`, `Popped (${w}, ${u}). Total = ${total}. Push edges to unvisited neighbors.`, 17,
        graph("Prim's MST", nodes, edges, { hi: { ...hiOf(), [u]: 'on' }, ehi: ei >= 0 ? { ...ehi, [ei]: 'on' } : ehi }),
        arr('pq', fmtPQ(), { wide: true }), vars({ total }));
    }
    t('MST finished', 'Heap is empty. MST edges sum to 2 + 3 + 5 + 6 = 16.', 18,
      graph("Prim's MST", nodes, edges, { hi: hiOf(), ehi }), vars({ ans: total }));
  },
});

// ── a144. Disjoint Set (Union by Rank) ───────────────────────────────────────
addExt({
  n: 'a144',
  slug: 'disjoint-set-union-by-rank',
  title: 'Disjoint Set (Union by Rank)',
  topic: T,
  diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/disjoint-set-',
  ask: 'Maintain n disjoint sets supporting ["U", u, v] (union by rank with path compression) and ["F", u, v] (check if u and v share a set). Return [answers, rank].',
  input: 'n = 5, ops = [["U",0,1], ["U",1,2], ["F",0,2], ["F",0,3], ["U",3,4], ["U",2,3], ["F",0,4]]',
  idea: 'Path compression flattens parent pointers during find(x). Union by rank attaches the shorter tree under the taller root, bumping rank only when two equal-rank trees merge, giving nearly O(1) amortized time.',
  time: 'O(α(n)) amortized',
  space: 'O(n)',
  code: `
def dsuByRank(n, ops):
    parent = list(range(n))
    rank = [0] * n
    def find(x):
        if parent[x] != x:
            parent[x] = find(parent[x])
        return parent[x]
    def union(x, y):
        rx, ry = find(x), find(y)
        if rx == ry:
            return
        if rank[rx] < rank[ry]:
            parent[rx] = ry
        elif rank[rx] > rank[ry]:
            parent[ry] = rx
        else:
            parent[ry] = rx
            rank[rx] += 1
    ans = []
    for op, u, v in ops:
        if op == "U":
            union(u, v)
        else:
            ans.append(find(u) == find(v))
    return [ans, rank]`,
  cpp: `
struct DSU {
    vector<int> parent, rank;
    DSU(int n) : parent(n), rank(n, 0) { //@2,3
        iota(parent.begin(), parent.end(), 0); //@2
    }
    int find(int x) { //@4
        if (parent[x] != x) //@5
            parent[x] = find(parent[x]); //@6
        return parent[x]; //@7
    }
    void unite(int x, int y) { //@8
        int rx = find(x), ry = find(y); //@9
        if (rx == ry) return; //@10,11
        if (rank[rx] < rank[ry]) parent[rx] = ry; //@12,13
        else if (rank[rx] > rank[ry]) parent[ry] = rx; //@14,15
        else { //@16
            parent[ry] = rx; //@17
            rank[rx]++; //@18
        }
    }
};
pair<vector<bool>, vector<int>> dsuByRank(int n, vector<tuple<string, int, int>>& ops) { //@1
    DSU dsu(n); //@2,3
    vector<bool> ans; //@19
    for (auto& [op, u, v] : ops) { //@20
        if (op == "U") dsu.unite(u, v); //@21,22
        else ans.push_back(dsu.find(u) == dsu.find(v)); //@23,24
    }
    return {ans, dsu.rank}; //@25
}`,
  cppTraps: [
    'rank[ry]++;',
    'ans.push_back(dsu.parent[u] == dsu.parent[v]);',
  ],
  java: `
public Object[] dsuByRank(int n, Object[][] ops) { //@1
    int[] parent = new int[n]; //@2
    int[] rank = new int[n]; //@3
    for (int i = 0; i < n; i++) parent[i] = i; //@2
    List<Boolean> ans = new ArrayList<>(); //@19
    for (Object[] op : ops) { //@20
        String kind = (String) op[0]; //@20
        int u = (int) op[1], v = (int) op[2]; //@20
        if (kind.equals("U")) union(u, v, parent, rank); //@21,22
        else ans.add(find(u, parent) == find(v, parent)); //@23,24
    }
    return new Object[]{ans, rank}; //@25
}
int find(int x, int[] parent) { //@4
    if (parent[x] != x) //@5
        parent[x] = find(parent[x], parent); //@6
    return parent[x]; //@7
}
void union(int x, int y, int[] parent, int[] rank) { //@8
    int rx = find(x, parent), ry = find(y, parent); //@9
    if (rx == ry) return; //@10,11
    if (rank[rx] < rank[ry]) parent[rx] = ry; //@12,13
    else if (rank[rx] > rank[ry]) parent[ry] = rx; //@14,15
    else { //@16
        parent[ry] = rx; //@17
        rank[rx]++; //@18
    }
}`,
  easy: [
    [6, 'Path compression rewires each visited node straight to its root so future finds are fast.'],
    [13, 'Always attach the smaller-rank root under the larger-rank root to keep the tree shallow.'],
    [18, 'Rank increases by 1 only when two trees of the same rank merge.'],
    [24, 'Two nodes belong to the same component if and only if find(u) == find(v).'],
  ],
  quiz: [
    { at: 2, q: 'After U(0,1) and U(1,2), what is rank[0]?', o: ['1', '2', '3'], a: 0, why: 'U(0,1) merges two rank-0 trees, setting rank[0] = 1. U(1,2) attaches rank-0 node 2 under rank-1 root 0, so rank stays 1.' },
    { at: 5, q: 'When does union by rank increase a root’s rank?', o: ['On every union', 'Only when both roots have equal rank'], a: 1, why: 'Attaching a strictly shorter tree under a taller one never increases the taller tree’s height.' },
  ],
  build: {
    in: () => [5, [['U', 0, 1], ['U', 1, 2], ['F', 0, 2], ['F', 0, 3], ['U', 3, 4], ['U', 2, 3], ['F', 0, 4]]],
    lines: [
      [5, 'Stop recursing once x is its own root.', 'Base check for recursive find.'],
      [6, 'Compress the path by storing the root directly in parent[x].', 'Flattens the tree during find.'],
      [12, 'Compare the ranks of the two roots.', 'Decides which tree attaches under which.'],
      [18, 'Bump the surviving root’s rank on a tie.', 'Updates height bound after merging equal-rank trees.'],
      [24, 'Compare roots using find(u) == find(v).', 'Answers connectivity queries accurately.'],
    ],
    traps: [
      [18, 'rank[ry]++;', 'rank[rx] += 0; rank[ry] += 1', 'Incrementing ry’s rank updates the attached child instead of the new root rx.'],
      [24, 'ans.push_back(dsu.parent[u] == dsu.parent[v]);', 'ans.append(parent[u] == parent[v])', 'Checking raw parent pointers fails before path compression catches up (e.g. F(0,4)).'],
    ],
  },
  want: '[[True, False, True], [2, 0, 0, 1, 0]]',
  more: [
    [[4, [['U', 0, 1], ['U', 2, 3], ['F', 1, 3], ['U', 1, 2], ['F', 0, 3]]], '[[False, True], [2, 0, 1, 0]]'],
    [[3, [['F', 0, 1], ['U', 0, 2], ['F', 0, 2]]], '[[False, True], [1, 0, 0]]'],
  ],
  run(t) {
    const n = 5;
    const nodes = ['0', '1', '2', '3', '4'];
    const parent = [0, 1, 2, 3, 4];
    const rank = [0, 0, 0, 0, 0];
    const ans = [];
    const edgesOf = () => parent.map((p, i) => (p === i ? null : [i, p, ''])).filter(Boolean);
    const find = (x) => {
      if (parent[x] !== x) parent[x] = find(parent[x]);
      return parent[x];
    };
    t('Initial forest', 'Each of the 5 nodes is its own root with rank 0.', 3,
      graph('DSU forest', nodes, edgesOf(), { directed: true }),
      arr('parent', parent), arr('rank', rank));
    const ops = [['U', 0, 1], ['U', 1, 2], ['F', 0, 2], ['F', 0, 3], ['U', 3, 4], ['U', 2, 3], ['F', 0, 4]];
    for (const [op, u, v] of ops) {
      if (op === 'U') {
        const rx = find(u), ry = find(v);
        if (rx !== ry) {
          if (rank[rx] < rank[ry]) parent[rx] = ry;
          else if (rank[rx] > rank[ry]) parent[ry] = rx;
          else { parent[ry] = rx; rank[rx]++; }
        }
        t(`Union(${u}, ${v})`, `Roots ${rx} and ${ry} merged by rank. Ranks are [${rank.join(', ')}].`, 18,
          graph('DSU forest', nodes, edgesOf(), { directed: true, hi: { [rx]: 'ok', [ry]: 'on' } }),
          arr('parent', parent), arr('rank', rank));
      } else {
        const same = find(u) === find(v);
        ans.push(same);
        t(`Find(${u}, ${v}) → ${same ? 'True' : 'False'}`, `Path compression ensures parent points straight to root: ${same ? 'same set' : 'different sets'}.`, 24,
          graph('DSU forest', nodes, edgesOf(), { directed: true, hi: { [u]: same ? 'ok' : 'on', [v]: same ? 'ok' : 'on' } }),
          arr('parent', parent), arr('ans', ans.map((x) => (x ? 'T' : 'F'))));
      }
    }
  },
});

// ── a145. Disjoint Set (Union by Size) ───────────────────────────────────────
addExt({
  n: 'a145',
  slug: 'disjoint-set-union-by-size',
  title: 'Disjoint Set (Union by Size)',
  topic: T,
  diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/disjoint-set-',
  ask: 'Maintain n disjoint sets supporting ["U", u, v] (union by size with path compression) and ["F", u, v] (same component check). Return [answers, size].',
  input: 'n = 5, ops = [["U",0,1], ["U",1,2], ["F",0,2], ["U",3,4], ["F",2,4], ["U",2,3], ["F",0,4]]',
  idea: 'Track the number of nodes in each root’s component. Always attach the smaller component under the larger root and add the smaller size onto the larger root.',
  time: 'O(α(n)) amortized',
  space: 'O(n)',
  code: `
def dsuBySize(n, ops):
    parent = list(range(n))
    size = [1] * n
    def find(x):
        if parent[x] != x:
            parent[x] = find(parent[x])
        return parent[x]
    def union(x, y):
        rx, ry = find(x), find(y)
        if rx == ry:
            return
        if size[rx] < size[ry]:
            parent[rx] = ry
            size[ry] += size[rx]
        else:
            parent[ry] = rx
            size[rx] += size[ry]
    ans = []
    for op, u, v in ops:
        if op == "U":
            union(u, v)
        else:
            ans.append(find(u) == find(v))
    return [ans, size]`,
  cpp: `
struct DSU {
    vector<int> parent, size;
    DSU(int n) : parent(n), size(n, 1) { //@2,3
        iota(parent.begin(), parent.end(), 0); //@2
    }
    int find(int x) { //@4
        if (parent[x] != x) //@5
            parent[x] = find(parent[x]); //@6
        return parent[x]; //@7
    }
    void unite(int x, int y) { //@8
        int rx = find(x), ry = find(y); //@9
        if (rx == ry) return; //@10,11
        if (size[rx] < size[ry]) { //@12
            parent[rx] = ry; //@13
            size[ry] += size[rx]; //@14
        } else { //@15
            parent[ry] = rx; //@16
            size[rx] += size[ry]; //@17
        }
    }
};
pair<vector<bool>, vector<int>> dsuBySize(int n, vector<tuple<string, int, int>>& ops) { //@1
    DSU dsu(n); //@2,3
    vector<bool> ans; //@18
    for (auto& [op, u, v] : ops) { //@19
        if (op == "U") dsu.unite(u, v); //@20,21
        else ans.push_back(dsu.find(u) == dsu.find(v)); //@22,23
    }
    return {ans, dsu.size}; //@24
}`,
  cppTraps: [
    'size[rx] += 1;',
    'ans.push_back(dsu.parent[u] == dsu.parent[v]);',
  ],
  java: `
public Object[] dsuBySize(int n, Object[][] ops) { //@1
    int[] parent = new int[n]; //@2
    int[] size = new int[n]; //@3
    for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; } //@2,3
    List<Boolean> ans = new ArrayList<>(); //@18
    for (Object[] op : ops) { //@19
        String kind = (String) op[0]; //@19
        int u = (int) op[1], v = (int) op[2]; //@19
        if (kind.equals("U")) union(u, v, parent, size); //@20,21
        else ans.add(find(u, parent) == find(v, parent)); //@22,23
    }
    return new Object[]{ans, size}; //@24
}
int find(int x, int[] parent) { //@4
    if (parent[x] != x) //@5
        parent[x] = find(parent[x], parent); //@6
    return parent[x]; //@7
}
void union(int x, int y, int[] parent, int[] size) { //@8
    int rx = find(x, parent), ry = find(y, parent); //@9
    if (rx == ry) return; //@10,11
    if (size[rx] < size[ry]) { //@12
        parent[rx] = ry; //@13
        size[ry] += size[rx]; //@14
    } else { //@15
        parent[ry] = rx; //@16
        size[rx] += size[ry]; //@17
    }
}`,
  easy: [
    [3, 'Every singleton component starts with size 1.'],
    [12, 'Attach the smaller tree underneath the larger root so the depth stays logarithmic.'],
    [17, 'Add the entire size of the absorbed tree to the winning root.'],
    [23, 'Use find(u) == find(v) so path compression resolves deep chains.'],
  ],
  quiz: [
    { at: 3, q: 'After U(0,1) and U(1,2), what is size[0]?', o: ['2', '3', '4'], a: 1, why: 'Component {0, 1, 2} has 3 nodes, stored at root 0.' },
    { at: 6, q: 'Why does union by size beat always attaching y under x?', o: ['It keeps tree height O(log n) even before path compression', 'It avoids needing a parent array'], a: 0, why: 'When a node’s depth increases, its component size at least doubles, capping height at log2(n).' },
  ],
  build: {
    in: () => [5, [['U', 0, 1], ['U', 1, 2], ['F', 0, 2], ['U', 3, 4], ['F', 2, 4], ['U', 2, 3], ['F', 0, 4]]],
    lines: [
      [5, 'Stop recursing when x is its own root.', 'Terminates recursive find at the representative.'],
      [6, 'Store the root directly in parent[x].', 'Path compression flattens future lookups.'],
      [12, 'Check which component is smaller.', 'Ensures the smaller tree moves under the larger.'],
      [17, 'Add the absorbed component’s full size to rx.', 'Maintains exact component size on every union.'],
      [23, 'Compare component roots with find(u) == find(v).', 'Answers connectivity queries accurately.'],
    ],
    traps: [
      [17, 'size[rx] += 1;', 'size[rx] += 1', 'Adding 1 instead of size[ry] undercounts whenever a multi-node component is merged.'],
      [23, 'ans.push_back(dsu.parent[u] == dsu.parent[v]);', 'ans.append(parent[u] == parent[v])', 'Comparing raw parent pointers fails before path compression updates them (e.g. F(0,4)).'],
    ],
  },
  want: '[[True, False, True], [5, 1, 1, 2, 1]]',
  more: [
    [[4, [['U', 0, 1], ['U', 2, 3], ['F', 1, 3], ['U', 1, 2], ['F', 0, 3]]], '[[False, True], [4, 1, 2, 1]]'],
    [[3, [['F', 0, 1], ['U', 0, 2], ['F', 0, 2]]], '[[False, True], [2, 1, 1]]'],
  ],
  run(t) {
    const nodes = ['0', '1', '2', '3', '4'];
    const parent = [0, 1, 2, 3, 4];
    const size = [1, 1, 1, 1, 1];
    const ans = [];
    const edgesOf = () => parent.map((p, i) => (p === i ? null : [i, p, ''])).filter(Boolean);
    const find = (x) => {
      if (parent[x] !== x) parent[x] = find(parent[x]);
      return parent[x];
    };
    t('Initial sets', 'Each node starts as its own component with size 1.', 3,
      graph('DSU forest', nodes, edgesOf(), { directed: true }),
      arr('parent', parent), arr('size', size));
    const ops = [['U', 0, 1], ['U', 1, 2], ['F', 0, 2], ['U', 3, 4], ['F', 2, 4], ['U', 2, 3], ['F', 0, 4]];
    for (const [op, u, v] of ops) {
      if (op === 'U') {
        const rx = find(u), ry = find(v);
        if (rx !== ry) {
          if (size[rx] < size[ry]) { parent[rx] = ry; size[ry] += size[rx]; }
          else { parent[ry] = rx; size[rx] += size[ry]; }
        }
        t(`Union(${u}, ${v})`, `Merged components of ${rx} and ${ry}. Updated sizes: [${size.join(', ')}].`, 17,
          graph('DSU forest', nodes, edgesOf(), { directed: true, hi: { [rx]: 'ok', [ry]: 'on' } }),
          arr('parent', parent), arr('size', size));
      } else {
        const same = find(u) === find(v);
        ans.push(same);
        t(`Find(${u}, ${v}) → ${same ? 'True' : 'False'}`, `Path compression links visited nodes to their root: ${same ? 'connected' : 'separate'}.`, 23,
          graph('DSU forest', nodes, edgesOf(), { directed: true, hi: { [u]: same ? 'ok' : 'on', [v]: same ? 'ok' : 'on' } }),
          arr('parent', parent), arr('ans', ans.map((x) => (x ? 'T' : 'F'))));
      }
    }
  },
});

// ── a146. Kruskal's Algorithm ────────────────────────────────────────────────
addExt({
  n: 'a146',
  slug: 'kruskals-algorithm',
  title: "Kruskal's Algorithm",
  topic: T,
  diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/find-the-mst-weight',
  ask: "Find the total weight of a graph's Minimum Spanning Tree using Kruskal's algorithm (sort edges by weight and merge components with Disjoint Set). Return −1 if disconnected.",
  input: 'n = 5, edges = [[0, 1, 2], [0, 3, 6], [1, 2, 3], [1, 3, 8], [1, 4, 5], [2, 4, 7]]',
  idea: 'Sort every edge by ascending weight. Scan them in order and accept an edge whenever its endpoints lie in different DSU components (otherwise it would close a cycle).',
  time: 'O(E log E)',
  space: 'O(V)',
  code: `
def kruskalMST(n, edges):
    parent = list(range(n))
    def find(x):
        if parent[x] != x:
            parent[x] = find(parent[x])
        return parent[x]
    total = 0
    picked = 0
    for u, v, w in sorted(edges, key=lambda e: e[2]):
        ru, rv = find(u), find(v)
        if ru != rv:
            parent[rv] = ru
            total += w
            picked += 1
            if picked == n - 1:
                break
    return total if picked == n - 1 else -1`,
  cpp: `
int kruskalMST(int n, vector<vector<int>>& edges) { //@1
    vector<int> parent(n); //@2
    iota(parent.begin(), parent.end(), 0); //@2
    function<int(int)> find = [&](int x) { //@3
        if (parent[x] != x) parent[x] = find(parent[x]); //@4,5
        return parent[x]; //@6
    };
    int total = 0, picked = 0; //@7,8
    sort(edges.begin(), edges.end(), [](auto& a, auto& b) { return a[2] < b[2]; }); //@9
    for (auto& e : edges) { //@9
        int ru = find(e[0]), rv = find(e[1]); //@10
        if (ru != rv) { //@11
            parent[rv] = ru; //@12
            total += e[2]; //@13
            picked++; //@14
            if (picked == n - 1) break; //@15,16
        }
    }
    return picked == n - 1 ? total : -1; //@17
}`,
  cppTraps: [
    'sort(edges.begin(), edges.end(), [](auto& a, auto& b) { return a[2] > b[2]; });',
    'if (ru == rv) {',
  ],
  java: `
public int kruskalMST(int n, int[][] edges) { //@1
    int[] parent = new int[n]; //@2
    for (int i = 0; i < n; i++) parent[i] = i; //@2
    Arrays.sort(edges, (a, b) -> a[2] - b[2]); //@9
    int total = 0, picked = 0; //@7,8
    for (int[] e : edges) { //@9
        int ru = find(e[0], parent), rv = find(e[1], parent); //@10
        if (ru != rv) { //@11
            parent[rv] = ru; //@12
            total += e[2]; //@13
            picked++; //@14
            if (picked == n - 1) break; //@15,16
        }
    }
    return picked == n - 1 ? total : -1; //@17
}
int find(int x, int[] parent) { //@3
    if (parent[x] != x) parent[x] = find(parent[x], parent); //@4,5
    return parent[x]; //@6
}`,
  easy: [
    [9, 'Sort all edges from lightest to heaviest so greedy selection works.'],
    [11, 'If find(u) == find(v), both ends are already connected, so adding the edge makes a cycle.'],
    [12, 'Merge the two components and keep the edge weight in total.'],
    [16, 'Stop as soon as n − 1 edges are accepted — the MST is already complete.'],
  ],
  quiz: [
    { at: 2, q: 'What order does Kruskal inspect the edges in?', o: ['Sorted ascending by weight', 'DFS discovery order from 0'], a: 0, why: 'Kruskal processes edges globally from smallest weight to largest.' },
    { at: 5, q: 'Why does Kruskal stop after accepting n − 1 edges?', o: ['Any further edge would create a cycle', 'Only n − 1 edges exist'], a: 0, why: 'Once all n nodes share one component, every remaining edge connects two already-joined nodes.' },
  ],
  build: {
    in: () => [5, [[0, 1, 2], [0, 3, 6], [1, 2, 3], [1, 3, 8], [1, 4, 5], [2, 4, 7]]],
    lines: [
      [5, 'Compress parent pointers inside find(x).', 'Keeps DSU cycle checks nearly O(1).'],
      [9, 'Iterate through edges sorted by ascending weight.', 'Greedy ordering picks cheapest safe edges first.'],
      [11, 'Accept the edge only if its endpoints are in different sets.', 'Rejects cycle-forming edges.'],
      [12, 'Unite the two components after accepting the edge.', 'Updates connectivity for later edges.'],
    ],
    traps: [
      [9, 'sort(edges.begin(), edges.end(), [](auto& a, auto& b) { return a[2] > b[2]; });', 'for u, v, w in sorted(edges, key=lambda e: -e[2]):', 'Sorting descending builds a maximum spanning tree instead of a minimum one.'],
      [11, 'if (ru == rv) {', 'if ru == rv:', 'Checking `==` only accepts edges inside the same component, forming zero unions.'],
    ],
  },
  want: '16',
  more: [
    [[4, [[0, 1, 1], [0, 2, 4], [1, 2, 2], [1, 3, 5], [2, 3, 3]]], '6'],
    [[3, [[0, 1, 5], [1, 2, 2], [0, 2, 4]]], '6'],
    [[4, [[0, 1, 3], [2, 3, 4]]], '-1'],
  ],
  run(t) {
    const n = 5;
    const nodes = ['0', '1', '2', '3', '4'];
    const raw = [[0, 1, 2], [0, 3, 6], [1, 2, 3], [1, 3, 8], [1, 4, 5], [2, 4, 7]];
    const sortedEdges = [...raw].sort((a, b) => a[2] - b[2]);
    const edges = sortedEdges.map(([u, v, w]) => [u, v, String(w)]);
    const parent = [0, 1, 2, 3, 4];
    const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
    const ehi = {};
    let total = 0, picked = 0;
    t('Sort edges by weight', 'Sorted order: (0,1,2), (1,2,3), (1,4,5), (0,3,6), (2,4,7), (1,3,8).', 9,
      graph("Kruskal's MST", nodes, edges, { ehi }), arr('parent', parent), vars({ total, picked }));
    for (let i = 0; i < sortedEdges.length; i++) {
      const [u, v, w] = sortedEdges[i];
      const ru = find(u), rv = find(v);
      if (ru !== rv) {
        parent[rv] = ru;
        total += w;
        picked++;
        ehi[i] = 'ok';
        t(`Take (${u}, ${v}) weight ${w}`, `Roots ${ru} ≠ ${rv}: merge sets. Total = ${total}, picked = ${picked}/${n - 1}.`, 12,
          graph("Kruskal's MST", nodes, edges, { hi: { [u]: 'ok', [v]: 'ok' }, ehi: { ...ehi, [i]: 'on' } }),
          arr('parent', parent), vars({ total, picked }));
        if (picked === n - 1) break;
      } else {
        t(`Skip (${u}, ${v}) weight ${w}`, `Both endpoints share root ${ru}, so this edge would form a cycle.`, 11,
          graph("Kruskal's MST", nodes, edges, { ehi }), arr('parent', parent), vars({ total, picked }));
      }
    }
    t('MST complete', 'Picked n − 1 = 4 edges with total weight 16.', 17,
      graph("Kruskal's MST", nodes, edges, { hi: { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'ok', 4: 'ok' }, ehi }),
      vars({ ans: total }));
  },
});

// ── a147. Articulation Point ─────────────────────────────────────────────────
addExt({
  n: 'a147',
  slug: 'articulation-point',
  title: 'Articulation Point',
  topic: T,
  diff: 'Hard',
  url: 'https://takeuforward.org/practice/dsa/articulation-point-in-graph',
  ask: 'Given an undirected graph with n nodes, return all articulation points (cut vertices whose removal increases the number of connected components) in sorted order, or [-1] if none exist.',
  input: 'n = 5, edges = [[0, 1], [1, 2], [2, 0], [1, 3], [3, 4]]',
  idea: 'Run Tarjan DFS tracking discovery time tin[u] and lowest reachable time low[u]. A non-root u is an articulation point if some DFS child v has low[v] >= tin[u]. A DFS root is one if it has more than 1 DFS tree child.',
  time: 'O(V + E)',
  space: 'O(V + E)',
  code: `
def articulationPoints(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    tin = [-1] * n
    low = [-1] * n
    mark = [False] * n
    timer = [0]
    def dfs(u, p):
        tin[u] = low[u] = timer[0]
        timer[0] += 1
        child = 0
        for v in adj[u]:
            if v == p:
                continue
            if tin[v] == -1:
                dfs(v, u)
                low[u] = min(low[u], low[v])
                if low[v] >= tin[u] and p != -1:
                    mark[u] = True
                child += 1
            else:
                low[u] = min(low[u], tin[v])
        if p == -1 and child > 1:
            mark[u] = True
    for i in range(n):
        if tin[i] == -1:
            dfs(i, -1)
    res = [i for i in range(n) if mark[i]]
    return res if res else [-1]`,
  cpp: `
vector<int> articulationPoints(int n, vector<vector<int>>& edges) { //@1
    vector<vector<int>> adj(n); //@2
    for (auto& e : edges) { //@3
        adj[e[0]].push_back(e[1]); //@4
        adj[e[1]].push_back(e[0]); //@5
    }
    vector<int> tin(n, -1), low(n, -1); //@6,7
    vector<bool> mark(n, false); //@8
    int timer = 0; //@9
    function<void(int, int)> dfs = [&](int u, int p) { //@10
        tin[u] = low[u] = timer++; //@11,12
        int child = 0; //@13
        for (int v : adj[u]) { //@14
            if (v == p) continue; //@15,16
            if (tin[v] == -1) { //@17
                dfs(v, u); //@18
                low[u] = min(low[u], low[v]); //@19
                if (low[v] >= tin[u] && p != -1) mark[u] = true; //@20,21
                child++; //@22
            } else { //@23
                low[u] = min(low[u], tin[v]); //@24
            }
        }
        if (p == -1 && child > 1) mark[u] = true; //@25,26
    };
    for (int i = 0; i < n; i++) //@27
        if (tin[i] == -1) dfs(i, -1); //@28,29
    vector<int> res; //@30
    for (int i = 0; i < n; i++) if (mark[i]) res.push_back(i); //@30
    return res.empty() ? vector<int>{-1} : res; //@31
}`,
  cppTraps: [
    'if (low[v] > tin[u] && p != -1) mark[u] = true;',
    'if (p == -1 && child > 0) mark[u] = true;',
  ],
  java: `
public int[] articulationPoints(int n, int[][] edges) { //@1
    List<Integer>[] adj = new ArrayList[n]; //@2
    for (int i = 0; i < n; i++) adj[i] = new ArrayList<>(); //@2
    for (int[] e : edges) { //@3
        adj[e[0]].add(e[1]); //@4
        adj[e[1]].add(e[0]); //@5
    }
    int[] tin = new int[n], low = new int[n], timer = {0}; //@6,7,9
    Arrays.fill(tin, -1); Arrays.fill(low, -1); //@6,7
    boolean[] mark = new boolean[n]; //@8
    for (int i = 0; i < n; i++) //@27
        if (tin[i] == -1) dfs(i, -1, adj, tin, low, mark, timer); //@28,29
    List<Integer> res = new ArrayList<>(); //@30
    for (int i = 0; i < n; i++) if (mark[i]) res.add(i); //@30
    if (res.isEmpty()) return new int[]{-1}; //@31
    return res.stream().mapToInt(Integer::intValue).toArray(); //@31
}
void dfs(int u, int p, List<Integer>[] adj, int[] tin, int[] low, boolean[] mark, int[] timer) { //@10
    tin[u] = low[u] = timer[0]++; //@11,12
    int child = 0; //@13
    for (int v : adj[u]) { //@14
        if (v == p) continue; //@15,16
        if (tin[v] == -1) { //@17
            dfs(v, u, adj, tin, low, mark, timer); //@18
            low[u] = Math.min(low[u], low[v]); //@19
            if (low[v] >= tin[u] && p != -1) mark[u] = true; //@20,21
            child++; //@22
        } else { //@23
            low[u] = Math.min(low[u], tin[v]); //@24
        }
    }
    if (p == -1 && child > 1) mark[u] = true; //@25,26
}`,
  easy: [
    [11, 'tin[u] records when u is first visited; low[u] records the earliest tin reachable from u’s subtree.'],
    [20, 'If child v cannot reach strictly above u (low[v] >= tin[u]), removing u disconnects v’s subtree.'],
    [24, 'For a back edge, compare against tin[v] (not low[v]) because we cannot climb past an ancestor via a removed vertex.'],
    [25, 'The DFS root is a cut vertex only when it has 2 or more separate DFS tree children.'],
  ],
  quiz: [
    { at: 3, q: 'Why does the back edge 2 → 0 give low[2] = 0?', o: ['Because tin[0] is 0', 'Because 2 is a leaf'], a: 0, why: 'Node 2 can jump directly up to ancestor 0, whose discovery time is 0.' },
    { at: 5, q: 'Why is the condition `low[v] >= tin[u]` instead of `>`?', o: ['If v can only climb back to u itself, removing u still traps v', 'Both conditions are identical'], a: 0, why: 'Strict `>` is the bridge condition; for a cut vertex, reaching u itself is not enough to bypass u.' },
  ],
  build: {
    in: () => [5, [[0, 1], [1, 2], [2, 0], [1, 3], [3, 4]]],
    lines: [
      [17, 'Recurse into unvisited tree children.', 'Distinguishes tree edges from back edges.'],
      [20, 'Mark non-root u when low[v] >= tin[u].', 'Articulation-point condition for non-roots.'],
      [24, 'Update low[u] with tin[v] on back edges.', 'Records the ancestor reachable from u.'],
      [25, 'Mark DFS root only if it has more than 1 child.', 'Root articulation-point rule.'],
    ],
    traps: [
      [20, 'if (low[v] > tin[u] and p != -1)', 'if low[v] > tin[u] and p != -1:', 'Using strict `>` (the bridge rule) misses cut vertices where a cycle returns right to u itself.'],
      [25, 'if (p == -1 && child > 1) mark[u] = true;', 'if p == -1 and child > 0:', 'Using `> 0` falsely flags any root with a single child as an articulation point.'],
    ],
  },
  want: '[1, 3]',
  more: [
    [[4, [[0, 1], [1, 2], [2, 3], [3, 1]]], '[1]'],
    [[3, [[0, 1], [1, 2], [2, 0]]], '[-1]'],
    [[4, [[0, 1], [1, 2], [2, 3]]], '[1, 2]'],
  ],
  run(t) {
    const nodes = ['0', '1', '2', '3', '4'];
    const edges = [[0, 1, 'tree'], [1, 2, 'tree'], [2, 0, 'back'], [1, 3, 'tree'], [3, 4, 'tree']];
    const tin = [0, -1, -1, -1, -1];
    const low = [0, -1, -1, -1, -1];
    const fmt = (a) => a.map((x) => (x < 0 ? '-' : String(x)));
    t('Start DFS at 0', 'Set tin[0] = low[0] = 0. Edges are labeled as tree or back edges during DFS.', 11,
      graph('graph', nodes, [[0, 1, ''], [1, 2, ''], [2, 0, ''], [1, 3, ''], [3, 4, '']], { hi: { 0: 'on' } }),
      arr('tin', fmt(tin)), arr('low', fmt(low)));
    tin[1] = low[1] = 1; tin[2] = low[2] = 2;
    t('Visit 1 then 2', 'Tree edges 0→1→2 set tin/low to (1,1) and (2,2).', 18,
      graph('graph', nodes, [[0, 1, 'tree'], [1, 2, 'tree'], [2, 0, ''], [1, 3, ''], [3, 4, '']], { hi: { 0: 'ok', 1: 'on', 2: 'on' }, ehi: { 0: 'on', 1: 'on' } }),
      arr('tin', fmt(tin)), arr('low', fmt(low)));
    low[2] = 0; low[1] = 0;
    t('Back edge 2 → 0', '2 reaches ancestor 0 (tin = 0), so low[2] = 0 propagates up to low[1] = 0.', 24,
      graph('graph', nodes, [[0, 1, 'tree'], [1, 2, 'tree'], [2, 0, 'back'], [1, 3, ''], [3, 4, '']], { hi: { 0: 'ok', 1: 'on', 2: 'on' }, ehi: { 2: 'on' } }),
      arr('tin', fmt(tin)), arr('low', fmt(low)));
    tin[3] = low[3] = 3; tin[4] = low[4] = 4;
    t('Explore 1 → 3 → 4', 'No back edge leaves {3, 4}. low[4] = 4 >= tin[3] = 3, so mark 3!', 20,
      graph('graph', nodes, edges, { hi: { 0: 'ok', 2: 'ok', 3: 'on', 4: 'on' }, ehi: { 3: 'on', 4: 'on' } }),
      arr('tin', fmt(tin)), arr('low', fmt(low)), vars({ marked: '[3]' }));
    t('Back at 1 (child 3)', 'low[3] = 3 >= tin[1] = 1, so mark 1! Root 0 has only 1 DFS child, so 0 is not marked.', 25,
      graph('graph', nodes, edges, { hi: { 1: 'on', 3: 'on', 0: 'ok', 2: 'ok', 4: 'ok' }, ehi: { 3: 'ok', 4: 'ok' } }),
      arr('tin', fmt(tin)), arr('low', fmt(low)), vars({ ans: '[1, 3]' }));
  },
});

// ── a148. Kosaraju's Algorithm ───────────────────────────────────────────────
addExt({
  n: 'a148',
  slug: 'kosarajus-algorithm',
  title: "Kosaraju's Algorithm",
  topic: T,
  diff: 'Medium',
  url: "https://takeuforward.org/practice/dsa/kosaraju's-algorithm",
  ask: "Given a directed graph with n nodes, count the number of Strongly Connected Components (SCCs) using Kosaraju's two-pass DFS algorithm.",
  input: 'n = 5, edges = [[0, 1], [1, 2], [2, 0], [1, 3], [3, 4]]',
  idea: 'Pass 1 runs DFS on the original graph and records vertices in finishing order. Pass 2 reverses every edge and runs DFS in reverse finishing order; each DFS call visits exactly one SCC.',
  time: 'O(V + E)',
  space: 'O(V + E)',
  code: `
def kosaraju(n, edges):
    adj = [[] for _ in range(n)]
    rev = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        rev[v].append(u)
    seen = [False] * n
    order = []
    def dfs1(u):
        seen[u] = True
        for v in adj[u]:
            if not seen[v]:
                dfs1(v)
        order.append(u)
    def dfs2(u):
        seen[u] = True
        for v in rev[u]:
            if not seen[v]:
                dfs2(v)
    for i in range(n):
        if not seen[i]:
            dfs1(i)
    seen = [False] * n
    count = 0
    for u in reversed(order):
        if not seen[u]:
            count += 1
            dfs2(u)
    return count`,
  cpp: `
int kosaraju(int n, vector<vector<int>>& edges) { //@1
    vector<vector<int>> adj(n), rev(n); //@2,3
    for (auto& e : edges) { //@4
        adj[e[0]].push_back(e[1]); //@5
        rev[e[1]].push_back(e[0]); //@6
    }
    vector<bool> seen(n, false); //@7
    vector<int> order; //@8
    function<void(int)> dfs1 = [&](int u) { //@9
        seen[u] = true; //@10
        for (int v : adj[u]) //@11
            if (!seen[v]) dfs1(v); //@12,13
        order.push_back(u); //@14
    };
    function<void(int)> dfs2 = [&](int u) { //@15
        seen[u] = true; //@16
        for (int v : rev[u]) //@17
            if (!seen[v]) dfs2(v); //@18,19
    };
    for (int i = 0; i < n; i++) //@20
        if (!seen[i]) dfs1(i); //@21,22
    seen.assign(n, false); //@23
    int count = 0; //@24
    for (int i = n - 1; i >= 0; i--) { //@25
        int u = order[i]; //@25
        if (!seen[u]) { //@26
            count++; //@27
            dfs2(u); //@28
        }
    }
    return count; //@29
}`,
  cppTraps: [
    'rev[e[0]].push_back(e[1]);',
    'for (int i = 0; i < n; i++) {',
  ],
  java: `
public int kosaraju(int n, int[][] edges) { //@1
    List<Integer>[] adj = new ArrayList[n]; //@2
    List<Integer>[] rev = new ArrayList[n]; //@3
    for (int i = 0; i < n; i++) { adj[i] = new ArrayList<>(); rev[i] = new ArrayList<>(); } //@2,3
    for (int[] e : edges) { //@4
        adj[e[0]].add(e[1]); //@5
        rev[e[1]].add(e[0]); //@6
    }
    boolean[] seen = new boolean[n]; //@7
    List<Integer> order = new ArrayList<>(); //@8
    for (int i = 0; i < n; i++) //@20
        if (!seen[i]) dfs1(i, adj, seen, order); //@21,22
    Arrays.fill(seen, false); //@23
    int count = 0; //@24
    for (int i = n - 1; i >= 0; i--) { //@25
        int u = order.get(i); //@25
        if (!seen[u]) { //@26
            count++; //@27
            dfs2(u, rev, seen); //@28
        }
    }
    return count; //@29
}
void dfs1(int u, List<Integer>[] adj, boolean[] seen, List<Integer> order) { //@9
    seen[u] = true; //@10
    for (int v : adj[u]) //@11
        if (!seen[v]) dfs1(v, adj, seen, order); //@12,13
    order.add(u); //@14
}
void dfs2(int u, List<Integer>[] rev, boolean[] seen) { //@15
    seen[u] = true; //@16
    for (int v : rev[u]) //@17
        if (!seen[v]) dfs2(v, rev, seen); //@18,19
}`,
  easy: [
    [6, 'Build the transposed graph by reversing every directed edge u → v into v → u.'],
    [14, 'Push each vertex to order only after all its outgoing DFS calls finish.'],
    [23, 'Reset seen before running the second DFS pass on the reversed graph.'],
    [25, 'Walk order backwards so the sink-side bridges cannot leak into other SCCs.'],
  ],
  quiz: [
    { at: 2, q: 'After pass 1 starting at 0, what is the finishing order?', o: ['[4, 3, 2, 1, 0]', '[0, 1, 2, 3, 4]'], a: 0, why: 'Node 4 finishes first, then 3, then 2, then 1, and finally 0.' },
    { at: 4, q: 'Why do we reverse all edges before pass 2?', o: ['So each DFS stays trapped inside a single SCC', 'To remove cycles from the graph'], a: 0, why: 'Reversing cross-SCC edges flips them inward-to-outward into dead ends, isolating every SCC.' },
  ],
  build: {
    in: () => [5, [[0, 1], [1, 2], [2, 0], [1, 3], [3, 4]]],
    lines: [
      [6, 'Add the reversed edge v → u to rev.', 'Creates the transpose graph needed for pass 2.'],
      [14, 'Record u after its subtree finishes.', 'Builds finishing order for pass 2.'],
      [23, 'Reset seen to all False before pass 2.', 'Prepares the second DFS pass.'],
      [25, 'Iterate through vertices in reverse finishing order.', 'Starts each pass-2 DFS from a source SCC.'],
      [28, 'Run DFS on the reversed graph to consume one full SCC.', 'Explores exactly one strongly connected component.'],
    ],
    traps: [
      [6, 'rev[e[0]].append(e[1]);', 'rev[u].append(v)', 'Failing to reverse edges lets pass 2 leak across SCCs, collapsing multiple SCCs into 1.'],
      [25, 'for (int i = 0; i < n; i++) {', 'for u in order:', 'Walking forward instead of reverse finishing order leaks into upstream SCCs on the reversed graph.'],
    ],
  },
  want: '3',
  more: [
    [[4, [[0, 1], [1, 2], [2, 3], [3, 0]]], '1'],
    [[4, [[0, 1], [1, 2], [2, 3]]], '4'],
    [[5, [[0, 1], [1, 0], [1, 2], [2, 3], [3, 4], [4, 2]]], '2'],
  ],
  run(t) {
    const nodes = ['0', '1', '2', '3', '4'];
    const fwd = [[0, 1, ''], [1, 2, ''], [2, 0, ''], [1, 3, ''], [3, 4, '']];
    const rev = [[1, 0, 'rev'], [2, 1, 'rev'], [0, 2, 'rev'], [3, 1, 'rev'], [4, 3, 'rev']];
    t('Pass 1: original graph', 'Run DFS from node 0 to compute finishing times.', 22,
      graph('original graph', nodes, fwd, { directed: true, hi: { 0: 'on' } }),
      arr('order', []));
    t('Finishing order recorded', '4 finishes first, then 3, 2, 1, and 0 last: order = [4, 3, 2, 1, 0].', 14,
      graph('original graph', nodes, fwd, { directed: true, hi: { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'ok', 4: 'ok' } }),
      arr('order', [4, 3, 2, 1, 0]));
    t('Reverse all edges & reset seen', 'Flip every u → v into v → u. Iterate order in reverse: 0, 1, 2, 3, 4.', 23,
      graph('reversed graph', nodes, rev, { directed: true }),
      arr('rev order', [0, 1, 2, 3, 4]), vars({ count: 0 }));
    t('SCC 1: {0, 1, 2}', 'dfs2(0) visits 0 → 2 → 1 and stops (edge 3→1 points inward from 3, so it is blocked!).', 28,
      graph('reversed graph', nodes, rev, { directed: true, hi: { 0: 'ok', 1: 'ok', 2: 'ok' }, ehi: { 2: 'ok', 1: 'ok', 0: 'ok' } }),
      arr('rev order', [0, 1, 2, 3, 4]), vars({ count: 1 }));
    t('SCC 2: {3}', 'dfs2(3) finds neighbor 1 already visited, so {3} is its own SCC.', 28,
      graph('reversed graph', nodes, rev, { directed: true, hi: { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'on' }, ehi: { 2: 'ok', 1: 'ok', 0: 'ok' } }),
      arr('rev order', [0, 1, 2, 3, 4]), vars({ count: 2 }));
    t('SCC 3: {4}', 'dfs2(4) finds neighbor 3 already visited, so {4} is the third SCC. Total = 3!', 29,
      graph('reversed graph', nodes, rev, { directed: true, hi: { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'ok', 4: 'ok' }, ehi: { 2: 'ok', 1: 'ok', 0: 'ok' } }),
      vars({ ans: 3 }));
  },
});
