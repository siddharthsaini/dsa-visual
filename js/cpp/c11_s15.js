// A2Z Step 15 — Graphs (26 problems):
// 323, 733, 542, 130, 1020, 127, 126, 711, 785, 210, 207, 802, 269,
// 1091, 1631, 787, 743, 1976, 1334, 1319, 947, 721, 305, 827, 778, 1192
import { addCpp } from './reg.js';
const C = String.raw;

addCpp({
  323: C`
int countComponents(int n, vector<vector<int>>& edges) { //@1
    vector<vector<int>> g(n); //@2
    for (auto& e : edges) { //@3
        g[e[0]].push_back(e[1]); g[e[1]].push_back(e[0]); //@4
    }
    unordered_set<int> seen; //@5
    int count = 0; //@11
    for (int i = 0; i < n; i++) { //@12
        if (!seen.count(i)) { //@13
            count++; //@14
            dfs(i, g, seen); //@15
        }
    }
    return count; //@16
}
void dfs(int u, const vector<vector<int>>& g, unordered_set<int>& seen) { //@6
    seen.insert(u); //@7
    for (int v : g[u]) { //@8
        if (!seen.count(v)) dfs(v, g, seen); //@9,10
    }
}`,

  733: C`
vector<vector<int>> floodFill(vector<vector<int>>& image, int sr, int sc, int color) { //@1
    int R = image.size(), C = image[0].size(); //@2
    int old = image[sr][sc]; //@3
    if (old == color) return image; //@4,5
    dfs(image, sr, sc, old, color, R, C); //@14
    return image; //@15
}
void dfs(vector<vector<int>>& image, int r, int c, int old, int color, int R, int C) { //@6
    if (r < 0 || r >= R || c < 0 || c >= C || image[r][c] != old) return; //@7,8
    image[r][c] = color; //@9
    dfs(image, r + 1, c, old, color, R, C); //@10
    dfs(image, r - 1, c, old, color, R, C); //@11
    dfs(image, r, c + 1, old, color, R, C); //@12
    dfs(image, r, c - 1, old, color, R, C); //@13
}`,

  542: C`
vector<vector<int>> updateMatrix(vector<vector<int>>& mat) { //@1
    int R = mat.size(), C = mat[0].size(); //@2
    queue<pair<int, int>> q; //@3
    for (int r = 0; r < R; r++) { //@4
        for (int c = 0; c < C; c++) { //@5
            if (mat[r][c] == 0) q.push({r, c}); //@6,7
            else mat[r][c] = -1; //@8,9
        }
    }
    int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}}; //@12
    while (!q.empty()) { //@10
        auto [r, c] = q.front(); q.pop(); //@11
        for (auto& d : dirs) { //@12
            int nr = r + d[0], nc = c + d[1]; //@12
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && mat[nr][nc] == -1) { //@13
                mat[nr][nc] = mat[r][c] + 1; //@14
                q.push({nr, nc}); //@15
            }
        }
    }
    return mat; //@16
}`,

  130: C`
vector<vector<char>> solve(vector<vector<char>>& board) { //@1
    int R = board.size(), C = board[0].size(); //@2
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
void dfs(vector<vector<char>>& board, int r, int c, int R, int C) { //@3
    if (r < 0 || r >= R || c < 0 || c >= C || board[r][c] != 'O') return; //@4,5
    board[r][c] = 'T'; //@6
    dfs(board, r + 1, c, R, C); dfs(board, r - 1, c, R, C); //@7
    dfs(board, r, c + 1, R, C); dfs(board, r, c - 1, R, C); //@7
}`,

  1020: C`
int numEnclaves(vector<vector<int>>& grid) { //@1
    int R = grid.size(), C = grid[0].size(); //@2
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
void dfs(vector<vector<int>>& grid, int r, int c, int R, int C) { //@3
    if (r < 0 || r >= R || c < 0 || c >= C || grid[r][c] == 0) return; //@4,5
    grid[r][c] = 0; //@6
    dfs(grid, r + 1, c, R, C); dfs(grid, r - 1, c, R, C); //@7
    dfs(grid, r, c + 1, R, C); dfs(grid, r, c - 1, R, C); //@7
}`,

  127: C`
int ladderLength(string beginWord, string endWord, vector<string>& wordList) { //@1
    unordered_set<string> words(wordList.begin(), wordList.end()); //@2
    if (!words.count(endWord)) return 0; //@3,4
    queue<pair<string, int>> q; //@5
    q.push({beginWord, 1}); //@5
    while (!q.empty()) { //@6
        auto [word, dist] = q.front(); q.pop(); //@7
        if (word == endWord) return dist; //@8,9
        for (size_t i = 0; i < word.size(); i++) { //@10
            string nxt = word; //@12
            for (char ch = 'a'; ch <= 'z'; ch++) { //@11
                nxt[i] = ch; //@12
                if (words.count(nxt)) { //@13
                    words.erase(nxt); //@14
                    q.push({nxt, dist + 1}); //@15
                }
            }
        }
    }
    return 0; //@16
}`,

  126: C`
vector<vector<string>> findLadders(string beginWord, string endWord, vector<string>& wordList) { //@1
    unordered_set<string> words(wordList.begin(), wordList.end()); //@2
    if (!words.count(endWord)) return {}; //@3,4
    unordered_map<string, vector<vector<string>>> layer; //@5
    layer[beginWord] = {{beginWord}}; //@6
    while (!layer.empty()) { //@7
        unordered_map<string, vector<vector<string>>> nxt; //@8
        for (auto& [w, paths] : layer) { //@9
            if (w == endWord) { //@10
                sort(paths.begin(), paths.end()); //@11
                return paths; //@11
            }
            for (size_t i = 0; i < w.size(); i++) { //@12
                string nw = w; //@14
                for (char ch = 'a'; ch <= 'z'; ch++) { //@13
                    nw[i] = ch; //@14
                    if (words.count(nw)) { //@15
                        for (auto& p : paths) { //@16
                            auto np = p; np.push_back(nw); //@17
                            nxt[nw].push_back(move(np)); //@17
                        }
                    }
                }
            }
        }
        for (auto& [k, _] : nxt) words.erase(k); //@18
        layer = move(nxt); //@19
    }
    return {}; //@20
}`,

  711: C`
int numDistinctIslands2(vector<vector<int>>& grid) { //@1
    int R = grid.size(), C = grid[0].size(); //@2
    set<vector<pair<int, int>>> shapes; //@19
    for (int r = 0; r < R; r++) { //@20
        for (int c = 0; c < C; c++) { //@21
            if (grid[r][c] == 1) { //@22
                vector<pair<int, int>> pts; //@23
                dfs(grid, r, c, pts, R, C); //@24
                shapes.insert(norm(pts)); //@25
            }
        }
    }
    return shapes.size(); //@26
}
void dfs(vector<vector<int>>& grid, int r, int c, vector<pair<int, int>>& pts, int R, int C) { //@3
    if (r < 0 || r >= R || c < 0 || c >= C || grid[r][c] == 0) return; //@4,5
    grid[r][c] = 0; //@6
    pts.push_back({r, c}); //@7
    dfs(grid, r + 1, c, pts, R, C); dfs(grid, r - 1, c, pts, R, C); //@8
    dfs(grid, r, c + 1, pts, R, C); dfs(grid, r, c - 1, pts, R, C); //@9
}
vector<pair<int, int>> norm(const vector<pair<int, int>>& pts) { //@10
    vector<vector<pair<int, int>>> forms; //@11
    int signs[4][2] = {{1, 1}, {1, -1}, {-1, 1}, {-1, -1}}; //@12
    for (auto& sg : signs) { //@12
        vector<pair<int, int>> a, b; //@13,14
        for (auto [r, c] : pts) { //@13,14
            a.push_back({sg[0] * r, sg[1] * c}); //@13
            b.push_back({sg[0] * c, sg[1] * r}); //@14
        }
        sort(a.begin(), a.end()); //@13
        sort(b.begin(), b.end()); //@14
        for (auto& s : {a, b}) { //@15
            auto [r0, c0] = s[0]; //@16
            vector<pair<int, int>> shifted; //@17
            for (auto [r, c] : s) shifted.push_back({r - r0, c - c0}); //@17
            forms.push_back(move(shifted)); //@17
        }
    }
    return *min_element(forms.begin(), forms.end()); //@18
}`,

  785: C`
bool isBipartite(vector<vector<int>>& graph) { //@1
    unordered_map<int, int> color; //@2
    for (int u = 0; u < (int)graph.size(); u++) { //@12
        if (!color.count(u) && !dfs(u, 0, graph, color)) //@13
            return false; //@14
    }
    return true; //@15
}
bool dfs(int u, int c, const vector<vector<int>>& graph, unordered_map<int, int>& color) { //@3
    color[u] = c; //@4
    for (int v : graph[u]) { //@5
        if (color.count(v)) { //@6
            if (color[v] == c) return false; //@7,8
        } else if (!dfs(v, 1 - c, graph, color)) { //@9
            return false; //@10
        }
    }
    return true; //@11
}`,

  210: C`
vector<int> findOrder(int numCourses, vector<vector<int>>& prerequisites) { //@1
    vector<vector<int>> g(numCourses); //@2
    for (auto& p : prerequisites) g[p[1]].push_back(p[0]); //@3,4
    vector<int> state(numCourses, 0), order; //@5,6
    for (int i = 0; i < numCourses; i++) { //@17
        if (state[i] == 0 && !dfs(i, g, state, order)) //@18
            return {}; //@19
    }
    reverse(order.begin(), order.end()); //@20
    return order; //@20
}
bool dfs(int u, const vector<vector<int>>& g, vector<int>& state, vector<int>& order) { //@7
    state[u] = 1; //@8
    for (int v : g[u]) { //@9
        if (state[v] == 1) return false; //@10,11
        if (state[v] == 0 && !dfs(v, g, state, order)) return false; //@12,13
    }
    state[u] = 2; //@14
    order.push_back(u); //@15
    return true; //@16
}`,

  207: C`
bool canFinish(int numCourses, vector<vector<int>>& prerequisites) { //@1
    vector<vector<int>> g(numCourses); //@2
    vector<int> indeg(numCourses, 0); //@3
    for (auto& p : prerequisites) { //@4
        g[p[1]].push_back(p[0]); //@5
        indeg[p[0]]++; //@6
    }
    queue<int> q; //@7
    for (int i = 0; i < numCourses; i++) //@7
        if (indeg[i] == 0) q.push(i); //@7
    int done = 0; //@8
    while (!q.empty()) { //@9
        int u = q.front(); q.pop(); //@10
        done++; //@11
        for (int v : g[u]) { //@12
            indeg[v]--; //@13
            if (indeg[v] == 0) q.push(v); //@14,15
        }
    }
    return done == numCourses; //@16
}`,

  802: C`
vector<int> eventualSafeNodes(vector<vector<int>>& graph) { //@1
    int n = graph.size(); //@2
    vector<int> state(n, 0), res; //@3,13
    for (int i = 0; i < n; i++) { //@14
        if (dfs(i, graph, state)) res.push_back(i); //@15,16
    }
    return res; //@17
}
bool dfs(int u, const vector<vector<int>>& graph, vector<int>& state) { //@4
    if (state[u] > 0) return state[u] == 2; //@5,6
    state[u] = 1; //@7
    for (int v : graph[u]) { //@8
        if (!dfs(v, graph, state)) return false; //@9,10
    }
    state[u] = 2; //@11
    return true; //@12
}`,

  269: C`
string alienOrder(vector<string>& words) { //@1
    unordered_set<char> chars; //@2
    for (auto& w : words) for (char ch : w) chars.insert(ch); //@3,4,5
    unordered_map<char, vector<char>> g; //@6
    unordered_map<char, int> indeg; //@7
    for (char ch : chars) indeg[ch] = 0; //@8,9
    for (int i = 0; i + 1 < (int)words.size(); i++) { //@10
        const string &a = words[i], &b = words[i + 1]; //@11
        if (a.size() > b.size() && a.compare(0, b.size(), b) == 0) return ""; //@12,13
        size_t lim = min(a.size(), b.size()); //@14
        for (size_t j = 0; j < lim; j++) { //@14
            if (a[j] != b[j]) { //@15
                g[a[j]].push_back(b[j]); //@16
                indeg[b[j]]++; //@17
                break; //@18
            }
        }
    }
    queue<char> q; //@19
    for (auto& [ch, d] : indeg) if (d == 0) q.push(ch); //@19
    string order; //@20
    while (!q.empty()) { //@21
        char u = q.front(); q.pop(); //@22
        order.push_back(u); //@23
        for (char v : g[u]) { //@24
            indeg[v]--; //@25
            if (indeg[v] == 0) q.push(v); //@26,27
        }
    }
    return order.size() == indeg.size() ? order : ""; //@28
}`,

  1091: C`
int shortestPathBinaryMatrix(vector<vector<int>>& grid) { //@1
    int n = grid.size(); //@2
    if (grid[0][0] == 1 || grid[n - 1][n - 1] == 1) //@3
        return -1; //@4
    queue<tuple<int, int, int>> q; //@5
    q.push({0, 0, 1}); //@5
    grid[0][0] = 1; //@6
    while (!q.empty()) { //@7
        auto [r, c, d] = q.front(); q.pop(); //@8
        if (r == n - 1 && c == n - 1) //@9
            return d; //@10
        for (int dr = -1; dr <= 1; dr++) { //@11
            for (int dc = -1; dc <= 1; dc++) { //@12
                int nr = r + dr, nc = c + dc; //@13
                if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] == 0) { //@14
                    grid[nr][nc] = 1; //@15
                    q.push({nr, nc, d + 1}); //@16
                }
            }
        }
    }
    return -1; //@17
}`,

  1631: C`
int minimumEffortPath(vector<vector<int>>& heights) { //@1
    int R = heights.size(), C = heights[0].size(); //@2
    vector<vector<int>> dist(R, vector<int>(C, INT_MAX)); //@3
    dist[0][0] = 0; //@4
    using T = tuple<int, int, int>; //@5
    priority_queue<T, vector<T>, greater<T>> pq; //@5
    pq.push({0, 0, 0}); //@5
    int dirs[4][2] = {{0, 1}, {0, -1}, {1, 0}, {-1, 0}}; //@12
    while (!pq.empty()) { //@6
        auto [d, r, c] = pq.top(); pq.pop(); //@7
        if (d > dist[r][c]) continue; //@8,9
        if (r == R - 1 && c == C - 1) //@10
            return d; //@11
        for (auto& dir : dirs) { //@12
            int nr = r + dir[0], nc = c + dir[1]; //@13
            if (nr >= 0 && nr < R && nc >= 0 && nc < C) { //@14
                int nd = max(d, abs(heights[nr][nc] - heights[r][c])); //@15
                if (nd < dist[nr][nc]) { //@16
                    dist[nr][nc] = nd; //@17
                    pq.push({nd, nr, nc}); //@18
                }
            }
        }
    }
    return 0; //@19
}`,

  787: C`
int findCheapestPrice(int n, vector<vector<int>>& flights, int src, int dst, int k) { //@1
    vector<int> dist(n, INT_MAX); //@2
    dist[src] = 0; //@3
    for (int i = 0; i <= k; i++) { //@4
        vector<int> nxt = dist; //@5
        for (auto& f : flights) { //@6
            int u = f[0], v = f[1], w = f[2]; //@6
            if (dist[u] != INT_MAX && dist[u] + w < nxt[v]) { //@7
                nxt[v] = dist[u] + w; //@8
            }
        }
        dist = move(nxt); //@9
    }
    return dist[dst] == INT_MAX ? -1 : dist[dst]; //@10
}`,

  743: C`
int networkDelayTime(vector<vector<int>>& times, int n, int k) { //@1
    vector<vector<pair<int, int>>> g(n + 1); //@2
    for (auto& e : times) g[e[0]].push_back({e[1], e[2]}); //@3,4
    vector<int> dist(n + 1, INT_MAX); //@5
    dist[k] = 0; //@6
    using P = pair<int, int>; //@7
    priority_queue<P, vector<P>, greater<P>> pq; //@7
    pq.push({0, k}); //@7
    while (!pq.empty()) { //@8
        auto [d, u] = pq.top(); pq.pop(); //@9
        if (d > dist[u]) continue; //@10,11
        for (auto [v, w] : g[u]) { //@12
            if (d + w < dist[v]) { //@13
                dist[v] = d + w; //@14
                pq.push({d + w, v}); //@15
            }
        }
    }
    int ans = *max_element(dist.begin() + 1, dist.end()); //@16
    return ans == INT_MAX ? -1 : ans; //@17
}`,

  1976: C`
int countPaths(int n, vector<vector<int>>& roads) { //@1
    const long long MOD = 1'000'000'007LL; //@2
    vector<vector<pair<int, int>>> g(n); //@3
    for (auto& r : roads) { //@4
        g[r[0]].push_back({r[1], r[2]}); //@5
        g[r[1]].push_back({r[0], r[2]}); //@6
    }
    vector<long long> dist(n, LLONG_MAX), ways(n, 0); //@7,8
    dist[0] = 0; //@9
    ways[0] = 1; //@10
    using P = pair<long long, int>; //@11
    priority_queue<P, vector<P>, greater<P>> pq; //@11
    pq.push({0, 0}); //@11
    while (!pq.empty()) { //@12
        auto [d, u] = pq.top(); pq.pop(); //@13
        if (d > dist[u]) continue; //@14,15
        for (auto [v, w] : g[u]) { //@16
            long long nd = d + w; //@17
            if (nd < dist[v]) { //@18
                dist[v] = nd; //@19
                ways[v] = ways[u]; //@20
                pq.push({nd, v}); //@21
            } else if (nd == dist[v]) { //@22
                ways[v] = (ways[v] + ways[u]) % MOD; //@23
            }
        }
    }
    return (int)ways[n - 1]; //@24
}`,

  1334: C`
int findTheCity(int n, vector<vector<int>>& edges, int t) { //@1
    const int INF = 1e9; //@2
    vector<vector<int>> d(n, vector<int>(n, INF)); //@2
    for (int i = 0; i < n; i++) //@3
        d[i][i] = 0; //@4
    for (auto& e : edges) { //@5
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

  1319: C`
int makeConnected(int n, vector<vector<int>>& connections) { //@1
    if ((int)connections.size() < n - 1) return -1; //@2,3
    vector<int> par(n); //@4
    iota(par.begin(), par.end(), 0); //@4
    int comps = n; //@10
    for (auto& c : connections) { //@11
        int ra = find(par, c[0]), rb = find(par, c[1]); //@12
        if (ra != rb) { //@13
            par[rb] = ra; //@14
            comps--; //@15
        }
    }
    return comps - 1; //@16
}
int find(vector<int>& par, int x) { //@5
    while (par[x] != x) { //@6
        par[x] = par[par[x]]; //@7
        x = par[x]; //@8
    }
    return x; //@9
}`,

  947: C`
int removeStones(vector<vector<int>>& stones) { //@1
    unordered_map<int, int> par; //@2
    for (auto& s : stones) { //@10
        int ra = find(par, s[0]), rb = find(par, s[1] + 10001); //@11
        if (ra != rb) par[rb] = ra; //@12,13
    }
    unordered_set<int> roots; //@14
    for (auto& s : stones) roots.insert(find(par, s[0])); //@14
    return (int)stones.size() - (int)roots.size(); //@15
}
int find(unordered_map<int, int>& par, int x) { //@3
    if (!par.count(x)) par[x] = x; //@4,5
    while (par[x] != x) { //@6
        par[x] = par[par[x]]; //@7
        x = par[x]; //@8
    }
    return x; //@9
}`,

  721: C`
vector<vector<string>> accountsMerge(vector<vector<string>>& accounts) { //@1
    int n = accounts.size(); //@2
    vector<int> par(n); //@3
    iota(par.begin(), par.end(), 0); //@3
    unordered_map<string, int> owner; //@9
    for (int i = 0; i < n; i++) { //@10
        for (size_t j = 1; j < accounts[i].size(); j++) { //@11
            const string& email = accounts[i][j]; //@11
            if (owner.count(email)) { //@12
                int ra = find(par, i), rb = find(par, owner[email]); //@13
                if (ra != rb) par[rb] = ra; //@14,15
            } else { //@16
                owner[email] = i; //@17
            }
        }
    }
    unordered_map<int, vector<string>> groups; //@18
    for (auto& [email, i] : owner) { //@19
        groups[find(par, i)].push_back(email); //@20
    }
    vector<vector<string>> res; //@21
    for (auto& [root, emails] : groups) { //@22
        sort(emails.begin(), emails.end()); //@23
        vector<string> merged = {accounts[root][0]}; //@23
        merged.insert(merged.end(), emails.begin(), emails.end()); //@23
        res.push_back(move(merged)); //@23
    }
    sort(res.begin(), res.end()); //@24
    return res; //@24
}
int find(vector<int>& par, int x) { //@4
    while (par[x] != x) { //@5
        par[x] = par[par[x]]; //@6
        x = par[x]; //@7
    }
    return x; //@8
}`,

  305: C`
vector<int> numIslands2(int m, int n, vector<vector<int>>& positions) { //@1
    unordered_map<int, int> par; //@2
    vector<int> ans; //@8
    int cnt = 0; //@9
    int dirs[4][2] = {{0, 1}, {0, -1}, {1, 0}, {-1, 0}}; //@17
    for (auto& p : positions) { //@10
        int r = p[0], c = p[1], key = r * n + c; //@11
        if (par.count(key)) { //@12
            ans.push_back(cnt); //@13
            continue; //@14
        }
        par[key] = key; //@15
        cnt++; //@16
        for (auto& d : dirs) { //@17
            int nr = r + d[0], nc = c + d[1], nk = nr * n + nc; //@18,19
            if (nr >= 0 && nr < m && nc >= 0 && nc < n && par.count(nk)) { //@20
                int ra = find(par, key), rb = find(par, nk); //@21
                if (ra != rb) { //@22
                    par[rb] = ra; //@23
                    cnt--; //@24
                }
            }
        }
        ans.push_back(cnt); //@25
    }
    return ans; //@26
}
int find(unordered_map<int, int>& par, int x) { //@3
    while (par[x] != x) { //@4
        par[x] = par[par[x]]; //@5
        x = par[x]; //@6
    }
    return x; //@7
}`,

  827: C`
int largestIsland(vector<vector<int>>& grid) { //@1
    int n = grid.size(); //@2
    unordered_map<int, int> size; //@3
    int cid = 2; //@9
    for (int r = 0; r < n; r++) { //@10
        for (int c = 0; c < n; c++) { //@11
            if (grid[r][c] == 1) { //@12
                size[cid] = dfs(grid, r, c, cid); //@13
                cid++; //@14
            }
        }
    }
    int best = 0; //@15
    for (auto& [_, v] : size) best = max(best, v); //@15
    int dirs[4][2] = {{0, 1}, {0, -1}, {1, 0}, {-1, 0}}; //@20
    for (int r = 0; r < n; r++) { //@16
        for (int c = 0; c < n; c++) { //@17
            if (grid[r][c] == 0) { //@18
                unordered_set<int> seen; //@19
                for (auto& d : dirs) { //@20
                    int nr = r + d[0], nc = c + d[1]; //@21
                    if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] > 1) //@22
                        seen.insert(grid[nr][nc]); //@23
                }
                int area = 1; //@24
                for (int id : seen) area += size[id]; //@24
                best = max(best, area); //@24
            }
        }
    }
    return best; //@25
}
int dfs(vector<vector<int>>& grid, int r, int c, int cid) { //@4
    int n = grid.size();
    if (r < 0 || r >= n || c < 0 || c >= n || grid[r][c] != 1) return 0; //@5,6
    grid[r][c] = cid; //@7
    return 1 + dfs(grid, r + 1, c, cid) + dfs(grid, r - 1, c, cid) + dfs(grid, r, c + 1, cid) + dfs(grid, r, c - 1, cid); //@8
}`,

  778: C`
