import { addExt } from './reg.js';
import { arr, vars, grid, graph } from '../trace.js';

const T = 'Step 15 : Graphs [Concepts & Problems]';
const C = String.raw;

// ---------- a124. Graph and Types ----------

addExt({
  n: 'a124', slug: 'graph-and-types',
  title: 'Graph and Types', topic: T, diff: 'Easy',
  url: 'https://takeuforward.org/graph/introduction-to-graph/',
  ask: 'Given n labeled vertices, return the number of distinct simple undirected graphs that can be formed (no self-loops or parallel edges).',
  input: 'n = 3',
  idea: 'There are n * (n - 1) / 2 possible undirected edges between distinct vertices. Each edge is independently either absent or present, giving 2^(n*(n-1)/2) graphs.',
  time: 'O(1)', space: 'O(1)',
  code: `
def countUndirectedGraphs(n):
    pairs = n * (n - 1) // 2
    total = 2 ** pairs
    return total`,
  cpp: C`
long long countUndirectedGraphs(int n) { //@1
    long long pairs = 1LL * n * (n - 1) / 2; //@2
    long long total = 1LL << pairs; //@3
    return total; //@4
}`,
  java: `
long countUndirectedGraphs(int n) { //@1
    long pairs = (long) n * (n - 1) / 2; //@2
    long total = 1L << pairs; //@3
    return total; //@4
}`,
  cppTraps: [
    'long long pairs = 1LL * n * (n + 1) / 2;',
    'long long total = pairs * 2;',
  ],
  easy: [
    [2, 'Count all unordered pairs of distinct vertices: each vertex connects to n - 1 others, divided by 2 so (u, v) and (v, u) count once.'],
    [3, 'Every candidate edge has 2 choices (include or omit), so multiply 2 by itself pairs times.'],
    [4, 'Return the total count of distinct labeled graphs.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we divide n * (n - 1) by 2?', o: ['Because undirected edge (u, v) equals (v, u)', 'To remove half the vertices', 'To allow self-loops'], a: 0, why: 'Each unordered pair of vertices defines a single undirected edge, counted twice in n * (n - 1).' },
    { at: 4, q: 'How many simple undirected graphs exist on n = 4 labeled vertices?', o: ['12', '32', '64'], a: 2, why: 'pairs = 4 * 3 / 2 = 6, so there are 2^6 = 64 distinct graphs.' },
  ],
  build: {
    in: () => [3],
    lines: [
      [2, 'How many unique unordered pairs of distinct vertices exist?', 'You counted the candidate edges, now decide how many subsets they form.'],
      [3, 'Each edge is either in or out — raise 2 to the number of pairs.', 'The count is ready; return it.'],
      [4, 'Return the total number of simple undirected graphs.', 'Every subset of possible edges forms one unique graph.'],
    ],
    traps: [
      [2, 'long pairs = (long) n * (n + 1) / 2;', 'pairs = n * (n + 1) // 2', 'Using n + 1 counts self-loops (u, u), which are forbidden in simple graphs.'],
      [3, 'long total = pairs * 2;', 'total = pairs * 2', 'Each edge doubles the number of graphs, so the answer is 2 ** pairs, not pairs * 2.'],
    ],
  },
  want: '8',
  more: [[[4], '64'], [[1], '1']],
  run(t) {
    const allEdges = [[0, 1], [1, 2], [0, 2]];
    t('Three labeled vertices', 'With n = 3 vertices, check how many simple undirected edges are possible.', 1, graph('graph', [0, 1, 2], [], {}), vars({ n: 3 }));
    t('Count candidate pairs', 'pairs = 3 * 2 // 2 = 3 unordered pairs: (0,1), (1,2), and (0,2).', 2, graph('complete K3', [0, 1, 2], allEdges, { ehi: { 0: 'on', 1: 'on', 2: 'on' } }), vars({ n: 3, pairs: 3 }));
    t('Subset: 0 edges', 'Empty graph — all 3 candidate edges are omitted.', 3, graph('subset 0/8', [0, 1, 2], [], {}), vars({ n: 3, pairs: 3, bitmask: '000' }));
    t('Subset: 1 edge (0-1)', 'Include only edge (0, 1); omit the other two.', 3, graph('subset 1/8', [0, 1, 2], [[0, 1]], { ehi: { 0: 'ok' } }), vars({ n: 3, pairs: 3, bitmask: '001' }));
    t('Subset: 2 edges (0-1, 1-2)', 'A path graph — two edges included, one omitted.', 3, graph('subset 3/8', [0, 1, 2], [[0, 1], [1, 2]], { ehi: { 0: 'ok', 1: 'ok' } }), vars({ n: 3, pairs: 3, bitmask: '011' }));
    t('Total graphs = 2^3', 'Every edge has 2 independent choices, giving 2^3 = 8 distinct graphs.', 4, graph('all 3 edges', [0, 1, 2], allEdges, { hi: { 0: 'ok', 1: 'ok', 2: 'ok' }, ehi: { 0: 'ok', 1: 'ok', 2: 'ok' } }), vars({ n: 3, pairs: 3, total: 8 }));
  },
});

// ---------- a125. Graph Representation | C++ ----------

addExt({
  n: 'a125', slug: 'graph-representation-cpp',
  title: 'Graph Representation | C++', topic: T, diff: 'Easy',
  url: 'https://takeuforward.org/graph/graph-representation-in-c/',
  ask: 'Given n vertices (0 to n - 1) and a list of undirected edges [u, v], build and return the adjacency list representation.',
  input: 'n = 4, edges = [[0,1],[0,2],[1,3],[2,3]]',
  idea: 'Allocate n independent empty lists. For each undirected edge (u, v), append v to adj[u] and u to adj[v] so every neighbor lookup takes O(degree).',
  time: 'O(V + E)', space: 'O(V + E)',
  code: `
def buildUndirectedAdj(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    return adj`,
  cpp: C`
vector<vector<int>> buildUndirectedAdj(int n, vector<vector<int>>& edges) { //@1
    vector<vector<int>> adj(n); //@2
    for (auto& e : edges) { //@3
        int u = e[0], v = e[1]; //@3
        adj[u].push_back(v); //@4
        adj[v].push_back(u); //@5
    }
    return adj; //@6
}`,
  java: `
List<List<Integer>> buildUndirectedAdj(int n, int[][] edges) { //@1
    List<List<Integer>> adj = new ArrayList<>(); //@2
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>()); //@2
    for (int[] e : edges) { //@3
        int u = e[0], v = e[1]; //@3
        adj.get(u).add(v); //@4
        adj.get(v).add(u); //@5
    }
    return adj; //@6
}`,
  cppTraps: [
    'vector<int> shared; vector<vector<int>> adj(n, shared); // then push into shared',
    'adj[u].push_back(v);',
  ],
  easy: [
    [2, 'Create n separate empty lists — one bucket per vertex to hold its neighbors.'],
    [4, 'Record that v is reachable from u.'],
    [5, 'Because the graph is undirected, also record that u is reachable from v.'],
    [6, 'Return the completed adjacency list.'],
  ],
  quiz: [
    { at: 2, q: 'Why does an adjacency list beat an adjacency matrix on sparse graphs?', o: ['It uses O(V + E) space instead of O(V^2)', 'It sorts vertices automatically', 'It handles negative weights'], a: 0, why: 'An adjacency matrix allocates V * V cells even when only a few edges exist.' },
    { at: 4, q: 'After adding edge (u, v) in an undirected graph, how many list entries were added?', o: ['1', '2', 'n'], a: 1, why: 'We append v to adj[u] and u to adj[v], totaling 2E entries across all edges.' },
  ],
  build: {
    in: () => [4, [[0, 1], [0, 2], [1, 3], [2, 3]]],
    lines: [
      [2, 'Allocate n independent empty neighbor lists.', 'Lists exist, and u -> v is added, but undirected edges go both ways.'],
      [5, 'Add the symmetric reverse edge u to adj[v].', 'Both directions are stored; return the adjacency list.'],
      [6, 'Return the completed adjacency list.', 'adj now stores every undirected neighbor in O(V + E) space.'],
    ],
    traps: [
      [2, 'List<Integer> shared = new ArrayList<>(); List<List<Integer>> adj = Collections.nCopies(n, shared);', 'adj = [[]] * n', 'Multiplying [[]] * n shares one list across all vertices, mixing every neighbor together.'],
      [5, 'adj.get(u).add(v);', 'adj[u].append(v)', 'Adding u -> v twice skips the reverse neighbor entry v -> u.'],
    ],
  },
  want: '[[1, 2], [0, 3], [0, 3], [1, 2]]',
  more: [[[3, [[0, 1], [1, 2]]], '[[1], [0, 2], [1]]']],
  run(t) {
    const E = [[0, 1], [0, 2], [1, 3], [2, 3]];
    const adj = [[], [], [], []];
    const fmt = () => adj.map((x) => (x.length ? x.join(',') : '·'));
    t('Empty adjacency lists', 'Start with 4 empty neighbor buckets, one per vertex.', 2, graph('undirected', [0, 1, 2, 3], E, {}), arr('adj', fmt(), { wide: true }));
    E.forEach(([u, v], i) => {
      adj[u].push(v);
      adj[v].push(u);
      const ehi = {};
      for (let k = 0; k < i; k++) ehi[k] = 'ok';
      ehi[i] = 'on';
      t(`Add edge (${u}, ${v})`, `Append ${v} to adj[${u}] and ${u} to adj[${v}].`, 5, graph('undirected', [0, 1, 2, 3], E, { hi: { [u]: 'on', [v]: 'on' }, ehi }), arr('adj', fmt(), { hi: { [u]: 'ok', [v]: 'ok' }, wide: true }));
    });
    t('Done', 'Total stored entries = 2E = 8 across 4 vertices.', 6, graph('undirected', [0, 1, 2, 3], E, { hi: { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'ok' }, ehi: { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'ok' } }), arr('adj', fmt(), { wide: true }));
  },
});

