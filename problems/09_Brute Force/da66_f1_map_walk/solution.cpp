#include <bits/stdc++.h>
using namespace std;

struct path
{
    int y,x;
    vector <char> p;
    bool vis[20][20] = {};
};

bool T[20][20];
int dx[3] = {1,0,0};
int dy[3] = {0,1,-1};
int r,c;
stack <path> ST;

bool check(int y,int x)
{
    if (y < 0 || y >= r || x < 0 || x >= c || T[y][x])
    {
        return 0;
    }
    return 1;
}

void DFS()
{
    path s = {0,0,{}};
    ST.push(s);
    while (!ST.empty())
    {
        path P = ST.top();
        ST.pop();
        int x = P.x,y = P.y;
        vector <char> p = P.p;
        if (P.vis[y][x])
        {
            continue;
        }
        if (y == r-1 && x == c-1)
        {
            for (int i = 0; i < p.size(); i++)
            {
                cout << p[i];
            }
            cout << "\n";
            continue;
        }
        P.vis[y][x] = 1;
        // cout << x << " " << y << "\n";
        for (int i = 2; i >= 0; i--)
        {
            int ny = y+dy[i];
            int nx = x+dx[i];
            // cout << nx << "," << ny << "->";
            if (check(ny,nx))
            {
                // cout << 1 << " ";
                char c = i == 0?'A':i == 1?'B':'C';
                path tmp = P;
                tmp.x = nx;
                tmp.y = ny;
                tmp.p.push_back(c);
                ST.push(tmp);
            }
            // else
            // {
            //     cout << 0 << " ";
            // }
            
        }
        // cout << "\n-------------\n";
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
        }
    }
    DFS();
    cout << "DONE";
    return 0;
}