namespace choco_ns
{
//@B dp_choco
const int sz = 1e5+10;
long long DP[sz],md;
int n;
vector <int> S;
long long solve()
{
  DP[0] = 1;
  for (int i = 1; i <= n; i++)
  {
    for (auto s:S)
    {
      if (i >= s)
      {
        DP[i] = (DP[i]+DP[i-s])%md;
      }
    }
  }
  return DP[n];
}
//@E
}
namespace coinmin_ns
{
//@B dp_coinmin
const int sz = 1e5+10;
int X,DP[sz];
vector <int> S;
int solve()
{
  fill(DP,DP+X+1,INT_MAX);
  DP[0] = 0;
  for (int i = 1; i <= X; i++)
  {
    for (auto s:S)
    {
      if (i >= s && DP[i-s] != INT_MAX)
      {
        DP[i] = min(DP[i],DP[i-s]+1);
      }
    }
  }
  return DP[X];
}
//@E
}
namespace coinways_ns
{
//@B dp_coinways
const int sz = 1e5+10;
long long DP[sz];
int X;
vector <int> S;
long long solve()
{
  DP[0] = 1;
  for (auto s:S)
  {
    for (int i = s; i <= X; i++)
    {
      DP[i] += DP[i-s];
    }
  }
  return DP[X];
}
//@E
}
namespace col_ns
{
//@B dp_col
const int sz = 1e7+10;
const int MOD = 100000007;
int n,DP[sz][3];
int solve()
{
  DP[1][0] = DP[1][1] = DP[1][2] = 1;
  for (int i = 2; i <= n; i++)
  {
    DP[i][0] = ((long long)DP[i-1][0]+DP[i-1][1]+DP[i-1][2])%MOD;
    DP[i][1] = (DP[i-1][0]+DP[i-1][2])%MOD;
    DP[i][2] = (DP[i-1][0]+DP[i-1][1])%MOD;
  }
  return ((long long)DP[n][0]+DP[n][1]+DP[n][2])%MOD;
}
//@E
}
namespace tri_ns
{
//@B dp_tri
int n;
long long T[1005][1005],DP[1005][1005];
long long solve()
{
  for (int j = 0; j < n; j++)
  {
    DP[n-1][j] = T[n-1][j];
  }
  for (int i = n-2; i >= 0; i--)
  {
    for (int j = 0; j <= i; j++)
    {
      DP[i][j] = T[i][j]+max(DP[i+1][j],DP[i+1][j+1]);
    }
  }
  return DP[0][0];
}
//@E
}
namespace cnk_ns
{
//@B dp_cnk
int n,k;
long long DP[1005][1005];
long long solve()
{
  for (int i = 0; i <= n; i++)
  {
    DP[i][0] = DP[i][i] = 1;
    for (int j = 1; j < i; j++)
    {
      DP[i][j] = DP[i-1][j-1]+DP[i-1][j];
    }
  }
  return DP[n][k];
}
//@E
}
namespace mss_ns
{
//@B dp_mss
const int sz = 1e5+10;
int n;
long long A[sz];
long long solve()
{
  long long sum = 0,ans = LLONG_MIN;
  for (int i = 0; i < n; i++)
  {
    sum = max(A[i],sum+A[i]);
    ans = max(ans,sum);
  }
  return ans;
}
//@E
}

// ---------------- test wrappers ----------------
namespace dp2
{
long long choco(int n, vector<int> S, long long md)
{
  using namespace choco_ns;
  choco_ns::n = n; choco_ns::S = S; choco_ns::md = md;
  memset(DP, 0, sizeof(long long) * (n + 2));
  return solve();
}
int coinmin(int X, vector<int> S)
{
  coinmin_ns::X = X; coinmin_ns::S = S;
  return coinmin_ns::solve();
}
long long coinways(int X, vector<int> S)
{
  using namespace coinways_ns;
  coinways_ns::X = X; coinways_ns::S = S;
  memset(DP, 0, sizeof(long long) * (X + 2));
  return solve();
}
long long table11(int n)
{
  col_ns::n = n;
  return col_ns::solve();
}
long long tri(int n, vector<vector<long long>> T)
{
  tri_ns::n = n;
  for (int i = 0; i < n; i++) for (int j = 0; j <= i; j++) tri_ns::T[i][j] = T[i][j];
  return tri_ns::solve();
}
long long cnk(int n, int k)
{
  cnk_ns::n = n; cnk_ns::k = k;
  return cnk_ns::solve();
}
long long mss(vector<long long> A)
{
  mss_ns::n = A.size();
  for (int i = 0; i < (int)A.size(); i++) mss_ns::A[i] = A[i];
  return mss_ns::solve();
}
}
