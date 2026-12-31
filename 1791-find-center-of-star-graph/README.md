# 1791. Find Center of Star Graph

**Difficulty:** Easy
**Problem:** https://leetcode.com/problems/find-center-of-star-graph/

## Intuition

The center belongs to every edge, so it is the node shared by the first two edges.

## Approach

Take the two ends of the first edge. If the first end also appears in the second edge, it is the center; otherwise the other end is.

## Complexity

- Time: O(1)
- Space: O(1)

## Solutions

### Java

```java
class Solution {
    public int findCenter(int[][] edges) {
        int a = edges[0][0];
        int b = edges[0][1];

        if (a == edges[1][0] || a == edges[1][1]) {
            return a;
        }
        return b;
    }
}
```

### C++

```cpp
#include <vector>
using namespace std;

class Solution {
public:
    int findCenter(vector<vector<int>>& edges) {
        int a = edges[0][0];
        int b = edges[0][1];
        if (a == edges[1][0] || a == edges[1][1]) return a;
        return b;
    }
};
```

### Python

```python
class Solution:
    def findCenter(self, edges):
        a, b = edges[0]
        return a if a in edges[1] else b
```

### JavaScript

```javascript
/**
 * @param {number[][]} edges
 * @return {number}
 */
var findCenter = function (edges) {
    const [a, b] = edges[0];
    return edges[1].includes(a) ? a : b;
};
```
