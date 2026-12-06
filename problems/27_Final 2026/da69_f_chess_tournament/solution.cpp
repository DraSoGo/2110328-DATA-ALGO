#pragma GCC optimize("O3,unroll-loops")
#include <bits/stdc++.h>
using namespace std;
/*
ผมไม่แน่ใจว่ามาถูกทางไหมถ้าถูกแก้ยังไง ถ้าผิดใช้ RECURSIVE บอกเงื่อนไข RECURSIVE หน่อย
*/
int main()
{
    ios::sync_with_stdio(0);cin.tie(0);cout.tie(0);
    int n;
    cin >> n;
    if (n == 1)
    {
        long long x;
        cin >> x;
        cout << 1 << " " << x;
        return 0;
    }
    vector <long long> V;
    int par[n];
    queue <pair<int,long long>>Q;
    for (int i = 0; i < n; i++)
    {
        long long x;
        par[i] = i;
        cin >> x;
        V.push_back(x);
    }
    for (int j = 1; j <= n; j*=2)
    {
        for (int i = 0; i < n; i+=j)
        {
            Q.push({par[i],V[i]});
            // cout << par[i]+1 << " ";
        }
        // cout << "\n";
        // for (int i = 0; i < n; i+=j)
        // {
        //     cout << V[i] << " ";
        // }
        // cout << "\n";
        // cout << Q.size() << "\n";
        int idx = 0;
        while (Q.size() > 1)
        {
            // cout << idx << "\n";
            pair <int,long long> x,y;
            y = Q.front();
            Q.pop();
            x = Q.front();
            Q.pop();
            // cout << x.first+1 << "," << x.second << " " << y.first+1 << "," << y.second << " ";
            if (x.second >= y.second)
            {
                // cout << 1;
                par[idx] = x.first;
                V[idx] = x.second+y.second/2;
            }
            else if (x.second < y.second)
            {
                // cout << 2;
                par[idx] = y.first;
                V[idx] = y.second+x.second/2;
            }
            // cout << "\n";
            idx+=2*j;
        }
        // cout << "________\n";
    }
    cout << Q.front().first+1 << " " << Q.front().second;
}