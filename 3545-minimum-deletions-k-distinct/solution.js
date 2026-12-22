var minDeletion = function(s, k) {
    const freq = new Array(26).fill(0);
    for (const c of s)
        freq[c.charCodeAt(0) - 97]++;

    freq.sort((a, b) => a - b);

    let res = 0;
    for (let i = 0; i < 26 - k; i++)
        res += freq[i];
    return res;
};
