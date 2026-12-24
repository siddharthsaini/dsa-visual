// Striver's A2Z DSA Sheet — Step 11 : Heaps (7) + Step 17 : Tries (2).
import { addA2Z } from './reg.js';
import { arr, list, map, ntree, vars, all } from '../trace.js';
import { flat } from '../build-run.js';
import { listOf } from '../pyrun.js';

const HE = 'Step 11 : Heaps [Learning, Medium, Hard Problems]';
const TR = 'Step 17 : Tries';

// Helper to build a visual 0/1 bitwise trie node tree for ntree()
function makeBitTrie(nums, top) {
  const root = { label: '·', kids: [] };
  const addNum = (x, markNew = true) => {
    let node = root;
    const made = [];
    for (let b = top; b >= 0; b--) {
      const bit = String((x >> b) & 1);
      let k = node.kids.find((c) => c.label === bit);
      if (!k) {
        k = { label: bit, kids: [] };
        node.kids.push(k);
        node.kids.sort((a, c) => a.label.localeCompare(c.label));
        if (markNew) made.push(k);
      }
      node = k;
    }
    node.end = true;
    return made;
  };
  const clear = (n = root) => { n.state = ''; n.kids.forEach(clear); };
  const traceXor = (x) => {
    clear();
    let node = root, val = 0;
    const picked = [];
    node.state = 'on';
    for (let b = top; b >= 0; b--) {
      const bit = (x >> b) & 1;
      const want = String(1 - bit);
      let k = node.kids.find((c) => c.label === want);
      if (k) {
        val |= (1 << b);
        k.state = 'ok';
        picked.push(want);
      } else {
        k = node.kids.find((c) => c.label === String(bit));
        k.state = 'on';
        picked.push(String(bit));
      }
      node = k;
    }
    return { val, partner: parseInt(picked.join(''), 2) };
  };
  return { root, addNum, clear, traceXor };
}

// ---------- Step 11 : Heaps ----------

addA2Z({
  n: 23, slug: 'merge-k-sorted-lists', title: 'Sort K sorted array', topic: HE, diff: 'Hard',
  ask: 'Merge k sorted linked lists into one sorted linked list and return its head.',
  input: 'lists = [[1, 4, 5], [1, 3, 4], [2, 6]]',
  idea: 'At any moment the next smallest value must be one of the current list heads. Keep those heads in a min-heap, pop the smallest, and push its next node.',
  time: 'O(N log k)', space: 'O(k)',
  code: `
def mergeKLists(lists):
    cur = list(lists)
    heap = []
    for i, node in enumerate(cur):
        if node:
            heappush(heap, (node.val, i))
    head = None
    tail = None
    while heap:
        val, i = heappop(heap)
        node = cur[i]
        cur[i] = node.next
        if cur[i]:
            heappush(heap, (cur[i].val, i))
        if head is None:
            head = node
            tail = node
        else:
            tail.next = node
            tail = node
    return head`,
  java: `
ListNode mergeKLists(ListNode[] lists) { //@1
    ListNode[] cur = lists.clone(); //@2
    PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[0] - b[0]); //@3
    for (int i = 0; i < cur.length; i++) { //@4
        ListNode node = cur[i]; //@4
        if (node != null) { //@5
            heap.add(new int[]{node.val, i}); //@6
        }
    }
    ListNode head = null; //@7
    ListNode tail = null; //@8
    while (!heap.isEmpty()) { //@9
        int[] top = heap.poll(); //@10
        int i = top[1]; //@10
        ListNode node = cur[i]; //@11
        cur[i] = node.next; //@12
        if (cur[i] != null) { //@13
            heap.add(new int[]{cur[i].val, i}); //@14
        }
        if (head == null) { //@15
            head = node; //@16
            tail = node; //@17
        } else { //@18
            tail.next = node; //@19
            tail = node; //@20
        }
    }
    return head; //@21
}`,
  easy: [
    [6, 'Put each non-empty list head (its value and list index) into a min-heap so the smallest head is always on top.'],
    [14, 'Each time we pop the smallest head, advance that list pointer and push its new head if one exists.'],
    [21, 'Link the popped node onto the growing output list until the heap is empty.'],
  ],
  quiz: [
    { at: 2, q: 'Why does the heap store (node.val, i) instead of just node.val?', o: ['To remember which list pointer to advance when popped', 'To store the list length', 'To sort lists in reverse order'], a: 0, why: 'When (val, i) is popped, index i tells us which list in cur to take the node from and advance to node.next.' },
    { at: 5, q: 'After popping node 1 from list 1, what goes into the heap?', o: ['All remaining nodes of list 1', 'Only node 4 (its next node)', 'Nothing until all lists are empty'], a: 1, why: 'Only the new front of that list needs to compete with the other list heads, keeping heap size at most k.' },
  ],
  build: {
    in: () => [[listOf([1, 4, 5]), listOf([1, 3, 4]), listOf([2, 6])]],
    out: (_, r) => (r ? flat(r) : r),
    lines: [
      [5, 'Some input lists might be empty. Guard before pushing.', 'Empty lists are skipped so we never read val from None.'],
      [6, 'Put each non-empty list head into the min-heap.', 'All starting heads sit in the heap, ordered by value.'],
      [10, 'Take the smallest current head off the top of the heap.', 'We have the next smallest list index for the merged list.'],
      [14, 'Feed the successor of that popped node into the heap.', 'The list advances so its next value stays in the race.'],
      [19, 'Link the new node onto the end of the merged chain.', 'Every popped node is spliced onto tail in sorted order.'],
    ],
    traps: [
      [14, 'heap.add(new int[]{top[0], i});', 'heappush(heap, (val, i))', 'This pushes the old value back instead of the new head cur[i].val.'],
      [19, 'head = node;', 'head = node', 'This overwrites head every step, discarding everything merged before it.'],
    ],
    view: { hide: ['lists', 'cur', 'head', 'tail'] },
  },
  want: '[1, 1, 2, 3, 4, 4, 5, 6]',
  more: [
    [() => [[listOf([2, 5]), listOf([]), listOf([1, 3])]], '[1, 2, 3, 5]'],
    [() => [[listOf([7, 9])]], '[7, 9]'],
    [() => [[]], 'None'],
  ],
  run(t) {
    const src = [[1, 4, 5], [1, 3, 4], [2, 6]];
    const ptr = [0, 0, 0];
    const heap = [[1, 0], [1, 1], [2, 2]];
    const out = [];
    const showLists = (hi = {}) => src.map((l, i) => list(`list ${i + 1}`, l, { ptr: ptr[i] < l.length ? { h: ptr[i] } : {}, hi: hi[i] || {} }));
    const fmtHeap = (h) => h.map(([v, i]) => `${v} (L${i + 1})`);
    t('Seed the heap', 'Push the head of every non-empty list into the min-heap: 1 (L1), 1 (L2), 2 (L3).', 6, ...showLists({ 0: { 0: 'on' }, 1: { 0: 'on' }, 2: { 0: 'on' } }), arr('heap', fmtHeap(heap), { wide: true }), list('merged', out));
    while (heap.length) {
      heap.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      const [val, i] = heap.shift();
      out.push(val);
      ptr[i]++;
      let note = `Pop smallest head ${val} from list ${i + 1} and append it to merged.`;
      const hi = { [i]: { [ptr[i] - 1]: 'ok' } };
      if (ptr[i] < src[i].length) {
        heap.push([src[i][ptr[i]], i]);
        heap.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
        note += ` Push its next node ${src[i][ptr[i]]}.`;
        hi[i][ptr[i]] = 'on';
      } else {
        note += ` List ${i + 1} is now exhausted.`;
      }
      t(`Pop ${val} (L${i + 1})`, note, 14, ...showLists(hi), arr('heap', fmtHeap(heap), { wide: true }), list('merged', out, { hi: { [out.length - 1]: 'ok' } }));
    }
    t('Done', 'Heap is empty and all 8 nodes are linked in sorted order.', 21, list('merged', out, { hi: all(out.length, 'ok') }));
  },
});

