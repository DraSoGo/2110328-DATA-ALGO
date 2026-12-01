#include <bits/stdc++.h>
using namespace std;

struct GP
{
    int u,v;
    unsigned long long w;
    bool operator < (const GP&a)const
    {
        return w > a.w;
    }
};

const int sz = 1e5;
int mem[sz],par[sz];
int n,e;
unsigned long long ans;

vector <GP> G;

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
            if (mem[pu] > mem[pv])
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
    e = n;
    for (int i = 0; i < n; i++)
    {
        par[i] = i;
        mem[i] = 1;
    }
    unsigned long long A[e];
    for (int i = 0; i < e; i++)
    {
        cin >> A[i];
    }
    for (int i = 0; i < e; i++)
    {
        for (int j = i+1; j < e; j++)
        {
            G.push_back({i,j,A[i]^A[j]});
        }
    }
    sort(G.begin(),G.end());
    KK();
    cout << ans;
    return 0;
}