int swimInWater(vector<vector<int>>& grid) { //@1
    int n = grid.size(); //@2
    using T = tuple<int, int, int>; //@3
    priority_queue<T, vector<T>, greater<T>> pq; //@3
    pq.push({grid[0][0], 0, 0}); //@3
    vector<vector<bool>> seen(n, vector<bool>(n, false)); //@4
    seen[0][0] = true; //@4
    int ans = 0; //@5
    int dirs[4][2] = {{0, 1}, {0, -1}, {1, 0}, {-1, 0}}; //@11
    while (!pq.empty()) { //@6
        auto [t, r, c] = pq.top(); pq.pop(); //@7
        ans = max(ans, t); //@8
        if (r == n - 1 && c == n - 1) //@9
            return ans; //@10
        for (auto& d : dirs) { //@11
            int nr = r + d[0], nc = c + d[1]; //@12
            if (nr >= 0 && nr < n && nc >= 0 && nc < n && !seen[nr][nc]) { //@13
                seen[nr][nc] = true; //@14
                pq.push({grid[nr][nc], nr, nc}); //@15
            }
        }
    }
    return ans; //@16
}`,

  1192: C`
vector<vector<int>> criticalConnections(int n, vector<vector<int>>& connections) { //@1
    vector<vector<int>> g(n); //@2
    for (auto& e : connections) { //@3
        g[e[0]].push_back(e[1]); //@4
        g[e[1]].push_back(e[0]); //@5
    }
    vector<int> tin(n, -1), low(n, 0); //@6,7
    vector<vector<int>> bridges; //@8
    int timer = 0; //@9
    dfs(0, -1, g, tin, low, bridges, timer); //@23
    return bridges; //@24
}
void dfs(int u, int par, const vector<vector<int>>& g, vector<int>& tin, vector<int>& low, vector<vector<int>>& bridges, int& timer) { //@10
    tin[u] = low[u] = timer++; //@11,12
    for (int v : g[u]) { //@13
        if (v == par) continue; //@14,15
        if (tin[v] == -1) { //@16
            dfs(v, u, g, tin, low, bridges, timer); //@17
            low[u] = min(low[u], low[v]); //@18
            if (low[v] > tin[u]) //@19
                bridges.push_back({u, v}); //@20
        } else { //@21
            low[u] = min(low[u], tin[v]); //@22
        }
    }
}`,
}, {
  323: [
    '// forget to mark u visited',
    'if (seen.count(i)) {',
  ],
  733: [
    'if (old != color) return image;',
    'if (r < 0 || r >= R || c < 0 || c >= C || image[r][c] == old) return;',
  ],
  542: [
    'if (mat[r][c] == 1) q.push({r, c});',
    'mat[nr][nc] = mat[r][c];',
  ],
  130: [
    'if (r > 0 && r < R - 1 && c > 0 && c < C - 1)',
    "if (board[r][c] == 'T') board[r][c] = 'X';",
  ],
  1020: [
    '// leave grid[r][c] as 1',
    'dfs(grid, r, 1, R, C); dfs(grid, r, C - 2, R, C);',
  ],
  127: [
    'if (!words.count(nxt)) {',
    'q.push({nxt, dist}); // without incrementing dist',
  ],
  126: [
    'if (!words.count(nw)) {',
    '// keep used words in dictionary',
  ],
  711: [
    '// forget to clear grid[r][c]',
    'forms.push_back(s); // forget origin shift',
  ],
  785: [
    'if (color[v] != c) return false;',
    'else if (!dfs(v, c, graph, color))',
  ],
  210: [
    'g[p[0]].push_back(p[1]);',
    'if (state[v] == 2) return false;',
  ],
  207: [
    'if (indeg[i] > 0) q.push(i);',
    'if (--indeg[v] >= 0) q.push(v);',
  ],
  802: [
    'return state[u] == 1;',
    'state[u] = 1;',
  ],
  269: [
    'if (a.size() < b.size() && b.compare(0, a.size(), a) == 0) return "";',
    'continue;',
  ],
  1091: [
    'if (grid[0][0] == 1 && grid[n - 1][n - 1] == 1)',
    'if (r == n - 1 || c == n - 1)',
  ],
  1631: [
    'int nd = d + abs(heights[nr][nc] - heights[r][c]);',
    'if (nd > dist[nr][nc]) {',
  ],
  787: [
    'for (int i = 0; i < k; i++) {',
    'if (nxt[u] != INT_MAX && nxt[u] + w < nxt[v]) {',
  ],
  743: [
    'if (d + w > dist[v]) {',
    'int ans = *min_element(dist.begin() + 1, dist.end());',
  ],
  1976: [
    'if (nd <= dist[v]) {',
    'ways[v] = (ways[v] + 1) % MOD;',
  ],
  1334: [
    'if (d[i][k] + d[k][j] > d[i][j])',
    'if (cnt < best) {',
  ],
  1319: [
    'if ((int)connections.size() < n) return -1;',
    'return comps;',
  ],
  947: [
    'int ra = find(par, s[0]), rb = find(par, s[1]);',
    'return roots.size();',
  ],
  721: [
    'groups[i].push_back(email);',
    'merged.insert(merged.end(), emails.begin(), emails.end());',
  ],
  305: [
    'if (!par.count(key)) {',
    'if (par.count(nk)) {',
  ],
  827: [
    'int best = 0;',
    'int area = 0; for (int id : seen) area += size[id]; best = max(best, area);',
  ],
  778: [
    'pq.push({0, 0, 0});',
    'ans = t;',
  ],
  1192: [
    'if (v == u) continue;',
    'if (low[v] >= tin[u])',
  ],
});