addA2Z({
  n: 621, slug: 'task-scheduler', title: 'Task Scheduler', topic: HE, diff: 'Medium',
  ask: 'Given tasks labeled by letters and a cooldown n between identical tasks, return the minimum number of intervals needed to finish all tasks.',
  input: 'tasks = ["A", "A", "A", "B", "B", "B"], n = 2',
  idea: 'Always run the available task with the highest remaining count using a max-heap. Park any unfinished task in a cooldown queue until time + n.',
  time: 'O(total intervals × log 26)', space: 'O(26)',
  code: `
def leastInterval(tasks, n):
    counts = Counter(tasks)
    heap = [-c for c in counts.values()]
    heap.sort()
    q = deque()
    time = 0
    while heap or q:
        time += 1
        if heap:
            left = heappop(heap) + 1
            if left < 0:
                q.append((left, time + n))
        if q and q[0][1] == time:
            heappush(heap, q.popleft()[0])
    return time`,
  java: `
int leastInterval(char[] tasks, int n) { //@1
    int[] counts = new int[26]; //@2
    for (char c : tasks) counts[c - 'A']++; //@2
    PriorityQueue<Integer> heap = new PriorityQueue<>(); //@3
    for (int c : counts) if (c > 0) heap.add(-c); //@3,4
    Queue<int[]> q = new LinkedList<>(); //@5
    int time = 0; //@6
    while (!heap.isEmpty() || !q.isEmpty()) { //@7
        time++; //@8
        if (!heap.isEmpty()) { //@9
            int left = heap.poll() + 1; //@10
            if (left < 0) { //@11
                q.add(new int[]{left, time + n}); //@12
            }
        }
        if (!q.isEmpty() && q.peek()[1] == time) { //@13
            heap.add(q.poll()[0]); //@14
        }
    }
    return time; //@15
}`,
  easy: [
    [5, 'Count each task and put negative counts in a min-heap so the most frequent task is always at the top.'],
    [12, 'Each tick, run the top task and if it still has copies left, put it in the cooldown queue until time + n.'],
    [14, 'When the front task in the queue finishes cooling down, push it back into the heap.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we always pick the task with the largest remaining count?', o: ['It finishes fastest in memory', 'It is most likely to force idle gaps later if delayed', 'So the queue stays sorted alphabetically'], a: 1, why: 'Delaying the most frequent task squeezes its remaining copies together at the end, creating unnecessary idle slots.' },
    { at: 5, q: 'Why does a cooldown queue work in FIFO order without needing a second heap?', o: ['Every task is added with the same cooldown offset n as time increases', 'Tasks always finish in one tick', 'Python deque sorts itself'], a: 0, why: 'Because time strictly increases by 1 and every cooldown is time + n, wake-up times are naturally sorted.' },
  ],
  build: {
    in: () => [['A', 'A', 'A', 'B', 'B', 'B'], 2],
    lines: [
      [3, 'Store negated frequencies so Python’s min-heap acts like a max-heap.', 'The heap holds the most urgent remaining counts first.'],
      [8, 'Advance the clock by one interval each loop.', 'Every iteration simulates one CPU slot (task or idle).'],
      [10, 'Run the most frequent ready task by lowering its remaining count.', 'Adding 1 to a negative count reduces its remaining copies.'],
      [12, 'If copies remain, park it in the queue until its cooldown expires.', 'The task waits until time + n before re-entering the heap.'],
      [14, 'Move the cooled task back into the ready heap.', 'Tasks become eligible again right on schedule.'],
    ],
    traps: [
      [10, 'int left = heap.poll() - 1;', 'left = heappop(heap) - 1', 'Because counts are negative, subtracting 1 increases remaining work and runs forever.'],
      [12, 'q.add(new int[]{left, time + n - 1});', 'q.append((left, time + n - 1))', 'This wakes the task one tick too early, violating the cooldown gap of n.'],
    ],
    view: { hide: ['tasks', 'counts'] },
  },
  want: '8',
  more: [
    [[['A', 'A', 'A', 'B', 'B', 'B'], 0], '6'],
    [[['A', 'A', 'A', 'B', 'B', 'B', 'C', 'C'], 2], '8'],
    [[['A', 'A', 'A', 'A', 'B', 'C'], 2], '10'],
  ],
  run(t) {
    const tasks = ['A', 'A', 'A', 'B', 'B', 'B'], n = 2;
    const heap = [-3, -3], q = [], timeline = [];
    let time = 0;
    t('Count & negate', 'A appears 3 times, B appears 3 times. Negate them for a min-heap acting as a max-heap.', 4, arr('tasks', tasks), arr('heap', heap), arr('cooldown q', q, { wide: true }), vars({ n, time }));
    while (heap.length || q.length) {
      time++;
      let ran = 'idle', note = '';
      if (heap.length) {
        heap.sort((a, b) => a - b);
        const left = heap.shift() + 1;
        ran = 'run';
        if (left < 0) {
          q.push([left, time + n]);
          note = `Run most frequent task (${left} left). Park until t=${time + n}.`;
        } else {
          note = 'Run last copy of a task (finished!).';
        }
      } else {
        note = 'No task ready — CPU idles for this slot.';
      }
      if (q.length && q[0][1] === time) {
        const [back] = q.shift();
        heap.push(back);
        heap.sort((a, b) => a - b);
        note += ` Task (${back}) finishes cooldown and re-enters heap.`;
      }
      timeline.push(ran);
      t(`t = ${time}: ${ran}`, note, ran === 'idle' ? 8 : 12,
        arr('heap', heap),
        arr('cooldown q', q.map(([c, r]) => `${c} @t${r}`), { wide: true }),
        arr('timeline', timeline, { hi: { [timeline.length - 1]: ran === 'idle' ? 'bad' : 'ok' } }),
        vars({ time, n }));
    }
    t('All tasks done', `Finished in ${time} intervals (6 work slots + 2 idle slots).`, 15, arr('timeline', timeline, { hi: Object.fromEntries(timeline.map((s, i) => [i, s === 'idle' ? 'bad' : 'ok'])) }), vars({ time }));
  },
});

