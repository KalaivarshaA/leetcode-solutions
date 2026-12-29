/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} score
 * @return {number}
 */
var maxProfit = function (n, edges, score) {
    const need = new Array(n).fill(0);
    for (const [a, b] of edges) need[b] |= 1 << a;
    const dp = new Int32Array(1 << n).fill(-1);
    dp[0] = 0;
    for (let mask = 0; mask < (1 << n); mask++) {
        if (dp[mask] === -1) continue;
        let pos = 1;
        for (let m = mask; m; m &= m - 1) pos++;
        for (let i = 0; i < n; i++) {
            if (!(mask & (1 << i)) && (need[i] & mask) === need[i]) {
                const next = mask | (1 << i);
                dp[next] = Math.max(dp[next], dp[mask] + score[i] * pos);
            }
        }
    }
    return dp[(1 << n) - 1];
};