// ---------- a126. Graph Representation | Java ----------

addExt({
  n: 'a126', slug: 'graph-representation-java',
  title: 'Graph Representation | Java', topic: T, diff: 'Easy',
  url: 'https://www.hackerrank.com/contests/vit-bhopal/challenges/adjacency-list-representation-1/problem',
  ask: 'Given n vertices (0 to n - 1) and a list of directed edges [u, v], build and return the adjacency list representation.',
  input: 'n = 4, edges = [[0,1],[0,2],[1,2],[2,3]]',
  idea: 'Allocate n empty lists. For each directed edge u -> v, append v only to adj[u] so each bucket stores outgoing neighbors in O(V + E) total space.',
  time: 'O(V + E)', space: 'O(V + E)',
  code: `
def buildDirectedAdj(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
    return adj`,
  cpp: C`
vector<vector<int>> buildDirectedAdj(int n, vector<vector<int>>& edges) { //@1
    vector<vector<int>> adj(n); //@2
    for (auto& e : edges) { //@3
        int u = e[0], v = e[1]; //@3
        adj[u].push_back(v); //@4
    }
    return adj; //@5
}`,
  java: `
List<List<Integer>> buildDirectedAdj(int n, int[][] edges) { //@1
    List<List<Integer>> adj = new ArrayList<>(); //@2
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>()); //@2
    for (int[] e : edges) { //@3
        int u = e[0], v = e[1]; //@3
        adj.get(u).add(v); //@4
    }
    return adj; //@5
}`,
  cppTraps: [
    'vector<int> shared; vector<vector<int>> adj(n, shared); // then push into shared',
    'adj[v].push_back(u);',
  ],
  easy: [
    [2, 'Allocate n independent ArrayLists, one per source vertex.'],
    [4, 'For each directed edge u -> v, append v only to adj[u].'],
    [5, 'Return the outgoing adjacency list.'],
  ],
  quiz: [
    { at: 2, q: 'How many total entries are stored for E directed edges?', o: ['E', '2E', 'V^2'], a: 0, why: 'Each directed edge u -> v is appended only once, inside adj[u].' },
    { at: 5, q: 'In the example [[0,1],[0,2],[1,2],[2,3]], why is adj[3] empty?', o: ['Node 3 is isolated', 'Node 3 has no outgoing edges', 'Edges are undirected'], a: 1, why: 'Node 3 receives an edge from 2, but no edge starts at 3.' },
  ],
  build: {
    in: () => [4, [[0, 1], [0, 2], [1, 2], [2, 3]]],
    lines: [
      [2, 'Create n separate empty lists.', 'Now insert each directed edge into its source vertex bucket.'],
      [4, 'Record outgoing edge u -> v in adj[u].', 'All directed edges are stored; return the adjacency list.'],
      [5, 'Return the outgoing adjacency list.', 'adj holds exact outgoing neighbors in O(V + E) space.'],
    ],
    traps: [
      [2, 'List<Integer> shared = new ArrayList<>(); List<List<Integer>> adj = Collections.nCopies(n, shared);', 'adj = [[]] * n', 'Every row points to the same list object, so all edges appear under every vertex.'],
      [4, 'adj.get(v).add(u);', 'adj[v].append(u)', 'Appending u to adj[v] reverses every edge in the directed graph.'],
    ],
  },
  want: '[[1, 2], [2], [3], []]',
  more: [[[3, [[0, 2], [1, 0]]], '[[2], [0], []]']],
  run(t) {
    const E = [[0, 1], [0, 2], [1, 2], [2, 3]];
    const adj = [[], [], [], []];
    const fmt = () => adj.map((x) => (x.length ? x.join(',') : '·'));
    t('Empty lists', 'Create 4 empty outgoing neighbor lists.', 2, graph('directed', [0, 1, 2, 3], E, { directed: true }), arr('adj', fmt(), { wide: true }));
    E.forEach(([u, v], i) => {
      adj[u].push(v);
      const ehi = {};
      for (let k = 0; k < i; k++) ehi[k] = 'ok';
      ehi[i] = 'on';
      t(`Add edge ${u} → ${v}`, `Append ${v} only to adj[${u}] (do not add ${u} to adj[${v}]).`, 4, graph('directed', [0, 1, 2, 3], E, { directed: true, hi: { [u]: 'on', [v]: 'ok' }, ehi }), arr('adj', fmt(), { hi: { [u]: 'ok' }, wide: true }));
    });
    t('Done', 'Total entries = E = 4. Node 3 has no outgoing edges so adj[3] is empty.', 5, graph('directed', [0, 1, 2, 3], E, { directed: true, hi: { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'ok' }, ehi: { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'ok' } }), arr('adj', fmt(), { wide: true }));
  },
});

// ---------- a127. BFS ----------

addExt({
  n: 'a127', slug: 'graph-bfs',
  title: 'BFS', topic: T, diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/traversal-techniques',
  ask: 'Given n nodes (0 to n - 1) and an undirected edge list, return the Breadth-First Search traversal order starting from node 0.',
  input: 'n = 5, edges = [[0,1],[0,2],[1,3],[1,4],[2,4]]',
  idea: 'Use a FIFO queue and mark nodes visited when enqueuing (not when popping) so each node is visited once in level-by-level order.',
  time: 'O(V + E)', space: 'O(V)',
  code: `
def bfsTraversal(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    seen = set([0])
    q = deque([0])
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            if v not in seen:
                seen.add(v)
                q.append(v)
    return order`,
  cpp: C`
vector<int> bfsTraversal(int n, vector<vector<int>>& edges) { //@1
    vector<vector<int>> adj(n); //@2
    for (auto& e : edges) { //@3
        adj[e[0]].push_back(e[1]); //@4
        adj[e[1]].push_back(e[0]); //@5
    }
    unordered_set<int> seen = {0}; //@6
    queue<int> q; q.push(0); //@7
    vector<int> order; //@8
    while (!q.empty()) { //@9
        int u = q.front(); q.pop(); //@10
        order.push_back(u); //@11
        for (int v : adj[u]) { //@12
            if (!seen.count(v)) { //@13
                seen.insert(v); //@14
                q.push(v); //@15
            }
        }
    }
    return order; //@16
}`,
  java: `
List<Integer> bfsTraversal(int n, int[][] edges) { //@1
    List<List<Integer>> adj = new ArrayList<>(); //@2
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>()); //@2
    for (int[] e : edges) { //@3
        adj.get(e[0]).add(e[1]); //@4
        adj.get(e[1]).add(e[0]); //@5
    }
    Set<Integer> seen = new HashSet<>(List.of(0)); //@6
    Queue<Integer> q = new ArrayDeque<>(); q.add(0); //@7
    List<Integer> order = new ArrayList<>(); //@8
    while (!q.isEmpty()) { //@9
        int u = q.poll(); //@10
        order.add(u); //@11
        for (int v : adj.get(u)) { //@12
            if (!seen.contains(v)) { //@13
                seen.add(v); //@14
                q.add(v); //@15
            }
        }
    }
    return order; //@16
}`,
  cppTraps: [
    'int u = q.back(); q.pop(); // LIFO instead of FIFO',
    '// forgot seen.insert(v);',
  ],
  easy: [
    [6, 'Mark start node 0 as visited immediately when seeding the queue.'],
    [10, 'Pop from the front of the FIFO queue so closer levels always finish first.'],
    [14, 'Mark each unvisited neighbor as seen right when enqueuing to avoid duplicates.'],
    [16, 'Return the level-by-level traversal order.'],
  ],
  quiz: [
    { at: 2, q: 'Which node is popped right after 0?', o: ['Node 1 (FIFO front)', 'Node 4 (deepest neighbor)', 'Node 3'], a: 0, why: '0 pushes neighbors 1 then 2; a FIFO queue pops 1 first.' },
    { at: 4, q: 'Why mark node 4 visited when node 1 discovers it instead of when popping?', o: ['So node 2 does not enqueue 4 a second time', 'To reverse the queue', 'To skip node 4'], a: 0, why: 'Both 1 and 2 connect to 4; marking on enqueue guarantees 4 enters the queue only once.' },
  ],
  build: {
    in: () => [5, [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4]]],
    lines: [
      [6, 'Seed the visited set with start node 0.', 'Now pick the correct end of the queue to pop from.'],
      [10, 'Pop from the front of the queue for FIFO order.', 'Now filter out neighbors already discovered.'],
      [13, 'Only process neighbors that have not been seen yet.', 'Now mark the neighbor visited right when enqueuing.'],
      [14, 'Mark neighbor v as seen before pushing duplicate entries.', 'Every node is visited once in exact BFS level order.'],
    ],
    traps: [
      [10, 'int u = q.removeLast();', 'u = q.pop()', 'Popping from the back turns the queue into a stack, producing DFS order instead of BFS.'],
      [14, '// forget seen.add(v)', 'pass', 'Without marking v visited, nodes get enqueued repeatedly and BFS loops forever.'],
    ],
  },
  want: '[0, 1, 2, 3, 4]',
  more: [[[4, [[0, 1], [1, 2], [0, 3]]], '[0, 1, 3, 2]']],
  run(t) {
    const E = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4]];
    const adj = [[1, 2], [0, 3, 4], [0, 4], [1], [1, 2]];
    const seen = new Set([0]), q = [0], order = [], hi = { 0: 'on' };
    const g = () => graph('nodes', [0, 1, 2, 3, 4], E, { hi: { ...hi } });
    t('Start at node 0', 'Push 0 into the queue and mark it seen.', 7, g(), arr('queue', [...q]), arr('order', [...order]));
    while (q.length) {
      const u = q.shift();
      order.push(u);
      hi[u] = 'ok';
      const added = [];
      for (const v of adj[u]) {
        if (!seen.has(v)) { seen.add(v); q.push(v); hi[v] = 'on'; added.push(v); }
      }
      t(`Pop ${u}`, added.length ? `Record ${u}, enqueue unseen neighbors [${added.join(', ')}].` : `Record ${u}; all neighbors were already seen.`, 14, g(), arr('queue', [...q]), arr('order', [...order]));
    }
    t('BFS complete', 'Level order from node 0 is [0, 1, 2, 3, 4].', 16, g(), arr('queue', []), arr('order', [...order]));
  },
});

