#!/usr/bin/env python3
# Builds cheatsheet/da-final-cheatsheet.html from the tested snippet files (s_*.h).
import re, glob, html, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1]
COMPACT = '--compact' in sys.argv
sys.path.insert(0, HERE)
from compact import compact
blocks = {}
for f in sorted(glob.glob(os.path.join(HERE, 's_*.h'))):
    s = open(f, encoding='utf8').read()
    for name, body in re.findall(r'//@B (\w+)\n(.*?)//@E', s, flags=re.S):
        lines = body.rstrip('\n').split('\n')
        ind = min(len(l) - len(l.lstrip()) for l in lines if l.strip())
        blocks[name] = [l[ind:] for l in lines]

RENAME = [('DP2', 'DP'), ('DP3', 'DP'), ('DPM', 'DP'), ('vs[', 'vis[')]
MAXW = 80 if COMPACT else 45
used = set()

def code(name, pre='', post=''):
    used.add(name)
    lines = list(blocks[name])
    if COMPACT:
        lines = compact(lines, MAXW)
    if pre:
        lines = pre.split('\n') + lines
    if post:
        lines = lines + post.split('\n')
    out = []
    for l in lines:
        for a, b in RENAME:
            l = l.replace(a, b)
        if len(l) > MAXW:
            print('LONG', name, len(l), l, file=sys.stderr)
        e = html.escape(l, quote=False)
        e = re.sub(r'(//.*)$', r'<span class="c">\1</span>', e)
        out.append(e)
    cls = ' class="long"' if len(lines) > (14 if COMPACT else 30) else ''
    return f'<pre{cls}>' + '\n'.join(out) + '</pre>'

def raw(text):
    out = []
    src = text.strip('\n').split('\n')
    if COMPACT:
        src = compact(src, MAXW)
    for l in src:
        if len(l) > MAXW:
            print('LONG raw', len(l), l, file=sys.stderr)
        e = html.escape(l, quote=False)
        e = re.sub(r'(//.*)$', r'<span class="c">\1</span>', e)
        out.append(e)
    return '<pre>' + '\n'.join(out) + '</pre>'

def h1(t): return f'<h1>{t}</h1>'
def cap(t): return f'<p class="cap">{t}</p>'
def note(t): return f'<p class="note">{t}</p>'
def unit(*parts): return '<div class="u">' + ''.join(parts) + '</div>'
def full(x): return '' if COMPACT else x
def comp(x): return x if COMPACT else ''
for _b in ['gen_mask', 'dc_mat', 'dp_mcm', 'gen_01', 'gen_01k', 'gen_01run']:
    if COMPACT: used.add(_b)

P = []
# ---------------------------------------------------------------- 1 header
P += [h1('1 · หัวไฟล์'), raw('''
#pragma GCC optimize("O3,unroll-loops")
#include <bits/stdc++.h>
using namespace std;
const int sz = 1e5+10;
const long long MOD = 100000007;
int n,e,u,v,w;
int main()
{
  ios_base::sync_with_stdio(0);
  cin.tie(0);cout.tie(0);
  cin >> n >> e;
  for (int i = 0; i < e; i++)
  {
    cin >> u >> v >> w;
    u--,v--;            // โจทย์นับจาก 1
  }
  return 0;
}'''),
note('MOD ของ Final ส่วนใหญ่ <b>100000007</b> (ไม่ใช่ 1e9+7) · ลบ: <code>(a-b+MOD)%MOD</code> · ผลรวมใหญ่ใช้ <code>long long</code> · ขึ้นบรรทัดใช้ <code>"\\n"</code>')]

