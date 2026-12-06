#pragma GCC optimize("O3,unroll-loops")
#include <bits/stdc++.h>
using namespace std;

int cnt[4];
int n;
vector <char> V;
string C = "ABCD";
vector <vector<char>> ANS;

void gen()
{
    if (V.size() == n)
    {
        ANS.push_back(V);
        return;
    }
    for (int i = 0; i < 4; i++)
    {
        if (cnt[i] > 0)
        {
            cnt[i]--;
            V.push_back(C[i]);
            gen();
            cnt[i]++;
            V.pop_back();
        }
    }
    
}

int main()
{
    ios::sync_with_stdio(0);cin.tie(0);cout.tie(0);
    cin >> n >> cnt[0] >> cnt[1] >> cnt[2] >> cnt[3];
    gen();
    cout << ANS.size() << "\n";
    for(auto x:ANS)
    {
        for (int i = 0; i < x.size(); i++)
        {
            cout << x[i];
        }
        cout << "\n";
    }
    return 0;
}