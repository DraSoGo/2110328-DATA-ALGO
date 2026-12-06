#pragma GCC optimize("O3,unroll-loops")
#include <bits/stdc++.h>
using namespace std;

struct item
{
    long long s,b,c,rc;
    bool operator < (const item&a)const
    {
        return rc > a.rc;
    }
};

struct BEST
{
    long n,s;
};

BEST B1[1000],B2[1000];

int main()
{
    ios::sync_with_stdio(0);cin.tie(0);cout.tie(0);
    long long n,m,k;
    cin >> n >> m >> k;
    item A[n][m];
    for (int i = 0; i < n; i++)
    {
        for (int j = 0; j < m; j++)
        {
            cin >> A[i][j].b;
            A[i][j].rc = 0;
        }
    }
    for (int i = 0; i < n; i++)
    {
        for (int j = 0; j < m; j++)
        {
            cin >> A[i][j].s;
            if (A[i][j].s > B1[j].s)
            {
                B1[j].s = A[i][j].s;
                B1[j].n = i;
            }
        }
    }
    for (int i = 0; i < n; i++)
    {
        for (int j = 0; j < m; j++)
        {
            if (A[i][j].s > B2[j].s && i != B1[j].n)
            {
                B2[j].s = A[i][j].s;
                B2[j].n = i;
            }
        }
    }
    for (int i = 0; i < n; i++)
    {
        for (int j = 0; j < m; j++)
        {
            cin >> A[i][j].c;
        }
    }
    for (int i = 0; i < n; i++)
    {
        for (int j = 0; j < m; j++)
        {
            A[i][j].rc = i != B1[j].n?B1[j].s-A[i][j].b:B2[j].s-A[i][j].b;
        }
    }
    vector <item> V;
    for (int i = 0; i < n; i++)
    {
        for (int j = 0; j < m; j++)
        {
            V.push_back(A[i][j]);
        }
    }
    sort(V.begin(),V.end());
    long long ans = 0;
    for (int i = 0; i < V.size(); i++)
    {
        long long c = V[i].c-k<0?0:V[i].c-k;
         if (V[i].rc <= 0)
         {
            break;
         }
        ans += (V[i].c-c)*V[i].rc;
        k-=V[i].c;
        if (k <= 0)
        {
            break;
        }
    }
    cout << ans;
    return 0;
}