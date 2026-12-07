// English text for ../written.js (THETA, RECTREE, AVLQ), keyed by id; only human-language fields.
export const THETA_EN = {
  "t01": {
    ask: "Let n be the parameter n",
    why: "Two loops written one after another (not nested): the first runs n times, the second runs n times → n + n = 2n, and dropping the constant gives Θ(n) (sequential loops add, they do not multiply)",
  },
  "t02": {
    ask: "Let n be the size of a",
    why: "In iteration i of the outer loop, the inner loop j runs from i down to 0, i.e. i+1 times → total 1 + 2 + ... + n = n(n+1)/2 = Θ(n^2) (the inner loop depends on i, but the sum is still quadratic)",
  },
  "t03": {
    ask: "Let n be the parameter n",
    why: "T(n) = 2T(n−3) + 1 → n decreases by 3 each time, so the depth is about n/3 levels, and the number of calls doubles at every level → about 2^(n/3) calls in total, so Θ(2^(n/3)) — not Θ(2^n), because 2^(n/3) = (2^(1/3))^n and exponentials with different bases are different classes",
  },
  "t04": {
    ask: "Let n be the parameter n",
    why: "The if condition is checked n×n = n^2 times, but loop k only runs when i == j, which happens just n times, n iterations each → n^2 + n·n = 2n^2 = Θ(n^2), not Θ(n^3)",
  },
  "t05": {
    ask: "Let n and x be the parameters (0 ≤ x < n)",
    why: "The outer loop returns as soon as i == x, so it runs x+1 times; in each iteration the while runs n times (f restarts from 0 every time) → n(x+1) = Θ(n(x+1)) (can be written Θ(nx) when x ≥ 1); e.g. x = 0 gives Θ(n) and x = n−1 gives Θ(n^2)",
  },
  "t06": {
    ask: "Let n be the parameter n",
    why: "Two nested loops, each running n times independently of the other → n × n = Θ(n^2)",
  },
  "t07": {
    ask: "Let n be the parameter n",
    why: "i takes the values 1, 2, 4, 8, ..., doubling every iteration; the loop stops when 2^k ≥ n, i.e. after k ≈ log₂ n iterations → Θ(log n)",
  },
  "t08": {
    ask: "Let n be the parameter n",
    why: "The inner loop is a doubling loop running ≈ log₂ n times, independent of i; the outer loop runs n times → n · log n = Θ(n log n)",
  },
  "t09": {
    ask: "Let n be the parameter n",
    why: "The outer loop gives i = 1, 2, 4, ..., 2^k (< n) and the inner loop runs i times → total 1 + 2 + 4 + ... + 2^k = 2^(k+1) − 1 < 2n → Θ(n) (a geometric series is bounded by its last term); not n log n, because the inner loop does not run n times every time",
  },
  "t10": {
    ask: "Let n be the parameter n",
    why: "The outer loop halves every iteration (n, n/2, n/4, ..., 1), so it runs ≈ log₂ n + 1 times, but the inner loop always goes up to n (not up to i) → n · log n = Θ(n log n)",
  },
  "t11": {
    ask: "Let n be the parameter n",
    why: "The inner loop runs i times, with i = n, n/2, n/4, ..., 1 → total n + n/2 + n/4 + ... < 2n → Θ(n) (unlike the case where the inner loop goes up to n every time, which gives n log n)",
  },
  "t12": {
    ask: "Let n be the parameter n",
    why: "For a fixed i, the inner loop j = i, 2i, 4i, ... ≤ n runs ⌊log₂(n/i)⌋ + 1 times → total Σ log₂(n/i) + n = n log n − log(n!) + n ≈ n log₂ e + n = Θ(n), because log(n!) ≈ n log n − n log e (Stirling) — half of the i values (i > n/2) run only once, and few i values run many times",
  },
  "t13": {
    ask: "Let n be the parameter n",
    why: "Counting the triples k < j < i < n gives C(n,3) = n(n−1)(n−2)/6 → Θ(n^3) (the constant 1/6 does not affect Θ)",
  },
  "t14": {
    ask: "Let n be the parameter n",
    why: "i runs from 0 to n^2 but increases by n each step → number of iterations = n^2 / n = n → Θ(n) (look at both the bound and the step size, not just n*n)",
  },
  "t15": {
    ask: "Let n be the parameter n",
    why: "The loop stops when i^2 ≥ n, i.e. at i ≈ √n → √n iterations → Θ(√n)",
  },
  "t16": {
    ask: "Let n be the parameter n",
    why: "The outer loop breaks when i == 100, so it runs at most 100 times (a constant); each iteration the inner loop runs n times → for large n this is 100n = Θ(n), not Θ(n^2)",
  },
  "t17": {
    ask: "Let n be the size of a",
    why: "If n > 5, the function returns during the first iteration of the outer loop (i = 0) when j = 5, i.e. after only 6 iterations; if n ≤ 5 it does at most 25 iterations → the work is bounded by a constant → Θ(1)",
  },
  "t18": {
    ask: "Let n be the parameter n",
    why: "The outer loop returns when i^2 ≥ n, so it only goes up to i ≈ √n; the inner loop runs i times → 0 + 1 + ... + √n ≈ (√n)^2 / 2 = n/2 → Θ(n)",
  },
  "t19": {
    ask: "Let n be the parameter n",
    why: "Both loops are doubling loops running ≈ log₂ n times each, independent of each other → log n × log n = Θ(log^2 n)",
  },
  "t20": {
    ask: "Let n be the parameter n",
    why: "The inner loop increases by i, so it runs ⌈n/i⌉ times → total n/1 + n/2 + n/3 + ... + n/n = n(1 + 1/2 + ... + 1/n) = n·H(n), and H(n) ≈ ln n (harmonic series) → Θ(n log n)",
  },
  "t21": {
    ask: "Let n be the parameter n",
    why: "i = 2, 4, 16, 256, ..., i.e. i = 2^(2^k) (squared every iteration); the loop stops when 2^(2^k) ≥ n → 2^k ≥ log₂ n → k ≥ log₂ log₂ n → Θ(log log n)",
  },
  "t22": {
    ask: "Let n be the parameter n",
    why: "T(n) = 2T(n/2) + n (same as merge sort); the recursion tree has log₂ n levels, each with total work n → Θ(n log n) (master: a = 2, b = 2, n^(log_b a) = n equals f(n) = n)",
  },
  "t23": {
    ask: "Let n be the parameter n",
    why: "T(n) = 2T(n/2) + 1; level k has 2^k calls and the depth is log₂ n levels → total calls 1 + 2 + 4 + ... + n ≈ 2n → Θ(n) (although it calls itself twice, the size halves, so it is not 2^n)",
  },
  "t24": {
    ask: "Let n be the parameter n",
    why: "T(n) = T(n/2) + 1: only one recursive call and n halves each time (like binary search) → log₂ n levels, Θ(1) per level → Θ(log n)",
  },
  "t25": {
    ask: "Let n be the parameter n",
    why: "T(n) = T(n/2) + n → n + n/2 + n/4 + ... < 2n → Θ(n) (the work at the first level dominates everything)",
  },
  "t26": {
    ask: "Let n be the parameter n",
    why: "T(n) = 4T(n/2) + n; level k has 4^k calls, each doing n/2^k work → work at level k = 2^k·n, which keeps growing; the bottom level (k = log₂ n) has 4^(log₂ n) = n^2 leaves → Θ(n^2) (master: n^(log₂ 4) = n^2 grows faster than f(n) = n)",
  },
  "t27": {
    ask: "Let n be the parameter n",
    why: "T(n) = 3T(n/2) + 1; depth log₂ n levels, number of leaves = 3^(log₂ n) = n^(log₂ 3) ≈ n^1.585, and most of the work is at the leaves → Θ(n^(log₂ 3)) (same as Karatsuba)",
  },
  "t28": {
    ask: "Let n be the parameter n",
    why: "T(n) = 2T(n/4) + 1; depth log₄ n levels, number of leaves = 2^(log₄ n) = n^(log₄ 2) = n^(1/2) → Θ(√n)",
  },
  "t29": {
    ask: "Let n be the parameter n",
    why: "T(n) = 2T(n/2) + n^2; work at level k = 2^k·(n/2^k)^2 = n^2/2^k, halving at every level → n^2(1 + 1/2 + 1/4 + ...) < 2n^2 → Θ(n^2) (the work at the root dominates)",
  },
  "t30": {
    ask: "Let n be the parameter n",
    why: "T(n) = T(n−1) + 1: one recursive call and n decreases by 1 → n levels, Θ(1) per level → Θ(n)",
  },
  "t31": {
    ask: "Let n be the parameter n",
    why: "T(n) = T(n−1) + n → n + (n−1) + ... + 1 = n(n+1)/2 → Θ(n^2) (same as a recursive selection sort)",
  },
  "t32": {
    ask: "Let n be the parameter n",
    why: "T(n) = 2T(n−1) + 1; depth n levels, the number of calls doubles at every level → 1 + 2 + 4 + ... + 2^n = 2^(n+1) − 1 → Θ(2^n)",
  },
  "t33": {
    ask: "Let n be the parameter n",
    why: "T(n) = T(n−1) + T(n−2) + 1; the number of calls grows like the Fibonacci numbers, i.e. Θ(φ^n) with φ = (1+√5)/2 ≈ 1.618 — Θ(2^n) is wrong because it is only an upper bound (O), and 2^(n/2) ≈ 1.414^n is only a lower bound (Ω); different bases are different classes",
  },
  "t34": {
    ask: "Let n be the parameter n",
    why: "T(n) = 2T(n−2) + 1; n decreases by 2, so the depth is n/2 levels, and the number of calls doubles at every level → ≈ 2^(n/2) = (√2)^n → Θ(2^(n/2)), which is not Θ(2^n)",
  },
  "t35": {
    ask: "Let n be the parameter of the first call f(n) (memo is already initialized)",
    code: "vector<long long> memo; // size n+1, every entry is -1\nlong long f(int n) {\n  if (n <= 1) return n;\n  if (memo[n] != -1) return memo[n];\n  return memo[n] = f(n - 1) + f(n - 2);\n}",
    why: "This is top-down DP (memoization): each value f(k) is actually computed only once (later calls return memo[k] immediately in Θ(1)); there are n+1 subproblems, each doing Θ(1) work and called at most 2 times → Θ(n)",
  },
  "t36": {
    ask: "Let n be the size of a",
    code: "int f(vector<int> a, int i) {   // a is passed by value\n  if (i == a.size()) return 0;\n  return a[i] + f(a, i + 1);\n}\n// initial call: f(a, 0)",
    why: "f is called n+1 times in total, but every call passes a by value, so a vector of size n is copied each time, costing Θ(n) per call → (n+1)·n = Θ(n^2); changing it to `vector<int> &a` brings it down to Θ(n)",
  },
  "t37": {
    ask: "Let n be the parameter n",
    why: "push_back takes amortized Θ(1) time (when full, capacity doubles; total copying 1 + 2 + 4 + ... < 2n) → n calls total Θ(n)",
  },
  "t38": {
    ask: "Let n be the parameter n",
    why: "Inserting at the front of a vector shifts every existing element to the right; the i-th insert costs Θ(i) → 0 + 1 + ... + (n−1) = Θ(n^2)",
  },
  "t39": {
    ask: "Let n be the parameter n",
    why: "list is a doubly linked list; inserting at an iterator position is Θ(1) (just relinking pointers, no shifting) → n inserts total Θ(n), unlike vector where inserting at the front gives Θ(n^2)",
  },
  "t40": {
    ask: "Let n be the parameter n",
    why: "set is a balanced BST (red-black tree); the i-th insert costs Θ(log i) → log 1 + log 2 + ... + log n = log(n!) = Θ(n log n)",
  },
  "t41": {
    ask: "Let n be the parameter n",
    why: "Keys can only be 0..9, so the map never has more than 10 entries, and operator[] costs Θ(log 10) = Θ(1) per call → n calls total Θ(n) (the log depends on the size of the map, not the number of iterations)",
  },
  "t42": {
    ask: "Let n be the size of a",
    why: "Erasing the first element of a vector shifts all remaining elements to the left; with k elements left it costs Θ(k) → (n−1) + (n−2) + ... + 0 = Θ(n^2) (using pop_back would make it Θ(n))",
  },
  "t43": {
    ask: "Let n be the size of a (elements are distinct)",
    code: "int f(vector<int> &a) {  // elements of a are distinct\n  set<int> s;\n  int cnt = 0;\n  for (int i = 0; i < a.size(); i++) {\n    if (s.find(a[i]) != s.end()) cnt++;\n    s.insert(a[i]);\n  }\n  return cnt;\n}",
    why: "The elements are distinct, so the set has size i in iteration i; both find and insert cost Θ(log i) → Σ log i = Θ(n log n)",
  },
  "t44": {
    ask: "Let n be the size of a",
    why: "sort takes Θ(n log n), then upper_bound is a binary search Θ(log n) done n times → n log n + n log n = Θ(n log n)",
  },
  "t45": {
    ask: "Let n be the parameter n",
    why: "pq is a max-heap and each pushed value i is always larger than everything in the heap, so fixUp must move it from a leaf all the way to the root, costing Θ(log i) each time → Σ log i = log(n!) = Θ(n log n)",
  },
  "t46": {
    ask: "Let n be the size of a",
    why: "The range constructor builds the heap with make_heap (fixDown from the middle node mSize/2−1 back to the root), which takes Θ(n), not n log n, because most nodes are near the leaves and their fixDown is short; top() takes Θ(1)",
  },
  "t47": {
    ask: "Let n be the size of a",
    code: "int f(vector<int> &a, int k) {  // a is sorted in ascending order\n  int n = a.size(), j = 0, best = 0;\n  for (int i = 0; i < n; i++) {\n    while (j < n && a[j] - a[i] <= k) j++;\n    best = max(best, j - i);\n  }\n  return best;\n}",
    why: "Although there is a while nested inside the for, j is never reset and can increase at most n times in total over the whole function (two pointers) → total work n (outer loop) + n (inner loop, summed over all iterations) = Θ(n)",
  },
  "t48": {
    ask: "Let n be the size of a",
    why: "Each index is pushed onto the stack once, so it can be popped at most once → the total number of while iterations over all for iterations is at most n (amortized) → Θ(n)",
  },
  "t49": {
    ask: "Let n be the parameter n",
    why: "j is reset to 0 on every iteration of the outer loop, so the while runs i times in iteration i → 0 + 1 + ... + (n−1) = Θ(n^2) (unlike two pointers, where the pointer never moves back)",
  },
  "t50": {
    ask: "Let n be the size of a",
    why: "The while keeps the set at size at most 3 (≤ 3 before the insert, so never more than 4), so every set operation is Θ(1), and the while removes at most 1 element per iteration → Θ(n) (not n log n, because the set does not grow with n)",
  },
  "t51": {
    ask: "Let n be the size of a",
    why: "The if condition calls sum(a), which loops over all n elements (Θ(n)), on every one of the n loop iterations → Θ(n^2) — computing sum(a) once before the loop would make it Θ(n)",
  },
};

