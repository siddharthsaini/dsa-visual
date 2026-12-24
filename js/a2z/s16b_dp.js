// Step 16 (part B): Dynamic Programming — Wildcard Matching, Stocks, LIS, Partitions & Grids (15 problems)
import { addA2Z } from './reg.js';
import { arr, grid, ivals, map, rng, vars } from '../trace.js';

const DP = 'Step 16 : Dynamic Programming [Patterns and Problems]';

addA2Z({
  n: 44, slug: 'wildcard-matching', title: 'Wildcard Matching', topic: DP, diff: 'Hard',
  ask: 'Match a string s against a pattern p where "?" matches any single letter and "*" matches any sequence of letters (including empty). Return True if the entire string matches.',
  input: 's = "adceb", p = "*a*b"',
  idea: 'Build a DP table where dp[i][j] means the first i letters of s match the first j characters of p. A "*" can either match nothing (look left) or eat one more letter of s (look up).',
  time: 'O(m · n)', space: 'O(m · n)',
  code: `
def isMatch(s, p):
    m, n = len(s), len(p)
    dp = [[False] * (n + 1) for _ in range(m + 1)]
    dp[0][0] = True
    for j in range(1, n + 1):
        if p[j - 1] == "*":
            dp[0][j] = dp[0][j - 1]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if p[j - 1] == "*":
                dp[i][j] = dp[i - 1][j] or dp[i][j - 1]
            elif p[j - 1] == "?" or s[i - 1] == p[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
    return dp[m][n]`,
  java: `
class Solution {
    public boolean isMatch(String s, String p) { //@1
        int m = s.length(), n = p.length(); //@2
        boolean[][] dp = new boolean[m + 1][n + 1]; //@3
        dp[0][0] = true; //@4
        for (int j = 1; j <= n; j++) { //@5
            if (p.charAt(j - 1) == '*') { //@6
                dp[0][j] = dp[0][j - 1]; //@7
            }
        }
        for (int i = 1; i <= m; i++) { //@8
            for (int j = 1; j <= n; j++) { //@9
                if (p.charAt(j - 1) == '*') { //@10
                    dp[i][j] = dp[i - 1][j] || dp[i][j - 1]; //@11
                } else if (p.charAt(j - 1) == '?' || s.charAt(i - 1) == p.charAt(j - 1)) { //@12
                    dp[i][j] = dp[i - 1][j - 1]; //@13
                }
            }
        }
        return dp[m][n]; //@14
    }
}`,
  easy: [
    [4, 'An empty string always matches an empty pattern.'],
    [7, 'Leading "*" characters can match nothing, so they carry True along the top row.'],
    [11, 'A "*" matches either one more letter of s (up) or zero letters (left).'],
    [13, 'A "?" or matching letter copies the diagonal result from before both characters.'],
  ],
  quiz: [
    { at: 2, q: 'Why can dp[0][1] be True for p = "*a*b"?', o: ['"*" can match the empty string', '"a" matches empty'], a: 0, why: 'A star may represent zero characters, so an empty s matches "*".' },
    { at: 5, q: 'When p[j - 1] is "*", which two neighbours do we check?', o: ['Left and diagonal', 'Up and left'], a: 1, why: 'Left skips the "*" (empty match); up lets the "*" swallow s[i - 1].' },
  ],
  build: {
    in: () => ['adceb', '*a*b'],
    lines: [
      [4, 'Empty string vs empty pattern.', 'The table exists, but not even the corner (0, 0) is marked True.'],
      [7, 'A "*" can match an empty string along row 0.', 'Leading stars never turn True on the top row.'],
      [11, 'When p[j - 1] is "*", look up or left.', 'Stars are spotted, but never fill a cell inside the table.'],
      [13, 'Exact letter or "?" copies the diagonal.', 'Matching single letters never fills a cell.'],
      [14, 'Which cell compares both full strings?', 'The whole table is filled, yet nothing is returned.'],
    ],
    traps: [
      [11, 'dp[i][j] = dp[i][j - 1];', 'dp[i][j] = dp[i][j - 1]', 'This only lets "*" match empty. It forgets dp[i - 1][j], which lets "*" absorb a character of s.'],
      [13, 'dp[i][j] = dp[i - 1][j];', 'dp[i][j] = dp[i - 1][j]', 'Both characters are matched together, so step diagonally to dp[i - 1][j - 1].'],
    ],
    view: { grid: ['dp'], words: ['s', 'p'], hide: ['s', 'p', 'm', 'n'] },
  },
  want: 'True',
  more: [
    [['aa', 'a'], 'False'],
    [['cb', '?a'], 'False'],
    [['', '**'], 'True'],
    [['ab', 'a?'], 'True'],
  ],
  run(t) {
    const s = 'adceb', p = '*a*b', m = s.length, n = p.length;
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill('F'));
    const o = { rows: ['∅', ...s], cols: ['∅', ...p] };
    dp[0][0] = 'T';
    t('Empty prefix', 'Start with dp[0][0] = T because "" matches "".', 4, grid('dp', dp, { ...o, hi: { '0,0': 'ok' } }));
    for (let j = 1; j <= n; j++) {
      if (p[j - 1] === '*') dp[0][j] = dp[0][j - 1];
    }
    t('Top row for "*"', 'Leading "*" characters can match empty text, so dp[0][1] becomes T.', 7, grid('dp', dp, { ...o, hi: { '0,0': 'ok', '0,1': 'ok' } }));
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const sc = s[i - 1], pc = p[j - 1];
        if (pc === '*') {
          const ok = dp[i - 1][j] === 'T' || dp[i][j - 1] === 'T';
          dp[i][j] = ok ? 'T' : 'F';
          t(`"${sc}" vs "*"`, `Star: up (${dp[i - 1][j]}) or left (${dp[i][j - 1]}) -> ${dp[i][j]}.`, 11,
            grid('dp', dp, { ...o, hi: { [`${i - 1},${j}`]: 'on', [`${i},${j - 1}`]: 'on', [`${i},${j}`]: ok ? 'ok' : 'dim' } }));
        } else if (pc === '?' || sc === pc) {
          dp[i][j] = dp[i - 1][j - 1];
          const ok = dp[i][j] === 'T';
          t(`"${sc}" vs "${pc}"`, `Single char match: copy diagonal (${dp[i - 1][j - 1]}).`, 13,
            grid('dp', dp, { ...o, hi: { [`${i - 1},${j - 1}`]: 'on', [`${i},${j}`]: ok ? 'ok' : 'dim' } }));
        }
      }
    }
    t('Bottom-right result', `dp[${m}][${n}] = ${dp[m][n]}: "${s}" matches "${p}".`, 14,
      grid('dp', dp, { ...o, hi: { [`${m},${n}`]: 'ok' } }), vars({ answer: 'True' }));
  },
});

addA2Z({
  n: 122, slug: 'best-time-to-buy-and-sell-stock-ii', title: 'Buy and Sell Stock - II', topic: DP, diff: 'Medium',
  ask: 'You may buy and sell a stock as many times as you like, holding at most one share at a time. Return the maximum total profit.',
  input: 'prices = [7, 1, 5, 3, 6, 4]',
  idea: 'Every upward move from one day to the next can be captured independently. Summing every positive difference equals buying at each valley and selling at each peak.',
  time: 'O(n)', space: 'O(1)',
  code: `
def maxProfit(prices):
    profit = 0
    for i in range(1, len(prices)):
        if prices[i] > prices[i - 1]:
            profit += prices[i] - prices[i - 1]
    return profit`,
  java: `
class Solution {
    public int maxProfit(int[] prices) { //@1
        int profit = 0; //@2
        for (int i = 1; i < prices.length; i++) { //@3
            if (prices[i] > prices[i - 1]) { //@4
                profit += prices[i] - prices[i - 1]; //@5
            }
        }
        return profit; //@6
    }
}`,
  easy: [
    [2, 'Start with zero profit.'],
    [4, 'Check whether today costs more than yesterday.'],
    [5, 'Whenever the price goes up, pocket that rise.'],
  ],
  quiz: [
    { at: 2, q: 'From 7 down to 1, should we buy on day 0?', o: ['Yes, buy high', 'No, skip drops'], a: 1, why: 'You only profit when the price rises between consecutive days.' },
    { at: 4, q: 'Prices climb 3 → 6 on day 4. How much profit do we add?', o: ['3', '6'], a: 0, why: 'Profit is today minus yesterday: 6 − 3 = 3.' },
  ],
  build: {
    in: () => [[7, 1, 5, 3, 6, 4]],
    lines: [
      [2, 'Start with no profit.', 'No profit counter exists yet.'],
      [4, 'Only trade when the price rises.', 'We walk the days without checking for a rise.'],
      [5, 'Add today minus yesterday.', 'We spot rises, but never add them to profit.'],
      [6, 'Return the total profit.', 'The loop finishes, yet nothing is returned.'],
    ],
    traps: [
      [4, 'if (prices[i] < prices[i - 1]) {', 'if prices[i] < prices[i - 1]:', 'This catches price drops instead of price rises.'],
      [5, 'profit = prices[i] - prices[i - 1];', 'profit = prices[i] - prices[i - 1]', 'Overwriting throws away every earlier profitable climb.'],
    ],
    view: { bars: ['prices'], ptr: { prices: ['i'] } },
  },
  want: '7',
  more: [
    [[[1, 2, 3, 4, 5]], '4'],
    [[[7, 6, 4, 3, 1]], '0'],
  ],
  run(t) {
    const P = [7, 1, 5, 3, 6, 4];
    let profit = 0;
    t('Start at day 0', 'Follow the price curve and collect every upward step.', 2,
      arr('prices', P, { bars: true, trend: true, ptr: { i: 0 }, hi: { 0: 'on' } }), vars({ profit }));
    for (let i = 1; i < P.length; i++) {
      const gain = P[i] - P[i - 1];
      if (gain > 0) {
        profit += gain;
        t(`Day ${i}: ${P[i - 1]} → ${P[i]}`, `Price rose by ${gain}. Pocket it: profit = ${profit}.`, 5,
          arr('prices', P, { bars: true, trend: true, ptr: { i }, hi: { [i - 1]: 'on', [i]: 'ok' } }), vars({ gain, profit }));
      } else {
        t(`Day ${i}: ${P[i - 1]} → ${P[i]}`, `Price fell (or stayed flat). Skip this step; profit stays ${profit}.`, 4,
          arr('prices', P, { bars: true, trend: true, ptr: { i }, hi: { [i - 1]: 'dim', [i]: 'dim' } }), vars({ profit }));
      }
    }
    t('Done', `Total profit is ${profit} (1→5 gives 4, 3→6 gives 3).`, 6,
      arr('prices', P, { bars: true, trend: true, hi: { 1: 'on', 2: 'ok', 3: 'on', 4: 'ok' } }), vars({ answer: profit }));
  },
});

