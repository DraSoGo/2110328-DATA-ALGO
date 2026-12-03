// Each block = the globals it needs + the function, exactly as on the sheet.
// Code outside the //@B ... //@E markers only feeds the tests.
namespace linrec_ns
{
//@B dp_linrec
const int sz = 1e5+10;
long long DP[sz],c[1005],md;
int k,n;
long long solve()
{
  for (int i = k; i <= n; i++)
  {
    DP[i] = 0;
    for (int j = 1; j <= k; j++)
    {
      DP[i] += c[j]*DP[i-j];
      DP[i] %= md;
    }
  }
  return DP[n];
}
//@E
}
namespace vvw_ns
{
//@B dp_vvw
const int sz = 1e6+10;
const long long MOD = 100000007;
long long DP[sz][2];
bool noV[sz];
int n;
long long solve()
{
  DP[0][0] = 1;
  for (int i = 1; i <= n; i++)
  {
    if (!noV[i])
    {
      DP[i][0] = (DP[i-1][0]+DP[i-1][1])%MOD;
    }
    if (i >= 2)
    {
      DP[i][1] = DP[i-2][0];
    }
  }
  return (DP[n][0]+DP[n][1])%MOD;
}
//@E
}
namespace last2_ns
{
//@B dp_last2
const int sz = 1e6+10;
const long long MOD = 100000007;
long long DP[sz][3][3];
int n;
bool ok(int a,int b)
{
  return a*b != 2;
}
//@E
//@B dp_last2b
long long solve()
{
  for (int a = 0; a < 3; a++)
  {
    for (int b = 0; b < 3; b++)
    {
      DP[2][a][b] = ok(a,b);
    }
  }
  for (int i = 3; i <= n; i++)
  {
    for (int a = 0; a < 3; a++)
    {
      for (int b = 0; b < 3; b++)
      {
        for (int c = 0; c < 3; c++)
        {
          if (ok(b,c) && ok(a,c))
          {
            DP[i][b][c] += DP[i-1][a][b];
            DP[i][b][c] %= MOD;
          }
        }
      }
    }
  }
  long long ans = 0;
  for (int a = 0; a < 3; a++)
  {
    for (int b = 0; b < 3; b++)
    {
      ans = (ans+DP[n][a][b])%MOD;
    }
  }
  return ans;
}
//@E
}
namespace grid_ns
{
//@B dp_grid
const long long MOD = 100000007;
int R,C,T[505][505];
long long DP[505][505][4];
long long solve()
{
  int di[3] = {-1,0,1};
  for (int i = 0; i < R; i++)
  {
    if (T[i][0] == 0)
    {
      DP[i][0][3] = 1;
    }
  }
  for (int j = 0; j+1 < C; j++)
  {
    for (int i = 0; i < R; i++)
    {
      for (int last = 0; last < 4; last++)
      {
        for (int d = 0; d < 3; d++)
        {
          int ni = i+di[d];
          if (d == last || ni < 0 || ni >= R)
          {
            continue;
          }
          if (T[ni][j+1] == 1)
          {
            continue;
          }
          DP[ni][j+1][d] += DP[i][j][last];
          DP[ni][j+1][d] %= MOD;
        }
      }
    }
  }
  long long ans = 0;
  for (int i = 0; i < R; i++)
  {
    for (int d = 0; d < 4; d++)
    {
      ans = (ans+DP[i][C-1][d])%MOD;
    }
  }
  return ans;
}
//@E
}
namespace knap_ns
{
//@B dp_knap
const int N = 105,M = 1e4+10;
int n,cap,W[N],P[N];
long long DP[N][M];
vector <int> pick;
long long solve()
{
  for (int i = 1; i <= n; i++)
  {
    for (int j = 0; j <= cap; j++)
    {
      DP[i][j] = DP[i-1][j];
      if (j >= W[i-1])
      {
        long long t = DP[i-1][j-W[i-1]]+P[i-1];
        DP[i][j] = max(DP[i][j],t);
      }
    }
  }
  int j = cap;
  for (int i = n; i >= 1; i--)
  {
    if (DP[i][j] != DP[i-1][j])
    {
      pick.push_back(i-1);
      j -= W[i-1];
    }
  }
  return DP[n][cap];
}
//@E
}
namespace lcs_ns
{
//@B dp_lcs
string s1,s2,ans;
int DP[3005][3005];
int solve()
{
  int n1 = s1.length(),n2 = s2.length();
  for (int i = 1; i <= n1; i++)
  {
    for (int j = 1; j <= n2; j++)
    {
      if (s1[i-1] == s2[j-1])
      {
        DP[i][j] = 1+DP[i-1][j-1];
      }
      else
      {
        DP[i][j] = max(DP[i][j-1],DP[i-1][j]);
      }
    }
  }
  int i = n1,j = n2;
  while (i > 0 && j > 0)
  {
    if (s1[i-1] == s2[j-1])
    {
      ans.push_back(s1[i-1]);
      i--,j--;
    }
    else if (DP[i-1][j] >= DP[i][j-1])
    {
      i--;
    }
    else
    {
      j--;
    }
  }
  reverse(ans.begin(),ans.end());
  return DP[n1][n2];
}
//@E
}
namespace lis_ns
{
//@B dp_lis
const int sz = 1e5+10;
int n,A[sz],par[sz];
vector <int> V,id,ans;
int solve()
{
  for (int i = 0; i < n; i++)
  {
    int x = A[i];
    auto it = lower_bound(V.begin(),V.end(),x);
    int idx = it-V.begin();
    if (idx >= V.size())
    {
      V.push_back(A[i]);
      id.push_back(i);
    }
    else
    {
      V[idx] = A[i];
      id[idx] = i;
    }
    par[i] = (idx == 0?-1:id[idx-1]);
  }
  int now = (id.empty()?-1:id.back());
  while (now != -1)
  {
    ans.push_back(A[now]);
    now = par[now];
  }
  reverse(ans.begin(),ans.end());
  return V.size();
}
//@E
}
namespace mcm_ns
{
//@B dp_mcm
int A[105],DP[105][105];
int MCM(int l,int r)
{
  if (l >= r)
  {
    return 0;
  }
  if (DP[l][r] != -1)
  {
    return DP[l][r];
  }
  int mn = INT_MAX;
  for (int i = l; i < r; i++)
  {
    int cost = A[l-1]*A[i]*A[r];
    mn = min(mn,MCM(l,i)+MCM(i+1,r)+cost);
  }
  return DP[l][r] = mn;
}
//@E
}
namespace tsp_ns
{
//@B dp_tsp
const long long inf = 1e18;
int k,pr[1<<16][16];
long long D[16][16],DP[1<<16][16];
long long solve()
{
  for (int mask = 0; mask < (1<<k); mask++)
  {
    for (int u = 0; u < k; u++)
    {
      DP[mask][u] = inf;
      pr[mask][u] = -1;
    }
  }
  for (int i = 0; i < k; i++)
  {
    DP[1<<i][i] = 0;
  }
  for (int mask = 1; mask < (1<<k); mask++)
  {
    for (int u = 0; u < k; u++)
    {
      if (!(mask>>u&1) || DP[mask][u] == inf)
      {
        continue;
      }
      for (int v = 0; v < k; v++)
      {
        int nm = mask|(1<<v);
        if (mask>>v&1)
        {
          continue;
        }
        if (DP[nm][v] > DP[mask][u]+D[u][v])
        {
          DP[nm][v] = DP[mask][u]+D[u][v];
          pr[nm][v] = u;
        }
      }
    }
  }
  long long best = inf;
  for (int u = 0; u < k; u++)
  {
    best = min(best,DP[(1<<k)-1][u]);
  }
  return best;
}
//@E
}

