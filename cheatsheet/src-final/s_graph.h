namespace bfs
{
//@B g_bfs
const int sz = 1e5+10;
int n,e,u,v;
vector <int> G[sz];
queue <int> Q;
int dis[sz],par[sz];
void BFS(int st)
{
  fill(dis,dis+n,-1);
  fill(par,par+n,-1);
  dis[st] = 0;
  Q.push(st);
  while (!Q.empty())
  {
    int node = Q.front();
    Q.pop();
    for (auto nxt:G[node])
    {
      if (dis[nxt] == -1)
      {
        dis[nxt] = dis[node]+1;
        par[nxt] = node;
        Q.push(nxt);
      }
    }
  }
}
//@E
vector <int> path(int ed)
{
//@B g_path
  vector <int> P;
  for (int x = ed; x != -1; x = par[x])
  {
    P.push_back(x);
  }
  reverse(P.begin(),P.end());
//@E
  return P;
}
//@B g_dfs
bool vis[sz];
void dfs(int node)
{
  vis[node] = 1;
  for (auto nxt:G[node])
  {
    if (!vis[nxt])
    {
      dfs(nxt);
    }
  }
}
//@E
int comps()
{
  int co = 0;
//@B g_comp
  for (int i = 0; i < n; i++)
  {
    if (!vis[i])
    {
      co++;
      dfs(i);
    }
  }
//@E
  return co;
}
//@B g_cyc
bool cyc(int node,int pa)
{
  vis[node] = 1;
  for (auto nxt:G[node])
  {
    if (!vis[nxt])
    {
      if (cyc(nxt,node))
      {
        return 1;
      }
    }
    else if (nxt != pa)
    {
      return 1;
    }
  }
  return 0;
}
//@E
//@B g_dcyc
int col[sz];
bool dcyc(int node)
{
  col[node] = 1;
  for (auto nxt:G[node])
  {
    if (col[nxt] == 1)
    {
      return 1;
    }
    if (col[nxt] == 0 && dcyc(nxt))
    {
      return 1;
    }
  }
  col[node] = 2;
  return 0;
}
//@E
//@B g_topo
int in[sz];
vector <int> TP;
void Topo()
{
  for (int i = 0; i < n; i++)
  {
    if (in[i] == 0)
    {
      Q.push(i);
    }
  }
  while (!Q.empty())
  {
    int node = Q.front();
    Q.pop();
    TP.push_back(node);
    for (auto nxt:G[node])
    {
      in[nxt]--;
      if (in[nxt] == 0)
      {
        Q.push(nxt);
      }
    }
  }
}
//@E
}

namespace grid
{
//@B g_grid
struct pos
{
  int i,j;
};
const int sz = 1005;
int n,m;
int T[sz][sz],dis[sz][sz];
int di[4] = {0,0,1,-1};
int dj[4] = {1,-1,0,0};
queue <pos> Q;
bool check(int i,int j)
{
  if (i < 0 || j < 0 || i >= n || j >= m)
  {
    return 0;
  }
  return T[i][j] != 3 && dis[i][j] == -1;
}
void BFS()
{
  while (!Q.empty())
  {
    auto [ii,jj] = Q.front();
    Q.pop();
    for (int d = 0; d < 4; d++)
    {
      int ni = ii+di[d];
      int nj = jj+dj[d];
      if (check(ni,nj))
      {
        dis[ni][nj] = dis[ii][jj]+1;
        Q.push({ni,nj});
      }
    }
  }
}
//@E
void start()
{
//@B g_gridmain
  memset(dis,-1,sizeof(dis));
  for (int i = 0; i < n; i++)
  {
    for (int j = 0; j < m; j++)
    {
      if (T[i][j] == 1)
      {
        dis[i][j] = 0;
        Q.push({i,j});
      }
    }
  }
  BFS();
//@E
}
}