// ---------- a128. DFS ----------

addExt({
  n: 'a128', slug: 'graph-dfs',
  title: 'DFS', topic: T, diff: 'Easy',
  url: 'https://takeuforward.org/practice/dsa/traversal-techniques',
  ask: 'Given n nodes (0 to n - 1) and an undirected edge list, return the Depth-First Search traversal order starting from node 0.',
  input: 'n = 5, edges = [[0,1],[0,2],[1,3],[1,4],[2,4]]',
  idea: 'Recurse as deep as possible along each unvisited branch before backtracking. Mark each node visited on entry so cycles never cause infinite recursion.',
  time: 'O(V + E)', space: 'O(V)',
  code: `
def dfsTraversal(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    seen = set()
    order = []
    def dfs(u):
        seen.add(u)
        order.append(u)
        for v in adj[u]:
            if v not in seen:
                dfs(v)
    dfs(0)
    return order`,
  cpp: C`
void dfs(int u, const vector<vector<int>>& adj, unordered_set<int>& seen, vector<int>& order) { //@8
    seen.insert(u); //@9
    order.push_back(u); //@10
    for (int v : adj[u]) { //@11
        if (!seen.count(v)) { //@12
            dfs(v, adj, seen, order); //@13
        }
    }
}
vector<int> dfsTraversal(int n, vector<vector<int>>& edges) { //@1
    vector<vector<int>> adj(n); //@2
    for (auto& e : edges) { //@3
        adj[e[0]].push_back(e[1]); //@4
        adj[e[1]].push_back(e[0]); //@5
    }
    unordered_set<int> seen; //@6
    vector<int> order; //@7
    dfs(0, adj, seen, order); //@14
    return order; //@15
}`,
  java: `
void dfs(int u, List<List<Integer>> adj, Set<Integer> seen, List<Integer> order) { //@8
    seen.add(u); //@9
    order.add(u); //@10
    for (int v : adj.get(u)) { //@11
        if (!seen.contains(v)) { //@12
            dfs(v, adj, seen, order); //@13
        }
    }
}
List<Integer> dfsTraversal(int n, int[][] edges) { //@1
    List<List<Integer>> adj = new ArrayList<>(); //@2
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>()); //@2
    for (int[] e : edges) { //@3
        adj.get(e[0]).add(e[1]); //@4
        adj.get(e[1]).add(e[0]); //@5
    }
    Set<Integer> seen = new HashSet<>(); //@6
    List<Integer> order = new ArrayList<>(); //@7
    dfs(0, adj, seen, order); //@14
    return order; //@15
}`,
  cppTraps: [
    '// forgot seen.insert(u);',
    'if (seen.count(v)) {',
  ],
  easy: [
    [9, 'Mark the current node visited on entry so cycles cannot revisit it.'],
    [10, 'Append u to order as soon as you enter it (preorder).'],
    [13, 'Dive recursively into the first unvisited neighbor before moving to the next.'],
    [14, 'Start the recursive exploration at node 0.'],
  ],
  quiz: [
    { at: 2, q: 'After visiting 0 -> 1 -> 3, where does DFS go next?', o: ['Backtrack to 1 and visit 4', 'Jump to 2 directly', 'Stop'], a: 0, why: 'Node 3 has no unvisited neighbors, so recursion unwinds to 1 and explores 4.' },
    { at: 5, q: 'Notice DFS visits 4 before 2 — how does that differ from BFS?', o: ['DFS follows one branch deep first', 'DFS uses a queue', 'DFS skips edges'], a: 0, why: 'From 1, DFS dives to 3 then 4 and reaches 2 through 4 before returning to 0.' },
  ],
  build: {
    in: () => [5, [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4]]],
    lines: [
      [9, 'Mark u visited as soon as dfs enters it.', 'Now guard the recursive call against visited neighbors.'],
      [12, 'Only recurse into unvisited neighbors.', 'Now make the recursive call to go deeper.'],
      [13, 'Recurse into neighbor v.', 'Finally, kick off the search from start node 0.'],
      [14, 'Launch DFS from node 0.', 'DFS dives deep down each branch before backtracking.'],
    ],
    traps: [
      [9, '// forget seen.add(u)', 'pass', 'Without marking u visited, DFS bounces endlessly between 0 and 1.'],
      [12, 'if (seen.contains(v)) {', 'if v in seen:', 'Recursing only on already-seen neighbors stops immediately after node 0.'],
    ],
  },
  want: '[0, 1, 3, 4, 2]',
  more: [[[4, [[0, 1], [1, 2], [0, 3]]], '[0, 1, 2, 3]']],
  run(t) {
    const E = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4]];
    const adj = [[1, 2], [0, 3, 4], [0, 4], [1], [1, 2]];
    const seen = new Set(), order = [], hi = {};
    const g = () => graph('nodes', [0, 1, 2, 3, 4], E, { hi: { ...hi } });
    t('Ready to start', 'Begin DFS at node 0 on the same 5-node graph used in BFS.', 14, g(), arr('order', [...order]));
    const dfs = (u) => {
      seen.add(u); order.push(u); hi[u] = 'on';
      t(`Visit ${u}`, `Mark ${u} seen, append to order, and explore its neighbors.`, 10, g(), arr('order', [...order]), vars({ u }));
      for (const v of adj[u]) {
        if (!seen.has(v)) dfs(v);
      }
      hi[u] = 'ok';
    };
    dfs(0);
    t('DFS complete', 'Depth-first order is [0, 1, 3, 4, 2] — compare with BFS [0, 1, 2, 3, 4].', 15, g(), arr('order', [...order]));
  },
});

// ---------- a129. Connected Components Problem in Matrix ----------

addExt({
  n: 'a129', slug: 'connected-components-matrix',
  title: 'Connected Components Problem in Matrix', topic: T, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/connected-components',
  ask: 'Given an R x C binary matrix of 1s (land) and 0s (water), count how many 4-directionally connected components of 1s exist.',
  input: 'mat = [[1,1,0,0],[1,0,0,1],[0,0,1,1],[0,0,0,0]]',
  idea: 'Scan every cell. Each time you encounter a 1, increment count and flood-fill its entire 4-directional component to 0 so it is never counted again.',
  time: 'O(R × C)', space: 'O(R × C)',
  code: `
def countComponentsMatrix(mat):
    R = len(mat)
    C = len(mat[0])
    def dfs(r, c):
        if r < 0 or r >= R or c < 0 or c >= C or mat[r][c] == 0:
            return
        mat[r][c] = 0
        dfs(r + 1, c)
        dfs(r - 1, c)
        dfs(r, c + 1)
        dfs(r, c - 1)
    count = 0
    for r in range(R):
        for c in range(C):
            if mat[r][c] == 1:
                count += 1
                dfs(r, c)
    return count`,
  cpp: C`
void dfs(vector<vector<int>>& mat, int r, int c, int R, int C) { //@4
    if (r < 0 || r >= R || c < 0 || c >= C || mat[r][c] == 0) //@5
        return; //@6
    mat[r][c] = 0; //@7
    dfs(mat, r + 1, c, R, C); //@8
    dfs(mat, r - 1, c, R, C); //@9
    dfs(mat, r, c + 1, R, C); //@10
    dfs(mat, r, c - 1, R, C); //@11
}
int countComponentsMatrix(vector<vector<int>>& mat) { //@1
    int R = mat.size(), C = mat[0].size(); //@2,3
    int count = 0; //@12
    for (int r = 0; r < R; r++) { //@13
        for (int c = 0; c < C; c++) { //@14
            if (mat[r][c] == 1) { //@15
                count++; //@16
                dfs(mat, r, c, R, C); //@17
            }
        }
    }
    return count; //@18
}`,
  java: `
void dfs(int[][] mat, int r, int c, int R, int C) { //@4
    if (r < 0 || r >= R || c < 0 || c >= C || mat[r][c] == 0) //@5
        return; //@6
    mat[r][c] = 0; //@7
    dfs(mat, r + 1, c, R, C); //@8
    dfs(mat, r - 1, c, R, C); //@9
    dfs(mat, r, c + 1, R, C); //@10
    dfs(mat, r, c - 1, R, C); //@11
}
int countComponentsMatrix(int[][] mat) { //@1
    int R = mat.length, C = mat[0].length; //@2,3
    int count = 0; //@12
    for (int r = 0; r < R; r++) { //@13
        for (int c = 0; c < C; c++) { //@14
            if (mat[r][c] == 1) { //@15
                count++; //@16
                dfs(mat, r, c, R, C); //@17
            }
        }
    }
    return count; //@18
}`,
  cppTraps: [
    '// forgot mat[r][c] = 0;',
    'if (mat[r][c] == 0) {',
  ],
  easy: [
    [5, 'Stop DFS when stepping out of bounds or landing on water (0).'],
    [7, 'Sink the current 1 to 0 to mark it visited in place.'],
    [15, 'In the outer scan, every remaining 1 starts a brand-new component.'],
    [17, 'Flood-fill the entire component before resuming the scan.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we sink each visited 1 to 0 during DFS?', o: ['So the outer loop does not count it again', 'To sort the matrix', 'To connect diagonal cells'], a: 0, why: 'Changing visited land to 0 serves as our visited marker in place.' },
    { at: 5, q: 'Why are (1, 0) and (2, 2) NOT in the same component?', o: ['Different rows', '4-directional moves do not include diagonals', 'Zero is faster'], a: 1, why: 'Neighbors are only up, down, left, and right — no diagonal links.' },
  ],
  build: {
    in: () => [[[1, 1, 0, 0], [1, 0, 0, 1], [0, 0, 1, 1], [0, 0, 0, 0]]],
    lines: [
      [5, 'When should DFS stop immediately?', 'DFS checks bounds and water, now mark visited land cells.'],
      [7, 'Sink this land cell so it is never revisited.', 'Now decide which matrix cell starts a new component.'],
      [15, 'Only start a component when scanning an unvisited 1.', 'Now record the new component count.'],
      [16, 'Increment count when a new island is discovered.', 'Count tracks every distinct 4-directional component of 1s.'],
    ],
    traps: [
      [7, '// forget mat[r][c] = 0', 'pass', 'Without sinking visited cells to 0, DFS bounces between adjacent 1s forever.'],
      [15, 'if (mat[r][c] == 0) {', 'if mat[r][c] == 0:', 'Checking for 0 triggers DFS on water cells and returns 0.'],
    ],
  },
  want: '2',
  more: [[[[[1, 0, 1], [0, 1, 0], [1, 0, 1]]], '5']],
  run(t) {
    const mat = [[1, 1, 0, 0], [1, 0, 0, 1], [0, 0, 1, 1], [0, 0, 0, 0]];
    const R = 4, C = 4, hi = {};
    let count = 0;
    const g = () => grid('mat', mat, { hi: { ...hi } });
    t('Binary matrix', '4x4 grid of 1s (land) and 0s (water). Find 4-directional components.', 12, g(), vars({ count }));
    const dfs = (r, c, col) => {
      if (r < 0 || r >= R || c < 0 || c >= C || mat[r][c] === 0) return;
      mat[r][c] = 0; hi[`${r},${c}`] = col;
      t(`Sink (${r}, ${c})`, `Part of component #${count}: mark cell 0 and check 4 neighbors.`, 7, g(), vars({ r, c, count }));
      dfs(r + 1, c, col); dfs(r - 1, c, col); dfs(r, c + 1, col); dfs(r, c - 1, col);
    };
    const cols = ['ok', 'on'];
    for (let r = 0; r < R; r++) {
      for (let c = 0; c < C; c++) {
        if (mat[r][c] === 1) {
          count++;
          t(`Component #${count} at (${r}, ${c})`, `Found unvisited 1 at (${r}, ${c}). Increment count and flood-fill.`, 16, g(), vars({ r, c, count }));
          dfs(r, c, cols[(count - 1) % 2]);
        }
      }
    }
    t('Done', `Found ${count} connected components in the matrix.`, 18, g(), vars({ count }));
  },
});

