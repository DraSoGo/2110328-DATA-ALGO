#include <bits/stdc++.h>
using namespace std;

const int sz = 1e5;
queue <int> Q;
bool vis[sz];
int e,u,v,in[sz],ans;
vector <int> G[sz];
stack <int> ST;

void Topo()
{
    while (!Q.empty())
    {
        int node = Q.front();
        Q.pop();
        for(auto nxt:G[node])
        {
            in[nxt]--;
            if (in[nxt] == 1)
            {
                Q.push(nxt);
            }
        }
    }
}

int main()
{
    ios::sync_with_stdio(0);cin.tie(0);cout.tie(0);
    cin >> e;
    for (int i = 0; i < e; i++)
    {
        cin >> u >> v;
        G[u].push_back(v);
        G[v].push_back(u);
        in[u]++;
        in[v]++;
    }
    for (int i = 0; i < e; i++)
    {
        if (in[i] == 1)
        {
            Q.push(i);
        }
    }
    Topo();
    for (int i = 0; i < e; i++)
    {
        if (in[i] > 1)
        {
            ans++;
        }
    }
    cout << ans;
    return 0;
}