# ---------------------------------------------------------------- 2 gen
P += [h1('2 · GEN ทุกแบบ (state space search)'),
unit(cap('ตัวกลาง: เก็บใน V แล้วพิมพ์'), code('gen_base')),
unit(cap('<b>1..n ซ้ำได้</b> ยาว k (nᵏ แบบ) · <code>genA();</code>'), code('gen_rep')),
unit(cap('<b>1..n ซ้ำไม่ได้</b> ยาว k (k = n คือ permutation)'), code('gen_perm')),
unit(cap('<b>บังคับ a มาก่อน b</b>: ตั้ง <code>bf[b] = a</code> แล้วใส่ในลูป genB ก่อน <code>vis[i] = 1</code>'), code('gen_before')),
unit(cap('<b>เลือก k ตัว ไม่สนลำดับ</b> C(n,k) · <code>genC(1);</code> · เปลี่ยนเป็น <code>genC(i)</code> = เลือกตัวซ้ำได้'), code('gen_comb')),
(unit(cap('<b>01 ยาว n ห้าม 1 ติดกัน</b> (ลบ if ออก = ครบ 2ⁿ แบบ)'), code('gen_01')), unit(cap('<b>01 ยาว n มี 1 พอดี k ตัว</b> + ตัดกิ่ง · <code>genE(0);</code>'), code('gen_01k')), unit(cap('<b>01 ที่มี 1 ติดกัน ≥ k</b>: ส่ง state ไปด้วย · <code>genF(0,0);</code>'), code('gen_01run'))) if not COMPACT else note('<b>01 ยาว n + เงื่อนไข</b>: ใช้ genA กับ <code>i = 0..1</code>, k = n แล้วเช็กก่อน push (เช่น ห้าม 1 ติดกัน: <code>if (i == 1 &amp;&amp; !V.empty() &amp;&amp; V.back() == 1) continue;</code>) · นับ/ติดกัน: ส่ง state เป็นพารามิเตอร์ <code>gen(one,run)</code> · ตัดกิ่ง: <code>if (one &gt; k || one+left &lt; k) return;</code> · ถามแค่ "กี่แบบ" n ใหญ่ → ใช้ DP หัวข้อ 4'),
unit(cap('<b>ตัวอักษร k ชนิด ยาว n</b> ชนิด c ใช้ได้ ≤ cnt[c] (ABC/ABCD Permutation)'), code('gen_cnt')),
unit(cap('<b>subset เลือก/ไม่เลือก</b> (Form Team) · <code>genS(0,0);</code>'), code('gen_subset')),
full(unit(cap('subset แบบ bitmask (n ≤ 20)'), code('gen_mask'))) if not COMPACT else '',
unit(cap('<b>ทุกเส้นทางใน grid</b> ห้ามซ้ำช่อง (Map Walk) · <code>vis[0][0] = 1; walk(0,0);</code>'), code('gen_walk')),
note('ลูป i จากน้อยไปมาก = ได้ลำดับพจนานุกรมเอง · ต้องพิมพ์จำนวนก่อน: เก็บ <code>vector &lt;vector&lt;int&gt;&gt; ANS; ANS.push_back(V);</code> แล้วพิมพ์ <code>ANS.size()</code> · เงื่อนไขอื่น: เช็กก่อน push (ตัดกิ่ง) หรือเช็กตอน <code>V.size() == n</code> · <code>sort</code> แล้ว <code>do { } while (next_permutation(V.begin(),V.end()));</code> = permutation ที่ข้ามตัวซ้ำ')]

# ---------------------------------------------------------------- 3 D&C
P += [h1('3 · Divide & Conquer'),
unit(cap('<b>binary search</b>: ตัวสุดท้ายที่ ≤ x (A เรียงแล้ว) · กลับเป็น <code>A[m] &gt;= x</code> แล้วขยับ r = ตัวแรกที่ ≥ x'), code('dc_bs')),
unit(cap('<b>merge sort + นับ inversion</b> (co = จำนวน shift ของ insertion sort) · <code>msort(V,0,n-1,tmp);</code>'), code('dc_msort')),
unit(cap('<b>a^b mod m</b> O(log b)'), code('dc_pw')),
(unit(cap('<b>matrix 2×2 ยกกำลัง</b> (Fibonacci / recurrence n ใหญ่) · <code>mpw({1,1,1,0},n).b</code> = F(n)'), code('dc_mat')) if not COMPACT else '')]