namespace dj
{
//@B g_dj
struct GP
{
  int v,w;
  bool operator < (const GP&a)const
  {
    return a.w < w;
  }
};
const int sz = 1e5+10;
int n,e,u,v,w;
vector <GP> G[sz];
priority_queue <GP> PQ;
bool vis[sz];
int dis[sz],par[sz];
void DJ(int st)
{
  fill(dis,dis+sz,INT_MAX);
  fill(par,par+sz,-1);
  dis[st] = 0;
  PQ.push({st,0});
  while (!PQ.empty())
  {
    auto [node,w] = PQ.top();
    PQ.pop();
    if (vis[node])
    {
      continue;
    }
    vis[node] = 1;
    for (auto [nxt,nw]:G[node])
    {
      if (dis[nxt] > dis[node]+nw)
      {
        dis[nxt] = dis[node]+nw;
        par[nxt] = node;
        PQ.push({nxt,dis[nxt]});
      }
    }
  }
}
//@E
}

namespace bmf
{
//@B g_bmf
struct GP
{
  int u,v,w;
};
const int sz = 1e5+10;
int n,e,u,v,w;
vector <GP> G;
int dis[sz],par[sz];
bool BMF(int st)
{
  fill(dis,dis+sz,INT_MAX);
  fill(par,par+sz,-1);
  dis[st] = 0;
  bool ch = 0;
  for (int i = 0; i < n; i++)
  {
    for (auto [u,v,w]:G)
    {
      if (dis[u] == INT_MAX)
      {
        continue;
      }
      if (dis[v] > dis[u]+w)
      {
        dis[v] = dis[u]+w;
        par[v] = u;
        if (i == n-1)
        {
          ch = 1;
        }
      }
    }
  }
  return ch;
}
//@E
}

namespace fw
{
//@B g_fw
const int sz = 505;
int n;
long long G[sz][sz];
int nxt[sz][sz];
void FW()
{
  for (int k = 0; k < n; k++)
  {
    for (int i = 0; i < n; i++)
    {
      for (int j = 0; j < n; j++)
      {
        if (G[i][j] > G[i][k]+G[k][j])
        {
          G[i][j] = G[i][k]+G[k][j];
          nxt[i][j] = nxt[i][k];
        }
      }
    }
  }
}
//@E
void init()
{
//@B g_fwinit
  for (int i = 0; i < n; i++)
  {
    for (int j = 0; j < n; j++)
    {
      G[i][j] = (i == j?0:INT_MAX);
      nxt[i][j] = j;
    }
  }
//@E
}
vector <int> path(int i,int j)
{
  vector <int> P;
  if (G[i][j] >= INT_MAX)
  {
    return P;
  }
//@B g_fwpath
  P.push_back(i);
  while (i != j)
  {
    i = nxt[i][j];
    P.push_back(i);
  }
//@E
  return P;
}
}

namespace kk
{
//@B g_kk
struct GP
{
  int u,v,w;
  bool operator < (const GP&a)const
  {
    return w < a.w;
  }
};
const int sz = 1e5+10;
int n,e,u,v,w,ans;
int par[sz],mem[sz];
vector <GP> G,MST;
int fp(int x)
{
  if (x == par[x])
  {
    return x;
  }
  return par[x] = fp(par[x]);
}
void KK()
{
  for (int i = 0; i < n; i++)
  {
    par[i] = i;
    mem[i] = 1;
  }
  sort(G.begin(),G.end());
  for (auto [u,v,w]:G)
  {
    int pu = fp(u),pv = fp(v);
    if (pv != pu)
    {
      ans += w;
      MST.push_back({u,v,w});
      if (mem[pu] >= mem[pv])
      {
        mem[pu] += mem[pv];
        par[pv] = pu;
      }
      else
      {
        mem[pv] += mem[pu];
        par[pu] = pv;
      }
    }
  }
}
//@E
}

namespace pr
{
//@B g_prim
struct GP
{
  int v,w;
  bool operator < (const GP&a)const
  {
    return a.w < w;
  }
};
const int sz = 1e5+10;
int n,e,u,v,w,ans;
vector <GP> G[sz];
bool vis[sz];
priority_queue <GP> PQ;
int dis[sz];
void prim(int st)
{
  fill(dis,dis+sz,INT_MAX);
  PQ.push({st,0});
  dis[st] = 0;
  while (!PQ.empty())
  {
    auto [node,w] = PQ.top();
    PQ.pop();
    if (vis[node])
    {
      continue;
    }
    vis[node] = 1;
    ans += w;
    for (auto [nxt,nw]:G[node])
    {
      if (!vis[nxt] && dis[nxt] > nw)
      {
        dis[nxt] = nw;
        PQ.push({nxt,nw});
      }
    }
  }
}
//@E
}