addA2Z({
  n: 846, slug: 'hand-of-straights', title: 'Hands of Straights', topic: HE, diff: 'Medium',
  ask: 'Decide if cards can be rearranged into groups of groupSize consecutive cards.',
  input: 'hand = [1, 2, 3, 6, 2, 3, 4, 7, 8], groupSize = 3',
  idea: 'Count card frequencies and keep unique values in a min-heap. The smallest remaining card must start a consecutive run of length groupSize; if any card hits 0 out of order, it is impossible.',
  time: 'O(n log n)', space: 'O(n)',
  code: `
def isNStraightHand(hand, groupSize):
    if len(hand) % groupSize != 0:
        return False
    count = Counter(hand)
    heap = list(count.keys())
    heap.sort()
    while heap:
        first = heap[0]
        for x in range(first, first + groupSize):
            if count[x] == 0:
                return False
            count[x] -= 1
            if count[x] == 0:
                if x != heap[0]:
                    return False
                heappop(heap)
    return True`,
  java: `
boolean isNStraightHand(int[] hand, int groupSize) { //@1
    if (hand.length % groupSize != 0) { //@2
        return false; //@3
    }
    Map<Integer, Integer> count = new HashMap<>(); //@4
    for (int c : hand) count.put(c, count.getOrDefault(c, 0) + 1); //@4
    PriorityQueue<Integer> heap = new PriorityQueue<>(count.keySet()); //@5,6
    while (!heap.isEmpty()) { //@7
        int first = heap.peek(); //@8
        for (int x = first; x < first + groupSize; x++) { //@9
            if (count.getOrDefault(x, 0) == 0) { //@10
                return false; //@11
            }
            count.put(x, count.get(x) - 1); //@12
            if (count.get(x) == 0) { //@13
                if (x != heap.peek()) { //@14
                    return false; //@15
                }
                heap.poll(); //@16
            }
        }
    }
    return true; //@17
}`,
  easy: [
    [3, 'If the total card count is not divisible by groupSize, we can return False right away.'],
    [9, 'Always start a new straight from the smallest card still available on top of the min-heap.'],
    [16, 'If a card needed for the run is missing or runs out before a smaller card does, no valid grouping exists.'],
  ],
  quiz: [
    { at: 2, q: 'Why must the smallest remaining card always be the start of some group?', o: ['Because it has no smaller card left to precede it', 'Because groups are built largest first', 'To avoid sorting the heap'], a: 0, why: 'Nothing smaller exists, so it cannot be in the middle or end of any consecutive straight.' },
    { at: 4, q: 'If x hits count 0 while x != heap[0], why can we return False immediately?', o: ['A smaller card still has copies left, so a future run starting at heap[0] will hit the gap at x', 'The heap overflowed', 'groupSize must be even'], a: 0, why: 'Because heap[0] < x and heap[0] still needs to start a group, the hole at x makes completing that group impossible.' },
  ],
  build: {
    in: () => [[1, 2, 3, 6, 2, 3, 4, 7, 8], 3],
    lines: [
      [2, 'Quick check: can the total number of cards split evenly?', 'Impossible sizes are rejected before building any counts.'],
      [8, 'Pick the smallest available card to start the next straight.', 'Every group begins at heap[0].'],
      [10, 'What if the next consecutive card we need is missing?', 'A missing card stops immediately with False.'],
      [14, 'When a card hits 0, it must be the current smallest in the heap.', 'Running out of a larger card first leaves an unfillable hole.'],
      [16, 'Remove the exhausted smallest card from the heap.', 'The heap advances smoothly to the next group start.'],
    ],
    traps: [
      [14, 'if (x == heap.peek()) {', 'if x == heap[0]:', 'This rejects valid groups every time the starting card runs out first.'],
      [16, 'heap.remove(max(heap));', 'heap.pop()', 'heap.pop() removes the largest value from the end instead of the exhausted minimum at index 0.'],
    ],
    view: { hide: ['hand', 'first', 'x'] },
  },
  want: 'True',
  more: [
    [[[1, 2, 3, 4, 5], 4], 'False'],
    [[[1, 1, 2, 3], 2], 'False'],
    [[[2, 3, 4, 5], 2], 'True'],
  ],
  run(t) {
    const hand = [1, 2, 3, 6, 2, 3, 4, 7, 8], g = 3;
    const count = new Map();
    for (const c of hand) count.set(c, (count.get(c) || 0) + 1);
    const heap = [...count.keys()].sort((a, b) => a - b);
    const groups = [];
    t('Count & heapify', '9 cards divisible by 3. Put the 7 unique values in a min-heap.', 6, arr('hand', hand), map('count', count), arr('heap', heap), vars({ groupSize: g }));
    while (heap.length) {
      const first = heap[0], grp = [];
      for (let x = first; x < first + g; x++) {
        grp.push(x);
        count.set(x, count.get(x) - 1);
        if (count.get(x) === 0) heap.shift();
      }
      groups.push(grp.join('-'));
      t(`Build [${grp.join(', ')}]`, `Start at heap[0] = ${first}, decrement counts for ${grp.join(', ')}, and pop any exhausted front card.`, 16,
        map('count', count), arr('heap', heap), arr('groups', groups, { wide: true, hi: { [groups.length - 1]: 'ok' } }));
    }
    t('All cards grouped', 'Heap is empty! Every card belongs to a straight of 3: [1,2,3], [2,3,4], [6,7,8].', 17, arr('groups', groups, { wide: true, hi: all(groups.length, 'ok') }));
  },
});

