
#include <bits/stdc++.h>
using namespace std;

int main()
{
    ios::sync_with_stdio(0);cin.tie(0);cout.tie(0);
    int n,m;
    cin >> n >> m;
    int pos[n];
    int A[n];
    for (int i = 0; i < n; i++)
    {
        cin >> A[i];
        pos[A[i]] = i;
    }
    for (int i = 0; i < m; i++)
    {
        int x,ans = 0;
        cin >> x;
        int idx = pos[x];
        for (int j = idx-1; j >= 0; j--)
        {
            if (A[idx] < A[j])
            {
                ans++;
            }
        }
        cout << ans << '\n';
    }
    
    return 0;
}