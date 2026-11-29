
#include <bits/stdc++.h>
using namespace std;

int main()
{
    ios::sync_with_stdio(0);cin.tie(0);cout.tie(0);
    int n,q;
    cin >> n >> q;
    pair <int,int> V[n];
    for (int i = 0; i < n; i++)
    {
        int x,c;
        cin >> x >> c;
        V[i] = {x,c};
    }
    sort(V,V+n);
    int QS[n];
    QS[0] = V[0].second;
    for (int i = 1; i < n; i++)
    {
        QS[i] = QS[i-1] + V[i].second;
    }
    while (q--)
    {
        int idx;
        cin >> idx;
        int i = lower_bound(QS,QS+n,idx)-QS;
        cout << V[i].first << "\n";
    }
    
    return 0;
}
