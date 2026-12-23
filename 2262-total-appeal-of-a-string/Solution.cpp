class Solution {
public:
    long long appealSum(string s) {
        int last[26] = {0};
        long long cur = 0, total = 0;
        for (int i = 1; i <= (int)s.size(); i++) {
            int c = s[i - 1] - 'a';
            cur += i - last[c];
            total += cur;
            last[c] = i;
        }
        return total;
    }
};
