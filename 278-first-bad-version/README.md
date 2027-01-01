# 278. First Bad Version

**Difficulty:** Easy
**Problem:** https://leetcode.com/problems/first-bad-version/

## Intuition

Once a version is bad, all later versions are bad too. That ordering allows a binary search for the first bad one.

## Approach

Search the range 1 to n. If the middle version is bad, keep it and everything before it; otherwise search after it. Stop when one version remains.

`left + (right - left) / 2` avoids integer overflow when n is close to 2^31 - 1.

## Complexity

- Time: O(log n) API calls
- Space: O(1)

## Solutions

### Java

```java
/* The isBadVersion API is defined in the parent class VersionControl.
      boolean isBadVersion(int version); */

public class Solution extends VersionControl {
    public int firstBadVersion(int n) {
        int left = 1;
        int right = n;

        while (left < right) {
            int mid = left + (right - left) / 2;

            if (isBadVersion(mid)) {
                right = mid;      // mid could be the first bad one
            } else {
                left = mid + 1;   // first bad one is after mid
            }
        }

        return left;
    }
}
```

### C++

```cpp
// The API isBadVersion is defined for you.
// bool isBadVersion(int version);

class Solution {
public:
    int firstBadVersion(int n) {
        int left = 1, right = n;
        while (left < right) {
            int mid = left + (right - left) / 2;
            if (isBadVersion(mid)) right = mid;
            else left = mid + 1;
        }
        return left;
    }
};
```

### Python

```python
# The isBadVersion API is already defined for you.
# def isBadVersion(version: int) -> bool:

class Solution:
    def firstBadVersion(self, n: int) -> int:
        left, right = 1, n
        while left < right:
            mid = (left + right) // 2
            if isBadVersion(mid):
                right = mid
            else:
                left = mid + 1
        return left
```

### JavaScript

```javascript
/**
 * @param {function} isBadVersion
 * @return {function}
 */
var solution = function (isBadVersion) {
    return function (n) {
        let left = 1, right = n;
        while (left < right) {
            const mid = left + Math.floor((right - left) / 2);
            if (isBadVersion(mid)) right = mid;
            else left = mid + 1;
        }
        return left;
    };
};
```
