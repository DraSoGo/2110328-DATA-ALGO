#pragma GCC optimize("O3,unroll-loops")
#include <bits/stdc++.h>
using namespace std;

const int sz = 2e5+10;
vector <int> G[sz];
int n,e,k;
int par[sz];
bool vis[sz];
queue <int> Q;
vector <int> ANS;

void BFS(int st)
{
    memset(vis,0,sizeof(vis));
    Q.push(st);
    vis[st] = 1;
    ANS.push_back(st);
    while (!Q.empty())
    {
        auto node = Q.front();
        Q.pop();
        for (auto nxt:G[node])
        {
            if (!vis[nxt])
            {
                Q.push(nxt);
                vis[nxt] = 1;
                ANS.push_back(nxt);
                if (ANS.size() == k)
                {
                    return;
                }
            }
        }
    }
    ANS.clear();
}

int main()
{
    ios::sync_with_stdio(0);cin.tie(0);cout.tie(0);
    cin >> n >> e >> k;
    for (int i = 0; i < e; i++)
    {
        int u,v;
        cin >> u >> v;
        u--,v--;
        G[u].push_back(v);
        G[v].push_back(u);
    }
    if (k == 1)
    {
        cout << 1;
        return 0;
    }
    for (int i = 0; i < n; i++)
    {
        if (ANS.empty())
        {
            BFS(i);
        }
    }
    for (auto x:ANS)
    {
        cout << x+1 << " ";
    }
    return 0;
}