#include <bits/stdc++.h>
using namespace std;

const int sz = 6e3;
int mx;
int T[sz];

int main()
{
    ios::sync_with_stdio(0);cin.tie(0);cout.tie(0);
    int n,x;
    cin >> n;
    for (int i = 0; i < n; i++)
    {
        int co = 0;
        for (int j = 0; j < n; j++)
        {
            cin >> x;
            co += x;
        }
        T[co]++;
        mx = max(co,mx);
    }
    for (int i = 0; i <= mx; i++)
    {
        cout << T[i] << " ";
    }
    
    return 0;
}