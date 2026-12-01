#include <bits/stdc++.h>
using namespace std;

struct GP
{
    int y,x,w;
    bool operator < (const GP & a)const
    {
        return a.w < w;
    }
};


const int sz = 1000;
int T[sz][sz];
int dis[sz][sz];
bool vis[sz][sz];
int dx[4] = {0,0,-1,1};
int dy[4] = {1,-1,0,0};
int r,c;
priority_queue <GP> PQ;

bool check(int y,int x)
{
    if (y < 0 || y >= r || x < 0 || x >= c)
    {
        return 0;
    }
    return !vis[y][x];
}

void BFS(int y,int x)
{
    dis[y][x] = 0;
    vis[y][x] = 1;
    PQ.push({y,x,0});
    while (!PQ.empty())
    {
        auto [nwy,nwx,nww] = PQ.top();
        PQ.pop();
        for (int i = 0; i < 4; i++)
        {
            int ny = nwy+dy[i];
            int nx = nwx+dx[i];
            if (!check(ny,nx))
            {
                continue;
            }
            int nw = nww+T[ny][nx];
            // cout << ny << " " << nx << " = " << nw << "\n";
            if (dis[ny][nx] > nw)
            {
                dis[ny][nx] = nw;
                vis[ny][nx] = 1;
                PQ.push({ny,nx,nw});
            }
        }
    }
    
}

int main()
{
    ios::sync_with_stdio(0);cin.tie(0);cout.tie(0);
    cin >> r >> c;
    for (int i = 0; i < r; i++)
    {
        for (int j = 0; j < c; j++)
        {
            cin >> T[i][j];
            dis[i][j] = 999999;
        }
    }
    BFS(0,0);
    for (int i = 0; i < r; i++)
    {
        for (int j = 0; j < c; j++)
        {
            cout << dis[i][j] << " ";
        }
        cout << "\n";
    }
    
    return 0;
}