addA2Z({
  n: 123, slug: 'best-time-to-buy-and-sell-stock-iii', title: 'Buy and Sell Stocks III', topic: DP, diff: 'Hard',
  ask: 'Find the maximum profit from at most two buy-and-sell transactions (you must sell before buying again).',
  input: 'prices = [3, 2, 6, 5, 0, 3]',
  idea: 'Track four best balances as each day passes: holding the 1st share (b1), after selling it (s1), holding the 2nd share funded by s1 (b2), and after selling the 2nd share (s2).',
  time: 'O(n)', space: 'O(1)',
  code: `
def maxProfit(prices):
    b1, s1, b2, s2 = -inf, 0, -inf, 0
    for p in prices:
        b1 = max(b1, -p)
        s1 = max(s1, b1 + p)
        b2 = max(b2, s1 - p)
        s2 = max(s2, b2 + p)
    return s2`,
  java: `
class Solution {
    public int maxProfit(int[] prices) { //@1
        int b1 = Integer.MIN_VALUE, s1 = 0; //@2
        int b2 = Integer.MIN_VALUE, s2 = 0; //@2
        for (int p : prices) { //@3
            b1 = Math.max(b1, -p); //@4
            s1 = Math.max(s1, b1 + p); //@5
            b2 = Math.max(b2, s1 - p); //@6
            s2 = Math.max(s2, b2 + p); //@7
        }
        return s2; //@8
    }
}`,
  easy: [
    [2, 'Buying starts at −∞ so we must actually pay for a share before selling.'],
    [5, 'Trade 1 picks the cheapest buy price and highest profit after selling once.'],
    [7, 'Trade 2 reinvests trade 1 profit (s1 − p) and sells for the combined best total s2.'],
  ],
  quiz: [
    { at: 3, q: 'After day 2 (price 6), what is s1?', o: ['3', '4'], a: 1, why: 'We bought at 2 (b1 = −2) and sold at 6, so s1 = −2 + 6 = 4.' },
    { at: 5, q: 'Why is b2 = max(b2, s1 − p) instead of just −p?', o: ['To carry over profit from trade 1', 'To pay a penalty'], a: 0, why: 'Buying the second share at 0 with s1 = 4 leaves balance +4, so selling at 3 reaches 7.' },
  ],
  build: {
    in: () => [[3, 2, 6, 5, 0, 3]],
    lines: [
      [2, 'Initial balances for both buys and sells.', 'The four DP states are not set up yet.'],
      [3, 'Visit every day’s price.', 'States are initialized, but we never scan prices.'],
      [6, 'Buy the second share using profit s1.', 'Trade 1 updates, yet trade 2 never buys.'],
      [8, 'Return the profit after up to two trades.', 'All four states update, yet nothing is returned.'],
    ],
    traps: [
      [2, 'int b1 = 0, s1 = 0;\nint b2 = 0, s2 = 0;', 'b1, s1, b2, s2 = 0, 0, 0, 0', 'Starting b1 and b2 at 0 lets you sell a free phantom share without ever buying it.'],
      [6, 'b2 = Math.max(b2, -p);', 'b2 = max(b2, -p)', 'Forgetting s1 throws away the profit earned by the first trade.'],
    ],
    view: { bars: ['prices'] },
  },
  want: '7',
  more: [
    [[[1, 2, 3, 4, 5]], '4'],
    [[[7, 6, 4, 3, 1]], '0'],
  ],
  run(t) {
    const P = [3, 2, 6, 5, 0, 3];
    let b1 = -Infinity, s1 = 0, b2 = -Infinity, s2 = 0;
    const fmt = (x) => (x === -Infinity ? '−∞' : x);
    t('Initial states', 'b1, b2 start at −∞ (must buy first); s1, s2 start at 0.', 2,
      arr('prices', P, { bars: true, trend: true }), vars({ b1: fmt(b1), s1, b2: fmt(b2), s2 }));
    for (let i = 0; i < P.length; i++) {
      const p = P[i];
      b1 = Math.max(b1, -p);
      s1 = Math.max(s1, b1 + p);
      b2 = Math.max(b2, s1 - p);
      s2 = Math.max(s2, b2 + p);
      t(`Day ${i}, price ${p}`, `States after price ${p}: first trade up to ${s1}, two trades up to ${s2}.`, 7,
        arr('prices', P, { bars: true, trend: true, ptr: { i }, hi: { [i]: s2 >= 7 ? 'ok' : 'on' } }),
        vars({ b1: fmt(b1), s1, b2: fmt(b2), s2 }));
    }
    t('Best two trades', `Buy at 2 → sell at 6 (+4), buy at 0 → sell at 3 (+3). Total: ${s2}.`, 8,
      arr('prices', P, { bars: true, trend: true, hi: { 1: 'on', 2: 'ok', 4: 'on', 5: 'ok' } }), vars({ answer: s2 }));
  },
});

addA2Z({
  n: 188, slug: 'best-time-to-buy-and-sell-stock-iv', title: 'Buy and Stock Sell IV', topic: DP, diff: 'Hard',
  ask: 'Find the maximum profit from at most k buy-and-sell transactions given daily prices.',
  input: 'k = 2, prices = [3, 2, 6, 5, 0, 3]',
  idea: 'Generalize Stock III to k trades with two arrays: buy[t] is the best balance holding the t-th share, and sell[t] is the best profit after completing t trades.',
  time: 'O(n · k)', space: 'O(k)',
  code: `
def maxProfit(k, prices):
    if k == 0 or not prices:
        return 0
    buy = [-inf] * (k + 1)
    sell = [0] * (k + 1)
    for p in prices:
        for t in range(1, k + 1):
            buy[t] = max(buy[t], sell[t - 1] - p)
            sell[t] = max(sell[t], buy[t] + p)
    return sell[k]`,
  java: `
class Solution {
    public int maxProfit(int k, int[] prices) { //@1
        if (k == 0 || prices.length == 0) return 0; //@2,3
        int[] buy = new int[k + 1]; //@4
        int[] sell = new int[k + 1]; //@5
        for (int t = 0; t <= k; t++) buy[t] = Integer.MIN_VALUE; //@4
        for (int p : prices) { //@6
            for (int t = 1; t <= k; t++) { //@7
                buy[t] = Math.max(buy[t], sell[t - 1] - p); //@8
                sell[t] = Math.max(sell[t], buy[t] + p); //@9
            }
        }
        return sell[k]; //@10
    }
}`,
  easy: [
    [5, 'Create buy and sell arrays for trades 1 through k.'],
    [8, 'Buying trade t uses the profit already earned by trade t − 1.'],
    [9, 'Selling trade t adds today’s price to buy[t].'],
  ],
  quiz: [
    { at: 2, q: 'Why is sell[0] always 0?', o: ['0 trades earn 0 profit', 'It holds the max price'], a: 0, why: 'Before any trade starts, your balance is 0, so trade 1 begins at sell[0] − p = −p.' },
    { at: 5, q: 'For k = 2 on day 4 (price 0), what does buy[2] jump to?', o: ['0', '4'], a: 1, why: 'sell[1] is 4 and the price is 0, so buy[2] becomes 4 − 0 = 4.' },
  ],
  build: {
    in: () => [2, [3, 2, 6, 5, 0, 3]],
    lines: [
      [4, 'Initialize buy balances to −∞.', 'Without buy[], trades cannot track the cost of holding a share.'],
      [7, 'Loop through transaction numbers 1..k.', 'Prices pass by, but we never update trades 1..k.'],
      [8, 'Fund the t-th buy using sell[t - 1].', 'sell[t] has no updated buy[t] to sell from.'],
      [10, 'Return the best profit after k trades.', 'The DP arrays finish, yet nothing is returned.'],
    ],
    traps: [
      [4, 'for (int t = 0; t <= k; t++) buy[t] = 0;', 'buy = [0] * (k + 1)', 'Starting buy at 0 invents a free share you never bought.'],
      [8, 'buy[t] = Math.max(buy[t], -p);', 'buy[t] = max(buy[t], -p)', 'Every trade t must build on sell[t - 1], otherwise previous trade profits are lost.'],
    ],
    view: { bars: ['prices'] },
  },
  want: '7',
  more: [
    [[1, [2, 4, 1]], '2'],
    [[0, [2, 4, 1]], '0'],
    [[2, [2, 4, 1, 7]], '8'],
  ],
  run(t) {
    const k = 2, P = [3, 2, 6, 5, 0, 3];
    const buy = Array(k + 1).fill(-Infinity), sell = Array(k + 1).fill(0);
    const fmt = (a) => a.map((x) => (x === -Infinity ? '−∞' : x));
    t('Setup arrays', `Track buy[1..${k}] (starting at −∞) and sell[0..${k}] (starting at 0).`, 5,
      arr('prices', P, { bars: true, trend: true }), arr('buy', fmt(buy)), arr('sell', sell));
    for (let i = 0; i < P.length; i++) {
      const p = P[i];
      for (let tr = 1; tr <= k; tr++) {
        buy[tr] = Math.max(buy[tr], sell[tr - 1] - p);
        sell[tr] = Math.max(sell[tr], buy[tr] + p);
      }
      t(`Day ${i}, price ${p}`, `Updated trades 1..${k} for price ${p}: best total is sell[${k}] = ${sell[k]}.`, 9,
        arr('prices', P, { bars: true, trend: true, ptr: { i }, hi: { [i]: sell[k] >= 7 ? 'ok' : 'on' } }),
        arr('buy', fmt(buy), { hi: { [k]: 'on' } }), arr('sell', sell, { hi: { [k]: 'ok' } }));
    }
    t('Done', `Maximum profit with at most ${k} trades is ${sell[k]}.`, 10,
      arr('prices', P, { bars: true, trend: true, hi: { 1: 'on', 2: 'ok', 4: 'on', 5: 'ok' } }),
      arr('sell', sell, { hi: { [k]: 'ok' } }), vars({ answer: sell[k] }));
  },
});

