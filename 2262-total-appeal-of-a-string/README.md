# 2262. Total Appeal of A String

[Problem link](https://leetcode.com/problems/total-appeal-of-a-string/)

## Intuition
Instead of checking every substring, count how much each new character adds to the substrings ending at it.

## Approach
1. Let `cur` be the total appeal of all substrings ending at position `i` (1-based).
2. The character at `i` is new only for substrings that start after its previous position, so it adds `i - last[c]`.
3. Add `cur` to the answer and set `last[c] = i`.

## Complexity
- Time: O(n)
- Space: O(1)

## Solutions
- [Java](Solution.java)
- [C++](Solution.cpp)
- [Python](solution.py)
- [JavaScript](solution.js)
