# 3842. Toggle Light Bulbs

**Difficulty:** Easy
**Problem:** https://leetcode.com/problems/toggle-light-bulbs/

## Intuition

Each occurrence of a number flips that bulb, so a bulb ends up on if its number appears an odd number of times.

## Approach

Keep a boolean array for bulbs 1 to 100, flip the entry for each input, then collect the bulbs that are on in increasing order.

## Complexity

- Time: O(n + 100)
- Space: O(100), which is constant (excluding the output)

## Solutions

### Java

```java
class Solution {
    public List<Integer> toggleLightBulbs(List<Integer> bulbs) {
        boolean[] on = new boolean[101];
        for (int b : bulbs) {
            on[b] = !on[b];
        }
        List<Integer> res = new ArrayList<>();
        for (int i = 1; i <= 100; i++) {
            if (on[i]) {
                res.add(i);
            }
        }
        return res;
    }
}
```

### C++

```cpp
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> toggleLightBulbs(vector<int>& bulbs) {
        bool on[101] = {false};
        for (int b : bulbs) on[b] = !on[b];
        vector<int> res;
        for (int i = 1; i <= 100; i++)
            if (on[i]) res.push_back(i);
        return res;
    }
};
```

### Python

```python
class Solution:
    def toggleLightBulbs(self, bulbs):
        on = [False] * 101
        for b in bulbs:
            on[b] = not on[b]
        return [i for i in range(1, 101) if on[i]]
```

### JavaScript

```javascript
/**
 * @param {number[]} bulbs
 * @return {number[]}
 */
var toggleLightBulbs = function (bulbs) {
    const on = new Array(101).fill(false);
    for (const b of bulbs) on[b] = !on[b];
    const res = [];
    for (let i = 1; i <= 100; i++) if (on[i]) res.push(i);
    return res;
};
```
