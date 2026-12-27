# 3894. Traffic Signal Color

**Difficulty:** Easy
**Problem:** https://leetcode.com/problems/traffic-signal-color/

## Intuition

Each signal state is tied to an exact value or a range of the timer.

## Approach

Check each condition in turn and return "Invalid" if none match.

## Complexity

- Time: O(1)
- Space: O(1)

## Solutions

### Java

```java
class Solution {
    public String trafficSignal(int timer) {
        if (timer == 0) return "Green";
        if (timer == 30) return "Orange";
        if (timer > 30 && timer <= 90) return "Red";
        return "Invalid";
    }
}
```

### C++

```cpp
#include <string>
using namespace std;

class Solution {
public:
    string trafficSignal(int timer) {
        if (timer == 0) return "Green";
        if (timer == 30) return "Orange";
        if (timer > 30 && timer <= 90) return "Red";
        return "Invalid";
    }
};
```

### Python

```python
class Solution:
    def trafficSignal(self, timer: int) -> str:
        if timer == 0:
            return "Green"
        if timer == 30:
            return "Orange"
        if 30 < timer <= 90:
            return "Red"
        return "Invalid"
```

### JavaScript

```javascript
/**
 * @param {number} timer
 * @return {string}
 */
var trafficSignal = function (timer) {
    if (timer === 0) return "Green";
    if (timer === 30) return "Orange";
    if (timer > 30 && timer <= 90) return "Red";
    return "Invalid";
};
```