addA2Z({
  n: 309, slug: 'best-time-to-buy-and-sell-stock-with-cooldown', title: 'Buy and Sell Stocks With Cooldown', topic: DP, diff: 'Medium',
  ask: 'Buy and sell as many times as you like, except after selling you must wait one cooldown day before buying again. Return the maximum profit.',
  input: 'prices = [1, 2, 3, 0, 2]',
  idea: 'Each day has three states: hold (own a share), sold (just sold today), and rest (no share, not cooling down). You can only buy from rest, never directly from sold.',
  time: 'O(n)', space: 'O(1)',
  code: `
def maxProfit(prices):
    hold, sold, rest = -inf, 0, 0
    for p in prices:
        nh = max(hold, rest - p)
        ns = hold + p
        nr = max(rest, sold)
        hold, sold, rest = nh, ns, nr
    return max(sold, rest)`,
  java: `
class Solution {
    public int maxProfit(int[] prices) { //@1
        int hold = Integer.MIN_VALUE, sold = 0, rest = 0; //@2
        for (int p : prices) { //@3
            int nh = Math.max(hold, rest - p); //@4
            int ns = hold + p; //@5
            int nr = Math.max(rest, sold); //@6
            hold = nh; sold = ns; rest = nr; //@7
        }
        return Math.max(sold, rest); //@8
    }
}`,
  easy: [
    [2, 'Three states: holding a share, just sold today, or resting with no share.'],
    [4, 'To buy today, you must come from rest — respecting yesterday’s cooldown.'],
    [6, 'After selling yesterday, today you can rest and be ready to buy tomorrow.'],
  ],
  quiz: [
    { at: 3, q: 'After selling at price 2 on day 1, can you buy on day 2 (price 3)?', o: ['Yes, right away', 'No, day 2 must rest'], a: 1, why: 'The rule forces a one-day cooldown after every sale.' },
    { at: 6, q: 'At the end, why return max(sold, rest)?', o: ['Either state has no share left', 'hold is always larger'], a: 0, why: 'Ending while still holding a share leaves its cost unpaid.' },
  ],
  build: {
    in: () => [[1, 2, 3, 0, 2]],
    lines: [
      [2, 'Initialize hold, sold, and rest.', 'The three state variables are missing.'],
      [4, 'Next hold: keep holding, or buy from rest.', 'New hold is never computed before the state update.'],
      [7, 'Commit the three new states together.', 'We compute nh, ns, nr, then throw them away.'],
      [8, 'Finish without holding a share.', 'States update cleanly, yet nothing is returned.'],
    ],
    traps: [
      [4, 'int nh = Math.max(hold, sold - p);', 'nh = max(hold, sold - p)', 'Buying from sold skips the mandatory cooldown day!'],
      [2, 'int hold = 0, sold = 0, rest = 0;', 'hold, sold, rest = 0, 0, 0', 'Starting hold at 0 lets you sell a share you never paid for.'],
    ],
    view: { bars: ['prices'] },
  },
  want: '3',
  more: [
    [[[1]], '0'],
    [[[2, 1, 4]], '3'],
    [[[1, 2, 4]], '3'],
  ],
  run(t) {
    const P = [1, 2, 3, 0, 2];
    let hold = -Infinity, sold = 0, rest = 0;
    const fmt = (x) => (x === -Infinity ? '−∞' : x);
    t('Initial states', 'Start with hold = −∞, sold = 0, rest = 0.', 2,
      arr('prices', P, { bars: true, trend: true }), vars({ hold: fmt(hold), sold, rest }));
    for (let i = 0; i < P.length; i++) {
      const p = P[i];
      const nh = Math.max(hold, rest - p), ns = hold + p, nr = Math.max(rest, sold);
      hold = nh; sold = ns; rest = nr;
      t(`Day ${i}, price ${p}`, `hold = ${fmt(hold)}, sold = ${sold}, rest = ${rest}.`, 7,
        arr('prices', P, { bars: true, trend: true, ptr: { i }, hi: { [i]: i === 2 ? 'dim' : sold >= 3 ? 'ok' : 'on' } }),
        vars({ hold: fmt(hold), sold, rest }));
    }
    const ans = Math.max(sold, rest);
    t('Done', `Buy 1 → sell 2 (+1), cooldown at 3, buy 0 → sell 2 (+2). Answer: ${ans}.`, 8,
      arr('prices', P, { bars: true, trend: true, hi: { 0: 'on', 1: 'ok', 2: 'dim', 3: 'on', 4: 'ok' } }), vars({ answer: ans }));
  },
});

addA2Z({
  n: 300, slug: 'longest-increasing-subsequence', title: 'Longest Increasing Subsequence', topic: DP, diff: 'Medium',
  ask: 'Return the length of the longest strictly increasing subsequence in nums.',
  input: 'nums = [10, 2, 5, 3, 7, 8]',
  idea: 'Let dp[i] be the length of the longest increasing subsequence ending at index i. Every earlier smaller value nums[j] < nums[i] can extend its chain to i.',
  time: 'O(n²)', space: 'O(n)',
  code: `
def lengthOfLIS(nums):
    dp = [1] * len(nums)
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)`,
  java: `
class Solution {
    public int lengthOfLIS(int[] nums) { //@1
        int[] dp = new int[nums.length]; //@2
        for (int i = 0; i < nums.length; i++) dp[i] = 1; //@2
        for (int i = 0; i < nums.length; i++) { //@3
            for (int j = 0; j < i; j++) { //@4
                if (nums[j] < nums[i]) { //@5
                    dp[i] = Math.max(dp[i], dp[j] + 1); //@6
                }
            }
        }
        int best = 0; //@7
        for (int x : dp) best = Math.max(best, x); //@7
        return best; //@7
    }
}`,
  easy: [
    [2, 'Every element alone is a subsequence of length 1.'],
    [5, 'Look back at every earlier position j whose value is strictly smaller.'],
    [6, 'Keep the longest chain ending at i by taking max(dp[i], dp[j] + 1).'],
  ],
  quiz: [
    { at: 2, q: 'Why does every entry in dp start at 1 instead of 0?', o: ['A single number is already length 1', 'To avoid negative numbers'], a: 0, why: 'Even if no earlier element is smaller, nums[i] forms a subsequence of length 1 by itself.' },
    { at: 5, q: 'When i = 4 (value 7), which earlier value gives the longest chain?', o: ['10 (bigger)', '5 or 3 (dp = 2)'], a: 1, why: 'Both 2→5 and 2→3 have length 2, so 7 reaches length 3.' },
  ],
  build: {
    in: () => [[10, 2, 5, 3, 7, 8]],
    lines: [
      [2, 'Every element starts with LIS length 1.', 'The dp array does not exist yet.'],
      [4, 'Check every earlier index j before i.', 'The outer loop visits i, but never looks back.'],
      [5, 'Extend only if nums[j] is strictly smaller.', 'We loop over j without checking the increasing rule.'],
      [6, 'Keep the longest chain ending at i.', 'We spot smaller elements, yet dp[i] never grows.'],
      [7, 'Return the longest chain anywhere in dp.', 'dp is complete, yet nothing is returned.'],
    ],
    traps: [
      [5, 'if (nums[j] <= nums[i]) {', 'if nums[j] <= nums[i]:', 'Equal elements are not strictly increasing (breaks [7, 7, 7, 7]).'],
      [6, 'dp[i] = dp[j] + 1;', 'dp[i] = dp[j] + 1', 'Overwriting discards a longer chain found at an earlier j.'],
    ],
    view: { bars: ['nums'], ptr: { nums: ['i', 'j'] } },
  },
  want: '4',
  more: [
    [[[7, 7, 7, 7]], '1'],
    [[[0, 1, 0, 3, 2, 3]], '4'],
  ],
  run(t) {
    const nums = [10, 2, 5, 3, 7, 8], dp = Array(nums.length).fill(1);
    t('Start with 1s', 'Every bar starts as a length-1 subsequence by itself.', 2,
      arr('nums', nums, { bars: true }), arr('dp', dp));
    for (let i = 1; i < nums.length; i++) {
      let bestJ = -1;
      for (let j = 0; j < i; j++) {
        if (nums[j] < nums[i] && dp[j] + 1 > dp[i]) { dp[i] = dp[j] + 1; bestJ = j; }
      }
      t(`i = ${i} (val ${nums[i]})`, bestJ >= 0
        ? `Best earlier smaller value is nums[${bestJ}] = ${nums[bestJ]} (dp = ${dp[bestJ]}), so dp[${i}] = ${dp[i]}.`
        : `No earlier value is smaller than ${nums[i]}, so dp[${i}] stays 1.`, bestJ >= 0 ? 6 : 5,
      arr('nums', nums, { bars: true, ptr: bestJ >= 0 ? { i, j: bestJ } : { i }, hi: bestJ >= 0 ? { [bestJ]: 'on', [i]: 'ok' } : { [i]: 'dim' } }),
      arr('dp', dp, { ptr: { i }, hi: { [i]: bestJ >= 0 ? 'ok' : 'dim' } }));
    }
    const ans = Math.max(...dp);
    t('Longest chain', `max(dp) = ${ans}, e.g. [2, 5, 7, 8] or [2, 3, 7, 8].`, 7,
      arr('nums', nums, { bars: true, hi: { 1: 'ok', 2: 'ok', 4: 'ok', 5: 'ok' } }), arr('dp', dp, { hi: { 5: 'ok' } }), vars({ answer: ans }));
  },
});

