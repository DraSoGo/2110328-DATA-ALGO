#include <bits/stdc++.h>
using namespace std;
#include "s_gen.h"
#include "s_dc.h"
#include "s_dp.h"
#include "s_graph.h"
#include "s_dp2.h"
int bad = 0;
#define CHECK(c) do { if (!(c)) { printf("FAIL %s (line %d)\n", #c, __LINE__); bad++; } } while (0)
mt19937 rng(2026);
int rnd(int a, int b) { return uniform_int_distribution<int>(a, b)(rng); }
template <class F> vector<string> cap(F f)
{
  stringstream ss; auto old = cout.rdbuf(ss.rdbuf()); f(); cout.rdbuf(old);
  vector<string> L; string s; while (getline(ss, s)) L.push_back(s); return L;
}
string join(const vector<int> &v) { string s; for (int x : v) s += to_string(x) + " "; return s; }

int main()
{
  // ================= gen =================
  for (int t = 0; t < 40; t++)
  {
    int n = rnd(1, 5), k = rnd(1, n);
    gen::n = n; gen::k = k; gen::V.clear(); memset(gen::vis, 0, sizeof gen::vis);
    // brute: all sequences length k over 1..n
    vector<vector<int>> all; vector<int> cur(k, 1);
    while (true) { all.push_back(cur); int p = k - 1; while (p >= 0 && cur[p] == n) cur[p--] = 1; if (p < 0) break; cur[p]++; }
    vector<string> eA, eB, eC;
    for (auto &s : all)
    {
      eA.push_back(join(s));
      set<int> st(s.begin(), s.end()); if ((int)st.size() == k) eB.push_back(join(s));
      if (is_sorted(s.begin(), s.end()) && (int)st.size() == k) eC.push_back(join(s));
    }
    CHECK(cap([] { gen::genA(); }) == eA);
    CHECK(cap([] { gen::genB(); }) == eB);
    CHECK(cap([] { gen::genC(1); }) == eC);
    // before-constraint: bf[x] must appear before x
    memset(gen::bf, 0, sizeof gen::bf); gen::k = n;
    int a = rnd(1, n), b = rnd(1, n); if (a != b) gen::bf[b] = a;
    vector<string> eBf; vector<int> p(n); iota(p.begin(), p.end(), 1);
    do { bool ok = 1; if (a != b) { int pa = find(p.begin(), p.end(), a) - p.begin(), pb = find(p.begin(), p.end(), b) - p.begin(); ok = pa < pb; } if (ok) eBf.push_back(join(p)); } while (next_permutation(p.begin(), p.end()));
    CHECK(cap([] { gen::genBf(); }) == eBf);
  }
  for (int t = 0; t < 40; t++)
  {
    int n = rnd(1, 8), k = rnd(0, n);
    gen::n = n; gen::k = k; gen::V.clear();
    vector<string> eD, eE, eF;
    for (int x = 0; x < (1 << n); x++)
    {
      vector<int> b; for (int i = n - 1; i >= 0; i--) b.push_back(x >> i & 1);
      bool adj = 0; int ones = 0, run = 0, best = 0;
      for (int i = 0; i < n; i++) { if (i && b[i] && b[i - 1]) adj = 1; ones += b[i]; run = b[i] ? run + 1 : 0; best = max(best, run); }
      if (!adj) eD.push_back(join(b));
      if (ones == k) eE.push_back(join(b));
      if (best >= k) eF.push_back(join(b));
    }
    CHECK(cap([] { gen::genD(); }) == eD);
    CHECK(cap([] { gen::genE(0); }) == eE);
    CHECK(cap([] { gen::genF(0, gen::k == 0); }) == eF);
  }
  { // genG: ABCD sample N=2 a=2 b=2 c=1 d=0 -> 8 strings
    gen::n = 2; gen::k = 4; int c0[4] = {2, 2, 1, 0}; memcpy(gen::cnt, c0, sizeof c0); gen::S.clear();
    auto L = cap([] { gen::genG(); }); CHECK((L == vector<string>{"AA", "AB", "AC", "BA", "BB", "BC", "CA", "CB"}));
    gen::n = 5; int c1[4] = {3, 0, 2, 0}; memcpy(gen::cnt, c1, sizeof c1); L = cap([] { gen::genG(); }); CHECK(L.size() == 10 && L[0] == "AAACC" && L[9] == "CCAAA");
  }
  for (int t = 0; t < 50; t++)
  {
    int n = rnd(1, 12); gen::n = n; gen::total = 0;
    for (int i = 0; i < n; i++) { gen::A[i] = rnd(1, 1000); gen::total += gen::A[i]; }
    gen::ans = LLONG_MAX; gen::genS(0, 0); CHECK(gen::ans == gen::maskbest());
  }
  { gen::R = 2; gen::C = 2; memset(gen::T, 0, sizeof gen::T); memset(gen::vs, 0, sizeof gen::vs); gen::vs[0][0] = 1; gen::P.clear();
    CHECK((cap([] { gen::walk(0, 0); }) == vector<string>{"AB", "BA"})); }

  // ================= D&C =================
  for (int t = 0; t < 200; t++)
  {
    int k = rnd(1, 40); vector<int> V(k), tmp(k); for (int &x : V) x = rnd(0, 10);
    long long b = 0; for (int i = 0; i < k; i++) for (int j = i + 1; j < k; j++) b += V[i] > V[j];
    vector<int> S = V; sort(S.begin(), S.end());
    dc::co = 0; dc::msort(V, 0, k - 1, tmp); CHECK(dc::co == b); CHECK(V == S);
    int x = rnd(-1, 11); int got = dc::bs(S, x); int exp = upper_bound(S.begin(), S.end(), x) - S.begin() - 1; CHECK(got == exp);
  }
  CHECK(dc::pw(3, 200, 1000000007) == 136318165); CHECK(dc::pw(2, 0, 1) == 0);
  { dc::md = 1000000; dc::MT X = dc::mpw({1, 1, 1, 0}, 10); CHECK(X.b == 55); }

  // ================= DP =================
  CHECK(dp::onetwo(1) == 3); CHECK(dp::onetwo(2) == 7); CHECK(dp::onetwo(3) == 15); CHECK(dp::onetwo(15) == 198799);
  CHECK(dp::onetwo(214) == 89208675); CHECK(dp::onetwo(545782) == 8393098);
  CHECK(dp::vvw(4, {}) == 4); CHECK(dp::vvw(4, {3}) == 2); CHECK(dp::vvw(50, {}) == 78955176); CHECK(dp::vvw(20, {8, 12, 16, 20}) == 60);
  CHECK(dp::linrec(2, 10, {0, 1, 1}, {0, 1}, 32717) == 55);
  { dp::R = 2; dp::C = 2; memset(dp::T, 0, sizeof dp::T); CHECK(dp::ngp() == 4); }
  for (int t = 0; t < 200; t++)
  {
    dp::R = rnd(2, 5); dp::C = rnd(2, 7);
    for (int r = 0; r < dp::R; r++) for (int c = 0; c < dp::C; c++) dp::T[r][c] = rnd(0, 4) == 0;
    function<long long(int, int, int)> br = [&](int r, int c, int last) -> long long {
      if (dp::T[r][c]) return 0; if (c == dp::C - 1) return 1; long long s = 0; int dd[3] = {-1, 0, 1};
      for (int d = 0; d < 3; d++) { if (d == last) continue; int nr = r + dd[d]; if (nr < 0 || nr >= dp::R) continue; s += br(nr, c + 1, d); } return s; };
    long long b = 0; for (int r = 0; r < dp::R; r++) b += br(r, 0, 3);
    CHECK(dp::ngp() == b % dp::MOD);
  }
  for (int t = 0; t < 100; t++)
  {
    int k = rnd(1, 10), cap_ = rnd(0, 30); vector<int> W(k); vector<long long> P(k);
    for (int i = 0; i < k; i++) { W[i] = rnd(1, 10); P[i] = rnd(0, 20); }
    long long best; auto pick = dp::knap(W, P, cap_, best);
    long long bb = 0; for (int mask = 0; mask < (1 << k); mask++) { long long w = 0, v = 0; for (int i = 0; i < k; i++) if (mask >> i & 1) { w += W[i]; v += P[i]; } if (w <= cap_) bb = max(bb, v); }
    long long pw_ = 0, pv = 0; for (int i : pick) { pw_ += W[i]; pv += P[i]; }
    CHECK(best == bb); CHECK(pv == best && pw_ <= cap_);
  }
  auto issub = [](const string &s, const string &t) { size_t j = 0; for (char c : t) if (j < s.size() && s[j] == c) j++; return j == s.size(); };
  for (int t = 0; t < 200; t++)
  {
    string a, b; int la = rnd(0, 8), lb = rnd(0, 8);
    for (int i = 0; i < la; i++) a.push_back('a' + rnd(0, 2));
    for (int i = 0; i < lb; i++) b.push_back('a' + rnd(0, 2));
    string s = dp::lcs(a, b); size_t best = 0;
    for (int mask = 0; mask < (1 << la); mask++) { string q; for (int i = 0; i < la; i++) if (mask >> i & 1) q.push_back(a[i]); if (issub(q, b)) best = max(best, q.size()); }
    CHECK(s.size() == best); CHECK(issub(s, a) && issub(s, b));
  }
  { string s = "abcab", r(s.rbegin(), s.rend()); CHECK(dp::lcs(s, r).size() == 3); s = "abvba"; r = string(s.rbegin(), s.rend()); CHECK(dp::lcs(s, r).size() == 5); }
  for (int t = 0; t < 200; t++)
  {
    int k = rnd(0, 12); vector<int> A(k); for (int &x : A) x = rnd(0, 8);
    auto seq = dp::lis(A); vector<int> f(k, 1); int best = 0;
    for (int i = 0; i < k; i++) { for (int j = 0; j < i; j++) if (A[j] < A[i]) f[i] = max(f[i], f[j] + 1); best = max(best, f[i]); }
    CHECK((int)seq.size() == best); CHECK(issub(string(seq.begin(), seq.end()), string(A.begin(), A.end())));
    for (int i = 1; i < (int)seq.size(); i++) CHECK(seq[i - 1] < seq[i]);
  }
  { int a0[5] = {40, 20, 30, 10, 30}; memcpy(dp::A, a0, sizeof a0); memset(dp::DPM, -1, sizeof dp::DPM); CHECK(dp::MCM(1, 4) == 26000); }
  for (int t = 0; t < 50; t++)
  {
    int k = rnd(1, 6); vector<vector<long long>> Dm(k, vector<long long>(k));
    for (int i = 0; i < k; i++) for (int j = i; j < k; j++) Dm[i][j] = Dm[j][i] = i == j ? 0 : rnd(1, 20);
    vector<int> ord; long long got = dp::tsp(Dm, ord);
    vector<int> p(k); iota(p.begin(), p.end(), 0); long long best = 1e18;
    do { long long s = 0; for (int i = 1; i < k; i++) s += Dm[p[i - 1]][p[i]]; best = min(best, s); } while (next_permutation(p.begin(), p.end()));
    long long s = 0; for (int i = 1; i < (int)ord.size(); i++) s += Dm[ord[i - 1]][ord[i]];
    CHECK(got == best); CHECK((int)ord.size() == k && s == got);
  }

  // ================= graph =================
  for (int t = 0; t < 200; t++)
  {
    int n = rnd(1, 9), m = rnd(0, 20);
    // --- weighted directed graph (w >= 0): DJ vs BMF vs FW
    dj::n = bmf::n = fw::n = n; for (int i = 0; i < n; i++) dj::G[i].clear(); bmf::G.clear(); fw::init();
    memset(dj::vis, 0, sizeof dj::vis); while (!dj::PQ.empty()) dj::PQ.pop();
    vector<array<int, 3>> E;
    for (int e = 0; e < m; e++) { int u = rnd(0, n - 1), v = rnd(0, n - 1), w = rnd(0, 9); if (u == v) continue; E.push_back({u, v, w}); dj::G[u].push_back({v, w}); bmf::G.push_back({u, v, w}); if (w < fw::G[u][v]) fw::G[u][v] = w; }
    fw::FW(); int s = rnd(0, n - 1); dj::DJ(s); bool neg = bmf::BMF(s); CHECK(!neg);
    for (int v = 0; v < n; v++)
    {
      CHECK(dj::dis[v] == bmf::dis[v]); CHECK((long long)dj::dis[v] == fw::G[s][v]);
      if (dj::dis[v] != INT_MAX)
      {
        long long c = 0; int x = v; while (dj::par[x] != -1) { int p = dj::par[x]; int best = INT_MAX; for (auto [q, w] : dj::G[p]) if (q == x) best = min(best, w); c += best; x = p; } CHECK(x == s && c == dj::dis[v]);
        c = 0; x = v; int guard = 0; while (bmf::par[x] != -1 && guard++ < 50) { int p = bmf::par[x]; int best = INT_MAX; for (auto [a, b, w] : bmf::G) if (a == p && b == x) best = min(best, w); c += best; x = p; } CHECK(x == s && c == bmf::dis[v]);
        auto P = fw::path(s, v); CHECK(!P.empty() && P.front() == s && P.back() == v);
        long long c2 = 0; for (int i = 1; i < (int)P.size(); i++) { int best = INT_MAX; for (auto &e : E) if (e[0] == P[i - 1] && e[1] == P[i]) best = min(best, e[2]); c2 += best; } CHECK(c2 == dj::dis[v]);
      }
    }
    // --- unweighted directed: BFS, path, dcyc vs Topo
    bfs::n = n; for (int i = 0; i < n; i++) bfs::G[i].clear();
    for (auto &e : E) bfs::G[e[0]].push_back(e[1]);
    bfs::BFS(s);
    { for (int i = 0; i < n; i++) dj::G[i].clear(); for (auto &e : E) dj::G[e[0]].push_back({e[1], 1}); memset(dj::vis, 0, sizeof dj::vis); dj::DJ(s);
      for (int v = 0; v < n; v++) { CHECK((bfs::dis[v] == -1 ? INT_MAX : bfs::dis[v]) == dj::dis[v]); if (bfs::dis[v] != -1) { auto P = bfs::path(v); CHECK(P.front() == s && (int)P.size() == bfs::dis[v] + 1); } } }
    memset(bfs::col, 0, sizeof(int) * (n + 1)); bool cy = 0; for (int i = 0; i < n; i++) if (bfs::col[i] == 0 && bfs::dcyc(i)) cy = 1;
    memset(bfs::in, 0, sizeof(int) * (n + 1)); for (auto &e : E) bfs::in[e[1]]++; bfs::TP.clear(); bfs::Topo();
    CHECK(cy == ((int)bfs::TP.size() < n));
    if (!cy) { vector<int> pos(n); for (int i = 0; i < n; i++) pos[bfs::TP[i]] = i; for (auto &e : E) CHECK(pos[e[0]] < pos[e[1]]); }
    // --- undirected simple graph: comps + cycle vs DSU
    for (int i = 0; i < n; i++) bfs::G[i].clear();
    set<pair<int, int>> used; vector<int> d(n); iota(d.begin(), d.end(), 0); function<int(int)> f = [&](int x) { return d[x] == x ? x : d[x] = f(d[x]); };
    bool ucy = 0; int cc = n;
    for (auto &e : E) { int u = min(e[0], e[1]), v = max(e[0], e[1]); if (used.count({u, v})) continue; used.insert({u, v}); bfs::G[u].push_back(v); bfs::G[v].push_back(u); if (f(u) == f(v)) ucy = 1; else { d[f(u)] = f(v); cc--; } }
    memset(bfs::vis, 0, n + 1); CHECK(bfs::comps() == cc);
    memset(bfs::vis, 0, n + 1); bool got = 0; for (int i = 0; i < n; i++) if (!bfs::vis[i] && bfs::cyc(i, -1)) got = 1; CHECK(got == ucy);
  }
  // negative edges
  { bmf::n = 3; bmf::G = {{0, 1, 1}, {1, 2, -2}, {2, 1, 1}}; CHECK(bmf::BMF(0)); bmf::G = {{0, 1, 1}, {1, 2, -2}, {2, 1, 3}}; CHECK(!bmf::BMF(0)); CHECK(bmf::dis[2] == -1);
    bmf::G = {{1, 2, -5}, {2, 1, 1}}; CHECK(!bmf::BMF(0)); CHECK(bmf::dis[1] == INT_MAX); }
  // BMF sample from Train/: 5 7 1 ...
  { bmf::n = 5; bmf::G = {{0, 1, 6}, {0, 2, 7}, {1, 2, 8}, {1, 3, 5}, {1, 4, -4}, {2, 3, -3}, {3, 4, 9}}; CHECK(!bmf::BMF(0)); int ex[5] = {0, 6, 7, 4, 2}; for (int i = 0; i < 5; i++) CHECK(bmf::dis[i] == ex[i]); }
  // grid BFS: border_extend sample
  { grid::n = 5; grid::m = 3; memset(grid::T, 0, sizeof grid::T); grid::T[1][1] = 1; grid::start(); string g;
    for (int i = 0; i < 5; i++) { for (int j = 0; j < 3; j++) g += char('0' + (grid::T[i][j] ? 1 : (grid::dis[i][j] <= 2 ? 2 : 0))); g += '/'; } CHECK(g == "222/212/222/020/000/"); }
  // MST: KK vs prim; Train sample = 9; internet provider sample
  for (int t = 0; t < 200; t++)
  {
    int n = rnd(1, 10); kk::n = pr::n = n; kk::G.clear(); kk::MST.clear(); kk::ans = 0; pr::ans = 0;
    for (int i = 0; i < n; i++) pr::G[i].clear(); memset(pr::vis, 0, sizeof pr::vis); while (!pr::PQ.empty()) pr::PQ.pop();
    auto add = [&](int u, int v, int w) { kk::G.push_back({u, v, w}); pr::G[u].push_back({v, w}); pr::G[v].push_back({u, w}); };
    for (int i = 1; i < n; i++) add(rnd(0, i - 1), i, rnd(1, 20));
    int ex = rnd(0, 15); for (int e = 0; e < ex && n > 1; e++) { int u = rnd(0, n - 1), v = rnd(0, n - 1); if (u != v) add(u, v, rnd(1, 20)); }
    kk::KK(); pr::prim(0); CHECK(kk::ans == pr::ans); CHECK((int)kk::MST.size() == n - 1);
  }
  { kk::n = 6; kk::G = {{0, 1, 2}, {1, 2, 3}, {1, 4, 2}, {2, 3, 4}, {1, 3, 2}, {3, 4, 5}, {4, 0, 1}, {0, 5, 1}, {5, 4, 6}}; kk::MST.clear(); kk::ans = 0; kk::KK(); CHECK(kk::ans == 9); }
  { kk::n = 5; kk::G = {{0, 1, 5}, {0, 4, 7}, {1, 4, 3}, {1, 3, 6}, {2, 3, 2}, {3, 4, 9}}; kk::MST.clear(); kk::ans = 0; kk::KK(); CHECK(kk::ans * 10 == 160);
    int K = 2, cut = 0; for (int i = 0; i < K - 1; i++) cut += kk::MST[kk::MST.size() - 1 - i].w; CHECK((kk::ans - cut) * 10 == 100); }

  // ================= DP2 (old-exam DP) =================
  CHECK(dp2::choco(4, {1, 3}, 1000003) == 3); CHECK(dp2::choco(10, {1, 2}, 1000003) == 89);
  CHECK(dp2::table11(1) == 3); CHECK(dp2::table11(2) == 7); CHECK(dp2::table11(3) == 17);
  CHECK(dp2::table11(10) == 8119); CHECK(dp2::table11(15) == 665857); CHECK(dp2::table11(5467) == 8124108);
  for (int t = 0; t < 200; t++)
  {
    int k = rnd(1, 3); vector<int> S; for (int i = 0; i < k; i++) S.push_back(rnd(1, 5)); sort(S.begin(), S.end()); S.erase(unique(S.begin(), S.end()), S.end());
    int X = rnd(0, 15);
    // brute: ordered sequences summing to X; multisets; min count
    function<long long(int)> ordered = [&](int x) -> long long { if (x == 0) return 1; long long r = 0; for (int s : S) if (x >= s) r += ordered(x - s); return r; };
    function<long long(int, int)> unord = [&](int x, int idx) -> long long { if (x == 0) return 1; if (idx == (int)S.size()) return 0; long long r = 0; for (int c = 0; c * S[idx] <= x; c++) r += unord(x - c * S[idx], idx + 1); return r; };
    function<int(int)> mn = [&](int x) -> int { if (x == 0) return 0; int r = INT_MAX; for (int s : S) if (x >= s) { int q = mn(x - s); if (q != INT_MAX) r = min(r, q + 1); } return r; };
    CHECK(dp2::choco(X, S, 1000000007LL) == ordered(X) % 1000000007LL);
    CHECK(dp2::coinways(X, S) == unord(X, 0));
    CHECK(dp2::coinmin(X, S) == mn(X));
  }
  for (int t = 0; t < 100; t++)
  {
    int n = rnd(1, 9); vector<vector<long long>> T(n);
    for (int i = 0; i < n; i++) for (int j = 0; j <= i; j++) T[i].push_back(rnd(0, 99));
    long long best = 0;
    for (int mask = 0; mask < (1 << (n - 1)); mask++) { long long s = T[0][0]; int j = 0; for (int i = 1; i < n; i++) { j += mask >> (i - 1) & 1; s += T[i][j]; } best = max(best, s); }
    CHECK(dp2::tri(n, T) == best);
  }
  for (int n = 0; n <= 20; n++) for (int k = 0; k <= n; k++) { long long c = 1; for (int i = 1; i <= k; i++) c = c * (n - k + i) / i; CHECK(dp2::cnk(n, k) == c); }
  for (int t = 0; t < 200; t++)
  {
    int k = rnd(1, 12); vector<long long> A(k); for (auto &x : A) x = rnd(-10, 10);
    long long best = LLONG_MIN; for (int i = 0; i < k; i++) { long long s = 0; for (int j = i; j < k; j++) { s += A[j]; best = max(best, s); } }
    CHECK(dp2::mss(A) == best);
  }
  printf("bad=%d\n", bad);
}
