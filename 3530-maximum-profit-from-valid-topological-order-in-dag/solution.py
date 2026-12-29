class Solution:
    def maxProfit(self, n, edges, score):
        need = [0] * n
        for a, b in edges:
            need[b] |= 1 << a
        full = (1 << n) - 1
        dp = [-1] * (1 << n)
        dp[0] = 0
        for mask in range(full):
            if dp[mask] < 0:
                continue
            pos = bin(mask).count("1") + 1
            rest = full ^ mask
            while rest:
                bit = rest & -rest
                rest ^= bit
                i = bit.bit_length() - 1
                if need[i] & mask == need[i]:
                    value = dp[mask] + score[i] * pos
                    if value > dp[mask | bit]:
                        dp[mask | bit] = value
        return dp[full]
