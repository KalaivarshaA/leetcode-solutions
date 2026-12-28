# 3964. Minimum Lights to Illuminate a Road

**Difficulty:** Medium
**Problem:** https://leetcode.com/problems/minimum-lights-to-illuminate-a-road/

## Intuition

First find which positions the working bulbs already light. Each new bulb covers 3 consecutive positions, so for the leftmost dark position it is best to place the bulb one step to its right.

## Approach

1. Use a difference array to mark every range lit by a working bulb.
2. Scan left to right. At a dark position `i` not yet covered by an added bulb, add one bulb and mark coverage up to `i + 2`.

## Complexity

- Time: O(n)
- Space: O(n)

## Solutions

### Java

```java
class Solution {
    public int minLights(int[] lights) {
        int n = lights.length;
        int[] diff = new int[n + 1];
        for (int i = 0; i < n; i++) {
            if (lights[i] > 0) {
                diff[Math.max(0, i - lights[i])]++;
                diff[Math.min(n - 1, i + lights[i]) + 1]--;
            }
        }
        int lit = 0, res = 0, coveredTill = -1;
        for (int i = 0; i < n; i++) {
            lit += diff[i];
            if (lit == 0 && i > coveredTill) {
                res++;
                coveredTill = i + 2;
            }
        }
        return res;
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
    int minLights(vector<int>& lights) {
        int n = lights.size();
        vector<int> diff(n + 1, 0);
        for (int i = 0; i < n; i++) {
            if (lights[i] > 0) {
                diff[max(0, i - lights[i])]++;
                diff[min(n - 1, i + lights[i]) + 1]--;
            }
        }
        int lit = 0, res = 0, coveredTill = -1;
        for (int i = 0; i < n; i++) {
            lit += diff[i];
            if (lit == 0 && i > coveredTill) {
                res++;
                coveredTill = i + 2;
            }
        }
        return res;
    }
};
```

### Python

```python
class Solution:
    def minLights(self, lights):
        n = len(lights)
        diff = [0] * (n + 1)
        for i, v in enumerate(lights):
            if v > 0:
                diff[max(0, i - v)] += 1
                diff[min(n - 1, i + v) + 1] -= 1
        lit = res = 0
        covered_till = -1
        for i in range(n):
            lit += diff[i]
            if lit == 0 and i > covered_till:
                res += 1
                covered_till = i + 2
        return res
```

### JavaScript

```javascript
/**
 * @param {number[]} lights
 * @return {number}
 */
var minLights = function (lights) {
    const n = lights.length;
    const diff = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) {
        if (lights[i] > 0) {
            diff[Math.max(0, i - lights[i])]++;
            diff[Math.min(n - 1, i + lights[i]) + 1]--;
        }
    }
    let lit = 0, res = 0, coveredTill = -1;
    for (let i = 0; i < n; i++) {
        lit += diff[i];
        if (lit === 0 && i > coveredTill) {
            res++;
            coveredTill = i + 2;
        }
    }
    return res;
};
```
