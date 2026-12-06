#pragma GCC optimize("O3,unroll-loops")
#include <bits/stdc++.h>
using namespace std;

vector <int> V;
vector <vector<int>> ANS;
void gen(int n)
{
    if (V.size() == n)
    {
        bool ch[3] = {0,0,0};
        int co = 0;
        for (int i = 0; i < n; i++)
        {
            if (!ch[V[i]])
            {
                ch[V[i]] = 1;
                co++;
            }
            if (co == 3)
            {
                ANS.push_back(V);
                break;
            }
        }
        return;
    }
    for (int i = 0; i < 3; i++)
    {
        V.push_back(i);
        gen(n);
        V.pop_back();
    }
}

int main()
{
    ios::sync_with_stdio(0);cin.tie(0);cout.tie(0);
    int n;
    cin >> n;
    gen(n);
    cout << ANS.size() << "\n";
    for(auto X:ANS)
    {
        for(auto x:X)
        {
            cout << (x == 0?'A':x==1?'B':'C');
        }
        cout << "\n";
    }
    return 0;
}