addA2Z({
  n: 355, slug: 'design-twitter', title: 'Design twitter', topic: HE, diff: 'Medium',
  ask: 'Design a simplified Twitter with postTweet, getNewsFeed (10 most recent), follow, and unfollow.',
  input: 'post(1,5), feed(1), follow(1,2), post(2,6), feed(1), unfollow(1,2), feed(1)',
  idea: 'Store each user’s tweets with a global timestamp. For getNewsFeed, merge the newest tweet from the user and each followee using a max-heap, just like Merge k Sorted Lists.',
  time: 'O(k log k) per feed call', space: 'O(users + tweets)',
  code: `
class Twitter:
    def __init__(self):
        self.time = 0
        self.tweets = defaultdict(list)
        self.followees = defaultdict(set)
    def postTweet(self, userId, tweetId):
        self.time += 1
        self.tweets[userId].append((self.time, tweetId))
    def getNewsFeed(self, userId):
        users = set(self.followees[userId])
        users.add(userId)
        heap = []
        for u in users:
            tlist = self.tweets[u]
            if tlist:
                idx = len(tlist) - 1
                ts, tid = tlist[idx]
                heappush(heap, (-ts, tid, u, idx))
        feed = []
        while heap and len(feed) < 10:
            neg, tid, u, idx = heappop(heap)
            feed.append(tid)
            if idx > 0:
                ts, nxt = self.tweets[u][idx - 1]
                heappush(heap, (-ts, nxt, u, idx - 1))
        return feed
    def follow(self, followerId, followeeId):
        if followerId != followeeId:
            self.followees[followerId].add(followeeId)
    def unfollow(self, followerId, followeeId):
        self.followees[followerId].discard(followeeId)`,
  java: `
class Twitter { //@1
    int time = 0; //@2,3
    Map<Integer, List<int[]>> tweets = new HashMap<>(); //@4
    Map<Integer, Set<Integer>> followees = new HashMap<>(); //@5
    void postTweet(int userId, int tweetId) { //@6
        time++; //@7
        tweets.computeIfAbsent(userId, k -> new ArrayList<>()).add(new int[]{time, tweetId}); //@8
    }
    List<Integer> getNewsFeed(int userId) { //@9
        Set<Integer> users = new HashSet<>(followees.getOrDefault(userId, Set.of())); //@10
        users.add(userId); //@11
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> b[0] - a[0]); //@12
        for (int u : users) { //@13
            List<int[]> tlist = tweets.getOrDefault(u, List.of()); //@14
            if (!tlist.isEmpty()) { //@15
                int idx = tlist.size() - 1; //@16
                int[] t = tlist.get(idx); //@17
                heap.add(new int[]{t[0], t[1], u, idx}); //@18
            }
        }
        List<Integer> feed = new ArrayList<>(); //@19
        while (!heap.isEmpty() && feed.size() < 10) { //@20
            int[] cur = heap.poll(); //@21
            feed.add(cur[1]); //@22
            if (cur[3] > 0) { //@23
                int[] nxt = tweets.get(cur[2]).get(cur[3] - 1); //@24
                heap.add(new int[]{nxt[0], nxt[1], cur[2], cur[3] - 1}); //@25
            }
        }
        return feed; //@26
    }
    void follow(int followerId, int followeeId) { //@27
        if (followerId != followeeId) { //@28
            followees.computeIfAbsent(followerId, k -> new HashSet<>()).add(followeeId); //@29
        }
    }
    void unfollow(int followerId, int followeeId) { //@30
        followees.getOrDefault(followerId, new HashSet<>()).remove(followeeId); //@31
    }
}`,
  easy: [
    [8, 'Every tweet gets an increasing timestamp and is appended to its author’s list, so each list stays sorted.'],
    [18, 'To build a news feed, seed a max-heap with the newest tweet from the user and everyone they follow.'],
    [25, 'Pop the newest tweet up to 10 times, pushing the previous tweet from that same author back into the heap.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we avoid mutating self.followees[userId] when adding userId?', o: ['Users should not accidentally stay permanently following themselves', 'Sets cannot hold integers', 'To save timestamps'], a: 0, why: 'Copying into users prevents userId from being added to self.followees, keeping follow/unfollow clean.' },
    { at: 4, q: 'When we pop a tweet at index idx from user u, which tweet do we push next?', o: ['idx + 1', 'idx - 1 (the next older tweet by u)', 'All tweets by u'], a: 1, why: 'Tweets are appended oldest-to-newest, so walking backwards from the end merges them newest-first.' },
  ],
  build: {
    calls: [['postTweet', 1, 5], ['getNewsFeed', 1], ['follow', 1, 2], ['postTweet', 2, 6], ['getNewsFeed', 1], ['unfollow', 1, 2], ['getNewsFeed', 1]],
    quiet: ['postTweet', 'follow', 'unfollow'],
    lines: [
      [7, 'Stamp every new tweet with a strictly increasing clock value.', 'Tweets can be compared globally by recency.'],
      [11, 'A user always sees their own tweets in their news feed.', 'users includes both followees and the user themselves.'],
      [18, 'Push each user’s newest tweet into the max-heap (negate time).', 'The heap starts with the freshest tweet from each timeline.'],
      [21, 'Pop the single newest tweet across all followed users.', 'Each iteration picks the next most recent tweet.'],
      [25, 'Push the author’s previous tweet back into the heap.', 'The merge continues until 10 tweets are collected or heaps empty.'],
    ],
    traps: [
      [18, 'heap.add(new int[]{-t[0], t[1], u, idx});', 'heappush(heap, (ts, tid, u, idx))', 'Positive timestamps turn the min-heap oldest-first instead of newest-first.'],
      [25, 'heap.add(new int[]{nxt[0], nxt[1], cur[2], cur[3] + 1});', 'heappush(heap, (-ts, nxt, u, idx - 1 + 2))', 'Moving index forward instead of backward pushes past the end of the tweet list.'],
    ],
    view: { hide: ['users', 'tlist', 'userId', 'followerId', 'followeeId'] },
  },
  want: '[[5], [6, 5], [5]]',
  more: [
    [[['postTweet', 1, 10], ['postTweet', 1, 11], ['postTweet', 2, 12], ['follow', 1, 2], ['postTweet', 2, 13], ['getNewsFeed', 1], ['unfollow', 1, 2], ['getNewsFeed', 1]], '[[13, 12, 11, 10], [11, 10]]'],
    [[['follow', 1, 1], ['postTweet', 1, 7], ['unfollow', 1, 1], ['getNewsFeed', 1]], '[[7]]'],
  ],
  run(t) {
    t('postTweet(1, 5)', 'Global clock advances to 1. User 1 stores tweet 5 at t=1.', 8, map('tweets', { u1: '(t1, #5)' }), map('followees', { u1: '{}' }), vars({ time: 1 }));
    t('getNewsFeed(1)', 'Copy u1’s followees and add u1. Heap has [(-1, #5)]. Returns [5].', 11, arr('heap', ['t1 #5'], { wide: true, hi: { 0: 'on' } }), arr('feed', [5], { hi: { 0: 'ok' } }));
    t('follow(1, 2) & post(2, 6)', 'User 1 now follows user 2. User 2 posts #6 at t=2.', 8, map('tweets', { u1: '(t1, #5)', u2: '(t2, #6)' }), map('followees', { u1: '{2}' }), vars({ time: 2 }));
    t('getNewsFeed(1): seed & pop #6', 'Heap holds u2’s #6 (t2) and u1’s #5 (t1). Pop newest: #6.', 21, arr('heap', ['t2 #6', 't1 #5'], { wide: true, hi: { 0: 'on' } }), arr('feed', [6], { hi: { 0: 'ok' } }));
    t('getNewsFeed(1): pop #5', 'Next newest is #5. Feed for user 1 is [6, 5].', 26, arr('heap', ['t1 #5'], { wide: true, hi: { 0: 'on' } }), arr('feed', [6, 5], { hi: all(2, 'ok') }));
    t('unfollow(1, 2) & getNewsFeed(1)', 'Remove 2 from u1’s followees. Now only u1’s own tweets appear: [5].', 31, map('followees', { u1: '{}' }), arr('feed', [5], { hi: { 0: 'ok' } }));
  },
});

