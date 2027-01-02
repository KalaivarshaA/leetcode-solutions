/**
 * @param {string} s
 * @return {number}
 */
var secondHighest = function (s) {
    let first = -1, second = -1;
    for (const c of s) {
        if (c >= "0" && c <= "9") {
            const dig = Number(c);
            if (dig > first) {
                second = first;
                first = dig;
            } else if (dig < first && dig > second) {
                second = dig;
            }
        }
    }
    return second;
};