export const RECTREE_EN = {
  "r01": {
    why: "n even (n > 0) → calls test(n/2) twice, n odd → calls test(n−1) once, test(0) makes no calls because the condition n > 0 is false. Node labels are the parameter values of each call; children are drawn left to right in call order — calls per level (level 0 = root): 1 + 2 + 2 + 4 + 8 + 8 = 25 calls, leaves (calls that make no further calls): 8 nodes, max depth 5 levels",
  },
  "r02": {
    why: "n ≥ 2 → calls f(n−1) then f(n−2) (Fibonacci structure), f(1) and f(0) make no further calls. Node labels are the parameter values of each call; children are drawn left to right in call order — calls per level (level 0 = root): 1 + 2 + 4 + 6 + 2 = 15 calls, leaves (calls that make no further calls): 8 nodes, max depth 4 levels",
  },
  "r03": {
    why: "n ≥ 1 → calls f(n−1) twice, so the tree is a full binary tree, f(0) makes no further calls. Node labels are the parameter values of each call; children are drawn left to right in call order — calls per level (level 0 = root): 1 + 2 + 4 + 8 = 15 calls, leaves (calls that make no further calls): 8 nodes, max depth 3 levels",
  },
  "r04": {
    why: "n ≥ 2 → calls f(n/2) then f(n/3) (integer division, truncated), f(1) and f(0) make no further calls, so the left branch is deeper than the right. Node labels are the parameter values of each call; children are drawn left to right in call order — calls per level (level 0 = root): 1 + 2 + 4 + 6 = 13 calls, leaves (calls that make no further calls): 7 nodes, max depth 3 levels",
  },
  "r05": {
    why: "n ≥ 3 → calls f(n−1) then f(n−3), f(n) with n ≤ 2 makes no further calls. Node labels are the parameter values of each call; children are drawn left to right in call order — calls per level (level 0 = root): 1 + 2 + 4 + 6 + 2 + 2 = 17 calls, leaves (calls that make no further calls): 9 nodes, max depth 5 levels",
  },
  "r06": {
    why: "n ≥ 2 → calls f(n/3) three times (a 3-way tree), f(1) makes no further calls. Node labels are the parameter values of each call; children are drawn left to right in call order — calls per level (level 0 = root): 1 + 3 + 9 = 13 calls, leaves (calls that make no further calls): 9 nodes, max depth 2 levels",
  },
  "r07": {
    why: "f(n) calls f(0), f(1), ..., f(n−1) in order; there is no if base case, but f(0) never enters the loop so it makes no further calls (f(n) makes 2^n calls in total). Node labels are the parameter values of each call; children are drawn left to right in call order — calls per level (level 0 = root): 1 + 4 + 6 + 4 + 1 = 16 calls, leaves (calls that make no further calls): 8 nodes, max depth 4 levels",
  },
  "r08": {
    why: "f(n) calls f(1), f(2), f(4), ... (every power of 2 less than n) in order; f(1) never enters the loop (1 < 1 is false), so it makes no further calls. Node labels are the parameter values of each call; children are drawn left to right in call order — calls per level (level 0 = root): 1 + 4 + 6 + 4 + 1 = 16 calls, leaves (calls that make no further calls): 8 nodes, max depth 4 levels",
  },
  "r09": {
    why: "n divisible by 3 (n > 0) → calls f(n/3) twice, not divisible → calls f(n−1) once, f(0) makes no further calls. Node labels are the parameter values of each call; children are drawn left to right in call order — calls per level (level 0 = root): 1 + 1 + 2 + 4 + 4 + 4 = 16 calls, leaves (calls that make no further calls): 4 nodes, max depth 5 levels",
  },
  "r10": {
    why: "Computes C(n,k) recursively: if k == 0 or k == n it returns 1 immediately (a leaf), otherwise it calls c(n−1,k−1) then c(n−1,k). Node labels are written as \"n,k\". The number of leaves equals C(5,2) = 10 because each leaf returns 1. Node labels are the parameter values of each call; children are drawn left to right in call order — calls per level (level 0 = root): 1 + 2 + 4 + 6 + 6 = 19 calls, leaves (calls that make no further calls): 10 nodes, max depth 4 levels",
  },
  "r11": {
    code: "void ms(int l, int r) {   // range [l, r)\n  if (r - l <= 1) return;\n  int m = (l + r) / 2;\n  ms(l, m);\n  ms(m, r);\n  // merge ...\n}",
    why: "The call structure of merge sort: a range [l,r) of length ≥ 2 is split at m = (l+r)/2 and calls ms(l,m), ms(m,r); a range of length 1 makes no further calls. Node labels are written as \"l,r\". The number of leaves equals the number of elements, 6. Node labels are the parameter values of each call; children are drawn left to right in call order — calls per level (level 0 = root): 1 + 2 + 4 + 4 = 11 calls, leaves (calls that make no further calls): 6 nodes, max depth 3 levels",
  },
  "r12": {
    code: "long long pw(int n) {   // computes 2^n\n  if (n == 0) return 1;\n  if (n % 2 == 0) return pw(n / 2) * pw(n / 2);\n  return 2 * pw(n - 1);\n}",
    why: "n even (n > 0) → calls pw(n/2) twice (the result is not stored in a variable, so it is recomputed), n odd → calls pw(n−1) once, pw(0) makes no further calls. Node labels are the parameter values of each call; children are drawn left to right in call order — calls per level (level 0 = root): 1 + 2 + 2 + 4 + 4 = 13 calls, leaves (calls that make no further calls): 4 nodes, max depth 4 levels",
  },
  "r13": {
    why: "n ≥ 3 → calls f(n−1), f(n−2), f(n−3) in order (a 3-way tree), f(n) with n < 3 makes no further calls. Node labels are the parameter values of each call; children are drawn left to right in call order — calls per level (level 0 = root): 1 + 3 + 6 + 3 = 13 calls, leaves (calls that make no further calls): 9 nodes, max depth 3 levels",
  },
  "r14": {
    why: "n ≥ 2 → always calls f(n−1), and if n is even also calls f(n/2), f(1) makes no further calls. Node labels are the parameter values of each call; children are drawn left to right in call order — calls per level (level 0 = root): 1 + 2 + 2 + 4 + 3 + 2 = 14 calls, leaves (calls that make no further calls): 6 nodes, max depth 5 levels",
  },
  "r15": {
    why: "n ≥ 2 → calls f(n−2) then f(n/2), f(1) and f(0) make no further calls. Node labels are the parameter values of each call; children are drawn left to right in call order — calls per level (level 0 = root): 1 + 2 + 4 + 8 + 4 = 19 calls, leaves (calls that make no further calls): 10 nodes, max depth 4 levels",
  },
};

