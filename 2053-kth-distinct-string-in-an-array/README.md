# 2053. Kth Distinct String in an Array

**Difficulty:** Easy
**Problem:** https://leetcode.com/problems/kth-distinct-string-in-an-array/

## Intuition

A string is distinct only if it appears exactly once, so count every string first.

## Approach

1. Count each string with a hash map.
2. Scan the array again in its original order, and return the kth string whose count is 1.
3. If there are fewer than k, return an empty string.

## Complexity

For n strings of length at most 5:

- Time: O(n) on average
- Space: O(n)

## Solutions

### Java

```java
class Solution {
    public String kthDistinct(String[] arr, int k) {
        Map<String, Integer> map = new HashMap<>();
        for (String s : arr) {
            map.put(s, map.getOrDefault(s, 0) + 1);
        }
        for (String s : arr) {
            if (map.get(s) == 1) {
                k--;
                if (k == 0) return s;
            }
        }
        return "";
    }
}
```

### C++

```cpp
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;

class Solution {
public:
    string kthDistinct(vector<string>& arr, int k) {
        unordered_map<string, int> count;
        for (const string& s : arr) count[s]++;
        for (const string& s : arr)
            if (count[s] == 1 && --k == 0) return s;
        return "";
    }
};
```

### Python

```python
class Solution:
    def kthDistinct(self, arr, k):
        count = {}
        for s in arr:
            count[s] = count.get(s, 0) + 1
        for s in arr:
            if count[s] == 1:
                k -= 1
                if k == 0:
                    return s
        return ""
```

### JavaScript

```javascript
/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
var kthDistinct = function (arr, k) {
    const count = new Map();
    for (const s of arr) count.set(s, (count.get(s) || 0) + 1);
    for (const s of arr) {
        if (count.get(s) === 1 && --k === 0) return s;
    }
    return "";
};
```
