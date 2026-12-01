#include <bits/stdc++.h>
using namespace std;

struct GP
{
    int v;
    long long w;
    bool operator < (const GP & a)const
    {
        return a.w < w;
    }
};

const int sz = 1e5;
int n;
bool vis[sz];
vector <GP> G[sz];
priority_queue <GP> PQ;
long long dis[sz];

void DJ(int st)
{
    dis[st] = 0;
    PQ.push({st,0});
    while (!PQ.empty())
    {
        auto [node,w] = PQ.top();
        PQ.pop();
        if (vis[node])
        {
            continue;
        }
        vis[node] = 1;
        for(auto [nxt,nw]:G[node])
        {
            if (dis[nxt] > w+nw)
            {
                dis[nxt] = w+nw;
                PQ.push({nxt,dis[nxt]});
            }
        }
    }
}

int main()
{
    ios::sync_with_stdio(0);cin.tie(0);cout.tie(0);
    fill(dis,dis+sz,INT_MAX);
    cin >> n;
    for (int i = 0; i < n; i++)
    {
        for (int j = 0; j < n; j++)
        {
            int w;
            cin >> w;
            if (w > 0)
            {
                G[i].push_back({j,w});
            }
        }
    }
    DJ(0);
    long long ans = 0;
    for (int i = 0; i < n; i++)
    {
        ans = max(dis[i],ans);
    }
    cout << (ans == INT_MAX?-1:ans);
    return 0;
}