addA2Z({
  n: 703, slug: 'kth-largest-element-in-a-stream', title: 'Kth largest element in a stream of running integers', topic: HE, diff: 'Easy',
  ask: 'Design a class that accepts a stream of integers and returns the kth largest element after each addition.',
  input: 'k = 3, nums = [4, 5, 8, 2]; add(3), add(5), add(10), add(9), add(4)',
  idea: 'Keep a min-heap capped at size k. It always holds the k largest numbers seen so far, so its smallest element heap[0] is the kth largest overall.',
  time: 'O(log k) per add', space: 'O(k)',
  code: `
class KthLargest:
    def __init__(self):
        self.k = 0
        self.heap = []
    def init(self, k, nums):
        self.k = k
        self.heap = []
        for x in nums:
            self.add(x)
    def add(self, val):
        heappush(self.heap, val)
        if len(self.heap) > self.k:
            heappop(self.heap)
        return self.heap[0]`,
  java: `
class KthLargest { //@1
    int k = 0; //@2
    PriorityQueue<Integer> heap = new PriorityQueue<>(); //@3
    void init(int k, int[] nums) { //@4,5
        this.k = k; //@6
        this.heap.clear(); //@7
        for (int x : nums) { //@8
            add(x); //@9
        }
    }
    int add(int val) { //@10
        heap.add(val); //@11
        if (heap.size() > k) { //@12
            heap.poll(); //@13
        }
        return heap.peek(); //@14
    }
}`,
  easy: [
    [9, 'Initialize by pushing every starting number through the same add() method.'],
    [13, 'Keep the heap trimmed to at most k items by popping the smallest one whenever it grows too big.'],
    [14, 'Because the heap holds the k biggest values seen, its top heap[0] is the kth largest.'],
  ],
  quiz: [
    { at: 1, q: 'To track the kth LARGEST value efficiently, which type of heap should we keep?', o: ['A min-heap of size k', 'A max-heap of size k', 'A sorted list of all numbers'], a: 0, why: 'A min-heap quickly evicts anything smaller than the top k, leaving the kth largest right at index 0.' },
    { at: 4, q: 'When add(10) pushes 10 into heap [5, 5, 8] with k = 3, which element gets popped?', o: ['10', '8', '5'], a: 2, why: 'The smallest element (5) falls out of the top 3, leaving [5, 8, 10] with 5 at the top.' },
  ],
  build: {
    calls: [['init', 3, [4, 5, 8, 2]], ['add', 3], ['add', 5], ['add', 10], ['add', 9], ['add', 4]],
    quiet: ['init'],
    lines: [
      [9, 'Reuse add() for every initial element.', 'The starting numbers automatically respect the size-k cap.'],
      [11, 'Push the incoming value into the min-heap.', 'Every new stream value gets a chance to enter the top k.'],
      [12, 'When should we evict the smallest element?', 'Only values exceeding the k-element cap are removed.'],
      [14, 'Which slot of the min-heap holds the kth largest value?', 'heap[0] is the minimum of the k largest values.'],
    ],
    traps: [
      [12, 'if (heap.size() >= k) {', 'if len(self.heap) >= self.k:', 'This pops down to k - 1 elements, returning the (k - 1)th largest instead of the kth.'],
      [14, 'return Collections.max(heap);', 'return self.heap[-1]', 'The end of the heap array is not guaranteed to be the kth largest value.'],
    ],
    view: { hide: ['val', 'x'] },
  },
  want: '[4, 5, 5, 8, 8]',
  more: [
    [[['init', 1, []], ['add', -3], ['add', -2], ['add', -4], ['add', 0]], '[-3, -2, -2, 0]'],
    [[['init', 2, [5, 1]], ['add', 3], ['add', 6]], '[3, 5]'],
  ],
  run(t) {
    const k = 3, init = [4, 5, 8, 2], adds = [3, 5, 10, 9, 4];
    const heap = [], out = [];
    for (const x of init) {
      heap.push(x); heap.sort((a, b) => a - b);
      if (heap.length > k) heap.shift();
    }
    t('Initialize KthLargest(3, [4,5,8,2])', 'Push all 4 values and evict 2 so the min-heap holds the 3 largest: [4, 5, 8].', 9, arr('init', init), arr('min-heap (k=3)', heap, { hi: { 0: 'ok' } }), arr('answers', out));
    for (const v of adds) {
      heap.push(v); heap.sort((a, b) => a - b);
      const dropped = heap.length > k ? heap.shift() : null;
      out.push(heap[0]);
      t(`add(${v}) → ${heap[0]}`, dropped != null ? `Push ${v}, pop smallest (${dropped}). Top is now ${heap[0]}.` : `Push ${v}. Top is ${heap[0]}.`, 14,
        arr('min-heap (k=3)', heap, { hi: { 0: 'ok' } }), arr('answers', out, { hi: { [out.length - 1]: 'ok' } }), vars({ added: v, evicted: dropped ?? 'none' }));
    }
    t('Stream complete', 'Answers match [4, 5, 5, 8, 8] in O(log k) per update.', 14, arr('min-heap (k=3)', heap), arr('answers', out, { hi: all(out.length, 'ok') }));
  },
});

addA2Z({
  n: 295, slug: 'find-median-from-data-stream', title: 'Find Median from Data Stream', topic: HE, diff: 'Hard',
  ask: 'Design a structure that supports adding numbers from a stream and returning the median of all numbers added so far.',
  input: 'add(1), add(2), median, add(3), median, add(4), median',
  idea: 'Split the numbers into two heaps: a max-heap lo for the smaller half and a min-heap hi for the larger half. Keep them balanced so lo has equal size or 1 extra element.',
  time: 'O(log n) add, O(1) median', space: 'O(n)',
  code: `
class MedianFinder:
    def __init__(self):
        self.lo = []
        self.hi = []
    def addNum(self, num):
        heappush(self.lo, -num)
        heappush(self.hi, -heappop(self.lo))
        if len(self.hi) > len(self.lo):
            heappush(self.lo, -heappop(self.hi))
    def findMedian(self):
        if len(self.lo) > len(self.hi):
            return float(-self.lo[0])
        return (-self.lo[0] + self.hi[0]) / 2`,
  java: `
class MedianFinder { //@1
    PriorityQueue<Integer> lo = new PriorityQueue<>((a, b) -> b - a); //@2,3
    PriorityQueue<Integer> hi = new PriorityQueue<>(); //@4
    void addNum(int num) { //@5
        lo.add(num); //@6
        hi.add(lo.poll()); //@7
        if (hi.size() > lo.size()) { //@8
            lo.add(hi.poll()); //@9
        }
    }
    double findMedian() { //@10
        if (lo.size() > hi.size()) { //@11
            return lo.peek(); //@12
        }
        return (lo.peek() + hi.peek()) / 2.0; //@13
    }
}`,
  easy: [
    [7, 'Push every new number into the lower max-heap, then move its largest item over to the upper min-heap so ordering stays valid.'],
    [9, 'If the upper heap gets bigger than the lower heap, pull its smallest item back into the lower heap.'],
    [13, 'If odd count, the median is lo’s top; if even, average the tops of lo and hi.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we pass num through lo and immediately push -heappop(lo) into hi?', o: ['To ensure every value in lo is <= every value in hi', 'To sort the whole array', 'To remove duplicates'], a: 0, why: 'Shuttling through lo guarantees the max of lo never exceeds the min of hi.' },
    { at: 4, q: 'When lo = [-2, -1] and hi = [3], what is the median?', o: ['1', '2', '2.5'], a: 1, why: 'lo has 2 elements and hi has 1 (odd total), so the median is the top of lo: -(-2) = 2.' },
  ],
  build: {
    calls: [['addNum', 1], ['addNum', 2], ['findMedian'], ['addNum', 3], ['findMedian'], ['addNum', 4], ['findMedian']],
    quiet: ['addNum'],
    lines: [
      [6, 'Push the negated value into the lower max-heap.', 'lo stores the smaller half with largest value on top.'],
      [7, 'Forward lo’s largest item into the upper min-heap.', 'Now every element in lo is <= every element in hi.'],
      [8, 'Check if hi grew larger than lo.', 'Rebalancing keeps lo equal to hi or exactly 1 bigger.'],
      [11, 'Handle the odd-count case first.', 'When lo has one extra value, its top is the exact median.'],
      [13, 'Average the two middle values when counts are equal.', 'Remember to negate lo[0] before adding hi[0].'],
    ],
    traps: [
      [6, 'lo.add(-num);', 'heappush(self.lo, num)', 'Forgetting to negate num breaks max-heap ordering on the lower half.'],
      [13, 'return (-lo.peek() + hi.peek()) / 2.0;', 'return (self.lo[0] + self.hi[0]) / 2', 'lo stores negated values, so forgetting the minus sign averages the wrong number.'],
    ],
    view: { hide: ['num'] },
  },
  want: '[1.5, 2, 2.5]',
  more: [
    [[['addNum', 5], ['findMedian'], ['addNum', 1], ['findMedian'], ['addNum', 10], ['findMedian']], '[5, 3, 5]'],
    [[['addNum', -1], ['addNum', -2], ['findMedian'], ['addNum', -3], ['findMedian']], '[-1.5, -2]'],
  ],
  run(t) {
    const lo = [], hi = [], out = [];
    const show = () => [arr('lo (max-heap)', lo.map((x) => -x), { hi: lo.length ? { 0: 'on' } : {} }), arr('hi (min-heap)', hi, { hi: hi.length ? { 0: 'on' } : {} }), arr('medians', out)];
    const addN = (x) => {
      lo.push(-x); lo.sort((a, b) => a - b);
      hi.push(-lo.shift()); hi.sort((a, b) => a - b);
      if (hi.length > lo.length) { lo.push(-hi.shift()); lo.sort((a, b) => a - b); }
    };
    addN(1);
    t('addNum(1)', 'Push 1 → lo, shuttle → hi, rebalance back to lo. lo=[1], hi=[].', 9, ...show());
    addN(2);
    t('addNum(2)', 'Push 2 → lo, shuttle max (2) → hi. Balanced: lo=[1], hi=[2].', 7, ...show());
    out.push(1.5);
    t('findMedian() → 1.5', 'Even count: average top of lo (1) and top of hi (2) = 1.5.', 13, ...show());
    addN(3);
    t('addNum(3)', 'Push 3 → lo, shuttle → hi, rebalance pulls 2 back to lo. lo=[2, 1], hi=[3].', 9, ...show());
    out.push(2);
    t('findMedian() → 2', 'Odd count (lo bigger): return top of lo = 2.', 12, ...show());
    addN(4);
    t('addNum(4)', 'Push 4 → lo, shuttle max (4) → hi. Balanced: lo=[2, 1], hi=[3, 4].', 7, ...show());
    out.push(2.5);
    t('findMedian() → 2.5', 'Even count: (2 + 3) / 2 = 2.5.', 13, ...show());
  },
});

