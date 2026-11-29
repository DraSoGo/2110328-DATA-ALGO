
#include <bits/stdc++.h>
using namespace std;

int n,m,ans;
vector<int> ANS;

void gen(int n,int m)
{
    if (ANS.size() == n)
    {
        int co = 0;
        for (int i = 0; i < ANS.size(); i++)
        {
            if (ANS[i] == 1)
            {
                co++;
            }
        }
        if (co != m)
        {
            return;
        }
        for (int i = 0; i < ANS.size(); i++)
        {
            cout << ANS[i];
        }
        cout << "\n";
        return;
    }
    else
    {
        for (int i = 0; i <= 1; i++)
        {
            ANS.push_back(i);
            gen(n,m);
            ANS.pop_back();
        }
    }
    
}

int main()
{
    ios::sync_with_stdio(0);cin.tie(0);cout.tie(0);
    cin >> m >> n;
    gen(n,m);
    return 0;
}