addA2Z({
  n: 368, slug: 'largest-divisible-subset', title: 'Largest Divisible Subset', topic: DP, diff: 'Medium',
  ask: 'Find the largest subset of distinct positive integers where for every pair (a, b), one divides the other.',
  input: 'nums = [4, 2, 3, 8]',
  idea: 'Sort nums first. Then a chain is divisible if every new number divides cleanly by the previous largest number (nums[i] % nums[j] == 0). Track the best subset ending at each index.',
  time: 'O(n²)', space: 'O(n²)',
  code: `
def largestDivisibleSubset(nums):
    nums.sort()
    dp = [[x] for x in nums]
    best = dp[0]
    for i in range(len(nums)):
        for j in range(i):
            if nums[i] % nums[j] == 0 and len(dp[j]) + 1 > len(dp[i]):
                dp[i] = dp[j] + [nums[i]]
        if len(dp[i]) > len(best):
            best = dp[i]
    return best`,
  java: `
import java.util.*;
class Solution {
    public List<Integer> largestDivisibleSubset(int[] nums) { //@1
        Arrays.sort(nums); //@2
        List<List<Integer>> dp = new ArrayList<>(); //@3
        for (int x : nums) dp.add(new ArrayList<>(List.of(x))); //@3
        List<Integer> best = dp.get(0); //@4
        for (int i = 0; i < nums.length; i++) { //@5
            for (int j = 0; j < i; j++) { //@6
                if (nums[i] % nums[j] == 0 && dp.get(j).size() + 1 > dp.get(i).size()) { //@7
                    List<Integer> next = new ArrayList<>(dp.get(j)); //@8
                    next.add(nums[i]); //@8
                    dp.set(i, next); //@8
                }
            }
            if (dp.get(i).size() > best.size()) best = dp.get(i); //@9,10
        }
        return best; //@11
    }
}`,
  easy: [
    [2, 'Sort first so divisibility only needs to be checked left to right.'],
    [7, 'If nums[j] divides nums[i] and makes a longer subset, extend it.'],
    [10, 'Remember the longest subset seen at any index.'],
  ],
  quiz: [
    { at: 2, q: 'After sorting [4, 2, 3, 8], why is checking nums[i] % nums[j] == 0 enough?', o: ['Divisibility is transitive', 'Numbers are all even'], a: 0, why: 'If 2 divides 4 and 4 divides 8, then 2 automatically divides 8.' },
    { at: 4, q: 'Does 3 divide 4 or 8?', o: ['Yes', 'No'], a: 1, why: '3 stays in its own length-1 subset [3].' },
  ],
  build: {
    in: () => [[4, 2, 3, 8]],
    lines: [
      [2, 'Sort the numbers from smallest to largest.', 'Unsorted order breaks the left-to-right divisibility check.'],
      [3, 'Start each position with its own 1-item subset.', 'There are no subsets yet to extend.'],
      [7, 'Check divisibility and whether the chain grows.', 'Without this check, nothing decides when to extend.'],
      [8, 'Extend dp[j] with nums[i].', 'Valid divisors are found, but subsets never grow.'],
      [10, 'Save the new longest subset.', 'We build dp, yet best never moves past dp[0].'],
      [11, 'Return the winning subset.', 'The loop finishes, yet nothing is returned.'],
    ],
    traps: [
      [7, 'if (nums[i] % nums[j] == 0) {', 'if nums[i] % nums[j] == 0:', 'Without checking len(dp[j]) + 1 > len(dp[i]), a shorter divisor later can overwrite a longer subset.'],
      [8, 'dp.set(i, List.of(nums[j], nums[i]));', 'dp[i] = [nums[j], nums[i]]', 'Keeping only the pair throws away everything earlier in dp[j].'],
    ],
    view: { bars: ['nums'], ptr: { nums: ['i', 'j'] } },
  },
  want: '[2, 4, 8]',
  more: [
    [[[1, 2, 4, 8]], '[1, 2, 4, 8]'],
    [[[1, 2, 4, 5, 20]], '[1, 2, 4, 20]'],
    [[[3, 5, 10, 20]], '[5, 10, 20]'],
  ],
  run(t) {
    const nums = [4, 2, 3, 8].sort((a, b) => a - b);
    const dp = nums.map((x) => [x]);
    let best = dp[0];
    t('Sort first', 'Sorted array: [2, 3, 4, 8]. Each item starts as a size-1 subset.', 2,
      arr('nums', nums, { bars: true }), arr('dp len', dp.map((x) => x.length)), vars({ best: `[${best.join(',')}]` }));
    for (let i = 1; i < nums.length; i++) {
      let from = -1;
      for (let j = 0; j < i; j++) {
        if (nums[i] % nums[j] === 0 && dp[j].length + 1 > dp[i].length) {
          dp[i] = [...dp[j], nums[i]];
          from = j;
        }
      }
      if (dp[i].length > best.length) best = dp[i];
      t(`i = ${i} (val ${nums[i]})`, from >= 0
        ? `${nums[from]} divides ${nums[i]} → subset [${dp[i].join(', ')}].`
        : `No earlier number divides ${nums[i]} → stays [${dp[i].join(', ')}].`, from >= 0 ? 8 : 7,
      arr('nums', nums, { bars: true, ptr: from >= 0 ? { i, j: from } : { i }, hi: from >= 0 ? { [from]: 'on', [i]: 'ok' } : { [i]: 'dim' } }),
      arr('dp len', dp.map((x) => x.length), { ptr: { i }, hi: { [i]: from >= 0 ? 'ok' : 'dim' } }),
      vars({ subset: `[${dp[i].join(',')}]`, best: `[${best.join(',')}]` }));
    }
    t('Largest subset', `Answer: [${best.join(', ')}].`, 11,
      arr('nums', nums, { bars: true, hi: { 0: 'ok', 2: 'ok', 3: 'ok' } }), arr('dp len', dp.map((x) => x.length), { hi: { 3: 'ok' } }), vars({ answer: `[${best.join(', ')}]` }));
  },
});

addA2Z({
  n: 1048, slug: 'longest-string-chain', title: 'Longest String Chain', topic: DP, diff: 'Medium',
  ask: 'Word A is a predecessor of word B if you can add one letter anywhere in A to get B. Return the length of the longest possible word chain.',
  input: 'words = ["a", "b", "ba", "bca", "bdca"]',
  idea: 'Sort words by length so every predecessor is already solved. For each word, delete each single letter position and look up the best chain for that shorter word in a map.',
  time: 'O(n · L²)', space: 'O(n · L)',
  code: `
def longestStrChain(words):
    words.sort(key=len)
    dp = {}
    best = 1
    for w in words:
        dp[w] = 1
        for k in range(len(w)):
            prev = w[:k] + w[k + 1:]
            if prev in dp:
                dp[w] = max(dp[w], dp[prev] + 1)
        best = max(best, dp[w])
    return best`,
  java: `
import java.util.*;
class Solution {
    public int longestStrChain(String[] words) { //@1
        Arrays.sort(words, (a, b) -> a.length() - b.length()); //@2
        Map<String, Integer> dp = new HashMap<>(); //@3
        int best = 1; //@4
        for (String w : words) { //@5
            dp.put(w, 1); //@6
            for (int k = 0; k < w.length(); k++) { //@7
                String prev = w.substring(0, k) + w.substring(k + 1); //@8
                if (dp.containsKey(prev)) { //@9
                    dp.put(w, Math.max(dp.get(w), dp.get(prev) + 1)); //@10
                }
            }
            best = Math.max(best, dp.get(w)); //@11
        }
        return best; //@12
    }
}`,
  easy: [
    [2, 'Sort words from shortest to longest.'],
    [8, 'Try dropping one letter at a time to form each possible predecessor.'],
    [10, 'If that shorter word is in the map, extend its best chain length by 1.'],
  ],
  quiz: [
    { at: 2, q: 'Why sort by length instead of alphabetically?', o: ['Shorter predecessors must be solved first', 'Alphabetical is slower'], a: 0, why: 'A word like "cxbc" could come alphabetically before its predecessor "xb".' },
    { at: 4, q: 'Which predecessor extends "bca" to length 3?', o: ['"ba"', '"ca"'], a: 0, why: 'Dropping "c" gives "ba", which is already in dp with length 2.' },
  ],
  build: {
    in: () => [['a', 'b', 'ba', 'bca', 'bdca']],
    lines: [
      [2, 'Sort words shortest first.', 'Longer words might be visited before their predecessors.'],
      [5, 'Process each word in sorted order.', 'Nothing loops through the words yet.'],
      [8, 'Delete one character to build prev.', 'We never form candidate predecessor words.'],
      [9, 'Check whether prev was already seen.', 'Every deletion would be looked up blindly.'],
      [10, 'Keep the longest chain ending at w.', 'We find predecessors, yet dp[w] stays 1.'],
      [12, 'Return the best chain length.', 'The map finishes, yet nothing is returned.'],
    ],
    traps: [
      [2, 'Arrays.sort(words);', 'words.sort()', 'Sorting alphabetically can process a longer word before its shorter predecessor.'],
      [10, 'dp.put(w, dp.get(prev) + 1);', 'dp[w] = dp[prev] + 1', 'Overwriting loses a longer chain found from an earlier deleted position.'],
    ],
    view: { hide: ['k', 'prev'] },
  },
  want: '4',
  more: [
    [[['xbc', 'pcxbcf', 'xb', 'cxbc', 'pcxbc']], '5'],
    [[['a', 'ab', 'cd']], '2'],
    [[['a', 'ba', 'bc', 'bca']], '3'],
  ],
  run(t) {
    const words = ['a', 'b', 'ba', 'bca', 'bdca'].sort((a, b) => a.length - b.length);
    const dp = {};
    let best = 1;
    t('Sorted by length', 'Process shortest words first so every predecessor is already in dp.', 2,
      arr('words', words, { wide: true }), map('dp', dp));
    for (let i = 0; i < words.length; i++) {
      const w = words[i];
      dp[w] = 1;
      let hit = '';
      for (let k = 0; k < w.length; k++) {
        const prev = w.slice(0, k) + w.slice(k + 1);
        if (prev in dp && dp[prev] + 1 > dp[w]) { dp[w] = dp[prev] + 1; hit = prev; }
      }
      best = Math.max(best, dp[w]);
      t(`Word "${w}"`, hit
        ? `Drop one letter to get "${hit}" (len ${dp[hit]}) → dp["${w}"] = ${dp[w]}.`
        : `No predecessor in dp → dp["${w}"] = 1.`, hit ? 10 : 6,
      arr('words', words, { wide: true, ptr: { i }, hi: { [i]: hit ? 'ok' : 'on' } }),
      map('dp', dp, { hi: hit ? { [hit]: 'on', [w]: 'ok' } : { [w]: 'on' } }), vars({ best }));
    }
    t('Longest chain', `Best chain length is ${best}: "a" → "ba" → "bca" → "bdca".`, 12,
      arr('words', words, { wide: true, hi: { 0: 'ok', 2: 'ok', 3: 'ok', 4: 'ok' } }), map('dp', dp, { hi: { bdca: 'ok' } }), vars({ answer: best }));
  },
});

