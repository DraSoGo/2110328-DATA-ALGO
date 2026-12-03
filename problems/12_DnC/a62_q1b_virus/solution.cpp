#include <bits/stdc++.h>
using namespace std;

bool ok(vector<int> v)
{
    if (v.size() == 2)
        return v[0] == 0 && v[1] == 1;

    int h = v.size() / 2;
    vector<int> a(v.begin(), v.begin() + h);
    vector<int> b(v.begin() + h, v.end());

    if (!ok(b))
    {
        return 0;
    }
    if (ok(a))
    {
        return 1;
    }
    reverse(a.begin(), a.end());
    return ok(a);
}

int main()
{
    ios::sync_with_stdio(0);cin.tie(0);
    int n, k;
    cin >> n >> k;
    int len = 1 << k;
    while (n--)
    {
        vector<int> v(len);
        for (auto &x : v)
        {
            cin >> x;
        }
        cout << (ok(v) ? "yes" : "no") << "\n";
    }
    return 0;
}