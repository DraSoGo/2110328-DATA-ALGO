namespace gen
{
//@B gen_base
vector <int> V;
int n,k;
bool vis[25];
void show()
{
  for (auto i:V)
  {
    cout << i << " ";
  }
  cout << "\n";
}
//@E
//@B gen_rep
void genA()
{
  if (V.size() == k)
  {
    show();
    return;
  }
  for (int i = 1; i <= n; i++)
  {
    V.push_back(i);
    genA();
    V.pop_back();
  }
}
//@E
int bf[25];
//@B gen_perm
void genB()
{
  if (V.size() == k)
  {
    show();
    return;
  }
  for (int i = 1; i <= n; i++)
  {
    if (!vis[i])
    {
      vis[i] = 1;
      V.push_back(i);
      genB();
      vis[i] = 0;
      V.pop_back();
    }
  }
}
//@E
void genBf()
{
  if (V.size() == k)
  {
    show();
    return;
  }
  for (int i = 1; i <= n; i++)
  {
    if (!vis[i])
    {
//@B gen_before
      if (bf[i] != 0 && !vis[bf[i]])
      {
        continue;
      }
//@E
      vis[i] = 1;
      V.push_back(i);
      genBf();
      vis[i] = 0;
      V.pop_back();
    }
  }
}
//@B gen_comb
void genC(int st)
{
  if (V.size() == k)
  {
    show();
    return;
  }
  for (int i = st; i <= n; i++)
  {
    V.push_back(i);
    genC(i+1);
    V.pop_back();
  }
}
//@E
//@B gen_01
void genD()
{
  if (V.size() == n)
  {
    show();
    return;
  }
  for (int i = 0; i <= 1; i++)
  {
    bool one = (!V.empty() && V.back() == 1);
    if (i == 1 && one)
    {
      continue;
    }
    V.push_back(i);
    genD();
    V.pop_back();
  }
}
//@E
//@B gen_01k
void genE(int one)
{
  int left = n-V.size();
  if (one > k || one+left < k)
  {
    return;
  }
  if (V.size() == n)
  {
    show();
    return;
  }
  for (int i = 0; i <= 1; i++)
  {
    V.push_back(i);
    genE(one+i);
    V.pop_back();
  }
}
//@E
//@B gen_01run
void genF(int run,bool ok)
{
  if (V.size() == n)
  {
    if (ok)
    {
      show();
    }
    return;
  }
  for (int i = 0; i <= 1; i++)
  {
    int nr = (i == 1?run+1:0);
    V.push_back(i);
    genF(nr,ok || nr >= k);
    V.pop_back();
  }
}
//@E
//@B gen_cnt
int cnt[26];
string S;
void genG()
{
  if (S.size() == n)
  {
    cout << S << "\n";
    return;
  }
  for (int c = 0; c < k; c++)
  {
    if (cnt[c] > 0)
    {
      cnt[c]--;
      S.push_back('A'+c);
      genG();
      cnt[c]++;
      S.pop_back();
    }
  }
}
//@E
//@B gen_subset
long long A[25],total,ans;
void genS(int i,long long sum)
{
  if (i == n)
  {
    ans = min(ans,llabs(total-2*sum));
    return;
  }
  genS(i+1,sum+A[i]);
  genS(i+1,sum);
}
//@E
long long maskbest()
{
  long long best = LLONG_MAX;
//@B gen_mask
  for (int mask = 0; mask < (1<<n); mask++)
  {
    long long sum = 0;
    for (int i = 0; i < n; i++)
    {
      if (mask>>i&1)
      {
        sum += A[i];
      }
    }
    best = min(best,llabs(total-2*sum));
  }
//@E
  return best;
}
//@B gen_walk
int R,C,T[12][12];
bool vs[12][12];
int di[3] = {0,1,-1};
int dj[3] = {1,0,0};
char mv[3] = {'A','B','C'};
string P;
void walk(int i,int j)
{
  if (i == R-1 && j == C-1)
  {
    cout << P << "\n";
    return;
  }
  for (int d = 0; d < 3; d++)
  {
    int ni = i+di[d],nj = j+dj[d];
    if (ni < 0 || nj < 0)
    {
      continue;
    }
    if (ni >= R || nj >= C || T[ni][nj] == 1)
    {
      continue;
    }
    if (vs[ni][nj])
    {
      continue;
    }
    vs[ni][nj] = 1;
    P.push_back(mv[d]);
    walk(ni,nj);
    vs[ni][nj] = 0;
    P.pop_back();
  }
}
//@E
}
