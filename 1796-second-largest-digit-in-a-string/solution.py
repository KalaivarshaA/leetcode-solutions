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