addA2Z({
  n: 347, slug: 'top-k-frequent-elements', title: 'K most frequent elements', topic: HE, diff: 'Medium',
  ask: 'Given an integer array nums and an integer k, return the k most frequent elements.',
  input: 'nums = [1, 1, 1, 2, 2, 3], k = 2',
  idea: 'Count frequencies in a map, then push (freq, num) pairs into a min-heap of size k. Whenever size exceeds k, pop the least frequent element.',
  time: 'O(n log k)', space: 'O(n)',
  code: `
def topKFrequent(nums, k):
    count = Counter(nums)
    heap = []
    for num, freq in count.items():
        heappush(heap, (freq, num))
        if len(heap) > k:
            heappop(heap)
    return [num for freq, num in heap]`,
  java: `
int[] topKFrequent(int[] nums, int k) { //@1
    Map<Integer, Integer> count = new HashMap<>(); //@2
    for (int x : nums) count.put(x, count.getOrDefault(x, 0) + 1); //@2
    PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[0] - b[0]); //@3
    for (var e : count.entrySet()) { //@4
        heap.add(new int[]{e.getValue(), e.getKey()}); //@5
        if (heap.size() > k) { //@6
            heap.poll(); //@7
        }
    }
    int[] ans = new int[k]; //@8
    for (int i = 0; i < k; i++) ans[i] = heap.poll()[1]; //@8
    return ans; //@8
}`,
  easy: [
    [2, 'Count how many times each number appears in nums.'],
    [7, 'Push (frequency, number) into a min-heap and evict the lowest frequency whenever the heap grows past k.'],
    [8, 'Only the k most frequent numbers survive inside the heap.'],
  ],
  quiz: [
    { at: 2, q: 'Why must freq come FIRST in the heap tuple (freq, num)?', o: ['So the heap orders entries by frequency rather than by value', 'Because nums can contain strings', 'To avoid using a Counter'], a: 0, why: 'Tuple comparison looks at the first element first, so putting freq first lets the min-heap evict the rarest element.' },
    { at: 4, q: 'When (1, 3) is pushed into [(2, 2), (3, 1)] with k = 2, what gets popped?', o: ['(3, 1)', '(2, 2)', '(1, 3)'], a: 2, why: '1 has the smallest frequency, so (1, 3) is immediately popped, leaving 2 and 1.' },
  ],
  build: {
    in: () => [[1, 1, 1, 2, 2, 3], 2],
    lines: [
      [5, 'Push the frequency first paired with the number.', 'The min-heap ranks candidates by rarity.'],
      [6, 'Keep the heap from holding more than k entries.', 'When size exceeds k, the weakest candidate must leave.'],
      [7, 'Evict the least frequent element from the top.', 'Only the k highest frequencies survive.'],
      [8, 'Extract just the numbers from the remaining heap entries.', 'We return the values, not their frequencies.'],
    ],
    traps: [
      [5, 'heap.add(new int[]{e.getKey(), e.getValue()});', 'heappush(heap, (num, freq))', 'Sorting by value instead of frequency drops the most frequent small numbers.'],
      [6, 'if (heap.size() < k) {', 'if len(heap) < k:', 'This evicts elements while the heap is still too small, losing valid top-k items.'],
    ],
    view: { hide: ['nums', 'num', 'freq'] },
  },
  want: '[2, 1]',
  more: [
    [[[4, 4, 4, 4, 6, 6, 6, 5, 5, 7], 2], '[6, 4]'],
    [[[9, 9, 9, 1], 1], '[9]'],
    [[[5, 5, 2, 2, 2, 8], 3], '[8, 2, 5]'],
  ],
  run(t) {
    const nums = [1, 1, 1, 2, 2, 3], k = 2;
    const count = new Map([[1, 3], [2, 2], [3, 1]]);
    const heap = [];
    t('Count frequencies', '1 appears 3 times, 2 appears 2 times, 3 appears 1 time.', 2, arr('nums', nums), map('count', count), vars({ k }));
    for (const [num, freq] of count) {
      heap.push([freq, num]);
      heap.sort((a, b) => a[0] - b[0]);
      const dropped = heap.length > k ? heap.shift() : null;
      const fmt = heap.map(([f, v]) => `f=${f}:${v}`);
      t(dropped ? `Push (f=${freq}:${num}), pop (f=${dropped[0]}:${dropped[1]})` : `Push (f=${freq}:${num})`,
        dropped ? `Heap exceeded size ${k}, so pop the rarest entry (f=${dropped[0]}:${dropped[1]}).` : `Heap has ${heap.length} ≤ ${k} entries.`,
        dropped ? 7 : 5,
        map('count', count, { hi: { [num]: 'on' } }), arr('min-heap', fmt, { wide: true, hi: { 0: 'on' } }), vars({ k }));
    }
    const ans = heap.map(([, v]) => v);
    t('Return survivors', `The ${k} most frequent elements are [${ans.join(', ')}].`, 8, arr('min-heap', heap.map(([f, v]) => `f=${f}:${v}`), { wide: true }), arr('ans', ans, { hi: all(ans.length, 'ok') }));
  },
});

// ---------- Step 17 : Tries ----------

