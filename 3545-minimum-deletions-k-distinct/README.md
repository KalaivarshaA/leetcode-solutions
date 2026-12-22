# 3545. Minimum Deletions for At Most K Distinct Characters

[Problem link](https://leetcode.com/problems/minimum-deletions-for-at-most-k-distinct-characters/)

## Intuition
Keep the `k` most frequent characters and delete all the others.

## Approach
1. Count each letter in an array of size 26.
2. Sort the counts in ascending order.
3. Add up the first `26 - k` counts.

## Complexity
- Time: O(n)
- Space: O(1) in Java, C++, Python and JavaScript

## Solutions
- [Java](Solution.java)
- [C++](Solution.cpp)
- [Python](solution.py)
- [JavaScript](solution.js)
