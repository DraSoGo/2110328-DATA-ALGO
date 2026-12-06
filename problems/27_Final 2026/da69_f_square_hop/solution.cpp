#pragma GCC optimize("O3,unroll-loops")
#include <bits/stdc++.h>
using namespace std;

int main()
{
    ios::sync_with_stdio(0);cin.tie(0);cout.tie(0);
    int n;
    cin >> n;
    pair <long long,long long> P[n];
    for (int i = 0; i < n; i++)
    {
        cin >> P[i].first >> P[i].second;
    }
    long long G[n][n];
    for (int i = 0; i < n; i++)
    {
        for (int j = 0; j < n; j++)
        {
            G[i][j] = (P[i].first-P[j].first)*(P[i].first-P[j].first) + (P[i].second-P[j].second)*(P[i].second-P[j].second);
            // cout << G[i][j] << " ";
        }
        // cout << "\n";
    }
    for (int k = 0; k < n; k++)
    {
        for (int i = 0; i < n; i++)
        {
            for (int j = 0; j < n; j++)
            {
                if (G[i][j] > G[i][k] + G[k][j])
                {
                    G[i][j] = G[i][k] + G[k][j];
                    // cout <<  << i << " " << j << "\n";
                }
            }
        }
    }
    // for (int i = 0; i < n; i++)
    // {
    //     for (int j = 0; j < n; j++)
    //     {
    //         // G[i][j] = (P[i].first-P[j].first)*(P[i].first-P[j].first) + (P[i].second-P[j].second)*(P[i].second-P[j].second);
    //         cout << G[i][j] << " ";
    //     }
    //     cout << "\n";
    // }
    int q;
    cin >> q;
    while (q--)
    {
        long long sx,sy,tx,ty,ans = LLONG_MAX;
        cin >> sx >> sy >> tx >> ty;
        for (int i = 0; i < n; i++)
        {
            for (int j = 0; j < n; j++)
            {
                long long sum = 0;
                sum += (sx-P[i].first)*(sx-P[i].first)+(sy-P[i].second)*(sy-P[i].second);
                sum += G[i][j];
                sum += (tx-P[j].first)*(tx-P[j].first)+(ty-P[j].second)*(ty-P[j].second);
                ans = min(ans,sum);
            }
        }
        cout << min(ans,(sx-tx)*(sx-tx)+(sy-ty)*(sy-ty)) << "\n";
    }
    return 0;
}

/*
6
1 0
3 0
4 0
9 0
9 0
1 0
4
0 0 5 0
7 0 7 0
9 0 2 0
1 0 5 0
*/