export const AVLQ_EN = {
  "a01": {
    q: "If an AVL tree contains exactly 2 keys, 1, 2, how many different AVL trees (differing in shape or in node values) are possible? Draw all of them.",
    answer: "2",
    why: "Root 1 with right child 2, or root 2 with left child 1 → both trees have height 1 and the left/right heights differ by only 1, so both are AVL: 2 trees",
  },
  "a02": {
    q: "If an AVL tree contains exactly 3 keys, 1, 2, 3, how many different AVL trees (differing in shape or in node values) are possible? Draw all of them.",
    answer: "1",
    why: "With 3 nodes at height 2 the tree is a chain (the root has a single child of height 1 while the other side has height −1, a difference of 2), which breaks the rule, so the height must be 1, which has only one shape: the root with both a left and a right child; BST node values are then fixed (root 2) → 1 tree",
  },
  "a03": {
    q: "If an AVL tree contains exactly 4 keys, 1, 2, 3, 4, how many different AVL trees (differing in shape or in node values) are possible? Draw all of them.",
    answer: "4",
    why: "A 4-node AVL tree must have height 2 (height 1 holds only 3 nodes, height 3 is a chain that breaks the rule); the root must have subtrees of sizes 1 and 2 (a 0/3 split makes the left/right heights differ by 2) → the root is 2 (1 node on the left) or 3 (1 node on the right), and a 2-node subtree has 2 shapes (left child or right child) → 2 × 2 = 4 trees; each shape has exactly one way to place the BST values",
  },
  "a04": {
    q: "If an AVL tree contains exactly 5 keys, 1, 2, 3, 4, 5, how many different AVL trees (differing in shape or in node values) are possible? Draw all of them.",
    answer: "6",
    why: "A 5-node AVL tree must have height 2 (height 1 holds only 3 nodes, height 3 needs at least 7 nodes); the root's left/right split can be (2,2) → 2 × 2 = 4 trees, (1,3) → 1 tree (a 3-node subtree has only one AVL shape), (3,1) → 1 tree, while (0,4) and (4,0) break the rule → total 4 + 1 + 1 = 6 trees",
  },
  "a05": {
    q: "If an AVL tree contains exactly 6 keys, 1, 2, 3, 4, 5, 6, how many different AVL trees (differing in shape or in node values) are possible? Draw all of them.",
    answer: "4",
    why: "A 6-node AVL tree must have height 2 (it holds at most 7 nodes, and height 3 needs at least 7 nodes); the root's left/right split can be (2,3) → 2 × 1 = 2 trees and (3,2) → 1 × 2 = 2 trees, while (1,4) makes the left height 0 and the right height 2, a difference of 2, which breaks the rule → total 4 trees",
  },
  "a06": {
    q: "If an AVL tree contains exactly 7 keys, 1, 2, 3, 4, 5, 6, 7, how many different AVL trees (differing in shape or in node values) are possible?",
    answer: "17",
    why: "Let A(n, h) = the number of AVL trees with n nodes and height h: height 2 gives 1 tree (the complete tree, root 4) and height 3 gives 16 trees (it must be a Fibonacci tree, whose minimum is exactly 7 nodes: the taller subtree is a 4-node AVL of height 2 with 4 options, the shorter one is a 2-node AVL of height 1 with 2 options, and left/right can be swapped in 2 ways → 4 × 2 × 2 = 16) → total 1 + 16 = 17 trees (verified by a program that counts every BST of 1 to 7, which gives 17)",
  },
  "a07": {
    q: "What is the minimum number of nodes in an AVL tree of height 4? (height counts the edges from the root to the deepest leaf (a single node has height 0, an empty tree has height −1))",
    answer: "12",
    why: "Let n(h) be the minimum number of nodes in an AVL tree of height h (a Fibonacci tree): n(h) = 1 + n(h−1) + n(h−2), n(0) = 1, n(1) = 2 → n(2) = 4, n(3) = 7, n(4) = 1 + 7 + 4 = 12",
  },
  "a08": {
    q: "What is the minimum number of nodes in an AVL tree of height 6? (height counts the edges from the root to the deepest leaf (a single node has height 0, an empty tree has height −1))",
    answer: "33",
    why: "n(h) = 1 + n(h−1) + n(h−2), n(0) = 1, n(1) = 2 → n(0) = 1, n(1) = 2, n(2) = 4, n(3) = 7, n(4) = 12, n(5) = 20, n(6) = 33",
  },
  "a09": {
    q: "What is the maximum possible height of an AVL tree with 20 nodes? (height counts the edges from the root to the deepest leaf (a single node has height 0, an empty tree has height −1))",
    answer: "5",
    why: "The minimum numbers of nodes of an AVL tree of height h are n(0) = 1, n(1) = 2, n(2) = 4, n(3) = 7, n(4) = 12, n(5) = 20, n(6) = 33; since n(5) = 20 ≤ 20 < n(6) = 33 → the maximum height is 5 (a Fibonacci tree of height 5 uses exactly 20 nodes)",
  },
  "a10": {
    q: "What is the maximum possible height of an AVL tree with 50 nodes? (height counts the edges from the root to the deepest leaf (a single node has height 0, an empty tree has height −1))",
    answer: "6",
    why: "n(h) = 1 + n(h−1) + n(h−2): n(0) = 1, n(1) = 2, n(2) = 4, n(3) = 7, n(4) = 12, n(5) = 20, n(6) = 33, n(7) = 54; since n(6) = 33 ≤ 50 < n(7) = 54 → the maximum height is 6 (consistent with the bound h < 1.44 log₂ n ≈ 8.1)",
  },
  "a11": {
    q: "What is the minimum possible height of any binary tree with 20 nodes? (height counts the edges from the root to the deepest leaf (a single node has height 0, an empty tree has height −1))",
    answer: "4",
    why: "A binary tree of height h holds at most 2^(h+1) − 1 nodes: height 3 holds 15 nodes < 20, while height 4 holds 31 nodes ≥ 20 → the minimum height is 4 (= ⌊log₂ 20⌋)",
  },
  "a12": {
    q: "How many differently shaped binary search trees can store the keys 1, 2, 3, 4 (all distinct)?",
    answer: "14",
    why: "The number of BSTs on n keys is the Catalan number C(n): C(0) = 1, C(n) = Σ C(i)·C(n−1−i) (choose the root, then the left side has i keys and the right side has n−1−i keys) → C(1) = 1, C(2) = 2, C(3) = 5, C(4) = 1·5 + 1·2 + 2·1 + 5·1 = 14",
  },
  "a13": {
    q: "How many binary search trees store the keys 1, 2, 3, 4 and have height 3 (the maximum possible)?",
    answer: "8",
    why: "A BST of height n−1 is a chain (every node has at most 1 child); at every node except the last, choose whether all remaining keys go to the left (all remaining keys are smaller → this node is the maximum) or to the right (this node is the minimum) → 2^(n−1) = 2^3 = 8 trees",
  },
  "a14": {
    q: "Starting from an empty CP::priority_queue<int> (max-heap, using std::less), push 5, 3, 8, 1, 9, 2 in that order. Write the contents of mData[0..5] after all the pushes.",
    answer: "[9, 8, 5, 1, 3, 2]",
    why: "push appends to the end of the array and then calls fixUp (the child at i, whose parent is at (i−1)/2, moves up as long as it is not less than its parent): push 5 → [5]; push 3 → [5,3]; push 8 → 8 > 5 moves up to the root → [8,3,5]; push 1 → [8,3,5,1]; push 9 → at position 4 the parent is 3, move up, the parent is 8, move up again → [9,8,5,1,3]; push 2 → at position 5 the parent is 5, no move → [9,8,5,1,3,2]",
  },
  "a15": {
    q: "Continuing from the previous question (mData = [9, 8, 5, 1, 3, 2]), call pop() once. Write the contents of mData[0..4] after the pop.",
    answer: "[8, 3, 5, 1, 2]",
    why: "pop: move the last element (2) to the root, decrease mSize, then fixDown(0): the root's children are 8 and 5, pick the larger child 8, which is greater than 2 → 8 moves up to the root; at position 1 the children are 1 and 3, pick 3, which is greater than 2 → 3 moves up; position 4 has no children, stop → [8, 3, 5, 1, 2]",
  },
  "a16": {
    q: "Build a CP::priority_queue<int> (max-heap) from the vector [1, 2, 3, 4, 5, 6, 7] using the Better Method constructor (copy the data into mData, then fixDown(i) for i = mSize/2−1 down to 0). Write mData after construction.",
    answer: "[7, 5, 6, 4, 2, 1, 3]",
    why: "mSize = 7, so fixDown starts at i = 2: the children are 6, 7 → 7 moves up → [1,2,7,4,5,6,3]; i = 1: the children are 4, 5 → 5 moves up → [1,5,7,4,2,6,3]; i = 0: the children are 5, 7 → 7 moves up, and at position 2 the children are 6, 3 → 6 moves up → [7,5,6,4,2,1,3] (all of this takes Θ(n))",
  },
  "a17": {
    q: "Insert 1, 2, 3, 4, 5, 6, 7 in that order into an empty AVL tree. Draw the resulting AVL tree and state the value at the root.",
    answer: "Root 4, giving a complete tree of height 2 (preorder: 4 2 1 3 6 5 7)",
    why: "Insert 3 → node 1 leans right by 2 levels (right-right case), a single left rotation makes 2 the root; insert 5 → node 3 is unbalanced, a left rotation at 3 gives 2(1, 4(3,5)); insert 6 → the root is unbalanced, a left rotation at the root gives 4(2(1,3), 5(-,6)); insert 7 → node 5 is unbalanced, a left rotation gives 6(5,7) → a complete tree with root 4 and height 2 (inserting 2^k − 1 sorted keys into an AVL tree yields a complete tree)",
  },
};
