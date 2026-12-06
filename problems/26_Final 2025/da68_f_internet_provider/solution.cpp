#pragma GCC optimize("O3,unroll-loops")
#include <bits/stdc++.h>
using namespace std;

struct Edge
{
    long long u,v,w;
    bool operator < (const Edge&a)
    {
        return w < a.w;
    }
};

const long long sz = 1e5+10;
vector <Edge> E;
long long mem[sz],par[sz];
long long n,e,u,m,k,ans;

long long fp(long long x)
{
    if (par[x] == x)
    {
        return x;
    }
    return par[x] = fp(par[x]);
}

void KK()
{
    sort(E.begin(),E.end());
    for (auto [u,v,w]:E)
    {
        long long pu = fp(u),pv = fp(v);
        if (pu != pv)
        {
            ans += w;
            // cout << w << "\n";
            k--;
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
        if (k == 0)
        {
            break;
        }
    }
}

int main()
{
    ios::sync_with_stdio(0);cin.tie(0);cout.tie(0);
    cin >> n >> e >> u >> m;
    k = m >= 2?(n-1-(m-1)):n-1;
    for (long long i = 0; i <= n; i++)
    {
        mem[i] = 1;
        par[i] = i;
    }
    for (long long i = 0; i < e; i++)
    {
        long long a,b,d;
        cin >> a >> b >> d;
        a--,b--;
        E.push_back({a,b,d*u});
    }
    // for (long long i = 0; i < n; i++)
    // {
    //     cout << par[i] << " ";
    // }
    KK();
    cout << ans;
    return 0;
}