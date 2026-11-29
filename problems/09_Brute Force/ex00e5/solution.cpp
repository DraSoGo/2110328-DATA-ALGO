
#include <bits/stdc++.h>
using namespace std;

int n,m,ans;
vector<int> ANS;

void gen(int n,int m)
{
    if (ANS.size() == n)
    {
        int co = 0,mx = 0;
        for (int i = 0; i < ANS.size(); i++)
        {
            // cout << ANS[i];
            if (ANS[i] == 1)
            {
                co++;
                for (int j = i+1; j < ANS.size(); j++)
                {
                    if (ANS[j] == 0)
                    {
                        mx = max(mx,co);
                        co = 0;
                        break;
                    }
                    co++;
                    i = j;
                }
            }
        }
        mx = max(mx,co);
        // cout << "\n" << mx << " " << m << " ";
        if (mx < m)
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
    cin >> n >> m;
    gen(n,m);
    return 0;
}
