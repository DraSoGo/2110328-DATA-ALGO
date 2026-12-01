#include <bits/stdc++.h>
using namespace std;
int main()
{
    ios::sync_with_stdio(0);cin.tie(0);cout.tie(0);
    int n;
    cin >> n;
    while (n--)
    {
        int m;
        cin >> m;
        double G[m][m];
        for (int i = 0; i < m; i++)
        {
            for (int j = 0; j < m; j++)
            {
                cin >> G[i][j];
            }
        }
        bool ch = 0;
        for (int k = 0; k < m; k++)
        {
            for (int i = 0; i < m; i++)
            {
                for (int j = 0; j < m; j++)
                {
                    if (G[i][j] < G[i][k]*G[k][j])
                    {
                        G[i][j] = G[i][k]*G[k][j];
                    }
                }
            }
        }
        for (int i = 0; i < m; i++)
        {
            if (G[i][i] > 1)
            {
                ch = 1;
            }
        }
        cout << (ch?"YES":"NO") << "\n";
    }
    
    return 0;
}