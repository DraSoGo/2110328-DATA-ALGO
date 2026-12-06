#include <bits/stdc++.h>
using namespace std;

struct GP
{
    int v,w;
    bool operator < (const GP&a)const
    {
        return a.w < w;
    }
};

const int sz = 1e5+10;
int n,e,u,v,w,a,b;
vector <GP> G[sz];
priority_queue <GP> PQ;
bool vis[sz];
int dis[sz];

void DJ()
{
    dis[0] = 0;
    PQ.push({0,0});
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
            if (dis[node] + nw < dis[nxt])
            {
                dis[nxt] = dis[node] + nw;
                PQ.push({nxt,dis[nxt]});
            }
        }
    }
}

int main()
{
    ios_base::sync_with_stdio(0);cin.tie(0);cout.tie(0);
    cin >> n >> e;
    fill(dis,dis+sz,9999999);
    int ci[n],co[n];
    for (int i = 0; i < n; i++)
    {
        cin >> ci[i];
    }
    for (int i = 0; i < n; i++)
    {
        cin >> co[i];
    }
    for (int i = 0; i < e; i++)
    {
        cin >> a >> b;
        G[a].push_back({b,co[a]+ci[b]});
    }
    DJ();
    for (int i = 0; i < n; i++)
    {
        cout << (dis[i] == 9999999?-1:dis[i]) << " ";
    }
    return 0;
}