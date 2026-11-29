
#include <bits/stdc++.h>
using namespace std;

int n,m,ans;
bitset<1000> V[20],t;
vector<int> ANS;

void gen(int st, bitset<1000> vis)
{
    if (ANS.size() >= ans)
    {
        return;
    }
    if (vis == t)
    {
        ans = ANS.size();
        return;
    }
    for (int i = st; i < m; i++)
    {
        ANS.push_back(i);

        gen(i + 1, vis | V[i]);

        ANS.pop_back();
    }
}

int main()
{
    ios::sync_with_stdio(0);
    cin.tie(0);
    cout.tie(0);
    cin >> n >> m;
    ans = m;
    for (int i = 0; i < n; i++)
    {
        t[i] = 1;
    }
    for (int i = 0; i < m; i++)
    {
        int x;
        cin >> x;
        for (int j = 0; j < x; j++)
        {
            int k;
            cin >> k;
            k--;
            V[i][k] = 1;
        }
    }
    gen(0, {});
    cout << ans;
    return 0;
}