addA2Z({
  n: 421, slug: 'maximum-xor-of-two-numbers-in-an-array', title: 'Maximum XOR of two numbers in an array', topic: TR, diff: 'Medium',
  ask: 'Given an integer array nums, return the maximum value of nums[i] ^ nums[j] across all pairs.',
  input: 'nums = [3, 10, 5, 25, 2, 8]',
  idea: 'Insert every number into a 0/1 bitwise trie from the highest bit down. For each number, greedily walk the opposite bit at every level to maximize the XOR.',
  time: 'O(n × bits)', space: 'O(n × bits)',
  code: `
def findMaximumXOR(nums):
    top = len(bin(max(nums))) - 3
    trie = [[-1, -1]]
    best = 0
    for x in nums:
        node = 0
        for b in range(top, -1, -1):
            bit = (x >> b) & 1
            if trie[node][bit] == -1:
                trie[node][bit] = len(trie)
                trie.append([-1, -1])
            node = trie[node][bit]
    for x in nums:
        node = 0
        val = 0
        for b in range(top, -1, -1):
            bit = (x >> b) & 1
            want = 1 - bit
            if trie[node][want] != -1:
                val = val | (1 << b)
                node = trie[node][want]
            else:
                node = trie[node][bit]
        best = max(best, val)
    return best`,
  java: `
int findMaximumXOR(int[] nums) { //@1
    int mx = 0; //@2
    for (int x : nums) mx = Math.max(mx, x); //@2
    int top = 31 - Integer.numberOfLeadingZeros(Math.max(1, mx)); //@2
    List<int[]> trie = new ArrayList<>(); //@3
    trie.add(new int[]{-1, -1}); //@3
    int best = 0; //@4
    for (int x : nums) { //@5
        int node = 0; //@6
        for (int b = top; b >= 0; b--) { //@7
            int bit = (x >> b) & 1; //@8
            if (trie.get(node)[bit] == -1) { //@9
                trie.get(node)[bit] = trie.size(); //@10
                trie.add(new int[]{-1, -1}); //@11
            }
            node = trie.get(node)[bit]; //@12
        }
    }
    for (int x : nums) { //@13
        int node = 0; //@14
        int val = 0; //@15
        for (int b = top; b >= 0; b--) { //@16
            int bit = (x >> b) & 1; //@17
            int want = 1 - bit; //@18
            if (trie.get(node)[want] != -1) { //@19
                val = val | (1 << b); //@20
                node = trie.get(node)[want]; //@21
            } else { //@22
                node = trie.get(node)[bit]; //@23
            }
        }
        best = Math.max(best, val); //@24
    }
    return best; //@25
}`,
  easy: [
    [12, 'Write every number into a 0/1 bitwise trie from its most significant bit down to bit 0.'],
    [20, 'To maximize XOR for x, greedily take the opposite bit branch whenever it exists and turn on bit b in val.'],
    [25, 'Track the largest XOR found across all numbers in nums.'],
  ],
  quiz: [
    { at: 2, q: 'Why do we insert and query bits from the highest bit (MSB) down to bit 0?', o: ['Because a single higher bit outweighs all lower bits combined', 'So the trie uses half the memory', 'Because XOR works right-to-left'], a: 0, why: '2^b > 2^(b-1) + ... + 1, so greedily winning the highest possible bit always beats any gain on lower bits.' },
    { at: 5, q: 'When querying x = 5 (00101), which branch yields XOR = 28 (11100)?', o: ['Follow 1-1-0-0-1 (25)', 'Follow 0-1-0-0-0 (8)', 'Follow 0-0-0-1-0 (2)'], a: 0, why: '5 (00101) XOR 25 (11001) differs in bits 4, 3, and 2, giving 11100 = 28.' },
  ],
  build: {
    in: () => [[3, 10, 5, 25, 2, 8]],
    lines: [
      [2, 'Find the index of the highest bit we need to check.', 'We only walk bits from the largest number’s MSB down to 0.'],
      [9, 'Create a new child node only when this bit branch does not exist yet.', 'Shared prefixes reuse the same trie path.'],
      [19, 'Prefer the opposite bit branch when searching for max XOR.', 'A differing bit contributes 1 to the XOR result.'],
      [20, 'Turn on bit b in val when we successfully take the opposite branch.', 'Each mismatch sets its exact power-of-two bit.'],
      [24, 'Keep the best XOR score seen across all numbers.', 'The global maximum survives at the end.'],
    ],
    traps: [
      [19, 'if (trie.get(node)[bit] != -1) {', 'if trie[node][bit] != -1:', 'Matching the same bit instead of the opposite bit yields 0 on every pair.'],
      [20, 'val = val | bit;', 'val = val | bit', 'This forgets to shift left by b, corrupting the XOR value.'],
    ],
    view: { hide: ['trie', 'node', 'b', 'bit', 'want'] },
  },
  want: '28',
  more: [
    [[[8, 10, 2]], '10'],
    [[[14, 15, 3]], '13'],
    [[[0]], '0'],
  ],
  run(t) {
    const nums = [3, 10, 5, 25, 2, 8], top = 4;
    const bt = makeBitTrie(nums, top);
    t('Empty bit trie', 'All numbers fit in 5 bits (max = 25 = 11001). Start at an empty root.', 3, ntree('bit trie', bt.root), arr('nums', nums));
    for (let i = 0; i < nums.length; i++) {
      const x = nums[i];
      bt.clear();
      const made = bt.addNum(x, true);
      made.forEach((k) => { k.state = 'ok'; });
      t(`Insert ${x} (${x.toString(2).padStart(5, '0')})`, `Walk bits 4→0 of ${x}. Created ${made.length} new branch node${made.length === 1 ? '' : 's'}.`, 12,
        ntree('bit trie', bt.root), arr('nums', nums, { hi: { [i]: 'on' } }));
    }
    let best = 0;
    for (const x of [3, 5, 25]) {
      const { val, partner } = bt.traceXor(x);
      best = Math.max(best, val);
      t(`Query ${x} ^ ${partner} = ${val}`, `Starting at ${x} (${x.toString(2).padStart(5, '0')}), greedily take opposite bits to reach ${partner} (${partner.toString(2).padStart(5, '0')}).`, 24,
        ntree('bit trie', bt.root), vars({ x, partner, xor: val, best }));
    }
    t('Maximum XOR = 28', 'Best pair is 5 (00101) ^ 25 (11001) = 28 (11100).', 25, ntree('bit trie', bt.root), vars({ best }));
  },
});