addA2Z({
  n: 673, slug: 'number-of-longest-increasing-subsequence', title: 'Number of Longest Increasing Subsequences', topic: DP, diff: 'Medium',
  ask: 'Return how many strictly increasing subsequences achieve the maximum possible length.',
  input: 'nums = [1, 3, 5, 4, 7]',
  idea: 'Keep two arrays: dp[i] stores the best LIS length ending at i, and cnt[i] stores how many ways reach that length. A longer chain resets cnt[i]; a tie adds to cnt[i].',
  time: 'O(n²)', space: 'O(n)',
  code: `
def findNumberOfLIS(nums):
    n = len(nums)
    dp = [1] * n
    cnt = [1] * n
    for i in range(n):
        for j in range(i):
            if nums[j] < nums[i]:
                if dp[j] + 1 > dp[i]:
                    dp[i] = dp[j] + 1
                    cnt[i] = cnt[j]
                elif dp[j] + 1 == dp[i]:
                    cnt[i] += cnt[j]
    best = max(dp)
    return sum(cnt[i] for i in range(n) if dp[i] == best)`,
  java: `
class Solution {
    public int findNumberOfLIS(int[] nums) { //@1
        int n = nums.length; //@2
        int[] dp = new int[n], cnt = new int[n]; //@3,4
        for (int i = 0; i < n; i++) { dp[i] = 1; cnt[i] = 1; } //@3,4
        int best = 1; //@13
        for (int i = 0; i < n; i++) { //@5
            for (int j = 0; j < i; j++) { //@6
                if (nums[j] < nums[i]) { //@7
                    if (dp[j] + 1 > dp[i]) { //@8
                        dp[i] = dp[j] + 1; //@9
                        cnt[i] = cnt[j]; //@10
                    } else if (dp[j] + 1 == dp[i]) { //@11
                        cnt[i] += cnt[j]; //@12
                    }
                }
            }
            best = Math.max(best, dp[i]); //@13
        }
        int ans = 0; //@14
        for (int i = 0; i < n; i++) if (dp[i] == best) ans += cnt[i]; //@14
        return ans; //@14
    }
}`,
  easy: [
    [4, 'Track both best length (dp) and number of ways (cnt) ending at each index.'],
    [10, 'When you find a strictly longer chain, reset cnt[i] to cnt[j].'],
    [12, 'When you tie the best length, add cnt[j] to cnt[i].'],
  ],
  quiz: [
    { at: 5, q: 'At i = 4 (value 7), both 5 and 4 have length 3. What happens to cnt[4]?', o: ['Stays 1', 'Becomes 1 + 1 = 2'], a: 1, why: '7 ties its length 4 from both 5 and 4, so the two counts add up.' },
    { at: 4, q: 'When a strictly longer chain is found, why do we assign cnt[i] = cnt[j] instead of adding?', o: ['Old shorter ways no longer count', 'To save memory'], a: 0, why: 'Previous counts were for a shorter length, so they must be replaced.' },
  ],
  build: {
    in: () => [[1, 3, 5, 4, 7]],
    lines: [
      [8, 'Found a strictly longer chain to i?', 'We never compare dp[j] + 1 against dp[i].'],
      [10, 'Reset the count to the new longer chain’s count.', 'dp[i] updates, yet cnt[i] never resets.'],
      [11, 'Check for a tie in best length.', 'Ties are ignored, so alternative paths are lost.'],
      [12, 'Add the tied chain’s count to cnt[i].', 'Ties are noticed, yet counts are never summed.'],
      [14, 'Sum counts of every index matching max length.', 'Both arrays finish, yet no total is returned.'],
    ],
    traps: [
      [10, 'cnt[i] += cnt[j];', 'cnt[i] += cnt[j]', 'Adding mixes counts from shorter chains into the new longer length.'],
      [12, 'cnt[i] = cnt[j];', 'cnt[i] = cnt[j]', 'Overwriting forgets the earlier ways that also reached the same best length.'],
    ],
    view: { bars: ['nums'], ptr: { nums: ['i', 'j'] } },
  },
  want: '2',
  more: [
    [[[2, 2, 2, 2, 2]], '5'],
    [[[1, 2, 4, 3, 5, 4, 7]], '3'],
  ],
  run(t) {
    const nums = [1, 3, 5, 4, 7], n = nums.length;
    const dp = Array(n).fill(1), cnt = Array(n).fill(1);
    t('Initial arrays', 'Every index starts with length 1 and count 1.', 4,
      arr('nums', nums, { bars: true }), arr('dp', dp), arr('cnt', cnt));
    for (let i = 1; i < n; i++) {
      let note = `No earlier value < ${nums[i]}.`, hi = { [i]: 'dim' }, ptr = { i };
      for (let j = 0; j < i; j++) {
        if (nums[j] < nums[i]) {
          if (dp[j] + 1 > dp[i]) { dp[i] = dp[j] + 1; cnt[i] = cnt[j]; note = `Longer via ${nums[j]} → dp[${i}] = ${dp[i]}, cnt[${i}] = ${cnt[i]}.`; hi = { [j]: 'on', [i]: 'ok' }; ptr = { i, j }; }
          else if (dp[j] + 1 === dp[i]) { cnt[i] += cnt[j]; note = `Tie via ${nums[j]} → add ${cnt[j]}, so cnt[${i}] = ${cnt[i]}.`; hi = { [j]: 'on', [i]: 'ok' }; ptr = { i, j }; }
        }
      }
      t(`i = ${i} (val ${nums[i]})`, note, 12,
        arr('nums', nums, { bars: true, ptr, hi }), arr('dp', dp, { hi: { [i]: 'ok' } }), arr('cnt', cnt, { hi: { [i]: 'ok' } }));
    }
    const best = Math.max(...dp);
    const ans = cnt.reduce((a, x, i) => a + (dp[i] === best ? x : 0), 0);
    t('Count best length', `max(dp) = ${best}. Sum cnt where dp == ${best}: answer = ${ans} ([1,3,5,7] and [1,3,4,7]).`, 14,
      arr('nums', nums, { bars: true, hi: { 0: 'ok', 1: 'ok', 2: 'ok', 3: 'ok', 4: 'ok' } }),
      arr('dp', dp, { hi: { 4: 'ok' } }), arr('cnt', cnt, { hi: { 4: 'ok' } }), vars({ best, answer: ans }));
  },
});

addA2Z({
  n: 1547, slug: 'minimum-cost-to-cut-a-stick', title: 'Minimum Cost to Cut the Stick', topic: DP, diff: 'Hard',
  ask: 'A stick of length n must be cut at the given positions. Each cut costs the current length of the stick segment being cut. Return the minimum total cost.',
  input: 'n = 7, cuts = [1, 3, 4, 5]',
  idea: 'Pad cuts with 0 and n and sort them. For each segment (i, j), try every interior cut k as the first cut: it costs c[j] − c[i] plus the best cost of the left and right pieces.',
  time: 'O(m³)', space: 'O(m²)',
  code: `
def minCost(n, cuts):
    c = [0] + sorted(cuts) + [n]
    m = len(c)
    dp = [[0] * m for _ in range(m)]
    for gap in range(2, m):
        for i in range(m - gap):
            j = i + gap
            dp[i][j] = min(dp[i][k] + dp[k][j] for k in range(i + 1, j)) + c[j] - c[i]
    return dp[0][m - 1]`,
  java: `
import java.util.*;
class Solution {
    public int minCost(int n, int[] cuts) { //@1
        int[] c = new int[cuts.length + 2]; //@2
        c[0] = 0; c[c.length - 1] = n; //@2
        Arrays.sort(cuts); //@2
        for (int i = 0; i < cuts.length; i++) c[i + 1] = cuts[i]; //@2
        int m = c.length; //@3
        int[][] dp = new int[m][m]; //@4
        for (int gap = 2; gap < m; gap++) { //@5
            for (int i = 0; i < m - gap; i++) { //@6
                int j = i + gap; //@7
                int best = Integer.MAX_VALUE; //@8
                for (int k = i + 1; k < j; k++) { //@8
                    best = Math.min(best, dp[i][k] + dp[k][j]); //@8
                }
                dp[i][j] = best + c[j] - c[i]; //@8
            }
        }
        return dp[0][m - 1]; //@9
    }
}`,
  easy: [
    [2, 'Add endpoints 0 and n and sort all cut positions.'],
    [5, 'Solve smaller stick segments before larger ones by increasing gap.'],
    [8, 'Pick the cheapest first cut k inside (i, j) and pay the segment length c[j] − c[i].'],
  ],
  quiz: [
    { at: 2, q: 'What is the cost of making the very first cut on segment [0, 7]?', o: ['7', '4'], a: 0, why: 'No matter where you cut [0, 7], that piece currently has length 7 − 0 = 7.' },
    { at: 5, q: 'Why do we loop by increasing gap instead of left-to-right?', o: ['Sub-segments must be solved first', 'To avoid sorting'], a: 0, why: 'dp[i][j] depends on dp[i][k] and dp[k][j], which are strictly shorter.' },
  ],
  build: {
    in: () => [7, [1, 3, 4, 5]],
    lines: [
      [2, 'Sort cuts and wrap them with 0 and n.', 'Without padded sorted boundaries, segment lengths are wrong.'],
      [5, 'Grow segment gap from 2 up to m - 1.', 'Segments are never filled from small to large.'],
      [7, 'Compute the right endpoint j = i + gap.', 'j is needed to index dp[i][j] and length c[j] - c[i].'],
      [8, 'Take the best split k plus the cut cost c[j] - c[i].', 'The table stays all zeros.'],
      [9, 'Return the cost for the full stick (0, m - 1).', 'The table finishes, yet nothing is returned.'],
    ],
    traps: [
      [2, 'for (int i = 0; i < cuts.length; i++) c[i + 1] = cuts[i];', 'c = [0] + cuts + [n]', 'Unsorted cuts produce scrambled and even negative segment lengths.'],
      [8, 'dp[i][j] = best;', 'dp[i][j] = min(dp[i][k] + dp[k][j] for k in range(i + 1, j))', 'Forgetting + c[j] - c[i] drops the cost of the cut itself, returning 0.'],
    ],
    view: { grid: ['dp'], hide: ['n', 'cuts', 'm', 'gap'] },
  },
  want: '16',
  more: [
    [[9, [5, 6, 1, 4, 2]], '22'],
    [[5, [2]], '5'],
  ],
  run(t) {
    const n = 7, cuts = [1, 3, 4, 5], c = [0, ...[...cuts].sort((a, b) => a - b), n], m = c.length;
    const dp = Array.from({ length: m }, () => Array(m).fill(0));
    const o = { rows: c, cols: c };
    t('Padded boundaries', `c = [${c.join(', ')}]. Empty segments (gap 1) cost 0.`, 2,
      grid('dp', dp, o), arr('cuts', cuts));
    for (let gap = 2; gap < m; gap++) {
      for (let i = 0; i < m - gap; i++) {
        const j = i + gap;
        let best = Infinity, bk = i + 1;
        for (let k = i + 1; k < j; k++) {
          const val = dp[i][k] + dp[k][j];
          if (val < best) { best = val; bk = k; }
        }
        dp[i][j] = best + c[j] - c[i];
        t(`Segment [${c[i]}, ${c[j]}]`, `Best first cut at ${c[bk]}: ${best} + (${c[j]} − ${c[i]}) = ${dp[i][j]}.`, 8,
          grid('dp', dp, { ...o, hi: { [`${i},${bk}`]: 'on', [`${bk},${j}`]: 'on', [`${i},${j}`]: 'ok' } }),
          arr('cuts', cuts, { hi: { [bk - 1]: 'ok' } }));
      }
    }
    t('Full stick', `Minimum total cost for [0, ${n}] is dp[0][${m - 1}] = ${dp[0][m - 1]}.`, 9,
      grid('dp', dp, { ...o, hi: { [`0,${m - 1}`]: 'ok' } }), vars({ answer: dp[0][m - 1] }));
  },
});

