# 1796. Second Largest Digit in a String

**Difficulty:** Easy
**Problem:** https://leetcode.com/problems/second-largest-digit-in-a-string/

## Intuition

Only the two largest different digits matter, so they can be tracked in one pass without sorting.

## Approach

For each digit:

1. If it is larger than `first`, move `first` to `second` and store the digit in `first`.
2. Otherwise, if it is between `second` and `first`, store it in `second`.

Repeated copies of the largest digit are ignored. If there is no second digit, `second` stays -1.

## Complexity

- Time: O(n)
- Space: O(1) extra (the Java `toCharArray()` copy uses O(n))

## Solutions

### Java

```java
class Solution {
    public int secondHighest(String s) {
        int first = -1, second = -1;
        for (char c : s.toCharArray()) {
            if (c >= '0' && c <= '9') {
                int dig = c - '0';
                if (dig > first) {
                    second = first;
                    first = dig;
                } else if (dig < first && dig > second) {
                    second = dig;
                }
            }
        }
        return second;
    }
}
```

### C++

```cpp
#include <string>
using namespace std;

class Solution {
public:
    int secondHighest(string s) {
        int first = -1, second = -1;
        for (char c : s) {
            if (c >= '0' && c <= '9') {
                int dig = c - '0';
                if (dig > first) {
                    second = first;
                    first = dig;
                } else if (dig < first && dig > second) {
                    second = dig;
                }
            }
        }
        return second;
    }
};
```

### Python

```python
class Solution:
    def secondHighest(self, s: str) -> int:
        first = second = -1
        for c in s:
            if c.isdigit():
                dig = int(c)
                if dig > first:
                    second, first = first, dig
                elif second < dig < first:
                    second = dig
        return second
```

### JavaScript

```javascript
/**
 * @param {string} s
 * @return {number}
 */
var secondHighest = function (s) {
    let first = -1, second = -1;
    for (const c of s) {
        if (c >= "0" && c <= "9") {
            const dig = Number(c);
            if (dig > first) {
                second = first;
                first = dig;
            } else if (dig < first && dig > second) {
                second = dig;
            }
        }
    }
    return second;
};
```