addA2Z({
  n: 1707, slug: 'maximum-xor-with-an-element-from-array', title: 'Maximum XOR With an Element From Array', topic: TR, diff: 'Hard',
  ask: 'For each query [x, limit], return the maximum x ^ num over all num in nums with num <= limit, or -1 if none qualify.',
  input: 'nums = [0, 1, 2, 3, 4], queries = [[3, 1], [1, 3], [5, 6]]',
  idea: 'Sort nums ascending and process queries offline in ascending order of limit. Insert eligible numbers into a 0/1 bitwise trie as limit rises, then greedily query the opposite bits.',
  time: 'O((n + q) × bits + sorting)', space: 'O(n × bits)',
  code: `
def maximizeXor(nums, queries):
    nums = sorted(nums)
    top = max(nums[-1], max(q[0] for q in queries))
    top = len(bin(top)) - 3
    order = sorted(range(len(queries)), key=lambda i: queries[i][1])
    trie = [[-1, -1]]
    ans = [-1] * len(queries)
    i = 0
    for qi in order:
        x, limit = queries[qi]
        while i < len(nums) and nums[i] <= limit:
            node = 0
            for b in range(top, -1, -1):
                bit = (nums[i] >> b) & 1
                if trie[node][bit] == -1:
                    trie[node][bit] = len(trie)
                    trie.append([-1, -1])
                node = trie[node][bit]
            i += 1
        if i == 0:
            continue
        node = 0
        val = 0
        for b in range(top, -1, -1):
            bit = (x >> b) & 1
            want = 1 - bit
            if trie[node][want] != -1:
                val = val | (1 << b)
                node = trie[node][want]
            else:
                node = trie[node][bit]
        ans[qi] = val
    return ans`,
  java: `
int[] maximizeXor(int[] nums, int[][] queries) { //@1
    Arrays.sort(nums); //@2
    int top = nums[nums.length - 1]; //@3
    for (int[] q : queries) top = Math.max(top, q[0]); //@3
    top = 31 - Integer.numberOfLeadingZeros(Math.max(1, top)); //@4
    Integer[] order = new Integer[queries.length]; //@5
    for (int k = 0; k < queries.length; k++) order[k] = k; //@5
    Arrays.sort(order, (a, b) -> queries[a][1] - queries[b][1]); //@5
    List<int[]> trie = new ArrayList<>(); //@6
    trie.add(new int[]{-1, -1}); //@6
    int[] ans = new int[queries.length]; //@7
    Arrays.fill(ans, -1); //@7
    int i = 0; //@8
    for (int qi : order) { //@9
        int x = queries[qi][0], limit = queries[qi][1]; //@10
        while (i < nums.length && nums[i] <= limit) { //@11
            int node = 0; //@12
            for (int b = top; b >= 0; b--) { //@13
                int bit = (nums[i] >> b) & 1; //@14
                if (trie.get(node)[bit] == -1) { //@15
                    trie.get(node)[bit] = trie.size(); //@16
                    trie.add(new int[]{-1, -1}); //@17
                }
                node = trie.get(node)[bit]; //@18
            }
            i++; //@19
        }
        if (i == 0) { //@20
            continue; //@21
        }
        int node = 0; //@22
        int val = 0; //@23
        for (int b = top; b >= 0; b--) { //@24
            int bit = (x >> b) & 1; //@25
            int want = 1 - bit; //@26
            if (trie.get(node)[want] != -1) { //@27
                val = val | (1 << b); //@28
                node = trie.get(node)[want]; //@29
            } else { //@30
                node = trie.get(node)[bit]; //@31
            }
        }
        ans[qi] = val; //@32
    }
    return ans; //@33
}`,
  easy: [
    [5, 'Sort nums and sort query indices by their limit so each number is inserted into the trie at most once.'],
    [19, 'Before answering query [x, limit], insert every remaining num <= limit into the 0/1 bitwise trie.'],
    [32, 'If nothing qualified, leave -1; otherwise walk the opposite bits to maximize x ^ num and store it at ans[qi].'],
  ],
  quiz: [
    { at: 1, q: 'Why do we sort query indices instead of answering queries in input order?', o: ['So numbers only enter the trie monotonically as limit increases', 'So x values are unique', 'To avoid creating a trie'], a: 0, why: 'Sorting offline by limit ensures we never have to delete numbers from the trie.' },
    { at: 3, q: 'What does i == 0 tell us right after the while loop?', o: ['All numbers are greater than limit, so the answer stays -1', 'The answer is 0', 'We reached the end of nums'], a: 0, why: 'No element <= limit was inserted, so the trie is empty and no valid pair exists.' },
  ],
  build: {
    in: () => [[0, 1, 2, 3, 4], [[3, 1], [1, 3], [5, 6]]],
    lines: [
      [5, 'Sort the query indices by ascending limit while keeping original positions.', 'Offline ordering lets the trie only grow.'],
      [11, 'Insert every number allowed by the current query’s limit.', 'Pointer i sweeps through sorted nums once.'],
      [20, 'Handle the case where no number satisfies num <= limit.', 'Skipping leaves the prefilled -1 in ans[qi].'],
      [27, 'Take the opposite bit branch whenever available in the trie.', 'Greedy MSB-first search gives the max XOR.'],
      [32, 'Write the answer back at the original query index qi.', 'Output matches the caller’s original query order.'],
    ],
    traps: [
      [11, 'while (i < nums.length && nums[i] < limit) {', 'while i < len(nums) and nums[i] <= limit - 1:', 'Using strict < skips numbers equal to limit, missing valid candidates.'],
      [32, 'ans[i] = val;', 'ans[i] = val', 'Writing to pointer i instead of query index qi puts answers in the wrong slots.'],
    ],
    view: { hide: ['trie', 'node', 'b', 'bit', 'want', 'queries', 'order'] },
  },
  want: '[3, 3, 7]',
  more: [
    [[[5, 2, 4, 6, 6, 3], [[12, 4], [8, 1], [6, 3]]], '[15, -1, 5]'],
    [[[0, 2], [[1, 0], [1, 2]]], '[1, 3]'],
  ],
  run(t) {
    const nums = [0, 1, 2, 3, 4];
    const queries = [[3, 1], [1, 3], [5, 6]];
    const top = 2; // bits 2,1,0 hold 0..7
    const bt = makeBitTrie(nums, top);
    const ans = [-1, -1, -1];
    let i = 0;
    t('Sort nums & queries', 'Sorted nums = [0,1,2,3,4]. Process queries by limit: 1, then 3, then 6. 3 bits suffice (max = 5).', 5,
      ntree('bit trie', bt.root), arr('nums', nums), arr('queries', queries.map(([x, m]) => `(${x}, ≤${m})`), { wide: true }), arr('ans', ans));
    for (let qi = 0; qi < queries.length; qi++) {
      const [x, limit] = queries[qi];
      bt.clear();
      const added = [];
      while (i < nums.length && nums[i] <= limit) {
        bt.addNum(nums[i], true).forEach((k) => { k.state = 'ok'; });
        added.push(nums[i]);
        i++;
      }
      t(`Insert nums <= ${limit}`, `Added [${added.join(', ')}] into the bit trie before answering query (${x}, ≤${limit}).`, 19,
        ntree('bit trie', bt.root), arr('nums', nums, { ptr: i <= nums.length && i > 0 ? { i: i - 1 } : {}, hi: Object.fromEntries(Array.from({ length: i }, (_, k) => [k, 'ok'])) }), arr('ans', ans));
      const { val, partner } = bt.traceXor(x);
      ans[qi] = val;
      t(`Query (${x}, ≤${limit}) → ${val}`, `Best match in trie for ${x} (${x.toString(2).padStart(3, '0')}) is ${partner} (${partner.toString(2).padStart(3, '0')}), XOR = ${val}.`, 32,
        ntree('bit trie', bt.root), arr('ans', ans, { hi: { [qi]: 'ok' } }), vars({ x, limit, partner, xor: val }));
    }
    t('All queries answered', 'Final answers in original query order: [3, 3, 7].', 33, ntree('bit trie', bt.root), arr('ans', ans, { hi: all(ans.length, 'ok') }));
  },
});