addA2Z({
  n: 312, slug: 'burst-balloons', title: 'Burst Balloons', topic: DP, diff: 'Hard',
  ask: 'Bursting balloon k yields nums[left] * nums[k] * nums[right] coins using its current neighbours. Return the maximum coins from bursting all balloons.',
  input: 'nums = [3, 1, 5, 8]',
  idea: 'Pad with virtual 1s at both ends. Think backwards: choose balloon k as the LAST balloon to burst inside open interval (i, j). Its neighbours are then guaranteed to be a[i] and a[j].',
  time: 'O(n³)', space: 'O(n²)',
  code: `
def maxCoins(nums):
    a = [1] + nums + [1]
    n = len(a)
    dp = [[0] * n for _ in range(n)]
    for gap in range(2, n):
        for i in range(n - gap):
            j = i + gap
            for k in range(i + 1, j):
                coins = a[i] * a[k] * a[j] + dp[i][k] + dp[k][j]
                if coins > dp[i][j]:
                    dp[i][j] = coins
    return dp[0][n - 1]`,
  java: `
class Solution {
    public int maxCoins(int[] nums) { //@1
        int[] a = new int[nums.length + 2]; //@2
        a[0] = 1; a[a.length - 1] = 1; //@2
        for (int i = 0; i < nums.length; i++) a[i + 1] = nums[i]; //@2
        int n = a.length; //@3
        int[][] dp = new int[n][n]; //@4
        for (int gap = 2; gap < n; gap++) { //@5
            for (int i = 0; i < n - gap; i++) { //@6
                int j = i + gap; //@7
                for (int k = i + 1; k < j; k++) { //@8
                    int coins = a[i] * a[k] * a[j] + dp[i][k] + dp[k][j]; //@9
                    if (coins > dp[i][j]) { //@10
                        dp[i][j] = coins; //@11
                    }
                }
            }
        }
        return dp[0][n - 1]; //@12
    }
}`,
  easy: [
    [2, 'Add a virtual 1 on each side so edge balloons still multiply cleanly.'],
    [8, 'Try every balloon k inside (i, j) as the last one left to burst.'],
    [9, 'When k bursts last, its neighbours are the boundary balloons a[i] and a[j].'],
  ],
  quiz: [
    { at: 1, q: 'Why do we think of balloon k as the LAST to burst instead of the first?', o: ['Its neighbours stay fixed as a[i] and a[j]', 'It multiplies by smaller numbers'], a: 0, why: 'Bursting first changes adjacency between left and right halves; bursting last keeps both halves independent.' },
    { at: 2, q: 'With padding [1, 3, 1, 5, 8, 1], what does bursting only 3 inside (0, 2) give?', o: ['1 × 3 × 1 = 3', '3 × 1 × 5 = 15'], a: 0, why: 'Inside open interval (0, 2), the boundaries are a[0] = 1 and a[2] = 1.' },
  ],
  build: {
    in: () => [[3, 1, 5, 8]],
    lines: [
      [2, 'Pad both ends with virtual 1 balloons.', 'Without the 1-padding, edge balloons have no boundary values.'],
      [5, 'Solve shorter open intervals first.', 'The table never fills bottom-up by interval width.'],
      [8, 'Pick each k inside (i, j) as the last burst.', 'No interior balloon is ever tested.'],
      [9, 'Score k with boundary neighbours plus both sub-intervals.', 'Without this formula, dp stays 0.'],
      [12, 'Return dp[0][n - 1] for the whole row.', 'The table completes, yet nothing is returned.'],
    ],
    traps: [
      [2, 'a[0] = 0; a[a.length - 1] = 0;', 'a = [0] + nums + [0]', 'Padding with 0 zeroes out the final balloon score!'],
      [9, 'int coins = a[k - 1] * a[k] * a[k + 1] + dp[i][k] + dp[k][j];', 'coins = a[k - 1] * a[k] * a[k + 1] + dp[i][k] + dp[k][j]', 'Since k bursts LAST, everything between i and j is already popped — its neighbours are a[i] and a[j].'],
    ],
    view: { grid: ['dp'], hide: ['nums', 'n', 'gap'] },
  },
  want: '167',
  more: [
    [[[1, 5]], '10'],
    [[[3, 2, 4]], '40'],
  ],
  run(t) {
    const nums = [3, 1, 5, 8], a = [1, ...nums, 1], n = a.length;
    const dp = Array.from({ length: n }, () => Array(n).fill(0));
    const o = { rows: a, cols: a };
    const balloons = (hi) => ivals('balloons', nums.map((_, x) => [x, x + 1]), { skin: 'balloon', hi });
    t('Line of balloons', `Pad nums with 1s: a = [${a.join(', ')}]. Bursting balloon k last leaves neighbours a[i] and a[j].`, 2,
      balloons({}), grid('dp', dp, o));
    for (let gap = 2; gap < n; gap++) {
      for (let i = 0; i < n - gap; i++) {
        const j = i + gap;
        let bk = i + 1;
        for (let k = i + 1; k < j; k++) {
          const coins = a[i] * a[k] * a[j] + dp[i][k] + dp[k][j];
          if (coins > dp[i][j]) { dp[i][j] = coins; bk = k; }
        }
        const bhi = {};
        for (let x = i + 1; x < j; x++) bhi[x - 1] = x === bk ? 'ok' : 'on';
        t(`Interval (${i}, ${j})`, `Last burst k = ${bk} (val ${a[bk]}): ${a[i]}×${a[bk]}×${a[j]} + ${dp[i][bk]} + ${dp[bk][j]} = ${dp[i][j]}.`, 11,
          balloons(bhi), grid('dp', dp, { ...o, hi: { [`${i},${bk}`]: 'on', [`${bk},${j}`]: 'on', [`${i},${j}`]: 'ok' } }));
      }
    }
    t('Maximum coins', `dp[0][${n - 1}] = ${dp[0][n - 1]} coins!`, 12,
      balloons(rng(0, nums.length - 1, 'ok')), grid('dp', dp, { ...o, hi: { [`0,${n - 1}`]: 'ok' } }), vars({ answer: dp[0][n - 1] }));
  },
});

