#include <bits/stdc++.h>
using namespace std;

const int sz = 1e3;
int t,n,e,u,v,par[sz];
bool vis[sz];
vector <int> G[sz];
stack <int> ST;

bool DFS(int st)
{
    ST.push(st);
    vis[st] = 1;
    par[st] = -1;
    bool ch = 0;
    while (!ST.empty())
    {
        int node = ST.top();
        ST.pop();
        for(auto nxt:G[node])
        {
            if (nxt == par[node])
            {
                continue;
            }
            if (vis[nxt])
            {
                ch = 1;
            }
            else
            {
                ST.push(nxt);
                vis[nxt] = 1;
                par[nxt] = node;
            }
        }
    }
    return ch;
}

int main()
{
    ios::sync_with_stdio(0);cin.tie(0);cout.tie(0);
    cin >> t;
    while (t--)
    {
        cin >> n >> e;
        bool ans = 0;
        for (int i = 0; i < n; i++)
        {
            G[i].clear();
            vis[i] = 0;
            par[i] = -1;
        }
        for (int i = 0; i < e; i++)
        {
            cin >> u >> v;
            G[u].push_back(v);
            G[v].push_back(u);
        }
        for (int i = 0; i < n; i++)
        {
            if (!vis[i])
            {
                if (DFS(i))
                {
                    ans = 1;
                }
            }
        }
        if (ans)
        {
            cout << "YES\n";
        }
        else
        {
            cout << "NO\n";
        }
    }
    return 0;
}