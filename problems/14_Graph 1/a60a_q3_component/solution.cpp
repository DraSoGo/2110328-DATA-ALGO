#include <bits/stdc++.h>
using namespace std;

const int sz = 1e5;
int n,e,ans;
queue <int> Q;
vector <int> G[sz];
bool vis[sz];

void BFS(int st)
{
    Q.push(st);
    vis[st] = 1;
    while (!Q.empty())
    {
        int node = Q.front();
        Q.pop();
        for(auto nxt:G[node])
        {
            if (!vis[nxt])
            {
                vis[nxt] = 1;
                Q.push(nxt);
            }
            
        }
    }
}

int main()
{
    ios::sync_with_stdio(0);cin.tie(0);cout.tie(0);
    cin >> n >> e;
    for (int i = 0; i < e; i++)
    {
        int u,v;
        cin >> u >> v;
        u--;
        v--;
        G[u].push_back(v);
        G[v].push_back(u);
    }
    for (int i = 0; i < n; i++)
    {
        if (!vis[i])
        {
            // cout << i << " ";
            ans++;
            BFS(i);
        }
    }
    // cout << "\n";
    cout << ans;
    return 0;
}