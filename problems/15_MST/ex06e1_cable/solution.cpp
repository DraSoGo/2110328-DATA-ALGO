#include <bits/stdc++.h>
using namespace std;

struct GP
{
    int u,v,w;
    bool operator < (const GP&a)const
    {
        return w < a.w;
    }
};


const int sz = 1e5;
int n,ans,w;
vector <GP> G;
int par[sz],mem[sz];

int fp(int x)
{
    if (par[x] == x)
    {
        return x;
    }
    return par[x] = fp(par[x]);
}

void KK()
{
    for (auto [u,v,w]:G)
    {
        int pu = fp(u),pv = fp(v);
        if (pu != pv)
        {
            ans += w;
            if (mem[pu] >= mem[pv])
            {
                mem[pu] += mem[pv];
                par[pv] = pu;
            }
            else
            {
                mem[pv] += mem[pu];
                par[pu] = pv;
            }
        }
    }
    
}

int main()
{
    ios::sync_with_stdio(0);cin.tie(0);cout.tie(0);
    cin >> n;
    for (int i = 0; i < n; i++)
    {
        par[i] = i;
        mem[i] = 1;
    }
    
    for (int i = 0; i < n; i++)
    {
        for (int j = i+1; j < n; j++)
        {
            cin >> w;
            G.push_back({i,j,w});
        }
    }
    sort(G.begin(),G.end());
    KK();
    cout << ans;
    return 0;
}