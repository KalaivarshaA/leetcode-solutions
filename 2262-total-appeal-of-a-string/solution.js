var appealSum = function(s) {
    const last = new Array(26).fill(0);
    let cur = 0, total = 0;
    for (let i = 1; i <= s.length; i++) {
        const c = s.charCodeAt(i - 1) - 97;
        cur += i - last[c];
        total += cur;
        last[c] = i;
    }
    return total;
};
