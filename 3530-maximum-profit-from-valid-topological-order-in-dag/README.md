# 3530. Maximum Profit from Valid Topological Order in DAG

**Difficulty:** Hard
**Problem:** https://leetcode.com/problems/maximum-profit-from-valid-topological-order-in-dag/

## Intuition

With at most 22 nodes, we can track which set of nodes has been processed. The next position depends only on the size of that set, not on the order inside it.

## Approach

1. For each node, store its prerequisites as a bitmask.
2. Let `dp[mask]` be the best profit after processing the nodes in `mask`.
3. From each reachable mask, add any unprocessed node whose prerequisites are all in the mask, at position `bitCount(mask) + 1`.

## Complexity

- Time: O(n * 2^n)
- Space: O(2^n)

## Solutions

### Java

```java
class Solution {
    public int maxProfit(int n, int[][] edges, int[] score) {
        int[] need = new int[n];
        for (int[] e : edges) {
            int a = e[0], b = e[1];
            need[b] |= (1 << a);
        }
        int[] dp = new int[1 << n];
        Arrays.fill(dp, -1);
        dp[0] = 0;
        for (int mask = 0; mask < (1 << n); mask++) {
            if (dp[mask] == -1) continue;
            int pos = Integer.bitCount(mask) + 1;
            for (int i = 0; i < n; i++) {
                if ((mask & (1 << i)) == 0 && (need[i] & mask) == need[i]) {
                    int nmask = mask | (1 << i);
                    dp[nmask] = Math.max(dp[nmask], dp[mask] + score[i] * pos);
                }
            }
        }
        return dp[(1 << n) - 1];
    }
}
```

### C++

```cpp
#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int maxProfit(int n, vector<vector<int>>& edges, vector<int>& score) {
        vector<int> need(n, 0);
        for (auto& e : edges) need[e[1]] |= 1 << e[0];
        vector<int> dp(1 << n, -1);
        dp[0] = 0;
        for (int mask = 0; mask < (1 << n); mask++) {
            if (dp[mask] == -1) continue;
            int pos = __builtin_popcount(mask) + 1;
            for (int i = 0; i < n; i++) {
                if (!(mask & (1 << i)) && (need[i] & mask) == need[i]) {
                    int next = mask | (1 << i);
                    dp[next] = max(dp[next], dp[mask] + score[i] * pos);
                }
            }
        }
        return dp[(1 << n) - 1];
    }
};
```

### Python

```python
class Solution:
    def maxProfit(self, n, edges, score):
        need = [0] * n
        for a, b in edges:
            need[b] |= 1 << a
        full = (1 << n) - 1
        dp = [-1] * (1 << n)
        dp[0] = 0
        for mask in range(full):
            if dp[mask] < 0:
                continue
            pos = bin(mask).count("1") + 1
            rest = full ^ mask
            while rest:
                bit = rest & -rest
                rest ^= bit
                i = bit.bit_length() - 1
                if need[i] & mask == need[i]:
                    value = dp[mask] + score[i] * pos
                    if value > dp[mask | bit]:
                        dp[mask | bit] = value
        return dp[full]
```

### JavaScript

```javascript
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} score
 * @return {number}
 */
var maxProfit = function (n, edges, score) {
    const need = new Array(n).fill(0);
    for (const [a, b] of edges) need[b] |= 1 << a;
    const dp = new Int32Array(1 << n).fill(-1);
    dp[0] = 0;
    for (let mask = 0; mask < (1 << n); mask++) {
        if (dp[mask] === -1) continue;
        let pos = 1;
        for (let m = mask; m; m &= m - 1) pos++;
        for (let i = 0; i < n; i++) {
            if (!(mask & (1 << i)) && (need[i] & mask) === need[i]) {
                const next = mask | (1 << i);
                dp[next] = Math.max(dp[next], dp[mask] + score[i] * pos);
            }
        }
    }
    return dp[(1 << n) - 1];
};
```
