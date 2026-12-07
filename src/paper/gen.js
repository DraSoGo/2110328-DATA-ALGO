// Random problem generators for the paper-exam Part I drills.
// Every generator is pure given a seed, so tests and "redo this problem" are reproducible.

export const INF = Infinity;

export function rng(seed) {
  let s = (seed >>> 0) || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

const pick = (r, list) => list[Math.floor(r() * list.length)];
const int = (r, lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
const shuffle = (r, list) => {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// ---------- graphs ----------

const NODE_NAMES = ['S', 'A', 'B', 'C', 'D', 'E', 'F'];

function reachableFrom(n, edges, src = 0) {
  const seen = new Set([src]);
  const stack = [src];
  while (stack.length) {
    const u = stack.pop();
    for (const e of edges) if (e.u === u && !seen.has(e.v)) { seen.add(e.v); stack.push(e.v); }
  }
  return seen.size === n;
}

// D(a, v) = shortest distance from S to v using at most a edges (the course's table form).
export function bellmanFordTable(n, edges, src = 0) {
  const rows = [Array.from({ length: n }, (_, v) => (v === src ? 0 : INF))];
  for (let a = 1; a < n; a += 1) {
    const prev = rows[a - 1];
    const cur = prev.slice();
    for (const { u, v, w } of edges) if (prev[u] !== INF && prev[u] + w < cur[v]) cur[v] = prev[u] + w;
    rows.push(cur);
  }
  return rows;
}

function hasNegativeCycle(n, edges, src = 0) {
  const rows = bellmanFordTable(n, edges, src);
  const last = rows[n - 1];
  return edges.some(({ u, v, w }) => last[u] !== INF && last[u] + w < last[v]);
}

export function bellmanFordProblem(seed, n = 6) {
  const r = rng(seed);
  for (let attempt = 0; attempt < 500; attempt += 1) {
    const edges = [];
    const used = new Set();
    const add = (u, v, w) => {
      const key = `${u}-${v}`;
      if (u === v || used.has(key) || used.has(`${v}-${u}`)) return;
      used.add(key);
      edges.push({ u, v, w });
    };
    // a spanning chain in random order so every node is reachable
    const order = [0, ...shuffle(r, Array.from({ length: n - 1 }, (_, i) => i + 1))];
    for (let i = 1; i < n; i += 1) add(order[int(r, 0, i - 1)], order[i], int(r, 1, 20));
    const extra = int(r, 3, 5);
    for (let k = 0; k < extra; k += 1) add(int(r, 0, n - 1), int(r, 1, n - 1), int(r, -25, 20) || 5);
    // make a few weights negative
    for (const e of edges) if (e.u !== 0 && r() < 0.3) e.w = -int(r, 1, 30);
    if (!reachableFrom(n, edges) || hasNegativeCycle(n, edges)) continue;
    const rows = bellmanFordTable(n, edges);
    // keep problems where the table actually changes after row 2 (more interesting, like the exam)
    if (rows[n - 1].join() === rows[2].join()) continue;
    return { kind: 'bellman-ford', seed, names: NODE_NAMES.slice(0, n), edges, rows };
  }
  throw new Error('could not build a Bellman-Ford problem');
}

export function dijkstraProblem(seed, n = 6) {
  const r = rng(seed);
  for (let attempt = 0; attempt < 500; attempt += 1) {
    const edges = [];
    const used = new Set();
    const add = (u, v, w) => {
      if (u === v || used.has(`${u}-${v}`) || used.has(`${v}-${u}`)) return;
      used.add(`${u}-${v}`);
      edges.push({ u, v, w });
    };
    const order = [0, ...shuffle(r, Array.from({ length: n - 1 }, (_, i) => i + 1))];
    for (let i = 1; i < n; i += 1) add(order[int(r, 0, i - 1)], order[i], int(r, 1, 15));
    const extra = int(r, 3, 6);
    for (let k = 0; k < extra; k += 1) add(int(r, 0, n - 1), int(r, 1, n - 1), int(r, 1, 15));
    if (!reachableFrom(n, edges)) continue;
    const dist = Array(n).fill(INF);
    const done = Array(n).fill(false);
    dist[0] = 0;
    const steps = [];
    let tie = false;
    for (let it = 0; it < n; it += 1) {
      let best = -1;
      for (let v = 0; v < n; v += 1) if (!done[v] && dist[v] !== INF && (best < 0 || dist[v] < dist[best])) best = v;
      if (best < 0) break;
      for (let v = 0; v < n; v += 1) if (v !== best && !done[v] && dist[v] === dist[best]) tie = true;
      done[best] = true;
      for (const { u, v, w } of edges) if (u === best && !done[v] && dist[u] + w < dist[v]) dist[v] = dist[u] + w;
      steps.push({ picked: best, dist: dist.slice() });
    }
    if (tie) continue; // unique visiting order only
    return { kind: 'dijkstra', seed, names: NODE_NAMES.slice(0, n), edges, steps, order: steps.map((s) => s.picked) };
  }
  throw new Error('could not build a Dijkstra problem');
}

// Fixed circular layout (S on the left) used by the SVG renderer.
export function graphLayout(n) {
  return Array.from({ length: n }, (_, i) => {
    const angle = Math.PI + (2 * Math.PI * i) / n;
    return { x: 200 + 150 * Math.cos(angle), y: 120 + 95 * Math.sin(angle) };
  });
}

// ---------- heap ----------

function fixUp(h, i, less) {
  while (i > 0) {
    const p = Math.floor((i - 1) / 2);
    if (!less(h[i], h[p])) break;
    [h[i], h[p]] = [h[p], h[i]];
    i = p;
  }
}

function fixDown(h, i, less) {
  for (;;) {
    const l = 2 * i + 1;
    const rr = l + 1;
    let c = i;
    if (l < h.length && less(h[l], h[c])) c = l;
    if (rr < h.length && less(h[rr], h[c])) c = rr;
    if (c === i) break;
    [h[i], h[c]] = [h[c], h[i]];
    i = c;
  }
}

export function heapProblem(seed) {
  const r = rng(seed);
  const type = r() < 0.5 ? 'min' : 'max';
  const less = type === 'min' ? (a, b) => a < b : (a, b) => a > b;
  const values = shuffle(r, Array.from({ length: 30 }, (_, i) => i + 1)).slice(0, int(r, 7, 9));
  const pops = int(r, 1, 2);
  const h = [];
  for (const v of values) { h.push(v); fixUp(h, h.length - 1, less); }
  const afterInsert = h.slice();
  for (let k = 0; k < pops; k += 1) { h[0] = h[h.length - 1]; h.pop(); fixDown(h, 0, less); }
  return { kind: 'heap', seed, type, values, pops, afterInsert, afterPop: h.slice() };
}

// ---------- AVL ----------

const height = (t) => (t ? t.h : 0);
const node = (v, l = null, r = null) => ({ v, l, r, h: 1 + Math.max(height(l), height(r)) });
const rotRight = (t) => node(t.l.v, t.l.l, node(t.v, t.l.r, t.r));
const rotLeft = (t) => node(t.r.v, node(t.v, t.l, t.r.l), t.r.r);

function avlInsert(t, v, log) {
  if (!t) return node(v);
  if (v < t.v) t = node(t.v, avlInsert(t.l, v, log), t.r);
  else if (v > t.v) t = node(t.v, t.l, avlInsert(t.r, v, log));
  else return t;
  const bal = height(t.l) - height(t.r);
  if (bal > 1 && v < t.l.v) { log.push(`LL ที่ ${t.v} (หมุนขวา)`); return rotRight(t); }
  if (bal < -1 && v > t.r.v) { log.push(`RR ที่ ${t.v} (หมุนซ้าย)`); return rotLeft(t); }
  if (bal > 1) { log.push(`LR ที่ ${t.v} (หมุนซ้ายที่ ${t.l.v} แล้วหมุนขวา)`); return rotRight(node(t.v, rotLeft(t.l), t.r)); }
  if (bal < -1) { log.push(`RL ที่ ${t.v} (หมุนขวาที่ ${t.r.v} แล้วหมุนซ้าย)`); return rotLeft(node(t.v, t.l, rotRight(t.r))); }
  return t;
}

function bstInsert(t, v) {
  if (!t) return node(v);
  if (v < t.v) return node(t.v, bstInsert(t.l, v), t.r);
  if (v > t.v) return node(t.v, t.l, bstInsert(t.r, v));
  return t;
}

export const preorder = (t) => (t ? [t.v, ...preorder(t.l), ...preorder(t.r)] : []);
export const toNested = (t) => (t ? { v: String(t.v), c: (t.l || t.r) ? [toNested(t.l), toNested(t.r)] : [] } : null);

export function avlProblem(seed) {
  const r = rng(seed);
  for (let attempt = 0; attempt < 200; attempt += 1) {
    const values = shuffle(r, Array.from({ length: 40 }, (_, i) => i + 1)).slice(0, int(r, 6, 8));
    let t = null;
    let b = null;
    const steps = [];
    for (const v of values) {
      const log = [];
      t = avlInsert(t, v, log);
      b = bstInsert(b, v);
      steps.push({ v, rotations: log, pre: preorder(t) });
    }
    const rotations = steps.reduce((sum, s) => sum + s.rotations.length, 0);
    if (rotations < 2) continue;
    const answer = preorder(t).join(' ');
    const wrong = new Set([preorder(b).join(' ')]);
    // one-off mistakes: forget the last rotation / swap two siblings
    const lastRotationAt = steps.map((s) => s.rotations.length).lastIndexOf(1);
    if (lastRotationAt > 0) {
      let u = null;
      for (const [i, v] of values.entries()) u = i === lastRotationAt ? bstInsert(u, v) : avlInsert(u, v, []);
      wrong.add(preorder(u).join(' '));
    }
    const pre = preorder(t);
    for (let i = 1; i < pre.length - 1 && wrong.size < 5; i += 1) {
      const s = pre.slice();
      [s[i], s[i + 1]] = [s[i + 1], s[i]];
      wrong.add(s.join(' '));
    }
    wrong.delete(answer);
    const options = shuffle(r, [answer, ...[...wrong].slice(0, 3)]);
    return { kind: 'avl', seed, values, steps, tree: toNested(t), answer, options, a: options.indexOf(answer), rotations };
  }
  throw new Error('could not build an AVL problem');
}

// ---------- DP tables ----------

export function knapsackProblem(seed) {
  const r = rng(seed);
  const n = int(r, 3, 4);
  const items = Array.from({ length: n }, () => ({ w: int(r, 1, 5), v: int(r, 2, 12) }));
  const W = int(r, 5, 8);
  const dp = [Array(W + 1).fill(0)];
  for (let i = 1; i <= n; i += 1) {
    const row = [];
    for (let c = 0; c <= W; c += 1) {
      const skip = dp[i - 1][c];
      const take = items[i - 1].w <= c ? dp[i - 1][c - items[i - 1].w] + items[i - 1].v : -1;
      row.push(Math.max(skip, take));
    }
    dp.push(row);
  }
  return { kind: 'knapsack', seed, items, W, dp };
}

export function lcsProblem(seed) {
  const r = rng(seed);
  const alpha = 'ABCD';
  const a = Array.from({ length: int(r, 4, 6) }, () => pick(r, alpha)).join('');
  const b = Array.from({ length: int(r, 4, 6) }, () => pick(r, alpha)).join('');
  const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }
  return { kind: 'lcs', seed, a, b, dp };
}

export const GENERATORS = {
  'bellman-ford': bellmanFordProblem,
  dijkstra: dijkstraProblem,
  heap: heapProblem,
  avl: avlProblem,
  knapsack: knapsackProblem,
  lcs: lcsProblem,
};

export const fmt = (x) => (x === INF ? '∞' : String(x));

// Parse what the student typed in a table cell: accepts ∞, inf, oo, - for infinity.
export function parseCell(text) {
  const s = String(text ?? '').trim().toLowerCase().replace('−', '-');
  if (!s) return null;
  if (['∞', 'inf', 'oo', 'infinity'].includes(s)) return INF;
  const n = Number(s);
  return Number.isFinite(n) ? n : NaN;
}