addA2Z({
  n: 1106, slug: 'parsing-a-boolean-expression', title: 'Evaluate Boolean Expression to True', topic: DP, diff: 'Hard',
  ask: 'Evaluate a nested boolean expression using "t", "f", "!(expr)", "&(e1,e2,...)", and "|(e1,e2,...)" and return True or False.',
  input: 'expression = "&(t,!(f))"',
  idea: 'Push operators, "(", "t", and "f" onto a stack, skipping commas. On every ")", pop values back to "(", pop the operator just before it, and push the evaluated result.',
  time: 'O(n)', space: 'O(n)',
  code: `
def parseBoolExpr(expression):
    st = []
    for ch in expression:
        if ch == ",":
            continue
        if ch != ")":
            st.append(ch)
            continue
        vals = []
        while st[-1] != "(":
            vals.append(st.pop())
        st.pop()
        op = st.pop()
        if op == "!":
            st.append("t" if vals[0] == "f" else "f")
        elif op == "&":
            st.append("t" if all(v == "t" for v in vals) else "f")
        else:
            st.append("t" if any(v == "t" for v in vals) else "f")
    return st[0] == "t"`,
  java: `
import java.util.*;
class Solution {
    public boolean parseBoolExpr(String expression) { //@1
        Deque<Character> st = new ArrayDeque<>(); //@2
        for (char ch : expression.toCharArray()) { //@3
            if (ch == ',') continue; //@4,5
            if (ch != ')') { //@6
                st.push(ch); //@7
                continue; //@8
            }
            List<Character> vals = new ArrayList<>(); //@9
            while (st.peek() != '(') { //@10
                vals.add(st.pop()); //@11
            }
            st.pop(); //@12
            char op = st.pop(); //@13
            if (op == '!') { //@14
                st.push(vals.get(0) == 'f' ? 't' : 'f'); //@15
            } else if (op == '&') { //@16
                st.push(vals.contains('f') ? 'f' : 't'); //@17
            } else { //@18
                st.push(vals.contains('t') ? 't' : 'f'); //@19
            }
        }
        return st.peek() == 't'; //@20
    }
}`,
  easy: [
    [7, 'Push every character except commas and closing brackets onto the stack.'],
    [13, 'When ")" arrives, collect all values inside "(...)" and grab the operator before "(".'],
    [19, 'Apply "!", "&", or "|" and push "t" or "f" back onto the stack.'],
  ],
  quiz: [
    { at: 7, q: 'When the first ")" arrives in "&(t,!(f))", which operator is popped?', o: ['"&"', '"!"'], a: 1, why: 'The innermost "(" belongs to "!", so "!(f)" evaluates first to "t".' },
    { at: 9, q: 'Then the outer "&" sees ["t", "t"]. What does it push?', o: ['"t"', '"f"'], a: 0, why: 'AND returns True only when all values are "t".' },
  ],
  build: {
    in: () => ['&(t,!(f))'],
    lines: [
      [7, 'Push tokens onto the stack until ")".', 'Nothing ever gets pushed onto the stack.'],
      [10, 'Pop operands back to the matching "(".', 'Without this loop, we never collect the arguments.'],
      [13, 'Pop the operator right before "(".', 'We have no operator to apply to vals.'],
      [15, 'Negate the single operand for "!".', 'NOT never pushes a result back.'],
      [17, 'AND is true only when all operands are "t".', 'AND never pushes a result back.'],
      [19, 'OR is true when any operand is "t".', 'OR never pushes a result back.'],
    ],
    traps: [
      [17, "st.push(vals.contains('t') ? 't' : 'f');", 'st.append("t" if any(v == "t" for v in vals) else "f")', 'That behaves like OR instead of AND.'],
      [19, "st.push(vals.contains('f') ? 'f' : 't');", 'st.append("t" if all(v == "t" for v in vals) else "f")', 'That behaves like AND instead of OR.'],
    ],
    view: { hide: ['ch'] },
  },
  want: 'True',
  more: [
    [['|(f,t)'], 'True'],
    [['&(t,f)'], 'False'],
    [['!(&(f,t))'], 'True'],
    [['|(f,&(t,f))'], 'False'],
  ],
  run(t) {
    const expr = '&(t,!(f))', chars = [...expr], st = [];
    t('Start', 'Scan left to right, pushing tokens until a closing ")".', 2,
      arr('expr', chars), arr('stack', st));
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      if (ch === ',') continue;
      if (ch !== ')') {
        st.push(ch);
        t(`Push "${ch}"`, `Not ")", so push "${ch}" onto the stack.`, 7,
          arr('expr', chars, { ptr: { i }, hi: { [i]: 'on' } }), arr('stack', st, { hi: { [st.length - 1]: 'on' } }));
        continue;
      }
      const vals = [];
      while (st[st.length - 1] !== '(') vals.push(st.pop());
      st.pop();
      const op = st.pop();
      const res = op === '!' ? (vals[0] === 'f' ? 't' : 'f')
        : op === '&' ? (vals.every((v) => v === 't') ? 't' : 'f')
          : (vals.some((v) => v === 't') ? 't' : 'f');
      st.push(res);
      t(`Evaluate ${op}(${vals.join(',')})`, `Popped up to "(", applied "${op}", pushed "${res}".`, op === '!' ? 15 : op === '&' ? 17 : 19,
        arr('expr', chars, { ptr: { i }, hi: { [i]: 'ok' } }), arr('stack', st, { hi: { [st.length - 1]: 'ok' } }), vars({ op, res: `"${res}"` }));
    }
    const ans = st[0] === 't' ? 'True' : 'False';
    t('Final value', `Single item on stack is "${st[0]}" → return ${ans}.`, 20,
      arr('expr', chars, { hi: rng(0, chars.length - 1, 'ok') }), arr('stack', st, { hi: { 0: 'ok' } }), vars({ answer: ans }));
  },
});

addA2Z({
  n: 132, slug: 'palindrome-partitioning-ii', title: 'Palindrome Partitioning - II', topic: DP, diff: 'Hard',
  ask: 'Partition string s into substrings that are all palindromes. Return the minimum number of cuts needed.',
  input: 's = "aabbc"',
  idea: 'Let dp[i] be the minimum cuts for the first i letters, with dp[0] = −1 so a palindrome from index 0 costs 0 cuts. For every palindromic slice s[j..i], try dp[j] + 1.',
  time: 'O(n³)', space: 'O(n)',
  code: `
def minCut(s):
    n = len(s)
    dp = [i - 1 for i in range(n + 1)]
    for i in range(n):
        for j in range(i + 1):
            sub = s[j:i + 1]
            if sub == sub[::-1]:
                dp[i + 1] = min(dp[i + 1], dp[j] + 1)
    return dp[n]`,
  java: `
class Solution {
    public int minCut(String s) { //@1
        int n = s.length(); //@2
        int[] dp = new int[n + 1]; //@3
        for (int i = 0; i <= n; i++) dp[i] = i - 1; //@3
        for (int i = 0; i < n; i++) { //@4
            for (int j = 0; j <= i; j++) { //@5
                String sub = s.substring(j, i + 1); //@6
                if (sub.equals(new StringBuilder(sub).reverse().toString())) { //@7
                    dp[i + 1] = Math.min(dp[i + 1], dp[j] + 1); //@8
                }
            }
        }
        return dp[n]; //@9
    }
}`,
  easy: [
    [3, 'Start dp[0] = −1 so a palindrome starting at index 0 needs 0 cuts.'],
    [7, 'Check every ending slice s[j..i] to see if it reads the same backwards.'],
    [8, 'If it is a palindrome, update dp[i + 1] with dp[j] + 1.'],
  ],
  quiz: [
    { at: 1, q: 'Why initialize dp[0] = −1?', o: ['So dp[0] + 1 = 0 cuts for a full prefix palindrome', 'To flag errors'], a: 0, why: 'A single palindrome covering the start of the string needs zero cuts before it.' },
    { at: 5, q: 'In "aabbc", what cuts achieve dp[5] = 2?', o: ['"aa" | "bb" | "c"', '"a" | "a" | "bbc"'], a: 0, why: 'Two cuts split it into three palindromes: "aa", "bb", and "c".' },
  ],
  build: {
    in: () => ['aabbc'],
    lines: [
      [3, 'Initialize dp with dp[i] = i - 1.', 'Without dp[0] = -1, prefix palindromes count an extra cut.'],
      [5, 'Try every start index j <= i.', 'We only cut single letters instead of checking spans.'],
      [7, 'Test whether s[j..i] is a palindrome.', 'Every substring would be accepted as a palindrome.'],
      [8, 'Take the minimum cuts using dp[j] + 1.', 'Palindromes are found, yet dp never shrinks.'],
      [9, 'Return dp[n] for the full string.', 'dp completes, yet nothing is returned.'],
    ],
    traps: [
      [3, 'for (int i = 0; i <= n; i++) dp[i] = i;', 'dp = [i for i in range(n + 1)]', 'Starting dp[0] at 0 counts a phantom cut before the very first palindrome.'],
      [8, 'dp[i + 1] = dp[j] + 1;', 'dp[i + 1] = dp[j] + 1', 'Overwriting with the latest palindrome throws away a better split found earlier.'],
    ],
    view: { hide: ['n', 'sub'] },
  },
  want: '2',
  more: [
    [['aab'], '1'],
    [['a'], '0'],
    [['ab'], '1'],
    [['abcba'], '0'],
  ],
  run(t) {
    const s = 'aabbc', n = s.length, chars = [...s];
    const dp = Array.from({ length: n + 1 }, (_, i) => i - 1);
    t('Initial dp', 'dp[0] = −1; worst case for a prefix of length i is i − 1 cuts.', 3,
      arr('s', chars), arr('dp', dp));
    for (let i = 0; i < n; i++) {
      let bestJ = i;
      for (let j = 0; j <= i; j++) {
        const sub = s.slice(j, i + 1);
        if (sub === [...sub].reverse().join('') && dp[j] + 1 <= dp[i + 1]) {
          dp[i + 1] = dp[j] + 1;
          bestJ = j;
        }
      }
      t(`End i = ${i} ("${s[i]}")`, `Best palindrome ending here is "${s.slice(bestJ, i + 1)}" → dp[${i + 1}] = ${dp[i + 1]}.`, 8,
        arr('s', chars, { win: [bestJ, i], hi: rng(bestJ, i, 'ok') }),
        arr('dp', dp, { ptr: { i: i + 1 }, hi: { [i + 1]: 'ok' } }));
    }
    t('Minimum cuts', `dp[${n}] = ${dp[n]} ("aa" | "bb" | "c").`, 9,
      arr('s', chars, { hi: { 0: 'on', 1: 'on', 2: 'ok', 3: 'ok', 4: 'dim' } }),
      arr('dp', dp, { hi: { [n]: 'ok' } }), vars({ answer: dp[n] }));
  },
});