// ---------- a130. Cycle Detection in unirected Graph (bfs) ----------

addExt({
  n: 'a130', slug: 'cycle-detection-undirected-bfs',
  title: 'Cycle Detection in unirected Graph (bfs)', topic: T, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/detect-a-cycle-in-an-undirected-graph',
  ask: 'Given n nodes (0 to n - 1) and undirected edges, return True if the graph contains a cycle using BFS.',
  input: 'n = 5, edges = [[0,1],[1,2],[2,3],[3,1],[3,4]]',
  idea: 'Store (node, parent) pairs in the BFS queue across every component. Seeing an already-visited neighbor that is not your immediate parent proves a cycle exists.',
  time: 'O(V + E)', space: 'O(V)',
  code: `
def hasCycleUndirectedBFS(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    seen = set()
    for start in range(n):
        if start in seen:
            continue
        seen.add(start)
        q = deque([(start, -1)])
        while q:
            u, parent = q.popleft()
            for v in adj[u]:
                if v not in seen:
                    seen.add(v)
                    q.append((v, u))
                elif v != parent:
                    return True
    return False`,
  cpp: C`
bool hasCycleUndirectedBFS(int n, vector<vector<int>>& edges) { //@1
    vector<vector<int>> adj(n); //@2
    for (auto& e : edges) { //@3
        adj[e[0]].push_back(e[1]); //@4
        adj[e[1]].push_back(e[0]); //@5
    }
    unordered_set<int> seen; //@6
    for (int start = 0; start < n; start++) { //@7
        if (seen.count(start)) continue; //@8,9
        seen.insert(start); //@10
        queue<pair<int, int>> q; q.push({start, -1}); //@11
        while (!q.empty()) { //@12
            auto [u, parent] = q.front(); q.pop(); //@13
            for (int v : adj[u]) { //@14
                if (!seen.count(v)) { //@15
                    seen.insert(v); //@16
                    q.push({v, u}); //@17
                } else if (v != parent) { //@18
                    return true; //@19
                }
            }
        }
    }
    return false; //@20
}`,
  java: `
boolean hasCycleUndirectedBFS(int n, int[][] edges) { //@1
    List<List<Integer>> adj = new ArrayList<>(); //@2
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>()); //@2
    for (int[] e : edges) { //@3
        adj.get(e[0]).add(e[1]); //@4
        adj.get(e[1]).add(e[0]); //@5
    }
    Set<Integer> seen = new HashSet<>(); //@6
    for (int start = 0; start < n; start++) { //@7
        if (seen.contains(start)) continue; //@8,9
        seen.add(start); //@10
        Queue<int[]> q = new ArrayDeque<>(); q.add(new int[]{start, -1}); //@11
        while (!q.isEmpty()) { //@12
            int[] cur = q.poll(); int u = cur[0], parent = cur[1]; //@13
            for (int v : adj.get(u)) { //@14
                if (!seen.contains(v)) { //@15
                    seen.add(v); //@16
                    q.add(new int[]{v, u}); //@17
                } else if (v != parent) { //@18
                    return true; //@19
                }
            }
        }
    }
    return false; //@20
}`,
  cppTraps: [
    '} else if (v == parent) {',
    'if (seen.count(v)) {',
  ],
  easy: [
    [11, 'Push (start, -1) because the component root has no parent.'],
    [17, 'When discovering an unvisited neighbor v, record u as its parent.'],
    [18, 'An undirected edge back to parent is normal — any other visited neighbor is a cycle!'],
    [20, 'If all components finish with no extra visited hit, the graph is acyclic.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we store parent alongside each node in the queue?', o: ['To ignore the edge we just arrived on', 'To sort nodes by degree', 'To compute shortest path'], a: 0, why: 'Every undirected edge appears twice; returning to your direct parent is not a cycle.' },
    { at: 5, q: 'Node 2 sees node 3 is already visited and 3 != parent (1). What does that mean?', o: ['Node 3 is unreachable', 'A cycle exists', 'BFS finished'], a: 1, why: 'Two distinct paths from 1 reached 3 and 2, closing the loop 1-2-3-1.' },
  ],
  build: {
    in: () => [5, [[0, 1], [1, 2], [2, 3], [3, 1], [3, 4]]],
    lines: [
      [11, 'Start BFS with (start, -1) so root has no parent.', 'Now check whether each neighbor is newly discovered.'],
      [15, 'Process unvisited neighbors normally.', 'Mark them visited when discovered.'],
      [16, 'Add v to seen right when enqueuing.', 'Now handle the case where v is already visited.'],
      [18, 'Only a visited neighbor other than parent proves a cycle.', 'Return True immediately when found.'],
      [19, 'Report the detected cycle.', 'BFS catches any cycle in O(V + E).'],
    ],
    traps: [
      [18, '} else if (v == parent) {', 'elif v == parent:', 'Checking v == parent falsely reports a cycle on the very first undirected edge.'],
      [15, 'if (seen.contains(v)) {', 'if v in seen:', 'Never exploring unvisited neighbors skips the whole graph and misses cycles.'],
    ],
  },
  want: 'True',
  more: [[[4, [[0, 1], [1, 2], [2, 3]]], 'False'], [[5, [[0, 1], [2, 3], [3, 4], [4, 2]]], 'True']],
  run(t) {
    const E = [[0, 1], [1, 2], [2, 3], [3, 1], [3, 4]];
    const adj = [[1], [0, 2, 3], [1, 3], [2, 1, 4], [3]];
    const seen = new Set([0]), q = [[0, -1]], hi = { 0: 'on' };
    const g = (ehi = {}) => graph('nodes', [0, 1, 2, 3, 4], E, { hi: { ...hi }, ehi });
    t('Seed queue', 'Start BFS at 0 with parent = -1.', 11, g(), arr('queue', q.map(([u, p]) => `${u}(p:${p})`), { wide: true }));
    let found = false;
    while (q.length && !found) {
      const [u, parent] = q.shift();
      hi[u] = 'ok';
      for (const v of adj[u]) {
        if (!seen.has(v)) {
          seen.add(v); q.push([v, u]); hi[v] = 'on';
        } else if (v !== parent) {
          hi[u] = 'bad'; hi[v] = 'bad';
          t(`Cycle at ${u} → ${v}`, `Neighbor ${v} is already seen and ${v} != parent (${parent})! Cycle 1-2-3-1 found.`, 19, g({ 1: 'bad', 2: 'bad', 3: 'bad' }), arr('queue', q.map(([a, b]) => `${a}(p:${b})`), { wide: true }), vars({ u, parent, v }));
          found = true;
          break;
        }
      }
      if (!found) {
        t(`Expand ${u} (p=${parent})`, `Added unseen neighbors of ${u}; skipped parent ${parent}.`, 16, g(), arr('queue', q.map(([a, b]) => `${a}(p:${b})`), { wide: true }), vars({ u, parent }));
      }
    }
    t('Result: True', 'Undirected cycle detected by BFS in O(V + E).', 19, g({ 1: 'bad', 2: 'bad', 3: 'bad' }), vars({ cycle: 'True' }));
  },
});

// ---------- a131. Cycle Detection in undirected Graph (dfs) ----------

