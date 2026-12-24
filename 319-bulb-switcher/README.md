# Bulb Switcher: Only Perfect Squares Stay On

[Problem link](https://leetcode.com/problems/bulb-switcher/)

## Intuition
Bulb `k` is toggled in round `i` only if `i` divides `k`. It stays on only if it has an odd number of divisors. Divisors come in pairs, except when both are the same number, which happens only for perfect squares. So the answer is the number of perfect squares up to `n`, which is floor(√n).

## Approaches (Java)

### 1. Simulation: time O(n log n), space O(n). Too slow and memory heavy for n = 10^9.
```java
class Solution {
    public int bulbSwitch(int n) {
        boolean[] on = new boolean[n + 1];
        for (int i = 1; i <= n; i++)
            for (int j = i; j <= n; j += i)
                on[j] = !on[j];
        int count = 0;
        for (boolean b : on)
            if (b) count++;
        return count;
    }
}
```

### 2. Count perfect squares: time O(√n), space O(1)
```java
class Solution {
    public int bulbSwitch(int n) {
        int count = 0;
        for (long i = 1; i * i <= n; i++)
            count++;
        return count;
    }
}
```

### 3. Binary search: time O(log n), space O(1)
```java
class Solution {
    public int bulbSwitch(int n) {
        long low = 0, high = n;
        while (low <= high) {
            long mid = (low + high) / 2;
            if (mid * mid <= n) low = mid + 1;
            else high = mid - 1;
        }
        return (int) high;
    }
}
```

### 4. Square root (best): time O(1), space O(1)
See [Solution.java](Solution.java), [C++](Solution.cpp), [Python](solution.py), [JavaScript](solution.js).