// ---------------- test wrappers (same API the tests already use) ----------------
namespace dp
{
const long long MOD = 100000007;
long long linrec(int k, int n, vector<long long> c, vector<long long> a, long long md)
{
  using namespace linrec_ns;
  linrec_ns::k = k; linrec_ns::n = n; linrec_ns::md = md;
  memset(DP, 0, sizeof(long long) * (max(n, k) + 2));
  for (int j = 1; j <= k; j++) linrec_ns::c[j] = c[j];
  for (int i = 0; i < k; i++) DP[i] = a[i] % md;
  if (n < k) return DP[n];
  return solve();
}
long long vvw(int n, vector<int> ban)
{
  using namespace vvw_ns;
  vvw_ns::n = n;
  memset(DP, 0, sizeof(DP[0]) * (n + 2)); memset(noV, 0, n + 2);
  for (int x : ban) noV[x] = 1;
  return solve();
}
long long onetwo(int n)
{
  if (n == 1) return 3;
  using namespace last2_ns;
  last2_ns::n = n; memset(DP, 0, sizeof(DP[0]) * (n + 2));
  return solve();
}
int R, C, T[505][505];
long long ngp()
{
  grid_ns::R = R; grid_ns::C = C;
  memset(grid_ns::DP, 0, sizeof(grid_ns::DP));
  for (int i = 0; i < R; i++) for (int j = 0; j < C; j++) grid_ns::T[i][j] = T[i][j];
  return grid_ns::solve();
}
vector<int> knap(vector<int> W, vector<long long> P, int cap, long long &best)
{
  using namespace knap_ns;
  knap_ns::n = W.size(); knap_ns::cap = cap; pick.clear();
  for (int i = 0; i < knap_ns::n; i++) { knap_ns::W[i] = W[i]; knap_ns::P[i] = P[i]; }
  for (int i = 0; i <= knap_ns::n; i++) for (int j = 0; j <= cap; j++) DP[i][j] = 0;
  best = solve();
  return pick;
}
string lcs(string a, string b)
{
  using namespace lcs_ns;
  s1 = a; s2 = b; ans.clear();
  for (int i = 0; i <= (int)a.size(); i++) for (int j = 0; j <= (int)b.size(); j++) DP[i][j] = 0;
  int len = solve();
  if ((int)ans.size() != len) return string("LEN MISMATCH");
  return ans;
}
vector<int> lis(vector<int> A)
{
  using namespace lis_ns;
  lis_ns::n = A.size(); V.clear(); id.clear(); ans.clear();
  for (int i = 0; i < lis_ns::n; i++) lis_ns::A[i] = A[i];
  int len = solve();
  if ((int)ans.size() != len) return {-999};
  return ans;
}
int A[105], DPM[105][105];
int MCM(int l, int r)
{
  memcpy(mcm_ns::A, A, sizeof(A)); memset(mcm_ns::DP, -1, sizeof(mcm_ns::DP));
  return mcm_ns::MCM(l, r);
}
long long tsp(vector<vector<long long>> D, vector<int> &ord)
{
  using namespace tsp_ns;
  tsp_ns::k = D.size();
  for (int i = 0; i < tsp_ns::k; i++) for (int j = 0; j < tsp_ns::k; j++) tsp_ns::D[i][j] = D[i][j];
  long long best = solve();
  int full = (1 << tsp_ns::k) - 1, last = 0;
  for (int u = 0; u < tsp_ns::k; u++) if (DP[full][u] < DP[full][last]) last = u;
  ord.clear();
  for (int mask = full, u = last; u != -1;) { ord.push_back(u); int p = pr[mask][u]; mask ^= (1 << u); u = p; }
  reverse(ord.begin(), ord.end());
  return best;
}
}
