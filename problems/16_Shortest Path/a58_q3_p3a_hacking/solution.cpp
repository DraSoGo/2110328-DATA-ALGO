#include <bits/stdc++.h>
using namespace std;

struct GP
{
    int v,w;
    bool operator < (const GP & a)const
    {
        return w > a.w;
    }
};

const int sz = 1e5;
int n,e,k;
int dis[sz],N[sz];
priority_queue <GP> PQ;
vector <GP> G[sz];
bool vis[sz];

void DJ()
{
    while (!PQ.empty())
    {
        auto [node,w] = PQ.top();
        PQ.pop();
        if (vis[node])
        {
            continue;
        }
        vis[node] = 1;
        for (auto [nxt,nw]:G[node])
        {
            int nxtw = nw+dis[node];
            if (nxtw < dis[nxt])
            {
                dis[nxt] = nxtw;
                PQ.push({nxt,nxtw});
            }
        }
    }
}

int main()
{
    ios::sync_with_stdio(0);cin.tie(0);cout.tie(0);
    cin >> n >> e >> k;
    int K[k];
    fill(dis,dis+sz,INT_MAX);
    for (int i = 0; i < k; i++)
    {
        cin >> K[i];
    }
    for (int i = 0; i < n; i++)
    {
        cin >> N[i];
    }
    for (int i = 0; i < e; i++)
    {
        int u,v;
        cin >> u >> v;
        G[u].push_back({v,N[v]});
        G[v].push_back({u,N[u]});
    }
    for (int i = 0; i < k; i++)
    {
        dis[K[i]] = N[K[i]];
        PQ.push({K[i],N[K[i]]});
    }
    DJ();
    int ans = 0;
    for (int i = 0; i < n; i++)
    {
        // cout << dis[i] << " ";
        ans = max(ans,dis[i]);
    }
    // cout << "\n";
    cout << ans;
    return 0;
}