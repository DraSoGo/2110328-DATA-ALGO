#include <bits/stdc++.h>
using namespace std;

pair <int,int> R [21];

vector <int> ANS;
bool vis[21];

void gen(int n,int m)
{
    if (ANS.size() == n)
    {
        for (int i = 0; i < n; i++)
        {
            cout << ANS[i] << " ";
        }
        cout << "\n";
        return;
    }
    else
    {
        for (int i = 0; i < n; i++)
        {
            if (!vis[i])
            {
                bool ch = 1;
                for (int j = 0; j < m; j++)
                {
                    if (R[j].first == i && vis[R[j].second])
                    {
                        ch = 0;
                        break;
                    }
                }
                if (!ch)
                {
                    return;
                }
                ANS.push_back(i);
                vis[i] = 1;
                gen(n,m);
                ANS.pop_back();
                vis[i] = 0;
            }
        }
    }
}

int main()
{
    ios::sync_with_stdio(0);cin.tie(0);cout.tie(0);
    int n,m;
    cin >> n >> m;
    for (int i = 0; i < m; i++)
    {
        int x,y;
        cin >> x >> y;
        R[i] = {x,y};
    }
    gen(n,m);
    return 0;
}