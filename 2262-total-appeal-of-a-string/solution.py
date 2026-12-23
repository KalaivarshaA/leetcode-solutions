class Solution:
    def appealSum(self, s: str) -> int:
        last = [0] * 26
        cur = total = 0
        for i, ch in enumerate(s, 1):
            c = ord(ch) - ord('a')
            cur += i - last[c]
            total += cur
            last[c] = i
        return total