# ---------------------------------------------------------------- 4 DP
P += [h1('4 · DP (bottom-up)'),
note('<b>ออกแบบ</b>: DP[i][...] หมายถึงอะไร → มาจากช่องไหน → base → ลำดับลูป → คำตอบอยู่ช่องไหน · เงื่อนไข "ห้ามติดกัน/ห้ามซ้ำครั้งก่อน" = <b>เพิ่มมิติเป็นตัวสุดท้าย</b> · นับจำนวนแบบ: += แล้ว %MOD ทุกครั้ง'),
unit(cap('<b>นับวิธีกิน/แบ่ง เรียงลำดับนับต่างกัน</b> (Chocolate, บันได) DP[i] = Σ DP[i−s] ทุก s ใน S'), code('dp_choco')),
unit(cap('<b>coin change</b> จำนวนเหรียญน้อยสุด (INT_MAX = ทำไม่ได้)'), code('dp_coinmin'), cap('นับวิธีแบบ<b>ไม่สนลำดับ</b>: สลับลูป เอาเหรียญไว้นอก'), code('dp_coinways')),
unit(cap('<b>ตาราง 2×n ห้าม 1 ติดกัน</b> (Table no 11): state = ลายของคอลัมน์ 0:ไม่มี 1 · 1:1 แถวบน · 2:1 แถวล่าง · n ถึง 10⁷ ใช้ int ประหยัด mem'), code('dp_col')),
unit(cap('<b>สามเหลี่ยมตัวเลข</b> ผลรวมทางเดินมากสุด (ลงล่าง/ล่างขวา) ไล่จากล่างขึ้นบน'), code('dp_tri')),
unit(cap('<b>C(n,k)</b> สามเหลี่ยมปาสคาล (ถ้ามี mod ใส่ %MOD)'), code('dp_cnk')),
unit(cap('<b>max subarray</b> (Kadane) · ผลรวมแนวทะแยงมากสุด: ทำทีละเส้นทะแยง'), code('dp_mss')),
unit(cap('<b>recurrence เชิงเส้น</b> R(i) = Σ c[j]·R(i−j) · รับ c[1..k] และใส่ค่าเริ่ม a ลง DP[0..k−1] ก่อนเรียก (n &lt; k ตอบ DP[n] เลย)'), code('dp_linrec')),
unit(cap('<b>มิติ = ตัวสุดท้าย</b> (VVW): DP[i][0] จบด้วย V, DP[i][1] จบด้วย W (กิน 2 ช่อง, ห้าม W ติด W)'), code('dp_vvw')),
unit(cap('<b>มิติ = 2 ตัวสุดท้าย</b> (One Two Apart: 1 กับ 2 ต้องห่างกัน ≥ 3 ช่อง): DP[i][a][b] = ยาว i สองช่องท้ายเป็น a,b · คำตอบ = ผลรวม DP[n][a][b]'), code('dp_last2'), note('<b>ok(a,b)</b> = เลข a กับ b อยู่ใกล้กัน (ห่าง 1–2 ช่อง) ได้ไหม · ค่า 0..2 คูณกันได้ 2 <b>เฉพาะคู่ 1-2</b> → <code>a*b != 2</code> = ไม่ใช่คู่ 1-2 · เติม c ต่อท้าย ...a b: <code>ok(b,c)</code> เช็กห่าง 1, <code>ok(a,c)</code> เช็กห่าง 2 (ช่องที่ไกลกว่านั้นห่าง ≥ 3 อยู่แล้ว)'), code('dp_last2b')),
unit(cap('<b>grid + มิติทางที่มาล่าสุด</b> (New Game Plus): DP[i][j][d], d = 3 คือจุดเริ่ม · คำตอบ = ผลรวมคอลัมน์สุดท้าย'), code('dp_grid')),
unit(cap('<b>knapsack 0/1</b> + ย้อนว่าเลือกชิ้นไหน (pick) · น้ำหนัก W ค่า P'), code('dp_knap')),
unit(cap('<b>LCS</b> + ย้อนเอาสตริง (ans) · <b>LPS</b> (Hidden Palindrome): <code>s1 = s; s2 = s; reverse(s2.begin(),s2.end()); cout &lt;&lt; solve();</code> (ไม่ต้องใช้ ans ก็ลบส่วน while ทิ้งได้)'), code('dp_lcs')),
unit(cap('<b>LIS</b> O(n log n) + ย้อนเอาลำดับ (ans) · id = index ของตัวท้ายแต่ละความยาว'), code('dp_lis')),
(unit(cap('<b>DP ช่วง แบบ top-down</b> (MCM) · <code>memset(DP,-1,sizeof(DP)); MCM(1,n-1);</code>'), code('dp_mcm')) if not COMPACT else note('DP ช่วง (ตัด/รวมช่วง): <code>DP[l][r] = min(DP[l][i]+DP[i+1][r]+cost)</code> ทุก i ใน [l,r) วนความยาวช่วงจากสั้นไปยาว O(n³)')),
unit(cap('<b>bitmask TSP</b> (k ≤ 16): DP[mask][u] = ไปครบ mask จบที่ u · D = ระยะสั้นสุดระหว่างจุด (Floyd/DJ) · pr ไว้ย้อนลำดับ · k ≤ 8 ใช้ next_permutation ลองทุกลำดับก็ได้'), code('dp_tsp'))]

