/**
 * @param {number[]} lights
 * @return {number}
 */
var minLights = function (lights) {
    const n = lights.length;
    const diff = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) {
        if (lights[i] > 0) {
            diff[Math.max(0, i - lights[i])]++;
            diff[Math.min(n - 1, i + lights[i]) + 1]--;
        }
    }
    let lit = 0, res = 0, coveredTill = -1;
    for (let i = 0; i < n; i++) {
        lit += diff[i];
        if (lit === 0 && i > coveredTill) {
            res++;
            coveredTill = i + 2;
        }
    }
    return res;
};