addA2Z({
  n: 1043, slug: 'partition-array-for-maximum-sum', title: 'Partition Array for Maximum Sum', topic: DP, diff: 'Medium',
  ask: 'Split arr into contiguous chunks of length at most k, then replace every value in each chunk with that chunk’s maximum. Return the largest possible sum.',
  input: 'arr = [1, 15, 7, 9, 2], k = 3',
  idea: 'Let dp[i] be the best sum for the first i elements. Try every final chunk size 1..k ending at i, track its running maximum, and add best * size to dp[i − size].',
  time: 'O(n · k)', space: 'O(n)',
  code: `
def maxSumAfterPartitioning(arr, k):
    n = len(arr)
    dp = [0] * (n + 1)
    for i in range(1, n + 1):
        best = 0
        for size in range(1, min(k, i) + 1):
            best = max(best, arr[i - size])
            dp[i] = max(dp[i], dp[i - size] + best * size)
    return dp[n]`,
  java: `
class Solution {
    public int maxSumAfterPartitioning(int[] arr, int k) { //@1
        int n = arr.length; //@2
        int[] dp = new int[n + 1]; //@3
        for (int i = 1; i <= n; i++) { //@4
            int best = 0; //@5
            for (int size = 1; size <= Math.min(k, i); size++) { //@6
                best = Math.max(best, arr[i - size]); //@7
                dp[i] = Math.max(dp[i], dp[i - size] + best * size); //@8
            }
        }
        return dp[n]; //@9
    }
}`,
  easy: [
    [3, 'dp[i] stores the best sum for the first i elements.'],
    [7, 'Walk backward up to k elements, updating the chunk’s maximum value.'],
    [8, 'Score that chunk as best * size and add it to dp[i − size].'],
  ],
  quiz: [
    { at: 3, q: 'For the first 3 elements [1, 15, 7] with k = 3, what is dp[3]?', o: ['23', '45'], a: 1, why: 'One chunk of size 3 turns all three into 15: 15 × 3 = 45.' },
    { at: 5, q: 'Why does the optimal split for [1, 15, 7, 9, 2] give 63?', o: ['[1, 15, 7] + [9, 2]', '[1] + [15, 7, 9] + [2]'], a: 0, why: '45 + 18 = 63 beats 1 + 45 + 2 = 48.' },
  ],
  build: {
    in: () => [[1, 15, 7, 9, 2], 3],
    lines: [
      [3, 'Create the dp table of length n + 1.', 'There is no array to store prefix sums.'],
      [5, 'Reset the running max for the last chunk.', 'Without resetting best, max leaks across prefixes.'],
      [6, 'Try chunk sizes from 1 up to min(k, i).', 'No chunk sizes are explored.'],
      [7, 'Update the chunk’s max as it grows left.', 'best stays 0 for every chunk.'],
      [8, 'Keep the best total dp[i - size] + best * size.', 'dp never updates from any chunk.'],
      [9, 'Return dp[n] for the whole array.', 'dp completes, yet nothing is returned.'],
    ],
    traps: [
      [8, 'dp[i] = Math.max(dp[i], dp[i - size] + best);', 'dp[i] = max(dp[i], dp[i - size] + best)', 'Every element in the chunk is replaced by best, so you must multiply by size.'],
      [6, 'for (int size = 1; size < Math.min(k, i); size++) {', 'for size in range(1, min(k, i)):', 'Stopping before min(k, i) never lets a chunk reach full size k.'],
    ],
    view: { bars: ['arr'], hide: ['n', 'k'] },
  },
  want: '63',
  more: [
    [[[1, 4, 1, 5, 7, 3, 6, 1, 9, 9, 3], 4], '83'],
    [[[1], 1], '1'],
    [[[1, 15, 7, 9, 2, 5, 10], 3], '84'],
  ],
  run(t) {
    const a = [1, 15, 7, 9, 2], k = 3, n = a.length;
    const dp = Array(n + 1).fill(0);
    t('Start', `Allow chunks of length up to k = ${k}. dp[0] = 0.`, 3,
      arr('arr', a, { bars: true }), arr('dp', dp));
    for (let i = 1; i <= n; i++) {
      let best = 0, bSize = 1, bVal = 0;
      for (let size = 1; size <= Math.min(k, i); size++) {
        best = Math.max(best, a[i - size]);
        const cand = dp[i - size] + best * size;
        if (cand > dp[i]) { dp[i] = cand; bSize = size; bVal = best; }
      }
      t(`Prefix length ${i}`, `Best last chunk: size ${bSize} (max ${bVal}) → dp[${i}] = ${dp[i - bSize]} + ${bVal}×${bSize} = ${dp[i]}.`, 8,
        arr('arr', a, { bars: true, win: [i - bSize, i - 1], hi: rng(i - bSize, i - 1, 'ok') }),
        arr('dp', dp, { ptr: { i }, hi: { [i]: 'ok' } }));
    }
    t('Best total', `dp[${n}] = ${dp[n]} from [1, 15, 7] (45) + [9, 2] (18).`, 9,
      arr('arr', a, { bars: true, hi: { 0: 'on', 1: 'on', 2: 'on', 3: 'ok', 4: 'ok' } }),
      arr('dp', dp, { hi: { [n]: 'ok' } }), vars({ answer: dp[n] }));
  },
});

addA2Z({
  n: 1277, slug: 'count-square-submatrices-with-all-ones', title: 'Count Square Submatrices with All Ones', topic: DP, diff: 'Medium',
  ask: 'Given a binary matrix of 0s and 1s, count how many square submatrices are completely filled with 1s.',
  input: 'matrix = [[0, 1, 1, 1], [1, 1, 1, 1], [0, 1, 1, 1]]',
  idea: 'Let dp[r][c] be the side length of the largest all-ones square ending at bottom-right corner (r, c). That number also equals how many all-ones squares end there, so summing dp gives the answer.',
  time: 'O(m · n)', space: 'O(m · n)',
  code: `
def countSquares(matrix):
    m, n = len(matrix), len(matrix[0])
    dp = [[0] * n for _ in range(m)]
    total = 0
    for r in range(m):
        for c in range(n):
            if matrix[r][c] == 1:
                if r == 0 or c == 0:
                    dp[r][c] = 1
                else:
                    dp[r][c] = 1 + min(dp[r - 1][c], dp[r][c - 1], dp[r - 1][c - 1])
                total += dp[r][c]
    return total`,
  java: `
class Solution {
    public int countSquares(int[][] matrix) { //@1
        int m = matrix.length, n = matrix[0].length; //@2
        int[][] dp = new int[m][n]; //@3
        int total = 0; //@4
        for (int r = 0; r < m; r++) { //@5
            for (int c = 0; c < n; c++) { //@6
                if (matrix[r][c] == 1) { //@7
                    if (r == 0 || c == 0) { //@8
                        dp[r][c] = 1; //@9
                    } else { //@10
                        dp[r][c] = 1 + Math.min(dp[r - 1][c], Math.min(dp[r][c - 1], dp[r - 1][c - 1])); //@11
                    }
                    total += dp[r][c]; //@12
                }
            }
        }
        return total; //@13
    }
}`,
  easy: [
    [9, 'On the top row or left column, a 1 can only form a 1×1 square.'],
    [11, 'Inside the grid, add 1 to the smallest of up, left, and top-left neighbours.'],
    [12, 'A side-k square ending here contributes k squares (1×1 through k×k) to total.'],
  ],
  quiz: [
    { at: 7, q: 'Why do we take min instead of max of the three neighbours?', o: ['One 0 breaks the bigger square', 'min is faster'], a: 0, why: 'A square only grows when all three neighbouring squares support it.' },
    { at: 12, q: 'If dp[2][3] = 3, how many squares end at corner (2, 3)?', o: ['1', '3'], a: 1, why: 'Sizes 1×1, 2×2, and 3×3 all end at (2, 3).' },
  ],
  build: {
    in: () => [[[0, 1, 1, 1], [1, 1, 1, 1], [0, 1, 1, 1]]],
    lines: [
      [3, 'Allocate the dp grid of the same size.', 'There is no table to hold square sizes.'],
      [7, 'Only cells containing 1 can end a square.', 'Zeros would also grow squares.'],
      [9, 'Edge cells with a 1 form only a 1×1 square.', 'First row and column would stay 0.'],
      [11, 'Interior cell = 1 + min(up, left, diagonal).', 'Interior cells never grow beyond 0.'],
      [12, 'Add dp[r][c] to total.', 'Squares are measured, yet never counted.'],
      [13, 'Return total.', 'The grid completes, yet nothing is returned.'],
    ],
    traps: [
      [11, 'dp[r][c] = 1 + Math.max(dp[r - 1][c], Math.max(dp[r][c - 1], dp[r - 1][c - 1]));', 'dp[r][c] = 1 + max(dp[r - 1][c], dp[r][c - 1], dp[r - 1][c - 1])', 'A square is limited by its weakest neighbour, not its strongest.'],
      [12, 'total = Math.max(total, dp[r][c]);', 'total = max(total, dp[r][c])', 'That only returns the largest side length instead of counting every square.'],
    ],
    view: { grid: ['matrix', 'dp'], hide: ['m', 'n'] },
  },
  want: '15',
  more: [
    [[[[1, 0, 1], [1, 1, 0], [1, 1, 0]]], '7'],
    [[[[0, 0], [0, 0]]], '0'],
  ],
  run(t) {
    const M = [[0, 1, 1, 1], [1, 1, 1, 1], [0, 1, 1, 1]];
    const m = M.length, n = M[0].length;
    const dp = Array.from({ length: m }, () => Array(n).fill(0));
    let total = 0;
    t('Input matrix', 'Count how many all-1 squares end at each cell, then sum them.', 3,
      grid('matrix', M), grid('dp', dp), vars({ total }));
    for (let r = 0; r < m; r++) {
      for (let c = 0; c < n; c++) {
        if (M[r][c] === 1) {
          dp[r][c] = r === 0 || c === 0 ? 1 : 1 + Math.min(dp[r - 1][c], dp[r][c - 1], dp[r - 1][c - 1]);
          total += dp[r][c];
          const hi = r === 0 || c === 0
            ? { [`${r},${c}`]: 'ok' }
            : { [`${r - 1},${c}`]: 'on', [`${r},${c - 1}`]: 'on', [`${r - 1},${c - 1}`]: 'on', [`${r},${c}`]: 'ok' };
          t(`Cell (${r}, ${c})`, `Largest square ending here has side ${dp[r][c]} → total = ${total}.`, r === 0 || c === 0 ? 9 : 11,
            grid('matrix', M, { hi: { [`${r},${c}`]: 'ok' } }), grid('dp', dp, { hi }), vars({ total }));
        }
      }
    }
    t('All squares counted', `Sum of all dp cells is ${total}.`, 13,
      grid('matrix', M), grid('dp', dp, { hi: { '2,3': 'ok' } }), vars({ answer: total }));
  },
});
