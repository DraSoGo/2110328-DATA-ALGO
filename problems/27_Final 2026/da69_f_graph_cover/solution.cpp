#pragma GCC optimize("O3,unroll-loops")
#include <bits/stdc++.h>
using namespace std;

const int sz = 2e5+10;
vector <int> G[sz];
queue <int> Q;
int n,e,k,q,idx;
int dis[sz];
bool vis[sz];

void BFS()
{
    while (!Q.empty())
    {
        int lv = Q.size();
        // cout << lv << " -> ";
        dis[idx] = idx == 0?lv:dis[idx-1]+lv;
        while (lv--)
        {
            auto node = Q.front();
            // cout << node << " ";
            Q.pop();
            for (auto nxt:G[node])
            {
                if (vis[nxt])
                {
                    continue;
                }
                vis[nxt] = 1;
                Q.push(nxt);
            }
        }
        // cout << "\n";
        idx++;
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
        u--,v--;
        G[u].push_back(v); 
        G[v].push_back(u); 
    }
    cin >> k;
    for (int i = 0; i < k; i++)
    {
        int x;
        cin >> x;
        x--;
        if (vis[x])
        {
            continue;
        }
        vis[x] = 1;
        Q.push(x);
    }
    BFS();
    idx--;
    cin >> q;
    while (q--)
    {
        int x;
        cin >> x;
        cout << (x > idx?dis[idx]:dis[x]) << "\n";
    }
    return 0;
}