#include <bits/stdc++.h>
using namespace std;

int M[500][500];

void gen(int a,int b,int r,int c)
{
    if (a == 0)
    {
        M[r][c] = b;
        return;
    }
    int h = 1 << (a-1);
    gen(a-1,b,r,c);
    gen(a-1,b-1,r,c+h);
    gen(a-1,b+1,r+h,c);
    gen(a-1,b,r+h,c+h);
}

int main()
{
    ios::sync_with_stdio(0);cin.tie(0);cout.tie(0);
    int a,b;
    cin >> a >> b;
    gen(a,b,0,0);
    int n = 1<<a;
    for (int i = 0; i < n; i++)
    {
        for (int j = 0; j < n; j++)
        {
            cout << M[i][j] << " ";
        }
        cout << "\n";
    }
    
    return 0;
}