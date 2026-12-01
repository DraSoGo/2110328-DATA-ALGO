#include <bits/stdc++.h>
using namespace std;

struct ED
{
    int u,v,w;
};

const int sz = 1e5;
vector <ED> E;
int dis[sz];
int n,e,k;

bool BM(int st)
{
    dis[st] = 0;
    for (int i = 0; i < n; i++)
    {
        for (auto [u,v,w]:E)
        {
            if (dis[v] > dis[u] + w)
            {
                dis[v] = dis[u]+w;
                if (i == n-1)
                {
                    return 1;
                }
            }
        }
    }
    return 0;
}

int main()
{
    ios::sync_with_stdio(0);cin.tie(0);cout.tie(0);
    cin >> n >> e >> k;
    fill(dis,dis+sz,99999);
    for (int i = 0; i < e; i++)
    {
        int u,v,w;
        cin >> u >> v >> w;
        E.push_back({u,v,w});
    }
    if (BM(k))
    {
        cout << -1;
        return 0;
    }
    for (int i = 0; i < n; i++)
    {
        cout << dis[i] << " ";
    }
    
    return 0;
}