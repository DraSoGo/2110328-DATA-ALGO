#include <bits/stdc++.h>
using namespace std;

const int sz = 1e5;
int n,e,in[sz],ans;
stack <int> ST;
vector <int> G[sz];
bool vis[sz];

bool DFS(int st)
{
    ST.push(st);
    vis[st] = 1;
    bool ch = 0,c = 1;
    while (!ST.empty())
    {
        int node = ST.top();
        ST.pop();
        if (in[node] <= 1 && c)
        {
            ch = 1;
        }
        if (in[node] > 2)
        {
            c = 0;
            ch = 0;
        }
        for(auto nxt:G[node])
        {
            if (!vis[nxt])
            {
                ST.push(nxt);
                vis[nxt] = 1;
            }
        }
    }
    return ch;
}

int main()
{
    ios::sync_with_stdio(0);cin.tie(0);cout.tie(0);
    cin >> n >> e;
    for (int i = 0; i < e; i++)
    {
        int u,v;
        cin >> u >> v;
        G[u].push_back(v);
        G[v].push_back(u);
        in[u]++;
        in[v]++;
    }
    for (int i = 0; i < n; i++)
    {
        if (!vis[i])
        {
           ans += DFS(i);
        }
    }
    cout << ans;
    return 0;
}