addExt({
  n: 'a131', slug: 'cycle-detection-undirected-dfs',
  title: 'Cycle Detection in undirected Graph (dfs)', topic: T, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/detect-a-cycle-in-an-undirected-graph',
  ask: 'Given n nodes (0 to n - 1) and undirected edges, return True if the graph contains a cycle using DFS.',
  input: 'n = 5, edges = [[0,1],[1,2],[2,3],[3,1],[3,4]]',
  idea: 'Pass the parent into recursive DFS. Reaching an already-visited neighbor other than your immediate parent proves a back edge and therefore a cycle.',
  time: 'O(V + E)', space: 'O(V)',
  code: `
def hasCycleUndirectedDFS(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    seen = set()
    def dfs(u, parent):
        seen.add(u)
        for v in adj[u]:
            if v not in seen:
                if dfs(v, u):
                    return True
            elif v != parent:
                return True
        return False
    for start in range(n):
        if start not in seen:
            if dfs(start, -1):
                return True
    return False`,
  cpp: C`
bool dfs(int u, int parent, const vector<vector<int>>& adj, unordered_set<int>& seen) { //@7
    seen.insert(u); //@8
    for (int v : adj[u]) { //@9
        if (!seen.count(v)) { //@10
            if (dfs(v, u, adj, seen)) //@11
                return true; //@12
        } else if (v != parent) { //@13
            return true; //@14
        }
    }
    return false; //@15
}
bool hasCycleUndirectedDFS(int n, vector<vector<int>>& edges) { //@1
    vector<vector<int>> adj(n); //@2
    for (auto& e : edges) { //@3
        adj[e[0]].push_back(e[1]); //@4
        adj[e[1]].push_back(e[0]); //@5
    }
    unordered_set<int> seen; //@6
    for (int start = 0; start < n; start++) { //@16
        if (!seen.count(start)) { //@17
            if (dfs(start, -1, adj, seen)) //@18
                return true; //@19
        }
    }
    return false; //@20
}`,
  java: `
boolean dfs(int u, int parent, List<List<Integer>> adj, Set<Integer> seen) { //@7
    seen.add(u); //@8
    for (int v : adj.get(u)) { //@9
        if (!seen.contains(v)) { //@10
            if (dfs(v, u, adj, seen)) //@11
                return true; //@12
        } else if (v != parent) { //@13
            return true; //@14
        }
    }
    return false; //@15
}
boolean hasCycleUndirectedDFS(int n, int[][] edges) { //@1
    List<List<Integer>> adj = new ArrayList<>(); //@2
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>()); //@2
    for (int[] e : edges) { //@3
        adj.get(e[0]).add(e[1]); //@4
        adj.get(e[1]).add(e[0]); //@5
    }
    Set<Integer> seen = new HashSet<>(); //@6
    for (int start = 0; start < n; start++) { //@16
        if (!seen.contains(start)) { //@17
            if (dfs(start, -1, adj, seen)) //@18
                return true; //@19
        }
    }
    return false; //@20
}`,
  cppTraps: [
    '} else if (v == parent) {',
    'if (!dfs(v, u, adj, seen))',
  ],
  easy: [
    [8, 'Mark node u visited immediately upon entering DFS.'],
    [11, 'If a recursive call deeper down finds a cycle, bubble True right back up.'],
    [13, 'Seeing a visited neighbor other than parent means we closed a loop.'],
    [18, 'Loop over all vertices so disconnected components are also checked.'],
  ],
  quiz: [
    { at: 4, q: 'At dfs(3, parent=2), why is hitting neighbor 1 a cycle?', o: ['1 is already visited and 1 != 2', '1 is smaller than 3', '3 is a leaf'], a: 0, why: 'Node 1 is an ancestor other than parent 2, closing cycle 1-2-3-1.' },
    { at: 2, q: 'Why do we loop start from 0 to n - 1 instead of calling dfs(0, -1) once?', o: ['The cycle might sit in another disconnected component', 'To visit nodes in sorted order', 'To double check node 0'], a: 0, why: 'A disconnected graph could have a cycle unreachable from node 0.' },
  ],
  build: {
    in: () => [5, [[0, 1], [1, 2], [2, 3], [3, 1], [3, 4]]],
    lines: [
      [8, 'Mark u visited upon entering dfs.', 'Now bubble up True when a recursive call spots a cycle.'],
      [11, 'Propagate cycle detection upward from dfs(v, u).', 'Now check already-visited neighbors.'],
      [13, 'Report a cycle if visited neighbor v is not parent.', 'Now start dfs from every unvisited component.'],
      [18, 'Check each unvisited component for cycles.', 'DFS checks every component and detects cycles via back edges.'],
    ],
    traps: [
      [13, '} else if (v == parent) {', 'elif v == parent:', 'Treating parent as a cycle fails on every tree with at least one edge.'],
      [11, 'if (!dfs(v, u, adj, seen))', 'if not dfs(v, u):', 'Negating the recursive call flips True/False for acyclic trees and cycles.'],
    ],
  },
  want: 'True',
  more: [[[4, [[0, 1], [1, 2], [2, 3]]], 'False'], [[5, [[0, 1], [2, 3], [3, 4], [4, 2]]], 'True']],
  run(t) {
    const E = [[0, 1], [1, 2], [2, 3], [3, 1], [3, 4]];
    const adj = [[1], [0, 2, 3], [1, 3], [2, 1, 4], [3]];
    const seen = new Set(), stack = [], hi = {};
    let found = false;
    const g = (ehi = {}) => graph('nodes', [0, 1, 2, 3, 4], E, { hi: { ...hi }, ehi });
    t('Start DFS', 'Check every component using dfs(u, parent).', 18, g(), arr('stack', []));
    const dfs = (u, parent) => {
      if (found) return;
      seen.add(u); stack.push(u); hi[u] = 'on';
      t(`dfs(${u}, parent=${parent})`, `Mark ${u} seen and inspect neighbors.`, 8, g(), arr('stack', [...stack]), vars({ u, parent }));
      for (const v of adj[u]) {
        if (found) return;
        if (!seen.has(v)) {
          dfs(v, u);
        } else if (v !== parent) {
          hi[u] = 'bad'; hi[v] = 'bad'; found = true;
          t(`Back edge ${u} → ${v}`, `${v} is already seen and ${v} != parent (${parent})! Cycle found.`, 14, g({ 1: 'bad', 2: 'bad', 3: 'bad' }), arr('stack', [...stack]), vars({ u, parent, v }));
          return;
        }
      }
      stack.pop();
    };
    dfs(0, -1);
    t('Result: True', 'DFS detected cycle 1-2-3-1.', 19, g({ 1: 'bad', 2: 'bad', 3: 'bad' }), vars({ cycle: 'True' }));
  },
});

// ---------- a132. Topo Sort ----------