# ---------------------------------------------------------------- 5 graph
P += [h1('5 · BFS / DFS / cycle / topo'),
unit(cap('<b>BFS</b> ระยะ + par ไว้ย้อนทาง · หลายจุดเริ่ม: ตั้ง dis = 0 แล้ว push ทุกจุด'), code('g_bfs')),
unit(cap('ย้อน path จาก ed (ใช้ได้กับ par ของ DJ / BMF ด้วย)'), code('g_path')),
unit(cap('<b>DFS</b>'), code('g_dfs'), cap('นับ component · K โหนดแรกที่เจอ = เซตที่เชื่อมกัน'), code('g_comp')),
unit(cap('<b>cycle กราฟไม่มีทิศ</b> · <code>cyc(i,-1)</code>'), code('g_cyc')),
unit(cap('<b>cycle กราฟมีทิศ</b>: col 0 ยังไม่ไป, 1 กำลังอยู่ในทาง, 2 เสร็จ'), code('g_dcyc')),
unit(cap('<b>Topo sort</b> (นับ in[v]++ ตอนรับ edge) · TP.size() &lt; n = มี cycle'), code('g_topo')),
unit(cap('<b>BFS บน grid</b> หลายจุดเริ่ม (Sea Bridge, Border Extend) · 3 = ช่องห้ามผ่าน'), code('g_grid'), cap('ใน main: ใส่ทุกช่องต้นทางก่อน'), code('g_gridmain')),
h1('6 · Shortest path'),
unit(cap('<b>Dijkstra</b> (w ≥ 0) O((V+E) log V) · ค่าผ่านโหนด (Buffet Flight): ใส่ edge a→b หนัก co[a]+ci[b]'), code('g_dj')),
unit(cap('<b>Bellman-Ford</b> (w ติดลบได้) O(VE) · คืน 1 = มี negative cycle'), code('g_bmf')),
unit(cap('<b>Floyd-Warshall</b> ทุกคู่ O(V³) · nxt ไว้ย้อนทาง'), code('g_fw'), cap('ใน main ก่อนรับ edge (แล้ว <code>G[u][v] = min(G[u][v],w)</code>) จากนั้นเรียก <code>FW();</code>'), code('g_fwinit'), cap('path จาก i ไป j'), code('g_fwpath')),
h1('7 · MST'),
unit(cap('<b>Kruskal</b> O(E log E) · MST เก็บ edge ที่เลือก (เรียงน้อย→มาก)'), code('g_kk')),
note('max spanning tree: กลับ operator เป็น <code>w &gt; a.w</code> · มีของฟรีเชื่อม K กลุ่ม (Internet Provider): ลบ K−1 edge ท้ายของ MST ออก · บังคับใช้ edge: รวม par ก่อนเริ่ม · cycle กราฟไม่มีทิศ: <code>fp(u) == fp(v)</code>'),
unit(cap('<b>Prim</b> O(E log V) · โครงเดียวกับ DJ'), code('g_prim'))]

missing = set(blocks) - used
if missing:
    print('UNUSED', missing, file=sys.stderr)

TABLES = open(os.path.join(HERE, 'tables-compact.html' if COMPACT else 'tables.html'), encoding='utf8').read()
CSS = open(os.path.join(HERE, 'style-compact.css' if COMPACT else 'style.css'), encoding='utf8').read()
doc = f'''<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
<title>Data Algo Final cheat sheet</title>
<style>
{CSS}
</style>
</head>
<body>
<div class="flow">
{chr(10).join(P)}
{TABLES if COMPACT else ''}
</div>
{'' if COMPACT else '<div class="tables">' + TABLES + '</div>'}
</body>
</html>
'''
open(OUT, 'w', encoding='utf8').write(doc)
print('blocks', len(used), 'code lines', sum(len(blocks[b]) for b in used))
