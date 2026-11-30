#include <bits/stdc++.h>
using namespace std;

const int sz = 5e2;
int T[sz][sz];
bool vis[sz][sz];
int dx[4] = {0,0,1,-1};
int dy[4] = {1,-1,0,0};
int r,c,t,ans;
queue <pair<int,int>> Q;

bool check(int y,int x)
{
    if (y < 0 || y >= r || x < 0 || x >= c || T[y][x] == 2)
    {
        return 0;
    }
    return !vis[y][x];
}

void BFS()
{
    while (t--)
    {
        int l = Q.size();
        while (l--)
        {
            auto [y,x] = Q.front();
            Q.pop();
            T[y][x] = 1;
            for (int i = 0; i < 4; i++)
            {
                int nx = x+dx[i];
                int ny = y+dy[i];
                if (check(ny,nx))
                {
                    Q.push({ny,nx});
                    vis[ny][nx] = 1;
                }
            }
        }
    }
}

int main()
{
    ios::sync_with_stdio(0);cin.tie(0);cout.tie(0);
    cin >> r >> c >> t;
    t++;
    for (int i = 0; i < r; i++)
    {
        for (int j = 0; j < c; j++)
        {
            cin >> T[i][j];
            if (T[i][j] == 1)
            {
                vis[i][j] = 1;
                Q.push({i,j});
            }
        }
    }
    BFS();
    for (int i = 0; i < r; i++)
    {
        for (int j = 0; j < c; j++)
        {
            // cout << T[i][j] << " ";
            if (T[i][j] == 1)
            {
                ans++;
            }
        }
        // cout << "\n";
    }
    cout << ans;
    return 0;
}