addExt({
  n: 'a132', slug: 'topo-sort-dfs',
  title: 'Topo Sort', topic: T, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/topological-sort-or-kahns-algorithm',
  ask: 'Given a Directed Acyclic Graph (DAG) with n nodes and directed edges [u, v], return a topological ordering where u appears before v for every edge.',
  input: 'n = 5, edges = [[0,1],[0,2],[1,2],[1,3],[2,3],[3,4]]',
  idea: 'Run DFS and push each node onto a stack only after all of its descendants finish. Reversing that postorder guarantees every prerequisite precedes its dependents.',
  time: 'O(V + E)', space: 'O(V)',
  code: `
def topoSortDFS(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
    seen = set()
    stack = []
    def dfs(u):
        seen.add(u)
        for v in adj[u]:
            if v not in seen:
                dfs(v)
        stack.append(u)
    for i in range(n):
        if i not in seen:
            dfs(i)
    stack.reverse()
    return stack`,
  cpp: C`
void dfs(int u, const vector<vector<int>>& adj, unordered_set<int>& seen, vector<int>& st) { //@7
    seen.insert(u); //@8
    for (int v : adj[u]) { //@9
        if (!seen.count(v)) { //@10
            dfs(v, adj, seen, st); //@11
        }
    }
    st.push_back(u); //@12
}
vector<int> topoSortDFS(int n, vector<vector<int>>& edges) { //@1
    vector<vector<int>> adj(n); //@2
    for (auto& e : edges) { //@3
        adj[e[0]].push_back(e[1]); //@4
    }
    unordered_set<int> seen; //@5
    vector<int> st; //@6
    for (int i = 0; i < n; i++) { //@13
        if (!seen.count(i)) { //@14
            dfs(i, adj, seen, st); //@15
        }
    }
    reverse(st.begin(), st.end()); //@16
    return st; //@17
}`,
  java: `
void dfs(int u, List<List<Integer>> adj, Set<Integer> seen, List<Integer> stack) { //@7
    seen.add(u); //@8
    for (int v : adj.get(u)) { //@9
        if (!seen.contains(v)) { //@10
            dfs(v, adj, seen, stack); //@11
        }
    }
    stack.add(u); //@12
}
List<Integer> topoSortDFS(int n, int[][] edges) { //@1
    List<List<Integer>> adj = new ArrayList<>(); //@2
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>()); //@2
    for (int[] e : edges) { //@3
        adj.get(e[0]).add(e[1]); //@4
    }
    Set<Integer> seen = new HashSet<>(); //@5
    List<Integer> stack = new ArrayList<>(); //@6
    for (int i = 0; i < n; i++) { //@13
        if (!seen.contains(i)) { //@14
            dfs(i, adj, seen, stack); //@15
        }
    }
    Collections.reverse(stack); //@16
    return stack; //@17
}`,
  cppTraps: [
    '// forgot st.push_back(u);',
    '// forgot reverse(st.begin(), st.end());',
  ],
  easy: [
    [8, 'Mark u visited on entry so shared descendants are only processed once.'],
    [12, 'Push u onto stack ONLY after all outgoing neighbors finish (postorder).'],
    [15, 'Start DFS from every unvisited node to cover disconnected sources.'],
    [16, 'Reverse postorder so prerequisites appear before dependents.'],
  ],
  quiz: [
    { at: 2, q: 'Which node finishes FIRST and gets pushed first onto the stack?', o: ['Node 0', 'Node 4', 'Node 2'], a: 1, why: 'Node 4 has no outgoing edges, so its dfs finishes before any prerequisite.' },
    { at: 7, q: 'Why must we reverse the postorder stack at the end?', o: ['Postorder puts dependents before prerequisites', 'To drop duplicate nodes', 'To sort numerically'], a: 0, why: 'Because dependents finish first, reversing places every edge u -> v with u before v.' },
  ],
  build: {
    in: () => [5, [[0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [3, 4]]],
    lines: [
      [8, 'Mark u visited upon entering dfs.', 'Now push u onto the finish stack after all neighbors return.'],
      [12, 'Push u in postorder after its descendants finish.', 'Now reverse the finish stack for topological order.'],
      [16, 'Reverse postorder into valid topological order.', 'Every directed edge now points forward in the output.'],
    ],
    traps: [
      [12, '// forget stack.add(u)', 'pass', 'Never pushing finished nodes leaves the topological order empty.'],
      [16, '// forget Collections.reverse(stack)', 'pass', 'Without reversing, every edge u -> v appears backwards as [4, 3, 2, 1, 0].'],
    ],
  },
  want: '[0, 1, 2, 3, 4]',
  more: [[[4, [[3, 2], [2, 1], [1, 0]]], '[3, 2, 1, 0]']],
  run(t) {
    const E = [[0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [3, 4]];
    const adj = [[1, 2], [2, 3], [3], [4], []];
    const seen = new Set(), stack = [], hi = {};
    const g = () => graph('DAG', [0, 1, 2, 3, 4], E, { directed: true, hi: { ...hi } });
    t('Directed Acyclic Graph', 'The chain 0→1→2→3→4 makes the topological order unique.', 6, g(), arr('stack', []));
    const dfs = (u) => {
      seen.add(u); hi[u] = 'on';
      t(`Enter ${u}`, `Mark ${u} seen and explore its outgoing edges before pushing.`, 8, g(), arr('stack', [...stack]), vars({ u }));
      for (const v of adj[u]) {
        if (!seen.has(v)) dfs(v);
      }
      stack.push(u); hi[u] = 'ok';
      t(`Finish ${u}`, `All descendants of ${u} finished — push ${u} onto stack.`, 12, g(), arr('stack', [...stack]), vars({ u }));
    };
    for (let i = 0; i < 5; i++) if (!seen.has(i)) dfs(i);
    const rev = [...stack].reverse();
    t('Reverse postorder', 'Reverse [4, 3, 2, 1, 0] → [0, 1, 2, 3, 4]. Every edge goes left to right!', 16, g(), arr('topo', rev, { hi: { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'ok', 4: 'ok' } }));
  },
});

// ---------- a133. Kahn's Algorithm ----------

addExt({
  n: 'a133', slug: 'kahns-algorithm',
  title: "Kahn's Algorithm", topic: T, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/topological-sort-or-kahns-algorithm',
  ask: "Given a DAG with n nodes and directed edges [u, v], compute its topological ordering using BFS and in-degrees (Kahn's algorithm).",
  input: 'n = 5, edges = [[0,1],[0,2],[1,2],[1,3],[2,3],[3,4]]',
  idea: "Count each node's in-degree. Push all nodes with in-degree 0 into a queue, repeatedly pop one into the answer, and decrement neighbors' in-degrees — enqueuing any that reach 0.",
  time: 'O(V + E)', space: 'O(V)',
  code: `
def kahnTopoSort(n, edges):
    adj = [[] for _ in range(n)]
    indeg = [0] * n
    for u, v in edges:
        adj[u].append(v)
        indeg[v] += 1
    q = deque([i for i in range(n) if indeg[i] == 0])
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return order`,
  cpp: C`
vector<int> kahnTopoSort(int n, vector<vector<int>>& edges) { //@1
    vector<vector<int>> adj(n); //@2
    vector<int> indeg(n, 0); //@3
    for (auto& e : edges) { //@4
        adj[e[0]].push_back(e[1]); //@5
        indeg[e[1]]++; //@6
    }
    queue<int> q; //@7
    for (int i = 0; i < n; i++) if (indeg[i] == 0) q.push(i); //@7
    vector<int> order; //@8
    while (!q.empty()) { //@9
        int u = q.front(); q.pop(); //@10
        order.push_back(u); //@11
        for (int v : adj[u]) { //@12
            indeg[v]--; //@13
            if (indeg[v] == 0) { //@14
                q.push(v); //@15
            }
        }
    }
    return order; //@16
}`,
  java: `
List<Integer> kahnTopoSort(int n, int[][] edges) { //@1
    List<List<Integer>> adj = new ArrayList<>(); //@2
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>()); //@2
    int[] indeg = new int[n]; //@3
    for (int[] e : edges) { //@4
        adj.get(e[0]).add(e[1]); //@5
        indeg[e[1]]++; //@6
    }
    Queue<Integer> q = new ArrayDeque<>(); //@7
    for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i); //@7
    List<Integer> order = new ArrayList<>(); //@8
    while (!q.isEmpty()) { //@9
        int u = q.poll(); //@10
        order.add(u); //@11
        for (int v : adj.get(u)) { //@12
            indeg[v]--; //@13
            if (indeg[v] == 0) { //@14
                q.add(v); //@15
            }
        }
    }
    return order; //@16
}`,
  cppTraps: [
    'indeg[e[0]]++;',
    'if (indeg[v] > 0) {',
  ],
  easy: [
    [6, 'For each edge u -> v, increment indeg[v] because v waits on u.'],
    [7, 'Nodes with in-degree 0 have zero remaining prerequisites — start with them.'],
    [13, 'Removing u satisfies one dependency for every neighbor v.'],
    [14, 'The moment indeg[v] hits 0, v is unlocked and enters the queue.'],
  ],
  quiz: [
    { at: 1, q: 'Which node starts with in-degree 0?', o: ['Only node 0', 'Nodes 0 and 1', 'Node 4'], a: 0, why: 'Every node except 0 has at least one incoming edge.' },
    { at: 3, q: 'After popping 0 and decrementing neighbors 1 and 2, why does only 1 enter the queue?', o: ['2 still waits on edge 1 -> 2', '2 has larger index', 'Queue holds max 1 item'], a: 0, why: 'indeg[2] drops from 2 to 1, so it must wait for node 1 first.' },
  ],
  build: {
    in: () => [5, [[0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [3, 4]]],
    lines: [
      [6, 'Count incoming prerequisites for destination v.', 'Now enqueue every node starting with zero prerequisites.'],
      [7, 'Seed the queue with all nodes of in-degree 0.', 'Now decrement neighbor in-degrees as each node is popped.'],
      [13, 'Remove one satisfied prerequisite from v.', 'Now enqueue v once all its prerequisites are done.'],
      [14, 'Only enqueue v when its in-degree drops to 0.', 'Kahn outputs the exact unique topological order.'],
    ],
    traps: [
      [6, 'indeg[e[0]]++;', 'indeg[u] += 1', 'Incrementing u counts outgoing edges instead of incoming prerequisites.'],
      [14, 'if (indeg[v] > 0) {', 'if indeg[v] > 0:', 'Pushing nodes while indeg[v] > 0 outputs nodes before their prerequisites finish.'],
    ],
  },
  want: '[0, 1, 2, 3, 4]',
  more: [[[4, [[3, 2], [2, 1], [1, 0]]], '[3, 2, 1, 0]']],
  run(t) {
    const E = [[0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [3, 4]];
    const adj = [[1, 2], [2, 3], [3], [4], []];
    const indeg = [0, 1, 2, 2, 1];
    const q = [0], order = [], hi = { 0: 'on' };
    const g = () => graph('DAG', [0, 1, 2, 3, 4], E, { directed: true, hi: { ...hi } });
    t('Compute in-degrees', 'indeg = [0, 1, 2, 2, 1]. Only node 0 has 0 prerequisites.', 7, g(), arr('indeg', indeg, { hi: { 0: 'on' } }), arr('queue', [...q]), arr('order', [...order]));
    while (q.length) {
      const u = q.shift();
      order.push(u); hi[u] = 'ok';
      const unlocked = [];
      for (const v of adj[u]) {
        indeg[v]--;
        if (indeg[v] === 0) { q.push(v); hi[v] = 'on'; unlocked.push(v); }
      }
      t(`Pop ${u}`, unlocked.length ? `Append ${u}, decrement neighbors; unlocked [${unlocked.join(', ')}].` : `Append ${u}, decrement neighbors.`, 14, g(), arr('indeg', [...indeg]), arr('queue', [...q]), arr('order', [...order]));
    }
    t('Done', 'All 5 nodes popped in unique topological order [0, 1, 2, 3, 4].', 16, g(), arr('indeg', [...indeg]), arr('order', [...order]));
  },
});

// ---------- a134. Cycle Detection in Directed Graph (BFS) ----------

addExt({
  n: 'a134', slug: 'cycle-detection-directed-bfs',
  title: 'Cycle Detection in Directed Graph (BFS)', topic: T, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/detect-a-cycle-in-a-directed-graph',
  ask: "Given n nodes (0 to n - 1) and directed edges [u, v], return True if the directed graph contains a cycle using BFS (Kahn's algorithm).",
  input: 'n = 4, edges = [[0,1],[1,2],[2,3],[3,1]]',
  idea: "Run Kahn's BFS. Nodes inside a cycle always wait on one another, so their in-degrees never hit 0. A cycle exists iff the number of popped nodes is strictly less than n.",
  time: 'O(V + E)', space: 'O(V)',
  code: `
def hasCycleDirectedBFS(n, edges):
    adj = [[] for _ in range(n)]
    indeg = [0] * n
    for u, v in edges:
        adj[u].append(v)
        indeg[v] += 1
    q = deque([i for i in range(n) if indeg[i] == 0])
    done = 0
    while q:
        u = q.popleft()
        done += 1
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return done < n`,
  cpp: C`
bool hasCycleDirectedBFS(int n, vector<vector<int>>& edges) { //@1
    vector<vector<int>> adj(n); //@2
    vector<int> indeg(n, 0); //@3
    for (auto& e : edges) { //@4
        adj[e[0]].push_back(e[1]); //@5
        indeg[e[1]]++; //@6
    }
    queue<int> q; //@7
    for (int i = 0; i < n; i++) if (indeg[i] == 0) q.push(i); //@7
    int done = 0; //@8
    while (!q.empty()) { //@9
        int u = q.front(); q.pop(); //@10
        done++; //@11
        for (int v : adj[u]) { //@12
            indeg[v]--; //@13
            if (indeg[v] == 0) { //@14
                q.push(v); //@15
            }
        }
    }
    return done < n; //@16
}`,
  java: `
boolean hasCycleDirectedBFS(int n, int[][] edges) { //@1
    List<List<Integer>> adj = new ArrayList<>(); //@2
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>()); //@2
    int[] indeg = new int[n]; //@3
    for (int[] e : edges) { //@4
        adj.get(e[0]).add(e[1]); //@5
        indeg[e[1]]++; //@6
    }
    Queue<Integer> q = new ArrayDeque<>(); //@7
    for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i); //@7
    int done = 0; //@8
    while (!q.isEmpty()) { //@9
        int u = q.poll(); //@10
        done++; //@11
        for (int v : adj.get(u)) { //@12
            indeg[v]--; //@13
            if (indeg[v] == 0) { //@14
                q.add(v); //@15
            }
        }
    }
    return done < n; //@16
}`,
  cppTraps: [
    'indeg[v]++;',
    'return done == n;',
  ],
  easy: [
    [6, 'Count incoming edges for each destination vertex.'],
    [11, 'Count every vertex successfully popped in topological order.'],
    [13, 'Decrement neighbor in-degrees as prerequisites finish.'],
    [16, 'If fewer than n nodes were popped, the stuck nodes prove a cycle exists.'],
  ],
  quiz: [
    { at: 2, q: 'After popping node 0, what is indeg[1]?', o: ['0', '1', '2'], a: 1, why: 'Node 1 still has the incoming cycle edge 3 -> 1.' },
    { at: 3, q: 'Why does done < n guarantee a directed cycle?', o: ['In a DAG every node eventually hits in-degree 0', 'BFS always skips 1 node', 'Stacks cannot hold cycles'], a: 0, why: 'Every finite DAG has a source, so Kahn pops all n nodes iff there is no cycle.' },
  ],
  build: {
    in: () => [4, [[0, 1], [1, 2], [2, 3], [3, 1]]],
    lines: [
      [6, 'Increment in-degree of destination v.', 'Now count each vertex popped from the queue.'],
      [11, 'Increment done for each popped node.', 'Now decrement neighbor in-degrees.'],
      [13, 'Decrement indeg[v] when prerequisite u finishes.', 'Now check whether any nodes were left stuck.'],
      [16, 'Return True iff fewer than n nodes were processed.', 'Any stuck node proves a directed cycle exists.'],
    ],
    traps: [
      [13, 'indeg[v]++;', 'indeg[v] += 1', 'Increasing in-degree prevents DAG nodes from unlocking, falsely flagging acyclic graphs.'],
      [16, 'return done == n;', 'return done == n', 'done == n means all nodes finished — that is acyclic, the exact opposite of a cycle!'],
    ],
  },
  want: 'True',
  more: [[[4, [[0, 1], [1, 2], [2, 3]]], 'False'], [[3, [[0, 1], [1, 2], [2, 0]]], 'True']],
  run(t) {
    const E = [[0, 1], [1, 2], [2, 3], [3, 1]];
    const indeg = [0, 2, 1, 1];
    t('Compute in-degrees', 'Edges 1→2→3→1 form a loop. Only node 0 starts with indeg = 0.', 7, graph('directed', [0, 1, 2, 3], E, { directed: true, hi: { 0: 'on' } }), arr('indeg', [...indeg], { hi: { 0: 'on' } }), arr('queue', [0]), vars({ done: 0, n: 4 }));
    indeg[1]--;
    t('Pop 0', 'Decrement indeg[1] from 2 to 1. No neighbor reached 0!', 13, graph('directed', [0, 1, 2, 3], E, { directed: true, hi: { 0: 'ok', 1: 'bad', 2: 'bad', 3: 'bad' }, ehi: { 1: 'bad', 2: 'bad', 3: 'bad' } }), arr('indeg', [...indeg], { hi: { 1: 'bad', 2: 'bad', 3: 'bad' } }), arr('queue', []), vars({ done: 1, n: 4 }));
    t('Queue empty early', 'done (1) < n (4): nodes 1, 2, and 3 are stuck in a cycle! Return True.', 16, graph('directed', [0, 1, 2, 3], E, { directed: true, hi: { 0: 'ok', 1: 'bad', 2: 'bad', 3: 'bad' }, ehi: { 1: 'bad', 2: 'bad', 3: 'bad' } }), arr('indeg', [...indeg], { hi: { 1: 'bad', 2: 'bad', 3: 'bad' } }), vars({ done: 1, cycle: 'True' }));
  },
});

// ---------- a135. Shortest Path in UG with unit weights ----------

addExt({
  n: 'a135', slug: 'shortest-path-ug-unit-weights',
  title: 'Shortest Path in UG with unit weights', topic: T, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/shortest-path-in-undirected-graph-with-unit-weights',
  ask: 'Given n nodes (0 to n - 1), undirected unit-weight edges, and source src, return shortest distances from src to every node (-1 if unreachable).',
  input: 'n = 5, edges = [[0,1],[0,2],[1,3],[2,3],[3,4]], src = 0',
  idea: 'Because every edge has weight 1, BFS visits nodes in increasing distance order. Set dist[src] = 0 (others -1) and assign dist[v] = dist[u] + 1 the first time v is reached.',
  time: 'O(V + E)', space: 'O(V)',
  code: `
def shortestPathUnitUG(n, edges, src):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    dist = [-1] * n
    dist[src] = 0
    q = deque([src])
    while q:
        u = q.popleft()
        for v in adj[u]:
            if dist[v] == -1:
                dist[v] = dist[u] + 1
                q.append(v)
    return dist`,
  cpp: C`
vector<int> shortestPathUnitUG(int n, vector<vector<int>>& edges, int src) { //@1
    vector<vector<int>> adj(n); //@2
    for (auto& e : edges) { //@3
        adj[e[0]].push_back(e[1]); //@4
        adj[e[1]].push_back(e[0]); //@5
    }
    vector<int> dist(n, -1); //@6
    dist[src] = 0; //@7
    queue<int> q; q.push(src); //@8
    while (!q.empty()) { //@9
        int u = q.front(); q.pop(); //@10
        for (int v : adj[u]) { //@11
            if (dist[v] == -1) { //@12
                dist[v] = dist[u] + 1; //@13
                q.push(v); //@14
            }
        }
    }
    return dist; //@15
}`,
  java: `
int[] shortestPathUnitUG(int n, int[][] edges, int src) { //@1
    List<List<Integer>> adj = new ArrayList<>(); //@2
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>()); //@2
    for (int[] e : edges) { //@3
        adj.get(e[0]).add(e[1]); //@4
        adj.get(e[1]).add(e[0]); //@5
    }
    int[] dist = new int[n]; //@6
    Arrays.fill(dist, -1); //@6
    dist[src] = 0; //@7
    Queue<Integer> q = new ArrayDeque<>(); q.add(src); //@8
    while (!q.isEmpty()) { //@9
        int u = q.poll(); //@10
        for (int v : adj.get(u)) { //@11
            if (dist[v] == -1) { //@12
                dist[v] = dist[u] + 1; //@13
                q.add(v); //@14
            }
        }
    }
    return dist; //@15
}`,
  cppTraps: [
    'dist[src] = 1;',
    'dist[v] = dist[u];',
  ],
  easy: [
    [7, 'Distance from source to itself is always 0.'],
    [12, 'dist[v] == -1 doubles as our unvisited check — the first visit is guaranteed shortest.'],
    [13, 'Each edge costs exactly 1, so set dist[v] = dist[u] + 1.'],
    [15, 'Unreachable nodes automatically keep their initial -1 value.'],
  ],
  quiz: [
    { at: 2, q: 'Why does BFS find shortest paths without a priority queue here?', o: ['Every edge has identical weight 1', 'The graph is a tree', 'Nodes are sorted'], a: 0, why: 'FIFO queue order naturally visits all nodes at distance d before any node at distance d + 1.' },
    { at: 4, q: 'Node 2 sees neighbor 3 already has dist[3] = 2. Should it update 3?', o: ['No — 3 was already reached in 2 edges', 'Yes, to 3', 'Yes, to 1'], a: 0, why: 'In unit-weight BFS, the first time a node is discovered always achieves its minimum distance.' },
  ],
  build: {
    in: () => [5, [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]], 0],
    lines: [
      [7, 'Initialize the source distance to 0.', 'Now check whether neighbor v is still undiscovered.'],
      [12, 'Only update v if it has not been reached yet.', 'Now compute its shortest distance from u.'],
      [13, 'Add 1 for the unit-weight edge (u, v).', 'BFS fills exact shortest distances in O(V + E).'],
    ],
    traps: [
      [7, 'dist[src] = 1;', 'dist[src] = 1', 'Starting dist[src] at 1 shifts every single shortest distance up by 1.'],
      [13, 'dist[v] = dist[u];', 'dist[v] = dist[u]', 'Forgetting + 1 leaves every reachable node at distance 0.'],
    ],
  },
  want: '[0, 1, 1, 2, 3]',
  more: [[[5, [[0, 1], [1, 2], [3, 4]], 0], '[0, 1, 2, -1, -1]']],
  run(t) {
    const E = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]];
    const adj = [[1, 2], [0, 3], [0, 3], [1, 2, 4], [3]];
    const dist = [0, -1, -1, -1, -1], q = [0], hi = { 0: 'on' };
    const g = () => graph('unit UG', [0, 1, 2, 3, 4], E, { hi: { ...hi } });
    t('Init distances', 'dist[0] = 0; all other nodes start at -1 (unvisited).', 8, g(), arr('dist', [...dist], { hi: { 0: 'on' } }), arr('queue', [...q]));
    while (q.length) {
      const u = q.shift();
      hi[u] = 'ok';
      const updated = [];
      for (const v of adj[u]) {
        if (dist[v] === -1) { dist[v] = dist[u] + 1; q.push(v); hi[v] = 'on'; updated.push(v); }
      }
      t(`Pop ${u} (dist=${dist[u]})`, updated.length ? `Set dist = ${dist[u] + 1} for [${updated.join(', ')}].` : `All neighbors of ${u} already have shortest distances.`, 13, g(), arr('dist', [...dist], { hi: { [u]: 'ok' } }), arr('queue', [...q]));
    }
    t('Done', 'Shortest distances from 0: [0, 1, 1, 2, 3].', 15, g(), arr('dist', [...dist], { hi: { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'ok', 4: 'ok' } }));
  },
});

// ---------- a136. Shortest Path in DAG ----------

addExt({
  n: 'a136', slug: 'shortest-path-dag',
  title: 'Shortest Path in DAG', topic: T, diff: 'Medium',
  url: 'https://takeuforward.org/practice/dsa/shortest-path-in-dag',
  ask: 'Given a weighted DAG with n nodes, directed edges [u, v, w], and source src, return shortest distances from src to every node (-1 if unreachable).',
  input: 'n = 5, edges = [[0,1,2],[0,2,5],[1,2,1],[1,3,6],[2,3,2],[2,4,6],[3,4,1]], src = 0',
  idea: 'Topologically sort the DAG so every predecessor is finalized before its outgoing edges relax. Initialize dist[src] = 0 (others ∞) and relax once in topo order.',
  time: 'O(V + E)', space: 'O(V + E)',
  code: `
def shortestPathDAG(n, edges, src):
    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))
    seen = set()
    order = []
    def dfs(u):
        seen.add(u)
        for v, w in adj[u]:
            if v not in seen:
                dfs(v)
        order.append(u)
    for i in range(n):
        if i not in seen:
            dfs(i)
    order.reverse()
    dist = [inf] * n
    dist[src] = 0
    for u in order:
        if dist[u] != inf:
            for v, w in adj[u]:
                if dist[u] + w < dist[v]:
                    dist[v] = dist[u] + w
    return [-1 if d == inf else d for d in dist]`,
  cpp: C`
void dfs(int u, const vector<vector<pair<int, int>>>& adj, unordered_set<int>& seen, vector<int>& order) { //@7
    seen.insert(u); //@8
    for (auto [v, w] : adj[u]) { //@9
        if (!seen.count(v)) { //@10
            dfs(v, adj, seen, order); //@11
        }
    }
    order.push_back(u); //@12
}
vector<int> shortestPathDAG(int n, vector<vector<int>>& edges, int src) { //@1
    vector<vector<pair<int, int>>> adj(n); //@2
    for (auto& e : edges) { //@3
        adj[e[0]].push_back({e[1], e[2]}); //@4
    }
    unordered_set<int> seen; //@5
    vector<int> order; //@6
    for (int i = 0; i < n; i++) { //@13
        if (!seen.count(i)) { //@14
            dfs(i, adj, seen, order); //@15
        }
    }
    reverse(order.begin(), order.end()); //@16
    const int INF = 1e9; //@17
    vector<int> dist(n, INF); //@17
    dist[src] = 0; //@18
    for (int u : order) { //@19
        if (dist[u] != INF) { //@20
            for (auto [v, w] : adj[u]) { //@21
                if (dist[u] + w < dist[v]) { //@22
                    dist[v] = dist[u] + w; //@23
                }
            }
        }
    }
    for (int& d : dist) if (d == INF) d = -1; //@24
    return dist; //@24
}`,
  java: `
void dfs(int u, List<List<int[]>> adj, Set<Integer> seen, List<Integer> order) { //@7
    seen.add(u); //@8
    for (int[] e : adj.get(u)) { //@9
        if (!seen.contains(e[0])) { //@10
            dfs(e[0], adj, seen, order); //@11
        }
    }
    order.add(u); //@12
}
int[] shortestPathDAG(int n, int[][] edges, int src) { //@1
    List<List<int[]>> adj = new ArrayList<>(); //@2
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>()); //@2
    for (int[] e : edges) { //@3
        adj.get(e[0]).add(new int[]{e[1], e[2]}); //@4
    }
    Set<Integer> seen = new HashSet<>(); //@5
    List<Integer> order = new ArrayList<>(); //@6
    for (int i = 0; i < n; i++) { //@13
        if (!seen.contains(i)) { //@14
            dfs(i, adj, seen, order); //@15
        }
    }
    Collections.reverse(order); //@16
    int INF = 1_000_000_000; //@17
    int[] dist = new int[n]; //@17
    Arrays.fill(dist, INF); //@17
    dist[src] = 0; //@18
    for (int u : order) { //@19
        if (dist[u] != INF) { //@20
            for (int[] e : adj.get(u)) { //@21
                int v = e[0], w = e[1]; //@21
                if (dist[u] + w < dist[v]) { //@22
                    dist[v] = dist[u] + w; //@23
                }
            }
        }
    }
    for (int i = 0; i < n; i++) if (dist[i] == INF) dist[i] = -1; //@24
    return dist; //@24
}`,
  cppTraps: [
    '// forgot reverse(order.begin(), order.end());',
    'if (dist[u] + w > dist[v]) {',
  ],
  easy: [
    [16, 'Reverse DFS finish order so every predecessor appears before its outgoing edges.'],
    [18, 'Start source distance at 0 and all other distances at infinity.'],
    [20, 'Skip unreachable vertices so infinity + weight never gets relaxed.'],
    [23, 'Update dist[v] whenever path through u is strictly shorter.'],
  ],
  quiz: [
    { at: 2, q: 'Why does relaxing in topological order work in O(V + E)?', o: ['Every incoming edge to u is already finalized before u relaxes', 'DAGs have no weights', 'Edges are sorted'], a: 0, why: 'No later node can ever reach u again, so dist[u] is final when we process u.' },
    { at: 4, q: 'Node 2 initially had dist = 5 from 0→2. Why did it improve to 3?', o: ['Path 0→1→2 costs 2 + 1 = 3 < 5', 'Edge 0→2 was removed', 'Node 2 is the source'], a: 0, why: 'Relaxing node 1 discovers the shorter indirect path 0→1→2.' },
  ],
  build: {
    in: () => [5, [[0, 1, 2], [0, 2, 5], [1, 2, 1], [1, 3, 6], [2, 3, 2], [2, 4, 6], [3, 4, 1]], 0],
    lines: [
      [16, 'Reverse DFS finish order to get topological order.', 'Now seed the source distance at 0.'],
      [18, 'Set dist[src] = 0.', 'Now skip vertices that are unreachable from src.'],
      [20, 'Only relax edges leaving a reachable vertex.', 'Now compare candidate path against dist[v].'],
      [22, 'Relax only if going through u is strictly shorter.', 'Now store the improved distance.'],
      [23, 'Save the shorter distance dist[u] + w.', 'Single-pass topo relaxation finds exact shortest paths.'],
    ],
    traps: [
      [16, '// forget Collections.reverse(order)', 'pass', 'Relaxing in reverse topo order processes destinations before predecessors, missing shorter paths.'],
      [22, 'if (dist[u] + w > dist[v]) {', 'if dist[u] + w > dist[v]:', 'Checking > instead of < never replaces INF, leaving every distance unreachable.'],
    ],
  },
  want: '[0, 2, 3, 5, 6]',
  more: [[[5, [[0, 1, 3], [1, 2, 2], [3, 4, 1]], 0], '[0, 3, 5, -1, -1]']],
  run(t) {
    const E = [[0, 1, '2'], [0, 2, '5'], [1, 2, '1'], [1, 3, '6'], [2, 3, '2'], [2, 4, '6'], [3, 4, '1']];
    const adj = [[[1, 2], [2, 5]], [[2, 1], [3, 6]], [[3, 2], [4, 6]], [[4, 1]], []];
    const order = [0, 1, 2, 3, 4];
    const dist = [0, Infinity, Infinity, Infinity, Infinity];
    const fmt = () => dist.map((d) => (d === Infinity ? '∞' : String(d)));
    const hi = { 0: 'on' };
    const g = (ehi = {}) => graph('weighted DAG', [0, 1, 2, 3, 4], E, { directed: true, hi: { ...hi }, ehi });
    t('Topological order ready', 'Unique topo order is [0, 1, 2, 3, 4]. Set dist[0] = 0.', 18, g(), arr('order', order), arr('dist', fmt(), { hi: { 0: 'on' } }));
    for (const u of order) {
      const improved = [];
      for (const [v, w] of adj[u]) {
        if (dist[u] + w < dist[v]) {
          const old = dist[v] === Infinity ? '∞' : dist[v];
          dist[v] = dist[u] + w;
          improved.push(`${v}: ${old}→${dist[v]}`);
          hi[v] = 'on';
        }
      }
      hi[u] = 'ok';
      const dhi = { [u]: 'ok' };
      t(`Relax from ${u}`, improved.length ? `Improved ${improved.join(', ')}.` : `No outgoing edges improve from ${u}.`, 23, g(), arr('order', order, { ptr: { u } }), arr('dist', fmt(), { hi: dhi }));
    }
    t('Done', 'Shortest DAG distances from 0: [0, 2, 3, 5, 6].', 24, g(), arr('dist', fmt(), { hi: { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'ok', 4: 'ok' } }));
  },
});
