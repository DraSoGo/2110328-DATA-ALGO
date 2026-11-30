#include <bits/stdc++.h>
using namespace std;

const int sz = 1e5;
vector <int> G[sz];
queue <int> Q;
int n,e,k,ans;
bool vis[sz];

int BFS(int st)
{
    Q.push(st);
    int co = 0;
    for (int i = 0; i <= k; i++)
    {
        int lv = Q.size();
        while (lv--)
        {
            int node = Q.front();
            Q.pop();
            if (vis[node])
            {
                continue;
            }
            vis[node] = 1;
            co++;
            for(auto nxt:G[node])
            {
                Q.push(nxt);
            }
        }
    }
    while (!Q.empty())
    {
        Q.pop();
    }
    return co;
}

int main()
{
    ios::sync_with_stdio(0);cin.tie(0);cout.tie(0);
    cin >> n >> e >> k;
    for (int i = 0; i < e; i++)
    {
        int u,v;
        cin >> u >> v;
        G[u].push_back(v);
        G[v].push_back(u);
    }
    for (int i = 0; i < n; i++)
    {
        memset(vis,0,sizeof(vis));
        ans = max(ans,BFS(i));
    }
    cout << ans;
    return 0;
}