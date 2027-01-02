#include <string>
using namespace std;

class Solution {
public:
    int secondHighest(string s) {
        int first = -1, second = -1;
        for (char c : s) {
            if (c >= '0' && c <= '9') {
                int dig = c - '0';
                if (dig > first) {
                    second = first;
                    first = dig;
                } else if (dig < first && dig > second) {
                    second = dig;
                }
            }
        }
        return second;
    }
};
