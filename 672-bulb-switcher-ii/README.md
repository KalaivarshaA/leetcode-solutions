# 672. Bulb Switcher II

**Difficulty:** Medium
**Problem:** https://leetcode.com/problems/bulb-switcher-ii/

## Intuition

Pressing a button twice cancels out, and order does not matter. So only the odd/even press count of each of the four buttons affects the result.

The button patterns repeat every 6 bulbs, and the states of the first 3 bulbs determine all the others. We can therefore treat `n` as `min(n, 3)`.

## Approach

With so few cases, the answer can be listed directly:

| n (capped) | presses = 0 | presses = 1 | presses = 2 | presses >= 3 |
|---|---|---|---|---|
| 1 | 1 | 2 | 2 | 2 |
| 2 | 1 | 3 | 4 | 4 |
| 3 | 1 | 4 | 7 | 8 |

## Complexity

- Time: O(1)
- Space: O(1)

## Solutions

### Java

```java
class Solution {
    public int flipLights(int n, int presses) {
        n = Math.min(n, 3);
        if (presses == 0) return 1;
        if (n == 1) return 2;
        if (n == 2) return presses == 1 ? 3 : 4;
        if (presses == 1) return 4;
        return presses == 2 ? 7 : 8;
    }
}
```

### C++

```cpp
#include <algorithm>

class Solution {
public:
    int flipLights(int n, int presses) {
        n = std::min(n, 3);
        if (presses == 0) return 1;
        if (n == 1) return 2;
        if (n == 2) return presses == 1 ? 3 : 4;
        if (presses == 1) return 4;
        return presses == 2 ? 7 : 8;
    }
};
```

### Python

```python
class Solution:
    def flipLights(self, n: int, presses: int) -> int:
        n = min(n, 3)
        if presses == 0:
            return 1
        if n == 1:
            return 2
        if n == 2:
            return 3 if presses == 1 else 4
        if presses == 1:
            return 4
        return 7 if presses == 2 else 8
```

### JavaScript

```javascript
/**
 * @param {number} n
 * @param {number} presses
 * @return {number}
 */
var flipLights = function (n, presses) {
    n = Math.min(n, 3);
    if (presses === 0) return 1;
    if (n === 1) return 2;
    if (n === 2) return presses === 1 ? 3 : 4;
    if (presses === 1) return 4;
    return presses === 2 ? 7 : 8;
};
```
