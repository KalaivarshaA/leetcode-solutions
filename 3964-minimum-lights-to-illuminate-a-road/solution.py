class Solution:
    def minLights(self, lights):
        n = len(lights)
        diff = [0] * (n + 1)
        for i, v in enumerate(lights):
            if v > 0:
                diff[max(0, i - v)] += 1
                diff[min(n - 1, i + v) + 1] -= 1
        lit = res = 0
        covered_till = -1
        for i in range(n):
            lit += diff[i]
            if lit == 0 and i > covered_till:
                res += 1
                covered_till = i + 2
        return res
